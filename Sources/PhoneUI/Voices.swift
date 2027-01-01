import FridayCore
import Foundation
import Observation
import PhoneKit
import SwiftUI
import Voice

/// The lifelike voices that can be added to this iPhone. In the settings such a voice is written "supertonic:F1".
@MainActor @Observable
final class PhoneVoices {
    static let shared = PhoneVoices()
    enum State: Equatable { case absent, coming(Double?), here }
    static let all: [(model: LocalVoice, name: String, about: String, size: String)] = [
        (.supertonic, "Supertonic", "31 languages, Hindi too", "220 MB"), (.phonon, "Phonon", "Small and quick, English", "175 MB"), (.kokoro, "Kokoro", "The most natural, English. Needs a newer iPhone", "750 MB"),
    ]

    private(set) var states: [LocalVoice: State]
    /// Why the voice you chose didn't speak, the last time it didn't.
    private(set) var trouble: String?
    @ObservationIgnored private var warm: (model: LocalVoice, mouth: any Mouth)?
    /// One at a time. Two would need the room twice.
    @ObservationIgnored private var loading: (model: LocalVoice, task: Task<any Mouth, any Error>)?
    @ObservationIgnored private var getting: Task<Void, Never>?
    /// A voice too big for this iPhone would end the app, again and again. Once can have other reasons: you swiped Friday away just then.
    private static let trying = "voice.trying", ended = "voice.ended"
    @ObservationIgnored private var broken: LocalVoice?
    /// Longer than this, nobody waits for an answer.
    private static let patience = 20.0

    private init() {
        states = Dictionary(uniqueKeysWithValues: LocalVoice.allCases.map { ($0, LocalModels.isHere($0.rawValue) && UserDefaults.standard.bool(forKey: "voice.\($0.rawValue)") ? .here : .absent) })
        let kept = UserDefaults.standard
        guard let id = kept.string(forKey: Self.trying), let model = LocalVoice(rawValue: id) else { return }
        kept.removeObject(forKey: Self.trying)
        kept.set(kept.integer(forKey: Self.ended) + 1, forKey: Self.ended)
        guard kept.integer(forKey: Self.ended) > 1 else { return }
        broken = model
        trouble = "That voice was too much for this iPhone twice, so Apple's speaks. Tap the voice to try it again"
    }

    static func read(_ voice: String) -> (model: LocalVoice, voice: String)? {
        let parts = voice.split(separator: ":", maxSplits: 1).map(String.init)
        guard parts.count == 2, let model = LocalVoice(rawValue: parts[0]), model.voices.contains(where: { $0.id == parts[1] }) else { return nil }
        return (model, parts[1])
    }

    /// What to call it in a sentence.
    static func name(_ voice: String) -> String { read(voice).flatMap { (model, id) in model.voices.first { $0.id == id }?.name } ?? "Apple's voice" }

    func get(_ model: LocalVoice, then: @escaping () -> Void) {
        guard states[model] == .absent, getting == nil else { return }
        states[model] = .coming(nil); tryAgain()
        getting = Task {
            do {
                try await model.download { part in Task { @MainActor in if case .coming = self.states[model] { self.states[model] = .coming(part) } } }
                states[model] = .coming(nil)
                _ = try await load(model)
                UserDefaults.standard.set(true, forKey: "voice.\(model.rawValue)")
                // It can be had again, so it needn't fill your backup.
                if var place = LocalModels.place(of: model.rawValue) { var how = URLResourceValues(); how.isExcludedFromBackup = true; try? place.setResourceValues(how) }
                states[model] = .here
                then()
            } catch {
                states[model] = .absent
                trouble = "That didn't work. \(error.localizedDescription)"
            }
            getting = nil
        }
    }

    func remove(_ model: LocalVoice) {
        if warm?.model == model { warm = nil }
        do { try LocalModels.remove(model.rawValue); UserDefaults.standard.removeObject(forKey: "voice.\(model.rawValue)"); states[model] = .absent } catch { trouble = "I couldn't remove it" }
    }

    /// You picked one by hand, so what went wrong before doesn't count.
    func tryAgain() { (broken, trouble) = (nil, nil); UserDefaults.standard.removeObject(forKey: Self.ended) }

    /// If iOS ends the app now, that isn't the voice's fault.
    func wentAway() { UserDefaults.standard.removeObject(forKey: Self.trying) }

    private func load(_ model: LocalVoice) async throws -> any Mouth {
        if let warm, warm.model == model { return warm.mouth }
        if let loading {
            if loading.model == model { return try await loading.task.value }
            _ = try? await loading.task.value
            return try await load(model)
        }
        warm = nil
        let since = Date.now, mouth = model.mouth(), kept = UserDefaults.standard
        kept.set(model.rawValue, forKey: Self.trying)
        let task = Task { try await mouth.load { _ in }; return mouth }
        loading = (model, task)
        defer { loading = nil; kept.removeObject(forKey: Self.trying) }
        _ = try await task.value
        kept.removeObject(forKey: Self.ended)
        tell("voice: \(model.rawValue) is ready after \(String(format: "%.1f", -since.timeIntervalSinceNow)) s")
        warm = (model, mouth)
        return mouth
    }

    /// The sound of it. It waits for the voice you chose, because another one all of a sudden is worse than a moment of silence: the answer is on the screen already.
    /// `nil`: Apple's voice should speak. That is what you chose, or this one can't, and then `trouble` says why.
    func sound(_ words: String, _ voice: String, speed: Double, isInFront: Bool) async -> (samples: [Float], rate: Double)? {
        guard let (model, voice) = Self.read(voice) else { return nil }
        guard states[model] == .here else { return stuck("It isn't on this iPhone any more") }
        guard broken != model else { return stuck(nil) }
        guard isInFront || Self.speaksBehind(model) else { return stuck("Behind other apps, this version of iOS lets only Apple's voice speak") }
        let getting = Task { try await self.load(model) }
        guard let mouth = await Self.first(of: getting, within: Self.patience) else { return stuck("It took too long to wake up") }
        do {
            let mouth = try mouth.get(), since = Date.now, sound = try await mouth.say(words, voice: voice, speed: speed)
            guard !sound.samples.isEmpty else { return stuck("It said nothing") }
            tell("voice: \(voice) speaks \(String(format: "%.1f s, made in %.1f", Double(sound.samples.count) / sound.rate, -since.timeIntervalSinceNow)) s")
            trouble = nil
            return sound
        } catch { return stuck("\(error.localizedDescription)") }
    }

    private func stuck(_ why: String?) -> (samples: [Float], rate: Double)? {
        tell("voice: Apple's, \(why ?? "the other one ended the app twice")")
        if let why { trouble = "At \(Date.now.formatted(date: .omitted, time: .shortened)) Apple's voice spoke instead of yours. \(why)" }
        return nil
    }

    /// `nil`: not in time. It goes on getting ready, for the next answer.
    private static func first<T: Sendable>(of task: Task<T, any Error>, within seconds: Double) async -> Result<T, any Error>? {
        let (results, out) = AsyncStream.makeStream(of: Result<T, any Error>?.self)
        Task { out.yield(await task.result) }
        let limit = Task { try? await Task.sleep(for: .seconds(seconds)); out.yield(nil) }
        defer { limit.cancel() }
        for await one in results { return one }
        return nil
    }

    /// iOS lets no app behind another one use the graphics chip. Kokoro needs it before iOS 27, the others never do.
    static func speaksBehind(_ model: LocalVoice) -> Bool { model != .kokoro || ProcessInfo.processInfo.operatingSystemVersion.majorVersion >= 27 }

    /// The first answer then needn't wait.
    func warmUp(_ voice: String) { if let (model, _) = Self.read(voice), states[model] == .here, broken != model, warm?.model != model, loading == nil { Task { try? await load(model) } } }
    /// The iPhone needs the room. The next answer waits for it again.
    func rest() { warm = nil }
}

struct VoicesPage: View {
    @Environment(\.theme) private var theme
    @Bindable var phone: Phone
    private let voices = PhoneVoices.shared
    @State private var apple: [(id: String, name: String, about: String)] = []
    @State private var leaving: LocalVoice?
    @State private var showsMac = false

    var body: some View {
        Page(name: "Friday's voice") {
            ForEach(PhoneVoices.all, id: \.model) { one in
                Section {
                    switch voices.states[one.model] ?? .absent {
                    case .absent: Button("Download, \(one.size)") { voices.get(one.model) { pick("\(one.model.rawValue):\(one.model.voices[0].id)") } }
                    case .coming(let part):
                        VStack(alignment: .leading, spacing: 8) {
                            Text(part.map { "\(Int($0 * 100)) % of \(one.size)" } ?? "Getting ready. This can take a minute. Please stay here").font(.footnote).foregroundStyle(theme.quiet)
                            if let part { ProgressView(value: part) } else { ProgressView().progressViewStyle(.linear) }
                        }.padding(.vertical, 4)
                    case .here:
                        ForEach(one.model.voices, id: \.id) { voice in row("\(one.model.rawValue):\(voice.id)", voice.name, voice.about) }
                        Button("Remove, \(one.size)", role: .destructive) { leaving = one.model }
                    }
                } header: { Text(one.name) } footer: { Foot { Text(one.about) } }
            }
            if !phone.macVoices.isEmpty {
                Section {
                    // There can be dozens.
                    DisclosureGroup(isExpanded: $showsMac) {
                        ForEach(phone.macVoices) { row(PhoneSettings.mac + $0.id, $0.name, $0.about) }
                    } label: { Text(phone.macVoices.first { PhoneSettings.mac + $0.id == phone.settings.voice }?.name ?? "\(phone.macVoices.count) voices").foregroundStyle(theme.words) }
                } header: { Text("On your Mac") } footer: {
                    Foot { Text(phone.macVoiceTrouble ?? "Too big for an iPhone, so your Mac speaks and this iPhone plays it. The words go to your Mac and nowhere else. When it can't be reached, \(PhoneVoices.name(phone.settings.macVoice == nil ? phone.settings.voice : phone.settings.spareVoice)) speaks.") }
                }
            }
            Section {
                row("", "The best one here", "Apple")
                ForEach(apple, id: \.id) { row($0.id, $0.name, $0.about) }
            } header: { Text("Apple's") } footer: { Foot { Text(voices.trouble ?? "More of these are free: Settings app, Accessibility, Read & Speak, Voices.") } }
        }
        .task { apple = await Speaking.voices() }
        .confirmationDialog("Remove this voice?", isPresented: .init(get: { leaving != nil }, set: { if !$0 { leaving = nil } }), titleVisibility: .visible) {
            Button("Remove", role: .destructive) {
                guard let leaving else { return }
                if phone.settings.voice.hasPrefix(leaving.rawValue + ":") { phone.settings.voice = "" }
                if phone.settings.spareVoice.hasPrefix(leaving.rawValue + ":") { phone.settings.spareVoice = "" }
                voices.remove(leaving)
            }
        } message: { Text("You can download it again.") }
    }

    private func pick(_ id: String) { voices.tryAgain(); phone.pick(voice: id) }

    private func row(_ id: String, _ name: String, _ about: String) -> some View {
        Button { pick(id) } label: {
            HStack {
                Text(name).foregroundStyle(theme.words)
                Text(about).font(.footnote).foregroundStyle(theme.quiet).lineLimit(1)
                Spacer()
                if phone.settings.voice == id { Image(systemName: "checkmark").fontWeight(.semibold).foregroundStyle(theme.glow) }
            }.contentShape(.rect)
        }
        .buttonStyle(.plain).accessibilityAddTraits(phone.settings.voice == id ? .isSelected : [])
    }
}
