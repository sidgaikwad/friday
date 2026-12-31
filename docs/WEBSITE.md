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

## The devices are our own

Apple's [marketing rules](https://developer.apple.com/app-store/marketing/guidelines/) forbid 3D copies of its products, tilting or moving its product pictures, and things that come out of the screen. Its own pictures may only be used for apps in the App Store, and Friday isn't there.

So: a laptop and a phone made of dark glass, with lit edges, without a notch, an island or a logo. (The island in the phone's picture is painted out.) They fit the glass look, they may turn and open in 3D, and nobody else has them. What is on their screens is the real Friday.

## The new story

One room in 3D. Scrolling moves the camera through it, and the mouse moves your head.

1. **First view. Built, in `site/new/`.** A desk at night, with the moon through a window. The glass laptop and the phone stand on it, and five apps hang around them in frosted glass, at six depths. The star flies from app to app and does one step in each. At the end the pill asks, and you press Send, or No. The headline says what Friday does, not its name.
2. **Phone and Mac.** The camera goes around both. You ask on the phone, light runs to the laptop, and the steps come back. Then the Mac asks, and you say yes on the phone.
3. **A trip to Paris.** One sentence, sixteen steps, five apps. The apps stand around a big table. The star goes from app to app, and each row shows the step, the app, and the proof that it worked. Below.
4. **Next time, no AI.** The same table again, with other names, much faster.
5. **What it will never do, what leaves your Mac, what we measured, download.** Short.

### The trip

"Plan my trip to Paris, 3 to 7 March, and tell Maya."

| | App | Step | Proof |
|---|---|---|---|
| 1 | Browser | Search flights to Paris, 3 March | The page is open |
| 2 | Browser | Read times and prices | 6 flights found |
| 3 | Friday | Ask you: 9:40 or 14:15? | You said 9:40 |
| 4 | Browser | Search a hotel near the Seine | The page is open |
| 5 | Calendar | Add the flight out | It is on 3 March, 9:40 |
| 6 | Calendar | Add the flight back | It is on 7 March |
| 7 | Notes | New note "Paris" | The title says Paris |
| 8 | Notes | Write a plan for each day | 5 days in the note |
| 9 | Notes | Add the hotels it found | 3 links in the note |
| 10 | Reminders | Check the passport, 20 February | It is in the list |
| 11 | Reminders | Check in online, 2 March | It is in the list |
| 12 | Reminders | *The button has a new name* | Found it, went on |
| 13 | WhatsApp | Open Maya's chat | The title says Maya |
| 14 | WhatsApp | Write the message | The box says exactly that |
| 15 | Friday | Ask you: send this to Maya? | You said yes |
| 16 | WhatsApp | Send it, once | It is in the chat |

It books and pays nothing. That stays yours.

## What is true today, and what isn't

| The page would show | Today |
|---|---|
| Ask on the iPhone, the Mac does it | Built. The one whole try ended early, because a message from the Mac was in the way. **Needs a good test first** |
| The Mac asks, you say yes on the iPhone | Built, tried only with a made-up question. **Needs a real test** |
| The Mac presses buttons on the iPhone | **Not built.** Not on the page |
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
- **Every moment can be stopped and looked at.** [A guide for 5.6](https://x.com/m4lkxx/article/2135324556688511312) works out each picture from the time alone, and lets a script look for things that go through each other. Ours is `tools/clip.js`. It found six on a computer. They are gone, except for one pane that brushes another for a moment. On a phone five still do, in passing.

## How to work on it

- `cd site/new && bun install && tools/build.sh` puts `src/` and three.js into `room.js`.
- `?t=12` stops the trip at 12 seconds. `&yes` or `&no` is the answer, `&k=0.5` is half of the scroll, `&bare` hides the words.
- `./mocks room` draws the screens and the pill again, from the real app. `bun tools/surfaces.js <folder>` draws the wood and the wall.
- Measured on an M5, 1440 by 900 points, with the page on the same Mac: 120 pictures a second, the first after half a second, 1.7 MB in all. Not measured on an older Mac or a real phone. A slower Mac gets fewer points instead of fewer pictures. Without 3D there is a still picture, and with movement turned off nothing flies.
