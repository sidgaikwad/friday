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

1. **First view. Built, in `site/new/`.** A shut MacBook on a desk at night. Scrolling opens it. Five apps float around it, and Friday is on its screen with four tasks. Press one, and the tasks come out of the screen as cards. Pick one, and it runs step by step in the apps, and stops to ask you. Everything can be used: windows, dock, settings, themes, typing to Friday.
2. **Mac and iPhone. Built, in the first view.** The iPhone lies on a dining table, seen from above. When one runs the other, the view swipes there and back. On a touch screen you can swipe too.
3. **A trip to Paris. Built, below the first view.** One sentence, sixteen steps, five apps. A big sheet of frosted glass stands up in front of Paris in the evening. While you scroll, the star goes from app to app, and each row shows the step, the proof that it worked, and what is really there now. Pick the other flight, or say no to the message, and the rows after it change.
4. **Next time, no AI.** The same table again, with other names, much faster.
5. **What it will never do, what leaves your Mac, what we measured, download.** Short.

Parts 4 and 5 are not built yet.

### The trip

"Plan my trip to Paris, 3 to 7 March, and tell Maya."

| | App | Step | Proof |
|---|---|---|---|
| 1 | Browser | Search flights to Paris | The page is open |
| 2 | Browser | Read times and prices | 6 found |
| 3 | You | Which flight? 9:40 or 14:15 | You said 9:40 |
| 4 | Browser | Search hotels by the Seine | 3 found |
| 5 | Calendar | Look at 3 to 7 March | Nothing in the way |
| 6 | Calendar | Add the trip | Wednesday to Sunday |
| 7 | Calendar | Add the flight out | 3 March, 9:40 |
| 8 | Calendar | Add the flight back | 7 March, 16:30 |
| 9 | Notes | New note: Paris | The title says Paris |
| 10 | Notes | Write a plan for each day | 5 days in the note |
| 11 | Reminders | Check the passport | 20 February |
| 12 | Reminders | Check in online | 2 March |
| 13 | WhatsApp | Open Maya's chat | The title says Maya |
| 14 | WhatsApp | Write the message | The box says exactly that |
| 15 | You | Send it? | You said yes |
| 16 | WhatsApp | Send it, once | It is in the chat |

The steps are the same ones that run in the apps in the first view. Their words come from `src/tasks.js`, so the two can't say different things.

It books and pays nothing. That stays yours.

## What is true today, and what isn't

| The page would show | Today |
|---|---|
| Ask on the iPhone, the Mac does it | Built. The one whole try ended early, because a message from the Mac was in the way. **Needs a good test first** |
| The Mac asks, you say yes on the iPhone | Built, tried only with a made-up question. **Needs a real test** |
| The Mac gets the iPhone ready | **Not built.** The page shows it with the words "Not built yet" |
| One request through several Mac apps | Built, tried only with made-up apps. **Needs a real test** (13.5 in the checklist) |

Until the last one is tried for real, the page says that the trip is made up, and that this is not tried with real apps yet. Better: film it for real.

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

- `cd site/new && bun install && tools/build.sh` puts `src/`, three.js and Lenis into `page.js`. Then open `site/new/` from any small web server.
- There are two versions. The plain address has a bar with Mac, iPhone, Paris and Get Friday. `?plain` has no bar, only the logo and GitHub.
- `?flat` shows the page as it is without 3D.
- `src/stage.js` draws, `src/page.js` moves, `src/around.js` holds what floats, `src/tasks.js` has the four tasks. A window that floats and a window on the screen are the same piece, so a half-written note comes along.
- The apps are real HTML, laid exactly on the 3D screen. `src/wheel.js` scrolls them, because the browser's own scrolling makes tilted text blurry.
- `src/trip.js` and `trip.css` are the big table. `src/city.js` draws Paris on a canvas, from evening to morning, sharp or out of focus. There is no photo.
- Nothing is drawn while nothing moves.
- `bun tools/surfaces.js <folder>` draws the plaster. The wood is drawn while the page runs, in `src/wood.js`.
- `./mocks room` draws screens of the real app into `assets/`. The first view doesn't use them any more.
- Measured on an M5 in Chrome, 1440 by 900 points at double sharpness: 60 pictures a second in every part. In the table, 1,439 of 1,440 came on time in 24 seconds of scrolling; two of eight shorter runs had one stop of about 0.2 seconds in which our code did nothing. The code is 235 KB. **Not tried:** Safari, an older Mac, a real phone.
