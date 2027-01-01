import Foundation
import Testing
@testable import MacLink

/// The Mac's side of a question, with a note of everything the iPhone was told.
@MainActor private final class Desk {
    var told: [ToPhone] = []
    private(set) lazy var questions = Questions { [weak self] in self?.told.append($0) }
    func send(within seconds: Double = 20, holds: @escaping @MainActor () -> Bool = { false }) async -> Bool { await questions.agree("Send this to Sam?", message: "Hi", yes: "Send", byHand: false, within: seconds, holds: holds) }
    func until(_ what: @MainActor () -> Bool) async { for _ in 0..<400 where !what() { try? await Task.sleep(for: .milliseconds(5)) }; #expect(what()) }
    /// Asks, lets you answer, and says what counted.
    func ask(_ answers: @MainActor (Int) -> Void) async -> Bool {
        let one = Task { await send() }
        await until { questions.waitsForYes }
        answers(questions.number)
        return await one.value
    }
    func askWords(_ answers: @MainActor (Int) -> Void) async -> String? {
        let one = Task { await questions.words("Which list?") }
        await until { questions.waitsForWords }
        answers(questions.number)
        return await one.value
    }
}
private let own = ToPhone.macsOwn

@Test(.timeLimit(.minutes(1))) @MainActor func aQuestionFromTheMacGoesToBoth() async {
    let desk = Desk()
    #expect(await desk.ask { desk.questions.heard(.yes(id: own, question: $0, true)) })
    #expect(desk.told == [.agree(id: own, question: 1, title: "Send this to Sam?", message: "Hi", yes: "Send", byHand: false), .ended(id: own, words: "Your Mac goes on", went: true)])
    #expect(await desk.ask { _ in desk.questions.answer(true) })
    #expect(desk.told.last == .ended(id: own, words: "Answered on your Mac", went: true))
    #expect(await !desk.ask { desk.questions.heard(.yes(id: own, question: $0, false)) } && desk.told.last == .ended(id: own, words: "Your Mac leaves it", went: true))
    #expect(await desk.askWords({ desk.questions.heard(.words(id: own, question: $0, "Shopping")) }) == "Shopping")
    #expect(desk.told.suffix(2) == [.missing(id: own, question: 4, "Which list?"), .ended(id: own, words: "Your Mac goes on", went: true)])
    #expect(await desk.askWords({ _ in desk.questions.reply("Garden") }) == "Garden" && desk.told.last == .ended(id: own, words: "Answered on your Mac", went: true))
}

@Test(.timeLimit(.minutes(1))) @MainActor func theFirstOfTwoAnswersCounts() async {
    let desk = Desk()
    for round in 0..<40 {
        let isPhoneFirst = round.isMultiple(of: 2), isYes = round % 4 < 2
        let agreed = await desk.ask { number in
            let phone = { desk.questions.heard(.yes(id: own, question: number, isPhoneFirst == isYes)) }, mac = { desk.questions.answer(isPhoneFirst != isYes) }
            isPhoneFirst ? phone() : mac()
            isPhoneFirst ? mac() : phone()
        }
        #expect(agreed == isYes)
    }
    // Asked once and closed once, each time.
    #expect(desk.told.count == 80 && desk.told.filter { if case .ended = $0 { true } else { false } }.count == 40)
    #expect(await desk.askWords({ desk.questions.heard(.words(id: own, question: $0, "Shopping")); desk.questions.reply("Garden") }) == "Shopping")
}

/// One yes is for one press. Whatever comes late, or twice, changes nothing.
@Test(.timeLimit(.minutes(1))) @MainActor func aLateYesNeverAnswersTheNextQuestion() async {
    let desk = Desk()
    #expect(await desk.ask { desk.questions.heard(.yes(id: own, question: $0, true)); desk.questions.heard(.yes(id: own, question: $0, true)) })
    let next = Task { await desk.send() }
    await desk.until { desk.questions.waitsForYes }
    let number = desk.questions.number
    desk.questions.heard(.yes(id: own, question: number - 1, true))
    desk.questions.heard(.yes(id: own, question: number + 1, true))
    desk.questions.heard(.yes(id: 7, question: number, true))
    desk.questions.heard(.words(id: own, question: number, "yes"))
    #expect(desk.questions.waitsForYes)
    desk.questions.answer(false)
    #expect(await !next.value)
}

@Test(.timeLimit(.minutes(1))) @MainActor func noAnswerInTimeIsANo() async {
    let desk = Desk(), began = Date.now
    #expect(await !desk.send(within: 0.2))
    #expect(-began.timeIntervalSinceNow >= 0.2 && desk.told.last == .ended(id: own, words: "No answer, so your Mac left it", went: false))
    // Too late, by a moment.
    desk.questions.heard(.yes(id: own, question: desk.questions.number, true))
    #expect(desk.told.count == 2 && !desk.questions.waitsForYes)
    // Words: the same. Asked again, the time starts again.
    let words = Task { await desk.questions.words("Which list?") { desk.questions.leave(after: 0.1); desk.questions.leave(after: 0.3) } }
    try? await Task.sleep(for: .milliseconds(180))
    #expect(desk.questions.waitsForWords)
    #expect(await words.value == nil && desk.told.last == .ended(id: own, words: "No answer, so your Mac left it", went: false))
}

/// "Send" was just said on the Mac, and "stop" still counts for a moment. The time doesn't run out in the middle of that.
@Test(.timeLimit(.minutes(1))) @MainActor func theTimeWaitsForAYesThatIsJustBeingSaid() async {
    let desk = Desk()
    var isSoon = true
    let one = Task { await desk.send(within: 0.05, holds: { isSoon }) }
    try? await Task.sleep(for: .milliseconds(300))
    #expect(desk.questions.waitsForYes)
    // The iPhone may still say no.
    desk.questions.heard(.yes(id: own, question: desk.questions.number, false))
    isSoon = false
    #expect(await !one.value && desk.told.last == .ended(id: own, words: "Your Mac leaves it", went: true))
}

@Test(.timeLimit(.minutes(1))) @MainActor func aTaskFromTheIPhoneKeepsItsNumber() async {
    let desk = Desk()
    desk.questions.task = 3
    #expect(await desk.ask { desk.questions.heard(.yes(id: own, question: $0, true)); desk.questions.heard(.yes(id: 3, question: $0, false)) } == false)
    // How that one goes on is said with its own number, elsewhere.
    #expect(desk.told == [.agree(id: 3, question: 1, title: "Send this to Sam?", message: "Hi", yes: "Send", byHand: false)])
    desk.questions.phoneCame()
    #expect(desk.told.count == 1)
}

@Test(.timeLimit(.minutes(1))) @MainActor func anIPhoneThatComesLaterIsAskedToo() async {
    let desk = Desk()
    desk.questions.phoneCame()
    #expect(desk.told.isEmpty)
    #expect(await desk.ask { _ in desk.questions.phoneCame(); desk.questions.answer(true); desk.questions.phoneCame() })
    #expect(desk.told.count == 3 && desk.told[0] == desk.told[1])
}

@Test(.timeLimit(.minutes(1))) @MainActor func aLockedMacAndAStoppedTaskPressNothing() async {
    let desk = Desk()
    #expect(await !desk.ask { desk.questions.heard(.yes(id: own, question: $0, true), isLocked: true) } && desk.told.last == .ended(id: own, words: "Your Mac is locked, so it left it", went: false))
    #expect(await !desk.ask { _ in desk.questions.stop() } && desk.told.last == .ended(id: own, words: "Your Mac has stopped", went: true))
    #expect(await desk.askWords({ _ in desk.questions.stop() }) == nil)
}

/// Esc twice ends the task that asks. Its question ends with it, and doesn't stay until the time is up.
@Test(.timeLimit(.minutes(1))) @MainActor func aTaskThatIsStoppedNoLongerAsks() async {
    let desk = Desk()
    let one = Task { await desk.send(within: 4) }
    await desk.until { desk.questions.waitsForYes }
    one.cancel()
    #expect(await !one.value && desk.told.last == .ended(id: own, words: "Your Mac has stopped", went: true))
    let words = Task { await desk.questions.words("Which list?") { desk.questions.leave(after: 4) } }
    await desk.until { desk.questions.waitsForWords }
    words.cancel()
    #expect(await words.value == nil && desk.told.last == .ended(id: own, words: "Your Mac has stopped", went: true))
    // One that is asked after the stop ends at once too.
    let late = Task { await desk.send(within: 4) }
    late.cancel()
    #expect(await !late.value && desk.told.last == .ended(id: own, words: "Your Mac has stopped", went: true))
}
