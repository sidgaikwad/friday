# Brain and keys

Friday needs an AI for new tasks and questions: its brain. It comes with none inside. You pick yours in **Brain and keys**: your own key, or, if you build Friday yourself, a plan you already pay for.

## A plan you already pay for

**Only in a Friday you build yourself.** The download, 0.3.0, takes a key. Both companies have rules for apps that use their plans, so the download waits until it is clear that Friday keeps them.

| Plan | How it is reached | What you need |
|---|---|---|
| **Claude** | Through the Claude Code on your Mac | Claude Code, signed in |
| **ChatGPT** | Through the ChatGPT app on your Mac | The ChatGPT app, signed in |

- There is no extra bill. It counts toward your plan's limits.
- Friday has no login of its own and never sees your password.
- What your plan may be used for is in that company's terms.

On your iPhone, the Claude app can answer too: [Friday on your iPhone](iphone.md#your-claude-app-without-the-mac).

## Your own keys

You pay that company for what you use. **Usage** shows what the brains cost.

| Key | What it adds | Tried with a real key? |
|---|---|---|
| **Claude** (Anthropic) | A brain. The one Friday was tested with | Not this way yet; Claude itself was tested through a Claude subscription |
| **OpenAI** | A brain, the live line, live talk | No |
| **Google Gemini** | A brain, the live line, live talk | No |
| **OpenRouter** | Many brains with one key | No |
| **ElevenLabs** | More voices | No |
| **Hugging Face** | Kokoro on a server, instead of on your Mac | No |

**You need one brain** for new tasks and questions. Everything else is extra. Without any, Friday still does the small things and what it has already learned.

## Adding a key

1. Make a key at the company's own website.
2. In Friday, open **Brain and keys**, choose the service and paste it.
3. Friday tests it at once, and says so in plain words if it is wrong. That part was tried: all six services refused a wrong key.

Friday keeps the key in the Mac's Keychain and sends it only to that company. **Remove** deletes it.

## Live: two different things

- **Live connection.** In an app Friday doesn't know, one open line suggests the next step. It gets words and names, no picture. If it fails, your usual brain goes on.
- **Live talk.** You talk with the model as on the phone, and can talk over it. It gets your voice. It can't press anything: it can only say that you want something done, and then Friday takes *your* words through the permit, the checks and the question before sending.

Both are off until you turn them on. A live talk ends by itself after 20 seconds of silence, or after 10 minutes.

## If a service fails

- **Voice:** Friday goes on with Kokoro, or the Mac's own voice.
- **Live:** it goes on with your brain.
- **Brain:** it says what is wrong. What it has already learned still works.
