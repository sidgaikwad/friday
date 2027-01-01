import Foundation
import Synchronization
import Testing

@testable import FridayCore
@testable import FridayEngine

private final class Heard: Sendable {
    private let all = Mutex<[String]>([])
    var words: [String] { all.withLock { $0 } }
    func add(_ words: String) { all.withLock { $0.append(words) } }
}

/// A store in a folder of its own, and what it said.
private func inARoom(_ run: (Store, Heard) throws -> Void) throws {
    let heard = Heard()
    var store = Store(.temporaryDirectory.appending(path: "friday-test-\(UUID().uuidString)"))
    store.trouble = { heard.add($0) }
    try FileManager.default.createDirectory(at: store.folder, withIntermediateDirectories: true)
    defer { try? FileManager.default.removeItem(at: store.folder) }
    try run(store, heard)
}

extension Store {
    fileprivate func put(_ text: String, _ name: String) throws { try Data(text.utf8).write(to: folder.appending(path: name)) }
    fileprivate func text(_ name: String) -> String? { try? String(contentsOf: folder.appending(path: name), encoding: .utf8) }
    fileprivate func allow(_ mode: Int, _ name: String) throws { try FileManager.default.setAttributes([.posixPermissions: mode], ofItemAtPath: folder.appending(path: name).path) }
}

private func entry(_ said: String) -> Entry { Entry(said: said, app: "Notes", ending: .done, words: "ok", seconds: 1, usedAI: true) }
private func plan() throws -> Plan { try Plan(reading: "press button \"New\"\nsee button \"Done\"\ndone \"ok\"") }
private func chat() throws -> Plan { try Plan(reading: "open \"Chat\"\nsee field \"Search\"\npress row \"Maya\"\nsee title \"Maya\"\ndone \"ok\"") }
private func recipe(_ said: String) throws -> Recipe { try #require(Recipe(said: said, app: "Reminders", plans: [plan()])) }

@Test func aHalfWrittenHistoryIsKeptAndSaidOnce() throws {
    try inARoom { store, heard in
        let half = #"[{"said":"hi","#
        try store.put(half, "history.json")
        #expect(store.history().isEmpty)
        #expect(try store.add(entry("new")).map(\.said) == ["new"])
        #expect(store.history().map(\.said) == ["new"] && store.text("history.json.bad") == half)
        #expect(heard.words == ["I couldn't read your history, so I started again. The old file is kept as history.json.bad"])
        // The next one doesn't take the place of the first.
        try store.put("", "history.json")
        #expect(store.history().isEmpty && store.text("history.json.bad") == half && store.text("history.json.2.bad") == "")
    }
}

@Test func oneMoreRecipeDoesntWipeThoseThatCantBeRead() throws {
    try inARoom { store, _ in
        try store.put("{", "recipes.json")
        #expect(try store.learn(recipe("show my lists"), before: Recipes()))
        #expect(store.text("recipes.json.bad") == "{")
        #expect(try store.recipes().list.map(\.words) == ["show my lists"])
    }
}

@Test func settingsThatAreNoSettingsAreKept() throws {
    try inARoom { store, heard in
        try store.put("[1", "settings.json")
        try store.checkSettings()
        #expect(store.text("settings.json.bad") == "[1" && store.text("settings.json") == nil && heard.words.count == 1)
        try store.put(#"{"mouth":"from a newer Friday"}"#, "settings.json")
        try store.checkSettings()
        #expect(store.text("settings.json") != nil && heard.words.count == 1)
    }
}

@Test func aMissingFileIsNoTrouble() throws {
    try inARoom { store, heard in
        try store.checkSettings()
        #expect(try store.history().isEmpty && store.tasks().list.isEmpty && store.recipes().list.isEmpty && heard.words.isEmpty)
        #expect(try FileManager.default.contentsOfDirectory(atPath: store.folder.path).isEmpty)
    }
}

@Test func aFileThatIsOnlyShutStaysWhereItIs() throws {
    try inARoom { store, heard in
        try store.save([entry("old")])
        try store.allow(0, "history.json")
        #expect(store.history().isEmpty && heard.words.count == 1)
        #expect(throws: (any Error).self) { try store.add(entry("new")) }
        #expect(throws: (any Error).self) { try store.save([entry("new")]) }
        try store.allow(0o600, "history.json")
        #expect(store.history().map(\.said) == ["old"] && !store.hasOldHistory)
    }
}

@Test func aFileThatCantBeMovedIsntSavedOver() throws {
    try inARoom { store, heard in
        try store.put("{", "history.json")
        try FileManager.default.setAttributes([.posixPermissions: 0o500], ofItemAtPath: store.folder.path)
        defer { try? FileManager.default.setAttributes([.posixPermissions: 0o700], ofItemAtPath: store.folder.path) }
        #expect(throws: (any Error).self) { try store.add(entry("new")) }
        #expect(store.text("history.json") == "{" && heard.words.first?.contains("can't move") == true)
    }
}

@Test func whatYouForgetDuringATaskStaysForgotten() throws {
    try inARoom { store, _ in
        // The recipe of one app.
        _ = try store.learn(recipe("show my lists"), before: Recipes())
        let recipes = try store.recipes()
        try store.forgetLearned()
        #expect(try store.learn(recipe("show my day"), before: recipes))
        #expect(try store.recipes().list.map(\.words) == ["show my day"])
        #expect(try !store.learn(recipe("show my lists"), before: recipes))
        // A saved task.
        func learn(_ said: String, replacing old: SavedTask? = nil, before: SavedTasks) throws -> String? {
            try store.learn(said, plan: chat(), app: "Chat", replacing: old, before: before)?.words
        }
        #expect(try learn("open Maya's chat", before: SavedTasks()) == "open ‹who›'s chat")
        let tasks = try store.tasks()
        try store.forgetTask(0)
        #expect(try learn("show me Maya", before: tasks) == "show me ‹who›")
        #expect(try learn("open Maya's chat", before: tasks) == nil)
        #expect(try learn("go to Maya", replacing: tasks.list.first, before: tasks) == nil)
        #expect(try store.tasks().list.map(\.words) == ["show me ‹who›"])
    }
}

/// An empty print fits nobody. `nil` would be everybody.
@Test func onlyYourVoiceWithoutAPrintIsNobodys() throws {
    try inARoom { store, heard in
        #expect(store.follows(onlyMine: false) == nil && heard.words.isEmpty)
        #expect(store.follows(onlyMine: true) == [] && heard.words == [Store.lostVoice])
        try store.put("[0.1,", "voice.json")
        #expect(store.follows(onlyMine: true) == [] && store.text("voice.json.bad") == "[0.1,")
        #expect(Set(heard.words) == [Store.lostVoice])
        // Teaching again takes the place of one that is shut, and cleans up.
        try store.put("[1]", "voice.json")
        try store.allow(0, "voice.json")
        #expect(store.follows(onlyMine: true) == [])
        try store.save(voicePrint: [2])
        #expect(store.follows(onlyMine: true) == [2] && store.text("voice.json.bad") == nil)
    }
}

@Test func twoThatSaveAtOnceBothStay() throws {
    try inARoom { store, _ in
        DispatchQueue.concurrentPerform(iterations: 40) { _ = try? store.add(entry("\($0)")) }
        #expect(Set(store.history().map(\.said)).count == 40)
    }
}

@Test func forgettingTakesTheOldFilesToo() throws {
    try inARoom { store, _ in
        for name in ["history.json", "tasks.json", "recipes.json", "errands.json"] { for end in ["", ".bad", ".2.bad"] { try store.put("{", name + end) } }
        try store.put("[]", "spending.json")
        #expect(store.hasOldLearned && store.hasOldHistory)
        try store.forgetLearned()
        #expect(!store.hasOldLearned && store.hasOldHistory)
        // Also one that nobody can open.
        try store.allow(0, "history.json")
        try store.forgetHistory()
        #expect(try FileManager.default.contentsOfDirectory(atPath: store.folder.path) == ["spending.json"])
        try store.forgetHistory()
    }
}
