/// Why a written plan was refused. It lists everything wrong, not just the first thing.
public struct PlanRefused: Error, Equatable, CustomStringConvertible {
    public struct Problem: Equatable, Sendable {
        public let line: Int
        public let reason: String
    }

    public let problems: [Problem]

    public var description: String {
        problems.map { "line \($0.line): \($0.reason)" }.joined(separator: "\n")
    }
}

extension Plan {
    /// Reads a whole written plan, or refuses all of it.
    ///
    ///     press row "Maya"
    ///     see title "Maya"
    ///     done "Maya's chat is open"
    ///
    /// Every step that changes something must have a check right after it, and
    /// the last line must be `done`, so a plan that was cut off never runs.
    ///
    /// With `mayLook`, it may also end with `look`, for more steps once the new screen is known.
    public init(reading text: String, mayLook: Bool = false) throws {
        // `nil` marks a line that couldn't be read.
        var read: [(number: Int, step: Step?)] = []
        var problems: [PlanRefused.Problem] = []
        for (place, line) in text.split(omittingEmptySubsequences: false, whereSeparator: \.isNewline).enumerated() {
            guard line.contains(where: { !$0.isWhitespace }) else { continue }
            do {
                read.append((place + 1, try readStep(line)))
            } catch {
                read.append((place + 1, nil))
                problems.append(.init(line: place + 1, reason: error.reason))
            }
        }
        problems += brokenRules(read, mayLook: mayLook)
        guard problems.isEmpty else { throw PlanRefused(problems: problems.sorted { $0.line < $1.line }) }
        self.lines = read.compactMap { line in line.step.map { Line(number: line.number, step: $0) } }
    }
}

extension Plan {
    /// Reads a line such as `need "Who is it for?"`. `nil` if it is anything else.
    static func oneQuote(after word: String, in line: String) -> String? {
        let words = word.split(separator: " ").map { Piece.word(String($0)) }
        guard let pieces = try? split(Substring(line)), pieces.count == words.count + 1, Array(pieces.dropLast()) == words,
            case .quote(let text)? = pieces.last, text.contains(where: { !$0.isWhitespace })
        else { return nil }
        return text
    }

    /// The same for a sentence that you hear. An AI may forget that quotes inside it need a mark, as in `need "Who gets the "hi"?"`.
    static func oneSentence(after word: String, in line: String) -> String? {
        if let text = oneQuote(after: word, in: line) { return text }
        let start = word + " \""
        guard line.hasPrefix(start), line.hasSuffix("\""), line.count > start.count + 1 else { return nil }
        let text = line.dropFirst(start.count).dropLast().replacing("\\\"", with: "\"")
        return text.contains { !$0.isWhitespace } ? String(text) : nil
    }

    /// Reads a line of one word and then only quotes, such as `app "Notes" "make a note"`. `nil` if it is anything else.
    static func quotes(in line: String) -> (word: String, quotes: [String])? {
        guard let pieces = try? split(Substring(line)), case .word(let word)? = pieces.first else { return nil }
        let quotes = pieces.dropFirst().compactMap { piece -> String? in if case .quote(let text) = piece, text.contains(where: { !$0.isWhitespace }) { text } else { nil } }
        return quotes.count == pieces.count - 1 ? (word, quotes) : nil
    }
}

private func brokenRules(_ lines: [(number: Int, step: Step?)], mayLook: Bool) -> [PlanRefused.Problem] {
    guard let last = lines.last else { return [.init(line: 1, reason: "the plan is empty")] }
    var problems: [PlanRefused.Problem] = []
    for (place, line) in lines.enumerated() {
        // A line that couldn't be read already has its own problem.
        guard let step = line.step else { continue }
        let isLast = place == lines.count - 1
        if step.changesSomething {
            let next = isLast ? Step.done("") : lines[place + 1].step
            var looks = false
            if case .look = next { looks = mayLook }
            if let next, !next.isCheck, !looks {
                problems.append(.init(line: line.number, reason: "this step has no check after it; add a see or gone line"))
            }
        }
        if case .change = step, !mayLook { problems.append(.init(line: line.number, reason: "change can't be used here")) }
        if let text = step.written, text.unicodeScalars.contains(where: isControl) {
            problems.append(.init(
                line: line.number, reason: "typed text can't hold a Tab, a new line or another control character"))
        }
        if case .look = step, !mayLook || !isLast {
            problems.append(.init(line: line.number, reason: mayLook ? "look must be the last line" : "look can't be used here"))
        }
        if case .done = step, !isLast {
            problems.append(.init(line: line.number, reason: "done must be the last line"))
        }
    }
    // An answer may only be told if it was read, and what was read must be told.
    if case .done(let summary) = last.step {
        let reads = lines.contains { if case .read = $0.step { true } else { false } }
        if summary.contains(Plan.answer), !reads { problems.append(.init(line: last.number, reason: "nothing was read, so there is no ANSWER to tell")) }
        if reads, !summary.contains(Plan.answer) { problems.append(.init(line: last.number, reason: "done must say ANSWER where the read value goes")) }
    }
    if let step = last.step {
        switch step {
        case .done: break
        case .look where mayLook: break
        default: problems.append(.init(line: last.number, reason: mayLook ? "the plan must end with look or done" : "the plan must end with done"))
        }
    }
    return problems
}

extension Step {
    /// What it writes in a box.
    fileprivate var written: String? {
        switch self {
        case .type(_, let text), .change(_, _, let text): text
        default: nil
        }
    }
}

private struct BadLine: Error {
    let reason: String
}

private enum Piece: Equatable {
    case word(String)
    case quote(String)
    case equals
}

private func readStep(_ line: Substring) throws(BadLine) -> Step {
    let pieces = try split(line)
    switch (pieces.first, Array(pieces.dropFirst())) {
    case (.word("open"), let rest):
        return .open(app: try filled(try onlyQuote(rest, form: #"open "App""#)))
    case (.word("press"), let rest):
        return .press(try target(rest, form: #"press KIND "name""#))
    case (.word("maybe"), let rest):
        let form = #"maybe press KIND "name""#
        guard rest.first == .word("press") else { throw expected(form) }
        return .maybePress(try target(Array(rest.dropFirst()), form: form))
    case (.word("type"), let rest):
        guard rest.count == 3, rest[0] == .word("field"), case .quote(let field) = rest[1],
            case .quote(let text) = rest[2]
        else {
            throw expected(#"type field "name" "text""#)
        }
        return .type(field: try filled(field), text: try filled(text))
    case (.word("change"), let rest):
        guard rest.count == 4, rest[0] == .word("field"), case .quote(let field) = rest[1], case .quote(let old) = rest[2], case .quote(let new) = rest[3] else {
            throw expected(#"change field "name" "old words" "new words""#)
        }
        return .change(field: try filled(field), old: try filled(old), new: try filled(new))
    case (.word("key"), let rest):
        let name = try onlyQuote(rest, form: #"key "Return""#)
        guard let key = Step.Key(rawValue: name) else {
            throw BadLine(reason: "unknown key \(quoted(name)); use \(list(Step.Key.allCases.map(\.rawValue)))")
        }
        return .key(key)
    case (.word("read"), let rest):
        let form = #"read display "name""#
        let shown = try target(rest, form: form)
        guard shown.kind == .display else { throw expected(form) }
        return .read(display: shown.name)
    case (.word("ask"), let rest):
        return .ask(try filled(try onlyQuote(rest, form: #"ask "question""#)))
    case (.word("look"), let rest):
        return .look(try filled(try onlyQuote(rest, form: #"look "what you expect""#)))
    case (.word("done"), let rest):
        return .done(try filled(try onlyQuote(rest, form: #"done "summary""#)))
    case (.word("see"), let rest):
        let form = #"see KIND "name", or see KIND "name" = "value""#
        if rest.count == 4, rest[2] == .equals, case .quote(let value) = rest[3] {
            return .check(.see(try target(Array(rest.prefix(2)), form: form), value: value))
        }
        return .check(.see(try target(rest, form: form), value: nil))
    case (.word("gone"), let rest):
        return .check(.gone(try target(rest, form: #"gone KIND "name""#)))
    case (.word(let word), _):
        throw BadLine(reason: "unknown step \(quoted(word))")
    default:
        throw BadLine(reason: "a line must start with a step, such as press or see")
    }
}

private func target(_ pieces: [Piece], form: String) throws(BadLine) -> Target {
    guard pieces.count == 2, case .word(let word) = pieces[0], case .quote(let name) = pieces[1] else {
        throw expected(form)
    }
    guard let kind = Item.Kind(rawValue: word) else {
        throw BadLine(reason: "unknown kind \(quoted(word)); use \(list(Item.Kind.allCases.map(\.rawValue)))")
    }
    return Target(kind, try filled(name))
}

private func onlyQuote(_ pieces: [Piece], form: String) throws(BadLine) -> String {
    guard pieces.count == 1, case .quote(let text) = pieces[0] else { throw expected(form) }
    return text
}

/// An empty name would match anything, so it is refused.
private func filled(_ text: String) throws(BadLine) -> String {
    guard text.contains(where: { !$0.isWhitespace }) else { throw BadLine(reason: "the text in quotes is empty") }
    return text
}

private func expected(_ form: String) -> BadLine {
    BadLine(reason: "should look like: \(form)")
}

private func list(_ words: [String]) -> String {
    words.joined(separator: ", ")
}

/// Cuts a line into words, quoted texts and equals signs. Undoes what `quoted` does.
private func split(_ line: Substring) throws(BadLine) -> [Piece] {
    var pieces: [Piece] = []
    var rest = line.unicodeScalars
    while let next = rest.first {
        if next.properties.isWhitespace {
            rest.removeFirst()
        } else if next == "=" {
            rest.removeFirst()
            pieces.append(.equals)
        } else if next == "\"" {
            rest.removeFirst()
            pieces.append(.quote(try readQuote(&rest)))
        } else {
            let word = rest.prefix { !$0.properties.isWhitespace && $0 != "\"" && $0 != "=" }
            rest.removeFirst(word.count)
            pieces.append(.word(String(word)))
        }
    }
    return pieces
}

/// Reads up to the closing quote. The opening one is already gone.
private func readQuote(_ rest: inout Substring.UnicodeScalarView) throws(BadLine) -> String {
    var text = String.UnicodeScalarView()
    while let next = rest.popFirst() {
        switch next {
        case "\"":
            return String(text)
        case "\\":
            switch rest.popFirst() {
            case "\"": text.append("\"")
            case "\\": text.append("\\")
            case "n": text.append("\n")
            case "t": text.append("\t")
            case "u":
                let code = rest.dropFirst().prefix { $0 != "}" }
                guard rest.first == "{", let number = UInt32(String(code), radix: 16),
                    let scalar = Unicode.Scalar(number), rest.count > code.count + 1
                else { throw BadLine(reason: "a \\u code should look like \\u{2028}") }
                rest.removeFirst(code.count + 2)
                text.append(scalar)
            default:
                throw BadLine(reason: "a backslash in quotes must be followed by \", \\, n, t or u")
            }
        default:
            text.append(next)
        }
    }
    throw BadLine(reason: "a quote is not closed")
}
