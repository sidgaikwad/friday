// Who it is for: five people, five tall photos next to each other. One of them opens by itself: first you see what is in the way, then somebody says one sentence, and while Friday does it, everything you would have done by hand is crossed out. Then the next one opens. A press on a face opens that one and stays there, and the round button stops it all.
import { h, sign } from "./dom.js";
import { browser, chat, notes, terminal } from "./cards.js";
import { themes, tones, settings } from "./look.js";
import { Sky } from "./sky.js";
import { Zigzag } from "./zigzag.js";
import { clamp, isLow, isTall, lerp, smooth } from "./plan.js";

/// `tone`: the dark colour that the photo goes over into, taken from the photo itself. `at`: what to look at. `hard`: what is in the way. `hand`: what you would do without Friday. `well`: how it ends. `now`: how far it really is.
const five = [
  { id: "hands", short: "Busy hands", tone: "24 25 29", at: [.40, .30], alt: "Two hands covered in flour, over a heap of it.", hard: "Flour on both hands, and no milk.", hand: ["Wash your hands", "Dry them", "Find the phone", "Unlock it", "Open Notes", "Type it"], said: "Make a note: buy milk.", well: "Noted. You never stopped baking.", now: "Works today, once you turn on listening for its name." },
  { id: "voice", short: "No mouse", tone: "27 31 41", at: [.52, .24], alt: "A man in a wheelchair, with two artificial arms. Another man adjusts one of them.", hard: "Every small button is hard work.", hand: ["Reach the mouse", "Open WhatsApp", "Find Maya", "Hit the box", "Type every letter", "Hit send"], said: "Tell Maya I'm on my way.", well: "Maya knows. And you touched nothing.", now: "Works today. People who depend on it haven't tried it yet. Deleting, paying and signing in still need a press." },
  { id: "button", short: "Can't find it", tone: "37 29 30", at: [.46, .34], alt: "An older woman at her table, with a tablet in front of her.", hard: "A form full of boxes, and nobody to ask.", hand: ["Read it again", "Guess", "Ring your grandson", "Wait", "Try again"], said: "What do I write here?", well: "Answered, without a phone call.", now: "Works today, once you let it see your screen." },
  { id: "again", short: "Every week", tone: "40 32 26", at: [.31, .33], alt: "A woman packs an order in her workshop.", hard: "The same message, again and again.", hand: ["Open WhatsApp", "Find Ben", "Type it", "Send it", "Find Maya", "Type it again", "Send it again"], said: "Tell Ben the order is ready.", well: "Both know. And you kept packing.", now: "Repeats work today in WhatsApp and Notes, without AI." },
  { id: "late", file: "check", short: "Deep in it", tone: "10 15 24", at: [.34, .52], alt: "Somebody reads code on a laptop at night, high above a city.", hard: "Nearly done. Then this error.", hand: ["Copy it", "Open the browser", "Search for it", "Read five answers", "Find your place again"], said: "What does this error mean?", well: "Just a comma. Back to work.", now: "Works today, once you let it see your screen." },
];
const asked = { Ben: [["in", "Is it done yet?", "11:20"]], Maya: [["in", "Can I pick it up today?", "11:32"]] };
/// The app that each of them needs, as it is before anything happens.
const apps = {
  hands: () => notes(["Saturday", "Bread at nine", "Ring the plumber"]), voice: () => chat("Maya", [["in", "Dinner is almost ready", "18:24"], ["in", "Where are you?", "18:31"]]),
  button: () => { const c = browser(); c.go("brightstreet.example", "form"); c.find("name").textContent = "Ruth Keller"; return c; }, again: (who = "Ben") => chat(who, asked[who]),
  late: () => { const c = terminal("Terminal"); c.line("node shop.js", "", "%"); c.line("shop.js:12", "dim"); c.line("  color: \"red\""); c.line("  ^^^^^", "bad"); c.line("SyntaxError: Unexpected identifier 'color'", "bad"); return c; },
}, high = { hands: 204, voice: 282, again: 282, late: 232 };
/// What happens after the sentence. `f`: what Friday can do here.
const send = async (f, c, who, words, when, first = "Write the message", proof = "The box says exactly that") => { await f.step(first, proof, () => f.type(t => c.put(t), words)); await f.ask(`Send it to ${who}?`); await f.step("Send", "It is in the chat", () => { c.put(""); c.say("out", words, when); }); };
const look = (f, c) => f.step("Look at this window", "One picture, only this window", async () => { c.el.classList.add("scan5"); await f.wait(1300); c.el.classList.remove("scan5"); });
const acts = {
  async hands(f, c) { await f.hear(); f.plan(3); await f.step("Open Notes", "Notes is in front"); await f.step("A new note", "The page is empty", () => c.clear()); await f.step("Write it down", "It says “Buy milk”", async () => f.type(c.title(), "Buy milk")); await f.done("The note is written", "Checked"); },
  async voice(f, c) { await f.hear(); f.plan(3); await f.step("Find Maya", "The title says Maya"); await send(f, c, "Maya", "I'm on my way", "18:32"); await f.done("Sent to Maya", "Checked"); },
  async button(f, c) { await f.hear(); f.plan(2); await look(f, c); await f.step("Find the box you are in", "The third one", () => c.find("why").classList.add("mark5")); c.find("why").closest("label").append(h("span.hint5", {}, "One word is enough: “Check-up”")); await f.done("“Why you're coming.”", "It says it out loud"); },
  async again(f, c) { await f.hear(); f.plan(4); f.say("I know this one", "No AI needed"); await f.wait(900); await send(f, c, "Ben", "Your order is ready", "11:45", "Write it to Ben", "The title says Ben"); await f.hear("And Maya."); c = f.other("Maya"); await send(f, c, "Maya", "Your order is ready", "11:46", "Write it to Maya", "The title says Maya"); await f.done("Sent to Ben and Maya", "The same steps, another name"); },
  async late(f, c) { await f.hear(); f.plan(2); await look(f, c); await f.step("Read the last lines", "It stopped at line 12", () => c.page.children[1].classList.add("here5")); c.line("A comma is missing at the end of line 11", "good"); await f.done("“Line 11 needs a comma.”", "It says it out loud"); },
};
const STOP = Symbol("stop"), before = 2700, after = 4300;
/// A number that goes to where it should be like a spring that never swings over.
class Spring { constructor(at) { this.at = this.want = at; this.speed = 0; } step(dt, soft) { const o = 4.9 / soft, d = this.at - this.want, v = (this.speed + o * d) * dt, e = Math.exp(-o * dt); this.speed = (this.speed - o * v) * e; this.at = this.want + (d + v) * e; if (Math.abs(d) > .0004 || Math.abs(this.speed) > .003) return true; this.at = this.want; this.speed = 0; return false; } }

export class People {
  constructor() {
    const box = this.box = document.querySelector(".five5"); this.now = 0; this.key = ""; this.on = this.near = false; this.shift = 0; this.naps = []; this.gone = 0; this.long = 1; this.plays = null;
    this.all = five.map((p, i) => {
      const photo = h("img", { alt: p.alt, loading: "lazy", decoding: "async", draggable: "false" }), one = { ...p, photo, open: new Spring(i ? 0 : 1), up: new Spring(0) }; photo.onload = () => photo.classList.add("here");
      one.slot = h("div.slot5"); one.todo = p.hand.map(t => h("li", {}, t)); one.many = h("small"); one.hard5 = h("h3", {}, p.hard); one.well5 = h("h3.well5", {}, p.well);
      one.tells = h("div.tells5", { "aria-hidden": "true" }, h("b.short5", {}, p.short), h("div.two5", {}, one.hard5, one.well5), h("div.hand5", {}, one.many, h("ol", {}, one.todo)), h("p.now5", {}, p.now)); one.in = h("div.in5", {}, h("div.photo5", {}, photo), h("i.melt5"), one.slot, one.tells);
      one.shut = h("button.shut5", { tabindex: -1, "aria-hidden": "true", onclick: () => this.pick(i) }, h("span", {}, p.short)); one.el = h("article.card5", { id: "for-" + p.id, role: "tabpanel", "aria-labelledby": "tab-" + p.id, style: { "--tone": p.tone } }, h("p.read5", {}, `${p.hard} By hand: ${p.hand.join(", ")}. With Friday you say: “${p.said}” ${p.well} ${p.now}`), one.in, one.shut);
      one.fill = h("i"); one.tab = h("button", { id: "tab-" + p.id, role: "tab", "aria-label": p.short, "aria-controls": "for-" + p.id, onclick: () => this.pick(i) }, h("span", {}, one.fill)); return one;
    });
    // There is one Friday, and it goes from one to the next.
    this.canvas = h("canvas.spark5"); this.sky = new Sky(this.canvas, 104, 84); this.sky.at = { x: 52, y: 42, size: 56 }; this.sky.dots = 2; this.sky.sparks = false; this.words = h("b"); this.small = h("small"); this.line = new Zigzag({ w: 116, h: 44, gap: 22, high: 8, size: 9, big: 25 }); this.pill = h("div.pill5", { "aria-hidden": "true" }, this.canvas, h("span.words5", {}, this.words, this.small), this.line.whole);
    this.tabs = h("div.dots5", { role: "tablist", "aria-label": "Who it is for", onkeydown: e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = (this.now + d + five.length) % five.length; this.pick(n); this.all[n].tab.focus({ preventScroll: true }); } }, this.all.map(p => p.tab)); this.stop = h("button.stop5", { onclick: () => this.turn() }, sign("play"), sign("pause")); this.row = h("div.row5", {}, ...this.all.map(p => p.el), this.pill); box.append(this.row, h("div.bar5", {}, this.tabs, this.stop));
    box.addEventListener("keydown", e => { if (e.key === "Escape" && this.plays) this.turn(false); });
    // On a touch screen you can also push them along.
    let from = null; this.row.onpointerdown = e => { if (e.pointerType !== "mouse") from = { x: e.clientX, y: e.clientY, t: e.timeStamp }; }; this.row.onpointermove = e => { if (!from) return; const x = e.clientX - from.x; if (Math.abs(e.clientY - from.y) > 14 && Math.abs(x) < 20) { from = null; this.shift = 0; } else this.shift = Math.abs(x) < 8 ? 0 : x; this.key = ""; };
    this.row.onpointerup = this.row.onpointercancel = e => { if (!from) return; const x = e.clientX - from.x, fast = Math.abs(x) / Math.max(1, e.timeStamp - from.t); from = null; this.shift = 0; this.key = ""; if (e.type === "pointerup" && (Math.abs(x) > 70 || (Math.abs(x) > 24 && fast > .4))) this.pick(clamp(this.now - Math.sign(x), 0, five.length - 1)); };
    new IntersectionObserver(([e]) => { this.on = e.isIntersecting; this.key = ""; }, { rootMargin: "15% 0px" }).observe(box); new IntersectionObserver(([e]) => { this.near = e.isIntersecting; }, { threshold: .55 }).observe(this.row);
  }
  get one() { return this.all[this.now]; }

  // MARK: What runs
  /// Somebody chose one: it opens, and it stays open when it is done.
  pick(i) { this.stays = true; this.turn(true, true); this.open(i); }
  open(i) { this.now = i; this.key = ""; this.all.forEach((p, n) => { const on = n === i; p.open.want = +on; p.in.inert = !on; p.el.setAttribute("aria-hidden", String(!on)); p.el.classList.toggle("on5", on); p.tab.setAttribute("aria-selected", String(on)); p.tab.tabIndex = on ? 0 : -1; if (!on) { p.up.want = 0; p.fill.style.transform = ""; } }); this.story(); }
  /// Goes on or waits. When it stayed with somebody, going on means the next one.
  turn(on = !this.plays, keeps) { this.plays = on; this.stop.setAttribute("aria-label", on ? "Pause" : "Play"); this.stop.dataset.on = String(on); if (on && !keeps) { this.stays = false; if (this.over) this.open((this.now + 1) % five.length); } }
  /// Waits for so many milliseconds of this section: they only pass while it runs and you can see it.
  wait(ms, run) { return new Promise((ok, no) => this.naps.push({ left: ms, ok: () => run.off ? no(STOP) : ok(), run })); }
  tell(state, words, small) { const old = this.words.textContent; this.box.dataset.state = state; this.words.textContent = words; this.small.textContent = small; this.sky.light = state === "asks" ? tones.asks : state === "done" ? tones.done : themes[settings.theme].light; this.sky.energy = { hear: 1.1, work: .65, asks: .8 }[state] ?? .42; if (state === "done" && !this.calm) this.sky.burst(); if (!this.calm && old !== words && !words.startsWith("“")) this.words.animate([{ opacity: 0, transform: "translateY(7px)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: "cubic-bezier(.23,1,.32,1)" }); }
  /// One person from the beginning to the end.
  async story() {
    if (this.run) this.run.off = true; for (const n of this.naps.splice(0)) n.ok(); const p = this.one, run = this.run = { off: false }; this.over = false; this.gone = 0; this.long = p.long ??= await this.measure(p); if (run.off) return; const f = this.tools(p, run); p.up.want = 0; p.el.classList.remove("well"); f.crossed(0); this.line.show([], 0, true); this.tell("rest", "Just say it.", "“Hey Friday”");
    try { await f.wait(before - 700); this.fresh(p, apps[p.id]()); p.up.want = 1; await f.wait(700); await acts[p.id](f, p.card, p); await f.wait(after); } catch (e) { if (e !== STOP) throw e; return; } this.over = true; if (this.stays) this.turn(false); else this.open((this.now + 1) % five.length);
  }
  /// How long all of it takes, for the line that fills: the same story, with nothing to see and nothing to wait for.
  async measure(p) { const run = { off: false, sum: before + after }; await acts[p.id](this.tools(p, run), apps[p.id](), p); return run.sum; }
  tools(p, run) {
    const dry = run.sum !== undefined, wait = dry ? async ms => { run.sum += ms; } : ms => this.wait(ms, run), tell = dry ? () => {} : (...a) => this.tell(...a); let lines = [], at = -1; const line = n => { if (!dry) this.line.show(lines, n, this.calm); };
    const f = { wait, say: (a, b) => tell("work", a, b), crossed: n => { if (dry) return; p.todo.forEach((e, i) => e.classList.toggle("off5", i < n)); const left = p.todo.length - n; p.many.textContent = n && !left ? `${n} things you didn't have to do` : n ? `${left} of ${p.todo.length} left` : `By hand: ${p.todo.length} things to do`; },
      plan: n => { lines = Array.from({ length: n + 1 }, () => ({ app: "friday", state: "wait" })); line(0); }, other: who => { const c = apps[p.id](who); if (!dry) this.fresh(p, c, true); return c; },
      hear: async (said = p.said) => { tell("hear", "“", "It listens"); const all = said.split(" "); await wait(420); for (let i = 0; i < all.length; i++) { if (!dry) this.words.textContent = "“" + all.slice(0, i + 1).join(" ") + (i === all.length - 1 ? "”" : ""); await wait(120 + all[i].length * 36); } await wait(700); },
      type: async (to, text) => { for (let i = 1; i <= text.length; i++) { const t = text.slice(0, i); if (typeof to === "function") to(t); else to.textContent = t; await wait(text[i - 1] === " " ? 70 : 46); } },
      step: async (words, proof, fn) => { if (at >= 0) lines[at].state = "done"; at++; lines[at].state = "going"; line(at); tell("work", words, `Step ${at + 1} of ${lines.length - 1}`); await wait(480); await fn?.(); await wait(320); if (!dry) this.small.textContent = proof; f.crossed(Math.min(p.todo.length - 1, Math.round(p.todo.length * (at + 1) / (lines.length - 1)))); await wait(820); if (at === lines.length - 2) { lines[at].state = "done"; line(at + 1); } },
      /// Before it sends something, it asks, and the answer is said too.
      ask: async words => { tell("asks", words, "It asks out loud"); await wait(1150); tell("asks", "“Yes”", "You just say it"); await wait(800); },
      done: async (a, b) => { for (const l of lines) l.state = "done"; tell("done", a, b); f.crossed(p.todo.length); if (!dry) p.el.classList.add("well"); } }; return f;
  }
  fresh(p, card, soft) { p.card = card; card.h = high[p.id] ?? card.h; p.slot.replaceChildren(card.el); Object.assign(card.el.style, { width: card.w + "px", height: card.h + "px" }); if (soft && !this.calm) card.el.animate([{ opacity: 0, transform: "translate3d(60px, 0, 0)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.23,1,.32,1)" }); this.place(p); }

  // MARK: Where everything is
  resize(calm) {
    this.calm = this.sky.calm = calm; const W = this.row.clientWidth, H = this.row.clientHeight; if (!W) return; const low = this.low = isLow(innerWidth, innerHeight), tall = this.tall = isTall(innerWidth, innerHeight), slim = tall && W < 620; for (const [n, v] of [["tall5", tall], ["low5", low], ["slim5", slim]]) this.box.classList.toggle(n, v);
    const side = parseFloat(getComputedStyle(this.box).paddingLeft), gap = this.gap = tall ? 12 : low ? 8 : clamp(W * .009, 8, 16), shut = this.shut = tall ? 0 : clamp(W * .078, 52, 128), full = this.full = tall ? Math.min(W - (slim ? 26 : 90), 760) : W - 4 * (shut + gap); this.W = W; this.H = H; this.top = this.row.getBoundingClientRect().top + scrollY; this.side = tall ? (W - full) / 2 : 0;
    this.box.style.setProperty("--full", full.toFixed(1) + "px"); this.box.style.setProperty("--shut", shut.toFixed(1) + "px"); if (!this.pill.offsetWidth) return; const col = this.one.tells.getBoundingClientRect(), into = this.one.in.getBoundingClientRect(), text = this.all.reduce((m, p) => Math.max(m, p.tells.offsetHeight), 0);
    // The photo: three wide and four high, and a little bigger than its place, so that it can move in it.
    this.pt = tall ? H - text + (slim ? 40 : 60) : H; this.pw = Math.max(tall ? full : full * (low ? .46 : .54), this.pt * .75) * 1.08; for (const p of this.all) { p.photo.style.width = this.pw + "px"; p.photo.sizes = Math.round(this.pw) + "px"; if (!p.photo.srcset) { const n = p.file ?? p.id; p.photo.srcset = `assets/people/${n}-1.webp 560w, assets/people/${n}-2.webp 1060w`; p.photo.src = `assets/people/${n}-1.webp`; } } this.box.style.setProperty("--high", this.pt.toFixed(1) + "px");
    this.px = col.left - into.left; this.room = tall ? [side * .7, this.pt * (slim ? .30 : .36), full - side * .7, this.pt - (slim ? 48 : 74)] : [low ? 14 : full * .034, H * (low ? .30 : .43), full * (low ? .47 : .525), H - (low ? 14 : full * .034)]; this.box.classList.toggle("tight5", this.pill.offsetWidth < 400); this.line.gap = slim ? 16 : 20; this.line.fit(slim ? 82 : 116); for (const p of this.all) this.place(p); this.key = "";
    if (this.plays === null) { this.turn(!calm, true); this.open(0); }
  }
  place(p) { if (!this.room || !p.card) return; const [l, t, r, b] = this.room, { w, h } = p.card, k = Math.min((r - l) / w, (b - t) / h, 1.25); p.k = k; p.x = this.tall ? (l + r - w * k) / 2 : l; p.y = b - h * k; p.slot.style.zoom = k.toFixed(4); }
  frame(step, lean) {
    if (!this.on || !this.W) return; const { all, W, H, full, shut, gap, pw, pt, calm, tall } = this;
    if (this.plays && this.near && !document.hidden) { const ms = Math.min(step, .1) * 1000; this.gone += ms; for (const n of [...this.naps]) { n.left -= ms; if (n.left <= 0) { this.naps.splice(this.naps.indexOf(n), 1); n.ok(); } } this.one.fill.style.transform = `translate3d(${((clamp(this.gone / this.long) - 1) * 100).toFixed(2)}%, 0, 0)`; }
    this.sky.draw(step); this.line.draw(step); let moves = false; for (const p of all) { if (calm) { moves = moves || p.open.at !== p.open.want || p.up.at !== p.up.want; p.open.at = p.open.want; p.up.at = p.up.want; } else { moves = p.open.step(step, .86) || moves; moves = p.up.step(step, .7) || moves; } }
    const pass = clamp((this.top + H / 2 - scrollY) / innerHeight - .5, -1, 1), L = calm ? [0, 0] : lean, key = [pass.toFixed(3), this.shift, L.map(v => v.toFixed(3))].join(); if (!moves && key === this.key) return; this.key = moves ? "" : key; const see = (e, a) => { a = +a.toFixed(3); if (e.a !== a) { e.a = a; e.style.opacity = a; e.style.visibility = a ? "" : "hidden"; } }, still = calm ? 0 : 1, ph = pw * 4 / 3, room = .036 * pw, at = all.reduce((s, p, i) => s + p.open.at * i, 0); let x = 0, pill = 0;
    all.forEach((p, i) => {
      const o = p.open.at, a = smooth(clamp(o)), w = tall ? full : shut + clamp(o, 0, 1) * (full - shut), left = tall ? this.side + (i - at) * (full + gap) + this.shift : x; x += w + gap; pill += clamp(o) * left; see(p.el, tall && (left > W || left + w < 0) ? 0 : 1); if (p.left !== left.toFixed(2)) p.el.style.transform = `translate3d(${p.left = left.toFixed(2)}px, 0, 0)`; if (!tall && p.w !== w.toFixed(1)) p.el.style.width = (p.w = w.toFixed(1)) + "px"; else if (tall && p.w) p.el.style.width = p.w = "";
      const wide = tall ? full : full * (this.low ? .46 : .54), open = clamp(wide * .5 - p.at[0] * pw, wide - pw + room, -room), closed = shut / 2 - p.at[0] * pw, px = tall ? open : lerp(closed, open, a), n = p.up.at, /* When the app comes, the photo goes up a little, so that you still see the face. */ py = clamp(pt * lerp(.42, .19, n * a) - p.at[1] * ph, pt - ph + room, -room); p.photo.style.transform = `translate3d(${(px - L[0] * room * .8 * a).toFixed(2)}px, ${(py - L[1] * room * .5 + pass * room * .8 * still).toFixed(2)}px, 0) scale(${(1 + (1 - a) * .06 * still + n * .03 * still).toFixed(4)})`;
      const words = smooth(clamp((o - .55) / .45)); see(p.tells, words); p.tells.style.transform = still ? `translate3d(${((1 - words) * 46).toFixed(2)}px, 0, 0)` : ""; see(p.shut, tall ? 0 : 1 - smooth(clamp(o * 2.4))); see(p.slot, words * smooth(clamp(n * 1.5)));
      if (p.slot.a) p.slot.style.transform = `translate3d(${((p.x + L[0] * 14) / p.k).toFixed(2)}px, ${((p.y + L[1] * 9 + (1 - n) * 90 * still) / p.k).toFixed(2)}px, ${((1 - n) * -110 * still).toFixed(1)}px) rotateX(${(((1 - n) * -17 - L[1] * 2.4) * still).toFixed(2)}deg) rotateY(${((3.4 * n + L[0] * 4) * still).toFixed(2)}deg)`;
    });
    this.pill.style.transform = `translate3d(${(pill + this.px).toFixed(2)}px, 0, 0)`;
  }
}
