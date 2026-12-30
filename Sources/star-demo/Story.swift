import Foundation
import StarUI

/// A made-up story that shows every face of the bar. Friday isn't running.
@MainActor
struct Story {
    struct Beat {
        let at: Double
        let state: BarState
        var held = false
    }

    let beats: [Beat]
    let length: Double

    static let full: Story = {
        var beats: [Beat] = [], t = 0.5
        func add(_ state: BarState, _ seconds: Double, held: Bool = false) {
            beats.append(Beat(at: t, state: state, held: held))
            t += seconds
        }
        func say(_ words: String) {
            add(.listening(""), 1.3)
            var so = ""
            for word in words.split(separator: " ") {
                so += (so.isEmpty ? "" : " ") + word
                add(.listening(so), 0.26)
            }
            t += 0.35
        }
        say("tell Maya I'll be late")
        add(.thinking("tell Maya I'll be late"), 2.4)
        add(.working("Opening Maya's chat", proven: 0, of: 4), 0.8)
        add(.working("Opening Maya's chat", proven: 1, of: 4), 0.5)
        add(.working("Typing the message", proven: 2, of: 4), 1.0)
        let ask = BarState.asking(Ask("Send to Maya?", message: "I'll be late", yes: "Send", sends: true, place: "WhatsApp", ears: .open))
        add(ask, 2.4)
        add(ask, 0.16, held: true)
        add(.working("Sending", proven: 3, of: 4), 0.9)
        add(.done("Sent to Maya"), BarModel.doneFor)
        add(.hidden, 1.1)
        say("what is 48 times 12")
        add(.thinking("what is 48 times 12"), 1.5)
        add(.done("48 × 12 = 576"), BarModel.doneFor + 0.5)
        add(.hidden, 1.1)
        say("what is a black hole")
        add(.thinking("what is a black hole"), 1.3)
        add(.done("A black hole is a place where gravity is so strong that nothing gets out, not even light. Most form when a very big star runs out of fuel and falls in on itself."), 5)
        add(.hidden, 1.1)
        say("tell Sam hi")
        add(.thinking("tell Sam hi"), 1.3)
        add(.stopped("Stopped. I see two Sams."), 2.6)
        add(.hidden, 0.8)
        return Story(beats: beats, length: t)
    }()

    func beat(at time: Double) -> Beat? { beats.last { $0.at <= time } }

    /// A voice for the demo. Nothing is recorded.
    static func voice(at t: Double) -> Double {
        let word = max(0, sin(t * 9.5)) * (0.6 + 0.4 * sin(t * 3.1))
        return min(1, 0.08 + 0.85 * word * (0.75 + 0.25 * sin(t * 31)))
    }

    static func play(_ story: Story, at time: Double, on model: BarModel) {
        let beat = story.beat(at: time)
        model.show(beat?.state ?? .hidden)
        model.yesHeld = beat?.held ?? false
        model.voice = voice(at: time)
    }
}
