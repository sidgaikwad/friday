import Foundation
import FridayCore

/// Shows Friday only what it needs: the chats in the list, whose chat is open, and the box to
/// write in. Messages and calls are hidden, and Send shows only in the chat with yourself. The names in here are WhatsApp's own, as they
/// were on 30 December 2026.
enum WhatsAppWindow {
    static let list = "ChatListView_TableView", title = "NavigationBar_HeaderViewButton"
    static let messages = "ChatMessagesTableView", send = "ChatBar_SendButton"
    static let box = "ChatBar_ComposerTextView", voice = "ChatBar_VoiceMessageButton"
    /// WhatsApp tells these apart from messages that have the words in them.
    static let results: Set = ["ChatListSearchView_ChatResult", "ChatListSearchView_ContactResult"]

    /// `asked`: the names you or the plan spoke of. Your own chat goes by one of them if that is its real name.
    static func onlyWhatIsNeeded<Handle>(_ window: Node<Handle>, asked: [String] = []) -> Node<Handle> {
        // One thing, read again just before it is touched.
        if window.role != "AXWindow" { return part(window, boxIsEmpty: false, asked) ?? Node(handle: window.handle, role: "AXGroup") }
        let all = everything(in: window)
        // The microphone is there only while the box is empty; with words in it, Send takes its place.
        let microphone = all.contains { $0.identifier == voice }
        let canSend = all.contains { $0.identifier.hasPrefix("ChatBar_") && $0.identifier.contains("Send") }
        var shown: [Node<Handle>] = []
        // While something is searched for, only what was found counts. The whole list may still be behind it.
        if all.first(where: isSearch).map(searched) ?? "" != "" {
            shown += found(all, asked)
        } else {
            for node in all where node.identifier == list { shown += node.children.compactMap { row($0, asked) } }
        }
        shown += all.filter { $0.identifier == title || $0.identifier == box || isSearch($0) }
            .compactMap { part($0, boxIsEmpty: microphone && !canSend, asked) }
        shown = shown.map { $0.role == "AXHeading" ? titled($0, isYours: isYours(all), asked) : $0 }
        // Send shows only if the name on top and the one over the messages agree on whose chat this is.
        if isProven(all) { shown += all.filter { $0.identifier == send }.compactMap { part($0, boxIsEmpty: false, asked) } }
        return Node(handle: window.handle, role: "AXWindow", children: shown)
    }

    /// Whether the open chat is the one with yourself. A group can be called "Sam (You)" and a friend can be
    /// called "You", so both places must agree: "(You)" after the name on top, and "You" alone over the messages.
    static func isYours<Handle>(_ all: [Node<Handle>]) -> Bool {
        let titles = all.filter { $0.identifier == title }, lists = all.filter { $0.identifier == messages }
        return titles.count == 1 && lists.count == 1 && plain(titles[0].label).hasSuffix(" (You)") && plain(lists[0].label) == "Messages in chat with You"
    }

    static func isProven<Handle>(_ all: [Node<Handle>]) -> Bool {
        if isYours(all) { return true }
        let titles = all.filter { $0.identifier == title }, lists = all.filter { $0.identifier == messages }
        guard titles.count == 1, lists.count == 1 else { return false }
        let name = plain(titles[0].label)
        return !name.isEmpty && name != "You" && !name.hasSuffix("(You)") && plain(lists[0].label) == "Messages in chat with " + name
    }

    /// What your own chat is called for this task. You may call it by the name it has in WhatsApp, such as "My notes".
    private static func own(_ name: String, _ asked: [String]) -> String {
        let real = name.hasSuffix(" (You)") ? String(name.dropLast(" (You)".count)) : name
        return asked.first { sameName($0, real) } ?? Permit.yourself
    }

    private static func titled<Handle>(_ node: Node<Handle>, isYours: Bool, _ asked: [String]) -> Node<Handle> {
        var node = node
        // Any other chat that looks like yours must not pass for it.
        if isYours { node.value = own(node.value ?? "", asked) } else if node.value?.hasSuffix("(You)") == true { node.value? += " (not proven)" }
        return node
    }

    /// Your own name, as WhatsApp shows it, for its search. It stays in the hands and is never sent anywhere.
    static func yourName<Handle>(in window: Node<Handle>) -> String? {
        let all = everything(in: window)
        if isYours(all) { return all.first { $0.identifier == title }.map { String(plain($0.label).dropLast(" (You)".count)) } }
        // Or from the list. A group could look like it, but this is only for the search: the title decides whose chat it is.
        let rows = all.filter { $0.identifier == list }.flatMap(\.children).filter { $0.identifier.isEmpty && !$0.help.isEmpty }.map { name($0.label) }
        return rows.first { $0.hasSuffix(" (You)") }.map { String($0.dropLast(" (You)".count)) }
    }

    /// Whether Friday knows this chat as yours, and how WhatsApp describes each message, without its words.
    static func about<Handle>(_ window: Node<Handle>) -> String {
        let all = everything(in: window)
        let shapes = all.filter { $0.identifier == messages }.flatMap(\.children).flatMap { everything(in: $0) }.filter { !$0.label.isEmpty }.map {
            "  \($0.role): " + plain($0.label).components(separatedBy: ", ").map(Discreet.words).joined(separator: " | ")
        }
        return "the open chat is yours: \(isYours(all))\nmessages:\n" + shapes.joined(separator: "\n")
    }

    /// How many messages on the screen have these words in them.
    static func count<Handle>(_ words: String, in window: Node<Handle>) -> Int {
        func oneLine(_ text: String) -> String { plain(text).split(whereSeparator: \.isWhitespace).joined(separator: " ") }
        let words = oneLine(words)
        return everything(in: window).filter { $0.identifier == messages }.flatMap(\.children).filter { row in
            everything(in: row).contains { oneLine($0.label).contains(words) }
        }.count
    }

    private static func everything<Handle>(in node: Node<Handle>) -> [Node<Handle>] { [node] + node.children.flatMap(everything) }

    /// Whether the list of chats is on the left. "Updates" has a search box too, but that one finds channels.
    static func showsChats<Handle>(_ window: Node<Handle>) -> Bool {
        // What a page is called stands next to its search box.
        func page(_ node: Node<Handle>) -> String? {
            if node.identifier == messages { return nil }
            if node.children.contains(where: isSearch), let name = node.children.first(where: { $0.role == "AXHeading" }) { return plain(name.label) }
            return node.children.lazy.compactMap(page).first
        }
        if let page = page(window) { return page == "Chats" }
        func isOther(_ node: Node<Handle>) -> Bool {
            node.identifier != messages && (node.role == "AXHeading" && ["Updates", "Calls", "Media", "Starred"].contains(plain(node.label)) || node.children.contains(where: isOther))
        }
        return !isOther(window) && everything(in: window).contains { $0.identifier == list || $0.identifier.hasPrefix("ChatListSearchView_") }
    }

    /// The button on the left that shows the chats.
    static func chatsButton<Handle>(_ window: Node<Handle>) -> Handle? { everything(in: window).first { $0.identifier == "SidebarButton_Chats" }?.handle }

    static func isSearch<Handle>(_ node: Node<Handle>) -> Bool { node.subrole == "AXSearchField" }

    /// The words in the search box. With none, it shows its own name.
    private static func searched<Handle>(_ node: Node<Handle>) -> String {
        let words = plain(node.value ?? "")
        return words == plain(node.label) || words == "Search" ? "" : words
    }

    private static func found<Handle>(_ all: [Node<Handle>], _ asked: [String]) -> [Node<Handle>] {
        let parts = all.filter { $0.identifier.hasPrefix("ChatListSearchView_") }
        // Not finished: a row that fits no name, so that Friday waits.
        if parts.isEmpty { return all.first.map { [Node(handle: $0.handle, role: "AXRow", title: "…")] } ?? [] }
        if let wait = parts.first(where: { $0.identifier.hasSuffix("LoadingRow") }) { return [Node(handle: wait.handle, role: "AXRow", title: "…")] }
        // "See all" right after the chats or contacts hides some, and one of those could have the same name.
        // Then nothing is shown, and Friday looks through the whole list instead.
        for (one, next) in zip(parts, parts.dropFirst()) where results.contains(one.identifier) && next.identifier == "ChatListSearchView_SeeAllButton" { return [] }
        return parts.compactMap { row($0, asked) }
    }

    private static func part<Handle>(_ node: Node<Handle>, boxIsEmpty: Bool, _ asked: [String]) -> Node<Handle>? {
        switch node.identifier {
        case title: return Node(handle: node.handle, role: "AXHeading", value: name(node.label))
        case box:
            // An empty box gives no answer. That counts as empty only if the microphone says so too.
            var field = Node(handle: node.handle, role: "AXTextArea", title: "Message", value: node.value ?? (boxIsEmpty ? "" : nil))
            field.focused = node.focused
            return field
        case send: return Node(handle: node.handle, role: "AXButton", title: "Send")
        default:
            if isSearch(node) { return Node(handle: node.handle, role: "AXTextField", title: "Search", value: searched(node), focused: node.focused) }
            return row(node, asked)
        }
    }

    /// A chat in the list. The open one is a text, the others are buttons; all of them explain themselves to VoiceOver.
    private static func row<Handle>(_ node: Node<Handle>, _ asked: [String]) -> Node<Handle>? {
        guard ["AXButton", "AXStaticText"].contains(node.role), !node.label.isEmpty,
            results.contains(node.identifier) || node.identifier.isEmpty && !node.help.isEmpty else { return nil }
        let name = name(node.label)
        // Two of these make Friday stop, and the title decides which chat is really yours.
        return Node(handle: node.handle, role: "AXRow", title: name.hasSuffix(" (You)") ? own(name, asked) : name)
    }

    private static let extras: Set = [
        "pinned", "muted", "archived", "unread", "message", "messages", "mention", "mentions", "mentioned", "you", "online", "locked", "verified", "selected", "marked", "as",
    ]

    /// Takes off what WhatsApp adds after a name, such as ", 2 unread messages". Anything it doesn't
    /// know stays, and then the name fits nobody, which only makes Friday stop.
    static func name(_ label: String) -> String {
        var parts = plain(label).components(separatedBy: ", ")
        while parts.count > 1, let last = parts.last {
            let words = last.lowercased().split(separator: " ").map(String.init)
            guard !words.isEmpty, words.allSatisfy({ extras.contains($0) || $0.allSatisfy(\.isNumber) }), words.contains(where: extras.contains) else { break }
            parts.removeLast()
        }
        return parts.joined(separator: ", ")
    }

    /// Without the invisible marks that WhatsApp puts around names.
    static func plain(_ text: String) -> String {
        var kept = String.UnicodeScalarView()
        kept.append(contentsOf: text.unicodeScalars.filter { !$0.properties.isBidiControl })
        return String(kept)
    }
}
