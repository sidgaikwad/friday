import AppKit
import Carbon.HIToolbox
import FridayCore
import IOKit.ps

/// One harmless key for the app in front of you.
@MainActor
public enum FrontApp {
    public static func press(_ key: FrontKey, blocked: Set<String>) throws -> String {
        guard let app = NSWorkspace.shared.frontmostApplication, let id = app.bundleIdentifier else { throw QuickTrouble("I can't tell which app is in front") }
        let name = app.localizedName ?? "that app"
        guard app.processIdentifier != getpid(), id != "dev.friday.app" else { throw QuickTrouble("My own window is in front. Say it while the other app is") }
        guard !blocked.contains(id) else { throw QuickTrouble("You told me to leave \(name) alone") }
        guard !InstalledApp.isNever(id) else { throw QuickTrouble("I never touch \(name)") }
        guard !key.needsBrowser || Site.browsers.values.contains(name) || isBrowser(id) else { throw QuickTrouble("That works in a browser, and \(name) is in front") }
        let (code, flags, times): (Int, CGEventFlags, Int) = switch key {
        case .scrollDown: (kVK_PageDown, [], 1)
        case .scrollUp: (kVK_PageUp, [], 1)
        case .scrollDownABit: (kVK_DownArrow, [], 6)
        case .scrollUpABit: (kVK_UpArrow, [], 6)
        case .top: (kVK_UpArrow, .maskCommand, 1)
        case .bottom: (kVK_DownArrow, .maskCommand, 1)
        case .nextTab: (kVK_Tab, .maskControl, 1)
        case .previousTab: (kVK_Tab, [.maskControl, .maskShift], 1)
        case .newTab: (kVK_ANSI_T, .maskCommand, 1)
        case .reload: (kVK_ANSI_R, .maskCommand, 1)
        case .back: (kVK_ANSI_LeftBracket, .maskCommand, 1)
        case .forward: (kVK_ANSI_RightBracket, .maskCommand, 1)
        case .zoomIn: (kVK_ANSI_Equal, .maskCommand, 1)
        case .zoomOut: (kVK_ANSI_Minus, .maskCommand, 1)
        case .normalSize: (kVK_ANSI_0, .maskCommand, 1)
        }
        for _ in 0..<times { try send(code, flags, to: app.processIdentifier) }
        return key.done
    }

    static func send(_ code: Int, _ flags: CGEventFlags, to pid: pid_t) throws {
        for down in [true, false] {
            guard let event = CGEvent(keyboardEventSource: nil, virtualKey: CGKeyCode(code), keyDown: down) else { throw QuickTrouble("The Mac wouldn't make a key press") }
            event.flags = flags
            event.postToPid(pid)
        }
    }

    private static func isBrowser(_ id: String) -> Bool {
        NSWorkspace.shared.urlsForApplications(toOpen: URL(string: "https://example.com")!).contains { Bundle(url: $0)?.bundleIdentifier == id }
    }

    /// In the browser you named, or your usual one.
    public static func open(_ site: Site, among installed: [InstalledApp], blocked: Set<String>) async throws -> String {
        guard ["https", "http"].contains(site.url.scheme) else { throw QuickTrouble("That isn't a website") }
        let place: URL
        if let name = site.browser {
            guard let app = installed.first(where: { $0.name == name }) else { throw QuickTrouble("I can't find \(name) on this Mac") }
            place = app.url
        } else {
            guard let usual = NSWorkspace.shared.urlForApplication(toOpen: site.url) else { throw QuickTrouble("I can't find a browser on this Mac") }
            place = usual
        }
        if let id = Bundle(url: place)?.bundleIdentifier, blocked.contains(id) { throw QuickTrouble("You told me to leave \(site.browser ?? "your browser") alone") }
        let how = NSWorkspace.OpenConfiguration()
        how.activates = true
        _ = try await NSWorkspace.shared.open([site.url], withApplicationAt: place, configuration: how)
        return "\(site.name) is open"
    }
}

public struct QuickTrouble: Error, CustomStringConvertible {
    public let description: String
    init(_ description: String) { self.description = description }
}

extension Vitals {
    /// Read from the Mac itself, in about half a second. Nothing is sent.
    public static func now(_ which: Set<Vital>) async -> Vitals {
        var vitals = Vitals()
        if which.contains(.memory) { vitals.memory = memoryUsed() }
        if which.contains(.processor), let before = ticks() {
            try? await Task.sleep(for: .milliseconds(500))
            if let after = ticks() {
                let used = zip(before, after).map { Double($1 &- $0) }
                // user, system, idle, nice
                let all = used.reduce(0, +)
                if all > 0 { vitals.processor = Int((100 * (all - used[2]) / all).rounded()) }
            }
        }
        if which.contains(.graphics) { vitals.graphics = graphicsUsed() }
        if which.contains(.battery), let info = IOPSCopyPowerSourcesInfo()?.takeRetainedValue(), let list = IOPSCopyPowerSourcesList(info)?.takeRetainedValue() as? [CFTypeRef] {
            for one in list {
                guard let about = IOPSGetPowerSourceDescription(info, one)?.takeUnretainedValue() as? [String: Any], about[kIOPSTypeKey] as? String == kIOPSInternalBatteryType,
                    let has = about[kIOPSCurrentCapacityKey] as? Int, let most = about[kIOPSMaxCapacityKey] as? Int, most > 0
                else { continue }
                vitals.battery = has * 100 / most
                vitals.isPluggedIn = about[kIOPSPowerSourceStateKey] as? String == kIOPSACPowerValue
            }
        }
        if which.contains(.disk), let free = try? URL.homeDirectory.resourceValues(forKeys: [.volumeAvailableCapacityForImportantUsageKey]).volumeAvailableCapacityForImportantUsage { vitals.diskFree = Int(free / 1_000_000_000) }
        return vitals
    }

    /// As Activity Monitor counts it: apps, what the Mac needs, and what is squeezed.
    private static func memoryUsed() -> Int? {
        var now = vm_statistics64(), size = mach_msg_type_number_t(MemoryLayout<vm_statistics64>.size / MemoryLayout<integer_t>.size)
        let host = mach_host_self()
        defer { mach_port_deallocate(mach_task_self_, host) }
        let result = withUnsafeMutablePointer(to: &now) { $0.withMemoryRebound(to: integer_t.self, capacity: Int(size)) { host_statistics64(host, HOST_VM_INFO64, $0, &size) } }
        guard result == KERN_SUCCESS else { return nil }
        var page = vm_size_t()
        host_page_size(host, &page)
        let pages = Double(now.internal_page_count) - Double(now.purgeable_count) + Double(now.wire_count) + Double(now.compressor_page_count)
        return Int((100 * pages * Double(page) / Double(ProcessInfo.processInfo.physicalMemory)).rounded())
    }

    private static func ticks() -> [UInt32]? {
        var load = host_cpu_load_info(), size = mach_msg_type_number_t(MemoryLayout<host_cpu_load_info>.size / MemoryLayout<integer_t>.size)
        let host = mach_host_self()
        defer { mach_port_deallocate(mach_task_self_, host) }
        let result = withUnsafeMutablePointer(to: &load) { $0.withMemoryRebound(to: integer_t.self, capacity: Int(size)) { host_statistics(host, HOST_CPU_LOAD_INFO, $0, &size) } }
        return result == KERN_SUCCESS ? [load.cpu_ticks.0, load.cpu_ticks.1, load.cpu_ticks.2, load.cpu_ticks.3] : nil
    }

    private static func graphicsUsed() -> Int? {
        var list = io_iterator_t()
        guard IOServiceGetMatchingServices(kIOMainPortDefault, IOServiceMatching("IOAccelerator"), &list) == KERN_SUCCESS else { return nil }
        defer { IOObjectRelease(list) }
        while case let one = IOIteratorNext(list), one != 0 {
            defer { IOObjectRelease(one) }
            let about = IORegistryEntryCreateCFProperty(one, "PerformanceStatistics" as CFString, kCFAllocatorDefault, 0)?.takeRetainedValue() as? [String: Any]
            if let used = about?["Device Utilization %"] as? Int { return used }
        }
        return nil
    }
}
