<h1 align="center">
  <img src="docs/images/star.png" alt="Friday's star" width="112"><br>
  Friday
</h1>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.3.0-5aa9ff" alt="Version 0.3.0">
  <img src="https://img.shields.io/badge/status-early-orange" alt="Status: early">
  <img src="https://img.shields.io/badge/macOS-15%2B-black?logo=apple" alt="macOS 15 or later">
  <img src="https://img.shields.io/badge/Mac-Apple%20silicon-black" alt="Apple silicon only">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-3fb68b" alt="Licence: MIT"></a>
  <img src="https://img.shields.io/badge/Swift-6-F05138?logo=swift&logoColor=white" alt="Swift 6">
</p>

<p align="center"><b>The Mac assistant that thinks once, proves every step, and remembers.</b></p>

<p align="center">
  <a href="https://friday.siddz.xyz/">Website</a> &nbsp;·&nbsp;
  <a href="https://friday.siddz.xyz/docs/">Docs</a> &nbsp;·&nbsp;
  <a href="https://github.com/sidgaikwad/friday/releases">Download</a>
</p>

<p align="center">
  <img src="docs/images/star-bar.gif" alt="Friday's star bar: it hears 'tell Maya I'll be late', opens her chat, types the message, asks before sending, and says it was sent." width="560"><br>
  <sub>The real star bar with a made-up task, at real speed.</sub>
</p>

You say what you want. An AI writes the whole plan once, plain code on your Mac carries it out and checks every step, and what worked is saved. The next time, Friday does it **with no AI at all**.

> **This is an early version.** Each real app was tried only a few times, and only one person has talked to it so far. [What works and what doesn't](#what-works-today) is written down honestly, so read that first.

<p align="center">
  <img src="docs/images/home.png" alt="Friday's window: a glowing star, snow, and a box to type in." width="720"><br>
  <sub>The app's own pages, with made-up content.</sub>
</p>

## Quickstart

1. **Install.** Download `Friday-macOS.dmg` from the [releases page](https://github.com/sidgaikwad/friday/releases) and drag Friday to Applications. The Mac blocks it the first time, because Apple hasn't checked it: open **System Settings > Privacy & Security** and click **Open Anyway**.
2. **Set it up.** Friday asks for Accessibility, and for the microphone if you want to talk, and offers to download its voice (about 1 GB). Then open **Brain and keys** and add your own API key: the first steps don't ask for it.
3. **Try it.** Hold the right ⌘ key and talk, or type in the window: *"make a note: buy milk"*. Press **Esc twice** to stop it at any moment.

> **If you build Friday yourself, a plan you already pay for can be the brain,** instead of an API key: Claude, through the Claude Code on your Mac or the Claude app on your iPhone, and ChatGPT, through the ChatGPT app on your Mac. Friday has no login of its own and never sees your password. What your plan may be used for is in that company's terms. The download takes a key.

**On your iPhone too:** reminders, timers, questions, and "on my Mac...". It is new, hardly tried on a real iPhone yet, and you build it yourself: [Friday on your iPhone](docs/iphone.md).

More in [Start](docs/start.md). From source, it is one command: `./friday`. It needs Apple's Command Line Tools, not Xcode, and an "Apple Development" certificate to sign with.

## How it works

```mermaid
flowchart LR
    YOU(["You"]) --> MEM{"1. Done<br/>before?"}
    MEM -->|"yes: no AI"| PERMIT
    MEM -->|"no"| KNOWN{"An app it<br/>knows well?"}
    KNOWN -->|"yes"| ONCE["2. AI, asked once<br/>writes the whole plan"]
    KNOWN -->|"no"| STEPS["3. AI, step by step<br/>live, or your usual AI"]
    ONCE --> PERMIT{"Permit<br/>allowed?"}
    STEPS --> PERMIT
    PERMIT --> DO["Hands<br/>press and type"]
    DO --> CHECK{"Checker<br/>did it work?"}
    CHECK -->|"proved: next step"| PERMIT
    CHECK -->|"all proved"| SAVE["Remember it,<br/>names left out"]
    SAVE -.-> MEM
```

The AI only ever *suggests*. The permit, the checker and the question before sending are plain code on your Mac, and no AI can switch them off. The full design, step by step, is in [How it works](docs/how-it-works.md).

## Why it is built this way

Assistants like Skydive and Freefall are built around a loop: look at the screen, ask the AI, act, look again. Friday puts two faster ways in front of that loop.

| | OpenAI Skydive | Freefall 0.4.0 | **Friday 0.3.0** |
|---|---|---|---|
| Something you did before | asks the AI again ¹ | asks the AI again, apart from a few instant commands ² | **repeats it with no AI** |
| Something new, in an app it knows | a loop | a loop | **the AI is asked once** |
| Something new, in any app | live video loop | screen loop | a few steps at a time, as a loop |
| What the AI gets | live video of your whole screen | your screen as pictures, and button names | **your words and button names** ³ |
| How it knows a step worked | the AI watches | checks after each step | **plain code proves what the step promised** |
| What it may do | safety checks look for danger | allowed unless it looks risky | **refused unless your own words allow it** |
| Open source | not stated | yes, MIT | yes, MIT |
| Runs on | macOS 26, Windows | macOS, Windows and Linux previews | macOS 15 |

<sub>¹ OpenAI doesn't mention a way to repeat a task without the model. ² Freefall's engine can hold named routines, but its Mac app doesn't use them in 0.4.0. ³ One picture of one window when you ask about your screen, and a covered one if it is stuck. Both only if you gave the permission. Sources and dates: [Compared](docs/compared.md).</sub>

### Where the intelligence is

A bigger AI model is something anybody can buy. Friday's own part is what happens around it:

1. **It learns.** *"Tell Maya I'll be late"* becomes *"tell ‹who› ‹what›"*, so the next one works for Ben too, with no AI, no wait and no cost. That is from the practice window: Notes, Calculator and WhatsApp still ask the AI each time.
2. **It knows what it did.** Every step comes with its proof, such as *the open chat is Maya's*. "Done" has to be shown, not claimed.
3. **It knows what it doesn't know.** Two chats called Alex? It stops and says so. It never picks one.
4. **It repairs itself.** If a button got a new name, the saved steps stop, the AI is asked once, and the new plan takes the old one's place.
5. **It can't be talked into things.** The permit is made from *your* words. A message on the screen that says "send this to everyone" changes nothing.

### The best case and the worst case

- **Best case:** a task you did before. No AI, and no waiting for one.
- **Usual case:** a new task in an app it knows. One question to the AI instead of one per step.
- **Worst case:** an unknown app. Then Friday works in a loop as the others do, live or step by step, so its design falls back to theirs.

**Is it equal in the worst case today? In design yes, in results not proven.** Three real gaps: Friday works by names and not video. It can answer questions about a drawing or a game, but not use one. In an unknown app it refuses to send, delete or pay. And the live way hasn't been tried with a real key. Nobody has run the same tasks through all three yet, so we don't say that Friday is faster or more often right.

## Features

<table>
<tr>
<td width="50%"><img src="docs/images/asking.png" alt="Friday asks: Send this to Maya?"></td>
<td width="50%"><img src="docs/images/learned.png" alt="The Learned page, with saved tasks and blanks."></td>
</tr>
<tr>
<td><b>Asks before it matters.</b> It shows who and what. No answer means no.</td>
<td><b>Remembers what worked,</b> with blanks where the names were.</td>
</tr>
<tr>
<td><img src="docs/images/activity.png" alt="The Activity page, with times and which tasks used no AI."></td>
<td><img src="docs/images/privacy.png" alt="The Privacy page, with what leaves the Mac and what stays."></td>
</tr>
<tr>
<td><b>Shows its work:</b> how each task went, how long it took, and whether AI was used.</td>
<td><b>Says what leaves the Mac,</b> and shows you exactly what was sent.</td>
</tr>
</table>

**Doing things**
- **Any app,** with nothing to set up. Calculator, Notes and WhatsApp have extra care built in.
- **Small things with no AI:** open a website, search the web or YouTube, scroll, tabs, and "how is my Mac doing?".
- **Plain questions** get an answer, without opening an app.
- **Start a Claude Code session** by saying what it should do.

**Talking**
- **"Hey Friday",** or hold one key. The usual one is the right ⌘; you can choose another.
- **Hearing and speaking run on your Mac.** Pick from [several models](docs/start.md#the-voice), Hindi and Marathi too.
- **Ask about what is on your screen:** "what should I fill here?", "what does this error mean?" It looks at that one window, once, and only when you ask.
- **Go on talking** after an answer, correct it while it works, or say what comes next.
- **Only my voice,** if you want it to ignore others.
- **Live talk,** optional, with your own OpenAI or Google key.

**Being yours**
- **Your own keys** for Claude, OpenAI, Google Gemini, OpenRouter, ElevenLabs and Hugging Face, kept in the Mac's Keychain. [More about keys](docs/keys.md).
- **Eight colour themes,** solid or glass, day and night. Nothing stays on the screen when it is idle.
- **What it spends,** per brain and per day.

<p align="center"><img src="docs/images/themes.png" alt="Four of the eight themes: Midnight, Purple, Rose and Lavender." width="720"></p>

And it has weather: snow, cherry blossom, autumn leaves, rain, sun or something eerie. It follows the season by itself, or you pick one.

<p align="center"><img src="docs/images/weather.png" alt="Six weathers in Friday's window: snow, cherry blossom, autumn leaves, rain, sun and eerie fog." width="720"></p>

## What works today

| | How sure |
|---|---|
| Sums in Calculator | 10 of 10, in the real app |
| New notes in Notes | 10 of 10, in the real app |
| WhatsApp drafts to yourself | 10 of 10, in the real app |
| WhatsApp message to yourself | worked, one real message |
| WhatsApp message to someone else | 19 of 20 in a pretend WhatsApp; never tried with a real person |
| Reminders, Clock, TextEdit, Calendar, Stickies | one task each, all worked in the end |
| Repeats with no AI | 26 sent to the right person, in the practice window |
| Voice models | measured with made-up sound only; **one person** has used it with a microphone |
| Websites, searches, browser tabs | worked for real in Chrome, a few tries |
| Scroll and zoom, Claude Code | built; **not checked for real yet** |
| Your own keys, live connection, live talk | built; **not tried with a real key yet** |

All numbers, how they were measured and what they don't prove: [Tested](docs/tested.md).

## Safety

- **Asks before it sends, deletes, pays or signs in.** This can't be turned off, except for messages to Claude Code. It knows those buttons by their words, in 12 languages, so stay close when money is involved.
- **Esc twice stops it.** So does moving the mouse.
- **Never touches** terminals, code editors, password managers or System Settings. You can add more apps.
- **Never types a password,** and never answers the Mac's own permission questions.
- **Never sends twice.** If it isn't sure that a message went out, it stops and tells you.

More in [Safety](docs/safety.md) and [What leaves your Mac](docs/privacy.md).

## Docs

| | |
|---|---|
| [Short answers](docs/answers.md) | What people ask first |
| [Start](docs/start.md) | Install, set up, first tasks, the voice |
| [What you can say](docs/say.md) | Sentences to try, and how sure each one is |
| [Friday on your iPhone](docs/iphone.md) | What it can do there, how to put it on, and how to connect your Mac |
| [How it works](docs/how-it-works.md) | Friday's design, from the big parts down to each step |
| [Compared](docs/compared.md) | How Skydive, Freefall and Friday are built, with diagrams |
| [Safety](docs/safety.md) | What it asks, what it refuses, how to stop it |
| [What leaves your Mac](docs/privacy.md) | What goes to which company, and what never does |
| [Brain and keys](docs/keys.md) | Your own key, or your Claude or ChatGPT plan |
| [When it doesn't work](docs/help.md) | The usual problems and what to do |
| [Tested](docs/tested.md) | Every number we have |
| [Checklist](docs/CHECKLIST.md) and [plan](docs/PLAN.md) | What is built, what is next, and why |

## For developers

```bash
./friday            # build and open the app
./friday install    # put it in Applications, so that Spotlight and Raycast find it
./test              # run every test; no network, no key, nothing is pressed
./practice          # watch Friday handle a pretend chat app, in the Terminal
./practice-window   # a real window with made-up chats; its Send button sends nothing
./release           # make dist/Friday-macOS.dmg
```

All Swift: the Mac app, the iPhone app and the tools to try them. See [Contributing](CONTRIBUTING.md) and [Security](SECURITY.md).

## What comes next

1. Try it with more voices and real keys.
2. Run the same tasks through Friday and Freefall, and publish both results.
3. Apple's approval, so that Macs open it without a warning.
4. Friday for iPhone, ready to install. Today you build it yourself.

## Credit

Hearing and speaking use [FluidAudio](https://github.com/FluidInference/FluidAudio) (Apache 2.0), Parakeet (CC BY 4.0, NVIDIA; Redux and Ultra by Moondream) and Kokoro (Apache 2.0). If you download them in Friday, also Phonon (Apache 2.0, Gradium) and Supertonic 3 (OpenRAIL-M, Supertone; its licence forbids some uses). Ru, our own voice, is built on ZONOS3-Mini (Apache 2.0, Zyphra) and mlx-audio (MIT), and isn't part of the downloads.

Some of these ideas come from studying [Freefall](https://github.com/walidboulanouar/freefall) (MIT). There is no Freefall app code here. Some of its test examples are used to test Friday's safety rules; they are in [Tests/FridayCoreTests/FreefallCases](Tests/FridayCoreTests/FreefallCases), with Freefall's licence.

Friday isn't connected to OpenAI, Anthropic, Google, Apple, WhatsApp or Freefall. Their names belong to them.

## Licence

[MIT](LICENSE). You may use, change and share the code, as long as the notice stays with it. The voice models and other parts under [Credit](#credit) keep their own licences.
