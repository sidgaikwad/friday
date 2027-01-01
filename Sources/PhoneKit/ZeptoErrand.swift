import Foundation

/// Finds it at Zepto, asks you, puts it in the cart there, and looks whether it really is in it. It orders only what you press for, and it never pays.
@MainActor struct ZeptoErrand {
    let account: ZeptoAccount
    let doing: (String) -> Void
    /// The place of the one you pick. `nil`: none of them.
    let pick: (_ question: String, _ all: [String], _ aloud: String) async -> Int?
    /// `byHand`: a spoken yes isn't enough.
    let decide: (_ title: String, _ words: String, _ yes: String, _ aloud: String, _ byHand: Bool) async -> Bool

    /// `isDone`: something changed.
    struct Came: Equatable { let words: String, isDone: Bool }
    private struct Left: Error {}
    /// It went wrong before anything was in the cart. So you can still do it yourself in the Zepto app.
    /// `needsLogin`: connecting Zepto again would help.
    struct Stuck: Error, CustomStringConvertible { let description: String; var isOffline = false, needsLogin = false }
    private static let offline = PhoneTrouble("I can't reach Zepto, because the iPhone is offline")
    private static let mayNot = "Zepto says my key isn't good for a cart"

    func add(_ wish: String, _ count: Int) async throws -> Came {
        var isSent = false
        do {
            return try await go(leaving: Came(words: "I left out \(wish), so nothing was added", isDone: false)) { shop, place in
                doing("Looking for \(wish)")
                let found = try await shop.search(wish, at: place)
                let (all, times) = Self.best(found, for: wish)
                return try await put(all, count == 1 ? times ?? 1 : count, wish, shop, place) { isSent = true }
            }
        } catch is ZeptoEnded { throw Stuck(description: account.why, needsLogin: true) } catch is ZeptoMayNot { throw Stuck(description: Self.mayNot, needsLogin: true) } catch let trouble as PhoneTrouble where !isSent { throw Stuck(description: "\(trouble)", isOffline: trouble == Self.offline) }
    }

    private func put(_ all: [ZeptoThing], _ count: Int, _ wish: String, _ shop: ZeptoShop, _ place: ZeptoPlace, sends: () -> Void) async throws -> Came {
        guard !all.isEmpty else { throw PhoneTrouble("Zepto found nothing for \(wish)") }
        let there = all.filter { $0.left != 0 }
        guard let first = there.first else { throw PhoneTrouble("\(all.count == 1 ? all[0].title : wish.sentence) is sold out at Zepto right now") }
        let before = try await shop.cart(at: place)
        func has(_ thing: ZeptoThing) -> Int { before.first { $0.variant == thing.variant }?.count ?? 0 }
        /// As many as Zepto still has.
        func most(_ thing: ZeptoThing) -> Int { min(count, thing.left.map { $0 - has(thing) } ?? count) }
        func offer(_ thing: ZeptoThing) -> String {
            let price = ZeptoThing.rupees(thing.price ?? 0), many = most(thing)
            return many > 1 ? "\(many) \u{00D7} \(thing.title), \(price) each, \(ZeptoThing.rupees((thing.price ?? 0) * many)) together" : "\(thing.title), \(price)"
        }
        var thing = first
        if there.count > 1 {
            let some = Array(there.prefix(3)), words = some.map(offer)
            // Which one it is, with its price, is a yes as well.
            guard let place = await pick("Which one for Friday's Zepto cart?", words, "Which one? " + words.enumerated().map { "\($0 + 1): \($1)." }.joined(separator: " ")) else { throw Left() }
            thing = some[place]
        }
        try Task.checkCancellation()
        guard most(thing) > 0 else { throw PhoneTrouble("Zepto only has \(thing.left ?? 0) of \(thing.title), and that is in your cart already") }
        if there.count == 1 {
            let few = most(thing) < count ? "Zepto only has \(most(thing)) left. " : ""
            guard await decide("Add it to Friday's Zepto cart?", few + offer(thing), "Add", "\(few)\(offer(thing)). Shall I add it?", false) else { throw Left() }
        }
        try Task.checkCancellation()
        doing("Adding \(thing.name)")
        sends()
        let many = most(thing), wanted = has(thing) + many
        let after = try await change([(thing, wanted)], shop, place)
        guard let now = after.first(where: { $0.variant == thing.variant }), now.count == wanted else { throw PhoneTrouble("I asked Zepto to add \(thing.title), but it isn't in the cart as it should be. Ask me what's in your Zepto cart") }
        let price = now.price ?? thing.price ?? 0, isOther = price != thing.price
        let words = "Added \(many > 1 ? "\(many) \u{00D7} " : "")\(thing.title), \(ZeptoThing.rupees(price))\(many > 1 ? " each" : "")." + (isOther ? " That's another price than Zepto told me before." : "")
        return Came(words: words, isDone: true)
    }

    // MARK: To the page for paying

    enum Paid: Equatable {
        /// You didn't want to.
        case left
        /// `isNew`: it was ordered just now, and not before.
        case due(ZeptoDue, isNew: Bool)
    }

    /// The cart with its total and the address, and then your press. Zepto only gives a page for paying once the order is placed, so that press orders. `isFresh`: you just put something in. `missed`: what you wanted, but it isn't in there, so you know before you press.
    func pay(isFresh: Bool, without missed: [String] = []) async throws -> Paid {
        try await asking(leaving: Paid.left) { shop, place in
            // An order from a moment ago may only need its page again.
            if !isFresh, let due = account.due, due.link != nil, due.date.timeIntervalSinceNow > -1800 {
                let all = ["Open the page for paying \(ZeptoThing.rupees(due.total)) again", "Order what is in the cart now"]
                guard let place = await pick("I ordered something for you at \(Self.time(due.date)). What do you want?", all, "I ordered something for you a moment ago. Shall I open the page for paying it again, or order what is in the cart now?") else { throw Left() }
                if place == 0 { return .due(due, isNew: false) }
            }
            try Task.checkCancellation()
            doing("Asking Zepto for the total")
            guard try await shop.paysOnline(at: place) else { throw PhoneTrouble("Zepto doesn't take money online for this cart right now, and I can't order it any other way") }
            var bill = try await shop.bill(at: place), news = missed.map { $0.trimmingCharacters(in: CharacterSet(charactersIn: " .")) + ".\n" }.joined()
            while true {
                let count = bill.things.reduce(0) { $0 + $1.count }, rupees = ZeptoThing.rupees(bill.total)
                let doubt = account.doubt.flatMap { $0.timeIntervalSinceNow > -86400 ? "At \(Self.time($0)) I lost Zepto while it took an order, so that one may exist. Look in the Zepto app first.\n" : nil } ?? ""
                let to = "To \(place.name)" + (place.line.isEmpty || place.line == place.name ? "" : ": \(place.line)")
                // A long list is cut off at its end, so what matters most comes first.
                let words = "\(news)\(doubt)This places a real order at Zepto. Then its page for paying opens.\n\n\(to)\n\(rupees) with all fees, for:\n\(bill.things.map(Self.line).joined(separator: "\n"))"
                let aloud = "\(news)\(doubt)\(count == 1 ? "1 thing" : "\(count) things"), \(rupees) with all fees, to \(place.name). This places the order at Zepto, and then you pay on its page."
                guard await decide("Go to pay \(rupees) at Zepto?", words, "Place order", aloud, true) else { throw Left() }
                try Task.checkCancellation()
                // You may have looked at it for a while.
                doing("Checking the total")
                let now = try await shop.bill(at: place)
                try Task.checkCancellation()
                guard !now.isSame(as: bill) else { break }
                (bill, news) = (now, "Something is different at Zepto now.\n")
            }
            doing("Placing the order")
            do { return .due(try await account.order(bill), isNew: true) } catch let no as ZeptoRefused { throw PhoneTrouble("Zepto didn't take the order. \(no)") }
        }
    }

    private static func time(_ date: Date) -> String { date.formatted(date: .omitted, time: .shortened) }
    private static let unclear = PhoneTrouble("I lost Zepto while it took the order, so it may have gone through. Look in the Zepto app, under your orders, before you try again")

    func look(_ wish: Order.Basket) async throws -> Came {
        switch wish {
        case .show, .pay: try await show()
        case .empty: try await remove(nil)
        case .remove(let what): try await remove(what)
        }
    }

    func show() async throws -> Came {
        try await asking(leaving: Came(words: "I didn't look", isDone: false)) { shop, place in
            doing("Looking in your cart")
            let all = try await shop.cart(at: place)
            guard !all.isEmpty else { return Came(words: "The Zepto cart I fill is empty. The one in the Zepto app is another one, and I can't see it.", isDone: false) }
            let lines = all.prefix(6).map(Self.line), more = all.count - lines.count
            return Came(words: "In your Zepto cart with me: \(lines.joined(separator: "; "))\(more > 0 ? "; and \(more) more" : ""). \(Self.sum(all)) The Zepto app doesn't show this cart.", isDone: false)
        }
    }

    /// `nil`: everything.
    func remove(_ what: String?) async throws -> Came {
        try await asking(leaving: Came(words: "I left your Zepto cart as it was", isDone: false)) { shop, place in
            doing("Looking in your cart")
            let all = try await shop.cart(at: place)
            guard !all.isEmpty else { return Came(words: "The Zepto cart I fill is empty already. The one in the Zepto app is another one, and I can't see it.", isDone: false) }
            var gone = all
            if let what {
                gone = Self.best(all, for: what, mustFit: true).things
                guard !gone.isEmpty else { throw PhoneTrouble("I see no \(what) in the Zepto cart I fill") }
                if gone.count > 1 {
                    let some = Array(gone.prefix(6)), words = some.map(Self.line)
                    guard let place = await pick("Which one shall I take out?", words, "Which one shall I take out? " + words.enumerated().map { "\($0 + 1): \($1)." }.joined(separator: " ")) else { throw Left() }
                    gone = [some[place]]
                }
            } else {
                let words = all.map(Self.line).joined(separator: "; ")
                guard await decide("Empty your Zepto cart?", words, "Empty", "Your Zepto cart has \(all.count == 1 ? "1 thing" : "\(all.count) things"). Shall I take everything out?", true) else { throw Left() }
            }
            try Task.checkCancellation()
            let after = try await change(gone.map { ($0, 0) }, shop, place)
            guard !after.contains(where: { one in gone.contains { $0.variant == one.variant } }) else { throw PhoneTrouble("I asked Zepto to take it out, but it is still in the cart") }
            return Came(words: what == nil ? "Your Zepto cart with me is empty now." : "Took out \(gone[0].title). \(after.isEmpty ? "Your Zepto cart with me is empty now." : Self.sum(after))", isDone: true)
        }
    }

    // MARK: Parts

    /// When the login is the trouble, it says where to mend that.
    private func asking<T>(leaving: T, _ work: (ZeptoShop, ZeptoPlace) async throws -> T) async throws -> T {
        do { return try await go(leaving: leaving, work) } catch is ZeptoEnded { throw PhoneTrouble("\(account.why). Connect it again in Settings, under Zepto") } catch is ZeptoMayNot { throw PhoneTrouble("\(Self.mayNot). Disconnect Zepto in Settings, and connect it again") }
    }

    private func go<T>(leaving: T, _ work: (ZeptoShop, ZeptoPlace) async throws -> T) async throws -> T {
        do {
            let shop = account.shop
            return try await work(shop, place(shop))
        } catch is Left {
            try Task.checkCancellation()
            return leaving
        } catch let ended as ZeptoEnded {
            account.hasEnded(ended.word)
            throw ended
        } catch is ZeptoUnclear {
            account.isUnsure()
            throw Self.unclear
        } catch let error as URLError {
            try Task.checkCancellation()
            throw error.code == .notConnectedToInternet ? Self.offline : PhoneTrouble("I can't reach Zepto right now")
        }
    }

    /// Changes the cart, and looks at what came of it. If the answer gets lost on the way, only the cart can tell.
    private func change(_ all: [(thing: ZeptoThing, count: Int)], _ shop: ZeptoShop, _ place: ZeptoPlace) async throws -> [ZeptoThing] {
        do { try await shop.set(all, at: place) } catch is URLError { try Task.checkCancellation() }
        do { return try await shop.cart(at: place) } catch is URLError {
            try Task.checkCancellation()
            throw PhoneTrouble("I lost Zepto on the way, so I don't know what is in the cart now. Ask me again in a moment what's in your Zepto cart")
        }
    }

    /// The address you picked before, if it still exists. Otherwise it asks, unless there is only one.
    private func place(_ shop: ZeptoShop) async throws -> ZeptoPlace {
        if let kept = account.place, shop.isAt(kept) { return kept }
        doing("Asking Zepto")
        let all = try await shop.places()
        if let kept = account.place, let same = all.first(where: { $0.id == kept.id }) { return same }
        guard var place = all.first else { throw PhoneTrouble("You have no address at Zepto yet. Add one in the Zepto app first") }
        if all.count > 1 {
            // Two may both be called "Other".
            func isTwin(_ one: ZeptoPlace) -> Bool { all.count { $0.name.lowercased() == one.name.lowercased() } > 1 }
            let lines = all.map { $0.line.isEmpty || $0.name == $0.line ? $0.name : "\($0.name): \($0.line.count > 44 ? $0.line.prefix(43) + "\u{2026}" : $0.line)" }
            let said = all.prefix(6).enumerated().map { "\($0 + 1): \(isTwin($1) ? "\($1.name), \($1.line.split(separator: ",").first ?? "")" : $1.name)." }.joined(separator: " ")
            guard let number = await pick("Which address is it for?", lines, "Which address is it for? \(said)") else { throw Left() }
            place = all[number]
        }
        try Task.checkCancellation()
        account.keep(place)
        return place
    }

    private static func line(_ one: ZeptoThing) -> String { "\(one.count) \u{00D7} \(one.title)" + (one.price.map { ", \(ZeptoThing.rupees($0))\(one.count > 1 ? " each" : "")" } ?? "") }
    private static func sum(_ all: [ZeptoThing]) -> String {
        let count = all.reduce(0) { $0 + $1.count }, prices = all.compactMap { one in one.price.map { $0 * one.count } }
        return "\(count == 1 ? "1 thing is" : "\(count) things are") in the cart now" + (prices.count == all.count ? ", for \(ZeptoThing.rupees(prices.reduce(0, +))) before fees." : ".")
    }

    // MARK: Which one you mean

    private nonisolated static let idle: Set = ["a", "an", "the", "of", "some", "my", "can", "cans", "bottle", "bottles", "packet", "packets", "pack", "packs", "box", "boxes", "tin", "tins", "jar", "jars", "please"]
    private nonisolated static let numbers = ["one": "1", "two": "2", "three": "3", "four": "4", "five": "5", "six": "6", "seven": "7", "eight": "8", "nine": "9", "ten": "10"]

    /// "500ml" is "500" and "ml".
    nonisolated static func words(_ text: String) -> [String] {
        text.lowercased().matches(of: #/\d+|\p{L}+/#).map { String($0.output) }.map { numbers[$0] ?? $0 }
    }

    /// The ones that fit your words best, in Zepto's order, advertisements last.
    /// `times`: "2 Monster" means two of them, unless the number belongs to the name, as in "7 Up".
    nonisolated static func best(_ all: [ZeptoThing], for wish: String, mustFit: Bool = false) -> (things: [ZeptoThing], times: Int?) {
        var wanted = words(wish).filter { !idle.contains($0) }, times: Int?
        let names = all.map { ($0, words($0.title)) }
        if wanted.count > 1, let number = Int(wanted[0]), (1...20).contains(number), !names.contains(where: { $0.1.contains(wanted[0]) && fit([wanted[1]], $0.1) > 0 }) { times = number; wanted.removeFirst() }
        guard !wanted.isEmpty else { return (mustFit ? [] : all.filter { !$0.isAd }, times) }
        let scored = names.map { ($0.0, fit(wanted, $0.1)) }, top = scored.map(\.1).max() ?? 0
        guard top > 0 else { return (mustFit ? [] : all.filter { !$0.isAd }, times) }
        let fits = scored.filter { $0.1 == top }.map(\.0)
        return (fits.filter { !$0.isAd } + fits.filter(\.isAd), times)
    }

    /// How many of your words are in its name.
    private nonisolated static func fit(_ wanted: [String], _ name: [String]) -> Int { wanted.count { word in name.contains { isSame(word, $0) } } }

    /// "Tomatoes" is "tomato", and the ears make "papelin" of "pipeline".
    nonisolated static func isSame(_ one: String, _ other: String) -> Bool {
        if one == other { return true }
        guard min(one.count, other.count) >= 3, one.first?.isLetter == true, other.first?.isLetter == true else { return false }
        if one.hasPrefix(other) || other.hasPrefix(one) { return abs(one.count - other.count) <= 3 }
        let most = min(one.count, other.count) >= 6 ? 2 : min(one.count, other.count) >= 4 ? 1 : 0
        return most > 0 && one.first == other.first && away(Array(one), Array(other)) <= most
    }

    /// How many letters are wrong.
    private nonisolated static func away(_ one: [Character], _ other: [Character]) -> Int {
        var row = Array(0...other.count)
        for (i, a) in one.enumerated() {
            var before = row[0]
            row[0] = i + 1
            for (j, b) in other.enumerated() { (before, row[j + 1]) = (row[j + 1], min(row[j + 1] + 1, row[j] + 1, before + (a == b ? 0 : 1))) }
        }
        return row[other.count]
    }
}

/// Which line of a list your answer means.
enum Pick: Equatable {
    case one(Int), none, unclear

    static func read(_ said: String, _ all: [String]) -> Pick {
        let words = ZeptoErrand.words(said), no: Set = ["no", "none", "neither", "nothing", "nahi", "cancel", "stop"]
        // "No Sugar" is a name too, so only a plain no counts here.
        if words.contains(where: no.contains), words.allSatisfy({ no.contains($0) || ["thanks", "thank", "you", "of", "them", "these", "please", "it"].contains($0) }) { return .none }
        let order = ["first": 0, "second": 1, "third": 2, "fourth": 3, "fifth": 4, "sixth": 5, "last": all.count - 1]
        if let place = words.lazy.compactMap({ order[$0] }).first { return all.indices.contains(place) ? .one(place) : .unclear }
        var rest = words.filter { !["the", "number", "option", "a", "of", "take", "add", "please", "yes", "for", "it", "i", "want", "is", "just", "rupees"].contains($0) }
        if rest.count == 1, let number = Int(rest[0]), all.indices.contains(number - 1) { return .one(number - 1) }
        // "The 350 ml one".
        if rest.count > 1, rest.last == "1" { rest.removeLast() }
        guard !rest.isEmpty else { return .unclear }
        let fits = all.indices.filter { place in let line = ZeptoErrand.words(all[place]); return rest.allSatisfy { word in line.contains { ZeptoErrand.isSame(word, $0) } } }
        return fits.count == 1 ? .one(fits[0]) : words.contains(where: no.contains) ? .none : .unclear
    }
}
