# Start

You need a Mac with Apple silicon and macOS 15 or later.

> **These pages describe the download, 0.3.0.** Two things you only get if you build them yourself: a Claude or ChatGPT plan as the brain, and [the iPhone app](iphone.md).

## Install

1. Download `Friday-macOS.dmg` from the [releases page](https://github.com/sidgaikwad/friday/releases) and open it.
2. Drag Friday to Applications, and open it from there.
3. The Mac says it can't check Friday. Open **System Settings > Privacy & Security**, scroll down and click **Open Anyway**. Once is enough for each version.

Why the warning: Apple only skips it for apps from its paid developer program, and Friday isn't in it yet.

**To check the download,** put `SHA256SUMS` from the same release next to it:

```bash
shasum -a 256 -c SHA256SUMS
```

It should print `Friday-macOS.dmg: OK`.

## Set it up

Friday walks you through this:

1. **Accessibility.** This lets it read an app's buttons and press them. It can't work without it. The microphone is there too, if you want to talk.
2. **Hearing and speaking,** if you want to talk to it. About 1 GB to download, and then it runs on your Mac.
3. **A brain.** Here you only pick one of the three it shows. There is no box for a key.

After that, open **Brain and keys** and click **Add key**. Paste your own key for Claude, OpenAI, Google Gemini or OpenRouter there, and click **Save and test**. See [Brain and keys](keys.md).

Without a brain, Friday still does the small things and what it has already learned.

## First things to try

| Say or type | What happens |
|---|---|
| "make a note: buy milk" | A new note in Notes. It never changes a note you already have |
| "what is 48 times 12" | It presses the buttons in Calculator and tells you the answer |
| "in Reminders, add buy bread" | An app it was never prepared for |
| "search Google for pasta recipes" | The results, in your browser. No AI needed |
| "what should I fill here?" | With a form in front of you. It looks at that window once and answers. It needs **Screen Recording** in **Safety**, and a restart of Friday after you turn it on |
| "how is my Mac doing" | Memory, processor, battery and disk |
| "whatsapp myself: buy milk" | It types the message, then asks before it sends |

Then say the one for Reminders again with other words in it: "in Reminders, add call the bank". If it was saved, **Activity** shows "no AI" next to it.

More of them, for the Mac and the iPhone: [What you can say](say.md).

## Talking to it

| | |
|---|---|
| Hold the right ⌘ key | Talk while you hold it. You can choose another key in **Shortcuts** |
| Tap that key twice | Keeps listening, so your hands are free. Tap once more when you are done |
| "Hey Friday, ..." | If you turn on listening for its name in **Voice** |
| "Yes" or "no" | When it asks you something. Only a clear yes counts |
| Esc twice | Stops it, always |
| A click in another app | Ends listening and speaking. A task goes on |

With "Hey Friday" on, you can go on for 10 seconds after a spoken answer without saying its name. If you are still talking when they are over, it hears you out. After that, call it again: it knows what you two said until it was quiet for 20 minutes. It works after something you said, not after something you typed, and not with **Speak answers** on **Never**.

**When something is missing, it asks you.** "Plan a trip to France" gets "Where are you flying from?", out loud. The pill shows the question, and "I'm listening" when it is your turn. Just say the answer: there is nothing to press, and Friday's window stays closed. If it hears nothing it asks once more, and then leaves it. "Never mind" ends it. Later you can still say "Hey Friday, from Mumbai".

If you typed, it listens too, without a sound: moving bars show it. If you say nothing, an **Answer** button waits, and you can type the answer in the menu bar. To keep the microphone closed after typing, turn off **Voice > Hear my answers**. If you named the answers yourself ("Monday or Tuesday, ask me which"), each has its own button.

**Before it sends,** the pill shows who gets it and what it says, with ✕ and **Send**. You can also say "send" or "no". After a spoken "send" you have two seconds to say "stop".

**Before it deletes, pays or signs in,** you have to press the button. Your voice can't do it.

An unclear answer is asked again, and no answer means no.

**If you connected your iPhone,** it asks there too, and the first answer counts. Friday must be open there, or listening behind other apps: [what comes when](iphone.md#when-your-mac-asks-you-something).

## The voice

Pick these in **Voice**. All of them run on your Mac.

| Hears you | Languages | Download |
|---|---|---:|
| Parakeet Redux | English and 24 more European languages | 220 MB |
| Parakeet Ultra | the same, with the fewest mistakes | 630 MB |
| Apple | Hindi, Marathi and many more; add the language in the Mac's Dictation settings | none |

| Speaks to you | Languages | Download |
|---|---|---:|
| Kokoro | English, 7 voices | 750 MB |
| Phonon | English, 4 voices | 175 MB |
| Supertonic 3 | 31 languages, Hindi too | 220 MB |
| Ru, your own | 10 languages, Hindi too, 27 voices | only on our own Macs, see below |
| The Mac's voice | your Mac's languages | none |

**Ru** is a project of its own and not part of Friday's downloads. It shows up under **Who speaks** once you ran `./use-in-friday` in its folder. Friday only starts it, and never changes or removes it.

## Removing it

Quit Friday and move it to the Trash. What it saved is in `~/Library/Application Support/Friday`: your history, saved tasks, the last request to your brain and some voice models. The two usual voice models, about 1 GB, are in `~/Library/Application Support/FluidAudio` and `~/.cache/fluidaudio`, where other programs can share them. Remove your keys in **Brain and keys** first, because they are in the Mac's Keychain.
