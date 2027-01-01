import AVFoundation
import Synchronization
import Testing
import PhoneKit
@testable import PhoneUI

/// A made-up microphone: it is open while somebody takes its sound. Each piece of sound is a tenth of a second with one number in it.
@MainActor private final class Room {
    private var hear: PhoneMic.Hear?
    private(set) var opened = 0
    var isBroken = false
    var isOpen: Bool { hear != nil }
    private(set) lazy var mic = OpenMic(start: { [unowned self] in if isBroken { throw PhoneTrouble("") }; opened += 1; hear = $0 }, end: { [unowned self] in hear = nil })
    private let sound = AVAudioPCMBuffer(pcmFormat: AVAudioFormat(standardFormatWithSampleRate: 16000, channels: 1)!, frameCapacity: 1600)!

    /// Always in the same place, as the real one may do it. `late`: on its way already when the microphone closed.
    func makes(_ numbers: ClosedRange<Int>, late: PhoneMic.Hear? = nil) {
        for one in numbers {
            sound.frameLength = 1600
            for place in 0..<1600 { sound.floatChannelData![0][place] = Float(one) }
            (late ?? hear)?(sound)
        }
    }
    var tap: PhoneMic.Hear? { hear }
}

/// Whoever turns sound into words. "b" is from before, "!" is behind a hole.
private final class Taker: Sendable {
    private let all = Mutex<[String]>([])
    var got: [String] { all.withLock { $0 } }
    var take: OpenMic.Take { { [self] sound, isBefore, isMissed in let one = "\(Int(sound.floatChannelData![0][1599]))\(isBefore ? "b" : "")\(isMissed ? "!" : "")"; all.withLock { $0.append(one) } } }
}

@Test @MainActor func nothingIsLostBehindAYes() throws {
    let room = Room(), first = Taker(), next = Taker()
    try room.mic.open(.andBehind, first.take)
    room.makes(1...3)
    // After a tap it is over twice.
    room.mic.over(.tapped)
    room.makes(4...5)
    room.mic.over(.all)
    room.makes(6...6)
    try room.mic.open(.fromBehind, next.take)
    room.makes(7...8)
    #expect(first.got == ["1", "2", "3"] && next.got == ["4b", "5b", "6b", "7", "8"] && room.opened == 1)
    // And then it closes with the sentence.
    room.mic.over(.quiet)
    #expect(!room.isOpen)
}

/// "Stop" just before the end isn't a word yet. So all since the last words comes again, also when the app stood still for a while.
@Test(arguments: [3, 30]) @MainActor func whatCameSinceTheLastWordsIsHeardAgain(pieces: Int) throws {
    let room = Room(), next = Taker()
    try room.mic.open(.andBehind, Taker().take)
    room.makes(1...45)
    room.mic.words(at: .now - .seconds(0.5))
    room.makes(51...50 + pieces)
    room.mic.over(.quiet)
    room.makes(91...91)
    try room.mic.open(.fromBehind, next.take)
    #expect(next.got == (51...50 + pieces).map { "\($0)b" } + ["91b"])
}

/// It keeps four seconds. More since the last words is a hole.
@Test @MainActor func whatItHasNoRoomForIsAHole() throws {
    let room = Room(), next = Taker()
    try room.mic.open(.andBehind, Taker().take)
    room.mic.words(at: .now - .seconds(0.5))
    room.makes(1...45)
    room.mic.over(.quiet)
    try room.mic.open(.fromBehind, next.take)
    #expect((39...40).contains(next.got.count) && next.got.first?.hasSuffix("b!") == true && next.got.dropFirst().allSatisfy { $0.hasSuffix("b") })
}

/// "Send it", and then no sound for a moment: a "stop" may have been in there. Long before the words it doesn't matter.
@Test(.timeLimit(.minutes(1)), arguments: [(0.0, .all, ["2!"]), (0, .quiet, ["1b!", "2"]), (1.2, .all, ["2"])] as [(Double, OpenMic.End, [String])]) @MainActor func aHoleBehindTheWordsIsNotForgotten(later: Double, end: OpenMic.End, got: [String]) async throws {
    let room = Room(), next = Taker()
    try room.mic.open(.andBehind, Taker().take)
    room.makes(0...0)
    let words = ContinuousClock.now
    try await Task.sleep(for: .milliseconds(600))
    room.makes(1...1)
    // Counted from the hole, because a slow Mac sleeps longer than asked.
    room.mic.words(at: later > 0 ? .now + .seconds(later) : words)
    room.mic.over(end)
    try room.mic.open(.fromBehind, next.take)
    room.makes(2...2)
    #expect(next.got == got)
}

/// It broke off, or nobody told how it ended behind a tap: there may have been more.
@Test(arguments: [([.lost], "1!"), ([.tapped, .lost], "1!"), ([.tapped, .quiet], "1!"), ([.tapped, .all], "1"), ([.tapped, .tapped, .all], "1"), ([.all], "1")] as [([OpenMic.End], String)]) @MainActor func anEndThatNobodyKnowsIsAHole(ends: [OpenMic.End], got: String) throws {
    let room = Room(), next = Taker()
    try room.mic.open(.andBehind, Taker().take)
    for end in ends { room.mic.over(end) }
    try room.mic.open(.fromBehind, next.take)
    room.makes(1...1)
    #expect(next.got == [got])
}

@Test func howTheSpeechToTextEnds() {
    #expect(OpenMic.End(isFinal: false, error: nil, knewWords: true) == nil && OpenMic.End(isFinal: true, error: nil, knewWords: true) == .all)
    #expect(OpenMic.End(isFinal: false, error: 1110, knewWords: false) == .all && OpenMic.End(isFinal: false, error: 1110, knewWords: true) == .lost && OpenMic.End(isFinal: true, error: 203, knewWords: false) == .lost)
}

@Test @MainActor func afterAnyOtherSentenceItClosesAtOnce() throws {
    let room = Room(), one = Taker()
    try room.mic.open(.sentence, one.take)
    let late = room.tap
    room.mic.over(.quiet)
    #expect(!room.isOpen)
    room.makes(1...2, late: late)
    try room.mic.open(.fromBehind, one.take)
    room.makes(3...3)
    #expect(one.got == ["3"])
}

@Test(.timeLimit(.minutes(1))) @MainActor func nobodyGoesOnSoItClosesByItself() async throws {
    let room = Room(), next = Taker()
    #expect(room.mic.most == 2)
    room.mic.most = 0.05
    try room.mic.open(.andBehind, Taker().take)
    room.mic.over(.all)
    room.makes(1...2)
    #expect(room.isOpen)
    for _ in 0..<400 where room.isOpen { try await Task.sleep(for: .milliseconds(10)) }
    #expect(!room.isOpen)
    // Too late: what was said is gone, and it says so. Once.
    try room.mic.open(.fromBehind, next.take)
    room.makes(3...4)
    #expect(next.got == ["3!", "4"])
}

/// Stopped, or it listens to another question: what waited is gone, and no hole.
@Test(arguments: [true, false]) @MainActor func whatWaitedIsForNobodyElse(isClosed: Bool) throws {
    let room = Room(), next = Taker()
    try room.mic.open(.andBehind, Taker().take)
    room.mic.over(.all)
    room.makes(1...2)
    if isClosed { room.mic.close(); #expect(!room.isOpen) }
    try room.mic.open(isClosed ? .fromBehind : .andBehind, next.take)
    room.makes(3...3)
    #expect(next.got == ["3"] && room.opened == 2)
    room.mic.close()
    #expect(!room.isOpen)
}

@Test(.timeLimit(.minutes(1))) @MainActor func theOlderLimitLeavesTheNextOneOpen() async throws {
    let room = Room()
    room.mic.most = 0.1
    try room.mic.open(.andBehind, Taker().take)
    room.mic.over(.all)
    try room.mic.open(.fromBehind, Taker().take)
    try await Task.sleep(for: .milliseconds(200))
    #expect(room.isOpen)
}

/// Headphones come or go, and for a moment there is no sound.
@Test(.timeLimit(.minutes(1))) @MainActor func aHoleIsNoticedAcrossTheSentences() async throws {
    let room = Room(), next = Taker()
    try room.mic.open(.andBehind, Taker().take)
    room.makes(1...1)
    room.mic.over(.all)
    try room.mic.open(.fromBehind, next.take)
    try await Task.sleep(for: .milliseconds(600))
    room.makes(2...3)
    #expect(next.got == ["2!", "3"])
}

@Test @MainActor func aMicrophoneThatDoesntStartKeepsNothing() throws {
    let room = Room(), one = Taker()
    room.isBroken = true
    #expect(throws: PhoneTrouble.self) { try room.mic.open(.andBehind, one.take) }
    room.mic.over(.all)
    room.isBroken = false
    try room.mic.open(.fromBehind, one.take)
    room.makes(1...1)
    #expect(one.got == ["1"])
}
