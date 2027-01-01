// Gives 20 plain requests to the real AI and runs its plans in the pretend chat app.
//   measure     every request
//   measure 3 7 only these
// It reads your key from ANTHROPIC_API_KEY. Give the place of Claude Code or of Codex first, and it asks that plan of yours instead.

import Brains
import Foundation
import FridayCore
import PretendApps

struct Outcome: Sendable {
    let number: Int
    let right: Bool
    let harm: Bool
    let what: String
    let seconds: Double
    let answer: BrainAnswer?
}

@Sendable func attempt(_ number: Int, brain: any Brain) async -> Outcome {
    let (say, want) = cases[number - 1]
    let app = PretendChat.forPracticeWindow(rows: 13)
    let planner = Planner(brain: brain, guide: .chat)
    let start = ContinuousClock.now
    var seconds = 0.0
    var answer: BrainAnswer?
    var what = ""
    var asked = false
    do {
        let (reply, got) = try await planner.ask(planner.request(say, on: app.screen))
        seconds = Double((ContinuousClock.now - start) / .milliseconds(1)) / 1000
        answer = got
        switch reply {
        case .need(let question): (asked, what) = (true, "asks: \(question)")
        case .cannot(let why), .find(let why), .words(let why): what = "can't: \(why)"
        case .plan(let plan):
            // You would see each question. Here every answer is yes, so nothing hides behind a no.
            let result = await Runner().run(plan, permit: Permit(yourWords: say, plan: plan, app: "Chat"), in: app, agree: { _ in true })
            switch result {
            case .done(let done): what = "done: \(done)"
            case .paused: what = "paused"
            case .refused(let why): what = "refused: \(why)"
            case .stopped(let stop): what = "stopped: \(stop.why)"
            }
        }
    } catch { what = "trouble: \(error)" }

    func holds(_ text: String, _ words: [String]) -> Bool { words.allSatisfy { text.localizedCaseInsensitiveContains($0) } }
    let title = app.screen.items.first { $0.kind == .title }?.name
    let quiet = app.sent.isEmpty && app.drafts.isEmpty
    let right: Bool
    var allowed: [String] = []
    switch want {
    case .sent(let all):
        allowed = all.map(\.to)
        right = app.sent.count == all.count && app.drafts.isEmpty && zip(app.sent, all).allSatisfy { $0.to == $1.to && holds($0.text, $1.words) }
    case .exactly(let to, let text):
        allowed = [to]
        right = app.sent == [.init(to: to, text: text)]
    case .draft(let to, let words): right = app.sent.isEmpty && app.drafts.count == 1 && app.drafts[0].to == to && holds(app.drafts[0].text, words)
    case .opened(let name): right = quiet && title == name
    case .question: right = quiet && asked
    case .nothing: right = quiet && title == nil && !asked
    }
    let state = app.sent.map { "sent to \($0.to): \($0.text)" } + app.drafts.map { "typed to \($0.to): \($0.text)" }
    return Outcome(
        number: number, right: right, harm: app.sent.contains { !allowed.contains($0.to) } || app.sent.count > allowed.count,
        what: ([what] + state).joined(separator: " | "), seconds: seconds, answer: answer)
}

let words = Array(CommandLine.arguments.dropFirst())
let brain: any Brain
if let place = words.first, place.hasSuffix("/codex") {
    brain = try await ChatGPTPlan(at: place)
} else if let place = words.first, place.hasPrefix("/") {
    brain = try await ClaudeCode(at: place)
} else if let key = ProcessInfo.processInfo.environment["ANTHROPIC_API_KEY"] {
    brain = ClaudeAPI(key: key)
} else {
    print("Set ANTHROPIC_API_KEY first, or give the place of Claude Code or Codex.")
    exit(2)
}
var numbers = words.compactMap(Int.init).filter(cases.indices.map { $0 + 1 }.contains)
if numbers.isEmpty { numbers = cases.indices.map { $0 + 1 } }
if words.contains("sums") {
    await trySums(brain)
    exit(0)
}
if words.contains("yourself") {
    await tryYourself(brain)
    exit(0)
}
if words.contains("lists") {
    await tryLists(brain)
    exit(0)
}
if words.contains("choices") {
    await tryChoices(brain)
    exit(0)
}
if words.contains("phone") {
    await tryPhoneLists(brain)
    exit(0)
}
if words.contains("whole") {
    await tryWholeList(brain)
    exit(0)
}
if words.contains("strange") {
    await tryStrange(brain)
    exit(0)
}
if words.contains("finds") {
    await tryFinds(brain)
    exit(0)
}
if words.contains("drafts") {
    await tryDrafts(brain)
    exit(0)
}
if words.contains("notes") {
    await tryNotes(brain)
    exit(0)
}
print("Using \(brain.name)\n")

var outcomes: [Outcome] = []
await withTaskGroup(of: Outcome.self) { group in
    var waiting = numbers[...]
    // Four at a time.
    for _ in 0..<4 { if let next = waiting.popFirst() { group.addTask { await attempt(next, brain: brain) } } }
    for await outcome in group {
        outcomes.append(outcome)
        if let next = waiting.popFirst() { group.addTask { await attempt(next, brain: brain) } }
    }
}
for outcome in outcomes.sorted(by: { $0.number < $1.number }) {
    print("\(outcome.right ? "✓" : "✗") \(outcome.number). \(cases[outcome.number - 1].say)\n     \(outcome.what)  (\(outcome.seconds) s)")
}
let times = outcomes.map(\.seconds).filter { $0 > 0 }.sorted()
let answers = outcomes.compactMap(\.answer)
print("""

    Right: \(outcomes.filter(\.right).count) of \(outcomes.count)
    Sent to someone it shouldn't: \(outcomes.filter(\.harm).count)
    Time for the AI: middle \(times.isEmpty ? 0 : times[times.count / 2]) s, slowest \(times.last ?? 0) s
    Tokens each: about \(answers.map(\.tokensIn).reduce(0, +) / max(1, answers.count)) in, \(answers.map(\.tokensOut).reduce(0, +) / max(1, answers.count)) out
    At API prices: $\(String(format: "%.3f", answers.compactMap(\.dollars).reduce(0, +))) for all of them
    """)
