import Foundation
import Testing

@testable import FridayCore

private func site(_ said: String, _ apps: [String] = []) -> Site? { if case .site(let one) = Quick.read(said, apps: apps) { one } else { nil } }

@Test func aWebsiteOpensWithoutAI() {
    #expect(site("Open GitHub in Chrome.")?.url.absoluteString == "https://github.com")
    #expect(site("Open GitHub in Chrome")?.browser == "Google Chrome")
    #expect(site("go to news.ycombinator.com please")?.url.host() == "news.ycombinator.com")
    #expect(site("open https://vercel.com/docs")?.url.path() == "/docs")
    #expect(site("Open YouTube")?.browser == nil)
    #expect(site("open the GitHub website in my browser")?.url.host() == "github.com")
}

@Test func theAppWinsOverTheWebsite() {
    #expect(site("open Spotify", ["Spotify"]) == nil)
    #expect(site("open Spotify")?.url.host() == "open.spotify.com")
    #expect(site("open Spotify in Safari", ["Spotify"])?.browser == "Safari")
    for said in ["open Notes", "open budget.csv", "open GitHub and star the repo", "open file:///etc/passwd", "open https://me:secret@evil.com", "open my door", "open localhost:3000"] { #expect(site(said) == nil, "\(said)") }
}

@Test func theWebCanBeSearched() {
    #expect(site("google C++ tutorials")?.url.absoluteString == "https://www.google.com/search?q=C%2B%2B%20tutorials")
    #expect(site("Search YouTube for lofi beats")?.url.absoluteString == "https://www.youtube.com/results?search_query=lofi%20beats")
    #expect(site("search for cheap flights on Google in Arc")?.browser == "Arc")
    for said in ["search for Maya in WhatsApp", "find my notes", "open Google Maps in WhatsApp"] { #expect(site(said) == nil, "\(said)") }
}

@Test func anAddressMustBeOnTheOpenWeb() {
    #expect(Site.address("github.com/sid/friday") != nil)
    for bad in ["javascript:alert(1)", "claude://code/new", "file:///x", "a b.com", "readme.md", "github", "evil.com:22", "http://127.0.0.1"] { #expect(Site.address(bad) == nil, "\(bad)") }
}

@Test func smallCommandsAreOnlyTheWholeSentence() {
    #expect(Quick.read("Scroll down.") == .key(.scrollDown))
    #expect(Quick.read("Friday, next tab please") == .key(.nextTab))
    for said in ["scroll down and send it", "go back to the chat with Maya", "reload my Oyster card"] { #expect(Quick.read(said) == nil, "\(said)") }
}

@Test func howTheMacIsDoing() {
    #expect(Quick.read("Check my computer vitals") == .vitals(Set(Vital.allCases)))
    #expect(Quick.read("How much battery do I have left?") == .vitals([.battery]))
    #expect(Quick.read("how's my Mac doing") == .vitals(Set(Vital.allCases)))
    #expect(Quick.read("how much space is left on my Mac") == .vitals([.disk]))
    for said in ["what is RAM", "check my RAM and tell Maya", "how are you doing", "free my memory", "memory"] { #expect(Quick.read(said) == nil, "\(said)") }
    var now = Vitals()
    (now.memory, now.processor, now.battery, now.isPluggedIn, now.diskFree) = (60, 12, 80, true, 168)
    #expect(now.sentence(whole: true) == "Your Mac is doing fine. Memory is at 60 percent and processor at 12 percent. The battery is at 80 percent and plugged in. You have 168 gigabytes of disk space free.")
    now = Vitals()
    now.battery = 9
    #expect(now.sentence(whole: false) == "The battery is at 9 percent. Plug it in soon.")
}

@Test func aMessageForClaudeCode() {
    #expect(Quick.read("Tell Claude Code to fix the login page.") == .claude("Fix the login page."))
    #expect(Quick.read("cloud code: summarize this repo") == .claude("Summarize this repo"))
    #expect(Quick.read("start a new Claude Code session with write the tests") == .claude("Write the tests"))
    #expect(Quick.read("Open a new Claude Code session") == .claude(""))
    for said in ["tell Maya about Claude Code", "what is Claude Code", "open Claude"] { if case .claude = Quick.read(said) { Issue.record("\(said)") } }
}

@Test(arguments: ["slides.pptx", "photo.heic", "letter.rtf", "song.wav", "Friday.dmg", "book.epub", "logo.svg", "pic.webp"])
func aFileIsNotAWebsite(name: String) { #expect(site("open \(name)") == nil && Site.address(name) == nil) }

@Test func aSearchWithASecondWishIsNotOnlyASearch() {
    for said in ["Search YouTube for lofi beats and play the first one", "google flights to Rome and text Maya the price", "search for cheap hotels, then open the first one on Google", "google it", "look that up", "look up that on Google"] { #expect(site(said) == nil, "\(said)") }
    #expect(site("google salt and pepper")?.url.absoluteString == "https://www.google.com/search?q=salt%20and%20pepper")
    #expect(site("google it jobs in Pune") != nil)
}

@Test(arguments: [
    "google plug and play usb drivers", "google show and tell ideas", "google text and email marketing strategies", "google cut and save coupons", "google point and click adventure games",
]) func twoWordsThatBelongTogetherAreStillASearch(said: String) { #expect(site(said) != nil) }

@Test(arguments: ["google the score and tell me who won", "search YouTube for jazz and save it", "google cheap flights and remind me to book", "google flights to Rome and then tell my brother the price"])
func aSecondWishGoesToTheAI(said: String) { #expect(site(said) == nil) }
