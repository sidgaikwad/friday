import Foundation
import FridayCore

/// What you want done on the iPhone. Read by plain code: no AI, no waiting, and nothing leaves the phone.
public enum Order: Equatable, Sendable {
    /// Without a time it is only on the list.
    case remind(String, Date?)
    case event(String, Date, minutes: Int)
    case timer(seconds: Int)
    case alarm(Date)
    case message(Messenger, to: String?, String)
    /// "Text Mum I'm late": where the name ends, only your contacts can tell. `or`: when nobody there fits.
    indirect case words(Messenger, String, or: Order)
    /// Only the chat with somebody. `call`: you wanted to call there, and that button is yours to press.
    case chat(Messenger, String, call: Bool)
    case call(String)
    case agenda(Day)
    case site(Site)
    case map(String)
    case open(PhoneApp)
    case shortcut(String)
    /// On your Mac, by the Friday there.
    case mac(String)
    /// More than one thing in one sentence, in that order.
    case several([Order])
    /// "Change the timer to ten minutes": the old one goes, then this.
    indirect case instead(Kind, Order)
    case drop(Kind, String?)
    case move(String, Date, hasTime: Bool)
    case reminders
    case find(Finder, String)
    /// Into your cart at Zepto, after your yes.
    case buy(String, count: Int)
    case basket(Basket)
    case light(Bool)
    case clock(isDate: Bool)
    case battery
    case sum(String)
    /// A page of the Settings app, because no app may switch these.
    case settings(SettingsPage)
    /// Something no iPhone app may do, and what to do instead.
    case no(String)
    /// Asks you in the middle of a list, because a later step needs your answer.
    case choose(String)
    /// A step with {2} in it, where your answer to the second step goes. `like`: how it will look, for the list.
    indirect case fill(String, like: Order, Clock)
    /// It is clear what you want, but something is missing.
    case missing(String, whole: String)
    /// Everything else is for the AI.
    case ask(String)

    public enum Messenger: String, Sendable, CaseIterable { case messages = "Messages", whatsApp = "WhatsApp", mail = "Mail", telegram = "Telegram" }
    /// How much of its time is known already.
    public enum Clock: Sendable { case full, day, none }
    public enum Day: String, Sendable { case today, tomorrow, week }
    /// The cart at Zepto that Friday fills.
    public enum Basket: Equatable, Sendable { case show, empty, remove(String), pay }
    public enum Kind: String, Sendable, CaseIterable { case timer, alarm, reminder, event }
    public enum SettingsPage: String, Sendable, CaseIterable { case wifi = "Wi-Fi", bluetooth = "Bluetooth", mobile = "Mobile Data", focus = "Focus", display = "Display", battery = "Battery", sounds = "Sounds"
        /// The page itself where iOS takes the hint, and else the first page.
        var link: String {
            let page = switch self { case .wifi: "WIFI"; case .bluetooth: "Bluetooth"; case .mobile: "MOBILE_DATA_SETTINGS_ID"; case .focus: "DO_NOT_DISTURB"; case .display: "DISPLAY"; case .battery: "BATTERY_USAGE"; case .sounds: "Sounds" }
            return "App-prefs:" + page
        }
    }
    /// Where something can be searched. Each opens in its app if you have it, and else in the browser.
    public enum Finder: String, Sendable, CaseIterable {
        case web = "Web", youTube = "YouTube", spotify = "Spotify", maps = "Maps", appStore = "App Store", amazon = "Amazon", zepto = "Zepto"

        func link(_ what: String) -> String {
            let words = what.addingPercentEncoding(withAllowedCharacters: .alphanumerics) ?? ""
            return switch self {
            case .web: "https://www.google.com/search?q=\(words)"
            case .youTube: "https://www.youtube.com/results?search_query=\(words)"
            case .spotify: "https://open.spotify.com/search/\(words)"
            case .maps: "https://maps.apple.com/?q=\(words)"
            case .appStore: "itms-apps://search.itunes.apple.com/WebObjects/MZSearch.woa/wa/search?media=software&term=\(words)"
            case .amazon: "https://www.amazon.in/s?k=\(words)"
            // Zepto has no door to its cart, only to what it sells.
            case .zepto: "https://www.zepto.com/search?query=\(words)"
            }
        }
        /// Said once it is open.
        func shown(_ what: String) -> String {
            switch self {
            case .web: "Here is what the web says"
            case .appStore: "Here is \(what) in the App Store"
            case .zepto: "Here is \(what) in Zepto. You tap Add, and you pay there."
            default: "Here is \(what) in \(rawValue)"
            }
        }
        static func named(_ said: String?) -> Finder? {
            guard let plain = said?.lowercased().filter(\.isLetter) else { return nil }
            if ["google", "internet", "safari", "chrome", "browser", "web"].contains(plain) { return .web }
            return allCases.first { $0.rawValue.lowercased().filter(\.isLetter) == plain }
        }
    }

    /// Whole days, if it starts at midnight and is that long.
    public static func days(from date: Date, minutes: Int, calendar: Calendar = .current) -> Int? { minutes >= 1440 && minutes % 1440 == 0 && calendar.startOfDay(for: date) == date ? minutes / 1440 : nil }

    /// Another app comes up for it.
    var leaves: Bool {
        switch self {
        case .message, .words, .chat, .call, .site, .map, .open, .shortcut, .find, .settings: true
        case .basket(.pay): true
        case .instead(_, let order), .fill(_, let order, _): order.leaves
        default: false
        }
    }

    /// Something goes into the cart at Zepto.
    var fillsCart: Bool {
        switch self {
        case .buy: true
        case .fill(_, let order, _): order.fillsCart
        case .several(let all): all.contains(where: \.fillsCart)
        default: false
        }
    }

    var isAtZepto: Bool {
        switch self {
        case .find(.zepto, _), .buy, .basket: true
        case .open(let app): app.name == "Zepto"
        case .fill(_, let order, _): order.isAtZepto
        case .several(let all): all.contains(where: \.isAtZepto)
        default: false
        }
    }
    /// Clear enough to be no answer to a question.
    var isAnotherWish: Bool { switch self { case .ask, .missing, .no: false; default: true } }

    /// `usual`: where a message goes if you name no app.
    public static func read(_ said: String, now: Date = .now, calendar: Calendar = .current, usual: Messenger = .messages) -> Order {
        let text = opening(said.replacing("’", with: "'").replacing("“", with: "\"").replacing("”", with: "\""))
        guard !text.isEmpty else { return .ask(said) }
        // These start like a question, or like a "no".
        if let order = readFirst(text, now, calendar) { return order }
        // "Don't remind me" is no order.
        if text.first(#"^(don't|do not|never|stop|cancel|delete|remove|how|why|should|did|does|do i need|can i|what if)\b"#) != nil { return .ask(said) }
        let readers: [() -> Order?] = [
            { readMac(text) }, { readFind(text) }, { readSeveral(text, now, calendar, usual) }, { readList(text) }, { readSmall(text, said, now, calendar) }, { readTimer(text) }, { readAlarm(text, now, calendar) }, { readRemind(text, said, now, calendar) }, { readEvent(text, said, now, calendar) }, { readAgenda(text) }, { readMessage(text, usual) }, { readTell(text, said, usual) },
            { readCall(text) }, { readMap(text) }, { readShortcut(text) }, { readOpen(text) }, { readSite(text) },
        ]
        var found: Order?
        for reader in readers where found == nil { found = reader() }
        switch found {
        case .missing, nil: break
        case .some(let order): return order
        }
        // "Set a tier for 5 minutes": one letter wrong, by the keyboard or by the ears.
        if let mended = mended(text), mended != text {
            switch read(mended, now: now, calendar: calendar, usual: usual) {
            case .ask, .missing: break
            case let order: return order
            }
        }
        return found ?? readLoosely(text) ?? .ask(said)
    }

    /// The ears drop small words and mix up others: "open Zepto Monster Pipeline Punch add that my car". With "Zepto" and a word for shopping in it, what is left over is what you want. An AI could only guess the same, and it takes longer.
    private static func readLoosely(_ said: String) -> Order? {
        let text = cleaned(named(said)).trimmingCharacters(in: CharacterSet(charactersIn: " ?.!"))
        guard text.first(#"\bzepto\b"#) != nil, text.first(#"\b(?:add|put|order|buy|get|search|find|look|need|want)\b"#) != nil else { return nil }
        // About Zepto, and not for something in it.
        guard text.first(#"^(?:how|why|what|when|where|who|which|is|are|was|were|does|do|did|has|have|should|don't|tell|cancel|stop|remove|delete|take|empty|clear)\b|\b(?:track|status|refund|late|help|job|account|address|delivery|deliver|orders|my order|remind|reminder|message|text|email|call|timer|alarm|note)\b"#) == nil else { return nil }
        var left = text
        for gone in [
            #"(?:,? and(?: then)?|,| then) "# + paying + "$", #"\b(?:to|in|into|on|from|at)? ?(?:my |the )?(?:zepto )?\#(cart)$"#, #"\b(?:can|could|would) you\b|\bplease\b|\bi (?:want|need)(?: you)?(?: to)?\b|\bfor me\b|\bright now\b"#,
            #"\b(?:open|go to|launch|start)\b"#, #"\b(?:on|in|at|from|to|with)? ?(?:the |my )?zepto(?: app)?\b"#, #"\b(?:search|look|find)(?: me)?(?: for| up)?\b"#, #"\b(?:add|put|order|buy|get)(?: me)?(?: (?:it|this|that|them|one))?(?: (?:to|in|into))?\b"#, #"\b(?:and|then)\b"#,
        ] { left = left.replacingOccurrences(of: gone, with: " ", options: [.regularExpression, .caseInsensitive]).tidy }
        let (name, count) = product(left.split(separator: " ").joined(separator: " ").trimmingCharacters(in: CharacterSet(charactersIn: " ,.")))
        guard !name.isEmpty, name.split(separator: " ").count <= 7, name.first(#"^(?:it|this|that|them|these|those|one|some|something|anything|things?|stuff|the|a|an|my|to|for|in|on|of)$"#) == nil else { return nil }
        return text.first(#"\b(?:add|put|order|buy|get|need|want)\b"#) == nil ? .find(.zepto, name) : .buy(name, count: count)
    }

    /// "Set a timer for 5 minutes and open WhatsApp". The words of a message or a reminder may hold an "and" too, so there only a plain second order counts.
    private static func readSeveral(_ text: String, _ now: Date, _ calendar: Calendar, _ usual: Messenger) -> Order? {
        if text.first(#"^(?:open|launch|start|go to) (?:up )?(?:the |my )?(?:whatsapp|telegram|messages|mail)(?: app)?(?:,? and(?: then)?|,| then) (?:send|write|text|message|tell|say)\b"#) != nil { return nil }
        for place in text.matches(of: #/,? (?:and then|and also|and|then) |, /#) {
            let first = String(text[..<place.range.lowerBound]), rest = String(text[place.range.upperBound...])
            guard first.contains(" "), rest.contains(" ") else { continue }
            let left = read(first, now: now, calendar: calendar, usual: usual), right = read(rest, now: now, calendar: calendar, usual: usual)
            let isPlain = switch left { case .timer, .alarm, .open, .light, .find, .buy, .clock, .battery, .agenda, .drop, .instead, .settings: true; default: false }
            let isOrder = switch left { case .remind, .event, .words, .chat, .call, .map, .move: true; default: isPlain }
            guard isOrder else { continue }
            let all: [Order] = if case .several(let more) = right { more } else { [right] }
            let fits = all.allSatisfy { switch $0 { case .remind, .event, .timer, .alarm, .open, .light, .agenda, .drop, .instead, .settings, .clock, .battery, .find, .buy, .reminders: true; case .message, .words, .chat, .call, .map, .site: isPlain; default: false } }
            if fits { return .several([left] + all) }
        }
        return nil
    }

    private static func readFirst(_ text: String, _ now: Date, _ calendar: Calendar) -> Order? {
        let plain = text.trimmingCharacters(in: CharacterSet(charactersIn: " ?.!"))
        if plain.first(#"^(?:what(?:'s| is)? (?:the )?time(?: is it)?(?: now| right now)?|what time is it(?: now| right now)?|tell me the time|the time)$"#) != nil { return .clock(isDate: false) }
        if plain.first(#"^(?:what(?:'s| is)? (?:the |today's )?(?:date|day)(?: is it)?(?: today)?|what day is (?:it|today)(?: today)?|today's date)$"#) != nil { return .clock(isDate: true) }
        if plain.first(#"^(?:how much (?:battery|charge|power)\b.*|(?:what's|what is|how's|check|show)(?: me)? (?:my |the )?(?:battery|charge)(?: level| percentage| at| now| left)?|(?:my )?battery(?: level| percentage)?)$"#) != nil { return .battery }
        if let sum = Sums.answer(plain) { return .sum(sum) }
        if let place = plain.first(#"^how (?:do|can) i (?:get|go|drive|walk) to (?!(?:be|become|know|meet|see|do|have|make|use|sleep|bed)\b)(.+)$"#)?.parts[1]?.tidy { return .map(place.sentence) }
        if plain.first(#"^(?:take me|drive me|navigate|directions?|the way|let's go) (?:to )?(?:my )?home$"#) != nil { return .map("Home") }
        if plain.first(#"^(?:open|show(?: me)?) (?:my |the )?(?:last|latest|recent) whatsapp (?:chats?|messages?)$"#) != nil { return PhoneApp.named("whatsapp").map { .open($0) } }
        if let found = plain.first(#"^don't let me forget (?:to |about )?(.+)$"#), let words = found.parts[1] { return read("remind me to " + words, now: now, calendar: calendar) }
        if plain.first(#"^(pause|stop|skip|resume|next|previous)\b.*\b(music|song|track|video|podcast)$|^(next|skip|pause|resume)$"#) != nil { return .no("An iPhone lets no app control another one's music. Swipe down from the top right corner for its buttons") }
        if let order = readBasket(plain) { return order }
        // "Cancel my alarm", "stop the timer", "delete the reminder about the bank".
        if let found = plain.first(#"^(?:cancel|delete|remove|stop|turn off|clear|end|kill|get rid of)(?: |(?=(?:the|my|all) ))(all )?(?:of )?(?:my |the |that |this |all )*(?:(.+?) )?(timer|alarm|reminder|appointment|event|meeting)(s)?(?: (?:for|about|to|with|called|at|named) (.+))?$"#), let word = found.parts[3]?.lowercased() {
            let kind: Kind = switch word { case "timer": .timer; case "alarm": .alarm; case "reminder": .reminder; default: .event }
            let what = [found.parts[2], found.parts[5]].compactMap { $0?.tidy }.filter { !$0.isEmpty }.joined(separator: " ")
            let isAll = found.parts[1] != nil || found.parts[4] != nil && what.isEmpty
            return .drop(kind, isAll ? "all" : what.isEmpty ? nil : what)
        }
        return nil
    }

    /// "Play lo-fi on YouTube", "open Spotify and search for jazz".
    private static func readFind(_ said: String) -> Order? {
        let text = named(said)
        if let order = readZepto(text) { return order }
        let place = #"(youtube|spotify|google|amazon|zepto|(?:the )?app store|(?:apple |google )?maps|the web|the internet|safari|chrome)"#
        func made(_ name: String?, _ what: String?) -> Order? {
            let name = name?.lowercased().replacing("the ", with: "").replacing("apple ", with: "")
            guard let what = what?.trimmingCharacters(in: CharacterSet(charactersIn: " \"?.!")), !what.isEmpty, let finder = name == "google maps" ? .maps : Finder.named(name) else { return nil }
            return .find(finder, what)
        }
        if let found = text.first(#"^(?:open|go to|launch|start) \#(place)(?: app)?(?:,? and(?: then)?|,| to) (?:search|look|find|play|put on)(?: for| up)? (.+)$"#) { return made(found.parts[1], found.parts[2]) }
        if let found = text.first(#"^(?:play|put on|search(?: for)?|look(?: up| for)|find|watch|listen to) (.+?) (?:on|in|with) \#(place)(?: app)?[.!]?$"#) { return made(found.parts[2], found.parts[1]) }
        if let found = text.first(#"^search \#(place) for (.+)$"#) { return made(found.parts[1], found.parts[2]) }
        if text.first(#"^(?:play|put on|start)(?: me)? (?:some |my |the )?(?:music|songs?|a song)[.!]?$"#) != nil { return PhoneApp.named("music").map { .open($0) } }
        // Music has no other door on an iPhone.
        if let what = text.first(#"^play (?:me )?(?:some |the song |the video )?(.+)$"#)?.parts[1]?.tidy, what.first(#"^(it|this|that|them|with|a game|games?|next|previous|the next|again|dead|along)\b"#) == nil { return made("youtube", what) }
        return nil
    }

    /// "Search for lassi", a moment after "open Zepto": the same with the place in it, so that it isn't looked for on the web. `nil`: it means something else.
    static func said(_ said: String, in place: Finder) -> String? {
        let text = cleaned(opening(said.replacing("’", with: "'"))), start = #"^(?:(?:and|now|then|so|also|okay|ok|please|i want to|i want you to|let's|can you|could you),? )*"#, end = #"(?: (?:there|in it|in there|on it|in the app|in that app))?[.!?]*$"#
        guard place != .web, text.first(#"\b(?:youtube|spotify|google|amazon|zepto|app store|maps|web|internet|online|safari|chrome|whatsapp|mac|near me|nearby)\b"#) == nil else { return nil }
        let isNothing = #"^(?:it|this|that|them|these|those|one|something|anything|out|my|me|a way|the way)\b"#
        func what(_ pattern: String) -> String? { text.first(start + pattern + end)?.parts[1]?.tidy }
        if let what = what(#"(?:search(?: for| up)?|look(?: up| for)|find(?: me)?|show me) (.+?)"#), what.first(isNothing) == nil { return "search \(place.rawValue) for \(what)" }
        if place == .spotify, let what = what(#"(?:play|put on)(?: me)? (.+?)"#), what.first(isNothing) == nil { return "search Spotify for \(what)" }
        guard [.zepto, .amazon].contains(place), let what = what(#"(?:add|order|buy|get(?: me)?|put) (.+?)(?: (?:to|in|into) (?:my |the )?(?:cart|cut|card|kart|basket|bag))?"#), what.first(isNothing) == nil, what.first(#"\b(?:reminder|calendar|alarm|timer|list|note|event|appointment|contact)s?\b| to (?:my|the) "#) == nil else { return nil }
        return place == .zepto ? "add \(what) to my Zepto cart" : "search Amazon for \(what)"
    }

    /// The ears don't know this name.
    private static func named(_ said: String) -> String { said.replacingOccurrences(of: #"\b(?:zapto|zeppto|septo|jepto|zep to)\b"#, with: "Zepto", options: [.regularExpression, .caseInsensitive]) }
    private static let shop = #"(?:the |my )?zepto(?: app)?"#
    /// "Zepto cut" and "my car" are what the ears make of it.
    private static let cart = "(?:cart|car|cut|card|kart|basket|bag)"

    /// "Go to pay", with nothing else in it. Then only what was before says which shop.
    private static func isPaying(_ text: String) -> Bool { text.first("^" + paying + #"[.!?]?$"#) != nil }

    /// "Pay for my Zepto cart", "check out on Zepto", "place my Zepto order".
    private static func readPay(_ text: String, _ it: String) -> Order? {
        guard text.first(#"\bzepto\b"#) != nil else { return nil }
        let order = #"(?:my |the )?(?:zepto order|order (?:on|at|in|from|with) \#(shop))"#, open = #"(?:(?:open|go to|launch|start) \#(shop)(?:,? and(?: then)?|,| to) )?"#
        let all = ["^" + open + paying + "(?: (?:(?:on|in|at|for|with|from|of) (?:\(it)|\(order)|\(shop))|\(it)|\(order)))?$", "^(?:order|buy) (?:everything in |all in |what(?:'s| is) in )?\(it)$", "^(?:place|make|finish|pay|pay for|complete) \(order)$"]
        return all.contains { text.first($0) != nil } ? .basket(.pay) : nil
    }

    /// With Zepto connected, or just spoken of, its name may be left out: "add milk to my cart", "go to pay".
    /// `isJust`: you were there a moment ago, so "add milk" is enough.
    static func atZepto(_ said: String, isJust: Bool) -> Order? {
        let text = cleaned(opening(said.replacing("’", with: "'"))).trimmingCharacters(in: CharacterSet(charactersIn: " ?.!"))
        guard text.first(#"\b(?:zepto|amazon|flipkart|blinkit|instamart|swiggy|bigbasket)\b"#) == nil else { return nil }
        if isPaying(text) { return .basket(.pay) }
        let named = text.replacingOccurrences(of: #"\b(?:my |the |this )?(?:cart|kart)\b"#, with: "my Zepto cart", options: [.regularExpression, .caseInsensitive])
            .replacingOccurrences(of: #"\b(to|into|in) (?:my |the )?car$"#, with: "$1 my Zepto cart", options: [.regularExpression, .caseInsensitive])
        if named != text { return readBasket(named) ?? readZepto(named) }
        guard isJust, case .ask = read(said), text.first(#"\b(?:reminders?|alarms?|timers?|events?|meetings?|appointments?|notes?|contacts?|lists?|calendar)\b"#) == nil, let what = text.first(#"^(?:add|order|buy|get)(?: me)? (.+)$"#)?.parts[1] else { return nil }
        // "Add 2 and 3" is a sum.
        guard what.first(#"^(?:(?:\d[\d.,]*|one|two|three|four|five|six|seven|eight|nine|ten|and|plus|to|\+)(?: |$))+$"#) == nil else { return nil }
        return readZepto("order \(what) from Zepto")
    }

    /// "What's in my Zepto cart?", "take the milk out of my Zepto cart", "empty my Zepto cart".
    private static func readBasket(_ said: String) -> Order? {
        let text = cleaned(named(said)), it = #"(?:\#(shop) \#(cart)|(?:the |my )?\#(cart) (?:on|in|at|from) \#(shop))"#
        if text.first(#"^(?:what(?:'s| is| do i have| have i got|'s there)|what all is|show(?: me)?|check|read(?: me| out)?|open|see|tell me what(?:'s| is))(?: there)?(?: in| inside)? \#(it)(?: now| right now)?$"#) != nil { return .basket(.show) }
        if text.first(#"^(?:empty|clear)(?: out)? \#(it)$|^(?:remove|delete|take|clear) (?:everything|all(?: of it)?|it all)(?: out)? (?:from|of|out of|in) \#(it)$"#) != nil { return .basket(.empty) }
        if let pay = readPay(text, it) { return pay }
        guard let what = text.first(#"^(?:remove|delete|take|drop) (.+?)(?: out| off)? (?:from|of|out of|off) \#(it)$"#)?.parts[1].map({ product($0).name }), !what.isEmpty, what.first(#"^(?:it|this|that|them|these|those)$"#) == nil else { return nil }
        return .basket(.remove(what))
    }

    /// "…and proceed to pay", "…and I'll pay", "…then take me to the payment screen". Paying comes after the cart anyway.
    private static let paying = #"(?:(?:i(?:'ll| will| can| want to| would like to)|let me|let's|please) )?(?:(?:proceed|go|get me|get|take me|bring me|move|continue|head|jump)(?: on| ahead| straight| right| directly| over)? )?(?:to |with |for )?(?:(?:do|make|open|show me) )?(?:the |my |a )?(?:pay(?:ing|ments?)?|check ?out|order (?:it|them)|(?:place|make) (?:the|my|an) order)(?: (?:page|screen|section|part|for (?:it|them|that|everything)|it|there|myself|now|(?:on|in|at|with|from) \#(shop)))*"#

    /// "Add a can of Monster to my Zepto cart", one order for each thing.
    private static func readZepto(_ said: String) -> Order? {
        var text = cleaned(said)
        if let wish = text.first(#"^(?:i(?:'d| would) like to|i want to|i wanna|i need to|let's|let me) (?=(?:add|put|order|buy|get|search|find|look|open)\b)"#) { text.removeSubrange(wish.range) }
        // Spoken, there is often nothing between "Zepto" and "search".
        let start = #"^(?:open|go to|launch|start) \#(shop)(?:,? and(?: then)?|,| to| then)? "#, then = #"(?:,? and(?: then)?|,| then) "#, look = #"(?:search(?: for| up)?|look(?: up| for)?|find)(?: me)? "#
        /// "…and add it to my cart".
        let it = #"(?:(?:add|put|buy|order|get)(?: me)?(?: (?:it|this|that|one|them|the first one))?(?: (?:to|in|into) (?:my |the )?(?:zepto )?\#(cart))?|\#(paying))[.!]?$"#
        let patterns = [
            #"^(?:add|put) (.+?) (?:to|in|into|on) \#(shop)(?: \#(cart))?[.!]?$"#, #"^(?:add|put) (.+?) (?:to|in|into) (?:my |the )?\#(cart) (?:on|in|from) \#(shop)[.!]?$"#,
            #"^(?:add|put) (.+?) from \#(shop) (?:to|in|into) (?:my |the )?\#(cart)[.!]?$"#,
            #"^(?:order|buy|get)(?: me)? (.+?) (?:from|on|with|through) \#(shop)[.!]?$"#, #"^(?:i (?:want|need|would like|'d like)|i'd like|we need) (?!to )(.+?) (?:from|on) \#(shop)[.!]?$"#,
            start + #"(?:order|buy|get|add|put)(?: me)? (.+)$"#, start + #"(?:add|put) (.+?) (?:to|in|into) (?:my |the )?\#(cart)[.!]?$"#,
            start + look + "(.+?)" + then + it, "^" + look + #"(.+?) (?:on|in|at|from) \#(shop)"# + then + it, #"^search \#(shop) for (.+?)"# + then + it,
        ]
        let isOther = #"\b(?:zepto|refund|orders?|help|job)\b| (?:to|in|into|on) (?:(?:my|the) |\#(cart)\b)"#
        func find(_ text: String) -> String? { patterns.lazy.compactMap { text.first($0)?.parts[1] }.first { $0.first(isOther) == nil } }
        guard let words = text.first("^(.+?)" + then + paying + #"[.!]?$"#)?.parts[1].flatMap(find) ?? find(text) else { return nil }
        // One product, not two.
        let whole = words.replacingOccurrences(of: #"\b(head|mac|johnson|cookies|cream|fruit|half|black) and (shoulders|cheese|johnson|cream|onion|nut|half|white)\b"#, with: "$1\u{1}$2", options: [.regularExpression, .caseInsensitive])
        let things = whole.split(separator: #/, and |,| and /#).map { product(String($0).replacing("\u{1}", with: " and ")) }.filter { !$0.name.isEmpty }
        guard !things.isEmpty, things.count <= 20, !things.contains(where: { $0.name.first(#"^(?:it|this|that|them|these|those|one|something|anything|things?|stuff)$"#) != nil }) else { return nil }
        return things.count == 1 ? .buy(things[0].name, count: things[0].count) : .several(things.map { .buy($0.name, count: $0.count) })
    }

    /// "Like two packets of milk": what to search for, and how many. A number without "packets of" may be part of the name: "7 Up".
    private static func product(_ words: String) -> (name: String, count: Int) {
        var text = words.tidy, count = 1
        for start in [#"^like "#, #"^(?:(?:an?|one|two|three|four|five|six|\d{1,2}|some|a few|a couple of) )?(?:cans?|bottles?|packets?|packs?|box(?:es)?|bags?|pieces?|cartons?|tins?|bars?|tubs?|jars?) of "#, #"^(?:a few|a couple of|a dozen|an?|some|the|another) "#] {
            guard let found = text.first(start) else { continue }
            let amount = ZeptoErrand.words(String(text[found.range]))
            if amount.contains("couple") { count = 2 } else if let number = amount.lazy.compactMap({ Int($0) }).first { count = min(20, max(1, number)) }
            text.removeSubrange(found.range)
        }
        if let more = text.first(#" (?:too|also|as well)$"#) { text.removeSubrange(more.range) }
        return (text.tidy, count)
    }

    /// "Make a shopping list with milk, eggs and bread": each thing by itself, so you can tick it off.
    private static func readList(_ text: String) -> Order? {
        guard let found = text.first(#"^(?:make|create|write|start)(?: me)? (?:an? |my |the )?(?:new )?(?:shopping |grocery |packing |to-?do |to do )?list (?:with|of|for|:) ?(.+)$"#) ?? text.first(#"^(?:add|put) (.+?) (?:to|on) (?:my |the )?(?:shopping|grocery|packing) list[.!]?$"#), let words = found.parts[1] else { return nil }
        let things = words.split(separator: #/, and |,| and /#).map { String($0).tidy }.filter { !$0.isEmpty }
        guard things.count > 1, things.count <= 20 else { return nil }
        return .several(things.map { .remind($0.sentence, nil) })
    }

    /// No app may switch these, only show you the page.
    private static let pages: [(String, SettingsPage)] = [("wi-?fi", .wifi), ("bluetooth", .bluetooth), ("(?:mobile|cellular) data|airplane mode|flight mode|hotspot", .mobile), ("do not disturb|dnd|focus(?: mode)?", .focus), ("brightness|dark mode|light mode|display", .display), ("low power mode|battery saver|battery", .battery), ("sounds?|ringtone|silent mode", .sounds)]

    private static func readSmall(_ text: String, _ said: String, _ now: Date, _ calendar: Calendar) -> Order? {
        let plain = text.trimmingCharacters(in: CharacterSet(charactersIn: " .!"))
        if let found = plain.first(#"^(?:turn|switch|put) (on|off) (?:the |my )?(?:flash ?light|torch|light)$|^(?:turn|switch|put) (?:the |my )?(?:flash ?light|torch|light) (on|off)$|^(?:flash ?light|torch) (on|off)$"#) { return .light(found.parts.dropFirst().contains { $0?.lowercased() == "on" }) }
        for (names, page) in pages where plain.first("^(?:turn|switch|put|set|open|show|go to|connect|disconnect|enable|disable|increase|lower|raise|change)\\b.*\\b(?:\(names))\\b(?: (?:on|off|settings?|page|up|down|to .+))*$") != nil && plain.first(#"\b(timer|alarm|remind|message|text)\b"#) == nil { return .settings(page) }
        if plain.first(#"\bvolume\b"#) != nil, plain.first(#"^(turn|set|raise|lower|increase|decrease|make|volume|mute)\b"#) != nil { return .no("An iPhone lets no app change the volume. The buttons on its side do that") }
        if plain.first(#"^(read|check|show)(?: me)? (?:my |the )?(?:new |last |latest |unread )?(messages?|whatsapps?|whatsapp messages?|emails?|mails?|notifications?)$"#) != nil { return .no("An iPhone lets no app read your messages. Say \u{201C}open WhatsApp\u{201D} or \u{201C}open Mail\u{201D}, and I'll take you there") }
        if plain.first(#"^(?:take|snap|click) (?:a |an |me a )?(?:selfie|photo|picture|video)$"#) != nil { return PhoneApp.named("camera").map { .open($0) } }
        if plain.first(#"^(?:open|show)(?: me)? (?:my |the )?(?:photos|pictures|gallery)\b"#) != nil { return PhoneApp.named("photos").map { .open($0) } }
        if plain.first(#"^(?:book|get|call|order)(?: me)? (?:an? )?(?:cab|taxi|uber|ride)\b"#) != nil { return PhoneApp.named("uber").map { .open($0) } }
        if plain.first(#"^(?:what are|what're|show|read|list|tell)(?: me)? (?:my |the |all )*(?:reminders|to-?dos?|to-?do list|shopping list|list)$|^what('s| is) on my (?:to-?do |shopping |reminders? )?list$|^what did i ask you to remind me\b.*$|^do i have (?:any |some )?reminders\b.*$"#) != nil { return .reminders }
        if plain.first(#"^am i (?:free|busy|available)\b"#) != nil { return .agenda(plain.first(#"\bweek\b"#) != nil ? .week : plain.first(#"\btomorrow\b"#) != nil ? .tomorrow : .today) }
        // "Change the timer to ten minutes".
        if let found = plain.first(#"^(?:change|set|move|make|extend) (?:the |my |that )?(timer|alarm) (?:to|for|at) (.+)$"#), let word = found.parts[1]?.lowercased(), let what = found.parts[2], plain.first(#"^set (?:an? )"#) == nil {
            switch word == "timer" ? readTimer("set a timer for " + what) : readAlarm("set an alarm for " + what, now, calendar) {
            case .timer(let seconds)?: return plain.lowercased().hasPrefix("set") ? .timer(seconds: seconds) : .instead(.timer, .timer(seconds: seconds))
            case .alarm(let date)?: return plain.lowercased().hasPrefix("set") ? .alarm(date) : .instead(.alarm, .alarm(date))
            default: break
            }
        }
        if let found = plain.first(#"^(?:move|shift|reschedule|change|postpone) (?:my |the )?(.+?) (?:to|until|for) (.+)$"#), let what = found.parts[1]?.tidy, let words = found.parts[2], let when = When.read(words, now: now, calendar: calendar), when.rest.isEmpty {
            let name = what.replacingOccurrences(of: #" (appointment|meeting|event)$"#, with: "", options: [.regularExpression, .caseInsensitive])
            return .move(name, when.date, hasTime: when.hasTime)
        }
        // "In 10 minutes tell me to check the oven".
        if let found = plain.first(#"^((?:in|at|on|tomorrow|tonight|later)\b.+?),? (?:remind|tell) me (?:to |that |about )?(.+)$"#), let when = found.parts[1], let what = found.parts[2] { return readRemind("remind me to \(what) \(when)", said, now, calendar) }
        // "I have the dentist on Friday at 4", "I need to buy eggs tomorrow".
        if let found = plain.first(#"^i(?:'ve| have) (?:got )?(?:an? |my |the )?(.*\b(?:appointment|meeting|interview|exam|class|flight|lunch|dinner|party|call|dentist|doctor)\b.*)$"#), let words = found.parts[1], When.read(words, now: now, calendar: calendar)?.hasTime == true { return readEvent("add " + words + " to my calendar", said, now, calendar) }
        if let found = plain.first(#"^i (?:need|have|must|should|gotta|got) (?:to )?(.+)$"#), plain.first(#"^i (?:need|have) to\b|^i (?:must|should|gotta)\b"#) != nil, let words = found.parts[1], When.read(words, now: now, calendar: calendar) != nil { return readRemind("remind me to " + words, said, now, calendar) }
        // Notes lets no other app write in it.
        if let words = plain.first(#"^(?:make|write|take|add|create)(?: me)? (?:an? )?note(?:[:,]| that| saying| to| about)? (.+)$"#)?.parts[1]?.tidy { return .remind(words.sentence, nil) }
        return nil
    }

    /// "Tell Papa I reached", "let Rahul know I'm late", "ask Priya if she is free tonight".
    private static func readTell(_ text: String, _ said: String, _ usual: Messenger) -> Order? {
        var text = cleaned(text), app = usual
        if let found = text.first(#" (?:on|in|via|through) (whatsapp|telegram|messages|imessage)[.!?]*$"#), let name = found.parts[1]?.lowercased() {
            app = name == "whatsapp" ? .whatsApp : name == "telegram" ? .telegram : .messages
            text.removeSubrange(found.range)
        }
        if let found = text.first(#"^let (\S+(?: \S+)?) know (?:that |about )?(.+)$"#), let who = found.parts[1], let what = found.parts[2]?.tidy, !isNobody(who) { return .message(app, to: who, what.sentence) }
        if let found = text.first(#"^tell (\S+(?: \S+)?) that (.+)$"#), let who = found.parts[1], let what = found.parts[2]?.tidy, !isNobody(who) { return .message(app, to: who, what.sentence) }
        if let found = text.first(#"^ask (\S+(?: \S+)?) ((?:if|whether|when|where|what|why|how|to)\b.+)$"#), let who = found.parts[1], let what = found.parts[2]?.tidy, !isNobody(who), let asked = asked(what) { return .message(app, to: who, asked) }
        if let words = text.first(#"^tell (.+)$"#)?.parts[1]?.tidy, words.contains(" "), !isNobody(words) { return .words(app, words, or: .ask(said)) }
        return nil
    }

    /// "If she is free tonight", said to her: "Are you free tonight?"
    private static func asked(_ words: String) -> String? {
        if let what = words.first(#"^to (.+)$"#)?.parts[1] { return "Please \(what)" }
        guard let found = words.first(#"^(if|whether|when|where|what|why|how) (?:he|she|they)(?:'s|'re)? ?(is|are|was|were|can|will|could|would|has|have|did|wants? to|needs?)? ?(.*)$"#), let how = found.parts[1]?.lowercased() else { return nil }
        let verb = switch found.parts[2]?.lowercased() { case "is", "are", nil, "": "are you"; case "was", "were": "were you"; case "has", "have": "have you"; case "wants to", "want to": "do you want to"; case "need", "needs": "do you need"; case let other?: "\(other) you" }
        guard let rest = found.parts[3]?.tidy, !rest.isEmpty || how != "if" else { return nil }
        // "If she likes it" has no such word, and guessing would write nonsense.
        if found.parts[2] == nil, words.first(#"^\S+ (?:he|she|they)(?:'s|'re)"#) == nil { return nil }
        return ((["if", "whether"].contains(how) ? "" : how + " ") + verb + (rest.isEmpty ? "" : " " + rest)).sentence + "?"
    }

    private static let keywords = ["timer", "alarm", "reminder", "calendar", "remind", "minutes", "seconds", "hours", "tomorrow"]

    private static func mended(_ text: String) -> String? {
        guard text.first(#"^(set|start|make|create|add|put|wake|remi?n?d?|schedule)\b"#) != nil else { return nil }
        return text.split(separator: " ").map { word in
            let plain = word.lowercased()
            guard plain.count >= 4, plain.allSatisfy(\.isLetter), !keywords.contains(plain), !keywords.contains(plain + "s") else { return String(word) }
            return keywords.first { isOneOff(Array(plain), Array($0)) } ?? String(word)
        }.joined(separator: " ")
    }

    /// One letter more, less or different, or two swapped.
    private static func isOneOff(_ a: [Character], _ b: [Character]) -> Bool {
        guard abs(a.count - b.count) <= 1, a != b else { return false }
        let start = zip(a, b).prefix { $0 == $1 }.count
        let (restA, restB) = (a.dropFirst(start), b.dropFirst(start))
        if a.count == b.count { return restA.dropFirst().elementsEqual(restB.dropFirst()) || restA.count >= 2 && restA.dropFirst(2).elementsEqual(restB.dropFirst(2)) && Array(restA.prefix(2).reversed()) == Array(restB.prefix(2)) }
        return a.count < b.count ? restA.elementsEqual(restB.dropFirst()) : restA.dropFirst().elementsEqual(restB)
    }

    /// Something to do that nothing here can do. A small AI would explain how instead of saying so.
    public static func isBeyond(_ said: String) -> Bool {
        // "The timer is off", says a small AI, and it still runs.
        if opening(said).first(#"^(?:cancel|stop|kill|end|clear|snooze|silence|dismiss|get rid of)\b.*\b(?:timers?|alarms?|reminders?|events?|appointments?)\b"#) != nil, said.last != "?" { return true }
        return opening(said).first(#"^(set|remind|schedule|turn (on|off|up|down)|switch (on|off)|delete|cancel|remove|send|open|launch|start|play|pause|book|order|buy|pay|post|book|mute|lock|move|rename) \S"#) != nil && said.last != "?"
    }

    /// Without "Hey Friday, can you please".
    static func opening(_ said: String) -> String {
        var text = said.trimmingCharacters(in: .whitespacesAndNewlines)
        while let found = text.first(#"^(hey|hi|hello|ok|okay|friday|please|now|can you|could you|would you|will you|i want you to|i need you to|just)\b[ ,.!]*"#), !found.range.isEmpty { text.removeSubrange(found.range) }
        // Not the words you want to send: "text Mum saying thank you". And not the day: "on Friday", but "turn the light on Friday" is the name.
        let names = pages.map(\.0).joined(separator: "|"), switches = text.first("^(?:turn|switch|put) (?:the |my )?(?:\(names))\\b") == nil ? "" : pages.map { "\\b(?:\($0.0)) |" }.joined()
        let name = #"(?<!\b(?:(?<!\#(switches)light |torch |it )on|to|by|this|next|last|coming|until|till|for|every|before|after|from|and|or|of) )friday"#
        while let found = text.first(#"(?<!saying|says|that|:)[ ,]+(please|\#(name)|thanks|thank you)[.!?]*$"#) { text.removeSubrange(found.range) }
        return text
    }

    private static func readMac(_ text: String) -> Order? {
        if let found = text.first(#"^(?:on|in|with) (?:my|the) mac(?:book)?[ ,:]+(.+)$"#), let rest = found.parts[1] { return .mac(rest.sentence) }
        if let found = text.first(#"^(?:tell|ask) (?:my|the) mac(?:book)? (?:to )?(.+)$"#), let rest = found.parts[1] { return .mac(rest.sentence) }
        if let found = text.first(#"^(.+?) on (?:my|the) mac(?:book)?[.!]?$"#), let rest = found.parts[1], rest.first(#"^(what|who|why|how|is|are)\b"#) == nil { return .mac(rest.sentence) }
        return nil
    }

    private static func readTimer(_ text: String) -> Order? {
        guard text.first(#"\btimer\b"#) != nil, text.first(#"^(set|start|make|create|put|begin|timer|a timer|\S+[ -]minutes? timer|\S+[ -]seconds? timer|\S+[ -]hours? timer)\b"#) != nil else { return nil }
        guard let seconds = When.length(text) else { return .missing("For how long?", whole: text + " for ") }
        return seconds <= 86400 ? .timer(seconds: seconds) : nil
    }

    private static func readAlarm(_ text: String, _ now: Date, _ calendar: Calendar) -> Order? {
        guard text.first(#"^(set|make|create|put|add) (an? |the |my )?alarm\b|^alarm\b|^wake me( up)?\b"#) != nil else { return nil }
        // An alarm at 6 is in the morning, where a reminder at 6 is not.
        var plain = text
        guard let clock = When.time(&plain) else {
            if let when = When.read(text, now: now, calendar: calendar), when.hasTime { return .alarm(when.date) }
            return .missing("At what time?", whole: text + " at ")
        }
        guard clock.hour < 12, text.first(#"\b(tonight|afternoon|evening|night)\b"#) == nil else { return When.read(text, now: now, calendar: calendar).map { .alarm($0.date) } }
        // "On Monday at 7": the day is in what is left without the time.
        func at(_ day: Date) -> Date? { calendar.date(bySettingHour: clock.hour, minute: clock.minute, second: 0, of: day) }
        // "Morning" has a time of its own, and it may be over already.
        plain = plain.replacingOccurrences(of: #"\b(?:in the |this )?morning\b"#, with: " ", options: [.regularExpression, .caseInsensitive])
        var day = When.read(plain, now: now, calendar: calendar)?.date ?? now
        // "On Monday at 7", said on a Monday at 1 in the morning, is today.
        let today = When.days[calendar.component(.weekday, from: now) - 1]
        if plain.first("(?<!next )\\b\(today)\\b") != nil, let date = at(now), date > now { day = now }
        guard var date = at(day) else { return nil }
        if date <= now { date = calendar.date(byAdding: .day, value: 1, to: date)! }
        return .alarm(date)
    }

    private static func readRemind(_ text: String, _ said: String, _ now: Date, _ calendar: Calendar) -> Order? {
        let patterns = [
            #"^remind me(?: again)?\b(.*)$"#, #"^(?:set|make|create|add) (?:me )?(?:an? |the )?(?:new )?reminder\b(.*)$"#,
            #"^(?:add|put) (.+?) (?:to|on|in) (?:my |the )?(?:reminders?|to-?do(?: list)?|to do(?: list)?|shopping list|list)\b(.*)$"#, #"^don't let me forget\b(.*)$"#,
        ]
        for pattern in patterns {
            guard let found = text.first(pattern) else { continue }
            let words = found.parts.dropFirst().compactMap { $0 }.joined(separator: " ")
            let when = When.read(words, now: now, calendar: calendar)
            var what = (when?.rest ?? words).tidy
            while let start = what.first(#"^(to|about|that|of|for|i have to|i need to|i must|saying)\b[ ,:]*"#) { what.removeSubrange(start.range) }
            while let end = what.first(#"[ ,]+(at|on|by|to|for)$"#) { what.removeSubrange(end.range) }
            what = what.tidy
            guard !what.isEmpty else { return .missing("What should I remind you of?", whole: text + " to ") }
            // It keeps its time when you named only a day: the list shows it all day.
            // "Today at 7 am", said at 10, is over. Then it is tomorrow, and you hear that.
            let date = when.flatMap { $0.hasTime && $0.date <= now ? calendar.date(byAdding: .day, value: 1, to: $0.date) : $0.date }
            return .remind(what.sentence, date)
        }
        return nil
    }

    private static func readEvent(_ text: String, _ said: String, _ now: Date, _ calendar: Calendar) -> Order? {
        let patterns = [
            #"^(?:put|add) (.+?) (?:in|on|to|into) (?:my |the )?calendar\b(.*)$"#, #"^(?:schedule|book) (.+)$"#,
            #"^(?:create|make|add|set up|set) (?:an? )?(?:new )?(?:calendar )?(?:event|appointment)\b(.*)$"#, #"^(?:create|make|add|set up) (?:an? )?((?:meeting|call|lunch|dinner|breakfast)\b.*)$"#,
        ]
        for (place, pattern) in patterns.enumerated() {
            guard let found = text.first(pattern) else { continue }
            var words = found.parts.dropFirst().compactMap { $0 }.joined(separator: " ")
            var minutes = 60
            if let long = words.first(#"\bfor (?:(?:just|only|exactly|roughly|approximately|about|around|like|maybe|almost|nearly|at least|at most|up to|another|the next|a total of) )*\#(When.span)"#), let seconds = When.length(long.parts[0] ?? "") {
                minutes = max(5, seconds / 60)
                words.replaceSubrange(long.range, with: " ")
            }
            let when = When.read(words, now: now, calendar: calendar)
            // "Book a table" isn't about the calendar.
            if place == 1, when == nil { return nil }
            var title = (when?.rest ?? words).tidy
            while let start = title.first(#"^(an? |the |called |named |for |about |titled )"#) { title.removeSubrange(start.range) }
            while let end = title.first(#"[ ,]+(at|on|by|to|for|from)$"#) { title.removeSubrange(end.range) }
            guard !title.tidy.isEmpty else { return .missing("What is it called?", whole: text + " called ") }
            guard let when, when.hasTime else { return .missing("At what time?", whole: text + " at ") }
            return .event(title.tidy.sentence, when.date, minutes: minutes)
        }
        return nil
    }

    private static func readAgenda(_ text: String) -> Order? {
        let asks = [
            #"^(what|anything|do i have|show|read|tell me|give me|is there).*\b(calendar|agenda|schedule|appointments?|meetings?|plans?|reminders)\b"#,
            #"^what('s| is| do i have)? (on |planned |happening )?(for )?(today|tomorrow|this week)$"#, #"^(what does|how does) my (day|week|tomorrow) look"#, #"^my (day|agenda|schedule|calendar)\b"#,
        ]
        let plain = text.tidy
        guard asks.contains(where: { plain.first($0) != nil }), plain.first(#"\b(my|i|today|tomorrow|week|anything)\b"#) != nil else { return nil }
        return .agenda(plain.first(#"\bweek\b"#) != nil ? .week : plain.first(#"\btomorrow\b"#) != nil ? .tomorrow : .today)
    }

    /// "Send uh what's app message to Mum": as it was meant.
    private static func cleaned(_ text: String) -> String {
        text.replacingOccurrences(of: #"\b(uh+|um+|erm+)\b(?!,? huh)[, ]*"#, with: "", options: [.regularExpression, .caseInsensitive])
            .replacingOccurrences(of: #"(?<=\w )what'?s[ -]?app\b|^whats[ -]app\b"#, with: "WhatsApp", options: [.regularExpression, .caseInsensitive])
    }

    private static func readMessage(_ said: String, _ usual: Messenger) -> Order? {
        var text = cleaned(said)
        let names = #"(whatsapp|telegram|imessage|mail|email|e-mail|text|sms|message)"#
        // "Text Mum on WhatsApp saying hi": the app stands after the person. Later it may be part of what you say: "text Sam: I saw it on WhatsApp".
        var named: String?
        // "Open WhatsApp and text Mum hi": it opens anyway.
        if let found = text.first(#"^(?:open|launch|start|go to) (?:up )?(?:the |my )?(whatsapp|telegram|messages|mail)(?: app)?(?:,? and(?: then)?|,| then) (?=(?:send|write|text|message|tell|say)\b)"#) {
            named = found.parts[1]
            text = String(text[found.range.upperBound...])
        }
        let place = #" (?:on|in|via|using|through|over|with) (?:my )?(whatsapp|telegram|imessage|mail|email)(?: app)?"#
        if let found = text.first(#"^((?:send|write|make|text|message)\b(?:(?! saying | that |[:,]).)*?)\#(place)(?=$|[:,.!]| saying | that )"#) ?? text.first(#"^((?:send|write) (?:an? )?message\b[^:,]*? saying .+)\#(place)[.!]?$"#), let start = found.parts[1] {
            named = found.parts[2]
            text = start + text[found.range.upperBound...]
        }
        func app(_ name: String?) -> Messenger {
            switch (named ?? name)?.lowercased() { case "whatsapp": .whatsApp; case "telegram": .telegram; case "mail", "email", "e-mail": .mail; case "sms", "imessage", "messages": .messages; default: usual }
        }
        // "Write a WhatsApp message to Mum that I'll be late", "text Sam: on my way", "WhatsApp Mum I'm late".
        let patterns: [(String, app: Int?, who: Int?, what: Int)] = [
            (#"^(?:send|write|make) (?:an? |the )?(?:new )?\#(names)(?: message)?(?: to (.+?))?(?:[:,] ?| saying(?: that)? | that(?: says)? )(.+)$"#, 1, 2, 3),
            (#"^(?:send|write) (?:an? )?message (?:on|in|via|with) \#(names)(?: to (.+?))?(?:[:,] ?| saying(?: that)? | that(?: says)? )(.+)$"#, 1, 2, 3),
            (#"^\#(names) ([^:,]{1,40}?)(?:[:,] ?| saying(?: that)? | that )(.+)$"#, 1, 2, 3),
            (#"^tell ([a-z][^:,]{0,30}?) (?:on|in|via) \#(names)(?:[:,] ?| that | )(.+)$"#, 2, 1, 3),
        ]
        for (pattern, appPart, whoPart, whatPart) in patterns {
            guard let found = text.first(pattern), let what = found.parts[whatPart]?.trimmingCharacters(in: CharacterSet(charactersIn: " \"")), !what.isEmpty else { continue }
            let who = whoPart.flatMap { found.parts[$0] }?.tidy
            // "Text Mum happy birthday, and have a great day": no name is that long, so the comma is yours.
            if let who, who.split(separator: " ").count > 2, text.contains(who + ",") { continue }
            return .message(app(appPart.flatMap { found.parts[$0] }), to: who?.isEmpty == true ? nil : who, what.sentence)
        }
        if let found = text.first(#"^(?:send|write|make) (?:an? )?(?:new )?\#(names)(?: message)?(?: to (.+))?$"#), found.parts[1] != nil { return .missing("What should it say?", whole: cleaned(said) + ": ") }
        // "Send Mum a WhatsApp message saying hi".
        if let found = text.first(#"^(?:send|write) (?!an? |the |to )([^:,]{1,40}?) (?:an? )(?:new )?\#(names)(?: message)?(?:[:,] ?| saying(?: that)? | that(?: says)? )(.+)$"#), let who = found.parts[1]?.tidy, let what = found.parts[3]?.tidy, !what.isEmpty {
            return .message(app(found.parts[2]), to: who, what.sentence)
        }
        // "Send hi to Mum on WhatsApp".
        if named != nil, let found = text.first(#"^(?:send|write|say) (.+?) to (.+)$"#), let what = found.parts[1]?.tidy, let who = found.parts[2]?.tidy, !what.isEmpty, !who.isEmpty { return .message(app(nil), to: who, what.sentence) }
        // "Message Mum on WhatsApp hi": the app stands between the person and the words.
        if named == nil, let found = text.first(#"^(?:text|message) (\S+(?: \S+)?)\#(place) (?!saying |that )(.+)$"#), let who = found.parts[1], let what = found.parts[3]?.tidy, !isNobody(who) {
            named = found.parts[2]
            return .message(app(nil), to: who, what.sentence)
        }
        if let found = text.first(#"^(?:open|show(?: me)?|go to) (?:the |my )?(?:(whatsapp|telegram|messages) )?(?:chat|conversation) (?:with|of) (.+)$"#), found.parts[1] ?? named != nil, let who = found.parts[2]?.tidy { return .chat(app(found.parts[1]), who, call: false) }
        // "Text Mum hi", "send Mum hi on WhatsApp", "WhatsApp Mum hi".
        guard let found = text.first(named == nil ? #"^(text|message|whatsapp) (?:message )?(?:to )?(.+)$"# : #"^(text|message|send|write|tell) (?:to )?(.+)$"#), let verb = found.parts[1]?.lowercased(), let words = found.parts[2]?.tidy, !isNobody(words), said.last != "?" else { return nil }
        let cut = words.split(separator: " ", maxSplits: 1).map(String.init)
        // "WhatsApp web isn't working" tells something, "text Zoe I'm late" asks for something.
        let other: Order = verb == "whatsapp" ? .ask(said) : cut.count == 2 ? .message(app(nil), to: cut[0], cut[1].sentence) : .missing("What should it say?", whole: text + (named.map { " on \($0)" } ?? "") + ": ")
        return .words(app(verb), words, or: other)
    }

    /// "On WhatsApp", "no, I want it to go from WhatsApp": an app, and nothing new to say.
    static func elsewhere(_ said: String) -> Messenger? {
        let text = cleaned(opening(said))
        guard case .ask = read(said), said.last != "?", text.split(separator: " ").count <= 14, let found = text.first(#"(?:^|^.* )(?:on|in|via|through|from|using|use|with) (?:my |the )?(messages|imessage|whatsapp|telegram|mail|email)(?: app)?(?: instead)?[.! ]*$"#) else { return nil }
        return switch found.parts[1]?.lowercased() { case "whatsapp": .whatsApp; case "telegram": .telegram; case "mail", "email": .mail; default: .messages }
    }

    /// Words that are no person: "text me the address", "WhatsApp is down".
    private static func isNobody(_ words: String) -> Bool {
        words.first(#"^(me|us|it|this|that|them|him|her|you|i|an?|the|my|your|is|are|was|has|have|does|did|isn't|not|for|in|on|from|size|messages?|messaging|editor|colou?rs?)\b"#) != nil
    }

    private static func readCall(_ text: String) -> Order? {
        // No app may start a call in WhatsApp, only open the chat.
        if let found = cleaned(text).first(#"^(?:(?:video|voice) )?(?:call|ring) (.{1,40}?) (?:on|in|via|using|through|over|with) (?:my )?(whatsapp|telegram)(?: app)?$"#), let who = found.parts[1]?.tidy, let app = found.parts[2]?.lowercased() { return .chat(app == "whatsapp" ? .whatsApp : .telegram, who, call: true) }
        guard let found = text.first(#"^(?:call|ring|phone|dial|facetime) (?:up )?(.+)$"#), let who = found.parts[1]?.tidy, who.count <= 40, who.first(#"^(it|this|that|me|back|a|an|off|for)\b"#) == nil else { return nil }
        return .call(who.sentence)
    }

    private static func readMap(_ text: String) -> Order? {
        for pattern in [#"^(?:navigate|take me|directions|drive|drive me|get me|show me the way|how do i get) to (.+)$"#, #"^(?:get|show|give me) directions to (.+)$"#, #"^(?:find|show me|show) (.+ (?:near me|nearby|near here))$"#] {
            // "Take me to WhatsApp" is no journey.
            if let place = text.first(pattern)?.parts[1]?.tidy, !place.isEmpty { return PhoneApp.named(cleaned(place)).map { .open($0) } ?? .map(place.sentence) }
        }
        return nil
    }

    private static func readShortcut(_ text: String) -> Order? {
        for pattern in [#"^(?:run|start|use) (?:the |my )?shortcut (?:called |named )?(.+)$"#, #"^(?:run|start|use) (?:the |my )?(.+) shortcut$"#] {
            if let name = text.first(pattern)?.parts[1]?.trimmingCharacters(in: CharacterSet(charactersIn: " \".")), !name.isEmpty { return .shortcut(name) }
        }
        return nil
    }

    private static func readOpen(_ text: String) -> Order? {
        guard let name = cleaned(text).first(#"^(?:i want to |i'd like to |i need to |let's |let me )?(?:open|launch|start|go to|show(?: me)?)(?: up)? (?:the |my )?(.+?)(?: app)?(?: (?:for me|right now|now|on (?:my |the |this )?(?:i ?)?phone))*$"#)?.parts[1]?.tidy else { return nil }
        return PhoneApp.named(name).map { .open($0) }
    }

    private static func readSite(_ text: String) -> Order? {
        // Its other sentences are about a Mac.
        if let found = text.first(#"^(?:search|look up|google) (?:for )?(.+)$"#), let words = found.parts[1]?.tidy, text.first(#"\b(on|in) youtube$|^search youtube"#) == nil, case .site(let site)? = Quick.read("google \(words)") { return .site(site) }
        if case .site(let site)? = Quick.read(text) { return .site(site) }
        return nil
    }
}

/// An app that lets others open it. Only these can be opened: the iPhone doesn't show which apps you have.
public struct PhoneApp: Equatable, Sendable {
    public let name: String, link: String
    static let all: [PhoneApp] = [
        ("WhatsApp", "whatsapp://"), ("Messages", "sms:"), ("Mail", "message://"), ("Calendar", "calshow://"), ("Reminders", "x-apple-reminderkit://"), ("Notes", "mobilenotes://"), ("Maps", "maps://"), ("Music", "music://"), ("Photos", "photos-redirect://"),
        ("Podcasts", "podcasts://"), ("App Store", "itms-apps://"), ("Shortcuts", "shortcuts://"), ("Files", "shareddocuments://"), ("Find My", "findmy://"), ("Phone", "mobilephone://"), ("FaceTime", "facetime://"), ("Clock", "clock-alarm://"), ("Books", "ibooks://"), ("Weather", "weather://"),
        ("Spotify", "spotify://"), ("Instagram", "instagram://"), ("YouTube", "youtube://"), ("Telegram", "tg://"), ("Google Maps", "comgooglemaps://"), ("Gmail", "googlegmail://"), ("Chrome", "googlechrome://"), ("X", "twitter://"), ("LinkedIn", "linkedin://"), ("Reddit", "reddit://"),
        ("Netflix", "nflx://"), ("Slack", "slack://"), ("Discord", "discord://"), ("Uber", "uber://"), ("Claude", "claude://"), ("ChatGPT", "chatgpt://"), ("Notion", "notion://"), ("Google Pay", "gpay://"), ("Zomato", "zomato://"), ("Swiggy", "swiggy://"), ("Amazon", "com.amazon.mobile.shopping://"),
        ("Settings", "App-prefs:"), ("Camera", "camera://"), ("Health", "x-apple-health://"), ("Wallet", "shoebox://"), ("Voice Memos", "voicememos://"), ("Facebook", "fb://"), ("Snapchat", "snapchat://"), ("Ola", "olacabs://"), ("Flipkart", "flipkart://"), ("PhonePe", "phonepe://"), ("Zepto", "https://www.zepto.com/"),
        ("Paytm", "paytmmp://"), ("Truecaller", "truecaller://"), ("Zoom", "zoomus://"), ("Teams", "msteams://"), ("Google", "google://"), ("Google Drive", "googledrive://"), ("Google Photos", "googlephotos://"), ("Prime Video", "aiv://"), ("Pinterest", "pinterest://"), ("Signal", "sgnl://"),
    ].map { PhoneApp(name: $0.0, link: $0.1) }

    static func named(_ said: String) -> PhoneApp? {
        func plain(_ text: String) -> String { text.lowercased().filter { $0.isLetter || $0.isNumber } }
        let other = ["twitter": "x", "imessage": "messages", "email": "mail", "appstore": "appstore", "calender": "calendar", "setting": "settings", "gallery": "photos", "insta": "instagram", "fb": "facebook", "yt": "youtube", "applemusic": "music", "applemaps": "maps", "gpay": "googlepay", "phonepay": "phonepe"][plain(said)]
        return all.first { plain($0.name) == other ?? plain(said) }
    }
}
