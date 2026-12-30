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
        if let floor {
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
        set.camera.look(at: at)
    }

    // MARK: Pictures

    static func pictures(_ only: [String]) {
        func wants(_ name: String) -> Bool { only.isEmpty || only.contains { name.contains($0) } }
        let screens = ProcessInfo.processInfo.environment["FRIDAY_SCREENS"] ?? ""
        func phoneScreen(_ name: String) -> CGImage? { NSImage(contentsOfFile: "\(screens)/\(name).png")?.cgImage(forProposedRect: nil, context: nil, hints: nil) }

        if wants("hero-mac") {
            let set = PhotoSet(), (window, _) = desk(bar: bar([.listening(""), .listening("plan a trip to France")], voice: 0.7))
            wait(3)
            let book = BookModel(Studio.picture(window), keys: keys, open: 104)
            set.stage.addChildNode(book.node)
            book.node.position = SCNVector3(0, 0, -10)
            Stuff.move(book.shine, turn: 0.32, much: 0.028)
            look(set, from: SCNVector3(0, 24, 168), at: SCNVector3(0, 8.6, 0), wide: 10.6)
            let night = Night.behind(0.07)
            save(set, photo(set, over: night.picture(wide.width, wide.height), floor: -1.02, finer: 3), "hero-mac")
        }
        if wants("hero-phone") {
            let set = PhotoSet()
            let all = [("listen", -0.50, -9.4, -4.0), ("rest", 0.0, 0.0, 0.0), ("done", 0.50, 9.4, -4.0)]
            for (name, turn, x, z) in all {
                let phone = PhoneModel(phoneScreen(name))
                phone.node.eulerAngles = SCNVector3(0, -turn, 0)
                phone.node.position = SCNVector3(x, 0, z)
                Stuff.move(phone.shine, turn: 0.05 - turn * 0.25, much: 0.035)
                set.stage.addChildNode(phone.node)
            }
            look(set, from: SCNVector3(0, 0, 50), at: SCNVector3(0, 0, 0))
            let night = Night.behind(0.03, wide: 0.95)
            save(set, photo(set, over: night.picture(wide.width, wide.height), finer: 3), "hero-phone")
        }
    }
}
