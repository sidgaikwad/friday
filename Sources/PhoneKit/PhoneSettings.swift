import Foundation
import FridayCore
import StarUI
import Synchronization

/// What you chose on the iPhone. A choice that a later version adds keeps its usual value.
public struct PhoneSettings: Codable, Equatable, Sendable {
    public enum Look: String, Codable, CaseIterable, Sendable { case night, day, phone }

    public var palette = Palette.midnight
    public var look = Look.night
    /// A weather's name, "season" or "none".
    public var weather = "season"
    /// "apple", "mac", or a company you have a key for.
    public var brain = "apple"
    public var models: [String: String] = [:]
    /// Where a message goes if you name no app. "No, on WhatsApp" changes it too.
    public var messenger = "Messages"
    public var speaks = true
    /// Also when you typed.
    public var alwaysSpeaks = false
    /// Listens for "Hey Friday" while the app is open.
    public var heyFriday = false
    /// And goes on when you use another app, or lock the iPhone.
    public var heyFridayAway = false
    /// A star on the Lock Screen while it does.
    public var lockStar = true
    /// In a small floating window over other apps, that you can push to the bottom.
    public var starFromBottom = false
    /// What the pill does while you are in another app, or the iPhone is locked.
    public enum Over: Sendable, CaseIterable { case news, window, nowhere }
    public var over: Over {
        get { !lockStar ? .nowhere : starFromBottom ? .window : .news }
        set { (lockStar, starFromBottom) = (newValue != .nowhere, newValue == .window) }
    }
    public var onlyMyVoice = false
    /// Inside Friday, the pill sits by the camera or down at the text field.
    public enum Place: String, Codable, CaseIterable, Sendable { case top, bottom }
    public var pillPlace = Place.top
    /// Zepto keeps a second cart for apps like Friday, and the Zepto app never shows it. Off: everything happens in the Zepto app.
    public var fillsOwnCart = false
    /// While a yes or no waits, you can say it, even if you typed the wish.
    public var hearsAnswers = true
    public var sounds = true
    public var sparks = true
    /// Listens again after each answer.
    public var goesOn = false
    public var voice = ""
    /// What speaks while your Mac can't be reached, if the voice you chose lives there. The one you had before.
    public var spareVoice = ""
    /// The voice on your Mac that you chose, written "ru:savannah".
    public var macVoice: String? { voice.hasPrefix(Self.mac) ? String(voice.dropFirst(Self.mac.count)) : nil }
    public static let mac = "ru:"
    public var speed = 1.0
    public var language = "en-IN"
    public var haptics = true
    public var keepsHistory = true
    public var welcomed = false

    public init() {}

    public func air(_ now: Date = .now) -> Weather? { weather == "none" ? nil : Weather(rawValue: weather) ?? Weather.season(now, region: Locale.current.region?.identifier) }

    public init(from decoder: any Decoder) throws {
        let box = try decoder.container(keyedBy: CodingKeys.self)
        func read<T: Decodable>(_ key: CodingKeys, _ into: inout T) { if let value = try? box.decodeIfPresent(T.self, forKey: key) { into = value } }
        read(.palette, &palette); read(.look, &look); read(.weather, &weather); read(.brain, &brain); read(.models, &models); read(.messenger, &messenger); read(.speaks, &speaks); read(.alwaysSpeaks, &alwaysSpeaks)
        read(.goesOn, &goesOn); read(.voice, &voice); read(.spareVoice, &spareVoice); read(.speed, &speed); read(.language, &language); read(.haptics, &haptics); read(.keepsHistory, &keepsHistory); read(.welcomed, &welcomed)
        read(.heyFriday, &heyFriday); read(.heyFridayAway, &heyFridayAway); read(.onlyMyVoice, &onlyMyVoice); read(.hearsAnswers, &hearsAnswers); read(.sounds, &sounds); read(.sparks, &sparks); read(.lockStar, &lockStar); read(.starFromBottom, &starFromBottom); read(.pillPlace, &pillPlace); read(.fillsOwnCart, &fillsOwnCart)
    }
}

/// One thing you said, and what came of it.
public struct Turn: Codable, Equatable, Identifiable, Sendable {
    public enum Ending: String, Codable, Sendable { case going, done, answered, failed }
    public var id = UUID()
    public var date = Date.now
    public var said: String
    public var answer = ""
    public var ending = Ending.going
    /// Who did it: "iPhone", "Mac" or the name of an AI.
    public var by = "iPhone"
    public var steps: [String] = []
    /// Several things from one wish: each of them, and how far it is. `nil` in what an older Friday kept.
    public var list: [Errand.Line]?
    /// What the list itself doesn't say: an answer, or that there is more when you come back.
    public var aside: String?
    /// Something to open from here, such as a search.
    public var link: URL?
    public var linkName: String?
    public init(said: String) { self.said = said }
}

/// What one AI used on one day.
public struct PhoneSpent: Codable, Equatable, Identifiable, Sendable {
    public var day: Date, brain: String
    public var calls = 0, tokensIn = 0, tokensOut = 0
    public var dollars: Double?
    public var id: String { "\(day.timeIntervalSince1970) \(brain)" }
}

/// The app's own files. What you said can't be read while the phone is locked. What you chose, and how your voice sounds, can:
/// "Hey Friday" may start the app on a locked phone, and without these it would speak with the wrong voice, and to anybody.
public struct PhoneStore: Sendable {
    let folder: URL
    private final class Moved: Sendable { let names = Mutex<[String]>([]) }
    private let moved = Moved()
    public init(_ folder: URL = .applicationSupportDirectory.appending(path: "Friday")) { self.folder = folder }
    static let choices = "settings.json", voice = "voice.json"
    /// Both are needed on a locked phone, once it was unlocked after a restart.
    private static let early: Set = [choices, voice]

    /// One that makes no sense is moved aside, so that nothing is saved over it.
    func read<T: Decodable>(_ type: T.Type, _ name: String) -> T? {
        let file = folder.appending(path: name)
        guard let data = try? Data(contentsOf: file) else { return nil }
        if let all = try? JSONDecoder().decode(type, from: data) { return all }
        if let bad = try? SetAside.move(file) { moved.names.withLock { $0.append(name == Self.voice ? Self.lostVoice : "I couldn't read \(Self.plain(name)), so I started again. The old file is kept as \(bad)") } }
        return nil
    }
    static let lostVoice = "I can't read your saved voice. While \u{201C}only my voice\u{201D} is on, I follow nobody by voice. You can teach it to me again in Settings, under Voice"
    /// What to say about files that were moved aside, once.
    func news() -> [String] { moved.names.withLock { let all = $0; $0 = []; return all } }
    private static func plain(_ name: String) -> String {
        switch name {
        case choices: "your settings"
        case "history.json": "your history"
        case "lately.json": "what we last talked about"
        case "voices.json": "the voices of your Mac"
        default: "what the AIs used"
        }
    }
    /// It is there, and nobody may read it now. That isn't the same as nothing being there.
    func isShut(_ name: String) -> Bool {
        let place = folder.appending(path: name)
        return FileManager.default.fileExists(atPath: place.path) && (try? Data(contentsOf: place, options: .mappedIfSafe)) == nil
    }
    /// With what was moved aside.
    func forget(_ name: String) { try? SetAside.remove(folder.appending(path: name)) }
    func forgetOld(_ name: String) { for old in SetAside.all(folder.appending(path: name)) { try? FileManager.default.removeItem(at: old) } }
    func hasOld(_ name: String) -> Bool { !SetAside.all(folder.appending(path: name)).isEmpty }
    func write(_ value: some Encodable, _ name: String) {
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        #if os(iOS)
        let how: Data.WritingOptions = [.atomic, Self.early.contains(name) ? .completeFileProtectionUntilFirstUserAuthentication : .completeFileProtection]
        #else
        let how: Data.WritingOptions = [.atomic]
        #endif
        try? JSONEncoder().encode(value).write(to: folder.appending(path: name), options: how)
    }
    /// An older Friday locked these away with the rest.
    func openEarly() {
        #if os(iOS)
        for name in Self.early { try? FileManager.default.setAttributes([.protectionKey: FileProtectionType.completeUntilFirstUserAuthentication], ofItemAtPath: folder.appending(path: name).path) }
        #endif
    }
}
