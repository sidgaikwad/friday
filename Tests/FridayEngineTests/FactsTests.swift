import Foundation
import FridayCore
import MacHands
import Synchronization
import Testing

@testable import FridayEngine

/// An engine whose AI must never be asked, and a store of its own.
private func quiet(_ memory: Engine.Memory = .on) -> Engine {
    var engine = Engine { Issue.record("the AI was asked"); throw CancellationError() }
    engine.store = Store(.temporaryDirectory.appending(path: "friday-test-\(UUID().uuidString)"))
    engine.memory = memory
    return engine
}

extension Engine {
    /// What it says to this. Nothing of it may go into History or the talk.
    fileprivate func says(_ said: String, agree: Bool = false, answer: String? = nil) async -> String {
        let result = await perform(said, stop: StopSignal(), with: .init(tell: { _ in Issue.record("nothing is to be seen") }, agree: { #expect($0.risk?.needsHand == true); return agree }, answer: { _ in answer }))
        #expect(result.keeps == .nothing && result.app.isEmpty)
        return switch result.outcome {
        case .answered(let words, let usedAI): usedAI ? "AI" : words
        case .cannot(let why): "no: " + why
        case .stopped(let why): why
        case .unanswered(let what): what
        case .done: "done"
        }
    }
    fileprivate var known: [Fact] { (try? store.facts().list) ?? [] }
    fileprivate var files: [String] { ((try? FileManager.default.contentsOfDirectory(atPath: store.folder.path)) ?? []).sorted() }
}

@Test func whatYouTellFridayIsKeptToldAndForgottenWithoutAI() async throws {
    let engine = quiet()
    defer { try? FileManager.default.removeItem(at: engine.store.folder) }
    #expect(await engine.says("What do you know about me?") == "You haven't told me anything to remember")
    #expect(await engine.says("Remember that my wife is called Asha") == "I'll remember: your wife is Asha")
    _ = await engine.says("Remember my usual coffee is oat flat white")
    #expect(await engine.says("What do you know about me?") == "Your usual coffee is oat flat white. Your wife is Asha.")
    #expect(try FileManager.default.attributesOfItem(atPath: engine.store.folder.appending(path: "facts.json").path)[.posixPermissions] as? Int == 0o600)
    #expect(await engine.says("Forget my wife") == "I forgot that your wife is Asha")
    #expect(await engine.says("Forget my wife") == "I know nothing about your wife, so there is nothing to forget")
    #expect(engine.known == [Fact("my usual coffee", "oat flat white")] && engine.files == ["facts.json"])
    #expect(try !String(contentsOf: engine.store.folder.appending(path: "facts.json"), encoding: .utf8).contains("Asha"))
}

@Test func otherSentencesMayBeKept() async {
    let result = await quiet().perform("How are you?", stop: StopSignal(), with: .init(tell: { _ in }, agree: { _ in false }, answer: { _ in nil }))
    #expect(result.keeps == .all)
}

@Test func fiveAreToldAndTheRestIsCounted() async throws {
    let engine = quiet()
    defer { try? FileManager.default.removeItem(at: engine.store.folder) }
    for name in ["Ana", "Ben", "Cleo", "Dan", "Eve", "Finn", "Gus"] { _ = await engine.says("Remember my friend is \(name)") }
    let words = await engine.says("What do you know about me?")
    #expect(words.contains("Gus") && words.contains("Cleo") && !words.contains("Ben") && words.contains("2 more"))
}

@Test func aSecretOrADoubtIsntKept() async {
    let engine = quiet()
    for said in ["Remember my PIN is 4711", "remember my wife is sick"] { #expect(await engine.says(said).hasPrefix("no: "), "\(said)") }
    #expect(engine.files.isEmpty)
}

@Test func whatIsNearlyRightGetsHelpAndNoSmallTalk() async {
    var engine = quiet()
    defer { try? FileManager.default.removeItem(at: engine.store.folder) }
    #expect(await engine.says("remember that my chirp handle is quiet underscore otter") == "no: I kept nothing just now. Say: “remember that my chirp handle is called …”. To hear what I know, ask “what do you know about me?”")
    #expect(await engine.says("Remember my Chirp handle quiet otter").contains("Say: “remember that my … is …”"))
    #expect(await engine.says("What do you know about my chirp handle?").hasPrefix("You haven't told me that. Say: “remember that my chirp handle is called"))
    #expect(engine.files.isEmpty)
    // Said that way, it is kept, and told again.
    _ = await engine.says("remember that my chirp handle is called quiet underscore otter")
    #expect(await engine.says("What do you know about my Chirp handle?") == "Your chirp handle is quiet underscore otter.")
    engine.memory = .closed("not you")
    for said in ["What do you know about my chirp handle?", "remember my wife"] { #expect(await engine.says(said) == "no: not you") }
    engine.memory = .off
    #expect(await engine.says("remember my wife").hasPrefix("no: I kept nothing, because remembering is off"))
}

@Test func switchedOffNothingNewIsKept() async {
    var engine = quiet()
    defer { try? FileManager.default.removeItem(at: engine.store.folder) }
    _ = await engine.says("Remember my sister is Maya")
    engine.memory = .off
    #expect(await engine.says("Remember my boss is Tom").hasPrefix("no: I kept nothing"))
    #expect(engine.known == [Fact("my sister", "Maya")])
    // What is there can go.
    _ = await engine.says("Forget my sister")
    #expect(engine.known.isEmpty)
}

@Test func anotherVoiceKeepsHearsAndForgetsNothing() async {
    var engine = quiet()
    defer { try? FileManager.default.removeItem(at: engine.store.folder) }
    _ = await engine.says("Remember my sister is Maya")
    engine.memory = .closed("not you")
    for said in ["Remember my sister is Eve", "What do you know about me?", "Forget my sister", "Forget everything"] { #expect(await engine.says(said, agree: true) == "no: not you", "\(said)") }
    #expect(engine.known == [Fact("my sister", "Maya")])
}

@Test func twoSistersAreAskedAboutBeforeOneIsForgotten() async {
    let engine = quiet()
    defer { try? FileManager.default.removeItem(at: engine.store.folder) }
    for name in ["Maya", "Ana"] { _ = await engine.says("Remember my sister is \(name)") }
    for unclear in [nil, "my sister", "Maya or Ana"] { #expect(await engine.says("Forget my sister", answer: unclear) == "Which one should I forget: Maya or Ana?") }
    #expect(engine.known.count == 2)
    #expect(await engine.says("Forget my sister", answer: "the one called Ana") == "I forgot that your sister is Ana")
    #expect(engine.known == [Fact("my sister", "Maya")])
}

@Test func everythingIsForgottenOnlyAfterAYes() async throws {
    let engine = quiet()
    defer { try? FileManager.default.removeItem(at: engine.store.folder) }
    _ = await engine.says("Remember my sister is Maya")
    try Data("{".utf8).write(to: engine.store.folder.appending(path: "facts.json.bad"))
    #expect(await engine.says("Forget everything") == "I forgot nothing")
    #expect(engine.known.count == 1)
    _ = await engine.says("Forget everything", agree: true)
    #expect(engine.files.isEmpty)
}

@Test func factsThatCantBeReadAreKeptAside() async throws {
    let engine = quiet()
    defer { try? FileManager.default.removeItem(at: engine.store.folder) }
    try FileManager.default.createDirectory(at: engine.store.folder, withIntermediateDirectories: true)
    let file = engine.store.folder.appending(path: "facts.json")
    try Data("half".utf8).write(to: file)
    _ = await engine.says("Remember my sister is Maya")
    #expect(engine.known == [Fact("my sister", "Maya")] && engine.files == ["facts.json", "facts.json.bad"])
    // One that is only shut is left as it is.
    try FileManager.default.setAttributes([.posixPermissions: 0], ofItemAtPath: file.path)
    #expect(await engine.says("Remember my boss is Tom").hasPrefix("no: I can't open"))
    try FileManager.default.setAttributes([.posixPermissions: 0o600], ofItemAtPath: file.path)
    #expect(engine.known == [Fact("my sister", "Maya")])
}

/// It went on to Reminders before Friday could remember, and it still does.
@Test func forgettingAReminderIsNotAboutAFact() async throws {
    let engine = quiet()
    defer { try? FileManager.default.removeItem(at: engine.store.folder) }
    for said in ["Forget my 3 pm reminder", "Forget my meeting with Sam"] { #expect(engine.isElsewhere(try #require(Facts.read(said))), "\(said)") }
    #expect(!engine.isElsewhere(.forget(name: "my sister", thing: nil)))
    // Something you told it by that name is a fact all the same.
    #expect(await engine.says("Remember that our meeting room is called Saturn") == "I'll remember: your meeting room is Saturn")
    #expect(await engine.says("Forget our meeting room") == "I forgot that your meeting room is Saturn")
}

// MARK: Using one

/// Gives the same answer each time, and keeps what it was asked.
private actor Parrot: Brain {
    nonisolated let name = "parrot"
    private let text: String
    private(set) var prompts: [String] = []
    init(_ text: String) { self.text = text }
    func answer(system: String, prompt: String) async throws -> BrainAnswer {
        prompts.append(prompt)
        return BrainAnswer(text: text)
    }
}

private final class Shown: @unchecked Sendable {
    private let all = Mutex<[Engine.Event]>([])
    func add(_ event: Engine.Event) { all.withLock { $0.append(event) } }
    var events: [Engine.Event] { all.withLock { $0 } }
}

private func knowing(_ facts: [(String, String)], _ brain: some Brain) throws -> Engine {
    var engine = Engine { brain }
    engine.store = Store(.temporaryDirectory.appending(path: "friday-test-\(UUID().uuidString)"))
    engine.memory = .on
    for (name, thing) in facts { _ = try engine.store.remember(Fact(name, thing)) }
    return engine
}
private let mine = [("my usual coffee", "oat flat white"), ("my sister", "Maya"), ("my boss", "Tom")]
private func calm(_ answer: String? = nil, _ shown: Shown = Shown()) -> Engine.You { .init(tell: { shown.add($0) }, agree: { _ in false }, answer: { _ in answer }) }

@Test func onlyTheUsedFactGoesToTheAI() async throws {
    let brain = Parrot("Cake goes well with an Oat Flat White."), shown = Shown(), engine = try knowing(mine, brain)
    defer { try? FileManager.default.removeItem(at: engine.store.folder) }
    let said = "order my usual coffee twice", result = await engine.perform(said, stop: StopSignal(), with: calm(nil, shown))
    #expect(result.outcome == .answered("Cake goes well with an Oat Flat White.", usedAI: true))
    let prompt = try #require(await brain.prompts.first)
    #expect(prompt.contains("order oat flat white twice") && !prompt.contains("Maya") && !prompt.contains("Tom"))
    #expect(shown.events.first == .using("my usual coffee = oat flat white"))
    // What the next request and History may hold.
    #expect(result.keeps == .without([Fact("my usual coffee", "oat flat white")]))
    #expect(result.keeps.words("Cake goes well with an Oat Flat White.", went: true)?.lowercased().contains("white") == false)
    #expect(result.keeps.words("Cake", went: true) == "Cake" && Engine.Keeps.all.words("Maya", went: true) == "Maya" && Engine.Keeps.nothing.words("Maya", went: true) == nil)
    // A question that uses none holds none.
    _ = await engine.perform("why is the sky blue", stop: StopSignal(), with: calm())
    let second = try #require(await brain.prompts.last)
    #expect(!second.contains("oat") && !second.contains("Maya"))
}

@Test func closedOrSwitchedOffNoFactIsUsed() async throws {
    for memory in [Engine.Memory.off, .closed("not you")] {
        let brain = Parrot("Who is that?")
        var engine = try knowing(mine, brain)
        defer { try? FileManager.default.removeItem(at: engine.store.folder) }
        engine.memory = memory
        let result = await engine.perform("order my usual coffee twice", stop: StopSignal(), with: calm())
        #expect(result.keeps == .all)
        #expect(await brain.prompts.allSatisfy { !$0.contains("Maya") && !$0.contains("oat") })
        #expect(await brain.prompts.count == 1)
    }
}

@Test func whichOfTwoIsAskedBeforeAnythingIsSent() async throws {
    let brain = Parrot("Hm."), engine = try knowing([("my sister", "Maya"), ("my sister", "Ana")], brain)
    defer { try? FileManager.default.removeItem(at: engine.store.folder) }
    let result = await engine.perform("tell my sister hi", stop: StopSignal(), with: calm("no idea"))
    #expect(result.outcome == .unanswered("Who or what is your sister: Maya or Ana?") && result.keeps.words("Maya or Ana?", went: false)?.contains("Maya") == false)
    #expect(await brain.prompts.isEmpty)
    #expect(await engine.use("tell my sister hi", with: calm("Ana")).words == "tell Ana hi")
}

/// It knows that there is a memory and how you use it, and nothing of what is in it.
@Test func theAIIsToldOfTheMemoryAndNothingOfIt() async throws {
    let engine = try knowing(mine, Parrot("Hm."))
    defer { try? FileManager.default.removeItem(at: engine.store.folder) }
    _ = await engine.perform("why is the sky blue", stop: StopSignal(), with: calm())
    let sent = try String(contentsOf: engine.store.lastSent, encoding: .utf8)
    #expect(sent.contains("remember that my ... is ...") && sent.contains("what do you know about me?") && sent.contains("never say that you remember"))
    for (name, thing) in mine { #expect(!sent.contains(name) && !sent.contains(thing), "\(name)") }
}

/// Neither your words nor the real name may make a page, a search or a message to Claude Code of it.
@Test func aPageOrASearchGetsNoFact() async throws {
    let engine = try knowing([("my usual page", "github.com"), ("my usual song", "Blue on YouTube"), ("my favourite helper", "Claude Code"), ("my usual question", "what is on my screen")], Parrot(""))
    defer { try? FileManager.default.removeItem(at: engine.store.folder) }
    for said in ["open my usual page", "find my usual song", "open my favourite helper", "find my usual song on YouTube", "find my usual question"] { #expect(await engine.use(said, with: calm()).words == said, "\(said)") }
}

@Test func anAppThatIsAFactIsntNamedAfterwards() async throws {
    for (said, app) in [("open my usual list", ""), ("open Reminders and Notes", "Reminders, Notes")] {
        var engine = try knowing([("my usual list", "Reminders")], Parrot("Hm."))
        defer { try? FileManager.default.removeItem(at: engine.store.folder) }
        // A list that is known already, so that no app opens.
        engine.blocked = ["com.apple.reminders", "com.apple.Notes"]
        engine.oneApp = { _, _, _, _ in .done("ok", usedAI: false) }
        let errand = Errand([.init(.app("Reminders"), "Open"), .init(.app("Notes"), "Open")])
        for words in ["open Reminders", "open Reminders and Notes"] { #expect(try engine.store.learn(words, errand, before: Errands())) }
        #expect(await engine.perform(said, stop: StopSignal(), with: calm()).app == app)
    }
}

@Test func whoMayUseAFactAndWhatACorrectionInherits() {
    func isClosed(_ origin: Origin) -> Bool { if case .closed = origin.memory(isOn: true) { true } else { false } }
    #expect(Origin().memory(isOn: true) == .on && Origin().memory(isOn: false) == .off)
    var phone = Origin()
    phone.isForPhone = true
    let live = Origin(isLive: true), other = Origin(isYours: false)
    for origin in [live, phone, other] { #expect(isClosed(origin) && isClosed(origin.corrected(isYours: true))) }
    #expect(!isClosed(Origin().corrected(isYours: true)) && isClosed(Origin().corrected(isYours: false)))
}

/// The same list is learned without a fact, and not with one.
@Test func aListWithARealNameIsntLearned() async throws {
    let list = "site \"example.com\" \"Shop\"\nsite \"example.org\" \"Other\""
    for (said, learned) in [("order my usual coffee twice", 0), ("order tea twice", 1)] {
        var engine = try knowing(mine, Parrot(list))
        defer { try? FileManager.default.removeItem(at: engine.store.folder) }
        engine.openSite = { _, _, _ in "open" }
        let result = await engine.perform(said, stop: StopSignal(), with: calm())
        guard case .done = result.outcome else { Issue.record("\(result.outcome)"); continue }
        #expect(try engine.store.errands().list.count == learned, "\(said)")
    }
}

/// What an app may do comes from `yours`. It holds the real name, and not what you called her.
@Test func thePermitIsMadeFromTheRealName() async throws {
    var engine = try knowing(mine, Parrot("app \"Notes\" \"Say hi to Eve\"\napp \"Notes\" \"Say hi\""))
    defer { try? FileManager.default.removeItem(at: engine.store.folder) }
    let all = Mutex<[String]>([])
    engine.mouseStops = false
    engine.oneApp = { _, _, yours, _ in all.withLock { $0.append(yours) }; return .done("ok", usedAI: true) }
    _ = await engine.perform("tell my sister dinner is ready", stop: StopSignal(), with: calm())
    #expect(all.withLock { $0 } == ["tell Maya dinner is ready", "tell Maya dinner is ready"])
}
