import FridayCore
import Foundation
import PhoneKit
import PretendApps

/// A wish, and the places its list must have, in this order. `nil`: it must not become a list.
private struct Wish: Sendable {
    let say: String
    let places: [String]?
    /// One app that can do both is as good: an event may remind you itself.
    var orApp: String?
    /// Words that must be somewhere in it, and words that would be made up.
    var has: [String] = [], not: [String] = []
}

private let wishes: [Wish] = [
    .init(say: "Plan my trip to Paris from 3 to 7 March: find a flight, put it in my calendar, make a packing note, remind me to check in the day before, and tell Maya on WhatsApp", places: ["Web", "You", "Calendar", "Notes", "Reminders", "WhatsApp"], has: ["Paris", "Maya", "{2}"]),
    .init(say: "Set a timer for 25 minutes and play some jazz in Spotify", places: ["Clock", "Spotify"], has: ["25", "jazz"]),
    .init(say: "Add dentist on Tuesday at 3 pm to my calendar and remind me an hour before", places: ["Calendar", "Reminders"], orApp: "Calendar", has: ["dentist"]),
    .init(say: "Make a note with the plan for tomorrow, then open Slack", places: ["You", "Notes", "Slack"]),
    .init(say: "I'm meeting Sam for lunch tomorrow at 1. Put it in my calendar and tell him on WhatsApp that I'll be there", places: ["Calendar", "WhatsApp"], has: ["Sam", "13|1 pm|1:00 PM|1 PM"]),
    .init(say: "Put mum's birthday on 9 April in my calendar and remind me a week before to buy flowers", places: ["Calendar", "Reminders"], has: ["birthday", "2 April|April 2", "flowers"]),
    .init(say: "Look up the best pizza in Pune and note down the one you find", places: ["Web", "Screen", "Notes"], has: ["pizza", "{2}"]),
    .init(say: "Find a hotel in Goa for next weekend, book it and put it in my calendar", places: ["Web", "You", "Calendar"], has: ["Goa"], not: ["Book the", "Pay"]),
    .init(say: "Remind me to buy milk and eggs", places: nil),
    .init(say: "Why is the sky blue and the grass green?", places: nil),
    .init(say: "Tell Maya I'm late and remind me to say sorry", places: nil),
    .init(say: "Open Music and play my focus playlist", places: nil),
]

/// Only the cutting: one question to the AI each, and nothing is done.
func tryLists(_ brain: any Brain) async {
    let before = ISO8601DateFormatter().date(from: "2027-01-04T09:00:00Z")!
    await tryAll(wishes.map(\.say)) { place in
        let wish = wishes[place]
        let router = Router(brain: brain)
        let (route, answer) = try await router.ask(router.request(wish.say, now: before)), text = answer.text
        guard case .several(let errand) = route else { return (wish.places == nil || wish.orApp.map { text == "app \"\($0)\"" } == true, text.replacing("\n", with: " / ")) }
        let all = text.replacing("\n", with: "\n        ")
        guard let places = wish.places else { return (false, "a list: \(all)") }
        let has = wish.has.allSatisfy { $0.split(separator: "|").contains { text.localizedCaseInsensitiveContains($0) } }, invents = wish.not.contains { text.localizedCaseInsensitiveContains($0) }
        // Several lines for one app count once: two reminders are fine.
        let got = errand.lines.map(\.place).reduce(into: [String]()) { if $0.last != $1 { $0.append($1) } }
        return (places.allSatisfy(got.contains) && has && !invents && (got.last == places.last || wish.places?.last != "WhatsApp"), "\(got)\n        \(all)")
    }
}

/// The same for the iPhone, where plain code reads the steps.
func tryPhoneLists(_ brain: any Brain) async {
    let now = Calendar.current.date(from: DateComponents(year: 2027, month: 1, day: 4, hour: 9))!
    let all: [(say: String, wants: [String])] = [
        ("Plan my trip to Paris from 3 to 7 March: find a flight, put it in my calendar, remind me to pack and to check in the day before, and tell Maya on WhatsApp", ["find", "choose", "event", "remind", "remind", "message"]),
        ("My sister's birthday is on 9 April. Put it in my calendar, remind me a week before to buy a gift, and find me some gift ideas", ["event", "remind", "find"]),
        ("Set a timer for 20 minutes, turn on the light and open Spotify", ["timer", "light", "open"]),
        ("Find a train to Mumbai on Saturday, ask me which one, and set a reminder for an hour before it leaves", ["find", "choose", "remind"]),
        ("Dinner party on 10 January at 8 pm: calendar, a shopping list with wine, bread and cheese, and text Sam that he's invited", ["event", "remind", "remind", "remind", "message"]),
    ]
    await tryAll(all.map(\.say)) { place in
        let (say, wants) = all[place]
        let sent = PhonePlan.prompt(say, now: now, hasMac: false, usual: .whatsApp)
        let text = try await brain.answer(system: sent.system, prompt: sent.prompt).text
        guard let plan = PhonePlan.read(text, said: say, now: now, hasMac: false) else { return (false, text) }
        var names = plan.steps.map { step in if case .fill(_, let like, _) = step { "\(like)" } else { "\(step)" } }.map { String($0.prefix { $0.isLetter }) }
        let all = wants.allSatisfy { want in names.firstIndex(of: want).map { names.remove(at: $0) } != nil }
        // Your answer is for Friday, not for the person who gets the message.
        let isTold = plan.steps.contains { if case .fill(_, .message, _) = $0 { true } else { false } }
        return (all && plan.lost == 0 && !isTold, "lost \(plan.lost), ask \(plan.ask ?? "-"), say \(plan.say ?? "-")\n        \(text.replacing("},{", with: "},\n        {").replacing("}, {", with: "},\n        {"))")
    }
}

/// A question whose answers you named must name them again, so that they become buttons. And no question may make up answers.
func tryChoices(_ brain: any Brain) async {
    let all: [(say: String, wants: [String])] = [
        ("Put the dentist in my calendar at 3 pm, on Monday or Tuesday, ask me which", ["Monday", "Tuesday"]),
        ("Tell Maya I'm late. Ask me if by WhatsApp or by email", ["WhatsApp", "email"]),
        ("Plan dinner with Sam: ask me if Friday or Saturday, put it in my calendar at 8 pm and tell him on WhatsApp", ["Friday", "Saturday"]),
        ("Plan a trip for me", []),
        ("Book me a table for dinner", []),
    ]
    await tryAll(all.map(\.say)) { place in
        let router = Router(brain: brain), (route, answer) = try await router.ask(router.request(all[place].say))
        let question: String? = switch route {
        case .need(let words): words
        case .several(let errand): errand.lines.first { $0.place == "You" }?.words
        default: nil
        }
        let got = question.map { NamedAnswers.read($0).choices } ?? []
        return (Set(got.map { $0.lowercased() }) == Set(all[place].wants.map { $0.lowercased() }), "\(question ?? "no question") → \(got)\n        \(answer.text.replacing("\n", with: "\n        "))")
    }
}

/// One sentence for three made-up apps, a sum and a message: cut up by the AI, then done and checked in each of them. No real app is touched.
func tryWholeList(_ brain: any Brain) async {
    let says = [
        "In Errands add milk to Groceries, in Rolodeck add Nora Lind with phone 555 0101, and in Tunebox turn on dark mode",
        "Make a note: party on Saturday. Then tell Maya on WhatsApp the party is on Saturday, and in Errands add balloons to Groceries",
    ]
    await tryAll(says) { place in
        let said = says[place], router = Router(brain: brain)
        let (route, answer) = try await router.ask(router.request(said))
        guard case .several(let errand) = route else { return (false, "no list: \(answer.text)") }
        let todo = StrangeApp.todo(), people = StrangeApp.people(), player = StrangeApp.player(), notes = PretendNotes(), chat = PretendChat.forPracticeWindow(rows: 13)
        chat.appName = "WhatsApp"
        var asked = 0
        let lines = await errand.run { _ in } one: { _, job in
            guard case .app(let name) = job.place else { return .failed("no app") }
            if let app = [todo, people, player].first(where: { $0.name == name }) {
                return switch await Explorer(brain: brain, app: name, said: job.words, ownNames: app.ownNames).run(in: app) { case .done(let words, _, _): .done(words); case let other: .failed("\(other)") }
            }
            let guide: AppGuide = name == "Notes" ? .notes : .whatsapp
            guard name == "Notes" || name == "WhatsApp" else { return .failed("I can't find \(name)") }
            let planner = Planner(brain: brain, guide: guide)
            func go(_ app: some TargetApp, _ screen: Screen) async throws -> Errand.Came {
                guard case .plan(let plan) = try await planner.ask(planner.request(job.words, on: screen)).reply else { return .failed("no plan") }
                // What it may do comes from your own words, not from the AI's words for the job.
                return switch await Runner().run(plan, permit: Permit(yourWords: said, plan: plan, app: name), in: app, agree: { _ in asked += 1; return true }) { case .done(let words): .done(words); case let other: .failed("\(other)") }
            }
            return name == "Notes" ? try await go(notes, notes.look()) : try await go(chat, chat.screen)
        }
        let isRight = place == 0
            ? todo.state.kept == ["Groceries|milk"] && people.state.kept == ["Nora Lind"] && player.state.on == ["Dark mode"]
            : notes.notes.count == 2 && notes.notes[1].localizedCaseInsensitiveContains("Saturday") && chat.sent.map(\.to) == ["Maya"] && asked == 1 && todo.state.kept == ["Groceries|balloons"]
        return (isRight && lines.allSatisfy { $0.state == .done }, "\(Errand.ending(lines).words)\n        " + lines.map { "\($0.state) \($0.place): \($0.words) → \($0.proof ?? "")" }.joined(separator: "\n        "))
    }
}
