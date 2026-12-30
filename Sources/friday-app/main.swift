// Friday with real hands, in the apps it knows only.
// Start it with ./friday, so that the Mac asks about Friday and not about the Terminal.

import AppKit
import Brains
import FridayCore
import MacHands
import Voice
import Synchronization

setvbuf(stdout, nil, _IOLBF, 0)
let words = Array(CommandLine.arguments.dropFirst())
// Opened like any other app, it is one. With words after it, it is the Terminal program below.
if words.isEmpty { runApp() }
if words.first == "try", words.count > 2 { runApp((Array(words.dropFirst(2)), URL(filePath: words[1]))) }
if words == ["speak"] { await VoiceHelper.serve() }
guard words.count >= 5, let shell = pid_t(words[0]) else {
    print("Start Friday with ./friday")
    exit(2)
}
let practiceApp = URL(filePath: words[1])
let plans = words[2]
let claude = words[3]
let command = words[4]
let rest = Array(words.dropFirst(5))

// Control-C ends the script that started Friday. Friday must end with it.
Thread.detachNewThread {
    while kill(shell, 0) == 0 { usleep(100_000) }
    exit(1)
}

/// An app Friday can work in, and where it is.
struct Place: Sendable {
    let app: AllowedApp
    let url: URL
    var name: String { guide.app }
    let guide: AppGuide

    static let practice = Place(app: .practice, url: practiceApp, guide: .chat)
    static let calculator = Place(app: .calculator, url: URL(filePath: "/System/Applications/Calculator.app"), guide: .calculator)

    static let notes = Place(app: .notes, url: URL(filePath: "/System/Applications/Notes.app"), guide: .notes)

    static let whatsapp = Place(app: .whatsapp, url: URL(filePath: "/Applications/WhatsApp.app"), guide: .whatsapp)

    static func meant(by words: String) -> Place {
        let app = AppGuide.meant(by: words).app
        return [calculator, notes, whatsapp].first { $0.name == app } ?? .practice
    }

    func hands(_ stop: StopSignal) -> AppHands { AppHands(app, at: url, stop: stop) }
}

func isAllowed(ask: Bool = false) -> Bool {
    AXIsProcessTrustedWithOptions(["AXTrustedCheckOptionPrompt": ask] as CFDictionary)
}

func allow() {
    if isAllowed() { return print("Accessibility is on for Friday. Next: ./friday look") }
    _ = isAllowed(ask: true)
    print("Your Mac is asking about Friday. Open System Settings, Privacy & Security, Accessibility, and turn Friday on.")
    print("Waiting for up to 3 minutes...")
    for _ in 0..<180 {
        sleep(1)
        if isAllowed() { return print("\nAccessibility is on for Friday. Next: ./friday look") }
    }
    print("\nIt's still off. Run ./friday allow again when you are ready.")
}

/// Asks in the Terminal. Only "y" or "yes" is a yes. No answer in 30 seconds is a no.
@Sendable func ask(_ question: Question) -> Bool {
    tcflush(STDIN_FILENO, TCIFLUSH)
    print("\n  ? \(question)\n    Click here, then type y for yes. Anything else is no: ", terminator: "")
    fflush(stdout)
    var input = pollfd(fd: STDIN_FILENO, events: Int16(POLLIN), revents: 0)
    let answer = poll(&input, 1, 30_000) > 0 ? readLine()?.lowercased() : nil
    print("")
    return answer == "y" || answer == "yes"
}

/// Everyone in the practice window is made up, so starting it again loses nothing.
func startAgain() async {
    let running = NSRunningApplication.runningApplications(withBundleIdentifier: "dev.friday.practice")
    running.forEach { $0.terminate() }
    for _ in 0..<30 where running.contains(where: { kill($0.processIdentifier, 0) == 0 }) {
        try? await Task.sleep(for: .milliseconds(100))
    }
}

// One watch for the whole command, so that Esc counts between two runs as well.
let signal = StopSignal()
let running = Mutex<Task<RunResult, Never>?>(nil)
let watch = UserWatch(signal, onFirstEsc: { print("  · Esc once. Press it again to stop.") }) {
    running.withLock { $0?.cancel() }
}

/// Runs one plan in a fresh practice window. True if every step was proven.
func run(_ name: String, quiet: Bool = false) async -> Bool {
    let plan: Plan
    do { plan = try Plan(reading: String(contentsOfFile: "\(plans)/\(name).txt", encoding: .utf8)) } catch {
        print("The plan was refused:\n\(error)")
        return false
    }
    await startAgain()
    var permit = Permit(app: "Chat", people: ["Maya"], actions: [.press, .type])
    if name.hasPrefix("send") { permit.actions.insert(.risky(.send)) }
    if case .done = await run(plan, permit: permit, quiet: quiet) { return true }
    return false
}

/// Runs a plan in an app as it is.
func run(_ plan: Plan, permit: Permit, in place: Place = .practice, quiet: Bool = false) async -> RunResult {
    let task = Task.detached { [permit] in
        let hands = place.hands(signal)
        return await Runner().run(plan, permit: permit, in: hands) { question in
            watch.giveMouse()
            defer { watch.takeMouse() }
            let yes = ask(question)
            if yes { hands.approve(question) }
            return yes
        } report: { line, proof in
            if !quiet { print("  ✓ \(line.number). \(line.step)\n       \(proof)") }
        }
    }
    running.withLock { $0 = task }
    // It may have been stopped just before there was anything to cancel.
    if signal.why != nil { task.cancel() }
    let result = await task.value
    switch result {
    case .done(let summary):
        if !quiet { print("\nDone: \(summary)") }
    case .paused: break
    case .refused(let why): print("✗ Refused. The plan never started:\n\(why)")
    case .stopped(let stop):
        if let why = signal.why { print("\n✋ You stopped me: \(why).") }
        print("\n✗ \(stop)")
        if place.name == Place.whatsapp.name, stop.unprovenRisk == .send, signal.why == nil, let about = try? await AppHands.describe(place.app, at: place.url) {
            // Only how the window is built, never words.
            try? about.write(to: lastSent.deletingLastPathComponent().appending(path: "whatsapp-window.txt"), atomically: true, encoding: .utf8)
        }
    }
    return result
}

// MARK: Your own words

/// Where the last request to the AI is kept, so you can read all of it. Only on this Mac.
let lastSent = practiceApp.deletingLastPathComponent().appending(path: "last-sent-to-ai.txt")

/// Which way to reach Claude you chose. If you never said: your key if you saved one, or else your subscription.
func brain() async throws -> any Brain {
    let saved = KeyStore.read()
    guard (UserDefaults.standard.string(forKey: "brain") ?? (saved == nil ? "claude" : "key")) == "key" else { return try await ClaudeCode(at: claude) }
    guard let key = saved else { throw NothingDone("there is no API key saved; run ./friday brain key") }
    return ClaudeAPI(key: key)
}

func chooseBrain() async {
    switch rest.first {
    case "claude": UserDefaults.standard.set("claude", forKey: "brain")
    case "forget":
        KeyStore.forget()
        UserDefaults.standard.set("claude", forKey: "brain")
        print("Your API key is gone from the Keychain.")
    case "key":
        var letters = [CChar](repeating: 0, count: 300)
        // What you paste isn't shown.
        guard readpassphrase("Paste your Claude API key, then press Return. It won't show: ", &letters, letters.count, 0) != nil else { return }
        let key = String(decoding: letters.prefix { $0 != 0 }.map { UInt8(bitPattern: $0) }, as: UTF8.self).trimmingCharacters(in: .whitespacesAndNewlines)
        letters.withUnsafeMutableBytes { _ = memset_s($0.baseAddress, $0.count, 0, $0.count) }
        guard key.hasPrefix("sk-ant-") else { return print("That doesn't look like a Claude API key, so I didn't save it.") }
        do { try KeyStore.save(key) } catch { return print("I couldn't save it: \(error)") }
        UserDefaults.standard.set("key", forKey: "brain")
    default: break
    }
    do { print("Friday uses \(try await brain().name).") } catch { print("Not ready: \(error)") }
}

func question(_ text: String) -> String? {
    tcflush(STDIN_FILENO, TCIFLUSH)
    print("\n  ? \(text)\n    ", terminator: "")
    fflush(stdout)
    let answer = readLine()?.trimmingCharacters(in: .whitespacesAndNewlines) ?? ""
    return answer.isEmpty ? nil : answer
}

// MARK: Saved tasks

/// Only on this Mac. It holds steps with blanks, never names or messages.
let tasksFile = URL.applicationSupportDirectory.appending(path: "Friday/tasks.json")

func savedTasks() throws -> SavedTasks {
    guard FileManager.default.fileExists(atPath: tasksFile.path) else { return SavedTasks() }
    return try JSONDecoder().decode(SavedTasks.self, from: Data(contentsOf: tasksFile))
}

func save(_ tasks: SavedTasks) throws {
    try FileManager.default.createDirectory(at: tasksFile.deletingLastPathComponent(), withIntermediateDirectories: true)
    try JSONEncoder().encode(tasks).write(to: tasksFile, options: .atomic)
    try FileManager.default.setAttributes([.posixPermissions: 0o600], ofItemAtPath: tasksFile.path)
}

func showTasks() {
    do {
        let tasks = try savedTasks().list
        guard !tasks.isEmpty else { return print("No saved tasks yet. A task is saved once it has worked.") }
        print("Friday can repeat these without AI. No names or messages are saved.\n")
        for (place, task) in tasks.enumerated() { print("  \(place + 1). \(task.words)") }
        print("\nTo delete one: ./friday forget 1    To delete all: ./friday forget all")
    } catch { print("I couldn't read the saved tasks. To start again: ./friday forget all") }
}

func forgetTask() {
    do {
        if rest.first == "all" {
            try save(SavedTasks())
            return print("All saved tasks are deleted.")
        }
        var tasks = try savedTasks()
        guard let number = rest.first.flatMap({ Int($0) }), let gone = tasks.forget(number) else {
            return print("Say which one, by its number in ./friday tasks. For example: ./friday forget 1")
        }
        try save(tasks)
        print("Deleted: \(gone.words)")
    } catch { print("I couldn't change the saved tasks: \(error)") }
}

/// Pretends that the practice app got an update that renamed its message box and button.
func updatePracticeApp() async {
    let practice = "dev.friday.practice" as CFString
    let updated = !(CFPreferencesCopyAppValue("updated" as CFString, practice) as? Bool ?? false)
    CFPreferencesSetAppValue("updated" as CFString, updated as CFBoolean, practice)
    CFPreferencesAppSynchronize(practice)
    await startAgain()
    print(updated
        ? "The practice app is now \"updated\": its box is called \"Write a message\" and its button \"Send message\"."
        : "The practice app is back to how it was.")
}

func seconds(since start: ContinuousClock.Instant) -> String {
    (Double((ContinuousClock.now - start) / .milliseconds(1)) / 1000).formatted(.number.precision(.fractionLength(1))) + " s"
}

// MARK: Any other app

let recipesFile = tasksFile.deletingLastPathComponent().appending(path: "recipes.json")

/// Works in an app nobody prepared. False if you named none.
func exploreIfNamed(_ said: String) async -> Bool {
    let apps = InstalledApp.all()
    guard let name = AppName.named(in: said, among: apps.map(\.name)), let app = apps.first(where: { $0.name == name }) else { return false }
    let prepared = [Place.calculator, .notes, .whatsapp].contains { $0.name == name }
    if prepared { return false }
    guard let allowed = AllowedApp.other(app) else {
        print("I never touch \(name).")
        return true
    }
    do {
        var recipes = (try? JSONDecoder().decode(Recipes.self, from: Data(contentsOf: recipesFile))) ?? Recipes()
        let explorer = Explorer(brain: try await brain(), app: name, said: said, ownNames: app.ownNames())
        print("  I don't know \(name) yet, so I'll look and work it out. To stop me, move the mouse or press Esc twice.\n")
        let known = recipes, start = ContinuousClock.now
        var log = ""
        watch.takeMouse()
        let task = Task.detached {
            await explorer.run(in: AppHands(allowed, at: app.url, stop: signal), knowing: known, sending: { sent in
                log += sent.description + "\n"
                try log.write(to: lastSent, atomically: true, encoding: .utf8)
                print("  Asking \(explorer.brain.name)...")
            }, report: { line, proof in print("  ✓ \(line.step)  (\(proof))") })
        }
        let result = await task.value
        if let why = signal.why { print("\n✋ You stopped me: \(why).") }
        switch result {
        case .done(let summary, let recipe, let usedAI):
            print("\nDone: \(summary)  (\(seconds(since: start))\(usedAI ? "" : ", no AI used"))")
            if let recipe {
                recipes.learn(recipe)
                try JSONEncoder().encode(recipes).write(to: recipesFile, options: .atomic)
                try FileManager.default.setAttributes([.posixPermissions: 0o600], ofItemAtPath: recipesFile.path)
                print("Next time I can do this without AI: \(recipe.shown)")
            }
        case .need(let question): print("\nI need to know: \(question)\nPlease say it again with that in it.")
        case .cannot(let why): print("\nI can't do that: \(why)")
        case .stopped(let why): print("\n✗ \(why)")
        }
    } catch { print("\(error)") }
    return true
}

// MARK: Doing what you said

func doWhatYouSaid() async {
    // Until the plan starts, the mouse is yours.
    watch.giveMouse()
    guard let said = rest.isEmpty ? question("What should I do?") : rest.joined(separator: " ") else { return print("Nothing to do.") }
    if await exploreIfNamed(said) { return }
    do {
        let place = Place.meant(by: said)
        let hands = place.hands(signal)
        try await hands.open(place.name)
        var tasks: SavedTasks?
        // Repeats without AI come to WhatsApp once drafts are proven there.
        if place.name != Place.whatsapp.name { do { tasks = try savedTasks() } catch { print("  I couldn't read the saved tasks, so I'll ask the AI. To start again: ./friday forget all") } }

        if tasks?.list.isEmpty == false { print("  Looking... To stop me, move the mouse or press Esc twice.") }
        watch.takeMouse()
        let start = ContinuousClock.now
        guard let known = try await tasks?.find(said, app: place.name, in: hands) else { return try await askTheAI(said, place, hands, tasks) }
        print("  I know this one: \(known.task.words)\n  Ready in \(seconds(since: start)), no AI used.\n")
        guard case .stopped(let stop) = await run(known.plan, permit: known.permit, in: place), signal.why == nil else { return }
        guard try await stop.becauseTheAppChanged(hands) else { return }
        guard try await stop.takeBackWhatWasTyped(for: known.permit, in: hands) else {
            return print("\nThe app has changed. I won't try again, because I can't tell what is in the message box now.")
        }
        print("\nThe app has changed since I saved this, and nothing was sent. I'll ask the AI once for a new plan.\n")
        try await askTheAI(said, place, hands, tasks, replacing: known.task)
    } catch let why as PlanRefused { print("The AI's plan isn't one I can follow, so nothing was done:\n\(why)") } catch is CancellationError {
        print("✋ You stopped me: \(signal.why ?? "stopped"). Nothing was sent.")
    } catch { print("Nothing was sent: \(error)") }
}

/// Your words in, one plan out, then the plan is run as any other. If all of it worked, it is saved.
func askTheAI(_ said: String, _ place: Place, _ hands: AppHands, _ tasks: SavedTasks?, replacing old: SavedTask? = nil) async throws {
    watch.giveMouse()
    let planner = Planner(brain: try await brain(), guide: place.guide)
    let screen = try await hands.look()
    var exchanges: [Planner.Exchange] = []
    while true {
        let sent = planner.request(said, exchanges: exchanges, on: screen)
        try sent.description.write(to: lastSent, atomically: true, encoding: .utf8)
        print("  Asking \(planner.brain.name)...")
        let start = ContinuousClock.now
        let (reply, answer) = try await planner.ask(sent)
        print("  Answered in \(seconds(since: start)). \(answer.tokensIn) tokens in, \(answer.tokensOut) out. To see all that was sent: ./friday sent\n")
        if let why = signal.why { return print("✋ You stopped me: \(why). Nothing was sent.") }
        switch reply {
        case .cannot(let why): return print("I can't do that: \(why)")
        case .need(let missing):
            guard exchanges.count < 2, let more = question(missing) else { return print("Then I'll leave it. Nothing was sent.") }
            exchanges.append(.init(question: missing, answer: more))
        case .plan(let plan):
            print("The plan:")
            for line in plan.lines { print("    \(line.step)") }
            print("")
            // What you answered counts as your words too. The AI's question doesn't.
            let yours = ([said] + exchanges.map(\.answer)).joined(separator: "\n")
            watch.takeMouse()
            guard case .done = await run(plan, permit: Permit(yourWords: yours, plan: plan, app: place.name), in: place), var tasks else { return }
            guard let task = tasks.learn(said, plan: plan, app: place.name, replacing: old) else {
                // Only messages have blanks to fill, so far.
                if place.name != Place.practice.name { return }
                return print("Not saved: this one needs the AI to choose the words each time.")
            }
            do {
                try save(tasks)
                print("Saved: \(task.words)\nNext time I can do this without AI. To see or delete it: ./friday tasks")
            } catch { print("It worked, but I couldn't save it: \(error)") }
            return
        }
    }
}

/// Writes 10 new notes with the real app. No AI, so only the hands and eyes are tested.
func tenNotes() async {
    guard rest.first != "one" else { return await tenNotes(1) }
    await tenNotes(10)
}

func tenNotes(_ count: Int) async {
    let ends = ["Buy milk and eggs", "Call the bank at 3", "It's \"done\"", "Café, naïve, Zoë", "नमस्ते", "50% off / 2 for 1", "Ideas: one, two, three", "🎂 on Friday", "teh quick brwon fox", "A longer note, to see that nothing is lost when there is more than one line of words in the window"]
    var right = 0
    for (place, end) in ends.prefix(count).enumerated() {
        let text = "Friday test \(place + 1). \(end)"
        let quote = Step.type(field: "Note", text: text).description.dropFirst("type field \"Note\" ".count)
        let lines = "open \"Notes\"\nsee button \"New Note\"\npress button \"New Note\"\nsee field \"Note\" = \"\"\ntype field \"Note\" \(quote)\nsee field \"Note\" = \(quote)\ndone \"ok\""
        let start = ContinuousClock.now
        guard let plan = try? Plan(reading: lines), case .done = await run(plan, permit: Permit(app: "Notes", actions: [.press, .type]), in: .notes, quiet: true) else {
            // Only lengths, never words.
            print("\n" + ((try? await AppHands.describe(.notes, at: Place.notes.url)) ?? ""))
            break
        }
        print("  ✓ \(text)  (\(seconds(since: start)))")
        right += 1
    }
    print("\n\(right) of \(count) notes hold exactly the right words.")
}

/// Writes down how the window of Notes or WhatsApp is built. Your notes, names and messages are left out.
func lookAt(_ place: Place) async {
    print("Waiting for the \(place.name) window. If you don't see it, click \(place.name) in the Dock.")
    do {
        let about = try await AppHands.describe(place.app, at: place.url)
        try about.write(to: lastSent.deletingLastPathComponent().appending(path: "\(place.name.lowercased())-window.txt"), atomically: true, encoding: .utf8)
        print(about)
    } catch { print("I couldn't read it: \(error)") }
}

/// Types 10 drafts in the WhatsApp chat with yourself, and takes each one out again. No AI, and nothing can be sent.
func tenDrafts() async {
    let texts = ["I'll be late", "Are you free at 5?", "It's \"done\"", "Café, naïve, Zoë", "नमस्ते, कैसे हो", "50% off / 2 for 1", "happy birthday 🎂", "teh quick brwon fox", ":) see you", "A longer message, to see that nothing is lost when there is more than one line of words in the box at the bottom of the chat"]
    // Its own hands, only to read the name and to take the draft out.
    let report = await Task.detached { () -> String in
        let hands = Place.whatsapp.hands(signal)
        do {
            try await hands.open("WhatsApp")
            try await Task.sleep(for: .milliseconds(500))
            guard let name = try hands.chatWithYourself() else { return "The open chat isn't the one with yourself, so I typed nothing. Open the chat with (You) after your name." }
            let who = Step.press(Target(.row, name)).description.dropFirst("press row ".count)
            for (place, end) in texts.enumerated() {
                let text = "Friday test \(place + 1). \(end)"
                let quote = Step.type(field: "Message", text: text).description.dropFirst("type field \"Message\" ".count)
                let plan = try Plan(reading: "open \"WhatsApp\"\nsee field \"Search\"\npress row \(who)\nsee title \(who)\nsee field \"Message\" = \"\"\ntype field \"Message\" \(quote)\nsee field \"Message\" = \(quote)\ndone \"ok\"")
                let start = ContinuousClock.now
                let result = await Runner().run(plan, permit: Permit(app: "WhatsApp", people: [name], actions: [.press, .type]), in: hands)
                let time = seconds(since: start)
                guard case .done = result else {
                    var why = "\(result)".replacingOccurrences(of: name, with: "(your chat)")
                    if signal.why == nil { why += "\n\n" + (await hands.describeSearch(for: name)) }
                    return why
                }
                guard let box = try hands.read().items.first(where: { $0.kind == .field && $0.name == "Message" }), box.value == text, let id = box.id else { return "The draft changed after it was checked, so I left it there." }
                try hands.clearNow(id)
                var empty = false
                for _ in 0..<15 where !empty {
                    try await Task.sleep(for: .milliseconds(100))
                    empty = try hands.read().items.contains { $0.kind == .field && $0.name == "Message" && $0.value == "" }
                }
                guard empty else { return "I couldn't take draft \(place + 1) out again. Please delete it yourself." }
                print("  ✓ \(text)  (\(time))")
                if place == 0, ContinuousClock.now - start > .seconds(20) { return "Too slow, so I stopped after one.\n\n" + (await hands.describeSearch(for: name)) }
            }
            return ""
        } catch { return signal.why.map { "✋ You stopped me: \($0). Look in the message box for a leftover draft." } ?? "stopped: \(error)" }
    }.value
    print(report.isEmpty ? "\n10 of 10 drafts held exactly the right words. Each was taken out again, and nothing was sent." : "\n\(report)")
}

let calculatorWindow = lastSent.deletingLastPathComponent().appending(path: "calculator-window.txt")

/// Writes down how the real Calculator is built, without pressing or bringing it to the front.
func lookAtCalculator() async {
    print("Waiting for Calculator's window. If you don't see it, click Calculator in the Dock.")
    do {
        let about = try await AppHands.describe(.calculator, at: Place.calculator.url)
        try about.write(to: calculatorWindow, atomically: true, encoding: .utf8)
        print(about)
    } catch { print("I couldn't read it: \(error)") }
}

/// Sums with a known answer, done with the real buttons. No AI, so only the hands and eyes are tested.
func tenSums() async {
    let sums = [
        ("48×12", "576"), ("125+75", "200"), ("1000−1", "999"), ("144÷12", "12"), ("7÷2", "3.5"),
        ("2.5+2.5", "5"), ("20×30", "600"), ("2+3×4", "14"), ("12345+67890", "80235"), ("5+6+7", "18"),
    ]
    let names: [Character: String] = ["×": "Multiply", "+": "Add", "−": "Subtract", "÷": "Divide", ".": "Point"]
    var right = 0
    for (sum, answer) in sums {
        var lines = ["open \"Calculator\"", "see button \"Equals\"", "press button \"All Clear\"", "see display \"Input\" = \"0\""]
        for end in sum.indices {
            lines += ["press button \"\(names[sum[end]] ?? String(sum[end]))\"", "see display \"Input\" = \"\(sum[...end])\""]
        }
        lines += ["press button \"Equals\"", "see display \"Input\" = \"\(sum)\"", "read display \"Result\"", "done \"ANSWER\""]
        let start = ContinuousClock.now
        guard let plan = try? Plan(reading: lines.joined(separator: "\n")),
            case .done(let said) = await run(plan, permit: Permit(app: "Calculator", actions: [.press]), in: .calculator, quiet: true)
        else {
            // To see why, without another try.
            try? await AppHands.describe(.calculator, at: Place.calculator.url).write(to: calculatorWindow, atomically: true, encoding: .utf8)
            break
        }
        print("  \(said == answer ? "✓" : "✗") \(sum) = \(said)  (\(seconds(since: start)))")
        guard said == answer else { break }
        right += 1
    }
    print("\n\(right) of \(sums.count) sums were right.")
}

func look() async {
    do {
        let hands = AppHands(.practice, at: practiceApp, stop: StopSignal())
        try await hands.open("Chat")
        let start = ContinuousClock.now
        let screen = try await hands.look()
        print("This is how Friday sees the practice window:\n")
        print(screen)
        print("\nRead in \((ContinuousClock.now - start).formatted(.units(allowed: [.milliseconds]))).")
    } catch { print("I couldn't read it: \(error)") }
}

if command == "allow" {
    allow()
    exit(0)
}
if command == "brain" {
    await chooseBrain()
    exit(0)
}
if command == "tasks" {
    showTasks()
    exit(0)
}
if command == "forget" {
    forgetTask()
    exit(0)
}
if command == "update" {
    await updatePracticeApp()
    exit(0)
}
if command == "sent" {
    if let sent = try? String(contentsOf: lastSent, encoding: .utf8) {
        print(sent)
        print("That is all Friday sent. Claude Code adds a few hundred tokens of its own, which Friday can't show.")
    } else { print("Nothing has been sent yet.") }
    exit(0)
}
// Tries for the real AI, with pictures from files: look-try picture.png x,y,w,h question
if command == "look-try", rest.count == 3 {
    do {
        let box = rest[1].split(separator: ",").compactMap { Double($0) }
        let picture = try FrontWindow.tried(URL(filePath: rest[0]), cursor: box.count == 4 ? CGRect(x: box[0], y: box[1], width: box[2], height: box[3]) : nil)
        if let copy = ProcessInfo.processInfo.environment["FRIDAY_COPY"] { try picture.write(to: URL(filePath: copy)) }
        let sent = Glance.request(rest[2], of: "Google Chrome"), start = ContinuousClock.now
        let answer = try await brain().answer(system: sent.system, prompt: sent.prompt, picture: picture)
        print("\(rest[2]) [\(picture.count / 1000) KB, \(seconds(since: start))]\n  → \(Glance.read(answer.text))")
    } catch { print("trouble: \(error)") }
    exit(0)
}
// Whether a real window can be looked at. Only sizes are printed; nothing is sent or kept.
if command == "look-size" {
    do {
        let start = ContinuousClock.now, picture = try await FrontWindow.now(blocked: []).picture()
        let image = NSBitmapImageRep(data: picture)
        print("\(picture.count / 1000) KB, \(image?.pixelsWide ?? 0) x \(image?.pixelsHigh ?? 0), \(seconds(since: start))")
    } catch { print("trouble: \(error)") }
    exit(0)
}
// Which way each of these goes: way-try "is this one any good?" "what's the capital of Peru"
if command == "way-try" {
    for said in rest {
        if Glance.asked(said) { print("\(said) → looks at once"); continue }
        do { let router = Router(brain: try await brain()); print("\(said) → \(try await router.ask(router.request(said)).route)") } catch { print("\(said) → trouble: \(error)") }
    }
    exit(0)
}
guard isAllowed() else {
    print("Friday can't read or press anything yet. First run: ./friday allow")
    exit(1)
}
if command != "look", command != "calculator", !command.hasSuffix("-look"), AppCount.App(rawValue: command) == nil, !watch.start() {
    print("I can't see the Esc key, so you couldn't stop me. I won't start.")
    exit(1)
}
switch command {
case "look": await look()
case "calculator": await lookAtCalculator()
case "sums": await tenSums()
case "notes-look": await lookAt(.notes)
case "app-look":
    guard let app = InstalledApp.all().first(where: { $0.name == rest.joined(separator: " ") }) else { print("There is no app with that name."); break }
    do { print(try await AppHands.describeOther(app)) } catch { print("\(error)") }
case "whatsapp-look": await lookAt(.whatsapp)
case "whatsapp-ten": await tenDrafts()
case "notes-ten": await tenNotes()
case "do": await doWhatYouSaid()
case "whatsapp", "notes":
    do {
        guard let app = AppCount.App(rawValue: command) else { break }
        print("Counting what is in the \(command) window. Nothing is pressed, and only numbers are shown.\n")
        // Its window may be closed or on another desktop. You bring it up; Friday doesn't.
        if (try? AppCount.of(app)) == nil {
            print("I can't see its window. Click \(command) in the Dock now. I'll wait up to 30 seconds.\n")
            for _ in 0..<60 where (try? AppCount.of(app)) == nil { usleep(500_000) }
        }
        print(try AppCount.of(app))
    } catch { print("I couldn't read it: \(error)") }
case "esc":
    // Does nothing but wait, so there is no rush.
    watch.giveMouse()
    print("Press Esc twice now. I'm only waiting, for up to 30 seconds.")
    for _ in 0..<300 where signal.why == nil { usleep(100_000) }
    print(signal.why.map { "\n✋ It works: \($0)." } ?? "\n✗ I didn't see Esc twice.")
case "message": _ = await run("message-maya")
case "send": _ = await run("send-maya")
case "ten":
    var passed = 0
    for turn in 1...10 {
        guard await run("message-maya", quiet: true) else { break }
        passed = turn
        print("  ✓ run \(turn)")
    }
    print("\n\(passed) of 10 runs worked.")
default: print("I don't know \"\(command)\". Run ./friday to see what there is.")
}
exit(0)
