import CryptoKit
import Foundation
import Synchronization
import Testing
@testable import PhoneKit

/// A made-up Zepto. It is as strict as the real one says it is, and never on a network.
final class MadeUpZepto: Sendable {
    struct Now {
        var asked: [(place: String, body: String)] = [], clients: [String: String] = [:], codes: [String: (client: String, back: String, challenge: String)] = [:]
        var good: Set<String> = [], refresh: Set<String> = [], count = 0
        var scope = "tools:read tools:write", lasts = 3600, registers = 201, shop = 200, isGone = false, tokenHost = "auth.example.com"
        /// The shop. Each talk has its own address, and all have one cart.
        var sessions: [String: String?] = [:], sells: [[String: Any]] = [], homes = [MadeUpZepto.home("home", "Home")], cart: [String: Int] = [:], tools: [String] = [], queries: [String] = []
        /// Lets go of what is asked for next, as many times as it says. `loses`: it does it, but the answer never comes.
        var trouble: [String: (status: Int, words: String?)] = [:], loses = false, drops = false, dearer = 0, talks = 0
        /// Paying. `placed`: how often a real order was asked for. `answers`: what it says to that, in place of its usual words.
        var fee = 3400, ways = "**Available**\nCash on Delivery (COD)\nPay Online (UPI / Cards / Wallets): PAYMENT_LINK\n\n**Unavailable**\nZepto Cash", placed: [String] = [], wants: [[String: Bool]] = [], answers: [String: String]?, losesOrder = false, orderStatus = 200, previews = true
        /// How long it takes for a real order, in seconds.
        var waits = 0.0
    }
    static func home(_ id: String, _ label: String, _ line: String = "1 Example Road, Sampletown") -> [String: Any] { ["id": id, "label": label, "addressLine": line] }
    static func thing(_ id: String, _ name: String, _ pack: String, _ price: Int, left: Int? = 9, isAd: Bool = false) -> [String: Any] {
        var all: [String: Any] = ["id": "p-\(id)", "productVariantId": id, "storeProductId": "s-\(id)", "name": name, "packSize": pack, "price": price, "mrp": price + 1000, "isAd": isAd]
        if let left { all["availableQuantity"] = left }
        return all
    }
    /// Somebody connected Friday before: the key, as the iPhone keeps it.
    func key() -> String {
        now.withLock { ($0.good, $0.refresh, $0.clients) = (["access-0"], ["refresh-0"], ["client-1": "x"]) }
        return String(decoding: try! JSONEncoder().encode(ZeptoKey(access: "access-0", refresh: "refresh-0", until: .now.addingTimeInterval(3600), client: "client-1", server: "https://auth.example.com")), as: UTF8.self)
    }
    var tools: [String] { now.withLock { $0.tools } }
    var cart: [String: Int] { now.withLock { $0.cart } }
    let now = Mutex(Now())
    func set(_ change: @Sendable (inout Now) -> Void) { now.withLock { change(&$0) } }
    var login: ZeptoLogin { ZeptoLogin(server: URL(string: "https://auth.example.com")!, service: URL(string: "https://mcp.example.com/mcp")!) { [self] request in
        if String(decoding: request.httpBody ?? Data(), as: UTF8.self).contains(#""confirmOrder":true"#), case let long = now.withLock({ $0.waits }), long > 0 { try? await Task.sleep(for: .seconds(long)) }
        return try answer(request)
    } }
    var places: [String] { now.withLock { $0.asked.map(\.place) } }

    private static func form(_ text: String) -> [String: String] { Dictionary(uniqueKeysWithValues: (URLComponents(string: "?" + text)?.queryItems ?? []).map { ($0.name, $0.value ?? "") }) }

    private func answer(_ request: URLRequest) throws -> ZeptoLogin.Reply {
        try now.withLock { now in
            if now.isGone { throw URLError(.notConnectedToInternet) }
            let path = request.url!.path(), body = String(decoding: request.httpBody ?? Data(), as: UTF8.self)
            now.asked.append((path, body))
            func reply(_ fields: [String: Any], _ status: Int = 200) -> ZeptoLogin.Reply { .init(try! JSONSerialization.data(withJSONObject: fields), status) }
            func keys() -> ZeptoLogin.Reply {
                now.count += 1
                let (access, refresh) = ("access-\(now.count)", "refresh-\(now.count)")
                now.good.insert(access); now.refresh.insert(refresh)
                return reply(["access_token": access, "refresh_token": refresh, "token_type": "Bearer", "expires_in": now.lasts, "scope": now.scope])
            }
            switch path {
            case "/.well-known/oauth-authorization-server":
                let here = "https://auth.example.com"
                return reply(["issuer": here, "registration_endpoint": here + "/register", "authorization_endpoint": here + "/authorize", "token_endpoint": "https://\(now.tokenHost)/token", "revocation_endpoint": here + "/revoke"])
            case "/register":
                // The real one has a firewall that turns away numbers like this.
                guard now.registers < 300, !body.contains("127.0.0.1"), let all = try? JSONSerialization.jsonObject(with: Data(body.utf8)) as? [String: Any], let back = (all["redirect_uris"] as? [String])?.first, back.hasPrefix("http://localhost") else { return .init(Data("<html>403</html>".utf8), now.registers < 300 ? 403 : now.registers) }
                now.clients["client-1"] = back
                return reply(["client_id": "client-1"], now.registers)
            case "/token":
                let form = Self.form(body)
                guard form["resource"] == "https://mcp.example.com", let client = form["client_id"], now.clients[client] != nil else { return reply(["error": "invalid_client"], 401) }
                if form["grant_type"] == "refresh_token" { return now.refresh.remove(form["refresh_token"] ?? "") == nil ? reply(["error": "invalid_grant"], 400) : keys() }
                let secret = ZeptoLogin.plain(Data(SHA256.hash(data: Data((form["code_verifier"] ?? "").utf8))))
                guard let code = now.codes.removeValue(forKey: form["code"] ?? ""), code.client == client, code.back == form["redirect_uri"], code.challenge == secret else { return reply(["error": "invalid_grant"], 400) }
                return keys()
            case "/revoke":
                // Only this login, not another one.
                let number = Self.form(body)["token"]?.split(separator: "-").last ?? ""
                now.good.remove("access-\(number)"); now.refresh.remove("refresh-\(number)")
                return .init(Data(), 200)
            case "/mcp":
                let access = request.value(forHTTPHeaderField: "Authorization")?.replacing("Bearer ", with: "") ?? ""
                guard now.good.contains(access) else { return reply(["error": "unauthorized"], 401) }
                guard now.shop == 200 else { return .init(Data(), now.shop) }
                return try shop(request, body, &now)
            default: return .init(Data(), 404)
            }
        }
    }

    private func shop(_ request: URLRequest, _ body: String, _ now: inout Now) throws -> ZeptoLogin.Reply {
        let all = (try? JSONSerialization.jsonObject(with: Data(body.utf8))) as? [String: Any] ?? [:], what = all["params"] as? [String: Any] ?? [:], session = request.value(forHTTPHeaderField: "Mcp-Session-Id") ?? ""
        func reply(_ result: [String: Any], session: String? = nil) -> ZeptoLogin.Reply { .init(try! JSONSerialization.data(withJSONObject: ["jsonrpc": "2.0", "id": all["id"] ?? 0, "result": result]), 200, session: session) }
        func good(_ fields: [String: Any]) -> ZeptoLogin.Reply { reply(["content": [["type": "text", "text": "Here you are"]], "structuredContent": fields]) }
        func bad(_ words: String) -> ZeptoLogin.Reply { reply(["content": [["type": "text", "text": words]], "isError": true]) }
        switch all["method"] as? String {
        case "initialize":
            now.talks += 1
            now.sessions["talk-\(now.talks)"] = .some(nil)
            return reply(["protocolVersion": "2025-06-18", "capabilities": [:], "serverInfo": ["name": "zepto", "version": "1"]], session: "talk-\(now.talks)")
        case "notifications/initialized": return .init(Data(), 202)
        case "tools/call": break
        default: return .init(Data(), 400)
        }
        guard let place = now.sessions[session], request.value(forHTTPHeaderField: "MCP-Protocol-Version") == "2025-06-18" else { return .init(Data(), 404) }
        let tool = what["name"] as? String ?? "", with = what["arguments"] as? [String: Any] ?? [:]
        now.tools.append(tool)
        if let trouble = now.trouble.removeValue(forKey: tool) { return trouble.words.map(bad) ?? .init(Data(), trouble.status) }
        if tool == "list_saved_addresses" { return good(["addresses": now.homes]) }
        if tool == "select_saved_address" {
            guard let id = with["addressId"] as? String, let home = now.homes.first(where: { $0["id"] as? String == id }) else { return bad("Address not found") }
            now.sessions[session] = .some(id)
            return good(["success": true, "address": home, "storeId": "store-1"])
        }
        guard place != nil else { return bad("No store selected. Select an address first") }
        switch tool {
        case "search_products":
            now.queries.append(with["query"] as? String ?? "")
            return good(["products": now.sells, "query": with["query"] ?? "", "totalCount": now.sells.count])
        case "view_cart":
            let items = now.sells.compactMap { one -> [String: Any]? in
                guard let id = one["productVariantId"] as? String, let count = now.cart[id], count > 0 else { return nil }
                return one.merging(["quantity": count, "price": (one["price"] as? Int ?? 0) + now.dearer]) { $1 }
            }
            return good(["items": items, "isEmpty": items.isEmpty, "totalItems": items.count])
        case "update_cart":
            guard with["deviceId"] as? String != nil, with["replaceCart"] as? Bool == false, let items = with["cartItems"] as? [[String: Any]] else { return bad("deviceId is required") }
            for one in items {
                guard let id = one["productVariantId"] as? String, one["storeProductId"] as? String == "s-\(id)", let count = one["quantity"] as? Int else { return bad("Bad item") }
                if !now.drops { now.cart[id] = count == 0 ? nil : count }
            }
            if now.loses { now.loses = false; throw URLError(.networkConnectionLost) }
            return good(["success": true])
        case "get_payment_methods": return reply(["content": [["type": "text", "text": now.ways]]])
        case "create_online_payment_order":
            guard let isReal = with["confirmOrder"] as? Bool, let id = with["userAddressId"] as? String, id == place, with["riderTip"] as? Int == 0, with["useZeptoCash"] as? Bool == false else { return bad("Bad input") }
            let things = now.sells.reduce(0) { $0 + ($1["price"] as? Int ?? 0) * (now.cart[$1["productVariantId"] as? String ?? ""] ?? 0) }, total = things + now.fee
            guard things > 0 else { return bad("Error: Order failed. Reason: CART_NOT_FOUND") }
            now.wants.append(["confirmOrder": isReal])
            let address: [String: Any] = ["id": id]
            guard isReal || !now.previews else { return reply(["content": [["type": "text", "text": "Order preview\n**Amount To Pay: \u{20B9}\(total / 100)**\nConfirmation Required"]], "structuredContent": ["isPreview": true, "deliverable": true, "requiresConfirmation": true, "paymentMethod": "PAYMENT_LINK", "toPayAmount": total, "deliveryAddress": address]]) }
            if now.orderStatus != 200 { return .init(Data(), now.orderStatus) }
            if let words = now.answers?["error"] { return bad(words) }
            now.placed.append("\(now.cart.sorted { $0.key < $1.key }.map { "\($0.value) \($0.key)" }.joined(separator: ", ")), \(total)")
            now.cart = [:]
            if now.losesOrder { throw URLError(.timedOut) }
            if let words = now.answers?["text"] { return reply(["content": [["type": "text", "text": words]]]) }
            return good(["isPreview": false, "orderId": "01a1a5b5-0000-7000-8000-000000000001", "orderCode": "EX12345", "bill": ["image": "https://cdn.example.com/a.png"], "payment": ["iconUrl": "https://cdn.example.com/pay.png", "link": "https://pay.example.com/z/1"]])
        default: return bad("Unknown tool \(tool)")
        }
    }

    /// You, on Zepto's page: your number, the code, and yes. Gives the address the page goes on to.
    func loggedIn(on page: URL) throws -> URL {
        let asked = Self.form(page.query(percentEncoded: true) ?? "")
        try #require(page.host() == "auth.example.com" && page.path() == "/authorize" && asked["code_challenge_method"] == "S256" && asked["response_type"] == "code" && asked["scope"] == "tools:read tools:write")
        let client = try #require(asked["client_id"]), back = try #require(asked["redirect_uri"]), challenge = try #require(asked["code_challenge"]), state = try #require(asked["state"])
        return try now.withLock {
            try #require($0.clients[client] == back)
            $0.codes["code-1"] = (client, back, challenge)
            return URL(string: "\(back)?code=code-1&state=\(state)&iss=https%3A%2F%2Fauth.example.com")!
        }
    }
}

/// What the browser does with the address: it asks, and doesn't follow a `friday-login://`.
final class Browser: NSObject, URLSessionTaskDelegate {
    func urlSession(_ session: URLSession, task: URLSessionTask, willPerformHTTPRedirection response: HTTPURLResponse, newRequest request: URLRequest) async -> URLRequest? { nil }
    static func open(_ url: URL) async throws -> (status: Int, next: String?) {
        let session = URLSession(configuration: .ephemeral, delegate: Browser(), delegateQueue: nil)
        defer { session.invalidateAndCancel() }
        let answer = try await session.data(from: url).1 as! HTTPURLResponse
        return (answer.statusCode, answer.value(forHTTPHeaderField: "Location"))
    }
}

/// Where the made-up iPhone keeps its secrets.
final class ZeptoSafe: Sendable {
    let all = Mutex<[String: String]>([:])
    var vault: Phone.Vault { .init(read: { key in self.all.withLock { $0[key] } }, save: { value, key in self.all.withLock { $0[key] = value } }, forget: { key in self.all.withLock { $0[key] = nil } }) }
    var key: ZeptoKey? { all.withLock { $0["zepto"] }.flatMap { try? JSONDecoder().decode(ZeptoKey.self, from: Data($0.utf8)) } }
}
