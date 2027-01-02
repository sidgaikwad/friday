import Foundation

/// Which address a list may open that was only written along the way. By then something was read, and an address could carry it away,
/// or come from a page that gives orders. Plain code, from your own words and the first list.
public struct Addresses: Sendable {
    private let first: Set<URL>, yours: Words, sites: Set<String>

    /// `first`: every address in the first list, which was written before anything was read.
    public init(first: [String], yours: String) {
        self.first = Set(first.compactMap(Site.address))
        self.yours = Words(yours)
        let words = self.yours
        // "Instagram", or an address that you said.
        let named = Site.known.merging(Self.more) { one, _ in one }.filter { $0.key.count > 1 && words.hold($0.key) }.map(\.value)
        let said = yours.split { $0.isWhitespace || ",;\"“”()".contains($0) }.compactMap { Site.address($0.trimmingCharacters(in: CharacterSet(charactersIn: ".:!?'’")))?.host()?.lowercased() }
        sites = Set((named + said).map(Self.bare))
    }

    /// True if it was in the first list. Or if you named the site, or it is a search, and every word in it is yours. Otherwise you are asked, and you see it.
    public func mayOpen(_ address: String) -> Bool {
        guard let url = Site.address(address), let host = url.host()?.lowercased() else { return false }
        if first.contains(url) { return true }
        guard sites.contains(Self.bare(host)) || Self.searches.contains(Self.bare(host)) else { return false }
        let rest = String(url.absoluteString.drop { $0 != ":" }.dropFirst(3).drop { $0 != "/" && $0 != "?" && $0 != "#" })
        return Words(rest.replacing("+", with: " ").removingPercentEncoding ?? "?").list.allSatisfy(isYours) && rest.removingPercentEncoding != nil
    }

    private func isYours(_ word: String) -> Bool {
        if yours.list.contains(word) || Self.small.contains(word) { return true }
        // "Lamps" for a lamp, and "05" for the 5th.
        if word.count > 3, word.hasSuffix("s"), yours.list.contains(String(word.dropLast())) || yours.list.contains(word + "s") { return true }
        return yours.list.contains(word + "s") && word.count > 3 || Int(word).map { yours.list.contains(String($0)) } == true
    }

    private static func bare(_ host: String) -> String { host.hasPrefix("www.") ? String(host.dropFirst(4)) : host }

    private static let searches: Set = ["google.com", "duckduckgo.com", "bing.com", "youtube.com"]
    private static let more = ["twitch": "twitch.tv", "tiktok": "tiktok.com", "ebay": "ebay.com", "booking": "booking.com", "airbnb": "airbnb.com", "pinterest": "pinterest.com", "discord": "discord.com"]
    /// Words that say nothing, and what searches are made of.
    private static let small: Set<String> = Set("""
        a about and at best by cheap cheapest cost costs edit en for from home hour hours how html in index is me much my near of official on open opening or page price prices profile q query results
        search settings site the to travel hotel hotels flight flights maps websearch website what when where with results search_query
        """.split(whereSeparator: \.isWhitespace).map(String.init))
}

extension SendingWords {
    /// Whether these words ask for a message to this one: "tell Nora ...", "send it to Nora". Being named somewhere isn't enough.
    static func goes(to name: String, in words: String) -> Bool {
        let words = Words(words)
        if sameName(name, Permit.yourself) { return ["myself", "my self", "my own chat", "my own whatsapp", "my own number", "whatsapp me", "message me", "text me"].contains(where: words.hold) }
        let name = Words(name).list.joined(separator: " ")
        guard !name.isEmpty else { return false }
        return (starts + ["to", "whatsapp"]).contains { verb in ["", "my ", "our ", "the "].contains { words.hold("\(verb) \($0)\(name)") } } && (ask(for: words.joined) || words.hold("whatsapp"))
    }
}

extension Permit {
    /// For a list that was written along the way: only those that your own words or the first list write to. Nobody is added.
    public func only(writtenToIn sentences: [String]) -> Permit {
        var permit = self
        permit.people = people.filter { person in sentences.contains { SendingWords.goes(to: person, in: $0) || sameName(person, $0) } }
        if permit.people.isEmpty { permit.actions.remove(.risky(.send)) }
        return permit
    }

    /// How many of these sentences write to this one.
    public static func messages(to who: String, in sentences: [String]) -> Int { sentences.count { SendingWords.goes(to: who, in: $0) } }

    /// Apps where a message goes to a person.
    public static func sends(in app: String) -> Bool { isStrict(app) }
}
