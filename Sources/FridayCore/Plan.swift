/// The steps of one task, in order. See `Plan.init(reading:)` for the written form.
public struct Plan: Equatable, Sendable {
    public struct Line: Equatable, Sendable {
        /// Where it is in the written plan, counting from 1.
        public let number: Int
        public let step: Step
    }

    public let lines: [Line]
}

/// A thing to look for on the screen.
public struct Target: Equatable, Sendable {
    public var kind: Item.Kind
    public var name: String

    public init(_ kind: Item.Kind, _ name: String) {
        self.kind = kind
        self.name = name
    }
}

/// A question about the screen. Checking never changes anything.
public enum Check: Equatable, Sendable {
    /// It is there. With a value, it also holds exactly that.
    case see(Target, value: String?)
    case gone(Target)
}

public enum Step: Equatable, Sendable {
    public enum Key: String, CaseIterable, Sendable {
        case enter = "Return"
        case escape = "Escape"
    }

    case open(app: String)
    case press(Target)
    /// Press it if it is there, such as a pop-up that only sometimes shows.
    case maybePress(Target)
    case type(field: String, text: String)
    /// Puts other words in the place of some that stand in a box, and leaves the rest alone. Only in an app nobody prepared.
    case change(field: String, old: String, new: String)
    case key(Key)
    /// Read what a display says, to tell you. Nobody knows the answer before.
    case read(display: String)
    case ask(String)
    case done(String)
    /// Stop here and look at the new screen. Only in an app nobody prepared.
    case look(String)
    case check(Check)
}

extension Plan {
    /// In the last line, this word stands for what was read.
    static let answer = "ANSWER"
}

extension Step {
    var isCheck: Bool {
        if case .check = self { true } else { false }
    }

    /// Whether it does something to the app, so its result must be checked.
    var changesSomething: Bool {
        switch self {
        case .open, .press, .maybePress, .type, .change, .key: true
        case .read, .ask, .done, .check, .look: false
        }
    }
}

extension Target: CustomStringConvertible {
    public var description: String { "\(kind.rawValue) \(quoted(name))" }
}

/// Prints the step the way it is written in a plan.
extension Step: CustomStringConvertible {
    public var description: String {
        switch self {
        case .open(let app): "open \(quoted(app))"
        case .press(let target): "press \(target)"
        case .maybePress(let target): "maybe press \(target)"
        case .change(let field, let old, let new): "change field \(quoted(field)) \(quoted(old)) \(quoted(new))"
        case .type(let field, let text): "type field \(quoted(field)) \(quoted(text))"
        case .key(let key): "key \(quoted(key.rawValue))"
        case .read(let display): "read display \(quoted(display))"
        case .ask(let question): "ask \(quoted(question))"
        case .look(let what): "look \(quoted(what))"
        case .done(let summary): "done \(quoted(summary))"
        case .check(let check): check.description
        }
    }
}

extension Check: CustomStringConvertible {
    public var description: String {
        switch self {
        case .see(let target, let value?): "see \(target) = \(quoted(value))"
        case .see(let target, nil): "see \(target)"
        case .gone(let target): "gone \(target)"
        }
    }
}
