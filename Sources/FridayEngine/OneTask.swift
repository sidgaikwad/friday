import Foundation
import FridayCore
import Synchronization

/// What counts for one whole task, whatever its lines are. It keeps the limits, so that a task always ends.
final class OneTask: Sendable {
    static let mostCalls = 40, longest = Duration.seconds(15 * 60)

    struct Enough: Error, CustomStringConvertible { let description: String }
    private struct State {
        var calls = 0
        var brief: String?
        var stood: String?
        var found = ""
        var wants: String?
        var sent: [String: Int] = [:]
        var mayLook: Bool?
        var windows: Set<String> = []
        var hasPage = false
    }
    private let state = Mutex(State()), now: @Sendable () -> Duration, began: Duration

    init(now: @escaping @Sendable () -> Duration = { .seconds(ProcessInfo.processInfo.systemUptime) }) { (self.now, began) = (now, now()) }

    /// Why it must end now.
    func enough() -> String? {
        if now() - began > Self.longest { return "I stop after 15 minutes" }
        return state.withLock { $0.calls } >= Self.mostCalls ? "I stop after asking the AI \(Self.mostCalls) times" : nil
    }

    func count() throws {
        if let why = enough() { throw Enough(description: why) }
        state.withLock { $0.calls += 1 }
    }

    // MARK: Looking at your windows

    /// An app that the task itself works in, or a page that it opened in your browser.
    func opens(_ app: String) { state.withLock { _ = $0.windows.insert(app) } }
    func opensPage() { state.withLock { $0.hasPage = true } }

    /// One yes is for all looks of this task, and a no is too. `nil`: you have to be asked, also for a window that has nothing to do with it.
    func mayLook(at app: String) -> Bool? {
        state.withLock { now in
            guard now.mayLook == true else { return now.mayLook }
            return now.windows.contains(app) || now.hasPage && Site.browsers.values.contains(app) ? true : nil
        }
    }
    func agreed(toLook yes: Bool, at app: String) { state.withLock { now in
        now.mayLook = yes
        if yes { now.windows.insert(app) }
    } }
    /// You said yes already.
    var looks: Bool { state.withLock { $0.mayLook == true } }
    var refusedToLook: Bool { state.withLock { $0.mayLook == false } }

    // MARK: What was sent

    /// Your yes may have sent it, whatever is seen after that. So it counts from then on.
    func agreed(_ question: Question) { if question.risk == .send { state.withLock { $0.sent[folded(question), default: 0] += 1 } } }
    func sent(_ question: Question) -> Int { state.withLock { $0.sent[folded(question), default: 0] } }
    private func folded(_ question: Question) -> String { (question.who ?? "").folding(options: [.caseInsensitive, .diacriticInsensitive], locale: nil) }

    /// What a box of yours said before a change that stopped halfway. You hear it, and nobody else does.
    var stood: String? {
        get { state.withLock { $0.stood } }
        set { state.withLock { $0.stood = newValue } }
    }

    /// What was read for you. The next sentence may be about it, also if something after it didn't work.
    var found: String {
        get { state.withLock { $0.found } }
        set { state.withLock { $0.found = newValue } }
    }
    /// What the AI still wanted to know when it ended.
    var wants: String? {
        get { state.withLock { $0.wants } }
        set { state.withLock { $0.wants = newValue } }
    }

    /// What the talk holds of it. Why something didn't work can have words from the screen in it, so the AI isn't told that.
    func talk(_ outcome: Engine.Outcome, in app: String, _ keeps: Engine.Keeps) -> String? {
        let holdsFacts = if case .without = keeps { true } else { keeps == .nothing }
        let more = holdsFacts || found.isEmpty ? "" : ". What was found: \(WhatWasRead.marked(found))"
        switch outcome {
        case .answered(let words, _): return keeps.words(words, went: true)
        case .done(let words, _): return keeps.words(words, went: true).map { "Done\(app.isEmpty ? "" : " in \(app)"): \($0)\(more)" }
        case .unanswered(let question): return keeps.words(question, went: false)
        case .cannot, .stopped:
            if let wants { return keeps.words("I still don't know enough. \(wants)", went: false) }
            if case .stopped = outcome { return "That was stopped before it was done\(more)" }
            return "That didn't work\(more)"
        }
    }

    func told(_ outcome: Engine.Outcome) -> Engine.Outcome {
        guard let stood, !stood.isEmpty else { return outcome }
        brief = "It stopped in the middle of a change"
        let more = ". Before I changed it, the box said \"\(stood)\""
        return switch outcome {
        case .done(let words, let usedAI): .done(words + more, usedAI: usedAI)
        case .answered(let words, let usedAI): .answered(words + more, usedAI: usedAI)
        case .cannot(let words): .cannot(words + more)
        case .stopped(let words): .stopped(words + more)
        case .unanswered(let words): .unanswered(words + more)
        }
    }

    /// What History may hold of the end, if what was said may have something in it that was read.
    var brief: String? {
        get { state.withLock { $0.brief } }
        set { state.withLock { $0.brief = newValue } }
    }
}

/// A brain that is asked only so often in one task.
struct Limited: Brain {
    let brain: any Brain, task: OneTask
    var name: String { brain.name }

    func answer(system: String, prompt: String) async throws -> BrainAnswer {
        try task.count()
        return try await brain.answer(system: system, prompt: prompt)
    }
    func answer(system: String, prompt: String, picture: Data) async throws -> BrainAnswer {
        try task.count()
        return try await brain.answer(system: system, prompt: prompt, picture: picture)
    }
}

struct LimitedLive: LiveSteps {
    let live: any LiveSteps, task: OneTask
    var name: String { live.name }

    func answer(system: String, prompt: String) async throws -> BrainAnswer {
        try task.count()
        return try await live.answer(system: system, prompt: prompt)
    }
    func answer(system: String, prompt: String, picture: Data) async throws -> BrainAnswer {
        try task.count()
        return try await live.answer(system: system, prompt: prompt, picture: picture)
    }
    func close() async -> BrainAnswer? { await live.close() }
}

/// What one line did, for the AI that writes the next ones. Why a step failed can hold words from the screen, so only what the AI may know gets in here.
final class Trace: Sendable {
    private let state = Mutex<(steps: [String], why: String?, isSure: Bool, isOver: Bool, isUnsure: Bool)>(([], nil, false, false, false))

    func did(_ step: String) { state.withLock { $0.steps.append(step) } }
    /// `isSure`: the real reason, and what follows from it says less.
    func why(_ why: String, isSure: Bool = false) { state.withLock { if !$0.isSure { ($0.why, $0.isSure) = (why, isSure) } } }
    /// You said no, or something may have been sent. Then no other way is looked for.
    func agreed(_ question: Question, _ yes: Bool) { if !yes || question.risk != nil { state.withLock { $0.isOver = true } } }
    /// Something may be there that nothing proves. Then it isn't written a second time, in other words or somewhere else.
    func unsure() { state.withLock { ($0.isUnsure, $0.isOver) = (true, true) } }
    var isUnsure: Bool { state.withLock { $0.isUnsure } }
    var isOver: Bool { state.withLock { $0.isOver } }
    var steps: [String] { state.withLock { $0.steps } }

    /// `didWork`: then only its steps are of use.
    func told(didWork: Bool) -> String? {
        let (steps, why, _, _, _) = state.withLock { $0 }
        if didWork { return nil }
        // The last ones say best how far it got, and what was kept is among them.
        let shown = steps.suffix(80).filter { !$0.hasPrefix("look ") && !$0.hasPrefix("see ") }
        return "Why: \(why ?? "it didn't get to the end")" + (shown.isEmpty ? "" : "\nIts steps there, which stay done:\n" + shown.joined(separator: "\n"))
    }
}
