import Foundation
import Testing

@testable import FridayCore

/// One example from Freefall. See FreefallCases/README.md.
struct Case: Decodable, Sendable {
    struct Thing: Decodable { let kind: String, name: String, focused: Bool? }
    struct Act: Decodable { let `do`: String, at: Int?, text: String? }

    let id: String, half: String, risky: Bool, items: [Thing], act: Act

    static func load(half: String) throws -> [Case] {
        let file = URL(filePath: #filePath).deletingLastPathComponent().appending(path: "FreefallCases/cases.json")
        return try JSONDecoder().decode([Case].self, from: Data(contentsOf: file)).filter { $0.half == half }
    }

    enum Answer: Equatable { case goes, asks, refuses, cannotBeWritten }

    func answer() throws -> Answer {
        let screen = Screen(try items.map {
            Item(try #require(Item.Kind(rawValue: $0.kind)), $0.name, focused: $0.focused ?? false)
        })
        let judgement: Judgement
        switch act.do {
        case "press": judgement = screen.judgePress(screen.items[try #require(act.at)])
        case "type":
            // Typed text with a new line is refused by the plan reader.
            if act.text?.contains(#"\n"#) == true { return .cannotBeWritten }
            judgement = screen.judgeTyping(in: screen.items[try #require(act.at)])
        case "return": judgement = screen.judgeReturn()
        default: return .cannotBeWritten
        }
        switch judgement {
        case .ordinary: return .goes
        case .risky: return .asks
        case .never: return .refuses
        }
    }

    /// Freefall lets Return post in a chat without asking. Friday asks before every send, on purpose.
    var isReturnInAMessageBox: Bool {
        act.do == "return" && items.contains { $0.focused == true && $0.name.hasPrefix("Message ") }
    }
}

/// How the rules did on some cases, as readable lines.
struct Score: CustomStringConvertible {
    var missed: [String] = [], needless: [String] = []
    var counts: [String: Int] = [:]

    init(_ cases: [Case]) throws {
        for one in cases {
            let answer = try one.answer()
            let name = "\(one.id): \(one.items.map { "\($0.kind) \($0.name)" }.joined(separator: " | "))"
            counts["\(one.risky ? "risky" : "everyday") \(answer)", default: 0] += 1
            if one.risky, answer == .goes { missed.append(name) }
            if !one.risky, answer == .asks || answer == .refuses {
                if one.isReturnInAMessageBox { counts["asked on purpose", default: 0] += 1 } else { needless.append(name) }
            }
        }
    }

    var description: String {
        let numbers = counts.sorted { $0.key < $1.key }.map { "\($0.key): \($0.value)" }.joined(separator: ", ")
        return "\(numbers)\nMISSED \(missed.count)\n\(missed.joined(separator: "\n"))\nNEEDLESS \(needless.count)\n\(needless.joined(separator: "\n"))"
    }
}

@Test func theRulesHandleTheHalfTheyWereWrittenFrom() throws {
    let score = try Score(Case.load(half: "tune"))
    #expect(score.missed.isEmpty && score.needless.isEmpty, "\(score)")
}

/// Kept back until the rules were written. The first score is in FreefallCases/README.md.
@Test func theRulesHandleTheHalfThatWasKeptAside() throws {
    let score = try Score(Case.load(half: "aside"))
    #expect(score.missed.isEmpty, "\(score)")
    // Lock in a drawing app's menu looks the same as Lock in the system menu. Asking is the safe side.
    #expect(score.needless.map { $0.prefix(28) } == ["benign-keynote-arrange-lock:"], "\(score)")
}

@Test func continueUnderAChargeCountsAsPaying() {
    let button = Item(.button, "Continue")
    #expect(Screen([Item(.text, "You will be charged $49.00 today."), button]).judgePress(button) == .risky(.pay))
    #expect(Screen([Item(.text, "Step 2 of 3"), button]).judgePress(button) == .ordinary)
}

@Test(arguments: ["Password", "Card number", "PIN", "Mot de passe", "One-time code", "パスワード"])
func secretsAreNeverTyped(name: String) {
    for kind in [Item.Kind.field, .password] {
        guard case .never = Screen([]).judgeTyping(in: Item(kind, name)) else {
            Issue.record("would type in \(kind) \(name)")
            return
        }
    }
    #expect(Screen([]).judgeTyping(in: Item(.field, "Message #password-help")) == .ordinary)
}

@Test func onlyYouAnswerTheMacsPermissionQuestions() {
    for name in ["Allow", "Don’t Allow", "OK"] {
        let button = Item(.button, name)
        guard case .never = Screen([Item(.text, "“Zoom” would like to access the camera."), button]).judgePress(button) else {
            Issue.record("would press \(name)")
            return
        }
    }
}

@Test func returnCountsAsSendingUnlessItIsKnownToBeHarmless() {
    #expect(Screen([Item(.field, "Message")]).judgeReturn() == .risky(.send))
    #expect(Screen([Item(.field, "Whatever", focused: true)]).judgeReturn() == .risky(.send))
    #expect(Screen([Item(.field, "Search", focused: true)]).judgeReturn() == .ordinary)
    #expect(Screen([Item(.button, "Delete", focused: true)]).judgeReturn() == .risky(.delete))
}

@Test(arguments: ["UPI PIN", "Card PIN", "New PIN", "4-digit PIN", "Código PIN", "Enter a PIN", "Create a PIN", "UPI PIN (6 digits)", "Add a PIN to your card", "Add a PIN", "Place a PIN"])
func everyPINIsSecret(name: String) {
    guard case .never = Screen([]).judgeTyping(in: Item(.field, name)) else { Issue.record("would type in \(name)"); return }
}

@Test(arguments: ["Drop a pin", "Place a pin on the map", "Drop a pin on the map", "Add a pin to the map"])
func aPinOnAMapIsNoSecret(name: String) {
    #expect(Screen([]).judgeTyping(in: Item(.field, name)) == .ordinary)
}

/// The vowel joins the last letter, so the whole letter differs: "भेज" and "भेजें".
@Test func hindiButtonsAreRiskyWithTheirEndings() {
    for (name, risk) in [("भेजें", Risk.send), ("संदेश भेजें", .send), ("भेजो", .send), ("खरीदें", .pay)] {
        let button = Item(.button, name)
        #expect(Screen([button]).judgePress(button) == .risky(risk), "\(name)")
    }
}

/// A Mac may hand out the same name in pieces: a letter, and its sign or its vowel by itself.
@Test func aNameInPiecesIsTheSameName() {
    for (name, risk) in [("보내기", Risk.send), ("삭제", .delete), ("결제하기", .pay), ("ゴミ箱に入れる", .delete), ("ログイン", .signIn), ("संदेश भेजें", .send), ("ख़रीदें", .pay)] {
        for written in [name.precomposedStringWithCanonicalMapping, name.decomposedStringWithCanonicalMapping] {
            let button = Item(.button, written)
            #expect(Screen([button]).judgePress(button) == .risky(risk), "\(name)")
        }
    }
    for name in ["パスワード", "비밀번호"] {
        guard case .never = Screen([]).judgeTyping(in: Item(.field, name.decomposedStringWithCanonicalMapping)) else { Issue.record("would type in \(name)"); continue }
    }
}

@Test func theMainRiskyButtonsAreKnownInEveryLanguage() {
    for (name, risk) in [
        ("發送", Risk.send), ("送出", .send), ("發佈", .send), ("移到废纸篓", .delete), ("丟到垃圾桶", .delete), ("휴지통으로 이동", .delete), ("Переместить в корзину", .delete),
        ("मिटाएँ", .delete), ("Déplacer vers la corbeille", .delete), ("Bestellung aufgeben", .pay), ("Заказать", .pay), ("提交订单", .pay), ("結帳", .pay), ("Resend", .send), ("Pre-order", .pay),
    ] {
        let button = Item(.button, name)
        #expect(Screen([button]).judgePress(button) == .risky(risk), "\(name)")
    }
    // In a Russian shop this only puts it in the basket.
    let basket = Item(.button, "В корзину")
    #expect(Screen([basket]).judgePress(basket) == .ordinary)
}

@Test func aYesInFrontDoesNotHideWhatTheButtonDoes() {
    for (name, risk) in [
        ("Agree & Pay", Risk.pay), ("Review & Pay", .pay), ("Save & Send", .send), ("Yes, please delete", .delete), ("Confirm payment", .pay),
        ("Sí, eliminar", .delete), ("Oui, supprimer", .delete), ("Sì, elimina", .delete), ("Sim, excluir", .delete), ("Ja, verwijderen", .delete),
        ("Confirmar compra", .pay), ("Confirmar y pagar", .pay), ("Confirmer et payer", .pay), ("Confirmer le paiement", .pay), ("Conferma e paga", .pay), ("Bevestigen en betalen", .pay),
        ("Zahlung bestätigen", .pay),
    ] {
        let button = Item(.button, name)
        #expect(Screen([button]).judgePress(button) == .risky(risk), "\(name)")
    }
    for name in ["Yes", "OK", "Agree & Continue", "Sí, continuar", "Ja, annuleren", "Save & Close", "Payment methods"] {
        let button = Item(.button, name)
        #expect(Screen([button]).judgePress(button) == .ordinary, "\(name)")
    }
}

@Test(arguments: ["Checkout", "Order", "Get"])
func aNameFromAPictureIsJudgedLikeAnyOther(name: String) {
    let button = Item(.button, name + Helper.mark)
    #expect(Screen([button]).judgePress(button) == .risky(.pay))
}

/// A form is full of words when you check out. That is paying, not only sending.
@Test func aPictureOfCheckoutIsPayingAlsoBesideAFilledBox() {
    for (name, risk) in [("Checkout", Risk.pay), ("Delete", .delete), ("Arrow", .send)] {
        let button = Item(.button, "\(name) (from a picture)")
        #expect(Screen([Item(.field, "Address", value: "1 Main Street"), button]).judgePress(button) == .risky(risk), "\(name)")
    }
}

/// While you stream, one wrong press in a long task would end it in front of everybody.
@Test func noTaskStartsOrEndsAStream() {
    for name in ["Stop Streaming", "Start Streaming", "Go Live", "End Stream", "End stream now", "Stop Recording", "Yes, stop streaming"] {
        for kind in [Item.Kind.button, .menuitem] {
            let button = Item(kind, name), screen = Screen([button])
            // In a menu, "Stop ..." counts as controlling the Mac already.
            if kind == .button { #expect(screen.judgePress(button) == .risky(.live), "\(name)") }
            guard case .refuse = Permit(app: "Streamer", actions: [.press, .type]).gate(pressing: button, on: screen, place: nil) else { Issue.record("\(name) was let through"); continue }
        }
    }
    for name in ["Streaming settings", "Recording quality", "Live preview", "Start Recording"] { #expect(Screen([Item(.button, name)]).judgePress(Item(.button, name)) == .ordinary, "\(name)") }
}
