import AppKit
import FridayCore
import ScreenCaptureKit

/// The window you are looking at, and one picture of it. The picture is only made when it is asked for, and never written to disk.
public struct FrontWindow: Sendable {
    public let app: String
    public let picture: @Sendable () async throws -> Data

    public init(app: String, picture: @escaping @Sendable () async throws -> Data) { (self.app, self.picture) = (app, picture) }

    /// Never looked at, whatever you say: these are full of passwords.
    static let secret: Set = [
        "com.apple.keychainaccess", "com.apple.Passwords", "com.1password.1password", "com.agilebits.onepassword7", "com.bitwarden.desktop", "com.dashlane.Dashlane", "com.lastpass.LastPass", "org.keepassxc.keepassxc", "me.proton.pass.electron",
        "com.lastpass.lastpassmacdesktop", "com.dashlane.dashlanephonefinal", "in.sinew.Enpass-Desktop", "com.nordsec.nordpass", "com.keepersecurity.passwordmanager", "com.hicknhacksoftware.MacPass",
        "com.markmcguill.strongbox", "com.markmcguill.strongbox.pro", "com.markmcguill.strongbox.mac", "com.markmcguill.strongbox.mac.pro",
    ]

    /// Friday's own windows don't count, so you can ask from there too.
    @MainActor public static func now(blocked: Set<String>) throws -> FrontWindow {
        guard CGPreflightScreenCaptureAccess() else {
            throw QuickTrouble("I'm not allowed to see your screen yet. Turn on Friday in System Settings > Privacy & Security > Screen Recording, then open me again")
        }
        let list = CGWindowListCopyWindowInfo([.optionOnScreenOnly, .excludeDesktopElements], kCGNullWindowID) as? [[String: Any]] ?? []
        var seen: [(pid: pid_t, id: CGWindowID, frame: CGRect)] = []
        for one in list where one[kCGWindowLayer as String] as? Int == 0 && one[kCGWindowAlpha as String] as? Double ?? 1 > 0.1 {
            guard let pid = one[kCGWindowOwnerPID as String] as? pid_t, let id = one[kCGWindowNumber as String] as? CGWindowID, let box = one[kCGWindowBounds as String], let frame = CGRect(dictionaryRepresentation: box as! CFDictionary),
                frame.width > 120, frame.height > 80, pid != getpid(), NSRunningApplication(processIdentifier: pid)?.bundleIdentifier != "dev.friday.app"
            else { continue }
            seen.append((pid, id, frame))
        }
        // The list goes from front to back.
        let front = NSWorkspace.shared.frontmostApplication?.processIdentifier
        let pid = seen.contains { $0.pid == front } ? front : seen.first?.pid
        let its = seen.filter { $0.pid == pid }, used = pid.flatMap { try? Element.app($0).element("AXFocusedWindow")?.frame() }
        guard let place = pick(its.map(\.frame), used: used), case let window = its[place], let app = NSRunningApplication(processIdentifier: window.pid) else { throw QuickTrouble("I can't find a window to look at") }
        let name = app.localizedName ?? "that app"
        if let id = app.bundleIdentifier {
            guard !blocked.contains(id) else { throw QuickTrouble("You told me to leave \(name) alone") }
            guard !secret.contains(id) else { throw QuickTrouble("I never look at \(name)") }
        }
        // Where the mouse is now, not where it is after you pressed a button.
        let mouse = CGEvent(source: nil)?.location
        return FrontWindow(app: name) { try await Picture.look(pid: window.pid, id: window.id, frame: window.frame, mouse: mouse) }
    }
}

extension FrontWindow {
    /// Which of an app's windows, front to back, you are looking at. In full screen the bar at the top is a window of its own,
    /// and it lies in front, so the app is asked which one is in use.
    static func pick(_ frames: [CGRect], used: CGRect?) -> Int? {
        func isSame(_ a: CGRect, _ b: CGRect) -> Bool { abs(a.minX - b.minX) < 3 && abs(a.minY - b.minY) < 3 && abs(a.width - b.width) < 3 && abs(a.height - b.height) < 3 }
        if let used, let same = frames.firstIndex(where: { isSame($0, used) }) { return same }
        return frames.firstIndex { $0.height >= 200 && $0.width >= 200 } ?? frames.indices.max { frames[$0].width * frames[$0].height < frames[$1].width * frames[$1].height }
    }
}

extension Picture {
    /// More than this is refused by some AIs.
    static let most = 3_500_000

    static func look(pid: pid_t, id: CGWindowID, frame: CGRect, mouse: CGPoint?) async throws -> Data {
        let content = try await SCShareableContent.excludingDesktopWindows(true, onScreenWindowsOnly: true)
        guard let window = content.windows.first(where: { $0.windowID == id }) else { throw QuickTrouble("That window is gone") }
        let how = SCStreamConfiguration()
        (how.width, how.height, how.showsCursor) = (Int(window.frame.width * 2), Int(window.frame.height * 2), false)
        let image = try await SCScreenshotManager.captureImage(contentFilter: SCContentFilter(desktopIndependentWindow: window), configuration: how)
        let frame = window.frame, inside = { (rect: CGRect) in rect.offsetBy(dx: -frame.minX, dy: -frame.minY) }
        let (secrets, cursor) = places(pid, in: frame)
        return try seen(image, size: frame.size, covering: secrets.map(inside), cursor: cursor.map(inside), mouse: mouse.flatMap { frame.contains($0) ? CGPoint(x: $0.x - frame.minX, y: $0.y - frame.minY) : nil })
    }

    /// Password boxes and card numbers are covered. The rest is what you asked her to look at.
    static func seen(_ image: CGImage, size: CGSize, covering covers: [CGRect], cursor: CGRect?, mouse: CGPoint?) throws -> Data {
        for longest in [1000.0, 760, 560, 400] {
            let png = try cover(image, size: size, covering: covers, numbering: [:], longest: longest, cursor: cursor, mouse: mouse) { !Glance.hasCardNumber($0) }
            if png.count <= most { return png }
        }
        throw QuickTrouble("The picture of that window is too big to send")
    }

    /// Password boxes, and the box your cursor is in. A big page isn't read to its end:
    /// a password shows as dots anyway, so covering its box is a second safety.
    private static func places(_ pid: pid_t, in frame: CGRect) -> (secrets: [CGRect], cursor: CGRect?) {
        let app = Element.app(pid), end = Date().addingTimeInterval(1.5)
        var secrets: [CGRect] = [], waiting: [Element] = [], next = 0
        func isSecret(_ element: Element) -> Bool { (try? element.value("AXSubrole") as? String) == "AXSecureTextField" }
        var cursor: CGRect?
        if let focused = try? app.element("AXFocusedUIElement"), let place = try? focused.frame(), frame.intersects(place) {
            if isSecret(focused) { secrets.append(place) }
            let role = (try? focused.value("AXRole") as? String) ?? ""
            if WindowReader.rolesWithWords.contains(role), place.height < frame.height * 0.8 { cursor = place }
        }
        if let window = try? app.element("AXFocusedWindow") { waiting.append(window) }
        while next < waiting.count, next < 3000, Date() < end {
            let one = waiting[next]
            next += 1
            guard let about = try? one.values(["AXSubrole", "AXChildren"]) else { continue }
            if about["AXSubrole"] as? String == "AXSecureTextField" { if let place = try? one.frame() { secrets.append(place) } } else { waiting += (about["AXChildren"] as? [AnyObject] ?? []).compactMap(Element.init) }
        }
        return (secrets, cursor)
    }
}

extension FrontWindow {
    /// For trying it with a picture from a file: what the AI would get.
    public static func tried(_ file: URL, cursor: CGRect?) throws -> Data {
        guard let image = NSImage(contentsOf: file)?.cgImage(forProposedRect: nil, context: nil, hints: nil) else { throw QuickTrouble("That isn't a picture") }
        return try Picture.seen(image, size: CGSize(width: image.width / 2, height: image.height / 2), covering: [], cursor: cursor, mouse: nil)
    }
}
