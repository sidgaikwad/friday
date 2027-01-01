import Foundation

/// A task that worked in an app nobody prepared, kept so that it can be done again without AI.
/// If you typed something, its place is left blank, so "add milk" also knows "add eggs".
public struct Recipe: Codable, Equatable, Sendable {
    static let blank = "WHAT-YOU-SAID"

    public let app: String
    /// What you said, with the blank in it.
    public let words: String
    /// Each part runs until a new screen, exactly as it did the first time.
    let parts: [String]

    /// `nil` if it can't be repeated safely, such as when the AI chose the words that were typed.
    init?(said: String, app: String, plans: [Plan]) {
        // What stood in a box of yours is never kept.
        guard !plans.isEmpty, !plans.contains(where: { $0.lines.contains { if case .change = $0.step { true } else { false } } }) else { return nil }
        var typed: Set<String> = []
        for line in plans.flatMap(\.lines) { if case .type(_, let text) = line.step { typed.insert(text) } }
        // Two blanks could be mixed up.
        guard typed.count <= 1 else { return nil }
        var said = said, parts = plans.map { $0.lines.map { "\($0.step)" }.joined(separator: "\n") }
        if let text = typed.first {
            guard !text.contains(Self.blank), let place = said.range(of: text, options: .caseInsensitive), Self.isWhole(place, in: said),
                said[place.upperBound...].range(of: text, options: .caseInsensitive) == nil
            else { return nil }
            said.replaceSubrange(place, with: Self.blank)
            let inside = String(quoted(text).dropFirst().dropLast()), blank = Self.blank
            parts = parts.map { $0.replacingOccurrences(of: "\"\(inside)\"", with: "\"\(blank)\"") }
            // The words may also be in a summary, where they would be wrong the next time.
            parts = parts.map { $0.replacingOccurrences(of: inside, with: blank, options: .caseInsensitive) }
        }
        // "Show tomorrow" is another button the next day.
        guard !Errands.dependsOnToday(said) else { return nil }
        (self.app, self.words, self.parts) = (app, said, parts)
    }

    private static func isWhole(_ range: Range<String.Index>, in text: String) -> Bool {
        func edge(_ letter: Character?) -> Bool { letter.map { !$0.isLetter && !$0.isNumber } ?? true }
        return edge(text[..<range.lowerBound].last) && edge(text[range.upperBound...].first)
    }

    /// The plans for these words, or `nil` if they ask for something else.
    func plans(for said: String) -> [Plan]? {
        func plain(_ text: String) -> String { folded(text).trimmingCharacters(in: CharacterSet(charactersIn: " .!?")) }
        let pieces = words.components(separatedBy: Self.blank)
        var filled = parts
        if pieces.count == 1 {
            guard plain(said) == plain(words) else { return nil }
        } else {
            let start = folded(pieces[0]), end = plain(pieces[1])
            let whole = said.trimmingCharacters(in: CharacterSet(charactersIn: " .!?"))
            guard pieces.count == 2, let from = whole.range(of: pieces[0], options: [.caseInsensitive, .anchored])?.upperBound ?? (start.isEmpty ? whole.startIndex : nil) else { return nil }
            var rest = whole[from...]
            if !end.isEmpty {
                guard let to = rest.range(of: end, options: [.caseInsensitive, .anchored, .backwards]) else { return nil }
                rest = rest[..<to.lowerBound]
            }
            let text = rest.trimmingCharacters(in: .whitespaces)
            // Two things at once, or a second wish, needs a new plan.
            let words = Words(text)
            guard !text.isEmpty, text.count <= 200, !["and", "then", "to", "in"].contains(where: words.hold), !text.contains(",") else { return nil }
            filled = filled.map { $0.replacingOccurrences(of: Self.blank, with: String(quoted(text).dropFirst().dropLast())) }
        }
        let plans = filled.compactMap { try? Plan(reading: $0, mayLook: true) }
        return plans.count == parts.count ? plans : nil
    }
}

/// All of them, only on this Mac.
public struct Recipes: Codable, Equatable, Sendable {
    public private(set) var list: [Recipe] = []
    public init() {}

    public mutating func learn(_ recipe: Recipe) {
        list.removeAll { $0.app == recipe.app && folded($0.words) == folded(recipe.words) }
        list.append(recipe)
        if list.count > 200 { list.removeFirst() }
    }

    public mutating func forget(_ place: Int) { if list.indices.contains(place) { list.remove(at: place) } }

    func plans(for said: String, app: String) -> [Plan]? {
        let known = list.filter { $0.app == app }.compactMap { $0.plans(for: said) }
        // Two that fit mean it isn't clear which.
        return known.count == 1 ? known[0] : nil
    }
}

extension Recipe {
    /// For showing: `in Reminders, add ___ to Groceries`.
    public var shown: String { words.replacingOccurrences(of: Self.blank, with: "___") }
}
