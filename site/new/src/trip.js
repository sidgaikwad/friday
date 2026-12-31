// The big table: one sentence, sixteen steps, five apps. The star goes from app to app while you scroll, and at every stop you see what is really there now. You can answer Friday's two questions, and the rows after them change.
import { h, tile, sign, names } from "./dom.js";
import { icon, photo } from "./icons.js";
import { tones, themes, settings } from "./look.js";
import { City } from "./city.js";
import { tasks } from "./tasks.js";
const read = `<svg viewBox="0 0 18 11" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"><path d="m1 5.800 3.300 3.500L10.500 1.700M8 9.200 14.600 1.700"/></svg>`;
const lanes = ["browser", "calendar", "notes", "reminders", "whatsapp", "you"], clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = x => x * x * (3 - 2 * x), $ = s => document.querySelector(s);

/// What you answered. Everything that depends on it is asked for again.
const you = { flight: 0, send: true }, early = () => you.flight === 0, leaves = () => early() ? "9:40" : "14:15", lands = () => early() ? "13:20" : "17:55";
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], week = (...more) => h("div.t-week", {}, days.map((d, i) => h("span", { class: i > 1 ? "in" : null }, d, h("b", {}, i + 1))), ...more);
const event = (title, when) => h("div.t-event", {}, h("b", {}, title), h("small", {}, when)), todo = (title, when) => h("div.t-todo", {}, h("i"), h("span", {}, h("b", {}, title), h("small", {}, when)));
const message = () => `I'm in Paris from 3 to 7 March and land at ${lands()}. The plan is in my notes. Coming?`;
const pickers = (label, options, on, choose) => h("div.t-ask", { role: "group", "aria-label": label }, options.map((o, i) => h("button", { "aria-pressed": String(on() === i), onclick: () => choose(i) }, o)));

/// The sixteen rows: the proof, what is there now, and what a row takes along from an earlier one.
const rows = [
  { proof: () => "The page is open", there: () => h("div.t-address", {}, icon("lock"), h("span", {}, "flights.example"), icon("reload")) },
  { proof: () => "6 found", there: () => h("div.t-page", {}, [["9:40 – 13:20", "Blue Air", "€118", "blue"], ["14:15 – 17:55", "Blue Air", "€96", "blue"], ["6:15 – 9:55", "Northline", "€142", "red"]].map(([t, who, much, k]) => h("p", {}, h("i", { "data-k": k }), h("b", {}, t), h("span", {}, who), h("em", {}, much)))) },
  { proof: () => `You said ${leaves()}`, asks: true, there: again => h("div", {}, pickers("Which flight on 3 March?", ["9:40, €118", "14:15, €96"], () => you.flight, i => { you.flight = i; again([2, 6, 9, 13, 15]); }), h("small.t-hint", {}, "Pick the other one, and see what changes below")) },
  { proof: () => "3 found", there: () => h("div.t-stays", {}, [["Hôtel du Quai", "€128"], ["Maison Lune", "€114"], ["Le Petit Pont", "€97"]].map(([name, much], i) => h("figure", {}, h("i", { style: { "background-image": `url("assets/room-${i + 1}.webp")` } }), h("figcaption", {}, h("b", {}, name), h("small", {}, much))))) },
  { proof: () => "Nothing in the way", there: () => week() },
  { proof: () => "Wednesday to Sunday", there: () => week(h("div.t-long", {}, "Paris")) },
  { proof: () => `3 March, ${leaves()}`, takes: [[2, leaves]], there: () => event("Flight to Paris", `Wednesday, ${leaves()}`) },
  { proof: () => "7 March, 16:30", there: () => event("Flight home", "Sunday, 16:30") },
  { proof: () => "The title says Paris", there: () => h("div.t-note", {}, h("b", {}, "Paris, 3 to 7 March")) },
  { proof: () => "5 days in the note", takes: [[2, lands], [3, () => "Hôtel du Quai"]], there: () => h("div.t-note.long", {}, [["Wed", `Land at ${lands()}, walk by the river`], ["Thu", "The Louvre at 9, before the crowds"], ["Fri", "Montmartre, dinner with a view"], ["Sat", "Bikes along the canal"], ["Sun", "Market, then home at 16:30"]].map(([d, t]) => h("p", {}, h("em", {}, d), t)), h("p.stay", {}, "Stay: Hôtel du Quai, or Maison Lune")) },
  { proof: () => "20 February", there: () => todo("Check the passport", "20 February, 9:00") },
  { proof: () => "2 March", there: () => todo("Check in online", "2 March, 10:00") },
  { proof: () => "The title says Maya", there: () => h("div.t-who", {}, h("i", { style: { "background-image": photo("sea") } }), h("span", {}, h("b", {}, "Maya"), h("small", {}, "last seen today at 18:05"))) },
  { proof: () => "The box says exactly that", takes: [[2, lands]], there: () => h("div.t-box", {}, h("p", {}, message()), h("i", {}, icon("send"))) },
  { proof: () => you.send ? "You said yes" : "You said no", asks: true, no: () => !you.send, there: again => pickers("Send this to Maya?", ["Don't", "Send"], () => +you.send, i => { you.send = !!i; again([14, 15, 16]); }) },
  { proof: () => you.send ? "It is in the chat" : "Nothing was sent", no: () => !you.send, there: () => you.send ? h("div.t-bubble", {}, message(), h("small", {}, "9:14", h("i.ic", { html: read }))) : h("p.t-none", {}, "Without your yes, the message stays in the box.") },
];

export class Trip {
  constructor(page, act) {
    this.page = page; this.act = act; const task = tasks.find(t => t.id === "trip"), lines = task.lines(), box = this.box = $(".trip"); this.words = [];
    // What you say. The words light up one by one, as if you were saying them now.
    const said = box.querySelector("h2"), text = said.textContent.trim(); said.setAttribute("aria-label", text); said.replaceChildren(...text.split(" ").flatMap(w => { const s = h("span", { "aria-hidden": "true" }, w); this.words.push(s); return [s, " "]; }));
    this.lines = [...box.querySelectorAll(".saying > *")]; this.city = new City(box.querySelector(".paris canvas")); this.wrap = box.querySelector(".table"); this.dusk = box.querySelector(".dusk"); this.only = null;
    const heads = lanes.map((a, i) => h("button", { style: { "--a": i }, "aria-pressed": "false", "aria-label": `Only ${names[a]}`, onclick: () => this.show(a) }, tile(a), h("span", {}, names[a])));
    this.heads = heads; this.head = h("div.heads", { role: "row" }, h("span", { role: "columnheader" }, "Step"), h("div.lane", { role: "columnheader", "aria-label": "App" }, heads), h("span", { role: "columnheader" }, "What is there now"));
    this.rows = rows.map((r, i) => {
      const l = lines[i], a = lanes.indexOf(l.app), proof = h("small"), there = h("div.holds"), takes = h("span.takes");
      const el = h("div.leg", { role: "row", "data-app": l.app, "data-asks": r.asks }, h("div.step", { role: "cell" }, h("em", {}, i + 1), h("div", {}, h("b", {}, l.words), proof, takes)), h("div.lane", { role: "cell", "aria-label": names[l.app] }, h("i.node", { style: { "--a": a } }, tile(l.app))), h("div.finds", { role: "cell" }, there));
      return { ...r, el, a, node: el.querySelector(".node"), there_: there, proof_: proof, takes_: takes, find: el.querySelector(".finds") };
    });
    this.last = h("b"); this.end = h("div.end", {}, h("i.goal"), h("div", {}, this.last, h("p", {}, "It booked nothing and paid nothing. That part stays yours."), h("button.button.second", { type: "button", onclick: () => act.watchTrip() }, "Watch it in the apps")));
    const ns = "http://www.w3.org/2000/svg"; const layer = name => { const s = document.createElementNS(ns, "svg"); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", name); return s; }; this.svg = layer("path"); this.gone = layer("path gone"); this.flyer = h("div.flyer", { "aria-hidden": "true" }, sign("star")); this.glow = h("i.lamp");
    this.sheet = h("div.sheet", {}, h("div.pane", { "aria-hidden": "true" }, this.glow), h("div.rows", { role: "table", "aria-label": "Sixteen steps for a trip to Paris" }, this.head, this.rows.map(r => r.el)), this.end, this.svg, this.gone, this.flyer); this.wrap.append(this.sheet);
    this.at = -1; this.y = 0; this.speed = 0; this.lean = [0, 0]; for (let i = 0; i <= 16; i++) this.fill(i); if (page.calm) { box.classList.add("calm"); for (const r of this.rows) r.el.classList.add("on"); this.end.classList.add("on"); }
    new IntersectionObserver(all => { this.seen = all.at(-1).isIntersecting; }, { rootMargin: "20% 0px" }).observe(box); new ResizeObserver(() => this.measure()).observe(this.sheet); this.measure();
  }
  /// Puts into a row what is true now.
  fill(i) {
    if (i === 16) { this.last.textContent = you.send ? "Done. Paris is planned, and Maya knows." : "Paris is planned. Nothing was sent."; this.end.classList.toggle("no", !you.send); return; }
    const r = this.rows[i], again = list => { const focus = document.activeElement?.closest(".t-ask") ? [...document.activeElement.parentNode.children].indexOf(document.activeElement) : -1; for (const n of list) { this.fill(n); if (n !== i && n < 16) { const el = this.rows[n].there_; el.classList.remove("renewed"); el.offsetWidth; el.classList.add("renewed"); } } if (focus >= 0) r.there_.querySelectorAll(".t-ask button")[focus]?.focus({ preventScroll: true }); };
    r.proof_.replaceChildren(sign("star"), r.proof()); r.el.classList.toggle("no", !!r.no?.()); r.there_.replaceChildren(r.there(again)); r.takes_.replaceChildren(...(r.takes ?? []).map(([from, what]) => h("i.take", {}, tile(this.app(from)), what()))); r.takes_.hidden = !r.takes;
  }
  app(i) { return i === 2 ? "you" : this.rows[i]?.el.dataset.app ?? "browser"; }
  /// Draws Paris a few times before anyone sees it, sharp and soft, so that the first scroll does not stop.
  ready() { [0, .3, .6, 1].forEach((soft, i) => setTimeout(() => { if (!this.seen) this.city.draw({ day: 0, soft }); }, i * 120)); }
  /// One app only, to follow it through the table.
  show(app) { this.only = this.only === app ? null : app; this.heads.forEach((b, i) => b.setAttribute("aria-pressed", String(lanes[i] === this.only))); for (const r of this.rows) r.el.classList.toggle("off", !!this.only && r.el.dataset.app !== this.only); this.sheet.classList.toggle("only", !!this.only); }

  /// Where everything is. The way from stop to stop goes down in soft curves.
  measure() {
    const s = this.sheet, w = s.offsetWidth, tall = s.offsetHeight; if (!w) return; const spot = el => { let x = el.offsetWidth / 2, y = el.offsetHeight / 2; for (let e = el; e && e !== s; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; } return [x, y]; };
    const stops = this.rows.map(r => spot(r.node)), goal = spot(this.end.querySelector(".goal")), wide = innerWidth > 760, top = wide ? this.head.offsetHeight : 22, first = [stops[0][0], top]; this.drift = wide ? .035 : .010; this.stops = [...stops, goal]; this.tall = tall; this.node = this.rows[0].node.offsetWidth; const all = [first, ...stops, goal]; this.line = [];
    let d = `M${first}`; for (let i = 1; i < all.length; i++) { const [a, b] = all[i - 1], [x, y] = all[i], bend = (y - b) * .52; d += `C${a} ${b + bend} ${x} ${y - bend} ${x} ${y}`; for (let k = 0; k < 24; k++) { const t = k / 24, u = 1 - t, q = (p0, p1, p2, p3) => u ** 3 * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t ** 3 * p3; this.line.push([q(a, a, x, x), q(b, b + bend, y - bend, y)]); } } this.line.push(goal);
    // A faint rail for each app. It is lit from the moment the app is needed, because it stays open.
    const lane = this.rows[0].el.querySelector(".lane"), left = spot(lane)[0] - lane.offsetWidth / 2, x = i => left + (i + .5) * lane.offsetWidth / lanes.length, bottom = stops[15][1] + 46, rails = lanes.map((_, i) => `M${x(i)} ${top}V${bottom}`).join(""), used = lanes.slice(0, 5).map((_, i) => `M${x(i)} ${stops[this.rows.findIndex(r => r.a === i)][1]}V${bottom}`).join("");
    for (const s of [this.svg, this.gone]) { s.setAttribute("viewBox", `0 0 ${w} ${tall}`); s.style.height = tall + "px"; } this.svg.innerHTML = `<path class="rails" d="${rails}"/><path class="plan" d="${d}"/>`; this.gone.innerHTML = `<path class="used" d="${used}"/><path class="halo" d="${d}"/><path class="core" d="${d}"/>`; this.first = first[1]; if (this.at < 0) this.y = first[1]; this.key = "";
  }
  across(y) { const l = this.line; let a = 0, b = l.length - 1; while (b - a > 1) { const m = a + b >> 1; if (l[m][1] <= y) a = m; else b = m; } const [x0, y0] = l[a], [x1, y1] = l[b]; return y1 === y0 ? x1 : x0 + (x1 - x0) * clamp((y - y0) / (y1 - y0)); }

  /// Something that an earlier step found flies to the row that needs it.
  carry(i) {
    for (const [from, what] of this.rows[i].takes ?? []) { const a = this.rows[from].there_.getBoundingClientRect(), b = this.rows[i].there_.getBoundingClientRect(), o = this.wrap.getBoundingClientRect(); if (a.bottom < 40 || this.page.calm) continue; const el = h("i.carried", { "aria-hidden": "true" }, tile(this.app(from)), what()); this.wrap.append(el); const x0 = a.left + 40 - o.left, y0 = a.top + a.height / 2 - o.top, x1 = b.left + 30 - o.left, y1 = b.top + b.height / 2 - o.top, at = (t, up) => `translate(${x0 + (x1 - x0) * t + up}px, ${y0 + (y1 - y0) * t}px) translate(0, -50%)`;
      el.animate([{ transform: at(0, 0) + " scale(.9)", opacity: 0 }, { transform: at(.08, 26) + " scale(1)", opacity: 1, offset: .16 }, { transform: at(.55, 74) + " scale(1.04)", opacity: 1, offset: .56 }, { transform: at(.97, 8) + " scale(1)", opacity: 1, offset: .9 }, { transform: at(1, 0) + " scale(.92)", opacity: 0 }], { duration: 820, easing: "cubic-bezier(.5, 0, .2, 1)" }).finished.then(() => el.remove(), () => el.remove()); }
  }
  frame(step) {
    if (!this.seen || !this.line) return; const { page, box } = this, H = innerHeight, whole = box.getBoundingClientRect(), r = this.wrap.getBoundingClientRect(), calm = page.calm;
    const soft = 1 - Math.exp(-step * 5); for (const i of [0, 1]) this.lean[i] += ((calm ? 0 : page.aim[i]) - this.lean[i]) * soft;
    const dark = clamp((H - whole.top) / (H * .42)); if (dark !== this.dark) this.dusk.style.opacity = this.dark = dark;
    // The words, then the sheet: it lies flat and far away, and stands up as it comes.
    const saying = clamp((H * .78 - whole.top) / (H * .62)), n = calm ? this.words.length : Math.round(saying * this.words.length); if (n !== this.told) { this.told = n; this.words.forEach((w, i) => w.classList.toggle("told", i < n)); }
    if (whole.top < 0 && r.top > -200 && !calm) for (const l of this.lines) { const y = whole.top + l.offsetTop + l.offsetHeight * .4, o = clamp((y - 56) / 90).toFixed(2); if (l.o !== o) l.style.opacity = l.o = o; }
    const come = calm ? 1 : smooth(clamp((H * 1.02 - r.top) / (H * .66))), lie = 1 - come; if (lie !== this.lie) { this.lie = lie; this.sheet.style.transform = lie ? `translate3d(0, ${(lie * 40).toFixed(2)}px, ${(-lie * 260).toFixed(1)}px) rotateX(${(lie * 48).toFixed(3)}deg)` : ""; }
    if ((r.top < -8) !== this.stuck) { this.stuck = r.top < -8; this.sheet.classList.toggle("stuck", this.stuck); }
    // The star goes to the last stop that you have scrolled to.
    const line = H * .64 - r.top; let to = -1; while (to < 16 && this.stops[to + 1][1] <= line) to++; const want = to < 0 ? this.first : this.stops[to][1];
    // After a big jump, it only flies the last bit.
    if (calm) this.y = this.tall; else if (this.y !== want) { if (Math.abs(this.y - want) > H) { this.y = want + Math.sign(this.y - want) * H; this.speed = 0; } const o = 9.5, d = this.y - want, e = Math.exp(-o * step), v = (this.speed + o * d) * step; this.speed = (this.speed - o * v) * e; this.y = want + (d + v) * e; if (Math.abs(this.y - want) < .15 && Math.abs(this.speed) < 2) { this.y = want; this.speed = 0; } }
    let at = -1; while (at < 16 && this.stops[at + 1][1] <= this.y + 5) at++;
    if (at !== this.at && !calm) { const down = at > this.at; if (down && at - this.at < 3 && at < 16) this.carry(at); this.at = at; this.rows.forEach((row, i) => { row.el.classList.toggle("on", i <= at); row.el.classList.toggle("here", i === at); }); this.end.classList.toggle("on", at === 16); this.sheet.dataset.mood = at === 16 ? "done" : at >= 0 && this.rows[at].asks ? "asks" : "work"; }
    const x = this.across(this.y), key = [this.y.toFixed(1), x.toFixed(1), settings.theme, at].join(); if (key !== this.key && !calm) { this.key = key; const fast = clamp(Math.abs(this.speed) / 700), rest = at === 16 || to < 0 ? 0 : 1 - fast, side = this.node * .5 * rest, big = at === 16 ? 2.1 : 1 - .30 * rest; this.gone.style.clipPath = `inset(0 0 ${Math.max(0, this.tall - this.y).toFixed(1)}px 0)`; this.flyer.style.transform = `translate3d(${(x + side).toFixed(2)}px, ${(this.y - side).toFixed(2)}px, 0) scale(${(big * (1 + fast * .35)).toFixed(3)}, ${(big * (1 + fast * .9)).toFixed(3)})`; this.flyer.style.opacity = to < 0 && this.y - this.first < 2 ? 0 : 1; this.glow.style.transform = `translate3d(${x.toFixed(1)}px, ${this.y.toFixed(1)}px, 0)`; }
    // What was found lies above the glass, so it moves a little more than the glass does.
    if (!calm) for (let i = 0; i < 16; i++) { const y = r.top + this.stops[i][1]; if (y < -200 || y > H + 200) continue; const dx = Math.round(-this.lean[0] * 9 * 2) / 2, dy = Math.round((-this.lean[1] * 5 + (y - H * .5) * this.drift) * 2) / 2, k = dx + "," + dy; if (this.rows[i].k !== k) { this.rows[i].k = k; this.rows[i].find.style.transform = `translate3d(${dx}px, ${dy}px, 0)`; } }
    const done = clamp((this.y - this.first) / (this.stops[16][1] - this.first)), away = clamp((whole.bottom - H * .55) / (H * .5)), gone = clamp(-whole.top / Math.max(1, whole.height - H)); this.city.draw({ day: calm ? .12 : done, soft: calm ? .75 : .24 + .76 * Math.min(come, away * .8 + .2), lean: this.lean, far: gone });
  }
}
