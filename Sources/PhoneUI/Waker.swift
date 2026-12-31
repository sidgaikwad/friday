import AVFoundation
import FridayCore
import PhoneKit
import Speech
import Synchronization
import Voice

/// Listens for "Hey Friday" on this iPhone. A small model finds where somebody talks, and only that is turned into words. Nothing is kept.
@MainActor
public final class Waker: PhoneWaker {
    private let listener = Listener(), print = VoicePrint()
    private var work: Task<Void, Never>?
    private var out: AsyncStream<Overheard>.Continuation?

    public init() {}

    public func open(_ language: String) async throws -> AsyncStream<Overheard> {
        close()
        guard await AVCaptureDevice.requestAccess(for: .audio) else { throw PhoneTrouble("I'm not allowed to use the microphone. You can turn it on in the Settings app, under Friday") }
        let ears = AppleEars(language: language), strict = AppleEars(language: language, hints: [])
        do { try await ears.load { _ in } } catch { throw PhoneTrouble("\(error)") }
        do { try await listener.load() } catch { throw PhoneTrouble("I need the internet once for this, to get a small model of 1 MB") }
        try Task.checkCancellation()
        await listener.reset()
        let (pieces, feed) = AsyncStream.makeStream(of: [Float].self, bufferingPolicy: .bufferingNewest(400))
        let (stream, out) = AsyncStream.makeStream(of: Overheard.self, bufferingPolicy: .bufferingNewest(4))
        try PhoneMic.shared.open(.waker, Self.samples(feed))
        self.out = out
        work = Task { [listener] in
            var since = Date.now, count = 0, loudest: Float = 0
            for await piece in pieces {
                loudest = max(loudest, piece.lazy.map(abs).max() ?? 0)
                let heard: [Listener.Heard]
                do { heard = try await listener.add(piece) } catch { tell("detector: \(error)"); continue }
                count += 1
                if count % 100 == 0 { tell("\(count) pieces of sound, the loudest \(loudest)"); loudest = 0 }
                for one in heard {
                    switch one {
                    case .began: since = .now
                    case .sentence(let sound):
                        // The next words may come while these are read.
                        let began = since
                        Task {
                            var words = ""
                            do { words = try await ears.words(in: sound) } catch { tell("ears: \(error)") }
                            // Told to expect its name, they find it in a cough or a slammed door too. So it must also be there for ears that weren't told.
                            if WakeWord.request(in: words) != nil {
                                do { if !WakeWord.isNamed(in: try await strict.words(in: sound)) { words = ""; tell("its name was only a guess") } } catch { words = ""; tell("ears: \(error)") }
                            }
                            tell("a sentence, \(WakeWord.request(in: words) == nil ? "not for me" : "for me")")
                            out.yield(Overheard(words, sound: sound, since: began))
                        }
                    }
                }
            }
        }
        return stream
    }

    public func close() {
        PhoneMic.shared.close(.waker)
        work?.cancel(); work = nil
        out?.finish(); out = nil
    }

    public func learn(_ sentences: [[Float]]) async throws -> [Float] {
        do { return try await print.learn(sentences) } catch { throw PhoneTrouble("I need the internet once for this, to get a small model of 13 MB") }
    }

    public func ready() async { await print.ready() }

    public func isSame(_ sound: [Float], as mine: [Float], isAnswer: Bool) async -> Bool {
        do {
            let likeness = VoicePrint.likeness(try await print.numbers(of: sound), mine)
            tell("voice: \(likeness)")
            return likeness >= (isAnswer ? VoicePrint.same(answer: sound) : VoicePrint.same)
        } catch { tell("voice: \(error)"); return false }
    }

    /// The microphone's format can change on the way, with headphones.
    nonisolated static func samples(_ feed: AsyncStream<[Float]>.Continuation) -> PhoneMic.Hear { samples { feed.yield($0) } }
    /// Any sound as 16,000 numbers for each second, the way the small models want it.
    nonisolated static func samples(_ take: @escaping @Sendable ([Float]) -> Void) -> PhoneMic.Hear {
        final class Now: Sendable { let one = Mutex<(rate: Double, channels: UInt32, convert: Converter)?>(nil) }
        let now = Now()
        return { buffer in
            let format = buffer.format
            nonisolated(unsafe) let buffer = buffer
            let samples: [Float] = now.one.withLock { one in
                if one == nil || one!.rate != format.sampleRate || one!.channels != format.channelCount {
                    guard let to = AVAudioFormat(commonFormat: .pcmFormatFloat32, sampleRate: 16000, channels: 1, interleaved: false), let new = Converter(format, to) else { return [] }
                    one = (format.sampleRate, format.channelCount, new)
                }
                return one!.convert(buffer)
            }
            if !samples.isEmpty { take(samples) }
        }
    }
}

/// Each step, for whoever starts Friday from a computer with FRIDAY_TELLS=1. Never your words.
func tell(_ what: String) {
    guard ProcessInfo.processInfo.environment["FRIDAY_TELLS"] != nil else { return }
    Swift.print("waker:", what)
    fflush(stdout)
}
