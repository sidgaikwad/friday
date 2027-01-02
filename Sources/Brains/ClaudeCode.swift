#if os(macOS)
import Foundation
import FridayCore

/// Claude through the Claude Code you are signed in to on this Mac.
///
/// It gets no tools, none of your settings, notes or plugins, and an empty folder,
/// so it can only answer. The conversation isn't saved.
public struct ClaudeCode: Brain {
    public let name: String
    private let program: URL
    private let model: String

    /// Where Claude Code usually is. An app doesn't know the Terminal's places.
    public static func find() -> String? {
        let home = NSHomeDirectory()
        let node = (try? FileManager.default.contentsOfDirectory(atPath: home + "/.nvm/versions/node"))?.sorted().reversed().map { home + "/.nvm/versions/node/\($0)/bin/claude" } ?? []
        return ([home + "/.local/bin/claude", home + "/.claude/local/claude", "/opt/homebrew/bin/claude", "/usr/local/bin/claude", home + "/.local/share/mise/shims/claude", home + "/.volta/bin/claude"] + node)
            .first { FileManager.default.isExecutableFile(atPath: $0) }
    }

    /// Asks Claude Code how it is signed in. That uses nothing from your plan.
    public init(at path: String, model: String? = nil) async throws {
        self.model = model ?? plannerModel
        program = URL(filePath: path)
        guard FileManager.default.isExecutableFile(atPath: path) else { throw BrainTrouble("I can't find Claude Code on this Mac") }
        struct Status: Decodable { let loggedIn: Bool, authMethod: String?, subscriptionType: String? }
        let out = try await Self.run(program, ["auth", "status"], input: "")
        guard let status = try? JSONDecoder().decode(Status.self, from: out), status.loggedIn else {
            throw BrainTrouble("Claude Code isn't signed in")
        }
        // Never call it your subscription unless it is.
        name = status.authMethod == "claude.ai"
            ? "your Claude subscription (\(status.subscriptionType ?? "unknown plan"))"
            : "Claude Code, signed in another way (\(status.authMethod ?? "unknown"))"
    }

    // The request goes in by the back door, because other programs can see a command's words.
    public func answer(system: String, prompt: String) async throws -> BrainAnswer { try await answer(system, prompt, nil) }
    public func answer(system: String, prompt: String, picture: Data) async throws -> BrainAnswer { try await answer(system, prompt, picture) }

    private func answer(_ system: String, _ prompt: String, _ picture: Data?) async throws -> BrainAnswer {
        try Self.read(try await Self.run(program, Self.arguments(system: system, model: model), input: Self.input(prompt, picture: picture)))
    }

    static func input(_ prompt: String, picture: Data?) throws -> String {
        struct Line: Encodable {
            struct Source: Encodable { var type = "base64", media_type = "image/png"; let data: String }
            struct Block: Encodable { let type: String; var text: String?; var source: Source? }
            struct Message: Encodable { var role = "user"; let content: [Block] }
            var type = "user"
            let message: Message
        }
        let blocks = (picture.map { [Line.Block(type: "image", source: .init(data: $0.base64EncodedString()))] } ?? []) + [Line.Block(type: "text", text: prompt)]
        return String(decoding: try JSONEncoder().encode(Line(message: .init(content: blocks))), as: UTF8.self) + "\n"
    }

    static func arguments(system: String, model: String = plannerModel) -> [String] {
        ["-p", "--safe-mode", "--tools", "", "--strict-mcp-config", "--disable-slash-commands", "--no-session-persistence",
         "--model", model, "--effort", "low", "--input-format", "stream-json", "--output-format", "stream-json", "--verbose", "--system-prompt", system]
    }

    static func read(_ data: Data) throws -> BrainAnswer {
        struct Reply: Decodable {
            struct Usage: Decodable { let input_tokens: Int, output_tokens: Int, cache_creation_input_tokens: Int?, cache_read_input_tokens: Int? }
            let is_error: Bool, result: String?, stop_reason: String?, total_cost_usd: Double?, usage: Usage?
        }
        struct Limits: Decodable {
            struct Window: Decodable { let utilization: Double?, resetsAt: Double? }
            struct Windows: Decodable { let five_hour: Window?, seven_day: Window? }
            struct Info: Decodable { let unifiedWindows: Windows? }
            let rate_limit_info: Info
        }
        // One line for each thing that happened. The answer is the last; how full the plan is comes before it.
        let lines = data.split(separator: 10)
        guard let reply = lines.reversed().lazy.compactMap({ try? JSONDecoder().decode(Reply.self, from: $0) }).first else { throw BrainTrouble("I couldn't read Claude Code's answer") }
        guard !reply.is_error, let text = reply.result else { throw BrainTrouble("Claude Code said: \(reply.result ?? "nothing")") }
        guard reply.stop_reason == "end_turn" else {
            throw BrainTrouble(reply.stop_reason == "refusal" ? "Claude declined this request" : "Claude's answer was cut off")
        }
        let read = (reply.usage?.input_tokens ?? 0) + (reply.usage?.cache_creation_input_tokens ?? 0) + (reply.usage?.cache_read_input_tokens ?? 0)
        var answer = BrainAnswer(text: text, tokensIn: read, tokensOut: reply.usage?.output_tokens ?? 0, dollars: reply.total_cost_usd)
        func window(_ one: Limits.Window?) -> PlanUse.Window? {
            guard let used = one?.utilization, let resets = one?.resetsAt else { return nil }
            return .init(used: used, resets: Date(timeIntervalSince1970: resets))
        }
        if let limits = lines.lazy.compactMap({ try? JSONDecoder().decode(Limits.self, from: $0) }).last?.rate_limit_info.unifiedWindows {
            answer.planUse = PlanUse(fiveHours: window(limits.five_hour), week: window(limits.seven_day), asOf: Date())
        }
        return answer
    }

    /// Without its updates, usage reports and other checks. It did them at every start, and each question waited 1 to 4 seconds for them.
    private static let quiet = ["CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": "1"]

    private static func run(_ program: URL, _ arguments: [String], input: String) async throws -> Data {
        try await SignedInTool.run(program, who: "Claude", settings: quiet, input: input) { _ in arguments }
    }
}
#endif
