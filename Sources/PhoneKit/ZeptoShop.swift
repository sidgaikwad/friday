import Foundation

/// Something Zepto sells, or that is in the cart there. The words and prices are Zepto's own.
struct ZeptoThing: Equatable, Sendable {
    let variant: String, inStore: String, name: String, pack: String?
    /// In paise: 11900 is ₹119.
    let price: Int?, mrp: Int?
    /// How many Zepto has. `nil`: it didn't say.
    var left: Int?
    let isAd: Bool
    /// How many are in the cart.
    let count: Int

    init?(_ all: [String: Any]) {
        func text(_ keys: String...) -> String? { keys.lazy.compactMap { all[$0] as? String }.map { $0.split(whereSeparator: \.isWhitespace).joined(separator: " ") }.first { !$0.isEmpty } }
        func number(_ key: String) -> Int? { (all[key] as? NSNumber).flatMap { Int(exactly: $0.doubleValue.rounded()) }.flatMap { (0...100_000_000).contains($0) ? $0 : nil } }
        guard let variant = text("productVariantId", "variantId", "id"), let name = text("name") else { return nil }
        (self.variant, inStore, self.name, pack) = (variant, text("storeProductId") ?? "", String(name.prefix(120)), text("packSize").map { String($0.prefix(40)) })
        (price, mrp, left, isAd, count) = (number("price"), number("mrp"), number("availableQuantity"), all["isAd"] as? Bool ?? false, number("quantity") ?? 0)
    }

    static func rupees(_ paise: Int) -> String { paise % 100 == 0 ? "₹\(paise / 100)" : "₹\(paise / 100).\(String(format: "%02d", paise % 100))" }
    /// "Amul Taaza Toned Milk, 500 ml".
    var title: String { [name, pack].compactMap(\.self).joined(separator: ", ") }
}

/// One of the addresses you saved at Zepto. What there is, and for how much, depends on it.
struct ZeptoPlace: Codable, Equatable, Sendable {
    let id: String, name: String, line: String

    init?(_ all: [String: Any]) {
        guard let id = all["id"] as? String, !id.isEmpty else { return nil }
        func text(_ key: String) -> String { (all[key] as? String ?? "").split(whereSeparator: \.isWhitespace).joined(separator: " ") }
        (self.id, line) = (id, String(text("addressLine").prefix(200)))
        name = text("label").isEmpty ? String(line.prefix(30)) : String(text("label").prefix(30)).sentence
    }
}

/// A talk with Zepto's own service for AI apps.
@MainActor final class ZeptoShop {
    /// All that Friday can ask there. Ordering and paying aren't in it, on purpose.
    enum Tool: String, CaseIterable { case places = "list_saved_addresses", pick = "select_saved_address", search = "search_products", cart = "view_cart", change = "update_cart" }
    private enum Lost: Error { case talk, key }

    private let login: ZeptoLogin, device: String
    /// The key to use. It gets the one that Zepto just refused, if there is one.
    private let access: @MainActor (String?) async throws -> String
    private var talk: (access: String, session: String?, version: String, place: String?)?
    private var used: String?, count = 0

    init(_ login: ZeptoLogin, device: String, access: @escaping @MainActor (String?) async throws -> String) { (self.login, self.device, self.access) = (login, device, access) }

    func isAt(_ place: ZeptoPlace) -> Bool { talk?.place == place.id }

    func places() async throws -> [ZeptoPlace] {
        guard let all = try await ask(.places)["addresses"] as? [[String: Any]] else { throw Self.strange }
        return all.compactMap(ZeptoPlace.init)
    }

    func search(_ what: String, at place: ZeptoPlace) async throws -> [ZeptoThing] {
        guard let all = try await ask(.search, ["query": what], at: place)["products"] as? [[String: Any]] else { throw Self.strange }
        // Without a price or its two numbers, it can't go in a cart.
        var things = all.compactMap(ZeptoThing.init).filter { $0.price != nil && !$0.inStore.isEmpty }
        // Zepto leaves the number out when nothing is left. If it never says one, that means nothing.
        if things.contains(where: { $0.left != nil }) { for place in things.indices where things[place].left == nil { things[place].left = 0 } }
        return things
    }

    func cart(at place: ZeptoPlace) async throws -> [ZeptoThing] {
        guard let all = try await ask(.cart, at: place)["items"] as? [[String: Any]] else { throw Self.strange }
        return all.compactMap(ZeptoThing.init).filter { $0.count > 0 }
    }

    /// So many of each, and not so many more. So asking twice does no harm. Everything else in the cart stays.
    func set(_ things: [(thing: ZeptoThing, count: Int)], at place: ZeptoPlace) async throws {
        let items = things.map { thing, count in
            var all: [String: Any] = ["productVariantId": thing.variant, "storeProductId": thing.inStore, "quantity": count, "name": thing.name]
            if let price = thing.price { (all["price"], all["mrp"]) = (price, thing.mrp ?? price) }
            if let pack = thing.pack { all["packSize"] = pack }
            return all
        }
        _ = try await ask(.change, ["deviceId": device, "cartItems": items, "replaceCart": false], at: place)
    }

    // MARK: Asking

    private static let strange = PhoneTrouble("Zepto answers differently than I know it, so I stopped")

    private func ask(_ tool: Tool, _ what: [String: Any] = [:], at place: ZeptoPlace? = nil) async throws -> [String: Any] {
        var refused: String?, keys = 0, talks = 0
        while true {
            do {
                try await begin(refused)
                if let place, talk?.place != place.id {
                    let got = try await call(.pick, ["addressId": place.id]), id = (got["address"] as? [String: Any])?["id"] as? String
                    guard got["success"] as? Bool != false, id == nil || id == place.id else { throw PhoneTrouble("Zepto doesn't take the address \(place.name)") }
                    talk?.place = place.id
                }
                return try await call(tool, what)
            } catch Lost.key {
                // A new key was refused as well.
                keys += 1
                guard keys < 2 else { throw ZeptoEnded() }
                (refused, talk) = (used, nil)
            } catch Lost.talk {
                talks += 1
                guard talks < 2 else { throw PhoneTrouble("Zepto lost the thread. Try again in a moment") }
                (refused, talk) = (nil, nil)
            }
        }
    }

    private func begin(_ refused: String?) async throws {
        guard talk == nil else { return }
        let key = try await access(refused)
        used = key
        count += 1
        let reply = try await login.send(login.call("initialize", ZeptoLogin.hello, id: count, access: key))
        let hello = try read(reply)
        let session = reply.session.flatMap { $0.allSatisfy { $0.isASCII && !$0.isWhitespace } && !$0.isEmpty ? $0 : nil }
        talk = (key, session, hello["protocolVersion"] as? String ?? ZeptoLogin.version, nil)
        _ = try? await login.send(login.call("notifications/initialized", [:], id: nil, access: key, session: session, version: talk?.version))
    }

    private func call(_ tool: Tool, _ what: [String: Any]) async throws -> [String: Any] {
        guard let talk else { throw Lost.talk }
        count += 1
        let result = try read(try await login.send(login.call("tools/call", ["name": tool.rawValue, "arguments": what], id: count, access: talk.access, session: talk.session, version: talk.version)))
        let text = (result["content"] as? [[String: Any]])?.compactMap { $0["text"] as? String }.joined(separator: "\n") ?? ""
        if result["isError"] as? Bool == true { throw Self.trouble(text) }
        return result["structuredContent"] as? [String: Any] ?? (try? JSONSerialization.jsonObject(with: Data(text.utf8))) as? [String: Any] ?? [:]
    }

    private func read(_ reply: ZeptoLogin.Reply) throws -> [String: Any] {
        switch reply.status {
        case 200..<300: break
        case 401: throw Lost.key
        case 403: throw Self.mayNot
        case 400, 404: throw Lost.talk
        case 429: throw Self.tooOften
        default: throw PhoneTrouble("Zepto doesn't answer right now (\(reply.status))")
        }
        guard let all = (try? JSONSerialization.jsonObject(with: reply.data)) as? [String: Any] else { throw PhoneTrouble("I couldn't read Zepto's answer") }
        if let error = all["error"] as? [String: Any] { throw Self.trouble(error["message"] as? String ?? "") }
        guard let result = all["result"] as? [String: Any] else { throw Self.strange }
        return result
    }

    private static let mayNot = PhoneTrouble("My key from Zepto isn't good for that. Disconnect Zepto in Settings, and connect it again")
    private static let tooOften = PhoneTrouble("Zepto lets me ask only so often. Try again in some minutes")

    /// What Zepto says went wrong. Its own words are only shown, never followed.
    private static func trouble(_ said: String) -> PhoneTrouble {
        if said.first(#"\b(429|too many requests|rate.?limit)"#) != nil { return tooOften }
        if said.first(#"\b(insufficient.?scope|not permitted|permission|forbidden|403)\b"#) != nil { return mayNot }
        let line = said.split(whereSeparator: \.isNewline).first.map { String($0).replacingOccurrences(of: #"^\W*(?:error:? *)*"#, with: "", options: [.regularExpression, .caseInsensitive]) } ?? ""
        return PhoneTrouble(line.isEmpty ? "Zepto couldn't do that" : "Zepto says: \(line.prefix(140))")
    }
}
