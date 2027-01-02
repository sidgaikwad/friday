import Foundation

/// Something you said yourself: "my wife" is "Asha".
public struct Fact: Codable, Equatable, Sendable {
    /// Begins with "my" or "our".
    public let name: String
    public let thing: String
    public init(_ name: String, _ thing: String) { (self.name, self.thing) = (name, thing) }

    /// Whether these words hold it, or a word of it.
    public func isPart(of words: String) -> Bool { mightBe(words, thing) || Words(thing).list.contains { $0.count > 2 && folded(words).contains($0) } }

    public var told: String { "\(Self.yours(name).capitalizedStart) is \(thing)" }

    /// As Friday says it: "your wife".
    public static func yours(_ name: String) -> String { "your" + name.drop { $0 != " " } }
}

/// What you told Friday to remember. Only a sentence of yours ever adds to it.
public struct Facts: Codable, Equatable, Sendable {
    public static let most = 100
    public private(set) var list: [Fact] = []
    /// What you like and don't. The newest 30.
    public private(set) var likes: [Like] = []
    public static let mostLikes = 30
    public init() {}

    /// A file from before Friday knew what you like has only the list.
    public init(from decoder: any Decoder) throws {
        let all = try decoder.container(keyedBy: CodingKeys.self)
        list = try all.decode([Fact].self, forKey: .list)
        likes = try all.decodeIfPresent([Like].self, forKey: .likes) ?? []
    }

    /// False if it was known already. What you said of the same thing before is gone.
    public mutating func keep(_ like: Like) -> Bool {
        if likes.contains(like) { return false }
        likes.removeAll { $0.isSame(like) }
        likes = (likes + [like]).suffix(Self.mostLikes)
        return true
    }

    /// What was forgotten. `nil` if there was nothing of it.
    public mutating func forget(_ like: Like) -> Like? {
        guard let old = likes.first(where: { $0.isSame(like) }) else { return nil }
        likes.removeAll { $0.isSame(like) }
        return old
    }

    /// Every sentence of it, as Friday says it: "Your wife is Asha", "You don't like hostels".
    public var told: [String] { list.map(\.told) + likes.map(\.told.capitalizedStart) }

    /// You may have two sisters, so a second one doesn't replace the first.
    public func named(_ name: String) -> [Fact] { list.filter { sameName($0.name, name) } }

    /// False if there are 100 already.
    public mutating func remember(_ fact: Fact) -> Bool {
        if holds(fact) { return true }
        guard list.count < Self.most else { return false }
        list.append(fact)
        return true
    }

    /// False if it wasn't there.
    public mutating func forget(_ fact: Fact) -> Bool {
        guard holds(fact) else { return false }
        list.removeAll { Self.same($0, fact) }
        return true
    }

    /// The one you picked. `nil` if your answer fits none or several.
    public static func picked(_ answer: String, among facts: [Fact]) -> Fact? {
        let fitting = facts.filter { mightBe(answer, $0.thing) }
        return facts.first { sameName($0.thing, answer) } ?? (fitting.count == 1 ? fitting[0] : nil)
    }

    private func holds(_ fact: Fact) -> Bool { list.contains { Self.same($0, fact) } }
    private static func same(_ a: Fact, _ b: Fact) -> Bool { sameName(a.name, b.name) && sameName(a.thing, b.thing) }
}

// MARK: What the AI is told of it

extension Facts {
    /// How you use it, and nothing of what is in it.
    public static let toldToTheAI = """
        Friday has a memory of its own, and you have none. A plain program keeps what the user says with the words "remember that my ... is ...", and tells it to them when they ask "what do you know about me?". You only see of it what stands in this message. It also keeps by itself what they like and don't like, and tells them so: when they say something like that, just go by it, and don't speak of remembering. So never say that you remember, know, noted or have kept something about the user, nor that you will, and never say that Friday can't remember things. If they want something about them remembered, or ask what is remembered, say that nothing was kept just now, and tell them which of those words to say.
        """
}

extension String {
    public var capitalizedStart: String { prefix(1).uppercased() + dropFirst() }
}

// MARK: Reading what you said

extension Facts {
    public enum Wish: Equatable, Sendable {
        case remember(Fact)
        /// "My wife is asha" may be a name, and "my wife is sick" isn't one. Nothing is kept.
        case unclear(Fact)
        /// It is a password, a code, a card number or a key, or it could be one.
        case secret
        /// Nearly "remember that ...", but nothing in it can be kept. `name`: what it was about, if that was plain.
        case nearly(name: String?)
        case list
        /// "What do you know about my sister?"
        case about(String)
        /// `thing`: only if you said it too.
        case forget(name: String, thing: String?)
        case forgetAll
        /// "Remember that I don't like hostels".
        case like(Like)
        case unlike(Like)
    }

    /// `nil` for anything else, such as "remember to call Mum" and "forget it".
    public static func read(_ said: String) -> Wish? {
        let text = bare(said), words = Words(text).list.joined(separator: " ")
        if lists.contains(words) { return .list }
        if forgetsAll.contains(words) { return .forgetAll }
        if let wish = asked(text, words) { return wish }
        if let rest = text.firstMatch(of: /(?i)^forget (?:about |that )*(I\b.+)$/)?.output.1 { return Like.told(String(rest)).map { .unlike($0) } }
        if let rest = text.firstMatch(of: /(?i)^forget (?:about |that |what (?:I told you|you know|you remember) about )?((?:my|our) .+)$/)?.output.1 {
            if let fact = Self.told(String(rest))?.fact { return .forget(name: fact.name, thing: fact.thing) }
            let name = rest.replacing(/(?i)'s name$/, with: "")
            return isName(String(name)) ? .forget(name: String(name), thing: nil) : nil
        }
        guard let rest = (text.firstMatch(of: /(?i)^(?:remember|don'?t forget|do not forget|keep in mind)[,:]? (?:that )?(.+)$/)?.output.1).map({ String($0) }) else {
            // Heard a little wrong, or said in another way. Then nothing is kept by a guess.
            return text.firstMatch(of: nearly).flatMap { near(String($0.output.1)) }
        }
        // Something to do is a reminder.
        guard rest.firstMatch(of: #/(?i)^(?:to|(?:I|we) (?:have to|need to|must|should|want to)) /#) == nil else { return nil }
        let told = Self.told(rest)
        if isSecret(rest, isTold: told != nil) { return .secret }
        if let like = Like.told(rest) { return isSecret(rest, isTold: true) ? .secret : .like(like) }
        guard let told, let fact = told.fact else { return near(rest) }
        if isNumber(fact) || fact.thing.contains(where: { !$0.isLetter && !$0.isNumber && !" '-.,&@_+/".contains($0) }) { return .secret }
        if told.isSure { return .remember(fact) }
        return fact.thing.split(separator: " ").count <= 2 ? .unclear(fact) : near(rest)
    }

    // MARK: Nearly right

    nonisolated(unsafe) private static let nearly = #/
        (?i)^(?:(?:I\ (?:want|need)\ you\ to|I(?:'d|\ would)\ like\ you\ to|you\ (?:should|must|have\ to|need\ to)|try\ to|make\ sure\ (?:you|to)|always|never|do\ you)\ )?
        (?:remember(?:ed|s|ing)?|re\ member|member|rember|remeber|rimember|don'?t\ forget|do\ not\ forget|forget(?=\ that\ )|keep\ in\ mind|bear\ in\ mind|(?:keep|save|store|learn|memori[sz]e)(?=\ that\ ))[,:]?\ (.+)$
        /#

    /// Something of yours, and nothing else: no appointment, no second wish. Those go on as before.
    private static func near(_ text: String) -> Wish? {
        let rest = text.replacing(/(?i)^(?:(?:that|this|me|what|about|the fact)[,:]? )+/, with: "")
        guard rest.firstMatch(of: /(?i)^(?:my|our) \S/) != nil else { return nil }
        let words = rest.split(separator: " ").map(String.init), small = words.map { $0.lowercased().filter { $0.isLetter || $0 == "'" } }
        guard words.count <= 12, !goesOn(words), !isOnAList(rest), !small.contains(where: { notAThing.contains($0) || $0.hasSuffix("ing") || ["left", "has", "was", "were", "birthday"].contains($0) }) else { return nil }
        if isSecret(rest, isTold: true) { return .secret }
        let name = String(rest.prefix(upTo: rest.firstRange(of: /(?i)(?:'s)? (?:is|are|called|named)\b/)?.lowerBound ?? rest.endIndex))
        // "My handle quiet otter": where the name ends isn't plain.
        return .nearly(name: isName(name) && (name != rest || words.count <= 3) ? name : nil)
    }

    /// "What do you know about ...", in any other way you may say it.
    private static func asked(_ text: String, _ words: String) -> Wish? {
        if memories.contains(words) { return .nearly(name: nil) }
        let all = #/
            (?i)^(?:(?:tell|show|give)\ me\ )?(?:what|everything|all|anything)(?:\ all)?(?:\ that)?(?:\ (?:do|did|have|can))?\ you(?:\ (?:still|already|all|even|have))*
            \ (?:know|knew|known|no|remember|remembered|have|got|kept|keep|saved|stored)(?:\ (?:so\ far|saved|stored))?\ (?:about|of|on)\ (.+)$
            /#
        let some = #/(?i)^do you (?:still )?(?:(?:know|remember|have) (?:anything|something|things?) (?:about|of|on)|remember) (.+)$/#
        guard let about = text.firstMatch(of: all)?.output.1 ?? text.firstMatch(of: some)?.output.1 else { return nil }
        let name = about.replacing(/(?i)'s name$/, with: ""), small = Words(String(name)).list
        if ["me", "myself", "us"].contains(name.lowercased()) { return .list }
        // "What do you know about Paris?" is for the AI.
        guard isName(String(name)), !isOnAList(String(name)), !small.contains(where: { notAThing.contains($0) || ["is", "are", "was", "were", "has", "last", "question", "message"].contains($0) }) else { return nil }
        return isSecret(String(name), isTold: true) ? .secret : .about(String(name))
    }

    private static let memories: Set = [
        "do you have a memory", "do you remember things", "do you remember anything", "can you remember things", "can you remember something", "remember things", "remember something", "what can you remember", "what s in your memory", "what is in your memory", "show me your memory",
        "how do i make you remember something", "how do i make you remember things",
    ]

    private static let lists: Set = [
        "what do you know about me", "what do you remember about me", "what do you remember", "what have you remembered", "what have you remembered about me", "what did i tell you to remember", "what have i told you to remember",
        "tell me what you know about me", "show me what you know about me", "tell me what you remember about me", "show me what you remember about me",
    ]
    private static let forgetsAll: Set = ["forget everything", "forget everything about me", "forget everything you know about me", "forget everything you remember about me", "forget everything i told you", "forget all about me", "forget all you know about me"]

    /// Without the words around it, and with your capitals.
    private static func bare(_ said: String) -> String {
        said.replacing("’", with: "'").trimmingCharacters(in: CharacterSet(charactersIn: " \n\t.!?"))
            .replacing(/(?i)^(?:(?:hey|ok|okay|please|friday|also|and|just|(?:can|could|would|will) you)[,.!]? )+/, with: "")
            .replacing(/(?i),? please$/, with: "")
    }

    /// "My wife is called Asha". `fact`: `nil` if it isn't about something of yours. `isSure`: it can't be how something is, such as "sick".
    private static func told(_ text: String) -> (fact: Fact?, isSure: Bool)? {
        guard let found = text.firstMatch(of: /(?i)^(.+?)(?:('s name) (?:is|are)|(?:'s| is| are) (called|named)| (?:is|are)) (.+)$/)?.output else { return nil }
        let name = String(found.1), thing = String(found.4), isNamed = found.2 != nil || found.3 != nil
        let about = Words(name), isUsual = ["usual", "favourite", "favorite", "regular", "default", "preferred"].contains { about.hold($0) }
        let words = thing.split(separator: " ").map(String.init)
        guard let first = words.first else { return nil }
        // "At five", "coming tomorrow": that is when or how, not what.
        guard !notAThing.contains(first), isNamed || isUsual || !first.hasSuffix("ing") && !["a", "an", "the"].contains(first) else { return nil }
        guard isName(name), words.count <= 6, thing.count <= 60, !goesOn(words) else { return (nil, false) }
        return (Fact(name, thing), isNamed || isUsual || first.first?.isUppercase == true || first.first?.isNumber == true || first.contains("@"))
    }

    private static let notAThing: Set = [
        "at", "on", "in", "from", "to", "under", "over", "behind", "near", "by", "with", "for", "of", "about", "up", "down", "off", "out", "not", "very", "too", "really", "so", "still", "now", "always", "never", "due", "ready", "here", "there", "back",
        "today", "tomorrow", "tonight", "next", "after", "before", "until", "between", "every", "allergic", "supposed",
    ]

    private static func isName(_ name: String) -> Bool {
        let words = name.lowercased().split(separator: " ")
        return (2...6).contains(words.count) && ["my", "our"].contains(words[0]) && name.allSatisfy { $0.isLetter || $0.isNumber || " '-".contains($0) } && !words.contains { ["and", "then", "or", "that"].contains($0) }
    }

    /// Whether a second wish or sentence follows: "Asha and tell her I'm late", "Asha. Open Notes".
    private static func goesOn(_ words: [String]) -> Bool {
        let others: Set = ["it", "her", "him", "them", "me", "you", "she", "he", "they", "we", "i", "I", "then", "but", "because"]
        if words.contains(where: { others.contains($0) || $0.hasPrefix("I'") }) { return true }
        return zip(words, words.dropFirst()).contains { word, next in
            if word.hasSuffix("."), word.count > 2, !["dr", "mr", "mrs", "ms", "st", "prof"].contains(word.dropLast().lowercased()) { return true }
            return (word == "and" || word.hasSuffix(",")) && WakeWord.starters.contains(next.lowercased())
        }
    }

    /// Whether it may be in a calendar or a list: "my 3 pm reminder", "my meeting with Sam".
    public static func isOnAList(_ name: String) -> Bool {
        let words = Words(name)
        return ["reminder", "reminders", "timer", "timers", "alarm", "alarms", "event", "events", "meeting", "meetings", "appointment", "appointments", "note", "notes", "task", "tasks"].contains { words.hold($0) }
    }

    // MARK: Secrets

    /// Secret in any sentence.
    private static let secrets = ["password", "passwords", "pass word", "passcode", "pass code", "passphrase", "pass phrase", "pin", "pins", "pincode", "p i n", "otp", "o t p", "cvv", "cvc", "iban", "ssn"]
    /// Secret if you say what it is, or a number with it. "The code review is at five" isn't.
    private static let maybeSecrets = ["code", "codes", "key", "keys", "token", "secret", "card", "login", "log in", "wifi", "wi fi", "account", "passport", "aadhaar", "credentials", "recovery phrase", "seed phrase", "social security"]

    private static func isSecret(_ text: String, isTold: Bool) -> Bool {
        let words = Words(text)
        return secrets.contains { words.hold($0) } || RiskyWords.isSecret(words) || maybeSecrets.contains { words.hold($0) } && (isTold || digits(words) > 2)
    }

    /// Four digits could be a code, and "hunter2" a password.
    private static func isNumber(_ fact: Fact) -> Bool {
        let words = Words(fact.name + " " + fact.thing)
        return digits(words) > 3 || words.list.contains { word in word.count > 24 || word.contains(where: \.isNumber) && word.count(where: \.isLetter) > 3 }
    }

    /// How many digits it comes to, also in words and with single letters: "four seven one one", "forty seven eleven".
    private static func digits(_ words: Words) -> Int {
        words.list.reduce(0) { all, word in all + (numbers[word] ?? (word.count == 1 && word != "s" ? 1 : word.count(where: \.isNumber))) }
    }
    private static let numbers: [String: Int] = {
        let all: [(Int, String)] = [
            (1, "zero oh one two three four five six seven eight nine twenty thirty forty fourty fifty sixty seventy eighty ninety double"), (2, "ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen hundred triple"), (3, "thousand"),
            (1, "shunya ek do teen char chaar panch paanch chhe chah saat aath nau"),
        ]
        return Dictionary(uniqueKeysWithValues: all.flatMap { count, words in words.split(separator: " ").map { (String($0), count) } })
    }()
}
