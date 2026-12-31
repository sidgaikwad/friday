import Brains
import Foundation
import Network
import Testing
@testable import PhoneKit

@MainActor private struct Stage {
    let zepto = MadeUpZepto(), safe = ZeptoSafe(), account: ZeptoAccount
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
    // It asks for no more than a cart needs, and only says hello with the key.
    let asked = one.zepto.now.withLock { $0.asked }
    #expect(asked[1].body.contains(#""scope":"tools:read tools:write""#) && asked[1].body.contains(#""token_endpoint_auth_method":"none""#) && asked[4].body.contains("initialize") && !asked[4].body.contains("tools"))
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
    // The next start of the app still knows why.
    #expect(ZeptoAccount(one.safe.vault, one.zepto.login).hasEndedWhy == "Zepto ended the login. Its word for why: invalid_grant")
    await one.connect()
    #expect(one.account.isConnected && one.account.hasEndedWhy == nil && one.account.why == "Zepto isn't connected on this iPhone")
}

/// The key it has isn't good enough, so you log in once more.
@Test @MainActor func aSecondZeptoLoginTakesThePlaceOfTheFirst() async {
    let one = Stage()
    await one.connect()
    await one.connect()
    #expect(one.safe.key?.access == "access-1")
    await one.account.connect(again: true) { [zepto = one.zepto] page in _ = try await Browser.open(zepto.loggedIn(on: page)) }
    #expect(one.safe.key?.access == "access-2" && one.account.isConnected && one.zepto.now.withLock { $0.good } == ["access-2"])
    // You close the page: the first one stays.
    await one.account.connect(again: true) { _ in throw CancellationError() }
    #expect(one.safe.key?.access == "access-2" && one.account.isConnected && one.account.news?.isGood == false)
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
