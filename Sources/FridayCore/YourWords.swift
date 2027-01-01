/// The permit, made by code from what you said. The AI's plan can ask for less than
/// this, never more, and text on the screen has no say in it at all.
extension Permit {
    /// What Friday calls the chat with yourself, so that nobody has to give the AI your name.
    public static let yourself = "Myself (You)"

    /// Apps with real people in them. There a message goes to one person at a time, and Return is never pressed.
    static let strict = ["WhatsApp"]

    static func isStrict(_ app: String?) -> Bool { strict.contains { sameName($0, app ?? "") } }

    public init(yourWords words: String, plan: Plan, app: String) {
        // Only people you named yourself. A name the AI got anywhere else is left out.
        var people: [String] = []
        for line in plan.lines {
            for name in line.step.people where (sameName(name, Self.yourself) ? SendingWords.meanYou(words) : mightBe(words, name)) && !people.contains(where: { sameName($0, name) }) {
                people.append(name)
            }
        }
        var actions: Set<Action> = [.press, .type]
        if Self.isStrict(app) {
            // "WhatsApp Maya: I'm late" has no word for sending, but it means that. Friday asks first anyway.
            if people.count == 1, !SendingWords.forbid(words),
                sameName(people[0], Self.yourself) || SendingWords.ask(for: words) || Words(words).hold("whatsapp " + folded(people[0]))
            { actions.insert(.risky(.send)) }
        } else if SendingWords.ask(for: words) { actions.insert(.risky(.send)) }
        self.init(app: app, people: people, actions: actions)
    }
}

extension Plan {
    /// Every row and title the plan speaks of. In a chat app these are people and groups.
    public var people: [String] { lines.flatMap(\.step.people) }
}

extension Step {
    fileprivate var people: [String] {
        switch self {
        case .press(let target), .maybePress(let target), .check(.see(let target, _)), .check(.gone(let target)):
            target.kind == .row || target.kind == .title ? [target.name] : []
        case .open, .type, .change, .key, .read, .ask, .done, .look: []
        }
    }
}

/// Whether you asked for words that are there already to be changed. Without that, a box that has words in it is left alone.
enum ChangingWords {
    private static let verbs = [
        "change", "replace", "swap", "switch", "update", "rename", "correct", "fix", "edit", "instead", "turn", "set", "adjust", "modify",
        "badlo", "badal", "badla", "बदलो", "बदल", "बदला", "andere", "ersetze", "tausche", "korrigiere", "remplace", "change", "corrige", "modifie", "cambia", "reemplaza", "actualiza", "sostituisci", "modifica", "troca", "substitui", "muda", "verander", "vervang",
    ]
    static func ask(for words: String) -> Bool { let words = Words(words); return verbs.contains(where: words.hold) }
}

/// Whether you asked for something to be sent. Friday still asks before it sends.
/// If it isn't clear, the answer is no, and the message is only typed.
enum SendingWords {
    private static let send: Set = [
        "send", "tell", "message", "text", "dm", "ping", "ask", "reply", "answer", "say", "write", "remind",
        "invite", "wish", "thank", "inform", "warn", "congratulate", "let", "forward", "share",
        // Hindi and Marathi, in Latin letters and in their own.
        "bolo", "bol", "bolna", "batao", "bata", "batana", "bhejo", "bhej", "bhejna", "pucho", "puch", "puchna", "sang", "sanga", "pathav", "vichar",
        "बोलो", "बोल", "बताओ", "बता", "भेजो", "भेज", "पूछो", "पूछ", "सांग", "सांगा", "पाठव", "विचार",
    ]
    private static let notSend = [
        "draft", "don t send", "dont send", "do not send", "not send", "without sending", "never send", "don t text", "dont text",
        "do not text",
        "mat bhejo", "mat bhejna", "pathavu nako", "मत भेजो", "पाठवू नको",
    ] + ["don t", "dont", "do not", "never", "without"].flatMap { not in
        // "And hit send" asks for it, so only the "don't" forbids.
        ["hit", "press", "tap", "click", "hitting", "pressing", "tapping", "clicking"].flatMap { ["\(not) \($0) send", "\(not) \($0) the send"] }
    }

    private static let you = [
        "myself", "my self", "me", "my own chat", "my chat", "my own whatsapp", "my own number",
        "mujhe", "mujhko", "khud ko", "khudko", "mala", "swatala", "मुझे", "मुझको", "खुद को", "मला", "स्वतःला",
    ]

    /// Whether you spoke of yourself at all. Another chat is never yours, so this only has to be likely.
    static func meanYou(_ words: String) -> Bool {
        let words = Words(words)
        return you.contains { words.hold(Words($0).list.joined(separator: " ")) }
    }

    static func forbid(_ words: String) -> Bool {
        let words = Words(words)
        return notSend.contains { words.hold(folded($0)) }
    }

    static var starts: [String] { send.map(folded) }
    static var all: [String] { Array(send) + notSend.flatMap { $0.split(separator: " ").map(String.init) } }

    static func ask(for words: String) -> Bool {
        if forbid(words) { return false }
        let words = Words(words)
        let send = Set(send.map(folded))
        return words.list.contains { send.contains($0) }
    }
}
