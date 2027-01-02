# Checklist

**Where we are (1 January 2027):** the Mac app is built, and version 0.3.0 can be made with one command. Most of what is open needs something only you have: a microphone and your voice, a real key, or your opinion.

How we use this list:

- One item at a time. Each is explained in plain words before it is built.
- An item is ticked only when its tests pass. Each one gets its own commit.
- Everything is written from scratch. ◆ marks a place where a piece of Freefall could save time. It is used only if you say yes at that point, and its license notice comes with it.
- Steps 1 to 3 are in detail. Later steps are lighter, because what we learn will change them.

## Step 1. Runner and checker, on a pretend chat window

No AI, no real app. The *runner* follows a written plan. The *checker* proves each step worked.

- [x] **1.1 Empty project.** A Swift project with one command that runs all tests. *Done when: a good test passes and a broken one fails, without installing Xcode.*
- [x] **1.2 What a screen is.** Each thing on it has a kind, a name and a value, such as row, "Maya". *Done when: a screen can be listed as plain text.*
- [x] **1.3 The pretend chat window.** A chat list longer than the window, a search box, a message box. It can also misbehave: be slow, or ignore a press. *Done when: tests can scroll it, search it and open a chat.*
- [x] **1.4 Plan reader.** Turns the written plan into steps. *Done when: a bad line, a step with no check, or a Tab in typed text is refused before anything runs.*
- [x] **1.5 Checker.** "See this", "this is gone", "this says that". It waits for slow screens, up to a limit. *Done when: it never says yes on a wrong screen in the tests.*
- [x] **1.6 Press by name.** *Done when: it presses the one match, and with two matches it stops and names both.*
- [x] **1.7 Type and read back.** *Done when: it proves the text is in the box, and refuses if the wrong chat is open.*
- [x] **1.8 Find what is off the screen.** Look, then search, then scroll. *Done when: it finds a chat that moved, and stops at the end of the list if the chat isn't there. It also notices a second Maya who is off the screen, which 1.6 can't see.*
- [x] **1.9 Stop and say why.** *Done when: every stop names the step, the reason, and whether something may already have happened.*
- [x] **1.10 The whole task.** Open Maya's chat and type a message. *Done when: it works with the chat on screen, moved, scrolled away and only found by search, and stops with two Mayas, a dead button and the wrong chat.*
- [x] **1.11 Watch it run.** A command that runs a plan and prints each step and its proof. *Done when: you have run it yourself.*

## Step 2. Permit

A *permit* is the list of what one task may touch: the app, the person, the actions. Anything not on it is refused.

- [x] **2.1 The permit itself.** *Done when: an empty permit allows nothing.*
- [x] **2.2 Checked twice.** The whole plan before it starts, then each step just before it runs. *Done when: a plan that leaves its app or person never starts.*
- [x] **2.3 Spot send, delete and pay.** From the button's name and the words around it, never from what the AI says about it. *Done when: "Continue" under "You will be charged" counts as paying.*
- [x] **2.4 Test cases ◆.** Freefall's 344 screens and 127 everyday requests, or our own list. *Done when: every risky one asks and no everyday one does.*
- [x] **2.5 Ask and wait.** *Done when: no answer means no, and one yes covers one press only.*
- [x] **2.6 The right person.** *Done when: the open chat is proved to be theirs before typing, and again before sending.*
- [x] **2.7 Never touch.** Terminals, code editors, password boxes and the Mac's own permission windows. *Done when: no permit can allow them.*
- [x] **2.8 Never send twice.** *Done when: after an unclear send, it stops and tells you.*

**How 2.4 went.** The rules were written from one half of Freefall's examples. On the other half, unseen, they caught 135 of 138 risky ones the first time, and asked needlessly on 4 of 103 everyday ones. The gaps were then fixed. One needless ask is left on purpose: a menu item called Lock.

**Gaps we know of.** A risky button in a language that isn't on the list isn't recognised. "Never touch" goes by the app's name until 3.4 checks which app is really in front.

## Step 3. Real hands, in a safe place

*Accessibility* is the Mac's way for one app to read and press another app's buttons, with your permission.

- [x] **3.1 Practice app ◆.** A real window we own, with a long chat list and two people with one name. Its Send button sends nothing. *Done when: you can click around in it.*
- [x] **3.2 An app that keeps its permission ◆.** Signed the same way every time. *Done when: a rebuild doesn't ask for permission again.*
- [x] **3.3 Read a real window ◆.** *Done when: the practice app comes out as the same plain list as in 1.2.*
- [x] **3.4 Press and type for real ◆.** *Done when: it checks the right app is in front just before typing.*
- [x] **3.5 Scroll and search for real.** *Done when: it finds a chat far down the practice list.*
- [x] **3.6 Stop at any moment ◆.** *Done when: pressing Esc twice, or taking the mouse, stops it.*
- [x] **3.7 Same plans, real window.** *Done when: step 1's plans pass 10 times in a row.*
- [x] **3.8 Look at your real apps, touch nothing.** You pick the apps. We save counts and times only, no names or messages. *Done when: we know how fast each can be read, and how many buttons have names.*

**What WhatsApp showed (one window, one moment).** 71 things, read in about 70 to 150 ms. 23 of 25 buttons have names, so step 7 needn't move up for WhatsApp. Two things to solve before Friday can use it:

- It has no rows. Its chats come through as some other sort of thing, so Friday must learn what a WhatsApp chat looks like.
- It shows no search box until, perhaps, Search is pressed. Not checked, because nothing was pressed.

**What Notes showed (one window, one moment).** 77 things, read in 12 ms. 14 of 20 buttons have names (menu buttons included). It has real rows. The box for the note itself has no name, so Friday couldn't yet ask for it by name.

**Friday may not see a window on another desktop.** Notes wasn't seen until it was brought up. So an app must be in front before it is read.

**Stop and decide here.** If your real apps have few names, step 7 moves up.

## Step 4. Planner

- [ ] **4.1 How Friday reaches the AI.** Decided on 31 December 2026: all ways are in `main`. Your Claude plan, your ChatGPT plan, or an API key you paste yourself, kept in the Mac's Keychain. Until then the two plans had branches of their own. *Done when: both work, and you can see which one is in use.* The subscription works; the key way still needs one try with a real key.
- [x] **4.2 What gets sent.** Your words and the button names, no picture. *Done when: you can see exactly what was sent.*
- [x] **4.3 One call, one plan.** *Done when: a plan the reader refuses never runs.*
- [x] **4.4 The permit comes from your words.** Never from text on the screen. *Done when: a message saying "send this to everyone" changes nothing.*
- [x] **4.5 Ask when something is missing.** Such as which Maya, or what to say.
- [x] **4.6 Measure it.** 20 plain requests in the practice app: how many right, how long, what it cost.

**How 4.6 went.** 20 of 20 right on the first run, with Claude Opus 5.6 at low effort, and the requests were written before the planner saw any. Nothing went to the wrong person. The AI took about 3 seconds, 6.5 at most. All 20 would cost about $0.16 at API prices; through the subscription they count towards the plan's limits.

**What that doesn't prove.** They are short, plain requests, each run once, for one simple made-up app.

**Left for 4.1.** The API key way is written and its request matches the docs, but it has never been tried with a real key. Paste yours with `./friday brain key`.

**Which words allow sending** (such as "tell" and "send") is a fixed list in English, Hindi and Marathi. With any other word, Friday refuses to send.

## Step 5. Memory

- [x] **5.1 Blanks.** The person and the message can change, the steps stay.
- [x] **5.2 Save only what worked.** Every check passed, or it isn't saved.
- [x] **5.3 Know a repeat.** If it isn't sure, it goes to the planner.
- [x] **5.4 The hard case.** *Done when: a repeat works after the chat has moved off the screen, with no AI.*
- [x] **5.5 When the app has changed.** It stops, asks the planner once, and saves the new plan.
- [x] **5.6 See and delete saved tasks.**
- [x] **5.7 Time it** against a new task.

**How it went.** In the practice window, 26 repeats were sent to the right person with no AI. Others were stopped by a moving mouse, as they should be. Friday was ready to start in 1.2 to 1.5 seconds. A new task took the AI 3.3 to 4.2 seconds first, in three tries.

**The hard case (5.4)** works with real hands: Maya was messaged, 13 other chats pushed hers off the screen, and the repeat found her with no AI. This is now part of the practice window's own self-check, which never shows on the screen.

**When the app has changed (5.5).** `./friday update` renames the message box and the button. Both ways round, Friday stopped, asked the AI once, sent one message and saved the new plan. Once Send may have been pressed, it never tries again.

**What is kept.** Only steps with blanks, in a file on this Mac. A name or a message is never saved. If a request has any word outside a fixed list of everyday ones, it isn't saved at all.

**What goes to the AI anyway.** Anything that needs other words than yours ("ask Zoe if she got the parcel"), orders about the message ("in French"), and things that aren't words ("my location"). The lists behind this are fixed and can't catch everything, so read the question before you say yes: it shows the exact words.

## Step 6. First real apps

Each one must work 10 times out of 10 before the next.

- [x] **6.1 A harmless app:** Calculator.

  **How it went.** `./friday sums` did 10 of 10 sums with the real Calculator's buttons on the first try, and read each answer off its screen. About half a second each. That run used no AI. Separately, the AI's plans were right for 11 of 11 requests, on a pretend Calculator, in 3.5 to 7 seconds each. The two together were then tried once on the real one, by you, with a sum in your own words, and it worked.

  **What it showed.** An app on another desktop can't be read until it is brought up. Calculator doesn't name its displays, so Friday has a small part made just for its window. Each new app may need one. Sums aren't saved for repeating yet.

- [x] **6.1b Notes, new notes only.** Friday makes a new note and types in it. It never opens, changes or deletes a note you already have. *Done when: 10 of 10 new notes hold exactly the right words.*

  **How it went.** `./friday notes-ten` wrote 10 of 10 notes in the real Notes, 0.2 to 0.7 seconds each, among them emoji, Hindi, quotes and misspelled words. That run used no AI. Separately, the AI's plans were right for 11 of 11 requests on a pretend Notes. The two together haven't been tried on the real one yet.

  **The first try stopped before typing.** Notes doesn't give its text the usual way, so Friday couldn't tell that the new note was empty. Now it asks for the number of letters: 0 is empty, and no answer is not.

  **What it can't do.** Each note is one line. The words are checked right after typing, so a later correction by Notes wouldn't be noticed.

- [x] **6.1c See the star bar early.** A moving demo at real size, right after Notes (this is 8.5, moved up). A demo only: it isn't connected to Friday until you like it. *Done when: you say it looks better than Freefall's.*

  **Approved on 30 December 2026:** better than Freefall's. `./star` plays it. The star is the one from our own Freefall bar, with its rays and sparks. It lights the glass, the edge lights up as steps are proven, and at rest nothing is left. The voice and the tasks in it are made up. It draws 120 pictures a second with none late, but uses about a third of one processor core while it shows, in a test build: bring that down in 8.5.

- [x] **6.2 A chat app, drafts only.** The permit blocks sending. *First: a box that gives no answer must not be read as empty, in any app. Notes does this already.*

  **How 6.2 went (WhatsApp, 30 December 2026).** 10 of 10 drafts held exactly the right words in the real app, in the user's chat with themself, about 4 seconds each, without AI. Each was taken out again and nothing was sent. With Claude on a pretend WhatsApp: 11 of 12 requests right; in the twelfth it asked who "the dentist" is instead of typing.
  - It can't send there: the permit refuses a plan with Send or Return before it starts, and the hands press no Send button and no Return in WhatsApp.
  - Friday finds a chat with WhatsApp's own search, and never takes a message with that name in it for the chat.
  - Opening someone's chat can mark their messages as read, and typing can show "typing…" to them.
  - Not tried yet: Claude and the real WhatsApp together, and other people's chats.
- [x] **6.3 Send to yourself.** It asks first. *Done when: a message to yourself is sent once in the real WhatsApp, after your yes, and proven.*

  **How 6.3 went (30 December 2026).** The first real try worked: Claude planned "whatsapp myself: buy milk" in 6 seconds, Friday typed it, asked, sent it once after the yes, and all 11 steps were proven. That is one message, so it isn't a measured success rate. It was also the first time Claude and the real WhatsApp worked together. On a pretend WhatsApp, with Claude: 8 of 8 requests right, each asked once before sending. Messages to anyone else stay drafts. Claude is never told your name: your chat is called "Myself (You)". The hands check again just before Send that it is your chat, in two places, because a group can have such a name too.

- [x] **6.5 Any app, without preparing it.** Nobody should have to teach Friday an app. It reads the names of the buttons and boxes, Claude plans the next few steps, and a new screen means a new look. What worked is remembered. Built before 6.4, because it is the biggest unproven part. *Decided: a name Friday isn't sure about is hidden from Claude. Done when: it is measured on 5 apps we never prepared, and it stops instead of guessing.* Result, 30 Dec 2026, with Claude: 11 of 11 requests in made-up apps it was never told about, and one request each in 5 real ones: Reminders, Clock, TextEdit, Calendar and Stickies, 9 to 14 seconds each. Reminders needed three fixes first. That is one try per app, not a success rate. It never sends, deletes, pays or signs in there.
- [x] **6.4 Send to someone else.** It asks first, and shows who and what. Your yes is for that person and those words only: the hands check both again right before the press. *Result, 30 Dec 2026, with Claude on a pretend WhatsApp: 19 of 20; the 20th asked who "the dentist" is. Not tried with a real person yet: that try is yours.*
- [ ] **6.6 From any page of WhatsApp.** If WhatsApp shows Updates or Calls, Friday goes to Chats first. "Find" and "search for" open a chat. *On 31 December 2026 two real tries failed: WhatsApp was on Updates, whose search box finds channels, and Friday couldn't close it. It also asked again for something already answered, because the next AI got the answer without its question. Both are fixed. The next real try went to Chats and searched there, but didn't see the chat: it was the user's own, "My notes (You)", which Friday calls "Myself (You)". Your own chat now answers to its real name too. And a question with quotes in it was read out as an answer. Fixed, and then it worked in the real one: "search my notes in WhatsApp and message him hi" asked who, found the chat and sent it once. Left: one try that starts on Updates.*

## Step 7. Helper

- [x] **7.1 Know when it is stuck,** and say so. *Built.*
- [ ] **7.2 Look at one picture,** with passwords covered. *Built, tried with made-up pictures only. Needs the Screen Recording permission.*
- [x] **7.3 Same permit.** *Done when: it can't do anything the runner couldn't.* *The picture only gives names to buttons. Every press still goes through the permit.*

## Step 8. Voice and star bar

**The look is a firm requirement, not a finishing touch.** Friday must look clearly more modern and polished than Freefall. The star is the app's logo, and it also shows inside the app, so no screen is ever blank. Good UI design skills are chosen with you before this step starts. Nothing is built in until you have seen it move at real size.


- [x] **8.1 Kokoro without Python.** A small try-out first, because nobody has tried it here yet. We pick a way that also runs on an iPhone. *FluidAudio. 7 of 7 sentences right. It runs in its own program, because of a crash in macOS before 26.6. Not tried on an iPhone.*
- [x] **8.2 Speech to text,** on the Mac. Compare Apple's built-in one with Parakeet, the one used today. Same rule: it must also run on an iPhone. *Parakeet, with Apple's as a choice. 7 of 7 sentences read back right, with Friday's own voice, not yours.*
- [ ] **8.3 "Hey Friday" and "hello Friday".** Talk about the day Friday is ignored. *Built, tried with made-up sound. Not yet with a microphone.*
- [ ] **8.4 It doesn't hear itself.** *Built. Not yet tried with a microphone.*
- [x] **8.5 Star bar.** The demo from 6.1c, connected to Friday. *You approved the demo ("better"), it is connected, and you have used it in the real app. Since then it became as small as the pill in Freefall, and uses far less of the processor.*
- [ ] **8.6 Setup and settings screens.** Proposed first, with the star in every empty screen. *Done when: you say it looks better than Freefall, side by side.* *Built: eight colour themes, each with its own sidebar, hover and selection colour, solid or glass, day and night. Waits for your judgement.*
- [ ] **8.10 App icon.** The star, at every size from the menu bar to the Dock. *Done when: you have picked one of a few versions.* *One version made. Waits for your judgement.*
- [ ] **8.7 Only my voice.** *Built, tried with made-up voices. Waits for your recording.*
- [ ] **8.8 Claude usage section.** How much of the 5-hour and weekly limits is used, and when each resets. *Done when: it matches Settings > Usage in Claude, and says how old the numbers are.* *Built. Not yet compared with Claude's own page.*
- [x] **8.9 What Friday itself spends.** Tasks, tokens and cost of its own AI calls, kept apart from 8.8. *Built.*

- [ ] **8.11 Answers to plain questions.** "How are you?" or "why is the sky blue?" gets an answer, not "In which app?". *15 of 15 real questions handled well. Waits for you to try it by voice.*
- [x] **8.12 Pick your own models.** Download, use and remove what hears and speaks on the Mac. *Built. Parakeet Ultra, Phonon and Supertonic 3 were each downloaded and tried: 12 of 12 spoken sentences could be understood, German and Spanish too. Removing was tried with stand-in files: they went to the Trash, and the app saw that the model was gone. Hindi speaks, but nobody has judged how it sounds.*
- [ ] **8.13 Pick your own talk key.** One key alone, which side it is on, double-tap to keep listening, and a warning when another app has it. The usual one is Right ⌘, because ⌥ Space is Raycast's. *Built. Waits for you to press it.*
- [ ] **8.14 Talk on.** After an answer you can go on for 10 seconds without the name. While it works you can correct it, or say what comes next. *Built, tested without a microphone.*
- [ ] **8.15 Small things without AI.** Websites and web searches, scroll and tab keys, and how the Mac's memory, processor, battery and disk are doing. *Built. Tried for real on 30 Dec 2026, in the app from the disk image: "open wikipedia" and "search youtube for snow" opened in the browser in 0.1 s, and the vitals were read. "New tab", "next tab" and "previous tab" were seen working in Chrome. Scroll, zoom, reload and back were sent, but not watched.*
- [ ] **8.16 Start a Claude Code session with a message.** Asks first, and always when the message is delicate. *Built, never tried for real.*
- [ ] **8.17 The big star.** Half as big again, with a glow, bursts, sparks through the window and snow in winter. *Built. The app itself uses almost no processor for it. Waits for your judgement.*
- [ ] **8.18 Weather.** Snow, cherry blossom, autumn, rain, sun and eerie, by season or your pick, in place of the snow switch. The snow now really falls; before, it only showed at the top edge. *Built and looked at in pictures, in all six. Waits for you to see it move.*
- [ ] **8.19 A question needs no click.** Friday asks out loud, listens on the pill, asks once more, and then leaves it. Its window stays closed. The same on the iPhone. *Six ways to answer were run through the real Mac app with a made-up voice, and its window stayed closed in all six. Waits for you to try it by voice.*
- [ ] **8.20 Say "send".** A lean question on the pill: ✕ and ✓, ✕ and Send, or the answers to pick from. You can say it instead, and then have 2 seconds to say "stop". With "only my voice" on, only your voice counts for a yes. Deleting, paying and signing in need a press. On the iPhone the same, with two buttons on the Lock Screen and in the Dynamic Island. *Ten ways to answer were run through the real Mac app with made-up voices, all right. The iPhone part has its own tests, and Send was pressed in the Dynamic Island of the simulator. On 31 December 2026 the first real message was sent this way on the Mac, to the user's own chat. Left: "stop" in the real app, "only my voice" with a real voice, and a real iPhone.*

## Step 9. Your own keys, for more choices

Friday works without any of these. Each key adds a choice for one job: the brain, the voice, or live talk. People paste their own keys and pay for their own use.

- [x] **9.1 One place for keys.** Paste, test, remove. Kept in the Mac's Keychain, never in a file or a log. *Done when: a wrong key says so at once, in plain words.* *A wrong key was refused by all six services.*
- [ ] **9.2 Brain keys.** Claude comes in 4.1. Then OpenAI, Google and OpenRouter, one at a time. *Done when: each one passes the same 20 requests as in 4.6.* *Built. Needs your keys to test.*
- [ ] **9.3 Voice keys.** ElevenLabs first, then Hugging Face. *Done when: if the key fails or the internet is off, Friday goes on with Kokoro.* *Built. Needs your keys to test.*
- [ ] **9.4 Live talk.** Google's live voice and OpenAI's, with your own key. You can talk over it, as in Skydive. It only listens and talks: it can say that you want something done, but not what. Friday takes your own words, and the plan, the permit, the checker and the question before sending stay. *Done when: it can't do anything the permit refuses.* *Built on 30 Dec 2026. Tested only against a made-up service on this Mac: no real key, no microphone and no echo removal yet.*
- [x] **9.5 Say what leaves the Mac.** For each choice: what is sent, and to which company, before it is switched on. *Shown under each choice.*
- [ ] **9.6 What it costs.** Every key's use shows up in 8.9. *Built for the brains. Needs your keys to test.*

## Step 10. Three ways to do a task

The order: 1. memory, 2. Claude asked once, 3. live, for an app nobody prepared. The first that fits is used, and Claude step by step is behind live. Whatever suggests a step, the permit decides, the checker proves, and Friday asks before it sends.

- [x] **10.1 Memory, no AI.** Saved steps are repeated. *Built in steps 5 and 6.5.*
- [x] **10.2 Claude, asked once.** In Calculator, Notes and WhatsApp, Claude writes the whole plan once. *Built in steps 4 and 6.*
- [ ] **10.3 Time it.** The same tasks in one unknown app: Claude as now (a few steps, a new look, up to 9 times) and a live model. *Done when: we know the seconds, the cost and the mistakes of each. Decided on 30 Dec 2026: live is built before this, because nobody has a key yet. Until then nobody says that it is faster.*
- [ ] **10.4 Live suggests the next step.** Through one open connection. It gets the same as Claude does: your words and button names, private names hidden. No video and no picture of the screen. *Built. Over a made-up service whole tasks work with both companies' messages, and a forbidden step is refused. Not tried with a real key.*
- [x] **10.5 Without a live key, or when it fails,** Claude goes on as today. *Tested: the connection was cut in the middle of a task, and the other brain finished it. The same after a nonsense answer.*
- [x] **10.6 The app says which way it used,** in Activity, and Privacy says what goes to the live service.

## Step 11. Releases

As Freefall does it: a version tag makes GitHub build the app, test it, sign it and put it in a draft release. A person publishes it. The setup is written fresh, for `main` only: the Claude and ChatGPT connectors stay out.

- [x] **11.1 One command makes a disk image** (`Friday.dmg`) with a version number. *Done when: it opens and runs on this Mac.* *`./release`: 12 MB, and it checks itself. The app from it was opened without a window on the screen: it drew its pages, showed version 0.1.0 and answered.*
- [ ] **11.2 Apple's approval.** Without it, other people's Macs block the app. *Needs the paid Apple Developer Program. This Mac has only a development certificate. Yours to decide.*
- [x] **11.3 GitHub does it by itself** for each tag: tests, disk image, checksum and notes, as a draft. *Version 0.1.0 was made this way on 30 Dec 2026. The notes are written by hand, in `docs/releases`. The downloaded copy matched its checksum, opened and answered.*
- [ ] **11.4 The app says when there is a newer version.**
- [ ] **11.5 Homebrew,** once the download is public.

## Step 12. Website, docs and llms.txt

- [x] **12.0 Pictures and films for it,** in 4K, of the real windows, the real pill and the real iPhone app. *`./mocks` makes all of them again when the app changes. The talks in them are made up, and the MacBook and iPhone around them are drawn. They stay out of git, because they are far too big.*
- [ ] **12.1 One page that shows Friday,** with the star, a real video and a download button. *Only claims that were measured. Proposed as a picture first.*
- [x] **12.2 Docs:** start, talk, settings, safety, what leaves your Mac, your own keys, when it doesn't work. *Written as pages in `docs/`, with the designs of Skydive, Freefall and Friday, and every number we have. The website makes its docs pages from them, with a search and short answers.*
- [x] **12.3 `llms.txt`:** the same facts in plain text for AI tools, made from the docs so that they never disagree. *`./llms` makes it, and a release stops if it is old.*
- [ ] **12.4 Put online.** *Ready: `sh site/new/tools/public.sh` makes the folder, and the hosting settings are written. Needs your yes, your sign-in at the hosting, and a name for the site.*

## Step 13. She sees what you see, and knows you

Asked for on 30 December 2026, after real use: "What should I fill here?" in a browser got "I can't see your screen", and "good morning" wasn't greeted back.

- [x] **13.0 Greet back.** "Good morning" gets "Good morning!", and "Good morning, Friday" calls her too. *Tested without a microphone.*
- [ ] **13.1 Look when you ask.** "Look at my screen" or "what should I fill here?" takes one picture of the window in front, and she answers from it. Never by herself, and passwords are covered. The picture goes to your AI with everything else that is in the window, so Privacy must say so. If you didn't plainly ask her to look, she asks first. *Done when: 10 of 10 questions about real windows and forms get a useful answer, and without a yes nothing is sent.* *Built. 10 of 10 questions about three made-up pages were answered well by the real Claude, and a real window was photographed. Still open: the whole thing in the app, on your own pages.*
- [ ] **13.2 About you.** A page for your name, email, phone, address, work and links, all optional, kept on this Mac. She greets you by name. No passwords, card numbers or ID numbers. *Done when: nothing in it is sent unless a task needs it, and you can see which part was.*
- [ ] **13.3 Your files.** Add a CV or another document. It is read on this Mac. *Done when: she answers "what was my last job?" from it.*
- [ ] **13.4 Fill in a form.** Plain boxes such as name and email are filled by plain code, with no AI. Open questions are written from your CV, and shown to you before they are typed. She never invents a fact about you, leaves open what she doesn't know, and never presses Submit: you read it and press it. *Done when: 10 forms on practice pages are right, with no invented fact. Then one real one, by you.*
- [ ] **13.5 One wish, several apps.** "Plan my trip to Paris from 3 to 7 March and tell Maya" becomes one list: look up, ask you, calendar, reminders, message. The pill and the card show a star for each step, and first what needs you. A message counts as done only when it is sent. *Built for the Mac and the iPhone. With the real AI: 12 of 12 lists right on the Mac, 5 of 5 on the iPhone, and 2 of 2 done whole in made-up apps. In the simulator from the wish to the end, with made-up apps. Not tried in real apps yet.*
- [ ] **13.6 A talk that goes on.** It asks for what is missing before it looks, knows the talk until it was quiet for 20 minutes, knows what "that" is, and keeps what you like, which you can see and delete. Built, and tried with the real AI on made-up pages. *Done when: one trip, from the first wish to the reminder, worked with a real voice and real pages.*

## Before showing it to people

- [ ] The video shows only things that really work, at real speed or marked as sped up.
- [x] The README says what works and what doesn't.
- [x] A license is chosen: MIT, on 30 December 2026.
- [ ] The name is checked again.

## After the Mac: iPhone

Built on 30 December 2026, all in Swift, with the core, themes, star and weather of the Mac app. How to use it: [iphone.md](iphone.md).

- [x] **Understands without AI:** reminders, events, timers, alarms, messages, calls, maps, sites, shortcuts. About 60 sentences are tested, and one wrong letter is forgiven.
- [x] **Proves it:** a reminder, event or alarm is read back before it says "done", and can be undone.
- [x] **Answers with Apple's own AI,** on the phone, with no key. Your own key or your Mac are the other choices.
- [x] **The look:** the star, 8 themes, the weather, day and night, very large text, a widget.
- [x] **Siri, Control Center and the Action button:** built. Not tried, because the simulator can't.
- [x] **The line to the Mac:** found by itself, encrypted, off until you turn it on, one iPhone. Every question from the Mac has its own number, so a late yes can't answer the next one.
- [ ] **The Mac's questions on the iPhone, also for a task started on the Mac.** The first answer counts, on either one. Built, and tried in tests and in the simulator. With Friday closed on the iPhone nothing comes, because iOS doesn't allow it. *Done when: a real message is sent by a yes on a real iPhone.*
- [ ] **A whole task on the Mac, asked for on the iPhone.** The request, the steps and the end came through; the task itself was stopped by a message on the Mac's screen.
- [ ] **On a real iPhone:** talking, Siri, the camera, WhatsApp, and how warm it gets.
- [ ] **Kokoro's voice on the phone.** Apple's voice speaks for now.
- [x] **A question on the iPhone, answered by the Mac's brain.** In the simulator, in 6 seconds.
- [x] **The Claude usage section:** the Mac sends the numbers, and the phone shows them with their age (only your Claude plan has numbers to send).
- [x] **"Ask Claude" through a shortcut,** without the Mac. *It answered on a real iPhone.*
- [x] **Your ChatGPT plan on the Mac.** 18 of 20 plain requests right. The iPhone reaches it through the Mac, because the ChatGPT app on the iPhone takes no questions.

What we know already:

- [ ] **Its own voice models.** The phone keeps its own copies and doesn't borrow them from the Mac. Your voice becomes text on the phone, and only the text is sent on.
- [ ] **Try Kokoro on a real iPhone early.** The makers of FluidAudio say they have not checked that themselves. Apple's voice is the fallback.
- [ ] **"Hey Friday" on the iPhone.** Built, with a switch for other apps and the locked iPhone. On a real iPhone it heard three calls of three and set a timer; "only my voice" turned two away, and is looser now. This way needs Friday to have been opened once.
- [x] **A brain on the iPhone.** More than one thing in a sentence, sums, everyday orders, and an AI's plan that plain code checks and does. *44 of 60 everyday sentences weren't understood before; now 8.*
- [ ] **The star's pill outside of Friday:** under the notch, out of the Dynamic Island, on the Lock Screen, or in a small floating window. Built, and looked at in the simulator. *Done when: it is seen on a real iPhone.*
- [x] **"Hey Friday" when Friday is closed,** through the iPhone's Vocal Shortcuts. *Said out loud on a real iPhone 13, it opened WhatsApp without a tap.*
- [ ] **Voices to download, and only your voice.** Built, not yet tried on a real iPhone.
- [ ] **Ru on the iPhone.** The Mac makes the sound, the iPhone plays it. Built; three sentences came through the real line right. *Done when: a real iPhone has said one.*
- [ ] **Nobody called, and it still starts.** The name must be heard by ears that don't expect it, and what the iPhone's own Vocal Shortcuts report is checked too. *Done when: an evening with the TV on, on a real iPhone, wakes it at most once.*
- [ ] **It remembers.** The app you were in for 10 minutes and the talk for 30, also after Friday was closed. *Done when: "open Zepto", then "search for lassi", worked on a real iPhone.*
- [ ] **Press in other iPhone apps, from the Mac.** On iOS 27, Apple's developer tools on a Mac can touch an iPhone in Developer Mode. Read about, not tried.
- [ ] **Claude usage section.** The Mac reads the numbers and sends them to the phone. The phone shows them with their age.
- [ ] **Your Claude subscription, on the phone alone.** Friday runs a shortcut, the shortcut uses the Claude app's "Ask Claude" action, and the answer comes back to Friday. It counts toward your plan. *Try this first on a real phone: each half is documented, but the two together are untested.*
- [ ] **Your Claude subscription, through the Mac.** The phone sends the request, and the Mac asks Claude Code. Needed for pictures or for picking the model. The Mac must be on.
- [ ] **An API key** as the last choice, when neither of those fits.
- [ ] **No Claude login inside Friday,** on any device. Anthropic does not allow other apps to offer it or to keep its login keys.

### Where the Claude usage numbers come from

Claude Code hands its status line script the 5-hour and weekly percentages and their reset times, for Pro, Max and Ultra plans. Friday's own small script saves them on the Mac. This is a documented feature and needs no login or key.

The limits of this: the numbers appear only after Claude Code has had its first answer in a session, and they go stale while it isn't used. Not checked yet: whether Claude Code inside the Claude desktop app runs the script too, or only in Terminal.
