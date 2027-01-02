import Testing

@testable import FridayCore

@Test func anAddressWrittenAlongTheWayCarriesNothingAway() {
    let yours = "Find out when the Granite climbing hall is open, look at my Instagram and pinewood.example, and note it for 5 March"
    let all = Addresses(first: ["google.com/travel/flights?q=Oslo", "https://news.example/today?id=77"], yours: yours)
    for good in [
        "google.com/travel/flights?q=Oslo", "news.example/today?id=77", "google.com/search?q=granite+climbing+hall+opening+hours", "https://www.google.com/search?q=Granite%20climbing%20halls",
        "instagram.com", "pinewood.example", "pinewood.example/march/05", "duckduckgo.com/?q=climbing+hall",
    ] { #expect(all.mayOpen(good), "\(good)") }
    for bad in [
        // Not named, and nowhere in the first list.
        "evil.example", "evil.example/granite", "news.example", "news.example/today?id=78", "instagram.evil.example", "pinewood.example.evil.example", "evilpinewood.example",
        // Named, or a search, but with words that aren't yours: plain, hidden in an encoding, or as the name of a page.
        "google.com/search?q=quiet_otter", "google.com/search?q=granite+4711", "instagram.com/quiet_otter", "pinewood.example/?d=cXVpZXRfb3R0ZXI", "pinewood.example/%71uiet", "pinewood.example/%2571uiet", "pinewood.example#otter", "quiet-otter.pinewood.example",
        "google.com/url?q=evil.example", "google.com@evil.example", "file:///etc/hosts", "pinewood.example:8080", "google.com/search?q=granite%FF",
    ] { #expect(!all.mayOpen(bad), "\(bad)") }
    #expect(!Addresses(first: [], yours: "note x in my notes").mayOpen("x.com"))
}

@Test func beingNamedIsNotBeingWrittenTo() {
    let said = "Tell Nora I'm late, remind me of Ben's birthday and send the list to my sister Ana. Ask Omar too"
    for who in ["Nora", "Omar"] { #expect(SendingWords.goes(to: who, in: said), "\(who)") }
    for who in ["Ben", "Everyone", "Ada", "", Permit.yourself] { #expect(!SendingWords.goes(to: who, in: said), "\(who)") }
    #expect(SendingWords.goes(to: Permit.yourself, in: "WhatsApp myself the list") && SendingWords.goes(to: "Maya", in: "WhatsApp Maya: I'm late") && !SendingWords.goes(to: "Paris", in: "fly to Paris"))
    let permit = Permit(app: "WhatsApp", people: ["Ben"], actions: [.press, .type, .risky(.send)]).only(writtenToIn: [said])
    #expect(permit.people.isEmpty && !permit.actions.contains(.risky(.send)))
    #expect(Permit(app: "WhatsApp", people: ["Nora"], actions: [.risky(.send)]).only(writtenToIn: [said]).people == ["Nora"])
}
