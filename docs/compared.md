# Skydive, Freefall and Friday

How the three are built, and what follows from it. This page compares **designs**. Nobody has run the same tasks through all three, so it doesn't say which one is faster or right more often.

- **HLD** (high-level design): the main parts and how they connect.
- **LLD** (low-level design): what happens inside, step by step.

For Skydive and Freefall, an email window is open and you say "Open Maya's message and tell her I'll be there at five." Friday's side, with a chat app, is in [How it works](how-it-works.md).

## Side by side

| | OpenAI Skydive | Freefall 0.4.0 | Friday 0.2.0 |
|---|---|---|---|
| **The idea** | One model sees, hears and decides, live | An AI looks at the screen and acts, in a loop | An AI writes the plan once; plain code does it and remembers it |
| **AI for a task you did before** | not stated; no way to skip the model is mentioned | yes, apart from instant commands such as "scroll down" | no |
| **AI for a new task** | all the time | once per turn | once in an app it knows; a few times in any other |
| **What the AI sees** | live video of the whole desktop | pictures of the whole screen, or one app in Private mode; names of controls | names of controls; one picture of a window when you ask about it, and a covered one if stuck |
| **Your voice** | goes to OpenAI | to OpenAI, or a model on your Mac | a model on your Mac; to OpenAI or Google only in live talk |
| **Proof of each step** | the model watches the video | checks after each step; may ask an AI | plain code compares the window with what the step promised |
| **Safety, in short** | fast checks, then a thinking model if flagged | allowed unless it looks risky | refused unless your words allow it |
| **Before sending** | shows it and waits a few seconds for your review | asks; can be turned off, except for logins, signatures and payments | asks; can't be turned off, and no answer means no |
| **Models** | OpenAI's | almost any, also on your Mac | Claude, OpenAI, Gemini, OpenRouter |
| **Computers** | macOS 26 or later, Windows | macOS 14 or later, Windows and Linux previews | macOS 15 or later |
| **Price** | in some paid ChatGPT plans | free, you pay for the model | nothing for the app, you pay for the model |
| **Open source** | not stated | yes, MIT | yes, MIT |

## What follows from Friday's design

1. **Repeats need no AI.** No waiting for a model and no cost. In our tests a repeat was ready to start in 1.2 to 1.5 seconds, and a new plan took the AI 3.3 to 4.2 seconds first.
2. **New tasks need fewer questions.** One for a whole plan, not one per turn.
3. **Less leaves the Mac.** Words and button names, not your screen.
4. **"Done" is proved** by code that can't be talked into a yes.
5. **The AI can't widen its own rights.** They come from your words, before the AI is asked.

## Where the others are ahead

Said plainly, because it is true:

1. **They see pictures and video.** Friday can look at one window when you ask, but it can't work in a drawing, a map or a game, or anywhere without named buttons.
2. **They do more in unknown apps.** Friday refuses to send, delete or pay there.
3. **They have been used by many people.** Friday has been tried on one Mac, a few times per app.
4. **Freefall has published results** with real models: its best planners got 26 of 30 tries right on its own test tasks. Friday's numbers are smaller tests of its own.
5. **Freefall runs on more systems,** with more models, can be used from other agents, and anybody may reuse its code.
6. **Skydive starts while you are still talking.** Friday waits until you are done.

## "Equal in the worst case"

That is what the design aims for: when memory and the single question don't fit, Friday falls back to a loop like theirs, over a live line if you have a key. It is **not proven yet**. For that we need the same 20 or so tasks in each app, with the same model, and a real key for the live line. Until then, points 1 and 2 above are real gaps.

## Skydive, the parts (HLD)

Solid lines: OpenAI has said this. Dashed lines: OpenAI hasn't said how it works.

```mermaid
flowchart LR
    subgraph PC["Your computer: ChatGPT app"]
        MIC["Microphone"]
        SCR["Screen"]
        HANDS["Mouse and keys"]
    end
    subgraph OAI["OpenAI"]
        AI["GPT-6.1 Terra<br/>one model: sees, hears, decides"]
        SAFE["Two-step safety check"]
    end
    MIC -->|"live voice"| AI
    SCR -->|"live video"| AI
    AI -->|"next action"| SAFE
    SAFE -.->|"action, format not public"| HANDS
    HANDS -->|"click, type"| SCR
```

## Skydive, step by step (LLD)

```mermaid
sequenceDiagram
    actor You
    participant App as ChatGPT app
    participant AI as GPT-6.1 Terra
    participant Safe as Safety check
    You->>App: "Open Maya's message..."
    par Voice, live
        App->>AI: Audio tokens, no text step
    and Screen, live
        App->>AI: Video of the desktop, never stops
    end
    Note over AI: Can start before you finish talking
    AI->>Safe: Click Maya
    Note over Safe: 1. Fast checks<br/>2. A thinking model, only if flagged
    Safe->>App: Goes ahead
    App-->>AI: Video shows the message open
    AI->>Safe: Type the answer
    Safe->>App: Goes ahead
    App->>You: Review before Send (a few seconds)
    You-->>App: You review it
    App-->>AI: Video shows it was sent
```

## Freefall, the parts (HLD)

Drawn with one possible set-up: speech to text on the Mac, and Claude Opus as the planner. Other models can take either place.

```mermaid
flowchart LR
    subgraph MAC["Your Mac"]
        subgraph APP["Mac app (Swift)"]
            EYES["Eyes: screen pictures<br/>and list of buttons"]
            EARS["Ears: your voice"]
            HANDS["Hands: click, type"]
        end
        subgraph BRAIN["Brain (Python)"]
            STT["Parakeet<br/>speech to text"]
            FAST{"Simple request?"}
            PLAN["Planner"]
            GATE{"Safety gate"}
        end
    end
    AI["Claude Opus<br/>outside your Mac"]
    EARS --> STT --> FAST
    FAST -->|"yes: no AI model"| GATE
    FAST -->|"no"| PLAN
    EYES -->|"picture + list"| PLAN
    PLAN -->|"request + picture + list"| AI
    AI -->|"command lines"| GATE
    GATE -->|"allowed"| HANDS
    HANDS -->|"screen changes"| EYES
```

## Freefall, step by step (LLD)

```mermaid
sequenceDiagram
    actor You
    participant App as Mac app
    participant Brain as Brain
    participant Gate as Safety gate
    participant AI as Claude Opus
    You->>App: "Open Maya's message..."
    App->>Brain: Sound
    Note over Brain: Turned into text
    Note over App,AI: Turn 1
    App->>Brain: Picture + list (#35;2 row "Maya")
    Brain->>AI: Request + picture + list
    AI-->>Brain: press #35;2
    Brain->>Gate: press #35;2
    Gate->>App: Allow
    Note over App: Checks #35;2 is unchanged, then presses it
    Note over App,AI: Turn 2
    App->>Brain: New picture + list
    Brain->>AI: Request + new picture + list
    AI-->>Brain: type #35;7 "I'll be there at five."
    Brain->>Gate: type #35;7
    Gate->>App: Allow
    AI-->>Brain: press #35;8 (Send)
    Brain->>Gate: press #35;8
    Gate->>You: Ask: press Send?
    You-->>Gate: Allow
    Gate->>App: Press it
    Note over App,AI: Turn 3
    App->>Brain: New picture + list
    Brain->>AI: Request + new picture + list
    AI-->>Brain: done "Told Maya"
    Note over Brain: Not accepted if the last action<br/>changed nothing on screen
```

## Friday

Its parts and steps are in [How it works](how-it-works.md): the first time, the next time, and an unknown app.

## Sources

- **Skydive:** [Meet Skydive](https://openai.com/index/meet-skydive/), the [Help Center](https://help.openai.com/en/articles/20001745-using-skydive-on-mac-and-windows) and the [system card](https://deploymentsafety.openai.com/gpt-6-1-terra/skydive), read on 29 and 30 December 2026. "Not stated" means those pages don't say. OpenAI also says that it doesn't keep video or audio from Skydive.
- **Freefall:** its [code and README](https://github.com/walidboulanouar/freefall) at version 0.4.0 (commit `07f9462`, 29 December 2026). The diagrams come from reading its code. The 26 of 30 is from its own `BENCHMARKS.md`.
- **Friday:** this repository, and [Tested](tested.md).

Something wrong or out of date here? Please say so, and it will be corrected.
