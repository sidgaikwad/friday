import Foundation
import FridayCore

/// Several things from one wish, and how far they are. Only one other app can come up at a time, so it may wait for you to come back.
struct PhoneList {
    /// `number`: its place in what the AI wrote, counting from 1. Other steps name it by that.
    struct Step { let number: Int, order: Order }

    let turn: UUID, said: String
    private(set) var waiting: [Step]
    private(set) var lines: [Errand.Line]
    /// Your answers, by the number of the question.
    var known: [Int: String] = [:]
    /// What each step came to, in words.
    var came: [(words: String, ending: Turn.Ending)] = []
    /// What you must hear even if the list is long: an answer, or that you press send yourself.
    var notes: [String] = []
    /// Those of them that are answers, so they stand in no line of the list.
    var answers: [String] = []
    let lost: Int
    /// Long enough to be shown as a list.
    let isLong: Bool
    var date = Date.now

    /// Something was to go in the Zepto cart, something did, and what didn't, with the reason.
    let fillsCart: Bool
    var isFilled = false, lacks: [String] = []

    init(_ orders: [Order], numbers: [Int] = [], first: String? = nil, lost: Int = 0, said: String, turn: UUID) {
        (self.turn, self.said, self.lost) = (turn, said, lost)
        waiting = orders.enumerated().map { Step(number: numbers.isEmpty ? $0 + 1 : numbers[$0], order: $1) }
        fillsCart = orders.contains(where: \.fillsCart)
        // Paying comes once, after everything is in the cart.
        if orders.contains(where: { $0.fillsCart || $0 == .basket(.pay) }) {
            waiting.removeAll { $0.order == .basket(.pay) }
            waiting.append(Step(number: (waiting.map(\.number).max() ?? 0) + 1, order: .basket(.pay)))
        }
        lines = waiting.map { let (place, words) = $0.order.line; return Errand.Line(id: $0.number, place: place, words: words, yours: $0.order.isYoursToSend ? "You press send" : nil) }
        isLong = orders.count > 3 || orders.contains { if case .choose = $0 { true } else { false } }
        if let first { came = [(first, .answered)]; (notes, answers) = ([first], [first]) }
    }

    /// What can be done now. Another app comes last, because Friday can't go on behind it.
    /// `hasLeft`: one is in front already, so everything that is left waits until you are back.
    mutating func next(hasLeft: Bool) -> Step? {
        guard !hasLeft else { return nil }
        let ready = waiting.indices.filter { place in
            // A question about something you must look at first.
            if case .choose = waiting[place].order { return !waiting[..<place].contains { $0.order.leaves } }
            return !waiting[place].order.needs.contains { number in waiting.contains { $0.number == number } }
        }
        guard let place = ready.first(where: { !waiting[$0].order.leaves }) ?? ready.first else { return nil }
        return waiting.remove(at: place)
    }

    var isOver: Bool { waiting.isEmpty }
    /// You have something to look at before it can go on.
    var asksNext: Bool { if case .choose = waiting.first?.order { true } else { false } }

    mutating func mark(_ number: Int, _ state: Errand.Line.State, _ proof: String? = nil, words: String? = nil) {
        guard let place = lines.firstIndex(where: { $0.id == number }) else { return }
        lines[place].state = state
        if let proof { lines[place].proof = proof }
        if let words { lines[place].words = words }
    }

    /// Beside the list on the screen: only what isn't in it.
    var aside: String? {
        let all = answers + missed + more
        return isLong && !all.isEmpty ? all.map(Self.sentence).joined(separator: " ") : nil
    }
    private static func sentence(_ words: String) -> String { words.trimmingCharacters(in: CharacterSet(charactersIn: " .")).sentence + (words.hasSuffix("?") ? "" : ".") }
    private var more: [String] { isOver ? [] : [asksNext ? "Have a look, and then come back to me." : "Come back to me for the rest."] }
    private var missed: [String] { lost == 0 ? [] : [lost == 1 ? "One part of it I can't do." : "\(lost) parts of it I can't do."] }

    /// What is said now, and whether all is well.
    func ending() -> (words: String, ending: Turn.Ending) {
        let sentence = Self.sentence
        let isBad = came.contains { $0.ending == .failed } || lost > 0
        guard isLong else {
            return ((came.map { sentence($0.words) } + missed + more).joined(separator: " "), isBad ? .failed : came.contains { $0.ending == .done } ? .done : .answered)
        }
        let done = lines.count { $0.state == .done }
        let all = lines.allSatisfy(\.isOver) ? Errand.ending(lines) : ("\(done) of \(lines.count) steps are done", true)
        return (([sentence(all.0)] + notes.map(sentence) + missed + more).joined(separator: " "), all.1 && !isBad ? .done : .failed)
    }
}

extension Order {
    /// The questions whose answers it needs.
    var needs: [Int] { if case .fill(let text, _, _) = self { PhonePlan.needs(text) } else { [] } }

    /// How it stands in the list: where, and what.
    var line: (place: String, words: String) {
        func when(_ date: Date, _ clock: Clock = .full) -> String {
            switch clock {
            case .full: date.formatted(.dateTime.day().month(.abbreviated).hour().minute())
            case .day: date.formatted(.dateTime.day().month(.abbreviated))
            case .none: "…"
            }
        }
        func line(_ order: Order, _ clock: Clock) -> (String, String) {
            switch order {
            case .remind(let what, let date): ("Reminders", what + (date.map { ", " + when($0, clock) } ?? ""))
            case .event(let title, let date, let minutes):
                if let days = Order.days(from: date, minutes: minutes), clock == .full {
                    ("Calendar", "\(title), \(when(date, .day))" + (days == 1 ? "" : " to \(when(date.addingTimeInterval(Double(days - 1) * 86400 + 43200), .day))"))
                } else { ("Calendar", "\(title), \(when(date, clock))") }
            case .move(let title, let date, _): ("Calendar", "Move \(title) to \(when(date, clock))")
            case .timer(let seconds): ("Timer", Duration.seconds(seconds).formatted(.units(allowed: [.hours, .minutes, .seconds], width: .wide)))
            case .alarm(let date): ("Alarm", when(date, clock))
            case .drop(let kind, let what): (["Timer", "Alarm", "Reminders", "Calendar"][Kind.allCases.firstIndex(of: kind) ?? 0], "Remove \(what ?? "the last one")")
            case .instead(_, let order): line(order, clock)
            case .agenda(let day): ("Calendar", "What is on \(day == .week ? "this week" : day.rawValue)")
            case .reminders: ("Reminders", "What is on the list")
            case .message(let app, let who, let text): (app.rawValue, "\(who.map { "To \($0): " } ?? "")\(text)")
            case .words(let app, let text, _): (app.rawValue, text)
            case .chat(let app, let who, _): (app.rawValue, "Open the chat with \(who)")
            case .call(let who): ("Phone", "Call \(who)")
            case .site(let site): ("Web", site.name)
            case .find(let finder, let what): (finder.rawValue, what)
            case .buy(let what, let count): ("Zepto", count > 1 ? "\(count) \u{00D7} \(what)" : what)
            case .basket(.show): ("Zepto", "What is in the cart")
            case .basket(.empty): ("Zepto", "Empty the cart")
            case .basket(.pay): ("Zepto", "Go to pay")
            case .basket(.remove(let what)): ("Zepto", "Take \(what) out of the cart")
            case .map(let place): ("Maps", "The way to \(place)")
            case .open(let app): (app.name, "Open it")
            case .shortcut(let name): ("Shortcuts", name)
            case .mac(let words): ("Mac", words)
            case .light(let on): ("Light", on ? "On" : "Off")
            case .battery: ("Battery", "How full it is")
            case .settings(let page): ("Settings", page.rawValue)
            case .choose(let question): ("You", question)
            case .fill(_, let like, let clock): line(like, clock)
            case .several, .clock, .sum, .no, .missing, .ask: ("iPhone", "Answer")
            }
        }
        let (place, words) = line(self, .full)
        return (place, words.prefix(1).uppercased() + words.dropFirst())
    }

    /// Friday only writes it. An iPhone lets no app send for you.
    var isYoursToSend: Bool {
        switch self {
        case .message, .words: true
        case .fill(_, let like, _): like.isYoursToSend
        default: false
        }
    }

    /// It is only written, only an answer, or still yours to add and pay: you should hear that.
    var isWorthSaying: Bool {
        switch self {
        case .message, .words, .agenda, .reminders, .battery, .settings, .find(.zepto, _), .buy, .basket: true
        case .fill(_, let like, _): like.isWorthSaying
        default: false
        }
    }
}
