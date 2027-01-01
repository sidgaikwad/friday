import Foundation
import Testing
@testable import FridayCore

/// Says these one after another, and then nothing more.
@MainActor private final class Room {
    var heard: [Spoken?], shown: [YesAloud.Moment] = [], waited: [Double] = []
    init(_ heard: [Spoken?]) { self.heard = heard }
    private var work: Task<Bool?, Never>?
    func answer(_ risk: Risk?, first: Spoken? = nil) async -> Bool? {
        let one = YesAloud(risk: risk, moment: 0.05, show: { self.shown.append($0) }, listen: { seconds in
            self.waited.append(seconds)
            if !self.heard.isEmpty { return self.heard.removeFirst() }
            // Nobody says any more, so whoever asks gives up. Not by the clock: a slow computer would lose a yes that way. The short moment after a yes is listened to until its end, as real ears do.
            if seconds > 1 { self.work?.cancel() } else { try? await Task.sleep(for: .seconds(seconds)) }
            return nil
        })
        let work = Task { await one.answer(first: first) }
        self.work = work
        return await work.value
    }
}
private func other(_ words: String) -> Spoken { Spoken(words, isYours: false) }

@Test @MainActor func aSpokenYesSendsAfterAMoment() async {
    let one = Room([Spoken("Send it.")])
    #expect(await one.answer(.send) == true && one.shown == [.listening, .soon])
    let plain = Room([Spoken("Yes.")])
    #expect(await plain.answer(nil) == true && plain.shown == [.listening], "nothing is sent, so there is nothing to wait for")
}

@Test @MainActor func stopStillCountsAfterAYes() async {
    let one = Room([Spoken("Send."), other("Stop!")])
    #expect(await one.answer(.send) == false && one.shown == [.listening, .soon])
    // Something else came: it asks again and doesn't send.
    let unclear = Room([Spoken("Send."), Spoken("Oh, I forgot to write the time in it")])
    #expect(await unclear.answer(.send) == nil && unclear.shown == [.listening, .soon, .listening])
}

/// You hold the key to say "stop". The microphone is the key's then, so the ears come back at once with nothing. That isn't the silence that sends.
@Test @MainActor func aMomentThatCouldNotHearIsNoYes() async {
    let held = Room([Spoken("Send it."), nil, other("No, stop")])
    #expect(await held.answer(.send) == false && held.shown == [.listening, .soon, .listening])
    // If nothing more comes, it is still no yes.
    let gone = Room([Spoken("Send it."), nil])
    #expect(await gone.answer(.send) == nil && gone.shown == [.listening, .soon, .listening])
}

@Test @MainActor func onlyYourVoiceSaysYesButAnybodySaysNo() async {
    let one = Room([other("Yes, send it"), nil, Spoken("Yes, send it")])
    #expect(await one.answer(.send) == true && one.shown == [.listening, .notYou, .soon])
    let stranger = Room([other("Send it")])
    #expect(await stranger.answer(.send) == nil && stranger.shown == [.listening, .notYou])
    #expect(await Room([other("No, don't")]).answer(.send) == false)
}

@Test @MainActor func yourVoiceCantPayDeleteOrSignIn() async {
    for risk in [Risk.pay, .delete, .signIn] {
        let one = Room([Spoken("Yes")])
        #expect(await one.answer(risk, first: Spoken("Yes")) == nil && one.shown == [.byHand] && one.waited.isEmpty)
        #expect(await Room([]).answer(risk, first: Spoken("No")) == false)
    }
    #expect(!Risk.send.needsHand && !Risk.system.needsHand)
}

@Test @MainActor func anythingUnclearIsNeverAYes() async {
    let one = Room([Spoken("Send Maya a card"), Spoken("hmm"), Spoken("yes but later")])
    #expect(await one.answer(.send) == nil && one.shown == [.listening])
}

@Test func aQuestionNamesItsAnswers() {
    func read(_ words: String) -> [String] { let one = NamedAnswers.read(words); return [one.question] + one.choices }
    #expect(read("Which day: Monday or Tuesday?") == ["Which day?", "Monday", "Tuesday"])
    #expect(read("In which app: WhatsApp, Messages, or Mail?") == ["In which app?", "WhatsApp", "Messages", "Mail"])
    #expect(read("Which flight: the 9:40 or the 14:15?") == ["Which flight?", "the 9:40", "the 14:15"])
    #expect(read("कौन सा दिन: सोमवार या मंगलवार?") == ["कौन सा दिन?", "सोमवार", "मंगलवार"])
    // These stay as they are: no answers, too many, or one that a button would cut off.
    for words in ["Where are you flying from?", "At 9:40 or later?", "Do you want tea or coffee?", "Which: a, b, c or d?", "Which one: the small hotel near the station or the big one?", "Which: Monday or Monday?"] { #expect(read(words) == [words]) }
}

@Test func aQuestionFitsOnThePill() {
    func parts(_ risk: Risk?, _ words: String, who: String? = nil, what: String? = nil) -> [String] {
        var one = Question(risk: risk, description: words)
        (one.who, one.what) = (who, what)
        return [one.short, one.detail, one.yes]
    }
    #expect(parts(.send, "May I send? I would press button \"Send\" in \"Maya\". It says: \"Hi\"", who: "Maya", what: "Hi") == ["Send to Maya?", "Hi", "Send"])
    // Two boxes are filled in, so both are shown.
    #expect(parts(.send, "May I send? I would press button \"Send\" in \"Maya\". It says: \"Hi\", \"Bye\"", who: "Maya") == ["Send to Maya?", "\"Hi\", \"Bye\"", "Send"])
    #expect(parts(.delete, "May I delete? I would press button \"Delete\" in \"Notes\"") == ["May I delete?", "I would press button \"Delete\" in \"Notes\"", "Delete"])
    #expect(parts(nil, "A button in Notes has no name. From a picture it looks like \"Save\". May I press it?") == ["May I press it?", "A button in Notes has no name. From a picture it looks like \"Save\".", "Yes"])
    #expect(parts(nil, "Open the door?") == ["Open the door?", "", "Yes"])
}
