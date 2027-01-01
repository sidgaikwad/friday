/// Where a request came from. It decides whether what you told Friday may be used.
public struct Origin: Equatable, Sendable {
    /// False if it was said in another voice than yours.
    public var isYours: Bool
    /// A live talk wrote it down, and the company of that talk hears how it ended.
    public var isLive: Bool
    public var isForPhone = false

    public init(isYours: Bool = true, isLive: Bool = false) { (self.isYours, self.isLive) = (isYours, isLive) }

    /// Only you, here at this Mac, and never words that a company wrote down.
    public func memory(isOn: Bool) -> Engine.Memory {
        if isLive { return .closed("Tell me that again when we don't talk live, so that it stays on your Mac") }
        if isForPhone { return .closed("I only do that on your Mac. Tell me there") }
        guard isYours else { return .closed("I only do that for your voice, and I'm not sure that was you") }
        return isOn ? .on : .off
    }

    /// You corrected it: the answer goes where the first one would have gone, and the old words may go along.
    public func corrected(isYours new: Bool) -> Origin {
        var next = self
        next.isYours = isYours && new
        return next
    }
}
