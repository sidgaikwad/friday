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

/// What Zepto wants for the cart, with all fees. Nothing is ordered yet.
struct ZeptoBill: Sendable {
    let things: [ZeptoThing], place: ZeptoPlace, total: Int
    /// The same things for the same money. How many Zepto has left of them is another matter.
    func isSame(as other: ZeptoBill) -> Bool {
        func all(_ bill: ZeptoBill) -> Set<String> { Set(bill.things.map { "\($0.variant) \($0.count) \($0.price ?? -1)" }) }
        return total == other.total && place == other.place && all(self) == all(other)
    }
}

/// A real order that waits for your money. `link`: Zepto's page for that.
struct ZeptoDue: Codable, Equatable, Sendable { let link: String?, number: String?, total: Int; var date = Date.now }

/// Zepto took no order.
struct ZeptoRefused: Error, CustomStringConvertible { let description: String }
/// It may have. Only Zepto knows, so nobody may simply try again.
struct ZeptoUnclear: Error {}

/// A talk with Zepto's own service for AI apps.
@MainActor final class ZeptoShop {
    /// All that Friday can ask there. Only `online` can order, and only `order` asks for that. The ways that take your money without a page of Zepto's (cash at the door, Zepto Cash, UPI Reserve Pay) aren't in it, on purpose.
    enum Tool: String, CaseIterable { case places = "list_saved_addresses", pick = "select_saved_address", search = "search_products", cart = "view_cart", change = "update_cart", ways = "get_payment_methods", online = "create_online_payment_order" }
    private struct Answer { let fields: [String: Any], text: String }
    private enum Lost: Error { case talk, key }

    private let login: ZeptoLogin, device: String
    /// The key to use. It gets the one that Zepto just refused, if there is one.
    private let access: @MainActor (String?) async throws -> String
    private var talk: (access: String, session: String?, version: String, place: String?)?
    private var used: String?, count = 0

    init(_ login: ZeptoLogin, device: String, access: @escaping @MainActor (String?) async throws -> String) { (self.login, self.device, self.access) = (login, device, access) }

    func isAt(_ place: ZeptoPlace) -> Bool { talk?.place == place.id }

    func places() async throws -> [ZeptoPlace] {
        guard let all = try await ask(.places).fields["addresses"] as? [[String: Any]] else { throw Self.strange }
        return all.compactMap(ZeptoPlace.init)
    }

    func search(_ what: String, at place: ZeptoPlace) async throws -> [ZeptoThing] {
        guard let all = try await ask(.search, ["query": what], at: place).fields["products"] as? [[String: Any]] else { throw Self.strange }
        // Without a price or its two numbers, it can't go in a cart.
        var things = all.compactMap(ZeptoThing.init).filter { $0.price != nil && !$0.inStore.isEmpty }
        // Zepto leaves the number out when nothing is left. If it never says one, that means nothing.
        if things.contains(where: { $0.left != nil }) { for place in things.indices where things[place].left == nil { things[place].left = 0 } }
        return things
    }

    func cart(at place: ZeptoPlace) async throws -> [ZeptoThing] {
        guard let all = try await ask(.cart, at: place).fields["items"] as? [[String: Any]] else { throw Self.strange }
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

    // MARK: Paying

    /// Zepto wants to be asked for its ways of paying first. The page is the one for UPI, cards and the like, where you choose.
    func paysOnline(at place: ZeptoPlace) async throws -> Bool {
        var isOff = false, ways: [Bool] = []
        for line in try await ask(.ways, at: place).text.split(whereSeparator: \.isNewline).map(String.init) {
            // A headline, for all that comes below it.
            if let head = line.first(#"^\W*(un|not )?available\b"#) { isOff = head.parts[1] != nil }
            if line.first(#"payment_?link|create_online_payment|pay online"#) != nil { ways.append(!isOff && line.first(#"\b(?:un|not )available\b"#) == nil) }
        }
        // If it doesn't speak of it, the next step will tell.
        return ways.isEmpty || ways.contains(true)
    }

    /// What it would cost. This orders nothing: `confirmOrder` is false.
    func bill(at place: ZeptoPlace) async throws -> ZeptoBill {
        let things = try await cart(at: place)
        guard !things.isEmpty else { throw PhoneTrouble("The Zepto cart I fill is empty. Zepto forgets it after a while, and the one in the Zepto app is another one") }
        let got = try await ask(.online, Self.wish(place, false), at: place)
        // It should only say the price. If it did more than that, you must know.
        if got.fields["isPreview"] as? Bool == false || got.fields["isPreview"] == nil && Self.due(got, 0).number != nil { throw ZeptoUnclear() }
        if got.fields["deliverable"] as? Bool == false { throw PhoneTrouble("Zepto can't bring this cart to \(place.name) right now") }
        if let id = (got.fields["deliveryAddress"] as? [String: Any])?["id"] as? String, id != place.id { throw PhoneTrouble("Zepto would bring it to another address than \(place.name), so I stopped") }
        let written = got.text.first(#"amount to pay\W*?(?:₹|rs\.?|inr)?\s*([\d,]+(?:\.\d{1,2})?)"#)?.parts[1].flatMap { Double($0.replacing(",", with: "")) }.map { Int(($0 * 100).rounded()) }
        guard let total = (got.fields["toPayAmount"] as? NSNumber).flatMap({ Int(exactly: $0.doubleValue.rounded()) }) ?? written, (1...100_000_000).contains(total) else { throw Self.strange }
        return ZeptoBill(things: things, place: place, total: total)
    }

    /// The only place in Friday that orders something. Only for a bill you saw, after your press, and never twice by itself: an answer that got lost may still be an order.
    func order(_ bill: ZeptoBill) async throws -> ZeptoDue {
        guard let talk, talk.place == bill.place.id else { throw ZeptoRefused(description: "Zepto lost the thread") }
        count += 1
        var request = try login.call("tools/call", ["name": Tool.online.rawValue, "arguments": Self.wish(bill.place, true)], id: count, access: talk.access, session: talk.session, version: talk.version)
        request.timeoutInterval = 45
        let reply: ZeptoLogin.Reply
        do { reply = try await login.send(request) } catch let error as URLError where [.notConnectedToInternet, .cannotFindHost, .cannotConnectToHost, .dnsLookupFailed].contains(error.code) { throw ZeptoRefused(description: "I couldn't reach Zepto") } catch { throw ZeptoUnclear() }
        // Turned away at the door, so nobody there read it.
        if [400, 401, 403, 404, 429].contains(reply.status) { throw ZeptoRefused(description: reply.status == 429 ? "\(Self.tooOften)" : "Zepto didn't let me in (\(reply.status))") }
        guard (200..<300).contains(reply.status), let result = ((try? JSONSerialization.jsonObject(with: reply.data)) as? [String: Any])?["result"] as? [String: Any] else { throw ZeptoUnclear() }
        let got = Self.answer(result)
        if result["isError"] as? Bool == true {
            // "Timed out" doesn't say how it ended.
            guard got.text.first(#"\b(time[d ]*out|gateway|internal|unexpected|50\d)\b"#) == nil else { throw ZeptoUnclear() }
            throw ZeptoRefused(description: "\(Self.trouble(got.text))")
        }
        guard got.fields["isPreview"] as? Bool != true else { throw ZeptoRefused(description: "Zepto only told me the price once more") }
        let due = Self.due(got, bill.total)
        guard due.number != nil || due.link != nil else { throw ZeptoUnclear() }
        return due
    }

    /// No tip, and none of your Zepto Cash: that would be yours to say.
    private static func wish(_ place: ZeptoPlace, _ isReal: Bool) -> [String: Any] { ["confirmOrder": isReal, "userAddressId": place.id, "riderTip": 0, "useZeptoCash": false] }

    /// The order's number and the page for paying, wherever Zepto put them. How a real answer looks, only a real order can show.
    private static func due(_ got: Answer, _ total: Int) -> ZeptoDue {
        var numbers: [String] = [], links: [String] = []
        /// `path`: "payment" and "link" are one word here.
        func walk(_ value: Any, _ path: String) {
            switch value {
            case let all as [String: Any]: for (key, value) in all.sorted(by: { $0.key < $1.key }) { walk(value, path + key) }
            case let all as [Any]: for one in all { walk(one, path) }
            case let text as String:
                let key = path
                if key.first(#"order_?(id|code|number)$"#) != nil, !text.isEmpty { numbers.append(String(text.prefix(60))) }
                if key.first(#"pay\w*(link|url)$|short_?url$"#) != nil, key.first("icon|image|logo") == nil { links.append(text) }
            default: break
            }
        }
        walk(got.fields, "")
        // The short one is for people.
        let number = numbers.min { $0.count < $1.count } ?? got.text.first(#"\border\s*(?:id|code|number)\W{1,6}([a-z0-9][a-z0-9-]{4,59})"#)?.parts[1]
        // In plain words, only an address that says it is for paying.
        let written = got.text.matches(of: #/https:\/\/[^\s"'<>)\]*]+/#).map { String($0.output).trimmingCharacters(in: CharacterSet(charactersIn: ".,;")) }
        let link = (links + written.filter { $0.first(#"pay|rzp"#) != nil }).first { URL(string: $0).map { $0.scheme == "https" && $0.host()?.isEmpty == false && $0.user() == nil } ?? false }
        return ZeptoDue(link: link, number: number, total: total)
    }

    // MARK: Asking

    private static let strange = PhoneTrouble("Zepto answers differently than I know it, so I stopped")

    private func ask(_ tool: Tool, _ what: [String: Any] = [:], at place: ZeptoPlace? = nil) async throws -> Answer {
        var refused: String?, keys = 0, talks = 0
        while true {
            do {
                try await begin(refused)
                if let place, talk?.place != place.id {
                    let got = try await call(.pick, ["addressId": place.id]).fields, id = (got["address"] as? [String: Any])?["id"] as? String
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

    private func call(_ tool: Tool, _ what: [String: Any]) async throws -> Answer {
        guard let talk else { throw Lost.talk }
        count += 1
        let result = try read(try await login.send(login.call("tools/call", ["name": tool.rawValue, "arguments": what], id: count, access: talk.access, session: talk.session, version: talk.version)))
        let got = Self.answer(result)
        if result["isError"] as? Bool == true { throw Self.trouble(got.text) }
        return got
    }

    private static func answer(_ result: [String: Any]) -> Answer {
        let text = (result["content"] as? [[String: Any]])?.compactMap { $0["text"] as? String }.joined(separator: "\n") ?? ""
        return Answer(fields: result["structuredContent"] as? [String: Any] ?? (try? JSONSerialization.jsonObject(with: Data(text.utf8))) as? [String: Any] ?? [:], text: text)
    }

    private func read(_ reply: ZeptoLogin.Reply) throws -> [String: Any] {
        switch reply.status {
        case 200..<300: break
        case 401: throw Lost.key
        case 403: throw ZeptoMayNot()
        case 400, 404: throw Lost.talk
        case 429: throw Self.tooOften
        default: throw PhoneTrouble("Zepto doesn't answer right now (\(reply.status))")
        }
        guard let all = (try? JSONSerialization.jsonObject(with: reply.data)) as? [String: Any] else { throw PhoneTrouble("I couldn't read Zepto's answer") }
        if let error = all["error"] as? [String: Any] { throw Self.trouble(error["message"] as? String ?? "") }
        guard let result = all["result"] as? [String: Any] else { throw Self.strange }
        return result
    }

    private static let tooOften = PhoneTrouble("Zepto lets me ask only so often. Try again in some minutes")

    /// What Zepto says went wrong. Its own words are only shown, never followed.
    private static func trouble(_ said: String) -> any Error {
        if said.first(#"\b(429|too many requests|rate.?limit)"#) != nil { return tooOften }
        if said.first(#"\b(insufficient.?scope|not permitted|permission|forbidden|403)\b"#) != nil { return ZeptoMayNot() }
        let line = said.split(whereSeparator: \.isNewline).first.map { String($0).replacingOccurrences(of: #"^\W*(?:error:? *)*"#, with: "", options: [.regularExpression, .caseInsensitive]) } ?? ""
        return PhoneTrouble(line.isEmpty ? "Zepto couldn't do that" : "Zepto says: \(line.prefix(140))")
    }
}
