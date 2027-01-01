import PhoneKit
import PhoneUI
import SwiftUI
import UIKit

@main
struct FridayPhoneApp: App {
    @State private var phone = Self.phone
    private static let hands = Hands { await UIApplication.shared.open($0) }
    /// One for the app and for Siri.
    static let phone: Phone = {
        #if targetEnvironment(simulator)
        if let made = FilmStory.phone() { return made }
        #endif
        return Phone(hands: hands, ears: Hearing(), mouth: Speaking(), waker: Waker())
    }()

    /// The star on the Lock Screen.
    static let lockStar = LockStar(phone)
    /// The star at the bottom, over other apps.
    static let floatingStar = FloatingStar(phone)

    init() {
        // Not made before somebody asks for it, so ask now.
        _ = Self.lockStar
        Self.hands.starIsThere = { Self.lockStar.isThere }
        Self.lockStar.isElsewhere = { Self.floatingStar.isUp }
        // Started while the iPhone was locked, it couldn't read everything yet.
        NotificationCenter.default.addObserver(forName: UIApplication.protectedDataDidBecomeAvailableNotification, object: nil, queue: .main) { _ in MainActor.assumeIsolated { Self.phone.unlocked() } }
        TalkIntent.act = { Self.phone.settings.welcomed = true; if !Self.phone.isListening { Self.phone.listen() } }
        YesIntent.act = { Self.phone.agree($0, to: $1) }
        // iOS keeps its own list of what Friday offers, and may show an old one after an update.
        FridayShortcuts.updateAppShortcutParameters()
    }

    var body: some Scene {
        WindowGroup {
            PhoneRoom(phone)
                .background(alignment: .bottom) { FloatingPlace(Self.floatingStar).frame(width: 60, height: 60).accessibilityHidden(true) }
                .onOpenURL { url in
                    // A widget or a link: friday://listen. It can only start listening, never do something by itself.
                    if url.scheme == "friday", url.host() == "listen" { TalkIntent.act?() }
                    // The Claude app's answer, through Shortcuts.
                    Self.phone.cameBack(with: url)
                }
        }
    }
}
