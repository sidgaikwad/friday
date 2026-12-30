import CoreML
import FluidAudio
import Foundation

/// Tells your voice from others by 256 numbers. The sound itself isn't kept. It helps against the TV; it is not a lock.
public actor VoicePrint {
    private var manager: DiarizerManager?

    public init() {}

    private func load() async throws -> DiarizerManager {
        if let manager { return manager }
        let how = MLModelConfiguration()
        #if os(iOS)
        // In the background an iPhone refuses its graphics chip, and then everybody would be a stranger.
        how.computeUnits = .cpuOnly
        #endif
        let models = try await DiarizerModels.downloadIfNeeded(configuration: how)
        let new = DiarizerManager()
        new.initialize(models: models)
        manager = new
        return new
    }

    /// Loads the model, which takes some seconds the first time.
    public func ready() async { _ = try? await load() }

    public func numbers(of samples: [Float]) async throws -> [Float] { try await load().extractSpeakerEmbedding(from: samples) }

    /// Your voice from several sentences: their middle.
    public func learn(_ sentences: [[Float]]) async throws -> [Float] {
        var sum = [Float](repeating: 0, count: 256)
        for sentence in sentences { for (place, number) in try await numbers(of: sentence).enumerated() where place < sum.count { sum[place] += number } }
        return sum
    }

    /// 1 is the same voice, 0 has nothing in common.
    public static func likeness(_ a: [Float], _ b: [Float]) -> Double {
        guard a.count == b.count, !a.isEmpty else { return 0 }
        var (dot, one, two) = (0.0, 0.0, 0.0)
        for (x, y) in zip(a, b) { dot += Double(x * y); one += Double(x * x); two += Double(y * y) }
        return one > 0 && two > 0 ? dot / (one * two).squareRoot() : 0
    }

    /// Measured with Kokoro's voices: the same voice is well above, others well below.
    /// A real voice on a real iPhone 13 gave 0.44, 0.47 and 0.59. Of 15 made-up voices, 8% of the others pass 0.4, and 4% pass 0.5.
    #if os(iOS)
    public static let same = 0.4
    #else
    public static let same = 0.5
    #endif

    /// For an answer to a question. It is short, and a short sound tells less about a voice. Measured with 7 of Kokoro's voices:
    /// "Yes, send it" is known 7 times of 7, "Yes" 6, "Send" only 4. Of 126 answers in another voice, 1 passes.
    public static func same(answer samples: [Float]) -> Double { samples.count < 16000 * 3 / 2 ? 0.3 : samples.count < 16000 * 2 ? 0.4 : same }
}
