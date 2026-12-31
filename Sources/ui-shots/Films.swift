import AppKit
import AVFoundation
import CoreImage
import FridayCore
import FridayUI
import SceneKit
import StarUI
import SwiftUI

/// What the pill shows, moment by moment. All of it is made up; the pill is the real one.
@MainActor struct Script {
    private(set) var beats: [(at: Double, state: BarState, held: Bool)] = []
    private(set) var length: Double

    init(from start: Double = 0.4) { length = start }
    mutating func add(_ state: BarState, _ seconds: Double, held: Bool = false) { beats.append((length, state, held)); length += seconds }
    mutating func say(_ words: String) {
        add(.listening(""), 1.1)
        var so = ""
        for word in words.split(separator: " ") { so += (so.isEmpty ? "" : " ") + word; add(.listening(so), 0.15 + 0.032 * Double(word.count)) }
        length += 0.45
    }

    func play(_ t: Double, on bar: BarModel) {
        let beat = beats.last { $0.at <= t }
        bar.show(beat?.state ?? .hidden)
        bar.yesHeld = beat?.held ?? false
        let word = max(0, sin(t * 9.5)) * (0.6 + 0.4 * sin(t * 3.1))
        bar.voice = switch beat?.state { case .listening, .needing(_, true): min(1, 0.08 + 0.85 * word * (0.75 + 0.25 * sin(t * 31))); default: 0 }
    }

    static func trip(from start: Double = 0.4) -> Script {
        var one = Script(from: start)
        one.say("plan a trip to France in January")
        one.add(.thinking("plan a trip to France in January"), 1.9)
        one.add(.needing("Where are you flying from?", isListening: false), 1.7)
        one.add(.needing("Where are you flying from?", isListening: true), 2.0)
        one.add(.thinking("From Mumbai"), 2.0)
        one.add(.done("Ten days is enough for Paris and Nice. Fly into Paris, take the train south after five nights, and fly home from Nice."), 5.2)
        one.add(.hidden, 0.9)
        return one
    }
    static func message() -> Script {
        var one = Script()
        one.say("tell Maya I'll be late")
        one.add(.thinking("tell Maya I'll be late"), 1.7)
        one.add(.working("Opening Maya's chat", proven: 0, of: 4), 0.8)
        one.add(.working("Opening Maya's chat", proven: 1, of: 4), 0.5)
        one.add(.working("Typing the message", proven: 2, of: 4), 1.1)
        let ask = BarState.asking(Ask("Send to Maya?", message: "I'll be late", yes: "Send", sends: true, place: "WhatsApp", ears: .open))
        one.add(ask, 2.6)
        one.add(ask, 0.16, held: true)
        one.add(.working("Sending", proven: 3, of: 4), 0.9)
        one.add(.done("Sent to Maya"), 2.2)
        one.add(.hidden, 0.9)
        return one
    }
}

/// A film from the simulator, one picture for each moment.
@MainActor final class Playback {
    private let reader: AVAssetReader, output: AVAssetReaderTrackOutput
    private var now: CIImage?, next: (at: Double, picture: CIImage)?
    let length: Double

    init(_ path: String) {
        let film = AVURLAsset(url: URL(filePath: path)), done = DispatchSemaphore(value: 0)
        nonisolated(unsafe) var found: (track: AVAssetTrack, length: Double)?
        Task.detached { found = try! await (film.loadTracks(withMediaType: .video)[0], film.load(.duration).seconds); done.signal() }
        done.wait()
        let track = found!.track
        length = found!.length
        reader = try! AVAssetReader(asset: film)
        output = AVAssetReaderTrackOutput(track: track, outputSettings: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA])
        reader.add(output)
        reader.startReading()
        read()
    }
    private func read() {
        guard let one = output.copyNextSampleBuffer(), let page = CMSampleBufferGetImageBuffer(one) else { return next = nil }
        next = (CMSampleBufferGetPresentationTimeStamp(one).seconds, CIImage(cvPixelBuffer: page))
    }
    func picture(at time: Double) -> CIImage? {
        while let one = next, one.at <= time { now = one.picture; read() }
        return now ?? next?.picture
    }
}

extension Shoot {
    /// Films a window whose own graphics are slowed down, so that there is time to take every picture.
    @MainActor final class Slow {
        let window: NSWindow, each: Double
        private var start = Date.now, count = 0
        init(_ window: NSWindow, each: Double) {
            (self.window, self.each) = (window, each)
            guard let layer = window.contentView?.layer else { return }
            let now = CACurrentMediaTime()
            layer.timeOffset = layer.convertTime(now, from: nil)
            layer.beginTime = now
            layer.speed = Float(1 / (each * Double(Film.speed)))
        }
        func begin() { (start, count) = (.now, 0) }
        func next() -> CGImage? {
            RunLoop.main.run(until: max(start.addingTimeInterval(Double(count) * each), .now + 0.012))
            count += 1
            return Studio.picture(window)
        }
    }

    static func films(_ only: [String]) {
        for name in only {
            let start = Date.now
            switch name {
            case "mac-open": macOpen()
            case "phone-trip": phone(name, "trip", from: 1.4)
            case "phone-island": phone(name, "trip-away", from: 1.6, near: true)
            case "pill-trip": pill(.trip(), name)
            case "pill-message": pill(.message(), name)
            case "star": star()
            case "colors": colors()
            case "weather": weather()
            default: print("no film called \(name)"); continue
            }
            print("\(name): \(Int(Date.now.timeIntervalSince(start))) seconds of work")
        }
    }

    /// A part of a film, to make several at once: "0/3".
    private static var part: (Int, Int)? {
        guard let all = ProcessInfo.processInfo.environment["FRIDAY_PART"]?.split(separator: "/").compactMap({ Int($0) }), all.count == 2 else { return nil }
        return (all[0], all[1])
    }

    /// To look at a film before it is made: only every so many pictures of it.
    private static let peek = ProcessInfo.processInfo.environment["FRIDAY_PEEK"].flatMap(Int.init) ?? 1

    /// The pill alone, with nothing behind it.
    private static func pill(_ script: Script, _ name: String) {
        let context = PhotoSet().context, bar = BarModel(), all = Int(script.length * 60), (at, of) = part ?? (0, 1)
        let space = BarView<EmptyView>.space, scale = 3840 / space.width, high = Int(space.height * scale / 2) * 2
        let film = Film(name + (part == nil ? "" : "-\(at)"), 3840, high, .clear, context: context)
        for i in 0..<all * (at + 1) / of {
            script.play(Double(i) / 60, on: bar)
            bar.step(1 / 60)
            guard i >= all * at / of else { continue }
            autoreleasepool {
                let renderer = ImageRenderer(content: BarView<EmptyView>(bar, glass: .drawn))
                renderer.scale = scale
                if let image = renderer.cgImage { film.add(.solid(image)) }
            }
        }
        film.end()
    }

    /// The star alone. Its end runs over into its beginning.
    private static func star() {
        Watched.always = true
        let side = 720.0
        struct Alone: View {
            let side: Double
            var body: some View {
                var sky = Sky(center: CGPoint(x: side / 2, y: side / 2), starSize: side * 0.5, light: .ice, isNight: true)
                (sky.energy, sky.flies, sky.weather) = (0.3, true, nil)
                return ZStack { SkyView(sky); LivingStar(.listening(""), light: .ice, voice: 0.12, size: side * 0.5) }.frame(width: side, height: side)
            }
        }
        let window = Studio.window(Alone(side: side), CGSize(width: side, height: side), fine: 3, night: true)
        // Until the sparks are everywhere.
        wait(9)
        let slow = Slow(window, each: 0.12), context = PhotoSet().context, film = Film("star", 2160, 2160, .clear, context: context)
        let length = 480, over = 75
        var first: [CIImage] = []
        // It must end before the edge of the picture.
        let round = CIFilter.radialGradient()
        (round.center, round.radius0, round.radius1) = (CGPoint(x: 1080, y: 1080), 640, 1070)
        (round.color0, round.color1) = (CIColor.white, CIColor.clear)
        let mask = round.outputImage!.cropped(to: CGRect(x: 0, y: 0, width: 2160, height: 2160))
        func whole(_ image: CGImage) -> CIImage { CIImage.solid(image).applyingFilter("CIBlendWithAlphaMask", parameters: [kCIInputBackgroundImageKey: CIImage.empty(), kCIInputMaskImageKey: mask]) }
        slow.begin()
        for i in 0..<length + over {
            autoreleasepool {
                guard let image = slow.next() else { return }
                if i < over { first.append(CIImage(cgImage: image)) } else if i < length { film.add(whole(image)) } else if let early = context.createCGImage(first[i - length], from: first[i - length].extent) {
                    film.add(whole(image).applyingFilter("CIDissolveTransition", parameters: [kCIInputTargetImageKey: whole(early), kCIInputTimeKey: ease(Double(i - length) / Double(over))]))
                }
            }
        }
        film.end()
    }

    /// The lid opens, the screen lights up, and Friday is there.
    private static func macOpen() {
        let set = PhotoSet(), bar = BarModel(), state = DeskState(), script = Script.trip(from: 6.0)
        state.share = 0
        let (window, model) = desk(bar: bar, state: state)
        let book = BookModel(nil, keys: keys, open: 5)
        set.stage.addChildNode(book.node)
        book.node.position = SCNVector3(0, 0, -10)
        // The light of the screen on the keys.
        let shine = SCNNode()
        shine.light = SCNLight()
        (shine.light!.type, shine.light!.color, shine.light!.attenuationStartDistance, shine.light!.attenuationEndDistance) = (.omni, NSColor(srgbRed: 0.45, green: 0.62, blue: 1, alpha: 1), 2, 34)
        shine.position = SCNVector3(0, 9, 4)
        book.node.addChildNode(shine)
        wait(1.5)
        let slow = Slow(window, each: 0.2), film = Film("mac-open", 3840, 2160, context: set.context)
        slow.begin()
        for i in 0..<Int(script.length * 60) {
            autoreleasepool {
                let t = Double(i) / 60
                script.play(t, on: bar)
                bar.step(1 / 60)
                state.share = FridayMocks.part(t, 3.3, 4.3)
                if i == 258 { model.burst += 1 }
                guard i % peek == 0, let image = slow.next() else { return }
                book.screen.diffuse.contents = Stuff.flat(image)
                let lit = FridayMocks.part(t, 2.1, 3.5)
                book.screen.diffuse.intensity = lit
                shine.light!.intensity = 70 * lit
                let open = mix(3, 104, FridayMocks.part(t, 0.3, 3.4))
                book.lid.eulerAngles.x = -(open - 90) * .pi / 180
                Stuff.move(book.shine, turn: mix(-0.5, 0.32, FridayMocks.part(t, 1.0, 4.4)) + 0.012 * t, much: 0.028)
                // First from above and near, then in front of it, then slowly to the pill.
                let a = FridayMocks.part(t, 0, 4.4), b = FridayMocks.part(t, 5.4, 9.4)
                let turn = mix(-0.55, 0, a), up = sin(min(open, 104) * .pi / 180)
                book.node.eulerAngles.y = turn
                // The middle of the thing stays in the middle of the picture, also while it grows.
                look(set, from: SCNVector3(mix(-22, 0, a), mix(mix(50, 24, a), 13, b), mix(mix(158, 168, a), 76, b)), at: SCNVector3(8 * sin(turn), mix(0.4 + 8.4 * up, 4.9, b), mix(mix(2, 0, a), -7, b)), wide: 10.6)
                let night = Night.behind(mix(0.07, 0.02, b), strong: 0.30 + 0.70 * lit)
                film.add(photo(set, over: night.picture(wide.width, wide.height), floor: -1.02, mirror: 0.16 * (1 - b), seed: t))
            }
        }
        film.end()
    }

    /// The iPhone turns in the light while you talk with it. Once on a night sky, and once with nothing behind it.
    /// With `near`, the camera goes to the top of the screen while the island talks. Alone, the phone is always whole.
    private static func phone(_ name: String, _ screens: String, from: Double, near: Bool = false) {
        let set = PhotoSet(), play = Playback((ProcessInfo.processInfo.environment["FRIDAY_SCREENS"] ?? "") + "/\(screens).mov")
        let phone = PhoneModel(nil)
        set.stage.addChildNode(phone.node)
        let film = Film(name, 3840, 2160, context: set.context), alone = Film(name + "-clear", 1620, 2160, .clear, context: set.context)
        // The island story: until just after the answer has closed.
        let length = min(play.length - from - 0.1, near ? 26 : .infinity)
        for i in 0..<Int(length * 60) {
            autoreleasepool {
                let t = Double(i) / 60
                guard i % peek == 0, let screen = play.picture(at: t + from) else { return }
                phone.screen.diffuse.contents = Stuff.flat(set.context.createCGImage(screen, from: screen.extent))
                let come = FridayMocks.part(t, 0, 2.6), go = FridayMocks.part(t, length - 3.2, length)
                let turn = mix(-0.72, 0.0, come) + 0.13 * sin((t - 2.6) * 0.42) * FridayMocks.part(t, 2.0, 5) + 0.42 * go
                phone.node.eulerAngles = SCNVector3(mix(0.10, 0, come) + 0.018 * sin(t * 0.55), turn, 0.012 * sin(t * 0.37))
                phone.node.position = SCNVector3(0, 0.10 * sin(t * 0.8), 0)
                Stuff.move(phone.shine, turn: 0.05 + turn * 0.9, much: 0.035)
                let far = SCNVector3(0, 0, mix(56, 47.5, come))
                look(set, from: far, at: SCNVector3(0, 0, 0))
                var made = set.shot(3840, 2160)
                // Written now: the next photo is taken on the same sheet.
                alone.add(made.transformed(by: CGAffineTransform(translationX: -(3840 - 1620) / 2, y: 0)).cropped(to: CGRect(x: 0, y: 0, width: 1620, height: 2160)))
                if near {
                    let closer = FridayMocks.part(t, 4.0, 7.2) * (1 - FridayMocks.part(t, length - 3.2, length - 0.4))
                    // The island is black: from near, a bright glare on it would look grey.
                    Stuff.move(phone.shine, turn: 0.05 + turn * 0.9, much: mix(0.035, 0.009, closer))
                    look(set, from: SCNVector3(0, mix(0, 3.3, closer), mix(far.z, 28.5, closer)), at: SCNVector3(0, mix(0, 3.5, closer), 0))
                    made = set.shot(3840, 2160)
                }
                let night = Night.behind(0.03, wide: 0.7 + 0.04 * sin(t * 0.3))
                film.add(made.composited(over: night.picture(wide.width, wide.height)).glowing(0.10, 46).grained(t))
            }
        }
        film.end()
        alone.end()
    }

    /// Every colour, one opening out of the star of the one before.
    private static func colors() {
        Desktop.standIn = .clear
        Watched.always = true
        let all = Palette.allCases, context = PhotoSet().context
        let each = 84, turn = 46, size = Studio.size, fine = 2880 / size.width
        let slow = all.map { palette -> Slow in
            let model = made(true, palette, glass: true)
            (model.settings.heyFriday, model.settings.weather) = (true, .none)
            return Slow(Studio.window(Framed { MainWindow(model) }, size, fine: fine, night: true), each: 0.17)
        }
        let film = Film("colors", 3840, 2160, context: context)
        let put = CGAffineTransform(translationX: (3840 - 2880) / 2, y: (2160 - (size.height * fine).rounded()) / 2)
        let star = CGPoint(x: 480 + 0.61 * 2880, y: 1080 + 0.115 * 2160)
        let one = slow[0]
        one.begin()
        func scene(_ at: Int, _ image: CGImage) -> CIImage {
            let light = all[at].light, c = SIMD3(pow(light.r, 2.2), pow(light.g, 2.2), pow(light.b, 2.2)) * 0.085
            let night = Night(glows: [.init(x: 0.1, y: 0.1, wide: 1.3, high: 0.95, color: c), .init(x: -0.75, y: -0.3, wide: 0.7, high: 0.6, color: c * 0.7), .init(x: 0.8, y: -0.2, wide: 0.6, high: 0.6, color: c * 0.55)])
            let back = night.picture(3840, 2160), front = CIImage(cgImage: image).transformed(by: put)
            // Its shadow, and what is behind the glass, softened.
            let shade = front.applyingFilter("CIColorMatrix", parameters: ["inputRVector": CIVector(x: 0, y: 0, z: 0, w: 0), "inputGVector": CIVector(x: 0, y: 0, z: 0, w: 0), "inputBVector": CIVector(x: 0, y: 0, z: 0, w: 0), "inputAVector": CIVector(x: 0, y: 0, z: 0, w: 0.5)]).transformed(by: CGAffineTransform(translationX: 0, y: -50)).applyingGaussianBlur(sigma: 60)
            return front.composited(over: shade.composited(over: back)).cropped(to: CGRect(x: 0, y: 0, width: 3840, height: 2160))
        }
        for i in 0..<each * all.count {
            autoreleasepool {
                let at = i / each, within = i % each, following = (at + 1) % all.count
                guard i % peek == 0, let image = one.next() else { return }
                var picture = scene(at, at == 0 ? image : Studio.picture(slow[at].window) ?? image)
                if within >= each - turn, let new = Studio.picture(slow[following].window) {
                    let open = ease(Double(within - (each - turn)) / Double(turn)) * 3000
                    let hole = CIFilter.radialGradient()
                    (hole.center, hole.radius0, hole.radius1) = (star, Float(max(0, open - 260)), Float(open + 1))
                    (hole.color0, hole.color1) = (CIColor.white, CIColor.clear)
                    picture = scene(following, new).applyingFilter("CIBlendWithAlphaMask", parameters: [kCIInputBackgroundImageKey: picture, kCIInputMaskImageKey: hole.outputImage!.cropped(to: picture.extent)])
                }
                film.add(picture.glowing(0.10, 40).grained(Double(i)))
            }
        }
        film.end()
    }

    /// Six weathers, one after another, in a window as big as the picture.
    private static func weather() {
        Watched.always = true
        let kinds = FridayUI.Settings.Air.allCases.filter { $0 != .season && $0 != .none }, context = PhotoSet().context, each = 156, turn = 50
        let slow = kinds.map { kind -> Slow in
            let model = made(true, .midnight)
            (model.settings.heyFriday, model.settings.weather, model.isFullScreen) = (true, kind, true)
            return Slow(Studio.window(MainWindow(model), CGSize(width: 1280, height: 720), fine: 3, night: true), each: 1.0 / 60)
        }
        // Until it falls everywhere.
        wait(15)
        let ready = slow.map { Slow($0.window, each: 0.17) }
        let film = Film("weather", 3840, 2160, context: context)
        ready[0].begin()
        for i in 0..<each * kinds.count {
            autoreleasepool {
                let at = i / each, within = i % each, following = (at + 1) % kinds.count
                guard i % peek == 0, let first = ready[0].next(), let image = at == 0 ? first : Studio.picture(slow[at].window) else { return }
                var picture = CIImage(cgImage: image)
                if within >= each - turn, let new = Studio.picture(slow[following].window) {
                    picture = picture.applyingFilter("CIDissolveTransition", parameters: [kCIInputTargetImageKey: CIImage(cgImage: new), kCIInputTimeKey: ease(Double(within - (each - turn)) / Double(turn))])
                }
                film.add(picture.grained(Double(i)))
            }
        }
        film.end()
    }
}

/// The soft part of a move has the same name as a part of a film.
enum FridayMocks { static func part(_ t: Double, _ from: Double, _ to: Double) -> Double { ease((t - from) / (to - from)) } }
