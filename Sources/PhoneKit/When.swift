import Foundation

/// A moment in what you said, such as "tomorrow at 9" or "in 20 minutes", and the words that are left without it.
struct When: Equatable {
    var date: Date
    /// You named a time, not only a day.
    var hasTime: Bool
    var rest: String

    static let days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]
    static let months = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"]
    static let numbers: [String: Int] = [
        "a": 1, "an": 1, "one": 1, "two": 2, "three": 3, "four": 4, "five": 5, "six": 6, "seven": 7, "eight": 8, "nine": 9, "ten": 10, "eleven": 11, "twelve": 12,
        "thirteen": 13, "fourteen": 14, "fifteen": 15, "sixteen": 16, "seventeen": 17, "eighteen": 18, "nineteen": 19, "twenty": 20, "thirty": 30, "forty": 40, "fifty": 50, "sixty": 60, "seventy": 70, "eighty": 80, "ninety": 90,
    ]
    static let count = #"(\d{1,4}|(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine)\b)?|(?:thir|four|fif|six|seven|eigh|nine)teen|an?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)"#

    /// "Thirty five" is two words that add up.
    static func number(_ text: String?) -> Int? {
        guard let text else { return nil }
        if let digits = Int(text) { return digits }
        let parts = text.lowercased().split { $0 == " " || $0 == "-" }.map { numbers[String($0)] }
        return parts.isEmpty || parts.contains(nil) ? nil : parts.compactMap { $0 }.reduce(0, +)
    }

    /// `nil` when no moment is named.
    static func read(_ said: String, now: Date, calendar: Calendar) -> When? {
        var text = said
        /// Takes the first match out of the text.
        func take(_ pattern: String) -> [String?]? {
            guard let found = text.first(pattern) else { return nil }
            text.replaceSubrange(found.range, with: " ")
            return found.parts
        }

        // "In 20 minutes", "in an hour and a half", "in half an hour".
        let short = #"\b(?:in|after) (?!(?:an?|one) second\b(?! *(?:$|[,.!?]|(?:to|from|and|that|about)\b)))\#(span)(?: from now)?\b"#, long = #"\b(?:in|after) \#(count) (days?|weeks?)(?: from now)?\b"#
        // "Hand in a second copy" is no time. The first one counts: "in a week to check in 2 hours before the flight".
        let daysAt = text.first(long)?.range.lowerBound ?? text.endIndex
        if let first = text.first(short), first.range.lowerBound < daysAt, let seconds = length(first.parts[0] ?? "") {
            text.replaceSubrange(first.range, with: " ")
            return When(date: now.addingTimeInterval(Double(seconds)), hasTime: true, rest: text.tidy)
        }
        if let parts = take(long), let many = number(parts[1]), let unit = parts[2]?.lowercased() {
            let day = calendar.date(byAdding: .day, value: many * (unit.hasPrefix("w") ? 7 : 1), to: now)!
            let clock = time(&text)
            return at(clock.map { ($0.hour, $0.minute) } ?? (9, 0), of: day, calendar).map { When(date: $0, hasTime: clock != nil, rest: text.tidy) }
        }

        // The day.
        // Right beside the time, or before it: "tonight, to pack at 12". But "at 3 to prepare for tonight" is this afternoon.
        let half = #"\b(?:am|pm|a\.m\.?|p\.m\.?|o'?clock)"#, word = #"\#(hours)(?:[:.]\d{2})?(?: (?:fifteen|thirty|forty[ -]five|15|30|45))?(?: ?(?:[ap]\.?m\b\.?|o'?clock\b))*"#
        let clock = #"(?:\b(?:at|by|from|past|to) \#(word)|\bfor \#(hours)(?:[:.]\d{2})? ?\#(half)|\bmidnight|\b\d{1,2}(?::\d{2}| ?[ap]\.?m\b\.?))"#
        let night = #"\b(?:tonight|(?:tomorrow|\#(days.joined(separator: "|"))) night)\b"#
        var isNight = text.first(clock + #",? (?:\#(night)|at night\b)"#) != nil || text.first(night + #",? (?:at |by |from )?(?:(?:half|(?:a )?quarter|\#(count)) (?:past|to) \#(hours)\b|\#(clock))"#) != nil
        if let one = text.first(#"(?<!\b(?:for|about|of|before|until|till) )"# + night), let time = text.first(clock), one.range.lowerBound < time.range.lowerBound { isNight = true }
        // There it is a part of what you want to do, and no day.
        let isTopic = !isNight && text.first(clock + #".*\b(?:for|about|of) tonight\b"#) != nil
        var day: Date?, part: String?
        if take(#"\bday after tomorrow\b"#) != nil { day = calendar.date(byAdding: .day, value: 2, to: now) }
        else if let parts = take(#"\btomorrow(?: (morning|afternoon|evening|night))?\b"#) { (day, part) = (calendar.date(byAdding: .day, value: 1, to: now), parts[1]) }
        else if let parts = take(#"\b(?:(?:later )?today|\#(isTopic ? "(?!)" : "tonight")|this (morning|afternoon|evening))\b"#) { (day, part) = (now, parts[1] ?? (parts[0]?.lowercased() == "tonight" ? "evening" : nil)) }
        else if let parts = take(#"\b(?:on |this |next |coming )*(sunday|monday|tuesday|wednesday|thursday|friday|saturday)(?: (morning|afternoon|evening|night))?\b"#), let name = parts[1]?.lowercased(), let wanted = days.firstIndex(of: name) {
            // Always the next one, never today: "on Friday", said on a Friday, is in a week.
            let ahead = (wanted + 1 - calendar.component(.weekday, from: now) + 7) % 7
            (day, part) = (calendar.date(byAdding: .day, value: ahead == 0 ? 7 : ahead, to: now), parts[2])
        } else if let parts = take(#"\b(?:on )?(?:the )?(\d{1,2})(?:st|nd|rd|th)?(?: of)? (\#(months.joined(separator: "|")))\b"#) { day = date(parts[1], parts[2], now, calendar) }
        else if let parts = take(#"\b(?:on )?(\#(months.joined(separator: "|"))) (?:the )?(\d{1,2})(?:st|nd|rd|th)?\b"#) { day = date(parts[2], parts[1], now, calendar) }

        part = part?.lowercased()
        let named = time(&text)
        if part == nil, let parts = take(#"\bin the (morning|afternoon|evening)\b"#) { part = parts[1]?.lowercased() }
        guard day != nil || named != nil || part != nil else { return nil }

        guard let clock = named else {
            // "Tomorrow evening" has a time that is good enough.
            let hour = ["morning": 9, "afternoon": 15, "evening": 19, "night": 21][part ?? ""]
            guard var date = at((hour ?? 9, 0), of: day ?? now, calendar) else { return nil }
            if day == nil || calendar.isDate(date, inSameDayAs: now), date <= now, hour != nil { date = day == nil ? calendar.date(byAdding: .day, value: 1, to: date)! : date }
            return When(date: date, hasTime: hour != nil, rest: text.tidy)
        }
        var hour = clock.hour
        if !clock.isSure, hour < 13 {
            switch part {
            case "morning": hour = hour == 12 ? 0 : hour
            case "afternoon", "evening", "night": hour = hour == 12 ? (part == "night" ? 0 : 12) : hour + 12
            // Nobody means 5 at night without saying so.
            default: if (1...6).contains(hour) { hour += 12 }
            }
        }
        // "Tonight at 12", and at 1 or 2, is after midnight, so it is the next day. Unless it is that late already, and the time is still to come.
        if isNight, clock.isSure ? hour < 5 : clock.hour == 12 || clock.hour < 5 {
            hour = clock.hour % 12
            let isLate = calendar.component(.hour, from: now) < 5 && day.map { calendar.isDate($0, inSameDayAs: now) } ?? true
            if !isLate || at((hour, clock.minute), of: now, calendar).map({ $0 <= now }) ?? true { day = calendar.date(byAdding: .day, value: 1, to: day ?? now) }
        }
        guard hour < 24, var date = at((hour, clock.minute), of: day ?? now, calendar) else { return nil }
        let isToday = calendar.isDate(date, inSameDayAs: now)
        if date <= now, day == nil || isToday {
            // "At 9", said at 10 in the morning, is this evening.
            if !clock.isSure, part == nil, hour < 12, let later = at((hour + 12, clock.minute), of: now, calendar), later > now { date = later }
            else if day == nil { date = calendar.date(byAdding: .day, value: 1, to: date)! }
        }
        return When(date: date, hasTime: true, rest: text.tidy)
    }

    private static let hours = #"(\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)"#

    /// `isSure`: with am or pm, or by the 24 hour clock.
    static func time(_ text: inout String) -> (hour: Int, minute: Int, isSure: Bool)? {
        func take(_ pattern: String) -> [String?]? {
            guard let found = text.first(pattern) else { return nil }
            text.replaceSubrange(found.range, with: " ")
            return found.parts
        }
        if take(#"\b(?:at )?(?:noon|midday)\b"#) != nil { return (12, 0, true) }
        if take(#"\b(?:at )?midnight\b"#) != nil { return (0, 0, true) }
        // "Ten past five", "a quarter to nine", "five thirty" and "5.30" become 5:10, 8:45 and 5:30, and are read like those.
        let isTime = #"(?! (?:minutes?|hours?|days?|people|percent|dollars?|euros?|rupees?|kilos?|kg)\b)\b"#
        if let found = text.first(#"\b(half(?= past)|(?:a )?quarter|(?<=\b(?:at|by) )(?:five|ten|twenty(?:[ -]five)?|5|10|20|25)) (past|to) \#(hours)\#(isTime)"#), let hour = number(found.parts[3]), (1...12).contains(hour), let word = found.parts[1]?.lowercased() {
            let minute = word == "half" ? 30 : word.hasSuffix("quarter") ? 15 : number(word) ?? 0, isPast = found.parts[2]?.lowercased() == "past"
            text.replaceSubrange(found.range, with: "\(isPast ? hour : hour == 1 ? 12 : hour - 1):" + String(format: "%02d", isPast ? minute : 60 - minute))
        } else if let found = text.first(#"(?<=\b(?:at|by|for) )\#(hours) (fifteen|thirty|forty[ -]five|15|30|45)\#(isTime)"#), let hour = number(found.parts[1]), let minute = number(found.parts[2]), hour < 24 {
            text.replaceSubrange(found.range, with: "\(hour):\(minute)")
        } else if let found = text.first(#"(?<=\b(?:at|by) )(\d{1,2})\.([0-5]\d)\#(isTime)"#) { text.replaceSubrange(found.range, with: "\(found.parts[1]!):\(found.parts[2]!)") }
        // A number alone may be anything, so it needs "at", "am" or minutes.
        if let parts = take(#"\b(?:at |by |for |from )?\#(hours)(?:[:.](\d{2}))? ?(a\.?m\b\.?|p\.?m\b\.?)"#), var hour = number(parts[1]), (1...12).contains(hour) {
            let minute = Int(parts[2] ?? "0") ?? 0
            guard minute < 60 else { return nil }
            hour = hour % 12 + (parts[3]?.lowercased().hasPrefix("p") == true ? 12 : 0)
            return (hour, minute, true)
        }
        if let found = text.first(#"\b(?:(?:at|by|for|from) \#(hours)|(?:at |by |for |from )?(\d{1,2}):(\d{2}))(?: o'?clock)? (?:in the (morning|afternoon|evening)|at night)\b"#), case let parts = found.parts, let hour = number(parts[1] ?? parts[2]), let minute = Int(parts[3] ?? "0"), hour < 24, minute < 60 {
            text.replaceSubrange(found.range, with: " ")
            // "18:30 in the evening" says it twice.
            guard (1...12).contains(hour) else { return (hour, minute, true) }
            // "2 at night" is after midnight.
            let isLate = parts[4].map { $0.lowercased() != "morning" } ?? (5...11).contains(hour)
            return (hour % 12 + (isLate ? 12 : 0), minute, true)
        }
        if let parts = take(#"\b(?:at |by |for |from )?(\d{1,2}):(\d{2})\b"#), let hour = Int(parts[1] ?? ""), let minute = Int(parts[2] ?? ""), hour < 24, minute < 60 { return (hour, minute, hour > 12 || hour == 0 || parts[1]?.first == "0") }
        if let parts = take(#"\b(?:at|by|from) \#(hours)(?: o'?clock)?(?! (?:minutes?|hours?|days?|people|percent)\b)\b"#), let hour = number(parts[1]), hour < 24 { return (hour, 0, hour > 12 || hour == 0) }
        if let parts = take(#"\b(?:for )?\#(hours) o'?clock\b"#), let hour = number(parts[1]), hour < 24 { return (hour, 0, hour > 12) }
        return nil
    }

    private static func at(_ time: (Int, Int), of day: Date, _ calendar: Calendar) -> Date? { calendar.date(bySettingHour: time.0, minute: time.1, second: 0, of: day) }

    private static func date(_ day: String?, _ month: String?, _ now: Date, _ calendar: Calendar) -> Date? {
        guard let day = Int(day ?? ""), let month = months.firstIndex(of: month?.lowercased() ?? "") else { return nil }
        let year = calendar.component(.year, from: now)
        for year in [year, year + 1] {
            let parts = DateComponents(year: year, month: month + 1, day: day, hour: 12)
            // There is no 31st of June.
            guard let found = calendar.date(from: parts), calendar.component(.day, from: found) == day else { return nil }
            if found >= calendar.startOfDay(for: now) { return found }
        }
        return nil
    }

    /// "10 minutes", "1.5 hours", "two and a half hours", "an hour and a half", "three quarters of an hour".
    private static let piece = #"(?:(\d{1,4}\.\d+|\#(count))(?: and (?:an? )?(half|quarter|three[ -]quarters?))?[ -]\#(unit)(?: and a (half|quarter))?|(?:an? )?(half|quarter|three[ -]quarters?)(?: of)?(?: an?)?[ -]\#(unit))\b"#
    private static let unit = "(hours?|hrs?|minutes?|mins?|seconds?|secs?)"
    /// "2 hours and 15 minutes".
    static let span = #"\#(piece)(?:(?:,? and|,)? \#(piece))*"#

    /// In seconds.
    static func length(_ said: String) -> Int? {
        func part(_ said: String) -> Double { said.lowercased() == "half" ? 0.5 : said.lowercased() == "quarter" ? 0.25 : 0.75 }
        var seconds = 0, text = said
        while let found = text.first(#"\b\#(piece)"#), let unit = (found.parts[4] ?? found.parts[7])?.lowercased() {
            let more = [3, 5, 6].compactMap { found.parts[$0] }.map(part).reduce(0, +)
            let many = found.parts[1].flatMap { Double($0) ?? number($0).map(Double.init) } ?? 0
            seconds += Int(((many + more) * (unit.hasPrefix("h") ? 3600 : unit.hasPrefix("m") ? 60 : 1)).rounded())
            text.replaceSubrange(found.range, with: " ")
        }
        return seconds > 0 ? seconds : nil
    }
}

extension String {
    /// The first match, with all its parts.
    func first(_ pattern: String) -> (range: Range<String.Index>, parts: [String?])? {
        guard let find = try? NSRegularExpression(pattern: pattern, options: .caseInsensitive), let match = find.firstMatch(in: self, range: NSRange(startIndex..., in: self)), let range = Range(match.range, in: self) else { return nil }
        return (range, (0..<match.numberOfRanges).map { Range(match.range(at: $0), in: self).map { String(self[$0]) } })
    }

    /// Without double spaces, and without what is left hanging at the ends.
    var tidy: String {
        split(whereSeparator: \.isWhitespace).joined(separator: " ").trimmingCharacters(in: CharacterSet(charactersIn: " ,.;:!?-"))
    }

    var sentence: String { prefix(1).uppercased() + dropFirst() }
}
