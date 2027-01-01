import Foundation
import FridayCore
import Testing
@testable import PhoneKit

private let calendar: Calendar = { var one = Calendar(identifier: .gregorian); one.timeZone = TimeZone(identifier: "Asia/Kolkata")!; return one }()
/// Wednesday 30 December 2026, 10:00.
private let now = day(30, 10)
private func day(_ day: Int, _ hour: Int, _ minute: Int = 0, month: Int = 12, year: Int = 2026) -> Date { calendar.date(from: DateComponents(year: year, month: month, day: day, hour: hour, minute: minute))! }
private func read(_ said: String) -> Order { Order.read(said, now: now, calendar: calendar) }

@Test func reminders() {
    let tests: [(String, Order)] = [
        ("Remind me to call the bank tomorrow at 9", .remind("Call the bank", day(31, 9))),
        ("remind me tomorrow at 9 to call the bank", .remind("Call the bank", day(31, 9))),
        ("Hey Friday, can you remind me to buy milk?", .remind("Buy milk", nil)),
        ("remind me in 20 minutes to check the oven", .remind("Check the oven", day(30, 10, 20))),
        ("remind me to call Mum at 5", .remind("Call Mum", day(30, 17))),
        ("remind me at 9 to take my pills", .remind("Take my pills", day(30, 21))),
        ("remind me to pay rent on 1 January at 8 am", .remind("Pay rent", day(1, 8, month: 1, year: 2027))),
        ("add eggs to my shopping list", .remind("Eggs", nil)),
        ("remind me to stretch in half an hour", .remind("Stretch", day(30, 10, 30))),
        ("remind me about the party on Friday evening", .remind("The party", day(1, 19, month: 1, year: 2027))),
        ("set a reminder for 6:30 pm to feed the cat", .remind("Feed the cat", day(30, 18, 30))),
        ("remind me to water the plants tonight", .remind("Water the plants", day(30, 19))),
    ]
    for (said, order) in tests { #expect(read(said) == order, "\(said)") }
}

@Test func events() {
    let tests: [(String, Order)] = [
        ("Put dentist in my calendar on Friday at 4 pm for half an hour", .event("Dentist", day(1, 16, month: 1, year: 2027), minutes: 30)),
        ("schedule a meeting with Sam tomorrow at 3", .event("Meeting with Sam", day(31, 15), minutes: 60)),
        ("add lunch with Asha to my calendar tomorrow at noon", .event("Lunch with Asha", day(31, 12), minutes: 60)),
        ("create an event called standup tomorrow at 10:15 for 15 minutes", .event("Standup", day(31, 10, 15), minutes: 15)),
    ]
    for (said, order) in tests { #expect(read(said) == order, "\(said)") }
    guard case .missing("At what time?", _) = read("put dentist in my calendar tomorrow") else { Issue.record("no time"); return }
}

@Test func timersAndAlarms() {
    let tests: [(String, Order)] = [
        ("set a timer for ten minutes", .timer(seconds: 600)), ("Start a 5 minute timer", .timer(seconds: 300)), ("set a timer for 1 hour and 15 minutes", .timer(seconds: 4500)),
        ("timer for half an hour", .timer(seconds: 1800)), ("5 minute timer", .timer(seconds: 300)), ("set a timer for 90 seconds", .timer(seconds: 90)),
        ("wake me up at 6", .alarm(day(31, 6))), ("set an alarm for 7:30 am", .alarm(day(31, 7, 30))), ("set an alarm for 11", .missing("At what time?", whole: "set an alarm for 11 at ")), ("set an alarm at 11", .alarm(day(30, 11))),
        ("wake me up tomorrow at 8", .alarm(day(31, 8))), ("set an alarm for 5 pm", .alarm(day(30, 17))),
    ]
    for (said, order) in tests { #expect(read(said) == order, "\(said)") }
}

@Test func messagesAndCalls() {
    let tests: [(String, Order)] = [
        ("Write a WhatsApp message to Mum that I'll be late", .message(.whatsApp, to: "Mum", "I'll be late")),
        ("text Sam: on my way", .message(.messages, to: "Sam", "On my way")),
        ("send a message on WhatsApp saying happy new year", .message(.whatsApp, to: nil, "Happy new year")),
        ("tell Asha on WhatsApp that dinner is ready", .message(.whatsApp, to: "Asha", "Dinner is ready")),
        ("write an email to Ravi saying the report is done", .message(.mail, to: "Ravi", "The report is done")),
        ("Can you text Mum Smith on WhatsApp saying thank you", .message(.whatsApp, to: "Mum Smith", "Thank you")),
        ("send a message to Mum on WhatsApp saying I'll be late", .message(.whatsApp, to: "Mum", "I'll be late")),
        ("message Mum on what's app that I'm late", .message(.whatsApp, to: "Mum", "I'm late")),
        ("send uh WhatsApp message to Mum saying hi", .message(.whatsApp, to: "Mum", "Hi")),
        ("send a Whats App message to Mum saying hi", .message(.whatsApp, to: "Mum", "Hi")),
        ("send message to Mum saying hi on WhatsApp", .message(.whatsApp, to: "Mum", "Hi")),
        ("send hi to Mum on WhatsApp", .message(.whatsApp, to: "Mum", "Hi")),
        ("text Mum on Telegram: hi", .message(.telegram, to: "Mum", "Hi")),
        ("text Sam: I saw it on WhatsApp", .message(.messages, to: "Sam", "I saw it on WhatsApp")),
        ("text Sam that I sent it on WhatsApp", .message(.messages, to: "Sam", "I sent it on WhatsApp")),
        ("call Mum", .call("Mum")), ("Call the dentist please", .call("The dentist")),
    ]
    for (said, order) in tests { #expect(read(said) == order, "\(said)") }
    let more: [(String, Order)] = [
        ("send Mum a WhatsApp message saying hi", .message(.whatsApp, to: "Mum", "Hi")), ("send Mum a message on WhatsApp saying hi", .message(.whatsApp, to: "Mum", "Hi")),
        ("open WhatsApp and send hi to Mum", .message(.whatsApp, to: "Mum", "Hi")), ("open WhatsApp and message Mum saying hi", .message(.whatsApp, to: "Mum", "Hi")),
        ("message Mum on WhatsApp hi how are you", .message(.whatsApp, to: "Mum", "Hi how are you")),
        ("open WhatsApp and text Mum hi", .words(.whatsApp, "Mum hi", or: .message(.whatsApp, to: "Mum", "Hi"))), ("text Mum hi", .words(.messages, "Mum hi", or: .message(.messages, to: "Mum", "Hi"))),
        ("WhatsApp Mum hi", .words(.whatsApp, "Mum hi", or: .ask("WhatsApp Mum hi"))),
        ("open WhatsApp chat with Mum", .chat(.whatsApp, "Mum", call: false)), ("call Mum on WhatsApp", .chat(.whatsApp, "Mum", call: true)), ("video call Mum on what's app", .chat(.whatsApp, "Mum", call: true)),
    ]
    for (said, order) in more { #expect(read(said) == order, "\(said)") }
    for said in ["open my WhatsApp", "can you open WhatsApp for me", "open WhatsApp on my phone", "I want to open WhatsApp", "take me to WhatsApp", "show me what's app", "uh open the WhatsApp app now"] { #expect(read(said) == .open(PhoneApp(name: "WhatsApp", link: "whatsapp://")), "\(said)") }
    for said in ["WhatsApp is down", "text me the address", "is WhatsApp free?", "message size on WhatsApp", "I want to know more"] { #expect(read(said) == .ask(said), "\(said)") }
    guard case .missing("What should it say?", _) = read("send a WhatsApp message to Mum") else { Issue.record("no words"); return }
    guard case .missing(_, let whole) = read("send a message to Mum on WhatsApp") else { Issue.record("no words"); return }
    #expect(read(whole + "hi there") == .message(.whatsApp, to: "Mum", "Hi there"))
    #expect(read("what's app store") == .ask("what's app store"))
}

@Test func theRest() {
    #expect(read("what's on my calendar today") == .agenda(.today) && read("what do I have tomorrow") == .agenda(.tomorrow) && read("what's my schedule this week") == .agenda(.week))
    #expect(read("take me to Pune airport") == .map("Pune airport") && read("find coffee near me") == .map("Coffee near me"))
    #expect(read("open Spotify") == .open(PhoneApp(name: "Spotify", link: "spotify://")) && read("open the calendar app") == .open(PhoneApp(name: "Calendar", link: "calshow://")))
    #expect(read("run my Good Night shortcut") == .shortcut("Good Night"))
    #expect(read("on my Mac, make a note: call the bank") == .mac("Make a note: call the bank") && read("open Notes on my Mac") == .mac("Open Notes") && read("tell my mac to play music") == .mac("Play music"))
    guard case .site(let search) = read("search for cheap flights to Goa"), case .site(let page) = read("open github.com") else { Issue.record("no site"); return }
    #expect(search.url.absoluteString.contains("cheap%20flights%20to%20Goa") && page.url.host() == "github.com")
}

/// The ears write small numbers as words. "Thirty five minutes" was a timer of 5.
@Test func numbersInWords() {
    let tests: [(String, Order)] = [
        ("set a timer for thirty five minutes", .timer(seconds: 2100)), ("set a timer for fifty-five minutes", .timer(seconds: 3300)), ("set a timer for twenty two minutes", .timer(seconds: 1320)), ("set a timer for thirteen minutes", .timer(seconds: 780)),
        ("set an eighteen minute timer", .timer(seconds: 1080)), ("set a timer for twenty five minutes", .timer(seconds: 1500)), ("set a timer for ninety seconds", .timer(seconds: 90)),
        ("remind me to leave in thirty five minutes", .remind("Leave", day(30, 10, 35))), ("remind me in fourteen days to pay", .remind("Pay", day(13, 9, month: 1, year: 2027))),
    ]
    for (said, order) in tests { #expect(read(said) == order, "\(said)") }
}

/// A question must never do something.
@Test(arguments: ["Why is the sky blue?", "how do I set an alarm", "don't remind me", "should I call Mum", "what is a timer", "who was the first person on the moon", "what is the capital of Australia", "tell me a joke", "write a poem about rain", "call it a day", "what's the meaning of schedule", "book a table", "did I set a timer", "what's on my Mac", "how are you"])
func questionsStayQuestions(_ said: String) { #expect(read(said) == .ask(said)) }

@Test func oneWrongLetterIsForgiven() {
    #expect(read("set a tier for 20 seconds") == .timer(seconds: 20) && read("set an alram for 7 am") == .alarm(day(31, 7)) && read("set a timer for 5 mintues") == .timer(seconds: 300) && read("remid me to buy milk") == .remind("Buy milk", nil))
    // Real words stay what they are.
    #expect(read("add a tiger to my shopping list") == .remind("A tiger", nil) && read("make a farm") == .ask("make a farm"))
}

@Test func whatItCantDoIsSaid() {
    for said in ["turn off the lights", "delete all my photos", "book a table for two", "snooze the alarm", "silence my timer please"] { #expect(read(said) == .ask(said) && Order.isBeyond(said), "\(said)") }
    for said in ["why is the sky blue", "write a poem", "open question: what is time?", "translate good night"] { #expect(!Order.isBeyond(said), "\(said)") }
}

@Test func everydayThings() {
    let tests: [(String, Order)] = [
        ("open YouTube and search for lo-fi music", .find(.youTube, "lo-fi music")), ("play Arijit Singh on Spotify", .find(.spotify, "Arijit Singh")), ("search YouTube for biryani recipe", .find(.youTube, "biryani recipe")), ("play some jazz", .find(.youTube, "jazz")),
        ("turn on the flashlight", .light(true)), ("torch off", .light(false)), ("how much battery do I have", .battery), ("what time is it", .clock(isDate: false)), ("what's the date today?", .clock(isDate: true)),
        ("open Bluetooth settings", .settings(.bluetooth)), ("turn on Wi-Fi", .settings(.wifi)), ("turn on do not disturb", .settings(.focus)),
        ("let Rahul know I'll be ten minutes late", .message(.messages, to: "Rahul", "I'll be ten minutes late")), ("ask Priya if she is free tonight on WhatsApp", .message(.whatsApp, to: "Priya", "Are you free tonight?")), ("ask Mum to call me", .message(.messages, to: "Mum", "Please call me")),
        ("I need to buy eggs tomorrow", .remind("Buy eggs", day(31, 9))), ("don't let me forget the passport on Monday", .remind("The passport", day(4, 9, month: 1, year: 2027))), ("in 10 minutes tell me to check the oven", .remind("Check the oven", day(30, 10, 10))),
        ("I have a dentist appointment on Friday at 4", .event("Dentist appointment", day(1, 16, month: 1, year: 2027), minutes: 60)), ("move my dentist appointment to Saturday", .move("dentist", day(2, 9, month: 1, year: 2027), hasTime: false)),
        ("cancel my alarm", .drop(.alarm, nil)), ("stop the timer", .drop(.timer, nil)), ("delete all my alarms", .drop(.alarm, "all")), ("delete the reminder about the bank", .drop(.reminder, "the bank")), ("change the timer to ten minutes", .instead(.timer, .timer(seconds: 600))),
        ("what are my reminders", .reminders), ("am I free tomorrow afternoon", .agenda(.tomorrow)), ("how do I get to the airport", .map("The airport")), ("take me home", .map("Home")), ("write a note: buy a gift for Asha", .remind("Buy a gift for Asha", nil)),
    ]
    for (said, order) in tests { #expect(read(said) == order, "\(said)") }
    for said in ["pause the music", "stop the music", "set the volume to 50 percent", "read my messages"] { if case .no = read(said) {} else { Issue.record("\(said)") } }
    // They only look like orders.
    for said in ["I have a question", "I have to go", "I need help", "ask me a question", "let me know when it rains", "play with me", "how do I get to be rich", "cancel my subscription", "tell me about India"] { #expect(read(said) == .ask(said), "\(said)") }
}

@Test func severalThingsInOneSentence() {
    #expect(read("set a timer for five minutes and open WhatsApp") == .several([.timer(seconds: 300), .open(PhoneApp.named("WhatsApp")!)]))
    #expect(read("remind me to call the bank tomorrow at nine and put lunch with Sam in my calendar on Friday at one") == .several([.remind("Call the bank", day(31, 9)), .event("Lunch with Sam", day(1, 13, month: 1, year: 2027), minutes: 60)]))
    #expect(read("make a shopping list with milk, eggs and bread") == .several([.remind("Milk", nil), .remind("Eggs", nil), .remind("Bread", nil)]) && read("add milk and eggs to my shopping list") == .several([.remind("Milk", nil), .remind("Eggs", nil)]))
    // An "and" inside of what you want to say or remember stays there.
    #expect(read("remind me to buy milk and eggs") == .remind("Buy milk and eggs", nil) && read("remind me to call Mum and pay the rent") == .remind("Call Mum and pay the rent", nil))
    #expect(read("text Mum: I'm late and I will call you") == .message(.messages, to: "Mum", "I'm late and I will call you"))
}

/// What goes into your Zepto cart, and how many. Without a connected Zepto the iPhone only searches for it there.
@Test func zepto() {
    let tests: [(String, String, Int)] = [
        ("Add a Monster Pipeline Punch can to my Zepto cart", "Monster Pipeline Punch can", 1), ("hey Friday, please add Monster Pipeline Punch to my Zepto cart", "Monster Pipeline Punch", 1),
        // As the ears wrote it down.
        ("add like a monster pipeline can into my Zepto cut", "monster pipeline can", 1), ("add milk to my zapto cart", "milk", 1), ("add uh milk to my Zepto card", "milk", 1),
        ("put two packets of milk in my cart on Zepto", "milk", 2), ("order me some bananas from Zepto", "bananas", 1), ("buy a can of Monster on Zepto", "Monster", 1), ("get bread from the Zepto app", "bread", 1),
        ("add 12 cans of Monster to my Zepto cart", "Monster", 12), ("add a couple of cans of Monster to my Zepto cart", "Monster", 2), ("add 99 bottles of water to my Zepto cart", "water", 20), ("open Zepto and add oat milk to my cart", "oat milk", 1),
        // A number that belongs to the name stays, and so does a size.
        ("add 7 Up to my Zepto cart", "7 Up", 1), ("add 1 litre milk to my Zepto cart", "1 litre milk", 1), ("add Head and Shoulders to my Zepto cart", "Head and Shoulders", 1),
        // Paying comes after the cart anyway, so these words are no part of the thing.
        ("add a Monster can to my Zepto cart and proceed to pay", "Monster can", 1), ("add a Monster can into my Zepto cart, and I will pay", "Monster can", 1), ("order a Monster can on Zepto and take me to the payment screen", "Monster can", 1),
        ("order me two cans of Monster from Zepto and I'll pay", "Monster", 2), ("add milk to my Zepto cart then go to checkout", "milk", 1), ("add milk to my Zepto cart and order it", "milk", 1), ("open Zepto, add a Monster can to the cart and go to pay", "Monster can", 1),
        // Looking for it is only the way there.
        ("search for Monster on Zepto and add it to my cart", "Monster", 1), ("open Zepto and search for Monster and add it to cart", "Monster", 1), ("find Monster in Zepto and buy it", "Monster", 1), ("search Zepto for milk and add it to the cart and proceed to pay", "milk", 1),
        ("I want to order a Monster can from Zepto", "Monster can", 1), ("I want a Monster can from Zepto", "Monster can", 1), ("open Zepto and add a Monster can", "Monster can", 1), ("add a Monster can to cart on Zepto", "Monster can", 1), ("add milk from Zepto to my cart", "milk", 1),
    ]
    for (said, what, count) in tests { #expect(read(said) == .buy(what, count: count), "\(said)") }
    for said in ["search Zepto for oat milk", "find oat milk on Zepto", "open Zepto and search for oat milk"] { #expect(read(said) == .find(.zepto, "oat milk"), "\(said)") }
    #expect(read("add milk, two packs of eggs and bread to my Zepto cart") == .several([.buy("milk", count: 1), .buy("eggs", count: 2), .buy("bread", count: 1)]))
    #expect(read("add milk and bread to my Zepto cart and pay") == .several([.buy("milk", count: 1), .buy("bread", count: 1)]))
    #expect(read("set a timer for 5 minutes and add milk to my Zepto cart and pay") == .several([.timer(seconds: 300), .buy("milk", count: 1)]))
    #expect(read("add milk to my Zepto cart and set a timer for 5 minutes") == .several([.buy("milk", count: 1), .timer(seconds: 300)]))
    for said in ["What's in my Zepto cart?", "show me my Zepto cart", "what do I have in my cart on Zepto", "hey Friday, what is in my zapto cut?"] { #expect(read(said) == .basket(.show), "\(said)") }
    for said in ["empty my Zepto cart", "clear the cart on Zepto", "remove everything from my Zepto cart", "take everything out of my Zepto cart"] { #expect(read(said) == .basket(.empty), "\(said)") }
    for said in ["remove milk from my Zepto cart", "take the milk out of my Zepto cart", "delete the milk from my cart on Zepto"] { #expect(read(said) == .basket(.remove("milk")), "\(said)") }
    for said in ["pay for my Zepto cart", "check out on Zepto", "go to pay on Zepto", "proceed to pay for my Zepto cart", "place my Zepto order", "pay for my Zepto order", "take me to the payment screen in Zepto", "order everything in my Zepto cart", "open Zepto and go to the checkout", "checkout my Zepto cart"] { #expect(read(said) == .basket(.pay), "\(said)") }
    #expect(read("open Zepto") == .open(PhoneApp(name: "Zepto", link: "https://www.zepto.com/")))
    #expect(Order.Finder.zepto.link("Monster & co") == "https://www.zepto.com/search?query=Monster%20%26%20co")
    // Not an order, or not for Zepto.
    for said in ["how do I add milk to my Zepto cart", "don't add milk to my Zepto cart", "don't empty my Zepto cart", "remove it from my Zepto cart", "is Zepto open now?", "add it to my Zepto cart", "add milk to my cart", "get my refund from Zepto", "I want a refund from Zepto", "I need help on Zepto", "pay my electricity bill", "how do I pay on Zepto"] { #expect(read(said) == .ask(said), "\(said)") }
    switch read("add milk to my list and eggs to my Zepto cart") {
    case .find, .buy: Issue.record("the list was meant too")
    default: break
    }
    // With Zepto connected its name isn't needed for the cart. Right after it was there, not at all.
    for (said, order) in [("add milk to my cart", Order.buy("milk", count: 1)), ("what's in the cart?", .basket(.show)), ("Go to pay", .basket(.pay)), ("proceed to checkout", .basket(.pay)), ("search for milk and add it to my cart", nil)] as [(String, Order?)] { #expect(Order.atZepto(said, isJust: false) == order, "\(said)") }
    #expect(Order.atZepto("add two packets of milk too", isJust: true) == .buy("milk", count: 2) && Order.atZepto("add milk", isJust: false) == nil && Order.atZepto("order bread and eggs", isJust: true) == .several([.buy("bread", count: 1), .buy("eggs", count: 1)]))
    for said in ["add milk to my Amazon cart", "get me a cab", "add milk to my shopping list", "add a reminder to call Mum", "add 2 and 3", "why is the sky blue", "pay my electricity bill", "buy it"] { #expect(Order.atZepto(said, isJust: true) == nil, "\(said)") }
    #expect(read("add milk to my shopping list") == .remind("Milk", nil) && read("remind me to order milk from Zepto") == .remind("Order milk from Zepto", nil))
}

@Test func afterAnAppItMeansThatApp() {
    let zepto = [("search for lassi", "search Zepto for lassi"), ("Now search for Amul lassi there.", "search Zepto for Amul lassi"), ("find me oat milk", "search Zepto for oat milk"), ("add lassi", "add lassi to my Zepto cart"), ("add two packets of milk to my cart", "add two packets of milk to my Zepto cart"), ("order a Monster Pipeline Punch", "add a Monster Pipeline Punch to my Zepto cart"), ("get me bread", "add bread to my Zepto cart")]
    for (said, whole) in zepto { #expect(Order.said(said, in: .zepto) == whole, "\(said)") }
    #expect(Order.said("play Arijit Singh", in: .spotify) == "search Spotify for Arijit Singh" && Order.said("search for biryani recipe", in: .youTube) == "search YouTube for biryani recipe")
    // Clear by themselves, or about nothing it could look for.
    for said in ["search the web for lassi", "search for lassi on Amazon", "search for cafes near me", "find my phone", "find out why the sky is blue", "add it", "what is lassi", "open WhatsApp", "add milk to my shopping list", "add a reminder for tomorrow", "show me my reminders"] { #expect(Order.said(said, in: .zepto) == nil, "\(said)") }
    #expect(Order.said("add lassi", in: .youTube) == nil && Order.said("search for lassi", in: .web) == nil)
}

/// What the ears make of a sentence for Zepto. None of these may need an AI.
@Test func aSentenceForZeptoNeedNotBePerfect() {
    let punch = "monster pipeline Punch"
    for said in [
        "Open Zepto search monster pipeline Punch and add that to my car", "open Zepto and search for monster pipeline Punch and add it to my cart", "Zepto monster pipeline Punch add to cart", "open zepto monster pipeline Punch add that my card",
        "can you add monster pipeline Punch on Zepto please", "I need monster pipeline Punch Zepto", "Open Zepto search monster pipeline Punch add it to my cart and go to pay", "add a monster pipeline Punch in Zepto to my car",
    ] { #expect(Order.read(said) == .buy(punch, count: 1), "\(said): \(Order.read(said))") }
    #expect(Order.read("Zepto search monster pipeline Punch") == .find(.zepto, punch))
    #expect(Order.atZepto("add milk to my car", isJust: false) == .buy("milk", count: 1))
    // About Zepto, or for somebody else.
    for said in ["where is my Zepto order", "is Zepto open now, I need milk", "track my zepto order", "why does Zepto need my address", "tell Mum to order milk on Zepto", "cancel my order on Zepto", "get help from Zepto", "add it on Zepto"] {
        switch Order.read(said) { case .buy, .find(.zepto, _): Issue.record("\(said): \(Order.read(said))"); default: break }
    }
}

/// "At ten past five" was ten in the evening.
@Test func clockTimesInWords() {
    let tests: [(String, Order)] = [
        ("remind me at ten past five to leave", .remind("Leave", day(30, 17, 10))), ("remind me at 20 to 6 to leave", .remind("Leave", day(30, 17, 40))), ("remind me to leave at twenty past six", .remind("Leave", day(30, 18, 20))), ("remind me to leave at twenty five to seven", .remind("Leave", day(30, 18, 35))),
        ("remind me to leave at five thirty", .remind("Leave", day(30, 17, 30))), ("remind me to leave at 5 30", .remind("Leave", day(30, 17, 30))), ("remind me to leave at 5.30", .remind("Leave", day(30, 17, 30))), ("remind me to leave at 17.30", .remind("Leave", day(30, 17, 30))),
        ("remind me to leave at a quarter to nine", .remind("Leave", day(30, 20, 45))), ("remind me to leave at half past five", .remind("Leave", day(30, 17, 30))), ("wake me up at six thirty", .alarm(day(31, 6, 30))), ("wake me up at ten to seven", .alarm(day(31, 6, 50))),
        ("remind me to leave at six thirty pm", .remind("Leave", day(30, 18, 30))), ("wake me up at quarter past six am", .alarm(day(31, 6, 15))),
        ("remind me to leave at five past six", .remind("Leave", day(30, 18, 5))), ("wake me up at five past seven", .alarm(day(31, 7, 5))), ("remind me to leave at five to six", .remind("Leave", day(30, 17, 55))),
        // Numbers of something else.
        ("remind me at 6 to give half to 5 kids", .remind("Give half to 5 kids", day(30, 18))),
        ("remind me at 5 to pay 20 people", .remind("Pay 20 people", day(30, 17))), ("remind me at 5 to 6 people", .remind("6 people", day(30, 17))), ("remind me at ten to call Mum", .remind("Call Mum", day(30, 22))), ("remind me at 5 30 minutes of yoga", .remind("30 minutes of yoga", day(30, 17))),
    ]
    for (said, order) in tests { #expect(read(said) == order, "\(said)") }
}

/// "1.5 minutes" was 5 minutes, and "in 2 hours and 15 minutes" came 15 minutes early.
@Test func lengthsWithPartsAndHalves() {
    let tests: [(String, Order)] = [
        ("set a timer for 1.5 minutes", .timer(seconds: 90)), ("set a 1.5 hour timer", .timer(seconds: 5400)), ("set a timer for two and a half minutes", .timer(seconds: 150)), ("set a half hour timer", .timer(seconds: 1800)),
        ("set a timer for half a minute", .timer(seconds: 30)), ("set a timer for a quarter of an hour", .timer(seconds: 900)), ("set a timer for three quarters of an hour", .timer(seconds: 2700)), ("set a timer for one hour and half an hour", .timer(seconds: 5400)),
        ("set a timer for an hour and a half", .timer(seconds: 5400)), ("set a timer for 2 minutes 30 seconds", .timer(seconds: 150)),
        ("remind me in 2 hours and 15 minutes to leave", .remind("Leave", day(30, 12, 15))), ("remind me to leave in one hour and a half", .remind("Leave", day(30, 11, 30))), ("remind me to leave in two and a half hours", .remind("Leave", day(30, 12, 30))),
        ("remind me to leave in 1.5 hours", .remind("Leave", day(30, 11, 30))), ("remind me in a quarter of an hour to leave", .remind("Leave", day(30, 10, 15))), ("wake me up in 2 and a half hours", .alarm(day(30, 12, 30))),
        ("schedule a meeting with Sam tomorrow at 3 for an hour and a half", .event("Meeting with Sam", day(31, 15), minutes: 90)), ("schedule a meeting with Sam tomorrow at 3 for 1 hour and 15 minutes", .event("Meeting with Sam", day(31, 15), minutes: 75)),
        ("schedule a meeting with Sam tomorrow at 3 for just 15 minutes", .event("Meeting with Sam", day(31, 15), minutes: 15)), ("schedule a meeting with Sam tomorrow at 3 for at least an hour and a half", .event("Meeting with Sam", day(31, 15), minutes: 90)),
        ("set a three quarter hour timer", .timer(seconds: 2700)), ("set a timer for three-quarters of an hour", .timer(seconds: 2700)),
        // The first "in" is when. The other one belongs to what you want to do.
        ("remind me in a week to check in 2 hours before the flight", .remind("Check in 2 hours before the flight", day(6, 9, month: 1, year: 2027))), ("remind me in 2 hours to book a room in 3 days", .remind("Book a room in 3 days", day(30, 12))),
    ]
    for (said, order) in tests { #expect(read(said) == order, "\(said)") }
}

/// "An alarm for 6 in the morning" rang at 9, and "tomorrow at 8 at night" was 8 in the morning.
@Test func theTimeOfDayAfterTheHour() {
    let tests: [(String, Order)] = [
        ("set an alarm for 6 in the morning", .alarm(day(31, 6))), ("set an alarm for six in the morning", .alarm(day(31, 6))), ("set an alarm for 5 in the evening", .alarm(day(30, 17))), ("wake me up at 5 in the morning", .alarm(day(31, 5))),
        ("remind me tomorrow at 8 at night to pack", .remind("Pack", day(31, 20))), ("remind me at 8 at night to pack", .remind("Pack", day(30, 20))), ("remind me at 9:30 at night to pack", .remind("Pack", day(30, 21, 30))), ("remind me at 2 at night to pack", .remind("Pack", day(31, 2))),
        ("remind me tomorrow at 8 in the evening to pack", .remind("Pack", day(31, 20))), ("remind me in the morning at 8 to pack", .remind("Pack", day(31, 8))), ("remind me at 6 o'clock in the morning to run", .remind("Run", day(31, 6))),
        ("remind me to take 2 in the morning", .remind("Take 2", day(31, 9))),
    ]
    for (said, order) in tests { #expect(read(said) == order, "\(said)") }
}

/// At the end, "Friday" is the day after "on" or "next", and the name after anything else.
@Test func fridayIsADayToo() {
    let friday = day(1, 9, month: 1, year: 2027)
    for end in ["on Friday", "on Friday.", "next Friday", "this Friday", "by Friday", "on friday please"] { #expect(read("remind me to water the plants \(end)") == .remind("Water the plants", friday), "\(end)") }
    #expect(read("move dentist to Friday") == .move("dentist", friday, hasTime: false) && read("move the dentist until Friday") == .move("dentist", friday, hasTime: false))
    #expect(read("schedule lunch with Sam at 1 on Friday") == .event("Lunch with Sam", day(1, 13, month: 1, year: 2027), minutes: 60) && read("wake me up at 6 am on Friday") == .alarm(day(1, 6, month: 1, year: 2027)))
    for said in ["what's the time, Friday", "what's the time Friday?", "what time is it Friday"] { #expect(read(said) == .clock(isDate: false), "\(said)") }
    #expect(read("remind me to buy milk, Friday") == .remind("Buy milk", nil) && read("open WhatsApp, Friday") == .open(PhoneApp.named("WhatsApp")!) && read("turn the torch on Friday") == .light(true))
}

/// "Tonight at 12" was noon, and "tonight at midnight" was the midnight before.
@Test func afterMidnightIsStillTonight() {
    let tests: [(String, Order)] = [
        ("remind me tonight at midnight to pack", .remind("Pack", day(31, 0))), ("remind me tonight at 12 to pack", .remind("Pack", day(31, 0))), ("remind me tonight at 12:30 to pack", .remind("Pack", day(31, 0, 30))), ("remind me tonight at 1 to pack", .remind("Pack", day(31, 1))),
        ("remind me tonight at 2 am to pack", .remind("Pack", day(31, 2))), ("remind me tomorrow night at 12 to pack", .remind("Pack", day(1, 0, month: 1, year: 2027))),
        ("remind me tonight at 9 to pack", .remind("Pack", day(30, 21))), ("remind me this evening at 6 to pack", .remind("Pack", day(30, 18))), ("remind me at midnight to pack", .remind("Pack", day(31, 0))),
    ]
    for (said, order) in tests { #expect(read(said) == order, "\(said)") }
    // After midnight "tonight" is this same night.
    #expect(Order.read("remind me tonight at 2 to pack", now: day(31, 0, 30), calendar: calendar) == .remind("Pack", day(31, 2)))
}

/// An alarm on another day must not ring tomorrow.
@Test func anAlarmKeepsItsDay() {
    let tests: [(String, Date)] = [
        ("wake me up on Monday at 7", day(4, 7, month: 1, year: 2027)), ("wake me up at 7 on Monday", day(4, 7, month: 1, year: 2027)), ("set an alarm for Saturday at 6:30", day(2, 6, 30, month: 1, year: 2027)),
        ("wake me up at 6 the day after tomorrow", day(1, 6, month: 1, year: 2027)), ("wake me up at 6 on 5 January", day(5, 6, month: 1, year: 2027)), ("wake me up in 3 days at 7", day(2, 7, month: 1, year: 2027)),
        ("wake me up in the morning at 7", day(31, 7)), ("wake me up tomorrow morning at 7", day(31, 7)), ("wake me up today at 11", day(30, 11)),
        ("set an alarm at 11 in the morning", day(30, 11)), ("wake me up this morning at 11", day(30, 11)), ("wake me up on Monday morning at 7", day(4, 7, month: 1, year: 2027)), ("wake me up on Wednesday at 7", day(6, 7, month: 1, year: 2027)),
    ]
    for (said, date) in tests { #expect(read(said) == .alarm(date), "\(said)") }
    // Monday, 1 in the morning: that Monday has only begun.
    for (said, date) in [("wake me up on Monday at 7", day(4, 7, month: 1, year: 2027)), ("wake me up next Monday at 7", day(11, 7, month: 1, year: 2027)), ("wake me up on Tuesday at 7", day(5, 7, month: 1, year: 2027))] {
        #expect(Order.read(said, now: day(4, 1, month: 1, year: 2027), calendar: calendar) == .alarm(date), "\(said)")
    }
}

/// "At 3 to prepare for tonight" was 3 in the night.
@Test func tonightCountsOnlyBesideTheTime() {
    let tests: [(String, Order)] = [
        ("remind me at 3 to prepare for tonight", .remind("Prepare for tonight", day(30, 15))), ("remind me at 3 to cook for 2 tonight", .remind("Cook for 2", day(30, 15))),
        ("remind me at 12 tonight to pack", .remind("Pack", day(31, 0))), ("remind me tonight at half past 12 to pack", .remind("Pack", day(31, 0, 30))), ("remind me at half past 12 tonight to pack", .remind("Pack", day(31, 0, 30))),
        ("remind me at 2 am tonight to pack", .remind("Pack", day(31, 2))), ("remind me at 8 tonight to pack", .remind("Pack", day(30, 20))), ("remind me on Friday night at 12 to pack", .remind("Pack", day(2, 0, month: 1, year: 2027))),
        ("remind me tonight to pack at 12", .remind("Pack", day(31, 0))), ("remind me to pack at 12, tonight", .remind("Pack", day(31, 0))), ("remind me tonight to take my pill at 1", .remind("Take my pill", day(31, 1))), ("remind me tonight to take my pill at 2 am", .remind("Take my pill", day(31, 2))),
        ("remind me tomorrow night to pack at 12", .remind("Pack", day(1, 0, month: 1, year: 2027))), ("set an alarm for 12 o'clock tonight", .alarm(day(31, 0))), ("set an alarm for two am tonight", .alarm(day(31, 2))), ("remind me tonight to call Mum at 9", .remind("Call Mum", day(30, 21))),
        // The same midnight, in other words.
        ("remind me tomorrow night at 12 to pack", .remind("Pack", day(1, 0, month: 1, year: 2027))), ("remind me tomorrow at 12 at night to pack", .remind("Pack", day(1, 0, month: 1, year: 2027))), ("remind me tomorrow at 9 at night to pack", .remind("Pack", day(31, 21))),
    ]
    for (said, order) in tests { #expect(read(said) == order, "\(said)") }
    // Half past midnight: this 12 is over, the next one is meant.
    #expect(Order.read("remind me tonight at 12 to pack", now: day(31, 0, 30), calendar: calendar) == .remind("Pack", day(1, 0, month: 1, year: 2027)))
    #expect(Order.read("remind me at 2 at night to pack", now: day(31, 1), calendar: calendar) == .remind("Pack", day(31, 2)))
}

/// "Two and half hours" was 30 minutes, and "hand in a second copy" was due in one second.
@Test func halvesWithoutAnAAndASecondCopy() {
    let tests: [(String, Order)] = [
        ("set a timer for two and half hours", .timer(seconds: 9000)), ("set a timer for one and three quarter hours", .timer(seconds: 6300)), ("set a timer for two and three quarters hours", .timer(seconds: 9900)), ("set a timer for 2 and a quarter hours", .timer(seconds: 8100)),
        ("set a timer for one hour and half an hour", .timer(seconds: 5400)),
        ("remind me tomorrow at 9 to hand in a second copy", .remind("Hand in a second copy", day(31, 9))), ("remind me in a second to look", .remind("Look", now.addingTimeInterval(1))), ("remind me in 30 seconds to look", .remind("Look", now.addingTimeInterval(30))),
    ]
    for (said, order) in tests { #expect(read(said) == order, "\(said)") }
}

/// "18:30 in the evening" was 9 in the morning.
@Test func aTimeOfDayAfterTwentyFourHours() {
    let tests: [(String, Order)] = [
        ("remind me tomorrow at 18:30 in the evening to pack", .remind("Pack", day(31, 18, 30))), ("remind me tomorrow at 15 in the afternoon to pack", .remind("Pack", day(31, 15))), ("wake me up at 22:15 at night", .alarm(day(30, 22, 15))),
    ]
    for (said, order) in tests { #expect(read(said) == order, "\(said)") }
}

/// "On Monday at 7 am", said on a Monday at 1, rang a week late.
@Test func anAlarmWithAmKeepsItsDayToo() {
    for (said, date) in [("wake me up on Monday at 7 am", day(4, 7, month: 1, year: 2027)), ("wake me up on Monday at 7 in the morning", day(4, 7, month: 1, year: 2027)), ("wake me up next Monday at 7 am", day(11, 7, month: 1, year: 2027)), ("wake me up at 7 am", day(4, 7, month: 1, year: 2027)), ("wake me up at 7 am tomorrow", day(5, 7, month: 1, year: 2027)), ("wake me up on Monday at 7 pm", day(11, 19, month: 1, year: 2027))] {
        #expect(Order.read(said, now: day(4, 1, month: 1, year: 2027), calendar: calendar) == .alarm(date), "\(said)")
    }
}

/// "Turn the wifi on Friday" is said to Friday. A reminder about the battery keeps its day.
@Test func aSwitchIsTurnedOnByFriday() {
    for (said, page) in [("turn the wifi on Friday", Order.SettingsPage.wifi), ("switch my Bluetooth on, Friday", .bluetooth), ("turn airplane mode on Friday", .mobile), ("put do not disturb on Friday", .focus)] { #expect(read(said) == .settings(page), "\(said)") }
    for said in ["put a reminder to change the battery on Friday", "put a meeting about the wifi on Friday"] { if case .settings = read(said) { Issue.record("\(said) opens the settings") } }
    #expect(read("remind me to change the battery on Friday") == .remind("Change the battery", day(1, 9, month: 1, year: 2027)))
}

/// A lost space, or another word for it. Both still ran, and the AI said they were off.
@Test func aTimerIsCancelledInOtherWordsToo() {
    for said in ["cancelthe timer", "kill the timer", "get rid of the timer"] { #expect(read(said) == read("cancel the timer"), "\(said)") }
    #expect(read("cancel the timer") != .ask("cancel the timer"))
}

/// No reminder is for a time that is over.
@Test func aReminderIsNeverInThePast() {
    func at(_ said: String, _ now: Date) -> Order { Order.read(said, now: now, calendar: calendar) }
    #expect(at("remind me at 1:30 am to prepare for tonight", day(30, 1, 57)) == .remind("Prepare for tonight", day(31, 1, 30)))
    #expect(at("remind me at 3 to prepare for tonight", day(30, 16)) == .remind("Prepare for tonight", day(31, 15)))
    #expect(at("remind me today at 7 am to run", now) == .remind("Run", day(31, 7)) && at("remind me today at 11 am to run", now) == .remind("Run", day(30, 11)))
    #expect(at("remind me about the party tonight at 8", now) == .remind("The party", day(30, 20)))
    // What was before may still go into the calendar.
    #expect(at("add lunch today at 9 am to my calendar", now) == .event("Lunch", day(30, 9), minutes: 60))
}
