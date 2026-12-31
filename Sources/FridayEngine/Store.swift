import Foundation
import FridayCore

/// What Friday remembers, in files that only you can read. Nothing here leaves this Mac.
public struct Store: Sendable {
    public let folder: URL

    public init(_ folder: URL = .applicationSupportDirectory.appending(path: "Friday")) { self.folder = folder }

    public var lastSent: URL { folder.appending(path: "last-sent-to-ai.txt") }

    func read<T: Decodable>(_ type: T.Type, _ name: String) throws -> T? {
        let file = folder.appending(path: name)
        guard FileManager.default.fileExists(atPath: file.path) else { return nil }
        return try JSONDecoder().decode(type, from: Data(contentsOf: file))
    }

    func write(_ value: some Encodable, _ name: String) throws {
        try save(JSONEncoder().encode(value), folder.appending(path: name))
    }

    public func save(_ data: Data, _ file: URL) throws {
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        try data.write(to: file, options: .atomic)
        try FileManager.default.setAttributes([.posixPermissions: 0o600], ofItemAtPath: file.path)
    }

    public func tasks() throws -> SavedTasks { try read(SavedTasks.self, "tasks.json") ?? SavedTasks() }
    public func save(_ tasks: SavedTasks) throws { try write(tasks, "tasks.json") }

    public func recipes() throws -> Recipes { try read(Recipes.self, "recipes.json") ?? Recipes() }
    public func save(_ recipes: Recipes) throws { try write(recipes, "recipes.json") }

    public func errands() throws -> Errands { try read(Errands.self, "errands.json") ?? Errands() }
    public func save(_ errands: Errands) throws { try write(errands, "errands.json") }

    public func history() -> [Entry] { ((try? read([Entry].self, "history.json")) ?? nil) ?? [] }
    public func save(_ history: [Entry]) throws { try write(history, "history.json") }

    public func planUse() -> PlanUse? { (try? read(PlanUse.self, "plan-use.json")) ?? nil }
    public func save(_ use: PlanUse) throws { try write(use, "plan-use.json") }

    /// Your voice as 256 numbers.
    public func voicePrint() -> [Float]? { (try? read([Float].self, "voice.json")) ?? nil }
    public func save(voicePrint: [Float]) throws { try write(voicePrint, "voice.json") }

    public func spending() -> [Spent] { ((try? read([Spent].self, "spending.json")) ?? nil) ?? [] }
    public func save(_ spending: [Spent]) throws { try write(spending, "spending.json") }
}
