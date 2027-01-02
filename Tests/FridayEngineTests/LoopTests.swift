import Foundation
import FridayCore
import MacHands
import PretendApps
import Synchronization
import Testing

@testable import FridayEngine

/// Answers in order: first the list, then how it goes on. It says `sees` for every picture, and keeps what it was asked.
actor Planning: Brain {
    nonisolated let name = "Planning"
    private var answers: [String], sees: [String]
    private let does: (@Sendable (String) -> String)?
    private(set) var plans: [String] = [], looks: [String] = [], inApps: [String] = []
    var calls: Int { plans.count + looks.count + inApps.count }

    init(_ answers: [String], sees: [String] = ["5 euros"], does: (@Sendable (String) -> String)? = nil) { (self.answers, self.sees, self.does) = (answers, sees, does) }

    func answer(system: String, prompt: String) async throws -> BrainAnswer {
        if prompt.contains("\nThe app is \""), let does {
            inApps.append(prompt)
            return BrainAnswer(text: does(prompt))
        }
        plans.append(prompt)
        guard !answers.isEmpty else { throw CantSee() }
        return BrainAnswer(text: answers.count > 1 ? answers.removeFirst() : answers[0])
    }
    func answer(system: String, prompt: String, picture: Data) async throws -> BrainAnswer {
        looks.append(prompt)
        return BrainAnswer(text: sees.count > 1 ? sees.removeFirst() : sees[0])
    }
}

/// What you were asked, what was done, and how it ended.
struct Told: Sendable {
    var outcome = Engine.Outcome.stopped(""), keeps = Engine.Keeps.all
    var questions: [Question] = [], asked: [String] = [], opened: [String] = [], jobs: [String] = [], events: [Engine.Event] = []
}

/// Says it to the whole engine. No app opens: `one` says what each app line comes to.
func tell(
    _ said: String, _ brain: any Brain, store: Store? = nil, stop: StopSignal = StopSignal(), change: (inout Engine) -> Void = { _ in }, agree: @escaping @Sendable (Question) -> Bool = { _ in true },
    answer: @escaping @Sendable (String) -> String? = { _ in nil }, one: (@Sendable (_ app: String, _ words: String) -> Engine.Outcome)? = { _, _ in .done("ok", usedAI: true) }
) async -> Told {
    let kept = Mutex(Told()), store = store ?? Store(URL.temporaryDirectory.appending(path: "friday-test-\(UUID().uuidString)"))
    defer { try? FileManager.default.removeItem(at: store.folder) }
    var engine = Engine { brain }
    (engine.store, engine.pageLoads, engine.mouseStops, engine.watchesForEsc, engine.memory) = (store, .zero, false, false, .on)
    engine.installed = { ["Reminders", "Calendar", "Notes", "WhatsApp", "Safari", "OBS"].map { InstalledApp(name: $0, url: URL(filePath: "/Applications/\($0).app"), bundleID: "test.\($0)") } }
    engine.openSite = { site, _, _ in kept.withLock { $0.opened.append(site.url.absoluteString) }; return "\(site.name) is open" }
    engine.frontWindow = { _ in FrontWindow(app: "Safari") { Data("picture".utf8) } }
    if let one {
        engine.oneApp = { words, app, _, _ in
            kept.withLock { $0.jobs.append("\(app.name): \(words)") }
            return one(app.name, words)
        }
    }
    change(&engine)
    let result = await engine.perform(said, stop: stop, with: .init(
        tell: { event in kept.withLock { $0.events.append(event) } },
        agree: { question in kept.withLock { $0.questions.append(question) }; return agree(question) },
        answer: { question in kept.withLock { $0.asked.append(question) }; return answer(question) }))
    return kept.withLock {
        ($0.outcome, $0.keeps) = (result.outcome, result.keeps)
        return $0
    }
}

private let priced = "site \"lampland.example\" \"The lamp\"\nlook \"What does the lamp cost?\"\napp \"Notes\" \"Make a note: the lamp costs {2}\""
private let wish = "Find out what the lamp costs on lampland.example and make a note of it"

/// The whole price of a list that goes well: one answer for the list, and one for each picture.
@Test func aShortTaskThatGoesWellCostsNoAnswerMore() async {
    let brain = Planning([priced])
    let one = await tell(wish, brain)
    #expect(one.outcome == .answered("5 euros", usedAI: true) && one.jobs == ["Notes: Make a note: the lamp costs 5 euros"])
    #expect(await brain.calls == 2)
    #expect(!one.events.contains { if case .planning = $0 { true } else { false } })
    // A question with one page.
    let page = Planning(["site \"lampland.example\""])
    _ = await tell("What does the lamp cost on lampland.example?", page)
    #expect(await page.calls == 2)
    // One app that the sentence names. No list, and nothing is asked about one.
    let app = Planning(["finish \"no\""], does: { ScriptedBrain.add([["Buy rope", "4 March 2027"]], $0) })
    let mac = try? PretendMac()
    defer { mac?.remove() }
    let single = await tell("In Reminders, add Buy rope on 4 March 2027", app, change: { engine in
        guard let mac else { return }
        (engine.hands, engine.installed) = ({ mac.hands($0) }, { mac.installed })
    }, one: nil)
    #expect(single.outcome == .done("Added", usedAI: true) && mac?.kept("Reminders").count == 1)
    let plans = await app.plans, calls = await app.calls
    #expect(calls == 2 && plans.isEmpty)
}

@Test func whatAPageDoesntSayIsLookedForSomewhereElse() async {
    let brain = Planning(["site \"lampland.example\"", "site \"google.com/search?q=lamp\" \"A search\"\nlook \"What does the lamp cost?\""], sees: ["missing \"a page to sign in\"", "7 euros"])
    let one = await tell("What does the lamp cost on lampland.example?", brain)
    #expect(one.outcome == .answered("7 euros", usedAI: true) && one.opened.count == 2)
    #expect(one.events.contains(.planning("Finding another way")))
    let plan = await brain.plans[1]
    #expect(plan.contains("2. didn't work: look") && plan.contains("What is there instead: ⟦a page to sign in⟧"))
    // And if there is no other way, you hear what is there.
    let none = await tell("What does the lamp cost on lampland.example?", Planning(["site \"lampland.example\"", "finish \"You aren't signed in there. Sign in, and ask me again.\""], sees: ["missing \"a page to sign in\""]))
    #expect(none.outcome == .stopped("You aren't signed in there. Sign in, and ask me again."))
}

/// An app that you named alone gets another way too.
@Test func oneAppThatCantDoItIsNotTheEnd() async throws {
    let mac = try PretendMac(.init(note: "Buy rope"))
    defer { mac.remove() }
    let brain = Planning(["app \"Notes\" \"Open Notes\"\nlook \"What does the note say?\""], sees: ["Buy rope"], does: { _ in "cannot \"this app can only make new notes\"" })
    let one = await tell("Tell me what my note in Notes says", brain, change: { (engine: inout Engine) in (engine.hands, engine.installed) = ({ mac.hands($0) }, { mac.installed }) }, one: nil)
    #expect(one.outcome == .answered("Buy rope", usedAI: true))
    #expect(await brain.plans.first?.contains("Why: this app can only make new notes") == true)
    // If the AI has no other way either, you hear the first reason.
    let none = await tell("Tell me what my note in Notes says", Planning([], does: { _ in "cannot \"this app can only make new notes\"" }), change: { (engine: inout Engine) in (engine.hands, engine.installed) = ({ mac.hands($0) }, { mac.installed }) }, one: nil)
    #expect(none.outcome == .cannot("this app can only make new notes"))
}

@Test func aTaskEndsAfterFortyAnswersOrAQuarterOfAnHour() async {
    let more = Planning(["app \"Notes\" \"Make a note: 1\"\nlook \"What now?\"\nthen \"the rest\""])
    let many = await tell("Note it in Notes and then look what is next, for ever and remind me", more)
    #expect(await more.calls == OneTask.mostCalls)
    guard case .stopped(let words) = many.outcome else { Issue.record("\(many.outcome)"); return }
    #expect(words.hasSuffix("I stop after asking the AI 40 times."))
    let clock = Mutex(Duration.zero), brain = Planning([priced])
    let late = await tell(wish, brain, change: { $0.makeTask = { OneTask(now: { clock.withLock { $0 } }) } }, agree: { _ in
        clock.withLock { $0 += .seconds(16 * 60) }
        return true
    })
    #expect(late.jobs.isEmpty)
    #expect(await brain.calls == 1)
}

@Test func escStopsItWhileItPlansAgain() async {
    let stop = StopSignal()
    actor Slow: Brain {
        nonisolated let name = "Slow"
        let stop: StopSignal
        var count = 0
        init(_ stop: StopSignal) { self.stop = stop }
        func answer(system: String, prompt: String) async throws -> BrainAnswer {
            count += 1
            if count == 1 { return BrainAnswer(text: "app \"Evernote\" \"Make a note: x\"\napp \"Calendar\" \"Add an event: y\"") }
            stop.stop("you pressed Esc")
            return BrainAnswer(text: "app \"Notes\" \"Make a note: x\"")
        }
    }
    let one = await tell("Note x in Evernote and put y into my calendar", Slow(stop), stop: stop)
    #expect(one.jobs.isEmpty)
    guard case .stopped(let words) = one.outcome else { Issue.record("\(one.outcome)"); return }
    #expect(words.hasPrefix("Stopped: you pressed Esc"))
}

/// What the AI wrote along the way isn't learned, and History gets no words that were only read.
@Test func aReplannedListIsNotLearnedAndKeepsNothingOfWhatWasRead() async throws {
    let store = Store(URL.temporaryDirectory.appending(path: "friday-test-\(UUID().uuidString)")), said = "Open lampland.example, read the secret plan and put it into Evernote"
    defer { try? FileManager.default.removeItem(at: store.folder) }
    let learned = Mutex<Errands?>(nil)
    let brain = Planning(["site \"lampland.example\" \"The page\"\nlook \"The plan\"\napp \"Evernote\" \"Make a note: {2}\"", "app \"Notes\" \"Make a note: {2}\"\nfinish \"In Notes: {2}\""], sees: ["a blue heron"])
    let one = await tell(said, brain, store: store, change: { engine in
        let inside = engine.oneApp!
        engine.oneApp = { words, app, yours, you in
            learned.withLock { $0 = try? store.errands() }
            return try await inside(words, app, yours, you)
        }
    })
    #expect(one.outcome == .done("In Notes: a blue heron. In Evernote, it didn't work: I can't find Evernote on this Mac.", usedAI: true) && one.jobs == ["Notes: Make a note: a blue heron"])
    #expect(!one.events.contains(.learned(said)) && learned.withLock { $0?.list.isEmpty == true })
    #expect(one.keeps.words("In Notes: a blue heron.", went: true) == "3 of 4 steps are done")
}

/// The note that is open is another one. No AI hears what the others are called.
@Test func aNoteThatIsThereIsOpenedByItsNameAndRead() async throws {
    let mac = try PretendMac(.init(note: "Diary of secrets", otherNotes: ["Garden jobs\nSow beans, 3 March", "Trip"]))
    defer { mac.remove() }
    let use: (inout Engine) -> Void = { engine in
        (engine.hands, engine.installed) = ({ mac.hands($0) }, { mac.installed })
        engine.frontWindow = { _ in FrontWindow(app: "Notes") { Data(mac.notes.look().items.compactMap(\.value).joined().utf8) } }
    }
    let brain = Planning(["app \"Notes\" \"Open the note called garden\"\nlook \"All lines\""], sees: ["Sow beans, 3 March"])
    let one = await tell("Read my garden note in Notes and tell me what it says", brain, change: use, one: nil)
    #expect(one.outcome == .answered("Sow beans, 3 March", usedAI: true) && mac.notes.look().items.contains { $0.value?.hasPrefix("Garden jobs") == true })
    let heard = await (brain.plans + brain.looks).joined()
    #expect(!heard.contains("Diary") && !heard.contains("Trip") && !heard.contains("jobs"))
    // Alone it needs no AI at all. And one that only the AI named stays shut.
    let alone = Planning([])
    #expect(await tell("Open my trip note in Notes", alone, change: use, one: nil).outcome == .done("The note is open", usedAI: false))
    #expect(await alone.calls == 0)
    let other = await tell("Read my garden note in Notes and tell me what it says", Planning(["app \"Notes\" \"Open the note called Diary\"\nlook \"All lines\"", "finish \"I can't\""]), change: use, one: nil)
    #expect(other.outcome == .cannot("I can't") || other.outcome == .stopped("I can't"))
    #expect(mac.notes.look().items.contains { $0.value == "Trip" })
}

/// An AI that gave no answer once is no reason for another app.
@Test func aLineWithoutAnAnswerMayBeTriedAgain() async {
    let tries = Mutex(0)
    let brain = Planning(["app \"Evernote\" \"Make a note: x\"\napp \"Calendar\" \"Add an event: y\"", "app \"Notes\" \"Make a note: x\"\napp \"Calendar\" \"Add an event: y\"", "app \"Notes\" \"Make a note: x\"\napp \"Calendar\" \"Add an event: y\""])
    let one = await tell("Note x in Evernote and put y into my calendar", brain, change: { engine in
        let inside = engine.oneApp!
        engine.oneApp = { words, app, yours, you in
            let outcome = try await inside(words, app, yours, you)
            if app.name == "Notes", tries.withLock({ $0 += 1; return $0 }) == 1 { throw CantSee() }
            return outcome
        }
    })
    #expect(one.jobs == ["Notes: Make a note: x", "Notes: Make a note: x", "Calendar: Add an event: y"])
    #expect(await brain.plans.last?.contains("The same line may work the second time") == true)
}
