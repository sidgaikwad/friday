import Testing

@testable import FridayCore

@Test func heyFridayIsHeard() {
    #expect(WakeWord.request(in: "Hey Friday, tell Maya I'll be late.") == "Tell Maya I'll be late")
    #expect(WakeWord.request(in: "Hello, Friday. What's 5 times 3?") == "What's 5 times 3")
    #expect(WakeWord.request(in: "Hey Friday") == "")
}

@Test func theDayFridayIsIgnored() {
    for words in [
        "See you on Friday", "Friday works for me", "Hello, Friday is fine", "Hi, Friday works", "I said hey Friday to it", "Is it Friday?", "Hey, Friday morning?",
        "Next Friday we fly", "Hello there", "",
    ] { #expect(WakeWord.request(in: words) == nil, "\(words)") }
}

@Test func onlyAClearYesIsAYes() {
    for words in ["Yes.", "yes please", "Yeah, send it", "Sure", "Haan", "Okay, go ahead"] { #expect(WakeWord.answer(in: words) == true, "\(words)") }
    for words in ["No.", "Don't send it", "Wait, stop", "nahi", "yes, no, cancel"] { #expect(WakeWord.answer(in: words) == false, "\(words)") }
    for words in ["", "Yes I saw him at the shop today", "Send Maya a card", "hmm", "yes but later"] { #expect(WakeWord.answer(in: words) == nil, "\(words)") }
}

@Test func anAnswerIsTakenAsYouSayIt() {
    #expect(WakeWord.reply(in: "From Mumbai.") == "From Mumbai.")
    #expect(WakeWord.reply(in: "Hey Friday, from Mumbai") == "From Mumbai")
    // Asked for a day, this is one.
    for words in ["Friday.", "Friday evening", "On Friday", "Yes", "No, only one way", "Two please"] { #expect(WakeWord.reply(in: words) == words, "\(words)") }
    // The answer itself comes next.
    for words in ["", "Hey Friday", "Answer", "Yes, answer.", "I'll answer", "Um", "Wait", "Let me think"] { #expect(WakeWord.reply(in: words) == nil, "\(words)") }
}

@Test func itsNameAloneAndOtherGreetingsCountToo() {
    #expect(WakeWord.request(in: "Friday, open GitHub in Chrome.") == "Open GitHub in Chrome")
    #expect(WakeWord.request(in: "Friday open Mail") == "Open Mail")
    #expect(WakeWord.request(in: "Yo, what's up Friday, play some music") == "Play some music")
    #expect(WakeWord.request(in: "Friday, can you make a note") == "Can you make a note")
    #expect(WakeWord.request(in: "Friday.") == "")
    for words in ["Friday call with Sam", "Friday can work", "Friday, I think", "so Friday then", "Friday evening is better", "Fridays are nice", "We open Friday"] { #expect(WakeWord.request(in: words) == nil, "\(words)") }
}

@Test func aCorrectionIsHeardWithoutTheName() {
    #expect(WakeWord.correction(in: "No, that's wrong, open the second one.") == "Open the second one")
    #expect(WakeWord.correction(in: "Open YouTube instead") == "Open YouTube")
    #expect(WakeWord.correction(in: "No, the second one") == "The second one")
    #expect(WakeWord.correction(in: "I meant Maya Patel") == "Maya Patel")
    #expect(WakeWord.correction(in: "Wait, no, send it to Sam") == "Send it to Sam")
    for words in ["No I don't think so", "Open the window please", "Stop", "No", "that one is nice", "", "I went home instead", "Actually it was fine"] { #expect(WakeWord.correction(in: words) == nil, "\(words)") }
}

@Test func thanksEndsTheTalk() {
    for words in ["Thanks", "Okay, thank you so much.", "No, thanks", "That's all", "never mind", "Great"] { #expect(WakeWord.isEnough(words), "\(words)") }
    for words in ["and tomorrow?", "Yes, open it", "thank Maya for me", "no, the other one"] { #expect(!WakeWord.isEnough(words), "\(words)") }
}

@Test func itsNameMustSoundLikeItsName() {
    for heard in ["Hey Friday", "friday open WhatsApp", "Hey fry day set a timer", "Hey Frida", "Hey Fridays", "hey freeday"] { #expect(WakeWord.isNamed(in: heard), "\(heard)") }
    for heard in ["", "today", "Monday morning", "hey", "holiday", "find a way", "hey there", "ready", "birthday", "yesterday", "I'll be there right away", "fire", "Hey Brody", "every day"] { #expect(!WakeWord.isNamed(in: heard), "\(heard)") }
}

@Test func aQuestionAfterItsNameIsHeard() {
    #expect(WakeWord.request(in: "Hey Friday, is it raining?") == "Is it raining")
    #expect(WakeWord.request(in: "Hey Friday, will you open Mail") == "Will you open Mail")
    #expect(WakeWord.request(in: "Hey Friday, should I take an umbrella?") == "Should I take an umbrella")
    #expect(WakeWord.request(in: "Okay Friday. The second one.") == "The second one")
    for words in ["Hello, Friday is fine", "Hey, Friday morning?", "Hello, Friday, or Saturday?", "Friday, is that okay?", "Hi, Friday will work"] { #expect(WakeWord.request(in: words) == nil, "\(words)") }
}

@Test func aNoWithACurlyApostropheIsANo() {
    for words in ["Don’t", "Don’t send it", "Yes, don’t"] { #expect(WakeWord.answer(in: words) == false, "\(words)") }
}

@Test func stopIsHeardHoweverOftenYouSayIt() {
    for words in ["Stop! Stop!", "Stop it.", "stop that", "Friday, stop now", "Cancel, cancel!"] { #expect(WakeWord.isNeverMind(words), "\(words)") }
    for words in ["tell her to stop it", "stop the music", "stop now and then"] { #expect(!WakeWord.isNeverMind(words), "\(words)") }
    #expect(WakeWord.answer(in: "No, no, no, stop, stop, stop!") == false)
}
