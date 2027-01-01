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
    let two = Said.agenda([("Dentist", day, false, nil), ("Holiday", day, true, nil)], .today)
    #expect(two.hasPrefix("Today: Dentist at ") && two.hasSuffix(" and Holiday all day."))
    #expect(Said.agenda(Array(repeating: ("A", day, true, nil), count: 9), .today).hasSuffix(", and 3 more."))
}

@Test @MainActor func aVoiceIsReadWithItsModel() {
    #expect(PhoneVoices.read("supertonic:F1")?.voice == "F1" && PhoneVoices.read("kokoro:af_heart")?.model == .kokoro)
    #expect(PhoneVoices.read("") == nil && PhoneVoices.read("com.apple.voice.compact.en-IN.Rishi") == nil && PhoneVoices.read("phonon:nobody") == nil)
}

@Test func whatBeganTheDayBeforeIsSaidRight() {
    let day = Calendar.current.date(from: DateComponents(year: 2027, month: 1, day: 5))!
    func seen(_ from: Double, _ to: Double, _ isAllDay: Bool = false) -> Said.Seen { Said.seen("It", day.addingTimeInterval(from * 3600), day.addingTimeInterval(to * 3600), isAllDay, from: day) }
    // A night shift from 10 to 6 isn't at 10 again tomorrow.
    let six = day.addingTimeInterval(6 * 3600).formatted(date: .omitted, time: .shortened)
    #expect(Said.agenda([seen(-2, 6)], .tomorrow) == "Tomorrow: It until \(six).")
    #expect(Said.agenda([seen(-6, 40)], .tomorrow) == "Tomorrow: It all day.")
    #expect(Said.agenda([seen(6, 7)], .tomorrow) == "Tomorrow: It at \(six).")
    #expect(Said.agenda([seen(-72, 48, true)], .week) == "This week: It on \(day.formatted(.dateTime.weekday(.wide))) all day.")
}
