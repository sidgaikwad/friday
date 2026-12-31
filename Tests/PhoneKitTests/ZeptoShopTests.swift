import Foundation
import Testing
@testable import PhoneKit

private var can: [String: Any] { MadeUpZepto.thing("can", "Monster Energy Pipeline Punch", "350 ml", 11000) }
private var big: [String: Any] { MadeUpZepto.thing("big", "Monster Energy Pipeline Punch", "500 ml", 12500) }
private var green: [String: Any] { MadeUpZepto.thing("green", "Monster Energy Drink", "350 ml", 11000) }
private var cola: [String: Any] { MadeUpZepto.thing("cola", "Cola Zero", "300 ml", 4000, isAd: true) }

/// Somebody who connected Zepto, and answers each question with the next of these.
@MainActor private final class Shopper {
    let zepto = MadeUpZepto(), safe = ZeptoSafe(), account: ZeptoAccount
    var picks: [Int?] = [], says = true, asked: [(question: String, lines: [String])] = [], heard: [String] = []
    init(_ sells: [[String: Any]] = [can, green, cola]) {
        let key = ZeptoKey(access: "access-0", refresh: "refresh-0", until: .now.addingTimeInterval(3600), client: "client-1", server: "https://auth.example.com")
        safe.all.withLock { $0["zepto"] = String(decoding: try! JSONEncoder().encode(key), as: UTF8.self) }
        nonisolated(unsafe) let sells = sells
        zepto.set { ($0.good, $0.refresh, $0.clients, $0.sells) = (["access-0"], ["refresh-0"], ["client-1": "x"], sells) }
        account = ZeptoAccount(safe.vault, zepto.login)
    }
    var errand: ZeptoErrand {
        ZeptoErrand(account: account, doing: { _ in }, pick: { question, all, aloud in
            self.asked.append((question, all)); self.heard.append(aloud)
            return self.picks.isEmpty ? nil : self.picks.removeFirst()
        }, decide: { title, words, _, aloud in self.asked.append((title, [words])); self.heard.append(aloud); return self.says })
    }
    func trouble(_ work: () async throws -> ZeptoErrand.Came) async -> String { do { return "none: \(try await work().words)" } catch { return "\(error)" } }
}

@Test @MainActor func zeptoAsksYouAndThenItIsInTheCart() async throws {
    let one = Shopper()
    #expect(one.account.isConnected)
    let came = try await one.errand.add("Monster Pipeline Punch can", 1)
    // The name, the size and the price, before anything is added.
    #expect(one.asked.map(\.question) == ["Add it to your Zepto cart?"] && one.asked[0].lines == ["Monster Energy Pipeline Punch, 350 ml, ₹110"])
    #expect(came.isDone && came.words == "Added Monster Energy Pipeline Punch, 350 ml, ₹110. 1 thing is in the cart now, for ₹110 before fees. The Zepto app doesn't show this cart, and I can't order or pay yet.")
    #expect(one.zepto.cart == ["can": 1] && one.zepto.now.withLock { $0.queries } == ["Monster Pipeline Punch can"])
    #expect(one.zepto.tools == ["list_saved_addresses", "select_saved_address", "search_products", "view_cart", "update_cart", "view_cart"])
    // Once more: one more, on the same talk, and the address is known.
    let more = try await one.errand.add("Monster Pipeline Punch", 2)
    #expect(one.zepto.cart == ["can": 3] && more.words.hasPrefix("Added 2 \u{00D7} Monster Energy Pipeline Punch, 350 ml, ₹110 each. 3 things are in the cart now, for ₹330"))
    #expect(one.zepto.tools.dropFirst(6) == ["search_products", "view_cart", "update_cart", "view_cart"])
}

@Test @MainActor func withoutAYesZeptoGetsNothing() async throws {
    let one = Shopper()
    one.says = false
    #expect(try await one.errand.add("Pipeline Punch", 1) == .init(words: "I left out Pipeline Punch, so nothing was added", isDone: false))
    let two = Shopper([can, big])
    #expect(try await two.errand.add("Pipeline Punch", 1).isDone == false)
    for one in [one, two] { #expect(one.zepto.cart.isEmpty && !one.zepto.tools.contains("update_cart")) }
}

@Test @MainActor func severalAtZeptoAndYouPick() async throws {
    let one = Shopper([cola, green, can, big])
    one.picks = [1]
    let came = try await one.errand.add("Monster Pipeline Punch", 1)
    // Only what fits your words, and picking one is the yes.
    #expect(one.asked.count == 1 && one.asked[0].lines == ["Monster Energy Pipeline Punch, 350 ml, ₹110", "Monster Energy Pipeline Punch, 500 ml, ₹125"])
    #expect(one.heard[0] == "Which one? 1: Monster Energy Pipeline Punch, 350 ml, ₹110. 2: Monster Energy Pipeline Punch, 500 ml, ₹125.")
    #expect(came.isDone && one.zepto.cart == ["big": 1])
}

@Test @MainActor func soldOutAtZepto() async throws {
    // Zepto leaves the number out when nothing is left.
    var one = Shopper([MadeUpZepto.thing("can", "Monster Energy Pipeline Punch", "350 ml", 11000, left: nil), green])
    #expect(await one.trouble { try await one.errand.add("Monster Pipeline Punch", 1) } == "Monster Energy Pipeline Punch, 350 ml is sold out at Zepto right now")
    #expect(one.asked.isEmpty && !one.zepto.tools.contains("update_cart"))
    // One size is there, so that is the one it asks about.
    one = Shopper([MadeUpZepto.thing("can", "Monster Energy Pipeline Punch", "350 ml", 11000, left: 0), big])
    _ = try await one.errand.add("Monster Pipeline Punch", 1)
    #expect(one.asked.map(\.lines) == [["Monster Energy Pipeline Punch, 500 ml, ₹125"]] && one.zepto.cart == ["big": 1])
    // Two are left, and you want five. Then none are.
    one = Shopper([MadeUpZepto.thing("can", "Monster Energy Pipeline Punch", "350 ml", 11000, left: 2)])
    _ = try await one.errand.add("Monster Pipeline Punch", 5)
    #expect(one.asked[0].lines == ["Zepto only has 2 left. 2 \u{00D7} Monster Energy Pipeline Punch, 350 ml, ₹110 each, ₹220 together"] && one.zepto.cart == ["can": 2])
    #expect(await one.trouble { try await one.errand.add("Monster Pipeline Punch", 1) }.hasPrefix("Zepto only has 2 of Monster") && one.zepto.cart == ["can": 2])
    // It never says a number, so nobody knows.
    one = Shopper([MadeUpZepto.thing("can", "Monster Energy Pipeline Punch", "350 ml", 11000, left: nil)])
    #expect(try await one.errand.add("Monster Pipeline Punch", 1).isDone)
    one = Shopper([])
    #expect(await one.trouble { try await one.errand.add("caviar", 1) } == "Zepto found nothing for caviar")
}

/// What counts is what is in the cart, not what Zepto says about adding it.
@Test @MainActor func theZeptoCartIsReadBack() async throws {
    var one = Shopper()
    one.zepto.set { $0.drops = true }
    #expect(await one.trouble { try await one.errand.add("Pipeline Punch", 1) }.contains("it isn't in the cart as it should be"))
    // The answer got lost, but it is in there. Asking twice would be wrong.
    one = Shopper()
    one.zepto.set { $0.loses = true }
    #expect(try await one.errand.add("Pipeline Punch", 1).isDone && one.zepto.cart == ["can": 1] && one.zepto.tools.count { $0 == "update_cart" } == 1)
    one = Shopper()
    one.zepto.set { $0.dearer = 500 }
    #expect(try await one.errand.add("Pipeline Punch", 1).words.hasPrefix("Added Monster Energy Pipeline Punch, 350 ml, ₹115. That's another price than Zepto told me before."))
}

@Test @MainActor func zeptoEndsTheLoginMeanwhile() async throws {
    // The key got too old: a new one, and you notice nothing.
    let one = Shopper()
    _ = try await one.errand.show()
    one.zepto.set { $0.good = [] }
    #expect(try await one.errand.add("Pipeline Punch", 1).isDone && one.safe.key?.access != "access-0" && one.account.isConnected)
    // There is no new one.
    one.zepto.set { ($0.good, $0.refresh) = ([], []) }
    #expect(await one.trouble { try await one.errand.add("Pipeline Punch", 1) } == "Zepto ended the login. Connect it again in Settings, under Zepto")
    #expect(!one.account.isConnected && one.safe.key == nil && one.zepto.cart == ["can": 1])
    // A locked iPhone gives no key, and that ends nothing.
    let two = Shopper(), key = two.safe.all.withLock { $0.removeValue(forKey: "zepto") }
    #expect(await two.trouble { try await two.errand.show() }.contains("Unlock your iPhone"))
    two.safe.all.withLock { $0["zepto"] = key }
    #expect(try await two.errand.show().words.contains("is empty"))
}

@Test @MainActor func zeptoLosesTheThread() async throws {
    let one = Shopper()
    _ = try await one.errand.show()
    // It forgot the talk: a new one, with the same address.
    one.zepto.set { $0.sessions = [:] }
    #expect(try await one.errand.add("Pipeline Punch", 1).isDone && one.zepto.cart == ["can": 1])
    // Asked too often: it stops, and doesn't ask at once again.
    for trouble in [(429, nil), (200, "Error: 429 Too Many Requests")] as [(Int, String?)] {
        one.zepto.set { $0.trouble["search_products"] = trouble; $0.tools = [] }
        #expect(await one.trouble { try await one.errand.add("Pipeline Punch", 1) } == "Zepto lets me ask only so often. Try again in some minutes" && one.zepto.tools == ["search_products"])
    }
    one.zepto.set { $0.trouble["update_cart"] = (403, nil) }
    #expect(await one.trouble { try await one.errand.add("Pipeline Punch", 1) }.contains("isn't good for that") && one.account.isConnected)
    one.zepto.set { $0.trouble["update_cart"] = (200, "Error: The store is closed now.\nstack trace") }
    #expect(await one.trouble { try await one.errand.add("Pipeline Punch", 1) } == "Zepto says: The store is closed now.")
    one.zepto.set { $0.isGone = true }
    #expect(await one.trouble { try await one.errand.add("Pipeline Punch", 1) } == "I can't reach Zepto, because the iPhone is offline")
}

@Test @MainActor func yourAddressAtZepto() async throws {
    // More than one: it asks, once, and keeps it.
    let one = Shopper()
    one.zepto.set { $0.homes = [MadeUpZepto.home("a", "Other", "1 Example Road, Sampletown"), MadeUpZepto.home("b", "Other", "22 Sample Lane, Exampleville and a very long rest of it"), MadeUpZepto.home("c", "work", "3 Test Street")] }
    one.picks = [2]
    _ = try await one.errand.show()
    #expect(one.asked[0].question == "Which address is it for?" && one.asked[0].lines == ["Other: 1 Example Road, Sampletown", "Other: 22 Sample Lane, Exampleville and a very lon\u{2026}", "Work: 3 Test Street"])
    #expect(one.heard[0] == "Which address is it for? 1: Other, 1 Example Road. 2: Other, 22 Sample Lane. 3: Work.")
    #expect(one.account.address == "Work")
    // The next start of the app knows it, and the Keychain takes no spaces.
    #expect(ZeptoAccount(one.safe.vault, one.zepto.login).address == "Work" && one.safe.all.withLock { $0["zepto-place"] }?.allSatisfy { $0.isASCII && !$0.isWhitespace } == true)
    _ = try await one.errand.show()
    #expect(one.asked.count == 1)
    // You want another one, or it is gone at Zepto.
    one.account.forgetAddress()
    #expect(one.account.address == nil && ZeptoAccount(one.safe.vault, one.zepto.login).address == nil)
    #expect(try await one.errand.show() == .init(words: "I didn't look", isDone: false))
    one.zepto.set { $0.homes = [] }
    #expect(await one.trouble { try await one.errand.show() } == "You have no address at Zepto yet. Add one in the Zepto app first")
    // It goes when you disconnect.
    await one.account.disconnect()
    #expect(one.safe.all.withLock { $0.isEmpty } && one.account.address == nil)
}

@Test @MainActor func onlyFridayCanShowThisCart() async throws {
    let one = Shopper()
    #expect(try await one.errand.show().words == "The Zepto cart I fill is empty. The one in the Zepto app is another one, and I can't see it.")
    one.zepto.set { $0.cart = ["can": 2, "green": 1] }
    #expect(try await one.errand.show().words == "In your Zepto cart with me: 2 \u{00D7} Monster Energy Pipeline Punch, 350 ml, ₹110 each; 1 \u{00D7} Monster Energy Drink, 350 ml, ₹110. 3 things are in the cart now, for ₹330 before fees. The Zepto app doesn't show this cart.")
    #expect(await one.trouble { try await one.errand.remove("bread") } == "I see no bread in the Zepto cart I fill")
    #expect(try await one.errand.remove("the pipeline punch").words == "Took out Monster Energy Pipeline Punch, 350 ml. 1 thing is in the cart now, for ₹110 before fees.")
    #expect(one.zepto.cart == ["green": 1] && one.asked.isEmpty)
    // Emptying it is asked first.
    one.says = false
    #expect(try await one.errand.remove(nil).words == "I left your Zepto cart as it was" && one.zepto.cart == ["green": 1])
    one.says = true
    #expect(try await one.errand.remove(nil).words == "Your Zepto cart with me is empty now." && one.zepto.cart.isEmpty)
}

/// Friday can fill a cart there, and that is all. Whoever adds a tool that orders or pays must change this test.
@Test func fridayCantOrderAtZepto() throws {
    #expect(Set(ZeptoShop.Tool.allCases.map(\.rawValue)) == ["list_saved_addresses", "select_saved_address", "search_products", "view_cart", "update_cart"])
    // And no other file knows how to ask Zepto for something.
    let folder = URL(filePath: #filePath).deletingLastPathComponent().appending(path: "../../Sources")
    for case let file as URL in FileManager.default.enumerator(at: folder, includingPropertiesForKeys: nil)! where file.pathExtension == "swift" {
        let text = try String(contentsOf: file, encoding: .utf8)
        #expect(!text.contains("create_order") && !text.contains("create_online_payment"), "\(file.lastPathComponent)")
        if text.contains("tools/call") { #expect(["ZeptoShop.swift"].contains(file.lastPathComponent), "\(file.lastPathComponent)") }
    }
}

@Test func whichOneYouMean() {
    let things = ["7 Up|750 ml", "Amul Taaza Toned Milk|500 ml", "Onion|1 kg", "Tomato Hybrid|500 g", "Monster Energy Pipeline Punch|350 ml"].enumerated().compactMap { place, one in
        let parts = one.split(separator: "|").map(String.init)
        return ZeptoThing(MadeUpZepto.thing("\(place)", parts[0], parts[1], 100))
    }
    func best(_ wish: String) -> String { let all = ZeptoErrand.best(things, for: wish); return all.things.map(\.name).joined(separator: ", ") + (all.times.map { " x\($0)" } ?? "") }
    for (wish, name) in [("7 Up", "7 Up"), ("2 milk", "Amul Taaza Toned Milk x2"), ("two 7 up", "7 Up x2"), ("tomatoes", "Tomato Hybrid"), ("onions", "Onion"), ("monster papelin punch can", "Monster Energy Pipeline Punch"), ("a packet of amul milk", "Amul Taaza Toned Milk"), ("500ml milk", "Amul Taaza Toned Milk")] { #expect(best(wish) == name, "\(wish)") }
    let lines = ["Monster Energy Pipeline Punch, 350 ml, ₹110", "Monster Energy Pipeline Punch, 500 ml, ₹125", "Monster Zero, No Sugar, 350 ml, ₹115"]
    for (said, pick) in [("the first one", Pick.one(0)), ("number two", .one(1)), ("3", .one(2)), ("the 500 ml one", .one(1)), ("500", .one(1)), ("no sugar", .one(2)), ("the last", .one(2)), ("no", .none), ("none of them", .none), ("no thanks", .none), ("pipeline punch", .unclear), ("hmm", .unclear), ("the fifth", .unclear), ("7", .unclear)] { #expect(Pick.read(said, lines) == pick, "\(said)") }
}

@Test func aStreamFromZepto() throws {
    let news = "event: message\r\ndata: {\"jsonrpc\":\"2.0\",\"method\":\"notifications/progress\"}\r\n\r\n", answer = #"{"jsonrpc":"2.0","id":1,"result":{"a":1}}"#
    #expect(ZeptoLogin.event(Data(news.utf8)) == nil)
    #expect(ZeptoLogin.event(Data((news + "data: \(answer)\r\n\r\ndata: {\"result\":{\"a\":2}}\n\n").utf8)).map { String(decoding: $0, as: UTF8.self).trimmingCharacters(in: .whitespaces) } == answer)
    #expect(ZeptoLogin.event(Data("data: {\"error\":\ndata: {\"code\":1}}\n\n".utf8)) != nil && ZeptoLogin.event(Data(": hello\n\n".utf8)) == nil)
}
