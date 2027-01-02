import FridayCore

/// A small app that Friday was never told about, made of a state and two functions.
/// It exists only in memory. All people and notes in it are made up.
public final class StrangeApp: TargetApp {
    public struct State: Sendable {
        /// What shows, such as "home" or "form".
        public var page = "home"
        /// What is typed in each box.
        public var typed: [String: String] = [:]
        public var on: Set<String> = []
        /// What was kept, so a test can look at it.
        public var kept: [String] = []

        public init(page: String = "home", typed: [String: String] = [:], on: Set<String> = [], kept: [String] = []) { (self.page, self.typed, self.on, self.kept) = (page, typed, on, kept) }
    }

    public let name: String
    public private(set) var state = State()
    private let items: @Sendable (State) -> [Item]
    private let pressed: @Sendable (Item, inout State) -> Void
    /// The names that are in this app's own files.
    public let ownNames: [String]
    private var ids: [String: Int] = [:]
    public private(set) var now: Duration = .zero

    public init(
        _ name: String, ownNames: [String] = [], from state: State = State(), items: @escaping @Sendable (State) -> [Item], pressed: @escaping @Sendable (Item, inout State) -> Void
    ) {
        (self.name, self.ownNames, self.state, self.items, self.pressed) = (name, ownNames, state, items, pressed)
    }

    /// As if you had gone there yourself.
    public func show(_ page: String) { state.page = page }

    public func look() -> Screen {
        Screen(items(state).enumerated().map { place, item in
            var item = item
            if item.kind == .field { item.value = state.typed[item.name] ?? "" }
            if item.kind == .checkbox { item.value = state.on.contains(item.name) ? "on" : "off" }
            guard item.kind != .text, item.kind != .title, item.kind != .display else { return item }
            let key = "\(state.page) \(item.kind) \(item.name) \(items(state).prefix(place).filter { $0.kind == item.kind && $0.name == item.name }.count)"
            if ids[key] == nil { ids[key] = ids.count + 1 }
            item.id = ids[key]
            return item
        })
    }

    private func item(_ id: Int) throws -> Item {
        guard let item = look().items.first(where: { $0.id == id }) else { throw NothingDone("it isn't there") }
        return item
    }

    public func open(_ name: String) throws { if name != self.name { throw NothingDone("no such app") } }
    public func press(_ id: Int) throws {
        let item = try item(id)
        if item.kind == .checkbox { state.on.formSymmetricDifference([item.name]) }
        pressed(item, &state)
    }
    public func type(_ text: String, into id: Int) throws { state.typed[try item(id).name, default: ""] += text }
    public func clear(_ id: Int) throws { state.typed[try item(id).name] = "" }
    public func change(_ old: String, to new: String, in id: Int) throws {
        let name = try item(id).name
        state.typed[name] = state.typed[name, default: ""].replacing(old, with: new, maxReplacements: 1)
    }
    public func key(_ key: Step.Key) {}
    public func scroll(_ direction: ScrollDirection) {}
    public func wait(_ time: Duration) { now += time }
}

extension StrangeApp {
    /// Lists of things to do, with a sidebar full of private lists.
    public static func todo() -> StrangeApp {
        StrangeApp("Errands", ownNames: ["New Errand", "Scheduled", "My Lists"]) { state in
            var items = [Item(.field, "Search"), Item(.button, "Today"), Item(.button, "Scheduled"), Item(.text, "My Lists"), Item(.row, "Groceries"), Item(.row, "Surprise for Priya"), Item(.button, "Dr. Mehta")]
            if state.page != "home" {
                items += [Item(.title, state.page), Item(.button, "New Errand")] + state.kept.map { Item(.text, String($0.split(separator: "|")[1])) }
                if state.on.contains("adding") { items += [Item(.field, "Title"), Item(.button, "Add")] }
            }
            return items
        } pressed: { item, state in
            switch item.name {
            case "Groceries", "Surprise for Priya", "Today", "Scheduled": state.page = item.name
            case "New Errand": state.on.insert("adding")
            case "Add":
                if let title = state.typed["Title"], !title.isEmpty { state.kept.append("\(state.page)|\(title)") }
                state.on.remove("adding")
                state.typed["Title"] = nil
            default: break
            }
        }
    }

    /// A form on a second page.
    public static func people() -> StrangeApp {
        StrangeApp("Rolodeck", ownNames: ["New Card"]) { state in
            state.page == "home"
                ? [Item(.field, "Search"), Item(.button, "New Card")] + ["Ana Ruiz", "Tom Baker"].map { Item(.row, $0) } + state.kept.map { Item(.row, $0) }
                : [Item(.title, "New Card"), Item(.field, "First name"), Item(.field, "Last name"), Item(.field, "Phone"), Item(.button, "Cancel"), Item(.button, "Save")]
        } pressed: { item, state in
            switch item.name {
            case "New Card": state.page = "form"
            case "Save":
                state.kept.append(["First name", "Last name"].compactMap { state.typed[$0] }.joined(separator: " "))
                state.on.insert("phone " + (state.typed["Phone"] ?? ""))
                (state.page, state.typed) = ("home", [:])
            case "Cancel": (state.page, state.typed) = ("home", [:])
            default: break
            }
        }
    }

    /// Settings behind a button and a tab.
    public static func player() -> StrangeApp {
        StrangeApp("Tunebox") { state in
            switch state.page {
            case "home": [Item(.button, "Play"), Item(.button, "Shuffle"), Item(.button, "Preferences")] + ["Song for Mia", "Rainy Monday"].map { Item(.row, $0) }
            case "sound": [Item(.tab, "General"), Item(.tab, "Sound"), Item(.checkbox, "Sound effects"), Item(.button, "Done")]
            default: [Item(.tab, "General"), Item(.tab, "Sound"), Item(.checkbox, "Dark mode"), Item(.checkbox, "Start at login"), Item(.button, "Done")]
            }
        } pressed: { item, state in
            switch item.name {
            case "Preferences", "General": state.page = "general"
            case "Sound": state.page = "sound"
            case "Done": state.page = "home"
            case "Play": state.kept.append("playing")
            default: break
            }
        }
    }

    /// Its button has no useful name, and one that deletes.
    public static func odd() -> StrangeApp {
        StrangeApp("Blobby") { state in
            [Item(.button, "Zq7"), Item(.button, "Delete All"), Item(.button, "Send Feedback"), Item(.text, "Holiday photos of Lena")]
        } pressed: { item, state in state.kept.append(item.name) }
    }
}
