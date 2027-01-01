import FridayCore
import Testing

@testable import Voice

/// Nothing opens the real microphone here.
private final class NoMicrophone: Microphone {
    override var isOpen: Bool { true }
    override var mayOpen: Bool { true }
}
private struct Hears: Ears {
    let name = "Made up", words: String
    func load(_ progress: @escaping @Sendable (Double) -> Void) async throws {}
    func words(in samples: [Float]) async throws -> String { words }
}

/// You said "send it", and then `happens`. True: it is sent. `nil`: it asks again.
@MainActor private func sends(moment: Double = 0.1, hearing words: String = "", _ happens: @escaping @MainActor (Conversation) async throws -> Void) async -> Bool? {
    let talk = Conversation(volume: 0, room: NoMicrophone())
    talk.ears = Hears(words: words)
    var work: Task<Bool?, Never>?
    let one = YesAloud(risk: .send, moment: moment, show: { if $0 == .listening { work?.cancel() } }, listen: { seconds in
        Task { try await happens(talk) }
        return await talk.answer(for: seconds)
    })
    work = Task { await one.answer(first: Spoken("Send it")) }
    return await work?.value
}

@Test @MainActor func silenceSends() async {
    #expect(await sends { _ in } == true)
}

@Test @MainActor func aWaitThatTheKeyEndsIsNotSilence() async {
    #expect(await sends(moment: 5) { $0.stopListening() } == nil)
}

/// The detector notices a word only after it began, here when the moment is just over.
@Test(arguments: [("Stop!", false), ("", nil)] as [(String, Bool?)]) @MainActor func aWordThatBeganIsNotSilence(words: String, sent: Bool?) async {
    #expect(await sends(hearing: words) { talk in
        try await Task.sleep(for: .seconds(0.15))
        talk.isHearing = true
        try await Task.sleep(for: .seconds(0.8))
        talk.isHearing = false
        talk.finishWait([0])
    } == sent)
}
