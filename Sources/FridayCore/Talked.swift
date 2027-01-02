import Foundation

/// What you two said in this talk. It goes along with your next sentence, so that "and where can I stay?" makes sense.
/// Only in memory: it is never written down, and gone when Friday closes.
public struct Talked: Sendable {
    /// The talk is over after this long without a word.
    public static let quiet: TimeInterval = 20 * 60
    public static let most = 20
    /// Letters in all of it, and in an answer that isn't one of the last two.
    static let longest = 6000, older = 300

    private var all: [Planner.Exchange] = []
    private var last = Date.distantPast
    public init() {}

    public mutating func add(_ new: [Planner.Exchange], at now: Date = Date()) {
        guard !new.isEmpty else { return }
        all = (lately(at: now, isWhole: true) + new).suffix(Self.most)
        last = now
    }

    /// The oldest first.
    public func lately(at now: Date = Date()) -> [Planner.Exchange] { lately(at: now, isWhole: false) }

    private func lately(at now: Date, isWhole: Bool) -> [Planner.Exchange] {
        guard now.timeIntervalSince(last) < Self.quiet else { return [] }
        if isWhole { return all }
        var left = Self.longest, kept: [Planner.Exchange] = []
        for (age, one) in all.reversed().enumerated() {
            let isLong = age > 1 && one.answer.count > Self.older
            let short = isLong ? Planner.Exchange(question: one.question, answer: Self.cut(one.answer)) : one
            left -= short.question.count + short.answer.count
            // What you said just now is always in it.
            guard left >= 0 || age == 0 else { break }
            kept.insert(short, at: 0)
        }
        return kept
    }

    /// What was read from a page stays marked as such.
    private static func cut(_ answer: String) -> String {
        let start = String(answer.prefix(older)) + "…"
        return start.lastIndex(of: "⟦").map { !start[$0...].contains("⟧") } == true ? start + "⟧" : start
    }

    /// Nothing that holds these words goes along any more.
    public mutating func forget(_ words: String) { all.removeAll { mightBe($0.question, words) || mightBe($0.answer, words) } }
    public mutating func forget() { all = [] }

    /// What you made Friday forget doesn't live on in the talk.
    public mutating func forget(_ wish: Facts.Wish) {
        switch wish {
        case .forgetAll: forget()
        case .unlike(let like): Words(like.about).list.filter { $0.count > 3 }.forEach { forget($0) }
        case .forget(let name, let thing):
            forget(name)
            if let thing { forget(thing) }
        default: break
        }
    }
}

// MARK: Speaking of it

extension Talked {
    /// Whether you mean something from before: "put that in my calendar", "send Maya the cheapest one". Plain code, and only a guess.
    /// Then the AI writes out what you mean, because an app only hears this one sentence.
    public static func isMeant(by said: String) -> Bool {
        let said = said.replacing("’", with: "'").replacing(/"[^"]*"|“[^”]*”/, with: "x")
        // What comes after "make a note:" is the note.
        let wish = said.prefix { $0 != ":" }
        return wish.firstMatch(of: pointing) != nil || wish.firstMatch(of: naming) != nil
    }

    nonisolated(unsafe) private static let pointing = #/
        (?i)\b(?:add|put|send|save|write|note|share|forward|remind|schedule|book|make|create|set|copy|paste|play|open|read|show|delete|remove|move|call|search|find|look|order|buy|pick|take|use|tell|message|text|e?mail|whatsapp|post|do|change|translate|compare)
        (?:\ (?:me|us|myself|him|her|down|up|\p{Lu}\p{L}+))?(?:\ (?:about|of|for|to|at))?(?:\ (?:all|both|one)(?:\ of)?)?
        \ (?:(?:it|that|this|them|those|these|both)(?=$|[,.!?]|\ (?:in|on|to|into|as|with|for|from|at|by|via|down|up|there|too|also|and|then|now|today|tonight|tomorrow|next|before|after|every|again|please|instead|flight|train|bus|hotel|place|one|ones|address|price|number|date|time|name|list|answer|trip|plan|link)\b)
        |the\ (?:same|first|second|third|fourth|last|other|cheapest|cheaper|fastest|quickest|best|nearest|closest|earliest|latest)\b)
        /#
    /// "Put the flight in my calendar".
    nonisolated(unsafe) private static let naming = /(?i)\b(?:add|put|save|note|write|send|share|forward|schedule)(?: (?:me|down|\p{Lu}\p{L}+))? the(?: [\p{L}\p{N}'-]+){1,4} (?:in|into|to|on|as)\b/
}

extension Errand {
    /// Whether a line of it has words that you didn't say just now, but that stood in the talk or in what you told before.
    /// Said again another day, the same sentence would mean something else, so the list isn't kept for it.
    public func takes(from before: [String], beyond yours: String) -> Bool {
        func words(_ texts: [String]) -> Set<String> { Set(texts.flatMap { Words($0).list }.filter { $0.count > 2 || $0.contains(where: \.isNumber) }) }
        let small: Set = ["the", "and", "for", "with", "from", "which", "what", "how", "add", "make", "open", "note", "event", "reminder", "google", "com", "search", "calendar", "reminders", "notes", "best", "two", "three"]
        let new = words(jobs.map { if case .site(let address) = $0.place { "\(address) \($0.words)" } else { $0.words } }).subtracting(words([yours])).subtracting(small)
        return !new.isDisjoint(with: words(before))
    }
}
