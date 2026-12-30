import FridayCore
import StarUI
import SwiftUI

/// Something in several apps, as a table: what, where, and how far each line is. The same on the Mac and the iPhone.
package struct JobTable: View {
    @Environment(\.theme) private var theme
    @Environment(\.accessibilityReduceMotion) private var calm
    let lines: [Errand.Line]
    /// What it does just now, within the line that is going.
    let now: String?
    /// The iPhone: larger words, and the app's name under them.
    let isNarrow: Bool
    /// With one, the lines scroll under the head, and what matters now is always in sight.
    let height: Double?
    /// The app's own picture, where there is one.
    let icon: (String) -> Image?
    let close: (() -> Void)?

    package init(_ lines: [Errand.Line], now: String? = nil, isNarrow: Bool = false, height: Double? = nil, icon: @escaping (String) -> Image? = { _ in nil }, close: (() -> Void)? = nil) {
        (self.lines, self.now, self.isNarrow, self.height, self.icon, self.close) = (lines, now, isNarrow, height, icon, close)
    }

    private var done: Int { lines.count { $0.state == .done } }

    package var body: some View {
        VStack(spacing: 0) {
            head
            if let height {
                ScrollViewReader { place in
                    ScrollView { rows }
                        .scrollBounceBehavior(.basedOnSize)
                        .frame(maxHeight: height - 38)
                        .fixedSize(horizontal: false, vertical: true)
                        .onChange(of: inSight, initial: true) { _, now in if let now { withAnimation(calm ? nil : .spring(duration: 0.34, bounce: 0)) { place.scrollTo(now, anchor: .center) } } }
                }
            } else { rows }
        }
        .animation(calm ? nil : .spring(duration: 0.34, bounce: 0), value: lines)
        .animation(calm ? nil : .spring(duration: 0.34, bounce: 0), value: now)
    }

    /// The line that is going, and after the end the first that went wrong.
    private var inSight: Int? { (lines.first { $0.state == .going } ?? lines.first { $0.state == .failed })?.id }

    private var rows: some View {
        VStack(spacing: 0) {
            ForEach(lines) { line in
                VStack(spacing: 0) {
                    theme.line.frame(height: 1).padding(.leading, isNarrow ? 52 : 50).padding(.trailing, isNarrow ? 16 : 14).opacity(line.id == lines.first?.id ? 0 : 1)
                    Row(line: line, now: line.state == .going ? now : nil, isNarrow: isNarrow, icon: icon(line.place))
                }
                .id(line.id)
            }
        }
        .padding(.bottom, 5)
    }

    private var head: some View {
        HStack(spacing: 12) {
            Text("\(done) of \(lines.count)").font(isNarrow ? .subheadline.weight(.semibold).monospacedDigit() : .system(size: 12.5, weight: .semibold).monospacedDigit()).contentTransition(.numericText(value: Double(done)))
            GeometryReader { space in
                Capsule().fill(theme.well)
                Capsule().fill(theme.glow).frame(width: space.size.width * Double(done) / Double(max(1, lines.count)))
            }
            .frame(height: 4)
            if let close {
                Button(action: close) { Image(systemName: "xmark").font(.system(size: 9.5, weight: .bold)).foregroundStyle(theme.quiet).frame(width: 22, height: 22).background(theme.hover, in: .circle).contentShape(.circle) }
                    .buttonStyle(.plain).accessibilityLabel("Close the list").help("Close the list")
            }
        }
        .padding(.horizontal, isNarrow ? 16 : 14).frame(height: isNarrow ? 42 : 38)
        .accessibilityElement(children: .contain)
        .accessibilityLabel("\(done) of \(lines.count) steps are done")
    }
}

private struct Row: View {
    @Environment(\.theme) private var theme
    let line: Errand.Line
    let now: String?
    let isNarrow: Bool
    let icon: Image?

    /// Under the words: what it does now, what you said, what is left for you, or why it isn't done. A line that went well needs none.
    private var note: String? {
        switch line.state {
        case .going: now == line.words ? nil : now
        case .failed, .left: line.proof
        case .done where line.place == "You": line.proof
        case .waiting where line.proof != nil: line.proof
        case .done: line.yours
        case .waiting: nil
        }
    }

    var body: some View {
        HStack(alignment: .top, spacing: 12) {
            picture.frame(width: 24, height: 24).opacity(line.state == .waiting || line.state == .left ? 0.55 : 1)
            VStack(alignment: .leading, spacing: 2) {
                Text(line.words).font(isNarrow ? .subheadline.weight(.medium) : .system(size: 12.5, weight: .medium)).foregroundStyle(line.state == .waiting || line.state == .left ? theme.quiet : theme.words)
                    .lineLimit(line.state == .going || isNarrow ? 2 : 1).fixedSize(horizontal: false, vertical: true)
                if let under { Text(under).font(isNarrow ? .footnote : .system(size: 11.5)).foregroundStyle(line.state == .failed ? theme.bad : theme.quiet).lineLimit(3).fixedSize(horizontal: false, vertical: true).contentTransition(.opacity) }
            }
            .frame(maxWidth: .infinity, minHeight: 24, alignment: .leading)
            if !isNarrow { Text(line.place).font(.system(size: 11.5)).foregroundStyle(theme.faint).lineLimit(1).frame(minHeight: 24) }
            JobMark(line.state).frame(height: 24)
        }
        .padding(.horizontal, isNarrow ? 16 : 14).padding(.vertical, isNarrow ? 8 : 5)
        .background { if line.state == .going { RoundedRectangle(cornerRadius: 10, style: .continuous).fill(theme.glow.opacity(theme.isNight ? 0.1 : 0.13)).padding(.horizontal, 5) } }
        .help(line.state == .done ? line.proof ?? "" : "")
        .accessibilityElement(children: .combine)
    }

    private var under: String? { isNarrow ? [line.place, note].compactMap(\.self).joined(separator: " · ") : note }

    @ViewBuilder private var picture: some View {
        if let icon { icon.resizable().scaledToFit() } else {
            Image(systemName: Self.symbol(line.place)).font(.system(size: 11.5, weight: .semibold)).foregroundStyle(theme.glow).frame(width: 24, height: 24).background(theme.glow.opacity(0.15), in: .rect(cornerRadius: 7, style: .continuous))
        }
    }

    static func symbol(_ place: String) -> String {
        [
            "Web": "globe", "Screen": "eye", "You": "person.fill", "Mac": "laptopcomputer", "iPhone": "iphone", "Calendar": "calendar", "Reminders": "checklist", "Notes": "note.text", "Timer": "timer", "Alarm": "alarm", "Clock": "clock",
            "WhatsApp": "bubble.left.fill", "Messages": "message.fill", "Telegram": "paperplane.fill", "Mail": "envelope.fill", "Phone": "phone.fill", "Maps": "map.fill", "YouTube": "play.rectangle.fill", "Spotify": "music.note", "Music": "music.note",
            "App Store": "bag.fill", "Amazon": "cart.fill", "Shortcuts": "square.stack.3d.up.fill", "Settings": "gearshape.fill", "Light": "flashlight.on.fill", "Battery": "battery.75percent", "Calculator": "plus.forwardslash.minus",
        ][place] ?? "app.fill"
    }
}

/// How far one line is.
struct JobMark: View {
    @Environment(\.theme) private var theme
    let state: Errand.Line.State
    init(_ state: Errand.Line.State) { self.state = state }

    var body: some View {
        Group {
            switch state {
            case .waiting: Circle().strokeBorder(theme.faint.opacity(0.7), lineWidth: 1.3).frame(width: 13, height: 13)
            case .going: TurningStar()
            case .done: sign("checkmark", theme.good)
            case .failed: sign("exclamationmark", theme.bad)
            case .left: sign("minus", theme.faint)
            }
        }
        .frame(width: 20, height: 20)
        .transition(.scale(scale: 0.6).combined(with: .opacity))
        .accessibilityLabel(["waiting": "Not yet", "going": "Now", "done": "Done", "failed": "Didn't work", "left": "Left out"][state.rawValue] ?? "")
    }

    private func sign(_ name: String, _ tone: Color) -> some View { Image(systemName: name).font(.system(size: 9, weight: .heavy)).foregroundStyle(tone).frame(width: 20, height: 20).background(tone.opacity(0.16), in: .circle) }
}

/// The star looks around in quarter turns while something is going on.
package struct TurningStar: View {
    @Environment(\.theme) private var theme
    @Environment(\.accessibilityReduceMotion) private var calm
    @State private var turns = 0.0
    package init() {}

    package var body: some View {
        Star().fill(theme.glow).frame(width: 13, height: 13).rotationEffect(.degrees(turns * 90)).frame(width: 20, height: 20)
            .task {
                while !Task.isCancelled, !calm {
                    try? await Task.sleep(for: .seconds(0.75))
                    withAnimation(.spring(duration: 0.55, bounce: 0)) { turns += 1 }
                }
            }
    }
}
