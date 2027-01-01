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

A MacBook and an iPhone in burgundy, built from Apple's published sizes, with our own code. No model or picture from anybody else. The lid shows Friday's star, not Apple's logo.

**They are pictures now, not live 3D.** The first try drew the desk in the visitor's browser, and it looked like a cartoon: a browser has a few thousandths of a second for a picture. Blender takes a minute for each, follows the light through the room, and the visitor only loads the result. So it looks real, and it is lighter too. The screens on the pictures are still real HTML, laid exactly on the glass.

**A risk to know before it goes online:** Apple's [marketing rules](https://developer.apple.com/app-store/marketing/guidelines/) forbid 3D copies of its products, and tilting or moving its product pictures. They are written for apps in the App Store, and Friday isn't there. But Apple could still ask us to change it.

**The can and Zepto belong to somebody else.** The order shows a real drink and a real shop, because an example with a made-up can says less. The can is a real photo, unrolled and put around a can that we drew. Zepto's app is our own copy of how it looks. The page says that Friday has no deal with either. They could still ask us to take it out, so look at this again before the site goes online.

The small apps look the way such apps look today, and the icons are drawn by us. Everything in them is made up: people, flights, hotels and prices. The hotel rooms are drawn by `tools/rooms.js`.

## The new story

1. **The desk. Built.** An open MacBook and an iPhone on a stand, together on one desk at night. The Mac is left and the iPhone right, because most people hold their phone in the right hand. Four task cards float around the Mac, each with a play button: in an arc on a wide window, two above and two below on a narrow one. Nothing plays by itself. Pick one, and the cards become a small row above the Mac. The app that Friday needs comes up in front of the Mac, big enough to read, and goes away when it isn't needed any more. The pill at the bottom says what happens now, and its zigzag of small stars fills step by step. At the end the zigzag is full, and the four cards come back.
2. **The iPhone leaves. Built, in the same view.** When a task needs it, the iPhone is picked up, goes through the wall to the right, and lies on the kitchen table. The Mac works on. Questions come to the iPhone, with real buttons. At the end the iPhone goes back to its stand. When a task needs only the iPhone, the Mac isn't shown at all: the iPhone leans on a bowl on the kitchen counter, next to a cold can, and fills the page.
3. **What it does. Built, below the desk.** The desk stays where it is, and the next part comes up over it like a cover. It has three pieces, so that nobody takes Friday for an app that books flights:
   - **In words:** one personal agent for all sorts of things.
   - **One example in five moments:** search, compare, schedule, write, ask. The large words say what Friday can do, and the small ones what that was in the trip. The sentence that was asked stays at the top the whole time, with "One example of what you can ask" over it. A straight line with five stops fills while you scroll, and one press shows all 28 steps.
   - **What else:** the four other tasks as the sentences you would say. The meeting without AI is one of them; it gave its place on the desk to the order. A press goes up to the desk and starts that task. Under them are four small things that work in the real apps today.
4. **Who it is for. Built.** Five people, as five tall photos next to each other: busy hands, a mouse that is hard work, a form nobody explains, the same message again and again, and an error late at night. One of them is open, and they open **by themselves**, one after the other. It is the only part of the page that does that, because here it is about the people and not about trying Friday. Each one is a small story in three beats: what is in the way, one sentence said out loud, and what they got out of it. In between stands everything they would have done by hand, and Friday crosses it out while it works ("6 things you didn't have to do"). A press on a face opens that one and stays there. The dots show who is on and how long still, and the round button stops it all. It waits when nobody sees it, and it doesn't start by itself for people who turned movement off. A small line says how far each really is, and the page says that these people have nothing to do with Friday.
5. **See inside. Built.** The way of one request, not of the hardware. The glass comes off the Mac's screen, you go in, and you follow "Tell Maya I'll be there at five" as a light: it hears you, it looks if it has done this before, it asks an AI for a plan only if not, it compares the plan with your words, it does and proves each step, and it asks before it sends. A dotted line shows what is outside your Mac: only the AI. The pill goes along and ticks each step. At the end you see the whole map, and "Tell Ben I'm running late" takes the short way, past the AI. It runs with the scroll bar, backwards too, and every step can be pressed. **The same map while a task runs. Built.** The pill on the desk has a button, "See inside". The glass comes off the Mac, or off the iPhone when it works alone, and the running task is the light on the map: its own words, its own plan, its own permit, the app it works in, and its question, which can be answered right there. A bar shows the six places with a check on those that are done, and a press looks at one of them. "Back" or Escape puts the glass back, and the task goes on.
6. **Safety. Built.** Four pieces, and every sentence comes from `docs/safety.md` or `docs/privacy.md`. If one of those changes, this part has to change too:
   - **It asks first:** the screen of a MacBook with a real task on it. Friday's star waits at the button, everything else goes dark, and the question grows out of the notch. Four of them can be picked: send, delete, pay, sign in. The visitor answers, and the app does it, or doesn't. After 30 seconds without an answer it is a no; that clock only starts once somebody has picked one, so nothing plays by itself. The small print says that it knows such buttons by their words, in 12 languages, and can miss one in another.
   - **Esc, twice:** the Esc key of the MacBook, very close. It can be pressed, and so can the visitor's own Esc key while this part is on the screen.
   - **What the AI gets to see:** the page moves sideways while you scroll down. One picture of a payment page travels along a long table, from your Mac to the AI, with five stops: ask, read, cover, send, answer. Card numbers and passwords get solid blocks, and the text says why not a blur: a blur can sometimes be undone. It also says what is not covered: names, messages and codes. The stops can be pressed, and the arrow keys and a swipe to the side work too.
   - **What stays, and what leaves:** two short lists, with links to the whole tables.
7. **What we measured, download.** Only the download is built.

Why together first, and not split into Mac and iPhone: people understand "one assistant, two devices" at once, and they only see the iPhone leave when that means something.

### The tasks

Press a card to start it, and press it again, the cross or Escape to stop. When Friday asks something, it waits for the visitor, as the real one waits for you. No other task starts by itself. A step takes two to four seconds, and its result stays for about one, so that people can follow. It must never feel like a film played fast.

| | Steps | iPhone | What it shows |
|---|---|---|---|
| France vacation | 28 | Goes to the kitchen | Nine places to work in, and three questions |
| Dentist appointment | 24 | Goes to the kitchen | A form is filled in, and one press on Book needs your yes |
| Claude Code, from the kitchen | 24 | Starts in the kitchen | You allow or refuse what Claude Code wants to do |
| Pipeline Punch, from Zepto | 12 | The only device, on the kitchen counter | It asks how many and if it should order. At the payment it stops: only you can pay |
| Meeting, with no AI | 8 | Stays on the desk | It knows this one, so no AI is asked. Not one of the four cards; it starts from “What else” |

All steps and their words are in `src/acts.js`. The windows, the pill, both screens and the list of all 28 steps read that one list, so they can't say different things.

It books and pays nothing in the vacation. If you say no, the steps after it don't run, and the page says so.

## What is true today, and what isn't

| The page shows | Today |
|---|---|
| One request through several Mac apps | Built, tried only with made-up apps. **Needs a real test** (13.5 in the checklist) |
| Ask on the iPhone, the Mac does it | Built. The one whole try ended early, because a message from the Mac was in the way. **Needs a good test first** |
| The Mac asks, you say yes on the iPhone | Built, also for a task started on the Mac. Tried in tests and in the simulator. **Needs a real test** |
| Claude Code asks, and you allow it from the iPhone | **Not built.** Friday can only start Claude Code, and that isn't checked for real |
| An order on the iPhone alone | **Only the start of it.** The page shows Friday pressing things in the Zepto app. The real one opens Zepto on your search, and you tap Add, order and pay. It can also fill a second cart through [Zepto's connection for AI apps](https://github.com/zeptonow/mcp), which the Zepto app never shows. That was tried only with a made-up shop |
| Said by voice alone, for people who can't use a mouse | Opening, filling in and sending work. Deleting, paying and signing in need a press. **Nobody who depends on it has tried it** |
| A task it knows runs without AI | Works in WhatsApp and Notes. Not tried with the calendar |

A small line at the bottom says this for the task that is playing. Better than a line: film it for real.

## What we build with

| | Licence | Use it? |
|---|---|---|
| [Blender](https://www.blender.org/about/license/) 5.3 | GPL, and what you make with it is yours | **Yes**, to draw the rooms. Visitors load nothing of it |
| [three.js](https://github.com/mrdoob/three.js) 0.188 | MIT | Not any more. It drew the first desk |
| [Lenis](https://github.com/darkroomengineering/lenis) 1.3.32 | MIT | **Yes.** Soft scrolling. It is off for people who turn movement off |
| [Magic UI](https://github.com/magicuidesign/magicui) | MIT | Two ideas: the [beam between two things](https://magicui.design/docs/components/animated-beam) and the list that fills itself. It needs React, so we write ours, with its notice where code is taken |
| [GSAP](https://gsap.com/community/standard-license/) 3.15 | its own, free | Not needed. It isn't open source, and its licence doesn't say if a copy may lie in a public repository |
| [Aceternity UI](https://ui.aceternity.com/licence) | its own | **No.** It forbids passing on the source, and our repository is public |
| [A MacBook model](https://sketchfab.com/3d-models/macbook-pro-proled-xdr-3e67c4dc4c124d94a33489f844584d08) by Ranguel | CC BY | **No.** See Apple's rules above |

Read about how others do it: [cinematic scrolling in 3D](https://tympanus.net/codrops/2025/11/19/how-to-build-cinematic-3d-scroll-experiences-with-gsap/). A camera on a path, fog for depth, slow curves.

## What others taught us

On 31 December 2026 we read what people say who build such pages with Opus 5.5 and 5.6: on X, in open skills, and in Anthropic's own guides. What we took, in our own words and with our own code:

- **Let people touch the product at once.** In a [test of seven design skills](https://founden.ai/articles/claude-code-design-skills-on-github-7-tested-2026) the best page had the product in the first view, and you could play with it. So visitors press Send themselves.
- **One thing travels through the whole story.** [throughline](https://github.com/alii13/throughline) calls it a carrier. Ours is the star. **The first part of its way is built** (`src/guide.js`): from the Mac to the line of the trip. Still to come: from there into See inside, to the button in Safety, along the long table, and onto the i at the end. Each of those places has a star of its own already; the travelling one has to become it, never fly beside it.
- **Light it like a room.** One window, a matte wall, real wood, and things with real thickness, as in [Meng To's skills](https://github.com/MengTo/Skills). The mouse turns the camera by a few degrees, no more.
- **Ask for more than the first try.** Anthropic [says](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6) that Opus 5.6 keeps 3D scenes simple until it is asked for better ones. So the look got two rounds of its own.

## How to work on it

- `cd site/new && bun install && tools/build.sh` puts `src/` and Lenis into `js/`. Then open `site/new/` from any small web server.
- `?plain` has no bar, only the logo and GitHub. `?task=3` starts with the third task.
- **The start is small on purpose.** `src/page.js` is the headline, the four cards (`src/tasks.js`), the desk's picture and the scrolling. `src/desk.js` and `src/steps.js` come when that is on the screen. The kitchen and the flying iPhone follow quietly after that, so that the first task doesn't wait for them; on a very slow or counted connection they wait until somebody picks a task. Each picture of the trip comes when you come near it.
- **The show:** `src/acts.js` has the tasks, `src/show.js` plays them, `src/clock.js` is its clock, so that one press stops everything. `window.friday.show.start(0, 12)` in the console jumps to step 13 of the first task.
- **The rooms:** `src/stage.js` lays the pictures of both rooms and carries the iPhone from one to the other: 26 pictures of it on its way, each with real light on the glass. `src/plan.js` shares the page between the rooms, and `src/places.js` says where things are in the pictures. The last one is written by `finish.py`, so don't change it by hand.
- **Draw them again:** `sh tools/render/draw.sh <folder>`, half an hour and more on an M5, without a window. What is what: `tools/render/README.md`.
- **The windows:** `src/cards.js` has the apps, `src/deck.js` where they hang. `src/screen.js` is the Mac's screen, `src/ios.js` the iPhone's. All of it is real HTML, laid exactly on the 3D picture.
- **Small questions:** while Friday has nothing to do, you can press "How are you?", "Tell me a joke" and "What time is it?" on the Mac, and the last two and "How's the weather?" on the iPhone. `src/talk.js` has the answers and 14 jokes, which come in a new order each time and never twice in a row. On a phone the drawn screens are small, so there the Mac says "Hi", "Joke" and "Time" and the iPhone has one round button for the weather.
- **The weather is real.** It comes from [Open-Meteo](https://open-meteo.com/), without a key, and only when somebody presses it. The page doesn't ask where you are: it takes the big city of your time zone from `src/zones.js`, which `tools/zones.py` writes. Open-Meteo is free for pages that earn nothing, and its name has to stand next to the answer, so the line at the bottom shows it.
- **Phones:** upright, the desk is under the words. On its side the words keep the left and the desk gets the right (`lying` in `src/plan.js`). When the iPhone asks something, we go closer to it, so that its buttons are big enough for a finger.
- **The trip:** `src/steps.js` and `steps.css`. The pictures are in `assets/trip/`, wide and upright, in two sizes. Two of the trip's pictures began as photos, darkened and cut by `tools/render/trip.py`: the [plane window](https://unsplash.com/photos/plane-window-id6FDNBf0M0) by Lex Sirikiat and the [Eiffel Tower](https://unsplash.com/photos/eiffel-tower-at-daytime-6ZCcjTneisQ) by lo lindo, both free to use under the Unsplash License. The Eiffel Tower was taken in daylight; the dusk is ours.
- **The order:** `src/zepto.js` has the screens of the shop, `src/counter.js` says where things are on the counter. The can began as a [photo by punchoneman](https://world.openfoodfacts.org/product/4897036695678) on Open Food Facts, under CC BY-SA 3.0, so every picture with that can is under the same licence. `licences.txt` lists them.
- **Who it is for:** `src/people.js` and `people.css`. `five` has the words, and `acts` says what happens after the sentence, with the same app cards as the desk. The section has its own clock, which only runs while you can see it and it isn't stopped; everything that waits, waits for that clock. The line in the dots knows how long a story is, because the same story runs once before with nothing to see and nothing to wait for. How wide each photo is follows a spring, and there is only one pill, which lies over all of them and goes along. When the app comes, the photo goes up, so that you still see the face. On an upright page they stand one after the other, and you can push them along. `tools/people.py` cut and darkened the photos.
- **See inside:** `src/map.js` holds the places, the ways between them and the light, for three shapes of screen: wide, upright, and a phone on its side. It draws any moment you ask it for, so the scroll bar can drive it, and a running task too. `src/inside.js` and `inside.css` have the glass that comes off, the words, the pill and the scrolling. It must stay true to [How it works](how-it-works.md). `src/live.js` and `live.css` are the same map for a running task: they listen to `src/show.js`, and are fetched when the first task starts. The app in it is a copy of the real card, kept the same while it changes. While you look inside, the task waits until the way to the plan has been shown.
- **Safety:** `src/asks.js` and `asks.css` are the question, `src/sees.js` and `sees.css` the part that moves sideways, `src/safe.js` and `safe.css` the Esc key and the lists. The key is a picture in `assets/safe/`, and a second one of it pressed down lies over it. `src/near.js` says where the key is.
- **The name:** the letters are our own, because Apple's font isn't allowed in a logo. `tools/render/letters.py` draws them, all round ones with the same curve, and `tools/word.js` turns them into `src/word.js` and `assets/wordmark.svg`. The star is the dot of the i.
- **Get Friday:** `src/get.js` and `get.css`. The Mac is a picture, and on its screen lies the disk with Friday, as you find it after the download. Drag the icon into Applications, or press it, and Friday opens. Nothing is loaded or installed by that; the button above does the real download. On a phone that button hands the link on instead, because a phone can't do anything with a Mac app.
- **The top and the end of every page** are in `tools/parts.js`, so the first page and the docs share them. `tools/parts-in.js` puts them into `index.html`. `src/foot.js` is the name in glass: 16 pictures, each with the star at another place, and the page shows the two next to the star. So the light and the shadows are real wherever the star is. It flies in once, becomes the dot of the i, and then follows the mouse or a finger. The pictures weigh 265 KB on a small screen and 695 KB on a sharp one, and come only when you are near the end.
- **The docs pages** come from `docs/*.md` and nothing else. `./llms` or `tools/build.sh` makes them again: `tools/docs.js` has the pages and their order, `tools/markdown.js` reads the text, `tools/sequence.js` and `tools/flows.js` draw the diagrams. A new box in a chart needs its place in `tools/flows.js`; until then the chart is shown as a list. `tools/docs.js` also writes `llms.txt`, `llms-full.txt`, a plain copy of every page, and the words for the search.
- **The search** (`src/ask.js`) is Friday's pill. It compares words in the browser, without AI, and shows the short answers from `docs/answers.md` first.
- **The picture for shared links,** `assets/share.jpg`, is the first screen at 1200 by 630 points, without the cards. Take it again when that screen changes.
- Nothing is drawn while nothing moves.
- The Mac and the iPhone stand a little closer at first. While you scroll, the next part comes up as a sheet with a lit edge. Only the Mac, the iPhone and the task cards go back over the table. The room, the mug, the headline and the bar at the top stay where they are. Before, the whole first screen got smaller, and that looked like a page that is put away (`src/push.js`).
  - Things that are pushed straight back over a table run to one point far behind the wall, so they get smaller towards that point, and what is nearer to you gets smaller faster: first the cards (to 73 percent), then the iPhone (77), then the Mac (79).
  - For that, the Mac and the iPhone each have a picture of their own, with their shadow and their reflection, and there is one of the empty room behind them (`tools/render/away.py`). Put together they are the whole picture again: 0.1 of 255 apart on average. They come quietly after the page. Until then, the sheet comes up without the push.
  - While the iPhone is in the kitchen, nothing goes back: two places can't run to one point. People who turn movement off get the sheet without the push.
- In the three parts with steps (the trip, See inside, what the AI sees) a hard flick lands softly on each step: `src/pace.js`. Measured at 1512 by 860 with made-up swipes: after a very hard flick each step could be read for 0.1 to 0.2 seconds before, and for 0.6 seconds or more now. A normal swipe is about 2 seconds a step, as before. It only slows swipes and the wheel, only downwards, and not on a touch screen, where the phone scrolls by itself.
- While the next part comes up over the desk, nothing on the desk is drawn anew: it only gets smaller and darker. Before, each small move of the mouse drew the whole desk anew under it. A card also grew away from the mouse, lost it and came back, about ten times a second: that was a flicker.
- **The star leaves the Mac.** When the sheet comes close under it, it goes off the screen, and there is none on the Mac any more. It flies behind the headline, so that it lights the letters from there, and lands in the sentence that was asked. When the trip begins, it comes out of that sentence and goes down onto the line (`src/guide.js`, `src/steps.js`).
  - It never goes through the small text: with two columns it takes the gap between them, and on a phone the right edge.
  - It hangs on the scrolling, so it flies back the same way, and stays in the air when you stop. There is one at a time: where it isn't, you see a dark mark.
  - While a task runs, the star on the Mac has work to do and stays. Then the one that flies rises from the edge of the sheet.
  - It has a small canvas that goes along with it, instead of one as big as the page. Only the headline lies over it, because whatever does needs a layer of its own, and that costs memory. Measured with the same swipes with and without the star: no more slow pictures. In a Chrome with only 192 MB for graphics there were 0 and 1 flashes, without the star 0; with 128 MB 4, without it 2. People who turn movement off see the page as before, with a star in each place.
- **Why Compare, Schedule and Write flickered.** Not because of too few pictures a second: it was 60 all the time. It was memory. Each picture of the trip fills the screen, and the whole desk stayed loaded under it, because its screens say for themselves that they are visible. When a browser has too little room for graphics, it leaves a picture out for a moment. We could make it happen by giving Chrome only 128 MB: 54 flashes on the way down. Now it is none with 192 and with 128 MB, down and up, and one with 96 MB, where it was 44.
  - What changed: the desk is put away completely once it is covered (`.stage.gone`), never more than two pictures of the trip are loaded at once, the next one is there well before it is seen, and the dark side for the words is part of the picture.
  - The Eiffel Tower also went soft and sharp again while it moved, by up to 16 percent, because it got a little bigger and smaller. Now the pictures keep their size and move by whole dots of the screen: 2 percent at most.
  - **Not tried:** Safari on the Mac.
- People who turn movement off get the same page. The windows and the iPhone are then simply there, without flying.
- Measured on an M5 in Chrome, 1440 by 900 points at double sharpness: 60 pictures a second while a task runs, while the iPhone travels, and while you scroll, also through the sideways part. In Safari, in the iPhone simulator, a task, the whole page and the docs ran without an error. How smooth it is there says little about a real iPhone. **Not tried:** Safari on the Mac, an older Mac, a real phone.

### How heavy it is

| | First version | Live 3D | Pictures, now |
|---|---|---|---|
| Until you can read and press | about 370 KB | 40 KB on a phone, 45 KB on a Mac | 101 KB on a phone, 177 KB on a Mac with a sharp screen |
| With everything that comes by itself | about 370 KB | 283 KB on a phone, 288 KB on a Mac | 208 KB on a phone, 284 KB on a Mac with a sharp screen |
| Quietly after that, by itself | nothing more | nothing more | about 0.6 to 1 MB: the Mac and the iPhone as pictures of their own, the kitchen, and the iPhone's way there |
| The order, on top of that | | | 0.2 to 0.3 MB: the counter and the cans |
| Each picture of the trip | | | 10 to 109 KB |
| The five people, when you come near | | | about 0.3 MB on a sharp screen |
| The Esc key, up and pressed | | | 28 to 63 KB |
| The weather, when somebody asks | | | about 6 KB |

Measured compressed, in Chrome. On a slow phone line (1.6 megabits, 150 thousandths of a second away) the page is there after 0.4 seconds, can be pressed after 0.7, and everything is in after 2.

## Putting it online

**It is online since 1 January 2027, at [friday.siddz.xyz](https://friday.siddz.xyz/).** Vercel builds it again by itself when something new comes to `main`. It is only files: no server, no database, no keys. Any host for plain files could serve it.

`sh tools/public.sh https://the.address` puts exactly what goes online into `site/new/out/`: 208 files, 6.1 MB, without sources and tools. It writes the address into the pages, because a shared link needs the full address of its picture, and makes `sitemap.xml` and `robots.txt`. That folder was tried on a small web server, in Chrome and in iPhone Safari: nothing was missing.

1. Vercel: import the repository and set the root directory to `site/new`. `vercel.json` has the rest: nothing to install, run `tools/public.sh`, serve `out/`. Vercel tells the script the address by itself.
2. Add the subdomain in the project's domain settings. Vercel then shows one CNAME record, which goes into the DNS settings where the domain was bought. The HTTPS certificate comes by itself after that.
3. Deploy once more, so that the pages know the new address.

To know before that:

- Vercel's free plan is for personal or non-commercial use, and so is Open-Meteo. When Friday earns money, both need another plan.
- The shop's name, the can and the look of Apple's devices belong to others. The page says that Friday has no deal with Zepto or Monster, but that is no permission.
- What the page says about the iPhone has to be true on that day.
