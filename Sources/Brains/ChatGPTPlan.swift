#if os(macOS)
import Foundation
import FridayCore

/// ChatGPT through Codex, OpenAI's own tool. It comes inside the ChatGPT app, and uses the plan you are signed in to there.
///
/// Every tool that can be switched off is off, your settings are left out, and it gets an empty folder, so it can only answer.
/// The conversation isn't saved. One thing can't be left out: your own `~/.codex/AGENTS.md`, if you have one.
public struct ChatGPTPlan: Brain {
    public let name = "your ChatGPT plan"
    public static let models = [
        (id: "gpt-6.2-sol", name: "GPT-6.2 Sol", about: "The usual one"),
        (id: "gpt-6.1-terra", name: "GPT-6.1 Terra", about: "Good with pictures"),
        (id: "gpt-6-luna", name: "GPT-6 Luna", about: "Uses less of your plan"),
    ]
    private let program: URL
    private let model: String

    public static func find() -> String? {
        let home = NSHomeDirectory()
        return ["/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex", home + "/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex", "/opt/homebrew/bin/codex", "/usr/local/bin/codex", home + "/.local/bin/codex"]
            .first { FileManager.default.isExecutableFile(atPath: $0) }
    }

    /// Asks Codex how it is signed in. That uses nothing from your plan.
    public init(at path: String, model: String? = nil) async throws {
        self.model = model ?? Self.models[0].id
        program = URL(filePath: path)
        // It says so on the error line, which goes into the answer here.
        let said = try await SignedInTool.run(URL(filePath: "/bin/sh"), who: "ChatGPT", input: "") { _ in ["-c", "exec \"$0\" login status 2>&1", path] }
        try Self.check(String(decoding: said, as: UTF8.self))
    }

    static func check(_ status: String) throws {
        if status.contains("Logged in using ChatGPT") { return }
        // An API key would be billed, and it isn't your plan.
        throw BrainTrouble(status.contains("Logged in") ? "Codex is signed in with an API key, not with your ChatGPT plan" : "You aren't signed in to ChatGPT on this Mac. Open the ChatGPT app and sign in")
    }

    public func answer(system: String, prompt: String) async throws -> BrainAnswer { try await answer(system, prompt, nil) }
    public func answer(system: String, prompt: String, picture: Data) async throws -> BrainAnswer { try await answer(system, prompt, picture) }

    private func answer(_ system: String, _ prompt: String, _ picture: Data?) async throws -> BrainAnswer {
        // Both go in by the back door, because other programs can see a command's words.
        var files = ["friday.txt": Data((system + "\n\nIf there is a text marked AGENTS.md, it is for other work. Ignore it.").utf8)]
        files["picture.png"] = picture
        let out = try await SignedInTool.run(program, who: "ChatGPT", files: files, input: prompt) { Self.arguments(in: $0, model: model, picture: picture != nil) }
        return try Self.read(out)
    }

    static let off = ["apps", "browser_use", "browser_use_external", "browser_use_full_cdp_access", "code_mode_host", "computer_use", "defer_async_user_messaging", "goals", "hooks", "image_generation", "in_app_browser", "model_catalog_in_context", "model_catalog_lookup", "multi_agent", "plugins", "remote_plugin", "shell_snapshot", "shell_tool", "skill_mcp_dependency_install", "sleep_tool", "tool_suggest", "unified_exec", "view_image", "workspace_dependencies"]

    static func arguments(in folder: URL, model: String, picture: Bool) -> [String] {
        let settings = [
            "model_instructions_file=\"\(folder.appending(path: "friday.txt").path)\"", "model_reasoning_effort=\"low\"", "approval_policy=\"never\"", "web_search=\"disabled\"",
            "project_doc_max_bytes=0", "skills.include_instructions=false", "include_permissions_instructions=false", "include_environment_context=false", "include_apps_instructions=false", "include_collaboration_mode_instructions=false",
            "agents.enabled=false", "features.multi_agent_v2.disable_native_tools=true", "features.multi_agent_v2.usage_hint_enabled=false",
        ]
        return ["exec", "--json", "--ephemeral", "--ignore-user-config", "--ignore-rules", "--skip-git-repo-check", "--sandbox", "read-only"]
            + (picture ? ["--image", folder.appending(path: "picture.png").path] : [])
            + ["--model", model] + off.flatMap { ["--disable", $0] } + settings.flatMap { ["-c", $0] } + ["-"]
    }

    static func read(_ data: Data) throws -> BrainAnswer {
        struct Line: Decodable {
            struct Item: Decodable { let type: String, text: String? }
            struct Usage: Decodable { let input_tokens: Int, output_tokens: Int }
            struct Trouble: Decodable { let message: String? }
            let type: String, item: Item?, usage: Usage?, error: Trouble?, message: String?
        }
        let lines = data.split(separator: 10).compactMap { try? JSONDecoder().decode(Line.self, from: $0) }
        guard !lines.isEmpty else { throw BrainTrouble("I couldn't read ChatGPT's answer") }
        if let failed = lines.last(where: { $0.type == "turn.failed" }) { throw BrainTrouble("ChatGPT said: \(failed.error?.message ?? "nothing")") }
        // Without the end, the answer may be cut off.
        guard let end = lines.last(where: { $0.type == "turn.completed" }) else { throw BrainTrouble(lines.last { $0.type == "error" }?.message.map { "ChatGPT said: \($0)" } ?? "ChatGPT's answer was cut off") }
        guard let text = lines.last(where: { $0.item?.type == "agent_message" })?.item?.text, !text.isEmpty else { throw BrainTrouble("ChatGPT gave no answer") }
        return BrainAnswer(text: text, tokensIn: end.usage?.input_tokens ?? 0, tokensOut: end.usage?.output_tokens ?? 0)
    }
}
#endif
