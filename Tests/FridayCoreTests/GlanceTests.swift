import Foundation
import Testing
@testable import FridayCore

@Test(arguments: [
    "What should I fill here?", "What should I fail here?", "Can you see my screen like screenshot it and see my cursor?", "take a look at the input and tell me what I can fill there",
    "Look at my screen", "hey Friday, look at this page and tell me if it's safe", "What's on my screen?", "Explain this error", "what does this error mean", "Summarize this page",
    "what do I put in this field", "How should I answer this question?", "What am I looking at?", "Read this page", "what can I write in this box?",
]) func youPlainlyAskedHerToLook(said: String) { #expect(Glance.asked(said)) }

/// None of these may send a picture without a question first.
@Test(arguments: [
    "Don't look at my screen", "what's my screen time", "check my screen time", "What can I do here in Pune?", "What should I do there?", "Open Safari", "read my notes", "look at the weather",
    "What should I write to Maya?", "explain this", "how do I fill a tyre", "Look at this page and send it to Maya", "stop looking at my screen", "turn off the screen", "what is a web page?", "make a note about the form",
]) func sheDoesNotLookByHerself(said: String) { #expect(!Glance.asked(said)) }

@Test func theAICanOnlyAskToLook() {
    #expect(Router.read("look") == .look && Router.read(" Look\n") == .look)
    #expect(Router.read("look at that, a rainbow") == .answer("look at that, a rainbow"))
}

@Test func theQuestionGoesWithTheNameOfTheAppAndTheTalk() {
    let sent = Glance.request("What should I fill here?", of: "Google Chrome", before: [.init(question: "hi", answer: "Hi!")])
    #expect(sent.prompt.contains("\"Google Chrome\"") && sent.prompt.contains("\"What should I fill here?\"") && sent.prompt.contains("You answered: \"Hi!\""))
}

@Test func cardNumbersAreFound() {
    // The usual made-up numbers for testing.
    #expect(Glance.hasCardNumber("4242 4242 4242 4242") && Glance.hasCardNumber("Card: 3782-822463-10005 (Amex)"))
    #expect(!Glance.hasCardNumber("4242 4242 4242 4241") && !Glance.hasCardNumber("+91 98200 12345") && !Glance.hasCardNumber("30 December 2026"))
}

/// The looking is what the reminder or the message is about. A picture would go out without a question.
@Test(arguments: [
    "Remind me to check my website tomorrow", "Can you remind me to read this page tonight?", "Make a note to look at this page later", "Tell Maya to check my site", "WhatsApp Maya: what do you see here?",
    "Add check my website to my list",
]) func aWishAboutLookingIsNoLook(said: String) { #expect(!Glance.asked(said)) }

@Test func tellingYouIsStillALook() {
    for said in ["Tell me what's on my screen", "Can you tell me what you can see: look at my screen", "Please read this page"] { #expect(Glance.asked(said), "\(said)") }
}

@Test func aCardNumberIsFoundBesideOtherNumbers() {
    for line in ["4242 4242 4242 4242 12/28", "4242424242424242 123", "No. 7 4242 4242 4242 4242"] { #expect(Glance.hasCardNumber(line), "\(line)") }
    #expect(!Glance.hasCardNumber("+91 98200 12345 and 30 12 2026") && !Glance.hasCardNumber("4242 4242 4242 4241"))
}

@Test(arguments: ["2019 2020 2021 2022 2023 2024 2025 2026", "1200 1350 1400 1500 1600 1700"])
func aRowOfATableIsNoCardNumber(row: String) {
    #expect(!Glance.hasCardNumber(row))
    for card in ["4242 4242 4242 4242 12/28", "5555 5555 5555 4444 12 28 123", "3782 822463 10005 12/28", "2223 0031 2200 3222 123"] { #expect(Glance.hasCardNumber(card), "\(card)") }
}
