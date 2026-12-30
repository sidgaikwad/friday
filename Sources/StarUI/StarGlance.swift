import Foundation
#if os(iOS)
import ActivityKit
#endif

/// What the star says on the Lock Screen and over other apps.
public enum StarGlance: String, Codable, Hashable, Sendable, CaseIterable {
    case starting, ready, deaf, listening, thinking, working, asking, offering, done, failed

    /// It listens or works, so it moves.
    public var isAwake: Bool { [.listening, .thinking, .working].contains(self) }

    public var title: String {
        switch self {
        case .starting: "Getting ready"
        case .ready: "Say \u{201C}Hey Friday\u{201D}"
        case .deaf: "I can't hear you now"
        case .listening: "I'm listening"
        case .thinking: "Thinking"
        case .working: "Working on it"
        case .asking: "I need an answer"
        case .offering: "Tap to go on"
        case .done: "Done"
        case .failed: "That didn't work"
        }
    }

    public var hint: String {
        switch self {
        case .starting, .listening, .thinking, .working: "Friday"
        case .ready: "Or tap to talk"
        case .deaf: "Tap to open me, and I'll listen again"
        case .asking: "Tap to answer"
        case .done, .failed: "Tap to open me"
        case .offering: "One tap, and I go on"
        }
    }

    public var light: Light {
        switch self {
        case .asking, .offering: .amber
        case .done: .mint
        case .failed: .coral
        case .deaf: .silver
        default: .ice
        }
    }
}

#if os(iOS)
/// The app and the widget must mean the same thing by this, so it lives here.
public struct StarActivity: ActivityAttributes {
    public struct ContentState: Codable, Hashable, Sendable {
        public var glance: StarGlance
        /// One more with each change, so that the star turns.
        public var turns: Int
        /// What you said or what came of it. Only while the iPhone is unlocked: on the Lock Screen anybody could read it.
        public var words: String?
        /// Several things from one wish: a star for each.
        public var trail: Trail?
        /// A yes or no with its two buttons, and which question it is.
        public var ask: Ask?, question = 0
        public init(_ glance: StarGlance, turns: Int, words: String? = nil, trail: Trail? = nil, ask: Ask? = nil, question: Int = 0) { (self.glance, self.turns, self.words, self.trail, self.ask, self.question) = (glance, turns, words, trail, ask, question) }
    }
    public init() {}
}
#endif
