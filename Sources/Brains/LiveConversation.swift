import Foundation
import FridayCore

/// Talks with you over one open connection, and you can talk over it. It can't see the screen or press anything.
/// All it can do is say that you asked for something. Then Friday takes your own words, as they were heard, and does
/// it the usual way: with the permit, the checks, and a question before sending.
@MainActor
public final class LiveConversation {
    public nonisolated static let doIt = LiveTool(
        name: "use_the_mac",
        about: "Call this whenever the user wants something done on their Mac or in an app: open, write, send, change, play, search or look something up there. Another program has heard the user's exact words. It does it, checks it, asks for what is missing, asks before sending, and returns what happened.")

    // What Friday gives it.
    public var play: (Data) -> Void = { _ in }
    public var quiet: () -> Void = {}
    public var isPlaying: () -> Bool = { false }
    /// Does what you asked, and says what happened.
    public var work: (String) async -> String = { _ in "This isn't possible" }

    // What happens.
    public var ready: () -> Void = {}
    public var heard: (String) -> Void = { _ in }
    public var saying: (String) -> Void = { _ in }
    /// What you asked and what it answered, once both are known.
    public var talked: (Planner.Exchange) -> Void = { _ in }
    public var used: (String, BrainAnswer) -> Void = { _, _ in }

    /// Seconds of silence after which it hangs up, and how long it may last in all. You pay while it is open.
    var patience = 20.0, longest = 600.0

    public let company: LiveCompany
    private let line: LiveLine
    private let pieces: AsyncStream<Data>, pour: AsyncStream<Data>.Continuation
    private var yours = "", its = "", owed = ""
    private var lastHeard = Date.distantPast, lastSign = Date()
    /// False until the company answered.
    public private(set) var isOpen = false
    private var isWorking = false, isAfterWork = false, isOver = false

    public convenience init(_ company: LiveCompany, key: String, model: String? = nil) { self.init(company, key: key, model: model, address: nil) }

    init(_ company: LiveCompany, key: String, model: String? = nil, address: URL?) {
        self.company = company
        line = LiveLine(LiveWire(company: company, model: model ?? company.models[0].id), key: key, address: address)
        (pieces, pour) = AsyncStream.makeStream(of: Data.self, bufferingPolicy: .bufferingNewest(100))
    }

    /// A piece of what the microphone hears. While Friday works, nothing goes out.
    public func hear(_ sound: Data, isLoud: Bool) {
        guard !isWorking, !isOver else { return }
        if isLoud { lastSign = .now }
        pour.yield(sound)
    }

    public func end() {
        guard !isOver else { return }
        isOver = true
        quiet()
        pour.finish()
        line.close()
    }

    /// Comes back when the talk is over. Throws if the connection didn't open or broke.
    public func run(first: String = "", before: [Planner.Exchange] = []) async throws {
        defer { end() }
        do {
            try await line.open(line.wire.helloToTalk(Self.instructions(before), tools: [Self.doIt]))
            if isOver { return }
            isOpen = true
            ready()
            lastSign = .now
            let sending = Task { [line, pieces] in for await sound in pieces { try await line.send(line.wire.hear(sound)) } }
            let watching = Task { await self.watch() }
            defer { sending.cancel(); watching.cancel() }
            if !first.isEmpty {
                yours = first
                for message in line.wire.ask(first) { try await line.send(message) }
            }
            while !isOver { for event in try await line.next() { try await take(event) } }
        } catch { if !isOver { throw error } }
    }

    private func watch() async {
        let began = Date()
        while !Task.isCancelled, !isOver {
            try? await Task.sleep(for: .milliseconds(250))
            if isWorking || isPlaying() { lastSign = .now }
            if Date.now.timeIntervalSince(lastSign) > patience || (Date.now.timeIntervalSince(began) > longest && !isWorking) { end() }
        }
    }

    private func take(_ event: LiveEvent) async throws {
        switch event {
        case .ready, .text: break
        case .sound(let sound):
            lastSign = .now
            play(sound)
        case .saying(let words):
            its += words
            saying(its)
        case .heard(let words):
            (lastHeard, lastSign) = (.now, .now)
            // The words of a question can come after its answer.
            if !owed.isEmpty {
                talked(.init(question: words.trimmingCharacters(in: .whitespaces), answer: owed))
                owed = ""
                return
            }
            yours += words
            let all = yours.trimmingCharacters(in: .whitespacesAndNewlines)
            heard(all)
            if WakeWord.isEnough(all) { end() }
        case .youBegan:
            lastSign = .now
            quiet()
            its = ""
        case .used(let use):
            used("\(company.name) live talk", BrainAnswer(text: "", tokensIn: use.tokensIn, tokensOut: use.tokensOut, dollars: use.dollars(line.wire.model)))
        case .trouble(let why):
            // Some are harmless, and after a real one the company hangs up by itself.
            lastTrouble = why
        case .call(let id, let name): Task { await self.carryOut(id, name) }
        case .finished:
            guard !isWorking else { return }
            defer { (its, isAfterWork) = ("", false) }
            guard !isAfterWork, !its.isEmpty else { return }
            let question = yours.trimmingCharacters(in: .whitespacesAndNewlines), answer = its.trimmingCharacters(in: .whitespacesAndNewlines)
            if question.isEmpty { owed = answer } else { talked(.init(question: question, answer: answer)) }
            yours = ""
        }
    }

    /// The last complaint of the company, for finding out what went wrong.
    public private(set) var lastTrouble: String?

    private func carryOut(_ id: String, _ name: String) async {
        func say(_ text: String) async { for message in line.wire.result(text, of: id, name) { try? await line.send(message) } }
        guard name == Self.doIt.name else { return await say("There is no such function.") }
        guard !isWorking else { return await say("Still busy with the last request.") }
        isWorking = true
        // What you said may still be on its way here, in pieces.
        let began = Date()
        while !isOver, Date.now.timeIntervalSince(began) < 3, yours.isEmpty || Date.now.timeIntervalSince(lastHeard) < 0.4 { try? await Task.sleep(for: .milliseconds(50)) }
        let words = yours.trimmingCharacters(in: .whitespacesAndNewlines)
        (yours, owed) = ("", "")
        let result = isOver ? "" : words.isEmpty ? "The user's words didn't come through. Nothing was done. Ask them to say it once more." : await work(words)
        (isWorking, isAfterWork, its, lastSign) = (false, true, "", .now)
        await say(result)
    }

    static func instructions(_ before: [Planner.Exchange]) -> String {
        var text = """
            You are Friday, a voice assistant on the user's Mac. You talk out loud, so answer in one or two short, natural sentences, in the user's language. Today is \(Date.now.formatted(.dateTime.weekday(.wide).day().month(.wide).year().locale(Locale(identifier: "en_US")))).

            You can't see the screen and you can't press anything yourself. When the user wants something done on the Mac or in an app, or asks about something on their screen, call \(doIt.name) at once, even if something seems to be missing. Say at most "On it" before.
            Never say that something was done unless the result says so. If it says that it didn't work, say so plainly.
            For questions and small talk, just answer. If you don't know, say so. You have no news and no weather.
            \(Facts.toldToTheAI) In this live talk nothing is kept, so tell them to type it in Friday's window.
            """
        if !before.isEmpty { text += "\n\nJust before this, you two said:\n" + before.map { "User: \($0.question)\nYou: \($0.answer)" }.joined(separator: "\n") }
        return text
    }
}
