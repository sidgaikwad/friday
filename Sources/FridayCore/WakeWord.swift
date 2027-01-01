import Foundation

/// Whether you spoke to Friday, by the words alone. "Friday" is also a day, so it must come first or right after
/// a greeting, and "Hello, Friday is fine" or "Friday works for me" don't count.
public enum WakeWord {
    private static let greetings: Set = ["hey", "hay", "hi", "hello", "ok", "okay", "hej", "yo", "whats", "sup"]
    private static let besideGreetings: Set = ["up", "there", "oh", "um", "uh", "so", "and"]
    private static let names: Set = ["friday", "fridays", "fryday", "fridey"]
    private static let day: Set = ["is", "was", "will", "works", "morning", "evening", "night", "afternoon", "sounds", "would", "at", "for", "or", "and", "the", "after", "before", "suits", "should", "might"]
    /// How a request starts.
    static let starters: Set = [
        "open", "close", "play", "pause", "send", "text", "message", "tell", "write", "make", "create", "add", "set", "start", "search", "find", "show", "remind", "check", "read", "whats", "what", "who", "how", "why",
        "where", "when", "turn", "scroll", "type", "take", "use", "pick", "choose", "click", "press", "launch", "google", "calculate", "translate", "whatsapp", "please", "try", "give", "put", "stop", "go", "call", "delete", "do", "can", "could",
    ]
    /// Without a greeting and without a pause, these may still be about the day: "Friday call with Sam".
    private static let unclear: Set = ["call", "text", "message", "go", "play", "do", "can", "could", "when", "start", "check", "press", "set", "read", "close", "show"]

    /// What came after "hey Friday": `nil` if you didn't mean Friday, and "" if you only called.
    public static func request(in heard: String) -> String? {
        let words = heard.split(whereSeparator: \.isWhitespace)
        func plain(_ place: Int) -> String {
            place < words.count ? folded(String(words[place])).filter { $0.isLetter } : ""
        }
        // How a speech model may write it.
        guard let place = words.indices.prefix(4).first(where: { names.contains(plain($0)) }) else { return nil }
        var before = (0..<place).map(plain)
        let next = plain(place + 1)
        // "Good morning, Friday". Not "Good Friday", which is a day.
        var goodTime: String?
        if let good = before.firstIndex(of: "good"), good + 1 < before.count, ["morning", "afternoon", "evening"].contains(before[good + 1]) {
            goodTime = "Good \(before[good + 1])"
            before.replaceSubrange(good...(good + 1), with: ["hello"])
        }
        guard before.allSatisfy({ greetings.contains($0) || besideGreetings.contains($0) }), before.isEmpty || before.contains(where: greetings.contains) else { return nil }
        // "Hello, Friday works for me": here it is the day.
        let pauses = words[place].last.map { ",.!?:".contains($0) } == true
        // "Hey Friday, is it raining?": after a greeting and with a pause, you ask it something.
        let asks = !before.isEmpty && pauses && ["is", "was", "will", "would", "should", "the", "at", "for", "after", "before"].contains(next)
        guard asks || !day.contains(next) else { return nil }
        if before.isEmpty, !next.isEmpty {
            let asksYou = ["can", "could", "would", "will"].contains(next) && plain(place + 2) == "you"
            guard asksYou || (starters.contains(next) && (pauses || !unclear.contains(next))) else { return nil }
        }
        let rest = words.dropFirst(place + 1).joined(separator: " ").trimming { ",.!?-– ".contains($0) }.capitalizedFirst
        // A greeting and nothing more is greeted back.
        return rest.isEmpty ? goodTime ?? "" : rest
    }

    /// Whether its name could be in there, from ears that weren't told to expect it. "Fry day" and "Frida" are close enough, "today" and "Monday" aren't.
    public static func isNamed(in heard: String, anywhere: Bool = false) -> Bool {
        let words = heard.split(whereSeparator: \.isWhitespace).prefix(anywhere ? .max : 6).map { folded(String($0)).filter(\.isLetter) }
        let pairs = zip(words, words.dropFirst()).map { $0 + $1 }
        return (words + pairs).contains { word in names.contains(word) || (5...8).contains(word.count) && distance(word, "friday") <= 2 && word.contains("r") }
    }

    /// How many letters differ.
    private static func distance(_ a: String, _ b: String) -> Int {
        let b = Array(b)
        var row = Array(0...b.count)
        for (i, x) in a.enumerated() {
            var last = row[0]
            row[0] = i + 1
            for (j, y) in b.enumerated() { (last, row[j + 1]) = (row[j + 1], x == y ? last : 1 + min(last, row[j], row[j + 1])) }
        }
        return row[b.count]
    }

    /// While Friday works: "no, that's wrong, open the second one". Gives what you want instead.
    /// Other people talk too, so only what plainly sounds like a correction counts.
    public static func correction(in heard: String) -> String? {
        var words = heard.split(whereSeparator: \.isWhitespace).map(String.init)
        func plain(_ word: String) -> String { folded(word).filter(\.isLetter) }
        func starts(_ with: [String]) -> Bool { words.count >= with.count && zip(words, with).allSatisfy { plain($0) == $1 } }
        if words.first.map(plain).map(names.contains) == true { words.removeFirst() }
        var wasNo = false, wasWrong = false
        while true {
            if let one = [["no"], ["nope"], ["wait"], ["actually"], ["sorry"], ["please"]].first(where: starts) {
                if one != ["please"] { wasNo = true }
                words.removeFirst(one.count)
            } else if let one = [["thats", "wrong"], ["that", "is", "wrong"], ["thats", "not", "it"], ["thats", "not", "right"], ["not", "that", "one"], ["not", "that"], ["not", "this", "one"], ["wrong", "one"], ["i", "meant"], ["i", "said"], ["i", "mean"]].first(where: starts) {
                wasWrong = true
                words.removeFirst(one.count)
            } else { break }
        }
        let isInstead = words.last.map(plain) == "instead"
        if isInstead { words.removeLast() }
        let rest = words.joined(separator: " ").trimming { ",.!?-– ".contains($0) }
        guard !rest.isEmpty else { return nil }
        let isRequest = starters.contains(plain(words[0])) || words[0].lowercased() == "the"
        return wasWrong || (isRequest && (wasNo || isInstead)) ? rest.capitalizedFirst : nil
    }

    /// After an answer: you need nothing more.
    public static func isEnough(_ heard: String) -> Bool {
        let words = Words(heard).list.filter { !["friday", "ok", "okay", "great", "cool", "perfect", "good", "that", "s", "so", "very", "much", "a", "lot", "for", "now"].contains($0) }
        return words.isEmpty || ["thanks", "thank you", "no", "no thanks", "no thank you", "nothing", "all", "is all", "bye", "goodbye", "done", "i m good", "im good", "nice"].contains(words.joined(separator: " ")) || isNeverMind(heard)
    }

    /// You changed your mind while Friday waits for an answer.
    public static func isNeverMind(_ heard: String) -> Bool {
        // "Stop! Stop!" is one stop.
        let words = Words(heard).list.filter { !["friday", "please", "oh", "no", "just"].contains($0) }.reduce(into: [String]()) { if $0.last != $1 { $0.append($1) } }
        return ["never mind", "nevermind", "cancel", "stop", "forget it", "forget about it", "cancel that", "cancel it", "leave it", "stop it", "stop that", "stop now"].contains(words.joined(separator: " "))
    }

    /// What you answered when Friday asked for something. `nil` if you only called it, or only said that you will answer: the answer comes next.
    public static func reply(in heard: String) -> String? {
        let first = heard.split(whereSeparator: \.isWhitespace).first.map { folded(String($0)).filter(\.isLetter) } ?? ""
        // Asked for a day, "Friday" alone is an answer. After a "hey" it is a name.
        let said = ["hey", "hay", "hi", "hello", "hej", "yo"].contains(first) ? request(in: heard) ?? heard : heard
        let words = Words(said).list.filter { !["um", "uh", "hmm", "so", "please"].contains($0) }.joined(separator: " ")
        let announced: Set = ["", "answer", "yes answer", "i ll answer", "i will answer", "yes i ll answer", "yes i will answer", "let me answer", "wait", "one second", "one moment", "hold on", "let me think", "let me see"]
        return announced.contains(words) ? nil : said.trimmingCharacters(in: .whitespacesAndNewlines)
    }

    /// Only a clear yes or no, for answering a question out loud. Anything else is `nil`, and is asked again.
    public static func answer(in heard: String) -> Bool? {
        let words = heard.lowercased().replacing("’", with: "'").split { !$0.isLetter && $0 != "'" }.map(String.init)
        let no: Set = ["no", "nope", "don't", "dont", "stop", "cancel", "wait", "not", "never", "nahi", "nako", "mat"]
        guard !words.isEmpty, words.count <= 5 || words.allSatisfy(no.contains) else { return nil }
        if words.contains(where: no.contains) { return false }
        let yes: Set = ["yes", "yeah", "yep", "sure", "okay", "ok", "send", "haan", "ha", "ho", "please", "go", "ahead", "it", "do"]
        return ["yes", "yeah", "yep", "sure", "send", "haan", "ho", "okay", "ok"].contains(words[0]) && words.allSatisfy(yes.contains) ? true : nil
    }
}

extension String {
    fileprivate func trimming(_ drop: (Character) -> Bool) -> String {
        guard let first = firstIndex(where: { !drop($0) }), let last = lastIndex(where: { !drop($0) }) else { return "" }
        return String(self[first...last])
    }
    fileprivate var capitalizedFirst: String { prefix(1).uppercased() + dropFirst() }
}
