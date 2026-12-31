// See inside, while a task runs. The glass comes off the Mac, and behind it is the same map as further down the page (src/map.js), but the light on it is the task itself: it goes where the task goes, and waits where the task waits. The questions can be answered here too.
import { h, sign, tile } from "./dom.js";
import { Map1, maps, places, place, top } from "./map.js";
import { question } from "./ios.js";
import { fit } from "./fit.js";
import { clamp, lerp, smooth } from "./plan.js";
import { words } from "./acts.js";

// MARK: What is in the places for each task
const saved = [["Make a note: ", "what"], ["Find ", "what", " in my notes"], ["Tell ", "who", " ", "what"]], gaps = new Set(["what", "who", "where", "when"]);
/// `who`: whom or what the permit is for. `may`: what it may do alone. `yes`: what waits for you. `names`: some of the buttons and boxes the AI reads. `keeps`: the plan with blanks.
const facts = {
  france: { who: ["Person", "Maya"], may: "search, write, save", yes: "Choose, send", names: ["Search", "Hotels", "Message"], keeps: ["Plan a ", "where", " vacation, ", "when"] },
  dentist: { who: ["Person", "Sam"], may: "read, fill in, write", yes: "Book, send", names: ["Book online", "Name", "Message"], keeps: ["Book ", "what", ", ", "when"] },
  claude: { who: ["Folder", "the shop"], may: "start Claude Code, look", yes: "Run, upload", names: ["Terminal", "Editor", "Browser"], keeps: ["Let Claude Code ", "what"] },
  order: { who: ["Thing", "Pipeline Punch"], may: "search, fill the cart", yes: "Order, pay", names: ["Search", "Add", "Cart"], keeps: ["Order ", "what", " at Zepto"] },
  learned: { who: ["Person", "head of engineering"], may: "look up, add", yes: "Invite", names: [], keeps: ["Meeting with ", "who", ", ", "when"] },
};
/// The same map, with more room for the app that works.
const roomy = structuredClone(maps); Object.assign(roomy.wide.at, { hands: [2690, 0, 970, 500], ask: [2070, 690, 460, 322] }); roomy.wide.box = [-300, -1110, 3190, 880]; roomy.wide.ways.ask = [[2690, 250], [2690, 690], [2300, 690]]; roomy.wide.ways.keep[0] = [1840, 690];
Object.assign(roomy.tall.at, { ask: [0, 2441, 430, 322] }); roomy.tall.ways.keep[0] = [-215, 2441]; Object.assign(roomy.low.at, { hands: [2625, 0, 970, 370], ask: [3500, 0, 430, 322] }); roomy.low.box = [-300, -790, 3730, 360]; Object.assign(roomy.low.ways, { ask: [[3110, 0], [3285, 0]], keep: [[3500, 161], [3500, 320], [760, 320], [760, 185]] });
/// Makes `b` look like `a` again, and leaves alone what is still right, so that pictures don't blink and movements go on.
function same(a, b, root) {
  if (a.nodeType === 3) { if (a.data !== b.data) b.data = a.data; return; } if (a.nodeType !== 1) return;
  if (!root) { for (const { name, value } of a.attributes) if (b.getAttribute(name) !== value) b.setAttribute(name, value); for (const { name } of [...b.attributes]) if (!a.hasAttribute(name)) b.removeAttribute(name); } else if (a.className !== b.className) b.className = a.className;
  const A = a.childNodes, B = b.childNodes; for (let i = 0; i < A.length; i++) { if (!B[i]) b.append(A[i].cloneNode(true)); else if (A[i].nodeName !== B[i].nodeName) B[i].replaceWith(A[i].cloneNode(true)); else same(A[i], B[i]); } while (B.length > A.length) b.lastChild.remove();
}
/// A second picture of the window that Friday works in.
class Mirror {
  constructor() { this.el = h("div.app1.mirror10", { inert: true }); this.eye = new MutationObserver(() => this.old = true); }
  show(card) { if (!card || card.el === this.of) return; this.eye.disconnect(); this.of = card.el; this.card = card; this.copy = card.el.cloneNode(true); this.el.replaceChildren(this.copy); this.eye.observe(card.el, { subtree: true, childList: true, attributes: true, characterData: true }); this.fit(); }
  fit() { if (!this.card) return; const { w, h } = this.card, { clientWidth: W, clientHeight: H } = this.el, k = Math.min(this.room[0] / w, this.room[1] / h); this.copy.style.cssText = `position:absolute;visibility:visible;opacity:1;inset:auto;left:${((this.room[0] - w * k) / 2).toFixed(1)}px;top:${((this.room[1] - h * k) / 2).toFixed(1)}px;width:${w}px;height:${h}px;transform:scale(${k.toFixed(4)});transform-origin:0 0`; }
  draw() { if (this.old) { this.old = false; same(this.of, this.copy, true); } }
  end() { this.eye.disconnect(); }
}

class Task1 extends Map1 {
  build() {
    const { act } = this.story, f = this.fact = facts[act.id], on = act.from === "phone" ? "on your iPhone" : "on your Mac", works = act.solo ? "on your iPhone" : "on your Mac", all = act.steps, apps = [...new Set(all.map(s => s.app))].filter(a => !["you", "friday"].includes(a)); this.maps = structuredClone(roomy); this.planned = `the plan, ${all.length} steps`;
    this.heard = h("p.heard1"); this.asked = h("q", {}, act.said); this.verdict = h("div.verdict1"); const row = (t, more = "") => h("p" + more, {}, h("i.mark1", {}, sign("cross"), sign("check")), h("span", {}, t.map(x => gaps.has(x) ? h("u", {}, x) : x))); this.saved = [...saved.map(t => row(t)), row(f.keeps)];
    this.sent = act.fast ? [h("p.gets1", {}, h("small", {}, "It gets nothing"), h("b", {}, "The plan was already there."))] : [h("p.gets1", {}, h("small", {}, "It gets your words"), h("q", {}, act.said)), h("p.gets1", {}, h("small", {}, "and the names of buttons and boxes"), f.names.map(t => h("span", {}, t)))];
    const plain = all.filter(s => typeof s.words === "string"), few = plain.slice(0, 7); this.count = h("small", {}, `It writes the plan, once: ${all.length} steps`); this.lines = [...few.map((s, i) => h("p", {}, h("i", {}, String(i + 1)), s.words)), h("p.more10", {}, `and ${all.length - few.length} more`)];
    this.rules = [["Apps", h("b.apps10", {}, apps.slice(0, 7).map(a => tile(a, 34))), ""], [f.who[0], h("b", {}, f.who[1]), ""], ["May", h("b", {}, f.may), ""], [f.yes, h("b", {}, "only after your yes"), "yours"], ["Anything else", h("b", {}, "refused"), "never"]].map(([a, b, kind]) => h("p" + (kind ? "." + kind + "1" : ""), {}, h("span", {}, a), b, h("i.mark1", {}, sign(kind === "never" ? "cross" : kind === "yours" ? "hand" : "check"))));
    this.rows = all.map(s => { const a = h("b"), b = h("small"); return { a, b, el: h("li", {}, h("i.mark1", {}, sign("check")), h("span", {}, a, b)) }; }); this.list = h("ol", {}, this.rows.map(r => r.el)); this.mirror = new Mirror(); this.card10 = h("div.asks2.desk", { role: "group" }); this.waits();
    return { ears: place("ears", "Hear", "mic", top("mic", "Ears", on), h("div.wave1", {}, this.bars), this.heard), memory: place("memory", "Done before?", "clock", top("clock", "Memory", works), h("p.new1", {}, this.asked), h("div.saved1", {}, h("small", {}, "What it has learned"), this.saved), this.verdict), claude: place("claude", "Claude plans", "brain", top("brain", "Claude", "or another AI you pick"), h("div.sent1", {}, this.sent), act.fast ? null : h("div.plan1", {}, this.count, this.lines)), permit: place("permit", "Allowed?", "lock", top("lock", "Permit", "made from your words"), h("div.rules1", {}, this.rules)), hands: place("hands", "Do and check", "hand", top("hand", "Hands and checker", works), h("div.list10", {}, this.list), this.mirror.el), ask: place("ask", "Ask you", "wave", this.card10) };
  }
  resize(W, H, kind, near, far) { super.resize(W, H, kind, near, far); this.kind = kind; this.fits(); this.height(); }
  /// How much room the app has: beside the steps, or under them on an upright page. An iPhone always stands beside them.
  fits() { const phone = this.mirror.card?.phone, tall = this.kind === "tall"; this.flag(this.el, "phone10", !!phone); this.mirror.room = phone ? [220, this.kind === "low" ? 330 : tall ? 476 : 456] : tall ? [516, 298] : [this.kind === "low" ? 540 : 580, this.kind === "low" ? 330 : 456]; this.mirror.fit(); this.key = ""; }
  /// The question is as high as its words need.
  height() { if (!this.m) return; const at = this.m.at.ask, i = places.indexOf("ask"), { card } = this.places.ask, old = card.style.zoom; card.style.zoom = 1; card.style.height = "auto"; card.style.width = at[2] + "px"; const high = Math.max(200, this.card10.offsetHeight); card.style.zoom = old; if (this.kind === "tall") at[1] = 2280 + high / 2; at[3] = high; this.seat(i); }
  waits() { this.card10.dataset.many = "two"; this.card10.replaceChildren(h("div.over", {}, h("i.istar", {}, sign("star")), "Friday asks"), h("h3", {}, "Nothing to ask right now"), h("p", {}, "When it needs your yes, it stops here and waits.")); }
  asks(ask, w, answer) { question(this.card10, ask, w, answer); this.height(); }
  /// One line of the plan: what it says, and if it is done.
  row(i, line, now) { const r = this.rows[i]; if (!r) return; if (r.a.textContent !== line.words && line.words) r.a.textContent = line.words; const see = line.state === "wait" || line.state === "going" ? "" : line.see || (line.state === "skipped" ? "Left out" : ""); if (r.b.textContent !== see) r.b.textContent = see; this.flag(r.el, "now1", i <= now); this.flag(r.el, "here1", line.state === "done"); this.flag(r.el, "skip10", line.state === "skipped"); }
  steps(lines, at, w) { lines.forEach((l, i) => this.row(i, l.words ? l : { ...l, words: words(this.story.act.steps[i].words, w) }, at)); this.list.style.setProperty("--at", Math.max(0, at)); }
}

// MARK: The view itself
const tabs = [["all", "Whole way", "layers"], ["ears", "Hear", "mic"], ["memory", "Done before?", "clock"], ["claude", "Claude plans", "brain"], ["permit", "Allowed?", "lock"], ["hands", "Do and check", "hand"], ["ask", "Ask you", "wave"]];
const tells = {
  all: () => ["The whole way.", "Six places. Only one is outside, and only for the plan."],
  ears: a => ["It hears you.", a.from === "phone" ? "Your voice becomes words right on your iPhone." : "Your voice becomes words right on your Mac. The sound never leaves it, unless you turn on live talk."],
  memory: a => ["Done this before?", a.fast ? "It looks through what it has learned. This one it knows, so it needs no AI." : "First it looks through what it has learned. If a saved plan fits, it needs no AI. This one is new."],
  claude: a => a.fast ? ["No AI this time.", "The plan it kept fits. Nothing is sent to an AI."] : ["Only now, an AI.", "Your words and the names of buttons go to Claude, or another AI you pick. It writes the whole plan, once."],
  permit: () => ["Is that what you asked for?", "Plain code compares the plan with your own words. Nothing has been pressed yet."],
  hands: () => ["Do it. Prove it.", "It finds each button by its name, presses it, and looks if that worked. No proof, no next step."],
  ask: (a, s) => s === "pays" ? ["Only you can pay.", "Friday stops here. This step is your finger and your face."] : s === "asks" ? ["It waits for you.", "Nothing goes on until you answer. You can answer here."] : ["It asks you.", "Before it sends, books or buys anything, it stops and waits for your yes."],
  done: a => a.fast ? ["That's the short way.", "It knew the plan, so no AI was asked."] : ["That's the whole way.", "And it keeps the plan, with blanks. Next time it needs no AI."],
  stopped: () => ["It stopped.", "You said no, so nothing more happens."],
};
const full = (W, H) => [[0, 0], [W, 0], [W, H], [0, H]], ease = x => x * x * x * (x * (x * 6 - 15) + 10);

export class Live {
  /// `box`: the stage. `quad`: the four corners of the screen the glass comes off. `card`: the window of a step. `button`: the one on the pill.
  constructor({ box, show, page, quad, card, phone, button }) {
    Object.assign(this, { box, show, page, quad, card, phone, button, calm: page.calm }); this.o = 0; this.open = false; this.pinned = null; this.legs = []; this.naps = []; this.id = 0;
    this.dark = h("i.dark10"); this.world = h("div.world1.world10"); this.shade = h("i.shade1"); this.glass = h("i.glass10"); this.title = h("h3"); this.text = h("p"); this.says = h("div.says10", {}, this.title, this.text); this.glide = h("i.glide10");
    this.marks = tabs.map(([id, name, icon]) => h("button", { title: name, "aria-label": name, onclick: () => this.look(id) }, h("i", {}, sign(icon), h("i.done10", {}, sign("check"))), h("span", {}, name))); this.nav = h("nav.nav10", { "aria-label": "Where to look", onkeydown: e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key], n = this.marks.indexOf(document.activeElement) + d; if (!d || !this.marks[n]) return; e.preventDefault(); this.marks[n].focus({ preventScroll: true }); } }, this.glide, this.marks);
    this.el = h("div.live10", { role: "group", "aria-label": "Inside Friday, while the task runs" }, this.dark, h("div.hole10", {}, this.world, this.shade, this.says), this.glass, this.nav); this.el.inert = true; box.insertBefore(this.el, box.querySelector(".below"));
    show.looks = () => this.open && !this.toured ? this.tour() : null; show.ears.push(s => this.hear(s)); this.hear(show.state);
  }
  get full() { return this.open && this.o >= 1 && !this.calm; }
  turn() { this.open ? this.close() : this.start(); }
  start() {
    const { act, phase } = this.show.state; if (phase === "rest") return; if (!this.map || this.map.story.act !== act) this.fresh(act); this.open = true; this.pinned = null; this.el.classList.add("on10"); this.box.classList.add("in10", "lit10"); this.el.inert = false; for (const e of this.box.querySelectorAll(":scope > :is(.screens, .around, .words, .tasks)")) e.inert = true; this.button.set(true); this.resize();
    this.catch(); this.eye = this.first(); this.speed = [0, 0, 0, 0, 0]; this.key = ""; this.about(true); if (phase === "think") this.tour(); if (this.calm) this.o = 1;
  }
  close() { if (!this.open) return; this.open = false; this.hurry(); this.el.inert = true; for (const e of this.box.querySelectorAll(":scope > :is(.screens, .around, .words, .tasks)")) e.inert = false; this.box.classList.remove("in10"); this.button.set(false); this.onclose?.(); if (this.calm) { this.o = 0; this.gone(); } }
  gone() { this.el.classList.remove("on10"); this.box.classList.remove("lit10"); }
  /// A new task: a new map.
  fresh(act) {
    this.map?.mirror.end(); this.map = new Task1({ act }); const { map } = this; map.el.removeAttribute("aria-hidden"); for (const e of [map.canvas, map.star, ...map.sides, ...Object.values(map.tags), ...places.filter(p => p !== "ask").map(p => map.places[p].el)]) e.setAttribute("aria-hidden", "true"); this.world.replaceChildren(map.el); if (act.solo) map.sides.forEach((e, i) => e.textContent = i ? "On your iPhone" : "Outside your iPhone"); else if (act.away) map.sides[1].textContent = "On your Mac and iPhone";
    this.at = "ears"; this.to = "ears"; this.was = new Set(); this.done = {}; this.legs = []; this.toured = false; this.asked = null; this.light = Object.fromEntries(places.map(p => [p, [0, 0, 0]])); this.tag = { no: 0, yes: 0, sends: 0, plan: 0, keep: 0 }; this.side = 0; this.loud = 0; this.id++; map.flag(map.saved.at(-1), "there1", !!act.fast); if (this.open) this.resize();
  }
  resize() {
    const { page, box, map } = this, W = this.W = box.clientWidth, H = this.H = box.clientHeight, { tall, low } = page, slim = W < 620 && !low, side = page.need[3], foot = box.querySelector(".below").offsetTop; if (!map || !W) return; for (const [n, v] of [["tall1", tall], ["low1", low], ["slim1", slim]]) this.el.classList.toggle(n, !!v); const short = H < 640, words = low ? 0 : tall ? slim ? short ? 92 : 134 : 168 : 0;
    const near = this.near = tall ? [side - 4, slim ? 72 : 88, W - side + 4, foot - words - 18] : low ? [W * .40, 58, W - side, foot - 10] : [W * .365, 156, W - side, foot - 34], far = tall ? [side - 4, slim ? 74 : 90, W - side + 4, foot - (slim ? 54 : 76)] : low ? [side, 56, W - side, foot - 8] : [side, 150, W - side, foot - 26];
    map.side = side; map.under = (near[1] + near[3]) / 2; map.resize(W, H, tall ? "tall" : low ? "low" : "wide", near, far); for (const [n, v] of [["--mid", (near[1] + near[3]) / 2], ["--foot", H - near[3]], ["--base", H - foot], ["--row", page.foot - 31]]) this.el.style.setProperty(n, v.toFixed(1) + "px"); this.key = ""; if (this.open) this.eye = this.want().slice(); this.edge = "";
  }
  /// The whole map, as it would look on the screen the glass comes off.
  first() { const q = this.quad(), x = q.map(p => p[0]), y = q.map(p => p[1]), e = this.map.whole([Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]); return [e[0], e[1], Math.log(e[2]), e[3], e[4]]; }
  want() { const { map } = this, seen = this.seen(), e = this.o < .82 && !this.calm || seen === "all" ? map.far : map.eyes[places.indexOf(seen)]; return [e[0], e[1], Math.log(e[2]), e[3], e[4]]; }
  /// Where you look: where you pressed, or where the light is.
  seen() { return this.pinned ?? (this.over ? "all" : this.to); }
  look(id) { this.pinned = id === this.pinned || id === (this.over ? "all" : this.to) ? null : id; this.about(); }
  about(quiet) {
    const { act, phase } = this.show.state, seen = this.seen(), kind = this.show.state.sheet ? "pays" : phase, end = this.over && seen === "all" ? this.over : seen, [a, b] = tells[end](act, kind); if (this.title.textContent !== a || this.text.textContent !== b) { this.title.textContent = a; this.text.textContent = b; if (!this.calm && !quiet) this.says.animate([{ opacity: 0, transform: "translate3d(0, 22px, 0)" }, { opacity: 1, transform: "none" }], { duration: 420, delay: 120, fill: "backwards", easing: "cubic-bezier(.23,1,.32,1)" }); }
    this.says.classList.toggle("over10", seen === "all"); tabs.forEach(([id], i) => { const e = this.marks[i], state = id === "all" ? "" : id === "claude" && act.fast && this.was.has("memory") ? "skip" : id === this.to && !this.over ? "now" : this.was.has(id) ? "done" : ""; if (e.dataset.state !== state) e.dataset.state = state; const on = String(id === seen); if (e.getAttribute("aria-pressed") !== on) e.setAttribute("aria-pressed", on); }); this.view = tabs.findIndex(([id]) => id === seen);
  }

  // MARK: The light
  /// Waits for so many milliseconds of the show, or until nobody looks any more.
  wait(ms) { return this.open ? new Promise(ok => this.naps.push({ left: this.calm ? Math.min(ms, 500) : ms, ok })) : Promise.resolve(); }
  hurry() { for (const n of this.naps.splice(0)) n.ok(); for (const l of this.legs.splice(0)) { this.done[l.way] = !l.back; l.ok(); } }
  leg(way, ms, back) { return new Promise(ok => { this.done[way] = false; this.legs.push({ way, ms: this.calm ? 1 : ms, back, p: 0, ok }); }); }
  /// Sends the light to another place.
  async go(to, ms = 820) {
    if (this.to === to) return; const from = this.to, id = ++this.trip || (this.trip = 1), way = { "ears memory": ["heard"], "memory claude": ["no"], "claude permit": ["plan"], "memory permit": ["yes"], "permit hands": ["go"], "hands ask": ["ask"], "ask hands": ["-ask"], "ask memory": ["keep"], "hands memory": ["ask", "keep"] }[`${from} ${to}`] ?? []; for (const l of this.legs.splice(0)) { this.done[l.way] = !l.back; l.ok(); }
    this.was.add(from); this.to = to; this.at = null; this.about(); if (this.open) for (const w of way) { await this.leg(w.replace("-", ""), ms, w[0] === "-"); if (id !== this.trip) return; } else for (const w of way) this.done[w.replace("-", "")] = w[0] !== "-"; this.at = to; this.about();
  }
  /// Everything that has happened so far, at once: for somebody who looks inside in the middle of a task.
  catch() {
    const { map } = this, s = this.show.state, fast = s.act.fast, on = !["hear", "think"].includes(s.phase); this.done.in = true; map.heard.textContent = s.heard ? `“${s.heard}”` : ""; if (!on) { this.hold(); return; }
    this.toured = true; for (const w of fast ? ["heard", "yes", "go"] : ["heard", "no", "plan", "go"]) this.done[w] = true; for (const p of fast ? ["ears", "memory", "permit"] : ["ears", "memory", "claude", "permit"]) this.was.add(p); this.known(); this.lined(99); this.ruled(9); if (["ears", "memory", "claude", "permit"].includes(this.to)) this.to = this.at = "hands"; if (this.over) { this.was.add("hands"); if (this.over === "done" && !fast) { this.done.keep = this.done.ask = true; this.kept(); } } this.hear(s, true); this.hold();
  }
  hold() { for (const p of places) this.light[p] = [+(this.at === p), +this.was.has(p), +(p === "claude" && !!this.show.state.act.fast && this.was.has("memory"))]; }
  known() { const { map } = this, { fast } = this.show.state.act, last = map.saved.length - 1; map.saved.forEach((e, i) => { map.flag(e, "looks1", false); map.flag(e, "no1", i < last); }); map.flag(map.saved[last], "yes1", !!fast); map.verdict.textContent = fast ? "Yes. It knows this one." : "No. This one is new."; map.flag(map.verdict, "here1", true); }
  kept() { const { map } = this, last = map.saved.at(-1); map.flag(map.saved[0], "gone10", true); map.flag(last, "there1", true); map.flag(last, "yes1", true); map.verdict.textContent = "Saved, with blanks."; }
  lined(n) { const { map } = this; [...map.sent, map.count, ...map.lines].forEach((e, i) => map.flag(e, "off10", i >= n)); }
  ruled(n) { this.map.rules.forEach((e, i) => this.map.flag(e, "here1", i < n)); }
  /// From your words to the first press. The task waits for this while you look.
  tour() { return this.touring ??= this.walk().finally(() => { this.touring = null; }); }
  async walk() {
    const { map, show } = this, id = this.id, { act } = show.state, gone = () => id !== this.id || !this.open || show.state.act !== act || show.state.phase !== "think", say = (words, under) => { if (!gone()) show.tell({ words, under }); }, all = async () => { this.toured = true; if (id === this.id) { this.known(); this.lined(99); this.ruled(9); } };
    this.lined(0); this.ruled(0); say("Have I done this before?", "Looking"); await this.go("memory"); const n = act.fast ? 4 : 3; for (let i = 0; i < n && !gone(); i++) { map.flag(map.saved[i], "looks1", true); await this.wait(430); map.flag(map.saved[i], "looks1", false); map.flag(map.saved[i], "no1", i < 3); } if (gone()) return all(); this.known(); say(act.fast ? "I know this one" : "This one is new", act.fast ? "No AI, no waiting" : "No saved plan fits"); await this.wait(1100);
    if (!act.fast) { say("Asking Claude for a plan", "Once"); await this.go("claude", 1000); for (let i = 1; i <= map.sent.length + map.lines.length + 1 && !gone(); i++) { this.lined(i); await this.wait(i <= map.sent.length ? 620 : 150); } say("The plan is here", `${act.steps.length} steps`); await this.wait(1100); } if (gone()) return all();
    say("Is all of it allowed?", "Compared with your words"); await this.go("permit", 1000); for (let i = 1; i <= map.rules.length && !gone(); i++) { this.ruled(i); await this.wait(320); } say("Allowed", "Only this, and nothing else"); await this.wait(1000); if (gone()) return all(); await this.go("hands"); return all();
  }
  /// The task says something new.
  hear(s, catching) {
    if (s.phase === "rest") { this.close(); this.last = null; return; } if (s.phase === "hear" && (this.last === null || this.last !== s.act || this.before !== "hear" && this.before !== "moves")) this.fresh(s.act); this.last = s.act; this.before = s.phase; const { map } = this; if (!map) return;
    if (!this.open && !catching) { if (["work", "asks"].includes(s.phase)) { if (!this.toured) this.toured = true; this.to = this.at = s.phase === "asks" ? "ask" : "hands"; if (s.phase === "asks") this.was.add("hands"); else if (s.lines[s.at - 1]?.app === "you") this.was.add("ask"); } this.over = ["done", "stopped"].includes(s.phase) ? s.phase : null; this.asked = null; return; }
    if (s.phase === "hear") { map.heard.textContent = s.heard ? `“${s.heard}”` : ""; return; } const step = s.act.steps[s.at]; if (["work", "asks", "done", "stopped"].includes(s.phase)) { map.steps(s.lines, s.at, this.show.world); const card = step?.on === "phone" && step.app !== "you" ? this.phone : this.card(step?.on); if (card && card.el !== map.mirror.of) { map.mirror.show(card); map.fits(); } }
    if (s.phase === "work" && this.toured) { this.asked = null; if (this.to !== "hands") this.go("hands", 640); } else if (s.phase === "asks" && this.asked !== step) { this.asked = step; this.pinned = null; const { answer } = this.show; if (step.hand) map.asks({ line: s.asked, text: "Friday can't do this for you, and it must not.", yes: "Show the iPhone", noWords: "Don't pay" }, this.show.world, v => v ? this.close() : this.show.answer?.(false)); else map.asks(step.ask, this.show.world, v => this.show.answer?.(v)); this.go("ask", 760); this.about(); }
    else if (["done", "stopped"].includes(s.phase) && !this.over) this.ends(s.phase);
  }
  async ends(how) { const id = this.id, { fast } = this.show.state.act; if (how === "done" && !fast) { this.pinned = null; await this.go("memory", 900); if (id !== this.id) return; this.kept(); await this.wait(1700); if (id !== this.id) return; } this.was.add(this.to); this.over = how; this.at = null; this.pinned = null; this.about(); }

  // MARK: Every picture
  frame(step, lean) {
    const { show, map, calm } = this; if (!map || !this.open && this.o <= 0) return; const run = show.clock.runs ? step * 1000 : 0; for (const n of [...this.naps]) { n.left -= run; if (n.left <= 0) { this.naps.splice(this.naps.indexOf(n), 1); n.ok(); } } for (const l of [...this.legs]) { l.p = Math.min(1, l.p + run / l.ms); if (l.p >= 1) { this.legs.splice(this.legs.indexOf(l), 1); this.done[l.way] = !l.back; l.ok(); } }
    if (!calm) this.o = clamp(this.o + (this.open ? step / .95 : -step / .62)); if (!this.open && this.o <= 0) { this.gone(); return; } const { W, H } = this, o = this.o, e = ease(o), want = this.open ? this.want() : this.first(), soft = this.open ? 5.4 : 8;
    // The camera, on a spring that never swings over. The faster it goes, the further away it stands.
    if (calm) this.eye = want; else { const f = Math.exp(-soft * step); this.eye = this.eye.map((v, i) => { const d = v - want[i], u = (this.speed[i] + soft * d) * step; this.speed[i] = (this.speed[i] - soft * u) * f; return want[i] + (d + u) * f; }); } const fast = Math.hypot(this.speed[0], this.speed[1]), eye = [this.eye[0], this.eye[1], Math.exp(this.eye[2]) * (1 - .16 * Math.min(1, fast / 1700)), this.eye[3], this.eye[4]];
    const s = this.picture(step), moves = calm ? [0, 0] : lean; map.mirror.draw(); map.paint(s, eye, moves, calm); const seen = this.seen(), text = seen === "all" ? 0 : 1; this.words = (this.words ?? 0) + (text - (this.words ?? 0)) * (calm ? 1 : 1 - Math.exp(-step * 7)); map.see(this.shade, this.words * smooth(clamp((o - .7) / .3))); map.see(this.says, smooth(clamp((o - .74) / .26))); this.glideX = calm || this.glideX === undefined ? this.view : this.glideX + (this.view - this.glideX) * (1 - Math.exp(-step * 13)); this.glide.style.transform = `translate3d(${(this.glideX * 100).toFixed(2)}%, 0, 0)`; map.see(this.nav, smooth(clamp((o - .6) / .4)));
    // The hole grows from the screen to the whole page, and the glass that was in it comes towards you.
    const edge = o.toFixed(4) + W; if (edge === this.edge && o >= 1) return; this.edge = edge; map.see(this.dark, clamp(o * 2.2) * .86); const q = this.quad(), k = full(W, H), hole = this.el.children[1]; hole.style.clipPath = o >= 1 ? "" : `polygon(${q.map((p, i) => `${lerp(p[0], k[i][0], e).toFixed(1)}px ${lerp(p[1], k[i][1], e).toFixed(1)}px`).join()})`;
    const cx = q.reduce((a, p) => a + p[0], 0) / 4, cy = q.reduce((a, p) => a + p[1], 0) / 4, wide = q[1][0] - q[0][0], high = q[3][1] - q[0][1], g = smooth(clamp(o / .8)), big = 1 + g * .95; map.see(this.glass, o <= 0 || o >= 1 ? 0 : clamp(o * 9) * (1 - smooth(clamp((o - .42) / .36)))); this.glass.style.transform = fit(1000, 650, q.map(([x, y], i) => { const top = i < 2 ? 1 + g * .16 : 1 - g * .05; return [cx + (x - cx) * big * top + g * wide * .07, cy + (y - cy) * big * (1 - g * .10) - g * high * .30]; }));
  }
  picture(step) {
    const { act, phase } = this.show.state, { map, calm } = this, soft = calm ? 1 : 1 - Math.exp(-step * 9), to = (v, w) => { const n = v + (w - v) * soft; return Math.abs(n - w) < .003 ? w : n; }, runs = Object.entries(this.done).filter(([, v]) => v).map(([w]) => [w, 1, 1]); for (const l of this.legs) runs.push([l.way, l.p, 1, l.back]);
    const far = this.seen() === "all", on = w => this.legs.some(l => l.way === w && !l.back), known = this.was.has("memory"), want = { no: act.fast ? 0 : far && known || on("no") ? 1 : 0, yes: far && known || on("yes") ? 1 : 0, sends: on("no") ? 1 : 0, plan: on("plan") ? 1 : 0, keep: on("keep") || far && this.done.keep ? 1 : 0 }; for (const k in want) this.tag[k] = to(this.tag[k], want[k]); const off = act.fast && known ? 1 : 0; for (const p of places) { const l = this.light[p]; l[0] = to(l[0], +(this.at === p && !this.over)); l[1] = to(l[1], +(this.was.has(p) && this.at !== p)); l[2] = to(l[2], p === "claude" ? off : 0); }
    this.side = to(this.side, !map.tall || far && this.o > .8 || this.to === "claude" ? 1 : 0); const loud = phase === "hear" ? 1 : .10; this.loud = to(this.loud, loud); if (phase === "hear" && !calm) map.time += step; const wave = `${phase === "hear" ? map.time : ""}${this.loud.toFixed(3)}`; if (wave !== this.waved) { this.waved = wave; map.wave(this.loud); } const dim = act.fast ? { no: off, plan: off } : {};
    const mark = [JSON.stringify(runs), Object.values(this.tag).map(v => v.toFixed(3)), Object.values(this.light).flat().map(v => v.toFixed(3)), this.side.toFixed(3), off, far, wave].join(); return { runs, dim, places: this.light, win: !!act.fast && known, end: far, sides: this.side, tags: this.tag, mark };
  }
}
