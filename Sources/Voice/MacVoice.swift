import AVFoundation
import FridayCore
import Speech
import Synchronization

#if os(macOS)
private let device = "Mac", settings = "System Settings"
#else
private let device = "iPhone", settings = "Settings"
#endif

/// The Mac's own voice. Always there, so Friday never falls silent.
public final class MacMouth: Mouth {
    /// One for all: each new speaker keeps threads of the Mac for itself.
    public static let shared = MacMouth()
    // It puts sentences in a row by itself.
    nonisolated(unsafe) private let speaker = AVSpeechSynthesizer()
    private init() {}
    public func load(_ progress: @escaping @Sendable (Double) -> Void) async throws { progress(1) }

    public static func voices() -> [(id: String, name: String, about: String)] {
        AVSpeechSynthesisVoice.speechVoices().filter { ["en", "hi", "mr"].contains($0.language.prefix(2)) && !$0.voiceTraits.contains(.isNoveltyVoice) }
            .sorted { ($0.quality.rawValue, $1.name) > ($1.quality.rawValue, $0.name) }.prefix(12)
            .map { ($0.identifier, $0.name, "\(Locale.current.localizedString(forIdentifier: $0.language) ?? $0.language)") }
    }

    public func say(_ text: String, voice: String, speed: Double) async throws -> (samples: [Float], rate: Double) {
        let words = AVSpeechUtterance(string: text)
        words.voice = AVSpeechSynthesisVoice(identifier: voice) ?? AVSpeechSynthesisVoice(language: "en-IN") ?? AVSpeechSynthesisVoice(language: "en-US")
        words.rate = min(AVSpeechUtteranceMaximumSpeechRate, AVSpeechUtteranceDefaultSpeechRate * Float(1 + (speed - 1) * 0.35))
        let sound = Mutex<(samples: [Float], rate: Double, isOver: Bool)>(([], 22050, false))
        return try await withCheckedThrowingContinuation { (go: CheckedContinuation<(samples: [Float], rate: Double), any Error>) in
            speaker.write(words) { buffer in
                guard let buffer = buffer as? AVAudioPCMBuffer else { return }
                let whole: (samples: [Float], rate: Double)? = sound.withLock { sound in
                    guard !sound.isOver else { return nil }
                    // An empty piece is the end.
                    if buffer.frameLength == 0 {
                        sound.isOver = true
                        return (sound.samples, sound.rate)
                    }
                    sound.rate = buffer.format.sampleRate
                    let count = Int(buffer.frameLength)
                    if let data = buffer.floatChannelData?[0] { sound.samples += UnsafeBufferPointer(start: data, count: count) }
                    else if let data = buffer.int16ChannelData?[0] { sound.samples += UnsafeBufferPointer(start: data, count: count).map { Float($0) / 32768 } }
                    return nil
                }
                if let whole {
                    if whole.samples.isEmpty { go.resume(throwing: VoiceTrouble("The Mac's voice said nothing")) } else { go.resume(returning: whole) }
                }
            }
        }
    }
}

/// Apple's own speech to text, kept on this device. For Hindi, Marathi and others that Parakeet lacks.
public struct AppleEars: Ears {
    public let name = "Apple"
    let language: String, hints: [String]

    /// `hints`: names it wouldn't know. It then finds them where they weren't said, too.
    public init(language: String, hints: [String] = ["Friday", "Hey Friday", "WhatsApp"]) { (self.language, self.hints) = (language, hints) }

    public func load(_ progress: @escaping @Sendable (Double) -> Void) async throws {
        let allowed = await withCheckedContinuation { go in SFSpeechRecognizer.requestAuthorization(answer(go)) }
        guard allowed else { throw VoiceTrouble("Speech Recognition is off for Friday in \(settings), Privacy & Security") }
        guard let recognizer = SFSpeechRecognizer(locale: Locale(identifier: language)), recognizer.supportsOnDeviceRecognition else {
            throw VoiceTrouble("This \(device) can't hear \(Locale.current.localizedString(forIdentifier: language) ?? language) without internet. Add it under \(settings), Keyboard, Dictation")
        }
        progress(1)
    }

    public func words(in samples: [Float]) async throws -> String {
        guard let recognizer = SFSpeechRecognizer(locale: Locale(identifier: language)), recognizer.supportsOnDeviceRecognition,
            let format = AVAudioFormat(commonFormat: .pcmFormatFloat32, sampleRate: 16000, channels: 1, interleaved: false),
            let buffer = AVAudioPCMBuffer(pcmFormat: format, frameCapacity: AVAudioFrameCount(samples.count))
        else { throw VoiceTrouble("This \(device) can't hear that language without internet") }
        buffer.frameLength = AVAudioFrameCount(samples.count)
        samples.withUnsafeBufferPointer { from in buffer.floatChannelData![0].update(from: from.baseAddress!, count: samples.count) }
        let request = SFSpeechAudioBufferRecognitionRequest()
        // Never to Apple's servers.
        request.requiresOnDeviceRecognition = true
        request.shouldReportPartialResults = false
        request.contextualStrings = hints
        request.append(buffer)
        request.endAudio()
        return try await withCheckedThrowingContinuation { go in
            let once = Once(go)
            _ = recognizer.recognitionTask(with: request) { result, error in
                if let result, result.isFinal { once.end(.success(result.bestTranscription.formattedString)) }
                // "No speech" is not a failure.
                else if let error { once.end((error as NSError).code == 1110 ? .success("") : .failure(error)) }
            }
        }
    }
}

private func answer(_ go: CheckedContinuation<Bool, Never>) -> @Sendable (SFSpeechRecognizerAuthorizationStatus) -> Void { { go.resume(returning: $0 == .authorized) } }

private final class Once: Sendable {
    private let go: Mutex<CheckedContinuation<String, any Error>?>
    init(_ go: CheckedContinuation<String, any Error>) { self.go = Mutex(go) }
    func end(_ result: Result<String, any Error>) { go.withLock { let one = $0; $0 = nil; return one }?.resume(with: result) }
}
