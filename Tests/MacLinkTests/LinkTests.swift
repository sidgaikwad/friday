import Foundation
import Testing
@testable import MacLink

@Test func aPairingSurvivesItsPicture() {
    let one = Pairing(mac: "Sid's MacBook & Co")
    #expect(Pairing(code: one.code) == one && Pairing(code: one.code)?.lineKey == one.lineKey)
    #expect(!one.place.contains(one.secret.base64EncodedString().prefix(8)) && Pairing(mac: "A").secret != Pairing(mac: "A").secret)
    for bad in ["", "https://example.com", "friday-pair://1?key=abc&mac=x", "friday-pair://2?key=\(one.secret.base64EncodedString())", one.code.replacing("key=", with: "k=")] { #expect(Pairing(code: bad) == nil) }
}

/// Both sides on this Mac, over the real network code.
private func host(_ pairing: Pairing) async throws -> (host: LinkHost, calls: AsyncStream<LinkHost.Call>, port: UInt16) {
    let (calls, feed) = AsyncStream.makeStream(of: LinkHost.Call.self), (open, opened) = AsyncStream.makeStream(of: Bool.self)
    let host = try LinkHost(pairing, isOpen: { opened.yield($0) }) { feed.yield($0) }
    for await isOpen in open where isOpen { break }
    return (host, calls, try #require(host.port))
}

@Test(.timeLimit(.minutes(1))) func theySpeakBothWays() async throws {
    let pairing = Pairing(mac: "Mac"), side = try await host(pairing)
    defer { side.host.close() }
    let phone = try await LinkGuest.call(pairing, port: side.port)
    var calls = side.calls.makeAsyncIterator()
    let mac = try #require(await calls.next())
    let picture = Data((0..<2_000_000).map { UInt8(truncatingIfNeeded: $0 &* 31) })
    phone.send(.hello(version: 1, phone: "iPhone")); phone.send(.ask(id: 1, said: "make a note: नमस्ते")); phone.send(.think(id: 2, system: "Answer.", prompt: "what is it", png: picture))
    var heard = mac.incoming.makeAsyncIterator()
    #expect(await heard.next() == .hello(version: 1, phone: "iPhone")); #expect(await heard.next() == .ask(id: 1, said: "make a note: नमस्ते")); #expect(await heard.next() == .think(id: 2, system: "Answer.", prompt: "what is it", png: picture))
    mac.send(.agree(id: 1, question: 7, title: "Send this to Sam?", message: "Hi", yes: "Send")); mac.send(.ended(id: 1, words: "Done", went: true))
    var said = phone.incoming.makeAsyncIterator()
    #expect(await said.next() == .agree(id: 1, question: 7, title: "Send this to Sam?", message: "Hi", yes: "Send")); #expect(await said.next() == .ended(id: 1, words: "Done", went: true))
    // When the Mac goes away, the phone knows.
    mac.close()
    #expect(await said.next() == nil)
}

@Test(.timeLimit(.minutes(1))) func aWrongSecretGetsNothing() async throws {
    let side = try await host(Pairing(mac: "Mac"))
    defer { side.host.close() }
    await #expect(throws: LinkTrouble.self) { try await LinkGuest.call(Pairing(mac: "Mac"), port: side.port) }
}

/// A newer Mac says more, and an older one less. Neither may break the line.
@Test func olderAndNewerUnderstandEachOther() throws {
    let old = Data(#"{"agree":{"id":1,"question":7,"title":"Send this to Sam?","message":"Hi","yes":"Send"}}"#.utf8)
    #expect(try JSONDecoder().decode(ToPhone.self, from: old) == .agree(id: 1, question: 7, title: "Send this to Sam?", message: "Hi", yes: "Send"))
    let new = Data(#"{"agree":{"id":1,"question":7,"title":"May I delete?","yes":"Delete","byHand":true,"later":5}}"#.utf8)
    #expect(try JSONDecoder().decode(ToPhone.self, from: new) == .agree(id: 1, question: 7, title: "May I delete?", message: nil, yes: "Delete", byHand: true))
}

@Test func soundGetsThroughAlmostAsItWas() throws {
    let sound: [Float] = (0..<2400).map { sin(Float($0) / 9) * 0.8 } + [1, -1, 1.4, -1.4]
    let small = SmallSound.pack(sound), back = SmallSound.read(small)
    #expect(small.count == sound.count * 2 && back.count == sound.count && SmallSound.read(Data()).isEmpty && SmallSound.read(Data([1])).isEmpty)
    #expect(zip(sound.map { max(-1, min(1, $0)) }, back).allSatisfy { abs($0 - $1) < 0.0001 })
    // Out of the middle of something bigger it's the same.
    #expect(SmallSound.read((Data([9, 9]) + small).dropFirst(2)) == back)
    // An older Mac reads the greeting of a newer iPhone, and an older iPhone's says nothing about playing.
    let old = #"{"hello":{"version":2,"phone":"iPhone"}}"#
    #expect(try JSONDecoder().decode(ToMac.self, from: Data(old.utf8)) == .hello(version: 2, phone: "iPhone"))
    #expect(try JSONDecoder().decode(ToPhone.self, from: JSONEncoder().encode(ToPhone.sound(id: 3, small, rate: 24000))) == .sound(id: 3, small, rate: 24000))
}
