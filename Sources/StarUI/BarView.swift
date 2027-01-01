import SwiftUI

/// What the glass is made of.
public enum BarGlass: Sendable {
    /// The Mac's own glass.
    case real
    /// For pictures and videos, which can't show the Mac's glass: a blurred picture of what is behind.
    case drawn
    /// The Mac's Reduce Transparency.
    case solid
}

/// Friday's bar: a star that lights the glass around it.
public struct BarView<Behind: View>: View {
    let model: BarModel
    let glass: BarGlass
    let onStop: () -> Void
    let onAnswer: (Bool) -> Void
    let onChoose: (String) -> Void
    let behind: Behind

    /// Bigger than the bar, so that its light and shadow aren't cut off.
    public static var space: CGSize { CGSize(width: 520, height: 230) }
    /// From the bar's bottom edge to the bottom of the space.
    public static var below: Double { 44 }

    public init(
        _ model: BarModel, glass: BarGlass = .real, onStop: @escaping () -> Void = {},
        onAnswer: @escaping (Bool) -> Void = { _ in }, onChoose: @escaping (String) -> Void = { _ in }, @ViewBuilder behind: () -> Behind = { EmptyView() }
    ) {
        self.model = model
        self.glass = glass
        self.onStop = onStop
        self.onAnswer = onAnswer
        self.onChoose = onChoose
        self.behind = behind()
    }

    private var bar: CGRect {
        let space = Self.space
        // The glass opens from the star, and closes into it.
        let scale = 0.82 + 0.18 * model.glass.value
        let w = model.width.value * scale, h = model.height.value * scale
        return CGRect(x: (space.width - w) / 2, y: space.height - Self.below - model.height.value / 2 - h / 2, width: w, height: h)
    }

    private var center: CGPoint {
        CGPoint(x: bar.minX + model.starX.value * bar.width / model.width.value,
                y: bar.minY + model.starY.value * bar.height / model.height.value)
    }

    private var radius: Double { min(bar.height / 2, 19 + 5 * model.card.value) }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: radius, style: .circular)
        ZStack {
            shadow
            surface(shape)
                .frame(width: bar.width, height: bar.height)
                .position(x: bar.midX, y: bar.midY)
                .opacity(model.glass.value)
            LightOnGlass(model: model, bar: bar, center: center, radius: radius)
            StarLight(model: model, center: center)
            ForEach(model.lines) { line in words(line) }
            if model.note.value > 0.01 { note }
            if model.stars.value > 0.01, let trail = model.trail { stars(trail) }
            if model.stop.value > 0.01 { stopButton }
            if model.card.value > 0.01, let ask = model.asked, let plan = model.plan { question(ask, plan) }
        }
        .frame(width: Self.space.width, height: Self.space.height)
        .environment(\.colorScheme, .dark)
        .accessibilityElement(children: .contain)
        .accessibilityLabel("Friday")
    }

    // MARK: The glass

    /// Around the bar only: under the glass it would make the glass muddy.
    private var shadow: some View {
        Canvas { all, _ in
            var soft = all
            soft.addFilter(.blur(radius: 13))
            soft.fill(Path(roundedRect: bar.offsetBy(dx: 0, dy: 7), cornerRadius: radius), with: .color(.black.opacity(0.34 * model.glass.value)))
            all.blendMode = .destinationOut
            all.fill(Path(roundedRect: bar, cornerRadius: radius), with: .color(.black))
        }
        .allowsHitTesting(false)
    }

    private static var night: Color { Color(.sRGB, red: 0.035, green: 0.05, blue: 0.085) }

    @ViewBuilder private func surface(_ shape: RoundedRectangle) -> some View {
        switch glass {
        case .real:
            if #available(macOS 26, iOS 26, *) {
                Color.clear
                    .glassEffect(.regular.tint(Self.night.opacity(0.55)), in: shape)
                    .overlay(shape.fill(Self.night.opacity(0.5)))
            } else {
                shape.fill(.ultraThinMaterial).overlay(shape.fill(Self.night.opacity(0.62)))
            }
        case .drawn:
            ZStack {
                behind
                Self.night.opacity(0.7)
            }
            .frame(width: bar.width, height: bar.height)
            .clipShape(shape)
        case .solid:
            shape.fill(Self.night).overlay(shape.strokeBorder(.white.opacity(0.4), lineWidth: 1))
        }
    }

    // MARK: The words

    private func words(_ line: BarModel.Line) -> some View {
        // It comes from below and leaves upwards, a little faster.
        let come = model.calm ? min(1, line.age / 0.15) : ease(line.age / 0.26)
        let go = line.gone.map { ease($0 / 0.18) } ?? 0
        let move = model.calm ? 0 : (1 - come) * 7 - go * 7
        let tile = line.place == nil ? 0 : BarModel.tileRoom
        let start = bar.minX + (model.card.value * 4 + BarModel.words)
        let more = Double(line.rows - 1) * AskPlan.titleLine
        let room = line.isPage ? BarModel.pageRoom : line.rows > 1 ? line.wide : min(model.state.isAsking ? AskPlan.widest : model.room, BarModel.measure(line.words)) + 2 + tile
        let high = line.isPage ? BarModel.pageHeight(line.words) - 20 : 20 + more
        return HStack(alignment: line.rows > 1 ? .top : .center, spacing: BarModel.tileRoom - BarModel.tile) {
            if let place = line.place { AppTile(place, size: BarModel.tile, icon: model.icon(place)) }
            Text(lit(line))
            .font(.system(size: BarModel.textSize, weight: .medium))
            .lineLimit(line.isPage ? BarModel.mostLines : line.rows)
            .truncationMode(line.isYours && !line.isPage ? .head : .tail)
        }
            .frame(width: room, height: high, alignment: line.isPage ? .topLeading : .leading)
            .blur(radius: model.calm ? 0 : ((1 - come) + go) * 4)
            .opacity(come * (1 - go) * model.glass.value)
            .position(x: start + room / 2, y: (line.isPage ? bar.minY + 10 + high / 2 : center.y - model.lift.value + more / 2) + move)
            // The bar uncovers the words as it opens.
            .mask(LinearGradient(colors: [.black, .black.opacity(0)], startPoint: .leading, endPoint: .trailing)
                .frame(width: 14).position(x: bar.maxX - 9 - model.stop.value * 18, y: bar.midY)
                .frame(width: Self.space.width, height: Self.space.height)
                .background(alignment: .leading) { Color.black.frame(width: max(0, bar.maxX - 16 - model.stop.value * 18)) })
            .mask(Rectangle().frame(width: bar.width, height: bar.height).position(x: bar.midX, y: bar.midY))
            .accessibilityHidden(line.gone != nil)
    }

    /// One star for each thing, at the right end.
    private func stars(_ trail: Trail) -> some View {
        let wide = model.starsWidth, there = max(0, model.stars.value * 1.6 - 0.6)
        return StarTrail(trail, light: model.light, turns: model.calm ? 0 : Int(model.time / 0.75))
            .animation(model.calm ? nil : .spring(duration: 0.5, bounce: 0), value: trail)
            .animation(model.calm ? nil : .easeInOut(duration: 0.7), value: Int(model.time / 0.75))
            .frame(width: wide, height: 20)
            .opacity(there * model.glass.value)
            .position(x: bar.maxX - 12 - model.stop.value * 17 - wide / 2, y: center.y)
            .allowsHitTesting(false)
    }

    /// Under a question: it is your turn now.
    private var note: some View {
        Text("I'm listening")
            .font(.system(size: 11.5, weight: .medium))
            .foregroundStyle(model.light.color(0.95))
            .fixedSize()
            .frame(width: 90, height: 14, alignment: .leading)
            .opacity(max(0, model.note.value * 1.6 - 0.6) * model.glass.value)
            .position(x: bar.minX + BarModel.words + 45, y: bar.maxY - 16)
            .mask(RoundedRectangle(cornerRadius: radius, style: .circular)
                .frame(width: bar.width, height: bar.height).position(x: bar.midX, y: bar.midY))
    }

    /// New words fade in one by one. While Friday thinks, the star's light passes over them.
    private func lit(_ line: BarModel.Line) -> AttributedString {
        var text = AttributedString()
        let thinking = model.state.kind == 2 && line.gone == nil && !model.calm
        let letters = Double(max(1, line.words.count))
        let sweep = (model.age.truncatingRemainder(dividingBy: BarModel.sweep) / BarModel.sweep) * (letters + 16) - 8
        let settle = min(1, model.age / 0.3)
        var at = 0.0
        for (i, word) in line.words.split(separator: " ", omittingEmptySubsequences: false).enumerated() {
            let heard = i < line.heard.count ? line.heard[i] : 0
            let shown = heard == 0 ? 1 : ease((line.age - heard) / 0.22)
            for letter in (i == 0 ? "" : " ") + word {
                var one = AttributedString(String(letter))
                let near = exp(-pow((at - sweep) / 4.5, 2))
                let base = thinking ? 0.96 - settle * 0.38 * (1 - near) : 0.96
                one.foregroundColor = .white.opacity(base * shown)
                text += one
                at += 1
            }
        }
        return text
    }

    private func ease(_ x: Double) -> Double { 1 - pow(1 - min(1, max(0, x)), 4) }

    // MARK: The buttons

    private var stopButton: some View {
        Button(action: onStop) {
            RoundedRectangle(cornerRadius: 2.5, style: .continuous)
                .fill(.white.opacity(0.85))
                .frame(width: 7, height: 7)
                .frame(width: 20, height: 20)
                .background(Circle().fill(.white.opacity(model.pointed ? 0.2 : 0.1)))
                .contentShape(Circle().inset(by: -6))
        }
        .buttonStyle(Pressed())
        .opacity(model.stop.value * model.glass.value)
        .position(x: bar.maxX - 15, y: center.y)
        .accessibilityLabel("Stop")
    }

    /// Under the title: what your yes is for, and what you can say. Then the buttons.
    private func question(_ ask: Ask, _ plan: AskPlan) -> some View {
        let show = model.card.value * model.glass.value, there = max(0, show * 1.6 - 0.6)
        let left = bar.minX + AskPlan.start, top = center.y - model.lift.value + 10 + plan.titleMore
        let high = plan.texts.reduce(0) { $0 + $1.height + 1.5 }, wide = AskPlan.controls(ask)
        return ZStack {
            VStack(alignment: .leading, spacing: 1.5) {
                ForEach(Array(plan.texts.enumerated()), id: \.offset) { _, text in
                    Text(text.words).font(.system(size: AskPlan.small, weight: text.isHint ? .medium : .regular))
                        .foregroundStyle(text.isHint ? AnyShapeStyle(Light.amber.color(0.92)) : AnyShapeStyle(.white.opacity(0.74)))
                        .lineLimit(AskPlan.mostLines).frame(width: plan.textWidth + 2, height: text.height, alignment: .topLeading)
                }
            }
            .position(x: left + (plan.textWidth + 2) / 2, y: top + high / 2)
            .allowsHitTesting(false)
            if let hint = plan.hint {
                Text(hint).font(.system(size: AskPlan.small, weight: .medium)).foregroundStyle(Light.amber.color(0.92)).fixedSize()
                    .frame(width: plan.textWidth, alignment: .leading)
                    .position(x: left + plan.textWidth / 2, y: bar.maxY - AskPlan.end - AskPlan.button / 2)
                    .allowsHitTesting(false)
            }
            AskButtons(ask: ask, light: model.light, voice: model.voice, time: model.time, left: max(0, 1 - model.askAge / Ask.moment), held: model.yesHeld, calm: model.calm, onAnswer: onAnswer, onChoose: onChoose)
                .frame(width: wide, height: AskPlan.button, alignment: .trailing)
                .position(x: bar.maxX - AskPlan.end - wide / 2, y: plan.isRow ? bar.midY : bar.maxY - AskPlan.end - AskPlan.button / 2)
        }
        .opacity(there)
        .blur(radius: model.calm ? 0 : (1 - show) * 6)
        .mask(RoundedRectangle(cornerRadius: radius, style: .circular).frame(width: bar.width, height: bar.height).position(x: bar.midX, y: bar.midY))
        .allowsHitTesting(model.state.isAsking)
    }
}

/// Answers a press at once.
struct Pressed: ButtonStyle {
    var held = false

    func makeBody(configuration: Configuration) -> some View {
        let down = configuration.isPressed || held
        configuration.label
            .scaleEffect(down ? 0.97 : 1)
            .opacity(down ? 0.8 : 1)
            .animation(.easeOut(duration: 0.12), value: down)
    }
}

/// The star's light on the glass and on its edge.
struct LightOnGlass: View {
    let model: BarModel
    let bar: CGRect
    let center: CGPoint
    let radius: Double

    var body: some View {
        Canvas { all, _ in
            let light = model.light, e = model.energy.value, there = model.glass.value
            let shape = RoundedRectangle(cornerRadius: radius, style: .circular)
            all.opacity = there
            var inside = all
            inside.clip(to: shape.path(in: bar))
            inside.blendMode = .plusLighter
            let reach = 34 + 48 * e
            inside.fill(Path(CGRect(x: center.x - reach, y: center.y - reach, width: reach * 2, height: reach * 2)), with: .radialGradient(
                Gradient(stops: [.init(color: light.color(0.40), location: 0), .init(color: light.color(0.13), location: 0.45), .init(color: light.color(0), location: 1)]),
                center: center, startRadius: 0, endRadius: reach))

            // The edge catches the light, most of all near the star.
            let rim = shape.inset(by: 0.5).path(in: bar)
            all.stroke(rim, with: .linearGradient(
                Gradient(colors: [.white.opacity(0.30), .white.opacity(0.06), .white.opacity(0.13)]),
                startPoint: CGPoint(x: bar.midX, y: bar.minY), endPoint: CGPoint(x: bar.midX, y: bar.maxY)), lineWidth: 1)
            all.blendMode = .plusLighter
            all.stroke(rim, with: .radialGradient(
                Gradient(colors: [light.color(0.95), light.color(0.25), light.color(0)]),
                center: center, startRadius: 9, endRadius: 30 + 52 * e), lineWidth: 1)
            if model.edge.value > 0.01, model.proven.value > 0.001 { proven(all, light) }
        }
        .allowsHitTesting(false)
        .accessibilityHidden(true)
    }

    /// The edge lights up as steps are proven. It starts at the star's side and goes around.
    private func proven(_ all: GraphicsContext, _ light: Light) {
        let b = bar.insetBy(dx: 0.75, dy: 0.75), r = min(radius, b.height / 2)
        var path = Path()
        path.move(to: CGPoint(x: b.minX, y: b.midY))
        path.addArc(tangent1End: CGPoint(x: b.minX, y: b.minY), tangent2End: CGPoint(x: b.midX, y: b.minY), radius: r)
        path.addArc(tangent1End: CGPoint(x: b.maxX, y: b.minY), tangent2End: CGPoint(x: b.maxX, y: b.midY), radius: r)
        path.addArc(tangent1End: CGPoint(x: b.maxX, y: b.maxY), tangent2End: CGPoint(x: b.midX, y: b.maxY), radius: r)
        path.addArc(tangent1End: CGPoint(x: b.minX, y: b.maxY), tangent2End: CGPoint(x: b.minX, y: b.midY), radius: r)
        path.closeSubpath()
        let lit = path.trimmedPath(from: 0, to: min(1, model.proven.value))
        var glow = all
        glow.addFilter(.blur(radius: 3))
        glow.stroke(lit, with: .color(light.color(0.8 * model.edge.value)), style: StrokeStyle(lineWidth: 3, lineCap: .round))
        all.stroke(lit, with: .color(light.color(model.edge.value)), style: StrokeStyle(lineWidth: 1.5, lineCap: .round))
    }
}
