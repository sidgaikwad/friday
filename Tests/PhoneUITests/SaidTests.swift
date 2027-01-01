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

@Test @MainActor func oneThingRightAfterAnotherIsNoClash() {
    func at(_ hour: Double) -> Date { Date(timeIntervalSinceReferenceDate: hour * 3600) }
    #expect(!Hands.meet((at(9), at(10)), (at(8), at(9))) && !Hands.meet((at(9), at(10)), (at(10), at(11))))
    #expect(Hands.meet((at(9), at(10)), (at(8), at(9.5))) && Hands.meet((at(9), at(10)), (at(9), at(10))) && Hands.meet((at(9), at(10)), (at(9.5), at(9.5))))
}

@Test @MainActor func aWholeDayHasNoClock() {
    let day = Calendar.current.date(from: DateComponents(year: 2027, month: 1, day: 5))!, now = day.addingTimeInterval(-7200)
    #expect(Said.when(day, isAllDay: true, now: now) == "tomorrow" && Said.when(now, isAllDay: true, now: now) == "today" && Said.when(day.addingTimeInterval(20 * 86400), isAllDay: true, now: now).hasPrefix("on ") && !Said.when(day.addingTimeInterval(20 * 86400), isAllDay: true, now: now).contains(" at "))
    func hours(_ count: Double) -> Date { day.addingTimeInterval(count * 3600) }
    // A trip of three days stays one, whatever time you say. One whole day with a time gets an hour of it.
    let trip = Hands.moved((day, hours(72) - 1, true), to: hours(48 + 17), hasTime: true)
    #expect(trip.start == hours(48) && trip.end == hours(120) - 1 && trip.isAllDay)
    let visit = Hands.moved((day, hours(24) - 1, true), to: hours(17), hasTime: true)
    #expect(visit.start == hours(17) && visit.end == hours(18) && !visit.isAllDay)
    let lunch = Hands.moved((hours(13), hours(14), false), to: hours(24), hasTime: false)
    #expect(lunch.start == hours(37) && lunch.end == hours(38) && !lunch.isAllDay)
}

@Test @MainActor func withoutANumberForSamNobodyElseIsCalled() {
    let other: Hands.Person = ("Samantha", false, "+1 2", true)
    #expect(Hands.meant([("Sam", true, nil, false), other]) == nil)
    #expect(Hands.meant([other])?.name == "Samantha" && Hands.meant([("Sam", true, "+1 1", true), other])?.number == "+1 1")
    #expect(Hands.meant([("Sam", true, "+1 1", true), ("Sam", true, "+1 3", true)]) == nil && Hands.meant([("Sam", true, "+1 1", true), ("Sam", true, nil, false)])?.number == "+1 1")
    // One Sam has two numbers, none of them marked: then it isn't the other Sam.
    #expect(Hands.meant([("Sam", true, "+1 1", true), ("Sam", true, nil, true)]) == nil && Hands.meant([("Sam", true, nil, true), other]) == nil)
}

@Test @MainActor func aNameFitsByWholeWords() {
    #expect(!Hands.fits("Party", "the art") && !Hands.fits("Annual review", "Al") && !Hands.fits("Meeting with Samantha", "meeting with Sam"))
    #expect(Hands.fits("Lunch with Sam", "lunch with Sam") && Hands.fits("Dentists", "my dentist") && Hands.fits("Dentist", "dentists") && Hands.fits("Moms birthday", "Mom's birthday"))
}

import Foundation
import PhoneKit
import Testing
@testable import PhoneUI

@Test @MainActor func aRepeatingEventIsOneEvent() throws {
    let gym = [("gym/RID=820546200", "Monday"), ("gym", "Tuesday"), ("gym", "Wednesday")]
    #expect(try Hands.one(gym, "event", "gym", id: \.0, \.0).1 == "Monday", "the next one is meant, also if it was moved before")
    #expect(throws: PhoneTrouble.self) { try Hands.one(gym + [("other gym", "Monday")], "event", "gym", id: \.0, \.0) }
    #expect(throws: PhoneTrouble.self, "a slash alone is part of the name") { try Hands.one([("home/1", "Monday"), ("home/2", "Tuesday")], "event", "gym", id: \.0, \.0) }
}

@Test @MainActor func aNameThatOnlyBeginsThatWayIsSaidNotTaken() throws {
    let all = ["Physiotherapy", "Lunch", "Physiotherapy", "Meeting with Samantha"]
    func drop(_ what: String, _ all: [String]) throws -> String { try Hands.one(all.filter { Hands.fits($0, what) }, "event", what, near: all, id: \.self, \.self) }
    func trouble(_ what: String, _ all: [String]) -> String? { do { return "took \(try drop(what, all))" } catch { return "\(error)" } }
    #expect(trouble("my physio", all) == "I found no \u{201C}my physio\u{201D}. There is Physiotherapy. Say its name")
    #expect(trouble("meeting with Sam", all) == "I found no \u{201C}meeting with Sam\u{201D}. There is Meeting with Samantha. Say its name")
    #expect(trouble("phys", ["Physics", "Physio 1", "Physio 2", "Physio 3"]) == "I found no \u{201C}phys\u{201D}. There is Physics, Physio 1, Physio 2. Say its name")
    #expect(try drop("physiotherapy", all) == "Physiotherapy", "its name takes it")
    // Whole words come first, and what is only inside a word is nothing.
    #expect(try drop("physio", ["Physiotherapy", "Physio"]) == "Physio")
    for what in ["therapy", "gym", "the", "physio lunch"] { #expect(trouble(what, all) == "I didn't find \u{201C}\(what)\u{201D}") }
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

@Test @MainActor func whatEndsAtMidnightIsNotOnTheNextDay() {
    let midnight = Calendar.current.date(from: DateComponents(year: 2027, month: 1, day: 5))!
    func isLeft(_ from: Double, _ to: Double) -> Bool { Hands.isLeft(midnight.addingTimeInterval(from * 3600), midnight.addingTimeInterval(to * 3600), from: midnight) }
    #expect(!isLeft(-4, 0) && isLeft(-4, 1) && isLeft(0, 0) && isLeft(9, 10))
}

@Test func aTimerIsNamedTheWayYouCanNameIt() {
    let now = Calendar.current.date(from: DateComponents(year: 2027, month: 1, day: 4, hour: 20, minute: 55))!
    for seconds in [300, 600, 5400] {
        let name = Said.ring(now.addingTimeInterval(Double(seconds)), seconds, now: now)
        #expect(name == Said.length(seconds) && Said.fits(name, now.addingTimeInterval(Double(seconds)), seconds, now: now), "\(name)")
    }
    let seven = now.addingTimeInterval(10 * 3600 + 300)
    #expect(Said.ring(seven, nil, now: now) == Said.when(seven, now: now) && Said.fits(Said.ring(seven, nil, now: now), seven, nil, now: now))
}
