import Foundation

/// What a check found, and the reason in plain words.
///
/// A wrong "yes" is the worst mistake Friday can make, so every doubt is a "no".
public enum Answer: Equatable, Sendable {
    case yes(String)
    case no(String)

    public var isYes: Bool {
        if case .yes = self { true } else { false }
    }
}

extension Screen {
    /// Answers a check from this one screen.
    func answer(_ check: Check) -> Answer {
        // A screen with nothing on it usually means the app is still loading.
        guard !items.isEmpty else { return .no("the screen is empty, so I can't tell") }
        switch check {
        case .see(let target, let value): return see(target, value: value)
        case .gone(let target): return gone(target)
        }
    }

    /// Strict: only the same whole name counts. "Maya" is not "Maya's mum".
    private func see(_ target: Target, value: String?) -> Answer {
        let matches = items.filter { $0.kind == target.kind && sameName($0.name, target.name) }
        guard !matches.isEmpty else {
            let others = items.filter { $0.kind == target.kind }
            guard !others.isEmpty else { return .no("I don't see \(target), or any other \(target.kind.rawValue)") }
            let shown = others.prefix(5).map { quoted($0.name) }.joined(separator: ", ")
            let more = others.count > 5 ? " and \(others.count - 5) more" : ""
            return .no("I don't see \(target); I see \(shown)\(more)")
        }
        // Quotes what is on the screen, which may have other capitals than the plan.
        let seen = Target(target.kind, matches[0].name)
        guard let value else { return .yes("I see \(seen)") }
        // If two share the name, both must hold it, because I can't tell which one is meant.
        guard let wrong = matches.first(where: { $0.value != value }) else {
            return .yes("\(target) says \(quoted(value))")
        }
        guard let found = wrong.value else { return .no("\(target) has no value to read") }
        return .no("\(target) says \(quoted(found)), not \(quoted(value))")
    }

    /// Careful the other way: anything that might still be it counts as still there.
    private func gone(_ target: Target) -> Answer {
        if let left = items.first(where: { $0.kind == target.kind && mightBe($0.name, target.name) }) {
            return .no("I still see \(left.kind.rawValue) \(quoted(left.name))")
        }
        return .yes("\(target) is gone")
    }
}

/// The same whole name, whatever its capitals and accents, because people say and
/// type "zoe" for "Zoë". If two things then match, that is two matches, and those stop.
public func sameName(_ a: String, _ b: String) -> Bool {
    folded(a) == folded(b)
}

/// Whether `name` holds `wanted` as whole words, ignoring capitals and accents.
public func mightBe(_ name: String, _ wanted: String) -> Bool {
    func endsWord(_ next: Character?) -> Bool { next.map { !$0.isLetter && !$0.isNumber } ?? true }

    let name = folded(name)
    let wanted = folded(wanted)
    // Nothing left to compare, so it can't be ruled out.
    guard !wanted.isEmpty else { return true }
    var start = name.startIndex
    while let range = name.range(of: wanted, range: start..<name.endIndex) {
        if endsWord(name[..<range.lowerBound].last), endsWord(name[range.upperBound...].first) { return true }
        start = name.index(after: range.lowerBound)
    }
    return false
}

/// For loose comparing only: no capitals, no accents, single spaces, each letter in one piece.
func folded(_ text: String) -> String {
    visible(text)
        .folding(options: [.caseInsensitive, .diacriticInsensitive, .widthInsensitive], locale: nil)
        .split(whereSeparator: \.isWhitespace).joined(separator: " ").precomposedStringWithCanonicalMapping
}

private func visible(_ text: String) -> String {
    var kept = String.UnicodeScalarView()
    kept.append(contentsOf: text.unicodeScalars.filter { !$0.properties.isBidiControl })
    return String(kept).trimmingCharacters(in: .whitespacesAndNewlines)
}

/// Checks an app that may be slow: it keeps looking until the answer is yes or time is up.
public struct Checker: Sendable {
    public var limit: Duration
    public var pause: Duration

    /// `limit` is how long to keep trying. `pause` is the time between two looks.
    public init(limit: Duration = .seconds(5), pause: Duration = .milliseconds(200)) {
        self.limit = limit
        self.pause = pause
    }

    /// Always looks at least once. Throws only if the task was cancelled.
    public func check(_ check: Check, in app: some TargetApp) async throws -> Answer {
        var yesesInARow = 0
        return try await Patience(limit: limit, pause: pause).keepTrying(in: app) {
            let answer: Answer
            switch try await app.carefulLook() {
            case .screen(let screen): answer = screen.answer(check)
            case .unreadable(let why): answer = .no(why)
            }
            yesesInARow = answer.isYes ? yesesInARow + 1 : 0
            if yesesInARow == check.yesesNeeded { return .settled(answer) }
            return .notYet(answer.isYes ? .no("it only just went away, so I can't be sure") : answer)
        }
    }
}

extension Checker {
    /// Waits until the display says something, and says the same for two looks.
    func read(_ display: String, in app: some TargetApp) async throws -> Answer {
        let target = Target(.display, display)
        var last: String?
        return try await Patience(limit: limit, pause: pause).keepTrying(in: app) {
            guard case .screen(let screen) = try await app.carefulLook() else { return .notYet(.no("I can't read the screen")) }
            switch screen.find(target) {
            case .many(let why): return .settled(.no(why))
            case .none(let why): last = nil; return .notYet(.no(why))
            case .one(let item):
                defer { last = item.value }
                guard let value = item.value, !value.isEmpty else { return .notYet(.no("\(target) is empty")) }
                return value == last ? .settled(.yes(value)) : .notYet(.no("\(target) keeps changing"))
            }
        }
    }
}

extension Check {
    /// Things can vanish for a moment while a screen redraws, so "gone" must hold for two looks.
    fileprivate var yesesNeeded: Int {
        switch self {
        case .see: 1
        case .gone: 2
        }
    }
}
