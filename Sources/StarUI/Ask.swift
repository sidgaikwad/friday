import CoreText
import Foundation
import SwiftUI

/// A question that one press or one word answers.
public struct Ask: Codable, Hashable, Sendable {
    /// What Friday's ears do meanwhile.
    public enum Ears: String, Codable, Sendable {
        case off, open
        /// It heard a yes, but not in your voice.
        case notYou
        /// Your voice can't answer this one.
        case byHand
        /// It heard your yes. For a moment you can still say "stop".
        case soon
    }

    public var title: String
    /// The message that would be sent, or what exactly would happen. A very long one ends in dots here; Friday's window shows all of it.
    public var message: String
    /// The word on the button. "Yes" is a tick.
    public var yes: String
    public var sends: Bool
    /// The answers to pick from, instead of a yes.
    public var choices: [String]
    /// The app it is about.
    public var place: String?
    public var ears: Ears
    /// Only your voice counts. One short word is too little to know it by.
    public var onlyYou: Bool

    public init(_ title: String, message: String = "", yes: String = "Yes", sends: Bool = false, choices: [String] = [], place: String? = nil, ears: Ears = .off, onlyYou: Bool = false) {
        (self.title, self.message, self.yes, self.sends, self.choices, self.place, self.ears, self.onlyYou) = (title, message, yes, sends, choices, place, ears, onlyYou)
    }

    /// How long "stop" still counts.
    public static let moment = 2.0

    /// What to say, or why nothing can be said.
    public var hint: String? {
        let word = sends ? "send" : yes.lowercased()
        return switch ears {
        case .off: nil
        case .open: !choices.isEmpty ? "Say it, or pick one" : onlyYou && sends ? "Say \u{201C}yes, send it\u{201D} or \u{201C}no\u{201D}" : "Say \u{201C}\(word)\u{201D} or \u{201C}no\u{201D}"
        case .notYou: sends ? "Was that you? Say \u{201C}yes, send it\u{201D}" : "Was that you? Say it again, or press"
        case .byHand: "Your voice can't do this one"
        case .soon: "Say \u{201C}stop\u{201D} if you changed your mind"
        }
    }
    /// The words at the top.
    public var line: String { ears == .soon ? "Sending" : title }
    /// A tick says "Yes" in less room.
    var isTick: Bool { yes == "Yes" }
    var sign: String? { ears == .byHand ? "hand.tap.fill" : sends ? "paperplane.fill" : isTick ? "checkmark" : nil }
}

/// Where everything in the question's pill goes. The buttons stand beside the words, or below them if there is much to read.
@MainActor struct AskPlan {
    static let widest = 400.0, start = 38.0, button = 28.0, gap = 6.0, end = 9.0, bars = 19.0
    static let small = 11.5, line = 14.5, mostLines = 8, titleLine = 16.0, highest = 200.0
    /// The message is quiet, and what you can do is lit.
    var texts: [(words: String, isHint: Bool, height: Double)] = []
    var width = 0.0, height = 0.0, starY = 0.0
    /// How far the title stands above the star.
    var lift = 0.0
    /// A long question takes more than one line.
    var titleLines = 1
    var titleMore: Double { Double(titleLines - 1) * Self.titleLine }
    var textWidth = 0.0
    var isRow = true
    /// What you can say stands beside the buttons, if those are below the words.
    var hint: String?

    init(_ ask: Ask, widest: Double = widest) {
        let tile = ask.place == nil ? 0 : BarModel.tileRoom
        let controls = Self.controls(ask), title = BarModel.measure(ask.line) + tile
        let below = [ask.ears == .soon ? "" : ask.message, ask.hint ?? ""]
        func lines(_ width: Double) -> [(String, Bool, Double)] {
            zip(below, [false, true]).filter { !$0.0.isEmpty }.map { ($0.0, $0.1, min(BarModel.high($0.0, size: Self.small, width: width), Double(Self.mostLines) * Self.line)) }
        }
        let beside = widest - Self.start - controls - Self.end - 12
        let wish = max(title, below.map { BarModel.measure($0, size: Self.small) }.max() ?? 0)
        let row = lines(min(beside, wish))
        isRow = title <= beside && row.allSatisfy { $0.2 <= Self.line * 2.2 }
        textWidth = isRow ? min(beside, wish) : min(widest - Self.start - 16, max(wish, controls))
        texts = isRow ? row : lines(textWidth)
        if !isRow, let words = ask.hint, BarModel.measure(words, size: Self.small) <= textWidth + 16 - controls - Self.end - 8 {
            hint = words
            texts.removeLast()
        }
        let high = 16 + texts.reduce(0) { $0 + $1.height + 1.5 }
        if isRow {
            width = Self.start + textWidth + 12 + controls + Self.end
            height = max(44, high + 16)
            starY = height / 2
            lift = (high - 16) / 2
        } else {
            // Three long answers need more room than the words.
            width = max(Self.start + textWidth + 16, controls + 2 * Self.end)
            height = 13 + high + 9 + Self.button + Self.end
            starY = 21
            if title > textWidth {
                let wanted = Int(BarModel.high(ask.line, size: BarModel.textSize, width: textWidth - tile) / Self.line)
                titleLines = max(1, min(wanted, 1 + Int((Self.highest - height) / Self.titleLine)))
                height += titleMore
            }
        }
    }

    static func controls(_ ask: Ask) -> Double {
        let ears = ask.ears == .open || ask.ears == .notYou ? bars + 8 : 0
        if ask.ears == .soon { return button }
        if !ask.choices.isEmpty { return ears + ask.choices.map(chip).reduce(0) { $0 + $1 + gap } + button }
        return ears + button + gap + yes(ask)
    }
    static func chip(_ words: String) -> Double { BarModel.measure(words, size: 12) + 22 }
    static func yes(_ ask: Ask) -> Double { ask.isTick && ask.ears != .byHand ? button : BarModel.measure(ask.yes, size: 12) + 24 + (ask.sign == nil ? 0 : 18) }
}

/// The buttons of a question, and a voice while it listens.
struct AskButtons: View {
    let ask: Ask, light: Light, voice: Double, time: Double
    /// 1: the moment for "stop" has just begun. 0: over.
    let left: Double
    var held = false, calm = false
    let onAnswer: (Bool) -> Void, onChoose: (String) -> Void

    var body: some View {
        HStack(spacing: AskPlan.gap) {
            if ask.ears == .open || ask.ears == .notYou { bars.frame(width: AskPlan.bars).padding(.trailing, 2) }
            ForEach(ask.ears == .soon ? [] : ask.choices, id: \.self) { words in
                Button { onChoose(words) } label: {
                    Text(words).font(.system(size: 12, weight: .semibold)).foregroundStyle(.white.opacity(0.95)).fixedSize()
                        .frame(width: AskPlan.chip(words), height: AskPlan.button).background(.white.opacity(0.14), in: .capsule).contentShape(.capsule)
                }
                .buttonStyle(Pressed())
            }
            Button { onAnswer(false) } label: {
                Image(systemName: "xmark").font(.system(size: 10.5, weight: .bold)).foregroundStyle(.white.opacity(0.9))
                    .frame(width: AskPlan.button, height: AskPlan.button).background(.white.opacity(0.13), in: .circle)
                    .overlay { if ask.ears == .soon { Circle().inset(by: 1).trim(from: 0, to: left).stroke(light.color(1), style: StrokeStyle(lineWidth: 2, lineCap: .round)).rotationEffect(.degrees(-90)) } }
                    .contentShape(.circle.inset(by: -4))
            }
            .buttonStyle(Pressed()).accessibilityLabel(ask.ears == .soon ? "Stop" : "No")
            if ask.choices.isEmpty, ask.ears != .soon {
                Button { onAnswer(true) } label: {
                    HStack(spacing: 5) {
                        if let sign = ask.sign { Image(systemName: sign).font(.system(size: 11, weight: .bold)) }
                        if !ask.isTick || ask.ears == .byHand { Text(ask.yes).font(.system(size: 12, weight: .semibold)).fixedSize() }
                    }
                    .foregroundStyle(GlancePill.night).frame(width: AskPlan.yes(ask), height: AskPlan.button).background(Light.amber.color(1), in: .capsule).contentShape(.capsule)
                }
                .buttonStyle(Pressed(held: held)).accessibilityLabel(ask.yes)
            }
        }
    }

    /// It hears you: they follow your voice.
    private var bars: some View {
        HStack(spacing: 2) {
            ForEach(0..<5, id: \.self) { place in
                let wave = calm ? 0.5 : 0.5 + 0.5 * sin(time * 5 + Double(place) * 1.25)
                Capsule().fill(light.color(0.95)).frame(width: 2.2, height: 4 + wave * (3 + 9 * min(1, voice)))
            }
        }
        .frame(height: 18).accessibilityLabel("Listening")
    }
}

// MARK: Outside of Friday

/// The question on the Lock Screen and in the Dynamic Island. The whole message is there, or no question at all.
public struct GlanceAsk: View {
    let ask: Ask
    public init(_ ask: Ask) { self.ask = ask }

    public var body: some View {
        VStack(alignment: .leading, spacing: 1.5) {
            HStack(spacing: 6) {
                if let place = ask.place { AppTile(place, size: 18) }
                Text(ask.line).font(.callout.weight(.semibold)).foregroundStyle(.white.opacity(0.97)).lineLimit(1)
            }
            if ask.ears != .soon, !ask.message.isEmpty { Text(ask.message).font(.footnote).foregroundStyle(.white.opacity(0.78)).lineLimit(4) }
            if let hint = ask.hint { Text(hint).font(.footnote.weight(.medium)).foregroundStyle(Light.amber.color(0.95)).lineLimit(1) }
        }
        .minimumScaleFactor(0.8)
    }
}

/// ✕ or yes, round, for a thumb. What it does is up to whoever shows it.
public struct GlanceAnswer: View {
    let ask: Ask, isYes: Bool
    public init(_ ask: Ask, isYes: Bool) { (self.ask, self.isYes) = (ask, isYes) }

    public var body: some View {
        Image(systemName: isYes ? ask.sign ?? "checkmark" : "xmark").font(.system(size: isYes ? 15 : 14, weight: .bold))
            .foregroundStyle(isYes ? AnyShapeStyle(GlancePill.night) : AnyShapeStyle(.white.opacity(0.92)))
            .frame(width: 38, height: 38).background(isYes ? AnyShapeStyle(Light.amber.color(1)) : AnyShapeStyle(.white.opacity(0.16)), in: .circle)
            .contentShape(.circle.inset(by: -4)).accessibilityLabel(isYes ? ask.yes : ask.ears == .soon ? "Stop" : "No")
    }
}
