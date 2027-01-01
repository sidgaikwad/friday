import PretendApps
import Testing

@testable import FridayCore

private let forMaya = Permit(app: "Chat", people: ["Maya"], actions: [.press, .type, .risky(.send)])
private let runner = Runner(limit: .seconds(2), pause: .milliseconds(500))

private let toMaya = """
    open "Chat"
    see field "Search"
    press row "Maya"
    see title "Maya"
    type field "Message" "Hi"
    see field "Message" = "Hi"
    press button "Send"
    see field "Message" = ""
    see text "Hi"
    done "Sent"
    """

private func problems(_ text: String, _ permit: Permit = forMaya) throws -> String {
    PlanRefused(problems: permit.problems(with: try Plan(reading: text))).description
}

// MARK: The whole plan, before it starts

@Test func anEmptyPermitAllowsNothing() throws {
    let steps = [
        #"open "Chat""#, #"press row "Maya""#, #"press button "OK""#, #"maybe press button "Not now""#,
        #"type field "Message" "Hi""#, #"key "Return""#, #"key "Escape""#,
    ]
    for step in steps {
        #expect(try problems("\(step)\nsee row \"Maya\"\ndone \"ok\"", Permit()) != "", "allowed \(step)")
    }
    #expect(try problems("see row \"Maya\"\ndone \"ok\"", Permit()) != "", "even looking needs an app")
}

@Test func aPlanInsideItsPermitMayStart() throws {
    #expect(try problems(toMaya) == "")
}

@Test func aPlanThatLeavesItsPermitNeverStarts() async throws {
    let cases = [
        (toMaya.replacing("row \"Maya\"", with: "row \"Tom\""), #"line 3: the permit isn't for "Tom""#),
        (toMaya.replacing("open \"Chat\"", with: "open \"Mail\""), #"line 1: the permit doesn't allow "Mail""#),
        (toMaya.replacing("button \"Send\"", with: "button \"Delete chat\""), "line 7: the permit doesn't allow Friday to delete"),
        (toMaya.replacing("button \"Send\"", with: "button \"Buy now\""), "line 7: the permit doesn't allow Friday to pay"),
        (toMaya.replacing("open \"Chat\"\n", with: ""), "line 1: the plan must open its app first"),
        (toMaya.replacing("title \"Maya\"", with: "title \"Tom\""), #"line 5: the permit isn't for "Tom""#),
    ]
    for (plan, why) in cases {
        #expect(try problems(plan) == why)
        let app = PretendChat(["Maya", "Tom"])
        let before = app.screen
        let result = await runner.run(try Plan(reading: plan), permit: forMaya, in: app, agree: { _ in true })
        guard case .refused = result else {
            Issue.record("it started: \(plan)")
            return
        }
        #expect(app.screen == before)
        #expect(app.sent == [])
    }
}

@Test(arguments: ["Terminal", "terminal", "Terminal.app", "iTerm2", "Xcode", "Visual Studio Code", "System Settings", "Keychain Access", "1Password"])
func noPermitCanAllowTheseApps(name: String) throws {
    let everything = Permit(app: name, people: ["Maya"], actions: Set(Risk.allCases.map(Permit.Action.risky) + [.press, .type]))
    #expect(try problems("open \(quoted(name))\nsee row \"Maya\"\ndone \"ok\"", everything).contains("never touches"))
}

@Test func noPermitCanAllowAPasswordBox() throws {
    let plan = "open \"Chat\"\nsee field \"Password\"\ntype field \"Password\" \"x\"\nsee field \"Password\"\ndone \"ok\""
    #expect(try problems(plan).contains("Friday never types there"))
}

// MARK: Each step, just before it runs

private func result(
    _ text: String = toMaya, _ permit: Permit = forMaya, in app: some TargetApp, agree: (Question) async -> Bool
) async throws -> RunResult {
    await runner.follow(try Plan(reading: text), permit: permit, in: app, agree: agree, report: { _, _ in })
}

private func why(_ result: RunResult) -> String {
    if case .stopped(let stop) = result { stop.why } else { "it didn't stop: \(result)" }
}

@Test func itAsksWithTheRealPersonAndTheRealWords() async throws {
    var asked: [String] = []
    let app = PretendChat(["Ana", "Maya"])
    let result = try await result(in: app) { question in
        #expect(app.sent == [], "it sent before asking")
        asked.append(question.description)
        return true
    }
    #expect(result == .done("Sent"))
    #expect(asked == [#"May I send? I would press button "Send" in "Maya". It says: "Hi""#])
    #expect(app.sent == [PretendChat.Sent(to: "Maya", text: "Hi")])
}

@Test func noMeansNothingIsSent() async throws {
    let app = PretendChat(["Maya"])
    #expect(why(try await result(in: app) { _ in false }).hasPrefix("you didn't say yes"))
    #expect(app.sent == [])
}

@Test func oneYesIsForOnePressOnly() async throws {
    let twice = toMaya.replacing("done \"Sent\"", with: """
        type field "Message" "Again"
        see field "Message" = "Again"
        press button "Send"
        see field "Message" = ""
        done "Sent"
        """)
    var asked = 0
    let app = PretendChat(["Maya"])
    let result = try await result(twice, in: app) { _ in
        asked += 1
        return asked == 1
    }
    #expect(asked == 2)
    #expect(why(result).hasPrefix("you didn't say yes"))
    #expect(app.sent.count == 1)
}

/// You say yes to "Hi" for Maya. If anything about that changes while you decide, the yes is void.
@Test(arguments: ["words", "chat", "button"])
func aYesDoesNotCountIfTheScreenChanged(change: String) async throws {
    func chat(_ title: String, _ text: String, _ id: Int = 2) -> Screen {
        Screen([Item(.title, title), Item(.field, "Message", value: text, id: 1), Item(.button, "Send", id: id)])
    }
    let app = TrickyApp([])
    app.screen = chat("Maya", "Hi")
    let plan = "see title \"Maya\"\npress button \"Send\"\nsee field \"Message\" = \"\"\ndone \"ok\""
    let result = try await result(plan, in: app) { _ in
        app.screen = change == "words" ? chat("Maya", "Bye") : change == "chat" ? chat("Tom", "Hi") : chat("Maya", "Hi", 9)
        return true
    }
    #expect(why(result) == "the screen changed while I was asking, so your yes no longer fits")
    #expect(app.pressed == [])
}

@Test func anInnocentButtonUnderAChargeIsStopped() async throws {
    let app = TrickyApp([Item(.text, "You will be charged $49.00 today."), Item(.button, "Continue", id: 1)])
    let plan = "press button \"Continue\"\ngone button \"Continue\"\ndone \"ok\""
    #expect(why(try await result(plan, in: app) { _ in true }) == "the permit doesn't allow Friday to pay")
    #expect(app.pressed == [])
}

@Test func nothingIsSentWhenThePersonCannotBeProved() async throws {
    let app = TrickyApp([Item(.field, "Message", value: "Hi", id: 1), Item(.button, "Send", id: 2)])
    let plan = "press button \"Send\"\nsee field \"Message\" = \"\"\ndone \"ok\""
    #expect(why(try await result(plan, in: app) { _ in true }) == "I can't prove who this would go to")
    #expect(app.pressed == [])
}

@Test func returnInTheMessageBoxAsksToo() async throws {
    let app = TrickyApp([Item(.title, "Maya"), Item(.field, "Message", value: "Hi", id: 1, focused: true)])
    let plan = "see title \"Maya\"\nkey \"Return\"\nsee field \"Message\" = \"\"\ndone \"ok\""
    var asked = 0
    _ = try await result(plan, in: app) { _ in asked += 1; return false }
    #expect(asked == 1)
    #expect(app.keys == [])
}

// MARK: Never send twice

@Test func anUnclearSendStopsAndWarnsInsteadOfTryingAgain() async throws {
    let app = TrickyApp([Item(.title, "Maya"), Item(.field, "Message", value: "Hi", id: 1), Item(.button, "Send", id: 2)])
    let plan = "see title \"Maya\"\npress button \"Send\"\nsee field \"Message\" = \"\"\ndone \"ok\""
    guard case .stopped(let stop) = try await result(plan, in: app, agree: { _ in true }) else {
        Issue.record("it said done without proof")
        return
    }
    #expect(app.pressed == [2])
    #expect(stop.unprovenRisk == .send)
    #expect(stop.description.contains("Look at the app before you try again"))
}

@Test(arguments: ["type hi to Maya but don't hit send", "message Maya hi, don’t press send", "Text Maya hi but do not tap the send button", "tell Maya hi without pressing send", "tell Maya hi but never click send", "tell Maya hi but do not text it"])
func sayingNotToPressSendMeansNotToSend(words: String) throws {
    #expect(!SendingWords.ask(for: words))
    #expect(!Permit(yourWords: words, plan: try Plan(reading: toMaya), app: "Chat").actions.contains(.risky(.send)))
}

@Test(arguments: ["Type hi to Maya and hit send", "message Maya hi and press send", "Text Maya hi, then tap the send button"])
func sayingToPressSendStillMeansToSend(words: String) {
    #expect(!SendingWords.forbid(words) && SendingWords.ask(for: words))
}
