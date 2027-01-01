/// Puts "Maya" where you said "my sister", by plain code. Any doubt leaves your sentence as it was.
extension Facts {
    public enum Use: Equatable, Sendable {
        /// Your sentence stays as it is.
        case none
        /// Your sentence with the real names, and the facts that are in it now.
        case of(String, [Fact])
        /// Several fit: you have to say which.
        case which([Fact])
    }

    private struct Word {
        let plain: String, range: Range<String.Index>
        let isBig: Bool
        /// Nothing but spaces stands between it and the word before.
        let isNear: Bool
    }

    /// `picked`: those you chose when several fitted.
    public func use(in said: String, picked: [Fact] = []) -> Use {
        var words: [Word] = []
        for found in said.matches(of: /[\p{L}\p{N}][\p{L}\p{M}\p{N}'’\-]*/) {
            let near = words.last.map { said[$0.range.upperBound..<found.range.lowerBound].allSatisfy { $0 == " " } } ?? true
            words.append(Word(plain: folded(String(found.output).replacing("’", with: "'")), range: found.range, isBig: found.output.first?.isUppercase == true, isNear: near))
        }
        let names = list.map { folded($0.name).split(separator: " ").map(String.init) }.sorted { $0.count > $1.count }
        var used: [Fact] = [], places: [(Range<String.Index>, String)] = [], at = 0
        while at < words.count {
            let end = { (name: [String]) in at + name.count }
            guard let name = names.first(where: { end($0) <= words.count && Self.fits($0, words[at..<end($0)].map(\.plain)) }) else { at += 1; continue }
            let last = words[end(name) - 1], isOwner = last.plain != name.last
            defer { at += name.count }
            guard Self.mayStand(at, end(name), isOwner: isOwner, in: words, before: Self.content(of: said)) else { continue }
            let fitting = named(name.joined(separator: " "))
            guard let fact = fitting.count == 1 ? fitting[0] : fitting.first(where: picked.contains) else { return .which(fitting) }
            used.append(fact)
            places.append((words[at].range.lowerBound..<last.range.upperBound, fact.thing + (isOwner ? "'s" : "")))
        }
        guard !used.isEmpty else { return .none }
        var new = said
        for (range, thing) in places.reversed() { new.replaceSubrange(range, with: thing) }
        // What you may have done comes from your own words alone, so a fact that would change that isn't used.
        let isSending = Self.verb(in: words) != nil
        guard SendingWords.sameRights(said, new), used.allSatisfy({ !Self.isRisky($0.thing) && !(isSending && Self.isSeveral($0.thing)) }) else { return .none }
        return .of(new, used)
    }

    private static func fits(_ name: [String], _ words: [String]) -> Bool { name.dropLast() == words.dropLast() && (words.last == name.last || words.last == name.last! + "'s") }

    /// Where the words begin that are to be written or sent as you said them.
    private static func content(of said: String) -> String.Index { said.firstIndex { ":\"“”«\n".contains($0) } ?? said.endIndex }

    private static func isRisky(_ thing: String) -> Bool { ([thing] + Words(thing).list).contains { RiskyWords.risk(ofPressing: Words($0), isMenu: false) != nil } }
    private static func isSeveral(_ thing: String) -> Bool { thing.contains { ",&/+".contains($0) } || Words(thing).hold("and") || Words(thing).hold("or") }

    // MARK: Where a name may be swapped

    /// Who gets it stands right behind these: "tell my sister".
    private static let tells: Set = ["tell", "ask", "text", "message", "whatsapp", "email", "mail", "dm", "ping", "inform", "warn", "thank", "invite", "congratulate", "let"]
    /// Or behind "to": "send hi to my sister".
    private static let sends: Set = ["send", "write", "say", "forward", "share", "reply", "answer"]
    /// What comes then is written down as you said it.
    private static let writes: Set = ["note", "notes", "reminder", "reminders", "type", "write", "list", "todo", "event", "meeting", "appointment", "calendar", "that", "says", "saying", "draft"]
    /// "My sister is here" says something about her.
    private static let verbs: Set = ["is", "are", "was", "were", "isn't", "wasn't", "has", "had", "have", "hasn't", "will", "won't", "can", "can't", "could", "would", "should", "does", "did", "doesn't", "didn't", "wants", "needs", "says", "said", "likes", "loves", "lives", "works", "went", "came", "comes", "left", "got", "gets"]
    /// "My sister in law", "my team lead": somebody else.
    private static let others: Set = ["in-law", "law", "lead", "leader", "group", "members", "channel"]
    /// A message may begin with these. Any other capital may be a second name: "my sister Ana".
    private static let openers: Set = ["i", "i'm", "i'll", "i've", "i'd", "hi", "hello", "hey", "happy", "good", "thanks", "merry", "congratulations", "on", "in", "that", "to"]

    /// The word that sends something. "On WhatsApp" and "my email" aren't one.
    private static func verb(in words: [Word]) -> Int? {
        words.indices.first { place in
            (tells.contains(words[place].plain) || sends.contains(words[place].plain)) && (place == 0 || !["on", "in", "via", "using", "with", "open", "my", "our", "the", "a", "an", "new", "her", "his"].contains(words[place - 1].plain))
        }
    }

    private static func mayStand(_ start: Int, _ end: Int, isOwner: Bool, in words: [Word], before content: String.Index) -> Bool {
        guard words[end - 1].range.upperBound <= content else { return false }
        if end < words.count {
            let next = words[end], after = end + 1 < words.count ? words[end + 1].plain : ""
            if next.isNear, verbs.contains(next.plain) || others.contains(next.plain) || next.plain == "in" && after == "law" || next.isBig && !openers.contains(next.plain) && !isOwner { return false }
            // Two people at once: better none than half of them.
            if ["and", "or"].contains(next.plain), ["my", "our"].contains(after) { return false }
        }
        guard let verb = verb(in: words) else {
            // Nothing is sent, so it is a wish such as "open my sister's chat".
            return !words.contains { writes.contains($0.plain) || SendingWords.isOne($0.plain) }
        }
        // A message goes to one whom you named as the one to get it. "My sister's friend" isn't her.
        guard !isOwner, start > verb else { return false }
        if start == verb + 1 || start == verb + 2 && words[verb + 1].plain == "to" { return true }
        let between = words[(verb + 1)..<start]
        guard sends.contains(words[verb].plain), between.last?.plain == "to", between.count(where: { $0.plain == "to" }) == 1, between.count <= 6 else { return false }
        // "Say I talked to my sister", "send Tom the letter to my sister".
        return !between.contains { ["i", "i'm", "i've", "we", "he", "she", "they", "me", "him", "her", "them"].contains($0.plain) } && !(between.first!.isBig && !openers.contains(between.first!.plain))
    }
}

extension SendingWords {
    static func isOne(_ word: String) -> Bool { all.contains(word) && !["not", "don", "t", "the", "without", "never", "do", "hit", "press", "tap", "click"].contains(word) }

    /// Whether both ask for the same: to send or not, and to you or to somebody else.
    static func sameRights(_ one: String, _ other: String) -> Bool { ask(for: one) == ask(for: other) && forbid(one) == forbid(other) && meanYou(one) == meanYou(other) }
}
