import AVFoundation
import FluidAudio
import Foundation
import FridayCore

/// Turns speech into text. Samples are 16,000 per second, one channel.
public protocol Ears: Sendable {
    var name: String { get }
    /// Gets everything ready. The first time that can be a download; `progress` is 0 to 1.
    func load(_ progress: @escaping @Sendable (Double) -> Void) async throws
    func words(in samples: [Float]) async throws -> String
}

/// Parakeet: 25 European languages, on this device.
public actor ParakeetEars: Ears {
    public nonisolated let name = "Parakeet"
    private var manager: AsrManager?
    private let kind: LocalEars

    public init(_ kind: LocalEars = .parakeet) { self.kind = kind }

    static func isHere(_ kind: LocalEars) -> Bool { AsrModels.modelsExist(at: kind.folder ?? AsrModels.defaultCacheDirectory(for: kind.version), version: kind.version) }

    public func load(_ progress: @escaping @Sendable (Double) -> Void) async throws {
        guard manager == nil else { return }
        let models = try await AsrModels.downloadAndLoad(to: kind.folder, version: kind.version, progressHandler: { progress($0.fractionCompleted) })
        let new = AsrManager(config: .default)
        try await new.loadModels(models)
        manager = new
    }

    public func words(in samples: [Float]) async throws -> String {
        try await load { _ in }
        guard let manager, samples.count >= 4800 else { return "" }
        var state = try TdtDecoderState(decoderLayers: await manager.decoderLayerCount)
        // It wants at least a second; the rest is silence.
        let padded = samples + Array(repeating: 0, count: max(8000, 20800 - samples.count))
        return try await manager.transcribe(padded, decoderState: &state).text.trimmingCharacters(in: .whitespacesAndNewlines)
    }
}

/// Samples, and how many there are per second.
public typealias Sound = (samples: [Float], rate: Double)

/// Turns text into speech.
public protocol Mouth: Sendable {
    /// It can speak at once. Otherwise getting ready takes longer than you want to wait for an answer.
    var isWarm: Bool { get async }
    func load(_ progress: @escaping @Sendable (Double) -> Void) async throws
    func say(_ text: String, voice: String, speed: Double) async throws -> (samples: [Float], rate: Double)
    /// The same, piece by piece while it is being made, so that a long answer begins soon. `nil`: this one makes it all first.
    /// Whoever stops listening stops the making too.
    func pieces(_ text: String, voice: String, speed: Double) -> AsyncThrowingStream<Sound, any Error>?
}

extension Mouth {
    public var isWarm: Bool { get async { true } }
    public func pieces(_ text: String, voice: String, speed: Double) -> AsyncThrowingStream<Sound, any Error>? { nil }
}

/// Kokoro, on this device.
public actor KokoroMouth: Mouth {
    private var manager: KokoroAneManager?
    /// A faster way to speak, all on the AI chip. An iPhone 13's chip takes none of it, and finding that out cost 11 seconds at every start.
    #if os(iOS)
    private static let usesFolded = false
    #else
    private static let usesFolded = true
    #endif

    public init() {}

    /// The voices to pick from, best first.
    public static let voices: [(id: String, name: String, about: String)] = [
        ("af_heart", "Heart", "Warm, American"), ("af_bella", "Bella", "Bright, American"), ("af_nicole", "Nicole", "Soft, American"), ("am_michael", "Michael", "Calm, American"),
        ("am_fenrir", "Fenrir", "Deep, American"), ("bf_emma", "Emma", "Clear, British"), ("bm_george", "George", "Steady, British"),
    ]

    public func load(_ progress: @escaping @Sendable (Double) -> Void) async throws {
        guard manager == nil else { return }
        let new = KokoroAneManager(version: .v3, foldedGenerator: Self.usesFolded)
        try await new.initialize(prewarm: .stages)
        progress(1)
        manager = new
    }

    public func say(_ text: String, voice: String, speed: Double) async throws -> (samples: [Float], rate: Double) {
        try await load { _ in }
        guard let manager else { return ([], 24000) }
        let result = try await manager.synthesizeDetailed(text: text, voice: voice, speed: Float(speed))
        return (result.samples, Double(result.sampleRate))
    }
}

/// Samples at another speed, such as 24,000 to 16,000 per second.
public func resampled(_ samples: [Float], from: Double, to: Double) -> [Float] {
    guard from != to, !samples.isEmpty else { return samples }
    let count = Int(Double(samples.count) * to / from)
    return (0..<count).map { place in
        let at = Double(place) * from / to, low = Int(at)
        return low + 1 < samples.count ? samples[low] + (samples[low + 1] - samples[low]) * Float(at - Double(low)) : samples[samples.count - 1]
    }
}
