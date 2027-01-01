/// Decides from one key going down and up when Friday should listen.
/// Hold it to talk. Two quick taps keep it listening until the next press. A short tap alone does nothing.
public struct HoldToTalk: Sendable {
    public enum Act: Equatable, Sendable {
        /// Call `ripe` after `ignoreBelow` seconds.
        case wait
        case begin
        case finish
        /// It wasn't meant for Friday, such as ⌘C.
        case drop
    }

    /// A shorter press is ignored.
    public var ignoreBelow: Double
    public var locksOnDoubleTap: Bool
    static let tapGap = 0.4

    private var isDown = false, isSpoiled = false, isOn = false, swallowsUp = false
    public private(set) var isLocked = false
    /// Your finger is on it.
    public var isHeld: Bool { isDown }
    private var lastTap: Double?

    public init(ignoreBelow: Double = 0.2, locksOnDoubleTap: Bool = true) { (self.ignoreBelow, self.locksOnDoubleTap) = (ignoreBelow, locksOnDoubleTap) }

    public mutating func down() -> Act? {
        if isLocked {
            (isLocked, swallowsUp) = (false, true)
            return .finish
        }
        guard !isDown else { return nil }
        (isDown, isSpoiled) = (true, false)
        return .wait
    }

    /// The key has been down long enough, if it still is.
    public mutating func ripe() -> Act? {
        guard isDown, !isSpoiled, !isOn else { return nil }
        isOn = true
        return .begin
    }

    public mutating func up(at time: Double) -> Act? {
        if swallowsUp { swallowsUp = false; return nil }
        guard isDown else { return nil }
        isDown = false
        if isOn { isOn = false; return .finish }
        guard !isSpoiled else { return nil }
        if locksOnDoubleTap, let lastTap, time - lastTap <= Self.tapGap {
            self.lastTap = nil
            isLocked = true
            return .begin
        }
        lastTap = time
        return nil
    }

    /// Another key was pressed too, so this was a shortcut of some app.
    public mutating func otherKey(isEsc: Bool = false) -> Act? {
        lastTap = nil
        if isLocked {
            guard isEsc else { return nil }
            isLocked = false
            return .drop
        }
        guard isDown else { return nil }
        isSpoiled = true
        guard isOn else { return nil }
        isOn = false
        return .drop
    }
}
