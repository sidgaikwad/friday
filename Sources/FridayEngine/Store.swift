import Foundation
import FridayCore

/// What Friday remembers, in files that only you can read. Nothing here leaves this Mac.
public struct Store: Sendable {
    public let folder: URL
    /// Hears in plain words about a file that can't be read.
    public var trouble: @Sendable (String) -> Void = { _ in }
    /// A task saves while you press Forget: one after the other, or one of the two is lost.
    private static let turn = NSRecursiveLock()

    public init(_ folder: URL = .applicationSupportDirectory.appending(path: "Friday")) { self.folder = folder }

    public var lastSent: URL { folder.appending(path: "last-sent-to-ai.txt") }

    /// `nil` if there is none. One that makes no sense is moved aside, so that nothing is saved over it.
    func read<T: Decodable>(_ type: T.Type, _ name: String) throws -> T? {
        try Self.turn.withLock {
            let file = folder.appending(path: name)
            guard FileManager.default.fileExists(atPath: file.path) else { return nil }
            let data: Data
            do { data = try Data(contentsOf: file) } catch {
                // It may be fine, and only shut now.
                trouble("I can't open \(Self.plain(name)), so I leave \(name) as it is and save nothing new in it")
                throw error
            }
            do { return try JSONDecoder().decode(type, from: data) } catch {
                guard let bad = try? SetAside.move(file) else {
                    trouble("I couldn't read \(Self.plain(name)), and I can't move \(name) aside, so I save nothing new in it")
                    throw error
                }
                trouble("I couldn't read \(Self.plain(name)), so I started again. The old file is kept as \(bad)")
                return nil
            }
        }
    }

    func write(_ value: some Encodable, _ name: String) throws {
        try Self.turn.withLock {
            let file = folder.appending(path: name)
            // Nothing is written over what can't be opened.
            if FileManager.default.fileExists(atPath: file.path) { _ = try Data(contentsOf: file, options: .mappedIfSafe) }
            try save(JSONEncoder().encode(value), file)
        }
    }

    /// Reads again just before it saves, so nothing older comes back.
    private func change<T: Codable, Result>(_ usual: T, _ name: String, _ how: (inout T) -> Result) throws -> Result {
        try Self.turn.withLock {
            var all = try read(T.self, name) ?? usual
            let result = how(&all)
            try write(all, name)
            return result
        }
    }

    private static func plain(_ name: String) -> String {
        switch name {
        case "history.json": "your history"
        case "settings.json": "your settings"
        case "voice.json": "how your voice sounds"
        case "spending.json", "plan-use.json": "what your brains used"
        default: "what I learned"
        }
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

    /// All of it, with this at the end.
    public func add(_ entry: Entry) throws -> [Entry] { try change([Entry](), "history.json") { $0 = ($0 + [entry]).suffix(500); return $0 } }

    public func planUse() -> PlanUse? { (try? read(PlanUse.self, "plan-use.json")) ?? nil }
    public func save(_ use: PlanUse) throws { try write(use, "plan-use.json") }

    /// Your voice as 256 numbers.
    public func voicePrint() -> [Float]? { (try? read([Float].self, "voice.json")) ?? nil }
    public func save(voicePrint: [Float]) throws { try write(voicePrint, "voice.json") }

    public func spending() -> [Spent] { ((try? read([Spent].self, "spending.json")) ?? nil) ?? [] }
    public func save(_ spending: [Spent]) throws { try write(spending, "spending.json") }
    public func add(_ answer: BrainAnswer, from brain: String) throws -> [Spent] {
        try change([Spent](), "spending.json") { $0 = Spent.adding(answer, from: brain, to: $0); return $0 }
    }

    /// Settings are read one by one elsewhere. This only looks if there is something to read.
    public func checkSettings() throws { _ = try read([String: Anything].self, "settings.json") }
    private struct Anything: Decodable { init(from decoder: any Decoder) {} }

    // MARK: Forgetting

    public func forgetTask(_ place: Int) throws { try change(SavedTasks(), "tasks.json") { _ = $0.forget(place + 1) } }
    public func forgetRecipe(_ place: Int) throws { try change(Recipes(), "recipes.json") { $0.forget(place) } }
    public func forgetErrand(_ place: Int) throws { try change(Errands(), "errands.json") { $0.forget(place) } }

    private static let learned = ["tasks.json", "recipes.json", "errands.json"]
    /// From the disk too, with what was moved aside.
    public func forgetLearned() throws { try forget(Self.learned) }
    public func forgetHistory() throws { try forget(["history.json"]) }
    private func forget(_ names: [String]) throws { try Self.turn.withLock { for name in names { try SetAside.remove(folder.appending(path: name)) } } }

    public var hasOldLearned: Bool { Self.learned.contains { !SetAside.all(folder.appending(path: $0)).isEmpty } }
    public var hasOldHistory: Bool { !SetAside.all(folder.appending(path: "history.json")).isEmpty }
}
