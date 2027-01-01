import AuthenticationServices
import PhoneKit
import SwiftUI

/// Connects your Zepto account. The page in the middle is Zepto's own, in a browser of iOS that Friday can't look into.
struct ZeptoPage: View {
    @Environment(\.theme) private var theme
    @Environment(\.scenePhase) private var phase
    @Environment(\.webAuthenticationSession) private var web
    @Bindable var phone: Phone
    private var zepto: ZeptoAccount { phone.zepto }

    var body: some View {
        Page(name: "Zepto") {
            Section {
                Picker("Things go", selection: $phone.settings.fillsOwnCart) { Text("In the Zepto app").tag(false); Text("In Friday's cart").tag(true) }
            } footer: { Foot { Text(phone.settings.fillsOwnCart ? "I add things and show you the total here, by myself. But this is a second cart that Zepto keeps for me. The Zepto app never shows it." : "I open the Zepto app on what you want, and you tap Add. That is the cart you see there. No login is needed for this.") } }
            if phone.settings.fillsOwnCart {
            Section {
                if zepto.isConnected {
                    LabeledContent("Zepto") { HStack(spacing: 6) { Image(systemName: "checkmark.circle.fill"); Text("Connected") }.foregroundStyle(theme.good).fixedSize() }
                    Button("Check it") { Task { await zepto.check() } }
                    Button("Disconnect", role: .destructive) { Task { await zepto.disconnect() } }
                } else {
                    Button("Connect Zepto", systemImage: "cart") { Task { await zepto.connect(show) } }
                }
                if zepto.isBusy { HStack(spacing: 10) { ProgressView(); Text("One moment").foregroundStyle(theme.quiet) } }
                if zepto.news == nil, let why = zepto.hasEndedWhy { Label(why, systemImage: "exclamationmark.circle.fill").foregroundStyle(theme.bad) }
                if let news = zepto.news { Label(news.words, systemImage: news.isGood ? "checkmark.circle.fill" : "exclamationmark.circle.fill").foregroundStyle(news.isGood ? theme.good : theme.bad) }
            } footer: { Foot { Text("You type your number and the code on Zepto's own page. I don't see them. Zepto gives me a key, and I keep it in this iPhone's Keychain.") } }
            .disabled(zepto.isBusy)
            if zepto.isConnected {
                Section {
                    LabeledContent("Address", value: zepto.address ?? "I'll ask you")
                    if zepto.address != nil { Button("Use another address") { zepto.forgetAddress() } }
                } footer: { Foot { Text("What there is, and for how much, depends on it. The addresses are the ones you saved at Zepto.") } }
            }
            Section("What I do with it") {
                Text("Say \u{201C}Add milk to my Zepto cart\u{201D}. I find it, tell you the name, the size and the price, and add it after your yes.")
                Text("Then I show you the total and the address. \u{201C}Place order\u{201D} needs your finger, never only your voice, and it places a real order at Zepto. Zepto gives a page for paying only after that.")
                Text("You pay on that page. I never pay, and I never pick how you pay.")
            }
            Section("What the key could do") {
                Text("It may be good for more than the cart, even for ordering. I use it only for your saved addresses, the search, the cart, and an order you press for.")
            }
            }
            Section {} footer: { Foot { Text(!phone.settings.fillsOwnCart ? "Friday isn't made by Zepto." : "This is Zepto's own service for AI apps, and it has a cart of its own: the Zepto app doesn't show it, and Zepto may forget it when I start again. Ask me what's in it. Friday isn't made by Zepto.") } }
        }
        .onChange(of: phase) { if phase == .active { Task { await zepto.cameBack() } } }
    }

    private func show(_ page: URL) async throws { try await web.showZepto(page) }
}

/// Brings up Zepto's page when Friday needs it in the middle of something, and lets it go on after that.
struct ConnectsZepto: ViewModifier {
    @Environment(\.scenePhase) private var phase
    @Environment(\.webAuthenticationSession) private var web
    let phone: Phone

    func body(content: Content) -> some View {
        content
            .onChange(of: phone.connectsZepto) {
                guard phone.connectsZepto else { return }
                Task {
                    await phone.zepto.connect(again: true) { try await web.showZepto($0) }
                    phone.zeptoCameBack()
                }
            }
            .onChange(of: phase) { if phase == .active, phone.connectsZepto { Task { await phone.zepto.cameBack() } } }
    }
}

extension WebAuthenticationSession {
    /// Nothing of it stays in Safari.
    @MainActor fileprivate func showZepto(_ page: URL) async throws { _ = try await authenticate(using: page, callbackURLScheme: ZeptoAccount.scheme, preferredBrowserSession: .ephemeral) }
}
