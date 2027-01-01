import Brains
import Foundation
import FridayCore
import Network
import Testing
@testable import MacLink
@testable import PhoneKit

@MainActor private final class FakeHands: PhoneHands {
    var opened: [String] = [], did: [String] = []
    var people = ["mum": ("Mum", "+91 98765 43210"), "sam": ("Sam", "98765 11111")]
    func remind(_ what: String, at date: Date?) async throws -> Did { did.append("remind \(what)"); return Did("Reminder set: \(what)") { self.did.append("undone") } }
    func event(_ title: String, at date: Date, minutes: Int) async throws -> Did { did.append("event \(title) \(minutes)"); return Did("In your calendar: \(title)") }
    func timer(_ seconds: Int) async throws -> Did { did.append("timer \(seconds)"); return Did("Timer set") }
    func alarm(_ date: Date) async throws -> Did { did.append("alarm \(Calendar.current.component(.hour, from: date))"); return Did("Alarm set") }
    func agenda(_ day: Order.Day) async throws -> String { throw PhoneTrouble("I'm not allowed to see your calendar") }
    func number(of who: String) async -> (name: String, number: String)? { people[who.lowercased()] }
    func open(_ url: URL) async -> Bool { opened.append(url.absoluteString); return true }
    var isInFront = true, isLocked = false
    var offers: [String] = [], mayNote = false
    func offer(_ words: String) async -> Bool { if mayNote { offers.append(words) }; return mayNote }
    func takeBackOffer() { offers = [] }
    var showsStar = false
    var asksForNotes = 0
    func mayOffer() async { asksForNotes += 1 }
}
@MainActor private final class FakeEars: PhoneEars {
    var says: [String] = [], waits = false
    /// What it hears while nobody says anything, and then the last of it on and on. `nil`: it ends at once.
    var quiet: [Heard]?
    private var open: AsyncThrowingStream<Heard, any Error>.Continuation?
    private(set) var listened = 0
    private var room: Task<Void, Never>?
    /// Whether its microphone is open, for what, and what it heard while nobody listened.
    private(set) var isOpen = false, spans: [Span] = []
    private var behind: [Heard] = []
    /// The real one closes its microphone when told to stop, and still has something to say for a moment.
    var endsLate = false
    var isAllowed = false, isRefused = false
    func listen(_ language: String, withSound: Bool, _ span: Span) -> AsyncThrowingStream<Heard, any Error> {
        let kept = span == .fromBehind ? behind : []
        close()
        listened += 1
        spans.append(span)
        isOpen = true
        let (stream, go) = AsyncThrowingStream.makeStream(of: Heard.self)
        open = go
        for one in kept { go.yield(one) }
        if waits { return stream }
        guard says.isEmpty, let quiet else { if !says.isEmpty { go.yield(.words(says.removeFirst())) }; end(); return stream }
        room = Task { @MainActor in
            for one in quiet { go.yield(one.now) }
            while !Task.isCancelled, let last = quiet.last, last != .ready { try? await Task.sleep(for: .milliseconds(10)); go.yield(last.now) }
        }
        go.onTermination = { [room] _ in room?.cancel() }
        return stream
    }
    /// Somebody says it, whether it listens or not.
    func hears(_ one: Heard) { if let open { open.yield(one) } else if isOpen { behind.append(one) } }
    func stop() {
        guard endsLate, let now = open else { return end() }
        room?.cancel()
        Task { try? await Task.sleep(for: .milliseconds(600)); now.finish() }
    }
    private func end() { let keeps = open != nil && spans.last == .andBehind; if open != nil { close() }; isOpen = isOpen || keeps }
    func close() { open?.finish(); open = nil; (isOpen, behind) = (false, []) }
}
extension Heard { fileprivate var now: Heard { if case .loud(let loud, _) = self { .loud(loud) } else { self } } }
@MainActor private final class FakeMouth: PhoneMouth {
    var said: [String] = [], isSlow = false, voice = ""
    func say(_ words: String, voice: String, speed: Double) async { self.voice = voice; said.append(words); if isSlow { try? await Task.sleep(for: .milliseconds(40)) } }
    /// How much it played of what the Mac said.
    var played: [Int] = [], isHushed = false
    func play(_ pieces: AsyncThrowingStream<VoicePiece, any Error>) async -> Bool {
        isHushed = false
        played.append(0)
        do { for try await piece in pieces { played[played.count - 1] += piece.samples.count; if isHushed { break } } } catch { return isHushed }
        return true
    }
    func hush() { isHushed = true }
    var sounds: [PhoneSound] = []
    func play(_ sound: PhoneSound) { sounds.append(sound) }
}
@MainActor private final class FakeWaker: PhoneWaker {
    var room: AsyncStream<Overheard>.Continuation?, isMine = true, trouble: String?
    /// How often it began to compare a voice, and how many of these may end.
    var compared = 0, mayEnd = Int.max
    func open(_ language: String) async throws -> AsyncStream<Overheard> {
        if let trouble { throw PhoneTrouble(trouble) }
        let (stream, room) = AsyncStream.makeStream(of: Overheard.self)
        self.room = room
        return stream
    }
    func close() { room?.finish(); room = nil }
    func learn(_ sentences: [[Float]]) async throws -> [Float] { [Float(sentences.count)] }
    var warmed = 0
    func ready() async { warmed += 1 }
    func isSame(_ sound: [Float], as mine: [Float], isAnswer: Bool) async -> Bool {
        compared += 1
        let mine = compared
        while mine > mayEnd { try? await Task.sleep(for: .milliseconds(5)) }
        return isMine
    }
    func hears(_ words: String) { room?.yield(Overheard(words, sound: Array(repeating: 0, count: 20000))) }
}
private struct FakeBrain: Brain {
    let name = "Fake"
    func answer(system: String, prompt: String) async throws -> BrainAnswer { BrainAnswer(text: "**You said** \(prompt.suffix(30))", tokensIn: 10, tokensOut: 5) }
}
/// Answers with the next of these, and keeps what it was asked.
private final class PlanBrain: Brain, @unchecked Sendable {
    let name = "Planner"
    var plans: [String], asked: [String] = []
    init(_ plans: [String]) { self.plans = plans }
    func answer(system: String, prompt: String) async throws -> BrainAnswer { asked.append(prompt); return BrainAnswer(text: plans.removeFirst(), tokensIn: 10, tokensOut: 5) }
}
private final class Safe: @unchecked Sendable { var all: [String: String] = [:] }

@MainActor private struct Stage {
    let hands = FakeHands(), ears = FakeEars(), mouth = FakeMouth(), waker = FakeWaker(), folder = URL.temporaryDirectory.appending(path: UUID().uuidString), safe = Safe(), zepto = MadeUpZepto()
    let phone: Phone
    init(brain: Bool = true, plans: PlanBrain? = nil, voice: Bool = false) {
        let safe = safe
        if voice { PhoneStore(folder).write([Float(1)], "voice.json") }
        phone = Phone(hands: hands, ears: ears, mouth: mouth, waker: waker, store: PhoneStore(folder), vault: .init(read: { safe.all[$0] }, save: { safe.all[$1] = $0 }, forget: { safe.all[$0] = nil }), brain: brain ? { @Sendable in $0 == "mac" ? nil : plans.map { $0 as any Brain } ?? FakeBrain() } : nil, zepto: zepto.login)
        if plans != nil { safe.all["claude"] = "x"; phone.settings.brain = "claude" }
    }
    func until(_ what: @MainActor () -> Bool) async { for _ in 0..<400 where !what() { try? await Task.sleep(for: .milliseconds(10)) }; #expect(what()) }
    func say(_ said: String) async -> Turn? { phone.say(said); await until { !phone.isBusy }; return phone.turns.last }
}

@Test @MainActor func itDoesWhatYouSayWithoutAI() async {
    let one = Stage()
    #expect(await one.say("remind me to buy milk")?.answer == "Reminder set: Buy milk" && one.phone.canUndo == one.phone.turns.last?.id)
    one.phone.undo()
    await one.until { one.phone.turns.last?.answer == "Undone" }
    #expect(one.hands.did == ["remind Buy milk", "undone"] && one.phone.canUndo == nil)
    _ = await one.say("set a timer for ten minutes")
    #expect(one.hands.did.last == "timer 600" && one.phone.spending.isEmpty)
    // Refused by you in Settings: said, not hidden.
    #expect(await one.say("what's on my calendar today")?.ending == .failed)
}

@Test @MainActor func aMessageIsWrittenButNeverSent() async {
    let one = Stage()
    #expect(await one.say("write a WhatsApp message to Mum that I'll be late")?.answer.contains("You press send") == true)
    #expect(one.hands.opened == ["whatsapp://send?phone=919876543210&text=I%27ll%20be%20late"])
    // A number without its country could be somebody else's.
    #expect(await one.say("write a WhatsApp message to Sam that I'll be late")?.answer == "It's written in WhatsApp. Pick who gets it, and press send.")
    #expect(one.hands.opened.last == "whatsapp://send?text=I%27ll%20be%20late")
    _ = await one.say("text Mum: a&b=c")
    #expect(one.hands.opened.last == "sms:+919876543210&body=A%26b%3Dc")
    #expect(await one.say("call Zoe")?.ending == .failed && one.hands.opened.count == 3)
}

@Test @MainActor func onWhatsAppMeansTheMessageBefore() async {
    let one = Stage()
    // Before any message it is no order.
    #expect(await one.say("On WhatsApp app")?.answer.hasPrefix("You said") == true)
    _ = await one.say("text Mum: thank you")
    _ = await one.say("On WhatsApp app")
    #expect(one.hands.opened == ["sms:+919876543210&body=Thank%20you", "whatsapp://send?phone=919876543210&text=Thank%20you"])
    _ = await one.say("Naah you sending it through messages I want to go from WhatsApp")
    #expect(one.hands.opened.count == 3 && one.hands.opened[2] == one.hands.opened[1])
    #expect(await one.say("is Mum on WhatsApp?")?.answer.hasPrefix("You said") == true && one.hands.opened.count == 3)
}

@Test @MainActor func itAsksForWhatIsMissing() async {
    let one = Stage()
    _ = await one.say("wake me up")
    #expect(one.phone.missing == "At what time?")
    #expect(await one.say("at 6")?.answer == "Alarm set" && one.phone.turns.count == 1 && one.hands.did == ["alarm 6"])
    _ = await one.say("set a timer")
    _ = await one.say("never mind")
    #expect(one.phone.missing == nil && one.hands.did.count == 1)
}

@Test @MainActor func itAnswersAndCounts() async {
    let one = Stage()
    #expect(await one.say("why is the sky blue")?.answer.hasPrefix("You said") == true && one.phone.spending.first?.tokensIn == 10)
    #expect(await one.say("good morning")?.answer.hasPrefix("Good morning!") == true && one.phone.spending.first?.calls == 1)
    // Not known by any AI here, so none is asked.
    #expect(await one.say("what's the weather tomorrow")?.ending == .done && one.hands.opened == ["weather://"] && one.phone.spending.first?.calls == 1)
    #expect(one.mouth.said.isEmpty)
    one.ears.says = ["why is grass green"]
    one.phone.listen()
    await one.until { one.mouth.said.count == 1 }
    #expect(one.phone.history.count == 4)
    #expect(Phone(hands: one.hands, ears: one.ears, mouth: one.mouth, store: PhoneStore(one.folder), vault: .empty).history.count == 4)
}

@Test @MainActor func keysStayInTheVault() async throws {
    let one = Stage()
    try one.phone.save("sk-test-123\n", for: "openai")
    #expect(one.safe.all["openai"] == "sk-test-123" && one.phone.settings.brain == "openai")
    #expect(try !String(contentsOf: one.folder.appending(path: "settings.json"), encoding: .utf8).contains("sk-test"))
    one.phone.removeKey("openai")
    #expect(one.safe.all.isEmpty && one.phone.settings.brain == "apple")
}

/// The whole way: words on the phone, a question from the Mac, your yes, and the end.
@Test(.timeLimit(.minutes(1))) @MainActor func theMacDoesIt() async throws {
    let pairing = Pairing(mac: "Mac"), (open, opened) = AsyncStream.makeStream(of: Bool.self), (heard, feed) = AsyncStream.makeStream(of: ToMac.self)
    let host = try LinkHost(pairing, isOpen: { opened.yield($0) }) { line in
        Task {
            line.send(.hello(version: 1, mac: "Mac", brain: "Claude")); line.send(.plan(PlanUse(fiveHours: .init(used: 0.3, resets: .now), week: nil, asOf: .now)))
            for await one in line.incoming {
                feed.yield(one)
                switch one {
                case .ask(let id, let said) where said.contains("WhatsApp"): line.send(.step(id: id, "Opened WhatsApp")); line.send(.agree(id: id, question: 4, title: "Send this to Sam?", message: "Hi", yes: "Send"))
                case .ask(let id, let said) where said.contains("locked"): line.send(.locked(id: id))
                case .think(let id, _, let prompt, _): line.send(.ended(id: id, words: "About \(prompt)", went: true))
                case .ask(let id, _): line.send(.missing(id: id, question: 5, "Which list?"))
                case .yes(let id, 4, let yes): line.send(.ended(id: id, words: yes ? "Sent" : "I didn't send it", went: yes))
                case .words(let id, 5, let words): line.send(.ended(id: id, words: "Added to \(words ?? "")", went: true))
                default: break
                }
            }
        }
    }
    defer { host.close() }
    for await isOpen in open where isOpen { break }
    let one = Stage()
    one.phone.macPort = host.port
    #expect(await one.say("on my Mac, open Notes")?.ending == .failed)
    try one.phone.pair(pairing.code)
    one.phone.say("on my Mac, WhatsApp Sam hi")
    await one.until { one.phone.agreeing != nil }
    #expect(one.phone.agreeing?.message == "Hi" && one.phone.mac == .here(brain: "Claude") && one.phone.plan?.fiveHours?.used == 0.3)
    // Unclear words are no yes.
    one.phone.say("hmm maybe")
    #expect(one.phone.agreeing != nil)
    one.phone.say("yes")
    await one.until { !one.phone.isBusy }
    #expect(one.phone.turns.last?.answer == "Sent" && one.phone.turns.last?.steps == ["Opened WhatsApp"] && one.phone.turns.last?.by == "Mac")
    one.phone.say("on my mac add eggs")
    await one.until { one.phone.missing != nil }
    one.phone.say("Shopping")
    await one.until { !one.phone.isBusy }
    #expect(one.phone.turns.last?.answer == "Added to Shopping")
    // Behind a locked screen the Mac presses nothing, but can still answer.
    #expect(await one.say("on my Mac, open the locked one")?.answer == "Your Mac is locked, so I can't use its apps")
    one.phone.settings.brain = "mac"
    let answer = await one.say("why is a door locked")
    #expect(answer?.ending == .answered && answer?.answer.hasSuffix("why is a door locked") == true)
    // The line breaks in the middle.
    one.phone.say("on my Mac, WhatsApp Sam hi")
    await one.until { one.phone.agreeing != nil }
    one.phone.stop()
    #expect(one.phone.turns.last?.answer == "Stopped" && !one.phone.isBusy && one.phone.agreeing == nil)
    one.phone.forgetMac()
    #expect(one.safe.all.isEmpty && one.phone.mac == .none)
    _ = heard
}

/// Apple's real AI on this Mac, where there is one. It must answer, not refuse.
@Test(.enabled(if: AppleBrain.trouble == nil), .timeLimit(.minutes(1))) func applesAIAnswers() async throws {
    for (said, part) in [("What is the capital of Australia?", "Canberra"), ("Who wrote Hamlet?", "Shakespeare")] {
        let sent = PhoneTalk.prompt(said, isSmall: true)
        // It never answers twice the same way, so it gets three tries.
        var isRight = false
        for _ in 0..<3 where !isRight { isRight = try await AppleBrain().answer(system: sent.system, prompt: sent.prompt).text.contains(part) }
        #expect(isRight, "\(said)")
    }
}

@Test func anAnswerStartsWithTheAnswer() {
    #expect(PhoneTalk.read("Sure, here is the answer:\n\nCanberra.") == "Canberra." && PhoneTalk.read("Sure, that works.") == "Sure, that works." && PhoneTalk.read(" ") == "I don't have an answer to that.")
}

/// Siri asks without opening the app, so nothing is said out loud and no other app is opened.
@Test @MainActor func siriGetsAnAnswer() async {
    let one = Stage()
    #expect(await one.phone.quietly("remind me to buy milk") == "Reminder set: Buy milk")
    #expect(await one.phone.quietly("open YouTube") == "Open me for that, because it needs another app" && one.hands.opened.isEmpty)
    #expect(await one.phone.quietly("set a timer").hasSuffix("Please say it all in one go"))
    #expect(await one.phone.quietly("why is the sky blue").contains("sky blue") && one.mouth.said.isEmpty && !one.phone.isBusy)
}

@Test @MainActor func aPictureShowsAtOnceThatItWorks() async {
    let one = Stage()
    one.phone.ask(about: Data([1]), words: { "Pay by Friday" }, "What is this about?")
    #expect(one.phone.isBusy && one.phone.turns.last?.said == "What is this about?")
    await one.until { !one.phone.isBusy }
    #expect(one.phone.turns.last?.answer.contains("What is this about?") == true)
}

/// The try to reach the old Mac ends after the new one is there. It must not count any more.
@Test(.timeLimit(.minutes(1))) @MainActor func anOldMacComesTooLate() async throws {
    let (open, opened) = AsyncStream.makeStream(of: Bool.self), (met, meet) = AsyncStream.makeStream(of: NWConnection.self)
    // Takes the call, and never says a word.
    let silent = try NWListener(using: .tcp)
    silent.stateUpdateHandler = { if $0 == .ready { opened.yield(true) } }
    silent.newConnectionHandler = { $0.start(queue: .global()); meet.yield($0) }
    silent.start(queue: .global())
    let new = Pairing(mac: "New"), host = try LinkHost(new, isOpen: { opened.yield($0) }) { line in Task { line.send(.hello(version: 1, mac: "New", brain: "Claude")); for await _ in line.incoming {} } }
    defer { silent.cancel(); host.close() }
    var count = 0
    for await isOpen in open where isOpen { count += 1; if count == 2 { break } }
    let one = Stage()
    one.phone.macPort = silent.port?.rawValue
    try one.phone.pair(Pairing(mac: "Old").code)
    var old: NWConnection?
    for await line in met { old = line; break }
    one.phone.forgetMac()
    one.phone.macPort = host.port
    try one.phone.pair(new.code)
    await one.until { one.phone.mac == .here(brain: "Claude") }
    old?.cancel()
    try await Task.sleep(for: .milliseconds(400))
    #expect(one.phone.mac == .here(brain: "Claude"))
}

@Test @MainActor func aNumberYouSayNeedsNoContacts() async {
    let one = Stage()
    #expect(await one.say("text 98765 11111 saying see you at five")?.answer == "Your message to 98765 11111 is written in Messages. You press send.")
    #expect(one.hands.opened.last == "sms:9876511111&body=See%20you%20at%20five")
    #expect(await one.say("call 98765 11111")?.answer == "Calling 98765 11111" && one.hands.opened.last == "tel:9876511111")
}

@Test @MainActor func itComesWhenYouCallIt() async {
    let one = Stage()
    one.phone.settings.welcomed = true
    #expect(one.phone.waking == .off && one.waker.room == nil)
    one.phone.settings.heyFriday = true
    await one.until { one.phone.waking == .on }
    // Not for Friday, or about the day.
    one.waker.hears("Pass me the salt please")
    one.waker.hears("Friday works for me")
    one.waker.hears("Hey Friday, set a timer for ten minutes")
    await one.until { one.hands.did == ["timer 600"] && !one.phone.isBusy }
    #expect(one.phone.turns.count == 1 && one.phone.history.count == 1)
    // Only its name: then it listens for the rest.
    await one.until { !one.mouth.said.isEmpty }
    try? await Task.sleep(for: .milliseconds(450))
    one.ears.says = ["remind me to buy milk"]
    one.waker.hears("Hey Friday")
    await one.until { one.hands.did.last == "remind Buy milk" }
    one.phone.settings.heyFriday = false
    #expect(one.phone.waking == .off && one.waker.room == nil)
}

@Test @MainActor func aBreathAfterItsNameIsFine() async {
    let one = Stage()
    one.phone.settings.welcomed = true
    one.phone.settings.heyFriday = true
    await one.until { one.phone.waking == .on }
    // Both halves are there before it has started to listen, and its ears hear nothing.
    one.ears.waits = true
    one.waker.hears("Hey Friday")
    one.waker.hears("Set a timer for ten minutes")
    await one.until { one.hands.did == ["timer 600"] && !one.phone.isListening }
    // What others say after that is not for it.
    try? await Task.sleep(for: .milliseconds(900))
    one.waker.hears("What would you like me to open?")
    try? await Task.sleep(for: .milliseconds(100))
    #expect(one.phone.turns.count == 1)
}

@Test @MainActor func awayItListensOnlyIfYouSaidSo() async {
    let one = Stage()
    one.phone.settings.welcomed = true
    one.phone.settings.heyFriday = true
    await one.until { one.phone.waking == .on }
    one.hands.isInFront = false
    one.phone.wentAway()
    #expect(one.phone.waking == .off)
    one.phone.settings.heyFridayAway = true
    await one.until { one.phone.waking == .on }
    // It can't open another app from there, so that waits for you.
    one.waker.hears("Hey Friday, call Mum")
    await one.until { one.phone.turns.last?.answer == "Phone only opens from the front. Open me, and I'll go on." }
    #expect(one.hands.opened.isEmpty)
    one.hands.isInFront = true
    one.phone.cameBack()
    await one.until { one.hands.opened == ["tel:+919876543210"] }
    // With notes allowed it is one tap, and the note keeps your words to itself.
    (one.hands.isInFront, one.hands.mayNote) = (false, true)
    // Right after it spoke it doesn't listen to itself.
    try? await Task.sleep(for: .milliseconds(900))
    one.waker.hears("Hey Friday, WhatsApp Mum saying I'm late")
    await one.until { one.phone.turns.last?.answer == "Tap my note, and I'll go on in WhatsApp." }
    #expect(one.hands.offers == ["Tap to go on in WhatsApp"] && one.hands.opened.count == 1)
    one.hands.isInFront = true
    one.phone.cameBack()
    await one.until { one.hands.opened.last == "whatsapp://send?phone=919876543210&text=I%27m%20late" }
    #expect(one.hands.offers.isEmpty)
}

@Test @MainActor func whereTheNameEndsYourContactsKnow() async {
    let one = Stage()
    one.hands.people["mum smith"] = ("Mum Smith", "+44 1")
    _ = await one.say("text Mum I'm late")
    #expect(one.hands.opened.last == "sms:+919876543210&body=I%27m%20late")
    _ = await one.say("send Mum Smith hi on WhatsApp")
    #expect(one.hands.opened.last == "whatsapp://send?phone=441&text=Hi")
    #expect(await one.say("text Zoe hi on WhatsApp")?.answer == "It's written in WhatsApp. Pick who gets it, and press send." && one.hands.opened.last == "whatsapp://send?text=Hi")
    // Nobody is called "web": that is a question.
    #expect(await one.say("WhatsApp web isn't working")?.ending == .answered && one.hands.opened.count == 3)
    _ = await one.say("text Mum on WhatsApp")
    #expect(one.phone.missing == "What should it say?")
    _ = await one.say("on my way")
    #expect(one.hands.opened.last == "whatsapp://send?phone=919876543210&text=On%20my%20way")
    #expect(await one.say("call Mum on WhatsApp")?.answer == "Here is Mum in WhatsApp. The call button is yours to press." && one.hands.opened.last == "whatsapp://send?phone=919876543210")
    #expect(await one.say("call Sam on WhatsApp")?.ending == .failed)
}

@Test @MainActor func lockedItTellsNobodyYourPlans() async {
    let one = Stage()
    one.hands.isLocked = true
    for said in ["what's on my calendar today", "call Mum", "text Mum: hi", "text Mum hi", "open WhatsApp chat with Mum", "on my Mac, open Notes"] { #expect(await one.say(said)?.answer == "Unlock your iPhone for that", "\(said)") }
    #expect(await one.say("set a timer for ten minutes")?.answer == "Timer set" && one.hands.opened.isEmpty)
}

@Test @MainActor func onlyYourVoiceCounts() async throws {
    let one = Stage()
    one.phone.settings.welcomed = true
    one.phone.settings.heyFriday = true
    await one.until { one.phone.waking == .on }
    let lesson = Task { try await one.phone.learnMyVoice() }
    for line in Phone.lines { await one.until { one.phone.lesson?.line == line }; try await Task.sleep(for: .milliseconds(20)); one.waker.hears(line) }
    try await lesson.value
    #expect(one.phone.knowsMyVoice && one.phone.settings.onlyMyVoice && one.phone.lesson == nil && one.phone.turns.isEmpty)
    one.waker.isMine = false
    one.waker.hears("Hey Friday, set a timer for ten minutes")
    try await Task.sleep(for: .milliseconds(80))
    #expect(one.phone.turns.isEmpty && one.phone.turnedAway != nil)
    one.waker.isMine = true
    one.waker.hears("Hey Friday, set a timer for ten minutes")
    await one.until { one.hands.did == ["timer 600"] }
    #expect(one.phone.turnedAway == nil)
    one.phone.forgetMyVoice()
    #expect(!one.phone.knowsMyVoice && !FileManager.default.fileExists(atPath: one.folder.appending(path: "voice.json").path))
}

@Test @MainActor func aRefusedMicrophoneIsSaidAndTriedAgain() async {
    let one = Stage()
    one.phone.settings.welcomed = true
    one.waker.trouble = "Not allowed"
    one.phone.settings.heyFriday = true
    await one.until { one.phone.waking == .trouble("Not allowed") }
    one.waker.trouble = nil
    one.phone.cameBack()
    await one.until { one.phone.waking == .on }
}

@Test @MainActor func theStarOnTheLockScreenKeepsYourWordsToItself() async {
    let one = Stage()
    one.phone.settings.welcomed = true
    one.phone.settings.heyFriday = true
    await one.until { one.phone.waking == .on }
    #expect(one.phone.glance == nil)
    one.phone.settings.heyFridayAway = true
    #expect(one.phone.glance == .ready)
    _ = await one.say("set a timer for ten minutes")
    #expect(one.phone.glance == .done)
    one.phone.stop()
    #expect(one.phone.glance == .ready)
    one.phone.settings.lockStar = false
    #expect(one.phone.glance == nil)
}

@Test func onlyWhatTheIPhoneCanDoIsTakenFromAPlan() throws {
    let calendar = Calendar.current, now = calendar.date(from: DateComponents(year: 2026, month: 12, day: 30, hour: 10))!
    func read(_ text: String, _ said: String = "x", mac: Bool = false) -> PhonePlan? { PhonePlan.read(text, said: said, now: now, calendar: calendar, hasMac: mac) }
    let plan = try #require(read("""
        Sure! ```json
        {"do":[{"act":"remind","what":"Pack","at":"2026-12-31T20:00"},{"act":"timer","seconds":600},{"act":"find","in":"YouTube","what":"lo-fi"},{"act":"message","app":"WhatsApp","to":"Mum","text":"On my way"}],"say":""}
        ```
        """))
    #expect(plan == PhonePlan(say: nil, ask: nil, steps: [.remind("Pack", calendar.date(from: DateComponents(year: 2026, month: 12, day: 31, hour: 20))!), .timer(seconds: 600), .find(.youTube, "lo-fi"), .message(.whatsApp, to: "Mum", "On my way")]))
    // Unknown steps, a time that is no time or is over, an app that isn't known, a shortcut you didn't name, no Mac.
    let wrong = read(#"{"do":[{"act":"erase"},{"act":"remind","what":"A","at":"soon"},{"act":"alarm","at":"2020-01-01T07:00"},{"act":"open","app":"Nonsense"},{"act":"shortcut","name":"Unlock Door"},{"act":"mac","text":"x"},{"act":"timer","seconds":-5}]}"#)
    #expect(wrong?.steps == [] && wrong?.lost == 7)
    #expect(read(#"{"do":[{"act":"shortcut","name":"Good Night"}]}"#, "run good night")?.steps == [.shortcut("Good Night")] && read(#"{"do":[{"act":"mac","text":"x"}]}"#, mac: true)?.steps == [.mac("x")])
    #expect(read("The sky is blue because of light.") == nil && read("Use {braces} here") == nil)
}

@Test @MainActor func anAIPlansAndTheIPhoneDoesIt() async {
    let brain = PlanBrain([#"{"do":[{"act":"message","app":"WhatsApp","to":"Mum","text":"I'm late"},{"act":"timer","seconds":1200},{"act":"remind","what":"Buy flowers"}]}"#, #"{"do":[],"say":"Paris."}"#, #"{"do":[],"ask":"For how many people?"}"#, #"{"do":[{"act":"remind","what":"Dinner for four"}],"say":""}"#, #"{"do":[{"act":"fly"},{"act":"timer","seconds":60}]}"#])
    let one = Stage(plans: brain)
    // What needs another app comes last, and every step says itself what happened.
    let all = await one.say("sort out my evening with Mum")
    #expect(one.hands.did == ["timer 1200", "remind Buy flowers"] && one.hands.opened == ["whatsapp://send?phone=919876543210&text=I%27m%20late"])
    #expect(all?.answer == "Timer set. Reminder set: Buy flowers. Your message to Mum is written in WhatsApp. You press send." && all?.ending == .done && one.phone.canUndo == all?.id)
    #expect(await one.say("which city has the Eiffel tower")?.answer == "Paris.")
    // What was done before goes along, so that "it" means something.
    #expect(brain.asked[1].contains("Reminder set: Buy flowers"))
    _ = await one.say("get something ready for tonight")
    #expect(one.phone.missing == "For how many people?")
    _ = await one.say("four")
    #expect(one.hands.did.last == "remind Dinner for four" && brain.asked[3].contains("get something ready for tonight. four"))
    // A part it can't do is said, not hidden.
    let half = await one.say("fly me to the moon and time it")
    #expect(half?.answer == "Timer set. One part of it I can't do." && half?.ending == .failed)
}

@Test @MainActor func severalStepsWithoutAI() async {
    let one = Stage()
    #expect(await one.say("set a timer for five minutes and open WhatsApp")?.answer.hasPrefix("Timer set. ") == true && one.hands.did == ["timer 300"] && one.hands.opened == ["whatsapp://"])
    // Undone together.
    _ = await one.say("make a shopping list with milk and eggs")
    one.phone.undo()
    await one.until { one.hands.did.filter { $0 == "undone" }.count == 2 }
    // The second app waits until you are back.
    #expect(await one.say("open WhatsApp and then play jazz on YouTube")?.answer.hasSuffix("Come back to me for the rest.") == true && one.hands.opened.count == 2)
    one.phone.cameBack()
    await one.until { one.hands.opened.count == 3 }
    #expect(one.hands.opened.last?.contains("youtube.com/results?search_query=jazz") == true)
    #expect(one.phone.spending.isEmpty)
}

@Test @MainActor func itRemembersWhoAndWhere() async {
    let one = Stage()
    _ = await one.say("call Mum")
    #expect(await one.say("call him again")?.answer.contains("Mum") == true && one.hands.opened.count == 2 && one.hands.opened[0] == one.hands.opened[1])
    // "No, on WhatsApp" is remembered for the next message.
    _ = await one.say("text Mum: thank you")
    _ = await one.say("On WhatsApp app")
    _ = await one.say("tell Mum I reached")
    #expect(one.hands.opened.last == "whatsapp://send?phone=919876543210&text=I%20reached" && one.phone.settings.messenger == "WhatsApp")
    _ = await one.say("send an SMS to Mum saying hi")
    #expect(one.hands.opened.last?.hasPrefix("sms:") == true)
}

@Test @MainActor func aLockedIPhoneStartsNothingFromAPlan() async {
    let brain = PlanBrain([#"{"do":[{"act":"timer","seconds":60},{"act":"open","app":"WhatsApp"}]}"#]), one = Stage(plans: brain)
    one.hands.isLocked = true
    _ = await one.say("make my evening nice")
    #expect(brain.asked.count == 1 && one.hands.did.isEmpty && one.hands.opened.isEmpty)
}

@Test @MainActor func fromAnotherAppTheStarAsksForOneTap() async {
    let one = Stage()
    (one.phone.settings.welcomed, one.phone.settings.heyFriday, one.phone.settings.heyFridayAway) = (true, true, true)
    (one.hands.showsStar, one.hands.mayNote, one.hands.isInFront) = (true, true, false)
    #expect(await one.say("open WhatsApp")?.answer == "Tap the star, and I'll go on in WhatsApp." && one.hands.offers.isEmpty && one.hands.opened.isEmpty)
    #expect(one.phone.glance == .offering && one.phone.glanceWords == "Tap to open WhatsApp")
    one.hands.isInFront = true
    one.phone.cameBack()
    await one.until { one.hands.opened == ["whatsapp://"] }
    #expect(one.phone.offered == nil && one.phone.glance != .offering)
    // Something new was asked: the old offer is gone, and nothing opens by surprise.
    one.hands.isInFront = false
    _ = await one.say("open WhatsApp")
    _ = await one.say("what's 5 plus 5")
    one.hands.isInFront = true
    one.phone.cameBack()
    try? await Task.sleep(for: .milliseconds(80))
    #expect(one.hands.opened.count == 1)
}

@Test @MainActor func theStarShowsNoWordsOnALockedIPhone() async {
    let one = Stage()
    (one.phone.settings.welcomed, one.phone.settings.heyFriday, one.phone.settings.heyFridayAway) = (true, true, true)
    one.phone.say("what's 5 plus 5")
    await one.until { one.phone.glance == .done }
    #expect(one.phone.glanceWords == "That's 10")
    one.hands.isLocked = true
    #expect(one.phone.glance == .done && one.phone.glanceWords == nil)
}

@Test @MainActor func calledFromOutsideItListensAndComesToTheFrontOnlyForAnotherApp() async {
    let one = Stage()
    (one.hands.showsStar, one.hands.isInFront) = (true, false)
    (one.phone.settings.welcomed, one.phone.settings.heyFriday) = (true, true)
    // Something it can do itself: you stay where you are.
    one.ears.says = ["what's 5 plus 5"]
    #expect(await one.phone.calledFromOutside(stays: 0.2) == false)
    #expect(one.phone.turns.last?.answer == "That's 10" && !one.phone.isCalled && one.hands.opened.isEmpty)
    // Another app: no tap, it comes by itself and goes on.
    one.ears.says = ["open WhatsApp"]
    #expect(await one.phone.calledFromOutside(stays: 0.2) == true)
    #expect(one.phone.offered == nil && one.phone.turns.last?.answer == "One moment.")
    one.hands.isInFront = true
    one.phone.cameBack()
    await one.until { one.hands.opened == ["whatsapp://"] }
}

@Test @MainActor func ifItMayNotComeToTheFrontOneTapIsLeft() async {
    let one = Stage()
    (one.phone.settings.welcomed, one.phone.settings.heyFriday, one.phone.settings.heyFridayAway) = (true, true, true)
    (one.hands.showsStar, one.hands.isInFront) = (true, false)
    one.ears.says = ["open WhatsApp"]
    #expect(await one.phone.calledFromOutside(stays: 0.2) == true)
    await one.phone.staysBehind()
    #expect(one.phone.glance == .offering && one.phone.glanceWords == "Tap to open WhatsApp")
}

@Test @MainActor func calledFromOutsideItDoesntListenTwice() async {
    let one = Stage()
    (one.phone.settings.welcomed, one.phone.settings.heyFriday, one.phone.settings.heyFridayAway) = (true, true, true)
    one.phone.updateWaking()
    await one.until { one.phone.waking == .on && one.waker.room != nil }
    one.ears.says = ["what's 1 plus 1"]
    let call = Task { await one.phone.calledFromOutside(stays: 0.2) }
    await one.until { one.phone.isCalled }
    #expect(one.phone.glance == .listening)
    // Its own ears had the whole sentence.
    one.waker.room?.yield(Overheard("Hey Friday, what's 5 plus 5", sound: [], since: .now))
    #expect(await call.value == false)
    #expect(one.phone.turns.map(\.answer) == ["That's 10"] && one.ears.says.count == 1)
}

@Test @MainActor func calledJustAfterItHeardYouItselfItGoesOnWithoutATap() async {
    let one = Stage()
    (one.phone.settings.welcomed, one.phone.settings.heyFriday, one.phone.settings.heyFridayAway) = (true, true, true)
    (one.hands.showsStar, one.hands.isInFront) = (true, false)
    one.phone.updateWaking()
    await one.until { one.phone.waking == .on && one.waker.room != nil }
    one.waker.room?.yield(Overheard("Hey Friday, open WhatsApp", sound: [], since: .now))
    await one.until { one.phone.offered != nil }
    #expect(await one.phone.calledFromOutside(stays: 0.2) == true && one.phone.turns.count == 1)
    one.hands.isInFront = true
    one.phone.cameBack()
    await one.until { one.hands.opened == ["whatsapp://"] }
}

@Test @MainActor func calledFromOutsideItsNameAloneIsNoRequest() async {
    let one = Stage()
    one.hands.isInFront = false
    (one.phone.settings.welcomed, one.phone.settings.heyFriday) = (true, true)
    one.ears.says = ["Hey Friday", "what's 5 plus 5"]
    #expect(await one.phone.calledFromOutside(stays: 0.2) == false)
    #expect(one.phone.turns.map(\.answer) == ["That's 10"])
}

@Test @MainActor func aQuestionIsAskedOnceMoreAndNeedsNoTap() async {
    let one = Stage()
    (one.hands.showsStar, one.hands.isInFront) = (true, false)
    (one.phone.settings.welcomed, one.phone.settings.heyFriday) = (true, true)
    // Nothing at first, then "I'll answer", then the answer.
    one.ears.says = ["set an alarm", "", "I'll answer", "at seven"]
    #expect(await one.phone.calledFromOutside(stays: 0.2) == false)
    #expect(one.hands.did == ["alarm 7"] && one.phone.missing == nil)
    #expect(one.mouth.said.prefix(2) == ["At what time?", "I didn't hear you. At what time?"])
}

@Test @MainActor func tappedWhileItStillAsksItListens() async {
    let one = Stage()
    one.mouth.isSlow = true
    one.phone.say("set an alarm", bySpeech: true)
    await one.until { one.mouth.said == ["At what time?"] }
    one.ears.waits = true
    one.phone.listen()
    try? await Task.sleep(for: .milliseconds(80))
    #expect(one.phone.isListening && one.ears.listened == 1)
    one.phone.stop()
}

@Test @MainActor func whileItListensTheStarStillShowsTheQuestion() async {
    let one = Stage()
    (one.phone.settings.welcomed, one.phone.settings.heyFriday, one.phone.settings.heyFridayAway) = (true, true, true)
    one.phone.say("set an alarm")
    await one.until { one.phone.missing != nil && !one.phone.isBusy }
    one.ears.waits = true
    one.phone.listen()
    #expect(one.phone.glance == .listening && one.phone.glanceWords == "At what time?")
    one.hands.isLocked = true
    #expect(one.phone.glanceWords == nil, "not on a locked iPhone")
    one.phone.stop()
}

@Test @MainActor func withoutAnAnswerItLeavesItAndRemembersTheQuestion() async {
    let brain = PlanBrain([#"{"do":[],"ask":"Where are you flying from?"}"#, #"{"do":[],"say":"About ten hours."}"#])
    let one = Stage(plans: brain)
    (one.hands.showsStar, one.hands.isInFront) = (true, false)
    (one.phone.settings.welcomed, one.phone.settings.heyFriday) = (true, true)
    one.ears.says = ["plan my vacation to France"]
    #expect(await one.phone.calledFromOutside(stays: 0.2) == false)
    #expect(one.phone.turns.last?.answer == "I got no answer, so I left it" && one.phone.missing == nil && one.ears.listened == 3)
    #expect(one.phone.glance != .asking, "nothing is left that wants a tap")
    one.ears.says = ["from Mumbai"]
    #expect(await one.phone.calledFromOutside(stays: 0.2) == false)
    #expect(brain.asked[1].contains("plan my vacation to France") && brain.asked[1].contains("Where are you flying from?") && one.phone.turns.last?.answer == "About ten hours.")
}

@Test @MainActor func inFrontOfYouTheQuestionWaits() async {
    let one = Stage()
    one.ears.says = ["set an alarm"]
    one.phone.listen()
    await one.until { one.ears.listened == 3 && !one.phone.isListening }
    #expect(one.phone.missing == "At what time?")
    // Stopped by your finger, it doesn't ask again.
    one.ears.waits = true
    let said = one.mouth.said.count
    one.phone.listen()
    await one.until { one.ears.listened == 4 }
    one.phone.stopListening()
    await one.until { !one.phone.isListening }
    try? await Task.sleep(for: .milliseconds(50))
    #expect(one.mouth.said.count == said && one.ears.listened == 4 && one.phone.missing == "At what time?")
}

@Test @MainActor func onItsWayToAnotherAppItAsksForNothingElse() async {
    let one = Stage()
    (one.phone.settings.welcomed, one.phone.settings.heyFriday, one.phone.settings.heyFridayAway) = (true, true, true)
    (one.hands.showsStar, one.hands.isInFront) = (true, false)
    one.ears.says = ["open WhatsApp"]
    #expect(await one.phone.calledFromOutside(stays: 0.2) == true)
    one.hands.isInFront = true
    // iOS says it twice when Friday was closed.
    one.phone.cameBack()
    one.phone.cameBack()
    await one.until { one.hands.opened == ["whatsapp://"] }
    #expect(one.hands.asksForNotes == 0)
    // Opened by you, it may ask.
    let other = Stage()
    (other.phone.settings.welcomed, other.phone.settings.heyFriday, other.phone.settings.heyFridayAway) = (true, true, true)
    other.phone.cameBack()
    await other.until { other.hands.asksForNotes == 1 }
}

@Test @MainActor func beforeTheWelcomeACallOpensTheApp() async {
    let one = Stage()
    one.phone.settings.welcomed = false
    #expect(await one.phone.calledFromOutside(stays: 0.2) == true && one.phone.turns.isEmpty)
}

// MARK: Several things from one wish

private let nextYear = Calendar.current.component(.year, from: .now) + 1
/// Flights, your pick, two events, a reminder and a message.
private let trip = """
    {"do":[{"act":"find","in":"Web","what":"flights to Paris 3 March"},{"act":"choose","ask":"Which flight, and when does it leave?"},
    {"act":"event","title":"Flight to Paris","at":"\(nextYear)-03-03T{2}","minutes":600},{"act":"event","title":"Paris","at":"\(nextYear)-03-04T10:00"},
    {"act":"remind","what":"Pack for Paris","at":"\(nextYear)-03-02T18:00"},{"act":"message","app":"WhatsApp","to":"Mum","text":"I fly to Paris with {2}"}],"say":""}
    """

@Test func answersOfYoursFillTheGaps() throws {
    let plan = try #require(PhonePlan.read(trip, said: "x", hasMac: false))
    #expect(plan.steps.count == 6 && plan.lost == 0 && plan.numbers.isEmpty && plan.steps[2].needs == [2] && plan.steps[5].leaves)
    guard case .fill(let event, _, .day) = plan.steps[2], case .fill(let message, _, _) = plan.steps[5] else { Issue.record("no gaps"); return }
    let nine = Calendar.current.date(from: DateComponents(year: nextYear, month: 3, day: 3, hour: 9, minute: 40))!
    #expect(PhonePlan.fill(event, [2: "the 9:40 one"], said: "x", hasMac: false) == .order(.event("Flight to Paris", nine, minutes: 600)))
    #expect(PhonePlan.fill(event, [2: "the cheap one"], said: "x", hasMac: false) == .noTime)
    // What you say is only text. It can't become another step.
    #expect(PhonePlan.fill(message, [2: #"","act":"call","to":"Sam"#], said: "x", hasMac: false) == .order(.message(.whatsApp, to: "Mum", #"I fly to Paris with ","act":"call","to":"Sam"#)))
    // As a timetable means it, unless you say more.
    for (said, hour, minute) in [("5:15", 5, 15), ("the evening one at 7", 19, 0), ("17:05 please", 17, 5), ("half past nine", 9, 30), ("9 am", 9, 0)] {
        let time = PhonePlan.clock(said)
        #expect(time?.hour == hour && time?.minute == minute, "\(said)")
    }
    // "An hour before it leaves", also over midnight.
    let early = PhonePlan.read(#"{"do":[{"act":"choose","ask":"Which?"},{"act":"remind","what":"Go","at":"\#(nextYear)-03-03T{1-60}"}]}"#, said: "x", hasMac: false)
    guard case .fill(let go, _, .day) = early?.steps.last else { Issue.record("no gap"); return }
    #expect(PhonePlan.fill(go, [1: "9:40"], said: "x", hasMac: false) == .order(.remind("Go", nine.addingTimeInterval(-3600))))
    #expect(PhonePlan.fill(go, [1: "00:20"], said: "x", hasMac: false) == .order(.remind("Go", nine.addingTimeInterval(-37200))))
    // Five days stay five days.
    guard case .event(_, let from, let minutes) = PhonePlan.read(#"{"do":[{"act":"event","title":"Paris","at":"\#(nextYear)-03-03T00:00","minutes":7200}]}"#, said: "x", hasMac: false)?.steps.first else { Issue.record("no event"); return }
    #expect(Order.days(from: from, minutes: minutes) == 5 && Order.event("Paris", from, minutes: minutes).line.words.contains("to") && Order.days(from: nine, minutes: 1440) == nil)
    // A gap for a question that isn't asked, or not yet, is no step.
    let wrong = PhonePlan.read(#"{"do":[{"act":"remind","what":"A {2}"},{"act":"choose","ask":"B?"},{"act":"timer","seconds":60},{"act":"remind","what":"C {3}"},{"act":"remind","what":"D {2}"}]}"#, said: "x", hasMac: false)
    #expect(wrong?.lost == 2 && wrong?.numbers == [2, 3, 5])
}

@Test @MainActor func aTripIsOneListAndWaitsForYou() async throws {
    let one = Stage(plans: PlanBrain([trip]))
    let first = try #require(await one.say("plan my trip to Paris"))
    // Everything that needs no answer is done before the browser comes up.
    #expect(one.hands.did == ["event Paris 60", "remind Pack for Paris"] && one.hands.opened.count == 1 && one.hands.opened[0].contains("google.com/search"))
    #expect(first.answer == "3 of 6 steps are done. Have a look, and then come back to me." && first.ending == .done)
    #expect(first.list?.map(\.state) == [.done, .waiting, .waiting, .done, .done, .waiting] && first.list?[2].place == "Calendar")
    // The screen shows the list, so beside it stands only what isn't in it.
    #expect(first.aside == "Have a look, and then come back to me.")
    one.phone.cameBack()
    await one.until { one.phone.missing != nil }
    #expect(one.phone.missing == "Which flight, and when does it leave?" && one.phone.turns.count == 1 && one.phone.turns[0].ending == .going)
    one.phone.say("the 9:40 with Air France")
    await one.until { !one.phone.isBusy }
    let last = try #require(one.phone.turns.last)
    #expect(one.hands.did.last == "event Flight to Paris 600" && one.hands.opened.last?.contains("text=I%20fly%20to%20Paris%20with%20the%209%3A40%20with%20Air%20France") == true)
    #expect(last.list?.allSatisfy { $0.state == .done } == true && last.list?[1].proof == "You said the 9:40 with Air France")
    // The message is only written, and its line says so.
    #expect(last.list?.compactMap(\.yours) == ["You press send"] && last.list?.last?.yours != nil)
    #expect(last.aside == nil)
    // It never says that the message is sent.
    #expect(last.answer == "All 6 steps are done. Your message to Mum is written in WhatsApp. You press send." && last.ending == .done)
    #expect(one.phone.history.count == 1 && one.phone.history[0] == last)
}

@Test @MainActor func itAsksForTheTimeOnce() async throws {
    let one = Stage(plans: PlanBrain([trip, trip]))
    _ = await one.say("plan my trip to Paris")
    one.phone.cameBack()
    await one.until { one.phone.missing != nil }
    one.phone.say("the cheap one")
    await one.until { one.phone.missing?.hasPrefix("At what time?") == true }
    #expect(one.phone.missing == "At what time? It's for Flight to Paris.")
    one.phone.say("9:40")
    await one.until { !one.phone.isBusy }
    #expect(one.phone.turns.last?.ending == .done && one.hands.did.last == "event Flight to Paris 600")
}

@Test @MainActor func stoppingAListLeavesTheRest() async throws {
    let one = Stage(plans: PlanBrain([trip, trip]))
    _ = await one.say("plan my trip to Paris")
    one.phone.cameBack()
    await one.until { one.phone.missing != nil }
    one.phone.say("never mind")
    await one.until { !one.phone.isBusy }
    let last = try #require(one.phone.turns.last)
    #expect(last.answer == "Stopped. 3 of 6 steps are done." && last.list?.count { $0.state == .left } == 3 && one.hands.opened.count == 1)
    // Something else in between: the rest is never done behind your back.
    _ = await one.say("plan my trip to Paris")
    _ = await one.say("set a timer for ten minutes")
    let count = one.hands.did.count
    one.phone.cameBack()
    try await Task.sleep(for: .milliseconds(60))
    #expect(one.phone.missing == nil && one.hands.did.count == count && one.phone.turns.dropLast().last?.list?.last?.proof == "Not done")
}

@Test @MainActor func oldHistoryStillOpens() throws {
    let old = #"[{"id":"6F0C1B1E-0000-4000-8000-000000000001","date":0,"said":"hi","answer":"Hello","ending":"answered","by":"iPhone","steps":[]}]"#
    let turns = try JSONDecoder().decode([Turn].self, from: Data(old.utf8))
    #expect(turns.count == 1 && turns[0].list == nil)
}

// MARK: Saying yes to the Mac

/// A Mac that asks this once, and what came back.
@MainActor private final class AskingMac {
    let host: LinkHost
    private(set) var answer: Bool?
    private let says: AsyncStream<ToPhone>.Continuation
    init(_ pairing: Pairing, _ question: @escaping @Sendable (Int) -> ToPhone) async throws {
        let (open, opened) = AsyncStream.makeStream(of: Bool.self), (heard, feed) = AsyncStream.makeStream(of: Bool.self), (told, says) = AsyncStream.makeStream(of: ToPhone.self)
        self.says = says
        host = try LinkHost(pairing, isOpen: { opened.yield($0) }) { line in
            Task {
                line.send(.hello(version: 2, mac: "Mac", brain: "Claude"))
                Task { for await one in told { line.send(one) }; line.close() }
                for await one in line.incoming {
                    switch one {
                    case .ask(let id, _): line.send(question(id))
                    case .yes(let id, _, let yes): feed.yield(yes); line.send(.ended(id: id, words: yes ? "Sent" : "Not sent", went: yes))
                    default: break
                    }
                }
            }
        }
        for await isOpen in open where isOpen { break }
        Task { for await yes in heard { answer = yes } }
    }
    func say(_ one: ToPhone) { says.yield(one) }
    func hangUp() { says.finish() }
}

/// Broken, shut or gone: with "only my voice" on, nobody passes by voice.
@Test(.timeLimit(.minutes(1)), arguments: ["broken", "shut", "gone"]) @MainActor func withoutYourPrintNobodyIsYou(how: String) async throws {
    let one = Stage(voice: true), file = one.folder.appending(path: "voice.json")
    (one.phone.settings.welcomed, one.phone.settings.heyFriday, one.phone.settings.onlyMyVoice) = (true, true, true)
    switch how {
    case "broken": try Data("[0.1,".utf8).write(to: file)
    case "shut": try FileManager.default.setAttributes([.posixPermissions: 0], ofItemAtPath: file.path)
    default: try FileManager.default.removeItem(at: file)
    }
    let new = Phone(hands: one.hands, ears: one.ears, mouth: one.mouth, waker: one.waker, store: PhoneStore(one.folder), vault: .empty)
    #expect(new.turns.map(\.answer) == [PhoneStore.lostVoice.sentence])
    new.cameBack()
    await one.until { new.waking == .on }
    one.waker.hears("Hey Friday, set a timer for ten minutes")
    try await Task.sleep(for: .milliseconds(80))
    #expect(one.hands.did.isEmpty && new.turnedAway != nil && new.turns.count == 1)
    // Typing and the finger still work.
    new.say("set a timer for ten minutes")
    await one.until { one.hands.did == ["timer 600"] && !new.isBusy }
    one.ears.says = ["set a timer for five minutes"]
    new.listen()
    await one.until { one.hands.did.last == "timer 300" && !new.isBusy }
    // Teaching it again cleans up.
    let lesson = Task { try await new.learnMyVoice() }
    for line in Phone.lines { await one.until { new.lesson?.line == line }; try await Task.sleep(for: .milliseconds(20)); one.waker.hears(line) }
    try await lesson.value
    #expect(PhoneStore(one.folder).read([Float].self, "voice.json") == [3] && !PhoneStore(one.folder).hasOld("voice.json"))
    one.waker.hears("Hey Friday, set a timer for six minutes")
    await one.until { one.hands.did.last == "timer 360" }
}

/// `says`: what is heard, one after another. `spoken`: whether the wish was spoken, too.
@MainActor private func answers(_ says: [String], spoken: Bool = true, isMine: Bool = true, onlyMe: Bool = false, print: Bool = true, yes: String = "Send", byHand: Bool? = false, quiet: [Heard]? = [.ready, .loud(0.01)], isSlow: Bool = false, _ then: (Stage, AskingMac) async -> Void) async throws {
    let pairing = Pairing(mac: "Mac"), mac = try await AskingMac(pairing) { .agree(id: $0, question: 4, title: yes == "Send" ? "Send to Sam?" : "May I delete?", message: "Hi", yes: yes, byHand: byHand) }
    defer { mac.host.close() }
    let one = Stage(voice: print)
    (one.phone.macPort, one.phone.moment, one.phone.settings.onlyMyVoice, one.waker.isMine, one.ears.isAllowed) = (mac.host.port, 0.15, onlyMe, isMine, true)
    try one.phone.pair(pairing.code)
    (one.ears.says, one.ears.quiet) = (says, quiet)
    if isSlow { one.waker.mayEnd = 0 }
    one.phone.say("on my Mac, WhatsApp Sam hi", bySpeech: spoken)
    // A quick answer may be there before anybody looks.
    await one.until { one.phone.agreeing != nil || mac.answer != nil }
    await then(one, mac)
    one.phone.stop()
}

@Test(.timeLimit(.minutes(1))) @MainActor func youSaySendOnTheIPhone() async throws {
    try await answers(["Send"]) { one, mac in
        await one.until { mac.answer == true }
        #expect(one.mouth.said.first == "Send to Sam? It says: Hi")
    }
    // Typed, it asks without a sound and still hears you.
    try await answers(["Yes, send it"], spoken: false) { one, mac in
        await one.until { mac.answer == true }
        #expect(one.mouth.said.isEmpty)
    }
}

@Test(.timeLimit(.minutes(1))) @MainActor func stopStillStopsIt() async throws {
    try await answers(["Send", "Stop"]) { one, mac in await one.until { mac.answer == false } }
}

/// "Send", and "stop" while it still looks whose voice that was.
@Test(.timeLimit(.minutes(1))) @MainActor func stopRightBehindSendCounts() async throws {
    try await answers(["Send"], onlyMe: true, isSlow: true) { one, mac in
        await one.until { one.waker.compared == 1 }
        #expect(one.ears.isOpen)
        one.ears.hears(.words("Stop"))
        one.waker.mayEnd = 1
        await one.until { mac.answer != nil }
        #expect(mac.answer == false)
    }
}

/// A loud sound in between that never became a word may have been a "stop" too. A quiet room sends.
@Test(.timeLimit(.minutes(1)), arguments: [0.5, 0.01]) @MainActor func aLoudSoundRightBehindSendIsNoSilence(level: Double) async throws {
    try await answers(["Send"], onlyMe: true, isSlow: true) { one, mac in
        await one.until { one.waker.compared == 1 }
        for _ in 0..<3 { one.ears.hears(.before(level)) }
        one.waker.mayEnd = 1
        await one.until { mac.answer != nil || one.mouth.said.count >= 2 }
        #expect(mac.answer == (level < 0.1 ? true : nil))
    }
}

/// Whatever becomes of the question, nobody is left listening.
@Test(.timeLimit(.minutes(1)), arguments: ["stop", "no", "yes", "beside", "typed", "another wish", "Mac goes on", "Mac is done", "Mac asks on", "line"]) @MainActor func everyWayOutClosesTheMicrophone(way: String) async throws {
    try await answers(["Send"], onlyMe: true, isSlow: true) { one, mac in
        await one.until { one.waker.compared == 1 }
        #expect(one.ears.isOpen && one.ears.spans == [.andBehind])
        switch way {
        case "stop": one.phone.stop()
        case "no": one.phone.agree(false)
        case "yes": one.phone.agree(true)
        case "beside": one.phone.tapAway()
        case "typed": one.phone.say("no")
        case "another wish": one.phone.say("what time is it in Paris")
        case "Mac goes on": mac.say(.doing(id: 1, "Sending"))
        case "Mac is done": mac.say(.ended(id: 1, words: "Sent", went: true))
        case "Mac asks on": mac.say(.missing(id: 1, question: 5, "Which Sam?"))
        default: mac.hangUp()
        }
        await one.until { !one.ears.isOpen }
        // The look at the voice ends later, and may change nothing any more.
        let turns = one.phone.turns.count, listened = one.ears.listened, asked = one.phone.missing
        one.waker.mayEnd = .max
        try? await Task.sleep(for: .milliseconds(100))
        #expect(one.phone.turns.count == turns && one.phone.missing == asked && !one.ears.spans.contains(.fromBehind))
        #expect(one.ears.listened == listened || way == "Mac asks on")
    }
}

/// Only a yes that sends keeps it open.
@Test(.timeLimit(.minutes(1)), arguments: ["No", "Maybe later", "Yes"]) @MainActor func afterAnyOtherSentenceTheMicrophoneClosesAtOnce(said: String) async throws {
    try await answers([said], onlyMe: true, yes: said == "Yes" ? "Open" : "Send", isSlow: true) { one, mac in
        await one.until { one.waker.compared == 1 }
        #expect(!one.ears.isOpen && one.ears.spans == [said == "Yes" ? .sentence : .andBehind])
    }
}

/// A look at a voice that ends late belongs to the question before.
@Test(.timeLimit(.minutes(1))) @MainActor func anOlderLookLeavesTheNewMicrophoneOpen() async throws {
    try await answers(["Send"], onlyMe: true, isSlow: true) { one, mac in
        await one.until { one.waker.compared == 1 }
        one.ears.hears(.words("Stop"))
        one.phone.stop()
        one.ears.says = ["Send"]
        one.phone.say("on my Mac, WhatsApp Sam hi", bySpeech: true)
        await one.until { one.waker.compared == 2 }
        one.waker.mayEnd = 1
        try? await Task.sleep(for: .milliseconds(60))
        #expect(one.ears.isOpen && mac.answer == nil)
        one.waker.mayEnd = 2
        // The "stop" before was for another question.
        await one.until { mac.answer == true }
        #expect(!one.ears.isOpen)
    }
}

/// "Send it" was said, and now the two seconds run, here 0.15. What is heard in them is made up piece by piece.
@MainActor private func inTheMoment(_ then: (Stage, AskingMac) async -> Void) async throws {
    try await answers(["Send"], onlyMe: true, isSlow: true) { one, mac in
        await one.until { one.waker.compared == 1 }
        (one.ears.waits, one.waker.mayEnd) = (true, 1)
        await one.until { one.ears.spans.last == .fromBehind }
        await then(one, mac)
    }
}
extension Stage {
    /// A room as quiet or loud as that, live, until after the end of the moment.
    fileprivate func room(_ loud: Double = 0.01, pieces: Int = 30) async { for _ in 0..<pieces { ears.hears(.loud(loud)); try? await Task.sleep(for: .milliseconds(10)) } }
    fileprivate func asksAgain(_ mac: AskingMac) async {
        for _ in 0..<600 where mac.answer == nil && mouth.said.count < 2 { try? await Task.sleep(for: .milliseconds(10)) }
        #expect(mac.answer == nil && phone.agreeing != nil && mouth.said.count == 2)
    }
}

/// The app stood still past the end. What waits from before it is no proof that the microphone still lives.
@Test(.timeLimit(.minutes(1))) @MainActor func soundFromBeforeTheEndIsNoSilence() async throws {
    try await inTheMoment { one, mac in
        let start = ContinuousClock.now
        one.ears.hears(.loud(0.01, at: start))
        try? await Task.sleep(for: .milliseconds(300))
        for part in 1...4 { one.ears.hears(.loud(0.01, at: start + .milliseconds(part * 20))) }
        await one.asksAgain(mac)
    }
}

/// You tapped the star: then it isn't heard to the end, whatever is still on its way.
@Test(.timeLimit(.minutes(1))) @MainActor func aTapInTheMomentIsNoSilence() async throws {
    try await inTheMoment { one, mac in
        one.ears.endsLate = true
        one.ears.hears(.loud(0.01))
        one.phone.listen()
        await one.room()
        await one.asksAgain(mac)
    }
}

/// A second yes needs a quiet and whole moment too.
@Test(.timeLimit(.minutes(1)), arguments: ["quiet", "hole", "loud", "loud before", "cut off"]) @MainActor func aSecondYesIsNotEnough(way: String) async throws {
    try await inTheMoment { one, mac in
        if way == "loud before" { for _ in 0..<3 { one.ears.hears(.before(0.5)) } }
        await one.room(pieces: 3)
        for _ in 0..<3 { one.ears.hears(.loud(0.5)) }
        one.ears.hears(.words("Send it"))
        if way == "hole" { one.ears.hears(.missed) }
        if way == "loud" { for _ in 0..<3 { one.ears.hears(.loud(0.5)) } }
        if way == "cut off" { one.ears.stop() }
        await one.room()
        if way == "quiet" { await one.until { mac.answer == true } } else { await one.asksAgain(mac) }
    }
}

/// A question that began on the Mac: its look at your voice is ready when you answer.
@Test(.timeLimit(.minutes(1))) @MainActor func itGetsReadyToKnowYourVoice() async throws {
    let one = Stage(voice: true), desk = try await together(one)
    defer { desk.close() }
    one.phone.settings.onlyMyVoice = true
    one.ears.waits = true
    let send = desk.send()
    await one.until { one.phone.agreeing != nil }
    #expect(one.waker.warmed == 0)
    one.phone.listen()
    await one.until { one.waker.warmed == 1 }
    one.phone.agree(false)
    #expect(await !send.value)
}

/// "Hey Friday, send it", and then "stop", before its other ears are open. Anything but another yes is doubt.
@Test(.timeLimit(.minutes(1)), arguments: [("Stop", false), ("Hold on", nil), ("", nil), ("Send it", true)] as [(String, Bool?)]) @MainActor func whatComesBehindHeyFridaySendItCounts(said: String, answer: Bool?) async throws {
    try await answers(["Maybe", "Maybe"]) { one, mac in
        await one.until { one.ears.listened == 2 && !one.phone.isListening }
        (one.phone.settings.welcomed, one.phone.settings.heyFriday) = (true, true)
        one.phone.updateWaking()
        await one.until { one.waker.room != nil }
        one.waker.hears("Hey Friday, send it")
        one.waker.hears(said)
        await one.until { mac.answer != nil || answer == nil && one.ears.listened == 3 && !one.phone.isListening }
        #expect(mac.answer == answer && (answer != nil || one.phone.agreeing != nil && !one.ears.isOpen))
    }
}

/// A cough may have been a "stop", and without a microphone nobody could say one.
@Test(.timeLimit(.minutes(1)), arguments: [[.ready, .loud(0.01), .loud(0.5), .loud(0.5), .loud(0.01)], [.ready, .missed, .loud(0.01)], [.ready, .before(0.01), .ready], [.ready], nil] as [[Heard]?]) @MainActor func onlySilenceSendsFromTheIPhone(quiet: [Heard]?) async throws {
    try await answers(["Send"], quiet: quiet) { one, mac in
        await one.until { mac.answer != nil || one.mouth.said.count >= 2 }
        #expect(mac.answer == nil && one.phone.agreeing != nil && one.mouth.said.last?.hasPrefix("Please say yes or no.") == true)
    }
}

/// A street is loud all the time, and a click is no word.
@Test(.timeLimit(.minutes(1)), arguments: [0.3, 0.01]) @MainActor func aLoudStreetIsSilentEnough(level: Double) async throws {
    try await answers(["Send"], quiet: [.ready, .loud(0.9), .loud(level)]) { one, mac in await one.until { mac.answer == true } }
}

@Test(.timeLimit(.minutes(1))) @MainActor func anotherVoiceCantSendFromTheIPhone() async throws {
    try await answers(["Send it", "Send it"], isMine: false, onlyMe: true) { one, mac in
        await one.until { one.mouth.said.count >= 2 && !one.phone.isListening }
        #expect(mac.answer == nil && one.phone.agreeing != nil && !one.ears.isOpen && one.mouth.said[1].hasPrefix("I'm not sure that was you."))
        // Your finger always can.
        one.phone.agree(true)
        await one.until { mac.answer == true }
    }
    try await answers(["No"], isMine: false, onlyMe: true) { one, mac in await one.until { mac.answer == false } }
}

@Test(.timeLimit(.minutes(1))) @MainActor func withoutYourPrintNoSpokenYesCounts() async throws {
    try await answers(["Send it", "Send it"], onlyMe: true, print: false) { one, mac in
        await one.until { one.mouth.said.count >= 2 && !one.phone.isListening }
        #expect(mac.answer == nil && one.phone.agreeing != nil)
        one.phone.agree(true)
        await one.until { mac.answer == true }
    }
}

@Test(.timeLimit(.minutes(1))) @MainActor func deletingNeedsYourHand() async throws {
    // The second one is an older Mac, which doesn't say how risky it is.
    for byHand in [true, nil] as [Bool?] {
        try await answers(["Yes"], yes: byHand == nil ? "Yes" : "Delete", byHand: byHand) { one, mac in
            #expect(one.phone.agreeing?.ears == .byHand)
            one.phone.say("yes", bySpeech: true)
            try? await Task.sleep(for: .milliseconds(200))
            #expect(mac.answer == nil && one.ears.listened == 0 && one.phone.agreeing != nil)
            one.phone.agree(true, to: 3)
            #expect(one.phone.agreeing != nil, "a late press was for the question before")
            one.phone.agree(true, to: 4)
            await one.until { mac.answer == true }
        }
    }
}

// MARK: Questions of a task that began on the Mac

/// The Mac's side: the real line and the real questions. Only what would press buttons is missing.
@MainActor private final class Desk {
    let pairing = Pairing(mac: "Mac")
    private var host: LinkHost?, line: LinkHost.Call?
    var heard: [ToMac] = []
    private(set) lazy var questions = Questions { [weak self] in self?.line?.send($0) }

    func open() async throws -> UInt16 {
        let (open, opened) = AsyncStream.makeStream(of: Bool.self)
        host = try LinkHost(pairing, isOpen: { opened.yield($0) }) { line in Task { @MainActor [weak self] in await self?.take(line) } }
        for await isOpen in open where isOpen { break }
        return try #require(host?.port)
    }
    private func take(_ line: LinkHost.Call) async {
        for await message in line.incoming {
            guard case .hello = message else { heard.append(message); questions.heard(message); continue }
            self.line = line
            line.send(.hello(version: linkVersion, mac: "Mac", brain: "Claude"))
            questions.phoneCame()
        }
    }
    func close() { line?.close(); host?.close(); (line, host) = (nil, nil) }

    func send(within seconds: Double = 30) -> Task<Bool, Never> { Task { await questions.agree("Send this to Sam?", message: "Hi", yes: "Send", byHand: false, within: seconds) } }
    func list() -> Task<String?, Never> { Task { await questions.words("Which list?") } }
}

@MainActor private func together(_ one: Stage) async throws -> Desk {
    let desk = Desk()
    one.phone.macPort = try await desk.open()
    try one.phone.pair(desk.pairing.code)
    await one.until { one.phone.mac == .here(brain: "Claude") }
    return desk
}

@Test(.timeLimit(.minutes(1))) @MainActor func aQuestionFromTheMacIsAnsweredOnTheIPhone() async throws {
    let one = Stage(), desk = try await together(one)
    defer { desk.close() }
    let send = desk.send()
    await one.until { one.phone.agreeing != nil }
    #expect(one.phone.isFromMac && one.phone.agreeing?.title == "Send this to Sam?" && one.phone.agreeing?.message == "Hi" && desk.questions.waitsForYes)
    // The Mac speaks and listens already.
    #expect(one.mouth.said.isEmpty && one.ears.listened == 0 && one.mouth.sounds == [.ask])
    one.phone.agree(true)
    #expect(await send.value)
    await one.until { one.phone.star == .done("Your Mac goes on") }
    #expect(one.phone.agreeing == nil && one.phone.turns.isEmpty && one.phone.history.isEmpty)
    let no = desk.send()
    await one.until { one.phone.agreeing != nil }
    one.phone.say("no")
    #expect(await !no.value)
    await one.until { one.phone.star == .done("Your Mac leaves it") }
    let list = desk.list()
    await one.until { one.phone.missing == "Which list?" }
    one.phone.say("Shopping")
    #expect(await list.value == "Shopping" && one.phone.missing == nil)
    let left = desk.list()
    await one.until { one.phone.missing != nil }
    one.phone.say("never mind")
    await one.until { desk.heard.last == .stop(id: ToPhone.macsOwn) }
    desk.questions.stop()
    #expect(await left.value == nil)
    // Then the star rests again.
    await one.until { one.phone.star == .hidden && !one.phone.isFromMac }
}

@Test(.timeLimit(.minutes(1))) @MainActor func answeredOnTheMacItGoesAwayOnTheIPhone() async throws {
    let one = Stage(), desk = try await together(one)
    defer { desk.close() }
    let send = desk.send()
    await one.until { one.phone.agreeing != nil }
    desk.questions.answer(true)
    #expect(await send.value)
    await one.until { one.phone.agreeing == nil }
    #expect(one.phone.star == .done("Answered on your Mac"))
    one.phone.agree(true)
    let list = desk.list()
    await one.until { one.phone.missing != nil }
    desk.questions.reply("Garden")
    #expect(await list.value == "Garden")
    await one.until { one.phone.missing == nil }
    // In another app nothing comes up for it.
    one.hands.isInFront = false
    let next = desk.send()
    await one.until { one.phone.agreeing != nil }
    desk.questions.answer(false)
    #expect(await !next.value)
    await one.until { one.phone.agreeing == nil }
    #expect(one.phone.star == .hidden && desk.heard.isEmpty)
}

/// Both press at the same time, again and again. One of the two counts, and both sides close.
@Test(.timeLimit(.minutes(1))) @MainActor func whoIsFirstCounts() async throws {
    let one = Stage(), desk = try await together(one)
    defer { desk.close() }
    var byPhone = 0
    for round in 0..<24 {
        let isYes = round.isMultiple(of: 2), send = desk.send()
        await one.until { one.phone.agreeing != nil }
        one.phone.agree(isYes)
        // The Mac answers before the iPhone's answer is there, while it is on its way, or after it.
        switch round % 3 {
        case 0: break
        case 1: try await Task.sleep(for: .microseconds(150 * (round % 8)))
        default: await one.until { !desk.questions.waitsForYes }
        }
        let isPhoneFirst = !desk.questions.waitsForYes
        desk.questions.answer(!isYes)
        #expect(await send.value == (isPhoneFirst ? isYes : !isYes))
        if isPhoneFirst { byPhone += 1 }
        await one.until { one.phone.star == .done(isPhoneFirst ? isYes ? "Your Mac goes on" : "Your Mac leaves it" : "Answered on your Mac") }
        #expect(one.phone.agreeing == nil && !desk.questions.waitsForYes)
        // The late one doesn't answer what comes next.
        #expect(desk.questions.number == round + 1)
    }
    #expect((8...16).contains(byPhone))
}

@Test(.timeLimit(.minutes(1))) @MainActor func theTimeRunsOutOnBoth() async throws {
    let one = Stage(), desk = try await together(one)
    defer { desk.close() }
    let began = Date.now, send = desk.send(within: 0.6)
    await one.until { one.phone.agreeing != nil }
    #expect(await !send.value)
    #expect(-began.timeIntervalSinceNow >= 0.6)
    await one.until { one.phone.agreeing == nil }
    #expect(one.phone.star == .stopped("No answer, so your Mac left it"))
    one.phone.agree(true)
    one.phone.agree(true, to: desk.questions.number)
    try await Task.sleep(for: .milliseconds(100))
    #expect(desk.heard.isEmpty)
}

@Test(.timeLimit(.minutes(1))) @MainActor func whatYouDoOnTheIPhoneComesFirst() async throws {
    let one = Stage(), desk = try await together(one)
    defer { desk.close() }
    // Its own question makes room, and is back afterwards.
    _ = await one.say("wake me up")
    #expect(one.phone.missing == "At what time?")
    let list = desk.list()
    await one.until { one.phone.missing == "Which list?" }
    one.phone.say("Shopping")
    #expect(await list.value == "Shopping")
    await one.until { one.phone.missing == "At what time?" }
    #expect(await one.say("at 6")?.answer == "Alarm set" && one.hands.did == ["alarm 6"])
    // Not a yes and not a no: a wish of yours. The Mac still waits, and asks here again after it.
    let send = desk.send()
    await one.until { one.phone.agreeing != nil }
    #expect(await one.say("set a timer for ten minutes")?.answer == "Timer set" && desk.questions.waitsForYes)
    await one.until { one.phone.agreeing != nil }
    one.phone.say("send")
    #expect(await send.value && one.hands.did == ["alarm 6", "timer 600"])
    // While you talk, nothing comes in between.
    one.ears.waits = true
    await one.until { one.phone.star == .hidden }
    one.phone.listen()
    let next = desk.send()
    try await Task.sleep(for: .milliseconds(500))
    #expect(one.phone.agreeing == nil)
    one.phone.stopListening()
    await one.until { one.phone.agreeing != nil }
    desk.questions.answer(false)
    #expect(await !next.value)
}

@Test(.timeLimit(.minutes(1))) @MainActor func aLockedIPhoneSaysNoButNeverYes() async throws {
    let one = Stage(), desk = try await together(one)
    defer { desk.close() }
    (one.phone.settings.welcomed, one.phone.settings.heyFriday, one.phone.settings.heyFridayAway) = (true, true, true)
    await one.until { one.phone.waking == .on }
    (one.hands.isLocked, one.hands.isInFront, one.hands.mayNote) = (true, false, true)
    let send = desk.send()
    await one.until { one.phone.agreeing != nil && one.hands.offers == ["Your Mac asks you something"] }
    // The star says that there is a question, and not which one.
    #expect(one.phone.glance == .asking && one.phone.glanceWords == nil && one.phone.glanceAsk == nil)
    one.waker.hears("Hey Friday, yes")
    await one.until { one.mouth.said == ["Unlock your iPhone for that"] }
    one.phone.agree(true)
    #expect(desk.questions.waitsForYes && desk.heard.isEmpty)
    try await Task.sleep(for: .milliseconds(450))
    one.waker.hears("Hey Friday, no")
    #expect(await !send.value)
    await one.until { one.hands.offers.isEmpty }
}

/// Said to the iPhone, it isn't the word that the Mac waits for.
@Test(.timeLimit(.minutes(1))) @MainActor func heyFridayIsAWishAndNotTheMissingWord() async throws {
    let one = Stage(), desk = try await together(one)
    defer { desk.close() }
    (one.phone.settings.welcomed, one.phone.settings.heyFriday) = (true, true)
    await one.until { one.phone.waking == .on }
    let list = desk.list()
    await one.until { one.phone.missing != nil }
    one.waker.hears("Hey Friday, set a timer for ten minutes")
    await one.until { one.hands.did == ["timer 600"] }
    #expect(desk.questions.waitsForWords && desk.heard.isEmpty)
    desk.questions.reply(nil, by: .nobody)
    #expect(await list.value == nil)
}

@Test(.timeLimit(.minutes(1))) @MainActor func anIPhoneThatComesLateIsStillAsked() async throws {
    let one = Stage(), desk = Desk()
    one.phone.macPort = try await desk.open()
    one.phone.again = 0.1
    defer { desk.close() }
    // Nobody is there: the Mac asks as it always did.
    let send = desk.send()
    try one.phone.pair(desk.pairing.code)
    await one.until { one.phone.agreeing != nil }
    // The Mac is out of reach, and with it the question. An answer would get nowhere.
    desk.close()
    await one.until { one.phone.agreeing == nil }
    #expect(one.phone.star == .hidden && desk.questions.waitsForYes)
    // It calls again by itself, until the Mac is back.
    one.phone.macPort = try await desk.open()
    await one.until { one.phone.agreeing != nil }
    one.phone.agree(true)
    #expect(await send.value)
    // You leave the app, and it closes the line.
    let next = desk.send()
    await one.until { one.phone.agreeing != nil }
    one.hands.isInFront = false
    one.phone.wentAway()
    #expect(one.phone.agreeing == nil && one.phone.mac == .away && desk.questions.waitsForYes)
    desk.questions.answer(false)
    #expect(await !next.value)
}

/// Without a connected Zepto it once only opened the search, and said nothing about why.
@Test @MainActor func withoutZeptoItSaysWhyAndAsks() async {
    let one = Stage()
    one.phone.settings.fillsOwnCart = true
    one.phone.say("add a Monster Pipeline Punch can to my Zepto cart and proceed to pay")
    await one.until { one.phone.missing != nil }
    #expect(one.phone.missing == "Zepto isn't connected on this iPhone, so I can't put anything in a cart there. What shall I do?" && one.phone.choices == ["Connect Zepto", "Only open the search in the Zepto app"] && one.hands.opened.isEmpty)
    one.phone.pick(1)
    await one.until { !one.phone.isBusy }
    #expect(one.phone.turns.last?.answer == "Here is Monster Pipeline Punch can in Zepto. You tap Add, and you pay there." && one.hands.opened == ["https://www.zepto.com/search?query=Monster%20Pipeline%20Punch%20can"])
    // Several: it asks once. Then one search at a time, the next one when you are back.
    one.ears.says = ["just the search"]
    #expect(await one.answer("add milk and eggs to my Zepto cart")?.answer.hasSuffix("Come back to me for the rest.") == true && one.hands.opened.count == 2)
    one.phone.cameBack()
    await one.until { one.hands.opened.count == 3 }
    #expect(one.hands.opened.last == "https://www.zepto.com/search?query=eggs" && one.phone.spending.isEmpty && one.zepto.places.isEmpty)
    await one.until { !one.phone.isBusy }
    // Neither.
    one.ears.says = ["no"]
    #expect(await one.answer("add milk to my Zepto cart")?.answer == "I left it, so nothing is in a cart" && one.hands.opened.count == 3)
    // The rest of what you wanted is still done.
    one.ears.says = ["no"]
    let turn = await one.answer("set a timer for 5 minutes and add milk to my Zepto cart")
    #expect(one.hands.did == ["timer 300"] && turn?.ending == .failed && turn?.answer == "Timer set. Zepto isn't connected on this iPhone, so nothing was added.")
    // Zepto's page needs the screen, so it asks once you are in front.
    one.hands.isInFront = false
    #expect(await one.answer("add milk to my Zepto cart")?.answer == "Zepto isn't connected on this iPhone, so I can't put anything in a cart there. Open me, and I'll help you with that.")
    one.hands.isInFront = true
    one.phone.cameBack()
    await one.until { one.phone.choices.count == 2 }
    one.phone.stop()
    #expect(!one.phone.isBusy && one.zepto.cart.isEmpty)
}

@Test @MainActor func itConnectsZeptoAndGoesOn() async throws {
    let one = Stage()
    one.phone.settings.fillsOwnCart = true
    one.zepto.set { $0.sells = [MadeUpZepto.thing("can", "Monster Pipeline Punch", "350 ml", 11000)] }
    // You close Zepto's page.
    one.phone.say("add Monster to my Zepto cart")
    await one.until { one.phone.missing != nil }
    one.phone.pick(0)
    await one.until { one.phone.connectsZepto }
    await one.phone.zepto.connect(again: true) { _ in throw CancellationError() }
    one.phone.zeptoCameBack()
    await one.until { !one.phone.isBusy }
    #expect(one.phone.turns.last?.answer == "Zepto's page was closed, so nothing is connected" && one.phone.turns.last?.ending == .failed && !one.phone.connectsZepto)
    // You log in, and it goes on with what you wanted. "Yes" means connecting.
    one.ears.says = ["yes", "yes"]
    one.phone.say("add Monster to my Zepto cart", bySpeech: true)
    await one.until { one.phone.connectsZepto }
    await one.logIn()
    _ = await one.press(false)
    #expect(one.zepto.cart == ["can": 1] && one.phone.zepto.isConnected && one.phone.turns.last?.ending == .done)
}

/// The login ended, or its key is only good for looking. Both are mended the same way.
@Test @MainActor func anOldZeptoLoginIsRenewedInTheMiddle() async {
    for isOld in [false, true] {
        let one = Stage()
        one.connectZepto()
        one.zepto.set { if isOld { $0.trouble["update_cart"] = (403, nil) } else { ($0.good, $0.refresh) = ([], []) } }
        one.ears.says = isOld ? ["yes", "yes", "yes"] : ["yes", "yes"]
        one.phone.say("add Monster to my Zepto cart", bySpeech: true)
        await one.until { one.phone.connectsZepto }
        #expect(one.mouth.said.last == (isOld ? "Zepto says my key isn't good for a cart" : "Zepto ended the login") + ". Shall I connect it, or only open the search in the Zepto app?" && one.zepto.cart.isEmpty)
        await one.logIn()
        _ = await one.press(false)
        #expect(one.zepto.cart == ["can": 1] && one.phone.turns.last?.ending == .done && one.hands.opened.isEmpty)
    }
    // A new login doesn't help: it says so, and doesn't ask for one for ever.
    let one = Stage()
    one.connectZepto()
    one.zepto.set { $0.trouble["update_cart"] = (403, nil) }
    one.ears.says = ["yes", "yes", "yes"]
    one.phone.say("add Monster to my Zepto cart", bySpeech: true)
    await one.until { one.phone.connectsZepto }
    one.zepto.set { $0.trouble["update_cart"] = (403, nil) }
    await one.logIn()
    await one.until { one.phone.agreeing?.title == "Look in the Zepto app?" }
    #expect(one.phone.agreeing?.message == "Zepto says my key isn't good for a cart." && one.hands.opened.isEmpty)
    one.phone.stop()
}

extension Stage {
    /// You connected Zepto before, and it sells this.
    func connectZepto(_ sells: [[String: Any]] = [MadeUpZepto.thing("can", "Monster Pipeline Punch", "350 ml", 11000), MadeUpZepto.thing("milk", "Toned Milk", "500 ml", 3000)]) {
        safe.all["zepto"] = zepto.key()
        phone.settings.fillsOwnCart = true
        nonisolated(unsafe) let sells = sells
        zepto.set { $0.sells = sells }
        phone.zepto.look()
    }
    /// The question before paying, which only a finger can answer with yes.
    func asksToPay() async { await until { phone.agreeing?.title.hasPrefix("Go to pay") == true } }
    func press(_ yes: Bool) async -> Turn? { await asksToPay(); phone.agree(yes); await until { !phone.isBusy }; return phone.turns.last }
    var placed: [String] { zepto.now.withLock { $0.placed } }
    /// You, on Zepto's page, after Friday brought it up.
    func logIn() async {
        await phone.zepto.connect(again: true) { [zepto] page in _ = try await Browser.open(zepto.loggedIn(on: page)) }
        phone.zeptoCameBack()
    }
    func answer(_ said: String) async -> Turn? { phone.say(said, bySpeech: true); await until { !phone.isBusy }; return phone.turns.last }
}

@Test @MainActor func itAsksAndFillsYourZeptoCart() async {
    let one = Stage()
    one.connectZepto()
    // Said and answered out loud. A spoken yes adds it, and orders nothing.
    one.ears.says = ["yes", "yes"]
    one.phone.say("add a Monster Pipeline Punch can to my Zepto cart", bySpeech: true)
    await one.asksToPay()
    await one.until { one.mouth.said.count == 2 }
    #expect(one.mouth.said == ["Monster Pipeline Punch, 350 ml, ₹110. Shall I add it?", "1 thing, ₹144 with all fees, to Home. This places the order at Zepto, and then you pay on its page. You have to press that one yourself."] && one.zepto.cart == ["can": 1])
    #expect(one.phone.agreeing?.byHand == true && one.phone.agreeing?.yes == "Place order" && one.phone.agreeing?.place == "Zepto")
    one.phone.say("yes", bySpeech: true)
    #expect(one.phone.agreeing?.ears == .byHand && one.placed.isEmpty)
    var turn = await one.press(false)
    #expect(turn?.ending == .done && turn?.answer == "Added Monster Pipeline Punch, 350 ml, ₹110. Nothing is ordered. It stays in the cart I keep at Zepto, which the Zepto app doesn't show. Say \u{201C}pay for my Zepto cart\u{201D} when you want it.")
    // Nothing else came up, and no AI was asked.
    #expect(one.hands.opened.isEmpty && one.phone.spending.isEmpty && one.phone.agreeing == nil && one.placed.isEmpty)
    // Typed and tapped.
    one.phone.say("add 2 cans of Monster to my Zepto cart")
    await one.until { one.phone.agreeing != nil }
    #expect(one.phone.agreeing?.title == "Add it to Friday's Zepto cart?" && one.phone.agreeing?.message == "2 \u{00D7} Monster Pipeline Punch, 350 ml, ₹110 each, ₹220 together" && one.phone.agreeing?.yes == "Add" && one.phone.agreeing?.byHand == false && one.phone.agreeing?.place == "Zepto")
    one.phone.agree(true)
    turn = await one.press(false)
    #expect(one.zepto.cart == ["can": 3] && turn?.ending == .done)
    #expect(await one.say("what's in my Zepto cart?")?.answer.hasPrefix("In your Zepto cart with me: 3 \u{00D7} Monster Pipeline Punch") == true)
}

@Test @MainActor func aNoOrAStopLeavesYourZeptoCart() async {
    let one = Stage()
    one.connectZepto()
    one.ears.says = ["no"]
    #expect(await one.answer("add Monster to my Zepto cart")?.answer == "I left out Monster, so nothing was added")
    // Unclear isn't a yes.
    one.ears.says = ["banana", "banana"]
    one.phone.say("add Monster to my Zepto cart", bySpeech: true)
    await one.until { one.phone.agreeing != nil && one.ears.says.isEmpty && !one.phone.isListening }
    #expect(one.zepto.cart.isEmpty)
    one.phone.stop()
    #expect(one.phone.turns.last?.answer == "Stopped" && one.phone.agreeing == nil && !one.phone.isBusy)
    // And it is free for the next thing.
    #expect(await one.say("set a timer for 5 minutes")?.ending == .done && !one.zepto.tools.contains("update_cart"))
    // Emptying is deleting, so that needs your finger.
    one.zepto.set { $0.cart = ["milk": 1] }
    one.ears.says = ["yes"]
    one.phone.say("empty my Zepto cart", bySpeech: true)
    await one.until { one.phone.agreeing?.ears == .byHand }
    #expect(one.phone.agreeing?.byHand == true && one.zepto.cart == ["milk": 1])
    one.phone.agree(true)
    await one.until { !one.phone.isBusy }
    #expect(one.zepto.cart.isEmpty)
}

@Test @MainActor func severalFitAndYouPickOne() async {
    let one = Stage(), sizes = [MadeUpZepto.thing("can", "Monster Pipeline Punch", "350 ml", 11000), MadeUpZepto.thing("big", "Monster Pipeline Punch", "500 ml", 12500)]
    one.connectZepto(sizes)
    one.phone.say("add Monster to my Zepto cart")
    await one.until { one.phone.missing != nil }
    #expect(one.phone.choices == ["Monster Pipeline Punch, 350 ml, ₹110", "Monster Pipeline Punch, 500 ml, ₹125"])
    one.phone.pick(7)
    #expect(one.phone.missing != nil)
    one.phone.pick(1)
    _ = await one.press(false)
    #expect(one.zepto.cart == ["big": 1] && one.phone.choices.isEmpty)
    one.phone.say("add Monster to my Zepto cart")
    await one.until { one.phone.missing != nil }
    one.phone.pick(nil)
    await one.until { !one.phone.isBusy }
    #expect(one.phone.turns.last?.answer == "I left out Monster, so nothing was added" && one.zepto.cart == ["big": 1])
    // By voice. The first answer fits both, so it asks for the number.
    one.ears.says = ["Monster", "the first one"]
    one.phone.say("add Monster to my Zepto cart", bySpeech: true)
    #expect(await one.press(false)?.ending == .done)
    #expect(one.zepto.cart == ["big": 1, "can": 1] && one.mouth.said.contains("I didn't get which one. Please say the number."))
    // An address, too.
    one.phone.zepto.forgetAddress()
    one.zepto.set { ($0.homes, $0.sessions) = ([MadeUpZepto.home("a", "Home"), MadeUpZepto.home("b", "Work")], [:]) }
    one.ears.says = ["work"]
    #expect(await one.answer("what's in my Zepto cart")?.ending == .answered && one.phone.zepto.address == "Work")
}

@Test @MainActor func aListForZepto() async {
    let one = Stage()
    one.connectZepto()
    one.ears.says = ["yes", "yes"]
    one.phone.say("add milk and Monster to my Zepto cart", bySpeech: true)
    await one.asksToPay()
    // It asks once, with all of it.
    #expect(one.phone.agreeing?.title == "Go to pay ₹174 at Zepto?" && one.phone.agreeing?.message?.hasSuffix("To Home: 1 Example Road, Sampletown\n₹174 with all fees, for:\n1 \u{00D7} Monster Pipeline Punch, 350 ml, ₹110\n1 \u{00D7} Toned Milk, 500 ml, ₹30") == true && one.zepto.cart == ["milk": 1, "can": 1])
    let turn = await one.press(true)
    #expect(turn?.answer == "Added Toned Milk, 500 ml, ₹30. Added Monster Pipeline Punch, 350 ml, ₹110. The order EX12345 is placed, ₹174 to pay. Here is Zepto's page for it. You pay there." && one.placed == ["1 can, 1 milk, 17400"] && one.hands.opened == ["https://pay.example.com/z/1"])
    // Nothing went in, so there is nothing to pay.
    one.ears.says = ["no", "no"]
    #expect(await one.answer("add milk and Monster to my Zepto cart")?.answer == "I left out milk, so nothing was added. I left out Monster, so nothing was added." && one.placed.count == 1)
    // One is sold out. You hear that before you press, and it doesn't ask about the order from a moment ago.
    one.zepto.set { $0.sells.append(MadeUpZepto.thing("bread", "Brown Bread", "400 g", 5500, left: nil)) }
    one.ears.says = ["yes"]
    one.phone.say("add bread and milk to my Zepto cart", bySpeech: true)
    await one.asksToPay()
    #expect(one.phone.agreeing?.message?.hasPrefix("Brown Bread, 400 g is sold out at Zepto right now.\nThis places a real order at Zepto.") == true && one.phone.agreeing?.title == "Go to pay ₹64 at Zepto?")
    await one.until { one.mouth.said.last?.hasPrefix("Brown Bread, 400 g is sold out at Zepto right now.\n1 thing, ₹64") == true }
    #expect(await one.press(false)?.ending == .failed && one.placed.count == 1)
    // An AI plans it, and still you are asked.
    let brain = PlanBrain([#"{"do":[{"act":"cart","in":"Zepto","what":"Toned Milk","count":2}]}"#]), two = Stage(plans: brain)
    two.connectZepto()
    two.phone.say("I'm out of milk, sort that out with that Zepto thing")
    await two.until { two.phone.agreeing != nil }
    #expect(two.zepto.cart.isEmpty && two.phone.agreeing?.message == "2 \u{00D7} Toned Milk, 500 ml, ₹30 each, ₹60 together")
    two.phone.agree(true)
    _ = await two.press(false)
    #expect(two.zepto.cart == ["milk": 2])
    // An AI can bring up the question, and no more than that.
    brain.plans = [#"{"do":[{"act":"pay","in":"Zepto"}]}"#]
    two.phone.say("I'd say we are done there, let's finish this up")
    await two.asksToPay()
    #expect(two.phone.agreeing?.byHand == true && two.placed.isEmpty)
    _ = await two.press(false)
}

/// The whole way: "add it and proceed to pay", your press, and Zepto's page.
@Test @MainActor func fromTheWishToZeptosPageForPaying() async {
    let one = Stage()
    one.connectZepto()
    one.ears.says = ["yes"]
    one.phone.say("add a Monster Pipeline Punch can to my Zepto cart and proceed to pay", bySpeech: true)
    #expect(await one.press(true)?.answer == "Added Monster Pipeline Punch, 350 ml, ₹110. The order EX12345 is placed, ₹144 to pay. Here is Zepto's page for it. You pay there.")
    #expect(one.hands.opened == ["https://pay.example.com/z/1"] && one.placed == ["1 can, 14400"] && one.phone.turns.last?.ending == .done)
    // You closed the page: it is the same order.
    one.phone.say("go to pay")
    await one.until { one.phone.choices.count == 2 }
    one.phone.pick(0)
    await one.until { !one.phone.isBusy }
    #expect(one.hands.opened.count == 2 && one.placed.count == 1 && one.phone.turns.last?.answer == "That order EX12345 is waiting, ₹144 to pay. Here is Zepto's page for it. You pay there.")
    // The link is a secret of yours, so it is in no file.
    for file in (try? FileManager.default.contentsOfDirectory(at: one.folder, includingPropertiesForKeys: nil)) ?? [] { #expect((try? String(contentsOf: file, encoding: .utf8))?.contains("pay.example.com") == false, "\(file.lastPathComponent)") }
    // Behind another app no page opens, so it waits for your tap.
    one.zepto.set { $0.cart = ["milk": 1] }
    one.phone.say("pay for my Zepto cart")
    await one.until { one.phone.choices.count == 2 }
    one.phone.pick(1)
    await one.asksToPay()
    one.hands.isInFront = false
    #expect(await one.press(true)?.answer == "The order EX12345 is placed, ₹64 to pay. Open me, and I'll show you the page for it." && one.hands.opened.count == 2)
    one.hands.isInFront = true
    one.phone.cameBack()
    await one.until { one.hands.opened.count == 3 }
}

/// While it asks whether to pay, you want more. That is a no to paying now, and then the next thing.
@Test @MainActor func moreForTheCartBeforePaying() async {
    let one = Stage()
    one.connectZepto()
    one.ears.says = ["yes", "yes"]
    one.phone.say("add Monster to my Zepto cart", bySpeech: true)
    await one.asksToPay()
    one.phone.say("add milk too", bySpeech: true)
    await one.until { one.zepto.cart == ["can": 1, "milk": 1] }
    await one.asksToPay()
    #expect(one.phone.turns.count == 2 && one.phone.turns[0].ending == .done && one.placed.isEmpty)
    // Unclear words are no other wish.
    one.phone.say("hmm maybe", bySpeech: true)
    #expect(one.phone.agreeing != nil)
    #expect(await one.press(true)?.ending == .done && one.placed == ["1 can, 1 milk, 17400"])
}

@Test @MainActor func whatCanGoWrongOnTheWayToPaying() async {
    var one = Stage()
    one.connectZepto()
    // It is in the cart, but there is no way to pay.
    one.zepto.set { $0.trouble["create_online_payment_order"] = (200, "Error: The store is closed now.") }
    one.ears.says = ["yes"]
    var turn = await one.answer("add Monster to my Zepto cart")
    #expect(turn?.answer == "Added Monster Pipeline Punch, 350 ml, ₹110. But I can't take you to paying. Zepto says: The store is closed now." && turn?.ending == .failed && one.zepto.cart == ["can": 1])
    // Zepto takes it, but gives no page.
    one.zepto.set { $0.answers = ["text": "Order ID: EX777"] }
    one.phone.say("pay for my Zepto cart")
    turn = await one.press(true)
    #expect(turn?.answer == "The order EX777 is placed, ₹144 to pay. But Zepto gave me no page for paying. Look in the Zepto app, under your orders." && turn?.ending == .failed && one.hands.opened.isEmpty)
    // The answer got lost.
    one.zepto.set { ($0.cart, $0.answers, $0.losesOrder) = (["milk": 1], nil, true) }
    one.phone.say("pay for my Zepto cart")
    turn = await one.press(true)
    #expect(turn?.answer == "I lost Zepto while it took the order, so it may have gone through. Look in the Zepto app, under your orders, before you try again" && turn?.ending == .failed && one.placed.count == 2)
    // Locked while it asks: a press doesn't count.
    one = Stage()
    one.connectZepto()
    one.zepto.set { $0.cart = ["can": 1] }
    one.phone.say("pay for my Zepto cart")
    await one.asksToPay()
    one.hands.isLocked = true
    one.phone.agree(true)
    #expect(one.phone.agreeing != nil && one.placed.isEmpty)
    one.hands.isLocked = false
    one.phone.stop()
    #expect(!one.phone.isBusy && one.placed.isEmpty)
    #expect(await one.phone.quietly("pay for my Zepto cart") == "Open me for that, because I have to ask you something first" && one.placed.isEmpty)
}

/// Stopped while Zepto takes the order: it can't be called back, so you must hear of it.
@Test @MainActor func stoppedTooLate() async {
    for isLost in [false, true] {
        let one = Stage()
        one.connectZepto()
        one.zepto.set { ($0.cart, $0.waits, $0.losesOrder) = (["can": 1], 0.3, isLost) }
        one.phone.say("pay for my Zepto cart")
        await one.asksToPay()
        one.phone.agree(true)
        await one.until { if case .working(let words, _, _) = one.phone.star { words == "Placing the order" } else { false } }
        one.phone.stop()
        #expect(one.phone.turns.last?.answer == "Stopped")
        await one.until { one.phone.turns.count == 2 }
        #expect(one.phone.turns.last?.answer.hasPrefix(isLost ? "I lost Zepto while it took the order" : "The order EX12345 is placed, ₹144 to pay. You stopped me after that.") == true && one.hands.opened.isEmpty && one.placed.count == 1)
    }
}

@Test @MainActor func whenZeptosShopFailsTheShortWayIsLeft() async {
    let one = Stage()
    one.connectZepto([])
    one.phone.say("add caviar to my Zepto cart")
    await one.until { one.phone.agreeing != nil }
    #expect(one.phone.agreeing?.message == "Zepto found nothing for caviar." && one.phone.agreeing?.yes == "Open Zepto" && one.hands.opened.isEmpty)
    one.phone.agree(true)
    await one.until { !one.phone.isBusy }
    #expect(one.hands.opened == ["https://www.zepto.com/search?query=caviar"])
    one.phone.say("add caviar to my Zepto cart")
    await one.until { one.phone.agreeing != nil }
    one.phone.agree(false)
    await one.until { !one.phone.isBusy }
    #expect(one.phone.turns.last?.answer == "Zepto found nothing for caviar" && one.phone.turns.last?.ending == .failed && one.hands.opened.count == 1)
    // Not only the cart: looking into it needs the login, too.
    one.zepto.set { ($0.good, $0.refresh) = ([], []) }
    #expect(await one.say("what's in my Zepto cart")?.answer == "Zepto ended the login. Connect it again in Settings, under Zepto")
    #expect(await one.say("what's in my Zepto cart")?.answer == "Zepto ended the login, and I can only see a cart there that I fill myself. Connect it in Settings, under Zepto")
}

@Test @MainActor func nobodyElseFillsYourZeptoCart() async {
    let one = Stage()
    one.connectZepto()
    one.hands.isLocked = true
    for said in ["add Monster to my Zepto cart", "what's in my Zepto cart", "empty my Zepto cart"] { #expect(await one.say(said)?.answer == "Unlock your iPhone for that", "\(said)") }
    // Locked while it asks: a no counts, a yes doesn't.
    one.hands.isLocked = false
    one.phone.say("add Monster to my Zepto cart")
    await one.until { one.phone.agreeing != nil }
    one.hands.isLocked = true
    one.phone.agree(true)
    #expect(one.phone.agreeing != nil && one.zepto.cart.isEmpty)
    one.phone.agree(false)
    await one.until { !one.phone.isBusy }
    one.hands.isLocked = false
    // Siri can't ask you.
    for said in ["add Monster to my Zepto cart", "empty my Zepto cart", "add milk and Monster to my Zepto cart"] { #expect(await one.phone.quietly(said) == "Open me for that, because I have to ask you something first", "\(said)") }
    #expect(await one.phone.quietly("what's in my Zepto cart").hasPrefix("The Zepto cart I fill is empty."))
    #expect(!one.zepto.tools.contains("update_cart"))
}

/// Even in a long list you hear that Zepto isn't done: adding and paying are yours.
@Test @MainActor func aPlanWithZeptoSaysWhatIsLeftToYou() async {
    let brain = PlanBrain([#"{"do":[{"act":"find","in":"Zepto","what":"Oat milk"},{"act":"timer","seconds":60},{"act":"remind","what":"Breakfast"},{"act":"remind","what":"Lunch"}]}"#]), one = Stage(plans: brain)
    let all = await one.say("sort out my breakfast with oat milk from that Zepto place")
    #expect(all?.answer.contains("Here is Oat milk in Zepto. You tap Add, and you pay there.") == true && all?.ending == .done)
    #expect(one.hands.opened == ["https://www.zepto.com/search?query=Oat%20milk"] && one.hands.did.count == 3)
}

@Test @MainActor func startedOnALockedPhoneItKeepsWhatYouChose() async throws {
    let one = Stage()
    one.phone.settings.voice = "kokoro:af_nicole"
    _ = await one.say("remind me to buy milk")
    // iOS lets nobody read these while it is locked.
    let files = ["settings.json", "history.json"].map { one.folder.appending(path: $0).path }
    for file in files { try FileManager.default.setAttributes([.posixPermissions: 0], ofItemAtPath: file) }
    one.hands.isLocked = true
    let new = Phone(hands: one.hands, ears: one.ears, mouth: one.mouth, waker: one.waker, store: PhoneStore(one.folder), vault: .empty)
    #expect(new.settings.voice.isEmpty && new.history.isEmpty)
    // Nothing is written over what it couldn't read.
    new.settings.speed = 1.2
    new.say("set a timer for ten minutes")
    await one.until { !new.isBusy }
    for file in files { try FileManager.default.setAttributes([.posixPermissions: 0o600], ofItemAtPath: file) }
    new.unlocked()
    #expect(new.settings.voice.isEmpty)
    one.hands.isLocked = false
    new.unlocked()
    #expect(new.settings.voice == "kokoro:af_nicole" && new.settings.speed == 1 && new.history.map(\.said) == ["remind me to buy milk", "set a timer for ten minutes"])
    #expect(PhoneStore(one.folder).read([Turn].self, "history.json")?.count == 2)
}

@Test @MainActor func aFileItCantReadIsKeptAndSaidOnce() async throws {
    let one = Stage()
    _ = await one.say("remind me to buy milk")
    let file = one.folder.appending(path: "history.json"), bad = one.folder.appending(path: "history.json.bad"), half = Data(#"[{"said":"#.utf8)
    try half.write(to: file)
    func open() -> Phone { Phone(hands: one.hands, ears: one.ears, mouth: one.mouth, waker: one.waker, store: PhoneStore(one.folder), vault: .empty) }
    let new = open()
    #expect(new.turns.map(\.answer) == ["I couldn't read your history, so I started again. The old file is kept as history.json.bad"])
    new.say("set a timer for ten minutes")
    await one.until { !new.isBusy }
    #expect(try Data(contentsOf: bad) == half)
    let third = open()
    #expect(third.turns.isEmpty && third.history.map(\.said) == ["set a timer for ten minutes"])
    // What you delete is gone from the disk.
    third.forgetHistory()
    #expect(try FileManager.default.contentsOfDirectory(atPath: one.folder.path).filter { $0.hasPrefix("history") }.isEmpty)
}

@Test @MainActor func withItsSwitchOffNobodyStartsItFromOutside() async {
    let one = Stage()
    one.hands.isInFront = false
    one.phone.settings.welcomed = true
    one.ears.says = ["what's 5 plus 5"]
    #expect(await one.phone.calledFromOutside(stays: 0.2) == false)
    #expect(one.ears.listened == 0 && one.phone.star == .hidden && one.phone.lastWake == nil && one.phone.glance == nil)
    // On, but you didn't allow the microphone.
    one.phone.settings.heyFriday = true
    one.ears.isRefused = true
    #expect(await one.phone.calledFromOutside(stays: 0.2) == false && one.ears.listened == 0 && one.phone.turns.isEmpty)
    one.ears.isRefused = false
    #expect(await one.phone.calledFromOutside(stays: 0.2) == false && one.phone.turns.last?.answer == "That's 10")
}

@Test @MainActor func theStarStaysUntilTheCallIsReallyOver() async {
    let one = Stage()
    one.hands.isInFront = false
    (one.phone.settings.welcomed, one.phone.settings.heyFriday) = (true, true)
    #expect(one.phone.glance == nil)
    one.phone.holdStar()
    _ = await one.phone.calledFromOutside(stays: 0.2)
    #expect(!one.phone.isCalled && one.phone.glance != nil, "iOS looks for it now")
    one.phone.letGoOfStar(after: 0.05)
    await one.until { one.phone.glance == nil }
}

@Test @MainActor func itRemembersTheAppYouWereIn() async {
    let one = Stage()
    _ = await one.say("search for lassi")
    #expect(one.hands.opened.last?.contains("zepto") == false)
    _ = await one.say("open Zepto")
    _ = await one.say("search for lassi")
    #expect(one.hands.opened.last == "https://www.zepto.com/search?query=lassi")
    // Friday was closed in between.
    let new = Phone(hands: one.hands, ears: one.ears, mouth: one.mouth, store: PhoneStore(one.folder), vault: .empty)
    new.say("now search for oat milk")
    await one.until { !new.isBusy }
    #expect(one.hands.opened.last == "https://www.zepto.com/search?query=oat%20milk")
    // What is clear by itself stays what it is, and another app takes over.
    _ = await one.say("search for cats on YouTube")
    #expect(one.hands.opened.last?.contains("youtube") == true)
    _ = await one.say("search for dogs")
    #expect(one.hands.opened.last?.contains("youtube") == true)
    _ = await one.say("open WhatsApp")
    _ = await one.say("search for dogs")
    #expect(one.hands.opened.last?.contains("youtube") == false)
    _ = await one.say("open Zepto")
    one.phone.clear()
    _ = await one.say("search for dogs")
    #expect(one.hands.opened.last?.contains("zepto") == false)
}

@Test @MainActor func itRemembersTheTalkAfterItWasClosed() async {
    let brain = PlanBrain([#"{"do":[],"say":"Lassi is a drink of yoghurt."}"#, #"{"do":[],"say":"From Punjab."}"#, #"{"do":[],"say":"Hm?"}"#])
    let one = Stage(plans: brain)
    _ = await one.say("what is lassi")
    let new = Phone(hands: one.hands, ears: one.ears, mouth: one.mouth, store: PhoneStore(one.folder), vault: .empty) { @Sendable _ in brain }
    new.say("where does it come from")
    await one.until { !new.isBusy }
    #expect(brain.asked[1].contains("what is lassi") && brain.asked[1].contains("a drink of yoghurt"))
    new.clear()
    new.say("and who drinks it")
    await one.until { !new.isBusy }
    #expect(!brain.asked[2].contains("lassi"), "a new talk begins from nothing")
}

@Test @MainActor func calledByMistakeItDoesntListen() async {
    let one = Stage()
    (one.phone.settings.welcomed, one.phone.settings.heyFriday, one.phone.settings.heyFridayAway, one.hands.isInFront) = (true, true, true, false)
    one.phone.updateWaking()
    await one.until { one.phone.waking == .on && one.waker.room != nil }
    one.ears.says = ["what's 5 plus 5"]
    // Its own ears heard what that was.
    let began = Date.now
    let call = Task { await one.phone.calledFromOutside(stays: 0.2) }
    await one.until { one.phone.isCalled }
    one.waker.room?.yield(Overheard("we could fly today", sound: [], since: began))
    #expect(await call.value == false && one.ears.listened == 0 && one.phone.turns.isEmpty && one.phone.star == .hidden)
    // The name came late in a long sentence: no mistake.
    let next = Date.now, second = Task { await one.phone.calledFromOutside(stays: 0.2) }
    await one.until { one.phone.isCalled }
    one.waker.room?.yield(Overheard("and then we went home and had dinner hey Friday", sound: [], since: next))
    #expect(await second.value == false && one.ears.listened == 1 && one.phone.turns.last?.answer == "That's 10")
}

@Test @MainActor func calledByTheIPhoneItFollowsOnlyYou() async throws {
    let one = Stage()
    (one.phone.settings.welcomed, one.phone.settings.heyFriday) = (true, true)
    await one.until { one.phone.waking == .on }
    let lesson = Task { try await one.phone.learnMyVoice() }
    for line in Phone.lines { await one.until { one.phone.lesson?.line == line }; try await Task.sleep(for: .milliseconds(20)); one.waker.hears(line) }
    try await lesson.value
    // Friday was closed: only the iPhone listens.
    one.hands.isInFront = false
    one.phone.updateWaking()
    one.waker.isMine = false
    one.ears.says = ["what's 5 plus 5"]
    #expect(await one.phone.calledFromOutside(stays: 0.2) == false)
    #expect(one.phone.turns.isEmpty && one.mouth.said.isEmpty && one.phone.star == .hidden && one.phone.turnedAway != nil)
    one.waker.isMine = true
    one.ears.says = ["what's 5 plus 5"]
    #expect(await one.phone.calledFromOutside(stays: 0.2) == false && one.phone.turns.last?.answer == "That's 10")
}

// MARK: A voice on the Mac

/// A Mac with a voice of its own.
@MainActor private final class SpeakingMac {
    let host: LinkHost
    private(set) var asked: [String] = [], hushed: [Int] = []
    enum Way { case well, silent, never, halfway }
    init(_ pairing: Pairing, _ way: Way, voices: [MacVoice] = [MacVoice(id: "ava", name: "Ava", about: "Woman")]) async throws {
        let (open, opened) = AsyncStream.makeStream(of: Bool.self), (heard, feed) = AsyncStream.makeStream(of: ToMac.self)
        host = try LinkHost(pairing, isOpen: { opened.yield($0) }) { line in
            Task {
                for await one in line.incoming {
                    feed.yield(one)
                    switch one {
                    case .hello(_, _, let plays): line.send(.hello(version: 2, mac: "Mac", brain: "Claude")); if plays == true { line.send(.voices(voices)) }
                    case .say(let id, let words, _, _) where !words.isEmpty:
                        if way == .silent { line.send(.said(id: id, went: false)) }
                        guard way == .well || way == .halfway else { break }
                        line.send(.sound(id: id - 1, SmallSound.pack([0.1]), rate: 24000))
                        for _ in 0..<3 { line.send(.sound(id: id, SmallSound.pack([0.1, 0.2]), rate: 24000)) }
                        line.send(.said(id: id, went: way == .well))
                    default: break
                    }
                }
            }
        }
        for await isOpen in open where isOpen { break }
        Task { for await one in heard { switch one { case .say(_, let words, let voice, _): asked.append("\(voice): \(words)"); case .hush(let id): hushed.append(id); default: break } } }
    }
}

@MainActor private func withRu(_ way: SpeakingMac.Way, _ then: (Stage, SpeakingMac) async -> Void) async throws {
    let pairing = Pairing(mac: "Mac"), mac = try await SpeakingMac(pairing, way)
    defer { mac.host.close() }
    let one = Stage()
    (one.phone.macPort, one.phone.macPatience, one.phone.settings.alwaysSpeaks, one.phone.settings.voice) = (mac.host.port, 0.3, true, "kokoro:af_nicole")
    try one.phone.pair(pairing.code)
    await one.until { one.phone.macVoices.map(\.name) == ["Ava"] }
    one.phone.pick(voice: "ru:ava")
    #expect(one.phone.settings.macVoice == "ava" && one.phone.settings.spareVoice == "kokoro:af_nicole")
    await one.until { !one.phone.isSpeaking && mac.asked.contains("ava: Hi, I'm Friday. This is how I sound.") }
    await then(one, mac)
}

@Test(.timeLimit(.minutes(1))) @MainActor func theMacSpeaksForTheIPhone() async throws {
    try await withRu(.well) { one, mac in
        #expect(one.mouth.said.isEmpty && one.mouth.played == [6] && one.phone.macVoiceTrouble == nil, "only what belongs to it")
        _ = await one.say("what's 5 plus 5")
        await one.until { one.mouth.played == [6, 6] && !one.phone.isSpeaking }
        #expect(mac.asked.last == "ava: That's 10" && one.mouth.said.isEmpty)
        // It is still there after Friday was closed, and gone with the Mac.
        #expect(PhoneStore(one.folder).read([MacVoice].self, "voices.json")?.first?.id == "ava")
        one.phone.forgetMac()
        #expect(one.phone.macVoices.isEmpty && one.phone.settings.voice == "kokoro:af_nicole")
    }
}

@Test(.timeLimit(.minutes(1)), arguments: [true, false]) @MainActor func ifTheMacCantYourOtherVoiceSpeaks(_ saysSo: Bool) async throws {
    try await withRu(saysSo ? .silent : .never) { one, mac in
        #expect(one.mouth.said == ["Hi, I'm Friday. This is how I sound."] && one.mouth.voice == "kokoro:af_nicole" && one.phone.macVoiceTrouble != nil)
        // Nobody waits for it any more, and the Mac is told. That takes its time on the way.
        await one.until { saysSo || mac.hushed.count == 1 }
        // Without the Mac nobody waits at all.
        mac.host.close()
        one.phone.hangUp()
    }
}

@Test(.timeLimit(.minutes(1))) @MainActor func whatBeganIsntSaidTwice() async throws {
    try await withRu(.halfway) { one, _ in #expect(one.mouth.played == [6] && one.mouth.said.isEmpty) }
}

/// The cart and the memory for apps, together.
@Test @MainActor func afterTheCartItStillKnowsWhereYouAre() async {
    let one = Stage()
    _ = await one.say("open Zepto")
    // Nothing is connected here, so "add" asks about that, and "search" just looks.
    _ = await one.say("search for lassi")
    #expect(one.hands.opened.last == "https://www.zepto.com/search?query=lassi")
    #expect(Order.atZepto("search for lassi", isJust: true) == nil, "that is no wish for the cart")
    #expect(Order.atZepto("add bread too", isJust: true) == .buy("bread", count: 1) && Order.atZepto("go to pay", isJust: true) == .basket(.pay))
}

// MARK: What went wrong on 1 January 2027

/// The ears wrote "car", an AI was asked, and Friday filled a cart that the Zepto app never shows.
@Test @MainActor func zeptoWishesGoToTheAppWithTheCartYouSee() async {
    let one = Stage()
    // Connected or not makes no difference.
    one.connectZepto()
    one.phone.settings.fillsOwnCart = false
    #expect(await one.say("Open Zepto search monster pipeline Punch and add that to my car")?.answer == "Here is monster pipeline Punch in Zepto. You tap Add, and you pay there.")
    #expect(one.hands.opened == ["https://www.zepto.com/search?query=monster%20pipeline%20Punch"])
    // Several things: one page after the other, and no other page of Zepto on top of it.
    #expect(await one.say("add milk to my Zepto cart and proceed to pay")?.answer == "Here is milk in Zepto. You tap Add, and you pay there." && one.hands.opened.count == 2)
    // It can't see that cart, so it doesn't claim anything about it.
    #expect(await one.say("pay for my Zepto order")?.answer == "Here is the Zepto app. Your cart is in there, and paying is yours to do." && one.hands.opened.last == "https://www.zepto.com/")
    #expect(one.zepto.cart.isEmpty && one.placed.isEmpty && one.zepto.tools.isEmpty && one.phone.spending.isEmpty && one.phone.agreeing == nil)
}

@Test @MainActor func aPlanForZeptoGoesToTheAppToo() async {
    let brain = PlanBrain([#"{"do":[{"act":"cart","in":"Zepto","what":"milk","count":1},{"act":"pay","in":"Zepto"}],"say":"","ask":""}"#]), one = Stage(plans: brain)
    #expect(await one.say("we ran out of milk, sort it out")?.answer == "Here is milk in Zepto. You tap Add, and you pay there." && one.hands.opened == ["https://www.zepto.com/search?query=milk"])
}

@Test @MainActor func aTapBesideThePillStopsItRightThere() async {
    let one = Stage()
    // Nothing goes on, so nothing happens.
    one.phone.tapAway()
    #expect(one.phone.turns.isEmpty)
    // It listens.
    one.ears.waits = true
    one.phone.listen()
    #expect(one.phone.isListening && one.phone.isTalking)
    one.phone.tapAway()
    #expect(!one.phone.isListening && one.phone.star == .hidden)
    // It speaks, and would listen again after that.
    one.mouth.isSlow = true
    one.phone.settings.goesOn = true
    let listened = one.ears.listened
    one.phone.say("what time is it", bySpeech: true)
    await one.until { one.phone.isSpeaking }
    one.phone.tapAway()
    #expect(one.mouth.isHushed && one.phone.star == .hidden && one.phone.turns.last?.ending == .answered, "the answer stays there to read")
    try? await Task.sleep(for: .milliseconds(200))
    #expect(!one.phone.isTalking && one.ears.listened == listened)
    // It asks something.
    one.phone.say("wake me up", bySpeech: true)
    await one.until { one.phone.missing != nil }
    one.phone.tapAway()
    try? await Task.sleep(for: .milliseconds(200))
    #expect(one.phone.missing == nil && one.hands.did.isEmpty && !one.phone.isTalking && one.ears.listened == listened)
}
