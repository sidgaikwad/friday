import AppKit
import Brains
import FridayCore
import FridayEngine
import FridayUI
import MacHands
import MacLink
import ServiceManagement
import ListUI
import StarUI
import SwiftUI
import Voice

/// SwiftUI has a `Settings` too.
typealias Choices = FridayUI.Settings

/// Friday, the app: a star in the menu bar, one window, the star bar, ears and a mouth.
@MainActor
final class FridayApp: NSObject, NSApplicationDelegate, NSWindowDelegate, NSPopoverDelegate {
    private lazy var store = script?.requests.contains(where: { $0 == "talk" || $0 == "yes" }) == true ? Store(.temporaryDirectory.appending(path: "friday-try")) : Store()
    /// What is wrong with a file, until you were told. Each is said once.
    private var untold: [String] = [], told: Set<String> = []
    /// The settings couldn't be opened, so they aren't saved over.
    private var settingsAreShut = false
    private var settingsFile: URL { store.folder.appending(path: "settings.json") }
    let model: AppModel
    /// For trying it out without anybody there.
    var script: (requests: [String], pictures: URL)?
    /// Then nothing is said out loud, no microphone opens, and no AI is asked.
    var pretend: PretendTalk?
    var isWorking: Bool { work != nil }
    /// While somebody else uses the Mac: nothing on the screen, and the keyboard stays theirs.
    var isUnseen: Bool { script?.requests.first == "unseen" }
    private let talk = Conversation()
    /// Talking live, while it lasts.
    var live: LiveConversation?
    let liveSound = LiveSound()
    /// The live talk waits for how its task ends.
    var liveResult: CheckedContinuation<String, Never>?
    private let voices = Dictionary(uniqueKeysWithValues: LocalVoice.allCases.map { ($0.rawValue, VoiceHelper($0, program: Bundle.main.executableURL!, arguments: ["speak"])) })
    private var talkingWith: String?
    private let keys = HotKeys()
    private var holding = HoldToTalk()
    private var ripening: Task<Void, Never>?
    private var isLocked = false
    /// Until then, a sentence without "Hey Friday" counts too.
    private var goesOnUntil: Date? { didSet { talk.expects = goesOnUntil != nil } }
    private var goneOn = 0
    /// How often you cut it off, so that nothing goes on by itself after that.
    private var cuts = 0
    /// The fact that is used now: "my sister = Maya".
    private var using: String?
    /// What to do instead, once the old task has stopped.
    private var redo: (said: String, from: Origin)?
    /// Where the request that is going came from.
    private var origin = Origin()
    /// Asked for while it worked.
    private var queue: [(said: String, bySpeech: Bool, from: Origin)] = [] { didSet { model.waiting = queue.map(\.said) } }
    private let chime = Chime()
    lazy var phone = PhoneLine(model)
    /// What it asks you, here and on your iPhone.
    private lazy var questions = Questions { [weak self] in self?.phone.send($0) }
    /// The task that runs now was asked for on your iPhone, under this number.
    private var forPhone: Int? { get { questions.task } set { questions.task = newValue } }
    private var thinking: (id: Int, task: Task<Void, Never>)?
    /// What it says for your iPhone now.
    private var saying: (id: Int, task: Task<Void, Never>)?
    private var inApp: String?
    private lazy var bar: StarBar = {
        let bar = StarBar(onStop: { [weak self] in self?.stop("you pressed Stop") }, onAnswer: { [weak self] in self?.pressed($0) }, onChoose: { [weak self] in self?.reply($0) })
        bar.model.icon = { [weak self] in self?.model.icon(of: $0) }
        bar.onAway = { [weak self] in self?.clickedAway() }
        return bar
    }()
    private(set) var window: NSWindow?
    private var item: NSStatusItem?
    private let popover = NSPopover()

    /// The task that runs now.
    var work: (task: Task<Void, Never>, stop: StopSignal)?
    /// Asks for words out loud and listens.
    private var hearing: Task<Void, Never>?
    /// What you answered last. The pill shows that then, so that you see it was heard right.
    private var replied: String?
    /// You spoke, so Friday may speak back.
    var bySpeech = false
    /// How the task that runs now is being done.
    private var way: Approach?
    private var talked = Talked()
    private var hiding: Task<Void, Never>?
    private var watching: Timer?
    private var elevenVoices: [VoiceAPI.Voice] = []

    override init() {
        let file = Store().folder.appending(path: "settings.json")
        var settings = Choices()
        settings.brain = BrainChoice.usual
        if let data = try? Data(contentsOf: file) { settings = Choices.read(data) }
        if !BrainChoice.plans, settings.brain.hasSuffix("-plan") { settings.brain = BrainChoice.usual }
        model = AppModel(settings)
        super.init()
    }

    // MARK: Start

    func applicationDidFinishLaunching(_ notification: Notification) {
        // A second Friday would press and listen twice.
        if script == nil, let other = NSRunningApplication.runningApplications(withBundleIdentifier: Bundle.main.bundleIdentifier ?? "dev.friday.app").first(where: { $0 != .current && $0.activationPolicy != .prohibited && $0.isFinishedLaunching }) {
            other.activate()
            return NSApp.terminate(nil)
        }
        NSApp.mainMenu = menu()
        bar.isOff = isUnseen
        connect()
        load()
        model.local = Self.localModels()
        checkSpeech()
        apply(from: nil)
        if !isUnseen { makeItem() }
        model.isSetUp = UserDefaults.standard.bool(forKey: "isSetUp")
        // At login it only waits in the menu bar.
        if !model.isSetUp || !launchedAtLogin { open(.home) }
        if let script { tryOut(script.requests, pictures: script.pictures) }
    }

    private var launchedAtLogin: Bool {
        NSAppleEventManager.shared().currentAppleEvent?.paramDescriptor(forKeyword: keyAEPropData)?.enumCodeValue == keyAELaunchedAsLogInItem
    }

    func applicationShouldHandleReopen(_ sender: NSApplication, hasVisibleWindows: Bool) -> Bool {
        open(model.page)
        return false
    }

    func applicationWillTerminate(_ notification: Notification) {
        work?.stop.stop("Friday was closed")
        live?.end()
        for voice in voices.values { Task { await voice.end() } }
    }

    private func load() {
        store.trouble = { [weak self] why in Task { @MainActor in self?.hear(why) } }
        do { try store.checkSettings() } catch { settingsAreShut = true }
        model.history = store.history()
        model.spending = store.spending()
        model.planUse = store.planUse()
        refreshLearned()
        model.lastSent = try? String(contentsOf: store.lastSent, encoding: .utf8)
        model.services = BrainChoice.all() + LiveChoice.all() + [
            Service(id: "elevenLabs", name: "ElevenLabs", about: "Lifelike voices, with your own key", job: .voice, sends: "What Friday says goes to ElevenLabs. Your own voice doesn't.", needsKey: true, hasKey: KeyStore.has("elevenLabs")),
            Service(id: "huggingFace", name: "Hugging Face", about: "Kokoro on a server, with your own key", job: .voice, sends: "What Friday says goes to Hugging Face and fal.ai. Your own voice doesn't.", needsKey: true, hasKey: KeyStore.has("huggingFace")),
        ]
        model.microphones = Microphone.all()
        model.knowsMyVoice = store.voicePrint() != nil
        model.apps = InstalledApp.all().filter { AllowedApp.other($0) != nil || ["Calculator", "Notes", "WhatsApp"].contains($0.name) }.map { ($0.bundleID, $0.name) }.sorted { $0.1.lowercased() < $1.1.lowercased() }
        checkPermissions()
    }

    private func refreshLearned() {
        let tasks = ((try? store.tasks()) ?? SavedTasks()).list.enumerated().map { Learned(id: "task \($0)", words: $1.words, app: $1.app) }
        let recipes = ((try? store.recipes()) ?? Recipes()).list.enumerated().map { Learned(id: "recipe \($0)", words: $1.shown, app: $1.app) }
        let lists = ((try? store.errands()) ?? Errands()).list.enumerated().map { Learned(id: "list \($0)", words: $1.words, app: "Several apps") }
        model.learned = lists + tasks + recipes
        model.told = (try? store.facts())?.told ?? []
        (model.hasOldLearned, model.hasOldHistory) = (store.hasOldLearned, store.hasOldHistory)
    }

    private func hear(_ trouble: String) {
        guard told.insert(trouble).inserted else { return }
        untold.append(trouble)
        if work == nil, model.bar == .hidden { _ = tellTrouble() }
    }

    /// False if there is nothing to tell.
    private func tellTrouble() -> Bool {
        guard work == nil, !untold.isEmpty else { return false }
        let words = untold.joined(separator: ". ")
        untold = []
        show(.stopped(words))
        hideSoon(after: max(6, Double(words.split(separator: " ").count) / 2))
        return true
    }

    // MARK: What the windows ask for

    private func connect() {
        model.changed = { [weak self] old in self?.apply(from: old) }
        model.act.ask = { [weak self] in self?.start($0, bySpeech: false) }
        model.act.stop = { [weak self] in self?.stop("you pressed Stop") }
        model.act.answer = { [weak self] in self?.answer($0) }
        model.act.reply = { [weak self] in self?.reply($0) }
        model.act.listen = { [weak self] in self?.listenOnce() }
        model.act.forget = { [weak self] in self?.forget($0) }
        model.act.forgetTold = { [weak self] in self?.forgetTold($0) }
        model.act.forgetAll = { [weak self] in
            guard let self else { return }
            do { try store.forgetLearned() } catch { show(.stopped("I couldn't delete all of what I learned: \(error.localizedDescription)")); hideSoon() }
            refreshLearned()
        }
        model.act.clearHistory = { [weak self] in
            guard let self else { return }
            model.history = []
            do { try store.forgetHistory() } catch { show(.stopped("I couldn't delete all of your history: \(error.localizedDescription)")); hideSoon() }
            refreshLearned()
        }
        model.act.allow = { [weak self] in self?.allow($0) }
        model.act.saveKey = { [weak self] in self?.saveKey($1, for: $0) }
        model.act.removeKey = { [weak self] in self?.removeKey($0) }
        model.act.testVoice = { [weak self] in self?.testVoice($0) }
        model.act.learnMyVoice = { [weak self] in self?.learnMyVoice() }
        model.act.getSpeech = { [weak self] in self?.getSpeech() }
        model.act.getModel = { [weak self] in self?.getModel($0) }
        model.act.removeModel = { [weak self] in self?.removeModel($0) }
        model.act.otherUser = { HotKeys.other(using: $0) }
        model.act.recordKeys = { [weak self] on in on ? self?.keys.removeAll() : self?.setKeys() }
        model.act.finishSetup = { [weak self] in
            UserDefaults.standard.set(true, forKey: "isSetUp")
            self?.model.page = .home
            self?.model.isSetUp = true
        }

        model.act.forgetPhone = { [weak self] in self?.phone.forget() }
        phone.heard = { [weak self] in self?.heard($0) }
        phone.came = { [weak self] in
            self?.questions.phoneCame()
            self?.phone.tell(LocalModels.isHere(LocalVoice.ru.rawValue) ? LocalVoice.ru.voices.map { MacVoice(id: $0.id, name: $0.name, about: $0.about) } : [])
        }
        phone.left = { [weak self] in self?.thinking?.task.cancel(); self?.saying?.task.cancel() }
        talk.began = { [weak self] in self?.heardName() }
        talk.asked = { [weak self] in self?.said($0) }
        talk.nothing = { [weak self] in self?.heardNothing() }
        talk.level = { [weak self] in
            self?.model.voice = $0
            self?.bar.model.voice = $0
        }
        talk.trouble = { [weak self] in self?.model.speechTrouble = $0 }
        talk.overheard = { [weak self] in self?.overheard($0, since: $1) ?? .nothing }
        // Behind a locked screen nobody talks to Friday.
        let news = DistributedNotificationCenter.default()
        news.addObserver(forName: .init("com.apple.screenIsLocked"), object: nil, queue: .main) { [weak self] _ in MainActor.assumeIsolated { self?.isLocked = true; self?.setAwake() } }
        news.addObserver(forName: .init("com.apple.screenIsUnlocked"), object: nil, queue: .main) { [weak self] _ in MainActor.assumeIsolated { self?.isLocked = false; self?.setAwake() } }
    }

    // MARK: Going on without the name

    private func overheard(_ words: String, since: Date) -> Conversation.Overheard {
        if work != nil {
            guard !questions.waitsForYes, !questions.waitsForWords else { return .nothing }
            if WakeWord.answer(in: words) == false, words.lowercased().contains("stop") {
                stop("you said stop")
                return .handled
            }
            return WakeWord.correction(in: words).map { new in .yours { [weak self] in self?.correct(new) } } ?? .nothing
        }
        guard let ends = goesOnUntil, since <= ends, WakeWord.request(in: words) == nil else { return .nothing }
        if WakeWord.isEnough(words) {
            endTalk()
            return .handled
        }
        // A cough isn't a sentence.
        guard words.contains(where: \.isLetter) else { return .nothing }
        return .yours { [weak self] in
            guard let self, work == nil else { return }
            goneOn += 1
            goesOnUntil = nil
            start(words, bySpeech: true)
        }
    }

    /// For 10 seconds after an answer, the next sentence is for Friday, however long it gets. After 10 in a row it wants its name once.
    private func goOn() {
        guard model.settings.talksOn, talk.isAwake, bySpeech, goneOn < 10, work == nil else { return }
        let end = Date.now.addingTimeInterval(10)
        goesOnUntil = end
        hiding?.cancel()
        bar.show(.listening(""))
        model.bar = .listening("")
        hiding = Task {
            await talk.quiet(until: end)
            if !Task.isCancelled, work == nil { endTalk() }
        }
    }

    private func endTalk() {
        goesOnUntil = nil
        goneOn = 0
        if work == nil { show(.hidden) }
    }

    /// You clicked somewhere else. As with Siri, it stops listening and speaking right there. A task goes on: that has its own Stop, and a note stays until you could read it.
    private func clickedAway() {
        guard work == nil, !holding.isHeld else { return }
        let isTalking = if case .listening = model.bar { true } else { live != nil || talk.isSpeaking }
        guard isTalking else { return }
        cuts += 1
        live?.end()
        if holding.isLocked { act(holding.otherKey(isEsc: true)) }
        talk.stopListening()
        talk.hush()
        endTalk()
    }

    /// Stops what it does and starts again with what you want instead.
    private func correct(_ new: String, isYours: Bool = true) {
        guard work != nil else { return start(new, bySpeech: true, from: Origin(isYours: isYours)) }
        let isWhole = Quick.read(new, apps: model.apps.map(\.name)) != nil || Engine.app(for: new) != nil
        let isAboutTheOldOne = new.lowercased().split(separator: " ").contains { ["it", "one", "that", "this", "them", "her", "him"].contains($0) }
        redo = (isWhole && !isAboutTheOldOne || Facts.read(model.said) != nil ? new : "\(model.said)\nNo, that was wrong. \(new)", origin.corrected(isYours: isYours))
        stop("you corrected me")
    }

    /// Everything you set takes effect at once.
    private func apply(from old: Choices?) {
        let new = model.settings
        if old != nil, !settingsAreShut { try? store.save(JSONEncoder().encode(new), settingsFile) }
        if old?.mouth != new.mouth { refreshVoices(keep: old == nil) }
        bar.isAtTop = new.barPlace == .top
        bar.isShared = new.showsWhenSharing
        bar.model.usual = new.palette.light
        setGlass()
        if !isUnseen, old == nil || old?.talkKey != new.talkKey || old?.openKey != new.openKey || old?.ignoreBelow != new.ignoreBelow || old?.doubleTapLocks != new.doubleTapLocks { setKeys() }
        if !isUnseen, (old?.iPhone ?? false) != new.iPhone { phone.turn(new.iPhone) }
        if let old, old.startsAtLogin != new.startsAtLogin {
            do { new.startsAtLogin ? try SMAppService.mainApp.register() : try SMAppService.mainApp.unregister() } catch { model.settings.startsAtLogin = old.startsAtLogin }
        }
        talk.microphone = new.microphone
        talk.speed = new.speed
        talk.voice = model.settings.voice
        talk.mine = store.follows(onlyMine: new.onlyMyVoice)
        if old?.ears != new.ears || old?.language != new.language { talk.ears = LocalEars(rawValue: new.ears.rawValue).map { ParakeetEars($0) } ?? AppleEars(language: new.language) }
        setMouth()
        talk.service = switch new.mouth {
        case .elevenLabs: { text, voice, speed in
            guard let key = KeyStore.read("elevenLabs") else { throw NoKey() }
            return try await VoiceAPI.elevenLabs(text, voice: voice, speed: speed, key: key)
        }
        case .huggingFace: { text, voice, speed in
            guard let key = KeyStore.read("huggingFace") else { throw NoKey() }
            return try await VoiceAPI.huggingFace(text, voice: voice, speed: speed, key: key)
        }
        case .kokoro, .phonon, .supertonic, .ru, .mac: nil
        }
        setAwake()
        if let old, !new.keepsHistory, old.keepsHistory { model.act.clearHistory() }
        window?.appearance = new.look == .auto ? nil : NSAppearance(named: new.look == .night ? .darkAqua : .aqua)
        popover.appearance = window?.appearance
    }

    /// The desktop can only shine through a window that isn't solid.
    private func setGlass() {
        let glass = model.settings.glass
        window?.isOpaque = !glass
        window?.backgroundColor = glass ? .clear : .windowBackgroundColor
    }

    /// Until the picked voice is here, the Mac's voice speaks. A voice service has a voice on this Mac behind it.
    private func setMouth() {
        let wanted = [model.settings.mouth.rawValue, "kokoro", "phonon", "supertonic"].first { voices[$0] != nil && model.isHere($0) }
        let id = model.settings.mouth == .mac || (voices[model.settings.mouth.rawValue] != nil && wanted != model.settings.mouth.rawValue) ? nil : wanted
        // Only one of them needs to stay in memory.
        if let old = talkingWith, old != id { Task { [voice = voices[old]] in await voice?.end() } }
        talkingWith = id
        talk.mouth = id.flatMap { voices[$0] } ?? MacMouth.shared
        if let id, let first = LocalVoice(rawValue: id)?.voices.first { talk.spare = first.id }
    }

    /// Listens for its name only when it can hear and is allowed to.
    private func setAwake() {
        if isLocked { live?.end() }
        // One of them listens at a time.
        guard model.settings.heyFriday, !isLocked, live == nil, !isUnseen else { return talk.isAwake = false }
        if !Microphone.isAllowed { return allow(.microphone) }
        guard canHear else { return model.settings.ears == .parakeet ? getSpeech() : getModel(model.settings.ears.rawValue) }
        talk.isAwake = true
        // So that the first "hey Friday" isn't slow.
        talk.warmUp()
    }

    private var canHear: Bool { model.isHere(model.settings.ears.rawValue) }
    /// It can take an answer by voice right now.
    private var hearsYou: Bool { pretend != nil || canHear && Microphone.isAllowed }

    private func say(_ words: String) async { if let pretend { await pretend.say(words) } else { await talk.say(words) } }
    private func listen(for seconds: Double) async -> String? { if let pretend { await pretend.listen(for: seconds) } else { await talk.listen(for: seconds) } }
    private func listenForAnswer(for seconds: Double) async -> Spoken? { if let pretend { await pretend.answer(for: seconds) } else { await talk.answer(for: seconds) } }
    private func ring(_ kind: Chime.Kind) { if model.settings.sounds, pretend == nil { chime.play(kind) } }

    private func setKeys() {
        keys.removeAll()
        holding = HoldToTalk(ignoreBelow: model.settings.ignoreBelow, locksOnDoubleTap: model.settings.doubleTapLocks)
        keys.otherKey = { [weak self] isEsc in self?.act(self?.holding.otherKey(isEsc: isEsc)) }
        keys.set(1, model.settings.talkKey, down: { [weak self] in self?.act(self?.holding.down()) },
            up: { [weak self] in self?.act(self?.holding.up(at: ProcessInfo.processInfo.systemUptime)) })
        keys.set(2, model.settings.openKey, down: { [weak self] in self?.open(.home) })
    }

    // MARK: Hearing

    private func act(_ what: HoldToTalk.Act?) {
        guard let what else { return }
        ripening?.cancel()
        switch what {
        case .wait:
            // Your finger is on the key. A yes that is about to be sent doesn't take that for silence.
            if !talk.isSpeaking { hearYesAgain() }
            ripening = Task {
                try? await Task.sleep(for: .seconds(holding.ignoreBelow))
                if !Task.isCancelled { act(holding.ripe()) }
            }
            return
        case .begin:
            if work == nil, let live { live.end(); break }
            if talkLive() { break }
            guard canListen() else { break }
            bySpeech = true
            // What you hold the key for is the answer.
            if questions.waitsForWords { hearing?.cancel(); hearing = nil; talk.stopListening() }
            hearYesAgain()
            talk.hold()
            if holding.isLocked {
                ripening = Task {
                    // Forgotten, it doesn't listen for ever.
                    try? await Task.sleep(for: .seconds(60))
                    if !Task.isCancelled { act(holding.down()); _ = holding.up(at: 0) }
                }
            }
        case .finish: talk.release()
        case .drop: talk.dropHold()
            // The key was part of a shortcut.
            if let live, !live.isOpen { live.end() }
        }
        keys.watchesEsc = holding.isLocked
    }

    private func canListen() -> Bool {
        if !Microphone.isAllowed {
            allow(.microphone)
            return false
        }
        if canHear { return true }
        show(.stopped(isComing(model.settings.ears.rawValue) ? "My ears are still coming in" : "I need ears first. See Voice in my window"))
        hideSoon()
        if !isComing(model.settings.ears.rawValue) { open(.voice) }
        return false
    }

    private func listenOnce() {
        if let live, work == nil { return live.end() }
        if work == nil, talkLive() { return }
        guard canListen(), work == nil || questions.waitsForWords || questions.waitsForYes else { return }
        if questions.waitsForWords, let question = model.missing { return hear(question, aloud: false) }
        heardName()
        Task {
            if let heard = await talk.answer(for: 7), !heard.words.isEmpty { said(heard) } else { heardNothing() }
        }
    }

    private func heardName() {
        bySpeech = true
        guard work == nil else { return }
        ring(.listen)
        show(.listening(""))
    }

    private func heardNothing() {
        if work == nil { show(.hidden) }
        // The key was only tapped, and the question still waits.
        if questions.waitsForWords, hearing == nil, let question = model.missing { hear(question, aloud: false) }
        hearYesAgain()
    }

    /// A yes from before the key went down, or before words that couldn't be understood, sends nothing any more.
    private func hearYesAgain() {
        if questions.waitsForYes, hearing != nil, let question = model.question, question.risk == .send { hearYes(question) }
    }

    /// Words from your voice. What they mean depends on what Friday is doing.
    private func said(_ one: Spoken) {
        let heard = one.words
        if questions.waitsForYes, let question = model.question {
            // With the key held, or called by its name.
            hearYes(question, first: Spoken(WakeWord.request(in: heard) ?? heard, isYours: one.isYours))
        } else if questions.waitsForWords {
            if let said = WakeWord.reply(in: heard) { reply(said) } else { heardNothing() }
        } else if work != nil {
            if WakeWord.answer(in: heard) == false { stop("you said stop") } else if let new = WakeWord.correction(in: heard) { correct(new, isYours: one.isYours) } else { start(heard, bySpeech: true, from: Origin(isYours: one.isYours)) }
        } else {
            goneOn = 0
            // What needs no AI, or is for an app it knows, is quicker without the live talk.
            // And what you tell Friday about you is for no company.
            let isPlain = Facts.read(heard) != nil || Quick.read(heard, apps: model.apps.map(\.name)) != nil || Engine.app(for: heard) != nil
            if isPlain || !talkLive(heard) { start(heard, bySpeech: true, from: Origin(isYours: one.isYours)) }
        }
    }

    // MARK: Talking live

    /// Starts to talk over the open connection, if you turned that on. False: the usual way.
    private func talkLive(_ first: String = "") -> Bool {
        guard live == nil, work == nil, model.settings.talksLive, Microphone.isAllowed, let one = LiveChoice.talk(model.settings) else { return false }
        goesOnUntil = nil
        talk.hush()
        hiding?.cancel()
        live = one
        setAwake()
        bySpeech = true
        model.speechTrouble = nil
        one.play = { [liveSound] in liveSound.play($0) }
        one.quiet = { [liveSound] in liveSound.quiet() }
        one.isPlaying = { [liveSound] in liveSound.isPlaying }
        one.ready = { [weak self] in self?.show(.listening("")) }
        one.heard = { [weak self] in if self?.work == nil { self?.show(.listening($0)) } }
        one.saying = { [weak self] in if self?.work == nil { self?.model.answer = $0; self?.show(.done($0)) } }
        one.talked = { [weak self] in self?.talked.add([$0]) }
        one.used = { [weak self] in self?.count($1, from: $0) }
        one.work = { [weak self] in await self?.workLive($0) ?? "Friday was closed." }
        ring(.listen)
        show(first.isEmpty ? .listening("") : .thinking(first))
        let before = talked.lately()
        Task {
            var why: String?
            do {
                try liveSound.open(rate: one.company.hears, lost: { Task { @MainActor in one.end() } }) { sound, loud in
                    Task { @MainActor in self.hearLive(sound, loud) }
                }
                try await one.run(first: first, before: before)
            } catch { why = "\(error)" }
            let wasOpen = one.isOpen
            one.end()
            liveSound.close()
            live = nil
            model.voice = 0
            bar.model.voice = 0
            setAwake()
            guard work == nil else { return }
            guard let why else { return show(.hidden) }
            model.speechTrouble = why
            // It never opened, so what you asked is done the usual way.
            if !wasOpen, !first.isEmpty { return start(first, bySpeech: true) }
            show(.stopped(why))
            hideSoon()
        }
        return true
    }

    private func hearLive(_ sound: Data, _ loud: Double) {
        guard let live else { return }
        if work == nil { model.voice = loud; bar.model.voice = loud }
        // Without echo removal it would answer itself.
        if liveSound.isPlaying, !liveSound.hearsItselfNot { return }
        live.hear(sound, isLoud: loud > 0.35)
    }

    /// The live model only said that you want something. This does it, from your own words.
    private func workLive(_ words: String) async -> String {
        guard work == nil else { return "Friday is still busy with something else. Nothing was done." }
        // "On it" may finish first.
        for _ in 0..<30 where liveSound.isPlaying { try? await Task.sleep(for: .milliseconds(100)) }
        guard work == nil, live != nil else { return "Nothing was done." }
        start(words, bySpeech: true, from: Origin(isLive: true))
        guard work != nil else { return "Nothing was done. Friday needs Accessibility in System Settings first." }
        return await withCheckedContinuation { liveResult = $0 }
    }

    // MARK: Doing

    func start(_ said: String, bySpeech: Bool, from: Origin = Origin()) {
        guard work == nil else {
            // It waits its turn.
            if queue.count < 5 { queue.append((said, bySpeech, from)) }
            ring(.listen)
            return
        }
        goesOnUntil = nil
        guard AXIsProcessTrusted() else {
            show(.stopped("Turn on Accessibility for me first"))
            hideSoon()
            return allow(.accessibility)
        }
        self.bySpeech = bySpeech
        talk.hush()
        hiding?.cancel()
        popover.performClose(nil)
        model.said = said
        (replied, using) = (nil, nil)
        model.steps = []
        (model.list, model.listEnd) = ([], nil)
        model.answer = nil
        model.next = "Getting ready"
        show(.thinking(said))
        let stop = StopSignal(), settings = model.settings, began = Date()
        let pretend = pretend
        var engine = Engine { if let pretend { pretend } else { try await BrainChoice.make(settings.brain, model: settings.models[settings.brain]) } }
        engine.live = LiveChoice.steps(settings)
        way = nil
        engine.store = store
        engine.blocked = Set(settings.blockedApps.keys)
        engine.learns = settings.learns
        origin = from
        origin.isForPhone = forPhone != nil
        engine.memory = origin.memory(isOn: settings.remembers)
        engine.mouseStops = settings.mouseStops
        engine.asksForClaude = settings.asksForClaude
        engine.before = talked.lately()
        engine.answered = { name, answer in Task { @MainActor in self.count(answer, from: name) } }
        // The app lives as long as Friday runs.
        let you = Engine.You(
            tell: { event in Task { @MainActor in self.happened(event, since: began) } },
            agree: { question in await self.ask(question) },
            answer: { question in await self.askWords(question) },
            choose: { question in await self.askWords(question, patience: 75) })
        let task = Task {
            let result = await engine.perform(said, stop: stop, with: you)
            // What you corrected comes again, in the right words.
            if self.redo == nil { self.talked.add(result.talk) }
            if case .answered = result.outcome, let wish = Facts.read(said) { self.talked.forget(wish) }
            self.ended(result.outcome, app: result.app, keeps: result.keeps, said: said, seconds: Date().timeIntervalSince(began))
        }
        work = (task, stop)
    }

    // MARK: Your iPhone

    /// Your iPhone asked for something, or answers a question. The task itself is the same as any other.
    private func heard(_ message: ToMac) {
        switch message {
        case .hello: break
        case .ask(let id, let said):
            func no(_ why: String) { phone.send(.ended(id: id, words: why, went: false)) }
            guard !said.isEmpty, said.count < 2000 else { return no("I didn't understand that") }
            guard !isLocked else { return phone.send(.locked(id: id)) }
            guard work == nil else { return no("Your Mac is still busy with something else") }
            guard AXIsProcessTrusted() else { return no("Turn on Accessibility for me on your Mac first") }
            forPhone = id
            start(said, bySpeech: false)
        case .think(let id, let system, let prompt, let png):
            let settings = model.settings
            thinking?.task.cancel()
            thinking = (id, Task {
                do {
                    let brain = try await BrainChoice.make(settings.brain, model: settings.models[settings.brain])
                    let answer = if let png { try await brain.answer(system: system, prompt: prompt, picture: png) } else { try await brain.answer(system: system, prompt: prompt) }
                    guard !Task.isCancelled else { return }
                    count(answer, from: brain.name)
                    phone.send(.ended(id: id, words: answer.text.trimmingCharacters(in: .whitespacesAndNewlines), went: true))
                } catch { if !Task.isCancelled { phone.send(.ended(id: id, words: "\(error)", went: false)) } }
            })
        case .yes, .words: questions.heard(message, isLocked: isLocked)
        case .say(let id, let words, let voice, let speed): say(words, voice, speed, forPhone: id)
        case .hush(let id): if id == saying?.id { saying?.task.cancel() }
        case .stop(let id):
            if id == thinking?.id { thinking?.task.cancel() }
            // Of a task that began here, your iPhone only knows the question. While that waits, it may stop it.
            if id == forPhone || id == ToPhone.macsOwn && forPhone == nil && (questions.waitsForYes || questions.waitsForWords) { stop("you pressed Stop on your iPhone") }
        }
    }

    /// Your own voice is too big for the iPhone. So this Mac makes the sound, and only the iPhone plays it.
    private func say(_ words: String, _ voice: String, _ speed: Double, forPhone id: Int) {
        let words = Aloud.words(words)
        saying?.task.cancel()
        guard LocalModels.isHere(LocalVoice.ru.rawValue), let ru = voices[LocalVoice.ru.rawValue], words.count < 5000, LocalVoice.ru.voices.contains(where: { $0.id == voice }) else { return phone.send(.said(id: id, went: false)) }
        saying = (id, Task { [phone] in
            do {
                guard !words.isEmpty else { return try await ru.load { _ in } }
                guard let pieces = ru.pieces(words, voice: voice, speed: min(2, max(0.5, speed))) else { throw VoiceTrouble("That voice said nothing") }
                for try await piece in pieces { phone.send(.sound(id: id, SmallSound.pack(piece.samples), rate: piece.rate)) }
                if !Task.isCancelled { phone.send(.said(id: id, went: true)) }
            } catch { phone.send(.said(id: id, went: false)) }
        })
    }

    private func tellPhone(_ message: (Int) -> ToPhone) { if let forPhone { phone.send(message(forPhone)) } }

    private func happened(_ event: Engine.Event, since began: Date) {
        guard work != nil else { return }
        // The pill says which line of the list it is on, all the time.
        let line = model.list.first { $0.state == .going }, over = model.list.count(where: \.isOver)
        func busy(_ words: String) { show(.working(line.map { "\($0.place): \(words)" } ?? words, proven: over, of: max(1, model.list.count))) }
        switch event {
        case .list(let lines):
            tellPhone { .list(id: $0, lines) }
            let old = line?.id
            model.list = lines
            guard let now = lines.first(where: { $0.state == .going }), now.id != old else { return }
            model.steps = []
            model.next = now.words
            show(.working("\(now.place): \(now.title)", proven: lines.count(where: \.isOver), of: lines.count))
        case .opening(let app):
            inApp = app
            model.next = "Opening \(app)"
            tellPhone { .doing(id: $0, "Opening \(app)") }
            if line == nil { show(.working("Opening \(app)", proven: 0, of: 1)) }
        case .using(let fact):
            using = fact
            model.next = fact
            show(.thinking(fact))
        case .thinking:
            model.next = using.map { "Thinking, with \($0)" } ?? "Thinking"
            tellPhone { .doing(id: $0, "Thinking") }
            if line == nil { show(.thinking(replied ?? using ?? model.said)) }
        case .planning(let words):
            model.next = words
            tellPhone { .doing(id: $0, words) }
            show(.working(words, proven: over, of: max(1, model.list.count)))
        case .looking(let app):
            inApp = app
            model.next = "Looking at \(app)"
            tellPhone { .doing(id: $0, "Looking at \(app)") }
            busy("Looking at \(app)")
        case .step(let words, let proven, let all):
            tellPhone { .step(id: $0, words) }
            let before = model.steps.map(\.seconds).reduce(0, +)
            model.steps.append(.init(id: model.steps.count, words: words, seconds: max(0, Date().timeIntervalSince(began) - before)))
            model.next = proven < all ? "Next step" : "Checking"
            line == nil ? show(.working(words, proven: proven, of: all)) : busy(words)
        case .learned: refreshLearned()
        case .way(let one): way = one
        }
    }

    private func ended(_ outcome: Engine.Outcome, app: String, keeps: Engine.Keeps, said: String, seconds: Double) {
        work = nil
        questions.stop()
        model.next = nil
        if let new = redo {
            redo = nil
            return start(new.said, bySpeech: bySpeech, from: new.from)
        }
        let (ending, words, usedAI): (Entry.Ending, String, Bool) = switch outcome {
        case .done(let words, let usedAI), .answered(let words, let usedAI): (.done, words, usedAI)
        case .cannot(let why): (.cannot, why, true)
        case .stopped(let why): (.stopped, why, true)
        case .unanswered(let what): (.unanswered, what, true)
        }
        let isForPhone = forPhone != nil
        tellPhone { .ended(id: $0, words: ending == .unanswered ? "Nothing was done, because this question got no answer: \(words)" : words, went: ending == .done) }
        forPhone = nil
        if case .answered = outcome { model.answer = words }
        let shown = ending == .unanswered ? "I got no answer, so I left it" : words
        if !model.list.isEmpty { model.listEnd = shown }
        // The voice says it in whole sentences. The pill needs fewer words.
        let end = model.list.isEmpty || shown != Errand.ending(model.list).words ? nil : Trail(model.list, isOver: true)
        let brief = end.map { [$0.words, $0.note].compactMap(\.self).joined(separator: ". ") } ?? shown
        show(ending == .done ? .done(brief) : .stopped(brief))
        ring(ending == .done ? .done : .stop)
        model.lastSent = try? String(contentsOf: store.lastSent, encoding: .utf8)
        refreshLearned()
        if model.settings.keepsHistory, let kept = keeps.words(words, went: ending == .done) {
            let entry = Entry(said: said, app: app, ending: ending, words: kept, seconds: seconds, usedAI: usedAI, way: way)
            model.history = (try? store.add(entry)) ?? (model.history + [entry]).suffix(500)
        }
        if let go = liveResult {
            // The live talk says it.
            liveResult = nil
            go.resume(returning: ending == .done ? words : ending == .unanswered ? "Nothing was done, because this question got no answer: \(words)" : "It wasn't done: \(words)")
            if !queue.isEmpty { let one = queue.removeFirst(); start(one.said, bySpeech: false, from: one.from) }
            return
        }
        // You are at your iPhone, not here.
        let speaks = shouldSpeak && !isForPhone
        Task {
            // Long enough to read it: about three words a second.
            let reading = Double(shown.split(separator: " ").count) / 3, mine = cuts
            if speaks { await say(shown) }
            guard work == nil, cuts == mine || !queue.isEmpty else { return }
            if !queue.isEmpty {
                try? await Task.sleep(for: .seconds(speaks ? 0.3 : 1.2))
                guard work == nil, !queue.isEmpty else { return }
                let one = queue.removeFirst()
                return start(one.said, bySpeech: one.bySpeech, from: one.from)
            }
            if speaks, ending != .stopped, ending != .unanswered { return goOn() }
            hideSoon(after: speaks ? 1 : ending == .done ? max(2.2, 1.5 + reading) : max(5, 1.5 + reading))
        }
    }

    private var shouldSpeak: Bool {
        switch model.settings.speaks {
        case .always: true
        case .voiceOnly: bySpeech
        case .never: false
        }
    }

    private func stop(_ why: String) {
        guard let work else { return }
        // Stop means everything.
        if redo == nil { queue = [] }
        work.stop.stop(why)
        work.task.cancel()
        questions.stop()
    }

    private func count(_ answer: BrainAnswer, from name: String) {
        model.spending = (try? store.add(answer, from: name)) ?? Spent.adding(answer, from: name, to: model.spending)
        if let use = answer.planUse {
            model.planUse = use
            phone.send(.plan(use))
            try? store.save(use)
        }
    }

    // MARK: Asking you

    /// On your iPhone too, wherever the task began. The first answer counts.
    func ask(_ question: Question) async -> Bool {
        let isByHand = question.risk?.needsHand == true
        model.question = question
        showAsk(question, isByHand && bySpeech ? .byHand : .off)
        ring(.ask)
        let isSoon: @MainActor @Sendable () -> Bool = { [weak self] in if case .asking(let ask) = self?.model.bar { ask.ears == .soon } else { false } }
        let agreed = work == nil ? false : await questions.agree(question.short, message: question.detail.isEmpty ? nil : question.detail, yes: question.yes, byHand: isByHand, within: Double(model.settings.answerSeconds), holds: isSoon) {
            guard mayHear else { return }
            let mine = questions.number
            hearing = Task {
                if bySpeech, shouldSpeak {
                    await say(question.short + (question.what.map { " It says: \($0)" } ?? (question.detail.isEmpty ? "" : " \(question.detail)")) + (isByHand ? " You have to press that one yourself." : ""))
                }
                guard !Task.isCancelled, questions.number == mine, questions.waitsForYes, !isByHand else { return }
                hearYes(question)
            }
        }
        hearing?.cancel()
        hearing = nil
        talk.stopListening()
        talk.hush()
        model.question = nil
        if work != nil { show(.working(agreed ? "Going on" : "Leaving it", proven: 0, of: 1)); tellPhone { .doing(id: $0, agreed ? "Going on" : "Leaving it") } }
        return agreed
    }

    /// While a question waits, the pill listens for the answer. Not for one that your iPhone asks too, and not while you look at Friday's own window: there you have the buttons and the keys.
    private var mayHear: Bool { forPhone == nil && hearsYou && (bySpeech || model.settings.hearsAnswers && !isSeen) }

    private func showAsk(_ question: Question, _ ears: Ask.Ears) {
        show(.asking(Ask(question.short, message: question.detail, yes: question.yes, sends: question.risk == .send, place: place, ears: ears, onlyYou: talk.mine != nil)))
    }

    /// The app it works in, for its picture.
    private var place: String? { model.list.first { $0.state == .going }?.place ?? inApp }

    /// `first`: what you said already, with the key held or after "Hey Friday".
    private func hearYes(_ question: Question, first: Spoken? = nil) {
        hearing?.cancel()
        talk.stopListening()
        let mine = questions.number
        hearing = Task {
            let one = YesAloud(risk: question.risk, moment: Ask.moment, show: { [weak self] now in
                guard let self, !Task.isCancelled, questions.number == mine, questions.waitsForYes else { return }
                let ears: Ask.Ears = switch now {
                case .listening: .open
                case .notYou: .notYou
                case .byHand: .byHand
                case .soon: .soon
                }
                showAsk(question, ears)
            }, listen: { [weak self] in await self?.listenForAnswer(for: $0) })
            guard let agreed = await one.answer(first: first), !Task.isCancelled, questions.number == mine else { return }
            answer(agreed)
        }
    }

    /// The buttons in the star bar.
    func pressed(_ agreed: Bool) {
        if questions.waitsForYes { return answer(agreed) }
        guard questions.waitsForWords, let question = model.missing else { return }
        guard agreed else { return stop("you pressed Cancel") }
        // It goes on right here. Friday's window only comes if it can't hear you.
        hearsYou ? hear(question, aloud: false) : open(.home)
    }

    private func answer(_ agreed: Bool) { questions.answer(agreed) }

    /// `patience`: how long it listens for you to begin.
    private func askWords(_ question: String, patience: Double = 12) async -> String? {
        model.missing = question
        ring(.ask)
        let said = work == nil ? nil : await questions.words(question) {
            if mayHear { return hear(question, aloud: bySpeech && shouldSpeak, patience: patience) }
            showPress(question)
            questions.leave(after: max(90, patience * 3))
            if forPhone == nil, !hearsYou { open(.home) }
        }
        hearing?.cancel()
        hearing = nil
        talk.stopListening()
        talk.hush()
        model.missing = nil
        replied = said
        if work != nil { show(.thinking(said ?? model.said)); tellPhone { .doing(id: $0, "Thinking") } }
        return said
    }

    /// It doesn't listen by itself now. Asked for on the iPhone, it is answered there, or here.
    private func showPress(_ question: String) {
        let one = NamedAnswers.read(question)
        show(.asking(Ask(one.question, message: forPhone != nil ? "Your iPhone asks you too" : hearsYou ? "Press Answer and say it, or type it in the menu bar" : "", yes: "Answer", choices: one.choices, place: place)))
    }

    /// A question that names its answers has a button for each.
    private func showNeed(_ question: String, isListening: Bool) {
        let one = NamedAnswers.read(question)
        show(one.choices.isEmpty ? .needing(question, isListening: isListening) : .asking(Ask(one.question, choices: one.choices, place: place, ears: isListening ? .open : .off)))
    }

    /// Asks on the pill and listens there. Nothing opens, and nothing has to be pressed.
    private func hear(_ question: String, aloud: Bool, patience: Double = 12) {
        hearing?.cancel()
        talk.stopListening()
        questions.leave(after: max(90, patience * 3))
        let mine = questions.number, wasSpoken = bySpeech
        showNeed(question, isListening: !aloud)
        hearing = Task {
            let ask = AskAloud(patience: pretend?.patience ?? patience, show: { [weak self] isListening in
                guard let self, !Task.isCancelled, questions.waitsForWords, mine == questions.number else { return }
                if isListening { ring(.listen) }
                showNeed(question, isListening: isListening)
            }, say: aloud ? { [weak self] in await self?.say($0) } : nil, listen: { [weak self] in await self?.listenForAnswer(for: $0).flatMap { $0.isYours ? $0.words : nil } })
            let said = await ask.answer(to: question)
            guard !Task.isCancelled, questions.waitsForWords, mine == questions.number else { return }
            if said != nil { bySpeech = true }
            // In Friday's window you may be typing it. And if you typed before, you may be looking for the answer: it waits for a press.
            if said == nil, !wasSpoken { showPress(question) } else if said != nil || !isSeen { reply(said) }
        }
    }

    private func reply(_ said: String?) {
        guard questions.waitsForWords else { return }
        if let said, WakeWord.isNeverMind(said) { return stop("you said never mind") }
        questions.reply(said, by: said == nil ? .nobody : .mac)
    }

    // MARK: Showing

    func show(_ state: BarState) {
        hiding?.cancel()
        model.bar = state
        bar.show(isSeen ? .hidden : state, trail: isSeen ? nil : Trail(model.list, isOver: !model.isBusy))
        item?.button?.appearsDisabled = false
    }

    /// In Friday's own window you already see it.
    private var isSeen: Bool { window?.isKeyWindow == true && model.page == .home && model.isSetUp }

    private func hideSoon(after seconds: Double = 4) {
        hiding?.cancel()
        hiding = Task {
            try? await Task.sleep(for: .seconds(seconds))
            // While you point at it, you are still reading.
            while !Task.isCancelled, bar.model.pointed { try? await Task.sleep(for: .seconds(0.5)) }
            guard !Task.isCancelled, work == nil, !tellTrouble() else { return }
            bar.show(.hidden)
            // The window keeps the result a little longer.
            try? await Task.sleep(for: .seconds(8))
            guard !Task.isCancelled, work == nil else { return }
            model.bar = .hidden
            model.steps = []
        }
    }

    private func open(_ page: Page) {
        popover.performClose(nil)
        model.page = page
        if window == nil {
            let new = (isUnseen ? FarWindow.self : NSWindow.self).init(contentRect: NSRect(x: 0, y: 0, width: 800, height: 560), styleMask: [.titled, .closable, .miniaturizable, .resizable, .fullSizeContentView], backing: .buffered, defer: false)
            new.title = "Friday"
            new.titleVisibility = .hidden
            new.titlebarAppearsTransparent = true
            new.isReleasedWhenClosed = false
            new.isMovableByWindowBackground = true
            new.contentView = NSHostingView(rootView: MainWindow(model))
            new.contentMinSize = NSSize(width: 720, height: 500)
            new.center()
            new.setFrameAutosaveName("Friday window")
            new.delegate = self
            new.appearance = popover.appearance
            window = new
            addToolbar()
            setGlass()
        }
        if isUnseen {
            window?.setFrameOrigin(NSPoint(x: -20000, y: -20000))
            window?.alphaValue = 0
            window?.orderBack(nil)
            guard let window, !NSScreen.screens.contains(where: { $0.frame.intersects(window.frame) }) else { print("it would show on the screen, so I stopped"); exit(1) }
            window.alphaValue = 1
            return checkPermissions()
        }
        // In the Dock only while its window is open.
        NSApp.setActivationPolicy(.regular)
        window?.makeKeyAndOrderFront(nil)
        NSApp.activate()
        checkPermissions()
        model.microphones = Microphone.all()
        // The Mac doesn't say when a permission changes.
        watching?.invalidate()
        watching = .scheduledTimer(withTimeInterval: 1.5, repeats: true) { [weak self] _ in MainActor.assumeIsolated { self?.checkPermissions() } }
    }

    /// Going to another app, the star bar takes over.
    func windowDidResignKey(_ notification: Notification) { if work != nil { bar.show(model.bar) } }
    func windowDidBecomeKey(_ notification: Notification) { if model.page == .home, model.question == nil { bar.show(.hidden) } }

    // In full screen the Mac draws the empty toolbar as a grey strip on top of the page.
    func windowWillEnterFullScreen(_ notification: Notification) {
        window?.toolbar = nil
        model.isFullScreen = true
    }
    func windowWillExitFullScreen(_ notification: Notification) { model.isFullScreen = false }
    func windowDidExitFullScreen(_ notification: Notification) { addToolbar() }
    func windowDidFailToEnterFullScreen(_ window: NSWindow) {
        model.isFullScreen = false
        addToolbar()
    }

    /// Gives the window the wide corners of today's Mac apps.
    private func addToolbar() {
        window?.toolbar = NSToolbar()
        window?.toolbarStyle = .unified
    }

    func windowWillClose(_ notification: Notification) {
        watching?.invalidate()
        watching = nil
        NSApp.setActivationPolicy(.accessory)
    }

    private func makeItem() {
        let item = NSStatusBar.system.statusItem(withLength: NSStatusItem.squareLength)
        let image = NSImage(size: NSSize(width: 18, height: 18), flipped: true) { area in
            NSColor.black.setFill()
            NSBezierPath(cgPath: Star().path(in: area.insetBy(dx: 1.5, dy: 1.5)).cgPath).fill()
            return true
        }
        image.isTemplate = true
        image.accessibilityDescription = "Friday"
        item.button?.image = image
        item.button?.target = self
        item.button?.action = #selector(toggle)
        self.item = item
        popover.behavior = .transient
        popover.contentViewController = NSHostingController(rootView: MenuPanel(model, open: { [weak self] in self?.open($0) }, quit: { NSApp.terminate(nil) }))
    }

    @objc private func toggle() {
        guard let button = item?.button else { return }
        guard model.isSetUp else { return open(.home) }
        if popover.isShown { return popover.performClose(nil) }
        popover.show(relativeTo: button.bounds, of: button, preferredEdge: .minY)
        popover.contentViewController?.view.window?.makeKey()
    }

    /// Without a menu, ⌘V and ⌘Q don't work.
    private func menu() -> NSMenu {
        let bar = NSMenu()
        func add(_ name: String, _ items: [(String, Selector, String)]) {
            let menu = NSMenu(title: name)
            for (title, action, key) in items { menu.addItem(title.isEmpty ? .separator() : NSMenuItem(title: title, action: action, keyEquivalent: key)) }
            let place = NSMenuItem()
            place.submenu = menu
            bar.addItem(place)
        }
        add("Friday", [("Settings…", #selector(openSettings), ","), ("", #selector(openSettings), ""), ("Hide Friday", #selector(NSApplication.hide), "h"), ("Quit Friday", #selector(NSApplication.terminate), "q")])
        bar.items[0].submenu?.items[0].target = self
        add("Edit", [("Undo", Selector(("undo:")), "z"), ("Redo", Selector(("redo:")), "Z"), ("", #selector(NSText.copy), ""), ("Cut", #selector(NSText.cut), "x"), ("Copy", #selector(NSText.copy), "c"), ("Paste", #selector(NSText.paste), "v"), ("Select All", #selector(NSText.selectAll), "a")])
        add("Window", [("Minimize", #selector(NSWindow.performMiniaturize), "m"), ("Close", #selector(NSWindow.performClose), "w")])
        return bar
    }

    @objc private func openSettings() { open(.general) }

    // MARK: Permissions

    private func checkPermissions() {
        let now: [Permission: Bool] = [.accessibility: AXIsProcessTrusted(), .microphone: Microphone.isAllowed, .screen: CGPreflightScreenCaptureAccess()]
        guard now != model.permissions else { return }
        let couldHear = model.permissions[.microphone] == true
        model.permissions = now
        if !couldHear, now[.microphone] == true, model.settings.heyFriday { setAwake() }
    }

    private func allow(_ one: Permission) {
        // Nobody is there to answer.
        guard !isUnseen else { return }
        func settings(_ place: String) { NSWorkspace.shared.open(URL(string: "x-apple.systempreferences:com.apple.preference.security?\(place)")!) }
        switch one {
        case .accessibility:
            // Shows the Mac's own question, which leads to the right place.
            _ = AXIsProcessTrustedWithOptions(["AXTrustedCheckOptionPrompt": true] as CFDictionary)
        case .microphone:
            if Microphone.isRefused { return settings("Privacy_Microphone") }
            Task {
                _ = await Microphone.ask()
                checkPermissions()
            }
        case .screen: if !CGRequestScreenCaptureAccess() { settings("Privacy_ScreenCapture") }
        }
    }

    // MARK: Forgetting, keys and voices

    /// Found by its words, because you may have told Friday something else in the meantime.
    private func forgetTold(_ words: String) {
        do {
            let all = try store.facts()
            if let fact = all.list.first(where: { $0.told == words }) {
                try store.forget(fact)
                talked.forget(.forget(name: fact.name, thing: fact.thing))
            } else if let like = all.likes.first(where: { $0.told.capitalizedStart == words }) {
                _ = try store.forget(like)
                talked.forget(.unlike(like))
            }
        } catch { show(.stopped("I couldn't forget that: \(error.localizedDescription)")); hideSoon() }
        refreshLearned()
    }

    private func forget(_ one: Learned) {
        guard let place = Int(one.id.split(separator: " ").last ?? "") else { return }
        if one.id.hasPrefix("task") {
            try? store.forgetTask(place)
        } else if one.id.hasPrefix("list") {
            try? store.forgetErrand(place)
        } else {
            try? store.forgetRecipe(place)
        }
        refreshLearned()
    }

    private func set(_ check: Service.Check, for id: String) {
        guard let place = model.services.firstIndex(where: { $0.id == id }) else { return }
        model.services[place].check = check
        model.services[place].hasKey = KeyStore.has(id)
    }

    /// A key is kept only if the company says it works.
    /// The live connection and the brain of one company share a key.
    private func saveKey(_ key: String, for id: String) {
        guard let service = model.services.first(where: { $0.id == id }) else { return }
        set(.checking, for: id)
        Task {
            do {
                try await KeyCheck.works(LiveChoice.keyName(id), called: service.name, key: key)
                try KeyStore.save(key, for: LiveChoice.keyName(id))
                refreshKeys()
                set(.works, for: id)
                // The first key you add is the one you want to use.
                if service.job == .live { model.settings.live = id }
                if service.job == .brain, model.services.first(where: { $0.id == model.settings.brain })?.isReady != true { model.settings.brain = id }
            } catch { set(.failed("\(error). It wasn't saved."), for: id) }
        }
    }

    private func refreshKeys() {
        for place in model.services.indices { model.services[place].hasKey = KeyStore.has(LiveChoice.keyName(model.services[place].id)) }
    }

    private func removeKey(_ id: String) {
        KeyStore.forget(LiveChoice.keyName(id))
        refreshKeys()
        set(.none, for: id)
        if model.services.first(where: { $0.id == model.settings.live })?.isReady != true { (model.settings.live, model.settings.talksLive) = ("off", false) }
        if model.settings.mouth.rawValue == id { model.settings.mouth = model.isHere("kokoro") ? .kokoro : .mac }
        if model.settings.brain == id, let other = model.services.first(where: { $0.job == .brain && $0.isReady }) { model.settings.brain = other.id }
    }

    private func refreshVoices(keep: Bool) {
        func use(_ voices: [(id: String, name: String, about: String)]) {
            model.voices = voices
            if !keep || !voices.contains(where: { $0.id == model.settings.voice }), let first = voices.first { model.settings.voice = first.id }
        }
        switch model.settings.mouth {
        case .kokoro, .phonon, .supertonic, .ru: use(LocalVoice(rawValue: model.settings.mouth.rawValue)?.voices ?? [])
        // That one speaks American English only.
        case .huggingFace: use(KokoroMouth.voices.filter { $0.id.hasPrefix("a") })
        case .mac: use(MacMouth.voices())
        case .elevenLabs:
            model.voices = []
            Task {
                guard let key = KeyStore.read("elevenLabs") else { return }
                do { use(try await VoiceAPI.elevenVoices(key: key).map { ($0.id, $0.name, $0.about) }) } catch { set(.failed("\(error)"), for: "elevenLabs") }
            }
        }
    }

    private func testVoice(_ id: String) {
        model.playing = id
        Task {
            await talk.say("Hi, I'm Friday. What can I do for you?", as: id)
            if model.playing == id { model.playing = nil }
        }
    }

    // MARK: Models on this Mac

    private static func localModels() -> [LocalModel] {
        // Files alone don't prove that a download came to its end; a first good start does.
        let kept = UserDefaults.standard, old = kept.bool(forKey: "hasSpeech")
        func one(_ id: String, _ name: String, _ about: String, _ job: LocalModel.Job, _ megabytes: Int) -> LocalModel {
            let worked = kept.bool(forKey: "works \(id)") || (old && ["parakeet", "kokoro"].contains(id))
            return LocalModel(id: id, name: name, about: about, job: job, megabytes: megabytes, state: worked && LocalModels.isHere(id) ? .here : .absent)
        }
        // Nobody has to download that one, so it is simply there or not.
        let own = Ru.isHere ? [LocalModel(id: "ru", name: "Ru", about: "Your own voice. \(LocalVoice.ru.voices.count) voices in \(Ru.languages) languages, Hindi too.", job: .voice, megabytes: 0, state: .here)] : []
        return [
            one("parakeet", "Parakeet Redux", "Small and quick. English and 24 more European languages.", .ears, 220),
            one("ultra", "Parakeet Ultra", "Makes the fewest mistakes. The same 25 languages.", .ears, 630),
            LocalModel(id: "apple", name: "Apple", about: "For Hindi, Marathi and many more. The language must be added in the Mac's Dictation settings.", job: .ears, megabytes: 0, state: .builtIn),
        ] + own + [
            one("kokoro", "Kokoro", "The most natural. English, with 7 voices.", .voice, 750),
            one("phonon", "Phonon", "Small and quick. English, with 4 voices.", .voice, 175),
            one("supertonic", "Supertonic 3", "31 languages, Hindi too, with 6 voices.", .voice, 220),
            LocalModel(id: "mac", name: "The Mac's voice", about: "Simple, and always there.", job: .voice, megabytes: 0, state: .builtIn),
        ]
    }

    private func isComing(_ id: String) -> Bool { if case .coming = model.local.first(where: { $0.id == id })?.state { true } else { false } }

    private func set(_ state: LocalModel.State, of id: String, trouble: String? = nil) {
        guard let place = model.local.firstIndex(where: { $0.id == id }) else { return }
        model.local[place].state = state
        model.local[place].trouble = trouble
    }

    /// The first set: something to hear with and something to speak with.
    private func checkSpeech() {
        let ears = model.local.contains { $0.job == .ears && $0.state == .here }, voice = model.local.contains { $0.job == .voice && $0.state == .here }
        if ears, voice { model.speechReady = 1 } else if model.speechReady == 1 { model.speechReady = nil }
    }

    private func getModel(_ id: String, pick: Bool = true) {
        guard !isComing(id), !model.isHere(id) else { return }
        Task { await bring(id, pick: pick) }
    }

    @discardableResult
    private func bring(_ id: String, pick: Bool) async -> Bool {
        if model.isHere(id) { return true }
        set(.coming(id == "kokoro" ? nil : 0), of: id)
        let report: @Sendable (Double) -> Void = { part in Task { @MainActor [weak self] in
            guard let self, isComing(id) else { return }
            // Once it is all here, the Mac still has to prepare it.
            set(.coming(part >= 0.995 ? nil : part), of: id)
            // For the first set, the bar on the first screen moves too.
            if id == "parakeet", let all = model.speechReady, all < 0.4 { model.speechReady = max(all, part * 0.4) }
        } }
        do {
            if let ears = LocalEars(rawValue: id) {
                try await ParakeetEars(ears).load(report)
                try await Listener().load()
            } else if let voice = LocalVoice(rawValue: id), let helper = voices[id] {
                try await voice.download(report)
                set(.coming(nil), of: id)
                try await helper.load { _ in }
            }
            UserDefaults.standard.set(true, forKey: "works \(id)")
            set(.here, of: id)
            checkSpeech()
            if pick {
                if let ears = Choices.Ears(rawValue: id) { model.settings.ears = ears } else if let mouth = Choices.Mouth(rawValue: id) { model.settings.mouth = mouth }
            }
            setMouth()
            setAwake()
            return true
        } catch {
            set(.absent, of: id, trouble: "It didn't come in: \(error)")
            return false
        }
    }

    private func removeModel(_ id: String) {
        guard model.settings.ears.rawValue != id, model.settings.mouth.rawValue != id else { return }
        Task {
            await voices[id]?.end()
            do {
                try LocalModels.remove(id)
                UserDefaults.standard.set(false, forKey: "works \(id)")
                if ["parakeet", "kokoro"].contains(id), UserDefaults.standard.bool(forKey: "hasSpeech") {
                    // From before each model was counted by itself.
                    UserDefaults.standard.set(false, forKey: "hasSpeech")
                    for other in ["parakeet", "kokoro"] where other != id && model.isHere(other) { UserDefaults.standard.set(true, forKey: "works \(other)") }
                }
                set(.absent, of: id)
                checkSpeech()
                setMouth()
            } catch { set(.here, of: id, trouble: "I couldn't remove it: \(error.localizedDescription)") }
        }
    }

    private func getSpeech() {
        guard model.speechReady == nil else { return }
        model.speechReady = 0
        model.speechTrouble = nil
        Task {
            let ears = await bring("parakeet", pick: false)
            if model.speechReady != 1 { model.speechReady = ears ? 0.4 : nil }
            let voice = ears ? await bring("kokoro", pick: false) : false
            if !ears || !voice {
                model.speechReady = nil
                model.speechTrouble = model.local.first { $0.trouble != nil }?.trouble
            } else { model.speechReady = 1 }
        }
    }

    private func learnMyVoice() {
        guard model.learningVoice == nil, canListen() else { return }
        model.learningVoice = 0
        let lines = ["Hey Friday, what can you do for me today?", "I would like you to know my voice, and nobody else's.", "Remind me to call the bank tomorrow morning."]
        Task {
            defer {
                model.learningVoice = nil
                hideSoon(after: 3)
            }
            var sounds: [[Float]] = []
            for (place, line) in lines.enumerated() {
                show(.listening("Read out loud: \(line)"))
                bar.show(.listening("Read out loud: \(line)"))
                guard let sound = await talk.sound(for: 15), sound.count > 16000 else { return show(.stopped("I didn't hear you well. Please try again")) }
                sounds.append(sound)
                model.learningVoice = Double(place + 1) / Double(lines.count + 1)
            }
            do {
                try store.save(voicePrint: try await talk.learnVoice(sounds))
                model.knowsMyVoice = true
                model.settings.onlyMyVoice = true
                talk.mine = store.follows(onlyMine: true)
                show(.done("I know your voice now"))
            } catch { show(.stopped("That didn't work: \(error)")) }
        }
    }
}

@MainActor func runApp(_ script: (requests: [String], pictures: URL)? = nil) -> Never {
    let app = NSApplication.shared
    app.setActivationPolicy(.accessory)
    let friday = FridayApp()
    friday.script = script
    app.delegate = friday
    withExtendedLifetime(friday) { app.run() }
    exit(0)
}

/// For trying Friday out unseen. The Mac pulls a window with a title back onto the screen; this one stays where it is put.
private final class FarWindow: NSWindow {
    override func constrainFrameRect(_ frameRect: NSRect, to screen: NSScreen?) -> NSRect { frameRect }
}
