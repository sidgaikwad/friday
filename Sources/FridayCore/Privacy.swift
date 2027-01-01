/// Decides which names on the screen the AI may see, in an app nobody prepared.
///
/// A name is shown only if it belongs to the app itself, if every word of it is a common word for a
/// control, or if you said it. Anything else may be a person, a note or a list of yours, so it is hidden.
public struct Privacy: Sendable {
    /// Names from the app's own files.
    private let ownNames: Set<String>
    private let said: String

    public init(ownNames: some Sequence<String>, said: String) {
        self.ownNames = Set(ownNames.map(folded).filter { $0.count <= 60 && !$0.contains("%") && $0.contains(where: \.isLetter) })
        self.said = said
    }

    public func mayShow(_ name: String) -> Bool {
        // The AI chose this name itself, from a picture without private things.
        if name.hasSuffix(Helper.mark) { return true }
        let plain = folded(name)
        guard plain.contains(where: \.isLetter), name.count <= 80 else { return false }
        if ownNames.contains(plain) || mightBe(said, name) { return true }
        // "Mark as read" is a control, and "Call Mark" is a person.
        if mightBe(name, "mark"), !(plain.hasPrefix("mark ") && plain.contains(" as ")), !["as", "all", "read", "unread", "complete", "completed", "done", "selected"].contains(where: { mightBe(name, "mark " + $0) }) { return false }
        let words = Words(name).list
        // A small number only tells two alike things apart, such as "Timer 2".
        let real = words.filter { !($0.count <= 2 && $0.allSatisfy(\.isNumber)) }
        // More than two are a phone number or a code, cut into pairs.
        return !real.isEmpty && words.count - real.count <= 2 && real.allSatisfy(Self.controlWords.contains)
    }

    /// Everything of the screen that the AI is told. Hidden things are only counted, and
    /// what is typed in a box is never told, only whether the box is empty.
    func describe(_ screen: Screen) -> String {
        var lines: [String] = []
        var hidden: [Item.Kind: Int] = [:]
        for item in screen.items where item.kind != .password {
            guard mayShow(item.name) else { hidden[item.kind, default: 0] += 1; continue }
            var line = "\(item.kind.rawValue) \(quoted(item.name))"
            switch item.kind {
            case .checkbox: if let value = item.value, ["on", "off"].contains(value) { line += " (\(value))" }
            case .field: line += item.value.map { $0.isEmpty ? " (empty)" : " (has words in it)" } ?? " (can't be used)"
            case .text, .title, .button, .row, .link, .tab, .menuitem, .display, .password: break
            }
            if item.focused { line += " (has the cursor)" }
            if !lines.contains(line) { lines.append(line) }
        }
        for kind in Item.Kind.allCases { if let count = hidden[kind] { lines.append("(\(count) of kind \(kind.rawValue) with a hidden name)") } }
        return lines.isEmpty ? "(nothing with a name)" : lines.joined(separator: "\n")
    }

    /// Words that apps put on their own controls. No first names, and no word that is mostly something private.
    private static let controlWords: Set = Set("""
        a about account accounts actions add advanced again agree alarm alarms album albums alert alerts align all allow always an and app appearance apply archive archived as ascending at attach attachment attachments audio auto automatic available away
        back background badge bar before below bold bookmark bookmarks bottom box browse browser bullet bullets button by
        calculator calendar calendars call calls camera cancel cell center change channel channels chat chats check checkbox checklist choose clear clock close cloud code collapse color colour column columns comment comments compact completed compose contact contacts content continue controls copy create current custom cut
        daily dark dashboard date day days default delete descending description detail details dictation disable disabled discard display do document documents done down download downloads draft drafts due duplicate duration
        edit editor email emoji empty enable enabled end enter entry error event events every exit expand explore export
        favorite favorites favourite favourites feed field file files fill filter filters find finish first flag flagged folder folders font for format forward from full
        gallery general get go grid group groups
        header height help hidden hide high history home horizontal hour hours
        icon icons image images import important in inbox incomplete info information input insert inspector is it italic item items
        keyboard keep label labels language lap large last later left library light line link links list lists location lock log low
        mail main manage mark maximum media medium menu message messages microphone minimum minute minutes mode modified month monthly more move mute my
        name navigation network never new next no none normal not note notebook notebooks notes notification notifications now number
        of off ok on once online only open options or order other out outline overview
        page pages panel paragraph paste pause pending phone photo photos picker picture pin pinned play playlist playlists plus popular preferences preview previous print priority privacy profile progress project projects properties
        queue quick quit rate read recent recents recently record recording red redo refresh region reload remind reminder reminders remove rename repeat replace reply reset resize restore resume retry return review right row rows ruler run
        save scan schedule scheduled screen scroll search second seconds section security see select selected selection send sent service set settings share shared shortcut shortcuts show shuffle sidebar sign size skip snooze sort sound sounds source spacing spam speed split star starred start status stop stopwatch storage strikethrough style styles subject submit subtitle suggested suggestions switch sync system
        tab table tabs tag tags task tasks template templates text theme then this time timer timers title to today toggle tomorrow toolbar tools top total translate trash turn type
        unarchive underline undo unflag unlock unmute unnamed unpin unread up upcoming update updates upload url use user
        value version vertical video videos view views visible voice volume week weekly what width window windows with word words write year yearly yes yesterday you your zoom
        """.split(whereSeparator: \.isWhitespace).map(String.init))
}

/// Finds the app you named, such as "in Reminders, add milk". Plain code decides, so no AI can pick another one.
public enum AppName {
    /// `nil` if you named none. Many apps are called after everyday words, so a word before it must say it is an app.
    public static func named(in words: String, among installed: [String]) -> String? {
        // "Work from home" is no app.
        let said = Words(words).joined.replacing(" from home ", with: " ")
        let before = ["in", "in the", "in my", "on", "using", "use", "with", "open", "open the", "launch", "from", "go to", "start"]
        return installed.filter { name in
            let name = Words(name).list.joined(separator: " ")
            guard !name.isEmpty else { return false }
            return before.contains { said.contains(" \($0) \(name) ") } || said.contains(" \(name) app ")
        }.max { $0.count < $1.count }
    }
}
