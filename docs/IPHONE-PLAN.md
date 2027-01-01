# The iPhone app, thought through again

Started on 1 January 2027. Nothing is built from this until each decision below is made. One decision at a time.

## What went wrong

The first iPhone app grew from 30 December 2026 on by adding one fix after the other. Its core, `Phone.swift`, has 1,948 lines and was changed in 67 commits. Three choices were never really made:

1. **When may it listen?** There are six ways to begin. When the iPhone thinks it heard "Hey Friday" and Friday's own ears are off, Friday opens the microphone without checking that the name was said.
2. **Who thinks?** With the Claude app, each question opens Shortcuts, then Claude, then Friday again.
3. **What may it touch?** It filled a cart at Zepto that the Zepto app never shows.

## What an iPhone allows

| | Yes or no | How we know |
|---|---|---|
| Wake by voice with nothing running | Only Siri | Apple gives no other app this |
| "Hey Friday" with Friday's own ears | Yes, but the orange dot stays on all the time | Tried on a real iPhone 13 |
| "Hey Friday" through Vocal Shortcuts | Yes, but Apple decides what sounds right, and we can't change that | Tried on a real iPhone 13 |
| The side button | Only in Japan | [Apple](https://developer.apple.com/documentation/appintents/launching-your-voice-based-conversational-app-from-the-side-button-of-iphone) |
| A button on the Lock Screen or in Control Center | Yes, without Shortcuts | It is built. Not tried on a real iPhone yet |
| "Hey Siri, talk to Friday" | Should work, without building a shortcut | It is built. Not tried on a real iPhone yet |
| Ask the Claude app | Only through Shortcuts | Tried |
| Ask an AI without leaving Friday | With a key of your own, or through your Mac | In tests and the simulator |
| Press buttons in other apps | Only with Apple's testing engine: Developer Mode, and a new install every 7 days with a free account. Never from the App Store | One button in Settings, on a real iPhone 13. In the real Zepto only read, never pressed |

## Keep or build new

- **Keep**, with its tests: understanding sentences and times, reminders, calendar, timers, messages, the voices, and the line to the Mac.
- **Build new:** the core that decides when it listens, thinks, speaks and stops. All screens.
- **Leave out**, if you agree: the Claude app through Shortcuts, the floating window, and the second Zepto cart.

## The decisions

| | Question | What we would pick | Decided |
|---|---|---|---|
| 1 | Who is it for first? | The people who install it themselves. Only then can it press buttons. That part stays separate, so an App Store version can leave it out | open |
| 2 | When may it listen? | Only after a press. One sentence, then the microphone closes. "Hey Friday" stays off until you turn it on, and then it checks the name before anything shows | open |
| 3 | Who thinks? | Plain code first. Then your Mac when it is near, or your own key. Never another app | open |
| 4 | Which five things must work every time? | To pick together, each with a test on the real iPhone | open |
| 5 | How does it look? | Pictures to choose from, before any code | open |

A part counts as done only when it worked on a real iPhone, not when its tests pass.
