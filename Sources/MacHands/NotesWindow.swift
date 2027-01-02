/// Shows Friday two things in Notes and hides the rest: the New Note button and the box to write in.
///
/// The names of your notes, links and checklists never get further than this, also when it opens the one you named. With no
/// other button to see, Friday can't press one, such as Delete.
enum NotesWindow {
    static func onlyWhatIsNeeded<Handle>(_ window: Node<Handle>) -> Node<Handle> {
        var boxes: [Node<Handle>] = []
        var buttons: [Node<Handle>] = []
        var unreadable = false
        func look(_ node: Node<Handle>) {
            if node.role == "AXTextArea" {
                // No answer isn't the same as empty: with no note open, the real one gives none.
                guard let value = node.value else { return unreadable = true }
                var box = Node(handle: node.handle, role: node.role, title: "Note", value: plain(value))
                box.focused = node.focused
                return boxes.append(box)
            }
            if isButton(node), [node.title, node.label, node.help].contains("New Note") {
                return buttons.append(Node(handle: node.handle, role: "AXButton", title: "New Note"))
            }
            // A list of notes holds nothing that is needed.
            if node.role != "AXRow" { node.children.forEach(look) }
        }
        look(window)
        // With two boxes there is no telling which is the note.
        if window.role == "AXTextArea" || window.role == "AXButton" { return (boxes + buttons).first ?? Node(handle: window.handle, role: "AXGroup") }
        return Node(handle: window.handle, role: "AXWindow", children: buttons + (boxes.count == 1 && !unreadable ? boxes : []))
    }

    /// Every note in the list with its title, which is the first text in its row. Only for finding the one you named, and the titles stay here.
    /// Your folders are in an outline, so they aren't among them.
    static func rows<Handle>(_ window: Node<Handle>) -> [(title: String, handle: Handle)] {
        func first(_ node: Node<Handle>) -> String? {
            if node.role == "AXStaticText" || node.role == "AXTextField", let text = [node.value ?? "", node.title, node.label].first(where: { !$0.isEmpty }) { return text }
            return node.children.lazy.compactMap(first).first
        }
        func look(_ node: Node<Handle>, inTable: Bool) -> [(title: String, handle: Handle)] {
            if node.role == "AXOutline" { return [] }
            if inTable, node.role == "AXRow" { return [(plain(first(node) ?? node.label), node.handle)] }
            return node.children.flatMap { look($0, inTable: inTable || node.role == "AXTable") }
        }
        return look(window, inTable: false)
    }

    private static func isButton<Handle>(_ node: Node<Handle>) -> Bool { ["AXButton", "AXMenuButton", "AXPopUpButton"].contains(node.role) }

    /// Notes ends a note with a new line and makes quotes curly.
    static func plain(_ text: String) -> String {
        var text = text
        while text.last?.isNewline == true { text.removeLast() }
        for (curly, straight) in ["’": "'", "‘": "'", "“": "\"", "”": "\""] { text = text.replacing(curly, with: straight) }
        return text
    }

    /// How the window is built, without a word of what is in your notes. Only buttons outside them are named.
    static func outline<Handle>(_ node: Node<Handle>, depth: Int = 0, about: (Handle) -> String = { _ in "" }) -> String {
        let space = String(repeating: "  ", count: depth)
        if ["AXRow", "AXCell", "AXTextArea"].contains(node.role) {
            return "\(space)\(node.role) label: \(node.label.count) letters, value: \(node.value.map { "\($0.count) letters" } ?? "none") \(node.role == "AXTextArea" ? about(node.handle) : "")"
        }
        var line = space + node.role
        if isButton(node) || node.role == "AXToolbar" || node.subrole == "AXSearchField" {
            line += " title=\(node.title.debugDescription) label=\(node.label.debugDescription) help=\(node.help.debugDescription)"
        }
        return ([line] + node.children.map { outline($0, depth: depth + 1, about: about) }).joined(separator: "\n")
    }
}
