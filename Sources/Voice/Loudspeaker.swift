import AVFoundation

/// Plays Friday's voice and its small sounds.
@MainActor
public final class Loudspeaker {
    private var player: AVAudioPlayer?
    /// For sound that is still being made.
    private var line: (engine: AVAudioEngine, player: AVAudioPlayerNode)?
    private var following: Task<Void, any Error>?
    private var turn = 0
    private let volume: Float

    /// `volume` 0: only to try it out.
    public init(volume: Float = 1) { self.volume = volume }

    /// Begins with the first piece, while the others are still being made.
    public func play(_ pieces: AsyncThrowingStream<Sound, any Error>) async throws {
        stop()
        turn += 1
        let mine = turn
        // A task of its own, so that `stop` ends the waiting for the next piece too.
        let work = Task { try await follow(pieces, mine) }
        following = work
        defer { if turn == mine { close() } }
        try await work.value
    }

    private func follow(_ pieces: AsyncThrowingStream<Sound, any Error>, _ mine: Int) async throws {
        // When all that has come so far will have been heard.
        var end = Date.distantPast
        for try await piece in pieces {
            guard turn == mine else { return }
            guard let format = AVAudioFormat(commonFormat: .pcmFormatFloat32, sampleRate: piece.rate, channels: 1, interleaved: false),
                let buffer = AVAudioPCMBuffer(pcmFormat: format, frameCapacity: AVAudioFrameCount(piece.samples.count)), !piece.samples.isEmpty
            else { continue }
            buffer.frameLength = buffer.frameCapacity
            piece.samples.withUnsafeBufferPointer { buffer.floatChannelData![0].update(from: $0.baseAddress!, count: $0.count) }
            let line = line ?? open(format)
            self.line = line
            // Also after another loudspeaker was plugged in, which stops it.
            if !line.engine.isRunning {
                do { try line.engine.start() } catch { throw VoiceTrouble("The sound didn't play: \(error.localizedDescription)") }
                line.player.play()
            }
            line.player.scheduleBuffer(buffer, at: nil, options: [], completionHandler: nil)
            end = max(end, .now.addingTimeInterval(line.engine.outputNode.presentationLatency + 0.05)).addingTimeInterval(Double(piece.samples.count) / piece.rate)
        }
        while turn == mine, Date.now < end { try? await Task.sleep(for: .milliseconds(40)) }
    }

    private func open(_ format: AVAudioFormat) -> (engine: AVAudioEngine, player: AVAudioPlayerNode) {
        let engine = AVAudioEngine(), player = AVAudioPlayerNode()
        engine.attach(player)
        engine.connect(player, to: engine.mainMixerNode, format: format)
        engine.mainMixerNode.outputVolume = volume
        engine.prepare()
        return (engine, player)
    }

    private func close() {
        following?.cancel()
        following = nil
        line?.player.stop()
        line?.engine.stop()
        line = nil
    }

    /// Comes back when it has been said, or was cut off.
    public func play(_ samples: [Float], rate: Double) async throws {
        try await play(wav(samples, rate: rate))
    }

    /// Any sound file, such as the MP3 of a voice service.
    public func play(_ file: Data) async throws {
        stop()
        let player = try AVAudioPlayer(data: file)
        self.player = player
        player.volume = volume
        turn += 1
        let mine = turn
        guard player.play() else { throw VoiceTrouble("The sound didn't play") }
        while turn == mine, player.isPlaying { try? await Task.sleep(for: .milliseconds(40)) }
        if turn == mine { self.player = nil }
    }

    public func stop() {
        turn += 1
        player?.stop()
        player = nil
        close()
    }

    public var isPlaying: Bool { player != nil || following != nil }
}

/// Samples as a sound file in memory.
public func wav(_ samples: [Float], rate: Double) -> Data {
    var data = Data()
    func add<T: FixedWidthInteger>(_ value: T) { withUnsafeBytes(of: value.littleEndian) { data.append(contentsOf: $0) } }
    let bytes = UInt32(samples.count * 2)
    data.append(contentsOf: Array("RIFF".utf8)); add(36 + bytes); data.append(contentsOf: Array("WAVEfmt ".utf8))
    add(UInt32(16)); add(UInt16(1)); add(UInt16(1)); add(UInt32(rate)); add(UInt32(rate) * 2); add(UInt16(2)); add(UInt16(16))
    data.append(contentsOf: Array("data".utf8)); add(bytes)
    for sample in samples { add(Int16(max(-1, min(1, sample)) * 32767)) }
    return data
}
