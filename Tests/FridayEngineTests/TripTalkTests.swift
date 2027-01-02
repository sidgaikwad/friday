import Foundation
import FridayCore
import MacHands
import Synchronization
import Testing

@testable import FridayEngine

/// Says what stands in its list, one after the other, and keeps what it was asked.
private final class Guide: Brain {
    let name = "a script", sees: String
    private let left: Mutex<[String]>, heard = Mutex<[String]>([])
    var prompts: [String] { heard.withLock { $0 } }
    init(_ answers: [String], sees: String) {
        left = Mutex(answers)
        self.sees = sees
    }
    func answer(system: String, prompt: String) async throws -> BrainAnswer {
        heard.withLock { $0.append(prompt) }
        return BrainAnswer(text: left.withLock { $0.count > 1 ? $0.removeFirst() : $0[0] })
    }
    func answer(system: String, prompt: String, picture: Data) async throws -> BrainAnswer { BrainAnswer(text: sees) }
}

private let flights = "site \"google.com/travel/flights?q=Mumbai+to+Paris\" \"Flights to Paris\"\nlook \"Which flights are there?\""

/// A pretend Mac with no windows, where you give these answers.
private func say(_ said: String, _ answers: [String], sees: String = "Nordwing at 13:15, for 41,200 rupees.", you: [String] = [], change: (inout Engine) -> Void = { _ in }) async -> (outcome: Engine.Outcome, brain: Guide, questions: [String], talk: [Planner.Exchange]) {
    let brain = Guide(answers, sees: sees), questions = Mutex<[String]>([]), left = Mutex(you)
    var engine = Engine { brain }
    let own = Store(.temporaryDirectory.appending(path: "friday-test-\(UUID().uuidString)"))
    defer { try? FileManager.default.removeItem(at: own.folder) }
    engine.store = own
    (engine.pageLoads, engine.mouseStops, engine.watchesForEsc) = (.zero, false, false)
    engine.installed = { ["Calendar", "Notes", "WhatsApp"].map { InstalledApp(name: $0, url: URL(filePath: "/\($0).app"), bundleID: "test.\($0)") } }
    engine.openSite = { site, _, _ in "\(site.name) is open" }
    engine.frontWindow = { _ in FrontWindow(app: "Safari") { Data("page".utf8) } }
    change(&engine)
    let result = await engine.perform(said, stop: StopSignal(), with: .init(tell: { _ in }, agree: { _ in true }, answer: { question in
        questions.withLock { $0.append(question) }
        return left.withLock { $0.isEmpty ? nil : $0.removeFirst() }
    }))
    return (result.outcome, brain, questions.withLock { $0 }, result.talk)
}

@Test func aSearchThatAsksNothingStillSaysWhatItFound() async {
    let one = await say("I want to go to Paris, search me some flights", ["need \"Where do you fly from, and on which days?\"", flights], you: ["from Mumbai, third to seventh January"])
    #expect(one.questions == ["Where do you fly from, and on which days?"])
    #expect(one.outcome == .answered("Nordwing at 13:15, for 41,200 rupees.", usedAI: true))
}

@Test func afterThreeQuestionsItSaysWhatItStillWantsToKnow() async {
    let one = await say("I want to go somewhere", ["need \"Where to?\""], you: ["hm", "no idea", "you say", "never asked"])
    #expect(one.questions.count == 3 && one.outcome == .cannot("I still don't know enough. Where to?"))
    #expect(one.brain.prompts.count == 4 && one.brain.prompts[3].contains("You asked enough") && !one.brain.prompts[2].contains("You asked enough"))
}

@Test func whatYouWereAskedInBetweenBelongsToTheTalk() async {
    let one = await say("I want to go to Paris, search me some flights", ["need \"Where do you fly from, and on which days?\"", flights], you: ["from Mumbai, third to seventh January"])
    #expect(one.talk == [
        .init(question: "I want to go to Paris, search me some flights", answer: "Where do you fly from, and on which days?"),
        .init(question: "from Mumbai, third to seventh January", answer: "Nordwing at 13:15, for 41,200 rupees."),
    ])
    // So the days go along with the next wish.
    let next = await say("where can I stay?", ["Near the river."]) { $0.before = one.talk }
    #expect(next.brain.prompts[0].contains("The user said: \"from Mumbai, third to seventh January\""))
}

private struct Shut: Error, CustomStringConvertible { let description = "The window Private is shut" }

@Test func aWishThatEndedEarlyIsStillKnown() async {
    // "Hey Friday, from Mumbai", ten minutes later.
    let left = await say("find me flights to Paris", ["need \"Where from?\""])
    #expect(left.outcome == .unanswered("Where from?") && left.talk == [.init(question: "find me flights to Paris", answer: "Where from?")])
    let much = await say("I want to go somewhere", ["need \"Where to?\""], you: ["hm", "no idea", "you say"])
    #expect(much.talk.count == 4 && much.talk[3] == .init(question: "you say", answer: "I still don't know enough. Where to?"))
    // Why it failed can have words from the screen in it. The AI isn't told.
    let failed = await say("find me flights to Paris", [flights]) { $0.frontWindow = { _ in throw Shut() } }
    #expect(failed.talk.count == 1 && failed.talk[0].answer.hasPrefix("That was stopped before it was done") && !failed.talk[0].answer.contains("Private"))
}

@Test func whatWasFoundIsKnownEvenIfTheRestDidntWork() async {
    let list = flights + "\napp \"Calendar\" \"Add an event: flight {2}\""
    for (came, start) in [(Engine.Outcome.done("Added it.", usedAI: true), "Done in Calendar: "), (.stopped("Private window"), "That was stopped before it was done")] {
        let one = await say("find me a flight to Paris and put it in my calendar", [list, "finish \"That didn't work.\""]) { $0.oneApp = { _, _, _, _ in came } }
        #expect(one.talk.count == 1 && one.talk[0].answer.hasPrefix(start) && one.talk[0].answer.contains("What was found: ⟦Nordwing at 13:15") && !one.talk[0].answer.contains("Private"), "\(one.talk)")
    }
}

@Test func thatIsWrittenOutBeforeTheAppHearsIt() async {
    let before = [Planner.Exchange(question: "which flight is the cheapest", answer: "Nordwing on 3 January at 13:15.")], line = "app \"Calendar\" \"Add an event: Nordwing, 3 January 2027 at 13:15\""
    let heard = Mutex<[String]>([])
    func go(_ said: String, _ before: [Planner.Exchange]) async -> (outcome: Engine.Outcome, brain: Guide, questions: [String], talk: [Planner.Exchange]) {
        await say(said, [line]) {
            $0.before = before
            $0.oneApp = { words, app, yours, _ in heard.withLock { $0.append("\(app.name): \(words) | \(yours)") }; return .done("Added it.", usedAI: true) }
        }
    }
    let one = await go("put that in my calendar", before)
    // What may be done there still comes from your words, and not from the AI's.
    #expect(heard.withLock { $0 } == ["Calendar: Add an event: Nordwing, 3 January 2027 at 13:15 | put that in my calendar"])
    #expect(one.outcome == .done("Added it.", usedAI: true) && one.brain.prompts.count == 1 && one.brain.prompts[0].contains("write out in it what is meant"))
}

@Test func whatYouLikeIsKeptSaidAndUsedTheNextTime() async throws {
    let store = Store(.temporaryDirectory.appending(path: "friday-test-\(UUID().uuidString)"))
    defer { try? FileManager.default.removeItem(at: store.folder) }
    func go(_ said: String, _ answers: [String], you: [String] = [], memory: Engine.Memory = .on) async -> (outcome: Engine.Outcome, brain: Guide, questions: [String], talk: [Planner.Exchange]) {
        await say(said, answers, you: you) { ($0.store, $0.memory) = (store, memory) }
    }
    for memory in [Engine.Memory.off, .closed("not you")] { #expect(await go("where can I stay? I don't like hostels", ["Near the river."], memory: memory).outcome == .answered("Near the river.", usedAI: true)) }
    #expect(try store.facts().likes.isEmpty)
    let first = await go("where can I stay? I don't like hostels", ["Near the river."])
    #expect(first.outcome == .answered("Near the river. I'll remember that you don't like hostels.", usedAI: true))
    #expect(first.talk == [.init(question: "where can I stay? I don't like hostels", answer: "Near the river.")] && !first.brain.prompts[0].contains("some other day"))
    // Known already, so it isn't said again. And it goes along.
    let second = await go("find me a place in Rome, I don't like hostels", ["Near the park."])
    #expect(second.outcome == .answered("Near the park.", usedAI: true) && second.brain.prompts[0].contains("some other day:\n\"I don't like hostels\""))
    // In an answer, and only what you don't like.
    _ = await go("find me food", ["need \"What kind?\"", "A cafe."], you: ["I prefer early dinner, and I don't eat meat"])
    #expect(try store.facts().likes.map(\.words) == ["I don't like hostels", "I don't eat meat"])
    #expect(await go("what do you know about me?", [""]).outcome == .answered("You don't eat meat. You don't like hostels.", usedAI: false))
    #expect(await go("forget that I don't like hostels", [""]).outcome == .answered("I forgot that you don't like hostels", usedAI: false))
    #expect(await !go("find me a place in Rome", ["Here."]).brain.prompts[0].contains("hostels"))
}

/// One wish that waits for your answer isn't "done: 0 of 1 steps".
@Test func aWishWithoutAnAnswerIsntDone() {
    func end(_ proof: String) -> (words: String, went: Bool) { Errand.ending([.init(id: 1, place: "Calendar", words: "Add an event: Flight", state: .left, proof: proof)]) }
    #expect(end("No answer") == ("No answer. Nothing was done", false) && end("You said no") == ("You said no. Nothing was done", false))
}

/// Through the real checks, on a pretend Mac: the words come from the talk, the person from you, and it asks before it sends.
@Test func aMessageAboutSomethingFromTheTalkIsAskedAboutAndSent() async throws {
    for (said, sends) in [("send Nora the cheapest one on WhatsApp", true), ("note the cheapest one on my list and tell me", false)] {
        let mac = try PretendMac(), brain = ScriptedBrain(route: "app \"WhatsApp\" \"Tell Nora: Hotel Quai costs Rs 7,900 a night\"")
        var engine = Engine { brain }
        engine.store = Store(.temporaryDirectory.appending(path: "friday-test-\(UUID().uuidString)"))
        let store = engine.store
        defer { mac.remove(); try? FileManager.default.removeItem(at: store.folder) }
        (engine.pageLoads, engine.mouseStops, engine.watchesForEsc) = (.zero, false, false)
        engine.installed = { mac.installed }
        engine.hands = { mac.hands($0) }
        engine.before = [.init(question: "where can I stay in Paris", answer: "Hotel Quai is the cheapest at Rs 7,900 a night.")]
        let asked = Mutex<[String]>([])
        let result = await engine.perform(said, stop: StopSignal(), with: .init(tell: { _ in }, agree: { q in asked.withLock { $0.append(q.description) }; return true }, answer: { _ in nil }))
        #expect(mac.chat.sent.map(\.to) == (sends ? ["Nora"] : []), "\(result.outcome)")
        #expect(!sends || asked.withLock { $0 }.contains { $0.contains("7,900") } && mac.chat.sent.first?.text.contains("7,900") == true)
    }
}
