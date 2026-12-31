import CryptoKit
import Foundation

/// What Zepto gives Friday once you logged in there. It goes into the Keychain, and nowhere else.
struct ZeptoKey: Codable, Equatable, Sendable {
    var access: String, refresh: String?
    /// `nil` if Zepto didn't say.
    var until: Date?
    /// The name Zepto gave to this Friday.
    let client: String
    /// Who gave it. It is never sent to anybody else.
    let server: String
}

/// Zepto doesn't take the key any more, and gives no new one. `word`: its own short word for why, if it said one.
struct ZeptoEnded: Error { var word: String? }
/// Zepto takes the key, but not for this. A new login may give a better one.
struct ZeptoMayNot: Error, CustomStringConvertible { let description = "Zepto says my key isn't good for that" }

/// The steps of logging in to Zepto's own service for AI apps. You type your number and the code on Zepto's page, so neither comes past here.
public struct ZeptoLogin: Sendable {
    struct Reply: Sendable {
        let data: Data, status: Int
        /// The shop's number for this talk.
        let session: String?
        init(_ data: Data, _ status: Int, session: String? = nil) { (self.data, self.status, self.session) = (data, status, session) }
    }
    /// One request and its answer. Tests put a made-up Zepto here.
    typealias Send = @Sendable (URLRequest) async throws -> Reply

    /// Reading, and writing for the cart. Such a key may be good for more, so what Friday does with it is up to `ZeptoShop`: nothing there orders or pays.
    static let may = "tools:read tools:write"

    let server: URL, service: URL, send: Send
    init(server: URL, service: URL, send: @escaping Send = Self.web) { (self.server, self.service, self.send) = (server, service, send) }

    public static var real: ZeptoLogin {
        #if targetEnvironment(simulator)
        // A made-up Zepto to try it with. Never in an app on a real iPhone.
        if let place = ProcessInfo.processInfo.environment["FRIDAY_ZEPTO"].flatMap(URL.init(string:)) { return ZeptoLogin(server: place, service: place.appending(path: "mcp")) }
        #endif
        return ZeptoLogin(server: URL(string: "https://auth.zepto.co.in")!, service: URL(string: "https://mcp.zepto.co.in/mcp")!)
    }

    /// A login that has begun. `secret` stays here: with it, nobody else can use the answer.
    struct Going: Sendable { let page: URL, state: String, secret: String, client: String, back: String }

    /// Tells Zepto that an app called Friday asks, and makes the address of the page for you.
    func begin(port: UInt16) async throws -> Going {
        let places = try await places(), back = "http://localhost:\(port)/callback"
        let answer = try await post(places.register, json: ["client_name": "Friday", "redirect_uris": [back], "grant_types": ["authorization_code", "refresh_token"], "response_types": ["code"], "token_endpoint_auth_method": "none", "scope": Self.may])
        guard answer.status < 300, let client = answer.fields["client_id"] as? String, !client.isEmpty else { throw PhoneTrouble("Zepto doesn't let me ask for a login (\(answer.status))") }
        let secret = Self.random(), state = Self.random()
        var page = URLComponents(url: places.authorize, resolvingAgainstBaseURL: false)!
        page.queryItems = [
            .init(name: "response_type", value: "code"), .init(name: "client_id", value: client), .init(name: "redirect_uri", value: back), .init(name: "scope", value: Self.may), .init(name: "state", value: state),
            .init(name: "code_challenge", value: Self.plain(Data(SHA256.hash(data: Data(secret.utf8))))), .init(name: "code_challenge_method", value: "S256"), .init(name: "resource", value: resource),
        ]
        guard let page = page.url else { throw PhoneTrouble("I couldn't make the address of Zepto's page") }
        return Going(page: page, state: state, secret: secret, client: client, back: back)
    }

    /// Changes the answer of Zepto's page for a key.
    func finish(_ answer: [String: String], _ going: Going, now: Date = .now) async throws -> ZeptoKey {
        if let no = answer["error"] { throw PhoneTrouble(no == "access_denied" ? "Zepto's page came back with a no, so nothing is connected" : "Zepto's page came back with a problem: \(no.filter { $0.isLetter || $0 == "_" }.prefix(60))") }
        guard answer["state"] == going.state, let code = answer["code"], !code.isEmpty, answer["iss"].map({ $0 == server.absoluteString }) ?? true else { throw PhoneTrouble("That answer didn't belong to this login") }
        let got = try await post(try await places().token, form: ["grant_type": "authorization_code", "code": code, "redirect_uri": going.back, "client_id": going.client, "code_verifier": going.secret, "resource": resource])
        guard got.status < 300, let key = key(got.fields, going.client, before: nil, now) else { throw PhoneTrouble("Zepto didn't give me a key (\(got.status))") }
        // More than it asked for is nothing Friday should hold.
        if let scope = got.fields["scope"] as? String, !Set(scope.split(separator: " ").map(String.init)).isSubset(of: Set(Self.may.split(separator: " ").map(String.init))) {
            _ = await giveBack(key)
            throw PhoneTrouble("Zepto gave me a key that can do more than I asked for, so I gave it back")
        }
        return key
    }

    /// A new key for an old one, without asking you.
    func fresh(_ old: ZeptoKey, now: Date = .now) async throws -> ZeptoKey {
        guard let refresh = old.refresh else { throw ZeptoEnded() }
        let got = try await post(try await places().token, form: ["grant_type": "refresh_token", "refresh_token": refresh, "client_id": old.client, "resource": resource])
        // Only a clear no ends it. Zepto may also just be out of order.
        if got.status == 400 || got.status == 401 { throw ZeptoEnded(word: (got.fields["error"] as? String).map { String($0.filter { $0.isLetter || $0 == "_" }.prefix(40)) }) }
        guard got.status < 300, let key = key(got.fields, old.client, before: refresh, now) else { throw PhoneTrouble("Zepto doesn't answer right now (\(got.status))") }
        return key
    }

    /// Whether Zepto's service takes the key. It only says hello, and asks for nothing.
    func works(_ key: ZeptoKey) async throws -> Bool {
        let status = try await send(call("initialize", Self.hello, id: 1, access: key.access)).status
        if status == 401 { return false }
        guard status < 300 else { throw PhoneTrouble("Zepto doesn't answer right now (\(status))") }
        return true
    }

    static let version = "2025-06-18"
    static var hello: [String: Any] { ["protocolVersion": version, "capabilities": [String: String](), "clientInfo": ["name": "Friday", "version": "1"]] }

    /// One request to the shop. Without an `id` it is only a note, and gets no answer.
    func call(_ method: String, _ what: [String: Any], id: Int?, access: String, session: String? = nil, version: String? = nil) throws -> URLRequest {
        var request = URLRequest(url: service, timeoutInterval: 20)
        request.httpMethod = "POST"
        request.setValue("Bearer \(access)", forHTTPHeaderField: "Authorization")
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.setValue("application/json, text/event-stream", forHTTPHeaderField: "Accept")
        if let session { request.setValue(session, forHTTPHeaderField: "Mcp-Session-Id") }
        if let version { request.setValue(version, forHTTPHeaderField: "MCP-Protocol-Version") }
        var all: [String: Any] = ["jsonrpc": "2.0", "method": method, "params": what]
        if let id { all["id"] = id }
        request.httpBody = try JSONSerialization.data(withJSONObject: all, options: .sortedKeys)
        return request
    }

    /// Tells Zepto that the key isn't needed any more. `false`: it couldn't be told.
    func giveBack(_ key: ZeptoKey) async -> Bool {
        guard let place = try? await places().revoke, let got = try? await post(place, form: ["token": key.refresh ?? key.access, "client_id": key.client]) else { return false }
        return got.status < 300
    }

    // MARK: Asking

    private var resource: String {
        var place = URLComponents(url: service, resolvingAgainstBaseURL: false)!
        place.path = ""
        return place.string!
    }

    /// Zepto says itself where its pages are. They must all be on its own login server.
    private func places() async throws -> (register: URL, authorize: URL, token: URL, revoke: URL?) {
        let got = try await send(URLRequest(url: server.appending(path: ".well-known/oauth-authorization-server"), timeoutInterval: 20))
        guard got.status < 300, let all = try? JSONSerialization.jsonObject(with: got.data) as? [String: Any] else { throw PhoneTrouble("Zepto's login doesn't answer right now (\(got.status))") }
        func place(_ name: String) -> URL? {
            guard let url = (all[name] as? String).flatMap(URL.init(string:)), url.scheme == server.scheme, url.host() == server.host(), url.port == server.port, url.user() == nil else { return nil }
            return url
        }
        guard let register = place("registration_endpoint"), let authorize = place("authorization_endpoint"), let token = place("token_endpoint") else { throw PhoneTrouble("Zepto's login works differently now, so I stopped") }
        return (register, authorize, token, place("revocation_endpoint"))
    }

    private func key(_ fields: [String: Any], _ client: String, before: String?, _ now: Date) -> ZeptoKey? {
        guard let access = fields["access_token"] as? String, !access.isEmpty, (fields["token_type"] as? String)?.lowercased() ?? "bearer" == "bearer" else { return nil }
        return ZeptoKey(access: access, refresh: fields["refresh_token"] as? String ?? before, until: (fields["expires_in"] as? NSNumber).map { now.addingTimeInterval($0.doubleValue) }, client: client, server: server.absoluteString)
    }

    private func post(_ place: URL, json: [String: Any]) async throws -> (fields: [String: Any], status: Int) {
        try await post(place, "application/json", JSONSerialization.data(withJSONObject: json))
    }
    private func post(_ place: URL, form: [String: String]) async throws -> (fields: [String: Any], status: Int) {
        let letters = CharacterSet(charactersIn: "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-._~")
        let body = form.sorted { $0.key < $1.key }.map { "\($0.key)=\($0.value.addingPercentEncoding(withAllowedCharacters: letters) ?? "")" }.joined(separator: "&")
        return try await post(place, "application/x-www-form-urlencoded", Data(body.utf8))
    }
    private func post(_ place: URL, _ kind: String, _ body: Data) async throws -> (fields: [String: Any], status: Int) {
        var request = URLRequest(url: place, timeoutInterval: 20)
        (request.httpMethod, request.httpBody) = ("POST", body)
        request.setValue(kind, forHTTPHeaderField: "Content-Type")
        request.setValue("application/json", forHTTPHeaderField: "Accept")
        let got = try await send(request)
        return ((try? JSONSerialization.jsonObject(with: got.data) as? [String: Any]) ?? [:], got.status)
    }

    static func random() -> String { SymmetricKey(size: .bits256).withUnsafeBytes { plain(Data($0)) } }
    /// Letters that need no cover in an address.
    static func plain(_ data: Data) -> String { data.base64EncodedString().replacing("+", with: "-").replacing("/", with: "_").replacing("=", with: "") }

    // MARK: The real way out

    static let web: Send = { request in
        let how = URLSessionConfiguration.ephemeral
        how.timeoutIntervalForResource = 45
        let session = URLSession(configuration: how, delegate: Stay(), delegateQueue: nil)
        defer { session.finishTasksAndInvalidate() }
        let (bytes, answer) = try await session.bytes(for: request)
        let head = answer as? HTTPURLResponse, status = head?.statusCode ?? 0, talk = head?.value(forHTTPHeaderField: "Mcp-Session-Id")
        let isStream = answer.mimeType == "text/event-stream"
        var data = Data()
        for try await byte in bytes {
            data.append(byte)
            if data.count > 2_000_000 { bytes.task.cancel(); throw PhoneTrouble("Zepto's answer was far too long") }
            // A stream may stay open for ever. The first whole answer in it is all that counts.
            if isStream, byte == 10, data.suffix(2) == Data("\n\n".utf8) || data.suffix(3) == Data("\n\r\n".utf8), let one = event(data) { bytes.task.cancel(); return Reply(one, status, session: talk) }
        }
        return Reply(isStream ? event(data) ?? Data() : data, status, session: talk)
    }

    /// The first answer in a stream of events. News on the way isn't one.
    static func event(_ data: Data) -> Data? {
        var words: [Substring] = []
        let text = String(decoding: data, as: UTF8.self).replacing("\r\n", with: "\n")
        for line in text.split(separator: "\n", omittingEmptySubsequences: false) + [Substring()] {
            if line.hasPrefix("data:") { words.append(line.dropFirst(5)) }
            guard line.isEmpty else { continue }
            let one = Data(words.joined(separator: "\n").utf8)
            words = []
            if let fields = (try? JSONSerialization.jsonObject(with: one)) as? [String: Any], fields["result"] != nil || fields["error"] != nil { return one }
        }
        return nil
    }

    /// A key is never sent on to another address.
    private final class Stay: NSObject, URLSessionTaskDelegate {
        func urlSession(_ session: URLSession, task: URLSessionTask, willPerformHTTPRedirection response: HTTPURLResponse, newRequest request: URLRequest) async -> URLRequest? { nil }
    }
}
