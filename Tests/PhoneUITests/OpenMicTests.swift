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
    room.mic.over(isAll: true)
    room.makes(4...5)
    // Saying it twice changes nothing.
    room.mic.over(isAll: false)
    room.makes(6...6)
    try room.mic.open(.fromBehind, next.take)
    room.makes(7...8)
    #expect(first.got == ["1", "2", "3"] && next.got == ["4b", "5b", "6b", "7", "8"] && room.opened == 1)
    // And then it closes with the sentence.
    room.mic.over(isAll: false)
    #expect(!room.isOpen)
}

/// "Stop" just before the end isn't a word yet. "Send it" is one for longer than that, so it doesn't come again.
@Test @MainActor func theLastOfTheSentenceIsHeardAgain() throws {
    let room = Room(), next = Taker()
    try room.mic.open(.andBehind, Taker().take)
    room.makes(1...20)
    room.mic.over(isAll: false)
    room.makes(21...21)
    try room.mic.open(.fromBehind, next.take)
    #expect((9...10).contains(next.got.count) && next.got.last == "21b" && next.got.allSatisfy { $0.hasSuffix("b") })
}

@Test @MainActor func afterAnyOtherSentenceItClosesAtOnce() throws {
    let room = Room(), one = Taker()
    try room.mic.open(.sentence, one.take)
    let late = room.tap
    room.mic.over(isAll: false)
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
    room.mic.over(isAll: true)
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
    room.mic.over(isAll: true)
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
    room.mic.over(isAll: true)
    try room.mic.open(.fromBehind, Taker().take)
    try await Task.sleep(for: .milliseconds(200))
    #expect(room.isOpen)
}

/// Headphones come or go, and for a moment there is no sound.
@Test(.timeLimit(.minutes(1))) @MainActor func aHoleIsNoticedAcrossTheSentences() async throws {
    let room = Room(), next = Taker()
    try room.mic.open(.andBehind, Taker().take)
    room.makes(1...1)
    room.mic.over(isAll: true)
    try room.mic.open(.fromBehind, next.take)
    try await Task.sleep(for: .milliseconds(600))
    room.makes(2...3)
    #expect(next.got == ["2!", "3"])
}

@Test @MainActor func aMicrophoneThatDoesntStartKeepsNothing() throws {
    let room = Room(), one = Taker()
    room.isBroken = true
    #expect(throws: PhoneTrouble.self) { try room.mic.open(.andBehind, one.take) }
    room.mic.over(isAll: true)
    room.isBroken = false
    try room.mic.open(.fromBehind, one.take)
    room.makes(1...1)
    #expect(one.got == ["1"])
}
