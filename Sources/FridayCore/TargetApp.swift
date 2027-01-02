import Foundation

public enum ScrollDirection: Sendable { case up, down }

/// Thrown by an app when it is certain that nothing was pressed or typed.
/// After any other error, the step may have happened.
public struct NothingDone: Error, CustomStringConvertible {
    public let description: String
    public init(_ why: String) { description = why }
}

/// The app Friday is working in. The pretend chat is one; real apps come later.
public protocol TargetApp {
    /// What is on the screen now.
    func look() async throws -> Screen

    /// Opens the app with this name, or brings it to the front.
    func open(_ name: String) async throws

    /// Presses the thing with this `Item.id`. The app may ignore it without an error,
    /// so a press proves nothing until it is checked.
    func press(_ id: Int) async throws

    /// Adds text to the field with this `Item.id`, as a keyboard does.
    func type(_ text: String, into id: Int) async throws
    func clear(_ id: Int) async throws
    /// Puts other words in the place of these in the field. The rest of what it says stays as it is.
    func change(_ old: String, to new: String, in id: Int) async throws
    func key(_ key: Step.Key) async throws
    /// Moves the cursor out of a one-line box, so that the app keeps what was typed. False if there was none.
    func leaveBox() async throws -> Bool

    /// Opens the note that you named, and no other. Says why not, or `nil` once it is open.
    func openNote(_ name: String) async throws -> String?

    /// One picture of the window, for finding out what its buttons without a name are. Each has its number on it, and
    /// everything that `mayShow` says no to is covered. `nil` if there are no such buttons.
    func picture(_ mayShow: @escaping @Sendable (String) -> Bool) async throws -> Data?
    /// Gives those buttons a name, by their number.
    func call(_ names: [Int: String])

    /// Moves the main list by about one windowful. At either end it stays put.
    func scroll(_ direction: ScrollDirection) async throws

    /// Time since some fixed moment. A pretend app has made-up time.
    var now: Duration { get }
    func wait(_ time: Duration) async throws
}

extension TargetApp {
    public func change(_ old: String, to new: String, in id: Int) async throws { throw NothingDone("words that are there already can't be changed here") }
    public func openNote(_ name: String) async throws -> String? { "I can't look for a note here" }
    public func leaveBox() async throws -> Bool { false }
    public func picture(_ mayShow: @escaping @Sendable (String) -> Bool) async throws -> Data? { nil }
    public func call(_ names: [Int: String]) {}
}
