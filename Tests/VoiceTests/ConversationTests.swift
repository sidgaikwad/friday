import FridayCore
import Foundation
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

/// A microphone that works, in a silent room.
@MainActor private func silence(_ talk: Conversation) async throws {
    for _ in 0..<40 { talk.listened = (talk.listened.seconds + 0.05, .now); try await Task.sleep(for: .milliseconds(50)) }
}

@Test @MainActor func silenceSends() async {
    #expect(await sends(silence) == true)
}

/// No sound at all is no silence, and a microphone that was changed in between may have missed a "stop".
@Test @MainActor func aMicrophoneThatGoesAwaySendsNothing() async {
    #expect(await sends { _ in } == nil)
    #expect(await sends { talk in talk.reopen(); try await silence(talk) } == nil)
}

/// Headphones may need a second until they hear. A "stop" has its whole time from then on.
@Test @MainActor func theMomentBeginsWhenTheMicrophoneHears() async {
    #expect(await sends(hearing: "Stop") { talk in
        try await Task.sleep(for: .seconds(1))
        talk.listened = (0.2, .now)
        try await Task.sleep(for: .seconds(0.2))
        talk.finishWait([0])
    } == false)
}

/// "Send it. No, stop!": the second one comes while the first is still being turned into words.
@Test @MainActor func aStopRightBehindTheYesCounts() async {
    let talk = Conversation(volume: 0, room: NoMicrophone())
    talk.ears = Hears(words: "Stop")
    talk.behind = [0]
    #expect(await talk.answer(for: 5)?.words == "Stop")
}

/// You answer, and at once the page that learns your voice listens. After that nobody needs the microphone.
@Test(.timeLimit(.minutes(1))) @MainActor func theMicrophoneNeverStaysOpenForNobody() async throws {
    let talk = Conversation(volume: 0, room: NoMicrophone())
    talk.ears = Hears(words: "Yes")
    Task { try await Task.sleep(for: .seconds(0.1)); talk.finishWait([0]) }
    #expect(await talk.answer(for: 5)?.words == "Yes" && talk.stays)
    Task { try await Task.sleep(for: .seconds(1)); talk.behind = [0]; talk.stopListening() }
    #expect(await talk.sound(for: 5) == nil)
    for _ in 0..<50 where talk.stays { try await Task.sleep(for: .milliseconds(100)) }
    #expect(!talk.stays && talk.behind == nil)
}

/// Somebody was talking when the microphone went away: the end of that never comes, and the wait ends all the same.
@Test(.timeLimit(.minutes(1))) @MainActor func aSentenceWithoutAnEndIsNotWaitedForForEver() async {
    #expect(await sends { talk in talk.isHearing = true; talk.listened = (1, .now) } == nil)
}

@Test @MainActor func aWaitThatTheKeyEndsIsNotSilence() async {
    #expect(await sends(moment: 5) { $0.stopListening() } == nil)
    // The Mac was busy, so the key comes through only when the moment (here 0.1 s) is over. Short, because every other test waits meanwhile.
    #expect(await sends(moment: -0.5) { talk in usleep(150_000); talk.stopListening() } == nil)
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

/// Your voice was lost: whoever says yes, it isn't you.
@Test @MainActor func withoutYourPrintNobodyIsYou() async {
    let talk = Conversation(volume: 0, room: NoMicrophone())
    (talk.ears, talk.mine, talk.behind) = (Hears(words: "Yes, send it"), [], [0])
    #expect(await talk.answer(for: 5)?.isYours == false)
}

// MARK: The seconds after an answer

/// You began in time and talk longer than the time lasts: it waits for the end of it, and until it knows the words.
@Test(.timeLimit(.minutes(1))) @MainActor func whoeverBeganInTimeMayFinish() async throws {
    let talk = Conversation(volume: 0, room: NoMicrophone())
    // The microphone goes on, however busy the Mac is.
    (talk.isHearing, talk.hearingSince, talk.listened) = (true, .now, (1, .now.addingTimeInterval(50)))
    var isOver = false
    Task {
        try await Task.sleep(for: .seconds(0.5))
        (talk.isHearing, talk.isUnderstanding) = (false, true)
        try await Task.sleep(for: .seconds(0.3))
        (talk.isUnderstanding, isOver) = (false, true)
    }
    await talk.quiet(until: .now.addingTimeInterval(0.1))
    #expect(isOver)
}

/// Silence, a voice that came too late, such as a television, and a microphone that went away in the middle of a word: none of them keeps it open.
@Test(.timeLimit(.minutes(1))) @MainActor func nothingElseKeepsItOpen() async throws {
    for (since, heard) in [(nil, 0.0), (0.4, 0.0), (0, -5)] as [(Double?, Double)] {
        let talk = Conversation(volume: 0, room: NoMicrophone()), began = Date(), end = began.addingTimeInterval(0.2)
        if let since { (talk.isHearing, talk.hearingSince, talk.listened) = (true, began.addingTimeInterval(since), (1, .now.addingTimeInterval(heard))) }
        await talk.quiet(until: end)
        #expect(Date().timeIntervalSince(began) < 2)
    }
}
