#if os(iOS)
import ActivityKit
import Observation
import PhoneKit
import StarUI
import UIKit

/// Keeps the star on the Lock Screen while Friday listens for "Hey Friday" there. iOS shows it; Friday only says what changed.
@MainActor
public final class LockStar {
    private let phone: Phone
    /// iOS keeps the star itself; this is its name.
    private var one: String?
    private struct Sight: Equatable { var glance: StarGlance, words: String?, trail: Trail?, ask: Ask?, question = 0 }
    private var shown: Sight?, turns = 0
    /// When it came up over another app last. iOS takes it away again after 6 seconds.
    private var raised = Date.distantPast
    /// There is something new that you should see. It comes up once for that. You can swipe it away like any note, and then it stays away until the next new thing.
    private var isDue = false
    /// Until then the answer stays, so that you can read it.
    private var readable = Date.distantPast
    /// It is there, so it can come up over other apps.
    public var isThere: Bool { Activity<StarActivity>.activities.contains { $0.id == one && ($0.activityState == .active || $0.activityState == .stale) } }
    /// Friday's small window shows it already.
    public var isElsewhere: () -> Bool = { false }
    private var work: Task<Void, Never>?, beat: Task<Void, Never>?, turning: Task<Void, Never>?, again: Task<Void, Never>?
    /// Without a sign of life for this long, it says that it can't hear you.
    private static let alive = 180.0

    public init(_ phone: Phone) {
        self.phone = phone
        // From an earlier run of the app: go on with it.
        let all = Activity<StarActivity>.activities.map(\.id)
        one = all.first
        for old in all.dropFirst() { Task { await Self.end(old) } }
        let center = NotificationCenter.default
        center.addObserver(forName: UIApplication.didBecomeActiveNotification, object: nil, queue: .main) { [weak self] _ in MainActor.assumeIsolated { self?.isLocking = false; self?.update(again: true) } }
        center.addObserver(forName: UIApplication.willTerminateNotification, object: nil, queue: .main) { [weak self] _ in MainActor.assumeIsolated { self?.sayGoodbye() } }
        // Nothing you said may stay there once the iPhone is locked.
        center.addObserver(forName: UIApplication.protectedDataWillBecomeUnavailableNotification, object: nil, queue: .main) { [weak self] _ in MainActor.assumeIsolated { self?.isLocking = true; self?.update() } }
        center.addObserver(forName: UIApplication.protectedDataDidBecomeAvailableNotification, object: nil, queue: .main) { [weak self] _ in MainActor.assumeIsolated { self?.isLocking = false; self?.update() } }
        follow()
    }

    /// From the moment iOS says that it locks until it is open again.
    private var isLocking = false
    private var sight: Sight? { phone.glance.map { Sight(glance: $0, words: isLocking && $0 != .offering ? nil : phone.glanceWords, trail: isLocking ? phone.trail?.bare : phone.trail, ask: isLocking ? nil : phone.glanceAsk?.ask, question: phone.glanceAsk?.number ?? 0) } }

    private func follow() {
        withObservationTracking { _ = sight } onChange: { [weak self] in Task { @MainActor in self?.follow() } }
        update()
    }

    private func update(again: Bool = false) {
        if again { shown = nil }
        guard work == nil else { return }
        work = Task {
            while sight != shown {
                // What came of it stays for a while, unless something new begins.
                if let next = sight, [.ready, .starting, .deaf].contains(next.glance), readable > .now, !isLocking, UIApplication.shared.applicationState != .active { try? await Task.sleep(for: .milliseconds(100)); continue }
                // It is just coming up. A change right now, and iOS drops that.
                if -raised.timeIntervalSinceNow < Self.rises, sight != nil, !isLocking, UIApplication.shared.applicationState != .active { try? await Task.sleep(for: .milliseconds(100)); continue }
                let next = sight
                await show(next)
                shown = next
            }
            work = nil
            turn()
        }
    }

    /// iOS moves the star from one state to the next, and no further. So while Friday listens or thinks, there is a next one every second.
    private func turn() {
        turning?.cancel()
        guard let one, let sight = shown, sight.glance.isAwake else { return turning = nil }
        turning = Task {
            while true {
                try? await Task.sleep(for: .seconds(1))
                // In front, you see the big star.
                guard !Task.isCancelled else { return }
                guard UIApplication.shared.applicationState != .active, work == nil else { continue }
                turns += 1
                await Self.update(one, content(sight), comesUp: raises(sight))
            }
        }
    }

    /// How long it needs to come up, how long iOS leaves it there, and how long until it is really gone.
    private static let rises = 1.2, up = 6.0, gone = 7.0

    /// iOS shows a sign of its own for the phrase it heard, and nobody can turn that off. Two at once is one too many, so "I'm listening" waits until that one is gone.
    private func isTooSoon(_ sight: Sight) -> Bool { sight.glance == .listening && -phone.calledAt.timeIntervalSinceNow < 2.5 }

    /// Whether that is something new, or only the same with other words. A question and the wait for its answer are one thing.
    private func isNew(_ sight: Sight) -> Bool {
        guard Self.loud.contains(sight.glance) else { return false }
        let waits: Set<StarGlance> = [.asking, .listening]
        guard let shown, shown.glance == sight.glance || waits.isSuperset(of: [shown.glance, sight.glance]) else { return true }
        return shown.words != sight.words || shown.question != sight.question
    }

    /// Whether it comes up now, over the app you are in. While it is still up, a new one would push the old one out and get lost itself, so then it only changes in place.
    private func raises(_ sight: Sight) -> Bool {
        again?.cancel()
        guard isDue, UIApplication.shared.applicationState != .active else { return false }
        // Only this one can be tapped to go on, so it comes up in any case.
        guard sight.glance == .offering || !isElsewhere() else { return false }
        guard !isTooSoon(sight) else { return false }
        let since = -raised.timeIntervalSinceNow
        if since > Self.gone { (raised, isDue) = (.now, false); return true }
        // Too little time left to read it, or to tap it: it comes once more.
        let needs = sight.glance == .offering ? Self.up / 2 : min(Self.up, 1.5 + 0.05 * Double(sight.words?.count ?? 0))
        guard Self.up - since < needs, !sight.glance.isAwake else { return false }
        again = Task {
            try? await Task.sleep(for: .seconds(Self.gone + 0.1 - since))
            guard !Task.isCancelled, let one, shown == sight, UIApplication.shared.applicationState != .active else { return }
            (raised, isDue) = (.now, false)
            await Self.update(one, content(sight), comesUp: true)
        }
        readable = .now.addingTimeInterval(Self.gone - since + Self.up + 0.5)
        return false
    }

    private nonisolated static func end(_ id: String) async { for one in Activity<StarActivity>.activities where one.id == id { await one.end(nil, dismissalPolicy: .immediate) } }
    /// False if it isn't there any more.
    @discardableResult private nonisolated static func update(_ id: String, _ content: ActivityContent<StarActivity.ContentState>, comesUp: Bool = false) async -> Bool {
        // With an alert, iOS brings the star up over the app you are in. Friday makes its own sounds, so this one is silent.
        let alert = comesUp ? AlertConfiguration(title: "Friday", body: "\(content.state.glance.title)", sound: .named("Quiet.caf")) : nil
        for one in Activity<StarActivity>.activities where one.id == id && (one.activityState == .active || one.activityState == .stale) { await one.update(content, alertConfiguration: alert); return true }
        return false
    }

    /// What you should see at once, wherever you are.
    private static let loud: Set<StarGlance> = [.listening, .asking, .offering, .done, .failed]

    private func content(_ sight: Sight) -> ActivityContent<StarActivity.ContentState> {
        ActivityContent(state: .init(sight.glance, turns: turns, words: sight.words, trail: sight.trail, ask: sight.ask, question: sight.question), staleDate: .now.addingTimeInterval(Self.alive), relevanceScore: 50)
    }

    private func show(_ sight: Sight?) async {
        guard let sight else {
            beat?.cancel(); beat = nil
            if let one { await Self.end(one) }
            return one = nil
        }
        turns += 1
        // What it asked or found and couldn't show yet stays due, until something else takes its place.
        if isNew(sight) { isDue = true } else if !Self.loud.contains(sight.glance), !sight.glance.isAwake { isDue = false }
        var isThere = false
        readable = [.done, .failed].contains(sight.glance) && sight.words != nil ? .now.addingTimeInterval(Self.up + 0.5) : .distantPast
        if let one { isThere = await Self.update(one, content(sight), comesUp: raises(sight)) }
        if !isThere {
            // iOS lets an app begin this only while you look at it, or just called it.
            let isInFront = UIApplication.shared.applicationState == .active
            guard isInFront || phone.isCalled, ActivityAuthorizationInfo().areActivitiesEnabled else { return }
            one = try? Activity.request(attributes: StarActivity(), content: content(sight)).id
            // A new one iOS brings up by itself, for 3 seconds, and what Friday brings up meanwhile goes away with it. So from then on it's Friday's turn.
            if one != nil, !isInFront { raised = .now.addingTimeInterval(2.7 - Self.gone) }
        }
        guard one != nil, beat == nil else { return }
        beat = Task {
            while !Task.isCancelled {
                try? await Task.sleep(for: .seconds(60))
                guard !Task.isCancelled, let one, let shown else { continue }
                await Self.update(one, content(shown))
            }
        }
    }

    /// Swiped away: the star says so at once, and doesn't pretend to listen.
    private func sayGoodbye() {
        guard let id = one else { return }
        turns += 1
        let last = ActivityContent(state: StarActivity.ContentState(.deaf, turns: turns), staleDate: nil)
        let told = DispatchSemaphore(value: 0)
        Task.detached {
            await Self.update(id, last)
            told.signal()
        }
        _ = told.wait(timeout: .now() + 1)
    }
}
#endif
