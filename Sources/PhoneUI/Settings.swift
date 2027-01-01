import Brains
import FridayCore
import PhoneKit
import StarUI
import SwiftUI
#if os(iOS)
import UIKit
#endif

/// Small words under a group.
struct Foot<Words: View>: View {
    @Environment(\.theme) private var theme
    @ViewBuilder let words: Words
    var body: some View { words.foregroundStyle(theme.quiet) }
}

/// Every sheet has a name, a way out, and the theme behind it.
struct Page<Content: View>: View {
    @Environment(\.theme) private var theme
    @Environment(\.dismiss) private var dismiss
    let name: String
    var isFirst = false
    @ViewBuilder let content: Content

    var body: some View {
        Form { Group { content }.listRowBackground(theme.isNight ? theme.raised(0.055) : Color.white) }
            .formStyle(.grouped).scrollContentBackground(.hidden)
            .background { theme.ground.ignoresSafeArea() }
            .navigationTitle(name)
            #if os(iOS)
            .navigationBarTitleDisplayMode(.inline)
            #endif
            .toolbar { if isFirst { ToolbarItem(placement: .confirmationAction) { Button("Done") { dismiss() } } } }
    }
}

struct SettingsSheet: View {
    @Environment(\.theme) private var theme
    @Bindable var phone: Phone

    var body: some View {
        NavigationStack {
            Page(name: "Settings", isFirst: true) {
                Section {
                    link("Look", phone.settings.palette.name, "paintpalette") { LookPage(phone: phone) }
                    link("Voice", phone.settings.speaks ? "On" : "Off", "waveform") { VoicePage(phone: phone) }
                }
                Section {
                    link("Who answers", answers, "brain") { BrainPage(phone: phone) }
                    link("Your Mac", macState, "macbook") { MacPage(phone: phone) }
                    link("Zepto", !phone.settings.fillsOwnCart ? "In its app" : phone.zepto.isConnected ? "Connected" : "Not connected", "cart") { ZeptoPage(phone: phone) }
                    link("Usage", "", "chart.bar") { UsagePage(phone: phone) }
                }
                Section {
                    link("What I can do", "", "sparkles") { CanDoPage() }
                    link("Privacy", "", "hand.raised") { PrivacyPage(phone: phone) }
                }
                Section { LabeledContent("Version", value: Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? "") }
            }
        }
        .onAppear { phone.zepto.look() }
    }

    private func link(_ name: String, _ value: String, _ image: String, @ViewBuilder to page: @escaping () -> some View) -> some View {
        NavigationLink { page() } label: { LabeledContent { Text(value) } label: { Label(name, systemImage: image) } }
    }

    private var answers: String {
        switch phone.settings.brain { case "apple": "Apple"; case "mac": "Your Mac"; default: AnswerApp(rawValue: phone.settings.brain)?.name ?? Phone.companies.first { $0.0 == phone.settings.brain }?.1 ?? "" }
    }
    private var macState: String { switch phone.mac { case .none: "Not connected"; case .away: "Away"; case .calling: "Looking"; case .here: "Connected" } }
}

// MARK: Look

struct LookPage: View {
    @Environment(\.theme) private var theme
    @Environment(\.accessibilityReduceMotion) private var calm
    @Bindable var phone: Phone

    var body: some View {
        Page(name: "Look") {
            Section("Theme") {
                LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 10), count: 4), spacing: 16) {
                    ForEach(Palette.allCases) { palette in
                        let one = Theme(palette, isNight: theme.isNight)
                        choice(palette.name, isOn: phone.settings.palette == palette) { phone.settings.palette = palette } picture: {
                            one.ground.overlay { RadialGradient(colors: [one.light.color(0.5), one.light.color(0)], center: .center, startRadius: 0, endRadius: 44) }
                                .overlay { Star().fill(theme.isNight ? .white : one.glow).frame(width: 24, height: 24) }
                        }
                    }
                }
                .padding(.vertical, 8)
                Picker("Brightness", selection: $phone.settings.look) { Text("Night").tag(PhoneSettings.Look.night); Text("Day").tag(PhoneSettings.Look.day); Text("Like the iPhone").tag(PhoneSettings.Look.phone) }
                    .pickerStyle(.segmented).labelsHidden().padding(.vertical, 4)
            }
            Section("Weather") {
                LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 10), count: 4), spacing: 16) {
                    ForEach([("season", "By season")] + Weather.allCases.map { ($0.rawValue, $0 == .blossom ? "Blossom" : $0.rawValue.capitalized) } + [("none", "None")], id: \.0) { id, name in
                        choice(name, isOn: phone.settings.weather == id) { phone.settings.weather = id } picture: { sky(id) }
                    }
                }
                .padding(.vertical, 8)
            }
            Section { NavigationLink("Where the pill sits") { PillPage(phone: phone) } }
            Section { Toggle("Sparks from the star", isOn: $phone.settings.sparks); Toggle("Sounds", isOn: $phone.settings.sounds); Toggle("Taps you can feel", isOn: $phone.settings.haptics) }
        }
    }

    private func sky(_ id: String) -> some View {
        var sky = Sky(center: nil, starSize: 0, light: theme.light, isNight: theme.isNight)
        (sky.weather, sky.scale, sky.isCalm) = (Weather(rawValue: id), 0.5, calm)
        return theme.raised(0.1).overlay { SkyView(sky) }.overlay {
            if id == "season" { Image(systemName: "calendar").font(.title2).foregroundStyle(theme.glow) } else if id == "none" { Image(systemName: "circle.slash").font(.title2).foregroundStyle(theme.quiet) }
        }
    }

    private func choice(_ name: String, isOn: Bool, act: @escaping () -> Void, @ViewBuilder picture: () -> some View) -> some View {
        let shape = RoundedRectangle(cornerRadius: 16, style: .continuous)
        return Button(action: act) {
            VStack(spacing: 7) {
                picture().frame(height: 62).clipShape(shape).overlay { shape.strokeBorder(isOn ? theme.glow : theme.line, lineWidth: isOn ? 2.5 : 1) }
                Text(name).font(.caption).foregroundStyle(isOn ? theme.words : theme.quiet).lineLimit(1).minimumScaleFactor(0.7)
            }
            .contentShape(.rect)
        }
        .buttonStyle(Pressed()).accessibilityAddTraits(isOn ? .isSelected : [])
    }
}

// MARK: Voice

/// As on the Mac, you say where it sits. Over other apps, iOS has the last word.
struct PillPage: View {
    @Bindable var phone: Phone
    private var goesAway: Bool { phone.settings.heyFriday && phone.settings.heyFridayAway }
    /// Without that window on this device, there is only the note.
    private var over: Binding<PhoneSettings.Over> {
        #if os(iOS)
        let has = FloatingStar.isPossible
        #else
        let has = false
        #endif
        return Binding { phone.settings.over == .window && !has ? .news : phone.settings.over } set: { phone.settings.over = $0 }
    }

    var body: some View {
        Page(name: "The pill") {
            Section {
                Picker("In Friday", selection: $phone.settings.pillPlace) { Text("By the camera").tag(PhoneSettings.Place.top); Text("By the text field").tag(PhoneSettings.Place.bottom) }
            } footer: { Foot { Text("Push it to its edge, and it goes away until the next thing. Tap anywhere beside it, and I stop at once.") } }
            Section {
                if goesAway {
                    Picker("Over other apps", selection: over) {
                        Text("When something is new").tag(PhoneSettings.Over.news)
                        #if os(iOS)
                        if FloatingStar.isPossible { Text("In a small window").tag(PhoneSettings.Over.window) }
                        #endif
                        Text("Nowhere").tag(PhoneSettings.Over.nowhere)
                    }
                }
            } footer: { Foot {
                switch goesAway ? over.wrappedValue : nil {
                case .news: Text("It comes down at the top for a few seconds, and it stays on the Lock Screen. How big it is there is up to iOS.")
                case .window: Text("It stays all the time, as a thin strip. iOS doesn't let it be any smaller, but you can push it over the edge. It is on the Lock Screen too.")
                case .nowhere: Text("You only hear me there, and see me when you come back.")
                case nil: Text("Over other apps it is only there with \u{201C}Hey Friday\u{201D} on in other apps too. That is under Voice.")
                }
                Text("Only an iPhone with a Dynamic Island lets an app into the black part at the top, over other apps.")
            } }
        }
    }
}

struct VoicePage: View {
    @Bindable var phone: Phone
    @State private var languages: [(id: String, name: String)] = []
    @State private var voices: [(id: String, name: String, about: String)] = []
    @State private var trouble: String?

    var body: some View {
        Page(name: "Voice") {
            wake
            Section {
                Toggle("Speak when I spoke", isOn: $phone.settings.speaks)
                Toggle("Speak when I typed too", isOn: $phone.settings.alwaysSpeaks)
                Toggle("Keep talking", isOn: $phone.settings.goesOn)
                Toggle("Hear my yes or no", isOn: $phone.settings.hearsAnswers)
            } footer: { Foot { Text("With Keep talking, I listen again after each answer. If you say nothing, I stop. And while a yes or no waits, I listen for it even if you typed. Paying, deleting and signing in always need a tap.") } }
            mine
            Section {
                NavigationLink { VoicesPage(phone: phone) } label: { LabeledContent("Friday's voice", value: voiceName) }
                VStack(alignment: .leading) { Text("Speed"); Slider(value: $phone.settings.speed, in: 0.6...1.6) { Text("Speed") } minimumValueLabel: { Image(systemName: "tortoise") } maximumValueLabel: { Image(systemName: "hare") } }
                Button("Say something") { phone.sample() }
            } footer: { if let why = PhoneVoices.shared.trouble { Foot { Text(why) } } }
            Section {
                Picker("I speak", selection: $phone.settings.language) { ForEach(languages, id: \.id) { Text($0.name).tag($0.id) } }
            } footer: { Foot { Text("Your voice is turned into text on this iPhone. The sound never leaves it.") } }
        }
        .alert(trouble ?? "", isPresented: .init(get: { trouble != nil }, set: { if !$0 { trouble = nil } })) { Button("OK") {} }
        .task {
            languages = Hearing.languages()
            if !languages.contains(where: { $0.id == phone.settings.language }) { languages.insert((phone.settings.language, Locale.current.localizedString(forIdentifier: phone.settings.language) ?? phone.settings.language), at: 0) }
            voices = await Speaking.voices()
        }
    }
}

extension VoicePage {
    private var voiceName: String {
        if let voice = phone.settings.macVoice { return phone.macVoices.first { $0.id == voice }?.name ?? "On your Mac" }
        if let (model, id) = PhoneVoices.read(phone.settings.voice) { return model.voices.first { $0.id == id }?.name ?? "" }
        return voices.first { $0.id == phone.settings.voice }?.name ?? "Apple"
    }

    private var wake: some View {
        Section {
            Toggle("Listen for \u{201C}Hey Friday\u{201D}", isOn: $phone.settings.heyFriday)
            if phone.settings.heyFriday { Toggle("Also in other apps, and locked", isOn: $phone.settings.heyFridayAway) }
            if phone.settings.heyFriday, phone.settings.heyFridayAway { NavigationLink("Where the pill sits") { PillPage(phone: phone) } }
            NavigationLink("When Friday is closed too") { HeyPage(phone: phone) }
        } footer: {
            Foot {
                switch phone.waking {
                case .trouble(let why): Text(why)
                case .starting: Text("Getting ready")
                default:
                    if let woken { Text(woken) }
                    Text(phone.settings.heyFridayAway ? "The orange dot stays on, and it uses more battery. Go to the Home Screen, but don't swipe Friday away: then an iPhone stops it, and you must open it once. Locked, I only do what anybody may hear." : "Then say it in one go: \u{201C}Hey Friday, set a timer for 10 minutes\u{201D}. It works while Friday is open.")
                }
            }
        }
    }

    /// So that you know whom to teach better, or turn off, if nobody called.
    private var woken: String? {
        switch phone.lastWake {
        case .ownEars(let date): "I last heard my name at \(date.formatted(date: .omitted, time: .shortened))."
        case .iPhone(let date): "The iPhone itself last woke me at \(date.formatted(date: .omitted, time: .shortened)). If nobody called, open the iPhone's Settings, Accessibility, Vocal Shortcuts, and record \u{201C}Hey Friday\u{201D} again. Or was it Back Tap, or the Action button?"
        case nil: nil
        }
    }

    private var mine: some View {
        Section {
            if phone.knowsMyVoice || phone.settings.onlyMyVoice { Toggle("Follow only my voice", isOn: $phone.settings.onlyMyVoice) }
            if let lesson = phone.lesson {
                VStack(alignment: .leading, spacing: 10) {
                    Text("Read this out loud").font(.footnote)
                    Text(lesson.line).font(.title3.weight(.semibold))
                    ProgressView(value: lesson.part)
                }.padding(.vertical, 6)
            } else {
                Button(phone.knowsMyVoice ? "Teach it again" : "Teach it your voice") { Task { do { try await phone.learnMyVoice() } catch { trouble = "\(error)" } } }
                if phone.knowsMyVoice || phone.settings.onlyMyVoice { Button("Forget my voice", role: .destructive) { phone.forgetMyVoice() } }
            }
        } header: { Text("Only my voice") } footer: { Foot {
            if phone.settings.onlyMyVoice, let turnedAway = phone.turnedAway { Text("At \(turnedAway.formatted(date: .omitted, time: .shortened)) I heard \u{201C}Hey Friday\u{201D}, but it didn't sound like you. If it was you, teach me your voice again, or turn this off.") }
            Text("You read three sentences. They are kept as numbers on this iPhone; the sound isn't. It helps against the TV and other people. It is not a lock.")
        } }
    }
}

// MARK: Hey Friday, by iOS itself

/// Only iOS may listen for a closed app. Its Vocal Shortcuts do, and they can run Friday's "Hey Friday" action.
struct HeyPage: View {
    @Bindable var phone: Phone

    var body: some View {
        Page(name: "Hey Friday") {
            Section {
                Toggle("Listen for \u{201C}Hey Friday\u{201D}", isOn: $phone.settings.heyFriday)
            } footer: { Foot { Text("It must be on for this too. Off, I never listen by myself, whoever calls me.") } }
            Section {
                Step(1, "In Shortcuts, tap + for a new shortcut. Search for \u{201C}Hey Friday\u{201D} and add it")
                Step(2, "Tap the name on top, then Rename: \u{201C}Hey Friday\u{201D}")
                Button("Open Shortcuts", systemImage: "square.stack.3d.up") { if let url = URL(string: "shortcuts://create-shortcut") { phone.openLink(url) } }
                Step(3, "Open the iPhone's Settings, then Accessibility, then Vocal Shortcuts")
                Step(4, "Tap Set Up, then Continue. Pick your shortcut \u{201C}Hey Friday\u{201D}")
                Step(5, "Type \u{201C}Hey Friday\u{201D} as the phrase, and say it when it asks")
            } header: { Text("Once") } footer: { Foot { Text("Then the iPhone listens for it, also when Friday is closed. Say \u{201C}Hey Friday\u{201D}, wait for the star, and say what you want. You stay where you are; Friday only comes up to open another app.") } }
            Section {
                Text("Action button, if yours has one: Settings, Action Button, Shortcut")
                Text("Two taps on the back: Settings, Accessibility, Touch, Back Tap")
            } header: { Text("Without your voice") } footer: { Foot { Text("The same shortcut works there.") } }
        }
    }
}

/// One step of something you set up once.
struct Step: View {
    @Environment(\.theme) private var theme
    let number: Int
    let words: String

    init(_ number: Int, _ words: String) { (self.number, self.words) = (number, words) }

    var body: some View {
        Label { Text(words) } icon: { Text("\(number)").font(.footnote.weight(.bold)).foregroundStyle(theme.onGlow).frame(width: 24, height: 24).background(theme.glow, in: .circle) }
    }
}

// MARK: Who answers

struct BrainPage: View {
    @Environment(\.theme) private var theme
    @Bindable var phone: Phone
    @State private var adding: String?
    @State private var key = ""
    @State private var trouble: String?

    var body: some View {
        Page(name: "Who answers") {
            Section {
                one("apple", "Apple", AppleBrain.trouble ?? "Free, no key, and it works offline. Nothing leaves this iPhone. Good for short questions.", canPick: AppleBrain.trouble == nil)
                one("mac", "Your Mac", phone.pairing == nil ? "Connect your Mac first" : "The AI you picked in Friday on your Mac. It must be awake and near.", canPick: phone.pairing != nil)
                ForEach(AnswerApp.allCases, id: \.self) { app in
                    NavigationLink { AnswerAppPage(phone: phone, app: app) } label: {
                        HStack {
                            VStack(alignment: .leading, spacing: 3) { Text("The \(app.name)"); Text("Your own \(app.company) plan, without your Mac. It takes a shortcut that you make once.").font(.footnote).foregroundStyle(theme.quiet) }
                            Spacer()
                            if phone.settings.brain == app.id { Image(systemName: "checkmark").fontWeight(.semibold).foregroundStyle(theme.glow) }
                        }
                    }
                }
                one("chatgpt", "ChatGPT", "Its iPhone app takes no questions from other apps. Connect your Mac, and pick your ChatGPT plan there.", canPick: false)
            } footer: { Foot { Text("Reminders, events, timers, alarms and messages need no AI. I do those myself.") } }
            Section {
                ForEach(Phone.companies, id: \.0) { id, name in
                    one(id, name, phone.keys.contains(id) ? "With your own key" : "Needs your own key", canPick: true)
                        .swipeActions { if phone.keys.contains(id) { Button("Remove the key", role: .destructive) { phone.removeKey(id) } } }
                }
            } header: { Text("With your own key") } footer: { Foot { Text("Your question goes to that company, and you pay them. The key stays in this iPhone's Keychain.") } }
        }
        .alert("Your \(Phone.companies.first { $0.0 == adding }?.1 ?? "") key", isPresented: .init(get: { adding != nil }, set: { if !$0 { adding = nil } })) {
            SecureField("Key", text: $key)
            Button("Save") { if let adding { do { try phone.save(key, for: adding) } catch { trouble = "\(error)" } }; key = "" }
            Button("Cancel", role: .cancel) { key = "" }
        } message: { Text("Paste it here. You make one on their website.") }
        .alert(trouble ?? "", isPresented: .init(get: { trouble != nil }, set: { if !$0 { trouble = nil } })) { Button("OK") {} }
    }

    private func one(_ id: String, _ name: String, _ about: String, canPick: Bool) -> some View {
        Button {
            if Phone.companies.contains(where: { $0.0 == id }), !phone.keys.contains(id) { adding = id } else if canPick { phone.settings.brain = id }
        } label: {
            HStack {
                VStack(alignment: .leading, spacing: 3) { Text(name).foregroundStyle(theme.words); Text(about).font(.footnote).foregroundStyle(theme.quiet) }
                Spacer()
                if phone.settings.brain == id { Image(systemName: "checkmark").fontWeight(.semibold).foregroundStyle(theme.glow) }
            }
            .contentShape(.rect)
        }
        .buttonStyle(.plain).disabled(!canPick).opacity(canPick ? 1 : 0.55).accessibilityAddTraits(phone.settings.brain == id ? .isSelected : [])
    }
}

// MARK: The Claude app

struct AnswerAppPage: View {
    @Environment(\.theme) private var theme
    @Bindable var phone: Phone
    let app: AnswerApp
    @State private var isCopied = false
    @State private var asked: UUID?

    var body: some View {
        Page(name: "The \(app.name)") {
            Section {
                Step(1, "In Shortcuts, tap + for a new shortcut")
                Step(2, "Search for \(app.company), and add \u{201C}Ask \(app.company)\u{201D}. Tap its arrow and turn off \u{201C}Show When Run\u{201D}")
                Step(3, "Tap Message. In the row above the keyboard, swipe left and tap \u{201C}Shortcut Input\u{201D}")
                Step(4, "Search for \u{201C}Stop and Output\u{201D} and add it. Tap Result, so that it shows \u{201C}Ask \(app.company)\u{201D} once")
                Step(5, "Tap the name on top, then Rename: \u{201C}\(app.shortcut)\u{201D}")
                Button(isCopied ? "Copied" : "Copy the name", systemImage: isCopied ? "checkmark" : "doc.on.doc") {
                    #if os(iOS)
                    UIPasteboard.general.string = app.shortcut
                    #endif
                    isCopied = true
                }
                Button("Open Shortcuts", systemImage: "square.stack.3d.up") { if let url = URL(string: "shortcuts://create-shortcut") { phone.openLink(url) } }
            } header: { Text("Once") } footer: { Foot { Text("You need the \(app.name), with you signed in. The name must be exactly the same.") } }
            Section {
                Toggle("Let the \(app.name) answer", isOn: Binding { phone.settings.brain == app.id } set: { phone.settings.brain = $0 ? app.id : "apple" })
                Button("Try it") { phone.settings.brain = app.id; phone.say("Say hello in one short sentence"); asked = phone.turns.last?.id }.disabled(phone.isBusy)
                if let turn = phone.turns.first(where: { $0.id == asked }) {
                    if turn.ending == .going { ProgressView() } else { Label(turn.answer, systemImage: turn.ending == .failed ? "exclamationmark.circle" : "checkmark.circle").foregroundStyle(turn.ending == .failed ? theme.bad : theme.good) }
                }
            } footer: { Foot { Text("Shortcuts opens for a moment with each question, and then you are back here. If it asks whether text may be shared, tap Always Allow. It counts toward your \(app.company) plan. Of a picture, \(app.company) only gets the words.") } }
        }
    }
}

// MARK: Your Mac

struct MacPage: View {
    @Environment(\.theme) private var theme
    let phone: Phone
    @State private var isScanning = false
    @State private var trouble: String?

    var body: some View {
        Page(name: "Your Mac") {
            if let pairing = phone.pairing {
                Section {
                    LabeledContent(pairing.mac) { state }
                    if phone.mac == .away { Button("Look for it again") { phone.callMac() } }
                    Button("Forget this Mac", role: .destructive) { phone.forgetMac() }
                } footer: { Foot { Text("Say \u{201C}On my Mac, make a note: call the bank\u{201D}. I ask you here before anything is sent or deleted there, also if you started it on the Mac. For that, Friday must be open here, or listen in other apps. Your Mac must be awake and unlocked, with Friday open.") } }
            } else {
                Section {
                    Step(1, "Open Friday on your Mac")
                    Step(2, "Go to iPhone, and turn it on")
                    Step(3, "Scan the code you see there")
                }
                Section {
                    #if os(iOS)
                    Button("Scan the code", systemImage: "qrcode.viewfinder") { isScanning = true }
                    #endif
                    PasteButton(payloadType: String.self) { texts in Task { @MainActor in pair(texts.first ?? "") } }.labelStyle(.titleAndIcon)
                } footer: { Foot { Text("The code holds a secret only these two know. Everything between them is encrypted and stays on your own network.") } }
            }
        }
        .alert(trouble ?? "", isPresented: .init(get: { trouble != nil }, set: { if !$0 { trouble = nil } })) { Button("OK") {} }
        #if os(iOS)
        .fullScreenCover(isPresented: $isScanning) {
            CodeScanner { code in isScanning = false; pair(code) }.ignoresSafeArea()
                .overlay(alignment: .top) { Text("Point at the code on your Mac").font(.headline).padding(.horizontal, 18).padding(.vertical, 12).glassy(.capsule).padding(.top, 24) }
                .overlay(alignment: .bottom) { Button("Cancel") { isScanning = false }.font(.headline).padding(.horizontal, 26).padding(.vertical, 14).glassy(.capsule).padding(.bottom, 30) }
        }
        #endif
    }

    private func pair(_ code: String) { do { try phone.pair(code) } catch { trouble = "\(error)" } }
    @ViewBuilder private var state: some View {
        switch phone.mac {
        case .none, .away: Text("Not in reach")
        case .calling: ProgressView()
        case .here(let brain): HStack(spacing: 6) { Image(systemName: "checkmark.circle.fill"); Text(brain.isEmpty ? "Connected" : brain) }.foregroundStyle(theme.good).fixedSize()
        }
    }
}

// MARK: The rest

private struct PlanBar: View {
    @Environment(\.theme) private var theme
    let name: String, window: PlanUse.Window

    var body: some View {
        let isOver = window.resets < .now, used = isOver ? 0 : min(1, max(0, window.used)), tone = used > 0.9 ? theme.bad : used > 0.7 ? theme.warn : theme.glow
        VStack(alignment: .leading, spacing: 9) {
            LabeledContent(name) { Text(isOver ? "Reset" : "\(Int((used * 100).rounded()))% used").monospacedDigit().foregroundStyle(theme.words) }
            GeometryReader { place in
                Capsule().fill(theme.raised(0.12)).overlay(alignment: .leading) { Capsule().fill(tone).frame(width: used > 0 ? max(8, place.size.width * used) : 0) }
            }.frame(height: 8).accessibilityHidden(true)
            Text(isOver ? "The next answer brings new numbers" : "Resets \(window.resets.formatted(.relative(presentation: .named)))").font(.footnote).foregroundStyle(theme.quiet)
        }
        .padding(.vertical, 5).accessibilityElement(children: .combine)
    }
}

struct UsagePage: View {
    let phone: Phone
    var body: some View {
        Page(name: "Usage") {
            if let plan = phone.plan {
                Section {
                    if let window = plan.fiveHours { PlanBar(name: "5 hours", window: window) }
                    if let window = plan.week { PlanBar(name: "This week", window: window) }
                } header: { Text("Your Claude plan") } footer: { Foot { Text("From your Mac, \(plan.asOf.formatted(.relative(presentation: .named))).") } }
            }
            if phone.spending.isEmpty { Text("Nothing yet. This counts what each AI is asked from this iPhone.") }
            let brains = Dictionary(grouping: phone.spending.filter { $0.day > .now.addingTimeInterval(-30 * 86400) }, by: \.brain).sorted { $0.key < $1.key }
            ForEach(brains, id: \.key) { name, days in
                Section(name) {
                    LabeledContent("Asked in 30 days", value: days.map(\.calls).reduce(0, +).formatted())
                    let tokens = days.map { $0.tokensIn + $0.tokensOut }.reduce(0, +)
                    if tokens > 0 { LabeledContent("Tokens", value: tokens.formatted()) }
                    let dollars = days.compactMap(\.dollars)
                    if !dollars.isEmpty { LabeledContent("About", value: dollars.reduce(0, +).formatted(.currency(code: "USD").precision(.fractionLength(2...4)))) }
                }
            }
            Section {} footer: { Foot { Text("What your Mac is asked is counted on the Mac.") } }
        }
    }
}

struct CanDoPage: View {
    var body: some View {
        Page(name: "What I can do") {
            part("Without AI, at once", ["Remind me to call the bank tomorrow at 9", "Put dentist in my calendar on Friday at 4", "Set a timer for 10 minutes", "Wake me up at 6", "What's on my calendar today?"])
            part("Written for you, you press send", ["Write a WhatsApp message to Mum that I'll be late", "Text Sam I'm on my way", "Open my WhatsApp chat with Mum", "Call Mum"])
            part("Go somewhere", ["Take me to the airport", "Open Spotify", "Search for cheap flights to Goa", "Run my Good Night shortcut"])
            part("At Zepto, and you pay", ["Add a can of Monster to my Zepto cart", "What's in my Zepto cart?"])
            part("Answers", ["Why is the sky blue?", "Translate good night into Hindi", "A photo, and \u{201C}What does this say?\u{201D}"])
            part("On your Mac", ["On my Mac, make a note: call the bank"])
            Section {} footer: { Foot { Text("Apple doesn't let any app press buttons in other apps on an iPhone. That's why you press send yourself. And from the Home Screen no app may open another one, so there I show a note to tap.") } }
        }
    }
    private func part(_ name: String, _ all: [String]) -> some View { Section(name) { ForEach(all, id: \.self) { Text($0) } } }
}

struct PrivacyPage: View {
    @Bindable var phone: Phone
    @State private var isSure = false
    var body: some View {
        Page(name: "Privacy") {
            Section("Stays on this iPhone") { Text("Your voice, your reminders, your calendar, your contacts, and what I did for you."); Text("With Apple as who answers, your questions too.") }
            Section("Leaves it") { Text("A question or a picture, only to the company whose key you added, to your own Mac, or to the Claude app if you picked that."); Text("What you ask me to find in an app or on a website, such as YouTube or Zepto, goes there, as if you had typed it."); Text("If you connect Zepto, you log in on its own page. I keep the key in this iPhone's Keychain and send it only to Zepto. Zepto then also gets what you want from it, which address it is for, and what goes in the cart.") }
            if let sent = phone.lastSent { Section { DisclosureGroup("See exactly what was sent last") { Text(sent).font(.caption.monospaced()).textSelection(.enabled) } } }
            Section { Toggle("Keep a history", isOn: $phone.settings.keepsHistory); Button("Delete the history", role: .destructive) { isSure = true }.disabled(phone.history.isEmpty && !phone.hasOldHistory) }
        }
        .confirmationDialog("Delete everything in History?", isPresented: $isSure, titleVisibility: .visible) { Button("Delete", role: .destructive) { phone.forgetHistory() } }
    }
}

struct HistorySheet: View {
    @Environment(\.theme) private var theme
    @Environment(\.dismiss) private var dismiss
    let phone: Phone

    var body: some View {
        NavigationStack {
            Page(name: "History", isFirst: true) {
                let days = Dictionary(grouping: phone.history.reversed()) { Calendar.current.startOfDay(for: $0.date) }.sorted { $0.key > $1.key }
                if days.isEmpty { ContentUnavailableView("Nothing yet", systemImage: "clock", description: Text("What you ask shows up here.")) }
                ForEach(days, id: \.key) { day, turns in
                    Section(Calendar.current.isDateInToday(day) ? "Today" : Calendar.current.isDateInYesterday(day) ? "Yesterday" : day.formatted(.dateTime.day().month(.wide))) {
                        ForEach(turns) { turn in
                            Button { dismiss(); phone.say(turn.said) } label: {
                                HStack(alignment: .firstTextBaseline, spacing: 12) {
                                    Image(systemName: turn.ending == .failed ? "exclamationmark.circle" : turn.ending == .done ? "checkmark.circle" : "text.bubble").foregroundStyle(turn.ending == .failed ? theme.bad : turn.ending == .done ? theme.good : theme.quiet)
                                    VStack(alignment: .leading, spacing: 3) { Text(turn.said).foregroundStyle(theme.words); Text(turn.answer).font(.footnote).foregroundStyle(theme.quiet).lineLimit(2) }
                                    Spacer(minLength: 0)
                                    Text(turn.date, style: .time).font(.caption).foregroundStyle(theme.faint)
                                }
                                .contentShape(.rect)
                            }
                            .buttonStyle(.plain).accessibilityHint("Does it again")
                            .swipeActions { Button("Delete", role: .destructive) { phone.forget(turn.id) } }
                        }
                    }
                }
            }
        }
    }
}

/// Once, at the start. It asks for nothing: every permission comes when it is first needed.
struct WelcomeSheet: View {
    @Environment(\.theme) private var theme
    @Environment(\.dismiss) private var dismiss
    let phone: Phone

    var body: some View {
        VStack(spacing: 0) {
            Spacer(minLength: 0)
            LivingStar(.listening(""), light: theme.light, size: 300).background { if !theme.isNight { NightPatch(size: 170) } }.padding(.vertical, theme.isNight ? -50 : -40)
            Text("Hi, I'm Friday").font(.largeTitle.weight(.bold))
            VStack(alignment: .leading, spacing: 20) {
                line("star", "Tap the star and talk", "Or type, if you can't talk now.")
                line("checklist", "I do the small things", "Reminders, events, timers, alarms, and messages you send yourself.")
                line("lock", "It stays with you", "Your voice never leaves this iPhone.")
            }
            .padding(.top, 34).padding(.horizontal, 32)
            Spacer(minLength: 24)
            Button { dismiss() } label: { Text("Start").font(.headline).foregroundStyle(theme.onGlow).frame(maxWidth: .infinity, minHeight: 54).background(theme.glow, in: .capsule) }
                .buttonStyle(Pressed()).padding(.horizontal, 24).padding(.bottom, 18)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background { theme.ground.ignoresSafeArea() }
        .onDisappear { phone.settings.welcomed = true }
    }

    private func line(_ image: String, _ title: String, _ about: String) -> some View {
        HStack(alignment: .top, spacing: 16) {
            Image(systemName: image).font(.title2).foregroundStyle(theme.glow).frame(width: 34)
            VStack(alignment: .leading, spacing: 2) { Text(title).font(.headline); Text(about).font(.subheadline).foregroundStyle(theme.quiet).fixedSize(horizontal: false, vertical: true) }
        }
        .accessibilityElement(children: .combine)
    }
}
