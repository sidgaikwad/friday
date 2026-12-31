# The website, second version

Written on 31 December 2026, after a hard look at the first one (`site/`).

## What is wrong with the first version

| What | Why it's weak |
|---|---|
| The first view looks made by AI | A glowing star in the middle, a headline in a white-to-blue gradient, two round buttons, a purple and blue fog, small stars. Many generated pages look like this. Nothing in it could only be Friday |
| No parallax there | Measured: with the mouse from one corner to the other, the star, the headline and the Mac move 0 pixels. Scrolling moves one layer |
| The Mac is wrong | A thick black border below the screen, a front edge like a brick, keys that turn into scribbles, metal without reflections, painted stripes as glass, and a blue spot on the trackpad |
| The story is told, not shown | "Thinks once" is a list with check marks. Nobody sees Friday work in an app |
| Nothing hard happens | Five steps, one app, one message. It doesn't show why anybody needs this |
| Eight colours | The longest section, for the least important thing. It goes |

## The devices look like the real ones

A MacBook and an iPhone in burgundy, built in 3D from Apple's published sizes, with our own code. No model or picture from anybody else. The lid shows Friday's star, not Apple's logo.

**A risk to know before it goes online:** Apple's [marketing rules](https://developer.apple.com/app-store/marketing/guidelines/) forbid 3D copies of its products, and tilting or moving its product pictures. They are written for apps in the App Store, and Friday isn't there. But Apple could still ask us to change it.

The small apps look the way such apps look today, and the icons are drawn by us. Everything in them is made up: people, flights, hotels and prices. The hotel rooms are drawn by `tools/rooms.js`.

## The new story

1. **The desk. Built.** An open MacBook and an iPhone on a stand, together on one desk at night. The Mac is left and the iPhone right, because most people hold their phone in the right hand. Four task cards float around the Mac, each with a play button: in an arc on a wide window, two above and two below on a narrow one. Nothing plays by itself. Pick one, and the cards become a small row above the Mac. The app that Friday needs comes up in front of the Mac, big enough to read, and goes away when it isn't needed any more. The pill at the bottom says what happens now, and its zigzag of small stars fills step by step. At the end the zigzag is full, and the four cards come back.
2. **The iPhone leaves. Built, in the same view.** When a task needs it, the iPhone is picked up, goes through the wall to the right, and lies on the kitchen table. The Mac works on. Questions come to the iPhone, with real buttons. At the end the iPhone goes back to its stand.
3. **Every step. Built, below the desk.** The desk stays where it is, and the next part comes up over it like a cover. It fills the whole page. The table stays at the left, with one straight line through it, which fills while you scroll. A new app has its picture on the line, and every other step a dot. At the right the flights, the rooms, the week, the map and the message go by over Paris, with nothing in a box. Pick the other flight, or say no to the message, and what comes after it changes.
4. **What it will never do, what leaves your Mac, what we measured, download.** Short. Not built yet, except the download.

Why together first, and not split into Mac and iPhone: people understand "one assistant, two devices" at once, and they only see the iPhone leave when that means something.

### The four tasks

Press a card to start it, and press it again, the cross or Escape to stop. When Friday asks something, it waits for the visitor, as the real one waits for you. No other task starts by itself. A step takes two to four seconds, and its result stays for about one, so that people can follow. It must never feel like a film played fast.

| | Steps | iPhone | What it shows |
|---|---|---|---|
| France vacation | 28 | Goes to the kitchen | Nine places to work in, and three questions |
| Dentist appointment | 24 | Goes to the kitchen | A form is filled in, and one press on Book needs your yes |
| Claude Code, from the kitchen | 24 | Starts in the kitchen | You allow or refuse what Claude Code wants to do |
| Meeting, with no AI | 8 | Stays on the desk | It knows this one, so no AI is asked |

All steps and their words are in `src/acts.js`. The windows, the pill, both screens and the big table read that one list, so they can't say different things.

It books and pays nothing in the vacation. If you say no, the steps after it don't run, and the page says so.

## What is true today, and what isn't

| The page shows | Today |
|---|---|
| One request through several Mac apps | Built, tried only with made-up apps. **Needs a real test** (13.5 in the checklist) |
| Ask on the iPhone, the Mac does it | Built. The one whole try ended early, because a message from the Mac was in the way. **Needs a good test first** |
| The Mac asks, you say yes on the iPhone | Built, tried only with a made-up question. **Needs a real test** |
| Claude Code asks, and you allow it from the iPhone | **Not built.** Friday can only start Claude Code, and that isn't checked for real |
| A task it knows runs without AI | Works in WhatsApp and Notes. Not tried with the calendar |

A small line at the bottom says this for the task that is playing. Better than a line: film it for real.

## What we build with

| | Licence | Use it? |
|---|---|---|
| [three.js](https://github.com/mrdoob/three.js) 0.188 | MIT | **Yes.** The room, the glass, the camera |
| [Lenis](https://github.com/darkroomengineering/lenis) 1.3.32 | MIT | **Yes.** Soft scrolling. It is off for people who turn movement off |
| [Magic UI](https://github.com/magicuidesign/magicui) | MIT | Two ideas: the [beam between two things](https://magicui.design/docs/components/animated-beam) and the list that fills itself. It needs React, so we write ours, with its notice where code is taken |
| [GSAP](https://gsap.com/community/standard-license/) 3.15 | its own, free | Not needed. It isn't open source, and its licence doesn't say if a copy may lie in a public repository |
| [Aceternity UI](https://ui.aceternity.com/licence) | its own | **No.** It forbids passing on the source, and our repository is public |
| [A MacBook model](https://sketchfab.com/3d-models/macbook-pro-proled-xdr-3e67c4dc4c124d94a33489f844584d08) by Ranguel | CC BY | **No.** See Apple's rules above |

Read about how others do it: [cinematic scrolling in 3D](https://tympanus.net/codrops/2025/11/19/how-to-build-cinematic-3d-scroll-experiences-with-gsap/). A camera on a path, fog for depth, slow curves.

## What others taught us

On 31 December 2026 we read what people say who build such pages with Opus 5.5 and 5.6: on X, in open skills, and in Anthropic's own guides. What we took, in our own words and with our own code:

- **Let people touch the product at once.** In a [test of seven design skills](https://founden.ai/articles/claude-code-design-skills-on-github-7-tested-2026) the best page had the product in the first view, and you could play with it. So visitors press Send themselves.
- **One thing travels through the whole story.** [throughline](https://github.com/alii13/throughline) calls it a carrier. Ours is the star.
- **Light it like a room.** One window, a matte wall, real wood, and things with real thickness, as in [Meng To's skills](https://github.com/MengTo/Skills). The mouse turns the camera by a few degrees, no more.
- **Ask for more than the first try.** Anthropic [says](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6) that Opus 5.6 keeps 3D scenes simple until it is asked for better ones. So the look got two rounds of its own.

## How to work on it

- `cd site/new && bun install && tools/build.sh` puts `src/`, three.js and Lenis into `js/`. Then open `site/new/` from any small web server.
- `?plain` has no bar, only the logo and GitHub. `?flat` shows the page without 3D. `?task=3` starts with the third task.
- **The start is small on purpose.** `src/page.js` is the headline, the four cards (`src/tasks.js`) and the scrolling. `src/desk.js` with the 3D and `src/steps.js` with the big table are loaded when that is on the screen. On a slow or counted connection the 3D waits until somebody picks a task. Keep it that way: don't import three.js, or anything that does, in `src/page.js`.
- **The show:** `src/acts.js` has the tasks, `src/show.js` plays them, `src/clock.js` is its clock, so that one press stops everything. `window.friday.show.start(0, 12)` in the console jumps to step 13 of the first task.
- **The rooms:** `src/stage.js` draws both rooms and carries the iPhone from one to the other. `src/macbook.js`, `src/iphone.js`, `src/things.js` and `src/table.js` are what stands in them.
- **The windows:** `src/cards.js` has the apps, `src/deck.js` where they hang. `src/screen.js` is the Mac's screen, `src/ios.js` the iPhone's. All of it is real HTML, laid exactly on the 3D picture.
- **The big table:** `src/steps.js` and `steps.css`. `src/city.js` draws Paris on a canvas, from evening to morning, sharp or out of focus. There is no photo.
- `assets/still.webp` and `still-tall.webp` are the desk as a picture, for the moment before the 3D is there. `lay()` in `src/page.js` puts their Mac exactly where the real one will be, so make new ones when the desk changes, and write down there how big the page was.
- Nothing is drawn while nothing moves.
- `bun tools/surfaces.js <folder>` draws the plaster. The wood is drawn while the page runs, in `src/wood.js`.
- People who turn movement off get the same page. The windows and the iPhone are then simply there, without flying.
- Measured on an M5 in Chrome, 1440 by 900 points at double sharpness: our code needs about 3 thousandths of a second for a picture (99 of 100 under 4). There are 16 for 60 pictures a second. **Not tried:** Safari, an older Mac, a real phone.

### How heavy it is

| | Before | Now |
|---|---|---|
| Until you can read and press | about 370 KB | 40 KB on a phone, 45 KB on a Mac |
| All of it | about 370 KB | 283 KB on a phone, 288 KB on a Mac |

Measured compressed, in Chrome. On a slow phone line (1.6 megabits, 150 thousandths of a second away) the page is there after 0.4 seconds, can be pressed after 0.7, and the 3D is in after 2.7.
