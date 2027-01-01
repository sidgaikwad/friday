import Foundation

/// Whether you want to hear something at the end, and not only that it was done. Plain code, from your own words alone.
public enum Asked: Equatable, Sendable {
    case no
    /// "Pick the cheapest": if it was found, you want to hear it. If it wasn't, that alone is nothing wrong.
    case hoped
    /// "What is ...", "tell me ...": without an answer it isn't done.
    case plainly

    public init(_ said: String) {
        // What is in quotes, or stands after "make a note:", is only passed on.
        let said = said.replacing("’", with: "'").replacing(/"[^"]*"|“[^”]*”/, with: "it")
        var found = Asked.no
        for sentence in said.split(separator: /[.!?;]+(?:\s+|$)|\n+/) {
            var isPassedOn = false
            for part in sentence.split(separator: /,\s+|\s+(?:and then|and also|and|then|also|but)\s+/.ignoresCase()) {
                let wish = Self.bare(String(part))
                if Self.asksOutright(wish) || !isPassedOn && Self.isQuestion(wish) {
                    self = .plainly
                    return
                }
                if Self.picks(wish) { found = .hoped }
                // "Tell Maya I'm late and what I want to eat": the second half is for Maya too.
                if wish.firstMatch(of: Self.passesOn) != nil { isPassedOn = true }
                if isPassedOn, wish.contains(":") { break }
            }
        }
        self = found
    }

    private static func bare(_ part: String) -> String {
        part.trimmingCharacters(in: .whitespaces).lowercased()
            .replacing(/^(?:(?:yeah|yes|yep|sure|ok|okay|hey|friday|please|so|well|um|uh|and|then|also|now|just|go ahead and|go and|let's|(?:can|could|would|will) you|i(?:'d| would) like you to|i (?:want|need) you to),? +)+/, with: "")
    }

    /// Any request to be told something, wherever it stands.
    private static func asksOutright(_ wish: String) -> Bool {
        // "Tell me when you're done" is about the end, not about an answer.
        if wish.firstMatch(of: /^(?:tell me|let me know) (?:when|once|if|as soon as) .*\b(?:done|finished|ready|over|through)$/) != nil { return false }
        return wish.firstMatch(of: /^(?:tell me|let me know|find out|figure out|work out|read me|read out|i (?:want|need) to know|i(?:'d| would) like to know|i wonder)\b/) != nil
            || wish.firstMatch(of: /^(?:check|see|look up|look|search|find|show me) (?:for |at )?(?:if|whether|what|what's|which|who|who's|whose|where|how|when|why)\b/) != nil
    }

    private static func isQuestion(_ wish: String) -> Bool {
        if wish.firstMatch(of: /^(?:how|what) about\b/) != nil { return false }
        if wish.firstMatch(of: /^(?:what|what's|whats|which|who|who's|whose|why|how|how's)\b/) != nil { return true }
        // "When I'm home, open Notes" asks nothing.
        if wish.firstMatch(of: /^(?:when|where)(?:'s| is| are| was| were| do| does| did| will| can| could| should| has| have)\b/) != nil { return true }
        // "Do it" is a wish, and so is "have it sent".
        return wish.firstMatch(of: /^(?:(?:is|are|was|were|am|does|did|has|will|should) \w|(?:do|have) (?:i|you|we|they|my|our)\b|(?:can|could|would) (?:i|we|it|my|our|the|this|that|there|he|she|they)\b)/) != nil
    }

    private static func picks(_ wish: String) -> Bool {
        wish.firstMatch(of: /^(?:find|select|choose|pick|get|compare|look for|give me)\b.*\b(?:cheapest|best|fastest|quickest|nearest|closest|shortest|longest|earliest|lowest|highest|biggest|smallest|most|least)\b/) != nil
    }

    nonisolated(unsafe) private static let passesOn = /^(?:tell|ask|text|message|whatsapp|e?mail|dm|ping|write|send|remind|note|reply|let|inform|invite|say|add|put|type|(?:make|take|create|start) (?:me )?(?:a|an|another) (?:new |quick )?(?:note|reminder|event|list))\b/
}
