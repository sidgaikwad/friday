import Foundation
import FridayCore
import MacHands
import Synchronization

/// Does what you said, start to end. The app and the Terminal both use it.
public struct Engine: Sendable {
    /// What you see while it works.
    public enum Event: Equatable, Sendable {
        case opening(String)
        /// Something you told Friday is used: "my sister = Maya".
        case using(String)
        case thinking
        /// Something didn't work or was found out, so the AI is asked how the list goes on.
        case planning(String)
        /// Takes one picture of this app's window, for your question.
        case looking(String)
        /// One finished step in plain words, and how many of the known steps are proven.
        case step(String, proven: Int, of: Int)
        case learned(String)
        /// How it is being done. The last one counts.
        case way(Approach)
        /// Something in several apps: the whole list, each time a line of it changes. Steps then belong to the line that is going.
        case list([Errand.Line])
    }

    public enum Outcome: Equatable, Sendable {
        case done(String, usedAI: Bool)
        /// You asked a question, and this is the answer.
        case answered(String, usedAI: Bool)
        /// Friday can't or won't.
        case cannot(String)
        case stopped(String)
        /// It asked you something and got no answer.
        case unanswered(String)
    }

    /// What may be done with the facts you told Friday.
    public enum Memory: Equatable, Sendable {
        case on
        /// Nothing new is kept, and nothing is used. What is there can still be heard and forgotten.
        case off
        /// It isn't surely you, here at this Mac, so nothing is kept, used, told or forgotten. Says why.
        case closed(String)
    }

    /// What History and the talk of the last minutes may hold of a request.
    public enum Keeps: Equatable, Sendable {
        case all, nothing
        /// Your own sentence, and only this of how it ended.
        case brief(String)
        /// Your own sentence, and how it ended only if none of these facts is in it.
        case without([Fact])

        /// For what you two said on the way. `nil` if something in it has to stay out.
        func yours(_ words: String) -> String? {
            switch self {
            case .all, .brief: words
            case .nothing: nil
            case .without(let facts): facts.contains { $0.isPart(of: words) } ? nil : words
            }
        }

        /// `nil`: nothing at all.
        public func words(_ words: String, went: Bool) -> String? {
            switch self {
            case .all: words
            case .nothing: nil
            case .brief(let brief): brief
            case .without(let facts): facts.contains { $0.isPart(of: words) } ? "\(went ? "Done" : "Not done"). I used something you told me, so I left the rest out" : words
            }
        }
    }

    /// What it needs from you.
    public struct You: Sendable {
        public var tell: @Sendable (Event) -> Void
        /// Only a clear yes is true.
        public var agree: @Sendable (Question) async -> Bool
        /// A question about something that is missing. `nil`: no answer.
        public var answer: @Sendable (String) async -> String?
        /// The same, for something you want to look at first, such as flights on a page. It waits longer.
        public var choose: @Sendable (String) async -> String?

        public init(
            tell: @escaping @Sendable (Event) -> Void, agree: @escaping @Sendable (Question) async -> Bool, answer: @escaping @Sendable (String) async -> String?, choose: (@Sendable (String) async -> String?)? = nil
        ) {
            (self.tell, self.agree, self.answer, self.choose) = (tell, agree, answer, choose ?? answer)
        }
    }

    public var brain: @Sendable () async throws -> any Brain
    /// Asked first in an app nobody prepared, if you picked one. `brain` takes over when it fails.
    public var live: (@Sendable () async throws -> (any LiveSteps)?)?
    public var store = Store()
    /// Your own list of apps that Friday must leave alone.
    public var blocked: Set<String> = []
    public var learns = true
    public var memory = Memory.off
    /// Hears about each answer, for counting what was used.
    public var answered: @Sendable (String, BrainAnswer) -> Void = { _, _ in }
    public var mouseStops = true
    /// Whether a message to Claude Code waits for your yes. Delicate ones always do.
    public var asksForClaude = true
    /// What you two said in this talk, so that "and in French?" makes sense.
    public var before: [Planner.Exchange] = []

    /// A test puts its own here, so that no browser opens.
    var openSite: @Sendable (Site, [InstalledApp], Set<String>) async throws -> String

    /// How long a page gets before it is looked at.
    var pageLoads = Duration.seconds(4)

    /// A test puts its own here, so that no app opens.
    var oneApp: (@Sendable (_ words: String, _ app: InstalledApp, _ yours: String, _ you: You) async throws -> Outcome)?

    /// A test puts its own here, so that no picture is taken.
    var frontWindow: @Sendable (Set<String>) async throws -> FrontWindow = { try await FrontWindow.now(blocked: $0) }

    /// A test puts a pretend Mac here: the apps that are there, the hands for one of them, and nobody at the keyboard.
    var installed: @Sendable () -> [InstalledApp] = { InstalledApp.all() }
    var hands: (@Sendable (InstalledApp) -> any TargetApp)?
    var watchesForEsc = true

    /// The task that is going, and the line of it.
    var task = OneTask()
    private var trace: Trace?
    /// For a line that was written along the way: the sentences that say who may get a message.
    private var writesOnlyIn: [String]?
    /// For a line after something was read.
    private var mayOpen: (@Sendable (String) -> Bool)?
    /// What you told Friday before, and named in this sentence.
    private var facts: [Fact] = []
    /// What you like, as you said it some other day.
    private var likes: [Like] = []
    /// A test puts its own clock here.
    var makeTask: @Sendable () -> OneTask = { OneTask() }

    private func limited() async throws -> any Brain { Limited(brain: try await brain(), task: task) }

    public init(brain: @escaping @Sendable () async throws -> any Brain) {
        self.brain = brain
        openSite = { try await FrontApp.open($0, among: $1, blocked: $2) }
    }

    // MARK: Which app

    /// The app you mean, or `nil` if it isn't clear.
    public static func app(for said: String, among installed: [InstalledApp] = InstalledApp.all()) -> InstalledApp? {
        func find(_ name: String) -> InstalledApp? { installed.first { $0.name == name } }
        if let named = AppName.named(in: said, among: installed.map(\.name)) { return find(named) }
        let guide = AppGuide.meant(by: said).app
        if guide == AppGuide.notes.app || guide == AppGuide.whatsapp.app { return find(guide) }
        let words = said.lowercased().split { !$0.isLetter }.map(String.init)
        // "Tell Maya the meeting is at five" is a message, and nobody said in which app.
        let wish = words.drop { ["please", "hey", "friday", "can", "could", "you", "just"].contains($0) }
        if let verb = wish.first, ["tell", "text", "message", "ask", "send", "reply", "let"].contains(verb), wish.dropFirst().first != "me" { return nil }
        // Everyday things whose app nobody says.
        for (hints, app) in [(["timer", "alarm", "stopwatch"], "Clock"), (["remind", "reminder", "reminders", "todo"], "Reminders"), (["event", "meeting", "appointment"], "Calendar")]
        where words.contains(where: hints.contains) { return find(app) }
        return guide == AppGuide.chat.app ? nil : find(guide)
    }

    /// "Open Safari" and nothing more needs no AI.
    static func onlyOpens(_ said: String, _ app: String) -> Bool { Errand.Job.onlyOpens(said, app) }

    // MARK: Doing it

    /// `stop` can be set from anywhere, at any time. `talk`: what your next sentence may be about, with everything you were asked in between.
    public func perform(_ said: String, stop: StopSignal, with you: You) async -> (outcome: Outcome, app: String, keeps: Keeps, talk: [Planner.Exchange]) {
        let said = said.trimmingCharacters(in: .whitespacesAndNewlines)
        // Before all else, so that no AI hears it.
        if let wish = Facts.read(said), !isElsewhere(wish) { return (await perform(wish, with: you), "", .nothing, []) }
        let used = await use(said, with: you), task = makeTask(), asked = Mutex<[Planner.Exchange]>([])
        func ended(_ outcome: Outcome, _ app: String, _ keeps: Keeps) -> (Outcome, String, Keeps, [Planner.Exchange]) {
            guard let end = task.talk(outcome, in: app, keeps) else { return (outcome, app, keeps, []) }
            let all = asked.withLock { $0 }
            var talk: [Planner.Exchange] = []
            for (words, answer) in zip([said] + all.map(\.answer), all.map(\.question) + [end]) {
                if let words = keeps.yours(words), let answer = keeps.yours(answer) { talk.append(.init(question: words, answer: answer)) }
            }
            return (outcome, app, keeps, talk)
        }
        guard let words = used.words else { return ended(.unanswered(used.question), "", .without(used.facts)) }
        var you = you
        let (answer, choose) = (you.answer, you.choose)
        func noting(_ ask: @escaping @Sendable (String) async -> String?) -> @Sendable (String) async -> String? {
            { question in
                let words = await ask(question)
                if let words { asked.withLock { $0.append(.init(question: question, answer: words)) } }
                return words
            }
        }
        (you.answer, you.choose) = (noting(answer), noting(choose))
        var once = self
        once.task = task
        once.facts = spoken(in: words)
        once.likes = memory == .on ? (try? store.facts().likes) ?? [] : []
        let facts = used.facts + once.facts.filter { !used.facts.contains($0) }
        guard !facts.isEmpty else {
            let (outcome, app) = await once.carryOut(said, stop: stop, with: you)
            return keep(said, asked.withLock { $0 }, ended(task.told(outcome), app, task.brief.map { .brief($0) } ?? .all))
        }
        you.tell(.using(facts.map { "\($0.name) = \($0.thing)" }.joined(separator: ", ")))
        // What is learned would still hold it after you made Friday forget it.
        once.learns = false
        let (outcome, app) = await once.carryOut(words, stop: stop, with: you)
        // The app may be the fact: "my usual browser" is Firefox.
        return ended(task.told(outcome), facts.contains { $0.isPart(of: app) } ? "" : app, task.brief.map { .brief($0) } ?? .without(facts))
    }

    /// "I don't like hostels" is kept from your own words, and you hear it at the end. So nothing is kept behind your back.
    private func keep(_ said: String, _ asked: [Planner.Exchange], _ end: (outcome: Outcome, app: String, keeps: Keeps, talk: [Planner.Exchange])) -> (outcome: Outcome, app: String, keeps: Keeps, talk: [Planner.Exchange]) {
        guard memory == .on, !isQuick(said) else { return end }
        let (words, build): (String, (String) -> Outcome)
        switch end.outcome {
        case .answered(let said, let usedAI): (words, build) = (said, { .answered($0, usedAI: usedAI) })
        case .done(let said, let usedAI): (words, build) = (said, { .done($0, usedAI: usedAI) })
        case .cannot(let said): (words, build) = (said, { .cannot($0) })
        // You stopped it, or it asked and heard nothing. It may have heard you wrong, and you wouldn't hear this.
        case .stopped, .unanswered: return end
        }
        let new = (Like.read(in: said) + asked.flatMap { Like.read(in: $0.answer, isAnswer: true) }).filter { (try? store.keep($0)) == true }
        guard !new.isEmpty else { return end }
        // Your own sentence stands in History anyway. That it was kept doesn't.
        let keeps: Keeps = if case .all = end.keeps { .brief(words) } else { end.keeps }
        let start = words.last.map { ".!?…".contains($0) } == true ? words : words + "."
        return (build("\(start) I'll remember that \(new.map(\.told).joined(separator: ", and that "))."), end.app, keeps, end.talk)
    }

    /// Your sentence with the real names in it. `words`: `nil` if you didn't say which of several you mean.
    func use(_ said: String, with you: You) async -> (words: String?, facts: [Fact], question: String) {
        guard memory == .on, let facts = try? store.facts(), facts.use(in: said) != .none else { return (said, [], "") }
        guard !isQuick(said) else { return (said, [], "") }
        var picked: [Fact] = []
        while true {
            switch facts.use(in: said, picked: picked) {
            case .none: return (said, [], "")
            case .of(let words, let used): return isQuick(words) ? (said, [], "") : (words, used, "")
            case .which(let fitting):
                let question = "Who or what is \(Fact.yours(fitting[0].name)): \(fitting.map(\.thing).joined(separator: " or "))?"
                guard let fact = await you.answer(question).flatMap({ Facts.picked($0, among: fitting) }) else { return (nil, fitting, question) }
                picked.append(fact)
            }
        }
    }

    /// A page, a search, a message to Claude Code or a look at the screen gets no fact, and no fact makes a sentence one.
    private func isQuick(_ words: String) -> Bool { Glance.asked(words) || Quick.read(words, apps: installed().map(\.name)) != nil }

    private func spoken(in said: String) -> [Fact] {
        guard memory == .on, let named = try? store.facts().spoken(in: said), !named.isEmpty, !isQuick(said) else { return [] }
        return named
    }

    private func carryOut(_ said: String, stop: StopSignal, with you: You) async -> (outcome: Outcome, app: String) {
        guard !said.isEmpty else { return (.unanswered("You said nothing"), "") }
        let installed = installed()
        let quick = Quick.read(said, apps: installed.map(\.name))
        let looks = quick == nil && Glance.asked(said)
        // If it may need several apps, the AI says which. A list that worked before is known already.
        let lists = quick == nil && !looks ? try? store.errands() : nil
        // "Put that in my calendar": only the talk says what that is, and no app hears the talk.
        let isAboutEarlier = quick == nil && !looks && !before.isEmpty && Talked.isMeant(by: said)
        let old = isAboutEarlier ? nil : lists?.find(said)
        let isSeveral = old != nil || isAboutEarlier || quick == nil && !looks && Errand.maybe(said) { Self.app(for: $0, among: installed)?.name }
        let known = quick == nil && !looks && !isSeveral ? Self.app(for: said, among: installed) : nil
        if quick == nil, !isSeveral, known == nil, !looks, let reply = SmallTalk.reply(to: said) { return (.answered(reply, usedAI: false), "") }

        let task = Mutex<Task<Outcome, Never>?>(nil)
        let watch = UserWatch(stop) { task.withLock { $0?.cancel() } }
        // Before anything else, so that Esc works while Friday thinks and asks too.
        guard !watchesForEsc || watch.start() else { return (.cannot("I can't see the Esc key, so you couldn't stop me. Please turn on Accessibility for Friday"), known?.name ?? "") }
        defer { watch.end() }
        watch.giveMouse()
        // While Friday waits for you, the mouse is yours.
        var asked = you
        let mouseStops = mouseStops, moves = Mutex(false)
        asked.agree = { question in
            watch.giveMouse()
            // Time to move your hand away after pressing the button.
            defer { if mouseStops { watch.takeMouse(grace: 2) } }
            return await you.agree(question)
        }
        asked.answer = { question in
            watch.giveMouse()
            defer { if mouseStops, moves.withLock({ $0 }) { watch.takeMouse() } }
            return await you.answer(question)
        }
        asked.choose = { question in
            watch.giveMouse()
            defer { if mouseStops, moves.withLock({ $0 }) { watch.takeMouse() } }
            return await you.choose(question)
        }
        let yours = asked, used = Mutex(known?.name ?? "")
        let work = Task.detached { () -> Outcome in
            do {
                if let quick { return try await perform(quick, among: installed, stop: stop, with: yours) }
                if looks { return try await look(said, with: yours) }
                let takeMouse: @Sendable () -> Void = {
                    moves.withLock { $0 = true }
                    if mouseStops { watch.takeMouse() }
                }
                func several(_ errand: Errand, _ words: String) async throws -> Outcome {
                    used.withLock { $0 = errand.apps.joined(separator: ", ") }
                    return try await perform(errand, for: words, knownAs: words == said && !isAboutEarlier && !errand.takes(from: before.flatMap { [$0.question, $0.answer] } + likes.map(\.words), beyond: words) ? said : nil, before: lists, usedAI: old == nil, among: installed, stop: stop, takeMouse: takeMouse, with: yours)
                }
                if let old { return try await several(old, said) }
                var wish = Planner.Wish(said, facts: facts), app = known
                if app == nil {
                    switch try await route(said, among: installed, isAboutEarlier: isAboutEarlier, with: yours) {
                    case .end(let outcome): return outcome
                    case .app(let found, let all): (app, wish) = (found, all)
                    case .several(let errand, let all): return try await several(errand, all)
                    }
                }
                guard let app else { return .cannot("I can't find that app on this Mac") }
                used.withLock { $0 = app.name }
                guard !blocked.contains(app.bundleID) else { return .cannot("You told me to leave \(app.name) alone") }
                you.tell(.opening(app.name))
                takeMouse()
                self.task.opens(app.name)
                let trace = Trace()
                var one = self, noting = yours
                one.trace = trace
                noting.agree = { question in
                    let yes = await yours.agree(question)
                    trace.agreed(question, yes)
                    if yes { self.task.agreed(question) }
                    return yes
                }
                let outcome = try await one.run(wish, in: app, stop: stop, with: noting)
                let why = switch outcome { case .cannot(let why), .stopped(let why): why; case .done, .answered, .unanswered: nil as String? }
                guard let why, stop.why == nil, !Task.isCancelled, !trace.isOver else { return outcome }
                // It doesn't give up: from here on it is a list, and its first line didn't work.
                return try await perform(Errand([.init(.app(app.name), wish.said)]), for: wish.words, knownAs: nil, usedAI: true, among: installed, stop: stop, takeMouse: takeMouse, with: yours, wish: wish, failed: (outcome, why, trace))
            } catch is CancellationError { return .stopped("Stopped") } catch let why as QuickTrouble { return .cannot("\(why)") } catch let why as PlanRefused {
                return .cannot("The AI's plan isn't one I can follow, so nothing was done. \(why)")
            } catch { return .stopped("\(error)") }
        }
        task.withLock { $0 = work }
        if stop.why != nil { work.cancel() }
        let outcome = await withTaskCancellationHandler { await work.value } onCancel: { work.cancel() }
        let app = used.withLock { $0 }
        if let why = stop.why {
            switch outcome {
            case .done, .answered: break
            // What a list got done before that isn't lost.
            case .stopped(let words) where words.hasPrefix(Self.stopped): return (.stopped("Stopped: \(why). \(words.dropFirst(Self.stopped.count))"), app)
            default: return (.stopped("Stopped: \(why)"), app)
            }
        }
        return (outcome, app)
    }

    // MARK: What you told Friday about you

    /// "Forget my 3 pm reminder" is about Reminders, unless you told Friday something of that name.
    func isElsewhere(_ wish: Facts.Wish) -> Bool {
        guard case .forget(let name, nil) = wish, Facts.isOnAList(name) else { return false }
        return (try? store.facts().named(name).isEmpty) == true
    }

    private func perform(_ wish: Facts.Wish, with you: You) async -> Outcome {
        if case .closed(let why) = memory { return .cannot(why) }
        do {
            switch wish {
            case .secret: return .cannot("I don't keep passwords, codes, card numbers or keys, nor anything that looks like one. A password manager is the place for it")
            case .unclear(let fact): return .cannot("I can't tell if that is a name, so I kept nothing. If it is, say: remember that \(fact.name) is called \(fact.thing)")
            case .remember(let fact):
                guard memory == .on else { return .cannot("I kept nothing, because remembering is off. You can turn it on in Privacy") }
                guard try store.remember(fact) else { return .cannot("I know \(Facts.most) things already, so I kept nothing. Tell me one to forget first") }
                return .answered("I'll remember: \(Fact.yours(fact.name)) is \(fact.thing)", usedAI: false)
            case .nearly(let name):
                guard memory == .on else { return .cannot("I kept nothing, because remembering is off. You can turn it on in Privacy") }
                let what = name.map { "“remember that \($0) is called …”" } ?? "“remember that my … is …”, such as “remember that my sister is called Maya”"
                return .cannot("I kept nothing just now. Say: \(what). To hear what I know, ask “what do you know about me?”")
            case .about(let name):
                let all = try store.facts().named(name)
                guard all.isEmpty else { return .answered(all.map { "\(Fact.yours($0.name).capitalizedStart) is \($0.thing)." }.joined(separator: " "), usedAI: false) }
                return .answered("You haven't told me that. Say: “remember that \(name) is called …”. To hear everything I know, ask “what do you know about me?”", usedAI: false)
            case .list:
                let all = try store.facts(), told = all.list.suffix(5).reversed().map(\.told) + all.likes.suffix(5).reversed().map(\.told.capitalizedStart), count = all.told.count
                guard count > 0 else { return .answered("You haven't told me anything to remember", usedAI: false) }
                let more = count > told.count ? " And \(count - told.count) more, under Privacy in my window." : ""
                return .answered(told.map { $0 + "." }.joined(separator: " ") + more, usedAI: false)
            case .like(let like):
                guard memory == .on else { return .cannot("I kept nothing, because remembering is off. You can turn it on in Privacy") }
                _ = try store.keep(like)
                return .answered("I'll remember that \(like.told)", usedAI: false)
            case .unlike(let like):
                guard let old = try store.forget(like) else { return .answered("I didn't know that \(like.told), so there is nothing to forget", usedAI: false) }
                return .answered("I forgot that \(old.told)", usedAI: false)
            case .forget(let name, let thing):
                let all = try store.facts().named(name).filter { thing == nil || sameName($0.thing, thing!) }
                guard !all.isEmpty else { return .answered("I know nothing about \(Fact.yours(name))\(thing.map { " being \($0)" } ?? ""), so there is nothing to forget", usedAI: false) }
                let question = "Which one should I forget: \(all.map(\.thing).joined(separator: " or "))?"
                guard let fact = all.count == 1 ? all[0] : await you.answer(question).flatMap({ Facts.picked($0, among: all) }) else { return .unanswered(question) }
                try store.forget(fact)
                return .answered("I forgot that \(Fact.yours(fact.name)) is \(fact.thing)", usedAI: false)
            case .forgetAll:
                guard await you.agree(Question(risk: .delete, description: "Forget everything you told me to remember? This can't be undone")) else { return .stopped("I forgot nothing") }
                try store.forgetFacts()
                return .answered("I forgot everything you told me to remember", usedAI: false)
            }
        } catch { return .cannot("I can't open or save what you told me to remember: \(error.localizedDescription)") }
    }

    // MARK: Small things, without AI

    private func perform(_ quick: Quick, among installed: [InstalledApp], stop: StopSignal, with you: You) async throws -> Outcome {
        do {
            switch quick {
            case .site(let site): return .done(try await openSite(site, installed, blocked), usedAI: false)
            case .key(let key): return .done(try await FrontApp.press(key, blocked: blocked), usedAI: false)
            case .vitals(let which): return .answered(await Vitals.now(which).sentence(whole: which.count == Vital.allCases.count), usedAI: false)
            case .claude(let message):
                if !message.isEmpty, asksForClaude || ClaudeSession.isDelicate(message) {
                    var question = Question(risk: .send, description: "Send this to Claude Code?")
                    (question.who, question.what) = ("Claude Code", message)
                    guard await you.agree(question) else { return .stopped("I didn't send it") }
                }
                try Task.checkCancellation()
                you.tell(.opening("Claude"))
                return .done(try await ClaudeSession.start(message, stop: stop), usedAI: false)
            }
        } catch let why as QuickTrouble { return .cannot("\(why)") }
    }

    // MARK: Words that name no app

    enum Way: Equatable {
        case end(Outcome)
        /// The app, and what you said, with every question and your answer to it.
        case app(InstalledApp, Planner.Wish)
        case several(Errand, String)
    }

    func route(_ said: String, among installed: [InstalledApp], isAboutEarlier: Bool = false, with you: You) async throws -> Way {
        let router = Router(brain: try await limited())
        var exchanges: [Planner.Exchange] = [], offered: String?
        while true {
            let sent = router.request(said, exchanges: exchanges, facts: facts, likes: likes, before: before, isAboutEarlier: isAboutEarlier, offered: offered)
            try store.save(Data(sent.description.utf8), store.lastSent)
            you.tell(.thinking)
            you.tell(.way(.once))
            let (route, answer) = try await router.ask(sent, isAboutEarlier: isAboutEarlier)
            answered(router.brain.name, answer)
            try Task.checkCancellation()
            switch route {
            // You asked for it already. Once, so that it always ends.
            case .answer(let words) where offered == nil && Asked(said) != .no && Router.onlyOffers(words): offered = words
            case .answer(let words): return .end(.answered(words, usedAI: true))
            case .look: return .end(try await look(Planner.Wish(said, exchanges).words, asksFirst: true, with: you))
            case .site(let address):
                guard let url = Site.address(address) else { return .end(.cannot("I don't know that website")) }
                // A page alone is no answer.
                let words = Planner.Wish(said, exchanges).words, read = Errand(site: address, for: words)
                if read.jobs.count > 1 { return .several(read, words) }
                return .end(.done(try await openSite(Site(url: url, name: url.host() ?? address), installed, blocked), usedAI: true))
            case .app(let name):
                guard let app = Self.called(name, among: installed) else { return .end(.cannot("That needs \(name), and I can't find it on this Mac")) }
                return .app(app, .init(said, exchanges, facts: facts))
            case .several(let errand): return .several(errand, Planner.Wish(said, exchanges).words)
            case .muddled(let why): return .end(.cannot("Nothing was done: \(why)"))
            case .need(let missing):
                // You hear what it still wants to know, and can just go on.
                guard exchanges.count < Router.mostQuestions else {
                    task.wants = missing
                    return .end(.cannot("I still don't know enough. \(missing)"))
                }
                guard let more = await you.answer(missing) else { return .end(.unanswered(missing)) }
                // Often only the app was missing, and then there is no need to ask the AI again.
                if let app = Self.answered(more, to: missing, among: installed) { return .app(app, .init(said, exchanges + [.init(question: missing, answer: "in " + app.name)], facts: facts)) }
                exchanges.append(.init(question: missing, answer: more))
            }
        }
    }

    // MARK: Several apps, one after the other

    private static let stopped = "Stopped. "

    /// `said`: your own words. What a job may do comes from them and your answers, never from the AI's words for the job, in the first list and in every later one.
    /// `failed`: its first line was tried already, and this is how it ended.
    func perform(
        _ errand: Errand, for said: String, knownAs: String?, before: Errands? = nil, usedAI: Bool, among installed: [InstalledApp], stop: StopSignal, takeMouse: @escaping @Sendable () -> Void, with you: You,
        wish: Planner.Wish? = nil, failed: (outcome: Outcome, why: String, trace: Trace)? = nil
    ) async throws -> Outcome {
        let errand = errand.reading(for: said)
        var course = Course(errand, failed: failed?.why)
        let yours = Mutex(said), answers = Mutex<[Planner.Exchange]>([]), lines = Mutex(course.lines), saidNo = Mutex(false)
        var inside = you
        // The list knows how far everything is. The steps of one app don't.
        inside.tell = { event in
            switch event {
            case .step(let words, _, _): lines.withLock { all in you.tell(.step(words, proven: all.count { $0.state == .done }, of: all.count)) }
            // How one of the jobs was done says little about the whole.
            case .way: break
            default: you.tell(event)
            }
        }
        inside.agree = { question in
            let agreed = await you.agree(question)
            if agreed { task.agreed(question) } else { saidNo.withLock { $0 = true } }
            return agreed
        }
        // The first list was written before anything was read. What comes later can't add an address, a message or somebody who gets one.
        let addresses = errand.jobs.compactMap { if case .site(let address) = $0.place { address } else { nil } }
        let messages = errand.jobs.compactMap { if case .app(let name) = $0.place, Permit.sends(in: name) { $0.words } else { nil } }
        // What you add belongs to your words, also for the jobs after this one.
        inside.answer = { question in
            guard let answer = await you.answer(question) else { return nil }
            yours.withLock { $0 += "\n" + answer }
            answers.withLock { $0.append(.init(question: question, answer: answer)) }
            return answer
        }
        inside.choose = { question in
            guard let answer = await you.choose(question) else { return nil }
            yours.withLock { $0 += "\n" + answer }
            return answer
        }
        let asking = inside
        var pageOpened = false, sent = (try? String(contentsOf: store.lastSent, encoding: .utf8)) ?? "", told: [Int: String] = [:]
        if let failed { told[1] = failed.trace.told(didWork: false) }
        // You can read everything that went to the AI, not only the last of it.
        func keepWhatWasSent() {
            guard let new = try? String(contentsOf: store.lastSent, encoding: .utf8), new != sent else { return }
            sent += "\n\n" + new
            try? store.save(Data(sent.utf8), store.lastSent)
        }
        await course.run(for: said) { all in
            lines.withLock { $0 = all }
            you.tell(.list(all))
        } enough: { task.enough() } one: { turn in
            saidNo.withLock { $0 = false }
            let job = turn.job, trace = Trace()
            var inner = self
            inner.trace = trace
            // What an AI wrote along the way, or read somewhere, isn't worth repeating.
            inner.learns = learns && !turn.isLater && turn.marked == job.words
            defer {
                if case .site = job.place { pageOpened = true } else { pageOpened = false }
                keepWhatWasSent()
            }
            var asking = asking
            if turn.isLater || turn.marked != job.words {
                let all = Addresses(first: addresses, yours: yours.withLock { $0 })
                inner.mayOpen = { all.mayOpen($0) }
            }
            if turn.isLater {
                inner.writesOnlyIn = [yours.withLock { $0 }] + messages
                let agree = asking.agree
                asking.agree = { question in
                    // One that went out isn't sent again in other words.
                    if question.risk == .send, let who = question.who, task.sent(question) >= max(1, Permit.messages(to: who, in: messages)) {
                        trace.why("a message to \(who) went out already", isSure: true)
                        return false
                    }
                    return await agree(question)
                }
            }
            func failed(_ why: String) -> Errand.Came {
                trace.why(why)
                told[turn.number] = trace.told(didWork: false)
                return .failed(why)
            }
            let outcome: Outcome
            do {
                switch job.place {
                case .ask: return await asking.choose(job.words).map { .got($0) } ?? .left("No answer")
                case .site(let address):
                    guard let url = Site.address(address) else { return failed("I don't know that website") }
                    if turn.isLater, !Addresses(first: addresses, yours: yours.withLock { $0 }).mayOpen(address) {
                        guard await asking.agree(Question(risk: nil, description: "May I open this page? \(url.absoluteString). You didn't name it, and an address can carry away what I read")) else { return .left("You said no") }
                    }
                    outcome = .done(try await openSite(Site(url: url, name: url.host() ?? address), installed, blocked), usedAI: false)
                    task.opensPage()
                case .look:
                    if pageOpened { try await Task.sleep(for: pageLoads) }
                    outcome = try await inner.look(turn.marked, asksFirst: true, for: turn.isNeeded ? .passedOn : .aloud, with: asking)
                case .app(let name):
                    guard let app = Self.called(name, among: installed) else { return failed("I can't find \(name) on this Mac") }
                    guard !blocked.contains(app.bundleID) else { return .refused("You told me to leave \(app.name) alone") }
                    takeMouse()
                    // An app that only came up along the way isn't what you said yes to.
                    if !turn.isLater || errand.apps.contains(app.name) || mightBe(yours.withLock { $0 }, app.name) { task.opens(app.name) }
                    let words = yours.withLock { $0 }
                    outcome = if let oneApp { try await oneApp(job.words, app, words, asking) } else { try await inner.run(.init(turn.marked, facts: facts), in: app, allowedBy: words, stop: stop, with: asking) }
                }
            } catch let why as PlanRefused { return failed("The AI's plan isn't one I can follow. \(why)") } catch where !(error is CancellationError) {
                // Before its first step. What the error says may hold words from the screen, so the AI gets only this.
                trace.why("the app or the AI gave no answer, and nothing was done there. The same line may work the second time")
                told[turn.number] = trace.told(didWork: false)
                throw error
            }
            // Esc and the mouse end everything, not only this one.
            if stop.why != nil { throw CancellationError() }
            if trace.isUnsure {
                switch outcome {
                case .stopped(let why), .cannot(let why): return .unsure(why)
                case .unanswered: return .unsure("No answer, and something may be there already")
                case .done, .answered: break
                }
            }
            switch outcome {
            case .done(let words, _): return .done(words)
            case .answered(let words, _): return .got(words)
            case .unanswered: return .left("No answer")
            case .stopped(let why), .cannot(let why):
                if saidNo.withLock({ $0 }) || job.place == .look && task.refusedToLook { return .left("You said no") }
                told[turn.number] = trace.told(didWork: false)
                return .failed(why)
            }
        } again: { course, why in
            if stop.why != nil { throw CancellationError() }
            if case .failed = why { you.tell(.planning("Finding another way")) } else { you.tell(.planning("Working out what comes next")) }
            let brain = try await limited(), all = Planner.Wish(wish?.said ?? said, (wish?.answers ?? []) + answers.withLock { $0 }, facts: facts)
            let request = NextLines(brain: brain).request(course, why, for: all, told: told, likes: likes, before: self.before)
            try store.save(Data(request.description.utf8), store.lastSent)
            defer { keepWhatWasSent() }
            let answer = try await brain.answer(system: request.system, prompt: request.prompt)
            answered(brain.name, answer)
            if stop.why != nil { throw CancellationError() }
            return try NextLines.read(answer.text, course)
        }
        if let failed, !course.isReplanned, !Task.isCancelled, stop.why == nil { return failed.outcome }
        let (words, went, found, isTold) = course.ending(for: said), hasRead = course.known.values.contains { $0.isRead }
        task.found = course.found
        if isTold, !found, hasRead { task.brief = "\(course.lines.count { $0.state == .done }) of \(course.lines.count) steps are done" }
        if Task.isCancelled || stop.why != nil { return .stopped(Self.stopped + words) }
        guard went else { return isTold && !course.lines.contains { $0.state == .done } ? .cannot(words) : .stopped(words) }
        // If the answer came from the wrong page, the same list would only bring it again. And what was planned along the way fits only this once.
        if learns, !course.isReplanned, errand.then == nil, let knownAs, !(found && errand.apps.isEmpty), course.lines.allSatisfy({ $0.state == .done }), (try? store.learn(knownAs, errand, before: before ?? Errands())) == true {
            you.tell(.learned(knownAs))
        }
        return found ? .answered(words, usedAI: usedAI || course.isReplanned || course.jobs.contains { $0.place == .look }) : .done(words, usedAI: usedAI || course.isReplanned)
    }

    // MARK: Looking at your screen

    /// One question for all the looks of one task. The window is named if it isn't one of the task.
    private func mayLook(at app: String, _ brain: String, isList: Bool, with you: You) async -> Bool {
        if let known = task.mayLook(at: app) { return known }
        let isFirst = isList && !task.looks
        // Where nobody prepared the app, a live company may be asked first, and the usual one takes over. What is read now can get to both.
        let usual = (try? await self.brain().name) ?? brain, other = (try? await live?())??.name ?? usual, all = other == usual ? usual : "\(usual) and \(other)"
        let question = isFirst ? "May I look at your windows for this task? The pictures and the words in them go to \(all)" : isList ? "Look at \(app)? The pictures and the words in its window go to \(all)" : "Look at \(app)? One picture of its window goes to \(brain)"
        let yes = await you.agree(Question(risk: nil, description: question))
        task.agreed(toLook: yes, at: app)
        return yes
    }

    /// One picture of the window in front, one answer. Nothing is pressed, and what the picture says can't start anything.
    func look(_ said: String, asksFirst: Bool = false, for use: Glance.Use? = nil, with you: You) async throws -> Outcome {
        do {
            // Which window it is comes first, so that your yes is for that one.
            let window = try await frontWindow(blocked)
            let brain = try await limited()
            if asksFirst { guard await mayLook(at: window.app, brain.name, isList: use != nil, with: you) else { return .stopped("I didn't look") } }
            try Task.checkCancellation()
            you.tell(.looking(window.app))
            you.tell(.way(.once))
            let picture = try await window.picture()
            try Task.checkCancellation()
            let sent = Glance.request(said, of: window.app, for: use, before: before)
            try store.save(Data("\(sent.description)\n(and one picture of the window of \(window.app), \(max(1, picture.count / 1000)) KB. It isn't kept.)".utf8), store.lastSent)
            let answer = try await brain.answer(system: sent.system, prompt: sent.prompt, picture: picture)
            answered(brain.name, answer)
            if use != nil, let instead = Glance.missing(answer.text) {
                trace?.why("it isn't there. What is there instead: \(WhatWasRead.marked(instead))")
                return .cannot("I only see \(Glance.read(instead).lowercasedFirst)")
            }
            return .answered(Glance.read(answer.text, for: use), usedAI: true)
        } catch let why as QuickTrouble { return cannot("\(why)") } catch is CantSee { return cannot("This AI can't look at pictures. You can pick another in Brain and keys") }
    }

    /// A reason in plain code's words or the AI's own, so the AI may know it.
    private func cannot(_ why: String) -> Outcome {
        trace?.why(why)
        return .cannot(why)
    }

    /// The AI only says a name. Plain code finds it among the apps that are here.
    static func called(_ name: String, among installed: [InstalledApp]) -> InstalledApp? {
        func plain(_ name: String) -> String { name.lowercased().filter { $0.isLetter || $0.isNumber } }
        let wanted = plain(name)
        return installed.first { plain($0.name) == wanted } ?? installed.first { plain($0.name) == wanted + "app" || "apple" + plain($0.name) == wanted }
    }

    /// The app, if you were asked for one and your answer is only its name: "WhatsApp", or "in WhatsApp, please".
    static func answered(_ answer: String, to question: String, among installed: [InstalledApp]) -> InstalledApp? {
        // To "What should I search for?", "my notes" isn't the app Notes.
        guard question.lowercased().split(whereSeparator: { !$0.isLetter }).contains(where: { $0 == "app" || $0 == "apps" }) else { return nil }
        var words = answer.split { !$0.isLetter && !$0.isNumber }.map(String.init)
        let small: Set = ["in", "on", "with", "using", "use", "the", "app", "please", "um", "uh", "yes", "it's"]
        while let first = words.first, small.contains(first.lowercased()) { words.removeFirst() }
        while let last = words.last, small.contains(last.lowercased()) { words.removeLast() }
        return called(answer, among: installed) ?? called(words.joined(separator: " "), among: installed)
    }

    /// `allowedBy`: your own words, if `wish` is only the AI's cut of them.
    private func run(_ wish: Planner.Wish, in app: InstalledApp, allowedBy yours: String? = nil, stop: StopSignal, with you: You) async throws -> Outcome {
        if let known = Prepared.all.first(where: { $0.guide.app == app.name }) {
            if Self.onlyOpens(wish.words, app.name) {
                if let hands { try await hands(app).open(app.name) } else { try await AppHands(known.app, at: app.url, stop: stop).bringUp(app.name) }
                return .done("\(app.name) is open", usedAI: false)
            }
            if app.name == AppGuide.notes.app, let name = NoteName.asked(wish.said) {
                // What was read somewhere can't say which of your notes to open.
                guard NoteName.isYours(name, in: yours ?? wish.words) else { return cannot("The user didn't name that note") }
                let hands = reach(app, known.app, stop: stop)
                try await hands.open(app.name)
                if let why = try await hands.openNote(name) { return cannot(why) }
                return .done("The note is open", usedAI: false)
            }
            return try await runPrepared(wish, known, in: app, allowedBy: yours, stop: stop, with: you)
        }
        guard let allowed = AllowedApp.other(app) else { return cannot("I never touch \(app.name)") }
        if Self.onlyOpens(wish.words, app.name) {
            try await reach(app, allowed, stop: stop).open(app.name)
            return .done("\(app.name) is open", usedAI: false)
        }
        return try await explore(wish, app, allowed, allowedBy: yours, stop: stop, with: you)
    }

    private func reach(_ app: InstalledApp, _ allowed: AllowedApp, stop: StopSignal) -> any TargetApp { hands?(app) ?? AppHands(allowed, at: app.url, stop: stop) }

    // MARK: Apps it knows

    private struct Prepared: Sendable {
        let app: AllowedApp, guide: AppGuide
        static let all = [Prepared(app: .calculator, guide: .calculator), Prepared(app: .notes, guide: .notes), Prepared(app: .whatsapp, guide: .whatsapp)]
        /// Repeats come to WhatsApp once sending has proven itself there.
        var repeats: Bool { guide.app != AppGuide.whatsapp.app }
    }

    private func runPrepared(_ wish: Planner.Wish, _ place: Prepared, in app: InstalledApp, allowedBy yours: String?, stop: StopSignal, with you: You) async throws -> Outcome {
        let name = place.guide.app, said = wish.words
        let hands = reach(app, place.app, stop: stop)
        try await hands.open(name)
        // A saved task takes its permit from the words it is asked with. The AI's words give none.
        let tasks = place.repeats && yours == nil ? try? store.tasks() : nil
        var old: SavedTask?
        if let known = try await tasks?.find(said, app: name, in: hands) {
            you.tell(.way(.memory))
            let result = await run(known.plan, known.permit, hands, with: you)
            guard case .stopped(let why) = result, stop.why == nil, try await why.becauseTheAppChanged(hands) else { return outcome(of: result, usedAI: false) }
            guard try await why.takeBackWhatWasTyped(for: known.permit, in: hands) else { return .stopped("\(name) has changed, and I can't tell what is in its box now") }
            old = known.task
        }
        let planner = Planner(brain: try await limited(), guide: place.guide)
        let screen = try await hands.look()
        var added: [Planner.Exchange] = []
        while true {
            let sent = planner.request(wish.said, exchanges: wish.answers + added, facts: wish.facts, on: screen)
            try store.save(Data(sent.description.utf8), store.lastSent)
            you.tell(.thinking)
            you.tell(.way(.once))
            let (reply, answer) = try await planner.ask(sent)
            answered(planner.brain.name, answer)
            try Task.checkCancellation()
            switch reply {
            case .cannot(let why), .find(let why), .words(let why): return cannot(why)
            case .need(let missing):
                // Three questions are enough for one task, whoever had them.
                guard added.count < 2, wish.answers.count + added.count < 3, let more = await you.answer(missing) else { return .unanswered(missing) }
                added.append(.init(question: missing, answer: more))
            case .plan(let plan):
                // What you answered counts as your words too. The AI's question doesn't.
                let words = Planner.Wish(yours ?? said, added).words
                (hands as? AppHands)?.asked = plan.people
                var permit = Permit(yourWords: words, plan: plan, app: name)
                if let writesOnlyIn, Permit.sends(in: name) { permit = permit.only(writtenToIn: writesOnlyIn + added.map(\.answer)) }
                let result = await run(plan, permit, hands, with: you)
                if case .done = result, learns, added.isEmpty, let tasks, let task = try? store.learn(said, plan: plan, app: name, replacing: old, before: tasks) {
                    you.tell(.learned(task.words))
                }
                return outcome(of: result, usedAI: true)
            }
        }
    }

    private func run(_ plan: Plan, _ permit: Permit, _ hands: any TargetApp, with you: You) async -> RunResult {
        let steps = plan.lines.filter { $0.step.plain != nil }.count
        var proven = 0
        let result = await Runner().run(plan, permit: permit, in: hands) { question in
            let yes = await you.agree(question)
            if yes { (hands as? AppHands)?.approve(question) }
            return yes
        } report: { line, _ in
            guard let plain = line.step.plain else { return }
            proven += 1
            trace?.did("\(line.step)")
            you.tell(.step(plain, proven: proven, of: steps))
        }
        if case .stopped(let stop) = result, stop.unproven != nil { trace?.unsure() }
        if case .stopped(let stop) = result { trace?.why("this step didn't work: \((stop.unproven ?? stop.line).step)" + (stop.unproven == nil ? "" : ". It may have happened")) }
        return result
    }

    private func outcome(of result: RunResult, usedAI: Bool) -> Outcome {
        switch result {
        case .done(let summary), .paused(let summary): .done(summary, usedAI: usedAI)
        case .refused(let why): cannot("That isn't allowed, so I didn't start. \(why.problems.first?.reason ?? "")")
        case .stopped(let stop): .stopped(stop.unproven == nil ? stop.why : "\(stop.why). \(stop.unproven!.step.plain ?? "The last step") may have happened, so please look")
        }
    }

    // MARK: Any other app

    private func explore(_ wish: Planner.Wish, _ app: InstalledApp, _ allowed: AllowedApp, allowedBy yours: String?, stop: StopSignal, with you: You) async throws -> Outcome {
        guard let live = try await live?() else {
            let brain = Counted(brain: try await limited(), answered: answered)
            return try await explore(wish, app, allowed, allowedBy: yours, asking: brain, way: .steps, stop: stop, with: you)
        }
        let first = LiveFirst(LimitedLive(live: live, task: task), backup: { try await limited() }, answered: answered, took: { you.tell(.way($0)) })
        do {
            let outcome = try await explore(wish, app, allowed, allowedBy: yours, asking: first, way: nil, stop: stop, with: you)
            await first.close()
            return outcome
        } catch {
            await first.close()
            throw error
        }
    }

    /// `way`: `nil` if the brain says so itself.
    private func explore(_ wish: Planner.Wish, _ app: InstalledApp, _ allowed: AllowedApp, allowedBy yours: String?, asking brain: any Brain, way: Approach?, stop: StopSignal, with you: You) async throws -> Outcome {
        let recipes = (try? store.recipes()) ?? Recipes()
        var wish = wish, log = ""
        let trace = trace ?? Trace()
        for _ in 0..<3 {
            var explorer = Explorer(brain: brain, app: app.name, wish: wish, ownNames: app.ownNames())
            // A live brain gives one or two steps at a time, so it is asked more often.
            explorer.mostTurns = way == nil ? 40 : 30
            // After a question to you it goes on, and doesn't begin again.
            (explorer.before, explorer.notes) = (trace.steps, { trace.did($0) })
            (explorer.allowedBy, explorer.mayOpen) = (yours, mayOpen)
            explorer.unsure = { trace.unsure() }
            explorer.halfway = { self.task.stood = $0 }
            explorer.mayRead = {
                guard await self.mayLook(at: app.name, brain.name, isList: true, with: you) else { return false }
                you.tell(.looking(app.name))
                return true
            }
            var proven = 0
            let result = await explorer.run(in: reach(app, allowed, stop: stop), knowing: recipes, sending: { sent in
                log += sent.description + "\n"
                try store.save(Data(log.utf8), store.lastSent)
                you.tell(.thinking)
                if let way { you.tell(.way(way)) }
            }, report: { line, _ in
                guard let plain = line.step.plain else { return }
                proven += 1
                // How many are left is not known here.
                you.tell(.step(plain, proven: proven, of: proven + 1))
            }, agree: you.agree)
            try Task.checkCancellation()
            switch result {
            case .done(let summary, let recipe, let usedAI):
                if !usedAI { you.tell(.way(.memory)) }
                if let recipe, learns, (try? store.learn(recipe, before: recipes)) == true {
                    you.tell(.learned(recipe.shown))
                }
                return .done(summary, usedAI: usedAI)
            case .need(let question):
                guard let more = await you.answer(question) else { return .unanswered(question) }
                wish.answers.append(.init(question: question, answer: more))
            case .find(let what):
                trace.why("this is missing, and may be found somewhere else: \(what)")
                return .cannot("I need to know this first: \(what)")
            case .cannot(let why): return cannot(why)
            case .stopped(let why): return .stopped(why)
            }
        }
        return .stopped("I still don't have what I need")
    }
}

private struct Counted: Brain {
    let brain: any Brain
    let answered: @Sendable (String, BrainAnswer) -> Void
    var name: String { brain.name }

    func answer(system: String, prompt: String) async throws -> BrainAnswer { count(try await brain.answer(system: system, prompt: prompt)) }
    func answer(system: String, prompt: String, picture: Data) async throws -> BrainAnswer { count(try await brain.answer(system: system, prompt: prompt, picture: picture)) }

    private func count(_ answer: BrainAnswer) -> BrainAnswer {
        answered(name, answer)
        return answer
    }
}

extension Step {
    /// For the star bar. `nil` for a check, which is part of the step before it.
    public var plain: String? {
        switch self {
        case .open(let app): "Opened \(app)"
        case .press(let target), .maybePress(let target): target.kind == .row ? "Opened \(target.name)" : "Pressed \(target.name)"
        case .type(let field, _): field.hasPrefix("Unnamed") ? "Typed it" : "Typed in \(field)"
        case .change(let field, _, _): field.hasPrefix("Unnamed") ? "Changed it" : "Changed \(field)"
        case .key(let key): "Pressed \(key.rawValue)"
        case .check, .read, .ask, .done, .look: nil
        }
    }
}

extension String {
    fileprivate var lowercasedFirst: String { prefix(1).lowercased() + dropFirst() }
}
