import FluidAudio
import Foundation
import NaturalLanguage

/// What can hear you on this device, without internet.
public enum LocalEars: String, CaseIterable, Sendable {
    /// Small and fast.
    case parakeet
    /// Bigger, and makes fewer mistakes.
    case ultra

    var version: AsrModelVersion { self == .ultra ? .ultra : .redux }
    /// `nil`: where the library keeps it, which other programs may share.
    var folder: URL? { self == .ultra ? LocalModels.folder.appending(path: "parakeet-ultra") : nil }
}

/// What can speak on this device, without internet.
public enum LocalVoice: String, CaseIterable, Sendable {
    case kokoro, phonon, supertonic
    #if os(macOS)
    /// Your own, if it is on this Mac.
    case ru
    #endif

    /// The voices to pick from, best first.
    public var voices: [(id: String, name: String, about: String)] {
        switch self {
        case .kokoro: KokoroMouth.voices
        case .phonon: PhononMouth.voices
        case .supertonic: SupertonicMouth.voices
        #if os(macOS)
        case .ru: Ru.voices
        #endif
        }
    }

    public func mouth() -> any Mouth {
        switch self {
        case .kokoro: KokoroMouth()
        case .phonon: PhononMouth()
        case .supertonic: SupertonicMouth()
        #if os(macOS)
        case .ru: VoiceHelper(.ru, program: Ru.program, arguments: [])
        #endif
        }
    }

    /// Only the files; getting ready to speak comes after. Kokoro brings its own files when it starts, and Ru is yours.
    public func download(_ progress: @escaping @Sendable (Double) -> Void) async throws {
        try FileManager.default.createDirectory(at: LocalModels.folder, withIntermediateDirectories: true)
        switch self {
        case .kokoro: break
        #if os(macOS)
        case .ru: break
        #endif
        case .phonon: _ = try await PocketTtsSmallDownloader.ensurePack(.phonon31m, directory: LocalModels.folder) { progress($0.fractionCompleted) }
        case .supertonic:
            try await Supertonic3ResourceDownloader.ensureModels(directory: LocalModels.folder, veVariant: "ane-int6") { progress($0.fractionCompleted) }
            for voice in SupertonicMouth.voices { if let voice = Supertonic3Voice(name: voice.id) { try await Supertonic3ResourceDownloader.downloadVoiceStyle(voice, directory: LocalModels.folder) } }
        }
    }
}

public enum LocalModels {
    /// Friday's own place, so that removing a model here takes it from nobody else.
    nonisolated(unsafe) public static var folder = URL.applicationSupportDirectory.appending(path: "Friday/Models")

    /// Where the files of a model are, whether they are there or not.
    public static func place(of id: String) -> URL? {
        switch id {
        case "parakeet": AsrModels.defaultCacheDirectory(for: .redux)
        case "ultra": LocalEars.ultra.folder
        case "kokoro": Self.shared.appending(path: "fluidaudio/Models/kokoro-82m-coreml")
        case "phonon": folder.appending(path: "Models/pocket-tts")
        case "supertonic": folder.appending(path: "supertonic-3")
        default: nil
        }
    }

    public static func isHere(_ id: String) -> Bool {
        if let ears = LocalEars(rawValue: id) { return ParakeetEars.isHere(ears) }
        #if os(macOS)
        if id == LocalVoice.ru.rawValue { return Ru.isHere }
        #endif
        return place(of: id).map { FileManager.default.fileExists(atPath: $0.path) } ?? false
    }

    #if os(macOS)
    private static let shared = URL.homeDirectory.appending(path: ".cache")
    #else
    private static let shared = URL.applicationSupportDirectory
    #endif

    /// To the Trash, so a mistake can be taken back. An iPhone has none.
    public static func remove(_ id: String) throws {
        guard let place = place(of: id), FileManager.default.fileExists(atPath: place.path) else { return }
        #if os(macOS)
        try FileManager.default.trashItem(at: place, resultingItemURL: nil)
        #else
        try FileManager.default.removeItem(at: place)
        #endif
    }
}

/// Phonon: small, English only, made by Gradium.
actor PhononMouth: Mouth {
    private var manager: PocketTtsSmallManager?

    static let voices: [(id: String, name: String, about: String)] = [
        ("en_us_Zoey", "Zoey", "Friendly, American"), ("en_us_Easton", "Easton", "Easy, American"), ("en_gb_Maeve", "Maeve", "British"), ("default", "Phonon", "Its own voice"),
    ]

    func load(_ progress: @escaping @Sendable (Double) -> Void) async throws {
        guard manager == nil else { return }
        let new = PocketTtsSmallManager(model: .phonon31m)
        try await new.initialize(directory: LocalModels.folder) { progress($0.fractionCompleted) }
        manager = new
    }

    func say(_ text: String, voice: String, speed: Double) async throws -> (samples: [Float], rate: Double) {
        try await load { _ in }
        guard let manager else { return ([], 24000) }
        let known = Self.voices.contains { $0.id == voice }
        return (try await manager.synthesizeSamples(text: text, voice: known ? voice : Self.voices[0].id), 24000)
    }
}

/// Supertonic 3: 31 languages, Hindi too.
actor SupertonicMouth: Mouth {
    private var manager: Supertonic3Manager?
    private var styles: [String: Supertonic3VoiceStyle] = [:]

    static let voices: [(id: String, name: String, about: String)] = [
        ("F1", "Woman 1", "31 languages"), ("F2", "Woman 2", "31 languages"), ("F3", "Woman 3", "31 languages"), ("M1", "Man 1", "31 languages"), ("M2", "Man 2", "31 languages"), ("M3", "Man 3", "31 languages"),
    ]

    func load(_ progress: @escaping @Sendable (Double) -> Void) async throws {
        guard manager == nil else { return }
        manager = try await Supertonic3Manager.downloadAndCreate(cacheDirectory: LocalModels.folder)
        progress(1)
    }

    func say(_ text: String, voice: String, speed: Double) async throws -> (samples: [Float], rate: Double) {
        try await load { _ in }
        guard let manager else { return ([], 44100) }
        let picked = Supertonic3Voice(name: voice) ?? .f1
        let style: Supertonic3VoiceStyle
        if let known = styles[picked.rawValue] { style = known } else {
            style = try await Supertonic3ResourceDownloader.loadVoiceStyle(picked, directory: LocalModels.folder)
            styles[picked.rawValue] = style
        }
        let said = try await manager.synthesize(text: text, language: Self.language(of: text), style: style, speed: Float(1.05 * speed))
        return (said.samples, Double(Supertonic3Constants.sampleRate))
    }

    /// It must be told the language. Short words say little about it, so then it is English.
    static func language(of text: String) -> String {
        let guess = NLLanguageRecognizer()
        guess.languageConstraints = Supertonic3Constants.availableLanguages.filter { $0 != "na" }.map { NLLanguage($0) }
        guess.languageHints = [.english: 0.6]
        guess.processString(text)
        guard let best = guess.languageHypotheses(withMaximum: 1).first, best.value > 0.6 else { return "en" }
        return best.key.rawValue
    }
}
