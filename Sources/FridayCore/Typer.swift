/// Types into a field, once, and proves that the words are there.
public struct Typer: Sendable {
    public enum Outcome: Equatable, Sendable {
        /// The field was read back and holds exactly the text.
        case typed
        case stopped(String, mayHaveHappened: Bool)
    }

    public var limit: Duration
    public var pause: Duration

    public init(limit: Duration = .seconds(5), pause: Duration = .milliseconds(200)) {
        self.limit = limit
        self.pause = pause
    }

    /// Types only if the right place is open and the field is empty, so it never
    /// writes in another chat or adds to something you had started.
    /// `place` is the title the plan last proved was open.
    public func type(
        _ text: String, field: String, place: String?, in app: some TargetApp
    ) async throws -> Outcome {
        let target = Target(.field, field)
        switch try await ready(target, place, in: app, for: { $0.isEmpty ? .yes(text) : .no("\(target) already says \(quoted($0))") }) {
        case .no(let why): return .stopped(why, mayHaveHappened: false)
        case .yes(let id, let words): return try await prove("typing in \(target)", target, words, place, in: app) { try await app.type(text, into: id) }
        }
    }

    /// Changes one part of what stands in a field. The old words must stand there exactly once, and everything around them must still be there after it.
    public func change(_ old: String, to new: String, field: String, place: String?, in app: some TargetApp) async throws -> Outcome {
        let target = Target(.field, field)
        let found = try await ready(target, place, in: app) { value in
            let parts = value.components(separatedBy: old)
            return switch parts.count {
            case 1: .no("\(quoted(old)) isn't in \(target)")
            case 2: .yes(parts.joined(separator: new))
            default: .no("\(quoted(old)) is in \(target) \(parts.count - 1) times, so I can't tell which one is meant")
            }
        }
        switch found {
        case .no(let why): return .stopped(why, mayHaveHappened: false)
        case .yes(let id, let words): return try await prove("changing \(target)", target, words, place, in: app) { try await app.change(old, to: new, in: id) }
        }
    }

    private enum Ready {
        case yes(id: Int, words: String)
        case no(String)
    }
    private enum Judged {
        /// With everything that the field should say afterwards.
        case yes(String)
        case no(String)
    }

    private func ready(_ target: Target, _ place: String?, in app: some TargetApp, for judge: (_ value: String) -> Judged) async throws -> Ready {
        try await Patience(limit: limit, pause: pause).keepTrying(in: app) {
            let screen: Screen
            switch try await app.carefulLook() {
            case .screen(let seen): screen = seen
            case .unreadable(let why): return .notYet(.no(why))
            }
            if let why = screen.isNotAt(place) { return .settled(.no(why)) }
            switch screen.find(target) {
            case .many(let why): return .settled(.no(why))
            case .none(let why): return .notYet(.no(why))
            case .one(let item):
                guard let id = item.id else { return .settled(.no("\(target) can't be typed in")) }
                guard let value = item.value else {
                    return .settled(.no("I can't read what is in \(target), so I couldn't prove what I typed"))
                }
                return switch judge(value) {
                case .yes(let words): .settled(.yes(id: id, words: words))
                case .no(let why): .settled(.no(why))
                }
            }
        }
    }

    private func prove(_ doing: String, _ target: Target, _ text: String, _ place: String?, in app: some TargetApp, act: () async throws -> Void) async throws -> Outcome {
        do {
            try await act()
        } catch let stop as CancellationError {
            throw stop
        } catch {
            return .stopped("\(doing) went wrong: \(error)", mayHaveHappened: !(error is NothingDone))
        }
        // The place is read together with the words: the right words in the wrong chat are no proof.
        let problem: String? = try await Patience(limit: limit, pause: pause).keepTrying(in: app) {
            switch try await app.carefulLook() {
            case .unreadable(let why): return .notYet(why)
            case .screen(let screen):
                if let why = screen.isNotAt(place) { return .settled(why) }
                switch screen.answer(.see(target, value: text)) {
                case .yes: return .settled(nil)
                case .no(let why): return .notYet(why)
                }
            }
        }
        return problem.map { .stopped($0, mayHaveHappened: true) } ?? .typed
    }
}
