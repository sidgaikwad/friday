import Testing

@testable import FridayCore

@Test(arguments: [
    "What's my Chirp handle?", "Yeah, open it and tell me my Chirp handle", "Open a train website and tell me the cheapest train from Delhi to Jaipur on 5 May", "find out when the museum opens", "which of these hotels is closer",
    "On 3 March, what is on at the opera?", "Open the shop and check if they have size 9", "Is it raining in Oslo?", "I want to know the price of a ticket", "Can I take a bike on that train?", "hey Friday, could you tell me who won", "When does the next bus leave?",
    "make a note: milk. And what's the time in Tokyo?", "Put lunch in my calendar and tell me what else is on that day", "Do I need a visa for Japan?", "show me which one is cheaper",
]) func anAnswerIsWanted(said: String) { #expect(Asked(said) == .plainly) }

@Test(arguments: [
    "Open YouTube", "Plan my trip to Paris and remind me to pack", "Tell Maya what time the party is", "tell Maya I'm late and what I want to eat", "make a note: what to pack, and who comes", "Ask Tom which day is best", "Remind me what to buy",
    "Text Ben \"what's up?\"", "When I'm home, open Notes", "do it", "Have it sent", "Can you open Safari?", "Will you please play some jazz", "Show me cheap flights", "Find a train, then ask me which one", "set a timer and tell me when you're done",
    "open the chat and let me know when it's ready", "How about some music", "", "find me a flight to Rome on 5 May",
]) func onlySomethingToDo(said: String) { #expect(Asked(said) == .no) }

@Test(arguments: [
    "Change the city to Lisbon, show me all the flights on 3 January, select the cheapest, then search hotels and places to visit", "find the cheapest flight and note it", "pick the best hotel in Goa",
]) func whatWasPickedIsWorthSaying(said: String) { #expect(Asked(said) == .hoped) }
