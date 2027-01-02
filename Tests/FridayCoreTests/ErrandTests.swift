import Foundation
import Testing

@testable import FridayCore

private let trip = """
    site "google.com/travel/flights?q=paris" "Flights to Paris on 3 March"
    ask "Which flight do you want?"
    app "Calendar" "Add an event: Flight to Paris, 3 March 2027 at {2}"
    app "Notes" "Make a note: Paris, 3 to 7 March"
    app "WhatsApp" "Tell Maya: I land in Paris on 3 March, flight {2}"
    """

@Test func aListOfJobsIsRead() throws {
    let errand = try #require(try Errand(reading: "```\n\(trip)\n```"))
    #expect(errand.jobs.map(\.place) == [.site("google.com/travel/flights?q=paris"), .ask, .app("Calendar"), .app("Notes"), .app("WhatsApp")])
    #expect(errand.jobs[2].needs == [2] && errand.jobs[3].needs.isEmpty && errand.apps == ["Calendar", "Notes", "WhatsApp"])
    #expect(errand.lines.map(\.place) == ["Web", "You", "Calendar", "Notes", "WhatsApp"] && errand.lines[2].words == "Add an event: Flight to Paris, 3 March 2027 at …")
}

@Test func whatIsNoListStaysAnAnswer() throws {
    for text in ["The sky is blue.", "app \"Notes\"", "Here is a list:\napp \"Notes\" \"make a note\"", "need \"In which app?\"", ""] { #expect(try Errand(reading: text) == nil, "\(text)") }
    #expect(Router.read("app \"Notes\" \"Make a note: hi\"") == .app("Notes"))
    #expect(Router.read("app \"Notes\"") == .app("Notes") && Router.read("look") == .look)
    guard case .several(let errand) = Router.read(trip) else { Issue.record("not read as a list"); return }
    #expect(errand.jobs.count == 5)
}

@Test func aListThatCantBeFollowedStartsNothing() {
    for (text, why) in [
        ("app \"Notes\" \"a\"\npress button \"Send\"", "line 2"), ("app \"Notes\" \"a {2}\"\nask \"What?\"", "isn't known yet"), ("site \"a.com\" \"b\"\napp \"Notes\" \"{1}\"", "nobody read"),
        ((1...21).map { "app \"Notes\" \"note \($0)\"" }.joined(separator: "\n"), "at most 20"),
    ] {
        guard case .muddled(let words) = Router.read(text) else { Issue.record("\(text) was taken"); continue }
        #expect(words.contains(why), "\(words)")
    }
}

@Test func onlyWishesForSeveralAppsAskTheAI() {
    func app(_ words: String) -> String? {
        let said = Words(words)
        if AppGuide.meant(by: words).app == "Notes" { return "Notes" }
        for (hint, app) in [("whatsapp", "WhatsApp"), ("remind", "Reminders"), ("timer", "Clock"), ("meeting", "Calendar"), ("music", "Music")] where said.hold(hint) { return app }
        return nil
    }
    for said in ["Plan my trip to Paris and remind me to pack", "set a timer for 5 minutes and make a note to call the bank", "Add a meeting at 3, then whatsapp Maya that I'm late", "Open Slack, play music. Remind me at 6 to go home"] {
        #expect(Errand.maybe(said, app: app), "\(said)")
    }
    // One app each, and no detour over the AI.
    for said in ["remind me to buy milk and eggs", "make a note: call mum and remind Dad", "whatsapp Maya: I'm late, and tell Tom", "set a timer for 5 minutes", "whatsapp Maya \"I'm late, then remind me\"", "make a note to buy milk and bread", "why is the sky blue and the grass green"] {
        #expect(!Errand.maybe(said, app: app), "\(said)")
    }
}

@Test func jobsRunInOrderAndCarryWhatWasSaid() async throws {
    let errand = try #require(try Errand(reading: trip))
    var got: [String] = [], shown: [[Errand.Line]] = []
    let lines = await errand.run { shown.append($0) } one: { number, job in
        got.append(job.words)
        return job.place == .ask ? .got("the 9:40\none {4}") : .done("Proof \(number)")
    }
    #expect(got[2] == "Add an event: Flight to Paris, 3 March 2027 at the 9:40 one 4" && got[4].hasSuffix("flight the 9:40 one 4"))
    #expect(lines.allSatisfy { $0.state == .done } && lines[1].proof?.hasPrefix("You said") == true && lines[2].words == got[2])
    #expect(shown.first?.allSatisfy { $0.state == .waiting } == true && shown.contains { $0[2].state == .going && $0[3].state == .waiting })
    #expect(Errand.ending(lines) == ("All 5 steps are done", true))
}

@Test func oneThatFailsTakesOnlyThoseThatNeedIt() async throws {
    let errand = try #require(try Errand(reading: trip))
    let lines = await errand.run { _ in } one: { _, job in job.place == .ask ? .left("No answer") : .done("ok") }
    #expect(lines.map(\.state) == [.done, .left, .left, .done, .left] && lines[2].proof == "It needs step 2")
    #expect(Errand.ending(lines) == ("2 of 5 steps are done. I left out 3", false))
    let other = await errand.run { _ in } one: { number, job in
        if number == 4 { throw ErrandRefused(description: "I couldn't find the box.") }
        return .got("9:40")
    }
    #expect(other.map(\.state) == [.done, .done, .done, .failed, .done])
    #expect(Errand.ending(other).words == "4 of 5 steps are done. In Notes, make a note: Paris, 3 to 7 March didn't work: I couldn't find the box")
}

@Test func aNoToTheMessageIsNoFailure() async throws {
    let errand = try #require(try Errand(reading: trip))
    let lines = await errand.run { _ in } one: { number, _ in number == 5 ? .left("You said no") : .got("9:40") }
    let end = Errand.ending(lines)
    #expect(end.went && end.words == "4 of 5 steps are done. I left out one: Tell Maya: I land in Paris on 3 March, flight 9:40")
}

@Test func stopEndsTheWholeList() async throws {
    let errand = try #require(try Errand(reading: trip))
    let work = Task {
        await errand.run { _ in } one: { number, _ in
            if number == 3 { withUnsafeCurrentTask { $0?.cancel() } }
            return .got("9:40")
        }
    }
    let lines = await work.value
    // The one that was going had already ended.
    #expect(lines.map(\.state) == [.done, .done, .done, .left, .left] && lines[4].proof == "Stopped" && !Errand.ending(lines).went)
}

@Test func theSameWordsNeedNoAI() throws {
    let morning = Errand([.init(.app("Music"), "Play my focus playlist"), .init(.app("Clock"), "Set a timer for 25 minutes")])
    var known = Errands()
    let isKept = known.learn("Start my work day", morning)
    #expect(isKept && known.find("hey Friday, start my work day!") == morning && known.find("start my day") == nil)
    // These mean something else the next time.
    let others = [known.learn("plan tomorrow", morning), known.learn("tell her I'm late and open Slack", morning), known.learn("plan the party", Errand([.init(.app("Calendar"), "Add an event: Party, 3 March 2027")]))]
    #expect(others == [false, false, false])
    let again = known.learn("Hey Friday start my work day", Errand([morning.jobs[0]]))
    #expect(again && known.list.count == 1)
}

@Test func aLineHasAShortNameAndItsDetails() {
    func parts(_ place: String, _ words: String) -> [String?] { let line = Errand.Line(id: 1, place: place, words: words); return [line.title, line.detail] }
    #expect(parts("Calendar", "Add an event: Flight to Rome, 5 May 2027 at 09:40") == ["Flight to Rome", "5 May 2027 at 09:40"])
    #expect(parts("Reminders", "Pack for Paris, 2 Mar at 18:00") == ["Pack for Paris", "2 Mar at 18:00"])
    #expect(parts("WhatsApp", "Tell Nora: I'm flying, and you?") == ["To Nora", "I'm flying, and you?"])
    #expect(parts("WhatsApp", "Send it") == ["Send it", nil])
    #expect(parts("You", "Which flight, and when?") == ["Which flight, and when?", nil])
    // A colon in the middle of a time or a title cuts nothing off.
    #expect(parts("Notes", "Paris: what to see") == ["Paris: what to see", nil] && parts("Alarm", "06:40") == ["06:40", nil])
}

@Test func whatYouMustFinishIsNotCountedAsDone() {
    var lines = (1...3).map { Errand.Line(id: $0, place: "Notes", words: "x", state: .done) }
    #expect(Errand.count(lines) == "All 3 done")
    lines[2].yours = "You press send"
    #expect(Errand.count(lines) == "2 of 3 done, 1 for you" && lines[2].isYours)
    lines[1].state = .failed
    #expect(Errand.count(lines) == "1 of 3 done, 1 for you")
}

@Test func namingTheAppFirstIsOneTask() {
    func app(_ words: String) -> String? { AppName.named(in: words, among: ["Reminders", "Notes", "Calendar", "Music", "WhatsApp", "Slack", "Safari", "Friday"]) }
    for said in ["in Reminders, add buy bread", "In my Notes app, write down the address.", "Please, in Calendar, add lunch at noon", "in Reminders, add milk and eggs"] { #expect(!Errand.maybe(said, app: app), "\(said)") }
    for said in ["in Reminders, add buy bread and in Calendar, add lunch", "in Reminders, add buy bread, then text Maya", "open Music, text Maya", "in WhatsApp tell Maya hi and in Slack tell Ben bye", "in Notes write hello and open Safari", "On Friday, remind me to call Maya"] { #expect(Errand.maybe(said, app: app), "\(said)") }
}

@Test func aListOfOneIsNoList() {
    #expect(Router.read("look \"What does this cost?\"") == .look)
    #expect(Router.read("site \"github.com\" \"The website GitHub\"") == .site("github.com"))
    #expect(Router.read("ask \"Which day?\"") == .need("Which day?"))
}

// MARK: The answer at the end

/// How a list ends for these words. `come`: what comes of each job.
private func end(_ said: String, _ list: String, _ come: [Errand.Came]) async throws -> (words: String, went: Bool, found: Bool) {
    let errand = try #require(try Errand(reading: list))
    return errand.ending(await errand.run { _ in } one: { number, _ in come[number - 1] }, for: said)
}
private let handle = "site \"chirp.example\" \"Your profile\"\nlook \"Which handle is on the profile?\"", asksForIt = "Open my profile and tell me my handle"

@Test func aQuestionEndsWithItsAnswer() async throws {
    #expect(try await end(asksForIt, handle, [.done("chirp.example is open"), .got("It is @quiet_otter.")]) == ("It is @quiet_otter.", true, true))
    // No question, but a look that no later line needs was made for you.
    #expect(try await end("Search me my profile", handle, [.done("open"), .got("It is @quiet_otter.")]) == ("It is @quiet_otter.", true, true))
    #expect(try await end("Search me my profile", handle, [.done("open"), .left("You said no")]).went)
    #expect(try await end("Put my handle in a note", handle + "\napp \"Notes\" \"Make a note: {2}\"", [.done("open"), .got("It is @quiet_otter."), .done("Made it.")]) == ("All 3 steps are done", true, false))
}

@Test func onlyWhatNoLaterLineUsedIsTheAnswer() async throws {
    let flights = "site \"a.example\" \"Flights\"\nlook \"Which is the cheapest?\"\nsite \"b.example\" \"Hotels\"\nlook \"Which hotel is near where flight {2} lands?\""
    let come: [Errand.Came] = [.done("open"), .got("The 9:40"), .done("open"), .got("Hotel Lark is the nearest.")]
    #expect(try await end("Which hotel is nearest to where the cheapest flight lands?", flights, come).words == "Hotel Lark is the nearest.")
    // Two questions, two answers.
    let both = flights.replacing(" {2}", with: "")
    #expect(try await end("What is the cheapest flight, and what is the nearest hotel?", both, [.done("open"), .got("The 9:40."), .done("open"), .got("Hotel Lark.")]).words == "The 9:40. Hotel Lark.")
    // It went into a note, and you still want to hear it.
    let noted = "site \"a.example\" \"Flights\"\nlook \"Which is the cheapest?\"\napp \"Notes\" \"Make a note: {2}\""
    #expect(try await end("Tell me the cheapest flight and note it", noted, [.done("open"), .got("The 9:40"), .done("Made a new note.")]) == ("The 9:40", true, true))
}

@Test func aSumIsAnAnswerToo() async throws {
    let list = "app \"Calculator\" \"12 times 3\"\napp \"Reminders\" \"Add a reminder: Buy paint\""
    #expect(try await end("What is 12 times 3? And remind me to buy paint", list, [.done("12 times 3 is 36."), .done("Added it.")]).words == "12 times 3 is 36.")
}

@Test func whatFailedIsNamedAfterTheAnswer() async throws {
    let list = handle + "\napp \"Notes\" \"Make a note: {2}\""
    let one = try await end("What is my handle? Note it", list, [.done("open"), .got("It is @quiet_otter"), .failed("I couldn't find the box")])
    #expect(one == ("It is @quiet_otter. In Notes, make a note: It is @quiet_otter didn't work: I couldn't find the box.", false, true))
    let two = try await end("What is my handle? Note it", list, [.done("open"), .got("It is @quiet_otter."), .left("You said no")])
    #expect(two == ("It is @quiet_otter. I left out one: Make a note: It is @quiet_otter.", true, true))
}

@Test func withoutAnAnswerItSaysSo() async throws {
    #expect(try await end(asksForIt, handle, [.done("chirp.example is open"), .left("You said no")]) == ("I didn't look, so I don't have the answer. chirp.example is open", false, false))
    #expect(try await end(asksForIt, handle, [.done("chirp.example is open"), .failed("That window is gone")]) == ("I didn't find the answer: That window is gone. chirp.example is open", false, false))
    let two = "app \"Clock\" \"Set a timer\"\napp \"Notes\" \"Make a note: x\""
    #expect(try await end("Set a timer, make a note and tell me when the shop opens", two, [.done("ok"), .done("ok")]) == ("I didn't find the answer. All 2 steps are done", false, false))
    // "Pick the best" asks for no answer by itself.
    #expect(try await end("Pick the best playlist and set a timer", two, [.done("ok"), .done("ok")]) == ("All 2 steps are done", true, false))
}

@Test func aPageForAQuestionIsRead() throws {
    #expect(Errand(site: "chirp.example/me", for: "What's my {2} handle?").jobs == [.init(.site("chirp.example/me"), "Open chirp.example"), .init(.look, "What's my 2 handle?")])
    #expect(Errand(site: "chirp.example", for: "Open Chirp").jobs.count == 1)
    let trip = try #require(try Errand(reading: "ask \"Which day?\"\nsite \"a.example\" \"Flights on {1}\"\nsite \"b.example\" \"Hotels\"\napp \"Notes\" \"Trip on {1}\"\napp \"Notes\" \"It says {4}\""))
    let read = trip.reading(for: "Find the cheapest flight, and what hotels are there? Note it")
    #expect(read.jobs.map(\.place) == [.ask, .site("a.example"), .look, .site("b.example"), .look, .app("Notes"), .app("Notes")])
    #expect(read.jobs[2].words == "Flights on {1}, to answer: Find the cheapest flight, and what hotels are there? Note it" && read.jobs[5].words == "Trip on {1}" && read.jobs[6].words == "It says {6}")
    // You choose from this page yourself, and here the AI looks already.
    for (said, list) in [("What flights are there?", "site \"a.example\" \"Flights\"\nask \"Which one?\""), (asksForIt, handle), ("Open both", "site \"a.example\" \"A\"\nsite \"b.example\" \"B\"")] {
        let errand = try #require(try Errand(reading: list))
        #expect(errand.reading(for: said) == errand)
    }
}

@Test func whichNoteYouMeanIsReadByPlainCode() {
    for (said, name) in [
        ("Open the note called garden jobs", "garden jobs"), ("open my garden note", "garden"), ("Open the note \"Trip\" in Notes", "Trip"), ("Friday, please open the packing list note in my Notes app.", "packing list"), ("Show me the note about bees", "bees"),
    ] { #expect(NoteName.asked(said) == name, "\(said)") }
    for said in ["Open Notes", "open a new note", "Open my last note", "Make a note called bees", "Open the garden note and read it", "open note", "Delete the garden note"] { #expect(NoteName.asked(said) == nil, "\(said)") }
    #expect(NoteName.find("trip", among: ["Trip", "Trip to Oslo"]).place == 0)
    let (none, why) = NoteName.find("garden", among: ["Garden jobs", "Garden tools", "Diary"])
    #expect(none == nil && !why.contains("jobs") && NoteName.find("bees", among: ["Diary"]).why == "I don't see a note called bees in the list")
}
