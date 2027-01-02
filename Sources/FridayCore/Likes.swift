import Foundation

/// What you like or don't, or always do, in your own words: "I don't like hostels".
public struct Like: Codable, Equatable, Sendable {
    /// Begins with "I".
    public let words: String
    /// "Hostels". What you say of the same thing later takes its place.
    public let about: String

    /// As Friday says it: "you don't like hostels".
    public var told: String {
        words.replacing(/(?i)^I'm\b/, with: "you're").replacing(/(?i)^I am\b/, with: "you are").replacing(/^[Ii]\b/, with: "you").replacing(/(?i)\bmy\b/, with: "your").replacing(/(?i)\bme\b/, with: "you").replacing(/\bI\b/, with: "you")
    }
    func isSame(_ other: Like) -> Bool { about == other.about || folded(words) == folded(other.words) }
}

// MARK: Reading what you said

extension Like {
    /// What you say of yourself along the way: "where can I stay? I don't like hostels". Plain code, and rather too little than too much:
    /// nothing you want passed on, nothing about "this one" or today, and no name alone, because that may be a person.
    /// `isAnswer`: you were asked something. "I prefer the early one" is only for now then, so only what you don't like counts.
    public static func read(in said: String, isAnswer: Bool = false) -> [Like] {
        let said = said.replacing("’", with: "'").replacing(/"[^"]*"|“[^”]*”/, with: "x")
        var found: [Like] = []
        for start in said.matches(of: /\bI(?='m |  ?\p{L})/) {
            let before = said[..<start.range.lowerBound]
            guard !before.contains(":"), passedOn.isDisjoint(with: Words(String(before)).list) else { continue }
            // "Do I like it?", "what I like".
            if let last = before.split(whereSeparator: { !$0.isLetter && $0 != "'" }).last, before.last == " ", !before.trimmingCharacters(in: .whitespaces).hasSuffix("."), asking.contains(last.lowercased()) { continue }
            guard let like = sentence(said[start.range.lowerBound...], isTold: false), !isAnswer || like.words.firstMatch(of: /(?i)\b(?:not|don't|can't|cannot|hate|dislike|never|vegetarian|vegan)\b/) != nil else { continue }
            found.removeAll { $0.isSame(like) }
            found.append(like)
        }
        return found
    }

    /// After "remember that": you want it kept, so more is understood, such as "I'm allergic to nuts".
    static func told(_ text: String) -> Like? {
        let text = text.replacing("’", with: "'")
        guard text.firstMatch(of: /^(?i)I(?:'m)?\s/) != nil else { return nil }
        if let like = sentence(text[...], isTold: true), Words(like.words).list == Words(text).list { return like }
        let words = text.split(separator: " ").map(String.init)
        guard words.count <= 12, text.firstMatch(of: /(?i)^I(?:'m| am| always| usually| never| only| often| mostly| live| work| fly| travel| stay| eat| drink| take| don't| do not| can't| cannot| like| love| hate| prefer| enjoy)\s/) != nil, isLasting(words), !text.contains(/[.!?:;]\s/) else { return nil }
        return Like(words: "I" + text.dropFirst(), about: folded(text))
    }

    nonisolated(unsafe) private static let verb = #/
        (?i)^I(?:
          (?:\ (?:really|just|also|still|usually|generally|mostly|always))*\ (?<likes>don't\ like|do\ not\ like|dislike|hate|can't\ stand|cannot\ stand|don't\ eat|do\ not\ eat|don't\ drink|do\ not\ drink|never\ eat|never\ drink|never\ fly\ with|like|love|prefer|enjoy)
          |\ (?:always|usually|only)\ (?<does>fly|travel|stay|eat|drink|sit|take)
        )(?=\s)
        /#

    private static func sentence(_ text: Substring, isTold: Bool) -> Like? {
        if let diet = text.firstMatch(of: /(?i)^I(?:'m| am) (?:a )?(?:strict )?(?:vegetarian|vegan)\b/) { return Like(words: "I" + diet.output.dropFirst(), about: "diet") }
        guard let start = text.firstMatch(of: verb) else { return nil }
        var thing: [String] = []
        for word in text[start.range.upperBound...].split(separator: " ") {
            let bare = word.trimmingCharacters(in: CharacterSet(charactersIn: ".,;:!?"))
            if bare.isEmpty || ends.contains(bare.lowercased()) { break }
            thing.append(bare)
            if bare.count < word.count { break }
        }
        let verb = (start.output.likes ?? start.output.does ?? "").lowercased()
        guard let first = thing.first?.lowercased(), thing.count <= 6, !pointing.contains(first), first != "to" || verb == "prefer", isLasting(thing) else { return nil }
        // "I like Maya" is about a person, and "I prefer Nordwing" about this one flight.
        guard isTold || start.output.does != nil || !thing.allSatisfy({ $0.first?.isUppercase == true }) else { return nil }
        let about: String
        if start.output.does != nil, thing.count > 1, ["from", "with", "in", "at", "on", "by"].contains(first) { about = "\(verb) \(first)" } else {
            let plain = thing.map { folded($0) }
            about = plain.drop { ["a", "an", "my", "to", "any"].contains($0) }.joined(separator: " ")
        }
        guard !about.isEmpty else { return nil }
        return Like(words: "I" + start.output.0.dropFirst() + " " + thing.joined(separator: " "), about: about)
    }

    private static func isLasting(_ words: [String]) -> Bool { !words.contains { word in word.contains(where: \.isNumber) || onlyNow.contains(word.lowercased().filter { $0.isLetter || $0 == "'" }) } }

    private static let passedOn: Set = [
        "tell", "text", "message", "send", "write", "note", "say", "says", "saying", "translate", "type", "reply", "answer", "email", "mail", "post", "tweet", "add", "put", "ask", "call", "called", "song", "lyrics", "play", "google", "spell", "mean", "means", "quote", "draft", "letter", "caption", "poem", "story", "search",
    ]
    private static let asking: Set = ["do", "did", "should", "would", "could", "can", "if", "whether", "how", "what", "why", "when", "where", "which", "who", "that", "than", "as", "unless"]
    private static let ends: Set = ["and", "but", "so", "because", "then", "when", "if", "please", "what", "where", "which", "who", "how", "while", "since", "though", "i", "i'm", "can", "could", "would", "find", "show", "search", "tell", "is", "are", "was"]
    private static let pointing: Set = ["this", "that", "it", "you", "him", "her", "them", "these", "those", "the", "your", "his", "their", "its", "how", "one", "ones", "being", "when", "either", "both", "neither", "none", "some", "something", "anything", "everything", "nothing", "as"]
    private static let onlyNow: Set = [
        "today", "tomorrow", "tonight", "yesterday", "now", "this", "here", "there", "currently", "late", "sick", "busy", "ready", "home", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday",
        "january", "february", "march", "april", "june", "july", "august", "september", "october", "november", "december",
    ]
}
