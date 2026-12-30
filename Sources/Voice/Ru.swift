#if os(macOS)
import Foundation

/// Your own voice, a program of its own next to Friday. Its folder says where it is with `./use-in-friday`.
/// Friday only starts it: it never downloads, changes or removes it.
public enum Ru {
    nonisolated(unsafe) static var folder = URL.applicationSupportDirectory.appending(path: "Ru")
    static var program: URL { folder.appending(path: "speak") }
    public static var isHere: Bool { FileManager.default.isExecutableFile(atPath: program.path) && !voices.isEmpty }

    private struct Voice: Decodable { let id: String, name: String, gender: String, language: String, style: String }

    /// Read each time, so a voice you add shows up by itself.
    private static var all: [Voice] { (try? JSONDecoder().decode([Voice].self, from: Data(contentsOf: folder.appending(path: "voices.json")))) ?? [] }

    static var voices: [(id: String, name: String, about: String)] {
        all.map { ($0.id, $0.name, "\($0.gender == "female" ? "Woman" : "Man"), \($0.language == "English" && !$0.style.isEmpty ? $0.style : $0.language)") }
    }

    public static var languages: Int { Set(all.map(\.language)).count }
}
#endif
