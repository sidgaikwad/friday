import AppKit
import FridayCore
import FridayUI
import ListUI
import StarUI
import SwiftUI

/// What stands on the laptop in the website's 3D room: the real Friday in every moment of a made-up trip. `./mocks room` runs it.
@MainActor enum Room {
    static let size = CGSize(width: 1088, height: 680)

    static func pictures(_ only: [String]) {
        if only.isEmpty || only.contains("screens") { screens() }
        if only.isEmpty || only.contains("pills") { pills() }
    }

    private static func apps(_ model: AppModel) {
        model.apps = [("com.apple.iCal", "Calendar"), ("com.apple.reminders", "Reminders"), ("com.apple.Notes", "Notes"), ("net.whatsapp.WhatsApp", "WhatsApp")]
    }

    private static let ask = Ask("Send to Maya?", message: "I land in Paris on 3 March at 11:55", yes: "Send", sends: true, place: "WhatsApp", ears: .open)

    /// Friday in full screen. 0 is before anything was said, 10 is all done, "ask" is the question.
    private static func screens() {
        Watched.always = true
        // It is evening in the room, whenever this runs.
        let here = TimeZone.current.secondsFromGMT(), late = here + (20 - Calendar.current.component(.hour, from: .now)) * 3600
        NSTimeZone.default = TimeZone(secondsFromGMT: late > 50_400 ? late - 86_400 : late) ?? .current
        var all: [(String, NSWindow)] = []
        for step in 0...11 {
            let model = made(true)
            (model.isFullScreen, model.settings.heyFriday, model.settings.weather) = (true, true, .none)
            apps(model)
            if step > 0 {
                model.said = "Plan my trip to Paris from 3 to 7 March, and tell Maya on WhatsApp"
                model.list = trip(min(step, 9))
                model.bar = .working("Working", proven: min(step, 9) - 1, of: 9)
            }
            if step == 10 {
                var question = Question(risk: .send, description: "")
                (question.who, question.what) = ("Maya", ask.message)
                (model.question, model.bar) = (question, .asking(ask))
            }
            if step == 11 { (model.list, model.listEnd, model.bar) = (fine, "All 9 steps are done", .done("All 9 steps are done")) }
            all.append((step == 10 ? "screen-ask" : step == 11 ? "screen-done" : "screen-\(step)", Studio.window(MainWindow(model), size, fine: 2560 / size.width, night: true)))
        }
        RunLoop.main.run(until: .now + 3)
        for (name, window) in all { if let image = Studio.picture(window) { Studio.save(image, name); print(name, image.width, image.height) } }
    }

    private static var fine: [Errand.Line] { trip(100).map { line in var line = line; line.state = .done; return line } }

    /// The pill, with nothing behind it.
    private static func pills() {
        let model = made(true)
        apps(model)
        func take(_ name: String, _ state: BarState, _ lines: [Errand.Line] = [], voice: Double = 0.6) {
            let bar = BarModel()
            bar.icon = { model.icon(of: $0) }
            bar.voice = voice
            bar.show(state, trail: Trail(lines))
            for _ in 0..<170 { bar.step(1 / 60) }
            let renderer = ImageRenderer(content: BarView<EmptyView>(bar, glass: .drawn).environment(\.colorScheme, .dark))
            renderer.scale = 4
            guard let image = renderer.cgImage else { return print("no picture: \(name)") }
            Studio.save(image, "pill-\(name)")
            print("pill-\(name)", image.width, image.height)
        }
        take("hear1", .listening("Plan my trip"), voice: 0.9)
        take("hear2", .listening("Plan my trip to Paris"), voice: 0.4)
        take("hear", .listening("Plan my trip to Paris, and tell Maya"))
        for step in 1...9 where step != 2 { let line = trip(step)[step - 1]; take("\(step)", .working("\(line.place): \(line.title)", proven: step - 1, of: 9), trip(step)) }
        take("2", .asking(Ask("Which flight?", choices: ["9:40", "14:15"], place: "Web", ears: .open)), trip(2))
        take("ask", .asking(ask), trip(9))
        take("done", .done("All 9 steps are done"), fine)
        take("no", .stopped("Nothing was sent"))
    }
}
