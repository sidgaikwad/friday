import FridayCore
import ListUI
import PhoneKit
import PhotosUI
import StarUI
import SwiftUI

struct Home: View {
    @Environment(\.theme) private var theme
    @Environment(\.accessibilityReduceMotion) private var calm
    let phone: Phone
    @Binding var burst: Int
    @Binding var star: CGPoint
    @Binding var starSize: Double
    @Binding var sheet: PhoneRoom.Sheet?
    @State private var draft = ""
    /// You pushed the pill away. The next thing brings it back.
    @State private var isPutAway = false
    /// What you were writing when the Mac asked. It isn't the answer.
    @State private var kept = ""
    @State private var photo: Data?
    @FocusState private var typing: Bool

    var body: some View {
        VStack(spacing: 0) {
            HStack {
                RoundButton("History", "clock.arrow.circlepath") { sheet = .history }
                Spacer()
                if !phone.turns.isEmpty, !phone.isBusy, !inPill || phone.settings.pillPlace == .bottom { RoundButton("New talk", "square.and.pencil") { phone.clear() }.transition(.opacity) }
                RoundButton("Settings", "gearshape") { sheet = .settings }
            }
            .overlay { if phone.settings.pillPlace == .top { bar(.top) } }
            .padding(.horizontal, 16).padding(.top, 4)
            // Its light reaches over what is below.
            .zIndex(1)
            if phone.turns.isEmpty { rest } else { talk }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .safeAreaInset(edge: .bottom, spacing: 0) { below }
        .contentShape(.rect)
        // Buttons keep their own taps. Anywhere else means: stop, like Siri.
        .onTapGesture { typing = false; phone.tapAway() }
        .onChange(of: phone.turns.last?.id) { isPutAway = false }
        .onChange(of: phone.isListening) { if phone.isListening { isPutAway = false } }
        .modifier(ConnectsZepto(phone: phone))
        .onChange(of: macWaits) { if macWaits { (kept, draft) = (draft, "") } else { if draft.isEmpty { draft = kept }; kept = "" } }
        .animation(calm ? nil : .spring(duration: 0.45, bounce: 0), value: phone.turns.isEmpty)
        .animation(calm ? nil : .spring(duration: 0.35, bounce: 0), value: phone.agreeing)
        .animation(calm ? nil : .spring(duration: 0.35, bounce: 0), value: typing)
        .animation(calm ? nil : .spring(duration: 0.45, bounce: 0.12), value: phone.turns)
    }

    private func bigStar(_ size: Double) -> some View {
        Button { typing = false; if phone.isBusy && phone.agreeing == nil && phone.missing == nil { phone.stop() } else { phone.listen() } } label: {
            LivingStar(phone.star == .hidden ? .listening("") : phone.star, light: theme.light, voice: phone.voice, size: size, burst: burst)
                .background { if !theme.isNight { NightPatch(size: size * 0.6) } }
                .contentShape(.circle.inset(by: size * 0.16))
        }
        .buttonStyle(Pressed())
        // A swipe is no tap: whoever pushes something away doesn't want to talk.
        .highPriorityGesture(DragGesture(minimumDistance: 14).onEnded { if $0.translation.height < -28, phone.isListening { phone.stop() } })
        .accessibilityLabel(phone.isListening ? "I'm done talking" : phone.isBusy ? "Stop" : "Talk to Friday")
        .onGeometryChange(for: CGPoint.self) { let box = $0.frame(in: .global); return CGPoint(x: box.midX, y: box.midY) } action: { (star, starSize) = ($0, size) }
    }

    // MARK: A question from the Mac

    /// A task that you started there waits for you.
    private var macWaits: Bool { phone.isFromMac && (phone.agreeing != nil || phone.missing != nil) }
    /// That, or what came of it.
    private var macSays: String? {
        guard phone.isFromMac else { return nil }
        if macWaits { return "Your Mac asks" }
        return switch phone.star { case .working(let words, _, _), .done(let words), .stopped(let words): words; default: nil }
    }

    // MARK: At rest

    private var rest: some View {
        VStack(spacing: 0) {
            Spacer(minLength: 0)
            bigStar(typing ? 170 : 330).transition(calm ? .opacity : .scale(scale: 0.45).combined(with: .opacity)).padding(.vertical, typing ? -30 : -46)
            Text(phone.isListening ? (heard.isEmpty ? "I'm listening" : heard) : macSays ?? greeting)
                .font(.title.weight(.semibold)).multilineTextAlignment(.center).lineLimit(5).minimumScaleFactor(0.7).contentTransition(.opacity)
                .padding(.horizontal, 28)
            Text(phone.isListening ? "Tap the star when you're done" : macWaits ? "Answer here, or there" : macSays != nil ? " " : phone.waking == .on ? "Tap the star, or say \u{201C}Hey Friday\u{201D}" : "Tap the star and talk")
                .font(.subheadline).foregroundStyle(theme.quiet).padding(.top, 8)
            Spacer(minLength: 0)
            Spacer(minLength: 0)
            if !phone.isListening, !typing, macSays == nil { ideas.padding(.bottom, 14).transition(.opacity) }
        }
        .frame(maxWidth: .infinity)
    }

    private var heard: String { if case .listening(let words) = phone.star { words } else { "" } }

    private var greeting: String {
        let hour = Calendar.current.component(.hour, from: .now)
        return "Good \(hour < 5 ? "evening" : hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening")"
    }

    private var ideas: some View {
        // What you did last comes first.
        let own = phone.history.reversed().filter { $0.ending != .failed && !$0.said.isEmpty && $0.said.count < 40 }.map(\.said)
        let some = ["What's on my calendar today?", "Remind me to call home at 6 pm", "Set a timer for 10 minutes", "Why is the sky blue?"]
        let all = (own + some).reduce(into: [String]()) { if !$0.contains($1) { $0.append($1) } }.prefix(5)
        return ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) {
                ForEach(all, id: \.self) { idea in
                    Button { phone.say(idea) } label: { Text(idea).font(.subheadline).lineLimit(1).padding(.horizontal, 15).frame(height: 40).contentShape(.capsule) }.buttonStyle(Pressed()).glassy(.capsule)
                }
            }
            .padding(.horizontal, 16).padding(.vertical, 6)
        }
        .scrollClipDisabled()
    }

    // MARK: The talk

    /// The same pill as on the Mac. A question keeps the big star, and its own card with buttons for a finger.
    private var pill: BarState {
        // Nothing below it says how that went.
        if macSays != nil, !macWaits { return phone.star }
        return switch phone.star {
        case .asking, .hidden: .hidden
        // What you said is right below it already.
        case .thinking: .thinking("Thinking")
        case .done: .done("Done")
        case .stopped: .stopped("That didn't work")
        default: phone.star
        }
    }
    private var inPill: Bool { !phone.turns.isEmpty && pill != .hidden && !isPutAway }
    private func bar(_ place: PhoneSettings.Place) -> some View { PhonePill(state: inPill ? pill : .hidden, trail: phone.trail, light: theme.light, voice: phone.voice, place: place, onStop: { phone.stop() }, onAway: putAway) }
    /// While it listens, it stops listening. While it works, it goes on, and the answer comes below.
    private func putAway() { if phone.isListening { phone.stop() } else { isPutAway = true } }

    private var talk: some View {
        VStack(spacing: 0) {
            bigStar(150).frame(maxWidth: .infinity).frame(height: 150).padding(.top, -26).padding(.bottom, -24)
            ScrollView {
                VStack(alignment: .leading, spacing: 26) { ForEach(phone.turns) { TurnView(phone: phone, turn: $0).transition(calm ? .opacity : .offset(y: 26).combined(with: .scale(scale: 0.96, anchor: .bottomTrailing)).combined(with: .opacity)) } }
                    .frame(maxWidth: 640).frame(maxWidth: .infinity)
                    .padding(.horizontal, 20).padding(.top, 14).padding(.bottom, 22)
            }
            .defaultScrollAnchor(.bottom, for: .sizeChanges)
            .defaultScrollAnchor(.top, for: .alignment)
            .scrollDismissesKeyboard(.interactively)
            .mask { LinearGradient(stops: [.init(color: .clear, location: 0), .init(color: .black, location: 0.04), .init(color: .black, location: 0.97), .init(color: .clear, location: 1)], startPoint: .top, endPoint: .bottom) }
        }
    }

    // MARK: Below

    @ViewBuilder private var below: some View {
        VStack(spacing: 10) {
            // With an empty screen it stands there in big letters.
            if macWaits, !phone.turns.isEmpty { Label("Your Mac asks", systemImage: "laptopcomputer").font(.footnote.weight(.semibold)).foregroundStyle(theme.quiet).frame(maxWidth: .infinity, alignment: .leading).padding(.horizontal, 24).transition(.opacity) }
            if let question = phone.agreeing { Agree(question: question, voice: phone.voice) { phone.agree($0) }.transition(.move(edge: .bottom).combined(with: .opacity)) }
            if let missing = phone.missing {
                let one = NamedAnswers.read(missing)
                VStack(alignment: .leading, spacing: 10) {
                    Text(one.question).font(.headline)
                    if !one.choices.isEmpty {
                        HStack(spacing: 8) {
                            ForEach(one.choices, id: \.self) { words in Button { phone.say(words) } label: { Text(words).font(.body.weight(.medium)).lineLimit(1).padding(.horizontal, 16).frame(minHeight: 44).contentShape(.capsule) }.buttonStyle(Pressed()).glassy(.capsule) }
                        }
                    }
                    if !phone.choices.isEmpty { Picks(all: phone.choices) { phone.pick($0) }.transition(.move(edge: .bottom).combined(with: .opacity)) }
                }
                .frame(maxWidth: .infinity, alignment: .leading).padding(.horizontal, 22)
            }
            if let photo, let image = Image(data: photo) {
                HStack {
                    image.resizable().scaledToFill().frame(width: 58, height: 58).clipShape(.rect(cornerRadius: 14, style: .continuous))
                    Text("Ask about this picture").font(.subheadline).foregroundStyle(theme.quiet)
                    Spacer()
                    Button("Remove the picture", systemImage: "xmark.circle.fill") { self.photo = nil }.labelStyle(.iconOnly).font(.title3).foregroundStyle(theme.quiet).frame(width: 44, height: 44)
                }
                .padding(.horizontal, 22)
            }
            HStack(spacing: 4) {
                PictureButton(photo: $photo).disabled(phone.isBusy)
                TextField("", text: $draft, prompt: Text(phone.missing != nil ? "Your answer" : photo != nil ? "What do you want to know?" : "Ask Friday").foregroundStyle(theme.faint), axis: .vertical)
                    .textFieldStyle(.plain).lineLimit(1...5).focused($typing).submitLabel(.send).onSubmit(send)
                    .onChange(of: draft) { if draft.hasSuffix("\n") { draft.removeLast(); send() } }
                    .padding(.vertical, 13)
                main
            }
            .padding(.horizontal, 5)
            .glassy(.rect(cornerRadius: 27, style: .continuous))
            .padding(.horizontal, 14)
        }
        .overlay(alignment: .top) { if phone.settings.pillPlace == .bottom { bar(.bottom).offset(y: -22) } }
        .padding(.bottom, 8)
    }

    /// Talk, send or stop: whichever makes sense now.
    private var main: some View {
        let hasWords = !draft.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty || photo != nil
        let waits = phone.agreeing != nil || phone.missing != nil, stops = !waits && (phone.isBusy || phone.isSpeaking && !hasWords)
        let what: (name: String, image: String) = stops ? ("Stop", "stop.fill") : hasWords ? ("Send", "arrow.up") : phone.isListening ? ("I'm done talking", "waveform") : ("Talk", "mic.fill")
        return Button {
            if stops { phone.stop() } else if hasWords { send() } else { typing = false; phone.listen() }
        } label: {
            Image(systemName: what.image).font(.system(size: 16, weight: .bold)).contentTransition(.symbolEffect(.replace)).foregroundStyle(theme.onGlow).frame(width: 38, height: 38)
                .background(stops ? theme.bad : theme.glow, in: .circle)
                // A ring that follows your voice.
                .background { if phone.isListening { Circle().fill(theme.glow.opacity(0.3)).scaleEffect(calm ? 1.2 : 1.1 + 0.55 * min(1, phone.voice)).animation(.easeOut(duration: 0.12), value: phone.voice).transition(.scale(scale: 0.6).combined(with: .opacity)) } }
                .frame(width: 44, height: 44).contentShape(.circle)
        }
        .buttonStyle(Pressed()).accessibilityLabel(what.name)
    }

    private func send() {
        let words = draft
        if let photo {
            (draft, self.photo) = ("", nil)
            typing = false
            phone.ask(about: photo, words: { await Pictures.words(in: photo) }, words.trimmingCharacters(in: .whitespacesAndNewlines))
        } else if !words.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
            draft = ""
            typing = false
            phone.say(words)
        }
    }
}

/// What you said, and what came of it.
struct TurnView: View {
    @Environment(\.theme) private var theme
    let phone: Phone
    let turn: Turn
    /// You saw it being done, so its answer comes in word by word. An old one is just there.
    @State private var wasGoing: Bool
    init(phone: Phone, turn: Turn) { (self.phone, self.turn) = (phone, turn); _wasGoing = State(initialValue: turn.ending == .going || turn.date.timeIntervalSinceNow > -2) }

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            if !turn.said.isEmpty {
                Text(turn.said).font(.body).padding(.horizontal, 15).padding(.vertical, 10)
                    .background(theme.soft(), in: .rect(cornerRadius: 20, style: .continuous))
                    .frame(maxWidth: .infinity, alignment: .trailing).padding(.leading, 44)
            }
            if let list = turn.list {
                ListCard(list, now: turn.steps.last, isOver: turn.ending != .going, isPhone: true)
                    .glassy(.rect(cornerRadius: 26, style: .continuous))
            } else if !turn.steps.isEmpty {
                VStack(alignment: .leading, spacing: 7) {
                    ForEach(Array(turn.steps.enumerated()), id: \.offset) { _, step in Label(step, systemImage: "checkmark").font(.subheadline).foregroundStyle(theme.quiet).labelStyle(Step()) }
                }
            }
            // While it goes on, the pill says what happens.
            if turn.ending != .going {
                // The card says how it went, so only what isn't in it is left.
                if turn.list != nil { if let aside = turn.aside { Arriving(aside, isNew: wasGoing).font(.body).foregroundStyle(theme.quiet).fixedSize(horizontal: false, vertical: true).padding(.horizontal, 4) } } else { HStack(alignment: .firstTextBaseline, spacing: 9) {
                    if turn.ending != .answered { Image(systemName: turn.ending == .done ? "checkmark.circle.fill" : "exclamationmark.circle.fill").foregroundStyle(turn.ending == .done ? theme.good : theme.bad).accessibilityLabel(turn.ending == .done ? "Done" : "It didn't work") }
                    Arriving(turn.answer, isNew: wasGoing).font(.title3).lineSpacing(3).fixedSize(horizontal: false, vertical: true)
                }
                .transition(.identity) }
                HStack(spacing: 8) {
                    if let link = turn.link, let name = turn.linkName { small(name, "magnifyingglass") { phone.openLink(link) } }
                    if phone.canUndo == turn.id { small("Undo", "arrow.uturn.backward") { phone.undo() } }
                    if turn.ending == .answered, turn.by != "iPhone" { Text(turn.by == "Mac" ? "Your Mac" : turn.by).font(.caption).foregroundStyle(theme.faint) }
                }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .contextMenu { if !turn.answer.isEmpty { ShareLink(item: turn.answer); if !turn.said.isEmpty { Button("Say it again", systemImage: "arrow.clockwise") { phone.say(turn.said) } } } }
    }

    private func small(_ name: String, _ image: String, act: @escaping () -> Void) -> some View {
        Button(action: act) { Label(name, systemImage: image).font(.subheadline.weight(.medium)).padding(.horizontal, 14).frame(minHeight: 36).background(theme.soft(), in: .capsule).frame(minHeight: 44).contentShape(.rect) }.buttonStyle(Pressed())
    }

    private struct Step: LabelStyle {
        @Environment(\.theme) private var theme
        func makeBody(configuration: Configuration) -> some View { HStack(alignment: .firstTextBaseline, spacing: 9) { configuration.icon.font(.caption.weight(.bold)).foregroundStyle(theme.good); configuration.title } }
    }
}

/// A yes or no, for a finger or your voice.
struct Agree: View {
    @Environment(\.theme) private var theme
    @Environment(\.accessibilityReduceMotion) private var calm
    let question: Agreeing, voice: Double
    let answer: (Bool) -> Void
    private var ask: Ask { question.ask }
    private var isSoon: Bool { ask.ears == .soon }
    @State private var left = 1.0

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack(spacing: 9) {
                if let place = ask.place { AppTile(place, size: 24) }
                Text(ask.line).font(.headline)
                Spacer(minLength: 0)
                if ask.ears == .open || ask.ears == .notYou { VoiceBars(voice: voice, tone: theme.warn, calm: calm) }
            }
            if !ask.message.isEmpty { ScrollView { Text(ask.message).font(.body).frame(maxWidth: .infinity, alignment: .leading) }.frame(maxHeight: 210).fixedSize(horizontal: false, vertical: true) }
            if let hint = ask.hint { Text(hint).font(.footnote.weight(.medium)).foregroundStyle(theme.warn).contentTransition(.opacity) }
            HStack(spacing: 10) {
                Button { answer(false) } label: {
                    Label(isSoon ? "Stop" : "No", systemImage: "xmark").font(.body.weight(.semibold)).frame(maxWidth: .infinity, minHeight: 48)
                        // It runs out while "stop" still counts.
                        .background(alignment: .leading) { if isSoon { Rectangle().fill(theme.warn.opacity(0.28)).scaleEffect(x: left, anchor: .leading) } }
                        .background(theme.soft()).clipShape(.capsule)
                }
                if !isSoon {
                    Button { answer(true) } label: {
                        Label(ask.yes, systemImage: question.byHand ? "hand.tap.fill" : ask.sends ? "paperplane.fill" : "checkmark").font(.body.weight(.semibold)).foregroundStyle(theme.onGlow).frame(maxWidth: .infinity, minHeight: 48).background(theme.warn, in: .capsule)
                    }
                    .transition(.opacity)
                }
            }
            .buttonStyle(Pressed())
        }
        .padding(18)
        .glassy(.rect(cornerRadius: 28, style: .continuous))
        .padding(.horizontal, 14)
        .animation(calm ? nil : .spring(duration: 0.35, bounce: 0), value: ask)
        .onChange(of: isSoon) { left = 1; if isSoon { withAnimation(.linear(duration: Ask.moment)) { left = 0 } } }
    }
}

/// Too long for small buttons, such as what a shop has. The numbers are for saying them.
struct Picks: View {
    @Environment(\.theme) private var theme
    let all: [String]
    /// `nil`: none of them.
    let pick: (Int?) -> Void

    var body: some View {
        ScrollView {
            VStack(spacing: 8) {
                ForEach(Array(all.enumerated()), id: \.offset) { place, words in
                    Button { pick(place) } label: {
                        HStack(spacing: 12) {
                            Text("\(place + 1)").font(.footnote.weight(.bold).monospacedDigit()).foregroundStyle(theme.onGlow).frame(width: 26, height: 26).background(theme.warn, in: .circle)
                            Text(words).font(.body.weight(.medium)).multilineTextAlignment(.leading).frame(maxWidth: .infinity, alignment: .leading)
                        }
                        .padding(.horizontal, 14).padding(.vertical, 10).frame(minHeight: 52).contentShape(.rect(cornerRadius: 20))
                    }
                    .buttonStyle(Pressed()).glassy(.rect(cornerRadius: 20, style: .continuous))
                    .accessibilityLabel("\(place + 1): \(words)")
                }
                Button { pick(nil) } label: { Text("None of these").font(.body.weight(.semibold)).frame(maxWidth: .infinity, minHeight: 44).contentShape(.rect) }.buttonStyle(Pressed()).foregroundStyle(theme.quiet)
            }
        }
        .scrollBounceBehavior(.basedOnSize).frame(maxHeight: 330).fixedSize(horizontal: false, vertical: true)
    }
}

/// It listens: they follow your voice.
private struct VoiceBars: View {
    let voice: Double, tone: Color, calm: Bool

    var body: some View {
        TimelineView(.animation(paused: calm)) { time in
            let now = time.date.timeIntervalSinceReferenceDate
            HStack(spacing: 3) {
                ForEach(0..<5, id: \.self) { place in Capsule().fill(tone).frame(width: 3, height: 6 + (calm ? 0.5 : 0.5 + 0.5 * sin(now * 5 + Double(place) * 1.25)) * (4 + 14 * min(1, voice))) }
            }
        }
        .frame(height: 24).accessibilityLabel("Listening")
    }
}
