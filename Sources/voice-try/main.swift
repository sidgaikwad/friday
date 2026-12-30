import Foundation
import FridayCore
import Voice

setvbuf(stdout, nil, _IOLBF, 0)
if CommandLine.arguments.contains("speak") {
    if CommandLine.arguments.count > 2 { LocalModels.folder = URL(filePath: CommandLine.arguments[2]) }
    await VoiceHelper.serve()
}
if CommandLine.arguments.count > 2, CommandLine.arguments[1] == "models" { exit(try await tryModels(in: CommandLine.arguments[2]) ? 0 : 1) }
if CommandLine.arguments.contains("helper") { exit(try await tryHelper() ? 0 : 1) }
if CommandLine.arguments.contains("yes") { exit(try await tryYes() ? 0 : 1) }
if CommandLine.arguments.contains("ru") { exit(try await tryRu() ? 0 : 1) }
if CommandLine.arguments.contains("stream") { exit(try await tryStream() ? 0 : 1) }

// Kokoro says each sentence, and Parakeet writes down what it hears. Nothing is played.
let mouth = KokoroMouth(), ears = ParakeetEars()
var clock = ContinuousClock.now
@MainActor func took() -> String { defer { clock = .now }; return (ContinuousClock.now - clock).formatted(.units(allowed: [.seconds, .milliseconds], fractionalPart: .hide)) }
do {
    try await mouth.load { _ in }
    print("Kokoro ready in \(took())")
    try await ears.load { _ in }
    print("Parakeet ready in \(took())")
    let sentences = [
        "Hey Friday, tell Maya I'll be ten minutes late.", "Hey Friday, what is forty eight times twelve?", "Hello Friday, remind me to call the bank tomorrow.",
        "Let's meet on Friday at noon.", "Hello, Friday is fine for me.", "Yes, send it.", "No, stop.",
    ]
    var right = 0
    for (place, sentence) in sentences.enumerated() {
        let (samples, rate) = try await mouth.say(sentence, voice: "af_heart", speed: 1)
        let spoke = took()
        let heard = try await ears.words(in: resampled(samples, from: rate, to: 16000))
        let calls = WakeWord.request(in: heard)
        let ok = (calls != nil) == (place < 3)
        if ok { right += 1 }
        print("\(ok ? "✓" : "✗") \(sentence)\n     heard: \(heard)\n     for Friday: \(calls ?? "no")  (spoke in \(spoke), heard in \(took()), \(String(format: "%.1f", Double(samples.count) / rate)) s of sound)")
    }
    print("\nRight: \(right) of \(sentences.count)")
} catch { print("✗ \(error)"); exit(1) }
exit(0)
