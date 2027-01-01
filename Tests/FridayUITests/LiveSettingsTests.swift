import FridayCore
import Foundation
import Testing

@testable import FridayUI

@Test func liveIsOffUntilYouPickIt() {
    #expect(Settings().live == "off" && !Settings().talksLive)
    #expect(Settings.read(Data(#"{"brain":"google"}"#.utf8)).live == "off")
}

@MainActor @Test func livePickedWithoutAKeyIsNotLive() {
    let model = AppModel()
    model.settings.live = "live-google"
    model.services = [Service(id: "live-google", name: "Google live", about: "", job: .live, sends: "", needsKey: true, hasKey: false)]
    #expect(model.live == nil)
    model.services[0].hasKey = true
    #expect(model.live?.name == "Google live")
}

@Test func theHistorySaysHowItWasDone() throws {
    func entry(_ way: Approach?, usedAI: Bool = true) -> Entry { Entry(said: "", app: "", ending: .done, words: "", seconds: 1, usedAI: usedAI, way: way) }
    #expect([entry(.live), entry(.once), entry(.steps), entry(nil), entry(.memory, usedAI: false)].map(\.shownWay) == [", live", ", asked once", ", step by step", "", ", no AI"])
    // An entry from an older Friday can still be read.
    let old = #"{"id":"6F0B3C1E-0000-4000-8000-000000000000","said":"a","app":"b","ending":"done","words":"c","date":0,"seconds":1,"usedAI":true}"#
    #expect(try JSONDecoder().decode(Entry.self, from: Data(old.utf8)).way == nil)
}

@Test func yourOwnVoiceIsKept() throws {
    var settings = Settings()
    (settings.mouth, settings.voice) = (.ru, "savannah")
    #expect(Settings.read(try JSONEncoder().encode(settings)) == settings)
}

@Test func oneDamagedChoiceDoesNotTakeTheOthersWithIt() {
    let file = #"{"palette":"gone","answerSeconds":"soon","talkKey":{"key":"?"},"mouseStops":false,"blockedApps":{"com.example.bank":"Bank"},"voice":"bf_emma"}"#
    let read = Settings.read(Data(file.utf8)), usual = Settings()
    #expect(read.blockedApps == ["com.example.bank": "Bank"] && !read.mouseStops && read.voice == "bf_emma")
    #expect(read.palette == usual.palette && read.answerSeconds == usual.answerSeconds && read.talkKey == usual.talkKey)
}

@Test func ifOnlyMyVoiceCannotBeReadItDoesNotListenToEverybody() {
    func read(_ file: String) -> Settings { Settings.read(Data(file.utf8)) }
    let damaged = read(#"{"heyFriday":true,"onlyMyVoice":"yes","voice":"bf_emma"}"#)
    #expect(!damaged.heyFriday && !damaged.onlyMyVoice && damaged.voice == "bf_emma")
    // An older file doesn't have it, and nobody chose it there.
    #expect(read(#"{"heyFriday":true}"#).heyFriday && read(#"{"heyFriday":true,"onlyMyVoice":false}"#).heyFriday)
}
