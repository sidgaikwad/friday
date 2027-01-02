/// The list of what one task may touch. Anything that isn't on it is refused.
public struct Permit: Equatable, Sendable {
    public enum Action: Hashable, Sendable {
        case press, type
        /// Allowed only after you say yes, each time.
        case risky(Risk)
    }

    public var app: String?
    /// Who this task is for. Friday opens and types in only their chats.
    public var people: [String]
    public var actions: Set<Action>

    /// An empty permit allows nothing.
    public init(app: String? = nil, people: [String] = [], actions: Set<Action> = []) {
        self.app = app
        self.people = people
        self.actions = actions
    }

    func covers(person: String) -> Bool { people.contains { sameName($0, person) } }
}

/// Apps that no permit can allow: a mistake there could do anything to the Mac.
enum NeverTouch {
    private static let apps = [
        "terminal", "iterm", "iterm2", "ghostty", "warp", "kitty", "alacritty", "wezterm", "hyper", "tabby",
        "xcode", "visual studio code", "code", "cursor", "windsurf", "zed", "sublime text", "nova", "bbedit", "textmate",
        "intellij idea", "pycharm", "webstorm", "android studio", "clion", "goland", "rider", "phpstorm", "rubymine", "emacs", "vim", "macvim", "neovide",
        "script editor", "automator", "shortcuts", "keychain access", "passwords", "1password", "bitwarden", "lastpass", "dashlane",
        "system settings", "system preferences", "disk utility", "activity monitor", "console", "directory utility", "migration assistant",
    ]

    static func includes(app: String) -> Bool {
        var name = Words(app).list
        if name.last == "app" { name.removeLast() }
        return apps.contains(name.joined(separator: " "))
    }
}

// MARK: Before the plan starts

extension Permit {
    /// Everything in the plan that this permit doesn't allow. A plan starts only if this is empty.
    public func problems(with plan: Plan, alreadyOpen: Bool = false) -> [PlanRefused.Problem] {
        var problems: [PlanRefused.Problem] = []
        var opened = alreadyOpen
        var place: String?
        for line in plan.lines {
            func no(_ why: String) { problems.append(.init(line: line.number, reason: why)) }
            switch line.step {
            case .read, .ask, .done, .look: continue
            case .open(let name):
                opened = true
                place = nil
                if let why = refusal(ofApp: name) { no(why) }
                continue
            default: if !opened { no("the plan must open its app first"); opened = true }
            }
            switch line.step {
            case .press(let target), .maybePress(let target):
                if let why = refusal(ofPressing: target) { no(why) }
                if target.kind == .row { place = nil }
            case .type(let field, _), .change(let field, _, _):
                if let why = refusal(ofTypingIn: Item(.field, field), place: place) { no(why) }
            case .key(let key):
                if !actions.contains(.press) { no("the permit doesn't allow pressing") }
                // Return can send. Elsewhere the screen decides, just before the press.
                if key == .enter, Self.isStrict(app) { no("the permit doesn't allow Return here, because it could send") }
            case .check(let check): place = check.place(after: place)
            case .open, .read, .ask, .done, .look: break
            }
        }
        return problems
    }

    func refusal(ofApp name: String) -> String? {
        if NeverTouch.includes(app: name) { return "Friday never touches \(quoted(name))" }
        guard let app, sameName(app, name) else { return "the permit doesn't allow \(quoted(name))" }
        return nil
    }

    private func refusal(ofPressing target: Target) -> String? {
        if target.kind == .row {
            if !actions.contains(.press) { return "the permit doesn't allow pressing" }
            return covers(person: target.name) ? nil : "the permit isn't for \(quoted(target.name))"
        }
        let item = Item(target.kind, target.name)
        return refusal(of: Screen([item]).judgePress(item))
    }

    func refusal(ofTypingIn field: Item, place: String?) -> String? {
        if case .never(let why) = Screen([field]).judgeTyping(in: field) { return "Friday never types there: \(why)" }
        if !actions.contains(.type) { return "the permit doesn't allow typing" }
        if let place, !covers(person: place) { return "the permit isn't for \(quoted(place))" }
        return nil
    }

    func refusal(of judgement: Judgement) -> String? {
        switch judgement {
        case .ordinary: actions.contains(.press) ? nil : "the permit doesn't allow pressing"
        case .risky(let risk): actions.contains(.risky(risk)) ? nil : "the permit doesn't allow Friday to \(risk.rawValue)"
        case .never(let why): "Friday never does this: \(why)"
        }
    }
}

// MARK: Just before each press

/// What you are asked before something risky. It is made from the screen, never from the plan's words.
public struct Question: Equatable, Sendable, CustomStringConvertible {
    public let risk: Risk?
    /// For sending: whose chat is open and what is in its box, exactly as on the screen. Your yes is for these alone.
    public var who: String?
    public var what: String?
    public let description: String

    public init(risk: Risk?, description: String) { (self.risk, self.description) = (risk, description) }

    /// The question alone, for the pill.
    public var short: String { who.map { "Send to \($0)?" } ?? parts.short }
    /// What your yes is for: the message, or what exactly would happen.
    public var detail: String { what ?? (who == nil ? parts.detail : description.range(of: "It says: ").map { String(description[$0.upperBound...]) } ?? "") }
    /// The word on the button.
    public var yes: String {
        switch risk {
        case .send: "Send"
        case .delete: "Delete"
        case .pay: "Pay"
        case .signIn: "Sign in"
        case .system, .live, nil: "Yes"
        }
    }

    private var parts: (short: String, detail: String) {
        if let end = description.range(of: "? ") { return (String(description[..<end.lowerBound]) + "?", String(description[end.upperBound...])) }
        // "A button has no name. May I press it?"
        if description.count > 44, let end = description.range(of: ". ", options: .backwards) { return (String(description[end.upperBound...]), String(description[..<end.lowerBound]) + ".") }
        return (description, "")
    }
}

/// Whether one press may go ahead, judged on the screen as it is now.
enum Gate: Equatable {
    case go
    case ask(Question)
    case refuse(String)
}

extension Permit {
    func gate(pressing item: Item, on screen: Screen, place: String?) -> Gate {
        if item.kind == .row {
            return refusal(ofPressing: Target(.row, item.name)).map(Gate.refuse) ?? .go
        }
        return gate(screen.judgePress(item), doing: "press \(item.kind.rawValue) \(quoted(item.name))", on: screen, place: place)
    }

    func gate(pressing key: Step.Key, on screen: Screen, place: String?) -> Gate {
        let judgement: Judgement = key == .enter ? screen.judgeReturn() : .ordinary
        return gate(judgement, doing: "press the \(key.rawValue) key", on: screen, place: place)
    }

    private func gate(_ judgement: Judgement, doing what: String, on screen: Screen, place: String?) -> Gate {
        if let why = refusal(of: judgement) { return .refuse(why) }
        guard case .risky(let risk) = judgement else { return .go }
        if risk == .send {
            guard let place else { return .refuse("I can't prove who this would go to") }
            guard covers(person: place) else { return .refuse("the permit isn't for \(quoted(place))") }
        }
        var text = "May I \(risk.rawValue)? I would \(what)"
        if let place {
            // As it is written on the screen, which may differ from how the plan spells it.
            let title = screen.items.first { $0.kind == .title && sameName($0.name, place) }
            text += " in \(quoted(title?.name ?? place))"
        }
        let written = screen.items.filter {
            $0.kind == .field && $0.value?.isEmpty == false && !RiskyWords.isSearch(Words($0.name)) && !RiskyWords.isSecret(Words($0.name))
        }
        if !written.isEmpty { text += ". It says: " + written.compactMap(\.value).map(quoted).joined(separator: ", ") }
        let around = screen.items.filter { $0.kind == .text }.map(\.name)
        if risk != .send, !around.isEmpty { text += ". On the screen: " + around.prefix(3).map(quoted).joined(separator: ", ") }
        var question = Question(risk: risk, description: text)
        if risk == .send {
            question.who = screen.items.first { $0.kind == .title && sameName($0.name, place ?? "") }?.name
            question.what = written.count == 1 ? written[0].value : nil
        }
        return .ask(question)
    }
}
