import AuthenticationServices
import PhoneKit
import SwiftUI

/// Connects your Zepto account. The page in the middle is Zepto's own, in a browser of iOS that Friday can't look into.
struct ZeptoPage: View {
    @Environment(\.theme) private var theme
    @Environment(\.scenePhase) private var phase
    @Environment(\.webAuthenticationSession) private var web
    let zepto: ZeptoAccount

    var body: some View {
        Page(name: "Zepto") {
            Section {
                if zepto.isConnected {
                    LabeledContent("Zepto") { HStack(spacing: 6) { Image(systemName: "checkmark.circle.fill"); Text("Connected") }.foregroundStyle(theme.good).fixedSize() }
                    Button("Check it") { Task { await zepto.check() } }
                    Button("Disconnect", role: .destructive) { Task { await zepto.disconnect() } }
                } else {
                    Button("Connect Zepto", systemImage: "cart") { Task { await zepto.connect(show) } }
                }
                if zepto.isBusy { HStack(spacing: 10) { ProgressView(); Text("One moment").foregroundStyle(theme.quiet) } }
                if let news = zepto.news { Label(news.words, systemImage: news.isGood ? "checkmark.circle.fill" : "exclamationmark.circle.fill").foregroundStyle(news.isGood ? theme.good : theme.bad) }
            } footer: { Foot { Text("You type your number and the code on Zepto's own page. I don't see them. Zepto gives me a key, and I keep it in this iPhone's Keychain.") } }
            .disabled(zepto.isBusy)
            Section("What the key may do") {
                Text("Read, such as products and your past orders. I ask Zepto for nothing that could change your cart, order or pay.")
                Text("So far I only check that it works. Finding things and telling you the price comes later.")
            }
            Section {} footer: { Foot { Text("This is Zepto's own service for AI apps. Friday isn't made by Zepto. Connected or not, \u{201C}Add milk to my Zepto cart\u{201D} still opens the Zepto app, and you tap Add there.") } }
        }
        .onChange(of: phase) { if phase == .active { Task { await zepto.cameBack() } } }
    }

    /// Nothing of it stays in Safari.
    private func show(_ page: URL) async throws { _ = try await web.authenticate(using: page, callbackURLScheme: ZeptoAccount.scheme, preferredBrowserSession: .ephemeral) }
}
