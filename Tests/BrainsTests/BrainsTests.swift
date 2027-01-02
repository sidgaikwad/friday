import Foundation
import Testing

@testable import Brains

private func trouble(_ work: () throws -> Void) -> String {
    do { try work() } catch { return "\(error)" }
    return "no trouble"
}

@Test func theAPIRequestIsShapedAsTheDocsSay() throws {
    let request = try ClaudeAPI(key: "test-key").request(system: "SYS", prompt: "ASK")
    #expect(request.url?.absoluteString == "https://api.anthropic.com/v1/messages")
    #expect(request.value(forHTTPHeaderField: "x-api-key") == "test-key")
    #expect(request.value(forHTTPHeaderField: "anthropic-version") == "2026-10-21")
    let data = try #require(request.httpBody)
    let body = try #require(try JSONSerialization.jsonObject(with: data) as? [String: Any])
    #expect(body["model"] as? String == "claude-opus-5-6")
    #expect(body["fallbacks"] as? String == "default")
    #expect((body["output_config"] as? [String: String]) == ["effort": "low"])
    let message = try #require((body["messages"] as? [[String: Any]])?.first)
    #expect(message["role"] as? String == "user" && message["content"] as? [[String: String]] == [["type": "text", "text": "ASK"]])
    #expect(Set(body.keys) == ["model", "max_tokens", "system", "messages", "output_config", "fallbacks"])
}

private func api(_ stop: String) -> Data {
    Data(#"{"content":[{"type":"thinking","thinking":""},{"type":"text","text":"hi"}],"stop_reason":"\#(stop)","usage":{"input_tokens":5,"output_tokens":2}}"#.utf8)
}

@Test func onlyAWholeAnswerFromTheAPICounts() throws {
    #expect(try ClaudeAPI.read(api("end_turn"), status: 200) == .init(text: "hi", tokensIn: 5, tokensOut: 2))
    #expect(trouble { _ = try ClaudeAPI.read(api("max_tokens"), status: 200) } == "Claude's answer was cut off")
    #expect(trouble { _ = try ClaudeAPI.read(api("refusal"), status: 200) } == "Claude declined this request")
    #expect(trouble { _ = try ClaudeAPI.read(Data(), status: 401) } == "Claude didn't accept the API key")
    #expect(trouble { _ = try ClaudeAPI.read(Data(#"{"error":{"type":"x","message":"busy"}}"#.utf8), status: 529) }.contains("busy"))
}

private func code(_ stop: String, error: Bool = false) -> Data {
    Data(#"{"is_error":\#(error),"result":"hi","stop_reason":"\#(stop)","total_cost_usd":0.01,"usage":{"input_tokens":2,"cache_creation_input_tokens":600,"cache_read_input_tokens":0,"output_tokens":4}}"#.utf8)
}

@Test func onlyAWholeAnswerFromClaudeCodeCounts() throws {
    #expect(try ClaudeCode.read(code("end_turn")) == .init(text: "hi", tokensIn: 602, tokensOut: 4, dollars: 0.01))
    #expect(trouble { _ = try ClaudeCode.read(code("max_tokens")) } == "Claude's answer was cut off")
    #expect(trouble { _ = try ClaudeCode.read(code("end_turn", error: true)) } == "Claude Code said: hi")
    #expect(trouble { _ = try ClaudeCode.read(Data("oops".utf8)) } == "I couldn't read Claude Code's answer")
}

@Test func claudeCodeGetsNoToolsAndNoneOfYourThings() {
    let arguments = ClaudeCode.arguments(system: "SYS")
    #expect(arguments.contains("--safe-mode"))
    #expect(arguments.firstIndex(of: "--tools").map { arguments[$0 + 1] } == "")
    #expect(arguments.contains("--no-session-persistence"))
    #expect(ClaudeCode.arguments(system: "SYS", model: "claude-haiku-5-5").contains("claude-haiku-5-5"))
}

@Test func claudeCodeSaysHowFullThePlanIs() throws {
    let limits = #"{"type":"rate_limit_event","rate_limit_info":{"status":"allowed","unifiedWindows":{"five_hour":{"utilization":0.1,"resetsAt":1798591800},"seven_day":{"utilization":0.21,"resetsAt":1798822800}}}}"#
    let answer = try ClaudeCode.read(Data((limits + "\n").utf8) + code("end_turn"))
    #expect(answer.text == "hi")
    #expect(answer.planUse?.fiveHours == .init(used: 0.1, resets: Date(timeIntervalSince1970: 1798591800)))
    #expect(answer.planUse?.week?.used == 0.21)
}

@Test func claudeCodeGetsAPictureBesideTheWords() throws {
    let line = try ClaudeCode.input("ASK", picture: Data([1, 2, 3]))
    #expect(line.hasSuffix("\n") && line.filter { $0 == "\n" }.count == 1)
    #expect(line.contains("AQID") && line.contains("ASK"))
}

@Test func anotherModelCanBePicked() throws {
    func body(_ request: URLRequest) throws -> [String: Any] {
        let data = try #require(request.httpBody)
        return try #require(try JSONSerialization.jsonObject(with: data) as? [String: Any])
    }
    let fable = try ClaudeAPI(key: "k", model: "claude-fable-5-2").request(system: "S", prompt: "P")
    #expect(try body(fable)["model"] as? String == "claude-fable-5-2" && body(fable)["fallbacks"] as? String == "default")
    let haiku = try ClaudeAPI(key: "k", model: "claude-haiku-5-5").request(system: "S", prompt: "P")
    #expect(try body(haiku)["fallbacks"] == nil && haiku.value(forHTTPHeaderField: "anthropic-beta") == nil)
    #expect(try body(ChatAPI(.google, key: "k", model: "other").request(system: "S", prompt: "P"))["model"] as? String == "other")
    #expect(BrainModel.claude[0].id == plannerModel)
}

#if os(macOS)
/// Each question starts Claude Code anew. Its own updates and reports would make you wait every time.
@Test func claudeCodeOnlyAnswers() async throws {
    let program = FileManager.default.temporaryDirectory.appending(path: "claude-\(UUID().uuidString)")
    defer { try? FileManager.default.removeItem(at: program) }
    try Data("""
        #!/bin/sh
        if [ "$1" = auth ]; then echo '{"loggedIn":true,"authMethod":"claude.ai","subscriptionType":"max"}'; exit; fi
        echo "{\\"type\\":\\"result\\",\\"is_error\\":false,\\"stop_reason\\":\\"end_turn\\",\\"result\\":\\"quiet: $CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC, key: $ANTHROPIC_API_KEY\\"}"
        """.utf8).write(to: program)
    try FileManager.default.setAttributes([.posixPermissions: 0o700], ofItemAtPath: program.path)
    let brain = try await ClaudeCode(at: program.path)
    #expect(try await brain.answer(system: "", prompt: "Hello").text == "quiet: 1, key: ")
}
#endif
