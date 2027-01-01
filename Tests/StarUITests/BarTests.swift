import Foundation
import Testing

@testable import StarUI

@MainActor private func after(_ seconds: Double, _ states: BarState..., each: Double = 1, calm: Bool = false) -> BarModel {
    let model = BarModel()
    model.calm = calm
    for state in states.dropLast() {
        model.show(state)
        for _ in 0..<Int(each * 60) { model.step(1 / 60) }
    }
    model.show(states.last!)
    for _ in 0..<Int(seconds * 60) { model.step(1 / 60) }
    return model
}

@Test func aGlideArrivesAndNeverOvershoots() {
    var glide = Glide(0)
    glide.target = 100
    for _ in 0..<90 {
        glide.step(1 / 60)
        #expect(glide.value <= 100)
    }
    #expect(glide.value == 100)
}

@Test func slowAndFastScreensAgree() {
    var slow = Glide(0), fast = Glide(0)
    slow.target = 10
    fast.target = 10
    for _ in 0..<6 { slow.step(1 / 30) }
    for _ in 0..<24 { fast.step(1 / 120) }
    #expect(abs(slow.value - fast.value) < 0.0001)
}

@Test func aNewTargetHalfwayDoesNotJump() {
    var glide = Glide(0)
    glide.target = 100
    for _ in 0..<8 { glide.step(1 / 60) }
    let before = (glide.value, glide.speed)
    glide.target = 0
    #expect(glide.value == before.0 && glide.speed == before.1)
    glide.step(1 / 60)
    #expect(abs(glide.value - before.0) < 20)
}

@Test @MainActor func nothingIsLeftOnTheScreenAtRest() {
    #expect(BarModel().isGone)
    #expect(!after(0.5, .listening("")).isGone)
    let model = after(1, .done("Sent to Maya"), .hidden)
    #expect(model.isGone)
    #expect(model.lines.isEmpty)
}

@Test @MainActor func wordsFitInTheBar() {
    let words = "Opening Maya's chat"
    let model = after(1, .working(words, proven: 1, of: 4))
    #expect(model.size.width >= BarModel.words + BarModel.measure(words) + 24)
    let long = after(1, .listening(String(repeating: "and then ", count: 40)))
    #expect(long.size.width < 480, "a long sentence doesn't run off the space it has")
}

@Test @MainActor func aLongLineKeepsWhatMatters() {
    // Of what you say, the newest words. Of what Friday does, the app's name in front.
    #expect(after(1, .listening("and then this")).lines.last?.isYours == true)
    #expect(after(1, .working("Calendar: Hotel check-in, 3 March at 15:00", proven: 1, of: 9)).lines.last?.isYours == false)
}

@Test @MainActor func aListShowsTheAppAndItsStars() {
    let state = BarState.working("Calendar: Hotel check-in", proven: 1, of: 9)
    func bar(stars: Bool) -> BarModel {
        let model = BarModel()
        model.showsStars = stars
        model.show(state, trail: Trail([.done, .going] + Array(repeating: .waiting, count: 7), place: "Calendar"))
        for _ in 0..<90 { model.step(1 / 60) }
        return model
    }
    let model = bar(stars: true)
    // The app is a picture, so its name isn't written too.
    #expect(model.lines.last?.words == "Hotel check-in" && model.lines.last?.place == "Calendar" && model.stars.value > 0.95)
    #expect(model.size.width > bar(stars: false).size.width + 80 && model.size.width < 420)
    // Without a list it is what it always was.
    #expect(after(1, state).lines.last?.words == "Calendar: Hotel check-in" && after(1, state).stars.value == 0)
    // On the Lock Screen it is only stars.
    #expect(model.trail?.bare == Trail([.done, .going] + Array(repeating: .waiting, count: 7)))
}

@Test @MainActor func aLongAnswerIsShownWhole() {
    let answer = "A black hole is a place where gravity is so strong that nothing gets out, not even light. Most form when a very big star runs out of fuel and falls in on itself."
    let model = after(1, .thinking("what is a black hole"), .done(answer))
    #expect(model.isPage && model.lines.last?.isPage == true)
    #expect(model.size.height > 60 && model.size.height <= 170, "it fits in the space it has")
    #expect(!after(1, .done("Sent to Maya")).isPage)
    #expect(after(1, .listening("")).size.height < after(1, .thinking("hi")).size.height, "without words it is only a small star")
}

@Test @MainActor func aQuestionShowsWhenItIsYourTurn() {
    let asks = BarState.needing("Where are you flying from?", isListening: false), listens = BarState.needing("Where are you flying from?", isListening: true)
    let model = after(1, .thinking("Plan my vacation"), asks)
    #expect(model.light == .amber && model.note.value < 0.01 && model.card.value < 0.01, "it is still asking, and there are no buttons")
    #expect(asks.canStop && !asks.isAsking)
    let height = model.size.height
    model.show(listens)
    for _ in 0..<60 { model.step(1 / 60) }
    #expect(model.light == .ice && model.note.value > 0.99 && model.size.height > height)
    #expect(model.lines.count == 1, "the words stay where they are")
    let quiet = model.energy.value
    model.voice = 0.8
    for _ in 0..<60 { model.step(1 / 60) }
    #expect(model.energy.value > quiet, "the star moves with your voice")
    let long = after(1, .needing("Which of the two airports in Paris do you want to fly to, and is it fine if you have to change planes on the way?", isListening: true))
    #expect(long.size.width < 340 && long.size.height > model.size.height && long.size.height <= 170)
}

@Test @MainActor func spokenWordsAreAddedToTheSameLine() {
    let model = after(0.1, .listening("tell"), .listening("tell Maya"), .thinking("tell Maya"))
    #expect(model.lines.count == 1)
    #expect(model.lines.first?.heard.count == 2)
    model.show(.working("Opening", proven: 0, of: 2))
    #expect(model.lines.count == 2, "the old line leaves while the new one comes")
}

@Test @MainActor func aCorrectedWordReplacesTheLine() {
    let model = after(0.5, .listening("tell mayor"), .listening("tell Maya"))
    #expect(model.lines.map(\.words) == ["tell Maya"])
}

@Test @MainActor func onlyProvenStepsLightTheEdge() {
    #expect(after(3, .working("Typing", proven: 2, of: 4)).proven.value == 0.5)
    #expect(after(3, .thinking("hi")).proven.value == 0)
    #expect(after(3, .working("Typing", proven: 1, of: 4), .stopped("Stopped")).edge.value == 0)
}

@Test @MainActor func theStarGoesOutInTheColourItHad() {
    #expect(after(0.1, .stopped("Stopped"), .hidden).light == .coral)
    #expect(after(1, .stopped("Stopped"), .hidden, .listening("")).light == .ice)
}

@Test @MainActor func withReduceMotionNothingMoves() {
    let ask = Ask("Send?", message: "hi", yes: "Send", sends: true), plan = AskPlan(ask)
    let model = after(0, .asking(ask), calm: true)
    #expect(model.size.width == plan.width && model.size.height == plan.height)
    let thinking = after(3, .thinking("hi"), calm: true)
    #expect(thinking.turn.value == 0)
}

@Test @MainActor func aShortQuestionStaysLean() {
    for ask in [Ask("Move dinner to 8 pm?", ears: .open), Ask("Which day?", choices: ["Monday", "Tuesday"], place: "Calendar", ears: .open), Ask("Send to Maya?", message: "Hi", yes: "Send", sends: true, place: "WhatsApp")] {
        let plan = AskPlan(ask)
        #expect(plan.isRow && plan.height <= 50 && plan.width <= AskPlan.widest, "\(ask.title): \(plan.width) × \(plan.height)")
    }
}

@Test @MainActor func everythingToAgreeToIsShown() {
    let long = "I land in Paris on 3 March at 11:55 with Air France and stay until the 7th. Can you pick me up, or shall I take the train to your place? I bring the coffee you asked for, and the book about the sea that you left here last summer."
    for ears in [Ask.Ears.off, .open, .notYou] {
        let plan = AskPlan(Ask("Send to Maya?", message: long, yes: "Send", sends: true, place: "WhatsApp", ears: ears, onlyYou: true))
        #expect(!plan.isRow && plan.texts[0].words == long && plan.texts[0].height >= BarModel.high(long, size: AskPlan.small, width: plan.textWidth))
        #expect((plan.hint == nil) == (ears == .off) && plan.height < 210 && plan.width <= AskPlan.widest)
    }
    // With a very long word nothing leaves the pill either.
    #expect(AskPlan(Ask("Send to " + String(repeating: "Maximilian ", count: 9) + "?", yes: "Send", sends: true)).width <= AskPlan.widest)
}

@Test func theHintSaysWhatCounts() {
    #expect(Ask("Send to Maya?", yes: "Send", sends: true, ears: .open).hint == "Say \u{201C}send\u{201D} or \u{201C}no\u{201D}")
    #expect(Ask("Send to Maya?", yes: "Send", sends: true, ears: .open, onlyYou: true).hint == "Say \u{201C}yes, send it\u{201D} or \u{201C}no\u{201D}")
    #expect(Ask("Pay?", yes: "Pay", ears: .byHand).hint == "Your voice can't do this one")
    #expect(Ask("Pay?", yes: "Pay").hint == nil, "it doesn't listen, so it doesn't say that it does")
    #expect(Ask("Send to Maya?", yes: "Send", sends: true, ears: .soon).line == "Sending")
}

@Test @MainActor func theNextAppBringsItsOwnPicture() {
    let model = BarModel()
    for place in ["Calendar", "Notes"] {
        model.show(.working("\(place): Going on", proven: 0, of: 2), trail: Trail([.going, .waiting], place: place))
        for _ in 0..<60 { model.step(1 / 60) }
    }
    #expect(model.lines.map(\.place) == ["Notes"], "the words are the same, but the app isn't")
}

@Test @MainActor func anAnswerWithShortLinesIsShownWhole() {
    let model = after(1, .thinking("what do I need for tea"), .done("Water\nTea leaves\nMilk"))
    #expect(model.isPage && model.size.height >= 3 * 15, "one line would show only the first")
}

@Test @MainActor func aLongQuestionWithButtonsIsShownWhole() {
    let long = "Which of the two airports in Paris do you want to fly to, and is it fine if you have to change planes on the way?"
    for place in [nil, "Web"] {
        func plan(_ title: String) -> AskPlan { AskPlan(Ask(title, message: "Press Answer and say it, or type it in the menu bar", yes: "Answer", place: place)) }
        let one = plan("Which airport in Paris do you want to fly to?"), whole = plan(long)
        #expect(!one.isRow && whole.height >= one.height + 15 && whole.width <= AskPlan.widest, "\(whole.height) is as high as one line: \(one.height)")
    }
}

import Foundation
import SwiftUI
import Testing

@Test @MainActor func everyAnswerToPickIsInThePill() {
    for ears in [Ask.Ears.off, .open] {
        let ask = Ask("Which airport?", choices: ["Charles de Gaulle", "Frankfurt am Main", "Amsterdam Schiphol"], place: "Web", ears: ears), plan = AskPlan(ask)
        #expect(AskPlan.controls(ask) + 2 * AskPlan.end <= plan.width && plan.width < BarView<EmptyView>.space.width, "\(ears): \(AskPlan.controls(ask)) in \(plan.width)")
    }
}
