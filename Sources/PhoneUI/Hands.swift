import AVFoundation
import Contacts
import EventKit
import PhoneKit
import SwiftUI
import UserNotifications
#if os(iOS)
import UIKit
#endif
#if canImport(AlarmKit)
import AlarmKit
#endif

/// The iPhone's reminders, calendar, alarms and contacts. Each permission is asked for when you first need it, not before.
@MainActor
public final class Hands: PhoneHands {
    private let events = EKEventStore()
    private let opens: (URL) async -> Bool

    public init(open: @escaping (URL) async -> Bool) { opens = open }

    public func open(_ url: URL) async -> Bool { await opens(url) }
    #if os(iOS)
    public var isInFront: Bool { UIApplication.shared.applicationState != .background }
    public var isLocked: Bool { !UIApplication.shared.isProtectedDataAvailable }
    #else
    public var isInFront: Bool { true }
    public var isLocked: Bool { false }
    #endif

    // MARK: One tap from another app

    /// The app knows whether the star is there.
    public var starIsThere: () -> Bool = { false }
    public var showsStar: Bool { starIsThere() }

    #if os(iOS)
    private static let note = "go-on"

    public func offer(_ words: String) async -> Bool {
        let center = UNUserNotificationCenter.current()
        guard await center.notificationSettings().authorizationStatus == .authorized else { return false }
        let content = UNMutableNotificationContent()
        content.title = words
        do { try await center.add(UNNotificationRequest(identifier: Self.note, content: content, trigger: nil)); return true } catch { return false }
    }
    public func takeBackOffer() { UNUserNotificationCenter.current().removeDeliveredNotifications(withIdentifiers: [Self.note]) }
    public func mayOffer() async { _ = try? await UNUserNotificationCenter.current().requestAuthorization(options: [.alert]) }
    #else
    public func offer(_ words: String) async -> Bool { false }
    public func takeBackOffer() {}
    public func mayOffer() async {}
    #endif

    // MARK: Reminders and calendar

    public func remind(_ what: String, at date: Date?) async throws -> Did {
        guard (try? await events.requestFullAccessToReminders()) == true else { throw PhoneTrouble(refused("Reminders")) }
        guard let list = events.defaultCalendarForNewReminders() else { throw PhoneTrouble("There is no list in Reminders to put it in") }
        let new = EKReminder(eventStore: events)
        (new.title, new.calendar) = (what, list)
        if let date {
            new.dueDateComponents = Calendar.current.dateComponents([.year, .month, .day, .hour, .minute], from: date)
            new.addAlarm(EKAlarm(absoluteDate: date))
        }
        try events.save(new, commit: true)
        // It is there only if it can be found again.
        let id = new.calendarItemIdentifier
        guard events.calendarItem(withIdentifier: id) != nil else { throw PhoneTrouble("Reminders didn't keep it") }
        return Did(date.map { "I'll remind you \(Said.when($0)): \(what)" } ?? "It's on your list: \(what)") { [events] in
            if let old = events.calendarItem(withIdentifier: id) as? EKReminder { try? events.remove(old, commit: true) }
        }
    }

    public func event(_ title: String, at date: Date, minutes: Int) async throws -> Did {
        guard (try? await events.requestFullAccessToEvents()) == true else { throw PhoneTrouble(refused("Calendars")) }
        guard let calendar = events.defaultCalendarForNewEvents else { throw PhoneTrouble("There is no calendar to put it in") }
        let new = EKEvent(eventStore: events)
        (new.title, new.startDate, new.endDate, new.calendar) = (title, date, date.addingTimeInterval(Double(minutes) * 60), calendar)
        let days = Order.days(from: date, minutes: minutes)
        if days != nil { (new.isAllDay, new.endDate) = (true, date.addingTimeInterval(Double(minutes) * 60 - 3600)) }
        let clash = days != nil ? nil : events.events(matching: events.predicateForEvents(withStart: new.startDate, end: new.endDate, calendars: nil)).first { !$0.isAllDay && Self.meet((new.startDate, new.endDate), ($0.startDate, $0.endDate)) }
        try events.save(new, span: .thisEvent, commit: true)
        guard let id = new.eventIdentifier, events.event(withIdentifier: id) != nil else { throw PhoneTrouble("The calendar didn't keep it") }
        let words = "\(title) is in your calendar \(days.map { Said.days(date, $0) } ?? Said.when(date))" + (clash.map { ". \($0.title ?? "Something else") is at the same time" } ?? "")
        return Did(words) { [events] in if let old = events.event(withIdentifier: id) { try? events.remove(old, span: .thisEvent, commit: true) } }
    }

    /// The calendar also gives what only touches: one thing ends at 9, the next begins then.
    static func meet(_ one: (start: Date, end: Date), _ other: (start: Date, end: Date)) -> Bool { one.start < other.end && other.start < one.end }

    /// A party that ends at midnight is not on the next day.
    static func isLeft(_ from: Date, _ to: Date, from start: Date) -> Bool { to > start || from >= start }

    public func agenda(_ day: Order.Day) async throws -> String {
        guard (try? await events.requestFullAccessToEvents()) == true else { throw PhoneTrouble(refused("Calendars")) }
        let calendar = Calendar.current, today = calendar.startOfDay(for: .now)
        let start = day == .tomorrow ? calendar.date(byAdding: .day, value: 1, to: today)! : .now
        let end = calendar.date(byAdding: .day, value: day == .week ? 7 : day == .tomorrow ? 2 : 1, to: today)!
        let found = events.events(matching: events.predicateForEvents(withStart: start, end: end, calendars: nil)).filter { Self.isLeft($0.startDate, $0.endDate, from: start) }.sorted { $0.startDate < $1.startDate }
        return Said.agenda(found.map { Said.seen($0.title ?? "Something", $0.startDate, $0.endDate, $0.isAllDay, from: calendar.startOfDay(for: start)) }, day)
    }

    public func reminders() async throws -> String {
        let all = try await open().sorted { ($0.dueDateComponents?.date ?? .distantFuture) < ($1.dueDateComponents?.date ?? .distantFuture) }
        guard !all.isEmpty else { return "There is nothing on your list." }
        let parts = all.prefix(6).map { one in (one.title ?? "Something") + (one.dueDateComponents.flatMap { parts in parts.date.map { ", \(Said.when($0, isAllDay: parts.hour == nil))" } } ?? "") }
        return "On your list: " + parts.joined(separator: ". ") + (all.count > 6 ? ". And \(all.count - 6) more." : ".")
    }

    private func open() async throws -> [EKReminder] {
        guard (try? await events.requestFullAccessToReminders()) == true else { throw PhoneTrouble(refused("Reminders")) }
        let wanted = events.predicateForIncompleteReminders(withDueDateStarting: nil, ending: nil, calendars: nil)
        let ids = await withCheckedContinuation { go in events.fetchReminders(matching: wanted, completion: names(go)) }
        return ids.compactMap { events.calendarItem(withIdentifier: $0) as? EKReminder }
    }

    /// The events of the next two months.
    private func coming() async throws -> [EKEvent] {
        guard (try? await events.requestFullAccessToEvents()) == true else { throw PhoneTrouble(refused("Calendars")) }
        return events.events(matching: events.predicateForEvents(withStart: .now, end: .now.addingTimeInterval(62 * 86400), calendars: nil)).filter(\.calendar.allowsContentModifications).sorted { $0.startDate < $1.startDate }
    }

    /// Every word you said is a word of its name, give or take a last "s". By beginnings, "Sam" would take the meeting with Samantha away.
    /// Only to say what there is, `beginning` is enough.
    static func fits(_ name: String?, _ said: String, beginning: Bool = false) -> Bool {
        let all = [name ?? "", said].map { $0.lowercased().split { !$0.isLetter && !$0.isNumber } }, words = all[1].filter { !["the", "my", "with", "a", "to", "about", "s"].contains($0) }
        return !words.isEmpty && words.allSatisfy { word in all[0].contains { $0 == word || $0 == word + "s" || $0 + "s" == word || beginning && $0.hasPrefix(word) } }
    }

    private static func one(_ all: [EKEvent], _ what: String?) throws -> EKEvent {
        try one(what.map { what in all.filter { fits($0.title, what) } } ?? all, "event", what, near: all.compactMap(\.title), id: { $0.calendarItemExternalIdentifier ?? $0.calendarItemIdentifier }) { $0.title ?? "Something" }
    }

    /// More than one could be meant: then you say which, not Friday. Of one that repeats, the next is meant: a day of it that was moved has the same name and "/RID=" behind it.
    /// If nothing fits, it says which of the names `near` begin that way.
    static func one<T>(_ all: [T], _ kind: String, _ what: String?, near: [String] = [], id: (T) -> String, _ name: (T) -> String) throws -> T {
        if all.isEmpty, let what {
            let names = near.filter { fits($0, what, beginning: true) }.reduce(into: [String]()) { if !$0.contains($1) { $0.append($1) } }
            if !names.isEmpty { throw PhoneTrouble("I found no \u{201C}\(what)\u{201D}. There is \(names.prefix(3).joined(separator: ", ")). Say its name") }
        }
        guard let first = all.first else { throw PhoneTrouble(what.map { "I didn't find \u{201C}\($0)\u{201D}" } ?? "There is no \(kind)") }
        guard Set(all.map { id($0).components(separatedBy: "/RID=")[0] }).count == 1 else { throw PhoneTrouble("There is more than one: \(all.prefix(3).map(name).joined(separator: ", ")). Say its name") }
        return first
    }

    public func drop(_ kind: Order.Kind, _ what: String?) async throws -> Did {
        switch kind {
        case .timer, .alarm: return try await silence(kind, what)
        case .reminder:
            let all = try await open(), isAll = what == "all"
            // The whole list at once is too much to lose by a word heard wrong.
            guard !isAll else { throw PhoneTrouble("I take reminders away one by one. Say which") }
            let old = try Self.one(what.map { what in all.filter { Self.fits($0.title, what) } } ?? all, "reminder", what, near: all.compactMap(\.title), id: \.calendarItemIdentifier) { $0.title ?? "Something" }
            old.isCompleted = true
            try events.save(old, commit: true)
            let id = old.calendarItemIdentifier
            return Did("Ticked off: \(old.title ?? "it")") { [events] in if let old = events.calendarItem(withIdentifier: id) as? EKReminder { old.isCompleted = false; try? events.save(old, commit: true) } }
        case .event:
            guard what != "all" else { throw PhoneTrouble("I take events away one by one. Say which") }
            let old = try Self.one(try await coming(), what)
            guard !old.hasAttendees else { throw PhoneTrouble("Others are invited to that. Please cancel it in Calendar yourself") }
            let new = EKEvent(eventStore: events), title = old.title ?? "It", when = Said.when(old.startDate, isAllDay: old.isAllDay)
            (new.title, new.startDate, new.endDate, new.calendar, new.location, new.notes, new.isAllDay) = (old.title, old.startDate, old.endDate, old.calendar, old.location, old.notes, old.isAllDay)
            try events.remove(old, span: .thisEvent, commit: true)
            return Did("\(title) \(when) is out of your calendar") { [events] in try? events.save(new, span: .thisEvent, commit: true) }
        }
    }

    public func move(_ title: String, to date: Date, hasTime: Bool) async throws -> Did {
        let one = try Self.one(try await coming(), title)
        guard !one.hasAttendees else { throw PhoneTrouble("Others are invited to that. Please move it in Calendar yourself") }
        let (start, end) = (one.startDate!, one.endDate!)
        let isAllDay = one.isAllDay, to = Self.moved((start, end, isAllDay), to: date, hasTime: hasTime), new = to.start
        (one.isAllDay, one.startDate, one.endDate) = (to.isAllDay, new, to.end)
        try events.save(one, span: .thisEvent, commit: true)
        guard let id = one.eventIdentifier, events.event(withIdentifier: id)?.startDate == new else { throw PhoneTrouble("The calendar didn't keep it") }
        return Did("\(one.title ?? "It") is now \(Said.when(new, isAllDay: to.isAllDay))") { [events] in if let one = events.event(withIdentifier: id) { (one.isAllDay, one.startDate, one.endDate) = (isAllDay, start, end); try? events.save(one, span: .thisEvent, commit: true) } }
    }

    typealias Span = (start: Date, end: Date, isAllDay: Bool)
    static func moved(_ one: Span, to date: Date, hasTime: Bool, calendar: Calendar = .current) -> Span {
        let midnight = calendar.startOfDay(for: date), length = one.end.timeIntervalSince(one.start)
        if one.isAllDay { return hasTime && date != midnight && length <= 86400 ? (date, date.addingTimeInterval(3600), false) : (midnight, midnight.addingTimeInterval(length), true) }
        let clock = calendar.dateComponents([.hour, .minute], from: one.start)
        let new = hasTime ? date : calendar.date(bySettingHour: clock.hour ?? 9, minute: clock.minute ?? 0, second: 0, of: date) ?? date
        return (new, new.addingTimeInterval(length), false)
    }

    // MARK: The iPhone itself

    public func light(_ on: Bool) async throws {
        #if os(iOS)
        guard let camera = AVCaptureDevice.default(for: .video), camera.hasTorch else { throw PhoneTrouble("There is no light on this iPhone") }
        do { try camera.lockForConfiguration(); defer { camera.unlockForConfiguration() }; camera.torchMode = on ? .on : .off } catch { throw PhoneTrouble("The light didn't switch. Is the camera in use?") }
        #else
        throw PhoneTrouble("There is no light here")
        #endif
    }

    public var battery: (level: Double, isCharging: Bool)? {
        #if os(iOS)
        let one = UIDevice.current
        one.isBatteryMonitoringEnabled = true
        return one.batteryLevel < 0 ? nil : (Double(one.batteryLevel), one.batteryState == .charging || one.batteryState == .full)
        #else
        return nil
        #endif
    }

    // MARK: Timers and alarms

    public func timer(_ seconds: Int) async throws -> Did { try await ring("Timer: \(Said.length(seconds))", at: .now.addingTimeInterval(Double(seconds)), "The timer rings in \(Said.length(seconds))", .timer, seconds) }
    public func alarm(_ date: Date) async throws -> Did { try await ring("Alarm", at: date, "The alarm rings \(Said.when(date))", .alarm) }

    #if canImport(AlarmKit)
    /// Rings like the Clock app, also when the phone is silent.
    private func ring(_ title: String, at date: Date, _ words: String, _ kind: Order.Kind, _ length: Int? = nil) async throws -> Did {
        guard #available(iOS 26, *) else { throw PhoneTrouble("Timers and alarms need iOS 26. I can set a reminder instead") }
        let manager = AlarmManager.shared
        guard (try? await manager.requestAuthorization()) == .authorized else { throw PhoneTrouble(refused("Alarms")) }
        let alert = AlarmPresentation.Alert(title: "\(title)", stopButton: AlarmButton(text: "Stop", textColor: .white, systemImageName: "stop.fill"))
        let look = AlarmAttributes<Nothing>(presentation: AlarmPresentation(alert: alert), tintColor: Color(red: 0.55, green: 0.8, blue: 1))
        let id = UUID()
        do { _ = try await manager.schedule(id: id, configuration: .alarm(schedule: .fixed(date), attributes: look)) } catch { throw PhoneTrouble("The iPhone didn't take the alarm") }
        guard try manager.alarms.contains(where: { $0.id == id }) else { throw PhoneTrouble("The iPhone didn't keep the alarm") }
        rings[id.uuidString] = "\(kind.rawValue) \(length.map { "\($0) " } ?? "")\(date.timeIntervalSinceReferenceDate)"
        return Did(words) { [weak self] in try? AlarmManager.shared.cancel(id: id); self?.rings[id.uuidString] = nil }
    }

    /// Which of Friday's own rings is a timer and how long, which an alarm, and when. The Clock app's are its own: no app sees those.
    private var rings: [String: String] {
        get { UserDefaults.standard.dictionary(forKey: "rings") as? [String: String] ?? [:] }
        set { UserDefaults.standard.set(newValue, forKey: "rings") }
    }

    private func silence(_ kind: Order.Kind, _ what: String?) async throws -> Did {
        guard #available(iOS 26, *) else { throw PhoneTrouble("Timers and alarms need iOS 26") }
        let there = Set((try? AlarmManager.shared.alarms.map(\.id.uuidString)) ?? [])
        rings = rings.filter { there.contains($0.key) }
        let mine = rings.compactMap { id, words -> (id: String, date: Date, length: Int?)? in
            let parts = words.split(separator: " ")
            return parts.first.map(String.init) == kind.rawValue ? parts.last.flatMap { Double($0) }.map { (id, Date(timeIntervalSinceReferenceDate: $0), parts.count == 3 ? Int(parts[1]) : nil) } : nil
        }.sorted { $0.date < $1.date }
        guard !mine.isEmpty else { throw PhoneTrouble("I have no \(kind.rawValue) running. One you set in the Clock app, only you can stop") }
        // Without a name, the one that was set last is meant if there is only one; else you say which.
        let named = what.flatMap { what in what == "all" ? mine : mine.filter { Said.fits(what, $0.date, $0.length) } } ?? mine
        guard !named.isEmpty else { throw PhoneTrouble("I have no \(kind.rawValue) like that. There is: \(mine.prefix(3).map { Said.ring($0.date, $0.length) }.joined(separator: ", "))") }
        guard what == "all" || named.count == 1 else { throw PhoneTrouble("There is more than one: \(mine.prefix(3).map { Said.ring($0.date, $0.length) }.joined(separator: ", ")). Say \u{201C}cancel all \(kind.rawValue)s\u{201D}, or which") }
        for one in named { if let id = UUID(uuidString: one.id) { try? AlarmManager.shared.cancel(id: id) }; rings[one.id] = nil }
        let left = Set((try? AlarmManager.shared.alarms.map(\.id.uuidString)) ?? [])
        guard named.allSatisfy({ !left.contains($0.id) }) else { throw PhoneTrouble("The iPhone didn't take the \(kind.rawValue) away") }
        return Did(named.count == 1 ? "The \(kind.rawValue) is off" : "All \(kind.rawValue)s are off")
    }
    @available(iOS 26, *)
    private struct Nothing: AlarmMetadata {}
    #else
    private func ring(_ title: String, at date: Date, _ words: String, _ kind: Order.Kind, _ length: Int? = nil) async throws -> Did { throw PhoneTrouble("Timers and alarms only work on the iPhone") }
    private func silence(_ kind: Order.Kind, _ what: String?) async throws -> Did { throw PhoneTrouble("Timers and alarms only work on the iPhone") }
    #endif

    // MARK: People

    public func number(of who: String) async -> (name: String, number: String)? {
        let store = CNContactStore()
        guard (try? await store.requestAccess(for: .contacts)) == true else { return nil }
        let keys = [CNContactPhoneNumbersKey, CNContactGivenNameKey, CNContactFamilyNameKey, CNContactNicknameKey].map { $0 as CNKeyDescriptor } + [CNContactFormatter.descriptorForRequiredKeys(for: .fullName)]
        guard let found = try? store.unifiedContacts(matching: CNContact.predicateForContacts(matchingName: who), keysToFetch: keys) else { return nil }
        let people = found.map { one -> Person in
            let numbers = one.phoneNumbers
            let mobile = numbers.first { [CNLabelPhoneNumberMobile, CNLabelPhoneNumberiPhone].contains($0.label) } ?? (numbers.count == 1 ? numbers.first : nil)
            let full = CNContactFormatter.string(from: one, style: .fullName) ?? who, wanted = who.lowercased()
            return (full, [full, one.givenName, one.nickname].contains { $0.lowercased() == wanted }, mobile?.value.stringValue, !numbers.isEmpty)
        }
        return Self.meant(people)
    }

    /// `number`: none also if there are several and none is marked as the mobile one.
    typealias Person = (name: String, exact: Bool, number: String?, hasAny: Bool)
    static func meant(_ people: [Person]) -> (name: String, number: String)? {
        // Two people called Sam: then you choose, not Friday. And Samantha isn't called because Sam has no number.
        let exact = people.filter(\.exact), best = (exact.isEmpty ? people : exact).filter(\.hasAny)
        return best.count == 1 ? best[0].number.map { (best[0].name, $0) } : nil
    }

    private func refused(_ what: String) -> String { "I'm not allowed to use \(what) yet. You can turn it on in the Settings app, under Friday" }
}

// Made outside of the main actor, because the phone calls it on its own thread. Only names cross over.
private func names(_ go: CheckedContinuation<[String], Never>) -> @Sendable ([EKReminder]?) -> Void { { go.resume(returning: ($0 ?? []).map(\.calendarItemIdentifier)) } }

/// Times and lists the way people say them.
enum Said {
    /// "The 10 minute timer", "my 7 am alarm", "tomorrow's". Only a timer has a length.
    static func fits(_ what: String, _ date: Date, _ length: Int?, now: Date = .now) -> Bool {
        if let length { return Order.read("set a timer for \(what)", now: now) == .timer(seconds: length) }
        let (day, clock) = (when(date, now: now).lowercased(), Calendar.current.dateComponents([.hour, .minute], from: date))
        let days = what.matches(of: /\b(?:today|tonight|tomorrow|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\b/.ignoresCase()).map { $0.output.lowercased() }
        guard days.allSatisfy({ day.contains($0 == "tonight" ? "today" : $0) }) else { return false }
        let part = what.firstMatch(of: /\b(?:morning|afternoon|evening|night|tonight)\b/.ignoresCase())?.output.lowercased()
        guard part == nil || (part == "morning") == (clock.hour! < 12) else { return false }
        // "Tonight's" has no clock in it.
        guard what.contains(/\d|\b(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)\b/.ignoresCase()) else { return !days.isEmpty || part != nil }
        guard case .alarm(let wanted) = Order.read("set an alarm at \(what)", now: now) else { return false }
        // "My 7 alarm" can be either half of the day.
        let half = part != nil || what.contains(/\d ?[ap]\.?m\b|\b(?:noon|midnight)\b/.ignoresCase()) ? 24 : 12, other = Calendar.current.dateComponents([.hour, .minute], from: wanted)
        return clock.hour! % half == other.hour! % half && clock.minute == other.minute
    }

    /// What you can call it, when there is more than one: a timer by its length, an alarm by its time.
    static func ring(_ date: Date, _ length: Int?, now: Date = .now) -> String { length.map { Said.length($0) } ?? when(date, now: now) }

    static func when(_ date: Date, isAllDay: Bool = false, now: Date = .now, calendar: Calendar = .current) -> String {
        let time = isAllDay ? "" : " at \(date.formatted(date: .omitted, time: .shortened))"
        let days = calendar.dateComponents([.day], from: calendar.startOfDay(for: now), to: calendar.startOfDay(for: date)).day ?? 0
        switch days {
        case 0: return "today\(time)"
        case 1: return "tomorrow\(time)"
        case 2..<7: return "on \(date.formatted(.dateTime.weekday(.wide)))\(time)"
        default: return "on \(date.formatted(.dateTime.day().month(.wide)))\(time)"
        }
    }

    /// Whole days: "on 9 April", "from 3 March to 7 March".
    static func days(_ date: Date, _ count: Int, calendar: Calendar = .current) -> String {
        func day(_ date: Date) -> String { date.formatted(.dateTime.day().month(.wide)) }
        guard count > 1, let last = calendar.date(byAdding: .day, value: count - 1, to: date) else { return "on \(day(date))" }
        return "from \(day(date)) to \(day(last))"
    }

    static func length(_ seconds: Int) -> String {
        [(seconds / 3600, "hour"), (seconds % 3600 / 60, "minute"), (seconds % 60, "second")].filter { $0.0 > 0 }.map { "\($0.0) \($0.1)\($0.0 == 1 ? "" : "s")" }.joined(separator: " and ")
    }

    /// `until`: it began before the first day you asked about.
    typealias Seen = (title: String, date: Date, isAllDay: Bool, until: Date?)
    static func seen(_ title: String, _ start: Date, _ end: Date, _ isAllDay: Bool, from first: Date, calendar: Calendar = .current) -> Seen {
        guard start < first else { return (title, start, isAllDay, nil) }
        let isWhole = isAllDay || end >= calendar.date(byAdding: .day, value: 1, to: first)!
        return (title, first, isWhole, isWhole ? nil : end)
    }

    static func agenda(_ all: [Seen], _ day: Order.Day) -> String {
        let name = switch day { case .today: "today"; case .tomorrow: "tomorrow"; case .week: "this week" }
        guard !all.isEmpty else { return day == .today ? "Nothing more in your calendar today." : "Nothing in your calendar \(name)." }
        let parts = all.prefix(6).map { one in
            let time = one.isAllDay ? "all day" : one.until.map { "until \($0.formatted(date: .omitted, time: .shortened))" } ?? "at \(one.date.formatted(date: .omitted, time: .shortened))"
            return "\(one.title) \(day == .week ? "on \(one.date.formatted(.dateTime.weekday(.wide))) " : "")\(time)"
        }
        let list = parts.count == 1 ? parts[0] : parts.dropLast().joined(separator: ", ") + " and " + parts.last!
        return "\(name.prefix(1).uppercased() + name.dropFirst()): \(list)" + (all.count > 6 ? ", and \(all.count - 6) more." : ".")
    }
}
