import Foundation
import Testing
@testable import PhoneUI

@Test func lengthsAndDaysSoundRight() {
    #expect(Said.length(600) == "10 minutes" && Said.length(5400) == "1 hour and 30 minutes" && Said.length(61) == "1 minute and 1 second")
    let now = Calendar.current.date(from: DateComponents(year: 2026, month: 12, day: 30, hour: 10))!
    func after(_ days: Int) -> Date { Calendar.current.date(byAdding: .day, value: days, to: now)! }
    #expect(Said.when(after(0), now: now).hasPrefix("today at") && Said.when(after(1), now: now).hasPrefix("tomorrow at") && Said.when(after(3), now: now).hasPrefix("on Saturday at") && Said.when(after(20), now: now).contains("January"))
    #expect(!Said.days(now, 1).contains("to") && Said.days(now, 5).hasPrefix("from ") && Said.days(now, 5).contains("January"))
}

@Test func anAgendaIsASentence() {
    let day = Calendar.current.date(from: DateComponents(year: 2026, month: 12, day: 30, hour: 16))!
    #expect(Said.agenda([], .tomorrow) == "Nothing in your calendar tomorrow.")
    let two = Said.agenda([("Dentist", day, false), ("Holiday", day, true)], .today)
    #expect(two.hasPrefix("Today: Dentist at ") && two.hasSuffix(" and Holiday all day."))
    #expect(Said.agenda(Array(repeating: ("A", day, true), count: 9), .today).hasSuffix(", and 3 more."))
}

@Test @MainActor func aVoiceIsReadWithItsModel() {
    #expect(PhoneVoices.read("supertonic:F1")?.voice == "F1" && PhoneVoices.read("kokoro:af_heart")?.model == .kokoro)
    #expect(PhoneVoices.read("") == nil && PhoneVoices.read("com.apple.voice.compact.en-IN.Rishi") == nil && PhoneVoices.read("phonon:nobody") == nil)
}

@Test @MainActor func withoutANumberForSamNobodyElseIsCalled() {
    let other: Hands.Person = ("Samantha", false, "+1 2")
    #expect(Hands.meant([("Sam", true, nil), other]) == nil)
    #expect(Hands.meant([other])?.name == "Samantha" && Hands.meant([("Sam", true, "+1 1"), other])?.number == "+1 1")
    #expect(Hands.meant([("Sam", true, "+1 1"), ("Sam", true, "+1 3")]) == nil && Hands.meant([("Sam", true, "+1 1"), ("Sam", true, nil)])?.number == "+1 1")
}
