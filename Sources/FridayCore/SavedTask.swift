import Foundation

/// A task that worked, kept with blanks for who it was for and what it said.
///
/// The name and the message themselves are never kept. Anything that can't be
/// turned into a blank or isn't an everyday word means the task isn't saved.
public struct SavedTask: Codable, Equatable, Sendable {
    static let who = "‹who›"
    static let what = "‹what›"

    /// What you said, with the blanks in it: "tell ‹who› ‹what›".
    public let words: String
    public let app: String
    /// The plan's lines, with the same blanks.
    let steps: [String]

    /// What a new request puts in the blanks. There can be several ways to read it:
    /// in "tell Maya's mum hello" the name may be one word or two.
    struct Filling: Equatable {
        let who: String
        let what: String?
    }
}

// MARK: Learning

extension SavedTask {
    /// `nil` if this task can't be repeated safely without the AI.
    init?(learningFrom words: String, plan: Plan, app: String) {
        guard let (person, message) = Self.parts(of: plan) else { return nil }
        let said = Letters(words)
        var blanks: [(range: Range<Int>, blank: String)] = []
        if let message {
            let places = said.places(of: Letters(message))
            guard places.count == 1 else { return nil }
            blanks.append((places[0], Self.what))
        }
        // The name can come up in the message too. That one is part of the message.
        let names = said.places(of: Letters(person)).filter { name in !blanks.contains { $0.range.overlaps(name) } }
        guard names.count == 1 else { return nil }
        blanks.append((names[0], Self.who))
        blanks.sort { $0.range.lowerBound < $1.range.lowerBound }

        var pattern = ""
        var from = 0
        for (range, blank) in blanks {
            pattern += said.text(from..<range.lowerBound) + blank
            from = range.upperBound
        }
        pattern += said.text(from..<said.count)
        // Only everyday words may stay. Anything else could be something private.
        let kept = Words(pattern.replacingOccurrences(of: Self.who, with: " ").replacingOccurrences(of: Self.what, with: " ")).list
        guard !kept.isEmpty, kept.allSatisfy(EverydayWords.all.contains) else { return nil }

        guard let steps = Self.blanked(plan, person: person, message: message) else { return nil }
        self.words = pattern
        self.app = app
        self.steps = steps
    }

    /// The one person and the one message, if that is all there is.
    private static func parts(of plan: Plan) -> (person: String, message: String?)? {
        var people: [String] = []
        var messages: [String] = []
        for line in plan.lines {
            switch line.step {
            case .press(let target) where target.kind == .row: people.append(target.name)
            case .type(_, let text): messages.append(text)
            case .maybePress, .change, .key, .read, .ask, .look: return nil
            default: break
            }
        }
        guard people.count == 1, messages.count <= 1 else { return nil }
        return (people[0], messages.first)
    }

    private static func blanked(_ plan: Plan, person: String, message: String?) -> [String]? {
        var steps: [String] = []
        var end = "Opened the chat with \(who)."
        for line in plan.lines {
            guard let step = line.step.blanked(person: person, message: message) else { return nil }
            if case .type = line.step { end = "Typed to \(who), not sent." }
            if case .press(let target) = line.step, target.kind != .row, case .risky(.send) = Screen([]).judgePress(Item(target.kind, target.name)) {
                end = "Sent to \(who)."
            }
            // The AI's own summary may repeat what you said, so it is replaced.
            if case .done = step { steps.append(Step.done(end).description) } else { steps.append(step.description) }
        }
        return steps
    }
}

extension Step {
    /// This step with blanks for the person and message. `nil` if it holds words that fit neither.
    fileprivate func blanked(person: String, message: String?) -> Step? {
        func blank(_ target: Target) -> Target? {
            switch target.kind {
            case .row, .title: sameName(target.name, person) ? Target(target.kind, SavedTask.who) : nil
            case .text: target.name == message ? Target(.text, SavedTask.what) : nil
            case .button, .field: target
            default: nil
            }
        }
        switch self {
        case .open, .done: return self
        case .press(let target): return blank(target).map(Step.press)
        case .type(let field, let text): return text == message ? .type(field: field, text: SavedTask.what) : nil
        case .check(.gone(let target)): return blank(target).map { .check(.gone($0)) }
        case .check(.see(let target, let value)):
            guard let target = blank(target) else { return nil }
            switch value {
            case nil, "": return .check(.see(target, value: value))
            case message: return .check(.see(target, value: SavedTask.what))
            default: return nil
            }
        case .maybePress, .change, .key, .read, .ask, .look: return nil
        }
    }

    fileprivate func filled(_ filling: SavedTask.Filling) -> Step {
        func fill(_ text: String) -> String {
            text == SavedTask.who ? filling.who : text == SavedTask.what ? filling.what ?? "" : text
        }
        func fill(_ target: Target) -> Target { Target(target.kind, fill(target.name)) }
        switch self {
        case .press(let target): return .press(fill(target))
        case .type(let field, let text): return .type(field: field, text: fill(text))
        case .check(.gone(let target)): return .check(.gone(fill(target)))
        case .check(.see(let target, let value)): return .check(.see(fill(target), value: value.map(fill)))
        case .done(let text): return .done(text.replacingOccurrences(of: SavedTask.who, with: filling.who))
        case .open, .maybePress, .change, .key, .read, .ask, .look: return self
        }
    }
}

// MARK: Repeating

extension SavedTask {
    /// The plan with the blanks filled. It goes through the reader and the permit like any other.
    func plan(_ filling: Filling) throws -> Plan {
        let steps = try Plan(reading: steps.joined(separator: "\n")).lines.map { $0.step.filled(filling).description }
        return try Plan(reading: steps.joined(separator: "\n"))
    }

    /// Every way these words fit this task. Empty if they don't, or if the message
    /// would need other words than the ones you used.
    func fillings(for words: String) -> [Filling] {
        // "Tell Maya hi but don't send it" isn't "tell ‹who› ‹what›".
        // A message over several lines has to stay that way.
        guard SendingWords.ask(for: words) == sends, !words.contains(where: \.isNewline) else { return [] }
        let said = Letters(words)
        return split(said).filter { filling in
            guard filling.who.split(separator: " ").count <= 5 else { return false }
            return filling.what.map { !Rewording.needed(for: $0, exact: quotesTheMessage) } ?? true
        }
    }

    private var sends: Bool { SendingWords.ask(for: words.replacingOccurrences(of: Self.who, with: " ").replacingOccurrences(of: Self.what, with: " ")) }

    private var quotesTheMessage: Bool {
        guard let blank = words.range(of: Self.what), let before = words[..<blank.lowerBound].last, let after = words[blank.upperBound...].first else { return false }
        return "\"'“‘".contains(before) && "\"'”’".contains(after)
    }

    private func split(_ said: Letters) -> [Filling] {
        // Cut the pattern into the words around the blanks.
        var fixed: [Letters] = []
        var blanks: [String] = []
        var rest = words[...]
        while let next = [Self.who, Self.what].compactMap({ rest.range(of: $0) }).min(by: { $0.lowerBound < $1.lowerBound }) {
            fixed.append(Letters(spaced: String(rest[..<next.lowerBound])))
            blanks.append(String(rest[next]))
            rest = rest[next.upperBound...]
        }
        fixed.append(Letters(spaced: String(rest)))

        var found: [Filling] = []
        func go(_ blank: Int, from: Int, _ filled: [String: String]) {
            guard blank < blanks.count else {
                if from == said.count, let who = filled[Self.who] { found.append(Filling(who: who, what: filled[Self.what])) }
                return
            }
            let after = fixed[blank + 1]
            guard from < said.count else { return }
            for end in (from + 1)...said.count where said.has(after, at: end) {
                let text = said.text(from..<end)
                guard text.first != " ", text.last != " " else { continue }
                go(blank + 1, from: end + after.count, filled.merging([blanks[blank]: text]) { $1 })
            }
        }
        if said.has(fixed[0], at: 0) { go(0, from: fixed[0].count, [:]) }
        return found
    }
}

/// Text cut into letters, so that places stay right while capitals and accents are ignored.
struct Letters {
    private let letters: [Character]
    private let plain: [String]
    var count: Int { letters.count }

    init(_ text: String) {
        self.init(spaced: text.split(whereSeparator: \.isWhitespace).joined(separator: " "))
    }

    /// Keeps a space at either end.
    init(spaced text: String) {
        letters = Array(text)
        plain = letters.map { ("’‘".contains($0) ? "'" : String($0)).folding(options: [.caseInsensitive, .diacriticInsensitive, .widthInsensitive], locale: nil) }
    }

    func text(_ range: Range<Int>) -> String { String(letters[range]) }

    func has(_ other: Letters, at start: Int) -> Bool {
        start + other.count <= count && other.plain.indices.allSatisfy { plain[start + $0] == other.plain[$0] }
    }

    /// Where the other text is, as whole words.
    func places(of other: Letters) -> [Range<Int>] {
        guard other.count > 0, other.count <= count else { return [] }
        func ends(_ place: Int) -> Bool { !letters.indices.contains(place) || !(letters[place].isLetter || letters[place].isNumber) }
        return (0...(count - other.count)).filter { has(other, at: $0) && ends($0 - 1) && ends($0 + other.count) }.map { $0..<($0 + other.count) }
    }
}

/// Whether a message would have to be said in other words than you used. Only the AI
/// can do that. When in doubt it is yes, which costs one question to the AI.
enum Rewording {
    /// "Tell Maya *to* call", "tell Maya *that* I'm late", "tell Maya *and* Tom hi".
    private static let firstWord: Set = [
        "to", "that", "and", "or", "if", "whether", "about", "not", "where", "what", "when", "why", "who", "whom", "whose", "which", "how",
        // "Tell Maya my address", "text Maya back", "tell Maya in an hour hi", "wish Maya luck".
        "my", "our", "back", "off", "out", "later", "in", "at", "on", "by", "after", "before", "everything", "nothing", "luck", "well",
        "for", "a", "an", "the", "some", "something", "ki", "ke", "aur", "कि", "और", "की",
    ]
    /// "Tell Ana *she* left *her* bag" should say "you left your bag".
    private static let anywhere: Set = [
        "she", "he", "they", "her", "him", "his", "hers", "them", "their", "theirs", "herself", "himself", "themselves",
        "then", "also", "too", "both", "everyone", "everybody", "send", "draft", "message", "tell", "reply", "forward", "delete", "open",
        // Orders about the message: "hi in French", "but make it funny", "no wait", "and ask Ana".
        "ask", "say", "make", "add", "translate", "actually", "wait", "instead", "politely", "nicely", "funny", "twice", "apologise", "apologize", "behalf",
        "english", "hindi", "marathi", "french", "spanish", "german", "italian", "portuguese", "arabic", "chinese", "japanese", "urdu", "gujarati", "tamil",
        // Things to send that aren't words.
        "location", "address", "number", "photo", "photos", "picture", "pic", "video", "file", "link", "gif", "sticker", "emoji",
        "money", "rupees", "rs", "dollars", "euros", "pounds",
        "whatsapp", "telegram", "slack", "signal", "imessage", "instagram", "email", "mail",
        "vo", "woh", "usko", "uska", "uski", "uske", "unko", "unka", "phir", "वो", "वह", "उसको", "उसका", "उसकी", "उनको", "फिर",
    ]

    static func needed(for message: String, exact: Bool) -> Bool {
        // In quotes, you gave the exact words.
        if exact { return message.contains { "\"“”".contains($0) } }
        let words = Words(message).list
        guard let first = words.first else { return false }
        // "Tell Maya Tom and Ana hi" may be meant for all three.
        if words.dropFirst().first.map({ ["and", "aur"].contains($0) }) ?? false { return true }
        return Set(firstWord.map(folded)).contains(first) || !Set(anywhere.map(folded)).isDisjoint(with: words)
            || message.first.map { ",&+/:;".contains($0) } ?? false
    }
}

/// The only words that may stay in a saved task.
enum EverydayWords {
    static let all: Set<String> = Set(([
        "a", "an", "the", "to", "for", "in", "on", "with", "and", "but", "please", "can", "could", "you", "just", "now", "hey", "friday",
        "chat", "message", "messages", "text", "saying", "says", "that", "know", "it", "this", "open", "show", "find", "type", "s", "don", "t", "dont", "do", "not",
        "without", "sending", "me", "up", "go", "conversation", "quick", "note", "ko", "la", "se", "kar", "karo", "do", "de", "को", "ला", "से",
    ] + SendingWords.all).map(folded))
}
