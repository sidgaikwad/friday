import Foundation
import Voice

/// How sure Friday can be whose voice a short answer is. Each made-up voice is learned from three sentences, as you do it, and then everybody answers.
@MainActor func tryYes() async throws -> Bool {
    let mouth = KokoroMouth(), print = VoicePrint()
    let here = (try? FileManager.default.subpathsOfDirectory(atPath: NSHomeDirectory() + "/.cache/fluidaudio/Models")) ?? []
    let voices = KokoroMouth.voices.map(\.id).filter { id in here.contains { $0.hasSuffix("\(id).bin") } }
    let lines = ["Hey Friday, what can you do for me today?", "I would like you to know my voice, and nobody else's.", "Remind me to call the bank tomorrow morning."]
    func sound(_ words: String, _ voice: String) async throws -> [Float] {
        let (samples, rate) = try await mouth.say(words, voice: voice, speed: 1)
        return resampled(samples, from: rate, to: 16000)
    }
    var known: [String: [Float]] = [:]
    for voice in voices {
        var all: [[Float]] = []
        for line in lines { all.append(try await sound(line, voice)) }
        known[voice] = try await print.learn(all)
    }
    Swift.print("Voices: \(voices.joined(separator: ", "))")
    for words in ["Send.", "Yes.", "Yes, send it.", "Send it to Maya now.", "The nine forty with Air France."] {
        var same: [Double] = [], other: [Double] = [], long = 0.0
        for voice in voices {
            let one = try await sound(words, voice), numbers = try await print.numbers(of: one)
            long += Double(one.count) / 16000 / Double(voices.count)
            for (name, mine) in known { if name == voice { same.append(VoicePrint.likeness(numbers, mine)) } else { other.append(VoicePrint.likeness(numbers, mine)) } }
        }
        func part(_ all: [Double], _ least: Double) -> String { "\(all.count { $0 >= least }) of \(all.count)" }
        func row(_ all: [Double]) -> String { all.sorted().map { String(format: "%.2f", $0) }.joined(separator: " ") }
        Swift.print("\(words)  \(String(format: "%.1f", long)) s\n   you: \(row(same))\n   others, the closest: \(row(Array(other.sorted().suffix(8))))")
        for least in [0.3, 0.4, 0.5] { Swift.print("   from \(least): you \(part(same, least)), others \(part(other, least))") }
    }
    return true
}
