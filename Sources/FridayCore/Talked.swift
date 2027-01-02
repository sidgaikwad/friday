import Foundation

/// What you two said in this talk. It goes along with your next sentence, so that "and where can I stay?" makes sense.
/// Only in memory: it is never written down, and gone when Friday closes.
public struct Talked: Sendable {
    /// The talk is over after this long without a word.
    public static let quiet: TimeInterval = 20 * 60
    public static let most = 20
    /// Letters in all of it, and in an answer that isn't one of the last two.
    static let longest = 6000, older = 300

    private var all: [Planner.Exchange] = []
    private var last = Date.distantPast
    public init() {}

    public mutating func add(_ new: [Planner.Exchange], at now: Date = Date()) {
        guard !new.isEmpty else { return }
        all = (lately(at: now, isWhole: true) + new).suffix(Self.most)
        last = now
    }

    /// The oldest first.
    public func lately(at now: Date = Date()) -> [Planner.Exchange] { lately(at: now, isWhole: false) }

    private func lately(at now: Date, isWhole: Bool) -> [Planner.Exchange] {
        guard now.timeIntervalSince(last) < Self.quiet else { return [] }
        if isWhole { return all }
        var left = Self.longest, kept: [Planner.Exchange] = []
        for (age, one) in all.reversed().enumerated() {
            let isLong = age > 1 && one.answer.count > Self.older
            let short = isLong ? Planner.Exchange(question: one.question, answer: Self.cut(one.answer)) : one
            left -= short.question.count + short.answer.count
            // What you said just now is always in it.
            guard left >= 0 || age == 0 else { break }
            kept.insert(short, at: 0)
        }
        return kept
    }

    /// What was read from a page stays marked as such.
    private static func cut(_ answer: String) -> String {
        let start = String(answer.prefix(older)) + "…"
        return start.lastIndex(of: "⟦").map { !start[$0...].contains("⟧") } == true ? start + "⟧" : start
    }

    /// Nothing that holds these words goes along any more.
    public mutating func forget(_ words: String) { all.removeAll { mightBe($0.question, words) || mightBe($0.answer, words) } }
    public mutating func forget() { all = [] }
}
