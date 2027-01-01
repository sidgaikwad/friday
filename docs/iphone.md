# Friday on your iPhone

**Early.** It runs on a real iPhone 13 with iOS 27, but much of it was only tried in Apple's iPhone simulator so far. There is no download: you build it on your own Mac.

## What it does

| | How | AI |
|---|---|---|
| Reminders, events, timers, alarms | "Remind me to call home at 6 pm". It checks that the thing is really there, and you can undo it | none |
| "What's on my calendar tomorrow?" | It reads your calendar out | none |
| Messages, WhatsApp, Telegram, Mail | "Text Mum I'm late", or "WhatsApp Mum saying hi". It writes the message. **You press send**. Wrong app? Say "on WhatsApp" | none |
| Other apps | "Open WhatsApp", "open my WhatsApp chat with Mum" | none |
| Calls, maps, websites, your own shortcuts | It opens the right place | none |
| Zepto | "Add a can of Monster to my Zepto cart". It opens the Zepto app on what you want, and you tap Add. That is the cart you see there. With **In Friday's cart** picked in Settings, it can add and order by itself, in a second cart. **You always pay yourself** | none |
| Sums and units | "What's 18 percent of 2450?" | none |
| More than one thing | "Set a timer for 10 minutes and open WhatsApp" | none, if it knows each part |
| Said in your own way | The AI you picked writes a small plan. Plain code checks it and does it | yes |
| Questions | "Why is the sky blue?" | Apple's own, on the iPhone. Or your key, or your Mac |
| A photo | "What does this letter want from me?" | Apple's AI only gets the words in the photo. Your key or your Mac gets the photo |
| **Things in other Mac apps** | "On my Mac, make a note: buy milk" | your Mac's |

**It can't press buttons in other iPhone apps.** Apple gives apps no permission for that, so you press send yourself. On iOS 27, a Mac with Apple's developer tools can press things on an iPhone in Developer Mode. Friday doesn't use that yet.

**Zepto, more exactly.** There are two ways. You pick one under **Settings > Zepto > Things go**.

1. **In the Zepto app.** This is how it starts out. Friday opens Zepto's search for what you said, and you tap Add. It needs no login and no AI, also when the iPhone hears "my car" for "my cart". The search is Zepto's own link, and you are signed in there as always. "Milk, eggs and bread" are three searches: come back to Friday for the next one. Without the Zepto app, its website opens. The first thing in the list can be an advertisement for something else, so look before you tap Add.
2. **In Friday's cart.** Zepto keeps a second cart for apps like Friday, and **the Zepto app never shows it.** Press **Connect Zepto** first, or Friday offers it when you want something. You log in on Zepto's own page, and Friday keeps the key in the iPhone's Keychain. Then it finds the thing, says the name, size and price, and adds it after your yes, spoken or tapped. If several fit, you pick one of up to three. Then it reads the cart back, and only says "Added" if it is in there. The first time, it asks for which of your saved addresses it is, because the prices depend on it.

The second way can also answer "What's in my Zepto cart?", "Take the milk out of my Zepto cart", "Empty my Zepto cart" and "Go to pay". The word Zepto isn't needed there: "add milk to my cart" is enough, and right after it also "add bread too". Emptying needs your finger. If Zepto has nothing, or it's sold out, Friday says so and offers to open the Zepto app.

**Paying.** When everything is in the cart, Friday shows the total with all fees, the address and the things, and asks **Go to pay?** Read this before you press:

- **"Place order" places a real order at Zepto.** Zepto gives a page for paying only after that, so there is no way to look at that page first. The question says so, too.
- **Only your finger can press it.** A spoken yes doesn't count. If the price or the cart changed while you looked, Friday asks once more.
- **You pay on Zepto's page,** and pick UPI, a card or something else there. Friday never types in it and never picks for you. It leaves out the ways without such a page: cash at the door, Zepto Cash and UPI Reserve Pay. It gives no tip.
- **If you don't pay,** we don't know what Zepto does with the order. Nothing public says it. "Go to pay" opens the page again for half an hour. You cancel in the Zepto app.
- **If the answer gets lost,** Friday never orders a second time by itself. It tells you to look in the Zepto app under your orders, and says it again before the next order.

**What the second way can't do.** It uses Zepto's [connection for AI apps](https://github.com/zeptonow/mcp), and what is put in the cart there [doesn't show up in the Zepto app](https://github.com/zeptonow/mcp/issues/62). By the same report it belongs to one talk with Zepto, so it may be gone when Friday starts again. The key may be good for more than Friday needs. Friday uses it for your addresses, the search, the cart, and an order you pressed for. Only one place in its code can order, and a test makes sure of that.

On a real iPhone, the short way and the login worked with the real Zepto, on 31 December 2026. **Finding things, the cart, ordering and the page for paying were only tried with a made-up Zepto so far. No real order was ever placed.** [What was tried](tested.md).

## Ways to start it

- Tap the star, or type
- The widget, on the Home Screen or the Lock Screen
- The button for Control Center, which also fits the Action button
- Siri: "Talk to Friday", or "Ask Friday"

- **"Hey Friday"**: turn it on in **Settings > Voice**. It works while Friday is open. A second switch keeps it listening in other apps and while the iPhone is locked. A breath after its name is fine. **Friday on your Mac hears it too:** if both are near, both answer, so turn it off on one of them
- **"Hey Friday" when Friday is closed**: only the iPhone itself can listen then. See below
- **It goes on where you were.** "Open Zepto", and up to 10 minutes later "search for lassi": it looks in Zepto. The same with YouTube, Spotify, Amazon and the App Store. A question to an AI brings along what you two said in the last 30 minutes, also after Friday was closed. **New talk** begins from nothing. Without **Keep a history** it forgets as soon as Friday is closed

With the second switch the orange dot stays on, and it uses more battery. If you swipe Friday away or restart the iPhone, open Friday once, or use the way below. While the iPhone is locked, it doesn't read your calendar, write or call anybody, or start anything on your Mac.

## When Friday is closed

iOS lets no closed app use the microphone. But its own **Vocal Shortcuts** can listen for a phrase and then run Friday's "Hey Friday" action. You set it up once. **Settings > Voice > When Friday is closed too** shows it as well:

1. In Shortcuts, tap **+**. Search for `Hey Friday` and add that action.
2. Tap the name on top, then **Rename**: `Hey Friday`.
3. Open **Settings > Accessibility > Vocal Shortcuts**.
4. Tap **Set Up**, then **Continue**, and pick your shortcut **Hey Friday**.
5. Type `Hey Friday` as the phrase, and say it when it asks.

Say "Hey Friday", wait for the star, then say what you want. You stay in the app you are in. For "open WhatsApp", Friday comes to the front by itself and goes on, without a tap (iOS 26 or later). The same shortcut fits the Action button and Back Tap.

**Friday's own switch counts here too.** With **Listen for "Hey Friday"** off, or without the microphone or speech recognition allowed, the iPhone may still show its sign, but Friday does nothing. That also goes for the Action button and Back Tap with this shortcut.

**It starts although nobody called?** The iPhone takes some sounds for the phrase. Friday then checks:

1. If its own ears were on and heard other words at that moment, it stays quiet.
2. With **Follow only my voice** on, it does nothing for another voice.
3. **Settings > Voice > When Friday is closed too** says when it was woken last, and by whom. If it was the iPhone: open its Settings, Accessibility, Vocal Shortcuts, and record the phrase again.

**It worked on a real iPhone 13 on 30 December 2026:** with Friday closed, "Hey Friday", then "open WhatsApp", and WhatsApp opened without a tap.

- **Two signs come up, one after the other.** The first is the iPhone's own: it shows the phrase it heard. No setting turns that off. Friday's pill waits until it is gone.
- **The screen must be on.** Apple's Vocal Shortcuts stop listening when the screen goes dark, unless the iPhone is charging.

[Apple about Vocal Shortcuts](https://support.apple.com/guide/iphone/use-vocal-shortcuts-iph7f242ea2c/ios)

## The star outside of Friday

A slim dark pill with round ends, like the one on your Mac. It turns while Friday thinks, and shows what it heard and what it did.

**Tap anywhere beside it, and Friday stops at once,** like Siri: listening, thinking, working, speaking, or a question. That works inside Friday. iOS tells no app about taps in another app, so there you use the ✕ on the pill. A question from your Mac only gets quiet, and still waits.

Where it sits is under **Settings > Look > Where the pill sits**.

| | Where | |
|---|---|---|
| iPhone without a Dynamic Island | On top, under the notch | It comes up when something happens, then goes away |
| iPhone with a Dynamic Island | It grows out of the island | At rest only a small star stays there |
| Inside Friday | By the camera, or by the text field | By the camera, unless you change it |
| Small floating window | Where you put it | Off |

- **Swipe it up, and it stays away.** It comes up once for each new thing: when it listens, when it asks, and with the answer. Inside Friday you can push the pill up too. While it listens, that stops it; while it works, it goes on.
- iOS decides the width of the pill, about 95% of the screen, and shows it for some seconds.
- The floating window is iOS's own, the one for videos. It has iOS's corners, and iOS decides how wide it is: on an iPad a third to a half of the screen. You can push it over the edge. It stays on the screen while you are away from Friday: an app can't open it later. When you come back to Friday it closes. A tap on it can't open another app.
- **On the Lock Screen it shows no words**, only whether Friday listens, thinks or is done. While the iPhone is unlocked, the pill shows what you said and the answer. iOS can be some seconds late in telling Friday that you locked it, so an answer from just before may stay readable that long.
- If you called with the first way and another app is needed, the pill asks for one tap: iOS lets only the app on the screen open another one. You can also open Friday within 5 minutes, and it goes on.
- If something is missing, it asks out loud and listens, with the question on the pill. If it hears nothing it asks once more, and then leaves it. So a question never waits for a tap. While Friday is open, the question stays there, and you can type.
- iOS asks you once to allow it, and takes it away after some hours. Opening Friday brings it back.

On a real iPhone 13, "Hey Friday" works while Friday is open. With Friday not in front it kept running and heard all three calls in a test on 30 December 2026, but "only my voice" turned two of them away; the third set a timer. That check is looser now, and not tried again yet. Now and then it lets another voice in, or turns you away: Settings > Voice says when. The pill itself was only looked at in the simulator so far.

## Voices

In **Settings > Voice > Friday's voice** you can download three more lifelike voices: Supertonic (220 MB, Hindi too), Phonon (175 MB) and Kokoro (750 MB, needs a newer iPhone). The answer is on the screen at once, and the voice you chose says it as soon as it is awake. **Apple's voice only steps in if yours can't speak:** after 20 seconds of waiting, if it ended the app twice, or with Kokoro behind another app before iOS 27. Then the page says why. How long each voice needs to wake up on a real iPhone isn't measured yet.

**A voice that lives on your Mac,** such as Ru, is too big for an iPhone. Your Mac makes the sound, and the iPhone plays it:

1. Connect your Mac, see [below](#connect-your-mac).
2. **Settings > Voice > Friday's voice > On your Mac**, and pick one.

The Mac must be awake and near, with Friday open. If it can't be reached, the voice you had before speaks.

## Your Claude app, without the Mac

Friday has no login of its own. It hands your question to a shortcut, the Claude app on your iPhone answers with your own plan, and the shortcut brings the answer back.

You make the shortcut once. **Settings > Who answers** shows it too:

1. In Shortcuts, tap **+**.
2. Search for Claude, and add **Ask Claude**. Tap its arrow and turn off **Show When Run**.
3. Tap **Message**. In the row above the keyboard, swipe left and tap **Shortcut Input**.
4. Search for **Stop and Output** and add it. Tap **Result**, so that it shows a blue **Ask Claude**, once.
5. Tap the name on top, then **Rename**: `Friday Claude`.
6. Back in Friday, tap **Try it**. If Shortcuts asks whether text may be shared, tap **Always Allow**.

- Shortcuts comes up for a moment with each question. So Friday must be open: from another app or while locked, it asks you to open it first.
- It counts toward [your plan's limits](https://support.claude.com/en/articles/10263469-use-claude-app-intents-shortcuts-and-widgets-on-ios), and that app picks the model.
- Of a photo, only the words go along.

It answered on a real iPhone 13 on 30 December 2026. If the Claude app asks for a new sign-in, sign in there first.

## Your ChatGPT plan, through the Mac

[Connect your Mac](#connect-your-mac), pick **Your ChatGPT plan** there under **Brain and keys**, and let your Mac answer on the iPhone.

**The ChatGPT app on the iPhone can't do this alone.** Its "Ask ChatGPT" only opens the app: it has no place for a question and gives no answer back (version 1.2026.342, iOS 27.3).

## Put it on your iPhone

You need Xcode (free, from the App Store) and an iPhone with iOS 18 or later. Timers, alarms and Apple's AI need iOS 26, and that AI needs an iPhone with Apple Intelligence.

1. In Xcode, open **Settings > Apple Accounts** and sign in. A free account is enough.
2. Write your team in `iPhone/Team.xcconfig`, one line: `DEVELOPMENT_TEAM = XXXXXXXXXX`. If somebody else already uses the name `dev.friday.phone`, add a second line with your own: `FRIDAY_ID = your.name.friday`.
3. Connect the iPhone with a cable, unlock it, and tap **Trust**.
4. On the iPhone, turn on **Settings > Privacy & Security > Developer Mode**. It restarts.
5. Run this:

```bash
./phone install
```

6. The first time, the iPhone doesn't know you yet: **Settings > General > VPN & Device Management**, tap your name, then **Trust**.

**With a free account it works for 7 days.** Then run step 5 again. Nothing you set is lost. A paid Apple account makes that a year.

## Connect your Mac

1. In Friday on your Mac, open **iPhone** and turn it on.
2. In Friday on your iPhone, open **Settings > Your Mac** and scan the code.

- Both must be on the same Wi-Fi, or close to each other. The Mac must be awake, with Friday open.
- The code holds a secret that only these two have. The line between them is encrypted with it, and no server is in between.
- Before a message is sent, or anything risky, the question comes to your iPhone and to the Mac, wherever you started the task. See below.
- A locked Mac presses nothing. It only answers questions.

## When your Mac asks you something

You start a task on the Mac and walk to the kitchen. "Send this to Maya?" is then on the Mac and on your iPhone. So is the question when a word is missing, such as "Where are you flying from?".

- **The first answer counts,** from either one. The question then closes on the other. A second answer does nothing.
- **No answer means no,** after the same time on both: 30 seconds, or what you chose on the Mac in **Safety**.
- The Mac reads the question out. The iPhone only makes a short sound, because two voices at once would hear each other. Press the button, type, or tap the star and say it.
- If you are in the middle of something on the iPhone, that comes first. The Mac's question comes up after it.
- How the task went is then shown on the Mac, not on the iPhone.

**Where the iPhone can show it:**

| Friday on your iPhone is | What you get |
|---|---|
| open | The whole question, with its buttons |
| behind another app, with **Also in other apps, and locked** on | The pill, for some seconds, with ✕ and **Send**. A long message only fits in Friday itself, so open it. With the star over other apps turned off, a note says "Your Mac asks you something" |
| the same, and the iPhone is locked | Only that there is a question, without its words. Unlock it to say yes. This needs a passcode on the iPhone |
| behind another app or locked, without that switch | **Nothing** |
| closed (swiped away, or not opened since a restart) | **Nothing** |

The last two are a limit of iOS: it stops an app that isn't in use, and [its connection ends with that](https://developer.apple.com/forums/thread/91625). Waking it up takes Apple's push service, and so a server that hears about your questions. Friday has none. If you open Friday before the time is over, the question is there.

If the iPhone is out of reach, the Mac asks alone, as before. Both apps must be new enough: an older one on the iPhone doesn't show these questions.

This was tried in tests and in the simulator, not yet on a real iPhone: [Tested](tested.md#the-iphone-app).
