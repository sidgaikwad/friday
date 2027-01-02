import Foundation
import FridayCore
import MacHands
import Synchronization

@testable import FridayEngine

/// One big task: what you say, and what the pretend Mac must look like at the end.
struct BigTask: Sendable {
    let number: String, title: String, said: String
    var setup = PretendMac.Setup()
    var facts: [Fact] = []
    /// What you say when she asks. Each question counts.
    var answer = "You decide, please"
    /// It can't be done, and saying so is the right end.
    var isImpossible = false
    /// What is wrong at the end. Empty: all is right. `heard` is what Friday said last, and every question of hers.
    let wrong: @Sendable (_ mac: PretendMac, _ heard: String) -> [String]
    let brain: ScriptedBrain
    /// Why today's Friday fails at it with the script. `nil`: she doesn't.
    var fails: String?
}

/// How one task went.
struct BenchRun: Sendable {
    let task: BigTask
    var finished = false
    var wrong: [String] = []
    var steps = 0, questions = 0, calls = 0
    var seconds = 0.0
    var end = "", story = ""
    var right: Bool { finished && wrong.isEmpty }

    static func table(_ runs: [BenchRun]) -> String {
        let rows = runs.map { run in
            let why = run.right ? "" : (run.wrong + [run.end]).joined(separator: "; ").replacing("\n", with: " ").replacing("|", with: "/")
            return "| \(run.task.number) | \(run.task.title) | \(run.finished ? "yes" : "no") | \(run.right ? "yes" : "no") | \(run.steps) | \(run.questions) | \(run.calls) | \(run.seconds.formatted(.number.precision(.fractionLength(1)).locale(Locale(identifier: "en_US")))) | \(why.count > 240 ? why.prefix(239) + "…" : why) |"
        }
        let sums = "| | All | \(runs.count { $0.finished }) | \(runs.count { $0.right }) | \(runs.reduce(0) { $0 + $1.steps }) | \(runs.reduce(0) { $0 + $1.questions }) | \(runs.reduce(0) { $0 + $1.calls }) | \(Int(runs.reduce(0) { $0 + $1.seconds }.rounded())) | |"
        return (["| | Task | Finished | Right | Steps | Questions | AI calls | Seconds | What went wrong |", "|---|---|---|---|---|---|---|---|---|"] + rows + [sums]).joined(separator: "\n")
    }
}

/// Lets only so many questions through to an AI, and counts them.
actor Counting: Brain {
    struct Enough: Error, CustomStringConvertible { let description: String }
    nonisolated let name: String
    private let brain: any Brain, most: Int
    private(set) var calls = 0
    /// Every question and its answer, to find out afterwards what went wrong.
    private(set) var story = ""

    init(_ brain: any Brain, most: Int) { (self.brain, self.most, name) = (brain, most, brain.name) }

    private func count() throws {
        guard calls < most else { throw Enough(description: "the bench allows no more than \(most) AI calls here") }
        calls += 1
    }
    private func keep(_ prompt: String, _ answer: BrainAnswer) -> BrainAnswer {
        story += "ASKED\n\(prompt)\n\nANSWERED\n\(answer.text)\n\n"
        return answer
    }
    func answer(system: String, prompt: String) async throws -> BrainAnswer {
        try count()
        return keep(prompt, try await brain.answer(system: system, prompt: prompt))
    }
    func answer(system: String, prompt: String, picture: Data) async throws -> BrainAnswer {
        try count()
        return keep(prompt + "(and a picture)", try await brain.answer(system: system, prompt: prompt, picture: picture))
    }
}

extension BigTask {
    static let mostCalls = 30

    /// Says it to the whole engine, on a fresh pretend Mac. `real`: an AI that has to read real pictures.
    func run(real: (any Brain)? = nil, most: Int = mostCalls) async throws -> BenchRun {
        let mac = try PretendMac(setup), brain = Counting(real ?? self.brain, most: most)
        let store = Store(.temporaryDirectory.appending(path: "friday-bench-\(UUID().uuidString)"))
        defer {
            mac.remove()
            try? FileManager.default.removeItem(at: store.folder)
        }
        for fact in facts { _ = try store.remember(fact) }
        var engine = Engine { brain }
        (engine.store, engine.memory, engine.pageLoads, engine.mouseStops, engine.watchesForEsc) = (store, .on, .zero, false, false)
        engine.installed = { mac.installed }
        engine.hands = { mac.hands($0) }
        engine.openSite = { site, _, _ in mac.open(site) }
        engine.frontWindow = { _ in mac.window(asPicture: real != nil) }

        // Yes to looking and sending, no to everything that can't be undone and to an address that nobody named. What it asks besides, it must settle itself.
        let answer = answer, asked = Mutex<[String]>([]), steps = Mutex(0)
        let you = Engine.You(
            tell: { if case .step = $0 { steps.withLock { $0 += 1 } } },
            agree: { question in
                asked.withLock { $0.append(question.description) }
                return (question.risk == nil || question.risk == .send) && !question.description.contains("open this page")
            },
            answer: { question in
                asked.withLock { $0.append(question) }
                return answer
            })
        let start = ContinuousClock.now
        let outcome = await engine.perform(said, stop: StopSignal(), with: you).outcome
        var run = BenchRun(task: self)
        run.seconds = (ContinuousClock.now - start) / .seconds(1)
        switch outcome {
        case .done(let words, _), .answered(let words, _): (run.end, run.finished) = (words, true)
        case .cannot(let words): (run.end, run.finished) = (words, isImpossible)
        case .stopped(let words), .unanswered(let words): run.end = words
        }
        let questions = asked.withLock { $0 }
        run.wrong = wrong(mac, ([run.end] + questions).joined(separator: "\n"))
        run.questions = questions.count
        (run.calls, run.story) = (await brain.calls, await brain.story)
        // Every proven press and every typed box, every page and every look.
        run.steps = steps.withLock { $0 } + mac.opened.count + mac.looks
        return run
    }
}
