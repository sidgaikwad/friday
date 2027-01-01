import AVFoundation
import PhoneKit
import Synchronization

/// The microphone for one sentence. Behind a yes that sends it stays open for a moment. What comes in then waits here, in memory only, for whoever goes on from there.
@MainActor
final class OpenMic {
    /// One piece of sound. `isBefore`: it came while nobody listened. `isMissed`: right before it, something is missing.
    typealias Take = @Sendable (_ sound: AVAudioPCMBuffer, _ isBefore: Bool, _ isMissed: Bool) -> Void

    private let start: @MainActor (@escaping PhoneMic.Hear) throws -> Void, end: @MainActor () -> Void
    private let line = Line()
    private var span = Span.sentence, isOpen = false, isHolding = false
    /// It had to close before anybody went on.
    private var isLate = false
    private var limit: Task<Void, Never>?
    /// How long it stays open behind a sentence at most.
    var most = 2.0

    init(start: @escaping @MainActor (@escaping PhoneMic.Hear) throws -> Void = { try PhoneMic.shared.open(.ears, $0) }, end: @escaping @MainActor () -> Void = { PhoneMic.shared.close(.ears) }) { (self.start, self.end) = (start, end) }

    func open(_ span: Span, _ take: @escaping Take) throws {
        let isMissed = span == .fromBehind && isLate
        if span == .fromBehind, isHolding {
            limit?.cancel(); limit = nil
            (self.span, isHolding) = (span, false)
            return line.give(take)
        }
        close()
        self.span = span
        line.open(take, keepsLast: span == .andBehind, isMissed: isMissed)
        do { try start { [line] in line.hear($0) } } catch { line.close(); throw error }
        isOpen = true
    }

    /// The sentence is over. `isAll`: every sound so far was turned into words. Else the last of it may be a word that isn't known yet.
    func over(isAll: Bool) {
        guard span == .andBehind, isOpen else { return close() }
        guard !isHolding else { return }
        isHolding = true
        line.hold(isAll: isAll)
        // Whatever becomes of that yes, the microphone never waits longer.
        limit = Task { try? await Task.sleep(for: .seconds(most)); if !Task.isCancelled { close(); isLate = true } }
    }

    /// Nobody goes on, and what it kept is gone.
    func close() {
        limit?.cancel(); limit = nil
        line.close()
        if isOpen { end() }
        (isOpen, isHolding, isLate) = (false, false, false)
    }
}

/// Between the microphone's own thread and the rest.
private final class Line: Sendable {
    /// Copied, because the microphone uses its own ones again. Only one at a time has it.
    private struct Piece: @unchecked Sendable { let sound: AVAudioPCMBuffer, isMissed: Bool }
    private struct Now {
        var take: OpenMic.Take?, keepsLast = false, isHolding = false, isMissed = false
        var kept: [Piece] = [], last: ContinuousClock.Instant?
    }
    private let now = Mutex(Now())

    func open(_ take: @escaping OpenMic.Take, keepsLast: Bool, isMissed: Bool) { now.withLock { $0 = Now(take: take, keepsLast: keepsLast, isMissed: isMissed) } }
    func hold(isAll: Bool) { now.withLock { ($0.take, $0.isHolding) = (nil, true); if isAll { $0.kept = [] } } }
    func close() { now.withLock { $0 = Now() } }

    /// First what waits, and then what comes. The lock lets nothing in between.
    func give(_ take: @escaping OpenMic.Take) {
        now.withLock { now in
            for one in now.kept { take(one.sound, true, one.isMissed) }
            (now.take, now.keepsLast, now.isHolding, now.kept) = (take, false, false, [])
        }
    }

    func hear(_ sound: AVAudioPCMBuffer) {
        nonisolated(unsafe) let sound = sound
        now.withLock { now in
            guard now.take != nil || now.isHolding else { return }
            let isMissed = now.isMissed || now.last.map { .now - $0 > .seconds(0.5) } ?? false
            (now.last, now.isMissed) = (.now, false)
            now.take?(sound, false, isMissed)
            guard now.isHolding || now.keepsLast else { return }
            guard let copy = sound.copied else { return now.isMissed = true }
            now.kept.append(Piece(sound: copy, isMissed: isMissed))
            guard !now.isHolding else { return }
            // Words come a little after their sound. By the end of a sentence, its own are older than this.
            var length = now.kept.reduce(0) { $0 + $1.sound.seconds }
            while let first = now.kept.first, length - first.sound.seconds >= 0.8 { length -= first.sound.seconds; now.kept.removeFirst() }
        }
    }
}

extension AVAudioPCMBuffer {
    fileprivate var seconds: Double { Double(frameLength) / format.sampleRate }
    fileprivate var copied: AVAudioPCMBuffer? {
        guard let new = AVAudioPCMBuffer(pcmFormat: format, frameCapacity: max(1, frameLength)) else { return nil }
        new.frameLength = frameLength
        for (from, to) in zip(UnsafeMutableAudioBufferListPointer(mutableAudioBufferList), UnsafeMutableAudioBufferListPointer(new.mutableAudioBufferList)) {
            if let old = from.mData, let fresh = to.mData { memcpy(fresh, old, Int(min(from.mDataByteSize, to.mDataByteSize))) }
        }
        return new
    }
}
