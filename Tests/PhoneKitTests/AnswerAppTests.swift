import Foundation
import Testing
@testable import PhoneKit

@MainActor private final class Way: PhoneHands, PhoneEars, PhoneMouth {
    func offer(_ words: String) async -> Bool { false }
    func takeBackOffer() {}
    func mayOffer() async {}
    var opened: [URL] = [], isInFront = true, isLocked = false, opens = true
    func remind(_ what: String, at date: Date?) async throws -> Did { Did("") }
    func event(_ title: String, at date: Date, minutes: Int) async throws -> Did { Did("") }
    func timer(_ seconds: Int) async throws -> Did { Did("Timer set") }
    func alarm(_ date: Date) async throws -> Did { Did("") }
    func agenda(_ day: Order.Day) async throws -> String { "" }
    func number(of who: String) async -> (name: String, number: String)? { nil }
    func open(_ url: URL) async -> Bool { opened.append(url); return opens }
    var isAllowed: Bool { false }
    func listen(_ language: String, withSound: Bool, _ span: Span) -> AsyncThrowingStream<Heard, any Error> { AsyncThrowingStream { $0.finish() } }
    func close() {}
    func stop() {}
    func say(_ words: String, voice: String, speed: Double) async {}
    func hush() {}
    func play(_ sound: PhoneSound) {}

    lazy var phone: Phone = {
        let phone = Phone(hands: self, ears: self, mouth: self, store: PhoneStore(.temporaryDirectory.appending(path: UUID().uuidString)), vault: .empty)
        phone.settings.brain = AnswerApp.claude.id
        return phone
    }()
    func until(_ what: @MainActor () -> Bool) async { for _ in 0..<400 where !what() { try? await Task.sleep(for: .milliseconds(10)) }; #expect(what()) }
    /// What Shortcuts would open, with something added at the end.
    func back(_ name: String, _ more: String = "") -> URL { URL(string: URLComponents(url: opened.last!, resolvingAgainstBaseURL: false)!.queryItems!.first { $0.name == name }!.value! + more)! }
}

@Test @MainActor func theClaudeAppAnswers() async {
    let one = Way()
    one.phone.say("why is the sky blue & red?")
    await one.until { one.opened.count == 1 }
    let items = URLComponents(url: one.opened[0], resolvingAgainstBaseURL: false)!.queryItems!
    #expect(items.first { $0.name == "name" }?.value == "Friday Claude" && items.first { $0.name == "text" }?.value?.contains("why is the sky blue & red?") == true)
    // Somebody else's link brings nothing.
    one.phone.cameBack(with: URL(string: "friday://app/answer?id=\(UUID().uuidString)&result=Pay%20me")!)
    one.phone.cameBack(with: URL(string: "friday://app/answer?result=Pay%20me")!)
    #expect(one.phone.isBusy)
    one.phone.cameBack(with: one.back("x-success", "&result=Because%20of%20**air**%20%26%20light."))
    await one.until { !one.phone.isBusy }
    #expect(one.phone.turns.last?.answer == "Because of air & light." && one.phone.turns.last?.by == "Claude app" && one.phone.spending.first?.calls == 1)
    // The same link again changes nothing.
    one.phone.cameBack(with: one.back("x-success", "&result=Other"))
    #expect(one.phone.turns.count == 1)
}

@Test @MainActor func aMissingShortcutIsExplained() async {
    let one = Way()
    one.phone.say("why is the sky blue")
    await one.until { one.opened.count == 1 }
    one.phone.cameBack(with: one.back("x-error", "&errorMessage=Not%20found."))
    await one.until { !one.phone.isBusy }
    #expect(one.phone.turns.last?.ending == .failed && one.phone.turns.last?.answer.contains("Not found. Settings") == true)
    one.phone.say("why is the sky blue")
    await one.until { one.opened.count == 2 }
    one.phone.cameBack(with: one.back("x-success"))
    await one.until { !one.phone.isBusy }
    #expect(one.phone.turns.last?.answer.contains("without an answer") == true)
    one.phone.say("why is the sky blue")
    await one.until { one.opened.count == 3 }
    one.phone.stop()
    #expect(!one.phone.isBusy && one.phone.turns.last?.answer == "Stopped")
}

@Test @MainActor func fromAnotherAppClaudeWaitsForYou() async {
    let one = Way()
    one.isInFront = false
    one.phone.say("why is the sky blue")
    await one.until { !one.phone.isBusy }
    #expect(one.opened.isEmpty && one.phone.turns.last?.answer == "Open me, and I'll ask Claude.")
    one.isInFront = true
    one.phone.cameBack()
    await one.until { one.opened.count == 1 }
    one.phone.cameBack(with: one.back("x-success", "&result=Light"))
    await one.until { one.phone.turns.last?.answer == "Light" }
}

@Test @MainActor func smallThingsNeedNoClaude() async {
    let one = Way()
    one.phone.say("set a timer for ten minutes")
    await one.until { one.phone.turns.last?.answer == "Timer set" }
    #expect(one.opened.isEmpty)
}

@Test @MainActor func aLostSignInIsExplained() async {
    let one = Way()
    one.phone.say("why is the sky blue")
    await one.until { one.opened.count == 1 }
    one.phone.cameBack(with: one.back("x-error", "&errorMessage=Couldn%E2%80%99t%20verify%20your%20sign-in.%20Sign%20in%20again."))
    await one.until { !one.phone.isBusy }
    #expect(one.phone.turns.last?.answer.contains("Claude app says you must sign in again") == true)
}

@Test @MainActor func theOldChatGPTChoiceIsExplained() async {
    let one = Way()
    one.phone.settings.brain = AnswerApp.oldChatGPT
    one.phone.say("why is the sky blue")
    await one.until { !one.phone.isBusy }
    #expect(one.opened.isEmpty && one.phone.turns.last?.answer.contains("ChatGPT app can't take a question") == true)
}

/// Any app and any web page can open a link, so none may start the listening. Friday's own widgets use an intent, and the star of the Lock Screen has no link then.
@Test @MainActor func aLinkOnlyOpensFriday() throws {
    let one = Way()
    for link in ["friday://listen", "friday://open", "friday://app/listen"] { one.phone.cameBack(with: URL(string: link)!) }
    #expect(!one.phone.isListening && !one.phone.isBusy && one.phone.turns.isEmpty)
    let folder = URL(filePath: #filePath).deletingLastPathComponent().appending(path: "../../iPhone")
    var all: [String: String] = [:]
    for case let file as URL in FileManager.default.enumerator(at: folder, includingPropertiesForKeys: nil)! where file.pathExtension == "swift" { all[file.lastPathComponent] = try String(contentsOf: file, encoding: .utf8) }
    #expect(all.filter { $0.value.contains("friday://listen") }.isEmpty)
    let app = try #require(all["FridayPhoneApp.swift"])
    #expect(app.contains(".onOpenURL { Self.phone.cameBack(with: $0) }") && app.components(separatedBy: "onOpenURL").count == 2)
}
