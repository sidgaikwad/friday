import Charts
import FridayCore
import StarUI
import SwiftUI

// MARK: Learned

struct LearnedPage: View {
    @Environment(\.theme) private var theme
    let model: AppModel
    @State private var sure = false

    var body: some View {
        Scroller(name: "Learned", about: "What worked once, Friday can do again without AI: faster, and at no cost.") {
            if model.learned.isEmpty {
                Nothing(title: "Nothing learned yet", about: "Ask Friday for something. When every step is proven, it is kept here by itself.")
            } else {
                ForEach(Dictionary(grouping: model.learned, by: \.app).sorted { $0.key < $1.key }, id: \.key) { app, tasks in
                    Part(app) {
                        ForEach(tasks) { task in
                            Row(task.words) { Button("Forget") { model.act.forget(task) }.buttonStyle(SoftButton()) }
                        }
                    }
                }
                Text("A gap like ___ or ‹who› is filled with your new words. The rest stays as you said it, and can have names and messages in it.").font(.note).foregroundStyle(theme.faint).padding(.leading, 4)
            }
            if !model.learned.isEmpty || model.hasOldLearned {
                Button("Forget everything") { sure = true }.buttonStyle(SoftButton(tone: theme.bad))
                    .confirmationDialog("Forget everything Friday has learned?", isPresented: $sure) {
                        Button("Forget everything", role: .destructive, action: model.act.forgetAll)
                    } message: { Text("It will ask the AI again the next time.") }
            }
        }
    }
}

// MARK: Activity

extension Entry {
    /// Which of the ways was used, in two words.
    var shownWay: String {
        guard usedAI else { return ", no AI" }
        return switch way {
        case .live: ", live"
        case .steps: ", step by step"
        case .once: ", asked once"
        case .memory, nil: ""
        }
    }
}

struct ActivityPage: View {
    @Environment(\.theme) private var theme
    let model: AppModel

    var body: some View {
        Scroller(name: "Activity", about: "What you asked for, and how it went. Only on this Mac.") {
            if model.history.isEmpty {
                Nothing(title: model.settings.keepsHistory ? "All quiet" : "History is off", about: model.settings.keepsHistory ? "Everything Friday does for you shows up here." : "You can turn it on in Privacy.")
            } else {
                summary
                ForEach(days, id: \.0) { day, entries in
                    Part(day.formatted(.dateTime.weekday(.wide).day().month(.wide))) { ForEach(entries) { line($0) } }
                }
            }
            if !model.history.isEmpty || model.hasOldHistory { Button("Clear history", action: model.act.clearHistory).buttonStyle(SoftButton(tone: theme.bad)) }
        }
    }

    private var days: [(Date, [Entry])] {
        Dictionary(grouping: model.history) { Calendar.current.startOfDay(for: $0.date) }.map { ($0.key, Array($0.value.reversed())) }.sorted { $0.0 > $1.0 }
    }

    private var summary: some View {
        let done = model.history.filter { $0.ending == .done }
        return HStack(spacing: 12) {
            Figure(number: "\(done.count)", of: "of \(model.history.count) done")
            Figure(number: "\(done.filter { !$0.usedAI }.count)", of: "without AI")
            Figure(number: (done.map(\.seconds).reduce(0, +) / Double(max(1, done.count))).formatted(.number.precision(.fractionLength(1))) + " s", of: "each, on average")
        }
    }

    private func line(_ entry: Entry) -> some View {
        HStack(alignment: .top, spacing: 12) {
            Image(systemName: entry.ending == .done ? "checkmark" : entry.ending == .unanswered ? "questionmark" : "stop.fill")
                .font(.system(size: 9, weight: .heavy)).foregroundStyle(tone(entry)).frame(width: 22, height: 22).background(tone(entry).opacity(0.15), in: .circle)
            VStack(alignment: .leading, spacing: 3) {
                Text(entry.said).font(.rowTitle).fixedSize(horizontal: false, vertical: true)
                Text(entry.words).font(.note).foregroundStyle(theme.quiet).fixedSize(horizontal: false, vertical: true)
            }
            Spacer(minLength: 8)
            VStack(alignment: .trailing, spacing: 3) {
                Text(entry.date.formatted(date: .omitted, time: .shortened)).font(.note).foregroundStyle(theme.quiet)
                Text("\(entry.seconds.formatted(.number.precision(.fractionLength(1)))) s\(entry.shownWay)").font(.system(size: 11.5).monospacedDigit()).foregroundStyle(theme.faint)
            }
        }
        .padding(.horizontal, 16).padding(.vertical, 12)
        .accessibilityElement(children: .combine)
    }

    private func tone(_ entry: Entry) -> Color {
        switch entry.ending {
        case .done: theme.good
        case .stopped, .cannot: theme.bad
        case .unanswered: theme.warn
        }
    }
}

struct Figure: View {
    @Environment(\.theme) private var theme
    let number: String, of: String

    var body: some View {
        Card(padding: 16) {
            VStack(alignment: .leading, spacing: 2) {
                Text(number).font(.system(size: 26, weight: .semibold).monospacedDigit()).tracking(-0.6).lineLimit(1).minimumScaleFactor(0.7)
                Text(of).font(.note).foregroundStyle(theme.quiet)
            }
        }
        .accessibilityElement(children: .combine)
    }
}

// MARK: Usage

struct UsagePage: View {
    @Environment(\.theme) private var theme
    let model: AppModel

    var body: some View {
        Scroller(name: "Usage", about: model.planUse != nil || model.settings.brain == "claude-plan" ? "What is left of your Claude plan, and what Friday itself uses." : "What Friday itself uses.") {
            if let use = model.planUse {
                HStack(spacing: 12) {
                    if let window = use.fiveHours { Ring(name: "5 hours", window: window) }
                    if let window = use.week { Ring(name: "This week", window: window) }
                }
                Text("From Claude, \(use.asOf.formatted(.relative(presentation: .named))). It covers everything you use Claude for, and is updated each time Friday asks Claude.")
                    .font(.note).foregroundStyle(theme.faint).fixedSize(horizontal: false, vertical: true).padding(.horizontal, 4)
            } else if model.settings.brain == "claude-plan" {
                Card(padding: 16) { Text("Claude says how much is used with each answer. Ask Friday something new, and it shows here.").font(.system(size: 13)).foregroundStyle(theme.quiet) }
            }
            if model.settings.brain == "chatgpt-plan" {
                Card(padding: 16) { Text("ChatGPT doesn't tell Friday how much of your plan is left. You see it in ChatGPT, under Settings, Usage.").font(.system(size: 13)).foregroundStyle(theme.quiet) }
            }
            if model.spending.isEmpty {
                Nothing(title: "Friday hasn't used any AI yet", about: "What it has learned runs without AI and costs nothing.")
            } else {
                chart
                Part("By brain, last 30 days", note: model.settings.brain == "chatgpt-plan" ? "With your ChatGPT plan you pay nothing extra." : model.settings.brain == "claude-plan" ? "With your Claude plan you pay nothing extra. The amount is what the same work would cost with an API key." : "The amounts are worked out from each company's price list. Your bill is what counts.") {
                    ForEach(brains, id: \.0) { name, spent in
                        Row(name, "\(spent.calls) requests, \(short(spent.tokensIn)) tokens in, \(short(spent.tokensOut)) out") {
                            Text(spent.isPriced ? spent.dollars.formatted(.currency(code: "USD")) : "Price unknown").font(.system(size: 13.5, weight: .medium).monospacedDigit()).foregroundStyle(theme.quiet)
                        }
                    }
                }
            }
        }
    }

    private func short(_ count: Int) -> String { count.formatted(.number.notation(.compactName).locale(Locale(identifier: "en_US"))) }

    private var recent: [Spent] { model.spending.filter { $0.day > Date.now.addingTimeInterval(-30 * 86400) } }

    private var brains: [(String, Spent)] {
        Dictionary(grouping: recent, by: \.brain).map { name, all in
            var sum = Spent(day: .now, brain: name)
            for one in all { sum.calls += one.calls; sum.tokensIn += one.tokensIn; sum.tokensOut += one.tokensOut; sum.dollars += one.dollars; sum.isPriced = sum.isPriced && one.isPriced }
            return (name, sum)
        }.sorted { $0.1.calls > $1.1.calls }
    }

    private var chart: some View {
        let today = Calendar.current.startOfDay(for: .now)
        let days = (0..<14).compactMap { Calendar.current.date(byAdding: .day, value: $0 - 13, to: today) }
        let calls = days.map { day in (day, model.spending.filter { $0.day == day }.map(\.calls).reduce(0, +)) }
        return Card(padding: 16) {
            VStack(alignment: .leading, spacing: 12) {
                Text("Requests to the AI").font(.rowTitle)
                Chart(calls, id: \.0) { day, count in
                    BarMark(x: .value("Day", day, unit: .day), y: .value("Requests", count), width: .ratio(0.55))
                        .foregroundStyle(day == today ? theme.glow : theme.glow.opacity(0.4)).cornerRadius(4)
                }
                .chartXAxis { AxisMarks(values: .stride(by: .day, count: 3)) { AxisValueLabel(format: .dateTime.day().month(.abbreviated)).foregroundStyle(theme.faint) } }
                .chartYAxis { AxisMarks(values: .automatic(desiredCount: 3)) { AxisGridLine().foregroundStyle(theme.line); AxisValueLabel().foregroundStyle(theme.faint) } }
                .frame(height: 130)
            }
        }
    }
}

/// How much of a limit is used, drawn as light around the star.
private struct Ring: View {
    @Environment(\.theme) private var theme
    let name: String
    let window: PlanUse.Window

    var body: some View {
        let used = min(1, max(0, window.used)), tone = used > 0.9 ? theme.bad : used > 0.7 ? theme.warn : theme.glow
        let isOver = window.resets < .now
        Card(padding: 18) {
            HStack(spacing: 16) {
                ZStack {
                    Circle().stroke(theme.well, lineWidth: 7)
                    Circle().trim(from: 0, to: isOver ? 0 : used).stroke(tone, style: StrokeStyle(lineWidth: 7, lineCap: .round)).rotationEffect(.degrees(-90))
                        .shadow(color: theme.isNight ? tone.opacity(0.5) : .clear, radius: 5)
                    Star().fill(tone).frame(width: 16, height: 16)
                }
                .frame(width: 62, height: 62)
                VStack(alignment: .leading, spacing: 2) {
                    Text(name).font(.note).foregroundStyle(theme.quiet)
                    Text(isOver ? "Reset" : "\(Int((used * 100).rounded()))% used").font(.system(size: 20, weight: .semibold).monospacedDigit()).tracking(-0.4)
                    Text(isOver ? "The next answer brings new numbers" : "Resets \(window.resets.formatted(.relative(presentation: .named)))").font(.note).foregroundStyle(theme.faint).lineLimit(2)
                }
            }
        }
        .accessibilityElement(children: .combine)
    }
}

// MARK: Look and feel

struct GeneralPage: View {
    @Environment(\.theme) private var theme
    @Bindable var model: AppModel

    var body: some View {
        Scroller(name: "Look and feel") {
            Pictures(name: "Theme", note: "The star has the same colour. Amber always means Friday asks you something, green that it is done, and red that it stopped.") {
                LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 12), count: 4), spacing: 14) {
                    ForEach(Palette.allCases) { one in
                        LookCard(name: one.name, looks: [Theme(one, isNight: theme.isNight, isGlass: theme.isGlass)], isOn: theme.palette == one) { model.settings.palette = one }
                    }
                }
            }
            Pictures(name: "Material", note: "Glass lets your desktop shine through the window. With Reduce transparency on in System Settings, it stays solid.") {
                HStack(spacing: 12) {
                    LookCard(name: "Solid", looks: [Theme(theme.palette, isNight: theme.isNight)], height: 92, isOn: !model.settings.glass) { model.settings.glass = false }
                    LookCard(name: "Glass", looks: [Theme(theme.palette, isNight: theme.isNight, isGlass: true)], height: 92, isOn: model.settings.glass) { model.settings.glass = true }
                }
            }
            Pictures(name: "Appearance") {
                HStack(spacing: 12) {
                    ForEach(Settings.Look.allCases, id: \.self) { look in
                        LookCard(name: look == .auto ? "Like the Mac" : look == .night ? "Night" : "Day",
                            looks: (look == .auto ? [false, true] : [look == .night]).map { Theme(theme.palette, isNight: $0, isGlass: theme.isGlass) }, height: 92, isOn: model.settings.look == look) { model.settings.look = look }
                    }
                }
            }
            Pictures(name: "Weather", note: "By season: snow in winter, cherry blossom in spring, sun in summer and leaves in autumn. It rests while the window is hidden.") {
                LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 12), count: 4), spacing: 14) {
                    ForEach(Settings.Air.allCases, id: \.self) { air in WeatherCard(air: air, isOn: model.settings.weather == air) { model.settings.weather = air } }
                }
            }
            Part("Star") {
                SwitchRow("Sparks through the window", "They fly off the star. With Reduce motion on in System Settings, nothing moves.", isOn: $model.settings.sparks)
            }
            Part("Star bar") {
                HStack(spacing: 14) {
                    ForEach(Settings.Place.allCases, id: \.self) { place in ScreenCard(place: place, isOn: model.settings.barPlace == place) { model.settings.barPlace = place } }
                    Spacer()
                }.padding(16)
                SwitchRow("Show in screen sharing", "Off: the bar asks to be left out of calls and recordings. Not every app follows that.", isOn: $model.settings.showsWhenSharing)
                SwitchRow("Sounds", "A soft tone when it starts to listen, when it is done and when it asks.", isOn: $model.settings.sounds)
            }
            Part("Mac") {
                SwitchRow("Open at login", "Friday waits in the menu bar.", isOn: $model.settings.startsAtLogin)
            }
        }
    }
}

/// Things to pick by their picture.
private struct Pictures<Content: View>: View {
    @Environment(\.theme) private var theme
    let name: String
    var note: String?
    @ViewBuilder var content: Content

    var body: some View {
        VStack(alignment: .leading, spacing: 11) {
            Text(name).font(.system(size: 13, weight: .semibold)).foregroundStyle(theme.quiet).padding(.leading, 4).accessibilityAddTraits(.isHeader)
            content
            if let note { Text(note).font(.note).foregroundStyle(theme.faint).fixedSize(horizontal: false, vertical: true).padding(.horizontal, 4) }
        }
        .layoutValue(key: Columns.IsCard.self, value: true)
    }
}

/// The weather itself, small.
private struct WeatherCard: View {
    @Environment(\.theme) private var theme
    @Environment(\.accessibilityReduceMotion) private var calm
    let air: Settings.Air, isOn: Bool
    let pick: () -> Void
    @State private var over = false

    private var name: String {
        switch air {
        case .season: "By season"
        case .snow: "Snow"
        case .blossom: "Cherry blossom"
        case .autumn: "Autumn"
        case .rain: "Rain"
        case .sun: "Sun"
        case .eerie: "Eerie"
        case .none: "None"
        }
    }

    private static func icon(_ air: Settings.Air) -> String {
        switch air {
        case .season: "calendar"
        case .snow: "snowflake"
        case .blossom: "camera.macro"
        case .autumn: "leaf.fill"
        case .rain: "cloud.rain.fill"
        case .sun: "sun.max.fill"
        case .eerie: "cloud.fog.fill"
        case .none: "circle.slash"
        }
    }

    var body: some View {
        let shape = RoundedRectangle(cornerRadius: 12, style: .continuous)
        Button(action: pick) {
            VStack(spacing: 8) {
                ZStack {
                    theme.isGlass ? theme.glassGround : theme.ground
                    RadialGradient(colors: [theme.light.color(theme.isNight ? 0.24 : 0.4), .clear], center: .top, startRadius: 0, endRadius: 90)
                    if air == .season {
                        LazyVGrid(columns: [GridItem(.fixed(26)), GridItem(.fixed(26))], spacing: 9) {
                            ForEach([Settings.Air.snow, .blossom, .sun, .autumn], id: \.self) { Image(systemName: Self.icon($0)).font(.system(size: 15)) }
                        }.foregroundStyle(theme.glow)
                    } else if air == .none || calm {
                        Image(systemName: Self.icon(air)).font(.system(size: 20)).foregroundStyle(air == .none ? theme.faint : theme.glow)
                    } else {
                        SkyView(sky)
                    }
                }
                .frame(height: 78).clipShape(shape)
                .overlay { shape.strokeBorder(theme.line, lineWidth: 0.5) }
                .overlay { shape.inset(by: -3.5).stroke(isOn ? theme.glow : over ? theme.glow.opacity(0.4) : .clear, lineWidth: 2) }
                Text(name).font(.system(size: 12, weight: isOn ? .semibold : .medium)).foregroundStyle(isOn ? theme.words : theme.quiet)
            }
            .contentShape(.rect)
        }
        .buttonStyle(.plain).onHover { over = $0 }.accessibilityLabel(name).accessibilityAddTraits(isOn ? .isSelected : [])
    }

    private var sky: Sky {
        var sky = Sky(center: nil, starSize: 10, light: theme.light, isNight: theme.isNight)
        (sky.weather, sky.scale) = (air.weather, 0.5)
        return sky
    }
}

/// A tiny picture of the window in that look. Two looks share it, cut from corner to corner.
private struct LookCard: View {
    @Environment(\.theme) private var theme
    let name: String, looks: [Theme]
    var height = 78.0
    let isOn: Bool
    let pick: () -> Void
    @State private var over = false

    var body: some View {
        let shape = RoundedRectangle(cornerRadius: 12, style: .continuous)
        Button(action: pick) {
            VStack(spacing: 8) {
                ZStack {
                    small(looks[0])
                    if looks.count > 1 { small(looks[1]).mask { Corner() } }
                }
                .frame(height: height).clipShape(shape)
                .overlay { shape.strokeBorder(theme.line, lineWidth: 0.5) }
                .overlay { shape.inset(by: -3.5).stroke(isOn ? theme.glow : over ? theme.glow.opacity(0.4) : .clear, lineWidth: 2) }
                Text(name).font(.system(size: 12, weight: isOn ? .semibold : .medium)).foregroundStyle(isOn ? theme.words : theme.quiet)
            }
            .contentShape(.rect)
        }
        .buttonStyle(.plain).onHover { over = $0 }.accessibilityAddTraits(isOn ? .isSelected : [])
    }

    private func small(_ look: Theme) -> some View {
        ZStack {
            if look.isGlass {
                // A made-up desktop, out of focus.
                LinearGradient(colors: [Color(.sRGB, red: 0.20, green: 0.42, blue: 0.86), Color(.sRGB, red: 0.86, green: 0.45, blue: 0.62), Color(.sRGB, red: 0.97, green: 0.72, blue: 0.45)], startPoint: .topLeading, endPoint: .bottomTrailing)
            }
            (look.isGlass ? look.glassGround : look.ground)
            RadialGradient(colors: [look.light.color(look.isNight ? 0.42 : 0.6), .clear], center: .init(x: 0.62, y: 0.3), startRadius: 0, endRadius: 70)
            HStack(spacing: 0) {
                VStack(alignment: .leading, spacing: 4.5) { ForEach(0..<4, id: \.self) { place in Capsule().fill(place == 0 ? look.picked : look.faint.opacity(0.45)).frame(width: place == 2 ? 13 : 18, height: place == 0 ? 4.5 : 2.5) } }
                    .padding(7).frame(width: 33).frame(maxHeight: .infinity, alignment: .top)
                    .background(look.side.opacity(look.isGlass ? 0.8 : 1), in: .rect(cornerRadius: 7, style: .continuous))
                    .padding(5)
                VStack(spacing: 9) {
                    Star().fill(look.isNight ? .white : look.glow).frame(width: 15, height: 15)
                    Capsule().fill(look.isNight ? .white.opacity(0.13) : .white).frame(height: 9).padding(.horizontal, 12)
                }
                .frame(maxWidth: .infinity)
            }
        }
    }
}

private struct Corner: Shape {
    func path(in rect: CGRect) -> Path {
        Path { path in
            path.move(to: CGPoint(x: rect.maxX, y: rect.minY))
            path.addLine(to: CGPoint(x: rect.maxX, y: rect.maxY))
            path.addLine(to: CGPoint(x: rect.minX, y: rect.maxY))
            path.closeSubpath()
        }
    }
}

/// Where the bar goes, shown on a small screen.
private struct ScreenCard: View {
    @Environment(\.theme) private var theme
    let place: Settings.Place, isOn: Bool
    let pick: () -> Void

    var body: some View {
        Button(action: pick) {
            HStack(spacing: 12) {
                RoundedRectangle(cornerRadius: 8, style: .continuous).fill(LinearGradient(colors: [theme.light.color(0.55), theme.light.color(0.2)], startPoint: .topLeading, endPoint: .bottomTrailing)).frame(width: 76, height: 48)
                    .overlay(alignment: place == .bottom ? .bottom : .top) {
                        HStack(spacing: 3) { Star().fill(.white).frame(width: 6, height: 6); Capsule().fill(.white.opacity(0.7)).frame(width: 14, height: 2) }
                            .padding(.horizontal, 5).frame(height: 10).background(Color(.sRGB, red: 0.035, green: 0.05, blue: 0.085), in: .capsule).padding(5)
                    }
                    .overlay { RoundedRectangle(cornerRadius: 8, style: .continuous).strokeBorder(isOn ? theme.glow : theme.line, lineWidth: isOn ? 2 : 1) }
                Text(place == .bottom ? "Bottom" : "Top").font(.system(size: 13, weight: isOn ? .semibold : .medium)).foregroundStyle(isOn ? theme.words : theme.quiet)
            }
            .padding(.trailing, 14).contentShape(.rect)
        }
        .buttonStyle(.plain).accessibilityAddTraits(isOn ? .isSelected : [])
    }
}

// MARK: Voice

struct VoicePage: View {
    @Environment(\.theme) private var theme
    @Bindable var model: AppModel

    var body: some View {
        Scroller(name: "Voice", about: "Hearing and speaking happen on this Mac, unless you pick a voice service or live talk.") {
            Part("Hearing you") {
                SwitchRow("Listen for \u{201C}Hey Friday\u{201D}", "\u{201C}Hello Friday\u{201D} works too. The day Friday is ignored. Off: the microphone opens only while you hold \(model.settings.talkKey.text)\(model.settings.hearsAnswers ? ", or while a question waits" : "").", isOn: $model.settings.heyFriday)
                if model.settings.heyFriday { SwitchRow("Keep listening after an answer", "For 10 seconds you can go on without its name: \u{201C}and tomorrow?\u{201D} Say \u{201C}thanks\u{201D} to end it. It works after spoken requests.", isOn: $model.settings.talksOn) }
                SwitchRow("Hear my answers", "While a question waits on the pill, you can say \u{201C}send\u{201D}, \u{201C}no\u{201D} or the answer. Moving bars show that it listens. Off: it only listens if you spoke before. Paying, deleting and signing in always need a press.", isOn: $model.settings.hearsAnswers)
                Row("Microphone") { Pick(options: [(nil, "Like the Mac")] + model.microphones.map { (Optional($0.id), $0.name) }, value: $model.settings.microphone) }
            }
            Part("What turns your speech into words", note: "All of these work without internet. Friday uses the one you pick.") {
                ForEach(model.local.filter { $0.job == .ears }) { one in
                    LocalRow(one: one, isOn: model.settings.ears.rawValue == one.id, model: model) { if let ears = Settings.Ears(rawValue: one.id) { model.settings.ears = ears } }
                }
                if model.settings.ears == .apple {
                    Row("Language") { Pick(options: [("en-IN", "English (India)"), ("en-US", "English (US)"), ("en-GB", "English (UK)"), ("hi-IN", "Hindi"), ("mr-IN", "Marathi"), ("es-ES", "Spanish"), ("fr-FR", "French"), ("de-DE", "German")], value: $model.settings.language) }
                }
            }
            Part("Only my voice", note: "This helps against the TV and other people. It isn't a lock: a good recording of you could pass. One short word is hard to know you by, so say \u{201C}yes, send it\u{201D}.") {
                if model.knowsMyVoice || model.settings.onlyMyVoice { SwitchRow("Follow only my voice", isOn: $model.settings.onlyMyVoice) }
                Row(model.knowsMyVoice ? "Your voice is saved" : "Teach it your voice", "Read a few sentences, about 20 seconds. It is kept as numbers on this Mac; the sound isn't.") {
                    if let part = model.learningVoice { ProgressView(value: part).tint(theme.glow).frame(width: 110) } else {
                        Button(model.knowsMyVoice ? "Do it again" : "Start", action: model.act.learnMyVoice).buttonStyle(SoftButton())
                    }
                }
            }
            Part("Who speaks", note: source) {
                ForEach(model.local.filter { $0.job == .voice }) { one in
                    LocalRow(one: one, isOn: model.settings.mouth.rawValue == one.id, model: model) { if let mouth = Settings.Mouth(rawValue: one.id) { model.settings.mouth = mouth } }
                }
                ForEach(model.services.filter { $0.job == .voice && $0.isReady }) { one in
                    Pickable(name: one.name, about: "\(one.about). \(one.sends)", isOn: model.settings.mouth.rawValue == one.id, pick: { if let mouth = Settings.Mouth(rawValue: one.id) { model.settings.mouth = mouth } }) {}
                }
            }
            Part("Friday's voice") {
                Row("Speak answers") { Choice(options: [(Settings.Speaks.voiceOnly, "When I talk"), (.always, "Always"), (.never, "Never")], value: $model.settings.speaks) }
                if !model.voices.isEmpty {
                    LazyVGrid(columns: [GridItem(.adaptive(minimum: 168), spacing: 10)], spacing: 10) {
                        ForEach(model.voices, id: \.id) { voice in
                            VoiceCard(name: voice.name, about: voice.about, isOn: model.settings.voice == voice.id, isPlaying: model.playing == voice.id) {
                                model.settings.voice = voice.id
                                model.act.testVoice(voice.id)
                            }
                        }
                    }.padding(14)
                }
                Row("Speed") {
                    HStack(spacing: 10) {
                        Slider(value: $model.settings.speed, in: 0.7...1.5).frame(width: 150).tint(theme.glow).accessibilityLabel("Speed")
                        Text(model.settings.speed.formatted(.number.precision(.fractionLength(1))) + "×").font(.system(size: 12.5).monospacedDigit()).foregroundStyle(theme.quiet).frame(width: 34, alignment: .trailing)
                    }
                }
            }
        }
    }

    private var source: String {
        switch model.settings.mouth {
        case .kokoro, .phonon, .supertonic, .ru, .mac: "Nothing leaves this Mac. For a voice service with your own key, see Brain and keys."
        case .elevenLabs, .huggingFace: "What Friday says is sent to them. If that fails, a voice on this Mac takes over."
        }
    }
}

/// A row with a round mark in front: one of these is picked.
struct Pickable<End: View>: View {
    @Environment(\.theme) private var theme
    let name: String, about: String, isOn: Bool
    let pick: () -> Void
    @ViewBuilder var end: End
    @State private var over = false

    var body: some View {
        HStack(spacing: 10) {
            Button(action: pick) {
                HStack(spacing: 11) {
                    ZStack {
                        Circle().strokeBorder(isOn ? theme.glow : theme.faint.opacity(0.6), lineWidth: 1.5)
                        if isOn { Star().fill(theme.glow).frame(width: 10, height: 10) }
                    }.frame(width: 19, height: 19)
                    VStack(alignment: .leading, spacing: 2) {
                        Text(name).font(.rowTitle)
                        Text(about).font(.note).foregroundStyle(theme.quiet).fixedSize(horizontal: false, vertical: true)
                    }
                    Spacer(minLength: 0)
                }
                .contentShape(.rect)
            }
            .buttonStyle(.plain).accessibilityAddTraits(isOn ? .isSelected : [])
            end
        }
        .padding(.horizontal, 14).padding(.vertical, 9)
        .background(over && !isOn ? theme.hover : .clear)
        .onHover { over = $0 }
    }
}

/// A model on this Mac: pick it, download it or remove it.
private struct LocalRow: View {
    @Environment(\.theme) private var theme
    let one: LocalModel, isOn: Bool
    let model: AppModel
    let pick: () -> Void
    @State private var asks = false

    var body: some View {
        // Picking one that isn't here downloads it, and then it is used.
        Pickable(name: one.name, about: one.trouble ?? one.about, isOn: isOn && one.isReady, pick: { if one.isReady { pick() } else if one.state == .absent { model.act.getModel(one.id) } }) {
            switch one.state {
            case .builtIn: Text("Part of the Mac").font(.note).foregroundStyle(theme.faint)
            case .absent: Button("Download \(one.size)") { model.act.getModel(one.id) }.buttonStyle(SoftButton())
            case .coming(let part):
                VStack(alignment: .trailing, spacing: 3) {
                    if let part { ProgressView(value: part).tint(theme.glow) } else { ProgressView().progressViewStyle(.linear).tint(theme.glow) }
                    Text(part.map { "\(Int($0 * 100)) % of \(one.size)" } ?? "Getting ready").font(.system(size: 10.5).monospacedDigit()).foregroundStyle(theme.faint)
                }.frame(width: 112)
            // Friday didn't bring it, so it doesn't remove it either.
            case .here where one.megabytes == 0: Text("Your own").font(.note).foregroundStyle(theme.faint)
            case .here:
                Text(one.size).font(.note).foregroundStyle(theme.faint)
                Button { asks = true } label: { Image(systemName: "trash").font(.system(size: 11)) }.buttonStyle(SoftButton()).disabled(isOn).help(isOn ? "Friday uses this one now" : "Remove").accessibilityLabel("Remove \(one.name)")
            }
        }
        .confirmationDialog("Remove \(one.name)?", isPresented: $asks) {
            Button("Move to Trash", role: .destructive) { model.act.removeModel(one.id) }
        } message: { Text("That frees \(one.size) once you empty the Trash. You can download it again here.\(["parakeet", "kokoro"].contains(one.id) ? " Other apps on this Mac that use the same model would need to download it again too." : "")") }
    }
}

private struct VoiceCard: View {
    @Environment(\.theme) private var theme
    let name: String, about: String, isOn: Bool, isPlaying: Bool
    let pick: () -> Void
    @State private var over = false

    var body: some View {
        Button(action: pick) {
            HStack(spacing: 11) {
                Image(systemName: isPlaying ? "waveform" : "play.fill").font(.system(size: isPlaying ? 13 : 10, weight: .bold)).symbolEffect(.variableColor.iterative, isActive: isPlaying)
                    .foregroundStyle(isOn ? theme.onGlow : theme.glow).frame(width: 30, height: 30).background(isOn ? theme.glow : theme.glow.opacity(0.15), in: .circle)
                VStack(alignment: .leading, spacing: 1) {
                    Text(name).font(.rowTitle)
                    Text(about).font(.system(size: 11.5)).foregroundStyle(theme.quiet)
                }
                Spacer(minLength: 0)
            }
            .padding(10)
            .background(isOn ? theme.glow.opacity(0.10) : over ? theme.hover : .clear, in: .rect(cornerRadius: 12, style: .continuous))
            .overlay { RoundedRectangle(cornerRadius: 12, style: .continuous).strokeBorder(isOn ? theme.glow.opacity(0.65) : theme.line, lineWidth: 1) }
            .contentShape(.rect)
        }
        .buttonStyle(.plain).onHover { over = $0 }.accessibilityAddTraits(isOn ? .isSelected : []).accessibilityHint("Plays a sample")
    }
}

// MARK: Brain

struct BrainPage: View {
    @Environment(\.theme) private var theme
    @Bindable var model: AppModel

    var body: some View {
        Scroller(name: "Brain and keys", about: "The brain writes the plan. It never presses anything itself: Friday does, and checks each step.") {
            ServiceList(name: "Brain", services: model.services.filter { $0.job == .brain }, picked: model.settings.brain, model: model) { model.settings.brain = $0 }
            ServiceList(name: "Live connection, for apps Friday doesn't know", services: model.services.filter { $0.job == .live }, picked: model.settings.live, model: model) { id in
                model.settings.live = id
                if id == "off" { model.settings.talksLive = false }
            }
            if let live = model.live {
                Part("Live talk", note: "Friday still does every task itself, from your own words, and asks before it sends.") {
                    SwitchRow("Talk live, and talk over it", "After \u{201C}Hey Friday\u{201D} or \(model.settings.talkKey.text), your voice goes to \(live.name.replacingOccurrences(of: " live", with: "")) until you say thanks or are quiet for 20 seconds. You pay them while it is open.", isOn: $model.settings.talksLive)
                }
            }
            ServiceList(name: "Voice services", services: model.services.filter { $0.job == .voice }, picked: model.settings.mouth.rawValue, model: model) { id in
                if let mouth = Settings.Mouth(rawValue: id) { model.settings.mouth = mouth }
            }
            Text("Keys are kept in this Mac's Keychain, never in a file. You pay each company for your own use.").font(.note).foregroundStyle(theme.faint).padding(.leading, 4)
        }
    }
}

private struct ServiceList: View {
    let name: String, services: [Service], picked: String
    let model: AppModel
    let pick: (String) -> Void

    var body: some View {
        if !services.isEmpty { Part(name) { ForEach(services) { service in ServiceRow(service: service, isOn: service.id == picked, model: model) { pick(service.id) } } } }
    }
}

private struct ServiceRow: View {
    @Environment(\.theme) private var theme
    let service: Service, isOn: Bool
    let model: AppModel
    let pick: () -> Void
    @State private var isOpen = false
    @State private var key = ""

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack(spacing: 12) {
                Button(action: { if service.isReady { pick() } else { isOpen.toggle() } }) {
                    ZStack {
                        Circle().strokeBorder(isOn ? theme.glow : theme.faint.opacity(0.6), lineWidth: 1.5)
                        if isOn { Star().fill(theme.glow).frame(width: 12, height: 12) }
                    }.frame(width: 22, height: 22).contentShape(.circle.inset(by: -6))
                }.buttonStyle(.plain).accessibilityLabel("Use \(service.name)").accessibilityAddTraits(isOn ? .isSelected : [])
                VStack(alignment: .leading, spacing: 2) {
                    Text(service.name).font(.rowTitle)
                    Text(service.about).font(.note).foregroundStyle(theme.quiet)
                }
                Spacer(minLength: 8)
                state
                Button(isOpen ? "Close" : service.needsKey && !service.hasKey ? "Add key" : "Details") { isOpen.toggle() }.buttonStyle(SoftButton())
            }
            if isOn, !service.models.isEmpty { ModelPick(service: service, model: model).padding(.leading, 34) }
            if isOpen {
                VStack(alignment: .leading, spacing: 10) {
                    Label { Text(service.sends).fixedSize(horizontal: false, vertical: true) } icon: { Image(systemName: "arrow.up.right.circle").foregroundStyle(theme.warn) }
                        .font(.note).foregroundStyle(theme.quiet)
                    if service.needsKey {
                        if service.hasKey {
                            Button("Remove key") { model.act.removeKey(service.id) }.buttonStyle(SoftButton(tone: theme.bad))
                        } else {
                            HStack(spacing: 8) {
                                SecureField("", text: $key, prompt: Text("Paste your key").foregroundStyle(theme.faint)).textFieldStyle(.plain).font(.system(size: 13))
                                    .padding(.horizontal, 12).frame(height: 32).background(theme.well, in: .rect(cornerRadius: 9, style: .continuous))
                                Button("Save and test") { model.act.saveKey(service.id, key.trimmingCharacters(in: .whitespacesAndNewlines)); key = "" }.buttonStyle(GlowButton(small: true)).disabled(key.isEmpty)
                            }
                        }
                    }
                    if case .failed(let why) = service.check { Text(why).font(.note).foregroundStyle(theme.bad).fixedSize(horizontal: false, vertical: true) }
                }
                .padding(.leading, 34)
                .transition(.opacity)
            }
        }
        .padding(.horizontal, 16).padding(.vertical, 12)
        .animation(.easeOut(duration: 0.16), value: isOpen)
    }

    @ViewBuilder private var state: some View {
        switch service.check {
        case .checking: ProgressView().controlSize(.small)
        case .works: Label("Works", systemImage: "checkmark").font(.note).foregroundStyle(theme.good)
        case .failed: Label("Didn't work", systemImage: "exclamationmark").font(.note).foregroundStyle(theme.bad)
        case .none: EmptyView()
        }
    }
}

/// Which model a brain uses: one of the list, or any other by its name.
private struct ModelPick: View {
    @Environment(\.theme) private var theme
    let service: Service
    @Bindable var model: AppModel
    @State private var isTyping = false
    @State private var name = ""

    var body: some View {
        let picked = model.settings.models[service.id] ?? service.models[0].id
        let known = service.models.first { $0.id == picked }
        VStack(alignment: .leading, spacing: 8) {
            HStack(spacing: 10) {
                Text("Model").font(.note).foregroundStyle(theme.quiet)
                Menu(known?.name ?? picked) {
                    ForEach(service.models) { one in
                        Button { pick(one.id) } label: {
                            Text(one.name)
                            Text(one.about)
                            if one.id == picked { Image(systemName: "checkmark") }
                        }
                    }
                    Divider()
                    Button("Another one\u{2026}") { isTyping = true }
                }.menuStyle(.button).buttonStyle(SoftButton()).menuIndicator(.hidden).fixedSize()
                if let about = known?.about { Text(about).font(.note).foregroundStyle(theme.faint).lineLimit(1) }
            }
            if isTyping {
                HStack(spacing: 8) {
                    TextField("", text: $name, prompt: Text("The model's exact name").foregroundStyle(theme.faint)).textFieldStyle(.plain).font(.system(size: 13)).onSubmit(use)
                        .padding(.horizontal, 12).frame(height: 32).background(theme.well, in: .rect(cornerRadius: 9, style: .continuous))
                    Button("Use it", action: use).buttonStyle(GlowButton(small: true)).disabled(name.isEmpty)
                    Button("Cancel") { isTyping = false }.buttonStyle(SoftButton())
                }
            }
        }
    }

    private func pick(_ id: String) {
        // The usual one isn't saved, so a newer Friday can bring a newer one.
        model.settings.models[service.id] = id == service.models[0].id ? nil : id
        isTyping = false
    }

    private func use() {
        let name = name.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !name.isEmpty, name.first != "-", !name.contains(where: \.isWhitespace) else { return }
        pick(name)
        self.name = ""
    }
}

// MARK: Safety

struct SafetyPage: View {
    @Environment(\.theme) private var theme
    @Bindable var model: AppModel

    var body: some View {
        Scroller(name: "Safety") {
            Part("What the Mac allows") {
                ForEach(Permission.allCases) { one in
                    HStack(spacing: 14) {
                        Image(systemName: one.icon).font(.system(size: 15, weight: .medium)).foregroundStyle(theme.glow).frame(width: 26)
                        VStack(alignment: .leading, spacing: 3) {
                            Text(one.name).font(.rowTitle)
                            Text(one.why).font(.note).foregroundStyle(theme.quiet).fixedSize(horizontal: false, vertical: true)
                        }
                        Spacer(minLength: 12)
                        if model.permissions[one] == true { Label("On", systemImage: "checkmark").font(.system(size: 12.5, weight: .medium)).foregroundStyle(theme.good) } else {
                            Button("Turn on") { model.act.allow(one) }.buttonStyle(SoftButton())
                        }
                    }.padding(.horizontal, 16).padding(.vertical, 12)
                }
            }
            Part("Before it acts", note: "This can't be turned off: Friday asks before it presses anything that sends, deletes, pays or signs in. It never types a password, and never answers the Mac's own permission questions. It knows those buttons by their words, in 12 languages, so stay close when money is involved.") {
                SwitchRow("Ask before a message goes to Claude Code", "Say \u{201C}tell Claude Code to\u{2026}\u{201D}. If this is off, it still asks when a message is about deleting, keys, passwords or money.", isOn: $model.settings.asksForClaude)
                Row("Wait for my answer", "No answer means no.") { Choice(options: [(15, "15 s"), (30, "30 s"), (60, "1 min")], value: $model.settings.answerSeconds) }
            }
            Part("Stopping") {
                Row("Press Esc twice", "Always on, in every app.") { Image(systemName: "lock.fill").font(.system(size: 12)).foregroundStyle(theme.faint).accessibilityLabel("Can't be changed") }
                SwitchRow("Stop when I move the mouse", "So you and Friday never work against each other.", isOn: $model.settings.mouseStops)
            }
            Part("Leave these apps alone", note: "On top of these, Friday never touches terminals, code editors, password managers or System Settings.") {
                ForEach(model.settings.blockedApps.sorted { $0.value < $1.value }, id: \.key) { id, name in
                    Row(name) { Button("Allow again") { model.settings.blockedApps[id] = nil }.buttonStyle(SoftButton()) }
                }
                Row(model.settings.blockedApps.isEmpty ? "None yet" : "Add another") {
                    Menu("Add an app") {
                        ForEach(model.apps.filter { model.settings.blockedApps[$0.id] == nil }, id: \.id) { app in Button(app.name) { model.settings.blockedApps[app.id] = app.name } }
                    }.menuStyle(.button).buttonStyle(SoftButton()).menuIndicator(.hidden).fixedSize()
                }
            }
        }
    }
}

// MARK: Privacy

struct PrivacyPage: View {
    @Environment(\.theme) private var theme
    @Bindable var model: AppModel
    @State private var shows = false

    var body: some View {
        let brain = model.services.first { $0.id == model.settings.brain }
        Scroller(name: "Privacy") {
            Card(padding: 20) {
                VStack(alignment: .leading, spacing: 16) {
                    side("Goes to \(brain?.name ?? "the AI")", "arrow.up.right", theme.warn, ["Your words, and the date"] + (model.settings.remembers ? ["What you like and don't, if you told Friday", "Of the rest you told it, only what your sentence uses"] : []) + ["Names of an app's own buttons and boxes", "What you two said in this talk. It ends when it was quiet for 20 minutes", "In a bigger task, what was found so far", "If you say yes for a task: the words in a box it has to change"] + (model.permissions[.screen] == true ? ["When you ask about your screen, or for something on a website and you say yes: one picture of the window in front, with everything in it. One yes is for all windows of that task. Passwords and card numbers are covered", "One picture of a window when it is stuck, with private things covered"] : []))
                    if let live = model.live {
                        Hairline().padding(.leading, -16)
                        side("Goes to \(live.name)", "arrow.up.right", theme.warn, ["The same as above, in an app Friday doesn't know"] + (model.settings.talksLive ? ["Your voice, while you talk live", "What you two said in this talk. It ends when it was quiet for 20 minutes", "How each task ended, with the names in it"] : []))
                    }
                    if model.settings.iPhone {
                        Hairline().padding(.leading, -16)
                        side("Goes to your iPhone", "arrow.up.right", theme.warn, ["What I ask you, with the name and the message in it", "How a task went that you asked for there"])
                    }
                    Hairline().padding(.leading, -16)
                    side("Stays on this Mac", "lock.fill", theme.good, (model.settings.talksLive && model.live != nil ? [] : ["Your voice"]) + ["Names of people, notes and lists that you didn't say, unless you ask about your screen", "What is typed in a box, unless you ask about your screen or say yes to it", "Passwords"] + ([.elevenLabs, .huggingFace].contains(model.settings.mouth) ? [] : ["Names you told Friday to remember, until a sentence of yours uses one"]) + (model.settings.talksLive && model.live != nil ? [] : ["How full your memory, battery and disk are"]))
                }
            }
            Part("Last request", note: model.lastSent == nil ? nil : "Nothing else was sent with it.") {
                Row("See exactly what was sent", model.lastSent == nil ? "Nothing has been sent yet." : nil) { Button(shows ? "Hide" : "Show") { shows.toggle() }.buttonStyle(SoftButton()).disabled(model.lastSent == nil) }
                if shows, let sent = model.lastSent {
                    ScrollView { Text(sent).font(.system(size: 11.5, design: .monospaced)).foregroundStyle(theme.quiet).textSelection(.enabled).frame(maxWidth: .infinity, alignment: .leading).padding(16) }.frame(height: 260)
                }
            }
            Part("What Friday remembers") {
                SwitchRow("Learn what worked", "So it can be repeated without AI. Names and messages you said can stay in it.", isOn: $model.settings.learns)
                SwitchRow("Keep a history", "What you asked for and how it went.", isOn: $model.settings.keepsHistory)
                SwitchRow("Remember what you tell it", "Say \u{201C}I don't like hostels\u{201D} along the way, or \u{201C}Remember that my sister is called Maya\u{201D}. It is kept on this Mac. What you like goes along to your AI with your questions. Of the rest, it only gets what your sentence uses: \u{201C}Message my sister\u{201D} becomes \u{201C}Message Maya\u{201D}. Off: nothing new is kept, and nothing is used.", isOn: $model.settings.remembers)
            }
            Part("What you told Friday", note: "Or ask \u{201C}What do you know about me?\u{201D}, and say \u{201C}Forget that I don't like hostels\u{201D} or \u{201C}Forget everything\u{201D}.") {
                if model.told.isEmpty { Row("Nothing yet", "It appears here as soon as you tell Friday something about you.") { EmptyView() } }
                ForEach(model.told, id: \.self) { words in
                    Row(words) { Button("Forget") { model.act.forgetTold(words) }.buttonStyle(SoftButton()).accessibilityLabel("Forget: \(words)") }
                }
            }
        }
    }

    private func side(_ title: String, _ icon: String, _ tone: Color, _ items: [String]) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            Label(title, systemImage: icon).font(.system(size: 13.5, weight: .semibold)).foregroundStyle(tone)
            ForEach(items, id: \.self) { Text($0).font(.system(size: 13)).foregroundStyle(theme.words.opacity(0.85)) }
        }.accessibilityElement(children: .combine)
    }
}

// MARK: Shortcuts

struct ShortcutsPage: View {
    @Environment(\.theme) private var theme
    @Bindable var model: AppModel

    var body: some View {
        Scroller(name: "Shortcuts", about: "They work in every app.") {
            Part("Talk to Friday", note: "Hold it while you speak, and let go when you are done.") {
                VStack(spacing: 10) {
                    KeyRecorder(shortcut: $model.settings.talkKey, isBig: true, recording: model.act.recordKeys)
                    if let other = model.act.otherUser(model.settings.talkKey) {
                        Label("\(other), so both would answer", systemImage: "exclamationmark.triangle.fill").font(.note).foregroundStyle(theme.warn)
                    }
                }.frame(maxWidth: .infinity).padding(.vertical, 18)
                if model.settings.talkKey.isHeldAlone {
                    Row("Which side", "Picking one side leaves the other key alone.") {
                        Choice(options: [(Shortcut.Side.either, "Either"), (.left, "Left"), (.right, "Right")], value: Binding { model.settings.talkKey.side ?? .either } set: { model.settings.talkKey.side = $0 })
                    }
                }
                SwitchRow("Double-tap to keep listening", "Tap the key twice, and talk with your hands free. Tap it once more when you are done; Esc throws it away.", isOn: $model.settings.doubleTapLocks)
                Row("Ignore shorter than", "So that a quick tap doesn't open the microphone.") {
                    HStack(spacing: 10) {
                        Slider(value: $model.settings.ignoreBelow, in: 0.05...1, step: 0.05).frame(width: 150).tint(theme.glow).accessibilityLabel("Ignore shorter than")
                        Text(model.settings.ignoreBelow.formatted(.number.precision(.fractionLength(2))) + " s").font(.system(size: 12.5).monospacedDigit()).foregroundStyle(theme.quiet).frame(width: 42, alignment: .trailing)
                    }
                }
                if model.settings.talkKey != .usualTalk {
                    Row("The usual key is \(Shortcut.usualTalk.text)") { Button("Use that") { model.settings.talkKey = .usualTalk }.buttonStyle(SoftButton()) }
                }
            }
            Part("Other keys") {
                Row("Open Friday", model.act.otherUser(model.settings.openKey)) { KeyRecorder(shortcut: $model.settings.openKey, recording: model.act.recordKeys) }
                Row("Stop", "Can't be changed, so it always works.") { Keys(text: "Esc  Esc") }
            }
            Part("Say") {
                Row("\u{201C}Hey Friday\u{201D}", "Then what you want, in one go.") { EmptyView() }
                Row("\u{201C}Yes\u{201D} or \u{201C}No\u{201D}", "When it asks you something. Only a clear yes counts.") { EmptyView() }
                Row("\u{201C}Stop\u{201D}", "While it works, if it listens for \u{201C}Hey Friday\u{201D}.") { EmptyView() }
            }
        }
    }
}

struct Keys: View {
    @Environment(\.theme) private var theme
    let text: String
    var body: some View {
        Text(text).font(.system(size: 13, weight: .medium)).padding(.horizontal, 12).frame(height: 28).background(theme.well, in: .rect(cornerRadius: 8, style: .continuous))
            .overlay { RoundedRectangle(cornerRadius: 8, style: .continuous).strokeBorder(theme.line) }
    }
}

// MARK: About

struct AboutPage: View {
    @Environment(\.theme) private var theme
    let model: AppModel

    var body: some View {
        VStack(spacing: 10) {
            Spacer()
            LivingStar(light: theme.light, size: 190).background { if !theme.isNight { NightPatch(size: 170) } }
            Text("Friday").font(.display).tracking(-0.7)
            Text("Version \(Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? "0.1")").font(.system(size: 13)).foregroundStyle(theme.quiet)
            Text("An AI writes the plan once. Friday does it, checks every step, and remembers what worked.").font(.system(size: 14)).foregroundStyle(theme.quiet).multilineTextAlignment(.center).frame(maxWidth: 380).padding(.top, 8)
            Button("Go through setup again") { model.isSetUp = false }.buttonStyle(SoftButton()).padding(.top, 14)
            Spacer()
            Text("Hearing and voice: FluidAudio (Apache 2.0), Parakeet (NVIDIA and Moondream, CC BY 4.0), Kokoro (Apache 2.0), Phonon (Gradium, Apache 2.0), Supertonic 3 (Supertone, OpenRAIL-M), Ru\u{2019}s ZONOS3-Mini (Zyphra, Apache 2.0)").font(.system(size: 11)).foregroundStyle(theme.faint).padding(.bottom, 24)
        }.frame(maxWidth: .infinity, maxHeight: .infinity)
    }
}
