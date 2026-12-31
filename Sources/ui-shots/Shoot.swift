import AppKit
import CoreImage
import FridayCore
import FridayUI
import SceneKit
import StarUI
import SwiftUI

/// The pictures and films themselves. `./mocks` runs them.
@MainActor enum Shoot {
    static let wide = CGSize(width: 3840, height: 2160)

    // MARK: What stands on the screens

    /// The MacBook's desktop as a real window, so that everything in it moves.
    static func desk(_ palette: Palette = .midnight, glass: Bool = true, page: FridayUI.Page = .home, bar: BarModel = BarModel(), state: DeskState = DeskState(), change: (AppModel) -> Void = { _ in }) -> (window: NSWindow, model: AppModel) {
        Desktop.standIn = .clear
        Watched.always = true
        let model = made(true, palette, glass: glass)
        (model.page, model.settings.heyFriday, model.settings.weather) = (page, true, .none)
        change(model)
        let view = Desk(bar: bar, state: state) { Framed { MainWindow(model) } }
        return (Studio.window(view, Desk<EmptyView>.size, fine: 3840 / Desk<EmptyView>.size.width, night: true), model)
    }

    static func wait(_ seconds: Double) { RunLoop.main.run(until: .now + seconds) }

    static func bar(_ states: [BarState], voice: Double = 0.4, seconds: Double = 1) -> BarModel {
        let bar = BarModel()
        for state in states { bar.show(state); bar.voice = voice; for _ in 0..<Int(seconds * 60) { bar.step(1 / 60) } }
        return bar
    }

    static let keys: CGImage = { let deck = ImageRenderer(content: KeyDeck()); deck.scale = 3; return deck.cgImage! }()

    // MARK: The set

    /// The things on the set over a night sky, with their light on a dark floor.
    static func photo(_ set: PhotoSet, over night: CIImage, _ size: CGSize = wide, floor: Double? = nil, mirror: Double = 0.16, glow: Double = 0.10, seed: Double = 0, finer: Int = 2) -> CIImage {
        var all = night
        if let floor, mirror > 0.004 {
            // The same things once more, upside down under the floor.
            let under = SCNNode()
            under.position.y = CGFloat(2 * floor)
            under.scale.y = -1
            for one in set.stage.childNodes { under.addChildNode(one.clone()) }
            // Upside down, the front of everything is its back.
            under.enumerateChildNodes { one, _ in one.geometry?.materials.forEach { $0.isDoubleSided = true } }
            set.scene.rootNode.addChildNode(under)
            set.stage.isHidden = true
            let below = set.shot(Int(size.width), Int(size.height), finer: 1)
            under.removeFromParentNode()
            set.stage.isHidden = false
            // Where the floor begins in the picture.
            let line = CIFilter.linearGradient()
            (line.point0, line.point1) = (CGPoint(x: 0, y: size.height * 0.02), CGPoint(x: 0, y: size.height * 0.30))
            (line.color0, line.color1) = (CIColor(red: 0, green: 0, blue: 0, alpha: 0), CIColor(red: 1, green: 1, blue: 1, alpha: mirror))
            all = below.clampedToExtent().applyingGaussianBlur(sigma: 9).cropped(to: CGRect(origin: .zero, size: size)).applyingFilter("CIBlendWithAlphaMask", parameters: [kCIInputBackgroundImageKey: all, kCIInputMaskImageKey: line.outputImage!.cropped(to: CGRect(origin: .zero, size: size))])
        }
        all = set.shot(Int(size.width), Int(size.height), finer: finer).composited(over: all)
        if glow > 0 { all = all.glowing(glow, 46) }
        return all.grained(seed)
    }

    static func save(_ set: PhotoSet, _ image: CIImage, _ name: String, _ size: CGSize = wide) {
        try? FileManager.default.createDirectory(at: shelf, withIntermediateDirectories: true)
        let box = CGRect(origin: .zero, size: size)
        guard let made = set.context.createCGImage(image.cropped(to: box), from: box, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!) else { return print("no picture: \(name)") }
        let to = CGImageDestinationCreateWithURL(shelf.appending(path: name + ".png") as CFURL, "public.png" as CFString, 1, nil)!
        CGImageDestinationAddImage(to, made, nil)
        CGImageDestinationFinalize(to)
        print(name)
    }

    static func look(_ set: PhotoSet, from: SCNVector3, at: SCNVector3, wide: Double = 22) {
        set.camera.position = from
        set.camera.camera?.fieldOfView = wide
        // Said each time, or a little of every earlier tilt stays.
        set.camera.look(at: at, up: SCNVector3(0, 1, 0), localFront: SCNVector3(0, 0, -1))
    }

    // MARK: Pictures

    static func pictures(_ only: [String]) {
        func wants(_ name: String) -> Bool { only.isEmpty || only.contains { name.hasPrefix($0) } }
        let screens = ProcessInfo.processInfo.environment["FRIDAY_SCREENS"] ?? ""
        func phoneScreen(_ name: String) -> CGImage? { NSImage(contentsOfFile: "\(screens)/\(name).png")?.cgImage(forProposedRect: nil, context: nil, hints: nil) }
        let night = { (it: Night) in it.picture(wide.width, wide.height) }
        /// The same photo twice: over the night, and with nothing behind it.
        func both(_ name: String, _ set: PhotoSet, _ sky: Night, floor: Double? = nil) {
            save(set, photo(set, over: night(sky), floor: floor, finer: 3), name)
            save(set, set.shot(3840, 2160, finer: 3), name + "-clear")
        }

        if wants("mac") || wants("both") || wants("side") {
            let (window, _) = desk(bar: bar([.listening(""), .listening("plan a trip to France")], voice: 0.7))
            let (asking, _) = desk(bar: bar([.thinking("tell Maya I'll be late"), .asking(Ask("Send to Maya?", message: "I'll be late", yes: "Send", sends: true, place: "WhatsApp", ears: .open))], seconds: 2))
            wait(3)
            if wants("mac") {
                let set = PhotoSet(), book = BookModel(Studio.picture(window), keys: keys, open: 104)
                set.stage.addChildNode(book.node)
                book.node.position = SCNVector3(0, 0, -10)
                Stuff.move(book.shine, turn: 0.32, much: 0.028)
                look(set, from: SCNVector3(0, 24, 168), at: SCNVector3(0, 8.6, 0), wide: 10.6)
                both("mac-front", set, .behind(0.07), floor: -1.02)
            }
            if wants("side") {
                let set = PhotoSet(), book = BookModel(Studio.picture(asking), keys: keys, open: 106)
                set.stage.addChildNode(book.node)
                (book.node.position, book.node.eulerAngles.y) = (SCNVector3(-1.5, 0, -8), 0.62)
                Stuff.move(book.shine, turn: 0.02, much: 0.035)
                look(set, from: SCNVector3(0, 30, 150), at: SCNVector3(0.6, 7.6, 0), wide: 11.4)
                both("mac-side", set, .behind(0.06), floor: -1.02)
            }
            if wants("both") {
                let set = PhotoSet(), book = BookModel(Studio.picture(window), keys: keys, open: 104), phone = PhoneModel(phoneScreen("done"))
                for one in [book.node, phone.node] { set.stage.addChildNode(one) }
                (book.node.position, book.node.eulerAngles.y) = (SCNVector3(-4.2, 0, -12), 0.16)
                (phone.node.position, phone.node.eulerAngles) = (SCNVector3(14.2, 6.75, 11), SCNVector3(-0.05, -0.34, 0))
                Stuff.move(book.shine, turn: 0.32, much: 0.026)
                Stuff.move(phone.shine, turn: -0.12, much: 0.035)
                look(set, from: SCNVector3(0, 22, 168), at: SCNVector3(0.4, 8.4, 0), wide: 10.9)
                both("both", set, .behind(0.05), floor: -1.02)
            }
        }
        if wants("phones") {
            let set = PhotoSet()
            for (name, turn, x, z) in [("listen", -0.50, -9.4, -4.0), ("rest", 0.0, 0.0, 0.0), ("done", 0.50, 9.4, -4.0)] {
                let phone = PhoneModel(phoneScreen(name))
                (phone.node.position, phone.node.eulerAngles) = (SCNVector3(x, 0, z), SCNVector3(0, -turn, 0))
                Stuff.move(phone.shine, turn: 0.05 - turn * 0.25, much: 0.035)
                set.stage.addChildNode(phone.node)
            }
            look(set, from: SCNVector3(0, 0, 50), at: SCNVector3(0, 0, 0))
            both("phones", set, .behind(0.03, wide: 0.95))
        }
        // One iPhone from three sides, as big as the picture.
        for (at, name) in ["listen", "rest", "ask", "done", "island-listen", "island-ask", "island-done"].enumerated() where wants("phone-") {
            let set = PhotoSet(), phone = PhoneModel(phoneScreen(name)), turn = [0.46, -0.40, 0.0, -0.52, 0.42, -0.34, 0.3][at]
            phone.node.eulerAngles = SCNVector3([-0.12, 0.10, 0, 0.16, 0.08, -0.10, 0.12][at], turn, [0.05, -0.04, 0, -0.07, -0.03, 0.04, 0.03][at])
            Stuff.move(phone.shine, turn: 0.08 + turn * 0.4, much: 0.04)
            set.stage.addChildNode(phone.node)
            look(set, from: SCNVector3(0, 0, 60), at: SCNVector3(0, 0, 0), wide: 16)
            save(set, set.shot(2400, 3000, finer: 3), "phone-\(name)-clear", CGSize(width: 2400, height: 3000))
        }
        // All the colours: opened like a fan, and side by side on a wall.
        if wants("fan") || wants("wall") {
            let windows = Palette.allCases.map { palette -> NSWindow in
                let model = made(true, palette)
                (model.settings.heyFriday, model.settings.weather) = (true, .none)
                return Studio.window(Framed { MainWindow(model) }, night: true)
            }
            wait(3)
            let panes = windows.map { Studio.picture($0) }
            func place(_ at: Int, in set: PhotoSet, _ position: SCNVector3, turn: SCNVector3 = SCNVector3Zero) {
                let pane = sheet(21.5, 14.5, 0.6, Stuff.pane(panes[at]))
                (pane.position, pane.eulerAngles, pane.renderingOrder) = (position, turn, 100 - at)
                set.stage.addChildNode(pane)
            }
            if wants("fan") {
                let set = PhotoSet()
                // The first one is in front; each next one stands a step further right and further back.
                for at in panes.indices { place(at, in: set, SCNVector3(-11.6 + Double(at) * 4.35, -0.9 + Double(at) * 0.26, 9 - Double(at) * 5), turn: SCNVector3(0, 0.60, 0)) }
                look(set, from: SCNVector3(0, 3, 120), at: SCNVector3(-0.7, -0.2, 0), wide: 14.2)
                both("fan-colors", set, .behind(0.0, strong: 0.7))
            }
            if wants("wall") {
                let set = PhotoSet()
                // Three, two, three: the middle ones sit between the others.
                let places = [(-1.0, 1.0), (-1, 0), (-1, -1), (0, 0.5), (0, -0.5), (1, 1), (1, 0), (1, -1)]
                for (at, one) in places.enumerated() { place(at, in: set, SCNVector3(one.0 * 23.1, one.1 * 16.1, 0)) }
                set.stage.eulerAngles = SCNVector3(-0.46, 0.34, 0.16)
                look(set, from: SCNVector3(0, 0, 150), at: SCNVector3(-0.6, -2.2, 0), wide: 23.5)
                both("wall-colors", set, .behind(0.0, strong: 0.7))
            }
        }
        // The pill in every state, big, with nothing behind it.
        if wants("pill") {
            let set = PhotoSet()
            let faces: [(String, [BarState])] = [
                ("listening", [.listening(""), .listening("plan a trip to France")]), ("thinking", [.thinking("plan a trip to France in January")]), ("question", [.needing("Where are you flying from?", isListening: true)]),
                ("working", [.working("Typing the message", proven: 2, of: 4)]), ("asking", [.asking(Ask("Send to Maya?", message: "I'll be late", yes: "Send", sends: true, place: "WhatsApp", ears: .open))]), ("done", [.done("Sent to Maya")]),
            ]
            for (name, states) in faces {
                let renderer = ImageRenderer(content: BarView<EmptyView>(bar(states, voice: 0.6, seconds: 1.4), glass: .drawn))
                renderer.scale = 9
                guard let image = renderer.cgImage else { continue }
                save(set, .solid(image), "pill-\(name)-clear", CGSize(width: image.width, height: image.height))
            }
        }
        // The night alone, to lay under everything.
        if wants("night") {
            let set = PhotoSet()
            save(set, night(.behind(0.0)).grained(), "night")
            save(set, night(.behind(-0.55, wide: 1.5, strong: 0.9)).grained(3), "night-horizon")
        }
    }
}
