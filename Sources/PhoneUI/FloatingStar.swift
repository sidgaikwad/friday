#if os(iOS)
import AVKit
import Observation
import PhoneKit
import StarUI
import SwiftUI

/// The star in iOS's small floating window, the one for video calls. You can push it to the bottom of the screen, where nothing else of an app may be while you are in another one.
///
/// iOS opens this window only as you leave Friday, never later, and never see-through. So it stays there at rest too, and the pill fills it.
@MainActor
public final class FloatingStar: NSObject, @preconcurrency AVPictureInPictureControllerDelegate {
    @MainActor @Observable final class Sight {
        var glance = StarGlance.ready
        var words: String?
        var trail: Trail?
    }

    private let phone: Phone, sight = Sight()
    private let inside = AVPictureInPictureVideoCallViewController()
    private var window: AVPictureInPictureController?
    private var rest: Task<Void, Never>?
    public static var isPossible: Bool { AVPictureInPictureController.isPictureInPictureSupported() }
    public var isUp: Bool { window?.isPictureInPictureActive == true }

    /// iOS decides the width and takes only the shape from here, so the flattest one is the smallest. On an iPad it was 282 by 44 and 402 by 50 points; 270 by 52 came out 74 high, and a square for only the star up to 278.
    private static let slim = CGSize(width: 400, height: 52), high = CGSize(width: 400, height: 76)

    public init(_ phone: Phone) {
        self.phone = phone
        super.init()
        let view = UIHostingController(rootView: FloatingPill(sight: sight))
        inside.view.backgroundColor = UIColor(GlancePill.night)
        view.view.backgroundColor = .clear
        inside.preferredContentSize = Self.slim
        inside.addChild(view)
        view.view.frame = inside.view.bounds
        view.view.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        inside.view.addSubview(view.view)
        view.didMove(toParent: inside)
        // In Friday itself you have the real one. The window would only lie on top of it.
        for name in [UIApplication.willEnterForegroundNotification, UIApplication.didBecomeActiveNotification] {
            NotificationCenter.default.addObserver(forName: name, object: nil, queue: .main) { [weak self] _ in MainActor.assumeIsolated { self?.goAway() } }
        }
        follow()
    }

    /// `place`: where the window comes out of, on Friday's own screen.
    fileprivate func attach(_ place: UIView) {
        guard Self.isPossible else { return }
        let new = AVPictureInPictureController(contentSource: .init(activeVideoCallSourceView: place, contentViewController: inside))
        new.delegate = self
        window = new
        update()
    }

    /// iOS doesn't close it while Friday is still coming to the front.
    private func goAway() {
        Task {
            for _ in 0..<20 where isUp {
                try? await Task.sleep(for: .milliseconds(150))
                guard UIApplication.shared.applicationState != .background else { return }
                window?.stopPictureInPicture()
            }
        }
    }

    private func follow() {
        withObservationTracking { _ = (phone.glance, phone.glanceWords, phone.trail, phone.settings.starFromBottom) } onChange: { [weak self] in Task { @MainActor in self?.follow() } }
        update()
    }

    private func update() {
        window?.canStartPictureInPictureAutomaticallyFromInline = phone.settings.starFromBottom && phone.glance != nil
        let next = phone.glance ?? .ready
        rest?.cancel()
        // What came of it stays long enough to read, unless something new begins.
        guard isUp, [.done, .failed].contains(sight.glance), [.ready, .starting, .deaf].contains(next) else { return show(next, phone.glanceWords) }
        rest = Task {
            try? await Task.sleep(for: .seconds(5))
            if !Task.isCancelled { show(phone.glance ?? .ready, phone.glanceWords) }
        }
    }

    private func show(_ glance: StarGlance, _ words: String?) {
        (sight.glance, sight.words, sight.trail) = (glance, words, phone.trail)
        let size = sight.trail != nil && GlanceTrip.fits(glance) ? [.done, .failed].contains(glance) ? Self.high : Self.slim : [.done, .failed, .asking, .listening].contains(glance) && (words?.count ?? 0) > 60 ? Self.high : Self.slim
        if inside.preferredContentSize != size { inside.preferredContentSize = size }
    }

    public func pictureInPictureController(_ controller: AVPictureInPictureController, restoreUserInterfaceForPictureInPictureStopWithCompletionHandler done: @escaping (Bool) -> Void) { done(true) }
}

/// Where the floating window comes out of: nothing to see on Friday's own screen.
public struct FloatingPlace: UIViewRepresentable {
    let star: FloatingStar
    public init(_ star: FloatingStar) { self.star = star }

    public func makeUIView(context: Context) -> UIView {
        let view = UIView()
        view.backgroundColor = .clear
        view.isUserInteractionEnabled = false
        star.attach(view)
        return view
    }
    public func updateUIView(_ view: UIView, context: Context) {}
}

private struct FloatingPill: View {
    let sight: FloatingStar.Sight
    @Environment(\.accessibilityReduceMotion) private var calm

    var body: some View {
        let moves = sight.glance.isAwake && !calm
        TimelineView(.animation(paused: !moves)) { time in
            let now = time.date.timeIntervalSinceReferenceDate
            // Friday draws every picture here itself, so the star can really turn.
            GlancePill(sight.glance, words: sight.words, trail: sight.trail, turns: moves ? Int(now) : 0, form: .window, angle: moves ? (now * 70).truncatingRemainder(dividingBy: 360) : 0)
        }
        .environment(\.colorScheme, .dark)
    }
}
#endif
