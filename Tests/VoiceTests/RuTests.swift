#if os(macOS)
import Foundation
import Testing

@testable import Voice

/// With a pretend Ru, so nothing is downloaded and nothing is heard.
@Suite(.serialized) struct RuTests {
    let folder = URL.temporaryDirectory.appending(path: "ru-\(UUID().uuidString)")

    init() throws {
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        Ru.folder = folder
    }

    /// Says two pieces, or for "long" one piece after another until an empty line comes. "broken" gives only an end.
    private func putThere() throws {
        try #"[{"id": "a", "name": "Ana", "gender": "female", "lang": "en", "language": "English", "style": "British", "spare": 2}, {"id": "b", "name": "Ben", "gender": "male", "lang": "hi", "language": "Hindi", "style": ""}]"#
            .write(to: folder.appending(path: "voices.json"), atomically: true, encoding: .utf8)
        let program = folder.appending(path: "speak")
        try """
            #!/usr/bin/env python3
            import json, os, select, struct, sys
            def send(*s):
                os.write(1, struct.pack(f"<Qd{len(s)}f", len(s), 44100, *s))
            while line := sys.stdin.readline():
                if not line.strip(): continue
                text = json.loads(line)["text"]
                if text == "long":
                    while not select.select([sys.stdin], [], [], 0.02)[0]: send(0.25)
                elif text != "broken":
                    send(0.5); send(-0.5, 1)
                send()
            """.write(to: program, atomically: true, encoding: .utf8)
        try FileManager.default.setAttributes([.posixPermissions: 0o755], ofItemAtPath: program.path)
    }

    private func helper() -> VoiceHelper { VoiceHelper(.ru, program: URL(filePath: "/usr/bin/false"), arguments: []) }

    @Test func isThereOnlyWithItsFolder() throws {
        #expect(!LocalModels.isHere("ru") && LocalVoice.ru.voices.isEmpty)
        try putThere()
        #expect(LocalModels.isHere("ru") && Ru.languages == 2)
        #expect(LocalVoice.ru.voices.map(\.about) == ["Woman, British", "Man, Hindi"])
    }

    @Test func isNeverRemoved() throws {
        try putThere()
        try LocalModels.remove("ru")
        #expect(LocalModels.isHere("ru"))
    }

    @Test func comesPieceByPiece() async throws {
        try putThere()
        let helper = helper()
        var pieces: [[Float]] = []
        for try await piece in try #require(helper.pieces("Hi", voice: "a", speed: 1)) { pieces.append(piece.samples) }
        #expect(pieces == [[0.5], [-0.5, 1]])
        let whole = try await helper.say("Hi", voice: "a", speed: 1)
        #expect(whole.samples == [0.5, -0.5, 1] && whole.rate == 44100)
        await helper.end()
    }

    @Test func stopsWhenNobodyListens() async throws {
        try putThere()
        let helper = helper()
        do { for try await _ in try #require(helper.pieces("long", voice: "a", speed: 1)) { break } }
        // It would go on for ever, and this one would wait for it.
        #expect(try await helper.say("Hi", voice: "a", speed: 1).samples.count == 3)
        await helper.end()
    }

    @Test func saysWhenItFailed() async throws {
        try putThere()
        let helper = helper()
        await #expect(throws: VoiceTrouble.self) { for try await _ in helper.pieces("broken", voice: "a", speed: 1)! {} }
        #expect(try await helper.say("Hi", voice: "a", speed: 1).samples.count == 3)
        await helper.end()
    }
}
#endif
