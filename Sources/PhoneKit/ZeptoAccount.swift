import Foundation
import Observation

/// Whether you connected your Zepto account, and the way to do it. So far Friday only holds the key: it looks nothing up with it, and changes nothing.
@MainActor @Observable public final class ZeptoAccount {
    public private(set) var isConnected = false
    public private(set) var isBusy = false
    /// What came of the last thing you did here.
    public private(set) var news: (words: String, isGood: Bool)?
    /// When the page is done, iOS sees an address that begins like this and closes it.
    public static let scheme = ComeBack.scheme

    private let vault: Phone.Vault, login: ZeptoLogin
    @ObservationIgnored private(set) var door: ComeBack?

    init(_ vault: Phone.Vault, _ login: ZeptoLogin = .real) { (self.vault, self.login) = (vault, login); look() }

    /// While the iPhone is locked, the Keychain says nothing. So look again when you can see it.
    public func look() { if !isBusy { isConnected = key != nil } }

    /// `show` brings up Zepto's page, and comes back when that is done or you closed it.
    public func connect(_ show: @MainActor (URL) async throws -> Void) async {
        guard !isConnected else { return }
        await work {
            let door = try await ComeBack()
            self.door = door
            defer { door.close(); self.door = nil }
            let going = try await login.begin(port: door.port)
            door.expects(going.state)
            do { try await show(going.page) } catch { guard door.answer != nil else { throw PhoneTrouble("Zepto's page was closed, so nothing is connected") } }
            guard let answer = door.answer else { throw PhoneTrouble("Zepto's page didn't come back with an answer") }
            let key = try await login.finish(answer, going)
            do {
                guard try await login.works(key) else { throw PhoneTrouble("Zepto gave me a key, but its shop doesn't take it") }
                try keep(key)
            } catch {
                _ = await login.giveBack(key)
                throw error
            }
            return "Connected. Zepto takes the key."
        }
    }

    /// Asks Zepto whether the key is still good, and gets a new one if it is too old.
    public func check() async {
        await work {
            guard let key else { throw ZeptoEnded() }
            if key.until.map({ $0 > .now.addingTimeInterval(60) }) ?? true, try await login.works(key) { return "Still connected" }
            let new = try await login.fresh(key)
            // The old one may be worthless now, so this comes first.
            try keep(new)
            guard try await login.works(new) else { throw ZeptoEnded() }
            return "Still connected, with a new key"
        }
    }

    public func disconnect() async {
        await work {
            let key = key
            vault.forget("zepto")
            isConnected = false
            if let key, await !login.giveBack(key) { return "I deleted the key here. I couldn't tell Zepto, so there it may stay good for a while" }
            return "Disconnected. The key is deleted."
        }
    }

    /// You are back in Friday while Zepto's page is still open.
    public func cameBack() async { await door?.reopen() }

    private var key: ZeptoKey? {
        guard let key = vault.read("zepto").flatMap({ try? JSONDecoder().decode(ZeptoKey.self, from: Data($0.utf8)) }), key.server == login.server.absoluteString else { return nil }
        return key
    }

    private func keep(_ key: ZeptoKey) throws {
        try vault.save(String(decoding: JSONEncoder().encode(key), as: UTF8.self), "zepto")
        isConnected = true
    }

    private func work(_ what: () async throws -> String) async {
        guard !isBusy else { return }
        (isBusy, news) = (true, nil)
        defer { isBusy = false }
        do { news = (try await what(), true) } catch is ZeptoEnded {
            vault.forget("zepto")
            isConnected = false
            news = ("Zepto ended the login. Connect it again.", false)
        } catch let error as PhoneTrouble { news = ("\(error)", false) } catch { news = ("That didn't work. The iPhone says: \(error.localizedDescription)", false) }
    }
}
