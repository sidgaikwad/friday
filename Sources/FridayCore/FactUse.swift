import Foundation

/// Puts "Maya" where you said "my sister", by plain code. Only in the few kinds of sentence below, read from their very start.
/// Everything else stays exactly as you said it.
extension Facts {
    public enum Use: Equatable, Sendable {
        /// Your sentence stays as it is.
        case none
        /// Your sentence with the real names, and the facts that are in it now.
        case of(String, [Fact])
        /// Several fit: you have to say which.
        case which([Fact])
    }

    /// `picked`: those you chose when several fitted. A correction is a line of its own.
    public func use(in said: String, picked: [Fact] = []) -> Use {
        var used: [Fact] = [], lines: [String] = []
        for line in said.split(separator: "\n", omittingEmptySubsequences: false).map(String.init) {
            guard let spot = spot(in: line) else { lines.append(line); continue }
            let fitting = named(spot.name)
            guard let fact = fitting.count == 1 ? fitting[0] : fitting.first(where: picked.contains) else { return .which(fitting) }
            let new = line.replacingCharacters(in: spot.place, with: fact.thing)
            // What you may have done comes from your own words alone, and a message goes to one person.
            guard SendingWords.sameRights(line, new), !Self.isRisky(fact.thing), !(spot.isMessage && Self.isSeveral(fact.thing)) else { lines.append(line); continue }
            used.append(fact)
            lines.append(new)
        }
        return used.isEmpty ? .none : .of(lines.joined(separator: "\n"), used)
    }

    /// The facts that your sentence names, such as "my Twitch handle" anywhere in it. An AI that does the task is told these, and no others.
    /// They don't become your words, so nothing is allowed because of them, and no message goes to one. People are left out for the same reason.
    public func spoken(in said: String) -> [Fact] {
        let words = Words(said.replacing("’", with: "'"))
        return list.filter { fact in
            let name = Words(fact.name.replacing("’", with: "'"))
            return name.list.count > 1 && words.hold(name.list.joined(separator: " ")) && !Self.people.contains(name.list.last!) && named(fact.name).count == 1
        }
    }

    private static func isRisky(_ thing: String) -> Bool { ([thing] + Words(thing).list).contains { RiskyWords.risk(ofPressing: Words($0), isMenu: false) != nil } }
    private static func isSeveral(_ thing: String) -> Bool { thing.contains { ",&/+".contains($0) } || Words(thing).hold("and") || Words(thing).hold("or") }

    // MARK: The sentences

    /// Where the name stands in this line, without the "'s".
    private func spot(in line: String) -> (name: String, place: Range<String.Index>, isMessage: Bool)? {
        guard let start = line.prefixMatch(of: /(?i)(?:(?:hey|ok|okay|please|friday|(?:can|could|would|will) you|no, that was wrong)[,.!]? )*/)?.range.upperBound else { return nil }
        let wish = line[start...]
        // "Tell my sister", "send happy birthday to my sister".
        let greeting = #/(?i)(?:send|write|say) (?:hi|hello|thanks|thank you|sorry|congratulations|congrats|happy (?:birthday|anniversary|new year|diwali|holi|eid|christmas|easter|weekend)|good (?:morning|afternoon|evening|night|luck)|a message|an email|a text)[,!]? to /#
        if let head = wish.prefixMatch(of: #/(?i)(?:tell|ask|text|message|whatsapp|email|mail|dm|ping|call|ring|facetime) /#)?.range ?? wish.prefixMatch(of: greeting)?.range {
            return find(line[head.upperBound...], isOwner: false) { name, rest in Self.mayFollow(rest, name) }.map { ($0.name, $0.place, true) }
        }
        // "Open my sister's chat", "open the chat with my sister".
        let end = #/(?i)(?: (?:on|in) \p{L}+)?(?:,? please)?[.!?]*/#
        if let head = wish.prefixMatch(of: #/(?i)(?:open|show(?: me)?|find) /#)?.range,
            let found = find(line[head.upperBound...], isOwner: true, fits: { _, rest in rest.prefixMatch(of: /(?i) (?:chat|conversation|messages|contact)\b/).map { rest[$0.range.upperBound...].wholeMatch(of: end) != nil } ?? false })
        { return (found.name, found.place, false) }
        if let head = wish.prefixMatch(of: #/(?i)open (?:the )?chat with /#)?.range { return find(line[head.upperBound...], isOwner: false) { _, rest in rest.wholeMatch(of: end) != nil }.map { ($0.name, $0.place, false) } }
        // "Order my usual coffee".
        guard let head = wish.prefixMatch(of: #/(?i)(?:order|buy|get me|play|open|find) (?=(?:my|our) (?:usual|favou?rite|regular) )/#)?.range else { return nil }
        let more = #/(?i)(?: (?:twice|again|now|today|nearby|(?:on|in|from|at) (?:the )?[\p{L}\p{N}]+))*(?:,? please)?[.!?]*/#
        return find(line[head.upperBound...], isOwner: false) { _, rest in rest.wholeMatch(of: more) != nil }.map { ($0.name, $0.place, false) }
    }

    /// The longest name that this begins with, if what comes after it fits.
    private func find(_ text: Substring, isOwner: Bool, fits: (_ name: String, _ rest: Substring) -> Bool) -> (name: String, place: Range<String.Index>)? {
        for fact in list.sorted(by: { $0.name.count > $1.name.count }) {
            guard let end = text.index(text.startIndex, offsetBy: fact.name.count, limitedBy: text.endIndex), sameName(String(text[..<end]).replacing("’", with: "'"), fact.name) else { continue }
            var rest = text[end...]
            // "My sisters" and "my sister-in-law" aren't her.
            if let next = rest.first, next.isLetter || next.isNumber || "'’-".contains(next) {
                guard isOwner, let owner = rest.prefixMatch(of: /['’]s(?= )/)?.range else { return nil }
                rest = rest[owner.upperBound...]
            } else if isOwner { return nil }
            return fits(fact.name, rest) ? (fact.name, text.startIndex..<end) : nil
        }
        return nil
    }

    /// A message can begin with these.
    private static let openers: Set = [
        "i", "i'm", "i'll", "i've", "i'd", "we", "we're", "we'll", "he", "she", "they", "you", "it", "it's", "hi", "hello", "hey", "thanks", "sorry", "happy", "good", "that", "to", "if", "about", "when", "where", "what", "why", "how", "who", "on", "via", "from", "saying", "please", "not",
    ]
    private static let people: Set = ["sister", "brother", "mum", "mom", "mother", "dad", "father", "wife", "husband", "partner", "girlfriend", "boyfriend", "son", "daughter", "aunt", "uncle", "cousin", "grandma", "grandpa", "boss", "friend"]

    /// What may stand behind the one who gets it. "My team lead" and "my sister Ana" are others, and "text my wife agreed to Tom" is for Tom.
    private static func mayFollow(_ rest: Substring, _ name: String) -> Bool {
        guard rest.hasPrefix(" ") else { return true }
        let words = rest.split(separator: " ").map { String($0).replacing("’", with: "'") }
        guard let next = words.first, !openers.contains(next.lowercased().filter { $0.isLetter || $0 == "'" }) else { return true }
        guard people.contains(Words(name).list.last ?? ""), next.first?.isUppercase == false, !["in", "and", "or", "is", "was", "has", "will"].contains(next) else { return false }
        return !zip(words, words.dropFirst()).contains { ["to", "in", "on", "via"].contains($0) && $1.first?.isUppercase == true && !sameName($1, "WhatsApp") }
    }
}

extension SendingWords {
    /// Whether both ask for the same: to send or not, and to you or to somebody else.
    static func sameRights(_ one: String, _ other: String) -> Bool { ask(for: one) == ask(for: other) && forbid(one) == forbid(other) && meanYou(one) == meanYou(other) }
}
