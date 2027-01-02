import FridayCore
import Testing

@testable import MacHands

private func node(_ role: String, _ children: [Node<Int>]) -> Node<Int> { node(role, "", children) }

private func node(_ role: String, _ title: String = "", value: String? = nil, _ children: [Node<Int>] = []) -> Node<Int> {
    Node(handle: 0, role: role, title: title, value: value, children: children)
}

private func list(_ node: Node<Int>) -> String { Screen(WindowReader.read(node).map(\.item)).description }

@Test func aChatWindowComesOutAsThePlainList() {
    var search = node("AXTextField", value: "")
    search.subrole = "AXSearchField"
    search.label = "Search"
    var message = node("AXTextField", value: "Hi")
    message.placeholder = "Message"
    var close = node("AXButton")
    close.subrole = "AXCloseButton"
    close.label = "close button"
    let maya = node("AXRow", [node("AXCell", [node("AXStaticText", value: "Maya"), node("AXStaticText", value: "10:32")])])
    let window = node("AXWindow", "Friday Practice", [
        close,
        node("AXGroup", [search, node("AXScrollArea", [node("AXTable", [maya])])]),
        node("AXHeading", value: "Maya"),
        node("AXStaticText", value: "Are we still on?"),
        message, node("AXButton", "Send"),
    ])
    #expect(list(window) == """
        field "Search" = ""
        row "Maya"
        title "Maya"
        text "Are we still on?"
        field "Message" = "Hi"
        button "Send"
        """)
}

/// Laid out as the real Calculator was on 30 December 2026.
private func calculator(_ shown: String...) -> Node<Int> {
    let areas = shown.map { node("AXScrollArea", [node("AXStaticText", value: $0)]) }
    let keys = (0...9).map { node("AXButton", "\($0)") } + [node("AXButton", "Equals")]
    let history = node("AXScrollArea", [node("AXStaticText", value: "99")])
    return node("AXWindow", "Calculator", [node("AXGroup", [history]), node("AXGroup", areas + keys)])
}

@Test func calculatorsDisplaysGetNamesAndPlainNumbers() {
    func shown(_ window: Node<Int>) -> [Item] { WindowReader.read(CalculatorWindow.named(window, separator: ",")).map(\.item).filter { $0.kind == .display } }
    #expect(shown(calculator("\u{200E}12,345 - 6")) == [Item(.display, "Input", value: "12345−6")])
    #expect(shown(calculator("\u{200E}48×12", "\u{200E}576")) == [Item(.display, "Input", value: "48×12"), Item(.display, "Result", value: "576")])
    #expect(shown(calculator("1", "2", "3")) == [], "a layout it doesn't know is not guessed at")
}

private func notes(_ boxes: Int = 1, value: String? = "") -> Node<Int> {
    let mine = node("AXRow", [node("AXCell", [node("AXStaticText", value: "Secret plan"), node("AXButton", "New Note")])])
    var box = node("AXTextArea", value: value, [node("AXLink", "secret.example"), node("AXCheckBox", "Secret task")])
    box.label = "Secret title"
    return node("AXWindow", "Secret title", [
        node("AXTable", [mine]), node("AXToolbar", [node("AXButton", "New Note"), node("AXButton", "Delete"), node("AXButton", "Share")]),
        node("AXScrollArea", Array(repeating: box, count: boxes)),
    ])
}

@Test func notesShowsOnlyTheNewNoteButtonAndTheBox() {
    func shown(_ window: Node<Int>) -> [Item] { WindowReader.read(NotesWindow.onlyWhatIsNeeded(window)).map(\.item) }
    #expect(shown(notes(value: "It’s “done”\n")) == [Item(.button, "New Note"), Item(.field, "Note", value: "It's \"done\"")])
    #expect(shown(notes(2)) == [Item(.button, "New Note")], "it doesn't guess between two boxes")
    #expect(shown(notes(value: nil)) == [Item(.button, "New Note")], "a box that gives no answer isn't an empty one")
    let outline = NotesWindow.outline(notes(value: "Secret words"))
    #expect(!outline.contains("Secret") && !outline.contains("secret") && outline.contains("Delete"))
}

@Test func theNoteYouNamedIsFoundByItsTitleAlone() {
    func row(_ texts: String...) -> Node<Int> { node("AXRow", [node("AXCell", texts.map { node("AXStaticText", value: $0) })]) }
    let window = node("AXWindow", "Notes", [node("AXOutline", [row("Garden")]), node("AXScrollArea", [node("AXTable", [row("Garden jobs", "Monday", "Sow beans"), row("Trip", "Sunday", "Ask about the garden")])])])
    let titles = NotesWindow.rows(window).map(\.title)
    #expect(titles == ["Garden jobs", "Trip"] && NoteName.find("garden", among: titles).place == 0)
    #expect(NotesWindow.rows(notes()).map(\.title) == ["Secret plan"])
}

@Test func aPasswordIsNeverRead() {
    var box = node("AXTextField", "Password", value: "hunter2")
    box.subrole = "AXSecureTextField"
    let found = WindowReader.read(box)
    #expect(found.map(\.item) == [Item(.password, "Password")])
    #expect(!list(box).contains("hunter2"))
}

@Test func anUnnamedButtonIsLeftOutButWhatIsInsideIsNot() {
    #expect(WindowReader.read(node("AXButton")).isEmpty)
    #expect(list(node("AXButton", [node("AXStaticText", value: "Pin")])) == #"button "Pin""#)
}

/// Laid out as the real WhatsApp was on 30 December 2026, with made-up people.
private func whatsApp(box value: String? = nil, bar: [String] = ["ChatBar_VoiceMessageButton"], search words: String = "Search", found: [(id: String, label: String)] = []) -> Node<Int> {
    func thing(_ role: String, _ label: String, id: String = "", help: String = "", _ children: [Node<Int>] = []) -> Node<Int> {
        var it = node(role, children)
        (it.label, it.identifier, it.help) = (label, id, help)
        return it
    }
    var search = thing("AXStaticText", "Search")
    search.subrole = "AXSearchField"
    search.value = words
    var open = thing("AXStaticText", "\u{200E}Maya", help: "Opens the chat")
    open.value = "Secret message"
    var box = thing("AXTextArea", "Compose message", id: "ChatBar_ComposerTextView")
    box.value = value
    return node("AXWindow", "WhatsApp", [node("AXGroup", [
        thing("AXHeading", "Chats"), search,
        thing("AXGroup", "List of chats", id: "ChatListView_TableView", [
            open, thing("AXButton", "Tom, 2 unread messages", help: "Opens the chat"), thing("AXButton", "Smith, Ana, pinned", help: "Opens the chat"),
            thing("AXGroup", "", [thing("AXButton", "Secret advert")]),
        ]),
        thing("AXGroup", "", found.map { thing("AXButton", $0.label, id: "ChatListSearchView_" + $0.id) }),
        thing("AXButton", "Maya", id: "NavigationBar_HeaderViewButton"),
        thing("AXGroup", "Secret list", id: "ChatMessagesTableView", [thing("AXStaticText", "Secret words", help: "Secret help")]),
        box,
    ] + bar.map { thing("AXButton", "Send", id: $0) })])
}

@Test func whatsAppShowsOnlyChatsTheTitleAndTheBox() {
    func shown(_ window: Node<Int>) -> [Item] { WindowReader.read(WhatsAppWindow.onlyWhatIsNeeded(window)).map(\.item) }
    let rest = [Item(.row, "Maya"), Item(.row, "Tom"), Item(.row, "Smith, Ana"), Item(.field, "Search", value: ""), Item(.title, "Maya")]
    #expect(shown(whatsApp()) == rest + [Item(.field, "Message", value: "")])
    #expect(shown(whatsApp(box: "Hi", bar: ["ChatBar_SendButton"])) == rest + [Item(.field, "Message", value: "Hi")])
    // No answer, and no microphone to say that it is empty.
    #expect(shown(whatsApp(bar: ["ChatBar_SendButton"])) == rest + [Item(.field, "Message", value: nil)])
    #expect(shown(whatsApp(bar: [])) == rest + [Item(.field, "Message", value: nil)])
}

/// "Updates" has a search box too, but it finds channels. Typing a name there found nobody, and Friday couldn't close it.
@Test func whatsAppMustShowTheChatsBeforeSomebodyIsLookedFor() {
    func thing(_ role: String, _ label: String, id: String = "", _ children: [Node<Int>] = []) -> Node<Int> {
        var it = node(role, children)
        (it.label, it.identifier) = (label, id)
        return it
    }
    func search(_ words: String = "") -> Node<Int> {
        var it = thing("AXStaticText", "Search")
        (it.subrole, it.value) = ("AXSearchField", words)
        return it
    }
    var button = thing("AXStaticText", "Chats, 14", id: "SidebarButton_Chats")
    button.handle = 7
    let side = thing("AXGroup", "", [button, thing("AXStaticText", "Updates", id: "SidebarButton_Updates"), thing("AXHeading", "More"), thing("AXHeading", "Communities")])
    let chats = thing("AXGroup", "List of chats", id: "ChatListView_TableView")
    func window(_ parts: Node<Int>...) -> Node<Int> { node("AXWindow", "WhatsApp", [side] + parts) }

    #expect(WhatsAppWindow.showsChats(whatsApp()) && WhatsAppWindow.showsChats(whatsApp(search: "ma", found: [("ChatResult", "Maya")])))
    #expect(WhatsAppWindow.showsChats(window(thing("AXGroup", "", [thing("AXHeading", "\u{200E}Chats"), search()]), chats)))
    // The list may still be behind another page.
    #expect(!WhatsAppWindow.showsChats(window(thing("AXGroup", "", [thing("AXHeading", "Updates"), search("My Notes")]), chats)))
    #expect(!WhatsAppWindow.showsChats(window(thing("AXHeading", "Updates"), thing("AXGroup", "", [search()]), chats)))
    #expect(!WhatsAppWindow.showsChats(window(thing("AXHeading", "Communities"))) && !WhatsAppWindow.showsChats(window(thing("AXHeading", "Calls"), chats)))
    // While something is searched for, the name of the page may be gone.
    #expect(WhatsAppWindow.showsChats(window(search("ma"), thing("AXButton", "Maya", id: "ChatListSearchView_ChatResult"))))
    // Somebody can write such a word in a message.
    #expect(WhatsAppWindow.showsChats(window(chats, thing("AXGroup", "", id: "ChatMessagesTableView", [thing("AXHeading", "Updates")]))))
    #expect(WhatsAppWindow.chatsButton(window(chats)) == 7 && WhatsAppWindow.chatsButton(whatsApp()) == nil)
}

@Test func onlyWhatWhatsAppAddsIsTakenOffAName() {
    #expect(WhatsAppWindow.name("Maya, muted, 12 unread messages") == "Maya")
    #expect(WhatsAppWindow.name("Class of 2009, 2010") == "Class of 2009, 2010")
    #expect(WhatsAppWindow.name("Maya, typing something") == "Maya, typing something")
}

@Test func whatsAppsSearchShowsChatsAndContactsButNotMessages() {
    func rows(_ found: (id: String, label: String)...) -> [String] {
        WindowReader.read(WhatsAppWindow.onlyWhatIsNeeded(whatsApp(search: "ma", found: found))).map(\.item).filter { $0.kind == .row }.map(\.name)
    }
    #expect(rows(("ChatResult", "Maya, 1 unread message"), ("ContactResult", "Mark"), ("MessageResult", "Maya"), ("SeeAllButton", "See all")) == ["Maya", "Mark"])
    #expect(rows(("ChatResult", "Maya"), ("SeeAllButton", "See all"), ("MessageResult", "Tom")) == [], "a hidden one could have the same name")
    #expect(rows(("ChatResult", "Maya"), ("LoadingRow", "")) == ["…"], "it isn't finished")
    #expect(rows() == ["…"], "nothing yet; the whole list behind it doesn't count")
}

/// Every chat needs two proofs: the name on top, and what stands over the messages.
@Test func sendShowsOnlyWhereItIsProvenWhoseChatItIs() {
    func shown(_ title: String, over messages: String) -> [Item] {
        var window = whatsApp(box: "Hi", bar: ["ChatBar_SendButton"])
        func change(_ node: inout Node<Int>) {
            if node.identifier == "NavigationBar_HeaderViewButton" { node.label = title }
            if node.identifier == "ChatMessagesTableView" { node.label = messages }
            for place in node.children.indices { change(&node.children[place]) }
        }
        change(&window)
        return WindowReader.read(WhatsAppWindow.onlyWhatIsNeeded(window)).map(\.item).filter { $0.kind == .title || $0.kind == .button }
    }
    #expect(shown("\u{200E}Sam (You)", over: "Messages in chat with \u{200E}You") == [Item(.title, Permit.yourself), Item(.button, "Send")])
    #expect(shown("Sam (You)", over: "Messages in chat with Sam (You)") == [Item(.title, "Sam (You) (not proven)")], "a group with that name")
    #expect(shown("Maya", over: "Messages in chat with Maya") == [Item(.title, "Maya"), Item(.button, "Send")])
    #expect(shown("Maya", over: "Messages in chat with Mark") == [Item(.title, "Maya")])
    #expect(shown("You", over: "Messages in chat with You") == [Item(.title, "You")], "a friend called You")
    #expect(shown("Myself (You)", over: "Messages in chat with Myself (You)") == [Item(.title, "Myself (You) (not proven)")])
}

/// You may call your own chat by the name it has in WhatsApp. It must still be proven as yours.
@Test func yourOwnChatAnswersToItsRealName() {
    func window(row: String, title: String, over messages: String, found: [(id: String, label: String)] = []) -> Node<Int> {
        var window = whatsApp(box: "Hi", bar: ["ChatBar_SendButton"], search: found.isEmpty ? "Search" : "my notes", found: found)
        func change(_ node: inout Node<Int>) {
            if node.label == "Tom, 2 unread messages" { node.label = row }
            if node.identifier == "NavigationBar_HeaderViewButton" { node.label = title }
            if node.identifier == "ChatMessagesTableView" { node.label = messages }
            for place in node.children.indices { change(&node.children[place]) }
        }
        change(&window)
        return window
    }
    func shown(_ window: Node<Int>, _ asked: String...) -> [Item] {
        WindowReader.read(WhatsAppWindow.onlyWhatIsNeeded(window, asked: asked)).map(\.item).filter { [.row, .title, .button].contains($0.kind) }
    }
    let send = Item(.button, "Send"), maya = Item(.row, "Maya"), ana = Item(.row, "Smith, Ana")
    let yours = window(row: "\u{200E}My notes (You), pinned", title: "\u{200E}My notes (You)", over: "Messages in chat with You")
    #expect(shown(yours, "My Notes") == [maya, Item(.row, "My Notes"), ana, Item(.title, "My Notes"), send])
    #expect(shown(yours) == [maya, Item(.row, Permit.yourself), ana, Item(.title, Permit.yourself), send])
    #expect(shown(yours, "Notes") == shown(yours), "not its whole name")
    #expect(WhatsAppWindow.yourName(in: yours) == "My notes")
    #expect(WhatsAppWindow.yourName(in: window(row: "My notes (You)", title: "Maya", over: "Messages in chat with Maya")) == "My notes")
    // As the search showed it on 31 December 2026.
    let searched = window(row: "Tom", title: "Maya", over: "Messages in chat with Maya", found: [("ChatResult", "My notes (You)"), ("MessageResult", "My notes")])
    #expect(shown(searched, "My Notes").first == Item(.row, "My Notes") && shown(searched, "My Notes").count { $0.kind == .row } == 1)
    // A group with the same name: two rows, so Friday stops. And one that only looks like yours can't be sent to.
    let two = window(row: "Tom", title: "Maya", over: "Messages in chat with Maya", found: [("ChatResult", "My notes (You)"), ("ChatResult", "My Notes")])
    #expect(shown(two, "My Notes").count { $0 == Item(.row, "My Notes") } == 2)
    let group = window(row: "Tom", title: "My notes (You)", over: "Messages in chat with My notes (You)")
    #expect(shown(group, "My Notes").suffix(1) == [Item(.title, "My notes (You) (not proven)")])
}

@Test func aSentMessageIsProvenByOneMoreOfIt() {
    func window(_ messages: String...) -> Node<Int> {
        var table = node("AXGroup", messages.map { var it = node("AXStaticText"); it.label = $0; return it })
        table.identifier = "ChatMessagesTableView"
        return node("AXWindow", "WhatsApp", [table])
    }
    #expect(WhatsAppWindow.count("buy milk", in: window("Your message, buy  milk, 10:32", "buy eggs")) == 1)
    #expect(WhatsAppWindow.count("buy milk", in: window("buy milk, 10:32", "\u{200E}buy milk, 10:40")) == 2)
}
