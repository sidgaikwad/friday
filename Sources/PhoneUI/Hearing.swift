import AVFoundation
import FridayCore
import PhoneKit
import Speech
import Synchronization
import Voice
#if os(iOS)
import UIKit
#endif

/// Apple's speech to text, on this iPhone. The sound never leaves it. It stops when you stop talking.
@MainActor
public final class Hearing: PhoneEars {
    private let mic = OpenMic()
    /// Which sentence it listens to. The phone's answers about an older one come too late.
    private var turn = 0, span = Span.sentence
    private var request: SFSpeechAudioBufferRecognitionRequest?
    private var task: SFSpeechRecognitionTask?
    private var out: AsyncThrowingStream<Heard, any Error>.Continuation?
    private var quiet: Task<Void, Never>?
    private var heard = ""
    /// What it hears, only while somebody wants to know whose voice it is.
    private var kept: Kept?

    public init() {}

    public var isAllowed: Bool { AVCaptureDevice.authorizationStatus(for: .audio) == .authorized && SFSpeechRecognizer.authorizationStatus() == .authorized }

    public var isRefused: Bool { [.denied, .restricted].contains(AVCaptureDevice.authorizationStatus(for: .audio)) || [.denied, .restricted].contains(SFSpeechRecognizer.authorizationStatus()) }

    public static func languages() -> [(id: String, name: String)] {
        SFSpeechRecognizer.supportedLocales().filter { SFSpeechRecognizer(locale: $0)?.supportsOnDeviceRecognition == true }.map { ($0.identifier, Locale.current.localizedString(forIdentifier: $0.identifier) ?? $0.identifier) }.sorted { $0.1 < $1.1 }
    }

    public func listen(_ language: String, withSound: Bool, _ span: Span) -> AsyncThrowingStream<Heard, any Error> {
        // What waits behind the sentence before is only for whoever goes on from there.
        if span == .fromBehind { quit() } else { close() }
        turn += 1
        self.span = span
        kept = withSound ? Kept() : nil
        let (stream, out) = AsyncThrowingStream.makeStream(of: Heard.self)
        self.out = out
        heard = ""
        Task { [turn] in do { try await open(language, turn) } catch { if turn == self.turn { end(.lost, error) } } }
        return stream
    }

    /// Takes what was said so far.
    public func stop() {
        guard let request else { if out != nil { end(.lost) }; return }
        mic.over(.tapped)
        request.endAudio()
        wait(0.8, .lost)
    }

    private func open(_ language: String, _ mine: Int) async throws {
        guard await AVCaptureDevice.requestAccess(for: .audio) else { throw PhoneTrouble("I'm not allowed to use the microphone yet. You can turn it on in the Settings app, under Friday") }
        guard await withCheckedContinuation({ go in SFSpeechRecognizer.requestAuthorization(answer(go)) }) else { throw PhoneTrouble("I'm not allowed to turn speech into text yet. You can turn it on in the Settings app, under Friday") }
        // You may have changed your mind while you were asked.
        guard out != nil, turn == mine else { return }
        guard let recognizer = SFSpeechRecognizer(locale: Locale(identifier: language)) ?? SFSpeechRecognizer(), recognizer.isAvailable else { throw PhoneTrouble("I can't hear that language yet") }
        guard recognizer.supportsOnDeviceRecognition else { throw PhoneTrouble("This iPhone can't hear that language without the internet yet. Add it under Settings, General, Keyboard, Dictation, or pick another one") }
        let request = SFSpeechAudioBufferRecognitionRequest()
        request.requiresOnDeviceRecognition = true
        request.contextualStrings = ["Friday", "Hey Friday", "WhatsApp", "on my Mac"]
        request.addsPunctuation = true
        guard let out else { return }
        self.request = request
        // Before the microphone: what waited behind the sentence before comes at once.
        task = recognizer.recognitionTask(with: request, resultHandler: result { [weak self, mine = ObjectIdentifier(request)] words, at, isFinal, error in
            // The one before may still have something to say.
            guard let self, self.request.map(ObjectIdentifier.init) == mine else { return }
            got(words, at, isFinal, error)
        })
        try mic.open(span, tap(request, out, kept))
        out.yield(.ready)
        wait(7, .quiet)
    }

    private func got(_ words: String?, _ at: ContinuousClock.Instant, _ isFinal: Bool, _ error: (any Error)?) {
        guard task != nil else { return }
        if let words, !words.isEmpty, words != heard {
            heard = words
            out?.yield(.words(words, at: at))
            mic.words(at: at)
            // Long enough to think of a word, short enough not to wait for. Behind a yes the two seconds count, and who waits says when they are over.
            if span != .fromBehind { wait(1.3, .quiet) }
        }
        guard let how = OpenMic.End(isFinal: isFinal, error: (error as? NSError)?.code, knewWords: !heard.isEmpty) else { return }
        end(how, heard.isEmpty && how == .lost ? PhoneTrouble("I couldn't hear that. Please try again") : nil)
    }

    private func wait(_ seconds: Double, _ how: OpenMic.End) {
        quiet?.cancel()
        quiet = Task { try? await Task.sleep(for: .seconds(seconds)); if !Task.isCancelled { end(how) } }
    }

    private func end(_ how: OpenMic.End, _ error: (any Error)? = nil) {
        if let kept, error == nil { out?.yield(.sound(kept.voice)) }
        if how == .lost { out?.yield(.missed) }
        if let error { out?.finish(throwing: error) }
        if error == nil { mic.over(how) } else { mic.close() }
        quit()
    }

    public func close() { quit(); mic.close() }

    private func quit() {
        quiet?.cancel(); quiet = nil
        let old = (task, out)
        (task, out, kept, request) = (nil, nil, nil, nil)
        old.0?.cancel()
        old.1?.finish()
    }
}

extension AsyncThrowingStream where Element == VoicePiece, Failure == any Error {
    /// The same, the way the loudspeaker wants it.
    var sounds: AsyncThrowingStream<Sound, any Error> {
        let (stream, out) = AsyncThrowingStream<Sound, any Error>.makeStream()
        let work = Task { do { for try await one in self { out.yield((one.samples, one.rate)) }; out.finish() } catch { out.finish(throwing: error) } }
        out.onTermination = { _ in work.cancel() }
        return stream
    }
}

/// The last 8 seconds of sound, in memory only.
final class Kept: Sendable {
    private let all = Mutex<[Float]>([])
    func add(_ new: [Float]) { all.withLock { $0 = Array(($0 + new).suffix(8 * 16000)) } }

    /// Without the silence around it: that would only blur whose voice it is.
    var voice: [Float] {
        let all = all.withLock { $0 }, step = 800
        let loud = stride(from: 0, to: all.count, by: step).map { start in (all[start..<min(all.count, start + step)].reduce(0) { $0 + $1 * $1 } / Float(step)).squareRoot() }
        guard let most = loud.max(), most > 0, let first = loud.firstIndex(where: { $0 > most * 0.12 }), let last = loud.lastIndex(where: { $0 > most * 0.12 }) else { return all }
        return Array(all[max(0, (first - 4) * step)..<min(all.count, (last + 5) * step)])
    }
}

// Made outside of the main actor, because the phone calls them on its own threads.
private func answer(_ go: CheckedContinuation<Bool, Never>) -> @Sendable (SFSpeechRecognizerAuthorizationStatus) -> Void { { go.resume(returning: $0 == .authorized) } }
private func tap(_ request: SFSpeechAudioBufferRecognitionRequest, _ out: AsyncThrowingStream<Heard, any Error>.Continuation, _ kept: Kept?) -> OpenMic.Take {
    nonisolated(unsafe) let request = request
    let keep = kept.map { kept in Waker.samples { kept.add($0) } }
    return { buffer, isBefore, isMissed in
        request.append(buffer)
        if isMissed { out.yield(.missed) }
        keep?(buffer)
        guard let data = buffer.floatChannelData?[0], buffer.frameLength > 0 else { return }
        let sum = UnsafeBufferPointer(start: data, count: Int(buffer.frameLength)).reduce(0) { $0 + $1 * $1 }
        let loud = min(1, Double((sum / Float(buffer.frameLength)).squareRoot()) * 9)
        out.yield(isBefore ? .before(loud) : .loud(loud, at: .now))
    }
}
private func result(_ got: @escaping @MainActor @Sendable (String?, ContinuousClock.Instant, Bool, (any Error)?) -> Void) -> @Sendable (SFSpeechRecognitionResult?, (any Error)?) -> Void {
    { result, error in
        let words = result?.bestTranscription.formattedString, isFinal = result?.isFinal == true, now = ContinuousClock.now
        Task { @MainActor in got(words, now, isFinal, error) }
    }
}

/// The iPhone's own voice.
@MainActor
public final class Speaking: NSObject, PhoneMouth, AVSpeechSynthesizerDelegate {
    private let speaker = AVSpeechSynthesizer()
    private var going: CheckedContinuation<Void, Never>?
    private let chime = Chime(), loud = Loudspeaker()
    private var turn = 0

    public override init() { super.init(); speaker.delegate = self }

    /// The best ones first. More can be added in the phone's settings.
    /// iOS can take seconds for this list. On the main thread Friday would stand still, and once iOS ended it for that.
    public nonisolated static func voices() async -> [(id: String, name: String, about: String)] {
        await Task.detached { list() }.value
    }
    private nonisolated static func list() -> [(id: String, name: String, about: String)] {
        AVSpeechSynthesisVoice.speechVoices().filter { ["en", "hi", "mr"].contains($0.language.prefix(2)) && !$0.voiceTraits.contains(.isNoveltyVoice) }
            .sorted { ($0.quality.rawValue, $1.name) > ($1.quality.rawValue, $0.name) }
            .map { ($0.identifier, $0.name, (Locale.current.localizedString(forIdentifier: $0.language) ?? $0.language) + ($0.quality == .default ? "" : $0.quality == .premium ? ", best" : ", better")) }
    }

    public func say(_ words: String, voice: String, speed: Double) async {
        openUp()
        let mine = turn
        if let sound = await PhoneVoices.shared.sound(words, voice, speed: speed, isInFront: isInFront) {
            guard turn == mine else { return }
            if (try? await loud.play(sound.samples, rate: sound.rate)) != nil { return quiet() }
        }
        guard turn == mine else { return }
        let one = AVSpeechUtterance(string: words)
        // Hindi words need a voice that can read them.
        let isIndian = words.unicodeScalars.contains { (0x0900...0x097F).contains($0.value) }
        let picked = AVSpeechSynthesisVoice(identifier: voice)
        if isIndian, picked?.language.hasPrefix("en") != false { one.voice = AVSpeechSynthesisVoice(language: "hi-IN") } else if let picked { one.voice = picked } else {
            let best = await Self.voices().first { $0.about.hasSuffix("best") }
            guard turn == mine else { return }
            one.voice = best.flatMap { AVSpeechSynthesisVoice(identifier: $0.id) } ?? AVSpeechSynthesisVoice(language: "en-IN")
        }
        one.rate = min(AVSpeechUtteranceMaximumSpeechRate, AVSpeechUtteranceDefaultSpeechRate * Float(1 + (speed - 1) * 0.35))
        await withCheckedContinuation { go in
            going = go
            speaker.speak(one)
        }
        quiet()
    }

    public func getReady(_ voice: String) { PhoneVoices.shared.warmUp(voice) }

    public func play(_ pieces: AsyncThrowingStream<VoicePiece, any Error>) async -> Bool {
        openUp()
        let mine = turn
        do { try await loud.play(pieces.sounds) } catch { if turn == mine { return false } }
        if turn == mine { quiet() }
        return true
    }

    /// What was said before ends, and this may be heard.
    private func openUp() {
        hush()
        #if os(iOS)
        // While it listens for its name, the way sound works stays as it is.
        if !PhoneMic.shared.isKept {
            try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .spokenAudio, options: .duckOthers)
            try? AVAudioSession.sharedInstance().setActive(true)
        }
        #endif
        turn += 1
    }

    private var isInFront: Bool {
        #if os(iOS)
        UIApplication.shared.applicationState != .background
        #else
        true
        #endif
    }

    /// Music may go on.
    private func quiet() {
        #if os(iOS)
        if going == nil, !loud.isPlaying, !speaker.isSpeaking, !PhoneMic.shared.isKept { try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation) }
        #endif
    }

    public func play(_ sound: PhoneSound) {
        #if os(iOS)
        // Quiet when the iPhone is on silent, and music goes on.
        if !PhoneMic.shared.isOpen { try? AVAudioSession.sharedInstance().setCategory(.ambient, options: .mixWithOthers) }
        #endif
        let kind: Chime.Kind = switch sound { case .listen: .listen; case .ask: .ask; case .done: .done; case .stop: .stop }
        chime.play(kind)
    }

    public func hush() {
        turn += 1
        loud.stop()
        if speaker.isSpeaking { speaker.stopSpeaking(at: .immediate) }
        let go = going
        going = nil
        go?.resume()
    }

    private func ended() { let go = going; going = nil; go?.resume() }
    public nonisolated func speechSynthesizer(_ speaker: AVSpeechSynthesizer, didFinish words: AVSpeechUtterance) { Task { @MainActor in ended() } }
}
