import Foundation

/// Small things that need no plan and no AI. Only when they are all you said: "scroll down and send it" isn't one.
public enum Quick: Equatable, Sendable {
    case site(Site)
    /// A key for the app in front.
    case key(FrontKey)
    case vitals(Set<Vital>)
    /// A message for a new Claude Code session, or "" for an empty one.
    case claude(String)

    /// `apps`: the names of the apps that are here. An app wins over a website with its name.
    public static func read(_ said: String, apps: [String] = []) -> Quick? {
        if let message = claudeMessage(in: said) { return .claude(message) }
        if let site = Site.read(said, apps: apps) { return .site(site) }
        let words = bare(said)
        if let key = FrontKey.named(words.joined(separator: " ")) { return .key(key) }
        if let vitals = Vital.asked(words) { return .vitals(vitals) }
        return nil
    }

    static func bare(_ said: String) -> [String] {
        var words = said.lowercased().replacing("’", with: "'").split { !$0.isLetter && !$0.isNumber && $0 != "'" }.map(String.init)
        while let first = words.first, ["please", "hey", "friday", "ok", "okay", "now", "just"].contains(first) { words.removeFirst() }
        if words.count > 2, ["can", "could", "would"].contains(words[0]), words[1] == "you" { words.removeFirst(2) }
        while let last = words.last, ["please", "friday", "now"].contains(last) { words.removeLast() }
        return words
    }

    /// "Tell Claude Code to fix the login", "Claude Code: fix the login", "start a new Claude Code session".
    static func claudeMessage(in said: String) -> String? {
        let text = said.trimmingCharacters(in: .whitespacesAndNewlines)
        // How a speech model may write it.
        let name = #"(?:claude|cloud|clod)[ -]?code"#
        let patterns = [
            #"^(?:please )?(?:tell|ask) \#(name)(?: to)?[,:]?\s+(.+)$"#,
            #"^\#(name)\s*[:,]\s*(.+)$"#,
            #"^(?:please )?(?:start|open|make|create)(?: a| the)?(?: new)? \#(name)(?: session)?(?:\s*[:,]\s*|\s+(?:with|that says|saying|and tell it to|and ask it to|to)\s+)(.+)$"#,
        ]
        for pattern in patterns {
            guard let find = try? Regex(pattern).ignoresCase().dotMatchesNewlines(), let match = text.firstMatch(of: find), let words = match.output[1].substring else { continue }
            let message = words.trimmingCharacters(in: .whitespacesAndNewlines)
            return message.prefix(1).uppercased() + message.dropFirst()
        }
        let words = bare(said).joined(separator: " ")
        return ["claude", "cloud"].contains { name in ["start", "open"].contains { verb in ["\(verb) a new \(name) code session", "\(verb) a \(name) code session", "\(verb) new \(name) code session", "\(verb) \(name) code"].contains(words) } } ? "" : nil
    }
}

// MARK: Websites

public struct Site: Equatable, Sendable {
    public let url: URL
    /// What to call it.
    public let name: String
    /// The browser you named.
    public var browser: String?
    public init(url: URL, name: String, browser: String? = nil) { (self.url, self.name, self.browser) = (url, name, browser) }

    static let known: [String: String] = [
        "github": "github.com", "youtube": "youtube.com", "gmail": "mail.google.com", "google": "google.com", "google maps": "maps.google.com", "google docs": "docs.google.com", "google drive": "drive.google.com",
        "google calendar": "calendar.google.com", "google meet": "meet.google.com", "twitter": "x.com", "x": "x.com", "linkedin": "linkedin.com", "reddit": "reddit.com", "netflix": "netflix.com", "amazon": "amazon.com", "instagram": "instagram.com",
        "facebook": "facebook.com", "wikipedia": "wikipedia.org", "chatgpt": "chatgpt.com", "claude": "claude.ai", "stack overflow": "stackoverflow.com", "hacker news": "news.ycombinator.com", "spotify": "open.spotify.com",
        "notion": "notion.so", "figma": "figma.com", "vercel": "vercel.com", "hugging face": "huggingface.co", "whatsapp web": "web.whatsapp.com", "product hunt": "producthunt.com",
    ]
    public static let browsers: [String: String] = [
        "chrome": "Google Chrome", "google chrome": "Google Chrome", "safari": "Safari", "arc": "Arc", "firefox": "Firefox", "brave": "Brave Browser", "edge": "Microsoft Edge", "microsoft edge": "Microsoft Edge", "dia": "Dia", "zen": "Zen",
    ]

    /// Only an address of the open web. No files, no other programs, no names and passwords in it.
    public static func address(_ text: String) -> URL? {
        var text = text.trimmingCharacters(in: .whitespacesAndNewlines)
        if !text.contains("://") { text = "https://" + text }
        guard text.count <= 500, let url = URL(string: text), let host = url.host()?.lowercased(), ["https", "http"].contains(url.scheme?.lowercased()), url.user() == nil, url.password() == nil, url.port == nil else { return nil }
        let parts = host.split(separator: ".", omittingEmptySubsequences: false)
        // A name such as budget.csv is a file.
        let files: Set = ["csv", "txt", "pdf", "doc", "docx", "xls", "xlsx", "png", "jpg", "jpeg", "gif", "zip", "md", "py", "js", "ts", "swift", "json", "html", "mov", "mp4", "mp3", "key", "pages", "numbers", "local", "ppt", "pptx", "heic", "rtf", "wav", "dmg", "epub", "svg", "webp", "log", "xml", "tar", "gz", "rar", "ics"]
        guard parts.count >= 2, parts.allSatisfy({ !$0.isEmpty && $0.allSatisfy { $0.isASCII && ($0.isLetter || $0.isNumber || $0 == "-") } }), let last = parts.last, last.count >= 2, last.allSatisfy(\.isLetter), !files.contains(String(last)) else { return nil }
        return url
    }

    static func read(_ said: String, apps: [String]) -> Site? {
        let text = said.trimmingCharacters(in: CharacterSet(charactersIn: " \n\t.!?")).replacing("’", with: "'")
        var words = text.split(separator: " ").map(String.init)
        func low(_ words: some Sequence<String>) -> String { words.joined(separator: " ").lowercased().filter { $0 != "," } }
        while let first = words.first, ["please", "hey", "friday", "ok", "now"].contains(low([first])) { words.removeFirst() }
        while let last = words.last, last.lowercased() == "please" { words.removeLast() }
        // "... in Chrome" at the end.
        var browser: String?, inBrowser = false
        for count in [3, 2] where words.count > count && ["in", "on", "with", "using"].contains(low([words[words.count - count]])) {
            let name = low(words.suffix(count - 1)).replacing("the ", with: "").replacing("my ", with: "")
            guard name == "browser" || browsers[name] != nil else { continue }
            (browser, inBrowser) = (browsers[name], true)
            words.removeLast(count)
            break
        }
        func made(_ url: URL?, _ name: String) -> Site? { url.map { Site(url: $0, name: name, browser: browser) } }

        if let query = searched(low(words), words), !query.words.isEmpty {
            // "It" is something you two spoke of, and a second wish is no part of the search.
            let asked = Words(query.words).joined
            // "Plug and play" and "show and tell" aren't wishes: those name a thing, or a person and what to say.
            let wish = /\b(?:and|then) (?:(?:play|open|send|add|save|click) (?:the|it|that|this|them|my|me)\b|(?:text|tell|message|whatsapp|email|remind) (?:me|him|her|them|my|\p{Lu}\w*) \w)/
            guard ![" it ", " that ", " this ", " that for me ", " it for me "].contains(asked), query.words.firstMatch(of: wish) == nil else { return nil }
            var parts = URLComponents(string: query.isVideo ? "https://www.youtube.com/results" : "https://www.google.com/search")!
            parts.queryItems = [URLQueryItem(name: query.isVideo ? "search_query" : "q", value: query.words)]
            // A plus would be read as a space.
            parts.percentEncodedQuery = parts.percentEncodedQuery?.replacing("+", with: "%2B")
            return made(parts.url, "The search for \(query.words)")
        }

        guard let verb = [["go", "to"], ["open", "up"], ["open"], ["visit"], ["launch"], ["pull", "up"]].first(where: { low(words.prefix($0.count)) == $0.joined(separator: " ") }) else { return nil }
        words.removeFirst(verb.count)
        while let first = words.first, ["the", "my"].contains(first.lowercased()) { words.removeFirst() }
        var isSite = inBrowser
        if let last = words.last, ["website", "site", "page"].contains(last.lowercased()) { words.removeLast(); isSite = true }
        guard !words.isEmpty else { return nil }
        let name = low(words)
        if words.count == 1, words[0].contains("."), let url = address(words[0]) { return made(url, url.host() ?? words[0]) }
        // "Open Spotify" is the app, if it is here.
        if !isSite, apps.contains(where: { $0.lowercased() == name }) { return nil }
        guard let host = known[name] else { return nil }
        return made(address(host), words.joined(separator: " "))
    }

    private static func searched(_ low: String, _ words: [String]) -> (words: String, isVideo: Bool)? {
        let count = words.count
        func rest(_ start: Int, _ end: Int = 0) -> String { words.dropFirst(start).dropLast(end).joined(separator: " ") }
        for (start, isVideo) in [("search youtube for ", true), ("search on youtube for ", true), ("search google for ", false), ("search the web for ", false), ("search on google for ", false), ("search online for ", false), ("google ", false)] where low.hasPrefix(start) {
            // "Google Maps" is a place, not something to look for.
            if start == "google ", known[low] != nil { return nil }
            return (rest(start.split(separator: " ").count), isVideo)
        }
        guard let start = ["search for ", "look up ", "search ", "find "].first(where: low.hasPrefix) else { return nil }
        for (end, isVideo) in [(" on youtube", true), (" in youtube", true), (" on google", false), (" in google", false), (" on the web", false), (" online", false)] where low.hasSuffix(end) {
            let first = start.split(separator: " ").count, last = end.split(separator: " ").count
            return count > first + last ? (rest(first, last), isVideo) : nil
        }
        return nil
    }
}

// MARK: Keys

/// A key press that changes nothing you can't take back.
public enum FrontKey: String, CaseIterable, Sendable {
    case scrollDown, scrollUp, scrollDownABit, scrollUpABit, top, bottom, nextTab, previousTab, newTab, reload, back, forward, zoomIn, zoomOut, normalSize

    /// These mean something else outside a browser.
    public var needsBrowser: Bool { [.nextTab, .previousTab, .newTab, .reload, .back, .forward].contains(self) }

    public var done: String {
        switch self {
        case .scrollDown, .scrollDownABit: "Scrolled down"
        case .scrollUp, .scrollUpABit: "Scrolled up"
        case .top: "Went to the top"
        case .bottom: "Went to the end"
        case .nextTab: "Next tab"
        case .previousTab: "Previous tab"
        case .newTab: "New tab"
        case .reload: "Loading it again"
        case .back: "Went back"
        case .forward: "Went forward"
        case .zoomIn: "Zoomed in"
        case .zoomOut: "Zoomed out"
        case .normalSize: "Back to normal size"
        }
    }

    static func named(_ words: String) -> FrontKey? { names[words] }
    private static let names: [String: FrontKey] = [
        "scroll down": .scrollDown, "page down": .scrollDown, "scroll down a page": .scrollDown, "scroll up": .scrollUp, "page up": .scrollUp, "scroll up a page": .scrollUp,
        "scroll down a bit": .scrollDownABit, "scroll down a little": .scrollDownABit, "scroll up a bit": .scrollUpABit, "scroll up a little": .scrollUpABit,
        "scroll to the top": .top, "go to the top": .top, "scroll to the bottom": .bottom, "go to the bottom": .bottom, "scroll to the end": .bottom,
        "next tab": .nextTab, "go to the next tab": .nextTab, "previous tab": .previousTab, "last tab": .previousTab, "go to the previous tab": .previousTab, "new tab": .newTab, "open a new tab": .newTab,
        "reload": .reload, "refresh": .reload, "reload the page": .reload, "refresh the page": .reload, "go back": .back, "go forward": .forward,
        "zoom in": .zoomIn, "zoom out": .zoomOut, "normal size": .normalSize, "actual size": .normalSize,
    ]
}

// MARK: How the Mac is doing

public enum Vital: String, CaseIterable, Sendable {
    case memory, processor, graphics, battery, disk

    private var names: Set<String> {
        switch self {
        case .memory: ["ram", "memory"]
        case .processor: ["cpu", "processor"]
        case .graphics: ["gpu", "graphics"]
        case .battery: ["battery", "charge"]
        case .disk: ["disk", "storage", "ssd"]
        }
    }

    /// `nil` when you ask for anything else too. "What is RAM" is a question for the AI.
    static func asked(_ words: [String]) -> Set<Vital>? {
        let mac: Set = ["computer", "computer's", "mac", "mac's", "macbook", "laptop", "laptop's", "system", "machine"]
        let whole: Set = ["vitals", "vital", "stats", "health", "status"]
        let now: Set = ["my", "much", "usage", "used", "using", "left", "free", "percent", "percentage", "level", "check", "full"]
        let filling = Set("tell me give show read say what what's whats is are how how's many the this your of on in at with and you do does have i it doing going running right space all every everything about a an there got get any".split(separator: " ").map(String.init))
        let have = Set(words)
        guard !words.isEmpty, words.count <= 20, !["free", "charge"].contains(words[0]) else { return nil }
        guard have.isSubset(of: mac.union(whole).union(now).union(filling).union(allCases.flatMap(\.names))) else { return nil }
        var found = Set(allCases.filter { !$0.names.isDisjoint(with: have) })
        if have.contains("space"), !have.isDisjoint(with: mac.union(["left", "free"])) { found.insert(.disk) }
        if !have.isDisjoint(with: ["vitals", "vital"]) { return Set(allCases) }
        if !found.isEmpty { return have.isDisjoint(with: now.union(mac)) ? nil : found }
        let asksHow = have.contains("doing") && (have.contains("how") || have.contains("how's"))
        return !have.isDisjoint(with: mac) && (asksHow || !have.isDisjoint(with: whole)) ? Set(allCases) : nil
    }
}

/// The numbers, and how to say them. What couldn't be read is `nil`.
public struct Vitals: Equatable, Sendable {
    /// Per cent.
    public var memory: Int?, processor: Int?, graphics: Int?, battery: Int?
    public var isPluggedIn = false
    /// Gigabytes.
    public var diskFree: Int?
    public init() {}

    public func sentence(whole: Bool) -> String {
        let used = [("memory is", memory), ("processor", processor), ("graphics", graphics)].compactMap { name, value in value.map { "\(name) at \($0) percent" } }
        var said: [String] = []
        if !used.isEmpty { said.append(used.count == 1 ? used[0].replacing("processor at", with: "the processor is at").replacing("graphics at", with: "graphics are at") : used.dropLast().joined(separator: ", ") + " and " + used.last!) }
        if let battery { said.append("the battery is at \(battery) percent" + (isPluggedIn ? " and plugged in" : "")) }
        if let diskFree { said.append("you have \(diskFree) gigabytes of disk space free") }
        guard !said.isEmpty else { return "I couldn't read that on this Mac" }
        var advice: [String] = []
        if let battery, battery <= 20, !isPluggedIn { advice.append("plug it in soon") }
        if let memory, memory >= 90 { advice.append("memory is nearly full, so close an app you don't need") }
        if let processor, processor >= 85 { advice.append("something keeps the processor very busy") }
        if let diskFree, diskFree < 15 { advice.append("the disk is nearly full") }
        if advice.isEmpty { if whole { said.insert("your Mac is doing fine", at: 0) } } else { said.append(advice.joined(separator: " and ")) }
        return said.map { $0.prefix(1).uppercased() + $0.dropFirst() }.joined(separator: ". ") + "."
    }
}
