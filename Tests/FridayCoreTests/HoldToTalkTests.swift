import Testing

@testable import FridayCore

@Test func holdingTheKeyTalks() {
    var key = HoldToTalk()
    #expect(key.down() == .wait)
    #expect(key.down() == nil, "a key that repeats is one press")
    #expect(key.ripe() == .begin)
    #expect(key.up(at: 2) == .finish)
}

@Test func aShortTapDoesNothingAndTwoLock() {
    var key = HoldToTalk()
    _ = key.down()
    #expect(key.up(at: 0.1) == nil)
    #expect(key.ripe() == nil)
    _ = key.down()
    #expect(key.up(at: 0.35) == .begin)
    #expect(key.isLocked)
    #expect(key.otherKey() == nil, "typing goes on while it listens")
    #expect(key.down() == .finish)
    #expect(key.up(at: 5) == nil)
    // Slow taps, and taps when it is off.
    _ = key.down(); _ = key.up(at: 10); _ = key.down()
    #expect(key.up(at: 11) == nil)
    key.locksOnDoubleTap = false
    _ = key.down(); _ = key.up(at: 20); _ = key.down()
    #expect(key.up(at: 20.2) == nil)
}

@Test func aShortcutOfAnotherAppIsNotTalk() {
    var key = HoldToTalk()
    _ = key.down()
    #expect(key.otherKey() == nil)
    #expect(key.ripe() == nil)
    #expect(key.up(at: 1) == nil)
    _ = key.down(); _ = key.ripe()
    #expect(key.otherKey() == .drop)
    #expect(key.up(at: 3) == nil)
    // Esc ends a locked talk. So does a click somewhere else, but never while your finger is on the key.
    _ = key.down()
    #expect(key.isHeld)
    _ = key.up(at: 5); _ = key.down(); _ = key.up(at: 5.2)
    #expect(!key.isHeld && key.isLocked)
    #expect(key.otherKey(isEsc: true) == .drop)
    #expect(!key.isLocked)
}
