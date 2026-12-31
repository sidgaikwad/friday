import Brains
import CryptoKit
import Foundation
import Network
import Synchronization
import Testing
@testable import PhoneKit

/// A made-up Zepto. It is as strict as the real one says it is, and never on a network.
private final class MadeUpZepto: Sendable {
    struct Now {
        var asked: [(place: String, body: String)] = [], clients: [String: String] = [:], codes: [String: (client: String, back: String, challenge: String)] = [:]
        var good: Set<String> = [], refresh: Set<String> = [], count = 0
        var scope = "tools:read", lasts = 3600, registers = 201, shop = 200, isGone = false, tokenHost = "auth.example.com"
    }
    let now = Mutex(Now())
    func set(_ change: @Sendable (inout Now) -> Void) { now.withLock { change(&$0) } }
    var login: ZeptoLogin { ZeptoLogin(server: URL(string: "https://auth.example.com")!, service: URL(string: "https://mcp.example.com/mcp")!) { [self] in try answer($0) } }
    var places: [String] { now.withLock { $0.asked.map(\.place) } }

    private static func form(_ text: String) -> [String: String] { Dictionary(uniqueKeysWithValues: (URLComponents(string: "?" + text)?.queryItems ?? []).map { ($0.name, $0.value ?? "") }) }

    private func answer(_ request: URLRequest) throws -> (data: Data, status: Int) {
        try now.withLock { now in
            if now.isGone { throw URLError(.notConnectedToInternet) }
            let path = request.url!.path(), body = String(decoding: request.httpBody ?? Data(), as: UTF8.self)
            now.asked.append((path, body))
            func reply(_ fields: [String: Any], _ status: Int = 200) -> (data: Data, status: Int) { (try! JSONSerialization.data(withJSONObject: fields), status) }
            func keys() -> (data: Data, status: Int) {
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
                guard now.registers < 300, !body.contains("127.0.0.1"), let all = try? JSONSerialization.jsonObject(with: Data(body.utf8)) as? [String: Any], let back = (all["redirect_uris"] as? [String])?.first, back.hasPrefix("http://localhost") else { return (Data("<html>403</html>".utf8), now.registers < 300 ? 403 : now.registers) }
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
                (now.good, now.refresh) = ([], [])
                return (Data(), 200)
            case "/mcp":
                let access = request.value(forHTTPHeaderField: "Authorization")?.replacing("Bearer ", with: "") ?? ""
                return now.good.contains(access) ? (Data(), now.shop) : reply(["error": "unauthorized"], 401)
            default: return (Data(), 404)
            }
        }
    }

    /// You, on Zepto's page: your number, the code, and yes. Gives the address the page goes on to.
    func loggedIn(on page: URL) throws -> URL {
        let asked = Self.form(page.query(percentEncoded: true) ?? "")
        try #require(page.host() == "auth.example.com" && page.path() == "/authorize" && asked["code_challenge_method"] == "S256" && asked["response_type"] == "code" && asked["scope"] == "tools:read")
        let client = try #require(asked["client_id"]), back = try #require(asked["redirect_uri"]), challenge = try #require(asked["code_challenge"]), state = try #require(asked["state"])
        return try now.withLock {
            try #require($0.clients[client] == back)
            $0.codes["code-1"] = (client, back, challenge)
            return URL(string: "\(back)?code=code-1&state=\(state)&iss=https%3A%2F%2Fauth.example.com")!
        }
    }
}

private final class Safe: Sendable {
    let all = Mutex<[String: String]>([:])
    var vault: Phone.Vault { .init(read: { key in self.all.withLock { $0[key] } }, save: { value, key in self.all.withLock { $0[key] = value } }, forget: { key in self.all.withLock { $0[key] = nil } }) }
    var key: ZeptoKey? { all.withLock { $0["zepto"] }.flatMap { try? JSONDecoder().decode(ZeptoKey.self, from: Data($0.utf8)) } }
}

/// What the browser does with the address: it asks, and doesn't follow a `friday-login://`.
private final class Browser: NSObject, URLSessionTaskDelegate {
    func urlSession(_ session: URLSession, task: URLSessionTask, willPerformHTTPRedirection response: HTTPURLResponse, newRequest request: URLRequest) async -> URLRequest? { nil }
    static func open(_ url: URL) async throws -> (status: Int, next: String?) {
        let session = URLSession(configuration: .ephemeral, delegate: Browser(), delegateQueue: nil)
        defer { session.invalidateAndCancel() }
        let answer = try await session.data(from: url).1 as! HTTPURLResponse
        return (answer.statusCode, answer.value(forHTTPHeaderField: "Location"))
    }
}

@MainActor private struct Stage {
    let zepto = MadeUpZepto(), safe = Safe(), account: ZeptoAccount
    init() { account = ZeptoAccount(safe.vault, zepto.login) }
    func connect() async { await account.connect { [zepto] page in _ = try await Browser.open(zepto.loggedIn(on: page)) } }
}

@Test @MainActor func zeptoLogsYouIn() async throws {
    let one = Stage()
    var back: (status: Int, next: String?)?
    await one.account.connect { page in back = try await Browser.open(one.zepto.loggedIn(on: page)) }
    #expect(one.account.isConnected && one.account.news?.isGood == true && !one.account.isBusy)
    // The page closes by itself.
    #expect(back?.status == 302 && back?.next == "friday-login://done")
    #expect(one.safe.key?.access == "access-1" && one.safe.key?.refresh == "refresh-1" && one.safe.key?.client == "client-1")
    #expect(one.zepto.places == ["/.well-known/oauth-authorization-server", "/register", "/.well-known/oauth-authorization-server", "/token", "/mcp"])
    // It asks for reading only, and only says hello with the key.
    let asked = one.zepto.now.withLock { $0.asked }
    #expect(asked[1].body.contains(#""scope":"tools:read""#) && asked[1].body.contains(#""token_endpoint_auth_method":"none""#) && asked[4].body.contains("initialize") && !asked[4].body.contains("tools"))
    // The Keychain takes no spaces.
    #expect(one.safe.all.withLock { $0["zepto"] }?.allSatisfy { $0.isASCII && !$0.isWhitespace } == true)
    #expect(ZeptoAccount(one.safe.vault, one.zepto.login).isConnected)
}

@Test @MainActor func zeptoWithoutAGoodAnswerConnectsNothing() async throws {
    // You closed the page.
    var one = Stage()
    await one.account.connect { _ in throw CancellationError() }
    #expect(one.account.news?.words == "Zepto's page was closed, so nothing is connected" && one.safe.key == nil && !one.account.isConnected)
    // The page ended, but nothing came.
    await one.account.connect { _ in }
    #expect(one.account.news?.isGood == false && one.safe.key == nil)
    // Somebody else knocked, with an answer of their own.
    await one.account.connect { page in
        let right = try one.zepto.loggedIn(on: page), port = right.port!
        #expect(try await Browser.open(URL(string: "http://localhost:\(port)/callback?code=code-1&state=guess")!).status == 404)
        #expect(try await Browser.open(URL(string: "http://localhost:\(port)/favicon.ico")!).status == 404)
    }
    #expect(one.safe.key == nil && !one.zepto.places.contains("/token"))
    // You said no there.
    await one.account.connect { page in
        let right = URLComponents(url: try one.zepto.loggedIn(on: page), resolvingAgainstBaseURL: false)!, state = right.queryItems!.first { $0.name == "state" }!.value!
        _ = try await Browser.open(URL(string: "http://localhost:\(right.port!)/callback?error=access_denied&state=\(state)")!)
    }
    #expect(one.account.news?.words == "Zepto's page came back with a no, so nothing is connected" && one.safe.key == nil)
    // Zepto doesn't know Friday any more.
    one = Stage()
    one.zepto.set { $0.registers = 403 }
    await one.connect()
    #expect(one.account.news?.words == "Zepto doesn't let me ask for a login (403)")
    // No network.
    one.zepto.set { $0.isGone = true }
    await one.connect()
    #expect(one.account.news?.isGood == false && one.safe.key == nil)
}

@Test @MainActor func aZeptoKeyFridayShouldNotHoldGoesBack() async {
    // It could order.
    var one = Stage()
    one.zepto.set { $0.scope = "tools:read dev.ucp.shopping.order:manage" }
    await one.connect()
    #expect(one.account.news?.words == "Zepto gave me a key that can do more than I asked for, so I gave it back" && one.safe.key == nil && one.zepto.places.last == "/revoke" && !one.zepto.places.contains("/mcp"))
    // The shop is out of order, so nobody knows whether the key is good.
    one = Stage()
    one.zepto.set { $0.shop = 500 }
    await one.connect()
    #expect(one.account.news?.words == "Zepto doesn't answer right now (500)" && one.safe.key == nil && one.zepto.places.last == "/revoke")
    // The key would go to somebody else's server.
    one = Stage()
    one.zepto.set { $0.tokenHost = "auth.example.org" }
    await one.connect()
    #expect(one.account.news?.words == "Zepto's login works differently now, so I stopped" && one.safe.key == nil)
}

@Test @MainActor func zeptosKeyGetsOldAndEnds() async {
    let one = Stage()
    // Good for 30 seconds only.
    one.zepto.set { $0.lasts = 30 }
    await one.connect()
    await one.account.check()
    #expect(one.account.news?.words == "Still connected, with a new key" && one.safe.key?.access == "access-2" && one.safe.key?.refresh == "refresh-2")
    one.zepto.set { $0.lasts = 3600 }
    await one.account.check()
    let count = one.zepto.places.count
    await one.account.check()
    #expect(one.account.news?.words == "Still connected" && one.zepto.places.count == count + 1)
    // Zepto took it back early: a new one, without asking you.
    one.zepto.set { $0.good = [] }
    await one.account.check()
    #expect(one.account.isConnected && one.safe.key?.access == "access-4")
    // No network ends nothing, and neither does a Zepto that is out of order.
    one.zepto.set { $0.isGone = true }
    await one.account.check()
    #expect(one.account.isConnected && one.account.news?.isGood == false && one.safe.key?.access == "access-4")
    // But this does.
    one.zepto.set { ($0.isGone, $0.good, $0.refresh) = (false, [], []) }
    await one.account.check()
    #expect(!one.account.isConnected && one.safe.key == nil && one.account.news?.words == "Zepto ended the login. Connect it again.")
}

@Test @MainActor func zeptoIsForgottenEvenWithoutANetwork() async {
    var one = Stage()
    await one.connect()
    await one.account.disconnect()
    #expect(!one.account.isConnected && one.safe.key == nil && one.zepto.places.last == "/revoke" && one.account.news?.isGood == true)
    one = Stage()
    await one.connect()
    one.zepto.set { $0.isGone = true }
    await one.account.disconnect()
    #expect(!one.account.isConnected && one.safe.key == nil && one.account.news?.words.contains("couldn't tell Zepto") == true)
}

/// A key from a made-up Zepto once went to the real one, in a try with the simulator.
@Test @MainActor func aKeyGoesOnlyToWhoGaveIt() async {
    let one = Stage(), other = MadeUpZepto()
    await one.connect()
    let there = ZeptoAccount(one.safe.vault, ZeptoLogin(server: URL(string: "https://auth.example.net")!, service: URL(string: "https://mcp.example.net/mcp")!) { try await other.login.send($0) })
    #expect(one.account.isConnected && !there.isConnected)
    await there.check()
    await there.disconnect()
    #expect(other.places.isEmpty)
}

/// You looked for the code in another app, and iOS closed the door meanwhile.
@Test @MainActor func theWayBackOpensAgainAndThenCloses() async throws {
    let one = Stage()
    var port = 0
    await one.account.connect { page in
        let right = try one.zepto.loggedIn(on: page)
        port = right.port!
        await one.account.cameBack()
        #expect(one.account.door?.port == UInt16(port))
        #expect(try await Browser.open(right).status == 302)
        // Asked again, the first answer still counts.
        #expect(try await Browser.open(right).status == 302)
    }
    #expect(one.account.isConnected && one.account.door == nil)
    await #expect(throws: (any Error).self) { try await Browser.open(URL(string: "http://localhost:\(port)/callback")!) }
}

@Test func onlyARealAnswerIsRead() {
    #expect(ComeBack.fields("GET /callback?code=a%2Fb&state=c HTTP/1.1\r\nHost: localhost") == ["code": "a/b", "state": "c"])
    for wrong in ["POST /callback?code=1 HTTP/1.1", "GET /other?code=1 HTTP/1.1", "GET /callback?code=1&code=2 HTTP/1.1", "GET /callback", "", "\r\n"] { #expect(ComeBack.fields(wrong) == nil, "\(wrong)") }
    for here in ["127.0.0.1", "::1", "::ffff:127.0.0.1"] { #expect(ComeBack.isHere(.hostPort(host: .init(here), port: 1)), "\(here)") }
    for other in ["192.168.1.20", "fe80::1", "example.com"] { #expect(!ComeBack.isHere(.hostPort(host: .init(other), port: 1)), "\(other)") }
    // 32 random bytes, and nothing an address would change.
    let one = ZeptoLogin.random()
    #expect(one.count == 43 && one != ZeptoLogin.random() && one.allSatisfy { $0.isLetter || $0.isNumber || "-_".contains($0) })
}
