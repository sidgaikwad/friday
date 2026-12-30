import AppKit
import FridayUI
import SceneKit
import StarUI

/// What only the website needs: pictures that follow the reader's scrolling. `./mocks site` runs it.
@MainActor enum Site {
    /// The MacBook fills this one, so that no part of a picture is wasted. Everything around it is see-through.
    static let book = CGSize(width: 2400, height: 1760)
    static let steps = 72

    static func pictures(_ only: [String]) {
        func wants(_ name: String) -> Bool { only.isEmpty || only.contains(name) }
        if wants("lid") { lid() }
        if wants("side") { side() }
        if wants("phone") { phone() }
    }

    /// The lid opens, one picture for each step. The camera ends right in front, where the website goes on by itself.
    private static func lid() {
        let set = PhotoSet(), state = DeskState()
        state.share = 0
        let (window, _) = Shoot.desk(bar: BarModel(), state: state)
        let book = BookModel(nil, keys: Shoot.keys, open: 3)
        set.stage.addChildNode(book.node)
        book.node.position = SCNVector3(0, 0, -10)
        let shine = SCNNode()
        shine.light = SCNLight()
        (shine.light!.type, shine.light!.color, shine.light!.attenuationStartDistance, shine.light!.attenuationEndDistance) = (.omni, NSColor(srgbRed: 0.45, green: 0.62, blue: 1, alpha: 1), 2, 34)
        shine.position = SCNVector3(0, 9, 4)
        book.node.addChildNode(shine)
        Shoot.wait(2)
        func pose(_ t: Double) {
            let lit = FridayMocks.part(t, 0.42, 0.80)
            (book.screen.diffuse.intensity, shine.light!.intensity) = (lit, 70 * lit)
            // Straight away with the finger, and soft only at the end.
            let open = mix(3, 104, 1 - pow(1 - min(1, t / 0.94), 1.9))
            book.lid.eulerAngles.x = -(open - 90) * .pi / 180
            Stuff.move(book.shine, turn: mix(-0.5, 0.32, FridayMocks.part(t, 0.15, 1)), much: 0.028)
            let near = FridayMocks.part(t, 0, 1)
            Shoot.look(set, from: SCNVector3(0, mix(31, 24, near), 168), at: SCNVector3(0, 9.1, 0), wide: 9.0)
        }
        for i in 0..<steps {
            autoreleasepool {
                let t = Double(i) / Double(steps - 1)
                state.share = FridayMocks.part(t, 0.60, 0.94)
                Shoot.wait(0.05)
                book.screen.diffuse.contents = Studio.picture(window).map { Stuff.flat($0) }
                pose(t)
                Shoot.save(set, set.shot(Int(Self.book.width), Int(Self.book.height), finer: 2), "lid-" + String(format: "%03d", i), Self.book)
            }
        }
        // The last one once more, twice as fine: the page goes near it.
        let fine = CGSize(width: Self.book.width * 1.6, height: Self.book.height * 1.6)
        Shoot.save(set, set.shot(Int(fine.width), Int(fine.height), finer: 2), "lid-open", fine)
        // Where its screen is, for the pill that the page puts there.
        book.screen.diffuse.contents = NSColor.red
        book.shine.diffuse.intensity = 0
        Shoot.save(set, set.shot(Int(Self.book.width), Int(Self.book.height), finer: 1), "lid-where", Self.book)
    }

    /// The MacBook from the side with nothing asked yet, so that the page can lift the question out of its screen.
    private static func side() {
        let (window, _) = Shoot.desk()
        Shoot.wait(3)
        let set = PhotoSet(), book = BookModel(Studio.picture(window), keys: Shoot.keys, open: 106)
        set.stage.addChildNode(book.node)
        (book.node.position, book.node.eulerAngles.y) = (SCNVector3(-1.5, 0, -8), 0.62)
        Stuff.move(book.shine, turn: 0.02, much: 0.035)
        Shoot.look(set, from: SCNVector3(0, 30, 150), at: SCNVector3(0.6, 7.6, 0), wide: 11.4)
        Shoot.save(set, set.shot(3840, 2160, finer: 2), "side-bare")
    }

    /// An iPhone from exactly in front with a dark screen. The page plays the real app on it.
    private static func phone() {
        let set = PhotoSet(), phone = PhoneModel(nil), size = CGSize(width: 1520, height: 3080)
        set.stage.addChildNode(phone.node)
        phone.screen.diffuse.contents = NSColor.black
        phone.shine.diffuse.intensity = 0
        // From far away, so that the edges stay straight: 7.6 by 15.4 centimetres are in the picture.
        Shoot.look(set, from: SCNVector3(0, 0, 400), at: SCNVector3(0, 0, 0), wide: 2 * atan(7.7 / 399.5) * 180 / .pi)
        Shoot.save(set, set.shot(Int(size.width), Int(size.height), finer: 3), "phone-front", size)
    }
}
