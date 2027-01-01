import Foundation
import Testing
@testable import Brains

private func said(_ run: () throws -> Void) -> String { do { try run(); return "" } catch { return "\(error)" } }
private let answer = #"{"type":"item.completed","item":{"id":"1","type":"agent_message","text":"hi"}}"#
private let warning = #"{"type":"item.completed","item":{"id":"0","type":"error","message":"Code Mode is unavailable"}}"#

@Test func onlyAWholeAnswerFromChatGPTCounts() throws {
    let end = #"{"type":"turn.completed","usage":{"input_tokens":2755,"cached_input_tokens":2560,"output_tokens":31}}"#
    #expect(try ChatGPTPlan.read(Data([warning, answer, end].joined(separator: "\n").utf8)) == .init(text: "hi", tokensIn: 2755, tokensOut: 31))
    #expect(said { _ = try ChatGPTPlan.read(Data([warning, answer].joined(separator: "\n").utf8)) } == "ChatGPT's answer was cut off")
    #expect(said { _ = try ChatGPTPlan.read(Data([warning, end].joined(separator: "\n").utf8)) } == "ChatGPT gave no answer")
    #expect(said { _ = try ChatGPTPlan.read(Data(#"{"type":"turn.failed","error":{"message":"You've hit your usage limit."}}"#.utf8)) } == "ChatGPT said: You've hit your usage limit.")
    #expect(said { _ = try ChatGPTPlan.read(Data("oops".utf8)) } == "I couldn't read ChatGPT's answer")
}

@Test func anAPIKeyIsNotYourChatGPTPlan() {
    #expect(said { try ChatGPTPlan.check("Logged in using ChatGPT\n") } == "")
    #expect(said { try ChatGPTPlan.check("Logged in using an API key - sk-***") }.contains("API key"))
    #expect(said { try ChatGPTPlan.check("Not logged in") }.contains("sign in"))
}

@Test func chatGPTGetsNoToolsAndYourWordsStayOutOfTheCommand() {
    let all = ChatGPTPlan.arguments(in: URL(filePath: "/tmp/x"), model: "gpt-6-luna", picture: true)
    for one in ["--ephemeral", "--ignore-user-config", "--ignore-rules", "read-only", "gpt-6-luna", "/tmp/x/picture.png", "web_search=\"disabled\"", "agents.enabled=false"] { #expect(all.contains(one), "\(one)") }
    for tool in ["shell_tool", "unified_exec", "computer_use", "browser_use", "apps", "plugins", "hooks", "code_mode_host"] { #expect(zip(all, all.dropFirst()).contains { $0 == ("--disable", tool) }, "\(tool)") }
    #expect(all.last == "-" && !ChatGPTPlan.arguments(in: URL(filePath: "/tmp/x"), model: "a", picture: false).contains("--image"))
}

/// A tool that ends at once never reads what it gets. That must be no answer, and not the end of Friday.
@Test func aToolThatReadsNothingDoesNotEndFriday() async throws {
    let said = try await SignedInTool.run(URL(filePath: "/bin/sh"), who: "ChatGPT", input: String(repeating: "a", count: 1_000_000)) { _ in ["-c", "echo no"] }
    #expect(String(decoding: said, as: UTF8.self) == "no\n")
}
