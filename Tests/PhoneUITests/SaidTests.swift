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

@Test func aTimerOrAlarmIsFoundByWhatYouCallIt() {
    func at(_ day: Int, _ hour: Int, _ minute: Int = 0) -> Date { Calendar.current.date(from: DateComponents(year: 2027, month: 1, day: day, hour: hour, minute: minute))! }
    let now = at(4, 20, 55)
    func fits(_ what: String, _ date: Date, _ length: Int? = nil) -> Bool { Said.fits(what, date, length, now: now) }
    #expect(fits("10 minute", at(4, 21, 5), 600) && fits("half an hour", at(4, 21, 20), 1800) && !fits("5 minute", at(4, 21, 5), 600))
    for what in ["7 am", "7", "7 a.m.", "7:00", "seven", "tomorrow", "tomorrow 7 am", "tomorrow at 7"] { #expect(fits(what, at(5, 7)), "\(what)") }
    for what in ["7 pm", "8 am", "7:30", "today"] { #expect(!fits(what, at(5, 7)), "\(what)") }
    #expect(!fits("1", at(4, 22)) && !fits("30", at(5, 6, 30)) && fits("6:30", at(5, 6, 30)) && fits("10 pm", at(4, 22)) && fits("tonight", at(4, 22)) && fits("10 tonight", at(4, 22)))
    #expect(fits("morning", at(5, 7)) && !fits("morning", at(4, 22)) && !fits("gym", at(5, 7)) && !fits("7 in the evening", at(5, 7)))
}
