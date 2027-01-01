import Foundation
import FridayCore

/// An app on this Mac that Friday wasn't prepared for.
public struct InstalledApp: Sendable, Equatable {
    public let name: String
    public let url: URL
    public let bundleID: String

    public init(name: String, url: URL, bundleID: String) { (self.name, self.url, self.bundleID) = (name, url, bundleID) }

    /// Every app you could name. Only the usual folders are looked in.
    public static func all() -> [InstalledApp] {
        let folders = ["/Applications", "/Applications/Utilities", "/System/Applications", "/System/Applications/Utilities", NSHomeDirectory() + "/Applications"]
        var seen: Set<String> = [], found: [InstalledApp] = []
        for folder in folders {
            let inside = (try? FileManager.default.contentsOfDirectory(at: URL(filePath: folder), includingPropertiesForKeys: nil, options: .skipsHiddenFiles)) ?? []
            for url in inside where url.pathExtension == "app" {
                guard let id = Bundle(url: url)?.bundleIdentifier, seen.insert(id).inserted else { continue }
                found.append(InstalledApp(name: url.deletingPathExtension().lastPathComponent, url: url, bundleID: id))
            }
        }
        return found
    }

    /// The words this app puts on its own buttons, from its files. Whatever isn't among them may be private.
    public func ownNames() -> [String] {
        var folders = [url.appending(path: "Contents/Resources")]
        // Apple keeps the words of its bigger apps in parts next to the system, such as RemindersUICore.
        if bundleID.hasPrefix("com.apple.") {
            let parts = (try? FileManager.default.contentsOfDirectory(atPath: "/System/Library/PrivateFrameworks")) ?? []
            let start = name.hasSuffix("s") ? String(name.dropLast()) : name
            folders += parts.filter { $0.hasPrefix(start.replacingOccurrences(of: " ", with: "")) }.prefix(20).map { URL(filePath: "/System/Library/PrivateFrameworks/\($0)/Resources") }
        }
        let languages = [Locale.current.language.languageCode?.identifier ?? "en", "en", "Base", "en_US", "en_GB"]
        var names: Set<String> = []
        for folder in folders {
            for file in (try? FileManager.default.contentsOfDirectory(at: folder, includingPropertiesForKeys: nil)) ?? [] where file.pathExtension == "loctable" {
                guard let all = Self.table(file) else { continue }
                for language in languages { names.formUnion(Self.words(all[language])) }
            }
            for language in languages {
                let inside = folder.appending(path: "\(language).lproj")
                for file in (try? FileManager.default.contentsOfDirectory(at: inside, includingPropertiesForKeys: nil)) ?? [] where file.pathExtension == "strings" {
                    names.formUnion(Self.words(Self.table(file)))
                }
            }
        }
        return Array(names)
    }

    private static func table(_ file: URL) -> [String: Any]? {
        guard let data = try? Data(contentsOf: file) else { return nil }
        return (try? PropertyListSerialization.propertyList(from: data, format: nil)) as? [String: Any]
    }

    private static func words(_ table: Any?) -> [String] {
        (table as? [String: Any])?.values.compactMap { $0 as? String }.map { $0.replacingOccurrences(of: "…", with: "").trimmingCharacters(in: .whitespaces) } ?? []
    }

    /// Never touched, by the maker's own name for it: a copy of Terminal under another name is still one.
    static func isNever(_ id: String) -> Bool { never.contains(id) || FrontWindow.secret.contains(id) || id.hasPrefix("com.jetbrains.") }

    private static let never: Set = [
        "com.apple.Terminal", "com.googlecode.iterm2", "com.mitchellh.ghostty", "dev.warp.Warp-Stable", "net.kovidgoyal.kitty", "com.github.wez.wezterm", "org.alacritty", "co.zeit.hyper", "org.tabby", "com.cmuxterm.app", "com.raphaelamorim.rio",
        "com.apple.dt.Xcode", "com.microsoft.VSCode", "com.microsoft.VSCodeInsiders", "com.vscodium", "com.todesktop.230313mzl4w4u92", "com.exafunction.windsurf", "dev.zed.Zed", "dev.zed.Zed-Preview", "com.trae.app", "dev.kiro.desktop", "com.google.antigravity",
        "com.sublimetext.3", "com.sublimetext.4", "com.panic.Nova", "com.barebones.bbedit", "com.macromates.TextMate", "org.vim.MacVim", "org.gnu.Emacs", "com.google.android.studio",
        "com.apple.systempreferences", "com.apple.ScriptEditor2", "com.apple.Automator", "com.apple.shortcuts", "com.apple.DiskUtility",
        "com.apple.ActivityMonitor", "com.apple.Console", "com.apple.MigrateAssistant", "dev.friday.app", "com.anthropic.claudefordesktop",
    ]
}

/// Makes any window readable enough to work in.
enum OtherWindow {
    static let unnamed = "Unnamed box"
    static let unnamedButton = "Unnamed button"

    /// Boxes without a name get one, so they can be asked for.
    /// `known` gives the names that came from a picture.
    static func named<Handle>(_ node: Node<Handle>, known: (Handle) -> String? = { _ in nil }) -> Node<Handle> {
        var count = 0, buttons = 0
        func walk(_ node: Node<Handle>) -> Node<Handle> {
            var node = node
            if WindowReader.rolesWithWords.contains(node.role), !["AXStaticText", "AXHeading"].contains(node.role), node.subrole != "AXSecureTextField",
                [node.title, node.label, node.placeholder, node.help].allSatisfy(\.isEmpty)
            {
                count += 1
                node.title = "\(unnamed) \(count)"
            } else if ["AXButton", "AXMenuButton", "AXPopUpButton"].contains(node.role), WindowReader.read(node).first?.item.name.isEmpty != false,
                !["AXCloseButton", "AXMinimizeButton", "AXFullScreenButton", "AXZoomButton"].contains(node.subrole)
            {
                buttons += 1
                node.title = known(node.handle) ?? "\(unnamedButton) \(buttons)"
            }
            node.children = node.children.map(walk)
            return node
        }
        return walk(node)
    }
}

extension Element {
    /// The commands in the menu bar, without the Mac's own menu, the list of windows, and menus inside menus,
    /// which hold the names of your files.
    func menuItems() throws -> [(name: String, handle: Element)] {
        guard let bar = try element("AXMenuBar") else { return [] }
        var found: [(String, Element)] = []
        for menu in try (bar.elements("AXChildren") ?? []).dropFirst() {
            let title = try menu.value("AXTitle") as? String ?? ""
            guard !["Window", "Help", "Edit"].contains(title), let list = try menu.elements("AXChildren")?.first else { continue }
            for item in try list.elements("AXChildren") ?? [] {
                let values = try item.values(["AXTitle", "AXEnabled", "AXChildren"])
                guard let name = values["AXTitle"] as? String, !name.isEmpty, values["AXEnabled"] as? Bool == true, (values["AXChildren"] as? [AnyObject] ?? []).isEmpty else { continue }
                found.append((name.replacingOccurrences(of: "…", with: ""), item))
            }
        }
        // Two with one name can't be told apart.
        let names = Dictionary(grouping: found, by: \.0)
        return found.filter { names[$0.0]?.count == 1 }
    }
}
