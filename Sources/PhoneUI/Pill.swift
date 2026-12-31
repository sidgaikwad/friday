import StarUI
import SwiftUI

/// The Mac's pill, a little bigger for a finger. It moves by itself; the phone only says what is going on.
struct PhonePill: View {
    let state: BarState, trail: Trail?, light: Light, voice: Double, onStop: () -> Void
    /// Pushed up, like any note.
    var onAway: () -> Void = {}
    /// How far your finger has pushed it.
    @State private var push = 0.0
    @Environment(\.accessibilityReduceMotion) private var calm
    @Environment(\.accessibilityReduceTransparency) private var solid
    @State private var model = BarModel()
    @State private var last: Date?
    @State private var isMoving = false
    private static let scale = 1.25

    var body: some View {
        let space = BarView<EmptyView>.space
        // The middle of the pill, seen from the top of its space.
        let middle = space.height - BarView<EmptyView>.below - 15
        TimelineView(.animation(paused: !isMoving)) { time in
            BarView<EmptyView>(model, glass: solid ? .solid : .real, onStop: onStop)
                .onChange(of: time.date) { _, now in
                    model.step(min(0.05, max(0, now.timeIntervalSince(last ?? now))))
                    last = now
                    if model.isGone { (isMoving, last) = (false, nil) }
                }
        }
        .scaleEffect(Self.scale, anchor: UnitPoint(x: 0.5, y: middle / space.height))
        .offset(y: push)
        .opacity(1 + push / 160)
        .simultaneousGesture(DragGesture(minimumDistance: 8, coordinateSpace: .global)
            // Down it gives way only a little: it doesn't go there.
            .onChanged { push = $0.translation.height < 0 ? $0.translation.height : $0.translation.height * 0.15 }
            .onEnded { drag in
                let isAway = drag.translation.height < -28 || drag.predictedEndTranslation.height < -90
                withAnimation(calm ? nil : .spring(duration: 0.3, bounce: 0)) { push = isAway ? -160 : 0 } completion: { if isAway { push = 0 } }
                if isAway { onAway() }
            })
        .offset(y: space.height / 2 - middle)
        // Its light may reach further than its place.
        .frame(width: 0, height: 0)
        .allowsHitTesting(state != .hidden)
        .accessibilityHidden(state == .hidden)
        .accessibilityAction(named: "Put away") { onAway() }
        .onChange(of: state, initial: true) { show() }
        .onChange(of: trail) { show() }
        .onChange(of: voice) { model.voice = voice }
        .background { GeometryReader { _ in Color.clear }.containerRelativeFrame(.horizontal).onGeometryChange(for: Double.self) { $0.size.width } action: { model.longest = min(300, max(120, ($0 - 28) / Self.scale - 66)) } }
    }

    private func show() {
        guard state != model.state || trail != model.trail else { return }
        // Its stars are right below, in the card.
        (model.usual, model.calm, model.showsStars) = (light, calm, false)
        model.show(state, trail: trail)
        isMoving = true
    }
}

/// An answer that comes in word by word, as in the pill. The words have their place from the start, so nothing jumps.
struct Arriving: View {
    let words: String, isNew: Bool
    @Environment(\.accessibilityReduceMotion) private var calm
    @State private var shown = 0.0
    @State private var isThere = false
    init(_ words: String, isNew: Bool) { (self.words, self.isNew) = (words, isNew) }

    var body: some View {
        // Text that can be selected isn't drawn by us, so that comes at the end.
        if isThere || !isNew || calm { Text(words).textSelection(.enabled) } else {
            // A long answer mustn't make you wait.
            Text(words).textRenderer(WordByWord(shown: shown)).task {
                // In its own moment, or the page's movement would take it over.
                try? await Task.sleep(for: .milliseconds(30))
                withAnimation(.linear(duration: min(1.6, 0.35 + Double(words.count) * 0.012))) { shown = 1 } completion: { isThere = true }
            }
        }
    }
}

private struct WordByWord: TextRenderer {
    var shown: Double
    var animatableData: Double { get { shown } set { shown = newValue } }

    func draw(layout: Text.Layout, in context: inout GraphicsContext) {
        let letters = layout.flatMap { $0.flatMap { Array($0) } }
        let soft = 14.0, front = shown * (Double(letters.count) + soft)
        for (place, letter) in letters.enumerated() {
            let part = min(1, max(0, (front - Double(place)) / soft)), come = 1 - pow(1 - part, 3)
            guard come > 0 else { return }
            var one = context
            one.opacity = come
            if come < 1 { one.translateBy(x: 0, y: (1 - come) * 6); one.addFilter(.blur(radius: (1 - come) * 3)) }
            one.draw(letter)
        }
    }
}
