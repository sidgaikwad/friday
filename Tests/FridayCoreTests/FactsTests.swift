import Testing

@testable import FridayCore

@Test func whatYouTellFridayIsReadByPlainCode() {
    let all: [(String, Facts.Wish?)] = [
        // Kept.
        ("Remember that my wife is called Asha", .remember(Fact("my wife", "Asha"))),
        ("remember my sister is Maya", .remember(Fact("my sister", "Maya"))),
        ("Hey Friday, please remember that my boss's name is Tom Reed.", .remember(Fact("my boss", "Tom Reed"))),
        ("Can you remember that my usual coffee is oat flat white?", .remember(Fact("my usual coffee", "oat flat white"))),
        ("don’t forget that our dog is named rex", .remember(Fact("our dog", "rex"))),
        ("Remember: my dentist is Dr. Rao", .remember(Fact("my dentist", "Dr. Rao"))),
        ("Remember my kids are Tom and Ana", .remember(Fact("my kids", "Tom and Ana"))),
        ("Remember that my flat is 221B Baker Street", .remember(Fact("my flat", "221B Baker Street"))),
        ("Remember that my email is asha@example.com", .remember(Fact("my email", "asha@example.com"))),
        // A name, or how she is?
        ("remember my wife is asha", .unclear(Fact("my wife", "asha"))),
        ("remember that my wife is sick", .unclear(Fact("my wife", "sick"))),
        // As before.
        ("Remember to call Mum", nil),
        ("Don't forget to text my wife", nil),
        ("remember that I have to change my password", nil),
        ("Remember that my meeting is at 5", nil),
        ("remember my dad is coming tomorrow", nil),
        ("Remember the code review is at 5", nil),
        ("Remember that I left my keys at home", nil),
        ("Remember my wife is called Asha and tell her I'm late", nil),
        ("Remember my wife is called Asha. Open Notes", nil),
        ("remember my wife", nil),
        ("remember that Paris is Lovely", nil),
        ("Tell Maya my sister is Eve", nil),
        ("my sister is Eve", nil),
        // Secrets.
        ("Remember my password is sunshine", .secret),
        ("Remember that my PIN is four seven one one", .secret),
        ("remember the door code is 4711", .secret),
        ("remember my PIN 4711", .secret),
        ("Remember my card is 4111 1111 1111 1111", .secret),
        ("remember my lucky number is forty seven eleven", .secret),
        ("remember my lucky number is double four double seven", .secret),
        ("remember my API key is sk-abc", .secret),
        ("remember my wifi is sunshine", .secret),
        ("remember my login is Asha", .secret),
        ("remember my usual word is hunter2", .secret),
        ("remember my usual word is p$ss", .secret),
        // Asked and forgotten.
        ("What do you know about me?", .list),
        ("Friday, what do you remember about me", .list),
        ("Forget my sister", .forget(name: "my sister", thing: nil)),
        ("please forget what I told you about my usual coffee", .forget(name: "my usual coffee", thing: nil)),
        ("Forget that my sister is Maya", .forget(name: "my sister", thing: "Maya")),
        ("Forget my wife's name", .forget(name: "my wife", thing: nil)),
        ("Forget everything you know about me", .forgetAll),
        ("forget it", nil),
        ("Forget about it", nil),
        ("forget my sister and call Mum", nil),
        ("what do you know about Paris", nil),
        ("", nil),
    ]
    #expect(all.count >= 40)
    for (said, wish) in all { #expect(Facts.read(said) == wish, "\(said)") }
}

@Test func forgetItIsStillNeverMind() {
    for said in ["forget it", "Forget about it", "never mind"] { #expect(WakeWord.isNeverMind(said) && Facts.read(said) == nil, "\(said)") }
}

@Test func atMostAHundredFacts() {
    var facts = Facts()
    let friends = (1...100).map { facts.remember(Fact("my friend \($0)", "Sam")) }, more = facts.remember(Fact("my sister", "Maya"))
    #expect(friends.allSatisfy { $0 } && !more && facts.list.count == 100)
    // The same again is no new one.
    let again = facts.remember(Fact("My friend 1", "sam"))
    #expect(again && facts.list.count == 100)
    let gone = facts.forget(Fact("my friend 1", "Sam")), twice = facts.forget(Fact("my friend 1", "Sam")), room = facts.remember(Fact("my sister", "Maya"))
    #expect(gone && !twice && room && facts.list.count == 100)
}

@Test func twoSistersAreTwoFacts() {
    var facts = Facts()
    for name in ["Maya", "Ana"] { _ = facts.remember(Fact("my sister", name)) }
    #expect(facts.named("My sister").map(\.thing) == ["Maya", "Ana"])
    _ = facts.forget(Fact("my sister", "maya"))
    #expect(facts.named("my sister").map(\.thing) == ["Ana"])
}
