import AppKit
import StarUI
import SwiftUI

/// The bar at its real size and place. It floats over other windows, and never takes the keyboard from them.
@MainActor
final class Live: NSObject, NSApplicationDelegate {
    private let model = BarModel()
    /// Stay on one face until closed; otherwise the story plays once.
    private let only: BarState?
    private var panel: NSPanel?
    private var link: CADisplayLink?
    private var last: Double?
    private var time = 0.0
    private var ended = false
    /// A check of the real thing that nobody sees: fully see-through, and it takes no clicks.
    private let unseen: Bool
    private var frames = 0, late = 0

    init(only: BarState?, unseen: Bool) {
        self.only = only
        self.unseen = unseen
    }

    func applicationDidFinishLaunching(_ notification: Notification) {
        let look = NSWorkspace.shared
        model.calm = look.accessibilityDisplayShouldReduceMotion
        let solid = look.accessibilityDisplayShouldReduceTransparency || look.accessibilityDisplayShouldIncreaseContrast
        let bar = BarView<EmptyView>(model, glass: solid ? .solid : .real, onStop: { [weak self] in self?.end(.stopped("Stopped")) },
            onAnswer: { [weak self] yes in self?.end(yes ? .done("Sent to Maya") : .stopped("Not sent")) })
        let size = BarView<EmptyView>.space
        let host = NSHostingView(rootView: bar)
        host.frame = NSRect(origin: .zero, size: size)
        let panel = NSPanel(contentRect: host.frame, styleMask: [.borderless, .nonactivatingPanel], backing: .buffered, defer: false)
        panel.contentView = host
        panel.isOpaque = false
        panel.backgroundColor = .clear
        panel.hasShadow = false
        panel.level = .statusBar
        panel.collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary, .stationary]
        panel.hidesOnDeactivate = false
        panel.ignoresMouseEvents = true
        let screen = (NSScreen.main ?? NSScreen.screens[0]).visibleFrame
        panel.setFrameOrigin(NSPoint(x: screen.midX - size.width / 2, y: screen.minY + 22 - BarView<EmptyView>.below))
        if unseen { panel.alphaValue = 0 }
        panel.orderFrontRegardless()
        self.panel = panel
        link = host.displayLink(target: self, selector: #selector(tick))
        link?.add(to: .main, forMode: .common)
    }

    /// A pressed button really answers. The demo then says so and goes.
    private func end(_ state: BarState) {
        ended = true
        model.show(state)
        Task {
            try? await Task.sleep(for: .seconds(BarModel.doneFor))
            model.show(.hidden)
            try? await Task.sleep(for: .seconds(0.8))
            NSApp.terminate(nil)
        }
    }

    @objc private func tick(_ link: CADisplayLink) {
        let dt = min(0.05, link.timestamp - (last ?? link.timestamp))
        last = link.timestamp
        time += dt
        if unseen {
            frames += 1
            if dt > 0.025 { late += 1 }
            if time > 14 {
                var used = rusage()
                getrusage(RUSAGE_SELF, &used)
                let cpu = Double(used.ru_utime.tv_sec + used.ru_stime.tv_sec) + Double(used.ru_utime.tv_usec + used.ru_stime.tv_usec) / 1e6
                print("\(frames) frames in \(Int(time)) s, \(late) late, \(Int(cpu / time * 100))% of one processor core")
                NSApp.terminate(nil)
            }
        }
        if !ended {
            if let only {
                model.show(only)
                model.voice = Story.voice(at: time)
                if time > 60 { end(.hidden) }
            } else {
                Story.play(.full, at: time, on: model)
                if time > Story.full.length { NSApp.terminate(nil) }
            }
        }
        model.step(dt)
        // Only the bar itself can be clicked; everything around it belongs to the window below.
        guard let panel, !unseen else { return }
        let (w, h) = model.size
        let bar = NSRect(x: panel.frame.midX - w / 2, y: panel.frame.minY + BarView<EmptyView>.below, width: w, height: h)
        let on = !model.isGone && bar.contains(NSEvent.mouseLocation)
        if model.pointed != on { model.pointed = on }
        if panel.ignoresMouseEvents == on { panel.ignoresMouseEvents = !on }
    }
}

@MainActor let faces: [String: BarState] = [
    "listening": .listening(""),
    "thinking": .thinking("tell Maya I'll be late"),
    "working": .working("Typing the message", proven: 2, of: 4),
    "needing-first": .needing("Where are you flying from?", isListening: false),
    "needing-long": .needing("Which airport in Paris do you want to fly to, and is it fine to change planes on the way?", isListening: true),
    "needing": .needing("Where are you flying from?", isListening: true),
    "asking": .asking(Ask("Send to Maya?", message: "I'll be late", yes: "Send", sends: true, place: "WhatsApp", ears: .open)),
    "done": .done("Sent to Maya"),
    "stopped": .stopped("Stopped. I see two Mayas."),
]

@MainActor func showLive(_ face: String?, unseen: Bool = false) {
    let app = NSApplication.shared
    app.setActivationPolicy(.accessory)
    let live = Live(only: face.flatMap { faces[$0] }, unseen: unseen)
    app.delegate = live
    withExtendedLifetime(live) { app.run() }
}
