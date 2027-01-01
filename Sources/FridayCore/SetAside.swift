import Foundation

/// A file that makes no sense is kept next to where it was: `history.json.bad`, then `history.json.2.bad`.
public enum SetAside {
    /// The new name. An older one is never written over.
    public static func move(_ file: URL) throws -> String {
        for number in 1...1000 {
            let name = file.lastPathComponent + (number == 1 ? ".bad" : ".\(number).bad")
            do {
                try FileManager.default.moveItem(at: file, to: file.deletingLastPathComponent().appending(path: name))
                return name
            } catch CocoaError.fileWriteFileExists {}
        }
        throw CocoaError(.fileWriteFileExists)
    }

    /// Those of this file.
    public static func all(_ file: URL) -> [URL] {
        let folder = file.deletingLastPathComponent(), start = file.lastPathComponent + "."
        return ((try? FileManager.default.contentsOfDirectory(atPath: folder.path)) ?? []).filter { $0.hasPrefix(start) && $0.hasSuffix(".bad") }.map { folder.appending(path: $0) }
    }

    /// The file and all that was moved aside. One that is only missing is fine.
    public static func remove(_ file: URL) throws {
        for one in [file] + all(file) { do { try FileManager.default.removeItem(at: one) } catch CocoaError.fileNoSuchFile {} }
    }
}
