import FridayCore
import StarUI
import Testing
@testable import ListUI

private func line(_ id: Int, _ place: String, _ state: Errand.Line.State, yours: String? = nil, proof: String? = nil) -> Errand.Line { .init(id: id, place: place, words: "Thing \(id)", state: state, proof: proof, yours: yours) }

@Test @MainActor func aListIsOneRowForEachApp() {
    let groups = ListCard.groups([line(1, "Web", .done), line(2, "Calendar", .done), line(3, "Notes", .going), line(4, "Calendar", .waiting)])
    #expect(groups.map(\.place) == ["Web", "Calendar", "Notes"] && groups[1].lines.map(\.id) == [2, 4] && groups[1].done == 1 && groups[2].going?.id == 3)
}

@Test func thePillSaysFirstWhatNeedsYou() {
    #expect(Trail([line(1, "Web", .done)]) == nil, "one thing is no list")
    let going = Trail([line(1, "Web", .done), line(2, "You", .going)])
    #expect(going?.place == "You" && going?.asks == true && going?.marks == [.done, .going])
    let send = Trail([line(1, "Web", .done), line(2, "WhatsApp", .done, yours: "You press send")])
    #expect(send?.words == "You press send in WhatsApp" && send?.marks == [.done, .yours])
    let bad = Trail([line(1, "Web", .failed, proof: "No page"), line(2, "WhatsApp", .done, yours: "You press send")])
    #expect(bad?.words == "0 of 2 done, 1 for you" && bad?.note == "Thing 1: No page")
    #expect(Trail([line(1, "Web", .done), line(2, "You", .waiting)])?.note == "Come back to me for the rest")
    #expect(Trail([line(1, "Web", .done), line(2, "Notes", .done)])?.words == "All 2 done")
}
