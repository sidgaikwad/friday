import AVFoundation
import PhoneKit
import Synchronization

/// The microphone for one sentence. Behind a yes that sends it stays open for a moment. What comes in then waits here, in memory only, for whoever goes on from there.
@MainActor
final class OpenMic {
    /// One piece of sound. `isBefore`: it came while nobody listened. `isMissed`: right before it, something is missing.
    typealias Take = @Sendable (_ sound: AVAudioPCMBuffer, _ isBefore: Bool, _ isMissed: Bool) -> Void

    /// How a sentence ended.
    enum End {
        /// Nobody said anything for a while. What came since the last words may be one that isn't known yet.
        case quiet
        /// You tapped. Its words are still worked out.
        case tapped
        /// All of it was turned into words.
        case all
        /// Nobody knows whether there was more: that broke off, or took too long.
        case lost

        /// What the iPhone's speech to text says. `nil`: it goes on. 1110: there was no speech, which is only true if it knew no words.
        init?(isFinal: Bool, error: Int?, knewWords: Bool) {
            guard isFinal || error != nil else { return nil }
            self = error == nil || error == 1110 && !knewWords ? .all : .lost
        }
    }
    /// How many seconds of sound it keeps at most.
    nonisolated static let room = 4.0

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
        line.open(take, keeps: span == .andBehind, isMissed: isMissed)
        do { try start { [line] in line.hear($0) } } catch { line.close(); throw error }
        isOpen = true
    }

    /// What was said until now is known.
    func words(at: ContinuousClock.Instant) { line.words(at: at) }

    /// The sentence is over. After a tap it says so twice.
    func over(_ end: End) {
        guard span == .andBehind, isOpen else { return close() }
        line.over(end)
        guard !isHolding else { return }
        isHolding = true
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
    private struct Piece: @unchecked Sendable { let sound: AVAudioPCMBuffer, at: ContinuousClock.Instant }
    private struct Now {
        var take: OpenMic.Take?, keeps = false, isHolding = false, kept: [Piece] = []
        /// Something is missing before the next piece that somebody takes.
        var isMissed = false
        /// When the last piece came, the last words, the last piece behind a hole, and the last one that there was no room for.
        var last: ContinuousClock.Instant?, words: ContinuousClock.Instant?, hole: ContinuousClock.Instant?, cut: ContinuousClock.Instant?

        /// Words come around the end of their sound, a little before or after it.
        func isBehindWords(_ at: ContinuousClock.Instant?, by seconds: Double) -> Bool {
            guard let at else { return false }
            return words.map { at - $0 > .seconds(seconds) } ?? true
        }
    }
    private let now = Mutex(Now())

    func open(_ take: @escaping OpenMic.Take, keeps: Bool, isMissed: Bool) { now.withLock { $0 = Now(take: take, keeps: keeps, isMissed: isMissed) } }
    func words(at: ContinuousClock.Instant) { now.withLock { $0.words = at } }
    func close() { now.withLock { $0 = Now() } }

    func over(_ end: OpenMic.End) {
        now.withLock { now in
            // Behind a tap only the last word about it is good enough.
            if end == .lost || end == .quiet && now.isHolding { now.isMissed = true }
            guard !now.isHolding else { return }
            let isAll = end == .all || end == .tapped
            // A "stop" may have been in the hole, unless the words came long after it.
            if now.isBehindWords(now.hole, by: -1) || !isAll && now.isBehindWords(now.cut, by: 0.5) { now.isMissed = true }
            now.kept = isAll ? [] : now.kept.filter { now.isBehindWords($0.at, by: 0.5) }
            (now.take, now.isHolding, now.hole, now.cut) = (nil, true, nil, nil)
        }
    }

    /// First what waits, and then what comes. The lock lets nothing in between.
    func give(_ take: @escaping OpenMic.Take) {
        now.withLock { now in
            let isMissed = now.isMissed || now.hole != nil || now.cut != nil
            for (place, one) in now.kept.enumerated() { take(one.sound, true, isMissed && place == 0) }
            now = Now(take: take, isMissed: isMissed && now.kept.isEmpty, last: now.last)
        }
    }

    func hear(_ sound: AVAudioPCMBuffer) {
        nonisolated(unsafe) let sound = sound
        now.withLock { now in
            guard now.take != nil || now.isHolding else { return }
            let at = ContinuousClock.now, isHole = now.last.map { at - $0 > .seconds(0.5) } ?? false
            now.last = at
            if isHole { now.hole = at }
            if let take = now.take { take(sound, false, isHole || now.isMissed); now.isMissed = false }
            guard now.isHolding || now.keeps else { return }
            guard let copy = sound.copied else { return now.hole = at }
            now.kept.append(Piece(sound: copy, at: at))
            var length = now.kept.reduce(0) { $0 + $1.sound.seconds }
            while length > OpenMic.room, let first = now.kept.first { length -= first.sound.seconds; now.cut = first.at; now.kept.removeFirst() }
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
