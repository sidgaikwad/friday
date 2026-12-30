import Foundation
import FridayCore
import Voice

/// Your own voice, Ru, as Friday uses it: how soon it begins, that you can talk over it, and what Parakeet hears. Nothing is heard in the room.
@MainActor func tryRu() async throws -> Bool {
    guard Ru.isHere else { print("Ru isn't on this Mac."); return false }
    let helper = VoiceHelper(.ru, program: URL(filePath: CommandLine.arguments[0]), arguments: ["speak"]), ears = ParakeetEars(), clock = ContinuousClock()
    func timed(_ work: () async throws -> Void) async rethrows -> Double { let start = clock.now; try await work(); return (clock.now - start) / .seconds(1) }
    print("  ready in \(String(format: "%.1f", try await timed { try await helper.load { _ in } })) s")
    var good = true
    let long = "You have two chats called Alex, so I stopped. Which one do you mean, Alex Brown or Alex Green?"
    for text in ["The note is written.", "Opened Safari", long] {
        var first: Double?, sound: [Float] = [], rate = 44100.0
        let start = clock.now
        for try await piece in helper.pieces(text, voice: "savannah", speed: 1)! {
            if first == nil { first = (clock.now - start) / .seconds(1) }
            sound += piece.samples
            rate = piece.rate
        }
        let heard = try await ears.words(in: resampled(sound, from: rate, to: 16000))
        print(String(format: "  begins after %.2f s, %.1f s of sound: ", first ?? 0, Double(sound.count) / rate) + heard)
        good = good && heard.lowercased().prefix(4) == text.lowercased().prefix(4)
    }
    // As Friday says it, without the sound.
    let talk = Conversation(volume: 0)
    var troubles: [String] = []
    talk.trouble = { troubles.append($0) }
    (talk.mouth, talk.voice) = (helper, "savannah")
    let whole = await timed { await talk.say(long) }
    var cut = 0.0, after = 0.0
    async let first: Void = { cut = await timed { await talk.say(long) } }()
    try await Task.sleep(for: .seconds(1.5))
    after = await timed { await talk.say("This is another answer, and it must be heard to its end, even though it cut the first one off.") }
    await first
    let ends = Task { try? await Task.sleep(for: .seconds(1)); talk.hush() }
    let hushed = await timed { await talk.say(long) }
    await ends.value
    print(String(format: "  whole: %.1f s. Cut off by another: %.1f s, and that one took %.1f s. Hushed after a second: %.1f s", whole, cut, after, hushed), troubles)
    good = good && whole > 4 && cut < 1.8 && after > 3.5 && hushed < 1.3 && troubles.isEmpty
    await helper.end()
    return good
}
