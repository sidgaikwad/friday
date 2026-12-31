import FridayCore
import ListUI
import StarUI
import SwiftUI

/// Where you talk to Friday, and see what it is doing.
struct Home: View {
    @Environment(\.theme) private var theme
    @Environment(\.isWide) private var isWide
    @Environment(\.accessibilityReduceMotion) private var calm
    let model: AppModel
    @Environment(\.controlActiveState) private var window
    @State private var draft = ""
    @FocusState private var typing: Bool

    private var isAtRest: Bool { !model.isBusy && model.missing == nil && model.steps.isEmpty && model.list.isEmpty && model.answer == nil }

    private var starSize: Double { isWide ? (isAtRest ? 360 : model.list.isEmpty ? 180 : 150) : isAtRest ? 246 : model.list.isEmpty ? 132 : 96 }

    var body: some View {
        VStack(spacing: 0) {
            // At rest the star itself is in the middle of the free space. As much room above it as the greeting takes below.
            if isAtRest { Spacer(minLength: isWide ? 70 : 44) } else { Spacer(minLength: 20).frame(maxHeight: isWide ? 140 : 26) }
            if isAtRest { Color.clear.frame(height: isWide ? 66 : 40).layoutPriority(-1) }
            Button { model.burst += 1 } label: {
                LivingStar(model.bar == .hidden ? .listening("") : model.bar, light: theme.light, voice: model.voice, size: starSize, burst: model.burst)
                    .background { if !theme.isNight { NightPatch(size: starSize * (isAtRest ? 0.61 : 0.67)) } }
                    .contentShape(.circle.inset(by: starSize * 0.22))
            }
            .buttonStyle(.plain).accessibilityHidden(true)
            .onGeometryChange(for: CGPoint.self) { let box = $0.frame(in: .named("window")); return CGPoint(x: box.midX, y: box.midY) } action: { model.starPlace = $0; model.starSize = starSize }
            // The light may lie behind the words.
            .padding(.vertical, -starSize * 0.13)
            if let answer = model.answer, !model.isBusy { Answer(said: model.said, words: answer) { model.answer = nil } } else {
            Text(headline).font(isAtRest ? (isWide ? .system(size: 38, weight: .semibold) : .display) : .system(size: isWide ? 21 : 16.5, weight: .semibold)).tracking(isAtRest ? -0.7 : -0.3)
                .multilineTextAlignment(.center).lineLimit(2)
                .contentTransition(.opacity)
                .padding(.top, isAtRest ? -8 : 6)
                .padding(.horizontal, 40)
            if let note { Text(note).font(.system(size: isWide ? 15 : 12.5)).foregroundStyle(theme.quiet).padding(.top, 6) }
            }
            VStack(spacing: 18) {
                if let question = model.question { Asking(question: question, ask: ask, seconds: model.settings.answerSeconds, answer: model.act.answer) }
                if !model.list.isEmpty { list } else if !model.steps.isEmpty || model.next != nil { Steps(done: model.steps, next: model.isBusy && model.question == nil ? model.next : nil) }
            }
            .frame(maxWidth: isWide ? (model.list.isEmpty ? 580 : 680) : model.list.isEmpty ? 460 : 540)
            .padding(.top, model.list.isEmpty ? 18 : 14)
            if let next = model.waiting.first {
                Label("Then: \(next)" + (model.waiting.count > 1 ? ", and \(model.waiting.count - 1) more" : ""), systemImage: "text.line.last.and.arrowtriangle.forward")
                    .font(.system(size: 12.5)).foregroundStyle(theme.quiet).lineLimit(1).frame(maxWidth: 420).padding(.top, 12)
            }
            Spacer(minLength: 12)
            if isAtRest { recent.frame(maxWidth: isWide ? 680 : 500).padding(.bottom, 14) }
            box.frame(maxWidth: isWide ? 680 : 500).padding(.bottom, isWide ? 44 : 20)
        }
        .padding(.horizontal, 36)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .animation(calm ? nil : .spring(duration: 0.42, bounce: 0), value: isAtRest)
        .animation(calm ? nil : .spring(duration: 0.34, bounce: 0), value: model.steps)
        .animation(calm ? nil : .spring(duration: 0.34, bounce: 0), value: model.list.map(\.state))
        .animation(calm ? nil : .spring(duration: 0.34, bounce: 0), value: model.question)
        .onAppear { typing = true }
        .onDisappear { model.starPlace = nil }
        // It flares up when you open it, now and then, and when something is done.
        .task(id: window == .inactive) {
            guard window != .inactive, !calm else { return }
            try? await Task.sleep(for: .seconds(0.5))
            while !Task.isCancelled {
                if !model.isBusy { model.burst += 1 }
                try? await Task.sleep(for: .seconds(11))
            }
        }
        .onChange(of: model.bar) { if case .done = model.bar { model.burst += 1 } }
    }

    private var ask: Ask? { if case .asking(let ask) = model.bar { ask } else { nil } }

    private var headline: String {
        if let missing = model.missing { return missing }
        // How it went stands in the list.
        if !model.list.isEmpty { switch model.bar { case .done, .stopped, .hidden: return model.said; default: break } }
        switch model.bar {
        case .listening(let words): return words.isEmpty ? "I'm listening" : words
        case .thinking, .working: return model.said
        case .asking(let ask): return ask.line
        case .needing(let words, _): return words
        case .done(let words), .stopped(let words): return words
        case .hidden: break
        }
        let hour = Calendar.current.component(.hour, from: .now)
        return "Good \(hour < 5 ? "evening" : hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening")"
    }

    private var note: String? {
        if model.missing != nil { return "Type it below, or say it." }
        switch model.bar {
        case .hidden: return model.list.isEmpty ? "What can I do for you?" : nil
        case .thinking: return "Thinking"
        case .working: return "Move the mouse or press Esc twice to stop me."
        default: return nil
        }
    }

    // MARK: Several apps

    /// "Next step" says nothing in a table of steps.
    private var doing: String? { model.next.flatMap { ["Next step", "Checking", "Getting ready"].contains($0) ? nil : $0 } ?? model.steps.last?.words }

    private var list: some View {
        ListCard(model.list, now: model.isBusy ? doing : nil, isOver: !model.isBusy, height: isWide ? 560 : model.question == nil ? 338 : 0, icon: { model.icon(of: $0) }, close: model.isBusy ? nil : { (model.list, model.listEnd) = ([], nil) })
            .sheet(theme, 16)
    }

    // MARK: The box

    private var box: some View {
        HStack(spacing: 10) {
            Button(action: model.act.listen) {
                Image(systemName: "mic.fill").font(.system(size: 12, weight: .semibold)).foregroundStyle(theme.glow)
                    .frame(width: 28, height: 28).background(theme.glow.opacity(0.15), in: .circle).contentShape(.circle)
            }
            .buttonStyle(.plain).accessibilityLabel("Talk to Friday").help("Talk")
            TextField("", text: $draft, prompt: Text(model.missing != nil ? "Your answer" : model.isBusy ? "What should come next?" : "Ask or tell Friday anything").foregroundStyle(theme.faint))
                .textFieldStyle(.plain).font(.system(size: isWide ? 15.5 : 13.5)).focused($typing).onSubmit(send)
            if model.isBusy || model.missing != nil, !draft.isEmpty { go }
            if model.isBusy {
                Button(action: model.act.stop) { Label("Stop", systemImage: "stop.fill") }.buttonStyle(SoftButton(tone: theme.bad))
            } else if draft.isEmpty {
                Text(model.settings.talkKey.text).font(.system(size: 11.5, weight: .medium)).foregroundStyle(theme.faint)
                    .padding(.horizontal, 7).frame(height: 20).background(theme.hover, in: .rect(cornerRadius: 7, style: .continuous)).padding(.trailing, 6)
                    .help("Hold these keys anywhere and talk")
            } else {
                go
            }
        }
        .padding(.horizontal, isWide ? 11 : 7)
        .frame(height: isWide ? 50 : 42)
        .floating(isWide ? 25 : 21)
        .overlay { Capsule().strokeBorder(theme.glow.opacity(typing && !draft.isEmpty ? 0.55 : 0), lineWidth: 1) }
    }

    private var go: some View {
        Button(action: send) { Image(systemName: "arrow.up").font(.system(size: 12, weight: .bold)).frame(width: 12) }
            .buttonStyle(GlowButton(small: true)).accessibilityLabel("Go")
    }

    private func send() {
        let words = draft.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !words.isEmpty, model.canType else { return }
        draft = ""
        if model.missing != nil { model.act.reply(words) } else { model.act.ask(words) }
    }

    // MARK: At rest

    /// What you did last, ready to do again; before that, things to try.
    private var recent: some View {
        var seen: Set<String> = []
        let last = model.history.reversed().filter { $0.ending == .done && seen.insert($0.said.lowercased()).inserted }.prefix(3).map(\.said)
        let shown = last.count == 3 ? Array(last) : Array((last + ["What is 48 times 12", "Make a note: call the bank", "Why is the sky blue?"].filter { !last.contains($0) }).prefix(3))
        return VStack(alignment: .leading, spacing: 8) {
            Text(last.isEmpty ? "Try one of these" : "Again?").font(.system(size: 12.5, weight: .medium)).foregroundStyle(theme.faint).padding(.leading, 6)
            HStack(spacing: 10) {
                ForEach(shown, id: \.self) { words in Again(words: words) { model.act.ask(words) } }
            }
        }
    }
}

/// What you asked, and the whole answer, to read and to copy.
private struct Answer: View {
    @Environment(\.theme) private var theme
    let said: String, words: String
    let close: () -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text(said).font(.system(size: 12.5)).foregroundStyle(theme.quiet).lineLimit(2)
            ScrollView {
                Text(words).font(.system(size: 14.5)).lineSpacing(3).textSelection(.enabled).fixedSize(horizontal: false, vertical: true).frame(maxWidth: .infinity, alignment: .leading)
            }
            .scrollBounceBehavior(.basedOnSize).frame(maxHeight: 220).fixedSize(horizontal: false, vertical: true)
            HStack(spacing: 8) {
                Spacer()
                Button("Copy") {
                    NSPasteboard.general.clearContents()
                    NSPasteboard.general.setString(words, forType: .string)
                }.buttonStyle(SoftButton())
                Button("Done", action: close).buttonStyle(SoftButton())
            }
        }
        .padding(16).frame(maxWidth: 460).sheet(theme, 16).padding(.top, 12)
    }
}

private struct Again: View {
    @Environment(\.theme) private var theme
    let words: String
    let go: () -> Void
    @State private var over = false

    var body: some View {
        Button(action: go) {
            HStack(alignment: .top, spacing: 8) {
                Text(words).font(.system(size: 12, weight: .medium)).lineLimit(2).multilineTextAlignment(.leading).frame(maxWidth: .infinity, minHeight: 30, alignment: .topLeading)
                Image(systemName: "arrow.up.right").font(.system(size: 10, weight: .bold)).foregroundStyle(over ? theme.glow : theme.faint).offset(x: over ? 1 : 0, y: over ? -1 : 0)
            }
            .padding(11)
            .background(over ? theme.hover : .clear, in: .rect(cornerRadius: 13, style: .continuous))
            .sheet(theme)
            .contentShape(.rect(cornerRadius: 14))
        }
        .buttonStyle(.plain)
        .onHover { over = $0 }
        .animation(.easeOut(duration: 0.14), value: over)
    }
}

/// Each proven step, joined by a line, and the one that comes now.
private struct Steps: View {
    @Environment(\.theme) private var theme
    let done: [AppModel.Done]
    let next: String?

    var body: some View {
        ScrollViewReader { place in
            ScrollView {
                VStack(alignment: .leading, spacing: 0) {
                    ForEach(done) { step in
                        line(isLast: step.id == done.last?.id && next == nil) {
                            Image(systemName: "checkmark").font(.system(size: 9, weight: .heavy)).foregroundStyle(theme.good)
                                .frame(width: 20, height: 20).background(theme.good.opacity(0.16), in: .circle)
                        } words: {
                            Text(step.words).foregroundStyle(theme.words)
                            Spacer()
                            Text(step.seconds.formatted(.number.precision(.fractionLength(1))) + " s").font(.system(size: 12).monospacedDigit()).foregroundStyle(theme.faint)
                        }
                        .id(step.id)
                    }
                    if let next {
                        line(isLast: true) { TurningStar() } words: { Text(next).foregroundStyle(theme.quiet) }.id(-1)
                    }
                }
                .padding(.horizontal, 14).padding(.vertical, 11)
            }
            .scrollBounceBehavior(.basedOnSize)
            .frame(maxHeight: 230)
            .fixedSize(horizontal: false, vertical: true)
            .sheet(theme, 14)
            .onChange(of: done.count) { place.scrollTo(next == nil ? done.last?.id ?? 0 : -1) }
        }
    }

    private func line(isLast: Bool, @ViewBuilder mark: () -> some View, @ViewBuilder words: () -> some View) -> some View {
        HStack(alignment: .top, spacing: 12) {
            VStack(spacing: 3) {
                mark()
                if !isLast { theme.line.frame(width: 1.5, height: 9) }
            }
            HStack { words() }.font(.system(size: 12.5, weight: .medium)).frame(height: 20)
        }
        .padding(.bottom, isLast ? 0 : 3)
        .accessibilityElement(children: .combine)
    }
}

/// Who and what, in big letters, and a yes that runs out.
private struct Asking: View {
    @Environment(\.theme) private var theme
    let question: Question
    /// What its ears do meanwhile.
    let ask: Ask?
    let seconds: Int
    let answer: (Bool) -> Void
    @State private var left = 1.0

    var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            if let who = question.who, let what = question.what {
                VStack(alignment: .leading, spacing: 4) {
                    Text("To").font(.note).foregroundStyle(theme.quiet)
                    Text(who).font(.system(size: 15, weight: .semibold))
                }
                Text(what).font(.system(size: 15)).textSelection(.enabled).fixedSize(horizontal: false, vertical: true)
                    .padding(14).frame(maxWidth: .infinity, alignment: .leading).background(theme.well, in: .rect(cornerRadius: 12, style: .continuous))
            } else {
                Text(question.detail.isEmpty ? question.short : question.detail).font(.system(size: 14)).fixedSize(horizontal: false, vertical: true)
            }
            HStack(spacing: 10) {
                Text(ask?.hint ?? "No answer means no").font(.note).foregroundStyle(ask?.hint == nil ? theme.faint : theme.warn)
                Spacer()
                Button(ask?.ears == .soon ? "Stop" : "No") { answer(false) }.buttonStyle(SoftButton(small: false)).keyboardShortcut(.cancelAction)
                if ask?.ears != .soon { Button(question.yes) { answer(true) }.buttonStyle(GlowButton(tone: theme.warn)) }
            }
        }
        .padding(14)
        .background(theme.card, in: .rect(cornerRadius: 18, style: .continuous))
        .overlay(alignment: .top) {
            // The time you have left.
            GeometryReader { space in Capsule().fill(theme.warn).frame(width: space.size.width * left, height: 2).frame(maxWidth: .infinity) }.frame(height: 2).padding(.horizontal, 18)
        }
        .overlay { RoundedRectangle(cornerRadius: 18, style: .continuous).strokeBorder(theme.warn.opacity(0.35), lineWidth: 1) }
        .onAppear { withAnimation(.linear(duration: Double(seconds))) { left = 0 } }
        .accessibilityElement(children: .contain)
    }
}
