/// Why Friday stopped, and what may already have been done.
public struct Stop: Equatable, Sendable {
    public let line: Plan.Line
    public let why: String
    /// Steps that changed something and were proven.
    public let proven: [Plan.Line]
    /// A step that may have changed something, but wasn't proven.
    public let unproven: Plan.Line?
    /// What kind of risky thing the unproven step was, if you had said yes to one.
    public let unprovenRisk: Risk?
}

public enum RunResult: Equatable, Sendable {
    case done(String)
    /// It did all its steps, and a new screen is up that needs new ones.
    case paused(String)
    /// The permit doesn't allow this plan, so it never started.
    case refused(PlanRefused)
    case stopped(Stop)
}

/// Follows a plan one step at a time. The first thing that isn't right stops it.
public struct Runner: Sendable {
    public var limit: Duration
    public var pause: Duration
    /// How long to wait for something that is only sometimes there.
    public var maybeLimit: Duration = .seconds(1)

    /// Whether a change that only a new look can prove must show at once. In a repeat, the list to open
    /// may be open already, and the next steps still have to find everything they need.
    var mustChange = true

    public init(limit: Duration = .seconds(5), pause: Duration = .milliseconds(200)) {
        self.limit = limit
        self.pause = pause
    }

    /// Checks the whole plan against the permit, then each step again just before it runs.
    ///
    /// `agree` asks you a question; no answer must come back as no. `report` hears about each finished step.
    public func run(
        _ plan: Plan, permit: Permit, alreadyOpen: Bool = false, in app: some TargetApp,
        agree: (Question) async -> Bool = { _ in false },
        report: (Plan.Line, String) -> Void = { _, _ in }
    ) async -> RunResult {
        let problems = permit.problems(with: plan, alreadyOpen: alreadyOpen)
        guard problems.isEmpty else { return .refused(PlanRefused(problems: problems)) }
        return await follow(plan, permit: permit, in: app, agree: agree, report: report)
    }

    /// Runs without checking the whole plan first. Each step is still checked.
    func follow(
        _ plan: Plan, permit: Permit, in app: some TargetApp,
        agree: (Question) async -> Bool = { _ in false },
        report: (Plan.Line, String) -> Void = { _, _ in }
    ) async -> RunResult {
        var place: String?
        var proven: [Plan.Line] = []
        var unproven: Plan.Line?
        var risk: Risk?
        var answer = ""
        /// The screen just before a change that only a new look can prove.
        var before: Look?

        for (index, line) in plan.lines.enumerated() {
            func stop(_ why: String) -> RunResult {
                .stopped(Stop(line: line, why: why, proven: proven, unproven: unproven, unprovenRisk: unproven == nil ? nil : risk))
            }
            do {
                try Task.checkCancellation()
                switch line.step {
                case .done(let summary):
                    report(line, "every check passed")
                    return .done(summary.replacing(Plan.answer, with: answer))
                case .look(let what):
                    if let before, let change = unproven {
                        let changed = try await Patience(limit: mustChange ? limit : maybeLimit, pause: pause).keepTrying(in: app) {
                            let now = try await app.carefulLook()
                            if case .screen = now, now != before { return .settled(true) }
                            return .notYet(false)
                        }
                        guard changed || !mustChange else { return stop("nothing changed on the screen after \(change.step)") }
                        proven.append(change)
                        unproven = nil
                    }
                    report(line, "a new screen")
                    return .paused(what)
                case .read(let display):
                    switch try await Checker(limit: limit, pause: pause).read(display, in: app) {
                    case .no(let why): return stop(why)
                    case .yes(let value):
                        answer = value
                        report(line, "it says \(quoted(value))")
                    }
                case .ask(let question):
                    guard await agree(Question(risk: nil, description: question)) else { return stop("you didn't say yes to: \(question)") }
                    report(line, "you said yes")
                case .check(let check):
                    switch try await Checker(limit: limit, pause: pause).check(check, in: app) {
                    case .no(let why): return stop(why)
                    case .yes(let proof): report(line, proof)
                    }
                    place = check.place(after: place)
                    // A step is proven once all the checks right after it have passed.
                    if let change = unproven, !plan.lines[index + 1].step.isCheck {
                        proven.append(change)
                        unproven = nil
                    }
                case .open, .press, .maybePress, .type, .change, .key:
                    if case .look = plan.lines[index + 1].step { before = try await app.carefulLook() }
                    // Set first, so that being stopped halfway counts as "may have happened".
                    unproven = line
                    risk = nil
                    let ask = { (question: Question) in
                        guard await agree(question) else { return false }
                        risk = question.risk
                        return true
                    }
                    switch try await act(line.step, permit: permit, place: place, in: app, agree: ask) {
                    case .acted(let note): report(line, note)
                    case .skipped(let note):
                        unproven = nil
                        report(line, note)
                    case .stopped(let why, let mayHaveHappened):
                        if !mayHaveHappened { unproven = nil }
                        return stop(why)
                    }
                    if line.step.leavesThePlace { place = nil }
                }
            } catch is CancellationError {
                return stop("it was told to stop")
            } catch {
                return stop("something went wrong: \(error)")
            }
        }
        // The plan reader makes sure the last line is `done`.
        return .done("")
    }

    private enum Act {
        case acted(String)
        case skipped(String)
        case stopped(String, mayHaveHappened: Bool)
    }

    private func act(
        _ step: Step, permit: Permit, place: String?, in app: some TargetApp, agree: (Question) async -> Bool
    ) async throws -> Act {
        let gate = { (screen: Screen, item: Item) in permit.gate(pressing: item, on: screen, place: place) }
        switch step {
        case .open(let name):
            if let why = permit.refusal(ofApp: name) { return .stopped(why, mayHaveHappened: false) }
            do { try await app.open(name) } catch let stop as CancellationError { throw stop } catch {
                return .stopped("opening \(quoted(name)) went wrong: \(error)", mayHaveHappened: !(error is NothingDone))
            }
            return .acted("opened")
        case .press(let target) where target.kind == .row:
            return try await pressRow(target, permit: permit, in: app)
        case .press(let target):
            return result(try await Presser(limit: limit, pause: pause).press(target, place: place, in: app, gate: gate, agree: agree))
        case .maybePress(let target):
            let outcome = try await Presser(limit: maybeLimit, pause: pause)
                .press(target, place: target.kind == .row ? nil : place, in: app, gate: gate, agree: agree)
            if case .notThere = outcome { return .skipped("not there, so skipped") }
            return result(outcome)
        case .type(let field, let text):
            if let why = permit.refusal(ofTypingIn: Item(.field, field), place: place) { return .stopped(why, mayHaveHappened: false) }
            let typer = Typer(limit: limit, pause: pause)
            switch try await typer.type(text, field: field, place: place, in: app) {
            case .typed: return .acted("typed")
            case .stopped(let why, let may): return .stopped(why, mayHaveHappened: may)
            }
        case .change(let field, let old, let new):
            if let why = permit.refusal(ofTypingIn: Item(.field, field), place: place) { return .stopped(why, mayHaveHappened: false) }
            switch try await Typer(limit: limit, pause: pause).change(old, to: new, field: field, place: place, in: app) {
            case .typed: return .acted("changed, and the rest is as it was")
            case .stopped(let why, let may): return .stopped(why, mayHaveHappened: may)
            }
        case .key(let key):
            func judge() async throws -> Gate {
                switch try await app.carefulLook() {
                case .unreadable(let why): return .refuse(why)
                case .screen(let screen):
                    if let why = screen.isNotAt(place) { return .refuse(why) }
                    return permit.gate(pressing: key, on: screen, place: place)
                }
            }
            let first = try await judge()
            switch first {
            case .go: break
            case .refuse(let why): return .stopped(why, mayHaveHappened: false)
            case .ask(let question):
                guard await agree(question) else {
                    return .stopped("you didn't say yes to: \(question)", mayHaveHappened: false)
                }
                try Task.checkCancellation()
                guard try await judge() == first else {
                    return .stopped("the screen changed while I was asking, so your yes no longer fits", mayHaveHappened: false)
                }
            }
            do { try await app.key(key) } catch let stop as CancellationError { throw stop } catch {
                return .stopped("pressing the key went wrong: \(error)", mayHaveHappened: !(error is NothingDone))
            }
            return .acted("pressed")
        case .read, .ask, .done, .check, .look:
            return .stopped("this step changes nothing", mayHaveHappened: false)
        }
    }

    private func pressRow(_ target: Target, permit: Permit, in app: some TargetApp) async throws -> Act {
        if case .refuse(let why) = permit.gate(pressing: Item(target.kind, target.name), on: Screen([]), place: nil) {
            return .stopped(why, mayHaveHappened: false)
        }
        let locator = Locator(limit: limit, pause: pause)
        let outcome: Act
        switch try await locator.bringIntoView(target, in: app) {
        case .notThere(let why), .stopped(let why): outcome = .stopped(why, mayHaveHappened: false)
        case .inView: outcome = result(try await Presser(limit: limit, pause: pause).press(target, in: app))
        }
        try await locator.clearSearch(in: app)
        return outcome
    }

    private func result(_ outcome: Presser.Outcome) -> Act {
        switch outcome {
        case .pressed: .acted("pressed")
        case .notThere(let why): .stopped(why, mayHaveHappened: false)
        case .stopped(let why, let may): .stopped(why, mayHaveHappened: may)
        }
    }
}

extension Check {
    /// The title known to be open after this check passed.
    func place(after place: String?) -> String? {
        switch self {
        case .see(let target, _): target.kind == .title ? target.name : place
        case .gone(let target): target.kind == .title ? nil : place
        }
    }
}

extension Step {
    /// After these, something else may be open, so the plan must check the title again.
    fileprivate var leavesThePlace: Bool {
        switch self {
        case .open: true
        case .press(let target), .maybePress(let target): target.kind == .row
        case .type, .change, .key, .read, .ask, .done, .check, .look: false
        }
    }
}

extension Stop: CustomStringConvertible {
    public var description: String {
        func show(_ line: Plan.Line) -> String { "line \(line.number), \(line.step)" }
        var text = "Stopped at \(show(line))\nWhy: \(why)\n"
        if let unproven {
            text += "May have happened, not proven: \(show(unproven))\n"
            if let unprovenRisk {
                text += "Look at the app before you try again: it may have happened already (\(unprovenRisk.rawValue)), and a second try could do it twice.\n"
            }
        }
        if proven.isEmpty {
            text += unproven == nil ? "Nothing was changed." : "Nothing else was changed."
        } else {
            text += "Already done: \(proven.map(show).joined(separator: "; "))"
        }
        return text
    }
}
