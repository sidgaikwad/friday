import AppIntents

/// Send, or ✓, on the star over other apps and on the Lock Screen. iOS runs it in Friday itself.
struct YesIntent: LiveActivityIntent {
    static let title: LocalizedStringResource = "Say yes to Friday"
    static let isDiscoverable = false
    /// Nobody else may send something from your locked iPhone.
    static let authenticationPolicy: IntentAuthenticationPolicy = .requiresAuthentication
    /// The app says what an answer does: yes or no, and to which question. In the widget it stays empty.
    @MainActor static var act: ((Bool, Int) -> Void)?
    @Parameter(title: "Question") var question: Int

    init() {}
    init(_ question: Int) { self.question = question }

    @MainActor func perform() async throws -> some IntentResult {
        Self.act?(true, question)
        return .result()
    }
}

/// ✕. A no needs no Face ID.
struct NoIntent: LiveActivityIntent {
    static let title: LocalizedStringResource = "Say no to Friday"
    static let isDiscoverable = false
    @Parameter(title: "Question") var question: Int

    init() {}
    init(_ question: Int) { self.question = question }

    @MainActor func perform() async throws -> some IntentResult {
        YesIntent.act?(false, question)
        return .result()
    }
}
