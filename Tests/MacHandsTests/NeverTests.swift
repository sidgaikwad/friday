import Foundation
import Testing

@testable import MacHands

private func hands(_ id: String) -> AllowedApp? { AllowedApp.other(InstalledApp(name: "App", url: URL(filePath: "/Applications/App.app"), bundleID: id)) }

@Test func everyPasswordManagerTerminalAndEditorIsLeftAlone() {
    for id in FrontWindow.secret { #expect(hands(id) == nil, "\(id) is too secret to look at, but it could be pressed") }
    for id in ["org.alacritty", "co.zeit.hyper", "com.microsoft.VSCodeInsiders", "com.vscodium", "com.sublimetext.4", "com.exafunction.windsurf", "com.jetbrains.intellij", "com.jetbrains.pycharm.ce", "com.google.android.studio"] {
        #expect(hands(id) == nil, "\(id)")
    }
    #expect(hands("com.apple.reminders") != nil)
}
