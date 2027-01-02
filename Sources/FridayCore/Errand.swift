import Foundation

/// One wish that needs several apps, cut into jobs. Each job stays in one app, and is done and proven like any other task.
public struct Errand: Codable, Equatable, Sendable {
    public struct Job: Codable, Equatable, Sendable {
        public enum Place: Codable, Equatable, Sendable {
            /// In this app, as if the job's words were all you had said.
            case app(String)
            /// Only opens the page.
            case site(String)
            /// Finds something out from the window in front. You are asked first, because one picture of it goes to the AI.
            case look
            /// A question for you.
            case ask
        }

        public let place: Place
        /// What to do, to find out or to ask. In it, {2} stands for what came of the second job.
        public let words: String

        public init(_ place: Place, _ words: String) { (self.place, self.words) = (place, words) }

        /// The jobs whose result this one needs, counting from 1.
        public var needs: [Int] { words.matches(of: /\{(\d{1,2})\}/).compactMap { Int($0.output.1) } }

        /// "Open Notes" and nothing more, which may be done as often as needed.
        public var onlyOpens: Bool { if case .app(let name) = place { Self.onlyOpens(words, name) || name == AppGuide.notes.app && NoteName.asked(words) != nil } else { false } }

        /// "Open Safari" and nothing more needs no AI.
        public static func onlyOpens(_ said: String, _ app: String) -> Bool {
            func plain(_ text: String) -> [String] { text.lowercased().split { !$0.isLetter && !$0.isNumber }.map(String.init) }
            let words = plain(said).filter { !["please", "the", "app", "up", "my", "can", "you", "friday", "hey"].contains($0) }
            return ["open", "launch", "start"].contains { words == [$0] + plain(app) }
        }
    }

    public let jobs: [Job]
    /// What is still to do once these are done. Then the AI is asked again, with what was found.
    public let then: String?
    /// What you hear at the end, if all of it went well. Only in a list that was written along the way.
    public let finish: String?
    public init(_ jobs: [Job], then: String? = nil, finish: String? = nil) { (self.jobs, self.then, self.finish) = (jobs, then, finish) }

    /// The apps in it, each once.
    public var apps: [String] {
        jobs.reduce(into: []) { if case .app(let name) = $1.place, !$0.contains(name) { $0.append(name) } }
    }
}

/// Why a list of jobs can't be followed. Then nothing of it is started.
public struct ErrandRefused: Error, Equatable, CustomStringConvertible {
    public let description: String
}

// MARK: Reading what the AI wrote

extension Errand {
    static let most = 20

    /// `nil` if it isn't a list of jobs at all.
    init?(reading text: String) throws {
        var lines = Self.lines(in: text)
        guard let first = lines.first, Self.job(in: first) != nil else { return nil }
        let then = lines.last.flatMap { Plan.oneSentence(after: "then", in: $0) }
        if then != nil { lines.removeLast() }
        var jobs: [Job] = []
        for (place, line) in lines.enumerated() {
            guard let job = Self.job(in: line) else { throw ErrandRefused(description: "I can't read line \(place + 1) of the AI's list") }
            // Only what is known by then, and only from a job that finds something out or says what it did.
            for number in job.needs {
                guard number >= 1, number <= place else { throw ErrandRefused(description: "line \(place + 1) of the AI's list needs something that isn't known yet") }
                if case .site = jobs[number - 1].place { throw ErrandRefused(description: "line \(place + 1) of the AI's list needs something from a page that nobody read") }
            }
            jobs.append(job)
        }
        guard jobs.count <= Self.most else { throw ErrandRefused(description: "that would be \(jobs.count) steps, and I do at most \(Self.most) at once") }
        self.init(jobs, then: then)
    }

    /// The next lines, written after `over` lines were done. `known`: those that brought something.
    public init(reading text: String, after over: Int, known: Set<Int>) throws {
        var lines = Self.lines(in: text), jobs: [Job] = []
        let finish = lines.last.flatMap { Plan.oneSentence(after: "finish", in: $0) }, then = lines.last.flatMap { Plan.oneSentence(after: "then", in: $0) }
        if finish != nil || then != nil { lines.removeLast() }
        func check(_ numbers: [Int]) throws {
            for number in numbers {
                let isNew = number > over && number - over <= jobs.count
                if isNew, case .site = jobs[number - over - 1].place { throw ErrandRefused(description: "{\(number)} is a page that nobody read") }
                guard isNew || known.contains(number) else { throw ErrandRefused(description: "{\(number)} isn't known") }
            }
        }
        for line in lines {
            guard let job = Self.job(in: line) else { throw ErrandRefused(description: "line \(over + jobs.count + 1) can't be read") }
            try check(job.needs)
            jobs.append(job)
        }
        if let finish { try check(Job(.look, finish).needs) }
        guard !jobs.isEmpty || finish != nil else { throw ErrandRefused(description: "there was no line in it") }
        guard jobs.count <= Self.most else { throw ErrandRefused(description: "those were \(jobs.count) lines, and \(Self.most) at once are the most") }
        self.init(jobs, then: then, finish: finish)
    }

    private static func lines(in text: String) -> [String] {
        let lines = WhatWasRead.bare(text).split(whereSeparator: \.isNewline).map { $0.trimmingCharacters(in: .whitespaces) }.filter { !$0.isEmpty }
        // Some answers come wrapped as code.
        return lines.count > 2 && lines[0].hasPrefix("```") && lines[lines.count - 1] == "```" ? Array(lines.dropFirst().dropLast()) : lines
    }

    private static func job(in line: String) -> Job? {
        guard let pieces = Plan.quotes(in: line) else { return nil }
        switch (pieces.word, pieces.quotes.count) {
        case ("app", 2): return Job(.app(pieces.quotes[0]), pieces.quotes[1])
        case ("site", 2): return Job(.site(pieces.quotes[0]), pieces.quotes[1])
        case ("look", 1): return Job(.look, pieces.quotes[0])
        case ("ask", 1): return Job(.ask, pieces.quotes[0])
        default: return nil
        }
    }
}

// MARK: A page that is opened for a question is read

extension Errand {
    /// One page, and what you want to know from it.
    public init(site address: String, for said: String) { self = Errand([.init(.site(address), "Open \(Site.address(address)?.host() ?? address)")]).reading(for: said) }

    /// The same list, with a look at each page, if you wanted to know something and nothing in it finds that out.
    /// A page before a question to you is left alone: there you look yourself. Each look still asks you first.
    public func reading(for said: String) -> Errand {
        guard Asked(said) != .no, !jobs.contains(where: \.finds) else { return self }
        let wish = Self.carried(said, isRead: false)
        var new: [Job] = [], moved: [Int: Int] = [:]
        for (place, job) in jobs.enumerated() {
            new.append(Job(job.place, job.words.replacing(/\{(\d{1,2})\}/) { "{\(moved[Int($0.output.1) ?? 0] ?? 0)}" }))
            moved[place + 1] = new.count
            guard case .site = job.place, place + 1 == jobs.count || jobs[place + 1].place != .ask else { continue }
            new.append(Job(.look, jobs.count == 1 ? wish : "\(new[new.count - 1].words), to answer: \(wish)"))
        }
        return Errand(new, then: then)
    }
}

// MARK: Whether it may be one

extension Errand {
    /// Whether what you said may need more than one app. Plain code, and only a guess: then the AI is asked, and it may
    /// still say that one app is enough. `app` finds the app that some words mean.
    public static func maybe(_ said: String, app: (String) -> String?) -> Bool {
        var said = said.replacing("’", with: "'")
        // What comes after "make a note:" is the note.
        if let colon = said.firstIndex(of: ":"), app(String(said[..<colon])) != nil { said = String(said[..<colon]) }
        said.replace(/"[^"]*"|“[^”]*”/, with: "it")
        let cut = said.replacing(/(?i)[,;.!?]?\s+(?:and then|and also|after that|and|then|also)\s+|[,;.!?]\s+/, with: "\n")
        var parts = cut.split(separator: "\n").map(String.init)
        // "In Reminders, add milk" only says where.
        for place in parts.indices.dropLast().reversed() {
            let words = Words(parts[place]).list
            guard ["in", "on", "with", "using"].contains(words.first), let name = app(parts[place]), !Errands.dependsOnToday(parts[place]),
                words.dropFirst().filter({ !["the", "my", "app"].contains($0) }) == Words(name).list
            else { continue }
            parts[place] += " " + parts.remove(at: place + 1)
        }
        guard parts.count > 1 else { return false }
        let apps = parts.map(app)
        if Set(apps.compactMap(\.self)).count > 1 { return true }
        // "Plan my trip, and remind me to pack": the first half is a wish of its own.
        return zip(parts, apps).contains { part, app in app == nil && startsLikeAWish(part) } && apps.contains { $0 != nil }
    }

    private static func startsLikeAWish(_ part: String) -> Bool {
        var words = Words(part).list[...]
        while let first = words.first, ["please", "hey", "friday", "can", "could", "you", "just", "ok", "okay", "i", "want", "to", "need", "help", "me"].contains(first) { words.removeFirst() }
        guard let verb = words.first else { return false }
        return ["plan", "prepare", "organize", "organise", "arrange", "open", "start", "play", "find", "search", "look", "show", "book", "tell", "text", "message", "send", "write", "email", "mail", "remind", "schedule", "add", "put", "make", "create", "set", "check"].contains(verb)
    }
}

// MARK: Doing it

extension Errand {
    /// One line of the list you see while it works.
    public struct Line: Codable, Equatable, Identifiable, Sendable {
        public enum State: String, Codable, Sendable {
            case waiting, going, done, failed
            /// Not done, because you said no, or because something before it is missing.
            case left
        }
        public let id: Int
        /// "Calendar", "Web", "Screen" or "You".
        public var place: String
        public var words: String
        public var state = State.waiting
        /// What came of it.
        public var proof: String?
        /// What is left for you when it is done: "You press send".
        public var yours: String?

        public init(id: Int, place: String, words: String, state: State = .waiting, proof: String? = nil, yours: String? = nil) {
            (self.id, self.place, self.words, self.state, self.proof, self.yours) = (id, place, words, state, proof, yours)
        }
        public var isOver: Bool { state != .waiting && state != .going }

        /// Friday has done its part, and the rest is yours.
        public var isYours: Bool { state == .done && yours != nil }

        /// The short name: "Flight to Rome", "To Nora". What comes after it, such as the day or the message, is the detail.
        public var title: String { parts.title }
        public var detail: String? { parts.detail }

        private var parts: (title: String, detail: String?) {
            var rest = words[...]
            if let colon = words.range(of: ": ") {
                let head = words[..<colon.lowerBound].split(separator: " "), after = words[colon.upperBound...]
                if let first = head.first, head.count > 1, head.count < 6, ["To", "Tell", "Message", "Text", "Ask", "Write"].contains(first) {
                    return ("To " + head.dropFirst().drop { $0 == "to" }.joined(separator: " "), String(after))
                }
                if let first = head.first, ["Add", "Create", "Make", "New", "Set", "Put", "Remind", "Write", "Take"].contains(first) { rest = after }
            }
            guard place != "You", let comma = rest.range(of: ", ") else { return (rest.prefix(1).uppercased() + rest.dropFirst(), nil) }
            return (rest[..<comma.lowerBound].prefix(1).uppercased() + rest[..<comma.lowerBound].dropFirst(), String(rest[comma.upperBound...]))
        }
    }

    /// "8 of 9 done, 1 for you", in as few words as it takes. What you must finish isn't done yet.
    public static func count(_ lines: [Line]) -> String {
        let yours = lines.count { $0.isYours }, done = lines.count { $0.state == .done } - yours
        return (done == lines.count ? "All \(done) done" : "\(done) of \(lines.count) done") + (yours == 0 ? "" : ", \(yours) for you")
    }

    public enum Came: Equatable, Sendable {
        case done(String)
        /// Something a later job may need, from you or from the screen.
        case got(String)
        case failed(String)
        /// It may not be done, so no other way is looked for.
        case refused(String)
        /// It may have happened all the same. So nothing more is planned, or it could be there twice, and the others go on.
        case unsure(String)
        /// You said no, or didn't answer.
        case left(String)
    }

    /// The whole list, before anything was done.
    public var lines: [Line] {
        jobs.enumerated().map { place, job in
            let name = switch job.place { case .app(let name): name; case .site: "Web"; case .look: "Screen"; case .ask: "You" }
            return Line(id: place + 1, place: name, words: job.words.replacing(/\{\d{1,2}\}/, with: "…"))
        }
    }

    /// One job after the other, and nothing is planned again. If one fails, those that need it are left out, and the others go on.
    /// `one` gets the job with its words filled in. If it throws a `CancellationError`, everything ends there.
    public func run(show: ([Line]) -> Void, one: (Int, Job) async throws -> Came) async -> [Line] {
        var course = Course(self)
        await course.run(show: show, one: { try await one($0.number, $0.job) })
        return course.lines
    }

    /// One line of text, long enough for a note with twelve of them. It can't stand for another job's result again.
    static func carried(_ words: String, isRead: Bool) -> String {
        let parts = WhatWasRead.bare(words).filter { $0 != "{" && $0 != "}" }.split(whereSeparator: \.isNewline).map { $0.trimmingCharacters(in: .whitespaces) }.filter { !$0.isEmpty }
        let plain = parts.enumerated().map { place, part in !isRead || place + 1 == parts.count || part.last.map { ".,;:!?".contains($0) } == true ? part : part + ";" }.joined(separator: " ")
        return plain.count > 4000 ? String(plain.prefix(3999)) + "…" : plain
    }

    /// What is said at the end. `went`: nothing went wrong. What you said no to isn't wrong.
    public static func ending(_ lines: [Line]) -> (words: String, went: Bool) {
        let done = lines.count { $0.state == .done }
        // One wish and no answer, or your no.
        if lines.count == 1, lines[0].state == .left { return ("\((lines[0].proof ?? "I left it out").bare). Nothing was done", false) }
        guard let missing = missing(lines) else { return (lines.count == 1 ? lines[0].proof ?? "Done" : "All \(lines.count) steps are done", true) }
        return ((done == 0 && lines.contains { $0.state == .failed } ? "That didn't work" : "\(done) of \(lines.count) steps are done") + ". " + missing, went(lines))
    }

    private static func went(_ lines: [Line]) -> Bool {
        !lines.contains { $0.state == .failed || $0.state == .left && ($0.proof?.hasPrefix("It needs") == true || $0.proof == "Stopped") }
    }

    /// What failed and what was left out. `nil`: nothing.
    private static func missing(_ lines: [Line]) -> String? {
        let wrong = lines.filter { $0.state == .failed }, left = lines.filter { $0.state == .left }
        guard let first = wrong.first else {
            if left.isEmpty { return nil }
            return left.count == 1 ? "I left out one: \(left[0].words.bare)" : "I left out \(left.count)"
        }
        let others = wrong.count + left.count - 1
        return "In \(first.place), \(first.words.bare.lowercasedFirst) didn't work: \((first.proof ?? "I don't know why").bare)" + (others > 0 ? ". \(others) more \(others == 1 ? "isn't" : "aren't") done" : "")
    }

    /// The same for what you said: if you wanted to know something, the end is the answer, and not how many steps it took.
    /// `found`: it is in there.
    public func ending(_ lines: [Line], for said: String) -> (words: String, went: Bool, found: Bool) {
        let plain = Self.ending(lines), asked = Asked(said), used = Set(jobs.flatMap(\.needs))
        // "Search me some flights" asks nothing. But a look that no later line needs was made for you, so you hear what it found.
        let finders = zip(jobs, lines).filter { asked == .no ? $0.0.place == .look && $0.1.state == .done && !used.contains($0.1.id) : $0.0.finds }.map(\.1)
        let all = finders.filter { $0.state == .done && $0.proof?.bare.isEmpty == false }, unused = all.filter { !used.contains($0.id) }
        // What a later line used was only on the way, unless there is nothing else.
        let answers = (unused.isEmpty ? all.suffix(1) : unused[...]).compactMap(\.proof)
        if !answers.isEmpty {
            guard let missing = Self.missing(lines) else { return (answers.joined(separator: " "), true, true) }
            return ((answers + [missing]).map(\.ended).joined(separator: " "), Self.went(lines), true)
        }
        guard let last = finders.last(where: { $0.proof != "Stopped" }) else {
            guard asked == .plainly, !lines.contains(where: { $0.proof == "Stopped" }) else { return (plain.words, plain.went, false) }
            return ("I didn't find the answer. \(plain.words)", false, false)
        }
        let isNo = last.state == .left && last.place == "Screen" && last.proof?.hasPrefix("It needs") == false
        let others = lines.filter { $0.id != last.id }, done = lines.filter { $0.state == .done }
        let words = [
            isNo ? "I didn't look, so I don't have the answer" : last.state == .failed ? "I didn't find the answer: \((last.proof ?? "I don't know why").bare)" : "I didn't find the answer",
            done.count == 1 ? done[0].proof : done.isEmpty ? nil : "\(done.count) of \(lines.count) steps are done", Self.missing(others),
        ]
        return (words.compactMap { $0?.bare }.joined(separator: ". "), false, false)
    }
}

extension Errand.Job {
    /// Whether what comes of it can be the answer: something was looked at, worked out or asked for there.
    var finds: Bool {
        switch place {
        case .look: true
        case .app(let name): name == AppGuide.calculator.app || Asked(words) != .no
        case .site, .ask: false
        }
    }
}

extension String {
    var bare: String { trimmingCharacters(in: CharacterSet(charactersIn: " .,:!?…")) }
    /// A sentence of its own.
    var ended: String { last.map { ".!?…".contains($0) } == true ? self : self + "." }
    /// "Add the flight" within a sentence. A name or "WhatsApp" stays as it is.
    fileprivate var lowercasedFirst: String {
        guard let first = split(separator: " ").first, first.dropFirst().allSatisfy(\.isLowercase), count > first.count else { return self }
        return prefix(1).lowercased() + dropFirst()
    }
}

// MARK: Again, without asking the AI

/// Lists that worked, by the words you said. The same words need no AI to be cut up again.
public struct Errands: Codable, Equatable, Sendable {
    public struct Known: Codable, Equatable, Sendable {
        public let words: String, errand: Errand
    }
    public private(set) var list: [Known] = []
    public init() {}

    /// False if it can't be repeated: "tomorrow" is another day the next time.
    public mutating func learn(_ said: String, _ errand: Errand) -> Bool {
        guard !Self.dependsOnToday(said), !errand.jobs.contains(where: { $0.words.contains(/\b20\d\d\b/) }) else { return false }
        list.removeAll { Self.plain($0.words) == Self.plain(said) }
        list.append(Known(words: said, errand: errand))
        if list.count > 100 { list.removeFirst() }
        return true
    }

    public func find(_ said: String) -> Errand? { list.first { Self.plain($0.words) == Self.plain(said) }?.errand }
    public mutating func forget(_ place: Int) { if list.indices.contains(place) { list.remove(at: place) } }

    private static func plain(_ text: String) -> String { Words(text).list.filter { !["please", "hey", "friday"].contains($0) }.joined(separator: " ") }

    static func dependsOnToday(_ said: String) -> Bool {
        // "Hey Friday" isn't the day.
        let words = Set(Words(said).list.drop { ["hey", "friday", "please", "ok", "okay"].contains($0) })
        return !words.isDisjoint(with: [
            "today", "tonight", "tomorrow", "yesterday", "now", "next", "this", "coming", "last", "later", "ago", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday",
            "january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december", "it", "that", "him", "her", "them",
        ])
    }
}
