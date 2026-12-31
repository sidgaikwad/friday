import Foundation
import Observation

/// Whether you connected your Zepto account, and the way to do it.
@MainActor @Observable public final class ZeptoAccount {
    public private(set) var isConnected = false
    public private(set) var isBusy = false
    /// What came of the last thing you did here.
    public private(set) var news: (words: String, isGood: Bool)?
    /// When the page is done, iOS sees an address that begins like this and closes it.
    public static let scheme = ComeBack.scheme

    private let vault: Phone.Vault, login: ZeptoLogin
    @ObservationIgnored private(set) var door: ComeBack?
    /// The address you picked. Prices and what is there depend on it.
    public var address: String? { place?.name }
    private(set) var place: ZeptoPlace?
    /// A made-up number for this iPhone, because Zepto wants one with each change of the cart.
    @ObservationIgnored private var device = UUID().uuidString.lowercased()
    @ObservationIgnored private var talk: ZeptoShop?
    @ObservationIgnored private var renewing: Task<ZeptoKey, any Error>?
    /// Zepto ended the login by itself, and this is its word for why.
    private var ended: String?
    private struct Kept: Codable { let device: String, place: ZeptoPlace?; var ended: String? }

    init(_ vault: Phone.Vault, _ login: ZeptoLogin = .real) { (self.vault, self.login) = (vault, login); look() }

    /// While the iPhone is locked, the Keychain says nothing. So look again when you can see it.
    public func look() {
        guard !isBusy else { return }
        isConnected = key != nil
        // The Keychain takes no spaces, and an address has some.
        guard place == nil, let kept = vault.read("zepto-place").flatMap({ Data(base64Encoded: $0) }).flatMap({ try? JSONDecoder().decode(Kept.self, from: $0) }) else { return }
        (device, place, ended) = (kept.device, kept.place, kept.ended)
    }

    /// Why Friday can't get at a cart there.
    public var why: String { ended == nil ? "Zepto isn't connected on this iPhone" : "Zepto ended the login" }
    /// The same for Settings, with Zepto's own word for it.
    public var hasEndedWhy: String? { isConnected ? nil : ended.map { "Zepto ended the login\($0.isEmpty ? "" : ". Its word for why: \($0)")" } }

    // MARK: Shopping

    var shop: ZeptoShop {
        if let talk { return talk }
        let new = ZeptoShop(login, device: device) { [weak self] refused in
            // A locked iPhone gives no key. That ends nothing.
            guard let self, let key else { throw PhoneTrouble("I can't get at my key for Zepto. Unlock your iPhone, or connect Zepto again in Settings") }
            let isOld = key.until.map { $0 < .now.addingTimeInterval(60) } ?? false
            return isOld || key.access == refused ? try await renew(key).access : key.access
        }
        talk = new
        return new
    }

    func keep(_ place: ZeptoPlace?) { self.place = place; keep() }
    private func keep() { if let all = try? JSONEncoder().encode(Kept(device: device, place: place, ended: ended)) { try? vault.save(all.base64EncodedString(), "zepto-place") } }
    /// Next time it asks you which address you mean.
    public func forgetAddress() { keep(nil) }

    /// Zepto doesn't take the key any more.
    func hasEnded(_ word: String? = nil) {
        vault.forget("zepto")
        (isConnected, talk, ended) = (false, nil, word ?? "")
        keep()
    }

    /// Each old key gets only one new one, so nobody may ask for it twice.
    private func renew(_ old: ZeptoKey) async throws -> ZeptoKey {
        if let renewing { return try await renewing.value }
        let work = Task { try await login.fresh(old) }
        renewing = work
        defer { renewing = nil }
        let new = try await work.value
        // You disconnected meanwhile.
        guard key == old else { _ = await login.giveBack(new); throw ZeptoEnded() }
        // The old one may be worthless now, so this comes first.
        try keep(new)
        return new
    }

    /// `show` brings up Zepto's page, and comes back when that is done or you closed it. `again`: the key it has isn't good enough.
    public func connect(again: Bool = false, _ show: @MainActor (URL) async throws -> Void) async {
        guard !isConnected || again else { return }
        await work {
            let door = try await ComeBack()
            self.door = door
            defer { door.close(); self.door = nil }
            let going = try await login.begin(port: door.port)
            door.expects(going.state)
            do { try await show(going.page) } catch { guard door.answer != nil else { throw PhoneTrouble("Zepto's page was closed, so nothing is connected") } }
            guard let answer = door.answer else { throw PhoneTrouble("Zepto's page didn't come back with an answer") }
            let key = try await login.finish(answer, going)
            if let old = self.key { _ = await login.giveBack(old) }
            do {
                guard try await login.works(key) else { throw PhoneTrouble("Zepto gave me a key, but its shop doesn't take it") }
                try keep(key)
            } catch {
                _ = await login.giveBack(key)
                throw error
            }
            // What it knew of the talk before belongs to the old key.
            (talk, ended) = (nil, nil)
            keep()
            return "Connected. Zepto takes the key."
        }
    }

    /// Asks Zepto whether the key is still good, and gets a new one if it is too old.
    public func check() async {
        await work {
            guard let key else { throw ZeptoEnded() }
            if key.until.map({ $0 > .now.addingTimeInterval(60) }) ?? true, try await login.works(key) { return "Still connected" }
            let new = try await renew(key)
            guard try await login.works(new) else { throw ZeptoEnded() }
            return "Still connected, with a new key"
        }
    }

    public func disconnect() async {
        await work {
            let key = key
            hasEnded()
            // Your address goes too.
            vault.forget("zepto-place")
            (place, device, ended) = (nil, UUID().uuidString.lowercased(), nil)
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
        do { news = (try await what(), true) } catch let end as ZeptoEnded {
            hasEnded(end.word)
            news = ("\(why). Connect it again.", false)
        } catch let error as PhoneTrouble { news = ("\(error)", false) } catch { news = ("That didn't work. The iPhone says: \(error.localizedDescription)", false) }
    }
}
