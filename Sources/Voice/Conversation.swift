#if os(macOS)
import Foundation
import FridayCore

/// Friday's ears and mouth together. It never listens while it speaks, so it can't hear itself.
@MainActor
public final class Conversation {
    // What you set.
    public var ears: any Ears = ParakeetEars()
    public var mouth: any Mouth = MacMouth.shared
    /// A voice service. If it fails, `mouth` speaks.
    public var service: ((_ text: String, _ voice: String, _ speed: Double) async throws -> Data)?
    /// The voice of `mouth` when the service fails.
    public var spare = "af_heart"
    public var voice = "af_heart"
    public var speed = 1.0
    public var microphone: String? { didSet { if microphone != oldValue { reopen() } } }
    /// Listens for "hey Friday".
    public var isAwake = false { didSet { if isAwake != oldValue { update() } } }
    /// Your voice, if only yours counts.
    public var mine: [Float]?
    /// The next sentence is for Friday without its name, so the star moves with your voice.
    public var expects = false { didSet { if oldValue, !expects { level(0) } } }

    // What happens.
    /// "Hey Friday" and what came after it, or what you said while you held the key.
    public var asked: (Spoken) -> Void = { _ in }
    /// It heard its name, or the key went down.
    public var began: () -> Void = {}
    /// Nothing useful came.
    public var nothing: () -> Void = {}
    public var level: (Double) -> Void = { _ in }
    public var trouble: (String) -> Void = { _ in }
    /// What a sentence without the name means right now.
    public enum Overheard {
        case nothing
        /// Anybody's "stop" counts.
        case handled
        /// It is for Friday, if it is your voice.
        case yours(() -> Void)
    }
    /// Hears sentences without the name, and when each began.
    public var overheard: (String, Date) -> Overheard = { _, _ in .nothing }

    private let room: Microphone
    private let listener = Listener()
    private let print = VoicePrint()
    private let speaker: Loudspeaker
    private let backup = MacMouth.shared
    private var held: [Float]?
    /// Somebody waits for the next sentence, whatever it is.
    private var waiting: (id: Int, go: CheckedContinuation<[Float]?, Never>)?
    private var lastWait = 0
    /// How many seconds of sound it listened to in this wait, and when that was last. Without sound there is no silence, only no microphone.
    var listened = (seconds: 0.0, at: Date.distantPast)
    /// Something was missed in this wait: the microphone went away, or nothing came from it.
    private var missed = false
    /// Nobody said anything in this wait, and it listened until the end. A wait that the key ended, or without a microphone, is no silence.
    private var wasSilent = false
    /// It works out what you said, and stays open for a "stop" right behind it. That sentence waits here.
    private(set) var stays = false
    private var lingering: Task<Void, Never>?
    var behind: [Float]?
    public private(set) var isSpeaking = false
    /// Which `say` is the newest.
    private var saying = 0
    private var deafUntil = Date.distantPast
    private var pieces: AsyncStream<[Float]>.Continuation?
    private var work: Task<Void, Never>?

    /// `volume` 0: only to try it out.
    public init(volume: Float = 1, room: Microphone = Microphone()) { (speaker, self.room) = (Loudspeaker(volume: volume), room) }

    /// You will want an answer soon.
    public func warmUp() { Task { [mouth, ears] in
        async let a: Void? = try? await mouth.load { _ in }
        async let b: Void? = try? await ears.load { _ in }
        _ = await (a, b)
    } }

    // MARK: The key

    public func hold() {
        guard held == nil else { return }
        warmUp()
        hush()
        held = []
        update()
        guard room.isOpen else { held = nil; return }
        began()
    }

    public func release() {
        guard let sound = held else { return }
        held = nil
        // A tap is not a sentence.
        guard sound.count > 16000 * 3 / 10 else { update(); return nothing() }
        lingering?.cancel()
        stays = true
        Task {
            defer { linger() }
            let words = await understand(sound)
            guard !words.isEmpty else { return nothing() }
            asked(Spoken(WakeWord.request(in: words).flatMap { $0.isEmpty ? nil : $0 } ?? words, isYours: await isMine(sound)))
        }
    }

    /// The key wasn't meant for Friday. What it heard is thrown away.
    public func dropHold() {
        guard held != nil else { return }
        held = nil
        update()
        nothing()
    }

    // MARK: The next sentence

    /// Waits for one sentence. `nil`: nobody said anything in time.
    public func listen(for seconds: Double) async -> String? {
        await sound(for: seconds).asyncMap(understand).flatMap { $0.isEmpty ? nil : $0 }
    }

    /// The answer to a question, and whether it was your voice. Without words if it couldn't be understood. `nil`: nobody said anything in time.
    public func answer(for seconds: Double) async -> Spoken? {
        lingering?.cancel()
        stays = true
        defer { linger() }
        guard let sound = await sound(for: seconds) else { return wasSilent ? nil : Spoken("", isYours: false) }
        let words = await understand(sound)
        return words.isEmpty ? Spoken("", isYours: false) : Spoken(words, isYours: await isMine(sound))
    }

    /// The next wait begins in a moment, or there is none.
    private func linger() {
        lingering?.cancel()
        lingering = Task {
            // Not every wait ends this by itself, so it goes on until nobody waits. Else the microphone would stay open for good.
            repeat { try? await Task.sleep(for: .seconds(0.5)) } while !Task.isCancelled && waiting != nil
            guard !Task.isCancelled else { return }
            let sound = behind
            (stays, behind) = (false, nil)
            update()
            if let sound, isAwake { await wake(sound, since: hearingSince) }
        }
    }

    /// Everybody counts as you while it follows any voice.
    private func isMine(_ sound: [Float]) async -> Bool {
        guard let mine else { return true }
        guard let voice = try? await print.numbers(of: sound) else { return false }
        return VoicePrint.likeness(voice, mine) >= VoicePrint.same(answer: sound)
    }

    /// Stops waiting for a sentence.
    public func stopListening() { finishWait(nil) }

    /// The next sentence as sound, for learning your voice.
    public func sound(for seconds: Double) async -> [Float]? {
        finishWait(nil)
        (missed, wasSilent, listened.seconds) = (false, false, 0)
        guard room.mayOpen else { return nil }
        if let sound = behind { behind = nil; return sound }
        lastWait += 1
        let id = lastWait
        let limit = Task {
            try? await Task.sleep(for: .seconds(seconds))
            // Some microphones start late, and what was said before isn't heard. So the time counts only while it listens.
            let latest = Date.now.addingTimeInterval(3)
            while !Task.isCancelled, self.listened.seconds < seconds - 0.2, .now < latest { try? await Task.sleep(for: .milliseconds(100)) }
            // Whoever is still talking may finish, as long as the microphone is there.
            while !Task.isCancelled, self.isHearing, self.listened.at.timeIntervalSinceNow > -1.5 { try? await Task.sleep(for: .milliseconds(200)) }
            guard !Task.isCancelled, self.waiting?.id == id else { return }
            self.wasSilent = !self.missed && !self.isHearing && self.listened.seconds >= seconds - 0.2
            self.finishWait(nil)
        }
        defer { limit.cancel() }
        return await withCheckedContinuation { go in
            waiting = (id, go)
            update()
            if !room.isOpen { finishWait(nil) }
        }
    }

    var isHearing = false
    var hearingSince = Date.distantPast
    /// A sentence has ended, and it is still being turned into words.
    var isUnderstanding = false

    /// Waits until then, and longer for whoever began to talk in time: until the sentence is over and understood.
    public func quiet(until end: Date) async {
        try? await Task.sleep(for: .seconds(max(0, end.timeIntervalSinceNow)))
        // A microphone that went away ends no sentence, so this one isn't waited for.
        while !Task.isCancelled, hearingSince <= end, isUnderstanding || isHearing && listened.at.timeIntervalSinceNow > -1.5 { try? await Task.sleep(for: .milliseconds(100)) }
    }

    func finishWait(_ sound: [Float]?) {
        guard let one = waiting else { return }
        waiting = nil
        one.go.resume(returning: sound)
        update()
    }

    // MARK: Speaking

    public func say(_ text: String, as other: String? = nil) async {
        let text = Aloud.words(text)
        guard !text.isEmpty else { return }
        hush()
        isSpeaking = true
        saying += 1
        let mine = saying
        // Something else may be said by now; that goes on.
        var goesOn: Bool { isSpeaking && saying == mine }
        defer {
            if saying == mine {
                isSpeaking = false
                // The room still echoes for a moment.
                deafUntil = .now.addingTimeInterval(0.35)
            }
        }
        let voice = other ?? voice
        if let service {
            do {
                let file = try await service(text, voice, speed)
                guard goesOn else { return }
                return try await speaker.play(file)
            } catch { trouble("\(error). I used the voice on this Mac") }
        }
        let mouth = mouth, isWarm = await mouth.isWarm
        // You asked to hear this voice, so that one waits.
        if !isWarm, other == nil { Task { try? await mouth.load { _ in } } }
        let speaks = isWarm || other != nil ? mouth : backup, named = service == nil ? voice : spare
        do {
            let sound: Sound
            do {
                guard goesOn else { return }
                if let pieces = speaks.pieces(text, voice: named, speed: speed) { return try await speaker.play(pieces) }
                sound = try await speaks.say(text, voice: named, speed: speed)
            } catch {
                guard goesOn else { return }
                trouble("That voice didn't work, so I used the Mac's. \(error)")
                sound = try await backup.say(text, voice: "", speed: speed)
            }
            guard goesOn else { return }
            try await speaker.play(sound.samples, rate: sound.rate)
        } catch { trouble("\(error)") }
    }

    /// Stops talking at once.
    public func hush() {
        isSpeaking = false
        speaker.stop()
    }

    // MARK: Your voice

    public func learnVoice(_ sentences: [[Float]]) async throws -> [Float] { try await print.learn(sentences) }

    // MARK: Inside

    /// The microphone is open only while there is a reason.
    private func update() {
        let needed = isAwake || held != nil || waiting != nil || stays
        guard needed != room.isOpen else { return }
        if !needed {
            room.close()
            work?.cancel()
            work = nil
            pieces = nil
            isHearing = false
            level(0)
            return
        }
        let (stream, pieces) = AsyncStream.makeStream(of: [Float].self, bufferingPolicy: .bufferingNewest(200))
        self.pieces = pieces
        do {
            try room.open(microphone, lost: { [weak self] in Task { @MainActor in self?.reopen() } }) { pieces.yield($0) }
        } catch {
            isAwake = false
            return trouble("\(error)")
        }
        work = Task { [weak self, listener] in
            await listener.reset()
            for await samples in stream { await self?.hear(samples) }
        }
    }

    /// Another microphone, or the old one went away.
    func reopen() {
        (missed, isHearing) = (true, false)
        guard room.isOpen else { return }
        room.close()
        work?.cancel()
        update()
    }

    private func hear(_ samples: [Float]) async {
        guard !isSpeaking, Date.now > deafUntil else { isHearing = false; return await listener.reset() }
        if held != nil {
            if held!.count < 60 * 16000 { held! += samples }
            level(loudness(samples))
            // What began before the key went down is no sentence of its own.
            isHearing = false
            return await listener.reset()
        }
        if waiting != nil || expects { level(loudness(samples)) }
        do {
            let all = try await listener.add(samples)
            listened = (listened.seconds + Double(samples.count) / 16000, .now)
            for heard in all {
                switch heard {
                case .began: (isHearing, hearingSince) = (true, .now)
                case .sentence(let sound):
                    isHearing = false
                    if waiting != nil { finishWait(sound) } else if stays { behind = sound } else if isAwake {
                        isUnderstanding = true
                        defer { isUnderstanding = false }
                        await wake(sound, since: hearingSince)
                    }
                }
            }
        } catch {
            (isAwake, missed) = (false, true)
            trouble("\(error)")
        }
    }

    private func wake(_ sound: [Float], since: Date) async {
        let words = await understand(sound, quietly: true)
        guard isAwake else { return }
        let meant = overheard(words, since), request = WakeWord.request(in: words)
        if case .handled = meant { return }
        if case .nothing = meant, request == nil {
            // A sentence that isn't for Friday is forgotten here.
            return
        }
        if let mine {
            guard let voice = try? await print.numbers(of: sound), VoicePrint.likeness(voice, mine) >= VoicePrint.same else { return }
        }
        if case .yours(let go) = meant { return go() }
        guard let request else { return }
        began()
        if !request.isEmpty { return asked(Spoken(request)) }
        // Only called: the request comes next. This loop must keep hearing, so somebody else waits.
        Task { if let one = await answer(for: 7), !one.words.isEmpty { asked(one) } else { nothing() } }
    }

    private func understand(_ sound: [Float]) async -> String { await understand(sound, quietly: false) }

    private func understand(_ sound: [Float], quietly: Bool) async -> String {
        do { return try await ears.words(in: sound) } catch {
            if !quietly { trouble("\(error)") }
            return ""
        }
    }
}

extension Optional where Wrapped: Sendable {
    fileprivate func asyncMap<T>(_ change: (Wrapped) async -> T) async -> T? {
        guard let value = self else { return nil }
        return await change(value)
    }
}
#endif
