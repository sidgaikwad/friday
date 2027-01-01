import Foundation
import FridayCore

/// What an AI wants done on the iPhone. It only picks from what the iPhone can do; plain code does it, and says what happened.
public struct PhonePlan: Equatable, Sendable {
    /// An answer, or what it couldn't do.
    public var say: String?
    /// What it still needs to know.
    public var ask: String?
    public var steps: [Order]
    /// The place of each step in what the AI wrote, if some were left out.
    public var numbers: [Int] = []
    /// Steps that weren't what the iPhone knows, or had no real time in them.
    public var lost = 0

    public static func prompt(_ said: String, before: [Planner.Exchange] = [], now: Date = .now, zone: TimeZone = .current, hasMac: Bool, usual: Order.Messenger = .messages, fillsCart: Bool = true) -> Planner.Sent {
        let clock = DateFormatter()
        clock.locale = Locale(identifier: "en_US_POSIX"); clock.timeZone = zone; clock.dateFormat = "EEEE yyyy-MM-dd'T'HH:mm"
        let system = """
            You are Friday, the friendly voice assistant on the user's iPhone. It is \(clock.string(from: now)).
            Decide what the user wants. Reply with one JSON object and nothing else: {"do": [steps], "say": "", "ask": ""}

            These steps exist, and no others. Times look like 2026-12-31T09:00.
            {"act":"remind","what":"Buy milk","at":"TIME"}   without "at" it is only on the list. Also for notes and shopping lists, one step for each thing
            {"act":"event","title":"Lunch with Sam","at":"TIME","minutes":60}   a whole day starts at 00:00 and has 1440 minutes, three days have 4320
            {"act":"move","title":"Dentist","at":"TIME"}   an event that is already in the calendar
            {"act":"drop","kind":"timer|alarm|reminder|event","what":"Dentist"}   "what" may be "all"; leave it out for the only or last one
            {"act":"timer","seconds":600}   {"act":"alarm","at":"TIME"}
            {"act":"agenda","day":"today|tomorrow|week"}   {"act":"reminders"}   these are read out to the user
            {"act":"message","app":"WhatsApp|Messages|Telegram|Mail","to":"Mum","text":"I'm late"}   it is only written: the user presses send
            {"act":"chat","app":"WhatsApp","to":"Mum"}   {"act":"call","to":"Mum"}
            {"act":"open","app":"Spotify"}
            {"act":"find","in":"Web|YouTube|Spotify|Maps|App Store|Amazon|Zepto","what":"lo-fi"}   also to play something. Zepto only to look for something there
            {"act":"cart","in":"Zepto","what":"milk","count":1}   for adding, ordering or buying at Zepto, only if they name it, one step for each product. \(fillsCart ? "The phone asks them first, and brings them to paying after the last one" : "The phone opens the Zepto app on it, and they tap Add and pay there")
            {"act":"pay","in":"Zepto"}   only for what is in that cart already. \(fillsCart ? "The phone shows the total, and they press and pay themselves" : "The phone opens the Zepto app, and they pay there")
            {"act":"map","to":"Pune airport"}   the way there
            {"act":"light","on":true}   {"act":"battery"}
            {"act":"settings","page":"\(Order.SettingsPage.allCases.map(\.rawValue).joined(separator: "|"))"}   no app may switch these, so this only shows the page
            {"act":"shortcut","name":"Good Night"}   only if the user names a shortcut
            {"act":"choose","ask":"Which flight do you want, and when does it leave?"}   asks the user in the middle of the list. In the text or time of a later step, {2} stands for what they answered to step 2, such as "at":"2027-05-05T{2}". "2027-05-05T{2-60}" is 60 minutes before the time they said
            \(hasMac ? #"{"act":"mac","text":"make a note: buy milk"}   for things in apps or files on the user's Mac, or if they say so"# : "")

            Rules:
            - Do what the user means, with as many steps as it takes, in order. Leave "say" empty then: the phone itself says what was done. Never claim in "say" that something was done.
            - A bigger wish, such as a trip or a party, is one list: everything they asked for and what plainly belongs to it, and no more. At most 15 steps. An event or a reminder for each thing, and a message to somebody last. Never make up a time, a price, a name or a place that you don't know.
            - "choose" only right after a step that shows them something to pick from, and only if a later step needs it. At most two. Never put the answer into a message to somebody: it is said to you, not to them. Nothing here can book, buy or pay: show the page, and leave that to the user.
            - A question, or just talk: "do" is empty, and "say" is the answer. It is read out loud: one to three short, plain sentences, more only if they ask you to write or explain. No lists, no Markdown, no links. If you aren't sure of a fact, say so.
            - Anything that changes by the hour (weather, news, scores, prices): a "find" step on the Web.
            - If you can't do it with these steps, take the step that helps most, and say in one short sentence what is left to the user. Nothing here can switch settings, change the volume, press buttons in other apps, or read messages.
            - Only if you can't go on without it: "do" is empty and "ask" is one short question.
            - If the user named the two or three answers to a question themselves, end it with them, so that each gets a button: "Which day: Monday or Tuesday?"
            - Write a message as the user would say it to that person: "ask Priya if she is free" becomes "Are you free?". Without an app named, use \(usual.rawValue).
            - Names stay as the user says them. "Him", "it" or "change it to ten" mean what was said earlier.
            - "say" and "ask" are in the user's language.
            """
        let earlier = before.isEmpty ? "" : "Earlier in this talk:\n" + before.suffix(6).map { "The user said: \($0.question)\nFriday: \($0.answer)\n" }.joined() + "\nNow the user says: "
        return Planner.Sent(system: system, prompt: earlier + said)
    }

    /// `nil` if it isn't a plan: then it is an answer in plain words.
    public static func read(_ text: String, said: String, now: Date = .now, calendar: Calendar = .current, hasMac: Bool) -> PhonePlan? {
        guard let start = text.firstIndex(of: "{"), let end = text.lastIndex(of: "}"), start < end,
              let all = try? JSONSerialization.jsonObject(with: Data(text[start...end].utf8)) as? [String: Any], all["do"] != nil || all["say"] != nil || all["ask"] != nil else { return nil }
        func words(_ value: Any?) -> String? { (value as? String).map { $0.trimmingCharacters(in: .whitespacesAndNewlines) }.flatMap { $0.isEmpty ? nil : $0 } }
        let wanted = all["do"] as? [[String: Any]] ?? []
        var steps: [Order] = [], numbers: [Int] = [], questions: Set<Int> = []
        for (place, one) in wanted.prefix(20).enumerated() {
            let order: Order?
            if let open = open(one) {
                // Only an answer that is there by then.
                order = open.needs.allSatisfy(questions.contains) ? step(open.like, said, now, calendar, hasMac, words).map { .fill(open.text, like: $0, open.clock) } : nil
            } else { order = step(one, said, now, calendar, hasMac, words) }
            guard let order else { continue }
            if case .choose = order { questions.insert(place + 1) }
            steps.append(order)
            numbers.append(place + 1)
        }
        return PhonePlan(say: words(all["say"]), ask: words(all["ask"]), steps: steps, numbers: numbers == Array(1...max(1, steps.count)) ? [] : numbers, lost: wanted.count - steps.count)
    }

    // MARK: Your answers in later steps

    /// {2}, or {2-60} for an hour before what you said.
    private static var gap: Regex<(Substring, Substring, Substring?)> { /\{(\d{1,2})(?:-(\d{1,4}))?\}/ }
    static func needs(_ text: String) -> [Int] { text.matches(of: gap).compactMap { Int($0.output.1) } }

    /// A step with a gap in it. `like` has something in each gap, so that it can be read like any other.
    private static func open(_ one: [String: Any]) -> (text: String, like: [String: Any], needs: [Int], clock: Order.Clock)? {
        let gaps = one.values.compactMap { $0 as? String }.flatMap(needs)
        guard !gaps.isEmpty, one["act"] as? String != "choose", let data = try? JSONSerialization.data(withJSONObject: one, options: .sortedKeys) else { return nil }
        var clock = Order.Clock.full
        let like = one.reduce(into: [String: Any]()) { new, part in
            guard let text = part.value as? String, !needs(text).isEmpty else { return new[part.key] = part.value }
            guard part.key == "at" else { return new[part.key] = text.replacing(gap, with: "…") }
            clock = text.contains("T") ? .day : .none
            new["at"] = clock == .day ? String(text.prefix { $0 != "T" }) + "T23:59" : "2999-01-01T12:00"
        }
        return (String(decoding: data, as: UTF8.self), like, gaps, clock)
    }

    enum Filled: Equatable { case order(Order), noTime, wrong }

    /// The step with your answers in it. What you said is only ever text or a time: it can't make another step of it.
    static func fill(_ text: String, _ known: [Int: String], said: String, now: Date = .now, calendar: Calendar = .current, hasMac: Bool) -> Filled {
        guard var one = (try? JSONSerialization.jsonObject(with: Data(text.utf8))) as? [String: Any] else { return .wrong }
        for (key, value) in one {
            guard let words = value as? String, let first = needs(words).first else { continue }
            guard key == "at" else {
                one[key] = words.replacing(gap) { Int($0.output.1).flatMap { known[$0] } ?? "" }
                continue
            }
            let answer = known[first] ?? "", before = words.firstMatch(of: gap)?.output.2.flatMap { Int($0) } ?? 0
            var date: Date?
            if words.contains("T") {
                guard let time = clock(answer) else { return .noTime }
                let day = words.prefix { $0 != "T" }.split(separator: "-").compactMap { Int($0) }
                guard day.count == 3 else { return .wrong }
                date = calendar.date(from: DateComponents(year: day[0], month: day[1], day: day[2], hour: time.hour, minute: time.minute))
            } else {
                guard let when = When.read(answer, now: now, calendar: calendar), when.hasTime else { return .noTime }
                date = when.date
            }
            guard let date = date.flatMap({ calendar.date(byAdding: .minute, value: -before, to: $0) }) else { return .wrong }
            let parts = calendar.dateComponents([.year, .month, .day, .hour, .minute], from: date)
            one[key] = String(format: "%04d-%02d-%02dT%02d:%02d", parts.year!, parts.month!, parts.day!, parts.hour!, parts.minute!)
        }
        return step(one, said, now, calendar, hasMac) { ($0 as? String).map { $0.trimmingCharacters(in: .whitespacesAndNewlines) }.flatMap { $0.isEmpty ? nil : $0 } }.map(Filled.order) ?? .wrong
    }

    /// The time in "the 9:40 one", as a timetable means it: without am, pm or evening it is taken as it is said.
    static func clock(_ answer: String) -> (hour: Int, minute: Int)? {
        var text = answer
        guard let time = When.time(&text) ?? { text = "at " + answer; return When.time(&text) }() else { return nil }
        let isLate = answer.first(#"\b(afternoon|evening|tonight|night)\b"#) != nil
        return (!time.isSure && isLate && time.hour < 12 ? time.hour + 12 : time.hour, time.minute)
    }

    /// Whatever isn't exactly one of the steps is left out.
    private static func step(_ one: [String: Any], _ said: String, _ now: Date, _ calendar: Calendar, _ hasMac: Bool, _ words: (Any?) -> String?) -> Order? {
        func text(_ key: String) -> String? { words(one[key]) }
        func time() -> Date? {
            guard let raw = text("at") else { return nil }
            let clock = DateFormatter()
            clock.locale = Locale(identifier: "en_US_POSIX"); clock.calendar = calendar; clock.timeZone = calendar.timeZone
            for format in ["yyyy-MM-dd'T'HH:mm", "yyyy-MM-dd'T'HH:mm:ss", "yyyy-MM-dd HH:mm"] { clock.dateFormat = format; if let date = clock.date(from: raw) { return date > now.addingTimeInterval(-60) ? date : nil } }
            return nil
        }
        func messenger() -> Order.Messenger { Order.Messenger.allCases.first { $0.rawValue.lowercased() == text("app")?.lowercased() } ?? .messages }
        func number(_ key: String) -> Int? { (one[key] as? NSNumber)?.intValue }
        switch text("act") {
        // A time that can't be read must not become a reminder without one.
        case "remind": return text("what").flatMap { what in text("at") == nil ? .remind(what, nil) : time().map { .remind(what, $0) } }
        case "event": guard let title = text("title"), let at = time() else { return nil }; return .event(title, at, minutes: min(43200, max(5, number("minutes") ?? 60)))
        case "move": guard let title = text("title"), let at = time() else { return nil }; return .move(title, at, hasTime: true)
        case "drop": return Order.Kind(rawValue: text("kind") ?? "").map { .drop($0, text("what")) }
        case "timer": return number("seconds").flatMap { (1...86400).contains($0) ? .timer(seconds: $0) : nil }
        case "alarm": return time().map { .alarm($0) }
        case "agenda": return Order.Day(rawValue: text("day") ?? "today").map { .agenda($0) }
        case "reminders": return .reminders
        case "message": return text("text").map { .message(messenger(), to: text("to"), $0) }
        case "chat": return text("to").map { .chat(messenger(), $0, call: false) }
        case "call": return text("to").map { .call($0) }
        case "open": return text("app").flatMap(PhoneApp.named).map { .open($0) }
        case "find": guard let finder = Order.Finder.named(text("in")), let what = text("what") else { return nil }; return .find(finder, what)
        case "cart": return text("in").map { $0.lowercased() == "zepto" } ?? true ? text("what").map { .buy($0, count: min(20, max(1, number("count") ?? 1))) } : nil
        // It only brings up the question. The order needs your finger.
        case "pay": return text("in")?.lowercased() == "zepto" ? .basket(.pay) : nil
        case "map": return text("to").map { .map($0) }
        case "light": return (one["on"] as? Bool).map { .light($0) }
        case "battery": return .battery
        case "choose": return text("ask").map { .choose($0) }
        case "settings": return Order.SettingsPage(rawValue: text("page") ?? "").map { .settings($0) }
        // A shortcut can do anything, so you must have named it yourself.
        case "shortcut": return text("name").flatMap { said.localizedCaseInsensitiveContains($0) ? .shortcut($0) : nil }
        case "mac": return hasMac ? text("text").map { .mac($0) } : nil
        default: return nil
        }
    }
}
