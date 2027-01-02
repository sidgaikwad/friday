/// "Open my garden note": which of your notes that is. Plain code finds it in the list, so no AI hears what your other notes are called.
public enum NoteName {
    /// The name in such a sentence, and `nil` for every other one.
    public static func asked(_ said: String) -> String? {
        let start = #/(?i)(?:(?:please|friday|hey|can you|could you)[, ]+)*(?:open|show)(?: me)? /#, end = #/(?i)(?: in (?:my |the )?notes(?: app)?)?(?:,? please)?[.!?]*$/#
        guard let head = said.prefixMatch(of: start)?.range.upperBound, let tail = said[head...].firstMatch(of: end)?.range.lowerBound else { return nil }
        let rest = said[head..<tail]
        let found = rest.wholeMatch(of: #/(?i)(?:the |my )?note (?:called |named |about |titled |with the name )?(.+)/#)?.output.1 ?? rest.wholeMatch(of: #/(?i)(?:the |my )?(.+?) note/#)?.output.1
        let name = found?.trimmingCharacters(in: .init(charactersIn: " \"'“”‘’⟦⟧")) ?? ""
        // "Open a new note" makes one, and "my last note" is no name.
        let words = Words(name).list, small: Set = ["a", "an", "new", "the", "my", "last", "latest", "first", "other", "this", "that", "and", "then"]
        return words.isEmpty || words.contains(where: small.contains) && words.count < 3 || words.first == "new" || words.contains("and") ? nil : name
    }

    /// Where it is among these titles, and why not if it isn't clear. The reason holds no name but yours.
    public static func find(_ name: String, among titles: [String]) -> (place: Int?, why: String) {
        let whole = titles.indices.filter { sameName(titles[$0], name) }, fitting = whole.isEmpty ? titles.indices.filter { mightBe(titles[$0], name) } : whole
        if fitting.count == 1 { return (fitting[0], "") }
        return (nil, fitting.isEmpty ? "I don't see a note called \(name) in the list" : "\(fitting.count) notes fit \(name), so I can't tell which one is meant")
    }

    /// Whether you said this name yourself.
    public static func isYours(_ name: String, in words: String) -> Bool { mightBe(words, name) }
}
