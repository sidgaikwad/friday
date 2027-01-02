import AppKit
import Carbon.HIToolbox
import FridayCore

/// An app that Friday's hands may touch. There is no way to make another one from
/// outside this file: there are the ones listed here, and apps that `other` lets through.
public struct AllowedApp: Sendable {
    /// What a plan calls it.
    let name: String
    let bundleID: String
    /// Whatever a plan or permit says, these hands press Send here only for the person and the words you said yes to, and never Return.
    let isStrict: Bool

    public static let practice = AllowedApp(name: "Chat", bundleID: "dev.friday.practice")
    public static let calculator = AllowedApp(name: "Calculator", bundleID: "com.apple.calculator")
    public static let notes = AllowedApp(name: "Notes", bundleID: "com.apple.Notes")

    public static let whatsapp = AllowedApp(name: "WhatsApp", bundleID: "net.whatsapp.WhatsApp", isStrict: true)

    /// Some apps don't name what Friday needs, or show more than it should see.
    func tidied(_ window: Node<Element>, known: [Element: String] = [:], asked: [String] = []) -> Node<Element> {
        switch bundleID {
        case Self.calculator.bundleID: CalculatorWindow.named(window)
        case Self.notes.bundleID: NotesWindow.onlyWhatIsNeeded(window)
        case Self.whatsapp.bundleID: WhatsAppWindow.onlyWhatIsNeeded(window, asked: asked)
        default: isPrepared ? window : OtherWindow.named(window) { known[$0] }
        }
    }

    /// An app nobody prepared. `nil` for the ones that Friday never touches, and for the ones it knows better.
    public static func other(_ app: InstalledApp) -> AllowedApp? {
        let known = [practice, calculator, notes, whatsapp].map(\.bundleID)
        guard !InstalledApp.isNever(app.bundleID), !known.contains(app.bundleID) else { return nil }
        return AllowedApp(name: app.name, bundleID: app.bundleID, isPrepared: false)
    }

    let isPrepared: Bool

    private init(name: String, bundleID: String, isStrict: Bool = false, isPrepared: Bool = true) {
        self.isPrepared = isPrepared
        self.isStrict = isStrict
        self.name = name
        self.bundleID = bundleID
    }
}

/// Reads, presses and types in one real app.
public final class AppHands {
    private enum Home {
        case app(AllowedApp, at: URL)
        /// The window checks itself. It isn't in front then, so that isn't asked.
        case thisProcess
    }

    private let home: Home
    private let stop: StopSignal
    private var pid: pid_t?
    /// What the last look found, by `Item.id`.
    private var shown: [Int: (element: Element, item: Item)] = [:]
    private var ids: [Identity: Int] = [:]
    /// Your name in WhatsApp, once it was on the screen.
    private var yourName: String?
    /// The people and groups this task is about. Your own chat may be one of them, under its real name.
    public var asked: [String] = []
    /// What Friday just sent, and how many messages like it were there before.
    private var sent: (words: String, before: Int)?
    /// Names that a picture gave to buttons without one.
    private var learned: [Element: String] = [:]
    private var numbered: [Int: Element] = [:]
    /// Your last yes. It is used up by one press.
    private var approved: (who: String, what: String)?

    /// A list may use one row again for another chat, so the name and place count too.
    private struct Identity: Hashable {
        let element: Element
        let kind: Item.Kind
        let name: String
        let index: Int?
    }

    public init(_ app: AllowedApp, at url: URL, stop: StopSignal) {
        home = .app(app, at: url)
        self.stop = stop
    }

    private init(stop: StopSignal) {
        home = .thisProcess
        self.stop = stop
        pid = getpid()
    }

    /// Works on the windows of the program that calls it, for a window's check of itself.
    public static func forThisProcess(stop: StopSignal = StopSignal()) -> AppHands { AppHands(stop: stop) }

    // MARK: Opening

    public func open(_ name: String) async throws {
        try await bringUp(name)
        if isStrict { try await showChats() }
    }

    /// WhatsApp opens on the page you left. People are found only from the chats, so Friday goes there first.
    private func showChats() async throws {
        for round in 0..<40 {
            try stop.check()
            var left = 3000
            if let now = try? window().node(&left) {
                if WhatsAppWindow.showsChats(now) { return }
                // It may still be loading. Then the button isn't needed.
                if [3, 20].contains(round) { try? WhatsAppWindow.chatsButton(now)?.press() }
            }
            try await Task.sleep(for: .milliseconds(100))
        }
        throw NothingDone("WhatsApp shows another page, and I couldn't get to your chats. Click Chats there and ask me again")
    }

    /// Only opens it, and leaves it on the page it shows.
    public func bringUp(_ name: String) async throws {
        try stop.check()
        guard case .app(let app, let url) = home else { return }
        guard name == app.name else { throw NothingDone("my hands can't reach \(name)") }
        guard Bundle(url: url)?.bundleIdentifier == app.bundleID else { throw NothingDone("\(url.lastPathComponent) isn't the app I expected") }
        let how = NSWorkspace.OpenConfiguration()
        how.activates = true
        let running = try await NSWorkspace.shared.openApplication(at: url, configuration: how)
        guard running.bundleIdentifier == app.bundleID else { throw NothingDone("another app opened instead") }
        pid = running.processIdentifier
        for _ in 0..<50 {
            try stop.check()
            if isInFront(), (try? window()) != nil { return }
            try? Element.app(running.processIdentifier).set("AXFrontmost", kCFBooleanTrue)
            try await Task.sleep(for: .milliseconds(100))
        }
        throw Element.Failed(description: "it didn't come to the front")
    }

    // MARK: Looking

    /// Everything in the app's window, for finding out how a new app is built.
    /// The app is started behind the others if it isn't open. Nothing is pressed.
    /// A window on another desktop can't be read, so it waits up to 10 minutes for you to bring it up.
    public static func describe(_ app: AllowedApp, at url: URL) async throws -> String {
        let how = NSWorkspace.OpenConfiguration()
        how.activates = false
        let running = try await NSWorkspace.shared.openApplication(at: url, configuration: how)
        guard running.bundleIdentifier == app.bundleID else { throw NothingDone("another app opened instead") }
        for _ in 0..<2000 {
            if let window = try? Element.app(running.processIdentifier).elements("AXWindows")?.first {
                try await Task.sleep(for: .milliseconds(500))
                var left = 3000
                let node = try window.node(&left)
                switch app.bundleID {
                case AllowedApp.notes.bundleID: return NotesWindow.outline(node) { $0.aboutItsWords() }
                case AllowedApp.whatsapp.bundleID: return WhatsAppWindow.about(node) + "\n" + Discreet.outline(node) { $0.aboutItsPlace() + ($1 ? " " + $0.aboutItsWords() : "") }
                default: return node.outline()
                }
            }
            try await Task.sleep(for: .milliseconds(300))
        }
        throw NothingDone("it showed no window")
    }

    /// For finding out why an unknown app didn't work: how its window is built, without your words.
    public static func describeOther(_ app: InstalledApp) async throws -> String {
        guard let allowed = AllowedApp.other(app) else { throw NothingDone("I never touch that") }
        let hands = AppHands(allowed, at: app.url, stop: StopSignal())
        try await hands.open(app.name)
        var left = 3000
        let start = ContinuousClock.now
        let node = try hands.window().node(&left)
        let windowTime = ContinuousClock.now - start
        let menus = try Element.app(hands.pid ?? 0).menuItems().count
        return "window \(windowTime), all \(ContinuousClock.now - start), \(3000 - left) things, \(menus) commands\n" + Discreet.outline(node)
    }

    public func read() throws -> Screen {
        try stop.check()
        var left = 3000
        var node = try window().node(&left)
        var arrived: Item?
        if isStrict {
            yourName = WhatsAppWindow.yourName(in: node) ?? yourName
            // Messages stay hidden, except for the one that Friday sent itself: it proves that it was sent.
            if let sent, WhatsAppWindow.count(sent.words, in: node) > sent.before { arrived = Item(.text, sent.words) }
        }
        if case .app(let app, _) = home { node = app.tidied(node, asked: asked) }
        var found = WindowReader.read(node, deep: isUnknown)
        if isUnknown, let pid {
            found += try Element.app(pid).menuItems().map { .init(item: Item(.menuitem, $0.name), handle: $0.handle) }
        }
        shown = [:]
        return Screen(try found.map { found in
            var item = found.item
            // Plain words can't be pressed, so they get no id.
            guard item.kind != .text, item.kind != .title, item.kind != .display else { return item }
            let index = item.kind == .row ? try found.handle.value("AXIndex") as? Int : nil
            let identity = Identity(element: found.handle, kind: item.kind, name: item.name, index: index)
            let id = ids[identity] ?? ids.count + 1
            ids[identity] = id
            item.id = id
            shown[id] = (found.handle, item)
            return item
        } + (arrived.map { [$0] } ?? []))
    }

    func window() throws -> Element {
        guard let pid else { throw Element.Failed(description: "no app is open yet") }
        let app = Element.app(pid)
        if let window = try app.element("AXFocusedWindow") ?? app.element("AXMainWindow") { return window }
        let windows = try app.elements("AXWindows") ?? []
        guard windows.count == 1 else { throw Element.Failed(description: "it has \(windows.count) windows and none is in front") }
        return windows[0]
    }

    // MARK: Pressing

    public func pressNow(_ id: Int) throws {
        let (element, item) = try stillThere(id)
        if item.name.hasPrefix(OtherWindow.unnamedButton) { throw NothingDone("I don't know what this button does") }
        if isStrict, item.kind != .row { try getReadyToSend(item) }
        try stop.check()
        if item.kind == .row, !isStrict {
            do { try element.set("AXSelected", kCFBooleanTrue) } catch where isUnknown {
                do { try element.press() } catch is Element.NothingPressed { throw NothingDone("it can't be pressed") }
            }
        } else {
            do { try element.press() } catch is Element.NothingPressed { throw NothingDone("it can't be pressed") }
        }
    }

    /// The title is the first line of a note, so the box proves that the right one is open.
    public func openNote(_ name: String) async throws -> String? {
        guard case .app(let app, _) = home, app.bundleID == AllowedApp.notes.bundleID else { return "I can't look for a note here" }
        try stop.check()
        var left = 3000
        let rows = NotesWindow.rows(try window().node(&left)), (place, why) = NoteName.find(name, among: rows.map(\.title))
        guard let place else { return why }
        guard isInFront() else { throw NothingDone("the app isn't in front any more") }
        try rows[place].handle.set("AXSelected", kCFBooleanTrue)
        for _ in 0..<30 {
            try stop.check()
            var left = 3000
            let note = WindowReader.read(NotesWindow.onlyWhatIsNeeded(try window().node(&left))).first { $0.item.kind == .field }?.item.value
            if let note, mightBe(String(note.drop(while: \.isWhitespace).prefix { !$0.isNewline }), name) { return nil }
            try await Task.sleep(for: .milliseconds(100))
        }
        return "I picked the note called \(name), and it didn't open"
    }

    /// Call this when you said yes to a question. Without it, nothing is sent in a strict app.
    public func approve(_ question: Question) {
        approved = question.who.flatMap { who in question.what.map { (who, $0) } }
    }

    /// The last look before Send in WhatsApp. It must be the chat you said yes to, with those very words in its box.
    private func getReadyToSend(_ item: Item) throws {
        guard item.kind == .button, item.name == "Send" else { throw NothingDone("in this app I only open chats, type and send") }
        guard let yes = approved else { throw NothingDone("you haven't said yes to this") }
        approved = nil
        var left = 3000
        let raw = try window().node(&left)
        let now = WindowReader.read(WhatsAppWindow.onlyWhatIsNeeded(raw, asked: asked)).map(\.item)
        guard now.filter({ $0.kind == .title }).map(\.name) == [yes.who], now.contains(where: { $0.kind == .button && $0.name == "Send" }) else {
            throw NothingDone("this isn't the chat you said yes to any more")
        }
        guard let words = now.first(where: { $0.kind == .field && $0.name == "Message" })?.value, !words.isEmpty else { throw NothingDone("the message box is empty") }
        guard words == yes.what else { throw NothingDone("the words changed after you said yes") }
        sent = (words, WhatsAppWindow.count(words, in: raw))
    }

    /// Reads that one thing again, just before touching it. It must still be what it was.
    private func stillThere(_ id: Int) throws -> (Element, Item) {
        guard let (element, item) = shown[id] else { throw NothingDone("it's no longer on the screen") }
        var left = 200
        var node = try? element.node(&left)
        // The box in Notes has no name of its own, so it gets one here too.
        if let plain = node, case .app(let app, _) = home { node = app.tidied(plain, known: learned, asked: asked) }
        let now = node.map { WindowReader.read($0) }?.first?.item
        // Alone, a box without a name can't know its number.
        if isUnknown, let now, now.kind == .field, item.name.hasPrefix(OtherWindow.unnamed), now.name.hasPrefix(OtherWindow.unnamed) { return (element, item) }
        if isUnknown, let now, now.kind == item.kind, item.kind == .menuitem, now.name.replacingOccurrences(of: "…", with: "") == item.name { return (element, item) }
        guard let now, now.kind == item.kind, now.name == item.name else {
            throw NothingDone("it changed just before I touched it")
        }
        return (element, item)
    }

    // MARK: Typing

    public func typeNow(_ text: String, into id: Int) throws {
        // A new line typed in a chat can send it.
        guard !text.unicodeScalars.contains(where: { $0.properties.generalCategory == .control }) else {
            throw NothingDone("the words have a new line or tab in them")
        }
        let field = try focus(id)
        // WhatsApp's search doesn't know "Myself", only your real name.
        let isYou = isStrict && shown[id]?.item.name == "Search" && text == Permit.yourself
        let text = isYou ? yourName ?? "You" : text
        for (place, part) in Self.parts(of: text).enumerated() {
            do { try mayType(in: field) } catch let why as NothingDone where place > 0 {
                throw Element.Failed(description: "I stopped partway: \(why)")
            }
            try send(key: 0, words: part)
        }
    }

    public func clearNow(_ id: Int) throws {
        if isStrict, shown[id]?.item.name == "Search" { return try closeSearch() }
        let field = try focus(id)
        let length = (try field.value("AXValue") as? String ?? "").utf16.count
        guard length > 0 else { return }
        var all = CFRange(location: 0, length: length)
        guard let range = AXValueCreate(.cfRange, &all) else { return }
        try field.set("AXSelectedTextRange", range)
        try mayType(in: field)
        try send(key: CGKeyCode(kVK_Delete))
    }

    /// Marks the old words and types over them, as you would. What is marked is read back first, so that nothing else can be lost.
    public func changeNow(_ old: String, to new: String, in id: Int) throws {
        guard isUnknown else { throw NothingDone("in this app I don't change what is there") }
        guard !new.unicodeScalars.contains(where: { $0.properties.generalCategory == .control }) else { throw NothingDone("the words have a new line or tab in them") }
        let field = try focus(id), whole = try field.value("AXValue") as? String ?? ""
        let place = (whole as NSString).range(of: old)
        guard place.location != NSNotFound, (whole as NSString).range(of: old, options: .backwards) == place else { throw NothingDone("those words aren't there once") }
        var marked = CFRange(location: place.location, length: place.length)
        guard let range = AXValueCreate(.cfRange, &marked) else { throw NothingDone("I couldn't mark them") }
        do { try field.set("AXSelectedTextRange", range) } catch { throw NothingDone("I couldn't mark them: \(error)") }
        for _ in 0..<30 where try field.value("AXSelectedText") as? String != old { usleep(10_000) }
        guard try field.value("AXSelectedText") as? String == old else { throw NothingDone("I couldn't mark them") }
        for (place, part) in Self.parts(of: new).enumerated() {
            do { try mayType(in: field) } catch let why as NothingDone where place > 0 { throw Element.Failed(description: "I stopped partway: \(why)") }
            try send(key: 0, words: part)
        }
    }

    public func keyNow(_ key: Step.Key) throws {
        try stop.check()
        if isStrict { throw NothingDone("in this app I never press Return or Esc") }
        guard isInFront() else { throw NothingDone("the app isn't in front any more") }
        try send(key: CGKeyCode(key == .enter ? kVK_Return : kVK_Escape))
    }

    /// With Tab, which never sends. In a big text box Tab would be typed, and those keep their words anyway.
    public func leaveBox() async throws -> Bool {
        try stop.check()
        guard isUnknown, let pid, isInFront(), let box = try Element.app(pid).element("AXFocusedUIElement"),
            let role = try box.value("AXRole") as? String, role == "AXTextField" || role == "AXComboBox"
        else { return false }
        try send(key: CGKeyCode(kVK_Tab))
        return true
    }

    public func picture(_ mayShow: @escaping @Sendable (String) -> Bool) async throws -> Data? {
        guard isUnknown, let pid else { return nil }
        numbered = [:]
        var marks: [Int: CGRect] = [:], covers: [CGRect] = []
        for (element, item) in shown.values {
            guard item.kind != .menuitem, let frame = try? element.frame() else { continue }
            if item.kind == .button, item.name.hasPrefix(OtherWindow.unnamedButton), let number = Int(item.name.split(separator: " ").last ?? "") {
                numbered[number] = element
                marks[number] = frame
            } else if item.kind == .field || item.kind == .password || !mayShow(item.name) { covers.append(frame) }
        }
        guard !marks.isEmpty else { return nil }
        let window = try window()
        var left = 3000
        covers += try window.node(&left).pictures()
        return try await Picture.take(pid: pid, frame: window.frame() ?? .zero, covering: covers, numbering: marks, mayShow: mayShow)
    }

    public func call(_ names: [Int: String]) {
        for (number, name) in names { if let element = numbered[number] { learned[element] = name } }
    }

    private func focus(_ id: Int) throws -> Element {
        let (field, item) = try stillThere(id)
        guard item.kind == .field else { throw NothingDone("it isn't a box to type in") }
        if isStrict, item.name == "Search" {
            var left = 3000
            guard WhatsAppWindow.showsChats(try window().node(&left)) else { throw NothingDone("WhatsApp doesn't show your chats any more") }
            // WhatsApp's search opens when it is pressed.
            do { try field.press() } catch { throw NothingDone("I couldn't open the search: \(error)") }
        } else {
            do { try field.set("AXFocused", kCFBooleanTrue) } catch { throw NothingDone("I couldn't click into it: \(error)") }
        }
        for _ in 0..<(isStrict || isUnknown ? 30 : 100) where try !hasCursor(field) { usleep(10_000) }
        if isStrict, item.name == "Message", try !hasCursor(field) {
            // After a search, WhatsApp moves the cursor only for a click. That types and sends nothing.
            try stop.check()
            try? field.press()
            for _ in 0..<70 where try !hasCursor(field) { usleep(10_000) }
        }
        if isUnknown, try !hasCursor(field) {
            try stop.check()
            try? field.press()
            for _ in 0..<50 where try !hasCursor(field) { usleep(10_000) }
        }
        try mayType(in: field)
        return field
    }

    private func hasCursor(_ field: Element) throws -> Bool {
        if try field.value("AXFocused") as? Bool == true { return true }
        // WhatsApp's search box may not say so itself. Then the app is asked which box has it.
        guard isStrict || isUnknown, let pid else { return false }
        return try Element.app(pid).element("AXFocusedUIElement") == field
    }

    /// Besides Send and Chats, the only button Friday presses in WhatsApp. It empties the search and shows the whole list again.
    private func closeSearch() throws {
        try stop.check()
        func look(_ element: Element, _ depth: Int) throws -> Element? {
            guard depth < 30 else { return nil }
            let values = try element.values(["AXRole", "AXDescription", "AXIdentifier", "AXChildren"])
            if values["AXRole"] as? String == "AXButton", WhatsAppWindow.plain(values["AXDescription"] as? String ?? "") == "Close search" { return element }
            // Someone's message could hold a button too.
            if values["AXIdentifier"] as? String == "ChatMessagesTableView" { return nil }
            for child in (values["AXChildren"] as? [AnyObject] ?? []).compactMap(Element.init) {
                if let found = try look(child, depth + 1) { return found }
            }
            return nil
        }
        guard let button = try look(window(), 0) else { throw NothingDone("I don't see how to close the search") }
        try button.press()
    }

    /// Asked before every few letters: is the right app in front, and is the cursor in the right box?
    func mayType(in field: Element) throws {
        try stop.check()
        guard isInFront() else { throw NothingDone("the app isn't in front any more") }
        guard try hasCursor(field) else { throw NothingDone("the cursor isn't in the box") }
        guard !IsSecureEventInputEnabled() else { throw NothingDone("a password box is in use somewhere on the Mac") }
    }

    private var isStrict: Bool {
        if case .app(let app, _) = home { return app.isStrict }
        return false
    }

    private var isUnknown: Bool {
        if case .app(let app, _) = home { return !app.isPrepared }
        return false
    }

    private func isInFront() -> Bool {
        if case .thisProcess = home { return true }
        return pid.map { Element.app($0).isInFront() } ?? false
    }

    /// Few letters at a time, and never half of one: some letters and all emoji take several units.
    static func parts(of text: String) -> [String] {
        var parts: [String] = []
        for letter in text {
            if let last = parts.last, last.utf16.count + letter.utf16.count <= 16 {
                parts[parts.count - 1].append(letter)
            } else {
                parts.append(String(letter))
            }
        }
        return parts
    }

    /// Goes to this one app only, even if another comes to the front in that moment.
    func send(key: CGKeyCode, words: String? = nil) throws {
        guard let pid else { throw NothingDone("no app is open yet") }
        for down in [true, false] {
            guard let event = CGEvent(keyboardEventSource: nil, virtualKey: key, keyDown: down) else {
                throw Element.Failed(description: "the Mac wouldn't make a key press")
            }
            // A Shift or Command that you happen to hold must not count.
            event.flags = []
            if let words {
                let units = Array(words.utf16)
                event.keyboardSetUnicodeString(stringLength: units.count, unicodeString: units)
            }
            event.postToPid(pid)
        }
        usleep(8000)
    }

    // MARK: Scrolling

    /// Moves a little less than one windowful, so that no row is skipped.
    public func scrollNow(_ direction: ScrollDirection) throws {
        try stop.check()
        if isStrict {
            guard let list = try find(WhatsAppWindow.list, in: window()) else { return }
            return list.perform(direction == .down ? "AXScrollDownByPage" : "AXScrollUpByPage")
        }
        guard let area = try scrollArea(in: window(), depth: 0) else { return }
        let list = try area.elements("AXContents")?.first ?? area.elements("AXChildren")?.first
        guard let bar = try area.element("AXVerticalScrollBar"), let at = try bar.value("AXValue") as? Double,
            let whole = try list?.height(), let part = try area.height(), whole > part
        else { return }
        let step = part * 0.8 / (whole - part)
        let to = min(1, max(0, at + (direction == .down ? step : -step)))
        if to != at { try bar.set("AXValue", to as NSNumber) }
    }

    /// The one thing with this name from the app's maker.
    func find(_ identifier: String, in element: Element, depth: Int = 0) throws -> Element? {
        guard depth < 30 else { return nil }
        if try element.value("AXIdentifier") as? String == identifier { return element }
        for child in try element.elements("AXChildren") ?? [] {
            if let found = try find(identifier, in: child, depth: depth + 1) { return found }
        }
        return nil
    }

    /// The first part of the window that scrolls and has rows in it.
    private func scrollArea(in element: Element, depth: Int) throws -> Element? {
        guard depth < 30 else { return nil }
        let values = try element.values(["AXRole", "AXChildren"])
        let children = (values["AXChildren"] as? [AnyObject] ?? []).compactMap(Element.init)
        if values["AXRole"] as? String == "AXScrollArea" {
            for child in children where try child.value("AXRows") != nil { return element }
        }
        for child in children {
            if let area = try scrollArea(in: child, depth: depth + 1) { return area }
        }
        return nil
    }
}

extension AppHands: TargetApp {
    public func look() async throws -> Screen { try read() }
    public func press(_ id: Int) async throws { try pressNow(id) }
    public func type(_ text: String, into id: Int) async throws { try typeNow(text, into: id) }
    public func clear(_ id: Int) async throws { try clearNow(id) }
    public func change(_ old: String, to new: String, in id: Int) async throws { try changeNow(old, to: new, in: id) }
    public func key(_ key: Step.Key) async throws { try keyNow(key) }
    public func scroll(_ direction: ScrollDirection) async throws { try scrollNow(direction) }

    public var now: Duration { .seconds(ProcessInfo.processInfo.systemUptime) }
    public func wait(_ time: Duration) async throws { try await Task.sleep(for: time) }
}
