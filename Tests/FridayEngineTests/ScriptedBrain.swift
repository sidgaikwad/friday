import Foundation
import FridayCore

/// Answers as a good AI would that keeps to Friday's instructions, for the pretend Mac only. It knows nothing but what it is sent.
struct ScriptedBrain: Brain {
    /// What a page or a window says to a question.
    typealias Sees = @Sendable (_ question: String, _ window: String) -> String
    /// Its own way in an app: what was wanted there, and everything it was sent. `nil`: the usual way.
    typealias Does = @Sendable (_ app: String, _ wish: String, _ prompt: String) -> String?

    /// How a list goes on, from everything it was sent. `nil`: it ends with why the last line didn't work.
    typealias GoesOn = @Sendable (_ prompt: String) -> String?

    let name = "a script"
    let route: String
    var sees: Sees = { $1 }
    var does: Does = { _, _, _ in nil }
    var goesOn: GoesOn = { _ in nil }

    func answer(system: String, prompt: String, picture: Data) async throws -> BrainAnswer { BrainAnswer(text: sees(prompt, String(decoding: picture, as: UTF8.self))) }

    func answer(system: String, prompt: String) async throws -> BrainAnswer {
        if prompt.contains("\nThe list so far:\n") { return BrainAnswer(text: goesOn(prompt) ?? "finish \"\(prompt.matches(of: /Why: (.*)/).last.map { String($0.output.1) } ?? "That is all.")\"") }
        // It leaves the marks out around what was read, as it is told to.
        let prompt = WhatWasRead.bare(prompt)
        let wish = prompt.firstMatch(of: /The user said: "((?:[^"\\]|\\.)*)"/).map { String($0.output.1) } ?? ""
        guard let app = prompt.firstMatch(of: /The app is "([^"]*)"/).map({ String($0.output.1) }) else { return BrainAnswer(text: route) }
        return BrainAnswer(text: does(app, wish, prompt) ?? Self.usual(app, wish, prompt))
    }

    private static func usual(_ app: String, _ wish: String, _ prompt: String) -> String {
        switch app {
        case "Notes": note(wish.after("note: "))
        case "WhatsApp": message(wish)
        case "Reminders", "Calendar": add(wish.after(": ").components(separatedBy: "; ").map { $0.components(separatedBy: ", ") }, prompt)
        default: "cannot \"I have no script for \(app)\""
        }
    }

    static func note(_ text: String) -> String {
        """
        open "Notes"
        see button "New Note"
        press button "New Note"
        see field "Note" = ""
        type field "Note" "\(text)"
        see field "Note" = "\(text)"
        done "Made a new note."
        """
    }

    /// "Tell Nora: I'm late"
    private static func message(_ wish: String) -> String {
        guard let found = wish.firstMatch(of: /^Tell (\w+): (.*)$/) else { return "need \"Who should get it?\"" }
        let (who, what) = (found.output.1, found.output.2)
        return """
            open "WhatsApp"
            see field "Search"
            press row "\(who)"
            see title "\(who)"
            see field "Message" = ""
            type field "Message" "\(what)"
            see field "Message" = "\(what)"
            press button "Send"
            see field "Message" = ""
            see text "\(what)"
            done "Sent to \(who)."
            """
    }

    /// One entry each time it is asked, with its title, day and hours. It counts what is kept by its own steps.
    static func add(_ entries: [[String]], _ prompt: String, saying end: String = "Added") -> String {
        guard let new = ["New Reminder", "New Event", "New Appointment"].first(where: { prompt.contains("button \"\($0)\"") }) else { return "cannot \"I see no button for a new one\"" }
        let isOpen = prompt.contains("\nfield \"Title\""), keep = prompt.contains("button \"Keep\"") ? "Keep" : "Add"
        let whole = entries.filter { $0.count > 1 }, place = prompt.components(separatedBy: "\npress button \"\(keep)\"").count - 1
        guard place < whole.count else { return "cannot \"nothing is left to add\"" }
        // What is in the form shows only once it is open. After that it is known.
        if place == 0, !isOpen { return "press button \"\(new)\"\nlook \"a form\"" }
        var steps = isOpen ? [] : ["press button \"\(new)\""]
        for (box, text) in zip(["Title", "Date", "Starts", "Ends"], whole[place]) {
            steps += ["see field \"\(box)\" = \"\"", "type field \"\(box)\" \"\(text)\"", "see field \"\(box)\" = \"\(text)\""]
        }
        steps += ["press button \"\(keep)\"", "see text \"\(whole[place][0])\"", place + 1 == whole.count ? "done \"\(end)\"" : "look \"the list\""]
        return steps.joined(separator: "\n")
    }
}

extension String {
    func after(_ mark: String) -> String { range(of: mark).map { String(self[$0.upperBound...]) } ?? self }
}
