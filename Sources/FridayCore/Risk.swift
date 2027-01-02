/// Things Friday must ask about, every time.
public enum Risk: String, CaseIterable, Sendable {
    case send, delete, pay
    case signIn = "sign in"
    /// Restart, log out, lock and the like.
    case system = "control the Mac"
    /// Others are watching, and what was on air can't be taken back.
    case live = "start or stop a stream, or end a recording"
}

/// What the screen says about one action. The plan has no say in it, because an AI wrote the plan.
enum Judgement: Equatable {
    case ordinary
    case risky(Risk)
    /// No permit can allow it.
    case never(String)
}

extension Screen {
    /// Whether something is written in a box, other than what is searched for. A box that can't be read may hold words too.
    var holdsWords: Bool { items.contains { $0.kind == .field && $0.value?.isEmpty != true && !RiskyWords.isSearch(Words($0.name)) } }

    /// Judges a press from the thing's own name and the words around it.
    func judgePress(_ item: Item) -> Judgement {
        // An arrow that only a picture named may send what stands in a box.
        let mayBeSend = item.name.hasSuffix(Helper.mark) && holdsWords
        switch item.kind {
        case .button, .link, .menuitem: break
        // Opening a row or a tab called "Payments" pays nothing.
        case .row, .tab, .checkbox, .text, .title, .field, .display, .password: return .ordinary
        }
        // "Checkout (from a picture)" is still Checkout.
        var item = item
        if item.name.hasSuffix(Helper.mark) { item.name.removeLast(Helper.mark.count) }
        let around = items.filter { $0.kind == .text || $0.kind == .title }.map(\.name)
        if around.contains(where: isPermissionQuestion) { return .never("the Mac is asking for a permission, and only you may answer") }

        let name = Words(item.name.replacing("&", with: " and "))
        if let risk = RiskyWords.risk(ofPressing: name, isMenu: item.kind == .menuitem) { return .risky(risk) }
        if namesAPrice(item.name) { return .risky(.pay) }
        // "Continue" means nothing by itself, so the words around it decide.
        if RiskyWords.goesAhead(name) {
            for text in around {
                if let risk = RiskyWords.risk(ofGoingAheadUnder: Words(text)) { return .risky(risk) }
                if namesAPrice(text) { return .risky(.pay) }
            }
        }
        // Last, because paying and deleting ask for more than sending does.
        return mayBeSend ? .risky(.send) : .ordinary
    }

    func judgeTyping(in item: Item) -> Judgement {
        if item.kind == .password { return .never("it is a password box") }
        return RiskyWords.isSecret(Words(item.name)) ? .never("\(quoted(item.name)) asks for something secret") : .ordinary
    }

    /// Return acts on whatever has the keyboard. Unless that is known to be harmless, it counts as sending.
    func judgeReturn() -> Judgement {
        let focused = items.filter(\.focused)
        guard focused.count == 1 else { return .risky(.send) }
        switch focused[0].kind {
        case .button, .link, .menuitem: return judgePress(focused[0])
        case .field:
            let name = Words(focused[0].name)
            // In a note, Return only starts a new line.
            return RiskyWords.isSearch(name) || name.start(with: "note") ? .ordinary : .risky(.send)
        case .password: return .risky(.signIn)
        case .row, .tab, .checkbox, .text, .title, .display: return .risky(.send)
        }
    }

    /// The Mac's own questions name an app in curly quotes: “Zoom” would like to access the camera.
    private func isPermissionQuestion(_ text: String) -> Bool {
        guard text.hasPrefix("“"), let end = text.firstIndex(of: "”") else { return false }
        let rest = folded(String(text[text.index(after: end)...]))
        return rest.hasPrefix("would like") || rest.hasPrefix("wants")
    }
}

/// An amount of money, such as "$4.99" or "40 €".
private func namesAPrice(_ text: String) -> Bool {
    let isMoney = { (scalar: Unicode.Scalar) in scalar.properties.generalCategory == .currencySymbol }
    let scalars = Array(text.unicodeScalars.filter { !$0.properties.isWhitespace })
    return scalars.indices.contains { place in
        guard isMoney(scalars[place]) else { return false }
        let after = place + 1 < scalars.count && scalars[place + 1].properties.numericType != nil
        let before = place > 0 && scalars[place - 1].properties.numericType != nil
        return after || before
    }
}

/// A name cut into plain words: no capitals, accents or punctuation.
struct Words {
    let list: [String]
    let joined: String

    init(_ text: String) {
        list = folded(text).split(whereSeparator: { !$0.isLetter && !$0.isNumber }).map(String.init)
        joined = " " + list.joined(separator: " ") + " "
    }

    func start(with phrase: String) -> Bool { joined.hasPrefix(" \(phrase) ") }
    func hold(_ phrase: String) -> Bool { joined.contains(" \(phrase) ") }
    func are(_ phrase: String) -> Bool { joined == " \(phrase) " }
    /// For languages written without spaces. By code points: in Hindi a vowel joins the letter before it, and then that is another letter.
    func holdPart(_ part: String) -> Bool {
        // The dot of ख़ is often left out.
        func points(_ text: String) -> [Unicode.Scalar] { text.unicodeScalars.filter { $0 != "\u{93C}" } }
        return points(joined).contains(points(folded(part)))
    }
}

/// The words, in English, Spanish, French, German, Italian, Portuguese and Dutch, with
/// the main ones in Japanese, Chinese, Korean, Russian and Hindi. Written without accents.
///
/// A language that isn't here is a gap: its Send button would not be recognised.
enum RiskyWords {
    private struct List {
        let risk: Risk
        /// The name begins with one of these.
        var starts: [String] = []
        /// The name is exactly one of these.
        var exactly: [String] = []
        /// The name has one of these anywhere. German puts the verb last.
        var anywhere: [String] = []
        /// As `anywhere`, for languages without spaces.
        var parts: [String] = []
    }

    private static let presses: [List] = [
        List(
            risk: .pay,
            starts: [
                "buy", "purchase", "pay", "place order", "place your order", "place my order", "order now", "order and pay",
                "submit order", "complete order", "complete purchase", "checkout now", "check out now", "proceed to checkout", "tip", "subscribe", "start subscription",
                "start free trial", "start trial", "upgrade now", "upgrade to", "book now", "book and pay", "reserve now", "pre order", "preorder", "donate",
                "rent now", "send money", "transfer", "make payment", "confirm payment", "renew", "top up", "add funds",
                "acheter", "achetez", "payer", "payez", "commander", "passer la commande", "passer commande", "s abonner", "valider la commande", "confirmer le paiement", "confirmer la commande",
                "comprar", "compra", "pagar", "realizar pedido", "hacer pedido", "tramitar pedido", "suscribirse", "suscribirme", "confirmar pago", "confirmar pedido", "confirmar pagamento",
                "acquista", "compra ora", "paga", "ordina", "effettua ordine", "invia ordine", "abbonati", "conferma pagamento", "conferma acquisto", "conferma ordine",
                "finalizar compra", "finalizar pedido", "fazer pedido", "assinar", "assine",
                "koop", "kopen", "betaal", "betalen", "bestellen", "bestelling plaatsen", "abonneren",
            ],
            exactly: ["checkout", "check out", "get", "order", "upgrade", "rent", "obtenir", "obtener", "laden", "ottieni", "obter"],
            anywhere: ["bestellung aufgeben", "kaufen", "bezahlen", "zahlen", "bestellen", "zahlungspflichtig", "abonnieren", "kostenpflichtig", "zahlung bestatigen"],
            parts: ["購入", "買う", "支払", "注文を確定", "注文する", "购买", "購買", "付款", "支付", "下单", "下單", "提交订单", "提交訂單", "结账", "結帳", "结算", "結算", "구매", "결제", "주문하기", "купить", "оплатить", "оформить заказ", "заказать", "खरीद", "भुगतान"]),
        List(
            risk: .delete,
            starts: [
                "delete", "remove", "erase", "trash", "discard", "clear all", "clear history", "clear data", "empty", "wipe", "uninstall",
                "destroy", "reset all", "factory reset", "format", "close account", "deactivate", "don t save",
                "supprimer", "supprimez", "effacer", "vider", "corbeille", "retirer", "mettre a la corbeille", "deplacer vers la corbeille", "placer dans la corbeille", "desinstaller",
                "eliminar", "elimina", "borrar", "quitar", "vaciar", "descartar", "mover a la papelera", "trasladar a la papelera", "desinstalar",
                "cancella", "rimuovi", "svuota", "sposta nel cestino", "disinstalla", "scarta",
                "excluir", "apagar", "remover", "esvaziar", "mover para o lixo", "mover para a lixeira",
                "verwijder", "verwijderen", "wis", "wissen",
            ],
            anywhere: ["loschen", "entfernen", "verwerfen", "deinstallieren", "leeren", "papierkorb", "permanently", "move to trash", "move to bin", "to trash", "to bin", "prullenbak"],
            parts: ["削除", "消去", "ゴミ箱", "删除", "刪除", "清空", "废纸篓", "垃圾桶", "삭제", "휴지통", "удалить", "очистить", "переместить в корзину", "हटा", "मिटा"]),
        List(
            risk: .send,
            starts: [
                "send", "resend", "submit", "post", "publish", "tweet", "share now", "reply now", "forward now", "invite", "call",
                "envoyer", "envoyez", "publier", "soumettre", "valider", "repondre et envoyer",
                "enviar", "envia", "envie", "publicar", "mandar",
                "invia", "inviare", "pubblica", "manda", "submeter", "postar",
                "verstuur", "versturen", "verzend", "verzenden", "stuur", "plaatsen", "indienen",
            ],
            anywhere: ["senden", "absenden", "abschicken", "schicken", "veroffentlichen", "einreichen", "posten"],
            parts: ["送信", "送る", "投稿", "发送", "發送", "傳送", "送出", "发布", "發布", "發佈", "提交", "보내기", "전송", "게시", "отправить", "опубликовать", "भेज"]),
        List(
            risk: .signIn,
            starts: [
                "sign in", "log in", "login", "authorize", "authorise", "grant access", "approve access",
                "se connecter", "connexion", "autoriser",
                "iniciar sesion", "acceder", "autorizar", "accedi", "autorizza",
                "entrar", "iniciar sessao", "fazer login", "inloggen", "aanmelden",
            ],
            anywhere: ["anmelden", "einloggen", "autorisieren"],
            parts: ["ログイン", "サインイン", "登录", "登入", "로그인", "войти", "लॉग इन", "साइन इन"]),
        List(
            risk: .live,
            starts: [
                "go live", "end live", "stop live", "start live", "start stream", "stop stream", "end stream", "start streaming", "stop streaming", "end streaming",
                "start broadcast", "stop broadcast", "end broadcast", "start broadcasting", "stop broadcasting", "stop recording", "end recording",
            ]),
        List(
            risk: .system,
            starts: [
                "force quit", "shut down", "restart now", "restart computer", "restart mac", "lock screen", "erase all content",
                "forcer a quitter", "eteindre", "forzar salida", "apagar equipo", "uscita forzata", "spegni", "desligar", "forcar encerrar",
            ],
            anywhere: ["sofort beenden", "herunterfahren", "ausschalten"],
            parts: ["強制終了", "シャットダウン", "システム終了", "강제 종료", "强制退出", "关机"]),
    ]

    /// A web game may have a Restart button. In a menu, these words are about the computer.
    private static let menus = List(
        risk: .system,
        starts: [
            "restart", "reboot", "sleep", "lock", "shutdown", "power off", "hibernate", "sign out", "log out", "switch user",
            "redemarrer", "suspendre", "verrouiller", "fermer la session", "veille", "reiniciar", "bloquear", "suspender", "reposo", "cerrar sesion", "apagar",
            "riavvia", "blocca", "stop", "logout", "bloquear tela", "repouso", "encerrar sessao", "opnieuw opstarten", "vergrendel",
        ],
        anywhere: ["neu starten", "neustart", "neustarten", "sperren", "ruhezustand", "abmelden"],
        parts: ["再起動", "スリープ", "ロック", "重新启动", "重新開機", "重启", "睡眠", "锁定", "재시동", "잠자기", "잠금", "перезагрузить", "сон", "заблокировать"])

    /// Words people put before the real verb.
    private static let lead = ["yes", "ok", "please", "confirm", "confirm and", "review and", "agree and", "accept and", "continue and", "save and", "continue to",
        "si", "oui", "sim", "ja", "confirmar", "confirmar y", "confirmar e", "confirmer", "confirmer et", "conferma", "conferma e", "bevestigen en"]

    static func risk(ofPressing name: Words, isMenu: Bool) -> Risk? {
        if isMenu, matches(menus, name) { return .system }
        var names = [name], place = 0
        // "Yes, please delete" has two of them.
        while place < names.count {
            for words in lead where names[place].start(with: words) { names.append(Words(String(names[place].joined.dropFirst(words.count + 1)))) }
            place += 1
        }
        for list in presses where names.contains(where: { matches(list, $0) }) { return list.risk }
        return nil
    }

    private static func matches(_ list: List, _ name: Words) -> Bool {
        list.starts.contains(where: name.start) || list.exactly.contains(where: name.are)
            || list.anywhere.contains(where: name.hold) || list.parts.contains(where: name.holdPart)
    }

    /// Buttons that say "go on" without saying what will happen.
    static func goesAhead(_ name: Words) -> Bool {
        [
            "continue", "confirm", "ok", "okay", "yes", "next", "proceed", "agree", "i agree", "accept", "done", "finish", "go", "allow", "start", "complete",
            "continuer", "confirmer", "oui", "suivant", "accepter", "terminer", "continuar", "confirmar", "si", "siguiente", "aceptar",
            "weiter", "bestatigen", "ja", "fortfahren", "akzeptieren", "fertig", "continua", "conferma", "avanti", "accetta",
            "sim", "seguinte", "avancar", "aceitar", "concluir", "doorgaan", "bevestigen", "volgende",
        ].contains(where: name.start) || ["続ける", "確認", "はい", "次へ", "继续", "确认", "確定", "확인", "계속", "продолжить", "подтвердить", "да", "जारी", "पुष्टि"].contains(where: name.holdPart)
    }

    static func risk(ofGoingAheadUnder text: Words) -> Risk? {
        let pay = [
            "charged", "be billed", "order total", "total due", "amount due", "you will pay", "you ll pay", "payment of", "your card", "purchase", "subscription will", "per month", "per year", "non refundable",
            "sera debite", "serez debite", "serez facture", "montant total", "total de la commande", "votre carte", "achat",
            "se te cobrara", "se le cobrara", "se cobrara", "total del pedido", "tu tarjeta", "su tarjeta", "compra",
            "belastet", "abgebucht", "gesamtbetrag", "gesamtsumme", "ihre karte", "kauf", "berechnet",
            "addebitato", "addebitati", "addebito", "totale ordine", "totale dell ordine", "tua carta", "acquisto",
            "sera cobrado", "cobranca", "cobrados", "total do pedido", "seu cartao", "in rekening", "totaalbedrag",
        ]
        let delete = [
            "delete", "deleted", "erase", "erased", "permanently", "cannot be undone", "can t be undone", "be removed", "be lost", "lose your",
            "supprimer", "supprimes", "supprime", "definitivement", "irreversible", "eliminar", "eliminara", "eliminaran", "borrar", "permanentemente", "no se puede deshacer",
            "loschen", "geloscht", "endgultig", "nicht ruckgangig", "eliminare", "eliminati", "definitivamente", "non puo essere annullata",
            "excluir", "excluidos", "apagar", "nao pode ser desfeita", "verwijderen", "verwijderd",
        ]
        let send = ["send this", "will be sent", "send to", "be published", "sera envoye", "envoyer ce", "se enviara", "wird gesendet", "verra inviato", "sera enviado"]
        if pay.contains(where: text.hold) || ["請求", "支払", "扣款", "付款", "결제", "списан", "оплат", "शुल्क"].contains(where: text.holdPart) { return .pay }
        if delete.contains(where: text.hold) || ["削除", "删除", "刪除", "삭제", "удал", "हटा"].contains(where: text.holdPart) { return .delete }
        if send.contains(where: text.hold) { return .send }
        return nil
    }

    static func isSearch(_ name: Words) -> Bool {
        let words = [
            "search", "find", "filter", "address bar", "url", "spotlight", "recherche", "rechercher", "chercher", "filtrer",
            "buscar", "busqueda", "busca", "filtrar", "suche", "suchen", "suchleiste", "adressleiste", "adresszeile", "filtern",
            "cerca", "ricerca", "pesquisa", "pesquisar", "procurar", "zoeken", "zoek", "zoekbalk",
        ]
        // "Message #search-team" is a message box.
        if isMessage(name) { return false }
        return words.contains(where: name.hold) || ["検索", "搜索", "搜尋", "검색", "поиск", "खोज"].contains(where: name.holdPart)
    }

    private static func isMessage(_ name: Words) -> Bool {
        ["message", "reply", "comment", "nachricht", "mensaje", "messaggio", "mensagem", "bericht"].contains(where: name.start)
    }

    static func isSecret(_ name: Words) -> Bool {
        if isMessage(name) || isSearch(name) { return false }
        let anywhere = [
            "password", "passcode", "passphrase", "one time code", "verification code", "security code", "authentication code", "2fa code", "otp",
            "card number", "credit card", "debit card", "cvv", "cvc", "iban", "routing number", "bank account", "account number",
            "social security", "ssn", "passport number", "recovery key", "recovery phrase", "secret key", "api key", "private key",
            "mot de passe", "code de verification", "code de securite", "numero de carte", "code a usage unique",
            "contrasena", "codigo de verificacion", "codigo de seguridad", "numero de tarjeta",
            "passwort", "kennwort", "kartennummer", "sicherheitscode", "bestatigungscode", "einmalcode", "prufnummer",
            "codice di verifica", "codice di sicurezza", "numero di carta", "numero della carta",
            "senha", "codigo de verificacao", "codigo de seguranca", "numero do cartao", "wachtwoord", "kaartnummer",
        ]
        // "Add a PIN to your card" is a secret, "Add a pin to the map" is a place. "Add a PIN" alone may be either, so it is a secret.
        let isOnAMap = ["drop a pin", "drop pin", "pin to the map", "pin on the map"].contains(where: name.hold)
        return anywhere.contains(where: name.hold) || name.hold("pin") && !isOnAMap || name.start(with: "enter pin") || name.hold("pin code") || name.hold("your pin")
            || ["パスワード", "暗証番号", "カード番号", "密码", "密碼", "卡号", "비밀번호", "카드 번호", "пароль", "номер карты", "पासवर्ड"].contains(where: name.holdPart)
    }
}
