import Foundation

/// The answers that a question names itself: "Which day: Monday or Tuesday?" They become buttons.
public enum NamedAnswers {
    private static let or = [" or ", " oder ", " ou ", " या ", " किंवा "]

    /// The question without them, and the answers. None if they aren't two or three short ones: a button must show the whole answer.
    public static func read(_ question: String) -> (question: String, choices: [String]) {
        let whole = question.trimmingCharacters(in: .whitespacesAndNewlines), none = (whole, [String]())
        // The colon in 9:40 has no space behind it.
        guard whole.hasSuffix("?"), let colon = whole.range(of: ": ", options: .backwards) else { return none }
        let start = whole[..<colon.lowerBound]
        var rest = String(whole[colon.upperBound...].dropLast())
        guard !start.isEmpty, let last = or.first(where: rest.contains) else { return none }
        rest = rest.replacingOccurrences(of: "," + last, with: ", ").replacingOccurrences(of: last, with: ", ")
        let all = rest.components(separatedBy: ", ").map { $0.trimmingCharacters(in: CharacterSet(charactersIn: " \"\u{201C}\u{201D}")) }
        guard (2...3).contains(all.count), Set(all).count == all.count, all.allSatisfy({ (1...18).contains($0.count) && !$0.contains(". ") }) else { return none }
        return (start + "?", all)
    }
}
