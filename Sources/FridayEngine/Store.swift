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
                trouble(name == Self.voice ? Self.lostVoice : "I can't open \(Self.plain(name)), so I leave \(name) as it is and save nothing new in it")
                throw error
            }
            do { return try JSONDecoder().decode(type, from: data) } catch {
                guard let bad = try? SetAside.move(file) else {
                    trouble(name == Self.voice ? Self.lostVoice : "I couldn't read \(Self.plain(name)), and I can't move \(name) aside, so I save nothing new in it")
                    throw error
                }
                trouble(name == Self.voice ? Self.lostVoice : "I couldn't read \(Self.plain(name)), so I started again. The old file is kept as \(bad)")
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
        case "spending.json", "plan-use.json": "what your brains used"
        case "facts.json": "what you told me to remember"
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

    /// What you told Friday about you.
    public func facts() throws -> Facts { try read(Facts.self, "facts.json") ?? Facts() }
    /// False if there are 100 already.
    func remember(_ fact: Fact) throws -> Bool { try change(Facts(), "facts.json") { $0.remember(fact) } }
    public func forget(_ fact: Fact) throws { try change(Facts(), "facts.json") { _ = $0.forget(fact) } }
    /// False if it was known already.
    public func keep(_ like: Like) throws -> Bool { try change(Facts(), "facts.json") { $0.keep(like) } }
    public func forget(_ like: Like) throws -> Like? { try change(Facts(), "facts.json") { $0.forget(like) } }
    /// With what was moved aside.
    func forgetFacts() throws { try forget(["facts.json"]) }

    public func history() -> [Entry] { ((try? read([Entry].self, "history.json")) ?? nil) ?? [] }
    public func save(_ history: [Entry]) throws { try write(history, "history.json") }

    /// All of it, with this at the end.
    public func add(_ entry: Entry) throws -> [Entry] { try change([Entry](), "history.json") { $0 = ($0 + [entry]).suffix(500); return $0 } }

    public func planUse() -> PlanUse? { (try? read(PlanUse.self, "plan-use.json")) ?? nil }
    public func save(_ use: PlanUse) throws { try write(use, "plan-use.json") }

    /// Your voice as 256 numbers.
    public func voicePrint() -> [Float]? { (try? read([Float].self, Self.voice)) ?? nil }
    private static let voice = "voice.json"
    static let lostVoice = "I can't read your saved voice. While \u{201C}only my voice\u{201D} is on, I follow nobody by voice. You can teach it to me again in my window, under Voice"
    /// Whom Friday follows by voice: `nil` is everybody. Without your print it is an empty one, which fits nobody.
    public func follows(onlyMine: Bool) -> [Float]? {
        guard onlyMine else { return nil }
        if let print = voicePrint(), !print.isEmpty { return print }
        trouble(Self.lostVoice)
        return []
    }
    /// You taught it again, so what couldn't be read isn't needed any more.
    public func save(voicePrint: [Float]) throws {
        try Self.turn.withLock {
            let file = folder.appending(path: Self.voice)
            try save(JSONEncoder().encode(voicePrint), file)
            for old in SetAside.all(file) { try FileManager.default.removeItem(at: old) }
        }
    }

    public func spending() -> [Spent] { ((try? read([Spent].self, "spending.json")) ?? nil) ?? [] }
    public func save(_ spending: [Spent]) throws { try write(spending, "spending.json") }
    public func add(_ answer: BrainAnswer, from brain: String) throws -> [Spent] {
        try change([Spent](), "spending.json") { $0 = Spent.adding(answer, from: brain, to: $0); return $0 }
    }

    /// Settings are read one by one elsewhere. This only looks if there is something to read.
    public func checkSettings() throws { _ = try read([String: Anything].self, "settings.json") }
    private struct Anything: Decodable { init(from decoder: any Decoder) {} }

    // MARK: Learning and forgetting

    /// `before` is what was known when the task began. What you made Friday forget since then stays forgotten. `nil` if nothing was learned.
    func learn(_ said: String, plan: Plan, app: String, replacing old: SavedTask?, before: SavedTasks) throws -> SavedTask? {
        try change(SavedTasks(), "tasks.json") { now in
            var new = now
            guard let task = new.learn(said, plan: plan, app: app, replacing: old) else { return nil }
            func known(_ all: SavedTasks) -> Bool { all.list.contains { $0.words == task.words && $0.app == app } }
            guard old.map(now.list.contains) ?? true, !known(before) || known(now) else { return nil }
            now = new
            return task
        }
    }

    /// False if you made Friday forget it since the task began.
    public func learn(_ recipe: Recipe, before: Recipes) throws -> Bool {
        try change(Recipes(), "recipes.json") { now in
            func known(_ all: Recipes) -> Bool { all.list.contains { $0.words.lowercased() == recipe.words.lowercased() && $0.app == recipe.app } }
            guard !known(before) || known(now) else { return false }
            now.learn(recipe)
            return true
        }
    }

    /// False if it can't be repeated, or if you made Friday forget it since the task began.
    func learn(_ said: String, _ errand: Errand, before: Errands) throws -> Bool {
        try change(Errands(), "errands.json") { now in
            guard before.find(said) == nil || now.find(said) != nil else { return false }
            return now.learn(said, errand)
        }
    }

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
