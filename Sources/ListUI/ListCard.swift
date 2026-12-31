import FridayCore
import StarUI
import SwiftUI

extension Trail {
    /// What the pill shows of a list: where it is, or at the end how it went and what is left for you.
    package init?(_ lines: [Errand.Line], isOver: Bool = false) {
        guard lines.count > 1 else { return nil }
        let now = lines.first { $0.state == .going }, marks = lines.map { $0.isYours ? .yours : Mark(rawValue: String($0.state.rawValue.prefix(1))) ?? .waiting }
        if let now, !isOver { self.init(marks, place: now.place, words: now.title, note: now.detail, asks: now.place == "You") } else {
            // You have something to look at in another app first.
            if lines.contains(where: { $0.state == .waiting }) { self.init(marks, words: Errand.count(lines), note: "Come back to me for the rest"); return }
            guard let need = Need.all(lines).first else { self.init(marks, words: Errand.count(lines)); return }
            // Only one thing is left, and it is yours: that comes first.
            let isLast = !need.isBad && lines.allSatisfy { $0.state == .done }
            self.init(marks, place: need.line.place, words: isLast ? "\(need.why) in \(need.line.place)" : Errand.count(lines), note: isLast ? "Everything else is done" : "\(need.line.title): \(need.why)")
        }
    }
}

extension String {
    fileprivate var capitalizedFirst: String { prefix(1).uppercased() + dropFirst() }
}

/// Something in the list that needs you: it went wrong, or only you can finish it.
struct Need: Identifiable {
    let line: Errand.Line, isBad: Bool
    var id: Int { line.id }
    var why: String { (isBad ? line.proof : line.yours) ?? "I don't know why" }

    static func all(_ lines: [Errand.Line]) -> [Need] {
        lines.filter { $0.state == .failed }.map { Need(line: $0, isBad: true) } + lines.filter(\.isYours).map { Need(line: $0, isBad: false) }
    }
}

/// Several things from one wish. A star for each on top, then only what needs you, then one row for each app. The same on the Mac and the iPhone.
package struct ListCard: View {
    @Environment(\.theme) private var theme
    @Environment(\.accessibilityReduceMotion) private var calm
    let lines: [Errand.Line]
    /// What it does just now, within the line that is going.
    let now: String?
    let isOver: Bool, isPhone: Bool
    /// With one, the rows scroll under the stars. With 0 there are only the stars: a question matters more now.
    let height: Double?
    /// The app's own picture, where there is one.
    let icon: (String) -> Image?
    let close: (() -> Void)?
    /// The apps you opened, to see each thing in them.
    @State private var open: Set<String> = []
    @State private var turns = 0

    package init(_ lines: [Errand.Line], now: String? = nil, isOver: Bool = false, isPhone: Bool = false, height: Double? = nil, icon: @escaping (String) -> Image? = { _ in nil }, close: (() -> Void)? = nil) {
        (self.lines, self.now, self.isOver, self.isPhone, self.height, self.icon, self.close) = (lines, now, isOver, isPhone, height, icon, close)
    }

    /// Everything in one app, in the order of the list.
    struct Group: Identifiable {
        let place: String
        var lines: [Errand.Line]
        var id: String { place }
        var done: Int { lines.count { $0.state == .done } }
        var going: Errand.Line? { lines.first { $0.state == .going } }
        var isWaiting: Bool { lines.allSatisfy { $0.state == .waiting || $0.state == .left } }
    }
    static func groups(_ lines: [Errand.Line]) -> [Group] {
        lines.reduce(into: []) { all, line in
            if let place = all.firstIndex(where: { $0.place == line.place }) { all[place].lines.append(line) } else { all.append(Group(place: line.place, lines: [line])) }
        }
    }

    private var spring: Animation? { calm ? nil : .spring(duration: 0.4, bounce: 0) }
    private var isGoing: Bool { lines.contains { $0.state == .going } }

    package var body: some View {
        let trail = Trail(lines) ?? Trail([Trail.Mark]())
        VStack(alignment: .leading, spacing: 0) {
            HStack(alignment: .firstTextBaseline, spacing: 8) {
                Text(Errand.count(lines)).font(isPhone ? .title3.weight(.semibold) : .system(size: 16, weight: .semibold)).monospacedDigit().contentTransition(.numericText(value: Double(trail.over)))
                Spacer(minLength: 0)
                if let close {
                    Button(action: close) { Image(systemName: "xmark").font(.system(size: 9.5, weight: .bold)).foregroundStyle(theme.quiet).frame(width: 22, height: 22).background(theme.hover, in: .circle).contentShape(.circle) }
                        .buttonStyle(.plain).accessibilityLabel("Close the list").help("Close the list")
                }
            }
            .padding(.horizontal, 18).padding(.top, isPhone ? 16 : 13)
            StarTrail(trail, light: theme.light, isLarge: true, isNight: theme.isNight, turns: turns)
                .frame(height: isPhone ? 58 : 46).padding(.horizontal, 8).padding(.vertical, 2)
            if height == 0 { Color.clear.frame(height: 8) } else if let height {
                ScrollView { rows }.scrollBounceBehavior(.basedOnSize).frame(maxHeight: height - 88).fixedSize(horizontal: false, vertical: true)
                    // Softly out at the edge, so you see that there is more.
                    .mask { VStack(spacing: 0) { Color.black; LinearGradient(colors: [.black, .black.opacity(0.1)], startPoint: .top, endPoint: .bottom).frame(height: 18) } }
            } else { rows }
        }
        .animation(spring, value: lines).animation(spring, value: open).animation(spring, value: isOver)
        .animation(calm ? nil : .easeInOut(duration: 0.7), value: turns)
        .task(id: isGoing) {
            while isGoing, !calm, !Task.isCancelled { try? await Task.sleep(for: .seconds(0.75)); turns += 1 }
        }
    }

    private var rows: some View {
        VStack(alignment: .leading, spacing: 0) {
            let needs = Need.all(lines).filter { $0.isBad || !isGoing }
            if !needs.isEmpty {
                VStack(spacing: 6) { ForEach(needs) { need($0) } }.padding(.horizontal, 10).padding(.top, 2).padding(.bottom, 8)
                    .transition(calm ? .opacity : .scale(scale: 0.96, anchor: .top).combined(with: .opacity))
            }
            let groups = Self.groups(lines)
            // The Mac has room for two beside each other, so all apps are in sight.
            if isPhone || groups.count < 4 { ForEach(groups) { row($0) } } else {
                HStack(alignment: .top, spacing: 0) {
                    ForEach(0..<2, id: \.self) { side in
                        VStack(alignment: .leading, spacing: 0) { ForEach(groups.enumerated().filter { $0.offset % 2 == side }.map(\.element)) { row($0) } }.frame(maxWidth: .infinity, alignment: .top)
                    }
                }
            }
        }
        .padding(.bottom, 8)
    }

    private func row(_ group: Group) -> some View {
        AppRow(group: group, now: group.going == nil ? nil : now, isOpen: open.contains(group.id), isPhone: isPhone, icon: icon(group.place)) { if open.remove(group.id) == nil { open.insert(group.id) } }
    }

    /// The one thing you should read.
    private func need(_ need: Need) -> some View {
        let tone = need.isBad ? theme.bad : theme.warn
        return HStack(alignment: .top, spacing: 11) {
            Image(systemName: need.isBad ? "exclamationmark" : "hand.tap.fill").font(.system(size: isPhone ? 12 : 10.5, weight: .bold)).foregroundStyle(tone).frame(width: isPhone ? 28 : 24, height: isPhone ? 28 : 24).background(tone.opacity(0.18), in: .circle)
            VStack(alignment: .leading, spacing: 1) {
                Text(need.line.title).font(isPhone ? .subheadline.weight(.semibold) : .system(size: 12.5, weight: .semibold)).foregroundStyle(theme.words)
                Text(need.why).font(isPhone ? .footnote : .system(size: 11.5)).foregroundStyle(theme.quiet)
            }
            .fixedSize(horizontal: false, vertical: true).frame(maxWidth: .infinity, minHeight: isPhone ? 28 : 24, alignment: .leading)
        }
        .padding(.horizontal, 10).padding(.vertical, isPhone ? 10 : 7)
        .background(tone.opacity(theme.isNight ? 0.11 : 0.1), in: .rect(cornerRadius: 14, style: .continuous))
        .accessibilityElement(children: .combine)
    }
}

/// One app: its picture, what happens there, and how far it is. A tap shows each thing.
private struct AppRow: View {
    @Environment(\.theme) private var theme
    let group: ListCard.Group, now: String?, isOpen: Bool, isPhone: Bool, icon: Image?, tap: () -> Void
    private var size: Double { isPhone ? 34 : 28 }

    /// While it works here, what it does. Before and after, the names of the things.
    private var about: String {
        if let going = group.going { return now.flatMap { $0 == going.words ? nil : $0 } ?? going.title }
        if group.place == "You", let said = group.lines.last(where: { $0.state == .done })?.proof { return said.replacing("You said ", with: "").capitalizedFirst }
        guard group.lines.count == 1, let one = group.lines.first else { return group.lines.map(\.title).joined(separator: " · ") }
        return [one.title, one.detail].compactMap(\.self).joined(separator: one.title.hasPrefix("To ") ? ": " : ", ")
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            Button(action: tap) {
                HStack(spacing: 12) {
                    AppTile(group.place, size: size, icon: icon).saturation(group.isWaiting ? 0.25 : 1).opacity(group.isWaiting ? 0.5 : 1)
                        .shadow(color: theme.glow.opacity(group.going == nil ? 0 : 0.55), radius: 9)
                    VStack(alignment: .leading, spacing: 1) {
                        Text(group.place).font(isPhone ? .subheadline.weight(.semibold) : .system(size: 12.5, weight: .semibold)).foregroundStyle(group.isWaiting ? theme.quiet : theme.words)
                        Text(about).font(isPhone ? .footnote : .system(size: 11.5)).foregroundStyle(group.going == nil ? (group.isWaiting ? theme.faint : theme.quiet) : theme.glow).lineLimit(1).contentTransition(.opacity)
                    }
                    .frame(maxWidth: .infinity, alignment: .leading)
                    mark
                }
                .padding(.horizontal, 18).padding(.vertical, isPhone ? 8 : 6).contentShape(.rect)
            }
            .buttonStyle(.plain)
            .accessibilityElement(children: .ignore).accessibilityLabel("\(group.place), \(about)").accessibilityValue("\(group.done) of \(group.lines.count) done").accessibilityAddTraits(.isButton).accessibilityHint(isOpen ? "Hides each thing" : "Shows each thing")
            if isOpen { VStack(alignment: .leading, spacing: isPhone ? 10 : 7) { ForEach(group.lines) { thing($0) } }.padding(.leading, 18 + size + 12).padding(.trailing, 18).padding(.top, 2).padding(.bottom, 10).transition(.opacity) }
        }
    }

    @ViewBuilder private var mark: some View {
        let isBad = group.lines.contains { $0.state == .failed }
        HStack(spacing: 5) {
            if group.lines.count > 1, !group.isWaiting, group.done < group.lines.count { Text("\(group.done)/\(group.lines.count)").font(isPhone ? .footnote.weight(.medium) : .system(size: 11.5, weight: .medium)).monospacedDigit().foregroundStyle(isBad ? theme.bad : theme.quiet).contentTransition(.numericText()) }
            if group.going == nil, group.done == group.lines.count {
                let isYours = group.lines.contains(where: \.isYours)
                Image(systemName: isYours ? "hand.tap.fill" : "checkmark").font(.system(size: isPhone ? 12 : 10.5, weight: .bold)).foregroundStyle(isYours ? theme.warn : theme.good).transition(.scale(scale: 0.5).combined(with: .opacity))
            }
        }
    }

    private func thing(_ line: Errand.Line) -> some View {
        HStack(alignment: .firstTextBaseline, spacing: 9) {
            Star().fill(line.isYours ? theme.warn : line.state == .done ? theme.glow : line.state == .failed ? theme.bad : theme.faint).frame(width: 8, height: 8).alignmentGuide(.firstTextBaseline) { $0[.bottom] }
            VStack(alignment: .leading, spacing: 1) {
                Text(line.title).font(isPhone ? .footnote.weight(.medium) : .system(size: 11.5, weight: .medium)).foregroundStyle(theme.words)
                if let detail = line.state == .left ? line.proof : line.detail { Text(detail).font(isPhone ? .caption : .system(size: 11)).foregroundStyle(theme.quiet) }
            }
            .fixedSize(horizontal: false, vertical: true)
        }
        .accessibilityElement(children: .combine)
    }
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
