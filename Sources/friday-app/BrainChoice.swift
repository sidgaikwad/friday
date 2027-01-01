import Brains
import Foundation
import FridayCore
import FridayUI

/// The brains you can pick from, and how each is reached.
enum BrainChoice {
    /// Whether this build may use a plan you already pay for. ./bundle writes it into the app.
    static let plans = Bundle.main.object(forInfoDictionaryKey: "FridayPlans") as? Bool ?? true

    /// Until you pick one: a plan you already pay for, if its tool is on this Mac. If not, your own key.
    static var usual: String { !plans ? "claude" : ClaudeCode.find() != nil ? "claude-plan" : ChatGPTPlan.find() != nil ? "chatgpt-plan" : "claude" }

    static func all() -> [Service] {
        func one(_ id: String, _ name: String, _ about: String, _ company: String, _ models: [Service.Model]) -> Service {
            var service = Service(id: id, name: name, about: about, job: .brain,
                sends: "Your words and the names of an app's own buttons go to \(company). When an app's buttons have no names, and Screen Recording is on, one picture of its window goes too, with private things covered. If you ask about your screen, one picture of the window in front goes, with everything in it.",
                needsKey: true, hasKey: KeyStore.has(id))
            service.models = models
            return service
        }
        let claude = BrainModel.claude.map { Service.Model(id: $0.id, name: $0.name, about: $0.about) }
        func usual(_ company: ChatAPI.Company) -> [Service.Model] { [.init(id: company.model, name: company.model, about: "The usual one")] }
        var plan = Service(id: "claude-plan", name: "Your Claude plan", about: "Through the Claude Code on this Mac", job: .brain,
            sends: "Your words and the names of an app's own buttons go to Anthropic, through Claude Code. It gets no tools and none of your files. It uses your plan's limits, with no extra bill. When an app's buttons have no names, and Screen Recording is on, one picture of its window goes too, with private things covered. If you ask about your screen, one picture of the window in front goes, with everything in it.",
            needsKey: false, hasKey: false)
        plan.models = claude
        var gpt = Service(id: "chatgpt-plan", name: "Your ChatGPT plan", about: "Through the ChatGPT app on this Mac", job: .brain,
            sends: "Your words and the names of an app's own buttons go to OpenAI, through Codex, the tool inside the ChatGPT app. Its tools are switched off and it gets none of your files, except your own notes for Codex (AGENTS.md), if you have any. It uses your plan's limits, with no extra bill. When an app's buttons have no names, and Screen Recording is on, one picture of its window goes too, with private things covered. If you ask about your screen, one picture of the window in front goes, with everything in it.",
            needsKey: false, hasKey: false)
        gpt.models = ChatGPTPlan.models.map { .init(id: $0.id, name: $0.name, about: $0.about) }
        return (plans ? [plan, gpt] : []) + [
            one("claude", "Claude", "With your own key", "Anthropic", claude),
            one("openai", "OpenAI", "With your own key", "OpenAI", usual(.openAI)),
            one("google", "Google Gemini", "With your own key", "Google", usual(.google)),
            one("openrouter", "OpenRouter", "Hundreds of models, with your own key", "OpenRouter, and from there to the maker of the model", usual(.openRouter)),
        ]
    }

    static func make(_ id: String, model: String? = nil) async throws -> any Brain {
        if id == "claude-plan" {
            guard let place = ClaudeCode.find() else { throw NoClaudeCode() }
            return try await ClaudeCode(at: place, model: model)
        }
        if id == "chatgpt-plan" {
            guard let place = ChatGPTPlan.find() else { throw NoChatGPT() }
            return try await ChatGPTPlan(at: place, model: model)
        }
        guard let key = KeyStore.read(id) else { throw NoKey() }
        if let company = ChatAPI.Company(rawValue: id) { return ChatAPI(company, key: key, model: model) }
        return ClaudeAPI(key: key, model: model)
    }
}

struct NoKey: Error, CustomStringConvertible {
    let description = "I need a key for the brain first. Open Friday, then Brain and keys"
}

struct NoClaudeCode: Error, CustomStringConvertible {
    let description = "I can't find Claude Code on this Mac"
}

struct NoChatGPT: Error, CustomStringConvertible {
    let description = "I can't find the ChatGPT app on this Mac. Install it from chatgpt.com/download and sign in"
}
