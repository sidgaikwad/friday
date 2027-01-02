/// All the tasks Friday remembers. Kept as a file on this Mac; the core only makes and reads it.
public struct SavedTasks: Codable, Equatable, Sendable {
    public private(set) var list: [SavedTask] = []

    public init() {}

    /// Call this only after every check of the plan passed. `nil` if it can't be repeated without the AI.
    /// `old` is the saved task that no longer fits the app, if that is why there is a new plan.
    public mutating func learn(_ words: String, plan: Plan, app: String, replacing old: SavedTask? = nil) -> SavedTask? {
        guard let task = SavedTask(learningFrom: words, plan: plan, app: app) else { return nil }
        list.removeAll { $0 == old || ($0.words == task.words && $0.app == task.app) }
        list.append(task)
        return task
    }

    /// Counts from 1, as the list is shown.
    public mutating func forget(_ number: Int) -> SavedTask? {
        list.indices.contains(number - 1) ? list.remove(at: number - 1) : nil
    }

    public mutating func forgetAll() { list = [] }

    public struct Repeat: Equatable, Sendable {
        public let task: SavedTask
        public let plan: Plan
        public let permit: Permit
    }

    /// The saved task these words ask for again, with the blanks filled. `nil` means: ask the AI.
    ///
    /// Your words don't show where a name ends, so the names in the app decide.
    /// Only if exactly one way to read them fits is it a repeat. No AI is used.
    public func find(_ words: String, app name: String, in app: some TargetApp, locator: Locator = Locator()) async throws -> Repeat? {
        let ways = list.filter { $0.app == name }.flatMap { task in task.fillings(for: words).map { (task, $0) } }
        // Every way must start with the same word, or there is no telling whom to look for.
        guard let first = ways.first.flatMap({ Words($0.1.who).list.first }), ways.allSatisfy({ Words($0.1.who).list.first == first }) else { return nil }
        guard let names = try await locator.names(with: first, in: app) else { return nil }

        let fitting = ways.filter { way in names.contains { sameName($0, way.1.who) } }
        guard let (task, filling) = fitting.first, fitting.allSatisfy({ $0.1.what == filling.what && sameName($0.1.who, filling.who) }) else { return nil }
        // "Tell Alex Smith hi", with chats called "Alex" and "Alex Smith (work)": which one isn't clear.
        let said = Words(filling.who + " " + (filling.what ?? "")).list
        let used = Words(filling.who).list.count
        let couldBeLonger = names.contains { zip(Words($0).list, said).prefix { $0 == $1 }.count > used }
        guard !couldBeLonger, let plan = try? task.plan(filling) else { return nil }

        let permit = Permit(yourWords: words, plan: plan, app: name)
        guard permit.problems(with: plan).isEmpty else { return nil }
        return Repeat(task: task, plan: plan, permit: permit)
    }
}

// MARK: When the app has changed

extension Stop {
    /// True if it stopped because a button or field from the plan isn't in the app any more.
    ///
    /// False once any button or key may have been pressed: then a second try could do something twice.
    public func becauseTheAppChanged(_ app: some TargetApp) async throws -> Bool {
        guard !mayHavePressed, let target = line.step.control, case .screen(let screen) = try await app.carefulLook() else { return false }
        if case .none = screen.find(target) { return true }
        return false
    }

    private var mayHavePressed: Bool {
        unprovenRisk != nil || (proven + [unproven].compactMap { $0 }).contains { line in
            switch line.step {
            case .press(let target), .maybePress(let target): target.kind != .row
            case .key: true
            case .open, .type, .change, .check, .read, .ask, .done, .look: false
            }
        }
    }

    /// Empties the message box if it holds exactly what Friday typed, so a second try starts clean.
    /// False if something else is there, or it can't tell.
    public func takeBackWhatWasTyped(for permit: Permit, in app: some TargetApp) async throws -> Bool {
        for line in proven + [unproven].compactMap({ $0 }) {
            if case .change = line.step { return false }
            guard case .type(let field, let text) = line.step else { continue }
            func box() async throws -> Item? {
                guard case .screen(let screen) = try await app.carefulLook(),
                    screen.items.contains(where: { $0.kind == .title && permit.covers(person: $0.name) }),
                    case .one(let item) = screen.find(Target(.field, field))
                else { return nil }
                return item
            }
            guard let before = try await box(), let id = before.id else { return false }
            if before.value == "" { continue }
            guard before.value == text else { return false }
            do { try await app.clear(id) } catch let stop as CancellationError { throw stop } catch { return false }
            let empty = try await Patience(limit: .seconds(3), pause: .milliseconds(200)).keepTrying(in: app) {
                try await box()?.value == "" ? .settled(true) : .notYet(false)
            }
            guard empty else { return false }
        }
        return true
    }
}

extension Step {
    /// The button or field this step needs, if it needs one.
    fileprivate var control: Target? {
        switch self {
        case .press(let target), .check(.see(let target, _)): target.kind == .button || target.kind == .field ? target : nil
        case .type(let field, _), .change(let field, _, _): Target(.field, field)
        case .read(let display): Target(.display, display)
        case .open, .maybePress, .key, .ask, .done, .look, .check(.gone): nil
        }
    }
}
