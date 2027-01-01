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
        "fifteen": 15, "twenty": 20, "twenty five": 25, "thirty": 30, "forty": 40, "forty five": 45, "fifty": 50, "sixty": 60, "ninety": 90,
    ]
    static let count = #"(\d{1,4}|twenty[ -]five|forty[ -]five|an?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|thirty|forty|fifty|sixty|ninety)"#

    static func number(_ text: String?) -> Int? {
        guard let text else { return nil }
        return Int(text) ?? numbers[text.lowercased().replacing("-", with: " ")]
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
        if take(#"\b(?:in|after) half an hour\b"#) != nil { return When(date: now.addingTimeInterval(1800), hasTime: true, rest: text.tidy) }
        if take(#"\b(?:in|after) an hour and a half\b"#) != nil { return When(date: now.addingTimeInterval(5400), hasTime: true, rest: text.tidy) }
        if let parts = take(#"\b(?:in|after) \#(count) (minutes?|mins?|hours?|hrs?|days?|weeks?)(?: from now)?\b"#), let many = number(parts[1]), let unit = parts[2]?.lowercased() {
            if unit.hasPrefix("m") || unit.hasPrefix("h") { return When(date: now.addingTimeInterval(Double(many) * (unit.hasPrefix("m") ? 60 : 3600)), hasTime: true, rest: text.tidy) }
            let day = calendar.date(byAdding: .day, value: many * (unit.hasPrefix("w") ? 7 : 1), to: now)!
            let clock = time(&text)
            return at(clock.map { ($0.hour, $0.minute) } ?? (9, 0), of: day, calendar).map { When(date: $0, hasTime: clock != nil, rest: text.tidy) }
        }

        // The day.
        let isTonight = text.first(#"\btonight\b"#) != nil
        var day: Date?, part: String?
        if take(#"\bday after tomorrow\b"#) != nil { day = calendar.date(byAdding: .day, value: 2, to: now) }
        else if let parts = take(#"\btomorrow(?: (morning|afternoon|evening|night))?\b"#) { (day, part) = (calendar.date(byAdding: .day, value: 1, to: now), parts[1]) }
        else if let parts = take(#"\b(?:(?:later )?today|tonight|this (morning|afternoon|evening))\b"#) { (day, part) = (now, parts[1] ?? (parts[0]?.lowercased() == "tonight" ? "evening" : nil)) }
        else if let parts = take(#"\b(?:on |this |next |coming )*(sunday|monday|tuesday|wednesday|thursday|friday|saturday)(?: (morning|afternoon|evening|night))?\b"#), let name = parts[1]?.lowercased(), let wanted = days.firstIndex(of: name) {
            // Always the next one, never today: "on Friday", said on a Friday, is in a week.
            let ahead = (wanted + 1 - calendar.component(.weekday, from: now) + 7) % 7
            (day, part) = (calendar.date(byAdding: .day, value: ahead == 0 ? 7 : ahead, to: now), parts[2])
        } else if let parts = take(#"\b(?:on )?(?:the )?(\d{1,2})(?:st|nd|rd|th)?(?: of)? (\#(months.joined(separator: "|")))\b"#) { day = date(parts[1], parts[2], now, calendar) }
        else if let parts = take(#"\b(?:on )?(\#(months.joined(separator: "|"))) (?:the )?(\d{1,2})(?:st|nd|rd|th)?\b"#) { day = date(parts[2], parts[1], now, calendar) }

        if part == nil, let parts = take(#"\bin the (morning|afternoon|evening)\b"#) { part = parts[1] }
        part = part?.lowercased()
        let clock = time(&text)
        guard day != nil || clock != nil || part != nil else { return nil }
        if part == nil, let parts = take(#"\bin the (morning|afternoon|evening)\b"#) { part = parts[1]?.lowercased() }

        guard let clock else {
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
        // "Tonight at 12", and at 1 or 2, is after midnight, so it is the next day. Unless it is that late already.
        if isTonight || part == "night", clock.isSure ? hour < 5 : clock.hour == 12 || clock.hour < 5 {
            hour = clock.hour % 12
            let isLate = calendar.component(.hour, from: now) < 5 && day.map { calendar.isDate($0, inSameDayAs: now) } ?? true
            if !isLate { day = calendar.date(byAdding: .day, value: 1, to: day ?? now) }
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

    /// `isSure`: with am or pm, or by the 24 hour clock.
    static func time(_ text: inout String) -> (hour: Int, minute: Int, isSure: Bool)? {
        func take(_ pattern: String) -> [String?]? {
            guard let found = text.first(pattern) else { return nil }
            text.replaceSubrange(found.range, with: " ")
            return found.parts
        }
        if take(#"\b(?:at )?(?:noon|midday)\b"#) != nil { return (12, 0, true) }
        if take(#"\b(?:at )?midnight\b"#) != nil { return (0, 0, true) }
        let hours = #"(\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)"#
        if let parts = take(#"\b(?:at |by |for )?(half past|quarter past|quarter to) \#(hours)\b"#), let hour = number(parts[2]), (1...12).contains(hour) {
            switch parts[1]?.lowercased() {
            case "half past": return (hour, 30, false)
            case "quarter past": return (hour, 15, false)
            default: return (hour == 1 ? 12 : hour - 1, 45, false)
            }
        }
        // A number alone may be anything, so it needs "at", "am" or minutes.
        if let parts = take(#"\b(?:at |by |for |from )?\#(hours)(?:[:.](\d{2}))? ?(a\.?m\b\.?|p\.?m\b\.?)"#), var hour = number(parts[1]), (1...12).contains(hour) {
            let minute = Int(parts[2] ?? "0") ?? 0
            guard minute < 60 else { return nil }
            hour = hour % 12 + (parts[3]?.lowercased().hasPrefix("p") == true ? 12 : 0)
            return (hour, minute, true)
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

    /// "10 minutes", "an hour and a half", "2 hours and 15 minutes", in seconds.
    static func length(_ said: String) -> Int? {
        if said.first(#"\bhalf an hour\b"#) != nil { return 1800 }
        if said.first(#"\ban hour and a half\b"#) != nil { return 5400 }
        var seconds = 0, text = said
        while let found = text.first(#"\b\#(count)[ -](hours?|hrs?|minutes?|mins?|seconds?|secs?)( and a half)?\b"#), let many = number(found.parts[1]), let unit = found.parts[2]?.lowercased() {
            let one = unit.hasPrefix("h") ? 3600 : unit.hasPrefix("m") ? 60 : 1
            seconds += many * one + (found.parts[3] == nil ? 0 : one / 2)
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
