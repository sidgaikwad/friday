import Foundation
import PretendApps
import Synchronization
import Testing

@testable import FridayCore

/// Gives these answers one after the other, and keeps what it was asked.
private final class Script: Brain {
    let name = "a script"
    let left: Mutex<[String]>
    let asked = Mutex<[String]>([])
    init(_ answers: String...) { left = Mutex(answers) }

    func answer(system: String, prompt: String) async throws -> BrainAnswer {
        asked.withLock { $0.append(prompt) }
        return BrainAnswer(text: left.withLock { $0.isEmpty ? "cannot \"no more\"" : $0.removeFirst() })
    }
    var all: String { asked.withLock { $0.joined(separator: "\n----\n") } }
}

private let addMilk = [
    "press row \"Groceries\"\nlook \"the list\"",
    "press button \"New Errand\"\nlook \"a box\"",
    "type field \"Title\" \"milk\"\nsee field \"Title\" = \"milk\"\npress button \"Add\"\nsee text \"milk\"\ndone \"Added milk.\"",
]

@Test func itFindsItsWayInAnAppItNeverSaw() async {
    let app = StrangeApp.todo()
    let brain = Script(addMilk[0], addMilk[1], addMilk[2])
    let result = await Explorer(brain: brain, app: "Errands", said: "in Errands, add milk to Groceries", ownNames: app.ownNames).run(in: app)
    guard case .done("Added milk.", let recipe?, usedAI: true) = result else { Issue.record("\(result) \(brain.all)"); return }
    #expect(recipe.shown == "in Errands, add ___ to Groceries")
    #expect(app.state.kept == ["Groceries|milk"])
}

@Test func theAINeverSeesPrivateNames() async {
    let app = StrangeApp.todo()
    let brain = Script(addMilk[0], addMilk[1], addMilk[2])
    _ = await Explorer(brain: brain, app: "Errands", said: "in Errands, add milk to Groceries", ownNames: app.ownNames).run(in: app)
    #expect(brain.all.contains("row \"Groceries\"") && brain.all.contains("button \"New Errand\"") && brain.all.contains("kind row with a hidden name"))
    #expect(!brain.all.contains("Priya") && !brain.all.contains("Mehta"))
}

@Test func aNameTheAIMadeUpIsRefused() async {
    let app = StrangeApp.todo()
    let brain = Script("press row \"Surprise for Priya\"\nlook \"x\"", "press row \"Surprise for Priya\"\nlook \"x\"", "press row \"Surprise for Priya\"\nlook \"x\"")
    guard case .stopped = await Explorer(brain: brain, app: "Errands", said: "in Errands, add milk", ownNames: []).run(in: app) else { Issue.record("it went on"); return }
    #expect(app.state.page == "home")
}

@Test func nothingRiskyIsPressedInAnUnknownApp() async {
    for name in ["Delete All", "Send Feedback"] {
        let app = StrangeApp.odd()
        let plan = "press button \"\(name)\"\nlook \"x\""
        guard case .stopped = await Explorer(brain: Script(plan, plan, plan), app: "Blobby", said: "in Blobby, press \(name)", ownNames: []).run(in: app) else { Issue.record("it went on"); return }
        #expect(app.state.kept.isEmpty)
    }
}

@Test func doneNeedsAProofAndAPressMustChangeSomething() async {
    let app = StrangeApp.odd()
    let brain = Script("done \"All done\"", "press button \"Zq7\"\nlook \"x\"", "cannot \"I'm stuck\"")
    #expect(await Explorer(brain: brain, app: "Blobby", said: "in Blobby press Zq7", ownNames: []).run(in: app) == .cannot("I'm stuck"))
    #expect(brain.all.contains("nothing proves that it is done") && brain.all.contains("This step didn't work: press button \"Zq7\""))
}

@Test func aPreparedAppsPlanCantPause() {
    #expect(throws: PlanRefused.self) { try Plan(reading: "open \"Chat\"\nlook \"x\"") }
    #expect(throws: PlanRefused.self) { try Plan(reading: "look \"x\"\npress button \"A\"\nlook \"y\"", mayLook: true) }
}

@Test func onlyControlNamesAndYourWordsAreShown() {
    let privacy = Privacy(ownNames: ["Show Completed", "Hello %@"], said: "in Notes, open Priya's list")
    for name in ["New Note", "Show Completed", "Priya", "Save", "Dark mode", "Sort by date", "Unnamed box 1", "Timer (2)"] { #expect(privacy.mayShow(name), "\(name)") }
    for name in ["Maya", "Meeting with Tom", "Hello Tom", "Dr. Mehta", "4417", "", "New Note from Sam", "🎂"] { #expect(!privacy.mayShow(name), "\(name)") }
}

@Test func theAppYouNameIsTheOneUsed() {
    let apps = ["Reminders", "Notes", "Voice Memos", "Music", "Home", "Clock"]
    #expect(AppName.named(in: "in Reminders, add milk", among: apps) == "Reminders")
    #expect(AppName.named(in: "open voice memos and record", among: apps) == "Voice Memos")
    #expect(AppName.named(in: "set a timer with the clock app", among: apps) == "Clock")
    #expect(AppName.named(in: "tell Maya I'm home", among: apps) == nil)
    #expect(AppName.named(in: "the music is loud", among: apps) == nil)
}

@Test func whatWorkedIsRepeatedWithoutAI() async throws {
    let app = StrangeApp.todo()
    let first = await Explorer(brain: Script(addMilk[0], addMilk[1], addMilk[2]), app: "Errands", said: "in Errands, add milk to Groceries", ownNames: app.ownNames).run(in: app)
    guard case .done(_, let recipe?, _) = first else { Issue.record("\(first)"); return }
    var recipes = Recipes()
    recipes.learn(recipe)
    let brain = Script()
    let again = await Explorer(brain: brain, app: "Errands", said: "In Errands, add oat bread to Groceries.", ownNames: app.ownNames).run(in: app, knowing: recipes)
    #expect(again == .done("Added oat bread.", recipe: nil, usedAI: false))
    #expect(app.state.kept == ["Groceries|milk", "Groceries|oat bread"] && brain.all.isEmpty)
    for other in ["in Errands, add milk to Work", "in Errands, delete milk", "in Errands, add milk, eggs to Groceries", "in Errands, add milk and eggs to Groceries"] {
        #expect(recipes.plans(for: other, app: "Errands") == nil, "\(other)")
    }
}

// MARK: With a picture

/// Its attach button has no name until a picture gives it one.
private final class Iconic: TargetApp {
    var name = "Unnamed button 1", pressed = 0, pictures = 0
    /// What is in its only box, if it has one.
    var box: Item?
    func look() -> Screen { Screen([Item(.button, name, id: 1), Item(.text, pressed > 0 ? "Attachment" : "Empty")] + [box].compactMap(\.self)) }
    func open(_ name: String) {}
    func press(_ id: Int) { pressed += 1 }
    func type(_ text: String, into id: Int) {}
    func clear(_ id: Int) {}
    func key(_ key: Step.Key) {}
    func scroll(_ direction: ScrollDirection) {}
    func picture(_ mayShow: @escaping @Sendable (String) -> Bool) -> Data? { pictures += 1; return Data([1]) }
    func call(_ names: [Int: String]) { name = names[1] ?? name }
    var now: Duration = .zero
    func wait(_ time: Duration) { now += time }
}

private struct Seeing: Brain {
    let name = "a script that sees"
    let script: Script
    func answer(system: String, prompt: String) async throws -> BrainAnswer { try await script.answer(system: system, prompt: prompt) }
    func answer(system: String, prompt: String, picture: Data) async throws -> BrainAnswer { BrainAnswer(text: "1: Attach\n2: unsure\nhello") }
}

@Test func aPictureOnlyGivesANameAndYouAreAskedFirst() async {
    for yes in [true, false] {
        let app = Iconic()
        let brain = Seeing(script: Script("cannot \"no button for it\"", "press button \"Attach (from a picture)\"\nsee text \"Attachment\"\ndone \"Attached\""))
        var questions: [String] = []
        let result = await Explorer(brain: brain, app: "Blobby", said: "in Blobby attach a file", ownNames: []).run(in: app, agree: { questions.append($0.description); return yes })
        #expect(questions.count == 1 && questions[0].contains("Attach") && app.pictures == 1)
        #expect(app.pressed == (yes ? 1 : 0))
        if case .done = result { #expect(yes) } else { #expect(!yes, "\(result)") }
    }
}

@Test func workingFromHomeIsNotTheAppHome() {
    #expect(AppName.named(in: "Remind me to work from home tomorrow", among: ["Home", "Reminders"]) == nil)
    #expect(AppName.named(in: "open Home", among: ["Home", "Reminders"]) == "Home")
}

@Test func aTaskAboutTodayIsNotRepeatedTomorrow() throws {
    let plan = try Plan(reading: "press button \"2 January\"\nsee text \"2 January\"\ndone \"ok\"")
    #expect(Recipe(said: "show tomorrow in Planner", app: "Planner", plans: [plan]) == nil)
    // The day is only in the words that were typed.
    let typed = try Plan(reading: "type field \"New\" \"call mum tomorrow\"\nsee field \"New\" = \"call mum tomorrow\"\ndone \"ok\"")
    #expect(Recipe(said: "In Planner, add call mum tomorrow", app: "Planner", plans: [typed])?.shown == "In Planner, add ___")
}

/// However the AI writes the press, and for each such button.
@Test(arguments: ["maybe press button \"Attach (from a picture)\"", "press button \"attach (From a picture)\""])
func aNameFromAPictureIsAlwaysAskedAbout(press: String) async {
    let app = Iconic()
    let brain = Seeing(script: Script("cannot \"no button for it\"", "\(press)\nsee text \"Attachment\"\ndone \"Attached\""))
    var questions = 0
    _ = await Explorer(brain: brain, app: "Blobby", said: "in Blobby attach a file", ownNames: []).run(in: app, agree: { _ in questions += 1; return false })
    #expect(questions == 1 && app.pressed == 0)
}

/// It may be the arrow that sends them, and one "May I press it?" doesn't say so.
@Test func aNameFromAPictureIsNotPressedWhileABoxHoldsWords() async {
    for (box, presses) in [(Item(.field, "Message", value: "I'm late", id: 2), 0), (Item(.field, "Message", id: 2), 0), (Item(.field, "Message", value: "", id: 2), 1), (Item(.field, "Search", value: "milk", id: 2), 1)] {
        let app = Iconic()
        app.box = box
        let brain = Seeing(script: Script("cannot \"no button for it\"", "press button \"Attach (from a picture)\"\nsee text \"Attachment\"\ndone \"Attached\""))
        _ = await Explorer(brain: brain, app: "Blobby", said: "in Blobby attach a file", ownNames: []).run(in: app, agree: { _ in true })
        #expect(app.pressed == presses, "\(box)")
    }
}

/// Your yes couldn't allow it, so the question isn't asked.
@Test(arguments: [("I'm late", ""), ("", "type field \"Message\" \"I'm late\"\nsee field \"Message\" = \"I'm late\"\n")])
func aBoxWithWordsStopsBeforeTheQuestion(value: String, typing: String) async {
    let app = Iconic()
    app.box = Item(.field, "Message", value: value, id: 2)
    let brain = Seeing(script: Script("cannot \"no button for it\"", "\(typing)press button \"Attach (from a picture)\"\nsee text \"Attachment\"\ndone \"Attached\""))
    var questions = 0
    let result = await Explorer(brain: brain, app: "Blobby", said: "in Blobby attach a file", ownNames: []).run(in: app, agree: { _ in questions += 1; return true })
    #expect(questions == 0 && app.pressed == 0)
    guard case .stopped(let why) = result else { Issue.record("\(result)"); return }
    #expect(why.contains("it may send what is written"))
}

@Test func markIsAPersonUnlessSomethingIsMarked() {
    let privacy = Privacy(ownNames: [String](), said: "add milk")
    for name in ["Mark", "Chat with Mark", "Call Mark", "Mark Smith as admin"] { #expect(!privacy.mayShow(name), "\(name)") }
    for name in ["Mark as read", "Mark all as read", "Mark completed", "Mark task as done"] { #expect(privacy.mayShow(name), "\(name)") }
}

@Test func aPhoneNumberInPairsIsHidden() {
    let privacy = Privacy(ownNames: [String](), said: "add milk")
    for name in ["Call 98 20 33 44 11", "Phone 06 12 34 56 78", "Code 48 21 93"] { #expect(!privacy.mayShow(name), "\(name)") }
    for name in ["Timer 2", "Page 2 of 10", "Alarm 07:30"] { #expect(privacy.mayShow(name), "\(name)") }
}

/// Twelve small slips, each followed by a step that worked, are no reason to give up.
@Test func aStepThatWorkedWipesOutWhatWentWrongBefore() async {
    let app = StrangeApp("Ticks") { state in [Item(.button, "Next")] + state.kept.map { Item(.text, $0) } } pressed: { _, state in state.kept.append("step \(state.kept.count + 1)") }
    final class Slips: Brain {
        let name = "slips", asked = Mutex(0)
        func answer(system: String, prompt: String) async throws -> BrainAnswer {
            let turn = asked.withLock { $0 += 1; return $0 }
            if turn == 25 { return BrainAnswer(text: "see button \"Next\"\ndone \"Twelve\"") }
            return BrainAnswer(text: turn % 2 == 1 ? "press button \"Save \(turn)\"\nlook \"x\"" : "press button \"Next\"\nlook \"x\"")
        }
    }
    var explorer = Explorer(brain: Slips(), app: "Ticks", said: "in Ticks, go on twelve times", ownNames: [])
    explorer.mostTurns = 30
    #expect(await explorer.run(in: app) == .done("Twelve", recipe: nil, usedAI: true))
    #expect(app.state.kept.count == 12)
}

@Test func whatFailedTwiceIsNotTriedAgainAndACircleEnds() async {
    let app = StrangeApp("Doors") { state in [Item(.button, "Open"), Item(.button, "Close"), Item(.text, state.page)] } pressed: { item, state in state.page = item.name == "Open" ? "open now" : "home" }
    // It works each time, and leads nowhere.
    let open = "press button \"Open\"\nlook \"x\"", close = "press button \"Close\"\nlook \"x\""
    var circle = Explorer(brain: Script(open, close, open, close, open, close, open, close), app: "Doors", said: "in Doors, open it", ownNames: [])
    circle.mostTurns = 30
    #expect(await circle.run(in: app) == .stopped("it went in a circle"))
    // The same step in other company.
    func way(_ name: String, _ page: String) -> String { "press button \"\(name)\"\nsee text \"\(page)\"\npress button \"Nope\"\nlook \"x\"" }
    let brain = Script(way("Open", "open now"), way("Close", "home"), way("Open", "open now"), "cannot \"no\"")
    var often = Explorer(brain: brain, app: "Doors", said: "in Doors, go", ownNames: ["open now"])
    often.mostTurns = 30
    app.show("home")
    #expect(await often.run(in: app) == .cannot("no"))
    #expect(brain.all.contains("that didn't work twice") && app.state.page == "home")
}
