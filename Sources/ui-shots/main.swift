import AppKit
import FridayCore
import FridayUI
import ListUI
import StarUI
import SwiftUI

// Draws every screen, with made-up content, into .build/shots. Nothing is shown on the screen.
let folder = URL(filePath: ".build/shots")
try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
let app = NSApplication.shared
app.setActivationPolicy(.prohibited)

@MainActor func made(_ night: Bool, _ palette: Palette = .midnight, glass: Bool = false) -> AppModel {
    var settings = Settings()
    (settings.palette, settings.glass) = (palette, glass)
    settings.look = night ? .night : .day
    settings.brain = "claude"
    let model = AppModel(settings)
    model.permissions = [.accessibility: true, .microphone: true, .screen: false]
    let said: [(String, String, String, Entry.Ending, String, Double, Bool)] = [
        ("What is 48 times 12", "Calculator", "576", .done, "48 times 12 is 576", 2.1, false), ("In Reminders, add milk", "Reminders", "", .done, "Added the reminder milk", 4.4, true),
        ("WhatsApp myself: buy bread", "WhatsApp", "", .done, "Sent to yourself", 6.2, true), ("Tell Alex I'm late on WhatsApp", "WhatsApp", "", .stopped, "I see two chats called Alex", 3.0, true),
        ("Make a note: call the bank", "Notes", "", .done, "The note is written", 1.9, false),
    ]
    model.history = said.enumerated().map { place, one in
        var entry = Entry(said: one.0, app: one.1, ending: one.3, words: one.4, seconds: one.5, usedAI: one.6)
        entry.date = .now.addingTimeInterval(Double(place - said.count) * 5400)
        return entry
    }
    model.learned = [.init(id: "1", words: "make a note: ___", app: "Notes"), .init(id: "2", words: "what is ___", app: "Calculator"), .init(id: "3", words: "in Reminders, add ___", app: "Reminders"), .init(id: "4", words: "in Clock, show the stopwatch", app: "Clock")]
    model.told = ["Your sister is Maya", "You don't like hostels", "You always fly from Mumbai"]
    model.spending = (0..<14).map { day in
        var spent = Spent(day: Calendar.current.date(byAdding: .day, value: day - 13, to: Calendar.current.startOfDay(for: .now))!, brain: "Claude, your key")
        spent.calls = [3, 5, 0, 2, 8, 12, 4, 6, 9, 1, 0, 7, 11, 6][day]; spent.tokensIn = spent.calls * 2100; spent.tokensOut = spent.calls * 160; spent.dollars = Double(spent.calls) * 0.012
        return spent
    }
    model.planUse = PlanUse(fiveHours: .init(used: 0.34, resets: .now.addingTimeInterval(7900)), week: .init(used: 0.76, resets: .now.addingTimeInterval(200_000)), asOf: .now.addingTimeInterval(-240))
    model.services = [
        .init(id: "claude", name: "Claude", about: "Anthropic, with your own key", job: .brain, sends: "Your words and the names of buttons go to Anthropic.", needsKey: true, hasKey: true),
        .init(id: "openai", name: "OpenAI", about: "With your own key", job: .brain, sends: "Your words and the names of buttons go to OpenAI.", needsKey: true, hasKey: false),
        .init(id: "google", name: "Google Gemini", about: "With your own key", job: .brain, sends: "Your words and the names of buttons go to Google.", needsKey: true, hasKey: false),
        .init(id: "elevenLabs", name: "ElevenLabs", about: "Lifelike voices, with your own key", job: .voice, sends: "What Friday says goes to ElevenLabs.", needsKey: true, hasKey: false),
    ]
    model.services += [
        .init(id: "off", name: "None", about: "The brain above is asked again after every few steps", job: .live, sends: "", needsKey: false, hasKey: false),
        .init(id: "live-openai", name: "OpenAI live", about: "One connection that stays open", job: .live, sends: "", needsKey: true, hasKey: false),
        .init(id: "live-google", name: "Google live", about: "One connection that stays open", job: .live, sends: "", needsKey: true, hasKey: true),
    ]
    if CommandLine.arguments.contains("live") { (model.settings.live, model.settings.talksLive) = ("live-google", true) }
    model.services[0].models = [.init(id: "claude-opus-5-6", name: "Opus 5.6", about: "Smart, and quick enough")]
    if CommandLine.arguments.contains("answer") { (model.said, model.answer) = ("Why is the sky blue?", "Sunlight is a mix of all colours. The air scatters the short blue waves much more than the long red ones, so blue light reaches your eyes from every side.") }
    model.voices = [("af_heart", "Heart", "Warm, American"), ("af_bella", "Bella", "Bright, American"), ("am_michael", "Michael", "Calm, American"), ("am_fenrir", "Fenrir", "Deep, American"), ("bf_emma", "Emma", "Clear, British"), ("bm_george", "George", "Steady, British")]
    model.speechReady = 1
    model.local = [
        .init(id: "parakeet", name: "Parakeet Redux", about: "Small and quick. English and 24 more European languages.", job: .ears, megabytes: 220, state: .here),
        .init(id: "ultra", name: "Parakeet Ultra", about: "Makes the fewest mistakes. The same 25 languages.", job: .ears, megabytes: 630, state: .coming(0.42)),
        .init(id: "apple", name: "Apple", about: "For Hindi, Marathi and many more. The language must be added in the Mac's Dictation settings.", job: .ears, megabytes: 0, state: .builtIn),
        .init(id: "kokoro", name: "Kokoro", about: "The most natural. English, with 7 voices.", job: .voice, megabytes: 750, state: .here),
        .init(id: "phonon", name: "Phonon", about: "Small and quick. English, with 4 voices.", job: .voice, megabytes: 175, state: .here),
        .init(id: "supertonic", name: "Supertonic 3", about: "31 languages, Hindi too, with 6 voices.", job: .voice, megabytes: 220, state: .absent),
        .init(id: "mac", name: "The Mac's voice", about: "Simple, and always there.", job: .voice, megabytes: 0, state: .builtIn),
    ]
    model.playing = nil
    if CommandLine.arguments.contains("iphone") { (model.settings.iPhone, model.iPhone) = (true, PairedPhone(code: "friday-pair://1?key=THIS-IS-ONLY-A-PICTURE-AND-OPENS-NOTHING-0000&mac=Mac")) }
    return model
}

/// A made-up trip, up to the line that is going.
func trip(_ going: Int) -> [Errand.Line] {
    let all = [
        ("Web", "Flights to Paris on 3 March", "google.com is open"), ("You", "Which flight do you want, and when does it leave?", "You said the 9:40 with Air France"), ("Calendar", "Flight to Paris, 3 March at 9:40", "Added"),
        ("Calendar", "Check in at the hotel, 3 March at 15:00", "Added"), ("Notes", "Make a note: Paris, 3 to 7 March", "The note is written"), ("Calendar", "Flight home, 7 March at 18:20", "Added"),
        ("Reminders", "Pack for Paris, 2 March at 18:00", "Added"), ("Reminders", "Print the tickets, 2 March at 19:00", "I couldn't find the button Add"), ("WhatsApp", "Tell Maya: I land in Paris on 3 March at 11:55", "Sent"),
    ]
    return all.enumerated().map { place, one in
        let number = place + 1
        var line = Errand.Line(id: number, place: one.0, words: one.1, state: number < going ? .done : number == going ? .going : .waiting, proof: number < going ? one.2 : nil)
        if going == 99, number == 8 { line.state = .failed }
        return line
    }
}

@MainActor func shoot(_ view: some View, _ name: String, _ size: CGSize, night: Bool) {
    let host = NSHostingView(rootView: view)
    host.frame = CGRect(origin: .zero, size: size)
    let window = NSWindow(contentRect: host.frame, styleMask: [.borderless], backing: .buffered, defer: false)
    window.appearance = NSAppearance(named: night ? .darkAqua : .aqua)
    window.contentView = host
    host.layoutSubtreeIfNeeded()
    RunLoop.main.run(until: .now + 0.5)
    guard let map = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: Int(size.width * 2), pixelsHigh: Int(size.height * 2), bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0) else { return }
    map.size = size
    host.cacheDisplay(in: host.bounds, to: map)
    try? map.representation(using: .png, properties: [:])?.write(to: folder.appending(path: "\(name)-\(night ? "night" : "day").png"))
}

/// The Mac pulls a window with a title back onto the screen. This one stays where it is put.
final class FarWindow: NSWindow {
    override func constrainFrameRect(_ frameRect: NSRect, to screen: NSScreen?) -> NSRect { frameRect }
}

/// Real windows, as the Mac draws them, but outside the screen. All of them first, and one wait for all.
var waiting: [(name: String, window: NSWindow)] = []

@MainActor func place(_ view: some View, _ name: String, _ size: CGSize = CGSize(width: 800, height: 560), night: Bool) {
    let spot = NSRect(x: -30000 - Double(waiting.count) * 2000, y: 0, width: size.width, height: size.height)
    // A made-up desktop behind it, for the glass to show.
    let desk = FarWindow(contentRect: spot.insetBy(dx: -40, dy: -40), styleMask: [.borderless], backing: .buffered, defer: false)
    desk.contentView = NSHostingView(rootView: MeshGradient(width: 3, height: 3, points: [[0, 0], [0.5, 0], [1, 0], [0, 0.5], [0.4, 0.6], [1, 0.4], [0, 1], [0.6, 1], [1, 1]], colors: [
        Color(red: 0.10, green: 0.22, blue: 0.55), Color(red: 0.22, green: 0.45, blue: 0.88), Color(red: 0.55, green: 0.75, blue: 0.96), Color(red: 0.35, green: 0.20, blue: 0.62), Color(red: 0.82, green: 0.40, blue: 0.62), Color(red: 0.96, green: 0.66, blue: 0.48), Color(red: 0.12, green: 0.10, blue: 0.32), Color(red: 0.62, green: 0.24, blue: 0.50), Color(red: 0.98, green: 0.80, blue: 0.55),
    ]).ignoresSafeArea())
    let window = FarWindow(contentRect: spot, styleMask: [.titled, .closable, .miniaturizable, .resizable, .fullSizeContentView], backing: .buffered, defer: false)
    window.titleVisibility = .hidden
    window.titlebarAppearsTransparent = true
    window.toolbar = NSToolbar()
    window.toolbarStyle = .unified
    window.isOpaque = false
    window.backgroundColor = .clear
    window.appearance = NSAppearance(named: night ? .darkAqua : .aqua)
    window.contentView = NSHostingView(rootView: view)
    window.isReleasedWhenClosed = false
    for one in [desk, window] { one.setFrameOrigin(one == desk ? NSPoint(x: spot.minX - 40, y: -40) : spot.origin); one.alphaValue = 0; one.orderBack(nil) }
    // Seen by nobody until it is certain that it is outside every screen.
    for one in [desk, window] {
        guard !NSScreen.screens.contains(where: { $0.frame.intersects(one.frame) }) else { print("it would show on the screen, so I stopped"); exit(1) }
        one.alphaValue = 1
    }
    waiting.append((name, window))
    desks.append(desk)
}
var desks: [NSWindow] = []

@MainActor func takeAll(after seconds: Double = 2) {
    RunLoop.main.run(until: .now + seconds)
    typealias Take = @convention(c) (CGRect, CFArray, UInt32) -> Unmanaged<CGImage>?
    let take = unsafeBitCast(dlsym(UnsafeMutableRawPointer(bitPattern: -2), "CGWindowListCreateImageFromArray"), to: Take.self)
    let top = NSScreen.screens[0].frame.maxY
    for (place, (name, window)) in waiting.enumerated() {
        let spot = CGRect(x: window.frame.minX - 24, y: top - window.frame.maxY - 24, width: window.frame.width + 48, height: window.frame.height + 48)
        guard !NSScreen.screens.contains(where: { $0.frame.intersects(window.frame) }) else { print("it came onto the screen, so I stopped"); exit(1) }
        // Only my own two windows, never what else is open.
        var mine = [window, desks[place]].map { UnsafeRawPointer(bitPattern: $0.windowNumber) }
        guard let image = take(.null, CFArrayCreate(nil, &mine, 2, nil), 0)?.takeRetainedValue() else { print("no picture of \(name)"); continue }
        try? NSBitmapImageRep(cgImage: image).representation(using: .png, properties: [:])?.write(to: folder.appending(path: "\(name).png"))
    }
    exit(0)
}

if CommandLine.arguments.contains("iphone") {
    app.setActivationPolicy(.accessory)
    for night in [true, false] {
        let model = made(night)
        model.page = .iPhone
        place(MainWindow(model), "iphone-\(night ? "night" : "day")", night: night)
    }
    takeAll()
}
if CommandLine.arguments.contains("themes") {
    app.setActivationPolicy(.accessory)
    @MainActor func one(_ palette: Palette, _ night: Bool, _ glass: Bool, _ page: Page) {
        let model = made(night, palette, glass: glass)
        model.page = page
        place(MainWindow(model), "theme-\(palette.rawValue)-\(glass ? "glass" : "solid")-\(night ? "night" : "day")-\(page.rawValue)", night: night)
    }
    one(.midnight, true, false, .home); one(.midnight, true, true, .home); one(.midnight, false, false, .home); one(.midnight, true, false, .general)
    one(.carbon, true, false, .home); one(.carbon, true, true, .voice); one(.lavender, false, false, .home); one(.lavender, false, false, .general)
    one(.indigo, true, false, .home); one(.purple, true, false, .home); one(.purple, true, true, .home); one(.indigo, false, true, .home)
    one(.ocean, true, true, .home); one(.rose, false, true, .home); one(.sand, false, false, .home); one(.ocean, false, false, .brain)
    takeAll()
}
// Every theme on glass, over desktops as the Mac blurs them: the theme must win. The brown is from a real screenshot.
if CommandLine.arguments.dropFirst().first == "glass" {
    app.setActivationPolicy(.accessory)
    let night = !CommandLine.arguments.contains("day")
    let desktops: [(String, Double, Double, Double)] = night ? [("brown", 70, 55, 34), ("blue", 34, 56, 112), ("bright", 118, 118, 118)] : [("brown", 222, 200, 176), ("blue", 176, 200, 236), ("bright", 250, 250, 250)]
    let (name, r, g, b) = desktops.first { CommandLine.arguments.contains($0.0) } ?? desktops[0]
    Desktop.standIn = Color(red: r / 255, green: g / 255, blue: b / 255)
    for palette in Palette.allCases {
        let model = made(night, palette, glass: true)
        model.page = .general
        place(MainWindow(model), "glass-\(night ? "night" : "day")-\(name)-\(palette.rawValue)", night: night)
    }
    takeAll()
}
let only = CommandLine.arguments.dropFirst()
// For the website: every page and every colour, 3840 pixels wide, with nothing behind them.
if only.first == "studio" {
    app.setActivationPolicy(.accessory)
    Watched.always = true
    var made4K: [(String, NSWindow)] = []
    @MainActor func one(_ name: String, _ palette: Palette = .midnight, night: Bool = true, glass: Bool = false, page: Page = .home, change: (AppModel) -> Void = { _ in }) {
        guard only.count == 1 || only.dropFirst().contains(where: name.contains) else { return }
        let model = made(night, palette, glass: glass)
        // No snow here: a flake may land on a word.
        (model.page, model.settings.heyFriday, model.settings.weather) = (page, true, .none)
        change(model)
        made4K.append((name, Studio.window(Framed(night: night) { MainWindow(model) }, night: night)))
    }
    // On glass, the page behind it is what shows through.
    Desktop.standIn = .clear
    for page in [Page.home, .learned, .activity, .general, .voice, .privacy] { one("window-\(page.rawValue)", page: page); one("glass-\(page.rawValue)", glass: true, page: page) }
    for palette in Palette.allCases { one("theme-\(palette.rawValue)", palette); one("day-\(palette.rawValue)", palette, night: false) }
    RunLoop.main.run(until: .now + 3)
    for (name, window) in made4K { if let image = Studio.picture(window) { Studio.save(image, name); print(name, image.width, image.height) } }
    exit(0)
}
// Pictures and films of whole devices, for the website.
if only.first == "shoot" {
    app.setActivationPolicy(.accessory)
    Shoot.pictures(Array(only.dropFirst()))
    exit(0)
}
if only.first == "film" {
    app.setActivationPolicy(.accessory)
    Shoot.films(Array(only.dropFirst()))
    exit(0)
}
if only.first == "site" {
    app.setActivationPolicy(.accessory)
    Site.pictures(Array(only.dropFirst()))
    exit(0)
}
if only.first == "room" {
    app.setActivationPolicy(.accessory)
    Room.pictures(Array(only.dropFirst()))
    exit(0)
}
// The star, the sparks and the snow, a few moments after another. Only real windows show them.
if only.first == "sky" {
    app.setActivationPolicy(.accessory)
    Watched.always = true
    let late = only.contains("late")
    for (night, palette) in [(true, Palette.midnight), (false, .lavender)] {
        let model = made(night, palette)
        place(MainWindow(model), "sky-\(night ? "night" : "day")", night: night)
        DispatchQueue.main.asyncAfter(deadline: .now() + (late ? 1.0 : 2.9)) { model.burst += 1 }
    }
    let page = made(true)
    page.page = .voice
    place(MainWindow(page), "sky-page", night: true)
    takeAll(after: 3.7)
}
// Every weather, by night and by day. "general": the page where you pick it. "wide": as big as a screen.
if only.first == "weather" {
    app.setActivationPolicy(.accessory)
    Watched.always = true
    let wide = only.contains("wide")
    for night in wide ? [true] : [true, false] {
        for air in Settings.Air.allCases where air != .season && air != .none {
            let model = made(night, only.compactMap(Palette.init).first ?? .midnight, glass: only.contains("glass"))
            (model.settings.weather, model.page, model.isFullScreen) = (air, only.contains("general") ? .general : .home, wide)
            place(MainWindow(model), "weather-\(air.rawValue)-\(night ? "night" : "day")\(only.contains("general") ? "-general" : "")", wide ? CGSize(width: 1710, height: 1070) : CGSize(width: 800, height: only.contains("general") ? 1000 : 560), night: night)
        }
    }
    takeAll(after: only.contains("late") ? 14 : 3)
}
if only.first == "rest" {
    app.setActivationPolicy(.accessory)
    func used() -> Double { var now = rusage(); getrusage(RUSAGE_SELF, &now); return Double(now.ru_utime.tv_sec + now.ru_stime.tv_sec) + Double(now.ru_utime.tv_usec + now.ru_stime.tv_usec) / 1e6 }
    func measure(_ what: String) {
        RunLoop.main.run(until: .now + 1)
        let start = used()
        RunLoop.main.run(until: .now + 5)
        print("\(what): \(((used() - start) / 5 * 100).formatted(.number.precision(.fractionLength(1)))) % of one core")
    }
    let model = made(true)
    Watched.always = true
    // It counts as working, so the star moves in a window that isn't in use too.
    if !only.contains("calm") { model.bar = .thinking("hi") }
    place(MainWindow(model), "rest", night: true)
    let window = waiting[0].window
    measure("on the screen's list, visible: \(window.occlusionState.contains(.visible))")
    model.page = .voice
    measure("another page, with snow")
    for air in Settings.Air.allCases where air != .season { model.settings.weather = air; measure("weather: \(air.rawValue)") }
    model.page = .general
    measure("the page with the small pictures")
    Watched.always = false
    window.orderOut(nil)
    measure("closed, visible: \(window.occlusionState.contains(.visible))")
    exit(0)
}
if only.first == "icon" {
    // At 512 points twice as sharp: 1024 pixels.
    shoot(IconArt().scaleEffect(0.5).frame(width: 512, height: 512), "icon", CGSize(width: 512, height: 512), night: true)
    exit(0)
}
// As big as a whole screen, in full screen.
if only.first == "full" {
    app.setActivationPolicy(.accessory)
    Watched.always = true
    for page in [Page.home, .learned, .general, .voice, .usage, .activity] {
        let model = made(true, page == .learned ? .indigo : .midnight, glass: page == .learned)
        (model.page, model.isFullScreen) = (page, true)
        place(MainWindow(model), "full-\(page.rawValue)", CGSize(width: 1710, height: 1070), night: true)
    }
    takeAll()
}
/// A made-up desktop behind the pills.
let desk = LinearGradient(colors: [Color(red: 0.16, green: 0.22, blue: 0.42), Color(red: 0.44, green: 0.3, blue: 0.46), Color(red: 0.83, green: 0.55, blue: 0.42)], startPoint: .topLeading, endPoint: .bottomTrailing)

/// The pill in every moment of a trip: over the Mac's apps, and over other apps on the iPhone.
@MainActor func pills() {
    let model = made(true)
    model.apps = [("com.apple.iCal", "Calendar"), ("com.apple.reminders", "Reminders"), ("com.apple.Notes", "Notes"), ("net.whatsapp.WhatsApp", "WhatsApp")]
    func mac(_ state: BarState, _ lines: [Errand.Line]) -> some View {
        let bar = BarModel()
        bar.icon = { model.icon(of: $0) }
        bar.show(state, trail: Trail(lines))
        for _ in 0..<160 { bar.step(1 / 60) }
        return BarView(bar, glass: .drawn) { desk.blur(radius: 20) }.frame(width: 520, height: 230).frame(height: state.isTall ? 150 : 70, alignment: .bottom).offset(y: 20).clipped()
    }
    func now(_ step: Int) -> BarState { let line = trip(step)[step - 1]; return .working("\(line.place): \(line.title)", proven: step - 1, of: 9) }
    let fine = trip(100).map { line in var line = line; line.state = .done; return line }
    shoot(VStack(spacing: 6) {
        mac(now(1), trip(1)); mac(now(4), trip(4)); mac(now(7), trip(7))
        mac(.asking(Ask("Send to Maya?", message: "I land in Paris on 3 March at 11:55", yes: "Send", sends: true, place: "WhatsApp", ears: .open)), trip(9))
        mac(.done("All 9 steps are done"), fine)
    }.frame(width: 560, height: 480).background(desk), "pill-mac", CGSize(width: 560, height: 480), night: true)
    var written = fine
    written[8].yours = "You press send"
    func phone(_ glance: StarGlance, _ lines: [Errand.Line], turns: Int = 2) -> some View { GlancePill(glance, trail: Trail(lines), turns: turns, form: .pill).frame(width: 361).environment(\.colorScheme, .dark) }
    shoot(VStack(spacing: 14) { phone(.working, trip(1)); phone(.working, trip(4)); phone(.working, trip(7), turns: 3); phone(.failed, trip(99)); phone(.done, written); phone(.done, fine) }.frame(width: 401, height: 560).background(desk), "pill-phone", CGSize(width: 401, height: 560), night: true)
    for night in [true, false] {
        let theme = Theme(.midnight, isNight: night)
        shoot(HStack(alignment: .top, spacing: 22) {
            ForEach([4, 9, 99], id: \.self) { step in ListCard(trip(step), isOver: step == 99, isPhone: true).background(theme.card, in: .rect(cornerRadius: 26, style: .continuous)).frame(width: 353) }
        }.padding(22).frame(width: 1150, height: 560, alignment: .top).background(theme.ground).environment(\.theme, theme).environment(\.colorScheme, night ? .dark : .light).foregroundStyle(theme.words), "card-phone", CGSize(width: 1150, height: 560), night: night)
    }
}
extension BarState { var isTall: Bool { if case .asking = self { true } else { false } } }
/// Every way the pill asks.
@MainActor func asks() {
    let model = made(true)
    model.apps = [("com.apple.iCal", "Calendar"), ("com.apple.Notes", "Notes"), ("net.whatsapp.WhatsApp", "WhatsApp")]
    let long = "I land in Paris on 3 March at 11:55 with Air France and stay until the 7th. Can you pick me up, or shall I take the train to your place? I bring the coffee you asked for."
    let all: [Ask] = [
        Ask("Move dinner to 8 pm?", place: "Calendar", ears: .open), Ask("Send to Maya?", message: "I land in Paris on 3 March", yes: "Send", sends: true, place: "WhatsApp", ears: .open),
        Ask("Send to Maya?", message: "I land in Paris on 3 March", yes: "Send", sends: true, place: "WhatsApp", ears: .notYou, onlyYou: true), Ask("Send to Maya?", message: "I land in Paris on 3 March", yes: "Send", sends: true, place: "WhatsApp", ears: .soon),
        Ask("Send to Maya?", message: long, yes: "Send", sends: true, place: "WhatsApp", ears: .open), Ask("Which day?", choices: ["Monday", "Tuesday"], place: "Calendar", ears: .open),
        Ask("May I delete?", message: "I would press button \u{201C}Delete\u{201D} in \u{201C}Notes\u{201D}. It says: \u{201C}Shopping list\u{201D}", yes: "Delete", place: "Notes", ears: .byHand), Ask("Where are you flying from?", message: "Your iPhone asks you too", yes: "Answer", place: "Web"),
    ]
    func pill(_ ask: Ask) -> some View {
        let bar = BarModel()
        bar.icon = { model.icon(of: $0) }
        bar.voice = 0.6
        bar.show(.asking(ask))
        for _ in 0..<(ask.ears == .soon ? 50 : 160) { bar.step(1 / 60) }
        return BarView(bar, glass: .drawn) { desk.blur(radius: 20) }.frame(width: 460, height: 230).frame(height: 176, alignment: .bottom).clipped()
    }
    let size = CGSize(width: 940, height: 730)
    shoot(LazyVGrid(columns: [GridItem(.fixed(460)), GridItem(.fixed(460))], spacing: 6) { ForEach(all, id: \.self) { pill($0) } }.frame(width: size.width, height: size.height).background(desk), "pill-asks", size, night: true)
}
if only.first == "pills" { pills(); exit(0) }
if only.first == "asks" { asks(); exit(0) }

let size = CGSize(width: 800, height: 560)
for night in [true, false] {
    for page in Page.allCases where only.isEmpty || only.contains(page.rawValue) {
        let model = made(night)
        model.page = page
        // Long pages are drawn whole.
        shoot(MainWindow(model), page.rawValue, page == .privacy ? CGSize(width: 800, height: 1300) : [.voice, .safety, .general].contains(page) ? CGSize(width: 800, height: 1000) : size, night: night)
    }
    if only.isEmpty || only.contains("working") {
        let model = made(night)
        model.bar = .working("Typing the message", proven: 2, of: 4)
        model.said = "Tell Maya on WhatsApp I'll be late"
        model.steps = [.init(id: 1, words: "Opened WhatsApp", seconds: 0.8), .init(id: 2, words: "Opened Maya", seconds: 1.1)]
        model.next = "Typing the message"
        shoot(MainWindow(model), "working", size, night: night)
        model.bar = .asking(Ask("Send to Maya?", message: "I'll be late", yes: "Send", sends: true, place: "WhatsApp", ears: .open))
        model.steps.append(.init(id: 3, words: "Typed in Message", seconds: 0.4))
        var question = Question(risk: .send, description: "")
        (question.who, question.what) = ("Maya", "I'll be ten minutes late")
        model.question = question
        shoot(MainWindow(model), "asking", size, night: night)
    }
    if only.isEmpty || only.contains("list") {
        for (name, going) in [("list-start", 2), ("list", 6), ("list-send", 9), ("list-end", 99)] {
            let model = made(night)
            model.apps = [("com.apple.iCal", "Calendar"), ("com.apple.reminders", "Reminders"), ("com.apple.Notes", "Notes"), ("net.whatsapp.WhatsApp", "WhatsApp")]
            model.said = "Plan my trip to Paris from 3 to 7 March, and tell Maya on WhatsApp"
            model.list = trip(going)
            if going < 99 {
                model.bar = .working("Calendar: Typed the time", proven: going - 1, of: 9)
                model.next = "Next step"
                if going == 9 {
                    var question = Question(risk: .send, description: "")
                    (question.who, question.what) = ("Maya", "I land in Paris on 3 March at 11:55")
                    (model.question, model.bar) = (question, .asking(Ask("Send to Maya?", message: question.what!, yes: "Send", sends: true, place: "WhatsApp", ears: .open)))
                }
                if going == 6 { model.steps = [.init(id: 0, words: "Typed 09:40 as the start", seconds: 1)] }
            } else {
                model.listEnd = "8 of 9 steps are done. In Reminders, print the tickets didn't work: I couldn't find the button Add"
                model.bar = .stopped(model.listEnd!)
            }
            shoot(MainWindow(model), name, size, night: night)
        }
    }
    if only.isEmpty || only.contains("welcome") {
        let model = made(night)
        model.isSetUp = false
        shoot(MainWindow(model), "welcome", size, night: night)
    }
    if only.isEmpty || only.contains("menu") { shoot(MenuPanel(made(night), open: { _ in }, quit: {}), "menu", CGSize(width: 300, height: 262), night: night) }
}
exit(0)
