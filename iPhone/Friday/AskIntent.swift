import AppIntents
import PhoneKit
import PhoneUI

/// "Hey Friday" while Friday is behind, or isn't even running: iOS hears it (Vocal Shortcuts), or you press for it (Action button, Back Tap).
/// The star comes up and listens, and you stay where you are. Friday only comes to the front to open another app.
struct HeyIntent: AudioRecordingIntent, LiveActivityIntent {
    static let title: LocalizedStringResource = "Hey Friday"
    static let description = IntentDescription("Friday listens right where you are, with the star on top. It opens only if another app is needed.")
    @available(iOS 26.0, *) static var supportedModes: IntentModes { [.background, .foreground(.dynamic)] }

    @MainActor func perform() async throws -> some IntentResult {
        let phone = FridayPhoneApp.phone
        guard phone.takesCalls else { return .result() }
        phone.holdStar()
        defer {
            letGoOfSound(phone, hasStar: FridayPhoneApp.lockStar.isThere)
            phone.letGoOfStar()
        }
        guard await phone.calledFromOutside() else { return .result() }
        guard #available(iOS 26.0, *) else { await phone.staysBehind(); return .result() }
        do { try await continueInForeground(alwaysConfirm: false) } catch { await phone.staysBehind() }
        return .result()
    }
}

/// Asks without opening the app: "Hey Siri, ask Friday".
struct AskIntent: AppIntent {
    static let title: LocalizedStringResource = "Ask Friday"
    static let description = IntentDescription("A question, or something small to do, such as a reminder. Friday answers without opening.")
    @Parameter(title: "What", requestValueDialog: "What can I do for you?") var words: String

    @MainActor func perform() async throws -> some IntentResult & ReturnsValue<String> & ProvidesDialog {
        let answer = await FridayPhoneApp.phone.quietly(words)
        return .result(value: answer, dialog: "\(answer)")
    }
}

struct FridayShortcuts: AppShortcutsProvider {
    static var appShortcuts: [AppShortcut] {
        AppShortcut(intent: HeyIntent(), phrases: ["Hey \(.applicationName)", "Wake \(.applicationName)"], shortTitle: "Hey Friday", systemImageName: "waveform")
        AppShortcut(intent: TalkIntent(), phrases: ["Talk to \(.applicationName)", "Open \(.applicationName) and listen"], shortTitle: "Talk", systemImageName: "sparkle")
        AppShortcut(intent: AskIntent(), phrases: ["Ask \(.applicationName)", "Ask \(.applicationName) something"], shortTitle: "Ask", systemImageName: "text.bubble")
    }
}
