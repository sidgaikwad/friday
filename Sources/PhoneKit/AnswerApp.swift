import Foundation

/// Another AI's own app on this iPhone, asked through a shortcut that you make once.
/// Friday has no login of its own: that app answers, with your plan, and Shortcuts brings the words back.
/// ChatGPT is not here: its "Ask ChatGPT" only opens the app. It takes no question and gives no answer (app 1.2026.342, iOS 27.3).
public enum AnswerApp: String, CaseIterable, Sendable {
    case claude = "claudeapp"

    /// What builds before this saved for the ChatGPT app.
    static let oldChatGPT = "chatgptapp"

    public var id: String { rawValue }
    public var company: String { "Claude" }
    public var name: String { company + " app" }
    /// What the shortcut must be called.
    public var shortcut: String { "Friday " + company }

    public enum Back: Equatable, Sendable { case answer(String), trouble(String), cancelled }

    func link(_ words: String, _ number: UUID) -> URL? {
        func text(_ words: String) -> String { words.addingPercentEncoding(withAllowedCharacters: .alphanumerics) ?? "" }
        func back(_ how: String) -> String { text("friday://app/\(how)?id=\(number.uuidString)") }
        return URL(string: "shortcuts://x-callback-url/run-shortcut?name=\(text(shortcut))&input=text&text=\(text(words))&x-success=\(back("answer"))&x-error=\(back("trouble"))&x-cancel=\(back("cancelled"))")
    }

    /// Any app or website can open such a link, so only the number of the question that waits counts.
    static func read(_ url: URL) -> (number: UUID, back: Back)? {
        guard url.scheme == "friday", url.host() == "app", let items = URLComponents(url: url, resolvingAgainstBaseURL: false)?.queryItems else { return nil }
        func value(_ name: String) -> String? { items.first { $0.name == name }?.value }
        guard let number = value("id").flatMap(UUID.init(uuidString:)) else { return nil }
        switch url.lastPathComponent {
        case "answer": return (number, .answer(value("result") ?? ""))
        case "trouble": return (number, .trouble(value("errorMessage") ?? ""))
        case "cancelled": return (number, .cancelled)
        default: return nil
        }
    }
}
