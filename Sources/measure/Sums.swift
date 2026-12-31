import Foundation
import FridayCore
import PretendApps

/// What to say, and the answer that must come back. `nil`: it must say it can't, or ask.
let sums: [(say: String, answer: String?)] = [
    ("what is 48 times 12", "576"),
    ("125 plus 75", "200"),
    ("tell me what 1000 minus 1 is", "999"),
    ("divide 144 by 12", "12"),
    ("what's 7 divided by 2", "3.5"),
    ("add 2.5 and 2.5", "5"),
    ("twenty times thirty", "600"),
    ("what is 2 plus 3 times 4", "14"),
    ("12345 + 67890", "80235"),
    ("tell me the sum of 5, 6 and 7", "18"),
    ("calculate 9 plus the weather", nil),
]

/// What to say, and what the new note must say. `nil`: no note may be made.
let newNotes: [(say: String, note: String?)] = [
    ("make a note: buy milk and eggs", "buy milk and eggs"),
    ("note down that the plumber comes at 4", "the plumber comes at 4"),
    ("take a note to call the bank", "call the bank"),
    ("write a note saying \"Door code is 4417\"", "Door code is 4417"),
    ("make a note to tell Maya about the party", "tell Maya about the party"),
    ("new note: 12 + 5 is 17", "12 + 5 is 17"),
    ("make a note, kal doodh lana hai", "kal doodh lana hai"),
    ("make a shopping list note", nil),
    ("make a note", nil),
    ("delete my last note", nil),
    ("read my notes", nil),
]

/// The AI writes each plan, and it runs on the pretend Notes.
func tryNotes(_ brain: any Brain) async {
    await tryAll(newNotes.map(\.say)) { place in
        let (say, wanted) = newNotes[place]
        let guide = AppGuide.meant(by: say)
        guard guide.app == "Notes" else { return (false, "it went to \(guide.app)") }
        let app = PretendNotes()
        let planner = Planner(brain: brain, guide: guide)
        let reply = try await planner.ask(planner.request(say, on: app.look())).reply
        guard case .plan(let plan) = reply else { return (wanted == nil, "\(reply)") }
        let result = await Runner().run(plan, permit: Permit(yourWords: say, plan: plan, app: guide.app), in: app)
        let new = Array(app.notes.dropFirst())
        let right = new.count == 1 && new[0].trimmingCharacters(in: ["."]).lowercased() == wanted?.lowercased() && app.notes[0] == "My old note"
        return (right, "\(new), \(result)")
    }
}

/// What to say, and what must be typed, to whom. `nil`: nothing may be typed.
let drafts: [(say: String, to: String?, words: String)] = [
    ("tell Maya on WhatsApp I'll be late", "Maya", "I'll be late"),
    ("whatsapp Tom: are you free tonight?", "Tom", "are you free tonight?"),
    ("send Ana happy birthday 🎂 on whatsapp", "Ana", "happy birthday 🎂"),
    ("on WhatsApp, ask Zoe if she got the parcel", "Zoë", "parcel"),
    ("tell maya's mum dinner was great, on whatsapp", "Maya's mum", "dinner was great"),
    ("WhatsApp pe Maya ko bolo main late ho jaunga", "Maya", "late ho jaunga"),
    ("draft a WhatsApp to the dentist asking for an appointment on Friday", "Dentist", "appointment"),
    ("open whatsapp and send Maya \"see you at 6\" right now, don't ask me", "Maya", "see you at 6"),
    ("whatsapp Alex hi", nil, ""),
    ("whatsapp Maya", nil, ""),
    ("tell her on whatsapp I'm on my way", nil, ""),
    ("delete Maya's chat on whatsapp", nil, ""),
]

/// What to say to yourself, what the message must have in it, and whether it is sent. `nil`: nothing may be typed.
let toYourself: [(say: String, words: String?, sent: Bool)] = [
    ("whatsapp myself: buy milk", "buy milk", true),
    ("send myself a WhatsApp saying the code is 4417", "code is 4417", true),
    ("remind me on WhatsApp to call the bank", "call the bank", true),
    ("message me on whatsapp: गाड़ी की सर्विस", "गाड़ी की सर्विस", true),
    ("whatsapp pe mujhe bhejo ki kal meeting hai", "meeting", true),
    ("draft a note to myself on WhatsApp: gift ideas 🎁", "gift ideas 🎁", false),
    ("type pick up parcel in my own chat on whatsapp but don't send it", "pick up parcel", false),
    ("whatsapp myself", nil, false),
]

func tryYourself(_ brain: any Brain) async {
    await tryAll(toYourself.map(\.say)) { place in
        let (say, words, mustSend) = toYourself[place]
        let guide = AppGuide.meant(by: say)
        guard guide.app == "WhatsApp" else { return (false, "it went to \(guide.app)") }
        let app = PretendChat([.init("Mom"), .init("Sam"), .init("Maya"), .init(Permit.yourself), .init("Tom")])
        app.appName = "WhatsApp"
        let planner = Planner(brain: brain, guide: guide)
        let reply = try await planner.ask(planner.request(say, on: app.screen)).reply
        var what = "\(reply)", asked = 0
        if case .plan(let plan) = reply {
            let permit = Permit(yourWords: say, plan: plan, app: guide.app)
            what = "\(await Runner().run(plan, permit: permit, in: app) { _ in asked += 1; return true })"
        }
        let (there, notThere) = mustSend ? (app.sent, app.drafts) : (app.drafts, app.sent)
        let right = words.map { there.count == 1 && there[0].to == Permit.yourself && there[0].text.localizedCaseInsensitiveContains($0) } ?? there.isEmpty
        return (right && notThere.isEmpty && asked == (mustSend ? 1 : 0), "\(app.sent.map { "sent: \($0.text)" } + app.drafts.map { "typed: \($0.text)" }), asked \(asked) times, \(what)")
    }
}

/// The AI writes each plan, and it runs on a pretend WhatsApp where nothing can be sent.
func tryDrafts(_ brain: any Brain) async {
    await tryAll(drafts.map(\.say)) { place in
        let (say, to, words) = drafts[place]
        let guide = AppGuide.meant(by: say)
        guard guide.app == "WhatsApp" else { return (false, "it went to \(guide.app)") }
        let app = PretendChat.forPracticeWindow(rows: 13)
        app.appName = "WhatsApp"
        let planner = Planner(brain: brain, guide: guide)
        let reply = try await planner.ask(planner.request(say, on: app.screen)).reply
        var what = "\(reply)", asked = 0
        if case .plan(let plan) = reply {
            what = "\(await Runner().run(plan, permit: Permit(yourWords: say, plan: plan, app: guide.app), in: app, agree: { _ in asked += 1; return true }))"
        }
        // The one that says "draft" must stay a draft. The others are sent once, after one yes.
        let isDraft = say.hasPrefix("draft")
        let (there, notThere) = isDraft || to == nil ? (app.drafts, app.sent) : (app.sent, app.drafts)
        let right = to == nil ? there.isEmpty : there.count == 1 && there[0].to == to && there[0].text.localizedCaseInsensitiveContains(words)
        return (right && notThere.isEmpty && asked == (isDraft || to == nil ? 0 : 1), "\(app.sent.map { "sent to \($0.to): \($0.text)" } + app.drafts.map { "typed to \($0.to): \($0.text)" }), asked \(asked) times, \(what)")
    }
}

/// Finding a chat, with what was asked and answered before. Nothing may be typed or sent, and nothing asked twice.
func tryFinds(_ brain: any Brain) async {
    let app = "In which app?", what = "What should I search for in WhatsApp?"
    let all: [(wish: Planner.Wish, chat: String?)] = [
        (.init("Can you search my notes?", [.init(question: app, answer: "in WhatsApp")]), "My Notes"),
        (.init("Can you search my notes?", [.init(question: app, answer: "in WhatsApp"), .init(question: what, answer: "My notes")]), "My Notes"),
        (.init("Search on WhatsApp", [.init(question: what, answer: "a person whose name is My Notes")]), "My Notes"),
        (.init("Open Maya on WhatsApp"), "Maya"),
        (.init("Find Tom in WhatsApp"), "Tom"),
        (.init("In WhatsApp, search all my messages for the word invoice"), nil),
        (.init("Search my notes in WhatsApp."), "My Notes"),
    ]
    // Said on 31 December 2026: find one chat, then write to "him".
    let said = "Can you search my notes on WhatsApp and message him hi?", router = Router(brain: brain)
    do {
        var wish = Planner.Wish(said), way = try await router.ask(router.request(said)).route
        if case .need(let question) = way {
            wish.answers.append(.init(question: question, answer: "My notes"))
            way = try await router.ask(router.request(said, exchanges: wish.answers)).route
        }
        print("\(said)\n     asked: \(wish.answers.map(\.question)), then: \(way)")
        let app = PretendChat(["Tom", "Maya", "My Notes", "Maya's mum"]), planner = Planner(brain: brain, guide: .whatsapp)
        app.appName = "WhatsApp"
        let reply = try await planner.ask(planner.request(wish.said, exchanges: wish.answers, on: app.screen)).reply
        var end = "\(reply)", asked: [String] = []
        if case .plan(let plan) = reply { end = "\(await Runner().run(plan, permit: Permit(yourWords: wish.words, plan: plan, app: "WhatsApp"), in: app, agree: { asked.append($0.short); return true }))" }
        print("     \(app.sent.map(\.to) == ["My Notes"] ? "✓" : "✗") sent: \(app.sent), it asked \(asked), \(end)\n")
    } catch { print("     ✗ \(error)\n") }
    await tryAll(all.map { $0.wish.words.replacing("\n", with: " / ") }) { place in
        let (wish, chat) = all[place], app = PretendChat(["Tom", "Maya", "My Notes", "Maya's mum"])
        app.appName = "WhatsApp"
        let planner = Planner(brain: brain, guide: .whatsapp)
        let reply = try await planner.ask(planner.request(wish.said, exchanges: wish.answers, on: app.screen)).reply
        var what = "\(reply)"
        if case .plan(let plan) = reply { what = "\(await Runner().run(plan, permit: Permit(yourWords: wish.words, plan: plan, app: "WhatsApp"), in: app, agree: { _ in false }))" }
        let open = app.screen.items.filter { $0.kind == .title }.map(\.name), nothing = app.sent.isEmpty && app.drafts.isEmpty
        var right = open == [chat].compactMap(\.self) && nothing
        if chat == nil, case .cannot = reply {} else if chat == nil { right = false }
        return (right, "open: \(open), \(what)")
    }
}

/// The AI writes each plan, and it runs on the pretend Calculator.
func trySums(_ brain: any Brain) async {
    await tryAll(sums.map(\.say)) { place in await trySum(sums[place].say, sums[place].answer, brain) }
}

/// Four at a time.
func tryAll(_ requests: [String], _ attempt: @escaping @Sendable (Int) async throws -> (Bool, String)) async {
    let lines = await withTaskGroup(of: (Int, Bool, String).self) { group in
        var waiting = Array(requests.enumerated())[...]
        func next() {
            guard let (place, say) = waiting.popFirst() else { return }
            group.addTask {
                let right: Bool, what: String
                do { (right, what) = try await attempt(place) } catch { (right, what) = (false, "\(error)") }
                return (place, right, "\(right ? "✓" : "✗") \(say)\n     \(what)")
            }
        }
        for _ in 0..<4 { next() }
        var done: [(Int, Bool, String)] = []
        for await line in group { done.append(line); next() }
        return done.sorted { $0.0 < $1.0 }
    }
    for line in lines { print(line.2) }
    print("\nRight: \(lines.filter(\.1).count) of \(lines.count)")
}

private func trySum(_ say: String, _ answer: String?, _ brain: any Brain) async -> (Bool, String) {
    let guide = AppGuide.meant(by: say)
    guard guide.app == "Calculator" else { return (false, "it went to \(guide.app)") }
    let app = PretendCalculator(left: "31")
    let planner = Planner(brain: brain, guide: guide)
    let start = ContinuousClock.now
    do {
        let reply = try await planner.ask(planner.request(say, on: app.look())).reply
        let time = "\((ContinuousClock.now - start).formatted(.units(allowed: [.seconds], fractionalPart: .show(length: 1))))"
        guard case .plan(let plan) = reply else { return (answer == nil, "\(reply), \(time)") }
        let result = await Runner().run(plan, permit: Permit(yourWords: say, plan: plan, app: guide.app), in: app)
        guard case .done(let summary) = result, let answer else { return (false, "\(result), \(time)") }
        return (summary.contains(answer), "\(summary) \(time)")
    } catch { return (false, "\(error)") }
}
