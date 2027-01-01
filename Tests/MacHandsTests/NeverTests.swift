import Foundation
import Testing

@testable import MacHands

private func hands(_ id: String) -> AllowedApp? { AllowedApp.other(InstalledApp(name: "App", url: URL(filePath: "/Applications/App.app"), bundleID: id)) }

@Test func knownPasswordManagersTerminalsAndEditorsAreLeftAlone() {
    for id in FrontWindow.secret { #expect(hands(id) == nil, "\(id) is too secret to look at, but it could be pressed") }
    for id in ["com.lastpass.lastpassmacdesktop", "com.dashlane.dashlanephonefinal", "in.sinew.Enpass-Desktop", "com.nordsec.nordpass", "com.keepersecurity.passwordmanager", "com.hicknhacksoftware.MacPass", "com.markmcguill.strongbox"] {
        #expect(hands(id) == nil && FrontWindow.secret.contains(id), "\(id)")
    }
    for id in ["com.cmuxterm.app", "com.raphaelamorim.rio", "com.trae.app", "dev.kiro.desktop", "com.google.antigravity", "org.alacritty", "co.zeit.hyper", "com.microsoft.VSCodeInsiders", "com.vscodium", "com.sublimetext.4", "com.exafunction.windsurf", "com.jetbrains.intellij", "com.jetbrains.pycharm.ce", "com.google.android.studio"] {
        #expect(hands(id) == nil, "\(id)")
    }
    #expect(hands("com.apple.reminders") != nil)
}
