import Brains
import Foundation
import FridayCore
import MacLink
import StarUI

/// What the iPhone itself can do for you. Each of these asks for its own permission the first time.
@MainActor public protocol PhoneHands {
    func remind(_ what: String, at date: Date?) async throws -> Did
    func event(_ title: String, at date: Date, minutes: Int) async throws -> Did
    func timer(_ seconds: Int) async throws -> Did
    func alarm(_ date: Date) async throws -> Did
    func agenda(_ day: Order.Day) async throws -> String
    func reminders() async throws -> String
    /// Takes one away: the only one, the one you named, or "all".
    func drop(_ kind: Order.Kind, _ what: String?) async throws -> Did
    func move(_ title: String, to date: Date, hasTime: Bool) async throws -> Did
    func light(_ on: Bool) async throws
    /// How full it is, 0 to 1, and whether it is charging.
    var battery: (level: Double, isCharging: Bool)? { get }
    /// The one person this can be. `nil` if there is nobody, or more than one.
    func number(of who: String) async -> (name: String, number: String)?
    func open(_ url: URL) async -> Bool
    /// The app is on the screen. Only then can it open another one.
    var isInFront: Bool { get }
    var isLocked: Bool { get }
    /// A note on the screen that opens Friday when you tap it. `false`: you don't allow notes, or it was never asked.
    func offer(_ words: String) async -> Bool
    func takeBackOffer()
    /// The star is on the Lock Screen and comes up over other apps, so that no note is needed.
    var showsStar: Bool { get }
    /// iOS asks you once. It only can while the app is on the screen.
    func mayOffer() async
}

/// Not every place Friday runs in can do all of it.
extension PhoneHands {
    public var showsStar: Bool { false }
    public func reminders() async throws -> String { throw PhoneTrouble("I can't read your reminders here") }
    public func drop(_ kind: Order.Kind, _ what: String?) async throws -> Did { throw PhoneTrouble("I can't take that away here") }
    public func move(_ title: String, to date: Date, hasTime: Bool) async throws -> Did { throw PhoneTrouble("I can't move that here") }
    public func light(_ on: Bool) async throws { throw PhoneTrouble("There is no light here") }
    public var battery: (level: Double, isCharging: Bool)? { nil }
}

public struct Did: Sendable {
    public var words: String
    public var undo: (@MainActor @Sendable () async -> Void)?
    public init(_ words: String, undo: (@MainActor @Sendable () async -> Void)? = nil) { (self.words, self.undo) = (words, undo) }
}

public struct PhoneTrouble: Error, Equatable, CustomStringConvertible {
    public let description: String
    public init(_ why: String) { description = why }
}

/// `ready`: the microphone is open now. `at`: when the sound came in, or the words were known. That can be a while before somebody looks.
public enum Heard: Equatable, Sendable {
    case ready, words(String, at: ContinuousClock.Instant = .now), loud(Double, at: ContinuousClock.Instant = .now)
    /// For a moment no sound came in, such as when headphones come or go. Something may have been said then.
    case missed
    /// How loud it was behind the sentence before, while nobody listened.
    case before(Double)
    /// All of it, once it is over, to tell whose voice it was. Only if it was asked for.
    case sound([Float])
}

/// How long the microphone is open for one sentence.
public enum Span: Sendable {
    /// It closes with the sentence.
    case sentence
    /// It stays open for two seconds at most, for a "stop" right behind a yes that sends. What comes in then is kept in memory for the next one.
    case andBehind
    /// First what was kept, and then what comes. If that is gone already, it says `missed`.
    case fromBehind
}

@MainActor public protocol PhoneEars {
    /// Ends by itself when you stop talking.
    func listen(_ language: String, withSound: Bool, _ span: Span) -> AsyncThrowingStream<Heard, any Error>
    /// What was heard so far counts.
    func stop()
    /// Nobody waits any more: the microphone closes, and what it kept is gone.
    func close()
    /// You let it use the microphone before, so nothing pops up.
    var isAllowed: Bool { get }
    /// You said no to the microphone, or to turning speech into text.
    var isRefused: Bool { get }
}
extension PhoneEars { public var isRefused: Bool { false } }

/// One sentence that somebody near the iPhone said.
public struct Overheard: Sendable {
    public let words: String, sound: [Float], since: Date
    public init(_ words: String, sound: [Float] = [], since: Date = .now) { (self.words, self.sound, self.since) = (words, sound, since) }
}

/// Listens all the time, for "Hey Friday". Nothing it hears is kept.
@MainActor public protocol PhoneWaker {
    /// Asks for the permissions, and gets ready.
    func open(_ language: String) async throws -> AsyncStream<Overheard>
    func close()
    /// Your voice as numbers, from a few sentences.
    func learn(_ sentences: [[Float]]) async throws -> [Float]
    /// Loads what tells voices apart, so that the first "Hey Friday" doesn't wait for it.
    func ready() async
    /// `isAnswer`: only a word or two, so there is less to know a voice by.
    func isSame(_ sound: [Float], as mine: [Float], isAnswer: Bool) async -> Bool
}

public enum PhoneSound: Sendable { case listen, ask, done, stop }

@MainActor public protocol PhoneMouth {
    func say(_ words: String, voice: String, speed: Double) async
    func hush()
    func play(_ sound: PhoneSound)
    /// This voice will be needed soon.
    func getReady(_ voice: String)
    /// Sound that comes in piece by piece. False: nothing came, so nobody heard anything. True also when you cut it off.
    func play(_ pieces: AsyncThrowingStream<VoicePiece, any Error>) async -> Bool
}
extension PhoneMouth {
    public func getReady(_ voice: String) {}
    public func play(_ pieces: AsyncThrowingStream<VoicePiece, any Error>) async -> Bool { false }
}
public struct VoicePiece: Sendable {
    public let samples: [Float], rate: Double
    public init(_ samples: [Float], rate: Double) { (self.samples, self.rate) = (samples, rate) }
}

/// A question that waits for your yes or no.
public struct Agreeing: Equatable, Sendable {
    public let title: String, message: String?, yes: String
    /// Paying, deleting and signing in: a voice isn't enough.
    public let byHand: Bool
    public internal(set) var ears = Ask.Ears.off
    var onlyYou = false, place: String?
    /// The question for the pill, the card and the Lock Screen.
    public var ask: Ask { Ask(title, message: message ?? "", yes: yes, sends: yes == "Send", place: place, ears: ears, onlyYou: onlyYou) }
}

/// The iPhone app's one model: what you say goes in, and what it shows comes out.
@MainActor @Observable
public final class Phone {
    public var settings: PhoneSettings { didSet { if settings != oldValue { keep(settings, PhoneStore.choices); changed(oldValue) } } }
    public private(set) var star = BarState.hidden
    /// How loud you are, for the star.
    public private(set) var voice = 0.0
    /// This talk, on the screen.
    public private(set) var turns: [Turn] = []
    public private(set) var history: [Turn] = []
    public private(set) var spending: [PhoneSpent] = []
    /// Your Claude plan, as your Mac last knew it.
    public private(set) var plan: PlanUse?
    public private(set) var agreeing: Agreeing?
    /// What Friday still needs to know.
    public private(set) var missing: String?
    public private(set) var isListening = false
    /// One more each time something is done, for a tap you can feel.
    public private(set) var finished = 0
    public private(set) var failed = 0
    public private(set) var pairing: Pairing?
    public enum MacState: Equatable { case none, away, calling, here(brain: String) }
    public private(set) var mac = MacState.none
    public private(set) var keys: Set<String> = []

    public enum Waking: Equatable, Sendable { case off, starting, on, trouble(String) }
    /// Whether it hears "Hey Friday" now.
    public private(set) var waking = Waking.off
    public private(set) var knowsMyVoice = false
    /// When somebody called Friday last, and it didn't sound like you.
    public private(set) var turnedAway: Date?
    /// What to read out loud now, and how far you are.
    public private(set) var lesson: (line: String, part: Double)?
    public private(set) var lastSent: String?

    @ObservationIgnored private var awake: Task<Void, Never>?
    @ObservationIgnored private var mine: [Float]?
    @ObservationIgnored private var pupil: CheckedContinuation<[Float]?, Never>?
    public private(set) var isSpeaking = false
    /// Goes up with each stop, so that nothing goes on by itself after it.
    @ObservationIgnored private var stops = 0
    /// What was said before this was said by Friday itself, or to it.
    @ObservationIgnored private var deafUntil = Date.distantPast
    /// You only said its name: what you say next, until then, belongs to it.
    @ObservationIgnored private var called: (since: Date, until: Date)?
    /// Another app to open, once you are back.
    @ObservationIgnored private var later: (link: String, app: String, date: Date, line: Int?)?
    @ObservationIgnored private var lastMessage: (who: String?, what: String, date: Date)?
    /// Where you were last, so that "search for lassi" after "open Zepto" is looked for there. It is kept, because iOS ends Friday soon after you leave it.
    struct Lately: Codable { var place: String?, date = Date.distantPast, fresh = Date.distantPast }
    @ObservationIgnored private var lately = Lately()
    /// Whom "him" and "her" mean.
    @ObservationIgnored private var lastPerson: (name: String, number: String)?
    /// What one tap on the star does now, such as "Tap to open WhatsApp". No names and none of your words: it may stand on the Lock Screen.
    public private(set) var offered: String?
    /// iOS called it from outside, and it is on it now. The star shows that in any case.
    public private(set) var isCalled = false
    /// When iOS did that last.
    public private(set) var calledAt = Date.distantPast
    /// Called from outside, it needs no tap: it comes to the front by itself. These are the words for the tap, if iOS doesn't let it.
    @ObservationIgnored private var comes: (tap: String, note: String)?
    /// What each of several steps came to, until all are done.
    @ObservationIgnored private var gathered: (turn: UUID, all: [(words: String, ending: Turn.Ending)])?
    /// Only one other app can come up at a time. The rest goes on when you are back.
    @ObservationIgnored private var rest: PhoneList?
    /// The line of a list it is on now, for the star.
    @ObservationIgnored private var line: (id: Int, place: String, over: Int, all: Int)?
    /// A list waits for this answer of yours.
    @ObservationIgnored private var choosing: CheckedContinuation<String?, Never>?
    /// The iPhone's own question waits for your yes or no.
    @ObservationIgnored private var deciding: CheckedContinuation<Bool, Never>?
    private var options: (question: String, all: [String])?
    /// What you can pick from, each with its own button.
    public var choices: [String] { missing != nil && options?.question == missing ? options?.all ?? [] : [] }
    /// When you were at Zepto last. Right after it, "add milk" means there.
    @ObservationIgnored private var atZeptoSince = Date.distantPast
    /// You said something else while it asked, so that comes next.
    @ObservationIgnored private var next: String?
    /// Zepto's own page is needed now, and only a screen can show it. The app does that, and then says `zeptoCameBack`.
    public private(set) var connectsZepto = false
    @ObservationIgnored private var connecting: CheckedContinuation<Void, Never>?
    /// Siri asked for it, and nobody can answer a question.
    @ObservationIgnored private var isQuiet = false
    /// The Mac's words, when they are a plan for the iPhone and not yet an answer.
    @ObservationIgnored private var macPlan: (id: Int, words: String?, went: Bool)?
    /// A question for the Claude app, once you are back.
    @ObservationIgnored private var laterSaid: (said: String, date: Date)?
    @ObservationIgnored private var onApp: (number: UUID, go: CheckedContinuation<AnswerApp.Back, Never>)?
    @ObservationIgnored private var undoing: (turn: UUID, undo: @MainActor @Sendable () async -> Void)?
    public private(set) var canUndo: UUID?

    private let hands: any PhoneHands, ears: any PhoneEars, mouth: any PhoneMouth, waker: (any PhoneWaker)?, store: PhoneStore
    /// For tests: another AI in place of the real ones.
    private let makeBrain: (@Sendable (String) -> (any Brain)?)?
    private var whole: String?
    private var work: Task<Void, Never>?
    @ObservationIgnored private var hearing: Task<Void, Never>?
    @ObservationIgnored private var warming: Task<Void, Never>?
    @ObservationIgnored private var call: LinkGuest.Call?
    @ObservationIgnored private var onMac: (id: Int, turn: UUID, think: Planner.Sent?, go: CheckedContinuation<Void, Never>)?
    @ObservationIgnored private var count = 0
    /// Which of the Mac's questions waits for you.
    @ObservationIgnored private var asked = 0
    /// The iPhone's own questions count down, so that they never have the number of one of the Mac's.
    @ObservationIgnored private var own = 0
    /// A question of a task that began on the Mac. It comes up here as soon as the iPhone has nothing of its own to do.
    @ObservationIgnored private var fromMac: Task<Void, Never>?
    /// The star shows that question now, or what came of it.
    public private(set) var isFromMac = false
    /// Friday's own question, which made room for it.
    @ObservationIgnored private var aside: (missing: String, whole: String)?
    /// There is a note about it.
    @ObservationIgnored private var isNoted = false
    private var bySpeech = false
    private let vault: Vault
    @ObservationIgnored public let zepto: ZeptoAccount

    /// Where secrets are.
    public struct Vault: Sendable {
        var read: @Sendable (String) -> String?, save: @Sendable (String, String) throws -> Void, forget: @Sendable (String) -> Void
        public init(read: @escaping @Sendable (String) -> String?, save: @escaping @Sendable (String, String) throws -> Void, forget: @escaping @Sendable (String) -> Void) { (self.read, self.save, self.forget) = (read, save, forget) }
        public static let keychain = Vault(read: { KeyStore.read($0) }, save: { try KeyStore.save($0, for: $1) }, forget: { KeyStore.forget($0) })
        /// For tests and pictures.
        public static let empty = Vault(read: { _ in nil }, save: { _, _ in }, forget: { _ in })
    }

    public static let companies = [("claude", "Claude"), ("openai", "OpenAI"), ("google", "Google Gemini"), ("openrouter", "OpenRouter")]

    public convenience init(hands: any PhoneHands, ears: any PhoneEars, mouth: any PhoneMouth, waker: (any PhoneWaker)? = nil, store: PhoneStore = PhoneStore(), vault: Vault = .keychain, brain: (@Sendable (String) -> (any Brain)?)? = nil) {
        self.init(hands: hands, ears: ears, mouth: mouth, waker: waker, store: store, vault: vault, brain: brain, zepto: .real)
    }

    /// Tests put a made-up Zepto here.
    init(hands: any PhoneHands, ears: any PhoneEars, mouth: any PhoneMouth, waker: (any PhoneWaker)?, store: PhoneStore, vault: Vault, brain: (@Sendable (String) -> (any Brain)?)?, zepto login: ZeptoLogin) {
        (self.hands, self.ears, self.mouth, self.waker, self.store, self.vault, makeBrain) = (hands, ears, mouth, waker, store, vault, brain)
        zepto = ZeptoAccount(vault, login)
        settings = store.read(PhoneSettings.self, PhoneStore.choices) ?? PhoneSettings()
        store.openEarly()
        history = store.read([Turn].self, "history.json") ?? []
        spending = store.read([PhoneSpent].self, "spending.json") ?? []
        lately = store.read(Lately.self, "lately.json") ?? Lately()
        macVoices = store.read([MacVoice].self, "voices.json") ?? []
        plan = store.read(PlanUse.self, "plan.json")
        keys = Set(Self.companies.map(\.0).filter { vault.read($0) != nil })
        pairing = vault.read("mac-pairing").flatMap(Pairing.init(code:))
        mac = pairing == nil ? .none : .away
        mine = store.read([Float].self, PhoneStore.voice)
        knowsMyVoice = mine != nil
        shut = Set(Self.files.filter(store.isShut))
        startedLocked = hands.isLocked
        tellWhatMoved()
    }

    /// A file that couldn't be read is still kept, so there is something to delete.
    public private(set) var hasOldHistory = false
    @ObservationIgnored private var toldOfVoice = false
    private func tellWhatMoved() {
        hasOldHistory = store.hasOld("history.json")
        var news = store.news()
        // While the iPhone is locked, it may only be shut for now.
        if settings.onlyMyVoice, mine == nil, !hands.isLocked, !toldOfVoice, !news.contains(PhoneStore.lostVoice) { news.append(PhoneStore.lostVoice) }
        if news.contains(PhoneStore.lostVoice) { toldOfVoice = true }
        if !news.isEmpty { tell(news.joined(separator: ". ")) }
    }

    private static let files = [PhoneStore.choices, "history.json", "spending.json", "plan.json", "lately.json", "voices.json", PhoneStore.voice]
    /// What couldn't be read, because Friday was started while the iPhone was locked. Until it is read, nothing may be written over it.
    @ObservationIgnored private var shut: Set<String> = []
    /// The Keychain was locked then too.
    @ObservationIgnored private var startedLocked = false

    private func keep(_ value: some Encodable, _ name: String) { if !shut.contains(name) { store.write(value, name) } }

    /// The iPhone was unlocked: now all of it can be read.
    public func unlocked() {
        guard !shut.isEmpty || startedLocked, !hands.isLocked else { return }
        let old = shut
        shut = Set(Self.files.filter(store.isShut))
        func now(_ name: String) -> Bool { old.contains(name) && !shut.contains(name) }
        if now(PhoneStore.choices), let kept = store.read(PhoneSettings.self, PhoneStore.choices) { settings = kept; store.openEarly() }
        if now(PhoneStore.voice) { mine = store.read([Float].self, PhoneStore.voice); knowsMyVoice = mine != nil }
        if now("plan.json"), plan == nil { plan = store.read(PlanUse.self, "plan.json") }
        if now("voices.json"), macVoices.isEmpty { macVoices = store.read([MacVoice].self, "voices.json") ?? [] }
        if now("lately.json"), lately.place == nil, let kept = store.read(Lately.self, "lately.json") { lately = kept }
        // What came while it was locked goes after what was there.
        if now("history.json"), let kept = store.read([Turn].self, "history.json") { history = Array((kept + history).suffix(200)); keep(history, "history.json") }
        if now("spending.json"), let kept = store.read([PhoneSpent].self, "spending.json") {
            let new = spending
            spending = kept
            for one in new { add(one) }
        }
        tellWhatMoved()
        guard startedLocked else { return }
        startedLocked = false
        keys = Set(Self.companies.map(\.0).filter { vault.read($0) != nil })
        if pairing == nil, let kept = vault.read("mac-pairing").flatMap(Pairing.init(code:)) { (pairing, mac) = (kept, .away); callMac() }
    }

    /// For the star on the Lock Screen. Nothing there while Friday doesn't listen from there.
    public var glance: StarGlance? {
        guard waker != nil, settings.welcomed, isCalled || holds > 0 || settings.heyFriday && settings.heyFridayAway && settings.lockStar else { return nil }
        switch star {
        case .hidden, .done: if offered != nil { return .offering } else if star != .hidden { return .done }
        case .listening: return .listening
        case .thinking: return .thinking
        case .working: return .working
        case .asking(let ask): return ask.ears == .open || ask.ears == .notYou ? .listening : .asking
        case .needing: return .asking
        case .stopped: return .failed
        }
        return switch waking { case .on: .ready; case .starting: .starting; case .off, .trouble: .deaf }
    }

    /// What stands beside the star: what you said, or what came of it.
    public var glanceWords: String? {
        if glance == .offering { return offered }
        guard !hands.isLocked else { return nil }
        if isFromMac, agreeing == nil, missing == nil {
            // Nothing you said here belongs to it.
            return switch star { case .working(let words, _, _), .done(let words), .stopped(let words): words; default: nil }
        }
        guard isFromMac || !turns.isEmpty else { return nil }
        let last = turns.last ?? Turn(said: "")
        let words: String? = switch glance {
        case .thinking, .working: last.said.isEmpty ? nil : "\u{201C}\(last.said)\u{201D}"
        case .asking, .listening: agreeing.map { $0.ears == .soon ? "Sending" : $0.title } ?? missing
        case .done, .failed: last.answer.isEmpty ? nil : last.answer
        default: nil
        }
        return words.map { $0.count > 160 ? $0.prefix(159) + "\u{2026}" : $0 }
    }

    /// The question with its buttons, for the star outside of Friday. Not a long message: you wouldn't see all of what you say yes to. Then a tap opens Friday.
    public var glanceAsk: (ask: Ask, number: Int)? {
        guard !hands.isLocked, let agreeing, (agreeing.message?.count ?? 0) <= 110, agreeing.title.count <= 40, glance == .asking || glance == .listening else { return nil }
        return (agreeing.ask, asked)
    }

    /// The list it is on now, or that just ended: a star for each thing.
    public var list: [Errand.Line]? { isFromMac || star == .hidden && offered == nil ? nil : turns.last { $0.list != nil && ($0.id == turns.last?.id || $0.ending == .going) }?.list }

    /// Something that only goes on from the front. The star asks for the tap, or else a note.
    private func offer(_ tap: String, note: String, _ goOn: String, or open: String) async -> String {
        if isCalled { comes = (tap, note); return "One moment." }
        if glance != nil, hands.showsStar {
            offered = tap
            Task { try? await Task.sleep(for: .seconds(300)); if offered == tap { offered = nil } }
            return "Tap the star, and I'll \(goOn)."
        }
        return await hands.offer(note) ? "Tap my note, and I'll \(goOn)." : open
    }

    public var isBusy: Bool { work != nil }
    public var isAtRest: Bool { turns.isEmpty && !isListening && missing == nil }

    // MARK: Hearing

    /// The star, or Siri. `byItself`: a question waits, and nobody pressed anything. Then, and for every yes, it looks whose voice it is.
    public func listen(byItself: Bool = false) {
        if isListening { return stopListening() }
        guard work == nil || missing != nil || agreeing != nil else { return }
        mouth.hush()
        if agreeing == nil, missing == nil { isFromMac = false }
        (isListening, wasStopped) = (true, false)
        if settings.speaks { getVoiceReady() }
        let isYesOrNo = agreeing != nil, looks = (byItself || agreeing != nil || isCalled) && settings.onlyMyVoice
        let sends = agreeing.map { $0.ask.sends && !$0.byHand } ?? false
        if looks { getPrintReady() }
        if isYesOrNo { hears(agreeing?.ears == .notYou ? .notYou : .open) } else { show(.listening("")) }
        hearing = Task {
            // Stopped before it began: then the microphone stays closed.
            guard !Task.isCancelled else { return }
            var last = "", isWell = true, sound: [Float] = []
            do {
                for try await heard in ears.listen(settings.language, withSound: looks, sends ? .andBehind : .sentence) {
                    switch heard {
                    case .ready: if settings.sounds { mouth.play(.listen) }
                    case .words(let words, _): last = words; if !isYesOrNo { show(.listening(words)) }
                    case .loud(let loud, _): voice = loud
                    case .sound(let all): sound = all
                    case .missed, .before: break
                    }
                }
            } catch is CancellationError {} catch { tell(Self.plain(error)); (last, isWell) = ("", false) }
            // Only behind a yes may a "stop" still come.
            if !Task.isCancelled, WakeWord.answer(in: last) != true { ears.close() }
            var isYours = true
            if looks, !last.isEmpty, !Task.isCancelled { isYours = await isYou(Overheard(last, sound: sound), isAnswer: true) }
            deafUntil = .now
            // Cut off, and by now it may listen again already.
            guard !Task.isCancelled else { return }
            defer { if agreeing?.ears != .soon { ears.close() } }
            (isListening, voice) = (false, 0)
            hearing = nil
            let said = last.trimmingCharacters(in: .whitespacesAndNewlines)
            // You said its name again, because iOS had heard it but Friday wasn't there yet. That isn't what you want from it.
            if isCalled, WakeWord.request(in: said) == "" { return listen() }
            // "I'll answer": the answer itself comes next.
            if missing != nil, !said.isEmpty, WakeWord.reply(in: said) == nil { return listen() }
            if agreeing != nil {
                if !byItself { bySpeech = true }
                // You called Friday for something of your own.
                if isFromMac, isYours, isCalled || called != nil, !said.isEmpty, WakeWord.answer(in: said) == nil { return say(said, bySpeech: true) }
                guard said.isEmpty else { return answered(said, isYours: isYours) }
                hears(.off)
            }
            guard isYours else {
                // The iPhone takes many a sound for its name, and then somebody else talks on. That was no wish.
                if isCalled, missing == nil { turnedAway = .now }
                show(waiting)
                return askAgain("I'm not sure that was you.")
            }
            guard said.isEmpty else { if looks { turnedAway = nil }; return say(said, bySpeech: true) }
            if case .listening = star { show(waiting) }
            if isWell, !wasStopped { askAgain("I didn't hear you.") }
        }
    }

    /// What was heard so far counts.
    public func stopListening() { wasStopped = true; ears.stop() }

    /// How long "stop" still counts.
    var moment = Ask.moment
    /// By your finger, so you don't want to be asked again.
    private var wasStopped = false
    /// It has asked the question that waits a second time.
    private var askedAgain = false
    /// Nobody answered this one. "From Mumbai", a minute later, still makes sense.
    private var left: (turn: UUID, question: String)?

    /// You spoke before, so you may have no hand free. It asks once more, and then leaves it.
    private func askAgain(_ why: String) {
        guard let question = agreeing?.title ?? missing else { return }
        guard bySpeech else {
            // You typed the wish. It listens a second time, and then leaves it to your finger.
            guard agreeing != nil, !askedAgain, hearsTyped else { return hears(.off) }
            askedAgain = true
            return listen(byItself: true)
        }
        guard askedAgain else {
            askedAgain = true
            Task {
                guard await speak("\(why) \(question)") else { return }
                if agreeing != nil || missing != nil, !isListening { listen(byItself: true) }
            }
            return
        }
        // In front of you, it may wait: you can tap or type. And the Mac still asks too.
        guard !hands.isInFront, !isFromMac else { return hears(.off) }
        // No answer means no.
        if agreeing != nil { return agree(false) }
        (missing, whole) = (nil, nil)
        if choosing != nil { return chose(nil) }
        if let onMac, let call { call.send(.words(id: onMac.id, question: asked, nil)); return show(.working("Leaving it", proven: 0, of: 1)) }
        guard let last = turns.last else { return }
        left = (last.id, question)
        end(last.id, "I got no answer, so I left it", .failed)
    }

    /// What its ears do while a yes or no waits.
    private func hears(_ ears: Ask.Ears) {
        guard agreeing != nil else { return }
        agreeing?.ears = ears
        show(waiting)
    }

    /// It listens for a yes or no although you typed. Never the first time the microphone is used: iOS would ask you about it right then.
    private var hearsTyped: Bool { settings.hearsAnswers && ears.isAllowed && hands.isInFront }

    /// A spoken yes or no. The same rules as on the Mac.
    private func answered(_ said: String, isYours: Bool) {
        guard let now = agreeing else { return }
        // Anything unclear isn't a yes.
        guard let clear = WakeWord.answer(in: said) else { hears(.off); return askAgain("Please say yes or no.") }
        // Anybody may say no.
        guard clear else { return agree(false) }
        guard mayAnswer else { hears(.off); Task { await speak("Unlock your iPhone for that") }; return }
        if now.byHand { return hears(.byHand) }
        guard isYours else { hears(.notYou); return askAgain("I'm not sure that was you.") }
        guard now.ask.sends else { return agree(true) }
        lastMoment()
    }

    /// It sends in two seconds, unless you say "stop" or press ✕.
    private func lastMoment() {
        hears(.soon)
        (isListening, wasStopped) = (true, false)
        // From right behind the yes on. It begins here, so that whoever cuts it off closes the microphone too.
        let sound = ears.listen(settings.language, withSound: false, .fromBehind)
        hearing = Task {
            var last = "", saidAt: ContinuousClock.Instant?, loudAt: ContinuousClock.Instant?, since: ContinuousClock.Instant?, newest: ContinuousClock.Instant?
            // `at` is `nil` for what waited behind the yes.
            var pieces: [(loud: Double, at: ContinuousClock.Instant?)] = [], hasGap = false, hasEnded = false
            let hear = Task {
                do {
                    for try await heard in sound {
                        switch heard {
                        case .words(let words, let at):
                            (last, saidAt) = (words, at)
                            if WakeWord.answer(in: words) == false { agree(false) }
                        case .loud(let loud, let at):
                            (since, newest) = (since ?? at, at)
                            pieces.append((loud, at))
                            if loud > 0.15 { loudAt = at }
                        // It counts as loud or not, but the two seconds are still to come.
                        case .before(let loud):
                            pieces.append((loud, nil))
                            if loud > 0.15 { loudAt = .now }
                        case .missed: hasGap = true
                        case .ready, .sound: break
                        }
                    }
                } catch {}
                hasEnded = true
            }
            defer { hear.cancel(); if !Task.isCancelled { ears.close() } }
            // The moment begins when the microphone hears: some start late. Only a sound made after its end proves that it heard all of it.
            @MainActor func isOver() -> Bool { if let since, let newest { newest - since >= .seconds(moment) } else { false } }
            let latest = Date.now.addingTimeInterval(moment + 3)
            while !Task.isCancelled, !hasEnded, !isOver(), .now < latest { try? await Task.sleep(for: .milliseconds(20)) }
            // Somebody is just saying something. It takes a moment until that is a word.
            if last.isEmpty, let loudAt, .now - loudAt < .seconds(0.7) { try? await Task.sleep(for: .seconds(0.9)) }
            let isWhole = !hasEnded && isOver()
            if !last.isEmpty || loudAt != nil, !Task.isCancelled { ears.stop(); await hear.value }
            guard !Task.isCancelled, agreeing?.ears == .soon else { return }
            // Only silence sends: heard to the end, without a hole, and nothing loud that never became a word. Behind a second yes, too.
            let levels = pieces.map(\.loud), rest = pieces.filter { one in saidAt.map { said in one.at.map { $0 > said } ?? true } ?? true }.map(\.loud)
            if isWhole, !hasGap, !wasStopped, last.isEmpty || WakeWord.answer(in: last) == true, !Self.stoodOut(rest, in: levels) { return agree(true) }
            doubt()
        }
    }

    /// Was that still a yes? Better ask again.
    private func doubt() {
        cancelListening()
        hears(.off)
        askAgain("Please say yes or no.")
    }

    /// Whether something was louder than the room, and longer than a click. A street is loud all the time.
    static func stoodOut(_ some: [Double], in all: [Double]) -> Bool {
        let limit = max(0.15, 2 * (all.sorted().dropFirst(all.count / 2).first ?? 0))
        return zip(some, some.dropFirst()).contains { min($0, $1) > limit }
    }

    private func cancelListening() {
        hearing?.cancel(); hearing = nil
        ears.close()
        (isListening, voice) = (false, 0)
    }

    // MARK: Called from outside

    /// With "Hey Friday" off, or without the microphone, iOS's own listening starts nothing here either. Only Friday's switch counts, wherever the call comes from.
    public var takesCalls: Bool {
        unlocked()
        return !settings.welcomed || settings.heyFriday && !ears.isRefused
    }

    /// Who woke it last, and when. No words.
    public enum Wake: Equatable, Sendable { case ownEars(Date), iPhone(Date) }
    public private(set) var lastWake: Wake?

    /// iOS heard "Hey Friday" itself, or you pressed a button for it. Friday is behind then, or wasn't even running.
    /// It listens, does it, and stays until you could read the answer. True: it must come to the front to go on.
    public func calledFromOutside(stays: Double = 6) async -> Bool {
        unlocked()
        guard settings.welcomed else { return true }
        guard !isCalled, takesCalls else { return false }
        lastWake = .iPhone(.now)
        if missing != nil { mineFirst() }
        // Its own ears were quicker, and it asks for the tap already. Now it may go on without.
        if offered != nil, let last = turns.last, last.date.timeIntervalSinceNow > -10 { return true }
        (isCalled, calledAt, comes) = (true, .now, nil)
        // Friday may just have been started for this.
        if settings.speaks { getVoiceReady() }
        if settings.onlyMyVoice, mine != nil, let waker { Task { await waker.ready() } }
        defer {
            isCalled = false
            // Behind another app and not listening any more, iOS stops Friday in a moment.
            if !hands.isInFront, awake == nil { hangUp() }
        }
        let last = turns.last?.id
        if waking == .on, !isListening, work == nil {
            // Its own ears may hear the same words just now, and what comes after them. Listening twice would cut that in half.
            show(.listening(""))
            for _ in 0..<25 where !isListening && work == nil && turns.last?.id == last && !wasMistaken(since: calledAt) { try? await Task.sleep(for: .milliseconds(100)) }
            // They heard something else at that moment. The iPhone took it for its name.
            if wasMistaken(since: calledAt.addingTimeInterval(-1.5)), !isListening, work == nil, turns.last?.id == last { show(waiting); return false }
        }
        if !isListening, work == nil, turns.last?.id == last { listen() }
        var still = 0.0
        while comes == nil || isBusy, still < stays {
            try? await Task.sleep(for: .milliseconds(100))
            still = isListening || isSpeaking || isBusy ? 0 : still + 0.1
            // Swiped away, it wasn't listening for its name any more. From now on it can again.
            if awake == nil, !isListening { updateWaking() }
        }
        return comes != nil
    }

    /// The last sentence without its name that its own ears heard: when it began, and when they knew. No words.
    @ObservationIgnored private var other: (since: Date, known: Date)?
    /// The iPhone called while somebody said something else.
    private func wasMistaken(since date: Date) -> Bool { other.map { $0.since < calledAt && $0.known > date } ?? false }

    /// How many of iOS's calls aren't over yet. iOS looks for the star at the very end of each, and ends Friday if the star went a moment before.
    private var holds = 0
    public func holdStar() { holds += 1 }
    public func letGoOfStar(after seconds: Double = 3) { Task { try? await Task.sleep(for: .seconds(seconds)); holds -= 1 } }

    /// Closes the microphone that waits for its name. `updateWaking` opens it again.
    public func deafen() {
        guard awake != nil else { return }
        awake?.cancel(); awake = nil
        waker?.close()
        waking = .off
    }

    /// iOS didn't let it come to the front, so it takes a tap after all.
    public func staysBehind() async {
        guard let comes else { return }
        self.comes = nil
        _ = await offer(comes.tap, note: comes.note, "", or: "")
    }

    // MARK: Hey Friday

    /// Starts or stops listening for its name, whichever is right now.
    public func updateWaking() {
        let should = waker != nil && (lesson != nil || settings.heyFriday && settings.welcomed && (hands.isInFront || settings.heyFridayAway))
        guard should != (awake != nil) else { return }
        guard should, let waker else { return deafen() }
        waking = .starting
        awake = Task {
            do {
                let sentences = try await waker.open(settings.language)
                guard !Task.isCancelled else { return }
                waking = .on
                if settings.onlyMyVoice, mine != nil { Task { await waker.ready() } }
                for await one in sentences { await overheard(one) }
                guard !Task.isCancelled else { return }
                waking = .off
            } catch {
                guard !Task.isCancelled else { return }
                waking = .trouble(Self.plain(error))
            }
            // Coming back to the app, or the switch, tries again.
            awake = nil
            pupil?.resume(returning: nil); pupil = nil
        }
    }

    private func overheard(_ one: Overheard) async {
        if let pupil { self.pupil = nil; return pupil.resume(returning: one.sound) }
        // Right behind "Hey Friday, send it" these ears may hear the "stop", before the others are open. Anybody may say it, and anything but another yes is doubt.
        if agreeing?.ears == .soon {
            let clear = WakeWord.answer(in: one.words)
            if clear == false { agree(false) } else if clear == nil, one.since > deafUntil { doubt() }
            return
        }
        // Without any words it was a noise, or they aren't sure. Then the iPhone may be right.
        other = one.words.isEmpty || WakeWord.isNamed(in: one.words, anywhere: true) ? nil : (one.since, .now)
        // "Hey Friday", a breath, "open WhatsApp": the second half came while it was still getting ready to listen.
        if let called, one.since > called.since, one.since < called.until, lesson == nil, work == nil, !isSpeaking, case let more = WakeWord.request(in: one.words) ?? one.words, !more.isEmpty {
            // Somebody else's words leave it listening to you.
            guard await isYou(one), self.called != nil, work == nil else { return }
            return say(more, bySpeech: true)
        }
        // Not its own voice, and not what you are saying to it already.
        guard lesson == nil, !isListening, !isSpeaking, one.since > deafUntil else { return }
        let request = WakeWord.request(in: one.words), isStop = WakeWord.isNeverMind(request ?? one.words)
        // Anybody may stop it.
        if work != nil, agreeing == nil, missing == nil { if isStop { stop() }; return }
        guard let request else { return }
        guard await isYou(one) else { return turnedAway = .now }
        turnedAway = nil
        guard awake != nil, !isListening else { return }
        lastWake = .ownEars(.now)
        // Whoever calls Friday wants something. That isn't the word the Mac waits for.
        if missing != nil { mineFirst() }
        guard request.isEmpty else { return say(request, bySpeech: true) }
        listen()
        called = (one.since, .now.addingTimeInterval(4))
    }

    /// The first look at a voice takes seconds, and behind a "send it" it has only two.
    private func getPrintReady() {
        guard settings.onlyMyVoice, mine != nil, warming == nil else { return }
        warming = Task { await waker?.ready(); warming = nil }
    }

    private func isYou(_ one: Overheard, isAnswer: Bool = false) async -> Bool {
        guard settings.onlyMyVoice else { return true }
        // Without your print nobody is you.
        guard let mine, let waker else { return false }
        return await waker.isSame(one.sound, as: mine, isAnswer: isAnswer)
    }

    private func changed(_ old: PhoneSettings) {
        if old.language != settings.language, awake != nil { awake?.cancel(); awake = nil; waker?.close() }
        if (old.heyFriday, old.heyFridayAway, old.welcomed, old.language) != (settings.heyFriday, settings.heyFridayAway, settings.welcomed, settings.language) { updateWaking() }
    }

    /// When it came to the front only to go on to another app.
    private var movedOn = Date.distantPast

    /// The app comes to the front.
    public func cameBack() {
        unlocked()
        callMac()
        updateWaking()
        hands.takeBackOffer()
        if comes != nil || offered != nil { movedOn = .now }
        (offered, comes) = (nil, nil)
        // Said from another app, "open WhatsApp" needs one tap on a note. Not while it is on its way there: the question would be in front of it.
        // iOS may say twice that it came to the front, so this looks at the time.
        if movedOn.timeIntervalSinceNow < -5, settings.heyFriday, settings.heyFridayAway, settings.welcomed { Task { await hands.mayOffer() } }
        if let one = laterSaid {
            laterSaid = nil
            if one.date.timeIntervalSinceNow > -300 { mineFirst(); say(one.said, bySpeech: bySpeech) }
        }
        if let one = later {
            later = nil
            if one.date.timeIntervalSinceNow > -300, let url = URL(string: one.link) {
                let turn = turns.last?.id
                Task {
                    let isOpen = await hands.open(url)
                    if let number = one.line, let turn { tick(turn, number, isOpen ? .done : .failed, isOpen ? "Opened" : "I couldn't open it") }
                    if !isOpen { tell("I couldn't open \(one.app). Is it on this iPhone?") }
                }
            }
        } else if let one = rest, work == nil {
            // Looking for a flight takes longer than opening an app.
            if one.date.timeIntervalSinceNow > (one.isLong ? -1800 : -300) { goOn(one) } else { leaveRest() }
        }
    }

    /// Another app is in front, or the iPhone is locked.
    public func wentAway() {
        updateWaking()
        if awake == nil { hangUp() }
    }

    public static let lines = ["Hey Friday, what can you do for me today?", "I would like you to know my voice, and nobody else's.", "Remind me to call the bank tomorrow morning."]

    /// You read three sentences. Their sound isn't kept.
    public func learnMyVoice() async throws {
        guard let waker, lesson == nil, work == nil else { return }
        cancelListening(); mouth.hush()
        lesson = (Self.lines[0], 0)
        defer { lesson = nil; deafUntil = .now; updateWaking() }
        updateWaking()
        var sounds: [[Float]] = []
        for (place, line) in Self.lines.enumerated() {
            lesson = (line, Double(place) / Double(Self.lines.count))
            let limit = Task { try? await Task.sleep(for: .seconds(20)); if !Task.isCancelled { pupil?.resume(returning: nil); pupil = nil } }
            let sound: [Float]? = awake == nil ? nil : await withCheckedContinuation { pupil = $0 }
            limit.cancel()
            if case .trouble(let why) = waking { throw PhoneTrouble(why) }
            guard let sound, sound.count > 16000 else { throw PhoneTrouble("I didn't hear you well. Please try again") }
            sounds.append(sound)
        }
        let new = try await waker.learn(sounds)
        // It takes the place of one that couldn't be read.
        if shut.remove(PhoneStore.voice) != nil { store.forget(PhoneStore.voice) }
        keep(new, PhoneStore.voice)
        store.forgetOld(PhoneStore.voice)
        (mine, knowsMyVoice, turnedAway) = (new, true, nil)
        settings.onlyMyVoice = true
    }

    public func forgetMyVoice() {
        shut.remove(PhoneStore.voice)
        store.forget(PhoneStore.voice)
        (mine, knowsMyVoice, turnedAway) = (nil, false, nil)
        settings.onlyMyVoice = false
    }

    // MARK: Doing

    public func say(_ said: String, bySpeech: Bool = false) {
        let said = said.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !said.isEmpty else { return }
        cancelListening()
        mouth.hush()
        self.bySpeech = bySpeech
        let plain = said.lowercased().tidy
        if agreeing != nil {
            // After "Hey Friday", and whose voice that was is known. Typed, it is by hand.
            let clear = WakeWord.answer(in: said)
            // Not an answer to the Mac, so it is a wish of yours.
            if isFromMac, clear == nil { return start(said: said) }
            // "Add bread too", while it asks whether to pay: no is the answer, and then the bread.
            if clear == nil, deciding != nil, agreeing?.byHand == true, agreeing?.place == "Zepto", (atZepto(said) ?? Order.read(said, usual: usual)).isAnotherWish {
                next = said
                return agree(false)
            }
            if bySpeech { return answered(said, isYours: true) }
            guard let clear else { return hears(.off) }
            return agree(clear)
        }
        if missing != nil {
            if isFromMac {
                guard mayAnswer else { Task { await speak("Unlock your iPhone for that") }; return }
                missing = nil
                return tellMac(WakeWord.isNeverMind(said) ? .stop(id: ToPhone.macsOwn) : .words(id: ToPhone.macsOwn, question: asked, said), "Going on")
            }
            if WakeWord.isNeverMind(said) || ["stop", "cancel"].contains(plain) { return stop() }
            if choosing != nil { missing = nil; show(.thinking(said)); return chose(said) }
            // The Mac asked.
            if let onMac, let call { missing = nil; call.send(.words(id: onMac.id, question: asked, said)); return show(.thinking(said)) }
            if let whole {
                (missing, self.whole) = (nil, nil)
                turns.removeLast()
                return start(said: Self.join(whole, said))
            }
        }
        guard work == nil else { return }
        if ["stop", "cancel", "never mind", "nevermind"].contains(plain) { return show(.hidden) }
        start(said: said)
    }

    /// "Set an alarm at " and "at seven" become one sentence.
    static func join(_ whole: String, _ said: String) -> String {
        var said = said
        if let last = whole.split(separator: " ").last, let found = said.first(#"^(at|for|to|called)\b ?"#), ["at", "for", "to", "called"].contains(last.lowercased()) { said.removeSubrange(found.range) }
        return whole + said
    }

    private func start(said: String, order: Order? = nil, picture: (png: Data, words: @Sendable () async -> String)? = nil) {
        mineFirst()
        aside = nil
        // What waited for a tap belongs to the request before.
        leaveRest()
        (offered, comes, later, laterSaid) = (nil, nil, nil, nil)
        called = nil
        turns.append(Turn(said: said))
        let id = turns[turns.count - 1].id
        show(.thinking(said))
        work = Task {
            do {
                if let picture { try await look(said, picture.png, words: picture.words, id) } else { try await perform(order ?? elsewhere(said) ?? atZepto(said) ?? there(said) ?? Order.read(said, usual: usual), said, id) }
            } catch is CancellationError {} catch { end(id, Self.plain(error), .failed) }
            // Stopped: what is here now may belong to what you said next.
            guard !Task.isCancelled else { return }
            (gathered, line, work) = (nil, nil, nil)
            if let said = next { next = nil; say(said, bySpeech: bySpeech) }
        }
    }

    /// Where a message goes if you name no app.
    private var usual: Order.Messenger { Order.Messenger(rawValue: settings.messenger) ?? .messages }

    /// "No, on WhatsApp": the message you just had written, in the app you meant.
    private func elsewhere(_ said: String) -> Order? {
        guard let last = lastMessage, last.date.timeIntervalSinceNow > -300, let app = Order.elsewhere(said) else { return nil }
        // You said it once, so the next one goes there too.
        if app != .mail { settings.messenger = app.rawValue }
        return .message(app, to: last.who, last.what)
    }

    /// What you want in the app you were in a moment ago.
    private func there(_ said: String) -> Order? {
        guard lately.date.timeIntervalSinceNow > -600, let place = Order.Finder.named(lately.place), let whole = Order.said(said, in: place) else { return nil }
        // Only what would go to the web, to an AI or to another player. "Find my reminders" is clear by itself.
        switch Order.read(said, usual: usual) {
        case .site, .ask, .find(.web, _), .find(.youTube, _): break
        default: return nil
        }
        let order = Order.read(whole, usual: usual)
        if case .ask = order { return nil }
        return order
    }

    /// The app that comes up now, if it can be searched.
    private func isIn(_ place: String?) {
        (lately.place, lately.date) = (Order.Finder.named(place).flatMap { $0 == .web ? nil : $0.rawValue }, .now)
        if settings.keepsHistory { keep(lately, "lately.json") }
    }

    /// What was said before, also before Friday was closed. "New talk" begins from nothing.
    private var earlier: [Turn] {
        let here = Set(turns.map(\.id)), since = max(lately.fresh, .now.addingTimeInterval(-1800))
        // Whoever holds your locked iPhone gets no answers about it.
        return (hands.isLocked ? [] : history.filter { !here.contains($0.id) && $0.date > since }) + turns.dropLast()
    }

    /// Our own troubles are written for you. The system's are not.
    private static func plain(_ error: any Error) -> String {
        error is PhoneTrouble || error is LinkTrouble || error is BrainTrouble || error is CantSee ? "\(error)".sentence : "That didn't work. The iPhone says: \(error.localizedDescription)"
    }

    /// For Siri: the answer in words, without a sound or a window. What needs another app waits for you to open Friday.
    public func quietly(_ said: String) async -> String {
        guard work == nil else { return "I'm still busy with something else" }
        let order = atZepto(said) ?? Order.read(said, usual: usual)
        // It asks before it changes your cart, and Siri doesn't wait for an answer.
        let asks: (Order) -> Bool = { switch $0 { case .buy, .basket(.empty), .basket(.remove), .basket(.pay): true; default: false } }
        if case .several(let all) = order, all.contains(where: asks) { return "Open me for that, because I have to ask you something first" }
        if asks(order) { return "Open me for that, because I have to ask you something first" }
        switch order {
        case .several(let all) where !all.contains(where: \.leaves): break
        case .several: return "Open me for that, because it needs another app"
        case _ where !order.leaves:
            if case .mac = order { return "Open me for that, because it needs another app" }
            if case .missing(let question, _) = order { return "\(question) Please say it all in one go" }
        default: return "Open me for that, because it needs another app"
        }
        isQuiet = true
        defer { isQuiet = false }
        start(said: said)
        await work?.value
        return turns.last?.answer ?? "That didn't work"
    }

    /// `words`: what the phone itself can read in the picture. That takes a moment, so it is only asked for if it's needed.
    public func ask(about png: Data, words: @escaping @Sendable () async -> String, _ question: String) {
        guard work == nil else { return }
        mouth.hush()
        bySpeech = false
        start(said: question.isEmpty ? "What is this?" : question, picture: (png, words))
    }

    // MARK: Zepto

    private func atZepto(_ said: String) -> Order? {
        let isJust = atZeptoSince.timeIntervalSinceNow > -300
        return isJust || zepto.isConnected ? Order.atZepto(said, isJust: isJust) : nil
    }

    /// From the cart to Zepto's page for paying. `added`: what just went in, with `isFresh` in a list. `missed`: what should be in it, too, but isn't. The order needs your press, and on that page everything is yours to do.
    private func pay(_ id: UUID, after added: String? = nil, isFresh: Bool = false, without missed: [String] = []) async throws {
        let first = added.map { $0 + " " } ?? ""
        do {
            guard case .due(let due, let isNew) = try await errand.pay(isFresh: isFresh || added != nil, without: missed) else {
                return end(id, "\(first)Nothing is ordered. It stays in the cart I keep at Zepto, which the Zepto app doesn't show. Say \u{201C}pay for my Zepto cart\u{201D} when you want it.", added == nil ? .answered : .done)
            }
            let number = due.number.flatMap { $0.count <= 16 ? " \($0)" : nil } ?? "", what = "\(first)\(isNew ? "The order\(number) is placed" : "That order\(number) is waiting"), \(ZeptoThing.rupees(due.total)) to pay."
            if Task.isCancelled {
                // You stopped it too late for that.
                if isNew { tell("\(what) You stopped me after that. Say \u{201C}pay for my Zepto order\u{201D}, or cancel it in the Zepto app") }
                throw CancellationError()
            }
            guard let link = due.link.flatMap(URL.init(string:)) else { return end(id, "\(what) But Zepto gave me no page for paying. Look in the Zepto app, under your orders.", .failed) }
            guard hands.isInFront else {
                later = (link.absoluteString, "Zepto's page", .now, line?.id)
                return end(id, "\(what) " + (await offer("Tap to pay at Zepto", note: "Tap to pay at Zepto", "open the page for it", or: "Open me, and I'll show you the page for it.")), .answered)
            }
            if await hands.open(link) { end(id, "\(what) Here is Zepto's page for it. You pay there.", .done) } else { end(id, "\(what) But I couldn't open the page for it.", .failed) }
        } catch let trouble as PhoneTrouble {
            if Task.isCancelled {
                if let doubt = zepto.doubt, doubt.timeIntervalSinceNow > -90 { tell("\(trouble)") }
                throw CancellationError()
            }
            guard added != nil else { throw trouble }
            end(id, "\(first)But I can't take you to paying. \("\(trouble)".tidy.sentence).", .failed)
        }
    }

    /// A cart there needs a connected Zepto. Without one it says so and asks what you want, before anything begins.
    /// `nil`: nothing is left to do now.
    private func ready(_ all: [Order], _ said: String, _ id: UUID) async throws -> [Order]? {
        guard !hands.isLocked, all.contains(where: \.fillsCart) else { return all }
        zepto.look()
        guard !zepto.isConnected else { return all }
        guard !isQuiet else { throw PhoneTrouble("\(zepto.why). Open me for that") }
        switch try await connect("\(zepto.why), so I can't put anything in a cart there", said, id) {
        case .connected: return all
        case .search: return all.map { if case .buy(let what, _) = $0 { .find(.zepto, what) } else { $0 } }
        case .later: return nil
        case .left:
            guard all.contains(where: { !$0.fillsCart }) else { end(id, "I left it, so nothing is in a cart", .answered); return nil }
            return all
        }
    }

    private enum Door { case connected, search, left, later }

    /// Says why it can't go on, and what you can do about it.
    private func connect(_ why: String, _ said: String, _ id: UUID) async throws -> Door {
        guard hands.isInFront else {
            // Zepto's page only comes up in front. Then it asks.
            laterSaid = (said, .now)
            end(id, "\(why). " + (await offer("Tap to connect Zepto", note: "Tap to connect Zepto", "help you with that", or: "Open me, and I'll help you with that.")), .answered)
            return .later
        }
        switch await pick("\(why). What shall I do?", ["Connect Zepto", "Only open the search in the Zepto app"], "\(why). Shall I connect it, or only open the search in the Zepto app?", yes: 0) {
        case 0: break
        case 1: return .search
        default: try Task.checkCancellation(); return .left
        }
        try Task.checkCancellation()
        show(busy("Connecting Zepto"))
        await withCheckedContinuation { (connecting, connectsZepto) = ($0, true) }
        try Task.checkCancellation()
        guard zepto.news?.isGood == true, zepto.isConnected else { throw PhoneTrouble(zepto.news?.words ?? "Zepto isn't connected") }
        return .connected
    }

    /// Zepto's page is done, or you closed it.
    public func zeptoCameBack() {
        let go = connecting
        (connecting, connectsZepto) = (nil, false)
        go?.resume()
    }

    /// `isAgain`: with a new login it still wasn't possible, so it doesn't ask for one once more.
    private func fill(_ what: String, _ count: Int, _ said: String, _ id: UUID, isAgain: Bool = false) async throws -> ZeptoErrand.Came? {
        do { return try await errand.add(what, count) } catch let stuck as ZeptoErrand.Stuck {
            guard gathered == nil else { throw PhoneTrouble("\(stuck)" + (stuck.needsLogin ? ". Connect it again in Settings, under Zepto" : "")) }
            if stuck.needsLogin, !isAgain {
                switch try await connect("\(stuck)", said, id) {
                case .connected: return try await fill(what, count, said, id, isAgain: true)
                case .search: break
                case .left: return ZeptoErrand.Came(words: "I left it, so nothing was added", isDone: false)
                case .later: return nil
                }
            } else {
                // The search in its app is still there.
                guard !stuck.isOffline, await decide("Look in the Zepto app?", "\(stuck).", "Open Zepto", "\(stuck). Shall I open the Zepto app?") else { try Task.checkCancellation(); throw PhoneTrouble("\(stuck)") }
            }
            try await perform(.find(.zepto, what), said, id)
            return nil
        }
    }

    /// The cart that counts is the one you see in the Zepto app, and no app can fill that from outside. So Friday opens Zepto on what you want, and you tap Add. Its own cart only if you chose it in Settings.
    private func inZeptoApp(_ order: Order) -> Order {
        guard !settings.fillsOwnCart else { return order }
        switch order {
        case .buy(let what, _): return .find(.zepto, what)
        case .fill(let words, let inner, let clock): return .fill(words, like: inZeptoApp(inner), clock)
        case .several(let all):
            let all = inZeptoApp(all)
            return all.count == 1 ? all[0] : .several(all)
        default: return order
        }
    }
    private func inZeptoApp(_ all: [Order]) -> [Order] {
        guard !settings.fillsOwnCart else { return all }
        let all = all.map { inZeptoApp($0) as Order }
        // The page with what you want stays in front, instead of the first page of Zepto.
        return all.contains { if case .find(.zepto, _) = $0 { true } else { false } } ? all.filter { if case .basket = $0 { false } else { true } } : all
    }

    private func perform(_ order: Order, _ said: String, _ id: UUID) async throws {
        var order = inZeptoApp(order)
        // In a list that is asked once, before it begins.
        if gathered == nil, order.fillsCart {
            let all = if case .several(let all) = order { all } else { [order] }
            guard let all = try await ready(all, said, id) else { return }
            order = all.count == 1 ? all[0] : .several(all)
        }
        if order.isAtZepto {
            atZeptoSince = .now
            isIn(Order.Finder.zepto.rawValue)
        }
        func did(_ did: Did) {
            if let undo = did.undo {
                // Several steps are taken back together, the last one first.
                let before = undoing?.turn == id ? undoing?.undo : nil
                (undoing, canUndo) = ((id, { await undo(); await before?() }), id)
            }
            end(id, did.words, .done)
        }
        /// A number you say yourself needs no look into your contacts.
        func one(_ who: String) async -> (name: String, number: String)? {
            if who.first(#"^(him|her|them)(?: again| back)?$"#) != nil { return lastPerson }
            let isNumber = who.filter(\.isNumber).count >= 3 && who.allSatisfy { $0.isNumber || " +-()".contains($0) }
            let found = isNumber ? (who, who.filter { $0.isNumber || $0 == "+" }) : await hands.number(of: who)
            if let found { lastPerson = found }
            return found
        }
        func open(_ link: String, _ words: String, or trouble: String, in app: String) async {
            isIn(app)
            guard hands.isInFront else {
                later = (link, app, .now, line?.id)
                return end(id, await offer("Tap to open \(app)", note: "Tap to go on in \(app)", "go on in \(app)", or: "\(app) only opens from the front. Open me, and I'll go on."), .answered)
            }
            if let url = URL(string: link), await hands.open(url) { end(id, words, .done) } else { end(id, trouble, .failed) }
        }
        func came(_ came: ZeptoErrand.Came) { end(id, came.words, came.isDone ? .done : .answered) }
        if hands.isLocked {
            // Whoever is near could ask.
            switch order {
            case .agenda, .reminders, .message, .words, .chat, .call, .mac, .drop, .move, .instead, .buy, .basket: throw PhoneTrouble("Unlock your iPhone for that")
            default: break
            }
        }
        switch order {
        case .remind(let what, let date): did(try await hands.remind(what, at: date))
        case .event(let title, let date, let minutes): did(try await hands.event(title, at: date, minutes: minutes))
        case .timer(let seconds): did(try await hands.timer(seconds))
        case .alarm(let date): did(try await hands.alarm(date))
        case .agenda(let day): end(id, try await hands.agenda(day), .answered)
        case .message(let app, let who, let what):
            lastMessage = (who, what, .now)
            let person = await who.asyncMap { await one($0) } ?? nil
            let link = Self.link(app, person?.number, what)
            // WhatsApp only opens the right chat with the country's number.
            let isPicked = person != nil && (app == .messages || app == .whatsApp && person!.number.contains("+"))
            let to = isPicked ? " to \(person!.name)" : ""
            let words = app != .mail && !isPicked ? "It's written in \(app.rawValue). Pick who gets it, and press send." : "Your message\(to) is written in \(app.rawValue). You press send."
            await open(link.absoluteString, words, or: "I couldn't open \(app.rawValue). Is it on this iPhone?", in: app.rawValue)
        case .words(let app, let words, let other):
            // The longest name wins: "Mum Smith" before "Mum".
            let all = words.split(separator: " ").map(String.init)
            for count in stride(from: min(3, all.count), to: 0, by: -1) {
                let who = all.prefix(count).joined(separator: " ").trimmingCharacters(in: .punctuationCharacters), what = all.dropFirst(count).joined(separator: " ")
                guard await one(who) != nil else { continue }
                return try await perform(what.isEmpty ? .missing("What should it say?", whole: "text \(who) on \(app.rawValue): ") : .message(app, to: who, what.sentence), said, id)
            }
            try await perform(other, said, id)
        case .chat(let app, let who, let isCall):
            guard let (name, number) = await one(who) else { throw PhoneTrouble("I didn't find one clear number for \(who) in your contacts") }
            guard app == .messages || number.contains("+") else { throw PhoneTrouble("\(name)'s number needs its country code, like +91, in your contacts. Without it \(app.rawValue) can't find the chat") }
            await open(Self.chat(app, number).absoluteString, isCall ? "Here is \(name) in \(app.rawValue). The call button is yours to press." : "Opened \(name) in \(app.rawValue)", or: "I couldn't open \(app.rawValue). Is it on this iPhone?", in: app.rawValue)
        case .call(let who):
            guard let (name, number) = await one(who) else { throw PhoneTrouble("I didn't find one clear number for \(who) in your contacts") }
            await open("tel:\(number.filter { $0.isNumber || $0 == "+" })", "Calling \(name)", or: "This iPhone can't make that call", in: "Phone")
        case .site(let site): await open(site.url.absoluteString, "Opened \(site.name)", or: "I couldn't open that", in: "your browser")
        case .map(let place):
            var link = URLComponents(string: "https://maps.apple.com/")!
            let isNear = place.lowercased().hasSuffix("near me") || place.lowercased().hasSuffix("nearby")
            link.queryItems = [.init(name: isNear ? "q" : "daddr", value: place)]
            await open(link.string ?? "", isNear ? "Here is what Maps found" : "The way to \(place) is in Maps", or: "I couldn't open Maps", in: "Maps")
        case .open(let app): await open(app.link, "Opened \(app.name)", or: "I couldn't open \(app.name). Is it on this iPhone?", in: app.name)
        case .shortcut(let name):
            var link = URLComponents(string: "shortcuts://run-shortcut")!
            link.queryItems = [.init(name: "name", value: name)]
            await open(link.string ?? "", "Started the shortcut \(name)", or: "I couldn't open Shortcuts", in: "Shortcuts")
        case .mac(let said): try await onMac(id) { .ask(id: $0, said: said) }
        case .several(let all): try await perform(PhoneList(all, said: said, turn: id))
        case .choose(let question): try await perform(.missing(question, whole: said + ". "), said, id)
        case .fill: throw PhoneTrouble("I don't know how to do that part")
        case .instead(let kind, let order):
            // Without an old one this is simply a new one.
            _ = try? await hands.drop(kind, nil)
            try await perform(order, said, id)
        case .drop(let kind, let what): did(try await hands.drop(kind, what))
        case .move(let title, let date, let hasTime): did(try await hands.move(title, to: date, hasTime: hasTime))
        case .reminders: end(id, try await hands.reminders(), .answered)
        case .light(let on):
            try await hands.light(on)
            did(Did(on ? "The light is on" : "The light is off") { [hands] in try? await hands.light(!on) })
        case .clock(let isDate): end(id, isDate ? "It's \(Date.now.formatted(.dateTime.weekday(.wide).day().month(.wide)))" : "It's \(Date.now.formatted(date: .omitted, time: .shortened))", .answered)
        case .battery:
            guard let now = hands.battery else { throw PhoneTrouble("I can't see the battery here") }
            end(id, "The battery is at \(Int((now.level * 100).rounded())) percent" + (now.isCharging ? ", and charging" : ""), .answered)
        case .sum(let words): end(id, words, .answered)
        case .no(let words): end(id, words, .failed)
        case .settings(let page): await open(page.link, "No app may switch that on an iPhone, so here is the page: \(page.rawValue)", or: "No app may switch that on an iPhone. It's in the Settings app, under \(page.rawValue)", in: "Settings")
        case .find(let finder, let what): await open(finder.link(what), finder.shown(what), or: "I couldn't open that", in: finder == .web ? "your browser" : finder.rawValue)
        case .buy(let what, let count):
            guard zepto.isConnected || gathered == nil else { throw PhoneTrouble("\(zepto.why), so nothing was added") }
            guard let done = try await fill(what, count, said, id) else { return }
            // In a list, paying is a step of its own.
            guard gathered == nil, done.isDone else { return came(done) }
            try await pay(id, after: done.words)
        case .basket where !settings.fillsOwnCart:
            // Nobody but you sees into that cart.
            await open(PhoneApp.named("zepto")?.link ?? "", "Here is the Zepto app. Your cart is in there, and paying is yours to do.", or: "I couldn't open Zepto. Is it on this iPhone?", in: "Zepto")
        case .basket(let wish):
            zepto.look()
            guard zepto.isConnected else { throw PhoneTrouble("\(zepto.why), and I can only see a cart there that I fill myself. Connect it in Settings, under Zepto") }
            if wish == .pay { try await pay(id) } else { came(try await errand.look(wish)) }
        case .missing(let question, let whole):
            if gathered != nil { throw PhoneTrouble("\(question) Please say that part again") }
            self.whole = whole
            (missing, askedAgain) = (question, false)
            show(waiting)
            if await speak(question), bySpeech, missing != nil { work = nil; if !isListening { listen(byItself: true) } }
        case .ask(let question): try await answer(question, id)
        }
    }

    // MARK: Several things

    /// One after the other. What needs another app comes last, and the rest of it when you are back.
    private func perform(_ list: PhoneList) async throws {
        var list = list, hasLeft = false
        let id = list.turn
        /// Shows how far it is.
        func update() { if list.isLong { change(id) { $0.list = list.lines } } }
        gathered = (id, [])
        update()
        while let step = list.next(hasLeft: hasLeft) {
            if let gone = step.order.needs.first(where: { list.known[$0] == nil }) {
                list.mark(step.number, .left, "It needs step \((list.lines.firstIndex { $0.id == gone } ?? 0) + 1)")
                update()
                continue
            }
            if step.order == .basket(.pay), list.fillsCart, !list.isFilled {
                list.mark(step.number, .left, "Nothing new is in the cart")
                update()
                continue
            }
            gathered?.all = []
            do {
                let order = try await filled(step.order, list.known, list.said)
                let (place, words) = order.line
                list.mark(step.number, .going, words: words)
                change(id) { $0.steps = [] }
                line = (step.number, place, list.lines.count(where: \.isOver), list.lines.count)
                update()
                if list.isLong { show(.working("\(place): \(list.lines.first { $0.id == step.number }?.title ?? words)", proven: line!.over, of: line!.all)) }
                if case .choose(let question) = order {
                    list.known[step.number] = await choose(question)
                    try Task.checkCancellation()
                    list.mark(step.number, list.known[step.number] == nil ? .left : .done, list.known[step.number].map { "You said \($0)" } ?? "No answer")
                    update()
                    continue
                }
                if order == .basket(.pay), list.isFilled { try await pay(id, isFresh: true, without: list.lacks) } else { try await perform(order, list.said, id) }
            } catch is CancellationError { throw CancellationError() } catch { gathered?.all.append((Self.plain(error), .failed)) }
            try Task.checkCancellation()
            let came = gathered?.all ?? [], isWrong = came.contains { $0.ending == .failed }, words = came.map(\.words).joined(separator: " ")
            list.came += came
            if step.order.fillsCart { if isWrong { list.lacks.append(words) } else if came.contains(where: { $0.ending == .done }) { list.isFilled = true } }
            // Behind another app nothing opens, so it waits for your tap.
            let isWaiting = !isWrong && later?.line == step.number
            list.mark(step.number, isWrong ? .failed : isWaiting ? .waiting : .done, words)
            if isWaiting || !isWrong && step.order.isWorthSaying { list.notes.append(words); if !isWaiting, !step.order.isYoursToSend { list.answers.append(words) } }
            if step.order.leaves, !isWrong { hasLeft = true }
            update()
        }
        (gathered, line) = (nil, nil)
        let (words, ending) = list.ending()
        change(id) { $0.aside = list.aside }
        if !list.isOver { (list.date, list.notes, list.answers) = (.now, [], []); rest = list }
        end(id, words, ending)
    }

    /// You are back from the other app.
    private func goOn(_ list: PhoneList) {
        rest = nil
        guard turns.contains(where: { $0.id == list.turn }) else { return }
        mineFirst()
        change(list.turn) { ($0.ending, $0.answer) = (.going, "") }
        show(.thinking(list.said))
        work = Task {
            do { try await perform(list) } catch is CancellationError {} catch { end(list.turn, Self.plain(error), .failed) }
            // Stopped: what is here now may belong to what you said next.
            guard !Task.isCancelled else { return }
            (gathered, line, work) = (nil, nil, nil)
        }
    }

    /// You went on to something else, or came back too late.
    private func leaveRest() {
        guard let list = rest else { return }
        rest = nil
        for step in list.waiting { tick(list.turn, step.number, .left, "Not done") }
    }

    /// One line of a list that has ended already.
    private func tick(_ turn: UUID, _ number: Int, _ state: Errand.Line.State, _ proof: String) {
        func mark(_ one: inout Turn) { if let place = one.list?.firstIndex(where: { $0.id == number }) { (one.list![place].state, one.list![place].proof) = (state, proof) } }
        rest?.mark(number, state, proof)
        change(turn, mark)
        if let place = history.firstIndex(where: { $0.id == turn }) { mark(&history[place]); keep(history, "history.json") }
    }

    /// Your answers in place of the gaps. If a time is missing, it asks for that once.
    private func filled(_ order: Order, _ known: [Int: String], _ said: String) async throws -> Order {
        guard case .fill(let text, let like, _) = order else { return order }
        var known = known
        for isAgain in [false, true] {
            switch PhonePlan.fill(text, known, said: said, hasMac: pairing != nil) {
            case .order(let order): return order
            case .wrong: throw PhoneTrouble("That doesn't fit with your answer")
            case .noTime:
                guard !isAgain, let time = await choose("At what time? It's for \(like.line.words.split(separator: ",").first ?? "this").") else { throw PhoneTrouble("I didn't get a time for it") }
                try Task.checkCancellation()
                for number in PhonePlan.needs(text) { known[number] = [known[number] ?? "", time].joined(separator: " ") }
            }
        }
        throw PhoneTrouble("I didn't get a time for it")
    }

    /// `nil`: no answer. `all`: what there is to pick from. `aloud`: the question with all of that in it.
    private func choose(_ question: String, from all: [String] = [], aloud: String? = nil) async -> String? {
        guard !isQuiet, !hands.isLocked else { return nil }
        (missing, options) = (question, all.isEmpty ? nil : (question, all))
        show(waiting)
        ask(aloud ?? question)
        return await withCheckedContinuation { choosing = $0 }
    }

    private var errand: ZeptoErrand {
        ZeptoErrand(account: zepto, doing: { self.show(self.busy($0)) }, pick: { await self.pick($0, $1, $2) }, decide: { await self.decide($0, $1, $2, $3, byHand: $4) })
    }

    /// The place of the one you name or tap. `yes`: what a plain yes means.
    private func pick(_ question: String, _ all: [String], _ aloud: String, yes: Int? = nil) async -> Int? {
        for isAgain in [false, true, true] {
            guard let answer = await choose(question, from: all, aloud: isAgain ? "I didn't get which one. Please say the number." : aloud), !Task.isCancelled else { return nil }
            switch Pick.read(answer, all) {
            case .one(let place): return place
            case .none: return nil
            case .unclear: if let yes, WakeWord.answer(in: answer) == true { return yes }
            }
        }
        return nil
    }
    /// You tapped one of them, or `nil`: none.
    public func pick(_ place: Int?) {
        guard choosing != nil, place.map(choices.indices.contains) ?? true else { return }
        cancelListening(); mouth.hush()
        missing = nil
        show(busy(place == nil ? "Leaving it" : "Going on"))
        chose(place.map { "\($0 + 1)" })
    }

    /// The iPhone's own yes or no, with the same rules as the Mac's.
    private func decide(_ title: String, _ words: String, _ yes: String, _ aloud: String, byHand: Bool = false) async -> Bool {
        guard !isQuiet, !hands.isLocked else { return false }
        // No button of an older question fits this one.
        own -= 1
        let new = hold(own, title, words, yes, byHand, in: "Zepto")
        show(waiting)
        ask(aloud + (new.byHand ? " You have to press that one yourself." : ""))
        return await withCheckedContinuation { deciding = $0 }
    }
    private func decided(_ yes: Bool) {
        let go = deciding
        deciding = nil
        go?.resume(returning: yes)
    }

    private func chose(_ answer: String?) {
        let go = choosing
        choosing = nil
        go?.resume(returning: answer)
    }

    static func chat(_ app: Order.Messenger, _ number: String) -> URL {
        let plain = number.filter { $0.isNumber || $0 == "+" }
        let link = switch app { case .whatsApp: "whatsapp://send?phone=\(plain.dropFirst())"; case .telegram: "tg://resolve?phone=\(plain.dropFirst())"; case .messages, .mail: "sms:\(plain)" }
        return URL(string: link)!
    }

    static func link(_ app: Order.Messenger, _ number: String?, _ what: String) -> URL {
        func text(_ words: String) -> String { words.addingPercentEncoding(withAllowedCharacters: .alphanumerics) ?? "" }
        let plain = number.map { $0.filter { $0.isNumber || $0 == "+" } }
        let link = switch app {
        case .messages: "sms:\(plain ?? "")&body=\(text(what))"
        // Without the country's number a wrong person could be meant, so then you pick.
        case .whatsApp: plain?.hasPrefix("+") == true ? "whatsapp://send?phone=\(plain!.dropFirst())&text=\(text(what))" : "whatsapp://send?text=\(text(what))"
        case .telegram: "tg://msg?text=\(text(what))"
        case .mail: "mailto:?body=\(text(what))"
        }
        return URL(string: link)!
    }

    // MARK: Answering

    /// The AI that answers now, or why there is none.
    private func brain() throws -> (id: String, brain: any Brain)? {
        if let makeBrain { return makeBrain(settings.brain).map { (settings.brain, $0) } }
        let id = settings.brain
        if id == "mac" { return nil }
        if id == AnswerApp.oldChatGPT { throw PhoneTrouble("The ChatGPT app can't take a question from me. Pick somebody else in Settings, Who answers") }
        if id != "apple" {
            guard let key = vault.read(id) else { throw PhoneTrouble("I need your key for that AI first. It's in Settings, Who answers") }
            if let company = ChatAPI.Company(rawValue: id) { return (id, ChatAPI(company, key: key, model: settings.models[id])) }
            return (id, ClaudeAPI(key: key, model: settings.models[id]))
        }
        // Without Apple's AI, the Mac is the next best.
        if let trouble = AppleBrain.trouble { if pairing != nil { return nil } else { throw PhoneTrouble("\(trouble). You can also connect your Mac or add a key, in Settings, Who answers") } }
        return (id, AppleBrain())
    }

    private func answer(_ question: String, _ id: UUID) async throws {
        if let reply = PhoneTalk.small(question) { return end(id, reply, .answered) }
        if PhoneTalk.isLive(question), app == nil, settings.brain != "mac" || pairing == nil {
            if question.first(#"\b(weather|forecast|temperature|rain)"#) != nil, let weather = PhoneApp.named("weather") { return try await perform(.open(weather), question, id) }
            return try await perform(.find(.web, question.tidy), question, id)
        }
        let before = Array(earlier.suffix(6).filter { [.answered, .done].contains($0.ending) && !$0.said.isEmpty || $0.id == left?.turn }.map { Planner.Exchange(question: $0.said, answer: $0.id == left?.turn ? left?.question ?? "" : $0.answer) })
        // A locked iPhone gets answers, but nothing is started.
        var isPlan = !hands.isLocked
        let sent = hands.isLocked ? PhoneTalk.prompt(question, before: before, isSmall: false) : PhonePlan.prompt(question, before: before, hasMac: pairing != nil, usual: usual, fillsCart: settings.fillsOwnCart)
        let text: String
        if let app {
            guard hands.isInFront else {
                // Your Mac can answer from here, without a tap.
                if pairing != nil, let text = try? await thinkOnMac(sent, id) { return try await take(text, isPlan, question, id) }
                try Task.checkCancellation()
                change(id) { $0.by = "iPhone" }
                laterSaid = (question, .now)
                return end(id, await offer("Tap to ask \(app.company)", note: "Tap to ask \(app.company)", "ask \(app.company)", or: "Open me, and I'll ask \(app.company)."), .answered)
            }
            text = try await ask(app, sent, id)
        } else if let (name, brain) = try brain() {
            if name == "apple", Order.isBeyond(question) { return end(id, "I can't do that on the iPhone." + (pairing == nil ? " Settings shows what I can do." : " For your Mac, start with \u{201C}on my Mac\u{201D}."), .failed) }
            // Apple's small AI is good for answers, not for plans.
            if name == "apple" { isPlan = false }
            let sent = name == "apple" ? PhoneTalk.prompt(question, before: before, isSmall: true) : sent
            change(id) { $0.by = brain.name }
            lastSent = sent.description
            let answer = try await brain.answer(system: sent.system, prompt: sent.prompt)
            try Task.checkCancellation()
            count(answer, brain.name)
            text = answer.text
        } else {
            text = try await thinkOnMac(sent, id)
        }
        try Task.checkCancellation()
        try await take(text, isPlan, question, id)
    }

    /// An answer, or a plan that the iPhone carries out.
    private func take(_ text: String, _ isPlan: Bool, _ question: String, _ id: UUID) async throws {
        guard isPlan, let plan = PhonePlan.read(text, said: question, hasMac: pairing != nil) else { return end(id, PhoneTalk.read(text), .answered) }
        // Nothing but a question.
        if plan.steps.count == 1, case .choose(let ask) = plan.steps[0] { return try await perform(.choose(ask), question, id) }
        if !plan.steps.isEmpty {
            guard let steps = try await ready(inZeptoApp(plan.steps), question, id) else { return }
            return try await perform(PhoneList(steps, numbers: plan.numbers, first: plan.say.map(PhoneTalk.read), lost: plan.lost, said: question, turn: id))
        }
        if let ask = plan.ask { return try await perform(.missing(ask, whole: question + ". "), question, id) }
        end(id, plan.say.map(PhoneTalk.read) ?? "I don't know how to do that on an iPhone yet.", plan.say == nil ? .failed : .answered)
    }

    /// Your Mac's AI thinks, and the iPhone does it.
    private func thinkOnMac(_ sent: Planner.Sent, _ id: UUID) async throws -> String {
        defer { macPlan = nil }
        try await onMac(id, isPlan: true) { .think(id: $0, system: sent.system, prompt: sent.prompt, png: nil) }
        try Task.checkCancellation()
        guard let macPlan, let words = macPlan.words else { throw PhoneTrouble("I lost your Mac on the way") }
        guard macPlan.went else { throw PhoneTrouble(words) }
        return words
    }

    /// The app that answers instead of an AI that Friday reaches itself.
    private var app: AnswerApp? { AnswerApp(rawValue: settings.brain) }

    /// Shortcuts comes up for a moment, and then you are back here.
    private func ask(_ app: AnswerApp, _ sent: Planner.Sent, _ id: UUID) async throws -> String {
        let number = UUID()
        guard let link = app.link("\(sent.system)\n\n\(sent.prompt)", number) else { throw PhoneTrouble("I couldn't write that down for \(app.company)") }
        change(id) { $0.by = app.name }
        lastSent = sent.description
        let limit = Task { try? await Task.sleep(for: .seconds(120)); if !Task.isCancelled { appIsBack(number, .trouble("it took too long")) } }
        defer { limit.cancel() }
        let back = await withCheckedContinuation { go in
            onApp = (number, go)
            Task { if await !hands.open(link) { appIsBack(number, .trouble("Shortcuts isn't on this iPhone")) } }
        }
        try Task.checkCancellation()
        switch back {
        case .answer(let words):
            guard words.contains(where: { !$0.isWhitespace }) else { throw PhoneTrouble("The shortcut came back without an answer. Settings, Who answers, The \(app.name) shows how it should look") }
            count(BrainAnswer(text: words, tokensIn: 0, tokensOut: 0), app.name)
            return words
        case .trouble(let why):
            if why.localizedCaseInsensitiveContains("sign in") { throw PhoneTrouble("The \(app.name) says you must sign in again. Open it, sign in, and ask me once more") }
            let why = why.trimmingCharacters(in: CharacterSet(charactersIn: ". \n"))
            throw PhoneTrouble("The shortcut \(app.shortcut) didn't work\(why.isEmpty ? "" : ": \(why)"). Settings, Who answers shows how to make it")
        case .cancelled: throw PhoneTrouble("You stopped the shortcut")
        }
    }

    private func appIsBack(_ number: UUID, _ back: AnswerApp.Back) {
        guard let one = onApp, one.number == number else { return }
        onApp = nil
        one.go.resume(returning: back)
    }

    /// A link that Shortcuts opened. It can only bring the answer to a question that waits.
    public func cameBack(with url: URL) { if let (number, back) = AnswerApp.read(url) { appIsBack(number, back) } }

    private func look(_ question: String, _ png: Data, words: @Sendable () async -> String, _ id: UUID) async throws {
        if let app {
            let words = await words()
            guard words.contains(where: \.isLetter) else { throw PhoneTrouble("I can only give the \(app.name) the words in a picture, and there are none here. Your Mac can see it") }
            return end(id, PhoneTalk.read(try await ask(app, PhoneTalk.aboutWords(question, words: words), id)), .answered)
        }
        guard let (name, brain) = try brain() else {
            let sent = PhoneTalk.aboutPicture(question)
            return try await onMac(id) { .think(id: $0, system: sent.system, prompt: sent.prompt, png: png) }
        }
        change(id) { $0.by = brain.name }
        let answer: BrainAnswer
        if name == "apple" {
            let words = await words()
            guard words.contains(where: \.isLetter) else { throw PhoneTrouble("Apple's AI can't see pictures, only the words in them, and there are none here. Your Mac or your own key can see it") }
            let sent = PhoneTalk.aboutWords(question, words: words)
            lastSent = sent.description
            answer = try await brain.answer(system: sent.system, prompt: sent.prompt)
        } else {
            let sent = PhoneTalk.aboutPicture(question)
            lastSent = sent.description + "\n(and the picture, \(max(1, png.count / 1000)) KB)"
            answer = try await brain.answer(system: sent.system, prompt: sent.prompt, picture: png)
        }
        try Task.checkCancellation()
        count(answer, brain.name)
        end(id, PhoneTalk.read(answer.text), .answered)
    }

    // MARK: Your Mac

    public func pair(_ code: String) throws {
        guard let new = Pairing(code: code) else { throw PhoneTrouble("That isn't a code from Friday on your Mac") }
        // The code itself is what the Keychain keeps.
        try vault.save(new.code, "mac-pairing")
        macIsGone()
        call?.close(); call = nil
        (pairing, mac) = (new, .away)
        callMac()
    }

    public func forgetMac() {
        macIsGone()
        call?.close(); call = nil
        vault.forget("mac-pairing")
        (pairing, mac) = (nil, .none)
        if settings.brain == "mac" { settings.brain = "apple" }
        if settings.macVoice != nil { settings.voice = settings.spareVoice }
        (macVoices, macVoiceTrouble) = ([], nil)
        keep(macVoices, "voices.json")
    }

    /// The line is open whenever it can be: then the first request doesn't wait, and a question from the Mac gets here. Away from home it tries less and less often.
    public func callMac() {
        guard pairing != nil, call == nil else { return }
        calling?.cancel()
        calling = Task {
            var pause = again
            while !Task.isCancelled, call == nil, pairing != nil, hands.isInFront || awake != nil || isCalled {
                // A try that has begun ends by itself, also when a new round of them starts.
                if mac != .calling { _ = await Task { try? await macLine() }.value }
                guard !Task.isCancelled, call == nil else { return }
                try? await Task.sleep(for: .seconds(pause))
                pause = min(300, pause * 2)
            }
        }
    }
    @ObservationIgnored private var calling: Task<Void, Never>?
    /// How long until it tries again, the first time.
    @ObservationIgnored var again = 5.0
    /// The iPhone stops the app soon after you leave it. A task on the Mac then goes on there.
    public func hangUp() { if onMac == nil { macIsGone(); call?.close(); call = nil; if pairing != nil { mac = .away } } }

    /// For tests, on one device.
    @ObservationIgnored var macPort: UInt16?

    private func macLine() async throws -> LinkGuest.Call {
        if let call { return call }
        guard let pairing else { throw PhoneTrouble("Your Mac isn't connected yet. That's in Settings, Your Mac") }
        while mac == .calling { try await Task.sleep(for: .milliseconds(100)) }
        if let call { return call }
        mac = .calling
        do {
            let line = try await LinkGuest.call(pairing, port: macPort)
            // Meanwhile you may have connected another Mac, or none.
            guard self.pairing == pairing else { line.close(); throw LinkTrouble("That Mac was forgotten") }
            line.send(.hello(version: linkVersion, phone: "iPhone", plays: true))
            call = line
            mac = .here(brain: "")
            Task {
                for await one in line.incoming { heard(one) }
                guard call === line else { return }
                call = nil
                saying.map { $0.hasBegun ? $0.out.finish() : $0.out.finish(throwing: PhoneTrouble("I lost your Mac")) }
                mac = self.pairing == nil ? .none : .away
                macIsGone()
                callMac()
                if let onMac { end(onMac.turn, "I lost your Mac on the way. Please look there how far it got", .failed); letGo() }
            }
            return line
        } catch {
            if self.pairing == pairing { (mac, missed) = (.away, .now) }
            throw PhoneTrouble("I can't reach your Mac. It must be awake, with Friday open, on the same Wi-Fi")
        }
    }

    /// `orOnly`: what a locked Mac can still answer.
    private func onMac(_ id: UUID, orOnly think: Planner.Sent? = nil, isPlan: Bool = false, _ message: (Int) -> ToMac) async throws {
        change(id) { $0.by = "Mac" }
        show(busy("Asking your Mac"))
        let line = try await macLine()
        try Task.checkCancellation()
        count += 1
        let number = count
        if isPlan { macPlan = (number, nil, false) }
        await withCheckedContinuation { go in
            onMac = (number, id, think, go)
            let message = message(number)
            lastSent = switch message {
            case .think(_, let system, let prompt, let png): Planner.Sent(system: system, prompt: prompt).description + (png.map { "\n(and the picture, \(max(1, $0.count / 1000)) KB)" } ?? "")
            case .ask(_, let said): "TO YOUR MAC\n\n\(said)\n"
            default: lastSent
            }
            line.send(message)
        }
    }

    /// The Mac's own list, while it works on one.
    private var macList: [Errand.Line]? { gathered == nil ? turns.first { $0.id == onMac?.turn }?.list : nil }

    /// What the star says while something goes on: in a list, with the place in it.
    private func busy(_ words: String) -> BarState { line.map { .working("\($0.place): \(words)", proven: $0.over, of: $0.all) } ?? .working(words, proven: 0, of: 1) }

    /// The question is over, and not by an answer from here. So nobody listens for one any more.
    private func endQuestion() {
        if agreeing != nil || missing != nil { cancelListening() }
        (agreeing, missing) = (nil, nil)
    }

    private func letGo() {
        endQuestion()
        let one = onMac
        onMac = nil
        one?.go.resume()
    }

    private func heard(_ message: ToPhone) {
        if case .hello(_, _, let brain) = message { mac = .here(brain: brain); return }
        if case .plan(let use) = message { plan = use; keep(use, "plan.json"); return }
        switch message {
        case .voices(let all):
            if macVoices != all { macVoices = all; keep(all, "voices.json") }
            if isListening || isCalled { getVoiceReady() }
            return
        case .sound(let id, let sound, let rate):
            guard saying?.id == id else { return }
            saying?.hasBegun = true
            saying?.out.yield(VoicePiece(SmallSound.read(sound), rate: rate))
            return
        case .said(let id, let went):
            guard let saying, saying.id == id else { return }
            return went || saying.hasBegun ? saying.out.finish() : saying.out.finish(throwing: PhoneTrouble("Your Mac couldn't say it"))
        case .agree(ToPhone.macsOwn, _, _, _, _, _), .missing(ToPhone.macsOwn, _, _): return macAsks(message)
        case .ended(ToPhone.macsOwn, let words, let went): return macIsSettled(went ? .done(words) : .stopped(words))
        default: break
        }
        guard let onMac else { return }
        switch message {
        case .hello, .plan, .voices, .sound, .said: break
        case .doing(let id, let words) where id == onMac.id:
            // Answered on the Mac itself, or too late.
            endQuestion()
            if macList == nil { show(busy(words)) }
        case .step(let id, let words) where id == onMac.id:
            change(onMac.turn) { $0.steps.append(words) }
            if macList == nil { show(busy(words)) }
        case .list(let id, let lines) where id == onMac.id:
            // Inside a list of the iPhone's own it is only one line of that.
            guard gathered == nil else { return }
            let old = macList?.first { $0.state == .going }?.id
            change(onMac.turn) { $0.list = lines; if lines.first(where: { $0.state == .going })?.id != old { $0.steps = [] } }
            if let now = lines.first(where: { $0.state == .going }) { show(.working("\(now.place): \(now.title)", proven: lines.count(where: \.isOver), of: lines.count)) }
        case .locked(let id) where id == onMac.id:
            if let think = onMac.think, let call { call.send(.think(id: id, system: think.system, prompt: think.prompt, png: nil)) } else { end(onMac.turn, "Your Mac is locked, so I can't use its apps", .failed); letGo() }
        case .agree(let id, let question, let title, let words, let yes, let byHand) where id == onMac.id:
            endQuestion()
            let new = hold(question, title, words, yes, byHand)
            show(waiting)
            ask((words.map { yes == "Send" ? "\(title) It says: \($0)" : "\(title) \($0)" } ?? title) + (new.byHand ? " You have to press that one yourself." : ""))
        case .missing(let id, let number, let question) where id == onMac.id:
            endQuestion()
            (asked, missing) = (number, question)
            show(waiting)
            ask(question)
        case .ended(let id, let words, let went) where id == onMac.id:
            endQuestion()
            if macPlan?.id == id { macPlan = (id, words, went); return letGo() }
            let turn = turns.first { $0.id == onMac.turn }
            end(onMac.turn, went ? words : words.sentence, went ? (turn?.steps.isEmpty != false && turn?.list == nil ? .answered : .done) : .failed)
            letGo()
        default: break
        }
    }

    @discardableResult private func hold(_ number: Int, _ title: String, _ words: String?, _ yes: String, _ byHand: Bool?, in place: String? = nil) -> Agreeing {
        asked = number
        // An older Mac asks for "Yes" when it deletes, too.
        var new = Agreeing(title: title, message: words, yes: yes, byHand: byHand ?? (yes != "Send"))
        (new.onlyYou, new.place) = (settings.onlyMyVoice, place ?? list?.first { $0.state == .going }?.place)
        if new.byHand, bySpeech { new.ears = .byHand }
        agreeing = new
        return new
    }

    // MARK: Questions of a task that began on the Mac

    /// It waits until you are done with what you do here, and comes back if you begin something in the middle of it. The Mac says when it is over.
    private func macAsks(_ question: ToPhone) {
        macIsSettled(nil)
        fromMac = Task {
            while !Task.isCancelled {
                if work == nil, agreeing == nil, missing == nil || whole != nil, !isListening, !isSpeaking, lesson == nil { bringUp(question) }
                try? await Task.sleep(for: .milliseconds(200))
            }
        }
    }

    private func bringUp(_ question: ToPhone) {
        // Your own question can wait for ever, and the Mac's can't.
        if let missing, let whole { aside = (missing, whole) }
        (missing, whole, isFromMac, askedAgain, bySpeech) = (nil, nil, true, false, false)
        switch question {
        case .agree(_, let number, let title, let words, let yes, let byHand): hold(number, title, words, yes, byHand)
        case .missing(_, let number, let words): (asked, missing) = (number, words)
        default: return
        }
        show(waiting)
        // Only a sound. The Mac reads it out and listens already, and two at once would hear each other.
        if settings.sounds { mouth.play(.ask) }
        guard !hands.isInFront, glance == nil || !hands.showsStar, !isNoted else { return }
        isNoted = true
        Task { _ = await hands.offer("Your Mac asks you something"); if !isNoted { hands.takeBackOffer() } }
    }

    /// What you do here comes first. The Mac's question is back after it.
    private func mineFirst() { if isFromMac { (agreeing, missing, isFromMac) = (nil, nil, false) } }

    /// Whoever finds your locked iPhone may say no, but nothing else.
    private var mayAnswer: Bool { !isFromMac && deciding == nil || !hands.isLocked }

    private func tellMac(_ answer: ToMac, _ words: String) {
        fromMac?.cancel(); fromMac = nil
        call?.send(answer)
        show(.working(words, proven: 0, of: 1))
    }

    /// Answered, here or on the Mac, or too late. `nil`: there is nothing to say about it.
    private func macIsSettled(_ end: BarState?) {
        fromMac?.cancel(); fromMac = nil
        if isNoted { isNoted = false; hands.takeBackOffer() }
        guard isFromMac else { return }
        let waited = agreeing != nil || missing != nil
        if waited { cancelListening(); mouth.hush() }
        (agreeing, missing) = (nil, nil)
        if let aside {
            (missing, whole, self.aside, isFromMac) = (aside.missing, aside.whole, nil, false)
            return show(waiting)
        }
        // Answered on the Mac while you are in another app: then nothing needs to come up here.
        guard let end, !waited || hands.isInFront else { isFromMac = false; return show(.hidden) }
        show(end)
        Task {
            if !waited, case .done(let words) = end { await speak(words) }
            try? await Task.sleep(for: .seconds(2.5))
            if isFromMac, star == end { isFromMac = false; show(.hidden) }
        }
    }

    /// The line is gone. Whether your answer got there, only the Mac knows.
    private func macIsGone() { if isFromMac, case .working = star { macIsSettled(.stopped("I lost your Mac on the way. Please look there how it went")) } else { macIsSettled(nil) } }

    // MARK: Answering your Mac

    /// Says a question, and listens for the answer if you spoke before.
    private func ask(_ words: String) {
        askedAgain = false
        guard bySpeech || agreeing != nil && hearsTyped else { return }
        getPrintReady()
        Task {
            guard await speak(words) else { return }
            if agreeing?.byHand == false || missing != nil, !isListening { listen(byItself: true) }
        }
    }

    /// Pressed on the star, outside of Friday. A late press never answers the next question.
    public func agree(_ yes: Bool, to number: Int) { if asked == number { agree(yes) } }

    public func agree(_ yes: Bool) {
        guard agreeing != nil else { return }
        if isFromMac {
            guard !yes || mayAnswer else { return hears(.off) }
            cancelListening(); mouth.hush()
            agreeing = nil
            return tellMac(.yes(id: ToPhone.macsOwn, question: asked, yes), yes ? "Going on" : "Leaving it")
        }
        if deciding != nil {
            guard !yes || mayAnswer else { return hears(.off) }
            cancelListening(); mouth.hush()
            agreeing = nil
            show(busy(yes ? "Going on" : "Leaving it"))
            return decided(yes)
        }
        guard let onMac, let call else { return }
        cancelListening(); mouth.hush()
        agreeing = nil
        call.send(.yes(id: onMac.id, question: asked, yes))
        show(.working(yes ? "Going on" : "Leaving it", proven: 0, of: 1))
    }

    // MARK: Ending

    public func stop() {
        stops += 1
        cancelListening()
        mouth.hush()
        if let onMac, let call { call.send(.stop(id: onMac.id)) }
        (missing, whole, agreeing, isFromMac, aside) = (nil, nil, nil, false, nil)
        work?.cancel()
        if let onApp { appIsBack(onApp.number, .cancelled) }
        chose(nil)
        decided(false)
        zeptoCameBack()
        next = nil
        leaveRest()
        (laterSaid, gathered, line) = (nil, nil, nil)
        if let last = turns.last, last.ending == .going {
            change(last.id) { turn in for place in (turn.list ?? []).indices where !turn.list![place].isOver { (turn.list![place].state, turn.list![place].proof) = (.left, "Stopped") } }
            let list = turns.last?.list ?? []
            end(last.id, list.isEmpty ? "Stopped" : "Stopped. \(list.count { $0.state == .done }) of \(list.count) steps are done.", .failed, aloud: false)
        }
        letGo()
        work = nil
        show(.hidden)
    }

    /// Something goes on that you can cut off: it listens, thinks, works, speaks or asks.
    public var isTalking: Bool { isListening || isSpeaking || work != nil || agreeing != nil || missing != nil }

    /// You tapped beside the pill. As with Siri, it stops right there. A question from your Mac only gets quiet here: it isn't yours to lose, and it waits on the Mac too.
    public func tapAway() {
        guard isTalking else { return }
        guard isFromMac else { return stop() }
        stops += 1
        mouth.hush()
        if isListening { cancelListening(); hears(.off); if agreeing == nil { show(waiting) } }
    }

    public func undo() {
        guard let one = undoing else { return }
        (undoing, canUndo) = (nil, nil)
        Task {
            await one.undo()
            change(one.turn) { $0.answer = "Undone" }
            if let place = history.firstIndex(where: { $0.id == one.turn }) { history[place].answer = "Undone"; keep(history, "history.json") }
        }
    }

    /// A clean screen. What you did stays in History.
    public func clear() {
        guard work == nil else { return }
        if !isFromMac { stop() }
        turns = []
        (undoing, canUndo) = (nil, nil)
        lately = Lately(fresh: .now)
        if settings.keepsHistory { keep(lately, "lately.json") }
    }
    public func openLink(_ url: URL) { Task { _ = await hands.open(url) } }
    public func forgetHistory() {
        history = []
        store.forget("history.json")
        hasOldHistory = store.hasOld("history.json")
    }
    public func forget(_ id: UUID) { history.removeAll { $0.id == id }; keep(history, "history.json") }

    private func change(_ id: UUID, _ how: (inout Turn) -> Void) { if let place = turns.firstIndex(where: { $0.id == id }) { how(&turns[place]) } }

    private func end(_ id: UUID, _ words: String, _ ending: Turn.Ending, aloud: Bool = true) {
        guard turns.first(where: { $0.id == id })?.ending == .going else { return }
        if gathered?.turn == id { gathered?.all.append((words, ending)); return }
        change(id) { ($0.answer, $0.ending) = (words, ending) }
        if ending == .failed { failed += 1 } else { finished += 1 }
        if settings.keepsHistory, let turn = turns.first(where: { $0.id == id }) {
            // A list that went on is still one thing.
            history = Array((history.filter { $0.id != id } + [turn]).suffix(200))
            keep(history, "history.json")
        }
        show(ending == .failed ? .stopped(words) : .done(words))
        guard aloud else { return }
        if settings.sounds, !speaks { mouth.play(ending == .failed ? .stop : .done) }
        Task {
            let wasHeard = await speak(words), mine = stops
            guard wasHeard else { return }
            try? await Task.sleep(for: .milliseconds(60))
            guard stops == mine, work == nil, !isListening, turns.last?.id == id else { return }
            if bySpeech, settings.goesOn, ending != .failed { listen() } else { try? await Task.sleep(for: .seconds(1.6)); if work == nil, !isListening, turns.last?.id == id { show(.hidden) } }
        }
    }

    private func tell(_ trouble: String) {
        var turn = Turn(said: "")
        (turn.answer, turn.ending) = (trouble.sentence, .failed)
        turns.append(turn)
        failed += 1
        show(.stopped(trouble))
    }

    /// False: you cut it off, so nothing goes on by itself.
    @discardableResult private func speak(_ words: String) async -> Bool {
        let mine = stops
        if speaks { await aloud(words) }
        return stops == mine
    }
    private func aloud(_ words: String) async {
        isSpeaking = true
        if let voice = settings.macVoice {
            if await !throughMac(words, voice) { await mouth.say(words, voice: settings.spareVoice, speed: settings.speed) }
        } else { await mouth.say(words, voice: settings.voice, speed: settings.speed) }
        // The room still echoes for a moment.
        (isSpeaking, deafUntil) = (false, .now.addingTimeInterval(0.35))
    }
    private var speaks: Bool { settings.alwaysSpeaks || settings.speaks && bySpeech }

    /// To try a voice.
    public func sample() { Task { await aloud("Hi, I'm Friday. This is how I sound.") } }

    /// You picked one. If it lives on your Mac, the one you had speaks whenever that can't be reached.
    public func pick(voice: String) {
        let old = settings
        settings.voice = voice
        if settings.macVoice != nil, old.macVoice == nil { settings.spareVoice = old.voice }
        macVoiceTrouble = nil
        sample()
    }

    // MARK: A voice on your Mac

    /// The voices that only your Mac has. They are too big for an iPhone, so the Mac makes the sound and this iPhone plays it.
    public private(set) var macVoices: [MacVoice] = []
    /// Why another one spoke, the last time that happened.
    public private(set) var macVoiceTrouble: String?
    @ObservationIgnored private var saying: (id: Int, out: AsyncThrowingStream<VoicePiece, any Error>.Continuation, hasBegun: Bool)?
    @ObservationIgnored private var sayings = 0
    /// When your Mac couldn't be reached last. For a minute, no answer waits for it again.
    @ObservationIgnored private var missed = Date.distantPast
    /// It may have to load that voice first.
    @ObservationIgnored var macPatience = 10.0

    public func getVoiceReady() {
        guard let voice = settings.macVoice else { return mouth.getReady(settings.voice) }
        if let call, !macVoices.isEmpty { return call.send(.say(id: 0, "", voice: voice, speed: 1)) }
        callMac()
        mouth.getReady(settings.spareVoice)
    }

    /// False: nobody heard anything, so another voice must say it.
    private func throughMac(_ words: String, _ voice: String) async -> Bool {
        func no(_ why: String) -> Bool { macVoiceTrouble = "At \(Date.now.formatted(date: .omitted, time: .shortened)) another voice spoke. \(why)"; return false }
        if call == nil, pairing != nil, missed.timeIntervalSinceNow < -60 {
            callMac()
            for _ in 0..<30 where call == nil && missed.timeIntervalSinceNow < -60 { try? await Task.sleep(for: .milliseconds(100)) }
        }
        guard let line = call else { return no("I couldn't reach your Mac. It must be awake, with Friday open, on the same Wi-Fi.") }
        guard macVoices.contains(where: { $0.id == voice }) else { return no("Your Mac doesn't have that voice any more.") }
        sayings += 1
        let id = sayings, (pieces, out) = AsyncThrowingStream.makeStream(of: VoicePiece.self)
        out.onTermination = { if case .cancelled = $0 { line.send(.hush(id: id)) } }
        saying?.out.finish()
        saying = (id, out, false)
        line.send(.say(id: id, words, voice: voice, speed: settings.speed))
        let limit = Task {
            try? await Task.sleep(for: .seconds(macPatience))
            if !Task.isCancelled, let saying, saying.id == id, !saying.hasBegun { out.finish(throwing: PhoneTrouble("too late")); line.send(.hush(id: id)) }
        }
        defer {
            limit.cancel()
            if saying?.id == id { saying = nil }
        }
        guard await mouth.play(pieces) else { return no("Your Mac didn't answer in time.") }
        macVoiceTrouble = nil
        return true
    }

    private func show(_ state: BarState) { if star != state { star = state } }
    private var waiting: BarState {
        if let agreeing { return .asking(agreeing.ask) }
        if let missing { let one = NamedAnswers.read(missing); return .asking(Ask(one.question, yes: "Answer", choices: one.choices)) }
        return .hidden
    }

    // MARK: Keys and counting

    public func save(_ key: String, for id: String) throws {
        try vault.save(key.trimmingCharacters(in: .whitespacesAndNewlines), id)
        keys.insert(id)
        settings.brain = id
    }

    public func removeKey(_ id: String) {
        vault.forget(id)
        keys.remove(id)
        if settings.brain == id { settings.brain = "apple" }
    }

    private func count(_ answer: BrainAnswer, _ brain: String) {
        var one = PhoneSpent(day: Calendar.current.startOfDay(for: .now), brain: brain)
        (one.calls, one.tokensIn, one.tokensOut, one.dollars) = (1, answer.tokensIn, answer.tokensOut, answer.dollars)
        add(one)
    }

    private func add(_ new: PhoneSpent) {
        var one = spending.last { $0.id == new.id } ?? PhoneSpent(day: new.day, brain: new.brain)
        one.calls += new.calls; one.tokensIn += new.tokensIn; one.tokensOut += new.tokensOut
        if let dollars = new.dollars { one.dollars = (one.dollars ?? 0) + dollars }
        spending = Array((spending.filter { $0.id != one.id } + [one]).suffix(400))
        keep(spending, "spending.json")
    }
}

extension Optional where Wrapped: Sendable {
    @MainActor fileprivate func asyncMap<T>(_ how: @MainActor (Wrapped) async -> T) async -> T? { if let self { await how(self) } else { nil } }
}
