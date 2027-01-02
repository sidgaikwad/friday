import Foundation

/// Works in an app nobody prepared: the AI plans the next few steps, plain code does and checks
/// them, and when a new screen comes up, it is asked again.
///
/// Here Friday never sends, deletes, pays or signs in. That needs a prepared app.
public struct Explorer: Sendable {
    public enum Outcome: Equatable, Sendable {
        /// With a recipe if it can be repeated. `usedAI` is false if it already was one.
        case done(String, recipe: Recipe?, usedAI: Bool)
        case need(String)
        /// It may be found somewhere else, such as on a website.
        case find(String)
        case cannot(String)
        case stopped(String)
    }

    public let brain: any Brain
    public let app: String
    public let privacy: Privacy
    public var runner = Runner()
    /// How many times the AI may be asked for one task.
    public var mostTurns = 7
    /// What was done already, if it begins again after a question to you.
    public var before: [String] = []
    /// Hears about each of its own steps, and each one that didn't work, the way the AI is told.
    public var notes: @Sendable (String) -> Void = { _ in }
    /// Your own words, if `wish` is only the AI's cut of them.
    public var allowedBy: String?
    /// Hears that something it wrote may be there, although nothing proves it. Nobody should write it again then.
    public var unsure: @Sendable () -> Void = {}
    /// Hears what stood in a box whose change stopped halfway.
    public var halfway: @Sendable (String) -> Void = { _ in }
    /// Whether this address may be opened without asking you. Once something was read, and nobody said more, only one of your own words. In a browser's own box, a search is an address too.
    public var mayOpen: (@Sendable (String) -> Bool)?
    /// Asked before the words in one of your boxes go to the AI. Without a yes they never do.
    public var mayRead: @Sendable () async -> Bool = { false }

    public init(brain: any Brain, app: String, said: String, ownNames: some Sequence<String>) {
        self.init(brain: brain, app: app, wish: .init(said), ownNames: ownNames)
    }

    public init(brain: any Brain, app: String, wish: Planner.Wish, ownNames: some Sequence<String>) {
        self.brain = brain
        self.app = app
        self.wish = wish
        privacy = Privacy(ownNames: ownNames, said: wish.words)
    }

    private let wish: Planner.Wish
    private var said: String { wish.words }

    public func request(after done: [String], on screen: Screen) -> Planner.Sent {
        var prompt = wish.told + (wish.told.contains("⟦") ? "" : WhatWasRead.note(for: done.joined())) + "The app is \(quoted(app)). It is open.\n"
        prompt += done.isEmpty ? "Nothing was done yet.\n" : "So far:\n" + done.joined(separator: "\n") + "\n"
        prompt += "\nOn its screen now:\n" + privacy.describe(screen)
        return Planner.Sent(system: Self.instructions, prompt: prompt)
    }

    /// `sending` hears exactly what goes to the AI, just before. `report` hears about each finished step.
    public func run(
        in real: some TargetApp, knowing recipes: Recipes = Recipes(), sending: (Planner.Sent) throws -> Void = { _ in }, report: (Plan.Line, String) -> Void = { _, _ in },
        agree: (Question) async -> Bool = { _ in false }
    ) async -> Outcome {
        let target = Plain(app: real)
        var done = before
        func note(_ words: String) {
            done.append(words)
            notes(words)
        }
        /// In a row. A step that worked wipes them out.
        var setbacks = 0
        /// Which steps failed, and which answers came on which screen. The same thing isn't tried a third time.
        var failures: [String: Int] = [:], rounds: [String: Int] = [:]
        var worked: [Plan] = [], wentWrong = false
        /// If words of yours were read, the steps aren't kept.
        var hasRead = before.contains { $0.contains("⟦") }
        var hasWritten = false, mayBeThere = false
        defer { if mayBeThere { unsure() } }
        func stood(_ field: String) -> String? { done.last { $0.hasPrefix(Self.wordsIn(field)) }.map { WhatWasRead.bare(String($0.dropFirst(Self.wordsIn(field).count))) } }
        func kept(_ plan: Plan) async throws -> Bool {
            mayBeThere = try await !isKept(plan, in: target)
            return !mayBeThere
        }
        func setBack() {
            setbacks += 1
            wentWrong = true
        }
        var looked = false
        /// True if a picture gave names to buttons that had none. Once per task.
        func lookAtOnePicture() async throws -> Bool {
            guard !looked else { return false }
            looked = true
            let privacy = privacy
            guard let picture = try await target.picture({ privacy.mayShow($0) }) else { return false }
            let prompt = "The app is \(quoted(app))."
            try sending(Planner.Sent(system: Helper.instructions, prompt: prompt + "\n(and one picture, \(picture.count / 1000) KB, with private things covered)"))
            let names = Helper.read(try await brain.answer(system: Helper.instructions, prompt: prompt, picture: picture).text)
            target.call(names)
            if !names.isEmpty { note("Some buttons had no name. A picture was used to name them.") }
            return !names.isEmpty
        }
        do {
            try await target.open(app)
            if let plans = recipes.plans(for: said, app: app) {
                var again = runner
                again.mustChange = false
                for plan in plans {
                    _ = try await steady(target)
                    let result = await again.run(plan, permit: permit(for: plan), alreadyOpen: true, in: target, agree: { _ in false }, report: { line, proof in
                        note("\(line.step)")
                        report(line, proof)
                    })
                    if case .done(let summary) = result {
                        guard try await kept(plan) else { return .stopped(Self.notKept) }
                        return .done(summary, recipe: nil, usedAI: false)
                    }
                    guard case .paused = result else {
                        try Task.checkCancellation()
                        // If nothing was done yet, it is a fresh start.
                        if case .stopped(let stop) = result, stop.unproven == nil, done.isEmpty { break }
                        // The app changed. The AI goes on from here, and is told what was done.
                        if case .stopped(let stop) = result { note(Self.setback(stop)) }
                        setBack()
                        break
                    }
                }
            }
            for _ in 0..<mostTurns {
                guard case .screen(let screen) = try await steady(target) else { return .stopped("I couldn't read the screen") }
                let sent = request(after: done, on: screen)
                try sending(sent)
                let answer = try await brain.answer(system: sent.system, prompt: sent.prompt)
                try Task.checkCancellation()
                let plan: Plan
                do {
                    switch try Planner.read(answer.text, mayLook: true) {
                    case .find(let what): return .find(what)
                    case .words(let field):
                        // The same box a second time would bring nothing new.
                        guard let said = try words(in: field, on: screen) else { return .stopped("the AI asked for words that it may not have") }
                        guard await mayRead() else { return .stopped("you didn't want me to read the words in \(field)") }
                        let note = Self.wordsIn(field) + WhatWasRead.marked(said)
                        guard !done.contains(note) else { throw PlanRefused(problems: [.init(line: 1, reason: "you have those words already")]) }
                        done.append(note)
                        notes(note)
                        hasRead = true
                        continue
                    case .need(let question):
                        if try await lookAtOnePicture() { continue }
                        return .need(question)
                    case .cannot(let why):
                        if try await lookAtOnePicture() { continue }
                        return .cannot(why)
                    case .plan(let read): plan = read
                    }
                    try mustProve(plan)
                    let round = "\(screen)\n\(plan.lines.map { "\($0.step)" })"
                    rounds[round, default: 0] += 1
                    guard rounds[round]! < 3 else { return .stopped("it went in a circle") }
                    if let twice = plan.lines.first(where: { failures["\($0.step)", default: 0] > 1 }) { throw PlanRefused(problems: [.init(line: twice.number, reason: "that didn't work twice; take another way")]) }
                    let mayOpen = mayOpen ?? (hasRead ? { Addresses(first: [], yours: allowedBy ?? said).mayOpen($0) } : nil)
                    func mayGo(to text: String, in field: String) throws {
                        guard let mayOpen, Site.browsers.values.contains(app), isForAddresses(field), !mayOpen(text), !mayOpen("google.com/search?q=" + text.split(separator: " ").joined(separator: "+")) else { return }
                        throw PlanRefused(problems: [.init(line: 1, reason: "that address or search isn't the user's, and it could carry away what was read")])
                    }
                    var guesses: [String] = [], written = screen.holdsWords
                    for line in plan.lines {
                        // Found whatever its capitals, like every name.
                        switch line.step {
                        case .change(let field, let old, let new):
                            guard ChangingWords.ask(for: allowedBy ?? said) else { throw PlanRefused(problems: [.init(line: line.number, reason: "the user didn't ask to change words that are there")]) }
                            guard hasRead, let now = stood(field), now.contains(old) else { throw PlanRefused(problems: [.init(line: line.number, reason: "ask for the words in that box first")]) }
                            guard Words(old).list.count < 2 || Words(old).joined != Words(now).joined || mightBe(allowedBy ?? said, old) else { throw PlanRefused(problems: [.init(line: line.number, reason: "that would replace all of it; change only the part that the user means")]) }
                            try mayGo(to: new, in: field)
                            written = true
                        case .type(let field, let text):
                            try mayGo(to: text, in: field)
                            if !text.isEmpty, !RiskyWords.isSearch(Words(field)) { written = true }
                        case .press(let target), .maybePress(let target):
                            guard folded(target.name).hasSuffix(Helper.mark) else { break }
                            // Sending is never allowed here, so a yes couldn't help.
                            if written { return .stopped("a button there has no name, and it may send what is written in a box. Please press it yourself") }
                            if !guesses.contains(target.name) { guesses.append(target.name) }
                        default: break
                        }
                    }
                    for guess in guesses {
                        let name = String(guess.dropLast(Helper.mark.count))
                        guard await agree(Question(risk: nil, description: "A button in \(app) has no name. From a picture it looks like \(quoted(name)). May I press it?")) else {
                            return .stopped("I left that button alone")
                        }
                    }
                } catch let why as PlanRefused {
                    setBack()
                    guard setbacks < 3 else { return .stopped("the AI's plan isn't one I can follow: \(why)") }
                    note("Your last plan was refused and not started: \(why)")
                    continue
                }
                if plan.lines.contains(where: { if case .change = $0.step { true } else if case .type(let field, _) = $0.step { !RiskyWords.isSearch(Words(field)) } else { false } }) { hasWritten = true }
                let result = await runner.run(plan, permit: permit(for: plan), alreadyOpen: true, in: target, agree: { _ in false }, report: { line, proof in
                    note("\(line.step)")
                    report(line, proof)
                })
                switch result {
                case .done(let summary):
                    guard try await kept(plan) else { return .stopped(Self.notKept) }
                    worked.append(plan)
                    // After a wrong turn, the steps aren't worth repeating.
                    return .done(summary, recipe: !wentWrong && !hasRead ? Recipe(said: said, app: app, plans: worked) : nil, usedAI: true)
                case .paused:
                    mayBeThere = false
                    worked.append(plan)
                    setbacks = 0
                case .refused(let why):
                    setBack()
                    guard setbacks < 3 else { return .stopped("that isn't allowed in an app I don't know: \(why)") }
                    note("Your last plan was refused and not started: \(why)")
                case .stopped(let stop):
                    if stop.unproven != nil, hasWritten { mayBeThere = true }
                    if case .change(let field, _, _)? = stop.unproven?.step {
                        halfway(stood(field) ?? "")
                        return .stopped(stop.why)
                    }
                    try Task.checkCancellation()
                    if !stop.proven.isEmpty { setbacks = 0 }
                    setBack()
                    if setbacks == 2, try await lookAtOnePicture() { setbacks = 1 }
                    guard setbacks < 3 else { return .stopped("\(stop)") }
                    failures["\((stop.unproven ?? stop.line).step)", default: 0] += 1
                    note(Self.setback(stop))
                }
            }
            return .stopped("it took too many steps")
        } catch is CancellationError { return .stopped("it was told to stop") } catch { return .stopped("\(error)") }
    }

    /// What one box says. Never one that is for a secret, and nothing that looks like one.
    private func words(in field: String, on screen: Screen) throws -> String? {
        guard privacy.mayShow(field), case .one(let item) = screen.find(Target(.field, field)) else { throw PlanRefused(problems: [.init(line: 1, reason: "there is no such box")]) }
        let secrets = ["password", "passcode", "stream key", "secret", "token", "pin code"]
        guard item.kind == .field, case .ordinary = screen.judgeTyping(in: item), let value = item.value, !Glance.hasCardNumber(value),
            !secrets.contains(where: { Words(item.name).hold($0) || Words(value).hold($0) })
        else { return nil }
        return String(value.prefix(4000))
    }

    private func isForAddresses(_ field: String) -> Bool { RiskyWords.isSearch(Words(field)) || ["address", "website", "location"].contains(where: Words(field).hold) }

    private static func wordsIn(_ field: String) -> String { "The words in field \(quoted(field)): " }
    private static let notKept = "it looked done, but after I left the box it didn't show any more. Please check it"

    /// Many apps keep what was typed only when you leave the box. So Friday leaves it, and looks at the proof again.
    private func isKept(_ plan: Plan, in target: some TargetApp) async throws -> Bool {
        guard try await target.leaveBox() else { return true }
        guard case .screen(let screen) = try await steady(target) else { return false }
        return plan.lines.allSatisfy { line in
            guard case .check(.see(let field, let value?)) = line.step, field.kind == .field, !value.isEmpty else { return true }
            // The box may be gone, with its words now in the list.
            return screen.items.contains { $0.value.map(folded) == folded(value) || folded($0.name).contains(folded(value)) }
        }
    }

    /// The reason may hold names from the screen, so the AI gets only its own step back.
    private static func setback(_ stop: Stop) -> String {
        "This step didn't work: \((stop.unproven ?? stop.line).step)" + (stop.unproven == nil ? "" : ". It may have done something, so look at the screen before you repeat anything.")
    }

    /// Only names you said or that belong to the app, and nothing risky at all.
    private func permit(for plan: Plan) -> Permit {
        let names = plan.lines.compactMap { line -> String? in
            switch line.step {
            case .press(let target), .maybePress(let target), .check(.see(let target, _)), .check(.gone(let target)):
                target.kind == .row || target.kind == .title ? target.name : nil
            case .open, .type, .change, .key, .read, .ask, .done, .look: nil
            }
        }
        return Permit(app: app, people: names.filter(privacy.mayShow), actions: [.press, .type])
    }

    /// "Done" counts only after something on the screen proved it.
    private func mustProve(_ plan: Plan) throws {
        guard case .done? = plan.lines.last?.step, !plan.lines.contains(where: { $0.step.isCheck }) else { return }
        throw PlanRefused(problems: [.init(line: plan.lines[0].number, reason: "nothing proves that it is done; put a see line before done")])
    }

    /// The screen once two looks in a row agree, so that one still sliding in isn't used.
    private func steady(_ target: some TargetApp) async throws -> Look {
        var last: Look?
        return try await Patience(limit: runner.limit, pause: runner.pause).keepTrying(in: target) {
            let now = try await target.carefulLook()
            defer { last = now }
            if case .screen = now, now == last { return .settled(now) }
            return .notYet(now)
        }
    }

    static let instructions = """
        You control a Mac app for the user, a few steps at a time. A program does your steps and checks each one. You have never seen this app before, so go by the names on its screen. Names that may be private are hidden from you, and only counted.

        Answer with one of these five, and nothing else. No explanation, no code marks.
        1. The next steps.
        2. need "question": only if something is missing that only the user knows. One short question.
        3. find "what is missing": if it isn't here, but stands on a website or in another app.
        4. words field "name": if you have to know what stands in a box. The user is asked. Only for a box that "has words in it", and only if the request needs it.
        5. cannot "reason": if this app can't do it, or if it needs sending, deleting, paying or signing in, which is not allowed here.

        One step per line:
        press KIND "name"
        type field "name" "text"
        change field "name" "old words" "new words"
        look "what you expect to see"
        done "what was done"
        And checks:
        see KIND "name"
        see KIND "name" = "value"
        gone KIND "name"
        KIND is button, field, checkbox, tab, row, link, menuitem or text. Inside quotes, write " as \\" and \\ as \\\\.

        Rules:
        - Press and type only things on the screen now, with exactly that kind and name, or things whose name the user said.
        - After every press and type, the next line is a check, or look. Use look whenever you can't know what the screen will show. It must be the last line, and then you get the new screen.
        - The last line is look or done. Say done only after a see line that proves the user's whole request, such as see text "milk" or see field "Title" = "milk". Never say done for something you didn't prove.
        - A checkbox is "on" or "off": see checkbox "Dark mode" = "on". Press it only if it isn't right yet.
        - change puts other words in the place of a part of what a box says, and leaves the rest as it is. Only if the user asked for a change, and after words field. Copy the old words exactly as they stand there, as few as you can. They must stand there once.
        - type works only in an empty box. It doesn't press Return. After typing, press the button that keeps it, if there is one.
        - A button called "Unnamed button 1" has no name and can't be pressed. If you need one of those, answer cannot, and a picture will be used to name it.
        - Once you have seen a form, you know it. So for several things of the same kind, don't use look between them: write the steps for as many as you can in one answer, with see field "Title" = "" after the button that opens the form.
        - Do only what the user asked. Don't change anything else. If a step didn't work, try another way once.
        - Write text as the user gave it, in their language.

        Example of an answer:
        press button "New Item"
        look "a box for the name"
        """
}

/// An unknown app can have many headings, and none of them says who would get a message. So here
/// they are plain text. Nothing can be sent in such an app, which is what the rule about titles is for.
private struct Plain<App: TargetApp>: TargetApp {
    let app: App

    func look() async throws -> Screen {
        var count: [String: Int] = [:]
        return Screen(try await app.look().items.map { item in
            var item = item
            if item.kind == .title { item.kind = .text }
            // Forms often have boxes with the same name. The second one becomes "Name (2)".
            if item.kind == .field {
                let before = count[folded(item.name), default: 0]
                count[folded(item.name)] = before + 1
                if before > 0 { item.name = item.name.split(separator: " ").joined(separator: " ") + " (\(before + 1))" }
            }
            return item
        })
    }
    func open(_ name: String) async throws { try await app.open(name) }
    func press(_ id: Int) async throws { try await app.press(id) }
    func type(_ text: String, into id: Int) async throws { try await app.type(text, into: id) }
    func clear(_ id: Int) async throws { try await app.clear(id) }
    func change(_ old: String, to new: String, in id: Int) async throws { try await app.change(old, to: new, in: id) }
    func key(_ key: Step.Key) async throws { try await app.key(key) }
    func leaveBox() async throws -> Bool { try await app.leaveBox() }
    func picture(_ mayShow: @escaping @Sendable (String) -> Bool) async throws -> Data? { try await app.picture(mayShow) }
    func call(_ names: [Int: String]) { app.call(names) }
    func scroll(_ direction: ScrollDirection) async throws { try await app.scroll(direction) }
    var now: Duration { app.now }
    func wait(_ time: Duration) async throws { try await app.wait(time) }
}
