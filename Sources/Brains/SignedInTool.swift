#if os(macOS)
import Foundation

/// Runs a company's own command-line tool, the one you are signed in to on this Mac. Friday never reads its login.
enum SignedInTool {
    /// It starts in a new empty folder that holds only `files`, and that is gone afterwards.
    static func run(_ program: URL, who: String, files: [String: Data] = [:], settings: [String: String] = [:], input: String, arguments: (URL) -> [String]) async throws -> Data {
        let process = Process()
        process.executableURL = program
        // A clean start. An API key lying around in the environment would be billed instead of your plan.
        let mine = ProcessInfo.processInfo.environment
        process.environment = [
            "HOME": NSHomeDirectory(), "USER": mine["USER"] ?? NSUserName(),
            "PATH": program.deletingLastPathComponent().path + ":/usr/bin:/bin",
        ].merging(settings) { $1 }
        let folder = FileManager.default.temporaryDirectory.appending(path: "friday-\(UUID().uuidString)")
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true, attributes: [.posixPermissions: 0o700])
        defer { try? FileManager.default.removeItem(at: folder) }
        for (name, data) in files { try data.write(to: folder.appending(path: name)) }
        process.arguments = arguments(folder)
        process.currentDirectoryURL = folder
        let (into, out) = (Pipe(), Pipe())
        process.standardInput = into
        process.standardOutput = out
        process.standardError = FileHandle.nullDevice

        // A tool that ends before it has read everything must not end Friday too.
        _ = fcntl(into.fileHandleForWriting.fileDescriptor, F_SETNOSIGPIPE, 1)

        // Not `waitUntilExit`: on a thread like this one it can wait forever for a program that is already gone.
        let (ended, end) = AsyncStream.makeStream(of: Void.self)
        process.terminationHandler = { _ in end.finish() }

        return try await withTaskCancellationHandler {
            try process.run()
            let timer = Task {
                try await Task.sleep(for: .seconds(60))
                process.terminate()
            }
            defer { timer.cancel() }
            try? into.fileHandleForWriting.write(contentsOf: Data(input.utf8))
            try? into.fileHandleForWriting.close()
            let data = await withCheckedContinuation { done in
                DispatchQueue.global().async { done.resume(returning: out.fileHandleForReading.readDataToEndOfFile()) }
            }
            for await _ in ended {}
            try Task.checkCancellation()
            if process.terminationReason == .uncaughtSignal { throw BrainTrouble("\(who) took too long to answer") }
            return data
        } onCancel: {
            if process.isRunning { process.terminate() }
        }
    }
}
#endif
