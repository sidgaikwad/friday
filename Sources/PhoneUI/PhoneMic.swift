import AVFoundation
import PhoneKit
import Synchronization

/// The iPhone's one microphone. "Hey Friday" and what you say after it both use it, so it needn't close in between:
/// in the background an iPhone lets nobody open it again.
@MainActor
final class PhoneMic {
    static let shared = PhoneMic()
    enum User: Hashable { case waker, ears }
    typealias Hear = @Sendable (AVAudioPCMBuffer) -> Void

    /// Read on the sound thread.
    private final class Users: Sendable { let all = Mutex<[User: Hear]>([:]) }
    private let users = Users()
    private var engine: AVAudioEngine?
    private var watch: [any NSObjectProtocol] = []

    /// It listens for its name, so nobody else may change how sound works.
    var isKept: Bool { users.all.withLock { $0[.waker] != nil } }
    var isOpen: Bool { engine?.isRunning == true }

    /// The format the sound comes in.
    @discardableResult
    func open(_ user: User, _ hear: @escaping Hear) throws -> AVAudioFormat {
        let wasKept = isKept
        users.all.withLock { $0[user] = hear }
        if let engine, engine.isRunning, wasKept || user == .ears { return engine.inputNode.outputFormat(forBus: 0) }
        do { return try start() } catch { users.all.withLock { $0[user] = nil }; if users.all.withLock({ $0.isEmpty }) { end() }; throw error }
    }

    func close(_ user: User) {
        let isEmpty = users.all.withLock { $0[user] = nil; return $0.isEmpty }
        guard isEmpty else { return }
        end()
        #if os(iOS)
        // Music may go back to how it was.
        if user == .waker { try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation) }
        #endif
    }

    /// After a call, or when headphones came or went.
    func reopen() throws {
        guard users.all.withLock({ !$0.isEmpty }) else { return }
        do { try start(); tell("the microphone started again") } catch { tell("the microphone didn't start again: \(error)"); throw error }
    }

    @discardableResult
    private func start() throws -> AVAudioFormat {
        end()
        #if os(iOS)
        let session = AVAudioSession.sharedInstance()
        // While it waits for its name, music goes on, and at full quality.
        try session.setCategory(.playAndRecord, mode: .default, options: isKept ? [.mixWithOthers, .defaultToSpeaker, .allowBluetoothA2DP] : [.defaultToSpeaker, .duckOthers, .allowBluetoothHFP])
        try session.setActive(true)
        #endif
        let engine = AVAudioEngine(), format = engine.inputNode.outputFormat(forBus: 0)
        guard format.sampleRate > 0, format.channelCount > 0 else { throw PhoneTrouble("There is no microphone") }
        engine.inputNode.installTap(onBus: 0, bufferSize: 1024, format: format, block: Self.tap(users))
        engine.prepare()
        do { try engine.start() } catch { throw PhoneTrouble("The microphone didn't start. Is a call going on?") }
        self.engine = engine
        watch = [NotificationCenter.default.addObserver(forName: .AVAudioEngineConfigurationChange, object: engine, queue: .main) { _ in tell("the sound changed"); Task { @MainActor in try? await Task.sleep(for: .milliseconds(300)); try? PhoneMic.shared.reopen() } }]
        #if os(iOS)
        watch.append(NotificationCenter.default.addObserver(forName: AVAudioSession.interruptionNotification, object: nil, queue: .main) { note in
            tell("interrupted: \(note.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt ?? 9)")
            guard note.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt == AVAudioSession.InterruptionType.ended.rawValue else { return }
            Task { @MainActor in try? PhoneMic.shared.reopen() }
        })
        #endif
        return format
    }

    private func end() {
        for one in watch { NotificationCenter.default.removeObserver(one) }
        watch = []
        if let engine { engine.inputNode.removeTap(onBus: 0); engine.stop() }
        engine = nil
    }

    // Made outside of the main actor, because the phone calls it on its sound thread.
    private nonisolated static func tap(_ users: Users) -> AVAudioNodeTapBlock { { buffer, _ in for hear in users.all.withLock({ Array($0.values) }) { hear(buffer) } } }
}

/// At the end of iOS's own "Hey Friday". If sound is still open then and the star isn't there, iOS ends Friday on the spot.
/// The star can be missing: you turned Live Activities off for Friday, or swiped it away.
@MainActor
public func letGoOfSound(_ phone: Phone, hasStar: Bool) {
    #if os(iOS)
    guard !phone.isCalled else { return }
    if !hasStar {
        phone.deafen()
        // In front of you it can listen again once this is over.
        Task { try? await Task.sleep(for: .seconds(1)); phone.updateWaking() }
    }
    if !PhoneMic.shared.isOpen { try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation) }
    #endif
}
