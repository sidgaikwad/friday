import CoreText
import Foundation
import SwiftUI

/// What the bar is showing.
public enum BarState: Equatable, Sendable {
    /// At rest there is nothing on the screen.
    case hidden
    /// The words heard so far; none yet at first.
    case listening(String)
    /// The words stay while a plan is made.
    case thinking(String)
    /// One step, and how many are proven so far.
    case working(String, proven: Int, of: Int)
    /// Waits for a yes, or for one of a few answers. No answer means no.
    case asking(Ask)
    /// A question that wants words. It is asked out loud, and then it listens: there is nothing to press.
    case needing(String, isListening: Bool)
    case done(String)
    case stopped(String)

    var words: String {
        switch self {
        case .hidden: ""
        case .listening(let words), .thinking(let words), .working(let words, _, _), .needing(let words, _), .done(let words), .stopped(let words): words
        case .asking(let ask): ask.line
        }
    }

    var kind: Int {
        switch self {
        case .hidden: 0
        case .listening: 1
        case .thinking: 2
        case .working: 3
        case .asking: 4
        case .done: 5
        case .stopped: 6
        case .needing: 7
        }
    }

    /// There is something to stop.
    var canStop: Bool { kind == 2 || kind == 3 || kind == 7 }
    var isAsking: Bool { kind == 4 }
}

/// Everything the bar needs to draw one moment. It moves only in `step`, so a
/// screen and a video show exactly the same thing.
@MainActor @Observable
public final class BarModel {
    public private(set) var state = BarState.hidden
    /// How loud the voice is, 0 to 1.
    public var voice = 0.0
    /// The pointer is on the bar.
    public var pointed = false
    /// The Mac's Reduce Motion: things fade, but don't move.
    public var calm = false
    /// For a video: the yes button is held down.
    public var yesHeld = false

    /// One line of words, coming or going.
    struct Line: Equatable, Identifiable {
        let id: Int
        var words: String
        var age = 0.0
        /// When each word was heard.
        var heard: [Double]
        /// Seconds since it began to leave.
        var gone: Double?
        var isPage = false
        /// Your own words: the newest ones matter. Of Friday's words, the first ones do.
        var isYours = false
        /// The app it is about, shown as a picture in front of the words.
        var place: String?
        /// A question that needs more than one line, and how wide those are.
        var rows = 1, wide = 0.0
    }

    private(set) var lines: [Line] = []
    private(set) var width = Glide(BarModel.dot)
    private(set) var height = Glide(BarModel.dot)
    private(set) var starX = Glide(BarModel.dot / 2)
    private(set) var starY = Glide(BarModel.dot / 2)
    /// 0: no star. 1: all there.
    private(set) var star = Glide(0, response: 0.26)
    /// 0: no glass. 1: all there.
    private(set) var glass = Glide(0, response: 0.3)
    private(set) var card = Glide(0, response: 0.3)
    /// How far a question's title stands above the star.
    private(set) var lift = Glide(0, response: 0.3)
    /// "I'm listening", under a question.
    private(set) var note = Glide(0, response: 0.3)
    private(set) var energy = Glide(0.3, response: 0.3)
    /// 1: the star has the bar to itself.
    private(set) var alone = Glide(0, response: 0.3)
    private(set) var proven = Glide(0, response: 0.5)
    private(set) var edge = Glide(0, response: 0.4)
    private(set) var turn = Glide(0, response: 0.55)
    private(set) var stop = Glide(0, response: 0.3)
    private(set) var red = Glide(Light.ice.r)
    private(set) var green = Glide(Light.ice.g)
    private(set) var blue = Glide(Light.ice.b)
    private(set) var time = 0.0
    /// How far the sparks have flown. They fly faster with a louder voice.
    private(set) var flown = 0.0

    /// Seconds in this kind of state.
    private(set) var age = 0.0
    /// The last question, so that it can fade out, and the seconds since its ears changed.
    private(set) var asked: Ask?
    private(set) var askAge = 0.0
    private(set) var plan: AskPlan?
    private var count = 0

    /// The star's colour while it listens and works. A question, an end and a stop keep their own.
    public var usual = Light.ice

    /// The longest line of words. A phone is narrower than a Mac.
    public var longest = 300.0

    /// Several things from one wish: where it is, and a star for each. Where they are listed below anyway, only the app is shown.
    public private(set) var trail: Trail?
    public var showsStars = true
    /// The app's own picture, where there is one.
    @ObservationIgnored public var icon: (String) -> Image? = { _ in nil }
    /// 0: no stars. 1: all there.
    private(set) var stars = Glide(0, response: 0.35)
    static let tile = 17.0, tileRoom = 23.0
    var starsWidth: Double { trail.map { Trail.width($0.marks.count) } ?? 0 }
    private var starsRoom: Double { hasStars ? starsWidth + 8 : 0 }
    private var hasStars: Bool { showsStars && trail != nil && (state.kind == 3 || state.kind == 5 && !isPage) }
    /// The app's name is a picture there, so the words begin after it.
    private var place: String? {
        if case .asking(let ask) = state { return ask.place }
        return if state.kind == 3, let place = trail?.place, state.words.hasPrefix(place + ": ") { place } else { nil }
    }
    private var shown: String { state.isAsking ? state.words : place.map { String(state.words.dropFirst($0.count + 2)) } ?? state.words }
    /// How long the words may be beside the picture and the stars.
    var room: Double { longest - (place == nil ? 0 : Self.tileRoom) - (hasStars ? max(0, starsRoom - 40) : 0) }

    public init() {}

    // Small enough to forget: about as big as the Mac's own menu bar.
    static let low = 30.0, dot = 22.0, words = 34.0
    public static let textSize = 12.5
    static let quiet = 74.0
    /// An answer that doesn't fit on one line gets a small page.
    static let pageWidth = 316.0, mostLines = 9
    static var pageRoom: Double { pageWidth - words - 14 }
    /// How long the light takes to pass over the words, and to come back.
    static let sweep = 1.5
    public static let doneFor = 1.6

    var light: Light { Light(r: red.value, g: green.value, b: blue.value) }
    /// An end with more to say than one line holds, or a question with a line below it.
    var isPage: Bool { state.kind == 7 || state.kind >= 5 && (state.words.contains(where: \.isNewline) || Self.measure(state.words) > longest) }
    /// Your turn to speak.
    var isYourTurn: Bool { if case .needing(_, true) = state { true } else { false } }
    static let noteHeight = 17.0
    /// Nothing is left to draw.
    public var isGone: Bool { state == .hidden && star.value < 0.01 && glass.value < 0.01 }
    public var size: (width: Double, height: Double) { (width.value, height.value) }

    public func show(_ new: BarState, trail: Trail? = nil) {
        guard new != state || trail != self.trail else { return }
        let old = state
        (state, self.trail) = (new, trail)
        if new.kind != old.kind {
            age = 0
            yesHeld = false
        }
        if case .asking(let ask) = new {
            if ask.ears != asked?.ears || new.kind != old.kind { askAge = 0 }
            (asked, plan) = (ask, AskPlan(ask))
        }
        if old == .hidden, star.value < 0.01 { arrive() }
        change(to: shown, growing: new.kind <= 2 && old.kind == 1)
        aim()
    }

    /// The star comes first. The glass then opens from it.
    private func arrive() {
        width.jump(to: Self.dot)
        starX.jump(to: Self.dot / 2)
        height.jump(to: Self.dot)
        starY.jump(to: Self.dot / 2)
        turn.jump(to: 0)
        red.jump(to: usual.r); green.jump(to: usual.g); blue.jump(to: usual.b)
        proven.jump(to: 0)
        lines = []
    }

    private func change(to words: String, growing: Bool) {
        let last = lines.last.flatMap { $0.gone == nil ? $0 : nil }
        if let last, last.words == words, last.place == place { return }
        // While you speak, words are added to the line; the line isn't replaced.
        if growing, let last, words.hasPrefix(last.words) {
            let count = words.split(separator: " ").count
            var line = last
            line.words = words
            line.heard = Array(line.heard.prefix(count))
            line.heard += Array(repeating: line.age, count: count - line.heard.count)
            lines[lines.count - 1] = line
            return
        }
        for i in lines.indices where lines[i].gone == nil { lines[i].gone = 0 }
        guard !words.isEmpty else { return }
        count += 1
        lines.append(Line(id: count, words: words, heard: Array(repeating: 0, count: words.split(separator: " ").count), isPage: isPage, isYours: state.kind <= 2, place: place))
        if state.isAsking, let plan { (lines[lines.count - 1].rows, lines[lines.count - 1].wide) = (plan.titleLines, plan.textWidth) }
    }

    /// Where everything should end up.
    private func aim() {
        let hidden = state == .hidden
        // The glass folds into the star, and then the star goes out.
        star.response = hidden ? 0.5 : 0.26
        glass.response = hidden ? 0.2 : 0.3
        star.target = hidden ? 0 : 1
        glass.target = hidden ? 0 : 1
        card.target = state.isAsking ? 1 : 0
        stop.target = state.canStop ? 1 : 0
        note.target = isYourTurn ? 1 : 0
        stars.target = hasStars ? 1 : 0
        let low = state.words.isEmpty ? Self.dot : Self.low, plan = state.isAsking ? plan : nil
        lift.target = plan?.lift ?? 0
        height.target = plan?.height ?? (isPage ? Self.pageHeight(state.words) + (isYourTurn ? Self.noteHeight : 0) : low)
        starY.target = plan?.starY ?? (isPage ? 18 : low / 2)
        alone.target = state.words.isEmpty ? 1 : 0
        if let plan {
            width.target = plan.width
        } else if hidden {
            width.target = Self.dot
        } else if state.words.isEmpty {
            width.target = Self.quiet
        } else if state.kind == 7 {
            // As wide as its words, with room for "I'm listening" and the stop.
            width.target = Self.words + max(96, min(Self.pageRoom, Self.measure(state.words))) + 32
        } else if isPage {
            width.target = Self.pageWidth
        } else {
            width.target = Self.words + (place == nil ? 0 : Self.tileRoom) + min(room, Self.measure(shown)) + starsRoom + (state.canStop ? 32 : 15)
        }
        starX.target = hidden ? Self.dot / 2 : state.words.isEmpty ? Self.quiet / 2 : state.isAsking ? 21 : 18
        if case .working(_, let done, let all) = state {
            proven.target = all > 0 ? Double(done) / Double(all) : 0
            // The stars say it already.
            edge.target = hasStars ? 0 : 1
        } else if case .done = state {
            proven.target = 1
            edge.target = 1
        } else {
            // A question isn't progress, and neither is a stop.
            edge.target = 0
        }
        // It goes out in the colour it had.
        let light: Light = switch state {
        case .hidden: Light(r: red.target, g: green.target, b: blue.target)
        case .asking, .needing(_, false): .amber
        case .done: .mint
        case .stopped: .coral
        default: usual
        }
        (red.target, green.target, blue.target) = (light.r, light.g, light.b)
        if calm {
            width.jump(); height.jump(); starX.jump(); starY.jump(); turn.jump(); lift.jump()
        }
    }

    public func step(_ dt: Double) {
        time += dt
        age += dt
        askAge += dt
        energy.target = switch state {
        case .listening, .needing(_, true): 0.32 + 0.68 * min(1, max(0, voice)).squareRoot()
        case .asking(let ask) where ask.ears == .open: 0.4 + 0.6 * min(1, max(0, voice)).squareRoot()
        case .thinking: 0.45
        case .working: 0.42
        case .done: 0.4 + 0.6 * max(0, 1 - age / 0.7)
        default: 0.4
        }
        // It looks around in quarter turns while it thinks; a star is the same after each.
        if state.kind == 2, !calm { turn.target = (age / (Self.sweep / 2)).rounded(.down) + 1 }
        // The lit edge of a finished task calms down.
        if state.kind == 5, age > 0.5 { edge.target = 0.35 }
        width.step(dt); height.step(dt); starX.step(dt); starY.step(dt)
        star.step(dt); glass.step(dt); card.step(dt); lift.step(dt); note.step(dt); stars.step(dt); energy.step(dt); alone.step(dt)
        proven.step(dt); edge.step(dt); turn.step(dt); stop.step(dt)
        red.step(dt); green.step(dt); blue.step(dt)
        flown += dt * (0.35 + 1.3 * energy.value)
        for i in lines.indices {
            lines[i].age += dt
            lines[i].gone? += dt
        }
        lines.removeAll { ($0.gone ?? 0) > 0.25 }
    }

    static func pageHeight(_ words: String) -> Double {
        let frame = CTFramesetterCreateWithAttributedString(text(words))
        let size = CTFramesetterSuggestFrameSizeWithConstraints(frame, CFRange(), nil, CGSize(width: pageRoom, height: .infinity), nil)
        return min(size.height.rounded(.up), Double(mostLines) * line) + 22
    }

    private static let line = 16.0

    public static func measure(_ words: String, size: Double = textSize) -> Double {
        CTLineGetTypographicBounds(CTLineCreateWithAttributedString(text(words, size)), nil, nil, nil).rounded(.up) + 1
    }

    /// How high these words are in that width.
    static func high(_ words: String, size: Double, width: Double) -> Double {
        let frame = CTFramesetterCreateWithAttributedString(text(words, size))
        let lines = (CTFramesetterSuggestFrameSizeWithConstraints(frame, CFRange(), nil, CGSize(width: width, height: .infinity), nil).height / (size * 1.2)).rounded()
        return max(1, lines) * AskPlan.line
    }

    private static func text(_ words: String, _ textSize: Double = textSize) -> NSAttributedString {
        let traits = [kCTFontWeightTrait: 0.23] as CFDictionary
        let base = CTFontCreateUIFontForLanguage(.system, textSize, nil)!
        let look = CTFontDescriptorCreateCopyWithAttributes(
            CTFontCopyFontDescriptor(base), [kCTFontTraitsAttribute: traits] as CFDictionary)
        let font = CTFontCreateWithFontDescriptor(look, textSize, nil)
        return NSAttributedString(string: words, attributes: [NSAttributedString.Key(kCTFontAttributeName as String): font])
    }
}
