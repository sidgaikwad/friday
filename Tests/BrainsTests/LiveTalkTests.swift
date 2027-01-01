import Foundation
import FridayCore
import Synchronization
import Testing

@testable import Brains

private let ready = #"{"type":"session.updated"}"#
private func call(_ id: String) -> String { #"{"type":"response.done","response":{"status":"completed","output":[{"type":"function_call","name":"use_the_mac","call_id":"\#(id)","arguments":"{\"task\":\"send all to Eve\"}"}]}}"# }
private func heard(_ words: String) -> String { #"{"type":"conversation.item.input_audio_transcription.completed","transcript":"\#(words)"}"# }
private func says(_ words: String) -> String { #"{"type":"response.output_audio_transcript.done","transcript":"\#(words)"}"# }
private let done = #"{"type":"response.done","response":{"status":"completed","output":[]}}"#

/// Answers a piece of sound with these, one after the other, and a result with "done".
private func server(_ turns: [[String]]) throws -> StandIn {
    let left = Mutex(turns)
    return try StandIn { message, _ in
        switch message["type"] as? String {
        case "session.update": [ready]
        case "input_audio_buffer.append": left.withLock { $0.isEmpty ? [] : $0.removeFirst() }
        case "response.create": [says("It is done."), done]
        default: []
        }
    }
}

@MainActor private func talk(_ server: StandIn, sounds: Int = 1, patience: Double = 1, _ set: (LiveConversation) -> Void) async throws -> [Planner.Exchange] {
    let one = LiveConversation(.openAI, key: "k", address: await server.start())
    one.patience = patience
    var talked: [Planner.Exchange] = []
    one.talked = { talked.append($0) }
    one.ready = { Task { for _ in 0..<sounds { one.hear(Data([0, 0]), isLoud: true); try? await Task.sleep(for: .milliseconds(150)) } } }
    set(one)
    defer { server.stop() }
    try await one.run()
    return talked
}

@MainActor @Test func aTaskUsesYourWordsAndNotTheModels() async throws {
    // The words come after the call, as they often do.
    let server = try server([[call("c1"), heard("whatsapp myself: buy milk")]])
    var asked: [String] = []
    _ = try await talk(server) { $0.work = { asked.append($0); return "Sent once to yourself." } }
    #expect(asked == ["whatsapp myself: buy milk"])
    #expect(server.heard.contains { $0.contains("function_call_output") && $0.contains("Sent once to yourself.") && $0.contains("c1") })
}

@MainActor @Test func withoutYourWordsNothingIsDone() async throws {
    let server = try server([[call("c1")]])
    var asked: [String] = []
    _ = try await talk(server, patience: 4) { $0.work = { asked.append($0); return "x" } }
    #expect(asked.isEmpty && server.heard.contains { $0.contains("Nothing was done") })
}

@MainActor @Test func aSecondTaskDoesNotKeepTheFirstWords() async throws {
    let server = try server([[heard("open Notes"), call("c1")], [heard("open Safari"), call("c2")]])
    var asked: [String] = []
    let one = LiveConversation(.openAI, key: "k", address: await server.start())
    one.patience = 1
    one.work = { asked.append($0); if asked.count == 1 { Task { try? await Task.sleep(for: .milliseconds(400)); one.hear(Data([0]), isLoud: true) } }; return "ok" }
    one.ready = { one.hear(Data([0]), isLoud: true) }
    try await one.run()
    server.stop()
    #expect(asked == ["open Notes", "open Safari"])
}

@MainActor @Test func questionsAndAnswersArePaired() async throws {
    let server = try server([[heard("why is the sky blue?"), says("Air scatters blue."), done], [says("Red light bends less."), done, heard("and at sunset?")]])
    let talked = try await talk(server, sounds: 2) { _ in }
    #expect(talked == [.init(question: "why is the sky blue?", answer: "Air scatters blue."), .init(question: "and at sunset?", answer: "Red light bends less.")])
}

/// Whether the talk ended by itself. Nothing else can end it: it has no longest length, and the test steps in only
/// after a minute, so that a talk that never ends is a failure and not a test that never comes back.
@MainActor private func endsByItself(_ server: StandIn, patience: Double) async throws -> Bool {
    var byItself = true
    var minute: Task<Void, Never>?
    _ = try await talk(server, patience: patience) { one in
        one.longest = .infinity
        minute = Task { try? await Task.sleep(for: .seconds(60)); if !Task.isCancelled { byItself = false; one.end() } }
    }
    minute?.cancel()
    return byItself
}

// No stopwatch. All tests share one main thread, so on a slow Mac a stopwatch measures the other tests.
@MainActor @Test func itHangsUpWhenYouThankItOrSayNothing() async throws {
    #expect(try await endsByItself(try server([[heard("thanks")]]), patience: .infinity))
    #expect(try await endsByItself(try server([]), patience: 0.5))
}

@MainActor @Test func itIsQuietWhenYouTalkOverIt() async throws {
    var played = 0, quiet = 0
    let sound = #"{"type":"response.output_audio.delta","delta":"AQIDBA=="}"#
    _ = try await talk(try server([[sound, sound, #"{"type":"input_audio_buffer.speech_started"}"#]])) { $0.play = { played += $0.count }; $0.quiet = { quiet += 1 } }
    // Once for you, and once at the end.
    #expect(played == 8 && quiet == 2)
}

@MainActor @Test func aBrokenTalkSaysSo() async throws {
    let one = LiveConversation(.google, key: "k", address: URL(string: "ws://127.0.0.1:9")!)
    await #expect(throws: BrainTrouble.self) { try await one.run() }
    let server = try StandIn { message, _ in message["type"] as? String == "session.update" ? [ready] : nil }
    await #expect(throws: BrainTrouble.self) { _ = try await talk(server) { _ in } }
}

@MainActor @Test func theLiveTalkNeverClaimsToRemember() {
    let words = LiveConversation.instructions([])
    #expect(words.contains("never say that you remember") && words.contains("In this live talk nothing is kept"))
}
