import Foundation

/// Something that answers a written question: Claude, reached one way or another.
public protocol Brain: Sendable {
    /// Said to you, so you always know which one is in use.
    var name: String { get }
    func answer(system: String, prompt: String) async throws -> BrainAnswer
    /// With one PNG picture. Not every brain can see.
    func answer(system: String, prompt: String, picture: Data) async throws -> BrainAnswer
}

extension Brain {
    public func answer(system: String, prompt: String, picture: Data) async throws -> BrainAnswer { throw CantSee() }
}

public struct CantSee: Error, CustomStringConvertible {
    public let description = "this AI can't look at pictures"
    public init() {}
}

public struct BrainAnswer: Equatable, Sendable {
    public var text: String
    public var tokensIn: Int
    public var tokensOut: Int
    /// What it would cost at the API's prices, if known.
    public var dollars: Double?
    /// How full your plan is, if the answer said so.
    public var planUse: PlanUse?

    public init(text: String, tokensIn: Int = 0, tokensOut: Int = 0, dollars: Double? = nil) {
        self.text = text
        self.tokensIn = tokensIn
        self.tokensOut = tokensOut
        self.dollars = dollars
    }
}

/// What the planner needs to know about an app that its first screen doesn't show.
public struct AppGuide: Sendable {
    public let app: String
    let about: String

    public init(app: String, about: String) {
        self.app = app
        self.about = about
    }

    public static let chat = AppGuide(app: "Chat", about: """
        Chat is a messaging app. You can open a chat, type in it, and send what is typed. Nothing else.
        - field "Search" is always there. You never need to use it.
        - press row "NAME" opens the chat of that person or group, even if it is far down the list. Then title "NAME" shows.
        - An open chat has field "Message" and button "Send". After Send, the field is "" and the message shows as text.
        """)
}

extension AppGuide {
    public static let calculator = AppGuide(app: "Calculator", about: """
        This app is Calculator, not a messaging app, so the rules and the example about people and messages don't apply. It only does sums.
        - Press the buttons one by one, in the order a person would. One button per digit.
        - display "Input" shows what was pressed so far, without spaces or thousands commas, with × ÷ + − for the signs, such as "48×12".
        - Start with press button "All Clear", then see display "Input" = "0".
        - After each press, check display "Input". After button "Equals" it still shows the whole sum.
        - There is one more step here: read display "Result". Do it once, just before done. It reads the answer for you.
        - Never work out the answer yourself. In done, write ANSWER where it goes.
        - Calculator does × and ÷ before + and −. If the user wants another order, or anything these buttons can't do, use cannot.

        Example, for "what is 4 times 12":
        open "Calculator"
        see button "Equals"
        press button "All Clear"
        see display "Input" = "0"
        press button "4"
        see display "Input" = "4"
        press button "Multiply"
        see display "Input" = "4×"
        press button "1"
        see display "Input" = "4×1"
        press button "2"
        see display "Input" = "4×12"
        press button "Equals"
        see display "Input" = "4×12"
        read display "Result"
        done "4 times 12 is ANSWER."
        """)

    public static let notes = AppGuide(app: "Notes", about: """
        This app is Notes, not a messaging app, so the rules and the example about people and messages don't apply. It only makes new notes. If the user wants to read, find, change or delete a note, use cannot.
        - press button "New Note" opens a new, empty note. Then field "Note" is "".
        - type field "Note" writes the whole note at once. Do it only once. It is one line of text, so put a list in one line with commas.
        - Write what the user wants noted, in their words and language, without the part that asks for it. "Make a note to call the bank" is the note "Call the bank". If they gave exact words, use exactly those. Add nothing. Use straight quotes.
        - If they don't say what to write, use need.

        Example, for "make a note: water the plants on Friday":
        open "Notes"
        see button "New Note"
        press button "New Note"
        see field "Note" = ""
        type field "Note" "Water the plants on Friday"
        see field "Note" = "Water the plants on Friday"
        done "Made a new note."
        """)

    public static let whatsapp = AppGuide(app: "WhatsApp", about: """
        This app is WhatsApp, a messaging app. Before anything is sent, the program shows the user who and what, and asks. You don't have to ask.
        - The user's own chat is always called "Myself (You)", whatever their name is. Use it for "myself", "me" or "my own chat", as in "whatsapp myself" or "remind me on WhatsApp".
        - button "Send" shows once something is typed. Press it if they said tell, message, send, ask, reply or whatsapp someone. Don't press it if they said draft, type, or not to send. After Send, field "Message" is "" and the message shows as text.
        - The word WhatsApp only says which app to use, so leave it out of the message.
        - press row "NAME" opens the chat of that person or group, even if it is far down the list. Then title "NAME" shows. Use the name exactly as the user said it.
        - "Open", "find", "show" or "search for" a person, a group or a chat: open that chat and type nothing. What they name is the chat, so "search my notes" is the chat "My Notes".
        - field "Search" is always there. You never need to use it. Words inside messages can't be searched: use cannot.
        - An open chat has field "Message", which is "" at first.
        - One chat per request. For two people, or for anything else than this, use cannot.

        Example, for "draft to Nora on WhatsApp: I'm late":
        open "WhatsApp"
        see field "Search"
        press row "Nora"
        see title "Nora"
        see field "Message" = ""
        type field "Message" "I'm late"
        see field "Message" = "I'm late"
        done "Typed it to Nora. It isn't sent."

        Example, for "find Nora on WhatsApp":
        open "WhatsApp"
        see field "Search"
        press row "Nora"
        see title "Nora"
        done "Nora's chat is open."

        Example, for "whatsapp myself: call the bank". It is the same for anyone else:
        open "WhatsApp"
        see field "Search"
        press row "Myself (You)"
        see title "Myself (You)"
        see field "Message" = ""
        type field "Message" "call the bank"
        see field "Message" = "call the bank"
        press button "Send"
        see field "Message" = ""
        see text "call the bank"
        done "Sent to yourself."
        """)

    /// "Make a note to tell Maya" is a note, so this is asked before looking for people or sums.
    private static func isNote(_ said: Words) -> Bool {
        var words = said.list[...]
        while let first = words.first, ["please", "can", "could", "you", "hey", "friday", "just", "ok", "okay"].contains(first) { words.removeFirst() }
        let start = words.prefix(6)
        if start.starts(with: ["note", "down"]) || start.starts(with: ["note", "that"]) || start.starts(with: ["in", "notes"]) || start.starts(with: ["in", "my", "notes"]) { return true }
        guard let verb = start.first, ["make", "create", "add", "write", "take", "start", "new", "open", "delete", "read", "find", "change", "show"].contains(verb) else { return false }
        // "Make a shopping list note". These verbs are never about sending.
        if ["make", "create", "take", "start", "new"].contains(verb), start.contains("note") { return true }
        // Only small words may stand between, so "write Maya a note" stays a message.
        for word in start.dropFirst() {
            if word == "note" || word == "notes" { return true }
            guard ["me", "a", "an", "another", "new", "quick", "the", "my", "last", "short", "down"].contains(word) else { return false }
        }
        return false
    }

    /// Which app you mean. Plain code decides, so that no AI can pick another one.
    public static func meant(by words: String) -> AppGuide {
        let said = Words(words)
        if isNote(said) { return .notes }
        if said.hold("whatsapp") || said.hold("whats app") { return .whatsapp }
        if said.hold("calculator") { return .calculator }
        // "Tell me what 5 times 3 is" isn't a message to anybody.
        var rest = said.joined
        for asking in ["tell me", "let me know", "say me"] { rest = rest.replacing(" \(asking) ", with: " ") }
        if SendingWords.ask(for: rest) { return .chat }
        // One number is no sum: "set the volume to 50 percent". "Fifty five" is one.
        let isNumber = said.list.map { $0.contains(where: \.isNumber) || numbers.contains($0) }
        let hasNumber = said.list.indices.count { isNumber[$0] && ($0 == 0 || !isNumber[$0 - 1] || said.list[$0].contains(where: \.isNumber)) } > 1
        // "Add 2 eggs" is for a list.
        let addsThings = said.list.indices.contains { ["add", "added"].contains(said.list[$0]) && said.list[($0 + 1)...].drop(while: isSmall).first.map { !["and", "to", "plus", "percent"].contains($0) } ?? false }
        let hasSign = said.list.contains { sums.contains($0) && !(addsThings && ["add", "added"].contains($0)) } || words.contains(where: { "+*/×÷−%".contains($0) }) || words.contains(" - ")
        return hasNumber && hasSign ? .calculator : .chat
    }

    private static func isSmall(_ word: String) -> Bool { ["up", "together", "the", "numbers"].contains(word) || word.contains(where: \.isNumber) || numbers.contains(word) }

    private static let numbers: Set = [
        "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen",
        "sixteen", "seventeen", "eighteen", "nineteen", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety", "hundred", "thousand", "million",
    ]
    private static let sums: Set = [
        "plus", "minus", "times", "x", "multiply", "multiplied", "divide", "divided", "add", "added", "subtract", "subtracted", "percent", "sum", "calculate",
    ]
}

/// Asks the AI once for a whole plan.
public struct Planner: Sendable {
    /// Exactly what goes to the AI. Nothing else is sent.
    public struct Sent: Equatable, Sendable, CustomStringConvertible {
        public let system: String
        public let prompt: String
        public var description: String { "INSTRUCTIONS\n\n\(system)\n\nREQUEST\n\n\(prompt)\n" }

        public init(system: String, prompt: String) { (self.system, self.prompt) = (system, prompt) }
    }

    public enum Reply: Equatable, Sendable {
        case plan(Plan)
        /// Something is missing, so the AI has a question for you.
        case need(String)
        case cannot(String)
        /// Something is missing that may be found somewhere else, such as on a website. Only in an app nobody prepared.
        case find(String)
        /// It has to know what stands in a box. Only in an app nobody prepared, and only if you allow it.
        case words(field: String)
    }

    /// What you said, and what you answered when something was missing. An answer alone says little: "My notes" means something only after its question.
    public struct Wish: Equatable, Sendable {
        public let said: String
        public var answers: [Exchange]
        /// What you told Friday before, if your sentence names it. It isn't part of your words.
        public var facts: [Fact]

        public init(_ said: String, _ answers: [Exchange] = [], facts: [Fact] = []) { (self.said, self.answers, self.facts) = (said, answers, facts) }

        /// Only your own words, without the questions.
        public var words: String { ([said] + answers.map(\.answer)).joined(separator: "\n") }

        /// As the AI reads it.
        var told: String {
            "The user said: \(quoted(said))\n" + WhatWasRead.note(for: said) + facts.map { "The user told you before: \($0.name) is \(quoted($0.thing))\n" }.joined() + answers.map { "You asked: \(quoted($0.question))\nThe user answered: \(quoted($0.answer))\n" }.joined()
        }
    }

    /// A question the AI had, and what you said.
    public struct Exchange: Equatable, Sendable {
        public let question: String
        public let answer: String

        public init(question: String, answer: String) {
            self.question = question
            self.answer = answer
        }
    }

    public let brain: any Brain
    public let guide: AppGuide

    public init(brain: any Brain, guide: AppGuide) {
        self.brain = brain
        self.guide = guide
    }

    /// Only your words and the names of the buttons and boxes. Not the names in lists,
    /// not messages, not what is typed anywhere, and no picture.
    public func request(_ words: String, exchanges: [Exchange] = [], facts: [Fact] = [], on screen: Screen) -> Sent {
        var prompt = Wish(words, exchanges, facts: facts).told
        let shown = screen.items.filter { [.button, .field, .display, .link, .tab, .checkbox, .menuitem].contains($0.kind) }
        prompt += "\nThe app is \(quoted(guide.app)). On its screen now:\n"
        prompt += shown.map { "\($0.kind.rawValue) \(quoted($0.name))" }.joined(separator: "\n")
        return Sent(system: Self.instructions + "\n\n" + guide.about, prompt: prompt)
    }

    /// Throws `PlanRefused` if the AI's plan can't be read. It isn't asked again.
    public func ask(_ sent: Sent) async throws -> (reply: Reply, answer: BrainAnswer) {
        let answer = try await brain.answer(system: sent.system, prompt: sent.prompt)
        return (try Self.read(answer.text), answer)
    }

    static func read(_ text: String, mayLook: Bool = false) throws -> Reply {
        // The marks around what was read are only for the AI.
        var lines = WhatWasRead.bare(text).split(whereSeparator: \.isNewline).map { $0.trimmingCharacters(in: .whitespaces) }.filter { !$0.isEmpty }
        // Some answers come wrapped as code.
        if lines.count > 2, lines[0].hasPrefix("```"), lines[lines.count - 1] == "```" { lines = Array(lines.dropFirst().dropLast()) }
        if lines.count == 1 {
            if mayLook, let what = Plan.oneSentence(after: "find", in: lines[0]) { return .find(what) }
            if mayLook, let field = Plan.oneQuote(after: "words field", in: lines[0]) { return .words(field: field) }
            if let question = Plan.oneSentence(after: "need", in: lines[0]) { return .need(question) }
            if let why = Plan.oneSentence(after: "cannot", in: lines[0]) { return .cannot(why) }
        }
        return .plan(try Plan(reading: lines.joined(separator: "\n"), mayLook: mayLook))
    }

    static let instructions = """
        You write plans for a program that uses a Mac app for the user. The program runs your plan line by line and checks every step. It asks the user itself before anything is sent, so you never ask for that.

        Answer with one of these three, and nothing else. No explanation, no code marks.
        1. A plan.
        2. need "question": only if something is missing that you can't know, such as who or what to say. One short question. Never ask again for something the user already answered.
        3. cannot "reason": if this app can't do it.

        A plan has one step per line:
        open "App"
        press KIND "name"
        type field "name" "text"
        done "what was done"
        And checks:
        see KIND "name"
        see KIND "name" = "value"
        gone KIND "name"
        KIND is row, button, field, title or text. Inside quotes, write " as \\" and \\ as \\\\.

        Rules:
        - The first line is open. The last line is done.
        - After every open, press and type, the next line is a check that proves it worked.
        - After pressing a row, check its title before you type.
        - Spell people's names as the user did. Never guess who "her" or "my boss" is: use need.
        - If the user names somebody, use that name. The program finds them, or says so if they aren't there.
        - Write the message as the user would send it: "tell Nora I'm late" is the message "I'm late". If they gave exact words, use exactly those. Keep their language. Add nothing.
        - If they say to type or draft it, or not to send it, don't press Send.
        - For two people, do one after the other in the same plan.

        Example, for "tell Nora I'm late":
        open "Chat"
        see field "Search"
        press row "Nora"
        see title "Nora"
        type field "Message" "I'm late"
        see field "Message" = "I'm late"
        press button "Send"
        see field "Message" = ""
        see text "I'm late"
        done "Sent to Nora."
        """
}
