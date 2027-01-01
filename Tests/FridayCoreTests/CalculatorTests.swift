import PretendApps
import Testing

@testable import FridayCore

private func sum(_ buttons: [(String, String)], done: String = "It is ANSWER.") throws -> Plan {
    let whole = buttons.last?.1 ?? "0"
    return try Plan(reading: """
        open "Calculator"
        see button "Equals"
        press button "All Clear"
        see display "Input" = "0"
        \(buttons.map { "press button \"\($0.0)\"\nsee display \"Input\" = \"\($0.1)\"" }.joined(separator: "\n"))
        press button "Equals"
        see display "Input" = "\(whole)"
        read display "Result"
        done "\(done)"
        """)
}

private let fortyEightTimesTwelve = [("4", "4"), ("8", "48"), ("Multiply", "48×"), ("1", "48×1"), ("2", "48×12")]
private let permit = Permit(app: "Calculator", actions: [.press])

private func run(_ plan: Plan, _ app: PretendCalculator) async -> RunResult { await Runner().run(plan, permit: permit, in: app) }

@Test func theAnswerIsReadFromTheScreen() async throws {
    #expect(await run(try sum(fortyEightTimesTwelve), PretendCalculator()) == .done("It is 576."))
    #expect(await run(try sum(fortyEightTimesTwelve), PretendCalculator(left: "99+1")) == .done("It is 576."), "an old sum is cleared first")
}

@Test func aSlowAnswerIsWaitedFor() async throws {
    let app = PretendCalculator()
    app.delay = .seconds(2)
    #expect(await run(try sum(fortyEightTimesTwelve), app) == .done("It is 576."))
}

@Test(arguments: ["8", "Multiply", "All Clear", "Equals"])
func aDeadButtonNeverGivesAnAnswer(button: String) async throws {
    let app = PretendCalculator(left: "7")
    app.dead = [button]
    guard case .stopped = await run(try sum(fortyEightTimesTwelve), app) else { Issue.record("it gave an answer"); return }
}

@Test func anAnswerMustBeReadToBeTold() {
    func why(_ end: String) -> String {
        do { _ = try Plan(reading: "open \"Calculator\"\nsee button \"Equals\"\n" + end); return "fine" } catch { return "\(error)" }
    }
    #expect(why(#"done "It is ANSWER.""#).contains("nothing was read"))
    #expect(why("read display \"Result\"\ndone \"It is 576.\"").contains("must say ANSWER"))
    #expect(why("read text \"Result\"\ndone \"It is ANSWER.\"").contains("should look like"))
    #expect(why("read display \"Result\"\ndone \"It is ANSWER.\"") == "fine")
}

@Test func plainCodePicksTheApp() {
    for words in ["what is 48 times 12", "tell me what 5 plus 3 is", "12 / 4", "twenty minus three", "calculate 15% of 80", "open the calculator"] {
        #expect(AppGuide.meant(by: words).app == "Calculator", "\(words)")
    }
    for words in ["make a note: buy milk", "note down 5 plus 3", "please write a quick note to tell Maya hi", "note that the bus is at 6", "delete my last note", "new note, 12 / 4", "make a shopping list note"] {
        #expect(AppGuide.meant(by: words).app == "Notes", "\(words)")
    }
    for words in ["send Maya a note saying hi", "write Maya a note saying hi", "tell Maya to make a note", "tell Maya 5 plus 3 is 8", "open Maya's chat", "send Tom 12/4", "tell Maya I'll be there at 6", "type hi to Maya"] {
        #expect(AppGuide.meant(by: words).app == "Chat", "\(words)")
    }
}

@Test func oneNumberIsNoSum() {
    for words in ["add 2 eggs to my shopping list", "set the volume to 50%", "set brightness to fifty five percent", "add this one to my favourites", "play it 3 times", "add 2 eggs and 3 apples to my list"] {
        #expect(AppGuide.meant(by: words).app != "Calculator", "\(words)")
    }
    for words in ["add 5 and 7", "5+3", "what is twenty percent of two hundred", "add up 10, 20 and 30", "2.5 times 4", "add two to five", "100 divided by four"] { #expect(AppGuide.meant(by: words).app == "Calculator", "\(words)") }
}
