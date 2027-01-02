import FridayCore

/// A notes app that exists only in memory. It starts with one old note open, which must never change.
public final class PretendNotes: TargetApp {
    public private(set) var notes: [String]
    private var open = 0
    /// The New Note button does nothing, with no error.
    public var newIsDead = false
    /// Changes a word while you type, as spelling correction does.
    public var corrects: (from: String, to: String)?
    public private(set) var now: Duration = .zero

    /// The last one is open at first.
    public init(old: String = "My old note", others: [String] = []) { (notes, open) = (others + [old], others.count) }

    public func look() -> Screen { Screen([Item(.button, "New Note", id: 1), Item(.field, "Note", value: notes[open], id: 2)]) }
    public func open(_ name: String) throws { guard name == "Notes" else { throw NothingDone("no such app") } }

    public func openNote(_ name: String) -> String? {
        let (place, why) = NoteName.find(name, among: notes.map { String($0.prefix { !$0.isNewline }) })
        if let place { open = place }
        return place == nil ? why : nil
    }

    public func press(_ id: Int) {
        guard id == 1, !newIsDead else { return }
        notes.append("")
        open = notes.count - 1
    }

    public func type(_ text: String, into id: Int) {
        notes[open] += corrects.map { text.replacing($0.from, with: $0.to) } ?? text
    }

    public func clear(_ id: Int) { notes[open] = "" }
    public func key(_ key: Step.Key) {}
    public func scroll(_ direction: ScrollDirection) {}
    public func wait(_ time: Duration) { now += time }
}
