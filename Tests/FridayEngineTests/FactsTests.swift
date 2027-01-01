import Foundation
import FridayCore
import MacHands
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
