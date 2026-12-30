import AppKit
import FridayCore
import FridayUI
import StarUI
import SwiftUI

/// Pictures for the website: the real screens with made-up content, see-through around them, and sharp at 4K.
/// They are drawn in real windows, because only those show the glass, the sparks and the weather, but outside every screen.
@MainActor enum Studio {
    static let size = CGSize(width: 860, height: 580)
    /// So many pixels for each point: 3840 wide.
    static let fine = 3840 / size.width

    /// Letters are drawn as fine as this says, not as the screen is.
    private final class FineWindow: NSWindow {
        var times = 1.0
        override var backingScaleFactor: CGFloat { super.backingScaleFactor * times }
        override func constrainFrameRect(_ frameRect: NSRect, to screen: NSScreen?) -> NSRect { frameRect }
    }

    private static var next = -40000.0

    static func window(_ view: some View, _ size: CGSize = size, fine: Double = fine, night: Bool) -> NSWindow {
        // The Mac gives a window as many pixels as its screen has for each point. The rest comes from laying it out small and drawing it big.
        let times = fine / (NSScreen.main?.backingScaleFactor ?? 2)
        let big = NSView(frame: CGRect(x: 0, y: 0, width: (size.width * times).rounded(), height: (size.height * times).rounded()))
        big.wantsLayer = true
        big.setBoundsSize(size)
        let host = NSHostingView(rootView: view)
        host.frame = CGRect(origin: .zero, size: size)
        big.addSubview(host)
        let window = FineWindow(contentRect: big.frame, styleMask: [.borderless], backing: .buffered, defer: false)
        window.times = times
        (window.isOpaque, window.backgroundColor, window.hasShadow, window.isReleasedWhenClosed) = (false, .clear, false, false)
        window.appearance = NSAppearance(named: night ? .darkAqua : .aqua)
        window.contentView = big
        window.alphaValue = 0
        next -= big.frame.width + 200
        window.setFrameOrigin(NSPoint(x: next, y: 0))
        window.orderBack(nil)
        guard isAway(window) else { print("it would show on the screen, so I stopped"); exit(1) }
        window.alphaValue = 1
        return window
    }

    private static func isAway(_ window: NSWindow) -> Bool { !NSScreen.screens.contains { $0.frame.intersects(window.frame) } }

    private typealias Take = @convention(c) (CGRect, CFArray, UInt32) -> Unmanaged<CGImage>?
    private static let take = unsafeBitCast(dlsym(UnsafeMutableRawPointer(bitPattern: -2), "CGWindowListCreateImageFromArray"), to: Take.self)

    /// Only my own window, never what else is open.
    static func picture(_ window: NSWindow) -> CGImage? {
        guard isAway(window) else { print("it came onto the screen, so I stopped"); exit(1) }
        var mine: [UnsafeRawPointer?] = [UnsafeRawPointer(bitPattern: window.windowNumber)]
        return take(.null, CFArrayCreate(nil, &mine, 1, nil), 1 << 0 | 1 << 3)?.takeRetainedValue()
    }

    static func save(_ image: CGImage, _ name: String) {
        let to = CGImageDestinationCreateWithURL(folder.appending(path: name + ".png") as CFURL, "public.png" as CFString, 1, nil)!
        CGImageDestinationAddImage(to, image, nil)
        CGImageDestinationFinalize(to)
    }
}

/// The window with its corners and its three buttons, which the Mac itself draws around the real one.
struct Framed<Inside: View>: View {
    var night = true
    @ViewBuilder var inside: Inside
    static var corner: Double { 24 }

    var body: some View {
        let shape = RoundedRectangle(cornerRadius: Self.corner, style: .continuous)
        inside
            .overlay(alignment: .topLeading) {
                HStack(spacing: 9) {
                    ForEach([Color(red: 1, green: 0.373, blue: 0.341), Color(red: 0.996, green: 0.737, blue: 0.180), Color(red: 0.157, green: 0.784, blue: 0.251)], id: \.self) {
                        Circle().fill($0).overlay(Circle().strokeBorder(.black.opacity(0.12), lineWidth: 0.5)).frame(width: 13, height: 13)
                    }
                }
                .padding(.leading, 22).padding(.top, 22)
            }
            .clipShape(shape)
            .overlay(shape.strokeBorder(.white.opacity(night ? 0.16 : 0.5), lineWidth: 0.75))
    }
}
