import StarUI
import SwiftUI

/// The first few minutes: one thing at a time, and the star is always there.
struct Welcome: View {
    @Environment(\.theme) private var theme
    @Environment(\.accessibilityReduceMotion) private var calm
    @Bindable var model: AppModel
    @State private var step = 0

    var body: some View {
        ZStack {
            Room(from: UnitPoint(x: 0.5, y: 0.24), strength: 1.25)
            VStack(spacing: 0) {
                Spacer(minLength: 40)
                LivingStar(step == 4 ? .done(" ") : .listening(""), light: theme.light, size: step == 0 ? 220 : 130)
                    .background { if !theme.isNight { NightPatch(size: step == 0 ? 190 : 115) } }
                Text(title).font(.system(size: step == 0 ? 38 : 28, weight: .semibold)).tracking(step == 0 ? -1 : -0.6).padding(.top, 14).accessibilityAddTraits(.isHeader)
                Text(about).font(.system(size: 14.5)).foregroundStyle(theme.quiet).multilineTextAlignment(.center).frame(maxWidth: 430).padding(.top, 8)
                content.frame(maxWidth: 500).padding(.top, 26)
                Spacer(minLength: 24)
                HStack(spacing: 12) {
                    if step > 0 { Button("Back") { go(-1) }.buttonStyle(SoftButton(small: false)) }
                    Button(step == 4 ? "Start" : step == 0 ? "Get started" : "Continue") { step == 4 ? model.act.finishSetup() : go(1) }
                        .buttonStyle(GlowButton()).keyboardShortcut(.defaultAction)
                }
                HStack(spacing: 7) { ForEach(0..<5, id: \.self) { place in Capsule().fill(place == step ? theme.glow : theme.faint.opacity(0.4)).frame(width: place == step ? 18 : 6, height: 6) } }
                    .padding(.top, 22).padding(.bottom, 34).accessibilityLabel("Step \(step + 1) of 5")
            }
            .padding(.horizontal, 40)
        }
    }

    private func go(_ way: Int) { withAnimation(calm ? nil : .spring(duration: 0.45, bounce: 0)) { step += way } }

    private var title: String { ["I'm Friday", "Let me help", "Your voice, or your keyboard", "Pick a brain", "Ready"][step] }

    private var about: String {
        [
            "Say what you want done on your Mac. I do it, check every step, and ask before anything is sent.",
            "Your Mac asks you to allow this. Friday can't switch it on for you.",
            "Everything works by typing too, so the voice can wait.",
            "It turns your words into a plan. You can change it at any time.",
            "Hold \(model.settings.talkKey.text) and talk, or type here. Esc twice always stops me.",
        ][step]
    }

    @ViewBuilder private var content: some View {
        switch step {
        case 1:
            Part("") {
                ForEach([Permission.accessibility, .microphone]) { one in
                    Row(one.name, one.why) {
                        if model.permissions[one] == true { Label("On", systemImage: "checkmark").font(.system(size: 12.5, weight: .medium)).foregroundStyle(theme.good) } else { Button("Turn on") { model.act.allow(one) }.buttonStyle(GlowButton(small: true)) }
                    }
                }
            }
        case 2:
            Part("") {
                Row("Ears and a voice", "About 1 GB, once. Then it works without internet.") {
                    if model.speechReady == 1 { Label("Here", systemImage: "checkmark").font(.system(size: 12.5, weight: .medium)).foregroundStyle(theme.good) }
                    else if let part = model.speechReady { ProgressView(value: part).tint(theme.glow).frame(width: 110) }
                    else { Button("Download", action: model.act.getSpeech).buttonStyle(SoftButton()) }
                }
                SwitchRow("Listen for \u{201C}Hey Friday\u{201D}", "You can turn this on later too.", isOn: $model.settings.heyFriday)
            }
        case 3:
            Part("") {
                ForEach(model.services.filter { $0.job == .brain }.prefix(3)) { service in
                    Row(service.name, service.about) {
                        if model.settings.brain == service.id { Label("Picked", systemImage: "checkmark").font(.system(size: 12.5, weight: .medium)).foregroundStyle(theme.good) }
                        else { Button(service.isReady ? "Pick" : "Add key later") { model.settings.brain = service.id }.buttonStyle(SoftButton()) }
                    }
                }
            }
        case 4:
            VStack(spacing: 9) {
                ForEach(["\u{201C}What is 48 times 12\u{201D}", "\u{201C}In Reminders, add milk\u{201D}", "\u{201C}WhatsApp myself: buy bread\u{201D}"], id: \.self) { words in
                    Text(words).font(.system(size: 15, weight: .medium)).foregroundStyle(theme.words.opacity(0.85))
                }
            }
        default: EmptyView()
        }
    }
}

/// The small window under the menu bar's star.
public struct MenuPanel: View {
    @Environment(\.colorScheme) private var system
    @Environment(\.accessibilityReduceTransparency) private var solid
    @Bindable var model: AppModel
    let open: (Page) -> Void
    let quit: () -> Void
    @State private var draft = ""
    @FocusState private var typing: Bool

    public init(_ model: AppModel, open: @escaping (Page) -> Void, quit: @escaping () -> Void) { (self.model, self.open, self.quit) = (model, open, quit) }

    public var body: some View {
        let theme = model.theme(system, solid: solid)
        VStack(alignment: .leading, spacing: 12) {
            HStack(spacing: 9) {
                LivingStar(model.bar == .hidden ? .listening("") : model.bar, light: theme.light, voice: model.voice, size: 38).background { if !theme.isNight { NightPatch(size: 32) } }
                VStack(alignment: .leading, spacing: 1) {
                    Text("Friday").font(.system(size: 13.5, weight: .semibold))
                    Text(status).font(.note).foregroundStyle(theme.quiet).lineLimit(2)
                }
                Spacer()
                if model.isBusy { Button("Stop", action: model.act.stop).buttonStyle(SoftButton(tone: theme.bad)) }
            }
            HStack(spacing: 8) {
                TextField("", text: $draft, prompt: Text(model.missing ?? "Ask or tell Friday anything").foregroundStyle(theme.faint)).textFieldStyle(.plain).font(.system(size: 13)).focused($typing).onSubmit {
                    guard !draft.isEmpty, model.canType else { return }
                    model.missing == nil ? model.act.ask(draft) : model.act.reply(draft)
                    draft = ""
                }
                Button(action: model.act.listen) { Image(systemName: "mic.fill").font(.system(size: 11.5, weight: .semibold)).foregroundStyle(theme.glow).frame(width: 24, height: 24).background(theme.glow.opacity(0.15), in: .circle) }.buttonStyle(.plain).accessibilityLabel("Talk")
            }
            .padding(.leading, 13).padding(.trailing, 6).frame(height: 36).background(theme.isNight ? theme.hover : theme.well, in: .capsule)
            if let last = model.history.last {
                VStack(alignment: .leading, spacing: 3) {
                    Text("Last").font(.label).foregroundStyle(theme.faint)
                    Text(last.said).font(.rowTitle).lineLimit(1)
                    Text(last.words).font(.note).foregroundStyle(theme.quiet).lineLimit(2)
                }
            }
            HStack {
                Text("\u{201C}Hey Friday\u{201D}").font(.rowTitle)
                Spacer()
                Toggle("Hey Friday", isOn: $model.settings.heyFriday).labelsHidden().toggleStyle(StarSwitch())
            }
            HStack(spacing: 8) {
                Button("Open Friday") { open(.home) }.buttonStyle(SoftButton())
                Button("Settings") { open(.general) }.buttonStyle(SoftButton())
                Spacer()
                Button("Quit", action: quit).buttonStyle(SoftButton())
            }
        }
        .padding(14)
        .frame(width: 300)
        .background { Room(from: UnitPoint(x: 0.12, y: 0), strength: 0.9) }
        .environment(\.theme, theme).environment(\.colorScheme, theme.isNight ? .dark : .light).foregroundStyle(theme.words).tint(theme.glow)
        .onAppear { typing = true }
    }

    private var status: String {
        switch model.bar {
        case .hidden: model.settings.heyFriday && model.permissions[.microphone] == true ? "Listening for \u{201C}Hey Friday\u{201D}" : "Hold \(model.settings.talkKey.text) to talk"
        case .listening: "Listening"
        case .thinking: "Thinking"
        case .working(let words, _, _), .needing(let words, _), .done(let words), .stopped(let words): words
        case .asking(let ask): ask.line
        }
    }
}
