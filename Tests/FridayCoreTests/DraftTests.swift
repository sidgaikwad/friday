import PretendApps
import Testing

@testable import FridayCore

private let draft = """
    open "WhatsApp"
    see field "Search"
    press row "Maya"
    see title "Maya"
    see field "Message" = ""
    type field "Message" "I'll be late"
    see field "Message" = "I'll be late"
    done "Typed it."
    """

private func whatsApp() -> PretendChat {
    let app = PretendChat(["Tom", "Maya", "Maya's mum"])
    app.appName = "WhatsApp"
    return app
}

private func run(_ app: PretendChat, _ text: String, said: String = "tell Maya on WhatsApp I'll be late") async throws -> RunResult {
    let plan = try Plan(reading: text)
    return await Runner().run(plan, permit: Permit(yourWords: said, plan: plan, app: "WhatsApp"), in: app, agree: { _ in true })
}

@Test func aDraftIsTypedAndNotSent() async throws {
    let app = whatsApp()
    #expect(try await run(app, draft) == .done("Typed it."))
    #expect(app.sent.isEmpty && app.drafts == [.init(to: "Maya", text: "I'll be late")])
}

@Test func aDraftIsNeverSentAndReturnIsNeverPressed() async throws {
    // The Send button is there, and every question is answered yes.
    for (way, said) in [("press button \"Send\"", "draft I'll be late to Maya on WhatsApp"), ("key \"Return\"", "send Maya I'll be late on WhatsApp now")] {
        let app = whatsApp()
        let result = try await run(app, draft.replacing("done", with: "\(way)\nsee field \"Message\" = \"\"\ndone"), said: said)
        guard case .refused = result else { Issue.record("it started: \(result)"); return }
        #expect(app.sent.isEmpty && app.drafts.isEmpty)
    }
}

@Test func somethingYouHadStartedIsLeftAlone() async throws {
    let app = whatsApp()
    let maya = try #require(app.screen.items.first { $0.name == "Maya" }?.id)
    try app.press(maya)
    let box = try #require(app.screen.items.first { $0.name == "Message" }?.id)
    try app.type("dear", into: box)
    guard case .stopped = try await run(app, draft) else { Issue.record("it went on"); return }
    #expect(app.drafts == [.init(to: "Maya", text: "dear")])
}

@Test func whatsAppIsUsedOnlyWhenYouSayIt() {
    for said in ["tell Maya on WhatsApp hi", "whatsapp Maya", "Whats app Tom hello", "whatsapp Maya 5 plus 5 is 10"] { #expect(AppGuide.meant(by: said).app == "WhatsApp", "\(said)") }
    #expect(AppGuide.meant(by: "make a note to whatsapp Maya").app == "Notes")
    #expect(AppGuide.meant(by: "tell Maya hi").app == "Chat")
}

@Test func aSearchBoxThatGivesNoAnswerIsNotUsed() async throws {
    // Without the search box it looks through the list instead.
    let app = Unreadable(whatsApp())
    #expect(try await Locator().bringIntoView(Target(.row, "Tom"), in: app) == .inView)
    #expect(!app.typed)
}

/// Its search box never says what is in it.
private final class Unreadable: TargetApp {
    let app: PretendChat
    var typed = false
    init(_ app: PretendChat) { self.app = app }

    func look() -> Screen {
        Screen(app.screen.items.map { item in
            var item = item
            if item.name == "Search" { item.value = nil }
            return item
        })
    }
    func open(_ name: String) throws { try app.open(name) }
    func press(_ id: Int) throws { try app.press(id) }
    func type(_ text: String, into id: Int) throws { typed = true }
    func clear(_ id: Int) throws { typed = true }
    func key(_ key: Step.Key) {}
    func scroll(_ direction: ScrollDirection) { app.scroll(direction) }
    var now: Duration { app.now }
    func wait(_ time: Duration) { app.wait(time) }
}

// MARK: To yourself

private let toYourself = draft.replacing("Maya", with: Permit.yourself).replacing("done", with: "press button \"Send\"\nsee field \"Message\" = \"\"\nsee text \"I'll be late\"\ndone")

private func withYou(_ others: PretendChat.Chat...) -> PretendChat {
    let app = PretendChat(others + [.init(Permit.yourself), "Maya"])
    app.appName = "WhatsApp"
    return app
}

@Test func toYourselfItSendsOnceAfterYouSayYes() async throws {
    let app = withYou("Tom")
    let plan = try Plan(reading: toYourself)
    var questions: [String] = []
    let result = await Runner().run(plan, permit: Permit(yourWords: "whatsapp myself I'll be late", plan: plan, app: "WhatsApp"), in: app) {
        questions.append($0.description)
        return true
    }
    #expect(result == .done("Typed it."))
    #expect(app.sent == [.init(to: Permit.yourself, text: "I'll be late")])
    #expect(questions.count == 1 && questions[0].contains("I'll be late") && questions[0].contains(Permit.yourself))
}

@Test func withoutYourYesNothingGoesToYourself() async throws {
    let app = withYou("Tom")
    let plan = try Plan(reading: toYourself)
    guard case .stopped = await Runner().run(plan, permit: Permit(yourWords: "whatsapp myself I'll be late", plan: plan, app: "WhatsApp"), in: app) else { Issue.record("it went on"); return }
    #expect(app.sent.isEmpty)
}

@Test func onlyYourOwnWordsLetItSendToYourself() throws {
    func maySend(_ said: String, _ text: String = toYourself) throws -> Bool {
        let plan = try Plan(reading: text)
        return Permit(yourWords: said, plan: plan, app: "WhatsApp").problems(with: plan).isEmpty
    }
    #expect(try maySend("whatsapp myself I'll be late") && maySend("remind me on WhatsApp") && maySend("whatsapp pe mujhe bhejo"))
    #expect(try !maySend("whatsapp myself but don't send it") && !maySend("draft it to myself on WhatsApp"))
    #expect(try !maySend("tell Maya on WhatsApp I'll be late"), "you didn't speak of yourself")
    let both = toYourself.replacing("done", with: "press row \"Maya\"\nsee title \"Maya\"\ndone")
    #expect(try !maySend("send myself and Maya on WhatsApp hi", both), "somebody else is in it too")
}

// MARK: To someone else

private let toMaya = draft.replacing("done", with: "press button \"Send\"\nsee field \"Message\" = \"\"\nsee text \"I'll be late\"\ndone")

@Test func aMessageToSomeoneShowsYouWhoAndWhatFirst() async throws {
    let app = withYou("Tom")
    let plan = try Plan(reading: toMaya)
    var questions: [Question] = []
    let result = await Runner().run(plan, permit: Permit(yourWords: "tell Maya on WhatsApp I'll be late", plan: plan, app: "WhatsApp"), in: app) {
        questions.append($0)
        return true
    }
    #expect(result == .done("Typed it."))
    #expect(app.sent == [.init(to: "Maya", text: "I'll be late")])
    #expect(questions.map(\.who) == ["Maya"] && questions.map(\.what) == ["I'll be late"])
}

@Test func aChatCanBeFoundWithoutTypingAnything() async throws {
    let app = PretendChat(["Tom", "Maya", "My Notes"])
    app.appName = "WhatsApp"
    let find = """
        open "WhatsApp"
        see field "Search"
        press row "My Notes"
        see title "My Notes"
        done "My Notes is open."
        """
    #expect(try await run(app, find, said: "Can you search my notes?\nin WhatsApp") == .done("My Notes is open."))
    #expect(app.sent.isEmpty && app.drafts.isEmpty)
}

@Test func onlyClearWordsLetItSendToSomeone() throws {
    func maySend(_ said: String) throws -> Bool {
        let plan = try Plan(reading: toMaya)
        return Permit(yourWords: said, plan: plan, app: "WhatsApp").problems(with: plan).isEmpty
    }
    #expect(try maySend("tell Maya on WhatsApp I'll be late") && maySend("whatsapp Maya: I'll be late"))
    #expect(try !maySend("draft to Maya on WhatsApp: I'll be late") && !maySend("whatsapp Maya I'll be late but don't send it"))
    #expect(try !maySend("open Maya in WhatsApp"))
    #expect(try !maySend("tell Tom on WhatsApp I'll be late"), "you never named Maya")
}
