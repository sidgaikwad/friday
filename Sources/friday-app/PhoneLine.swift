import AppKit
import Brains
import FridayUI
import MacLink

/// Waits for your iPhone, and hands over what it asks for. Off until you turn it on.
@MainActor final class PhoneLine {
    private let model: AppModel
    private var host: LinkHost?
    private var call: LinkHost.Call?
    /// What the iPhone's app understands.
    private var version = 1, plays = false
    private var retry: Task<Void, Never>?
    private let secret = "iPhone", known = "iPhoneIsPaired"
    var heard: (ToMac) -> Void = { _ in }
    /// It has said its name, so it can be told things.
    var came: () -> Void = {}
    /// It is gone. Nobody waits for an answer there any more.
    var left: () -> Void = {}

    init(_ model: AppModel) {
        self.model = model
        // After sleep the network is a new one.
        NSWorkspace.shared.notificationCenter.addObserver(forName: NSWorkspace.didWakeNotification, object: nil, queue: .main) { [weak self] _ in MainActor.assumeIsolated { if self?.host != nil { self?.open() } } }
    }

    func turn(_ isOn: Bool) { isOn ? open() : close() }

    /// For trying it out: a code that is never kept.
    func tryOut() -> String? {
        let pairing = Pairing(mac: "Practice Mac")
        host = try? LinkHost(pairing) { line in Task { @MainActor [weak self] in await self?.take(line, isPractice: true) } }
        return host == nil ? nil : pairing.code
    }

    func send(_ message: ToPhone) { if message.since <= version { call?.send(message) } }

    /// So that you can pick one on the iPhone.
    func tell(_ voices: [MacVoice]) { if plays { call?.send(.voices(voices)) } }

    /// A new secret, so the old one opens nothing any more.
    func forget() {
        close()
        KeyStore.forget(secret)
        UserDefaults.standard.removeObject(forKey: known)
        if model.settings.iPhone { open() }
    }

    private func close() {
        retry?.cancel()
        host?.close()
        call?.close()
        (host, call) = (nil, nil)
        model.iPhone = PairedPhone()
        left()
    }

    private func open() {
        retry?.cancel()
        host?.close()
        host = nil
        do {
            let isPaired = UserDefaults.standard.bool(forKey: known)
            let pairing: Pairing
            if let old = KeyStore.read(secret).flatMap(Pairing.init(code:)) { pairing = old } else {
                // An iPhone that knew the lost secret has to scan again.
                pairing = Pairing(mac: Host.current().localizedName ?? "Mac")
                try KeyStore.save(pairing.code, for: secret)
                UserDefaults.standard.removeObject(forKey: known)
            }
            let knows = isPaired && UserDefaults.standard.bool(forKey: known)
            model.iPhone = PairedPhone(code: knows ? nil : pairing.code, isPaired: knows, isHere: call != nil)
            host = try LinkHost(pairing, isOpen: { isOpen in Task { @MainActor [weak self] in self?.changed(isOpen) } }, called: { line in Task { @MainActor [weak self] in await self?.take(line) } })
        } catch {
            model.iPhone.trouble = "I couldn't wait for your iPhone: \(error)"
            again()
        }
    }

    private func changed(_ isOpen: Bool) {
        guard host != nil else { return }
        if isOpen { retry?.cancel(); model.iPhone.trouble = nil } else { again() }
    }

    /// Without a network there is nothing to wait on, so it tries again a little later.
    private func again() {
        retry?.cancel()
        retry = Task {
            try? await Task.sleep(for: .seconds(8))
            if !Task.isCancelled, model.settings.iPhone { open() }
        }
    }

    private func take(_ line: LinkHost.Call, isPractice: Bool = false) async {
        for await message in line.incoming {
            if call === line { heard(message); continue }
            // First its name and version, then everything else.
            guard model.settings.iPhone || isPractice, case .hello(let version, _, let plays) = message, linkVersions.contains(version) else { break }
            let old = call
            (call, self.version, self.plays) = (line, version, plays == true)
            old?.close()
            if !isPractice { UserDefaults.standard.set(true, forKey: known) }
            model.iPhone = PairedPhone(isPaired: true, isHere: true)
            line.send(.hello(version: linkVersion, mac: Host.current().localizedName ?? "Mac", brain: model.services.first { $0.id == model.settings.brain }?.name ?? ""))
            if let use = model.planUse { line.send(.plan(use)) }
            came()
        }
        line.close()
        guard call === line else { return }
        call = nil
        model.iPhone.isHere = false
        left()
    }
}
