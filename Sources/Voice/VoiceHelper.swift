#if os(macOS)
import Foundation
import Synchronization

/// A voice in a small program of its own. On macOS before 26.6 an Apple bug can crash Kokoro; then only that program ends,
/// Friday goes on with the Mac's voice, and the next sentence starts it again.
public actor VoiceHelper: Mouth {
    private let program: URL
    private let arguments: [String]
    private let model: LocalVoice
    private var process: Process?
    public private(set) var isWarm = false
    private var into: FileHandle?, out: FileHandle?
    private var idle: Task<Void, Never>?
    private var last: Task<Void, Never>?

    /// What is being said now.
    private var now: Wish?

    struct Order: Codable { let model: String, text: String, voice: String, speed: Double }

    /// Somebody waits for this to be said, or no longer.
    private final class Wish: Sendable {
        private let dropped = Mutex(false)
        var isDropped: Bool { dropped.withLock { $0 } }
        func drop() { dropped.withLock { $0 = true } }
    }

    /// `program` started with `arguments` must call `VoiceHelper.serve()`. Your own voice brings its own program.
    public init(_ model: LocalVoice, program: URL, arguments: [String]) {
        (self.model, self.program, self.arguments) = model == .ru ? (model, Ru.program, []) : (model, program, arguments)
    }

    public func load(_ progress: @escaping @Sendable (Double) -> Void) async throws {
        if !isWarm { _ = try await say("Hi.", voice: model.voices.first?.id ?? "", speed: 1) }
        progress(1)
    }

    public func say(_ text: String, voice: String, speed: Double) async throws -> (samples: [Float], rate: Double) {
        let all = Mutex<Sound>(([], 24000))
        try await inTurn(.init(model: model.rawValue, text: text, voice: voice, speed: speed), Wish()) { piece in
            all.withLock {
                $0.samples += piece.samples
                $0.rate = piece.rate
            }
        }
        return all.withLock { $0 }
    }

    public nonisolated func pieces(_ text: String, voice: String, speed: Double) -> AsyncThrowingStream<Sound, any Error>? {
        // The others make a sentence faster than you would notice.
        guard model == .ru else { return nil }
        let (stream, to) = AsyncThrowingStream.makeStream(of: Sound.self), wish = Wish()
        to.onTermination = { how in
            guard case .cancelled = how else { return }
            wish.drop()
            Task { await self.stop(wish) }
        }
        Task {
            do {
                try await inTurn(.init(model: model.rawValue, text: text, voice: voice, speed: speed), wish) { to.yield($0) }
                to.finish()
            } catch { to.finish(throwing: error) }
        }
        return stream
    }

    /// One at a time: the answers have no names.
    private func inTurn(_ order: Order, _ wish: Wish, _ each: @escaping @Sendable (Sound) -> Void) async throws {
        let before = last
        let work = Task {
            await before?.value
            if !wish.isDropped { try await self.order(order, wish, each) }
        }
        last = Task { _ = try? await work.value }
        try await work.value
    }

    private func order(_ order: Order, _ wish: Wish, _ each: @escaping @Sendable (Sound) -> Void) async throws {
        if process?.isRunning != true { try start() }
        guard let into, let out else { throw VoiceTrouble("That voice didn't start") }
        idle?.cancel()
        now = wish
        defer {
            now = nil
            // It holds a few hundred megabytes, so it doesn't stay for nothing.
            idle = Task {
                try? await Task.sleep(for: .seconds(600))
                if !Task.isCancelled { self.end() }
            }
        }
        let line = try JSONEncoder().encode(order) + Data([10])
        do {
            try into.write(contentsOf: line)
            let isSaid = try await withCheckedThrowingContinuation { go in DispatchQueue.global().async { go.resume(with: Result {
                var some = false
                while let piece = try Self.read(out) {
                    some = true
                    each(piece)
                }
                return some
            }) } }
            guard isSaid || wish.isDropped else { throw VoiceTrouble("That voice said nothing") }
            isWarm = true
        } catch {
            end()
            throw error
        }
    }

    /// An empty line: enough of that one.
    private func stop(_ wish: Wish) { if now === wish { try? into?.write(contentsOf: Data([10])) } }

    private func start() throws {
        let new = Process(), input = Pipe(), output = Pipe()
        new.executableURL = program
        new.arguments = arguments
        new.standardInput = input
        new.standardOutput = output
        new.standardError = FileHandle.nullDevice
        // Writing to a program that has just crashed must not end Friday too.
        _ = fcntl(input.fileHandleForWriting.fileDescriptor, F_SETNOSIGPIPE, 1)
        try new.run()
        try? output.fileHandleForWriting.close()
        (process, into, out) = (new, input.fileHandleForWriting, output.fileHandleForReading)
    }

    /// For trying out what the Apple bug does.
    public func crash() { if let process, process.isRunning { kill(process.processIdentifier, SIGSEGV) } }

    public func end() {
        try? into?.close()
        if process?.isRunning == true { process?.terminate() }
        (process, into, out) = (nil, nil, nil)
        isWarm = false
    }

    // MARK: What goes through the pipe: pieces, each with how many samples, how many a second, then the samples. One without samples is the end.

    private static func read(_ out: FileHandle) throws -> Sound? {
        func bytes(_ count: Int) throws -> Data {
            var data = Data()
            while data.count < count {
                guard let more = try out.read(upToCount: count - data.count), !more.isEmpty else { throw VoiceTrouble("That voice stopped") }
                data += more
            }
            return data
        }
        let head = try bytes(16)
        let count = head.withUnsafeBytes { $0.loadUnaligned(as: UInt64.self) }, rate = head.withUnsafeBytes { $0.loadUnaligned(fromByteOffset: 8, as: Double.self) }
        guard count > 0 else { return nil }
        guard count < 48000 * 600 else { throw VoiceTrouble("I couldn't read what that voice said") }
        let body = try bytes(Int(count) * 4)
        return (body.withUnsafeBytes { Array($0.bindMemory(to: Float.self)) }, rate)
    }

    /// The other side. Ends when Friday ends.
    public static func serve() async -> Never {
        // Only answers may go to the pipe; everything a library prints goes elsewhere.
        let pipe = FileHandle(fileDescriptor: dup(STDOUT_FILENO))
        dup2(STDERR_FILENO, STDOUT_FILENO)
        var mouths: [String: any Mouth] = [:]
        while let line = readLine() {
            // These make it all at once, so there is nothing to stop.
            if line.isEmpty { continue }
            var sound: Sound = ([], 24000)
            if let order = try? JSONDecoder().decode(Order.self, from: Data(line.utf8)), let voice = LocalVoice(rawValue: order.model) {
                let mouth = mouths[order.model] ?? voice.mouth()
                mouths = [order.model: mouth]
                do { sound = try await mouth.say(order.text, voice: order.voice, speed: order.speed) } catch { FileHandle.standardError.write(Data("\(error)\n".utf8)) }
            }
            var data = Data()
            let pieces: [Sound] = sound.samples.isEmpty ? [sound] : [sound, ([], sound.rate)]
            for piece in pieces {
                withUnsafeBytes(of: UInt64(piece.samples.count)) { data.append(contentsOf: $0) }
                withUnsafeBytes(of: piece.rate) { data.append(contentsOf: $0) }
                piece.samples.withUnsafeBytes { data.append(contentsOf: $0) }
            }
            guard (try? pipe.write(contentsOf: data)) != nil else { break }
        }
        exit(0)
    }
}
#endif
