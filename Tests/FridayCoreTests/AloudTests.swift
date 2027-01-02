import Testing

@testable import FridayCore

@Test func aHandleIsWrittenExactlyAndSaidInWords() {
    for (written, said) in [
        ("Your handle is @quiet_otter.", "Your handle is quiet underscore otter."), ("quiet_otter", "quiet underscore otter"), ("Write to quiet_otter@pond.example today.", "Write to quiet underscore otter at pond dot example today."),
        ("It costs €39.90, code A-17.", "It costs €39.90, code A-17."), ("Meet at 9 @ the gate", "Meet at 9 @ the gate"), ("", ""),
    ] { #expect(Aloud.words(written) == said) }
    // So the AI is told to write it as it stands there.
    for one in [Router.instructions, NextLines.instructions, Glance.instructions] { #expect(one.contains("@quiet_otter")) }
}
