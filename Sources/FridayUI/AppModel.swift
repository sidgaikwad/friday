import Foundation
import FridayCore
import StarUI
import SwiftUI

/// Every choice you can make. Kept on this Mac.
public struct Settings: Codable, Equatable, Sendable {
    public enum Look: String, Codable, CaseIterable, Sendable { case auto, night, day }
    public enum Place: String, Codable, CaseIterable, Sendable { case bottom, top }
    public enum Ears: String, Codable, CaseIterable, Sendable { case parakeet, ultra, apple }
    public enum Mouth: String, Codable, CaseIterable, Sendable { case kokoro, phonon, supertonic, ru, mac, elevenLabs, huggingFace }
    public enum Speaks: String, Codable, CaseIterable, Sendable { case always, voiceOnly, never }

    // General
    public var look = Look.auto
    public var palette = Palette.midnight
    public var glass = false
    public enum Air: String, Codable, CaseIterable, Sendable {
        case season, snow, blossom, autumn, rain, sun, eerie, none
        /// `nil`: a calm window.
        public var weather: Weather? { self == .season ? .season() : Weather(rawValue: rawValue) }
    }
    public var weather = Air.season
    /// Sparks from the star drift through the window.
    public var sparks = true
    public var barPlace = Place.bottom
    public var startsAtLogin = false
    public var sounds = true
    public var showsWhenSharing = false
    // Voice
    public var heyFriday = false
    public var microphone: String?
    public var ears = Ears.parakeet
    /// For the Mac's own speech to text.
    public var language = "en-IN"
    public var speaks = Speaks.voiceOnly
    public var mouth = Mouth.kokoro
    public var voice = "af_heart"
    public var speed = 1.0
    public var onlyMyVoice = false
    /// After an answer you can go on without "Hey Friday".
    public var talksOn = true
    /// While a question waits, you can say the answer, even if you typed the wish.
    public var hearsAnswers = true
    // Brain
    public var brain = "claude"
    /// A connection that stays open: "live-openai", "live-google" or none.
    public var live = "off"
    /// Talks over it too, so your voice goes to that company.
    public var talksLive = false
    /// Requests from your iPhone.
    public var iPhone = false
    // Safety
    public var answerSeconds = 30
    public var mouseStops = true
    /// A message to Claude Code waits for your yes.
    public var asksForClaude = true
    /// The AI model you picked, for each brain.
    public var models: [String: String] = [:]
    public var blockedApps: [String: String] = [:]
    // Privacy
    public var learns = true
    public var keepsHistory = true
    /// What you tell it about you, such as your sister's name.
    public var remembers = true
    // Keys
    public var talkKey = Shortcut.usualTalk
    /// Two quick taps keep it listening until the next press.
    public var doubleTapLocks = true
    /// Seconds. A shorter press is ignored.
    public var ignoreBelow = 0.2
    public var openKey = Shortcut(key: 3, name: "F", modifiers: ["⌃", "⌥"])

    public init() {}

    /// A file from an older version lacks what is new, so that keeps its usual value. So does a choice that can't be read, such as one from a newer version.
    public static func read(_ data: Data) -> Settings {
        guard let usual = try? JSONSerialization.jsonObject(with: JSONEncoder().encode(Settings())) as? [String: Any],
            let yours = try? JSONSerialization.jsonObject(with: data) as? [String: Any]
        else { return Settings() }
        func settings(_ all: [String: Any]) -> Settings? { (try? JSONSerialization.data(withJSONObject: all)).flatMap { try? JSONDecoder().decode(Settings.self, from: $0) } }
        let readable = yours.filter { name, value in settings(usual.merging([name: value]) { $1 }) != nil }
        guard var settings = settings(usual.merging(readable) { $1 }) else { return Settings() }
        // If it can't tell whether only your voice counts, it doesn't listen for its name at all.
        if yours["onlyMyVoice"] != nil, readable["onlyMyVoice"] == nil { settings.heyFriday = false }
        // Nobody chose the old usual key, and it opens Raycast.
        if yours["ignoreBelow"] == nil, settings.talkKey == .oldTalk { settings.talkKey = .usualTalk }
        // Until 30 December 2026 there was only snow.
        if yours["weather"] == nil, let snow = yours["snow"] as? String { settings.weather = ["always": .snow, "never": .none][snow] ?? .season }
        return settings
    }
}

/// A key with ⌃⌥⇧⌘, or one or more of those alone, such as Right ⌘.
public struct Shortcut: Codable, Equatable, Sendable {
    public enum Side: String, Codable, CaseIterable, Sendable { case either, left, right }
    /// -1: only the modifiers.
    public var key: Int
    public var name: String
    public var modifiers: [String]
    /// Only for modifiers alone. Older files don't have it.
    public var side: Side?

    public init(key: Int, name: String, modifiers: [String]) { (self.key, self.name, self.modifiers) = (key, name, modifiers) }
    public init(modifiers: [String], side: Side) { (key, name, self.modifiers, self.side) = (-1, "", modifiers, side) }

    public static let usualTalk = Shortcut(modifiers: ["⌘"], side: .right)
    /// The usual one until 30 December 2026. Raycast has it too.
    static let oldTalk = Shortcut(key: 49, name: "Space", modifiers: ["⌥"])

    public var isHeldAlone: Bool { key < 0 }
    /// What is drawn on the keys.
    public var caps: [String] { modifiers + (isHeldAlone ? [] : [name]) }
    public var text: String {
        let side = isHeldAlone ? [Side.left: "Left ", .right: "Right "][self.side ?? .either] ?? "" : ""
        return side + caps.joined(separator: " ")
    }

    /// Pressing one would set off the other as well.
    public func overlaps(_ other: Shortcut) -> Bool {
        guard key == other.key, Set(modifiers) == Set(other.modifiers) else { return false }
        guard isHeldAlone, let side, let theirs = other.side else { return true }
        return side == .either || theirs == .either || side == theirs
    }
}

/// Which of ⌃⌥⇧⌘ are down now, and on which side.
public struct HeldModifiers: Equatable, Sendable {
    public let left: Set<String>, right: Set<String>
    public var all: Set<String> { left.union(right) }

    public init(left: Set<String> = [], right: Set<String> = []) { (self.left, self.right) = (left, right) }

    /// `raw`: a Mac key event's flags. The low bits tell the sides apart.
    public init(raw: UInt) {
        func down(_ bits: [(UInt, String)]) -> Set<String> { Set(bits.filter { raw & $0.0 != 0 }.map(\.1)) }
        var left = down([(0x1, "⌃"), (0x20, "⌥"), (0x2, "⇧"), (0x8, "⌘")])
        let right = down([(0x2000, "⌃"), (0x40, "⌥"), (0x4, "⇧"), (0x10, "⌘")])
        // Some keyboards don't say which side.
        left.formUnion(down([(0x40000, "⌃"), (0x80000, "⌥"), (0x20000, "⇧"), (0x100000, "⌘")]).subtracting(right))
        self.init(left: left, right: right)
    }

    /// Exactly these are down, and no other.
    public func matches(_ shortcut: Shortcut) -> Bool { all == Set(shortcut.modifiers) && includes(shortcut) }

    public func includes(_ shortcut: Shortcut) -> Bool {
        let wanted = Set(shortcut.modifiers)
        return switch shortcut.side ?? .either {
        case .either: wanted.isSubset(of: all)
        case .left: wanted.isSubset(of: left) && right.isDisjoint(with: wanted)
        case .right: wanted.isSubset(of: right) && left.isDisjoint(with: wanted)
        }
    }
}

public enum Page: String, CaseIterable, Identifiable, Sendable {
    case home, learned, activity, usage, general, voice, brain, iPhone, safety, privacy, shortcuts, about
    public var id: Self { self }

    var name: String {
        switch self {
        case .home: "Friday"
        case .learned: "Learned"
        case .activity: "Activity"
        case .usage: "Usage"
        case .general: "Look and feel"
        case .voice: "Voice"
        case .brain: "Brain and keys"
        case .iPhone: "iPhone"
        case .safety: "Safety"
        case .privacy: "Privacy"
        case .shortcuts: "Shortcuts"
        case .about: "About"
        }
    }

    var icon: String {
        switch self {
        case .home: "sparkle"
        case .learned: "arrow.trianglehead.2.clockwise"
        case .activity: "clock"
        case .usage: "gauge.with.needle"
        case .general: "circle.lefthalf.filled"
        case .voice: "waveform"
        case .brain: "brain"
        case .iPhone: "iphone"
        case .safety: "hand.raised"
        case .privacy: "eye.slash"
        case .shortcuts: "keyboard"
        case .about: "info.circle"
        }
    }
}

/// What the Mac lets Friday do.
public enum Permission: String, CaseIterable, Identifiable, Sendable {
    case accessibility, microphone, screen
    public var id: Self { self }
    var name: String {
        switch self {
        case .accessibility: "Accessibility"
        case .microphone: "Microphone"
        case .screen: "Screen Recording"
        }
    }
    var why: String {
        switch self {
        case .accessibility: "To read buttons and press them for you. Friday can't work without it."
        case .microphone: "To hear you. Sound stays on this Mac unless you turn on live talk."
        case .screen: "Optional. To look at the window in front when you ask about it, and at one whose buttons have no names. Never by herself."
        }
    }
    var icon: String {
        switch self {
        case .accessibility: "hand.point.up.left"
        case .microphone: "mic"
        case .screen: "macwindow"
        }
    }
}

/// Something Friday can repeat without AI.
public struct Learned: Identifiable, Equatable, Sendable {
    public let id: String, words: String, app: String
    public init(id: String, words: String, app: String) { (self.id, self.words, self.app) = (id, words, app) }
}

/// One AI or voice service that you can pick, and whether its key is here.
public struct Service: Identifiable, Equatable, Sendable {
    public enum Job: Sendable { case brain, voice, live }
    public enum Check: Equatable, Sendable { case none, checking, works, failed(String) }
    public let id: String, name: String, about: String
    public let job: Job
    /// What leaves the Mac if you pick it, and to whom.
    public let sends: String
    public let needsKey: Bool
    public var hasKey: Bool
    public var check = Check.none
    public struct Model: Identifiable, Equatable, Sendable {
        public let id: String, name: String, about: String
        public init(id: String, name: String, about: String) { (self.id, self.name, self.about) = (id, name, about) }
    }
    /// What you can pick from. The first is the usual one. You can type another name too.
    public var models: [Model] = []
    /// Whether it can be picked now.
    public var isReady: Bool { !needsKey || hasKey }

    public init(id: String, name: String, about: String, job: Job, sends: String, needsKey: Bool, hasKey: Bool) {
        (self.id, self.name, self.about, self.job, self.sends, self.needsKey, self.hasKey) = (id, name, about, job, sends, needsKey, hasKey)
    }
}

/// Something that hears or speaks on this Mac, without internet.
public struct LocalModel: Identifiable, Equatable, Sendable {
    public enum Job: Sendable { case ears, voice }
    public enum State: Equatable, Sendable {
        case absent
        /// 0 to 1, or `nil` while it gets ready and can't say how far it is.
        case coming(Double?)
        case here
        /// It belongs to the Mac, so there is nothing to download or remove.
        case builtIn
    }
    public let id: String, name: String, about: String
    public let job: Job
    public let megabytes: Int
    public var state: State
    public var trouble: String?

    public init(id: String, name: String, about: String, job: Job, megabytes: Int, state: State) {
        (self.id, self.name, self.about, self.job, self.megabytes, self.state) = (id, name, about, job, megabytes, state)
    }

    public var isReady: Bool { state == .here || state == .builtIn }
    var size: String { megabytes < 1000 ? "\(megabytes) MB" : "\((Double(megabytes) / 1000).formatted(.number.precision(.fractionLength(1)))) GB" }
}

/// The iPhone that may ask this Mac for things.
public struct PairedPhone: Equatable, Sendable {
    /// What the iPhone scans. It is gone once an iPhone has used it.
    public var code: String?
    public var isPaired = false
    public var isHere = false
    public var trouble: String?
    public init(code: String? = nil, isPaired: Bool = false, isHere: Bool = false) { (self.code, self.isPaired, self.isHere) = (code, isPaired, isHere) }
}

/// Everything the windows show. They never do anything themselves; they call `act`.
@MainActor @Observable
public final class AppModel {
    /// What the windows can ask for.
    public struct Actions {
        public var ask: (String) -> Void = { _ in }
        public var stop: () -> Void = {}
        public var answer: (Bool) -> Void = { _ in }
        public var reply: (String) -> Void = { _ in }
        public var listen: () -> Void = {}
        public var forget: (Learned) -> Void = { _ in }
        public var forgetAll: () -> Void = {}
        public var forgetTold: (String) -> Void = { _ in }
        public var clearHistory: () -> Void = {}
        public var allow: (Permission) -> Void = { _ in }
        public var saveKey: (String, String) -> Void = { _, _ in }
        public var removeKey: (String) -> Void = { _ in }
        public var testVoice: (String) -> Void = { _ in }
        public var learnMyVoice: () -> Void = {}
        public var getSpeech: () -> Void = {}
        public var getModel: (String) -> Void = { _ in }
        public var removeModel: (String) -> Void = { _ in }
        /// Who else uses these keys, if that is known.
        public var otherUser: (Shortcut) -> String? = { _ in nil }
        public var recordKeys: (Bool) -> Void = { _ in }
        public var forgetPhone: () -> Void = {}
        public var finishSetup: () -> Void = {}
        public init() {}
    }

    /// A finished step of the task that runs now.
    public struct Done: Identifiable, Equatable, Sendable {
        public let id: Int, words: String, seconds: Double
        public init(id: Int, words: String, seconds: Double) { (self.id, self.words, self.seconds) = (id, words, seconds) }
    }

    public var settings: Settings { didSet { if settings != oldValue { changed(oldValue) } } }
    public var changed: (Settings) -> Void = { _ in }
    public var act = Actions()

    public var page = Page.home
    /// The window has the whole screen, and no buttons of its own at the top.
    public var isFullScreen = false
    public var isSetUp = true
    /// The same state as the star bar.
    public var bar = BarState.hidden
    public var voice = 0.0
    /// What you asked for last, its steps, and a question that waits for you.
    public var said = ""
    public var steps: [Done] = []
    public var next: String?
    /// Something in several apps: every line of it. The steps are then those of the line that is going.
    public var list: [Errand.Line] = []
    /// What came of it. The list stays until you close it or ask for something else.
    public var listEnd: String?
    @ObservationIgnored private var icons: [String: Image] = [:]
    public var question: Question?
    /// Something is missing, and Friday wants it in words.
    public var missing: String?
    /// The answer to your last question. It stays until you ask something else.
    public var answer: String?
    /// What you asked for while it worked. It comes next.
    public var waiting: [String] = []
    /// Where the star is in the window, and how often it has flared up.
    var starPlace: CGPoint?
    var starSize = 246.0
    public var burst = 0

    public var iPhone = PairedPhone()
    public var history: [Entry] = []
    public var learned: [Learned] = []
    /// What you told Friday about you, each as a sentence: "You don't like hostels".
    public var told: [String] = []
    /// Files that couldn't be read are still kept next to the new ones, so there is something to delete.
    public var hasOldLearned = false
    public var hasOldHistory = false
    public var spending: [Spent] = []
    public var planUse: PlanUse?
    public var services: [Service] = []
    public var permissions: [Permission: Bool] = [:]
    public var microphones: [(id: String, name: String)] = []
    public var apps: [(id: String, name: String)] = []
    public var voices: [(id: String, name: String, about: String)] = []
    /// The voice that plays now.
    public var playing: String?
    public var lastSent: String?
    public var knowsMyVoice = false
    /// 0 to 1 while it learns your voice.
    public var learningVoice: Double?
    /// 0 to 1 while the speech models come in; 1 when they are here.
    public var speechReady: Double?
    public var speechTrouble: String?
    /// What can hear and speak on this Mac.
    public var local: [LocalModel] = []

    /// The live connection you picked, if it can be used.
    var live: Service? { services.first { $0.job == .live && $0.id == settings.live && $0.id != "off" && $0.isReady } }

    public func isHere(_ id: String) -> Bool { local.first { $0.id == id }?.isReady == true }

    public init(_ settings: Settings = Settings()) { self.settings = settings }

    /// Whether what you type now can be taken: a new request, or what Friday asked for.
    var canType: Bool { question == nil }

    /// The app's own picture, from the Mac. For a page, the one of your browser.
    public func icon(of place: String) -> Image? {
        if let known = icons[place] { return known }
        let web = URL(string: "https://apple.com")!
        guard let url = place == "Web" ? NSWorkspace.shared.urlForApplication(toOpen: web) : apps.first(where: { $0.name == place }).flatMap({ NSWorkspace.shared.urlForApplication(withBundleIdentifier: $0.id) }) else { return nil }
        let icon = Image(nsImage: NSWorkspace.shared.icon(forFile: url.path))
        icons[place] = icon
        return icon
    }

    public var isBusy: Bool {
        switch bar {
        case .thinking, .working, .asking, .needing: true
        case .hidden, .listening, .done, .stopped: false
        }
    }

    /// `solid`: you asked the Mac for less transparency.
    func theme(_ system: ColorScheme, solid: Bool = false) -> Theme {
        Theme(settings.palette, isNight: settings.look == .night || (settings.look == .auto && system == .dark), isGlass: settings.glass && !solid)
    }
}
