import AppKit
import CoreImage.CIFilterBuiltins
import SwiftUI

/// Connects your iPhone, so this Mac can do what you ask for there.
struct PhonePage: View {
    @Environment(\.theme) private var theme
    @Bindable var model: AppModel
    @State private var copied = false
    @State private var sure = false

    var body: some View {
        Scroller(name: "iPhone", about: "Ask Friday on your iPhone, and this Mac does it.") {
            Part("Your iPhone", note: "Only the one iPhone that scanned the code can ask. Everything between the two is encrypted and stays on your own network.") {
                SwitchRow("Take requests from my iPhone", isOn: $model.settings.iPhone)
                if model.settings.iPhone {
                    if let trouble = model.iPhone.trouble { Text(trouble).font(.note).foregroundStyle(theme.warn).padding(.horizontal, 16).padding(.vertical, 12).frame(maxWidth: .infinity, alignment: .leading) }
                    if model.iPhone.isPaired { paired } else if let code = model.iPhone.code { connect(code) }
                }
            }
            Part("Good to know") {
                Row("You still say yes", "Before a message is sent, or anything risky, this Mac and your iPhone both ask you, also for what you started here. The first answer counts. The question goes there with the name and the message in it.") { EmptyView() }
                Row("The Mac must be awake, with Friday open", "While it's locked, it only answers questions. It never presses anything.") { EmptyView() }
            }
        }
    }

    private var paired: some View {
        Row("Connected", model.iPhone.isHere ? "It's here now." : "It comes back when you open Friday on it.") {
            Button("Forget it") { sure = true }.buttonStyle(SoftButton(tone: theme.bad))
                .confirmationDialog("Forget this iPhone?", isPresented: $sure) {
                    Button("Forget it", role: .destructive, action: model.act.forgetPhone)
                } message: { Text("It can't ask this Mac for anything until it scans a new code.") }
        }
    }

    private func connect(_ code: String) -> some View {
        HStack(alignment: .center, spacing: 22) {
            if let picture = Self.picture(of: code) {
                Image(nsImage: picture).interpolation(.none).resizable().frame(width: 148, height: 148)
                    .padding(12).background(.white, in: .rect(cornerRadius: 16, style: .continuous))
                    .accessibilityLabel("The code for your iPhone")
            }
            VStack(alignment: .leading, spacing: 9) {
                Text("Open Friday on your iPhone").font(.rowTitle)
                Text("Go to Settings, Your Mac, and scan this code. It's a secret, so show it to nobody else.").font(.note).foregroundStyle(theme.quiet).fixedSize(horizontal: false, vertical: true)
                Button(copied ? "Copied" : "Copy the code") { copy(code) }.buttonStyle(SoftButton()).padding(.top, 3)
            }
            Spacer(minLength: 0)
        }
        .padding(16)
    }

    private func copy(_ code: String) {
        let board = NSPasteboard.general
        board.clearContents()
        board.setString(code, forType: .string)
        // Clipboard histories leave out what is marked like this.
        board.setString("", forType: .init("org.nspasteboard.ConcealedType"))
        copied = true
    }

    static func picture(of code: String) -> NSImage? {
        let maker = CIFilter.qrCodeGenerator()
        (maker.message, maker.correctionLevel) = (Data(code.utf8), "M")
        guard let small = maker.outputImage, let image = CIContext().createCGImage(small, from: small.extent) else { return nil }
        return NSImage(cgImage: image, size: small.extent.size)
    }
}
