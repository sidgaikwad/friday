import Foundation
import Testing

@testable import FridayCore

@Test func whatYouLikeIsHeardAlongTheWay() {
    for (said, words, about) in [
        ("where can I stay? I don't like hostels", "I don't like hostels", "hostels"), ("where can I stay I don't like hostels", "I don't like hostels", "hostels"), ("I really don’t like early flights, find me another one", "I really don't like early flights", "early flights"),
        ("find me a place to eat, I'm vegetarian", "I'm vegetarian", "diet"), ("I prefer a window seat", "I prefer a window seat", "window seat"), ("I love Italian food so find me something near the hotel", "I love Italian food", "italian food"),
        ("I always fly from Mumbai", "I always fly from Mumbai", "fly from"), ("I hate long layovers.", "I hate long layovers", "long layovers"), ("I prefer to fly in the morning", "I prefer to fly in the morning", "fly in the morning"),
        ("uh I want to go to Paris and I don't eat meat", "I don't eat meat", "meat"),
    ] { #expect(Like.read(in: said) == [Like(words: words, about: about)], "\(said) gave \(Like.read(in: said))") }
}

@Test func whatIsForOthersOrForNowOrUnclearIsLeftAlone() {
    for said in [
        "tell Maya I don't like hostels", "make a note: I love Italian food", "send Maya that I like the park", "play the song I love rock and roll", "translate I don't like fish into French", "write a poem about why I hate Mondays",
        "I don't like this one", "I like it", "I prefer the second one", "I like you", "I'd like a hotel in Paris", "I like Maya", "I prefer Nordwing", "do I like hostels?", "what I like is quiet places", "should I prefer trains?", "I like to know the weather",
        "I prefer Thursday", "I don't like flying tomorrow", "I prefer the 9 30", "I don't like", "I want a hotel", "where can I stay" , "\"I don't like hostels\" in Spanish", "",
    ] { #expect(Like.read(in: said).isEmpty, "\(said) gave \(Like.read(in: said))") }
    // Asked which flight, that is an answer for now.
    #expect(Like.read(in: "I prefer early flights", isAnswer: true).isEmpty && Like.read(in: "a hotel, I don't like hostels", isAnswer: true).count == 1)
}

@Test func afterRememberMoreIsUnderstood() {
    func like(_ said: String) -> String? { if case .like(let like) = Facts.read(said) { like.words } else { nil } }
    for (said, words) in [
        ("remember that I don't like hostels", "I don't like hostels"), ("Hey Friday, please remember I'm allergic to nuts.", "I'm allergic to nuts"), ("remember that I live in Pune", "I live in Pune"), ("remember that I prefer Nordwing", "I prefer Nordwing"),
        ("remember that I always fly from Mumbai", "I always fly from Mumbai"),
    ] { #expect(like(said) == words, "\(said) gave \(String(describing: Facts.read(said)))") }
    for said in ["remember I have to call Mum", "remember I need to buy milk", "remember to call Mum", "remember that I am late today", "forget it", "forget I said that", "forget that"] { #expect(like(said) == nil && !isUnlike(Facts.read(said)), "\(said)") }
    #expect(Facts.read("remember that I use the password hunter") == .secret)
    #expect(isUnlike(Facts.read("forget that I don't like hostels")) && Facts.read("Remember that my sister is called Maya") == .remember(Fact("my sister", "Maya")))
}
private func isUnlike(_ wish: Facts.Wish?) -> Bool { if case .unlike = wish { true } else { false } }

@Test func itIsSaidBackToYou() {
    for (words, told) in [("I don't like hostels", "you don't like hostels"), ("I'm vegetarian", "you're vegetarian"), ("I am allergic to nuts", "you are allergic to nuts"), ("I like my coffee black", "you like your coffee black")] {
        #expect(Like(words: words, about: "x").told == told)
    }
}

@Test func theNewestWordCountsAndThirtyAreKept() throws {
    var facts = Facts()
    let no = try #require(Like.read(in: "I don't like hostels").first), yes = try #require(Like.read(in: "I love hostels").first)
    let first = facts.keep(no), again = facts.keep(no), changed = facts.keep(yes)
    #expect(first && !again && changed && facts.likes == [yes])
    #expect(facts.told == ["You love hostels"])
    for number in 0..<40 { _ = facts.keep(Like(words: "I like \(number)", about: "\(number)")) }
    #expect(facts.likes.count == 30 && facts.likes.last?.about == "39")
    // A file from before.
    let old = try JSONDecoder().decode(Facts.self, from: Data(#"{"list":[{"name":"my wife","thing":"Asha"}]}"#.utf8))
    #expect(old.told == ["Your wife is Asha"] && old.likes.isEmpty)
    #expect(try JSONDecoder().decode(Facts.self, from: JSONEncoder().encode(facts)) == facts)
}

@Test func whatYouLikeGoesAlongAndIsOnlyUsedWhereItFits() {
    let prompt = Router.opening([], likes: [Like(words: "I don't like hostels", about: "hostels")], now: .now, zone: .gmt)
    #expect(prompt.contains("\"I don't like hostels\"") && prompt.contains("don't bring it up"))
    #expect(!Router.opening([], now: .now, zone: .gmt).contains("some other day"))
}

@Test func forgettingReachesTheTalkToo() throws {
    var talk = Talked()
    talk.add([.init(question: "where can I stay? I don't like hostels", answer: "Hotel Lark"), .init(question: "tell my sister", answer: "Sent"), .init(question: "what is near it", answer: "A park")])
    talk.forget(try #require(Facts.read("forget that I don't like hostels")))
    #expect(talk.lately().count == 2)
    talk.forget(.forget(name: "my sister", thing: nil))
    #expect(talk.lately().map(\.question) == ["what is near it"])
    talk.forget(.forgetAll)
    #expect(talk.lately().isEmpty)
}
