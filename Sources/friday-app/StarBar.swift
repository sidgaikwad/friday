import AppKit
import StarUI
import SwiftUI

/// The star bar at its real place, over other windows. It never takes the keyboard from them.
@MainActor
final class StarBar: NSObject {
    let model = BarModel()
    var isAtTop = false
    /// While Friday is tried out unseen.
    var isOff = false
    var isShared = false { didSet { panel?.sharingType = isShared ? .readOnly : .none } }
    private let onStop: () -> Void
    private let onAnswer: (Bool) -> Void
    private let onChoose: (String) -> Void
    private var panel: NSPanel?
    private var link: CADisplayLink?
    /// You clicked in another app, so beside the bar. Only while the bar is there does it look for that.
    var onAway: () -> Void = {}
    private var clicks: Any?
    private var last: Double?
    private var space: CGSize { BarView<EmptyView>.space }
    private var below: Double { BarView<EmptyView>.below }

    init(onStop: @escaping () -> Void, onAnswer: @escaping (Bool) -> Void, onChoose: @escaping (String) -> Void) {
        (self.onStop, self.onAnswer, self.onChoose) = (onStop, onAnswer, onChoose)
    }

    func show(_ state: BarState, trail: Trail? = nil) {
        guard state != model.state || trail != model.trail, !isOff else { return }
        // At rest there is no window and nothing runs.
        if panel == nil { guard state != .hidden else { return }; open() }
        model.show(state, trail: trail)
    }

    private func open() {
        let look = NSWorkspace.shared
        model.calm = look.accessibilityDisplayShouldReduceMotion
        let isSolid = look.accessibilityDisplayShouldReduceTransparency || look.accessibilityDisplayShouldIncreaseContrast
        let host = NSHostingView(rootView: BarView<EmptyView>(model, glass: isSolid ? .solid : .real, onStop: onStop, onAnswer: onAnswer, onChoose: onChoose))
        host.frame = NSRect(origin: .zero, size: space)
        let panel = NSPanel(contentRect: host.frame, styleMask: [.borderless, .nonactivatingPanel], backing: .buffered, defer: false)
        panel.contentView = host
        panel.isOpaque = false
        panel.backgroundColor = .clear
        panel.hasShadow = false
        panel.isReleasedWhenClosed = false
        panel.level = .statusBar
        panel.collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary, .stationary]
        panel.hidesOnDeactivate = false
        panel.ignoresMouseEvents = true
        panel.sharingType = isShared ? .readOnly : .none
        self.panel = panel
        place()
        panel.orderFrontRegardless()
        last = nil
        link = host.displayLink(target: self, selector: #selector(tick))
        link?.add(to: .main, forMode: .common)
        clicks = NSEvent.addGlobalMonitorForEvents(matching: [.leftMouseDown, .rightMouseDown]) { [weak self] _ in MainActor.assumeIsolated { self?.onAway() } }
    }

    private func close() {
        link?.invalidate()
        link = nil
        if let clicks { NSEvent.removeMonitor(clicks) }
        clicks = nil
        panel?.orderOut(nil)
        panel = nil
    }

    private func place() {
        guard let panel else { return }
        // Where you are looking: the screen with the pointer.
        let screen = panel.isVisible ? panel.screen : NSScreen.screens.first { $0.frame.contains(NSEvent.mouseLocation) }
        guard let area = (screen ?? NSScreen.main ?? NSScreen.screens.first)?.visibleFrame else { return }
        // At the top it grows downwards, so its upper edge stays.
        let y = isAtTop ? area.maxY - 12 - model.size.height - below : area.minY + 22 - below
        panel.setFrameOrigin(NSPoint(x: area.midX - space.width / 2, y: y))
    }

    @objc private func tick(_ link: CADisplayLink) {
        model.step(min(0.05, link.timestamp - (last ?? link.timestamp)))
        last = link.timestamp
        guard let panel else { return }
        if model.isGone { return close() }
        if isAtTop { place() }
        let (w, h) = model.size
        // Only the bar itself can be clicked; what is around it belongs to the window below.
        let isOn = NSRect(x: panel.frame.midX - w / 2, y: panel.frame.minY + below, width: w, height: h).contains(NSEvent.mouseLocation)
        if model.pointed != isOn { model.pointed = isOn }
        if panel.ignoresMouseEvents == isOn { panel.ignoresMouseEvents = !isOn }
    }
}
