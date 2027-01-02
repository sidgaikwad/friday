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
private func say(_ said: String, _ answers: [String], sees: String = "Nordwing at 13:15, for 41,200 rupees.", you: [String] = [], change: (inout Engine) -> Void = { _ in }) async -> (outcome: Engine.Outcome, brain: Guide, questions: [String]) {
    let brain = Guide(answers, sees: sees), questions = Mutex<[String]>([]), left = Mutex(you)
    var engine = Engine { brain }
    engine.store = Store(.temporaryDirectory.appending(path: "friday-test-\(UUID().uuidString)"))
    defer { try? FileManager.default.removeItem(at: engine.store.folder) }
    (engine.pageLoads, engine.mouseStops, engine.watchesForEsc) = (.zero, false, false)
    engine.installed = { ["Calendar", "Notes", "WhatsApp"].map { InstalledApp(name: $0, url: URL(filePath: "/\($0).app"), bundleID: "test.\($0)") } }
    engine.openSite = { site, _, _ in "\(site.name) is open" }
    engine.frontWindow = { _ in FrontWindow(app: "Safari") { Data("page".utf8) } }
    change(&engine)
    let result = await engine.perform(said, stop: StopSignal(), with: .init(tell: { _ in }, agree: { _ in true }, answer: { question in
        questions.withLock { $0.append(question) }
        return left.withLock { $0.isEmpty ? nil : $0.removeFirst() }
    }))
    return (result.outcome, brain, questions.withLock { $0 })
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
