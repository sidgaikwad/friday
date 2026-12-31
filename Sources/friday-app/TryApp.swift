import AppKit
import Brains
import FridayCore
import FridayUI
import MacHands
import StarUI

/// Runs the real app by itself and takes pictures of its own window, for testing while nobody is there.
/// It says yes only to a message in the chat with yourself.
extension FridayApp {
    func tryOut(_ requests: [String], pictures: URL) {
        Task {
            model.isSetUp = true
            @MainActor func snap(_ name: String) {
                // Exactly what is on the screen. A program may look at its own windows without a permission.
                typealias Take = @convention(c) (CGRect, UInt32, UInt32, UInt32) -> Unmanaged<CGImage>?
                guard let window, let place = dlsym(UnsafeMutableRawPointer(bitPattern: -2), "CGWindowListCreateImage") else { return }
                guard let image = unsafeBitCast(place, to: Take.self)(.null, 8, UInt32(window.windowNumber), 1)?.takeRetainedValue() else { return }
                try? NSBitmapImageRep(cgImage: image).representation(using: .png, properties: [:])?.write(to: pictures.appending(path: "real-\(name).png"))
            }
            try? await Task.sleep(for: .seconds(1.5))
            snap("start")
            for (place, words) in requests.enumerated() where words != "unseen" {
                if words == "phone" {
                    // Waits for an iPhone, or one in the simulator, for a minute and a half.
                    print(phone.tryOut() ?? "no line")
                    let end = Date.now.addingTimeInterval(90)
                    var count = model.history.count
                    while Date.now < end {
                        if model.history.count > count, let last = model.history.last { count = model.history.count; print("\(last.ending): \(last.said) → \(last.words)") }
                        try? await Task.sleep(for: .milliseconds(200))
                    }
                    continue
                }
                if words == "talk" {
                    await tryTalk()
                    continue
                }
                if words == "yes" {
                    await tryYes()
                    continue
                }
                if words == "say" {
                    let began = Date()
                    model.act.testVoice(model.settings.voice)
                    while model.playing != nil { try? await Task.sleep(for: .milliseconds(100)) }
                    print("spoke in \(Date().timeIntervalSince(began)) s, trouble: \(model.speechTrouble ?? "none")")
                    continue
                }
                if words == "speech" {
                    let began = Date()
                    model.act.getSpeech()
                    while let part = model.speechReady, part < 1 { try? await Task.sleep(for: .milliseconds(200)) }
                    print("ears and voice \(String(describing: model.speechReady)) in \(Int(Date().timeIntervalSince(began))) s, trouble: \(model.speechTrouble ?? "none")")
                    continue
                }
                if let page = Page(rawValue: words) {
                    model.page = page
                    try? await Task.sleep(for: .seconds(0.8))
                    snap(words)
                    continue
                }
                let count = model.history.count
                model.act.ask(words)
                var seen = BarState.hidden, isAsked = false
                while isWorking {
                    if model.bar != seen {
                        seen = model.bar
                        print("  \(seen)")
                        snap("\(place)-working")
                    }
                    if let question = model.question, !isAsked {
                        isAsked = true
                        try? await Task.sleep(for: .seconds(1))
                        snap("\(place)-asking")
                        let isMine = question.who?.hasSuffix("(You)") == true
                        print("  asked: \(question.who ?? "") | \(question.what ?? question.description) → \(isMine ? "yes" : "no")")
                        model.act.answer(isMine)
                    }
                    if let missing = model.missing {
                        print("  missing: \(missing)")
                        model.act.stop()
                    }
                    try? await Task.sleep(for: .milliseconds(60))
                }
                try? await Task.sleep(for: .seconds(0.7))
                snap("\(place)-end")
                if model.history.count > count, let last = model.history.last { print("\(last.ending) in \(last.seconds.formatted(.number.precision(.fractionLength(1)))) s\(last.usedAI ? "" : ", no AI"): \(last.said) → \(last.words)") } else { print("nothing happened: \(model.bar)") }
                try? await Task.sleep(for: .seconds(1))
            }
            NSApp.terminate(nil)
        }
    }

    /// A yes or no in every way there is. A star in front: another voice.
    private func tryYes() async {
        window?.orderOut(nil)
        var send = Question(risk: .send, description: "May I send?")
        (send.who, send.what) = ("Maya", "I land in Paris on 3 March")
        let delete = Question(risk: .delete, description: "May I delete? I would press button \"Delete\" in \"Notes\"")
        for (name, question, spoken, ears, expected) in [
            ("send", send, true, ["Send"], true), ("send, then stop", send, true, ["Send", "Stop"], false), ("typed, then said", send, false, ["Yes, send it"], true),
            ("another voice", send, true, ["*Send it"], false), ("another voice, then you", send, true, ["*Send it", "Yes, send it"], true), ("another voice says no", send, true, ["*No"], false),
            ("unclear", send, true, ["Send Maya a card"], false), ("nobody there", send, true, [], false), ("delete by voice", delete, true, ["Yes"], false), ("a plain yes", Question(risk: nil, description: "Move dinner to 8 pm?"), true, ["Yes"], true),
        ] as [(String, Question, Bool, [String?], Bool)] {
            let room = PretendTalk(brain: [], ears: ears)
            (pretend, bySpeech) = (room, spoken)
            let wait = Task { try? await Task.sleep(for: .seconds(60)) }
            work = (Task { await wait.value }, StopSignal())
            var seen: [String] = []
            let look = Task {
                while !Task.isCancelled {
                    if case .asking(let ask) = model.bar, seen.last != ask.ears.rawValue { seen.append(ask.ears.rawValue) }
                    try? await Task.sleep(for: .milliseconds(5))
                }
            }
            // Nobody presses anything. After 3 seconds it counts as a no, as it does after the time in the settings.
            let limit = Task { try? await Task.sleep(for: .seconds(3)); if !Task.isCancelled { pressed(false) } }
            let began = Date(), agreed = await ask(question)
            limit.cancel(); look.cancel(); wait.cancel()
            work = nil
            print("\(agreed == expected ? "right" : "WRONG") \(name): \(agreed ? "yes" : "no") after \(Date().timeIntervalSince(began).formatted(.number.precision(.fractionLength(1)))) s, \(seen.joined(separator: " > ")), out loud: \(room.said), window \(window?.isVisible == true ? "OPENED" : "stays closed")")
        }
        pretend = nil
        show(.hidden)
    }

    /// A question from Friday, answered in every way there is. Friday's window must stay closed each time.
    private func tryTalk() async {
        let ask = #"need "Where are you flying from?""#, end = "From Mumbai it is about ten hours."
        window?.orderOut(nil)
        for (name, spoken, brain, ears) in [
            ("said", true, [ask, end], ["Hey Friday", "From Mumbai"]), ("said late", true, [ask, end], [nil, "Mumbai"]), ("nobody there", true, [ask], []),
            ("never mind", true, [ask], ["Never mind"]), ("typed, then Answer", false, [ask, end], ["Mumbai"]), ("typed, then Cancel", false, [ask], []),
        ] as [(String, Bool, [String], [String?])] {
            let room = PretendTalk(brain: brain, ears: ears)
            pretend = room
            start("I'm planning a vacation to France from January 1st to January 10th", bySpeech: spoken)
            var seen: [BarState] = [], isPressed = false
            while isWorking {
                if seen.last != model.bar { seen.append(model.bar) }
                if case .asking = model.bar, !isPressed { isPressed = true; pressed(name.hasSuffix("Answer")) }
                try? await Task.sleep(for: .milliseconds(5))
            }
            try? await Task.sleep(for: .milliseconds(300))
            seen.append(model.bar)
            print("\(name): window \(window?.isVisible == true ? "OPENED" : "stays closed")")
            for state in seen { print("    \(state)") }
            print("    out loud: \(room.said)")
            print("    the AI got: \(room.asked.last?.split(separator: "\n").suffix(2).joined(separator: " / ") ?? "")")
        }
        pretend = nil
    }
}

/// Stands in for the AI, the ears and the mouth.
@MainActor final class PretendTalk: Brain {
    nonisolated let name = "Pretend"
    let patience = 0.4
    private(set) var said: [String] = [], asked: [String] = []
    private var brain: [String], ears: [String?]
    init(brain: [String], ears: [String?]) { (self.brain, self.ears) = (brain, ears) }

    func answer(system: String, prompt: String) async throws -> BrainAnswer {
        asked.append(prompt)
        return BrainAnswer(text: brain.isEmpty ? "Nothing more." : brain.removeFirst(), tokensIn: 0, tokensOut: 0)
    }

    func say(_ words: String) async { said.append(words); try? await Task.sleep(for: .milliseconds(30)) }

    /// A star in front: another voice.
    func answer(for seconds: Double) async -> Spoken? { await listen(for: seconds).map { Spoken($0.filter { $0 != "*" }, isYours: !$0.hasPrefix("*")) } }

    func listen(for seconds: Double) async -> String? {
        try? await Task.sleep(for: .milliseconds(30))
        if !ears.isEmpty, let heard = ears.removeFirst() { return heard }
        try? await Task.sleep(for: .seconds(seconds))
        return nil
    }
}
