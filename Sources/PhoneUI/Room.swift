import PhoneKit
import StarUI
import SwiftUI
#if os(iOS)
import UIKit
#endif

/// The iPhone app: one room with the star in it. Everything else comes up over it.
public struct PhoneRoom: View {
    @Environment(\.colorScheme) private var scheme
    @Environment(\.scenePhase) private var phase
    @Environment(\.accessibilityReduceMotion) private var calm
    @Bindable var phone: Phone
    @State private var star = CGPoint.zero
    @State private var starSize = 0.0
    @State private var burst = 0
    @State private var sheet: Sheet?
    /// For pictures: this sheet from the start.
    public enum Sheet: String, Identifiable, CaseIterable { case settings, history, welcome; public var id: Self { self } }

    public init(_ phone: Phone, sheet: Sheet? = nil) {
        self.phone = phone
        _sheet = State(initialValue: sheet ?? (phone.settings.welcomed ? nil : .welcome))
    }

    private var theme: Theme { phone.settings.theme(scheme) }

    public var body: some View {
        Home(phone: phone, burst: $burst, star: $star, starSize: $starSize, sheet: $sheet)
            .background { ground.ignoresSafeArea() }
            .dressed(theme)
            .sheet(item: $sheet) { one in
                Group {
                    switch one {
                    case .settings: SettingsSheet(phone: phone)
                    case .history: HistorySheet(phone: phone)
                    case .welcome: WelcomeSheet(phone: phone)
                    }
                }
                .dressed(theme)
            }
            .onChange(of: phone.finished) { burst += 1 }
            .onChange(of: phase) { if phase == .active { phone.cameBack() } else if phase == .background { phone.wentAway(); PhoneVoices.shared.wentAway() } }
            #if os(iOS)
            .onReceive(NotificationCenter.default.publisher(for: UIApplication.didReceiveMemoryWarningNotification)) { _ in PhoneVoices.shared.rest() }
            #endif
            .sensoryFeedback(.success, trigger: phone.finished) { _, _ in phone.settings.haptics }
            .sensoryFeedback(.error, trigger: phone.failed) { _, _ in phone.settings.haptics }
            .sensoryFeedback(.impact(weight: .light), trigger: phone.isListening) { _, _ in phone.settings.haptics }
            .task {
                PhoneVoices.shared.warmUp(phone.settings.voice)
                phone.cameBack()
                guard !calm else { return }
                while !Task.isCancelled {
                    try? await Task.sleep(for: .seconds(burst == 0 ? 0.6 : 11))
                    if phone.star == .hidden { burst += 1 }
                }
            }
    }

    private var ground: some View {
        // Both the star and this are measured from the corner of the whole screen.
        var sky = Sky(center: starSize > 0 ? star : nil, starSize: starSize, light: phone.star.light(theme.light), isNight: theme.isNight)
        (sky.isQuiet, sky.energy, sky.burst, sky.weather, sky.isCalm) = (!phone.turns.isEmpty, phone.isListening ? min(1, 0.4 + phone.voice) : phone.isBusy ? 0.7 : 0, burst, phone.settings.air(), calm)
        sky.flies = phone.settings.sparks
        return theme.ground.overlay {
                RadialGradient(stops: [.init(color: theme.light.color(theme.isNight ? 0.2 : 0.3), location: 0), .init(color: theme.light.color(theme.isNight ? 0.06 : 0.12), location: 0.4), .init(color: theme.light.color(0), location: 1)], center: .init(x: 0.5, y: 0.1), startRadius: 0, endRadius: 720)
            }
            .overlay { SkyView(sky) }
    }
}

extension PhoneSettings {
    func theme(_ scheme: ColorScheme) -> Theme { Theme(palette, isNight: look == .night || look == .phone && scheme == .dark) }
}

extension View {
    /// The theme's colours for everything inside, also for the system's own parts.
    func dressed(_ theme: Theme) -> some View {
        environment(\.theme, theme).tint(theme.glow).foregroundStyle(theme.words).preferredColorScheme(theme.isNight ? .dark : .light)
    }

    /// Floats over the room.
    @ViewBuilder func glassy(_ shape: some Shape, tint: Color? = nil) -> some View {
        if #available(iOS 26, macOS 26, *) { glassEffect(tint.map { .regular.tint($0).interactive() } ?? .regular.interactive(), in: shape) } else { background(.ultraThinMaterial, in: shape) }
    }
}

/// A round button that floats.
struct RoundButton: View {
    @Environment(\.theme) private var theme
    let name: String, image: String
    let act: () -> Void
    init(_ name: String, _ image: String, act: @escaping () -> Void) { (self.name, self.image, self.act) = (name, image, act) }

    var body: some View {
        Button(action: act) { Image(systemName: image).font(.system(size: 17, weight: .medium)).foregroundStyle(theme.words).frame(width: 44, height: 44).contentShape(.circle) }
            .buttonStyle(Pressed()).glassy(.circle).accessibilityLabel(name)
    }
}

/// Answers the finger at once.
struct Pressed: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label.scaleEffect(configuration.isPressed ? 0.95 : 1).opacity(configuration.isPressed ? 0.8 : 1).animation(.spring(duration: 0.2, bounce: 0), value: configuration.isPressed)
    }
}
