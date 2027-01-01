#if targetEnvironment(simulator)
import Brains
import FridayCore
import PhoneKit
import StarUI
import SwiftUI
import UIKit

/// Made-up talks for pictures and films, in the simulator only: `SIMCTL_CHILD_FRIDAY_FILM=trip xcrun simctl launch ...`.
/// The app itself is the real one. Only what it hears, what the AI answers and what it would do to the iPhone are made up.
@MainActor enum FilmStory {
    static let name = ProcessInfo.processInfo.environment["FRIDAY_FILM"]

    private struct Talk { var said: [String], ai: [String] = [] }
    private static let talks: [String: Talk] = [
        "rest": Talk(said: []),
        "trip": Talk(said: ["I'm planning a trip to France, January first to tenth", "From Mumbai"], ai: [
            #"{"do": [], "say": "", "ask": "Where are you flying from?"}"#,
            #"{"do": [], "say": "Ten days is enough for Paris and Nice. Fly into Paris, take the train south after five nights, and fly home from Nice.", "ask": ""}"#,
        ]),
        "alarm": Talk(said: ["Set an alarm", "seven in the morning"]),
        "two": Talk(said: ["Remind me to call mom at 6 pm and set a timer for 10 minutes"]),
        "sky": Talk(said: ["Why is the sky blue?"], ai: [#"{"do": [], "say": "Sunlight is a mix of all colours. The air scatters the short blue waves much more than the long red ones, so blue reaches your eyes from every side.", "ask": ""}"#]),
    ]

    /// "trip" in the app; "trip-away" over the home screen.
    static func phone() -> Phone? {
        guard let name, let talk = talks[name.replacingOccurrences(of: "-away", with: "")] else { return nil }
        let isAway = name.hasSuffix("-away")
        let ears = Ears(talk.said), brain = Answers(talk.ai)
        let folder = URL.temporaryDirectory.appending(path: "film-\(UUID().uuidString)")
        let phone = Phone(hands: Made(), ears: ears, mouth: Mouth(), waker: Sleeper(), store: PhoneStore(folder), vault: .empty, brain: { _ in brain })
        phone.settings.welcomed = true
        phone.settings.brain = "claude"
        phone.settings.weather = ProcessInfo.processInfo.environment["FRIDAY_AIR"] ?? "none"
        phone.settings.sounds = false
        (phone.settings.heyFriday, phone.settings.heyFridayAway) = (true, isAway)
        if let palette = ProcessInfo.processInfo.environment["FRIDAY_THEME"].flatMap(Palette.init(rawValue:)) { phone.settings.palette = palette }
        if ProcessInfo.processInfo.environment["FRIDAY_DAY"] != nil { phone.settings.look = .day }
        guard !talk.said.isEmpty else { return phone }
        Task {
            var stay = UIBackgroundTaskIdentifier.invalid
            stay = UIApplication.shared.beginBackgroundTask { UIApplication.shared.endBackgroundTask(stay) }
            try? await Task.sleep(for: .seconds(isAway ? 7 : 3))
            phone.listen()
        }
        return phone
    }

    private final class Ears: PhoneEars {
        private var said: [String]
        init(_ said: [String]) { self.said = said }
        private var talking: Task<Void, Never>?
        func listen(_ language: String, withSound: Bool, _ span: Span) -> AsyncThrowingStream<Heard, any Error> {
            let (stream, go) = AsyncThrowingStream.makeStream(of: Heard.self)
            let words = said.isEmpty ? [] : said.removeFirst().split(separator: " ")
            talking = Task {
                go.yield(.ready)
                let start = Date.now
                func loud(_ share: Double) { let t = -start.timeIntervalSinceNow; go.yield(.loud(share * (0.35 + 0.65 * abs(sin(t * 8.5)) * (0.6 + 0.4 * abs(sin(t * 3.1)))))) }
                func wait(_ seconds: Double, _ share: Double) async { let end = Date.now.addingTimeInterval(seconds); while .now < end { loud(share); try? await Task.sleep(for: .milliseconds(33)) } }
                await wait(0.8, 0.05)
                var so = ""
                for word in words { so += (so.isEmpty ? "" : " ") + word; go.yield(.words(so)); await wait(0.16 + 0.03 * Double(word.count), 1) }
                await wait(0.7, 0.04)
                if words.isEmpty { try? await Task.sleep(for: .seconds(60)) }
                go.finish()
            }
            return stream
        }
        func stop() { talking?.cancel() }
        func close() { stop() }
        var isAllowed: Bool { true }
    }

    private final class Mouth: PhoneMouth {
        func say(_ words: String, voice: String, speed: Double) async { try? await Task.sleep(for: .seconds(0.5 + 0.055 * Double(words.count))) }
        func hush() {}
        func play(_ sound: PhoneSound) {}
    }

    private final class Sleeper: PhoneWaker {
        private var room: AsyncStream<Overheard>.Continuation?
        func open(_ language: String) async throws -> AsyncStream<Overheard> { let (stream, room) = AsyncStream.makeStream(of: Overheard.self); self.room = room; return stream }
        func close() { room?.finish() }
        func learn(_ sentences: [[Float]]) async throws -> [Float] { [] }
        func ready() async {}
        func isSame(_ sound: [Float], as mine: [Float], isAnswer: Bool) async -> Bool { true }
    }

    private actor Queue { var all: [String]; init(_ all: [String]) { self.all = all }; func next() -> String { all.isEmpty ? #"{"do": [], "say": "Done.", "ask": ""}"# : all.removeFirst() } }
    private struct Answers: Brain {
        let name = "Claude"
        let queue: Queue
        init(_ all: [String]) { queue = Queue(all) }
        func answer(system: String, prompt: String) async throws -> BrainAnswer { try await Task.sleep(for: .seconds(2.2)); return BrainAnswer(text: await queue.next(), tokensIn: 900, tokensOut: 60) }
    }

    private final class Made: PhoneHands {
        private func time(_ date: Date) -> String { date.formatted(date: .omitted, time: .shortened) }
        func remind(_ what: String, at date: Date?) async throws -> Did { try? await Task.sleep(for: .seconds(0.7)); return Did("Reminder set: \(what)" + (date.map { ", at \(time($0))" } ?? "")) {} }
        func event(_ title: String, at date: Date, minutes: Int) async throws -> Did { Did("In your calendar: \(title)") {} }
        func timer(_ seconds: Int) async throws -> Did { try? await Task.sleep(for: .seconds(0.7)); return Did("Timer set for \(seconds / 60) minutes") {} }
        func alarm(_ date: Date) async throws -> Did { try? await Task.sleep(for: .seconds(0.7)); return Did("Alarm set for \(time(date))") {} }
        func agenda(_ day: Order.Day) async throws -> String { "Nothing in your calendar" }
        func number(of who: String) async -> (name: String, number: String)? { nil }
        func open(_ url: URL) async -> Bool { false }
        var isInFront: Bool { UIApplication.shared.applicationState == .active }
        var isLocked: Bool { false }
        func offer(_ words: String) async -> Bool { false }
        func takeBackOffer() {}
        var showsStar: Bool { true }
        func mayOffer() async {}
    }
}
#endif
