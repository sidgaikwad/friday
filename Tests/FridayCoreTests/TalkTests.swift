import Foundation
import Testing

@testable import FridayCore

@Test func smallTalkNeedsNoAI() {
    for said in ["How are you?", "hey Friday, how are you doing today", "Hello", "Hey Friday", "thanks!", "Thank you very much", "What's up?", "what can you do for me"] {
        #expect(SmallTalk.reply(to: said) != nil, "\(said)")
    }
    for said in ["hello in French", "how are you made", "tell Maya hello", "what is a black hole", "help me with my homework", "", "…"] {
        #expect(SmallTalk.reply(to: said) == nil, "\(said)")
    }
}

@Test func theRouterTellsAnswersFromTasks() {
    #expect(Router.read("app \"Music\"") == .app("Music"))
    // Said out loud as an answer once, on 31 December 2026, and then the task was forgotten.
    #expect(Router.read(#"need "Who should get the "hi" on WhatsApp?""#) == .need(#"Who should get the "hi" on WhatsApp?"#))
    #expect(Router.read(#"need "Who gets \"hi\"?""#) == .need(#"Who gets "hi"?"#))
    #expect(Router.read("  need \"In which app?\"\n") == .need("In which app?"))
    #expect(Router.read("Paris is the capital of **France**.") == .answer("Paris is the capital of France."))
    #expect(Router.read("An app \"Music\" is nice.") == .answer("An app \"Music\" is nice."))
    #expect(Router.read("") == .answer("I don't have an answer to that"))
}

@Test func theRouterSendsOnlyYourWordsTheDateAndTheLastMinutes() {
    struct Never: Brain {
        let name = "x"
        func answer(system: String, prompt: String) async throws -> BrainAnswer { BrainAnswer(text: "", tokensIn: 0, tokensOut: 0) }
    }
    let sent = Router(brain: Never()).request("and in \"French\"?", before: [.init(question: "say hello in Spanish", answer: "Hola")], now: Date(timeIntervalSince1970: 0), zone: .gmt)
    #expect(sent.prompt == """
        It is Thursday 1 January 1970, 00:00.

        Earlier in this talk:
        The user said: "say hello in Spanish"
        You answered: "Hola"

        The user said: "and in \\"French\\"?"

        """)
}

@Test func youCanChangeYourMind() {
    for said in ["Never mind.", "cancel", "oh, forget it", "stop please"] { #expect(WakeWord.isNeverMind(said), "\(said)") }
    for said in ["no", "WhatsApp", "tell her to stop", "cancel my meeting"] { #expect(!WakeWord.isNeverMind(said), "\(said)") }
}

@Test func anAnswerWrappedAsCodeIsRead() {
    #expect(Router.read("```\napp \"Music\"\n```") == .app("Music"))
    #expect(Router.read("```text\nneed \"In which app?\"\n```\n") == .need("In which app?"))
    #expect(Router.read("```\nlook\n```") == .look)
}

@Test func areYouThereIsAnswered() {
    for said in ["Are you there?", "Friday, are you there"] { #expect(SmallTalk.reply(to: said) == "Yes, I'm here.", "\(said)") }
}

@Test func anOfferToLookIsNoAnswer() {
    for answer in ["I don't know it. Want me to open it?", "It's on your page. Shall I open your profile?", "I can't look that up. Would you like me to quickly check a website?", "I don’t know. Should I look it up?"] { #expect(Router.onlyOffers(answer), "\(answer)") }
    for answer in ["It is 12 degrees.", "Do you want to open it?", "Want me to explain it?", "You can open your profile.", "He asked: shall I open it? Then he left.", ""] { #expect(!Router.onlyOffers(answer), "\(answer)") }
}

@Test func theAIIsToldToGoAndLook() {
    #expect(Router.instructions.contains("never ask whether to open it") && !Router.instructions.contains("offer to open a website"))
}

@Test func aTripIsAskedAboutBeforeAnythingIsLookedUp() {
    #expect(Router.instructions.contains("Where do you fly from, and on which days?") && Router.instructions.contains("A country alone is no city"))
    // It never goes round in circles.
    let asked = (1...Router.mostQuestions).map { Planner.Exchange(question: "Where to? \($0)", answer: "hm") }
    struct Never: Brain {
        let name = "x"
        func answer(system: String, prompt: String) async throws -> BrainAnswer { BrainAnswer(text: "") }
    }
    #expect(Router(brain: Never()).request("trip", exchanges: asked).prompt.contains("You asked enough"))
    #expect(!Router(brain: Never()).request("trip", exchanges: Array(asked.dropLast())).prompt.contains("You asked enough"))
}
