import Foundation
import Network
import Synchronization

/// Where a login page comes back to: a small door in this iPhone, open only while you log in, and only for the iPhone itself.
/// Zepto takes an address like `http://localhost`, but not one like `friday://`.
final class ComeBack: Sendable {
    /// The page goes on to this, and iOS closes it.
    static let scheme = "friday-login"

    private struct Now { var listener: NWListener?, state: String?, answer: [String: String]? }
    private let now = Mutex(Now())
    private let queue = DispatchQueue(label: "friday.comeback")
    let port: UInt16

    init() async throws {
        let (listener, port) = try await Self.open(.any, queue)
        self.port = port
        now.withLock { $0.listener = listener }
        listener.newConnectionHandler = { [weak self] in self?.meet($0) }
    }

    /// Only an answer with this in it counts. Any other app could knock too.
    func expects(_ state: String) { now.withLock { $0.state = state } }
    var answer: [String: String]? { now.withLock { $0.answer } }
    func close() { now.withLock { $0.listener?.cancel(); $0.listener = nil } }

    /// You were in another app, for the code. iOS may have closed the door meanwhile.
    func reopen() async {
        guard answer == nil, now.withLock({ $0.listener?.cancel(); return $0.listener != nil }) else { return }
        for _ in 0..<10 {
            if let (listener, _) = try? await Self.open(NWEndpoint.Port(rawValue: port)!, queue) {
                listener.newConnectionHandler = { [weak self] in self?.meet($0) }
                // Closed for good while it was opening.
                let isWanted = now.withLock { if $0.listener == nil { return false }; $0.listener = listener; return true }
                if !isWanted { listener.cancel() }
                return
            }
            try? await Task.sleep(for: .milliseconds(100))
        }
    }

    private static func open(_ port: NWEndpoint.Port, _ queue: DispatchQueue) async throws -> (NWListener, UInt16) {
        let kind = NWParameters.tcp
        // Nobody on the same Wi-Fi can reach it.
        kind.requiredInterfaceType = .loopback
        kind.allowLocalEndpointReuse = true
        let listener = try NWListener(using: kind, on: port)
        listener.newConnectionHandler = { $0.cancel() }
        let isOpen: Bool = await withCheckedContinuation { go in
            listener.stateUpdateHandler = { state in
                switch state {
                case .ready: listener.stateUpdateHandler = nil; go.resume(returning: true)
                case .failed, .cancelled, .waiting: listener.stateUpdateHandler = nil; listener.cancel(); go.resume(returning: false)
                default: break
                }
            }
            listener.start(queue: queue)
        }
        guard isOpen, let number = listener.port?.rawValue else { throw PhoneTrouble("I couldn't make a way back from Zepto's page") }
        return (listener, number)
    }

    /// Whether it is this iPhone that knocks.
    static func isHere(_ place: NWEndpoint) -> Bool {
        guard case .hostPort(let host, _) = place else { return false }
        return switch host { case .ipv4(let one): one.isLoopback; case .ipv6(let one): one.isLoopback || one.asIPv4?.isLoopback == true; default: false }
    }

    private func meet(_ line: NWConnection) {
        guard Self.isHere(line.endpoint) else { return line.cancel() }
        line.start(queue: queue)
        queue.asyncAfter(deadline: .now() + 10) { line.cancel() }
        read(line, Data())
    }

    private func read(_ line: NWConnection, _ before: Data) {
        line.receive(minimumIncompleteLength: 1, maximumLength: 16384) { [weak self] data, _, isOver, error in
            guard let self, let data, error == nil else { return line.cancel() }
            let all = before + data
            guard let end = all.range(of: Data("\r\n\r\n".utf8)) else { return isOver || all.count > 16384 ? line.cancel() : read(line, all) }
            let isOurs = take(String(decoding: all[..<end.lowerBound], as: UTF8.self))
            let page = isOurs ? "<a href=\"\(Self.scheme)://done\">Back to Friday</a>" : "Nothing here"
            let head = isOurs ? "302 Found\r\nLocation: \(Self.scheme)://done" : "404 Not Found"
            line.send(content: Data("HTTP/1.1 \(head)\r\nContent-Type: text/html; charset=utf-8\r\nCache-Control: no-store\r\nContent-Length: \(page.utf8.count)\r\nConnection: close\r\n\r\n\(page)".utf8), contentContext: .finalMessage, completion: .contentProcessed { _ in line.cancel() })
        }
    }

    /// The first right answer counts.
    private func take(_ request: String) -> Bool {
        guard let answer = Self.fields(request) else { return false }
        return now.withLock {
            guard let state = $0.state, answer["state"] == state else { return false }
            if $0.answer == nil { $0.answer = answer }
            return true
        }
    }

    /// "GET /callback?code=1&state=2 HTTP/1.1" and nothing else.
    static func fields(_ request: String) -> [String: String]? {
        let first = request.prefix { $0 != "\r\n" && $0 != "\n" }.split(separator: " ")
        guard first.count == 3, first[0] == "GET", first[2].hasPrefix("HTTP/1."), let place = URLComponents(string: "http://localhost" + first[1]), place.path == "/callback" else { return nil }
        let items = place.queryItems ?? []
        // Twice the same name is a trick.
        guard Set(items.map(\.name)).count == items.count else { return nil }
        return Dictionary(uniqueKeysWithValues: items.map { ($0.name, $0.value ?? "") })
    }
}
