import CryptoKit
import Foundation
import FridayCore

/// What the iPhone says to the Mac.
public enum ToMac: Codable, Equatable, Sendable {
    /// The first thing said. The Mac takes nothing before it. `plays`: it can play what the Mac says. An older iPhone doesn't say.
    case hello(version: Int, phone: String, plays: Bool? = nil)
    /// Do this, as if you had said it to the Mac.
    case ask(id: Int, said: String)
    /// Only a question for the Mac's AI, with a picture or without. Nothing is pressed.
    case think(id: Int, system: String, prompt: String, png: Data?)
    /// Your yes or no. `question` says to what, so a late yes never answers the next one.
    case yes(id: Int, question: Int, Bool)
    /// Your words, or nothing if you had none.
    case words(id: Int, question: Int, String?)
    case stop(id: Int)
    /// Say this with a voice that only the Mac has, and send the sound. Without words: only get ready.
    case say(id: Int, String, voice: String, speed: Double)
    /// Enough of that.
    case hush(id: Int)
}

/// And the answers.
public enum ToPhone: Codable, Equatable, Sendable {
    case hello(version: Int, mac: String, brain: String)
    case doing(id: Int, String)
    case step(id: Int, String)
    /// Something in several apps: the whole list, each time a line of it changes. Only for an iPhone that knows it.
    case list(id: Int, [Errand.Line])
    /// Waits for a yes. No answer is a no.
    /// `byHand`: a spoken yes isn't enough. An older Mac doesn't say.
    case agree(id: Int, question: Int, title: String, message: String?, yes: String, byHand: Bool? = nil)
    case missing(id: Int, question: Int, String)
    /// The Mac is locked, so nothing can be pressed. A plain question can still be answered.
    case locked(id: Int)
    case ended(id: Int, words: String, went: Bool)
    /// What is left of your Claude plan, if the Mac knows it.
    case plan(PlanUse)
    /// The voices that only this Mac has. Only for an iPhone that can play them, and only after this it may ask for one.
    case voices([MacVoice])
    /// A piece of what it says, as it is made.
    case sound(id: Int, Data, rate: Double)
    case said(id: Int, went: Bool)
}

/// A voice on your Mac that is too big for an iPhone.
public struct MacVoice: Codable, Equatable, Identifiable, Sendable {
    public let id: String, name: String, about: String
    public init(id: String, name: String, about: String) { (self.id, self.name, self.about) = (id, name, about) }
}

/// Sound on its way: two bytes for each number, half of what they need in memory. Nobody hears the difference.
public enum SmallSound {
    public static func pack(_ samples: [Float]) -> Data { samples.map { Int16((max(-1, min(1, $0)) * 32767).rounded()).littleEndian }.withUnsafeBytes { Data($0) } }
    public static func read(_ data: Data) -> [Float] { stride(from: data.startIndex, to: data.endIndex - 1, by: 2).map { Float(Int16(bitPattern: UInt16(data[$0]) | UInt16(data[$0 + 1]) << 8)) / 32767 } }
}

/// 2: lists.
public let linkVersion = 2
/// What the Mac still talks to.
public let linkVersions = 1...2

extension ToPhone {
    /// The oldest iPhone app that understands it. One that doesn't would hang up.
    public var since: Int { if case .list = self { 2 } else { 1 } }
}

/// One secret for one iPhone. It travels once, from the Mac's screen to the phone's camera, never over the network.
public struct Pairing: Equatable, Sendable {
    public let secret: Data
    public let mac: String

    public init(mac: String) {
        secret = SymmetricKey(size: .bits256).withUnsafeBytes { Data($0) }
        self.mac = String(mac.prefix(40))
    }

    /// What the picture code says.
    public var code: String {
        var parts = URLComponents()
        (parts.scheme, parts.host) = ("friday-pair", "1")
        parts.queryItems = [.init(name: "key", value: secret.base64EncodedString().replacing("+", with: "-").replacing("/", with: "_").replacing("=", with: "")), .init(name: "mac", value: mac)]
        return parts.string ?? ""
    }

    public init?(code: String) {
        guard code.count < 300, let parts = URLComponents(string: code.trimmingCharacters(in: .whitespacesAndNewlines)), parts.scheme == "friday-pair", parts.host == "1" else { return nil }
        func value(_ name: String) -> String? { parts.queryItems?.first { $0.name == name }?.value }
        guard let key = value("key")?.replacing("-", with: "+").replacing("_", with: "/"), let secret = Data(base64Encoded: key + String(repeating: "=", count: (4 - key.count % 4) % 4)), secret.count == 32 else { return nil }
        (self.secret, mac) = (secret, String((value("mac") ?? "Mac").prefix(40)))
    }

    /// The name on the network. It tells the phone which Mac is yours, and tells others nothing.
    public var place: String { "friday-" + SHA256.hash(data: Data("place".utf8) + secret).prefix(6).map { String(format: "%02x", $0) }.joined() }
    /// The key of the line. The secret itself is never used for two things.
    var lineKey: Data { HKDF<SHA256>.deriveKey(inputKeyMaterial: SymmetricKey(data: secret), info: Data("friday line 1".utf8), outputByteCount: 32).withUnsafeBytes { Data($0) } }
}
