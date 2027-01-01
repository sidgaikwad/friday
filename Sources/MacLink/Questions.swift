import Foundation

extension ToPhone {
    /// The number of a task that the Mac started itself. The iPhone counts its own from 1, so an older app knows no such task, and leaves its questions alone.
    public static let macsOwn = 0
}

/// What Friday on the Mac asks you: one question at a time, on the Mac and on your iPhone at once. The first answer counts, from either of them, and closes the question on both.
@MainActor public final class Questions {
    public enum By: Sendable { case mac, phone, nobody }

    private let send: (ToPhone) -> Void
    /// The number of the task that runs now, if it was asked for on your iPhone. `nil`: on the Mac.
    public var task: Int?
    /// Every question has its own, so a late answer never counts for the next one.
    public private(set) var number = 0
    private var yes: CheckedContinuation<Bool, Never>?
    private var words: CheckedContinuation<String?, Never>?
    /// A question of the Mac's own task, for an iPhone that comes while it still waits.
    private var open: ToPhone?
    private var limit: Task<Void, Never>?

    public init(_ send: @escaping (ToPhone) -> Void) { self.send = send }

    public var waitsForYes: Bool { yes != nil }
    public var waitsForWords: Bool { words != nil }

    /// No answer in time is a no. `holds`: you have just said yes and can still stop it, so the time isn't over yet. `began`: it is asked now.
    public func agree(_ title: String, message: String?, yes button: String, byHand: Bool, within seconds: Double, holds: @escaping @MainActor () -> Bool = { false }, began: () -> Void = {}) async -> Bool {
        number += 1
        tell(.agree(id: task ?? ToPhone.macsOwn, question: number, title: title, message: message, yes: button, byHand: byHand))
        leave(after: seconds, holds: holds)
        return await untilStopped { await withCheckedContinuation { yes = $0; began() } }
    }

    /// Words that are missing. How long it waits is said with `leave`.
    public func words(_ question: String, began: () -> Void = {}) async -> String? {
        number += 1
        tell(.missing(id: task ?? ToPhone.macsOwn, question: number, question))
        return await untilStopped { await withCheckedContinuation { words = $0; began() } }
    }

    /// Esc twice ends the task that asks, and nobody else hears of it. Its question ends with it, here and on your iPhone.
    private func untilStopped<Answer: Sendable>(_ wait: () async -> Answer) async -> Answer {
        let mine = number
        return await withTaskCancellationHandler(operation: wait) { Task { @MainActor in if self.number == mine { self.stop() } } }
    }

    /// Nobody waits for ever. Said again, the time starts again.
    public func leave(after seconds: Double, holds: @escaping @MainActor () -> Bool = { false }) {
        limit?.cancel()
        let mine = number
        limit = Task {
            try? await Task.sleep(for: .seconds(seconds))
            while !Task.isCancelled, number == mine, holds() { try? await Task.sleep(for: .milliseconds(200)) }
            guard !Task.isCancelled, number == mine else { return }
            answer(false, by: .nobody)
            reply(nil, by: .nobody)
        }
    }

    public func answer(_ agreed: Bool, by: By = .mac) {
        guard let go = yes else { return }
        yes = nil
        close(by, goesOn: agreed)
        go.resume(returning: agreed)
    }

    public func reply(_ said: String?, by: By = .mac) {
        guard let go = words else { return }
        words = nil
        close(by, goesOn: said != nil)
        go.resume(returning: said)
    }

    /// An answer from your iPhone. One that comes too late, or belongs to another question, counts for nothing.
    /// A locked Mac presses nothing, so there a yes is a no.
    public func heard(_ message: ToMac, isLocked: Bool = false) {
        let id = task ?? ToPhone.macsOwn, isShut = isLocked && task == nil
        switch message {
        case .yes(id, number, let agreed): isShut ? shut() : answer(agreed, by: .phone)
        case .words(id, number, let said): isShut ? shut() : reply(said, by: .phone)
        default: break
        }
    }

    /// The task is over, so nothing it asked counts any more.
    public func stop() { end("Your Mac has stopped", went: true) }
    private func shut() { end("Your Mac is locked, so it left it", went: false) }

    /// Your iPhone is there again. What still waits is asked there too.
    public func phoneCame() { if let open { send(open) } }

    private func tell(_ question: ToPhone) {
        if task == nil { open = question }
        send(question)
    }

    private func end(_ why: String, went: Bool) {
        close(why, went: went)
        yes?.resume(returning: false)
        words?.resume(returning: nil)
        (yes, words) = (nil, nil)
    }

    private func close(_ by: By, goesOn: Bool) {
        switch by {
        case .mac: close("Answered on your Mac", went: true)
        case .phone: close(goesOn ? "Your Mac goes on" : "Your Mac leaves it", went: true)
        case .nobody: close("No answer, so your Mac left it", went: false)
        }
    }

    /// A task that the iPhone asked for says there itself how it goes on.
    private func close(_ words: String, went: Bool) {
        limit?.cancel()
        guard open != nil else { return }
        open = nil
        send(.ended(id: ToPhone.macsOwn, words: words, went: went))
    }
}
