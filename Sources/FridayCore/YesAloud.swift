import Foundation

/// One sentence that was heard, and whether it was your voice. Without "Follow only my voice" everybody counts as you.
public struct Spoken: Equatable, Sendable {
    public let words: String, isYours: Bool
    public init(_ words: String, isYours: Bool = true) { (self.words, self.isYours) = (words, isYours) }
}

extension Risk {
    /// A spoken yes isn't enough: a voice can come from the room, and this can't be taken back.
    public var needsHand: Bool { self == .pay || self == .delete || self == .signIn }
}

/// Hears a yes or a no. A button may answer at any time; then whoever asked cancels this.
@MainActor
public struct YesAloud {
    public enum Moment: Sendable {
        case listening
        /// It was a yes, but not in your voice.
        case notYou
        /// It was a yes, but only your hand can say it.
        case byHand
        /// It was a yes, and there is still a moment to say "stop".
        case soon
    }

    let risk: Risk?
    let show: (Moment) -> Void
    /// One sentence, without words if it couldn't be understood. `nil`: nobody said anything in that many seconds.
    let listen: (Double) async -> Spoken?
    let moment: Double

    /// `moment`: how long you can still say "stop" before something is sent.
    public init(risk: Risk?, moment: Double = 2, show: @escaping (Moment) -> Void, listen: @escaping (Double) async -> Spoken?) {
        (self.risk, self.moment, self.show, self.listen) = (risk, moment, show, listen)
    }

    /// `first`: what you said already. `nil`: nothing clear was said before this was cancelled.
    public func answer(first: Spoken? = nil) async -> Bool? {
        var said = first
        if first == nil { show(.listening) }
        while !Task.isCancelled {
            guard let heard = said else { said = await next(for: 8); continue }
            said = nil
            // Anything unclear isn't a yes. It goes on listening.
            guard let clear = WakeWord.answer(in: heard.words) else { if first != nil { show(.listening) }; continue }
            // Anybody may say no.
            guard clear else { return false }
            if risk?.needsHand == true { show(.byHand); return nil }
            guard heard.isYours else { show(.notYou); continue }
            guard risk == .send else { return true }
            show(.soon)
            // A word is noticed about half a second after it began, so one from the last moment still counts.
            let clock = ContinuousClock(), whole = moment + 0.6, end = clock.now + .seconds(whole)
            let more = await listen(whole)
            guard !Task.isCancelled else { return nil }
            // Silence counts only if it was listened to until the end. The key you talk with ends it early, and you may be saying "stop" with it.
            if more == nil, clock.now >= end { return true }
            if let more, let again = WakeWord.answer(in: more.words) { return again }
            // You said something else, or it couldn't hear you. Is it still a yes? Better ask again.
            show(.listening)
        }
        return nil
    }

    private func next(for seconds: Double) async -> Spoken? {
        let end = Date.now.addingTimeInterval(seconds)
        while !Task.isCancelled, end > .now {
            if let heard = await listen(end.timeIntervalSinceNow), !heard.words.isEmpty { return Task.isCancelled ? nil : heard }
            // Without a microphone it comes back at once.
            try? await Task.sleep(for: .seconds(min(0.3, max(0, end.timeIntervalSinceNow))))
        }
        return nil
    }
}
