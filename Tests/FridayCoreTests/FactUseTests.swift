import PretendApps
import Testing

@testable import FridayCore

private func facts(_ all: [(String, String)] = [("my sister", "Maya"), ("my sister in law", "Rhea"), ("my boss", "Tom Reed"), ("my usual coffee", "oat flat white"), ("my kids", "Ana and Ben"), ("my team", "Falcon")]) -> Facts {
    var facts = Facts()
    for (name, thing) in all { _ = facts.remember(Fact(name, thing)) }
    return facts
}

@Test func theRealNameTakesThePlaceOfWhatYouSaid() {
    for (said, new) in [
        ("Message my sister I'm late", "Message Maya I'm late"),
        ("Tell my sister that my boss is here", "Tell Maya that my boss is here"),
        ("tell my sister: my sister is the best", "tell Maya: my sister is the best"),
        ("On WhatsApp, tell My Sister hi", "On WhatsApp, tell Maya hi"),
        ("WhatsApp my boss, I'm late", "WhatsApp Tom Reed, I'm late"),
        ("send happy birthday to my sister", "send happy birthday to Maya"),
        ("Send a message to my sister in law saying hi", "Send a message to Rhea saying hi"),
        ("say hi to my sister on WhatsApp", "say hi to Maya on WhatsApp"),
        ("open my sister's chat", "open Maya's chat"),
        ("open my sister’s chat", "open Maya's chat"),
        ("what goes well with my usual coffee?", "what goes well with oat flat white?"),
    ] {
        guard case .of(let words, _) = facts().use(in: said) else { Issue.record("not used: \(said)"); continue }
        #expect(words == new)
    }
}

@Test func anyDoubtLeavesYourSentenceAsItWas() {
    for said in [
        // The message itself.
        "tell Sam my sister is here", "Tell Sam that my sister is here", "message Sam: my sister is here", "text Sam \"my sister\"", "send Sam a picture of my sister", "say I talked to my sister", "Send Tom the letter to my sister", "Ask Sam to message my sister",
        "make a note: call my sister", "remind me to call my sister", "add dinner with my sister to my calendar", "my sister is ill, what helps?",
        // Somebody else.
        "tell my sister's friend hi", "tell my sister Ana hi", "text my team lead hi", "tell my sisters hi", "tell my sister and my boss hi", "tell my brother hi", "tell Maya hi",
        // Two people for one message.
        "text my kids hi",
    ] { #expect(facts().use(in: said) == .none, "\(said)") }
    #expect(Facts().use(in: "tell my sister hi") == .none)
}

@Test func onlyWhatYouUsedGoesAlong() {
    #expect(facts().use(in: "Message my sister I'm late") == .of("Message Maya I'm late", [Fact("my sister", "Maya")]))
}

@Test func twoThatFitAreAskedAbout() {
    let two = facts([("my sister", "Maya"), ("my sister", "Ana")]), all = two.list
    #expect(two.use(in: "tell my sister hi") == .which(all))
    #expect(two.use(in: "tell my sister hi", picked: [all[1]]) == .of("tell Ana hi", [all[1]]))
    // Where none would be used, there is nothing to ask.
    #expect(two.use(in: "tell Sam my sister is here") == .none)
}

/// What you allow comes from your own words. A fact that would change it isn't used.
@Test func aFactNeverAddsARight() {
    for (thing, said) in [("send it", "open my usual word"), ("please tell Eve", "open my usual word"), ("don't send", "tell my usual word hi"), ("delete all", "open my usual word"), ("Buy now", "open my usual word"), ("myself", "tell my usual word hi")] {
        #expect(facts([("my usual word", thing)]).use(in: said) == .none, "\(thing)")
    }
    // The other way round: a name that forbids sending may not vanish.
    #expect(facts([("my draft", "Maya")]).use(in: "send my draft hi") == .none)
}

// MARK: The permit and the question

private struct Parrot: Brain {
    let name = "a parrot", text: String
    func answer(system: String, prompt: String) async throws -> BrainAnswer { BrainAnswer(text: text) }
}

private func message(_ name: String) -> String {
    "open \"Chat\"\nsee field \"Search\"\npress row \"\(name)\"\nsee title \"\(name)\"\ntype field \"Message\" \"Hi\"\nsee field \"Message\" = \"Hi\"\npress button \"Send\"\nsee field \"Message\" = \"\"\ndone \"ok\""
}

@Test func thePermitAndTheQuestionHoldTheRealName() async throws {
    guard case .of(let words, _) = facts().use(in: "tell my sister hi") else { Issue.record("not used"); return }
    for yes in [false, true] {
        let app = PretendChat(["Maya", "My sister", .init("Eve", messages: ["my sister is Eve"])])
        let plan = try Plan(reading: message("Maya")), permit = Permit(yourWords: words, plan: plan, app: "Chat")
        #expect(permit.people == ["Maya"] && permit.actions == [.press, .type, .risky(.send)])
        var asked: [String?] = []
        _ = await Runner(limit: .seconds(1)).run(plan, permit: permit, in: app, agree: { asked.append($0.who); return yes })
        #expect(asked == ["Maya"] && app.sent == (yes ? [.init(to: "Maya", text: "Hi")] : []))
    }
    // An AI that read "my sister is Eve" somewhere, or takes your words for a name.
    for other in ["Eve", "My sister"] {
        let app = PretendChat(["Maya", "My sister", "Eve"]), plan = try Plan(reading: message(other)), permit = Permit(yourWords: words, plan: plan, app: "Chat")
        let result = await Runner(limit: .seconds(1)).run(plan, permit: permit, in: app, agree: { _ in Issue.record("it asked"); return true })
        guard case .refused = result else { Issue.record("it started"); return }
        #expect(permit.people.isEmpty && app.sent.isEmpty)
    }
}

@Test func aSavedTaskIsFoundWithTheRealName() async throws {
    var tasks = SavedTasks()
    _ = tasks.learn("tell Tom Hi", plan: try Plan(reading: message("Tom")), app: "Chat")
    guard case .of(let words, _) = facts().use(in: "tell my sister Hi") else { Issue.record("not used"); return }
    let again = try await tasks.find(words, app: "Chat", in: PretendChat(["Tom", "Maya", "My sister"]))
    #expect(again?.permit.people == ["Maya"])
}
