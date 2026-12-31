// Every step of the first task, on the whole page. The table stays at the left, and a line of light goes down through it, from app to app. At the right is what is really there after each step: nothing in a box, all of it over Paris, and it goes up as you scroll. You can answer Friday's three questions, and what comes after them changes.
import { h, tile, sign, names } from "./dom.js";
import { icon, photo } from "./icons.js";
import { City } from "./city.js";
import { starPath } from "./sky.js";
import { acts, words } from "./acts.js";
import { question } from "./ios.js";
const act = acts[0], count = act.steps.length, lanes = [...new Set(act.steps.map(s => s.app))], clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = x => x * x * (3 - 2 * x), $ = s => document.querySelector(s);
const said = { flight: "9:40", hotel: "Hôtel du Quai", maya: true }, w = { said }, early = () => said.flight === "9:40", lands = () => early() ? "13:20" : "17:55";

/// Words that depend on what you answered. After an answer all of them are asked for again.
const live = [], say = (what, f, more = {}) => { const e = h(what, more), put = () => { const t = f(); if (e.textContent !== t) e.textContent = t; }; live.push(put); put(); return e; };
/// Something that hangs in the air. `z`: how near it is, and so how much faster than the page it moves. `n`: the step that lights it up.
const free = (what, z, n, ...inside) => h(what, { "data-z": z, "data-n": n }, ...inside), lit = (what, n, ...inside) => h(what, { "data-n": n }, ...inside);
const asks = (n, key) => { const card = h("div.asks2.free", { role: "group" }), s = act.steps[n], values = s.ask.options ? s.ask.options.map(o => o[0]) : [true, false], mark = () => [...card.querySelectorAll("button")].forEach((b, i) => { const on = values[i] === said[key]; b.setAttribute("aria-pressed", String(on)); b.classList.toggle("yes", on); }), make = () => { question(card, s.ask, w, v => { said[key] = v; for (const f of live) f(); table.now(); }); mark(); }; make(); live.push(() => { const p = card.querySelector("p"); if (p && typeof s.ask.text === "function") p.textContent = s.ask.text(w); mark(); }); return card; };
const svg = (what, html) => h(what, { "aria-hidden": "true", html }), stars = list => list.map(([x, y, r = 5]) => `<path class="st" transform="translate(${x - r} ${y - r}) scale(${r / 17})" d="${starPath}"/>`).join("");

const flights = [["6:15", "9:55", "Northline", 142], ["9:40", "13:20", "Blue Air", 118], ["14:15", "17:55", "Blue Air", 96], ["20:45", "0:25", "Vela", 88]];
const louvre = [[60, 330], [360, 40], [660, 330], [160, 233], [260, 137], [460, 137], [560, 233], [260, 330], [460, 330], [360, 233]], glassy = `M60 330 360 40 660 330ZM160 233 260 330 460 137M560 233 460 330 260 137M260 330 360 233 460 330M160 233h400M260 137h200`;

/// The parts at the right: which steps they show, how tall they are, and what is in them. `move` gets the exact place in the list, for what goes along with your finger.
const parts = [
  { n: 4, tall: 150, make: () => {
    const rows = flights.map(([a, b, who, much]) => h("p", { "data-fits": who === "Blue Air" ? "" : null }, h("b", {}, a), h("i"), h("b", {}, b), h("span", {}, who), h("em", {}, "€" + much))), board = free("div.board", .02, 1, rows); live.push(() => rows.forEach((r, i) => r.classList.toggle("mine", flights[i][0] === said.flight)));
    const arc = svg("div.arc", `<svg viewBox="0 0 700 210" fill="none"><path class="faint" d="M20 190Q350-60 680 190" pathLength="1"/><path class="line" d="M20 190Q350-60 680 190" pathLength="1"/>${stars([[20, 190, 9], [680, 190, 9]])}</svg>`), plane = h("i.plane", { html: icon("plane").innerHTML }); arc.append(plane); const line = arc.querySelector(".line");
    return { el: [free("h3", .05, 0, "Four flights. Two fit your day."), board, h("div.pair", {}, h("span", { "data-z": .16 }, asks(2, "flight"))), h("div.fly", { "data-z": .10, "data-n": 3 }, arc, h("div.times2", {}, say("b", () => said.flight), say("b", lands)), h("p.sub", {}, "Picked for you, and not booked."))],
      move: p => { const t = smooth(clamp((p - 2.2) / 1.3)), x = 20 + 660 * t, y = 190 * (1 - t) ** 2 + 2 * -60 * t * (1 - t) + 190 * t * t, turn = Math.atan2(2 * (1 - t) * -250 + 2 * t * 250, 660) * 57.3; line.style.strokeDashoffset = 1 - t; plane.style.left = x / 7 + "%"; plane.style.top = y / 2.1 + "%"; plane.style.rotate = turn + 45 + "deg"; } };
  } },
  { n: 3, tall: 172, make: () => {
    const stays = [["Hôtel du Quai", "8.9", 128, .04], ["Maison Lune", "8.6", 114, .20], ["Le Petit Pont", "8.2", 97, .10]].map(([name, mark, much, z], i) => { const e = h("figure.stay.s" + (i + 1), { "data-z": z, "data-n": 4 }, h("img", { src: `assets/room-${i + 1}.webp`, alt: "", width: 900, height: 608, loading: "lazy", decoding: "async" }), h("figcaption", {}, h("b", {}, name), h("span", {}, `${mark}, €${much} a night`))); live.push(() => e.classList.toggle("mine", name === said.hotel)); return e; });
    return { el: [free("h3", .05, 4, "Three rooms by the Seine."), h("div.stays2", {}, stays), h("div.over2", { "data-z": .16 }, asks(5, "hotel")), free("p.sub", .08, 6, say("b", () => said.hotel), " is on your list.")] };
  } },
  { n: 4, tall: 88, make: () => {
    const day = (d, n, ...more) => h("div", {}, h("small", {}, d), h("b", {}, n), more), at = (n, time, what) => lit("p", n, typeof time === "function" ? say("b", time) : h("b", {}, time), what);
    return { el: [free("h3", .05, 7, "The week is free. Now it is taken."), free("div.week2", .08, 7, h("i.france", { "data-n": 8 }, h("span", {}, "France")), day("Wed", 3, at(9, () => said.flight, "To Paris")), day("Thu", 4, at(7, "17:00", "Call")), day("Fri", 5), day("Sat", 6), day("Sun", 7, at(10, "16:30", "Home")))] };
  } },
  { n: 4, tall: 134, make: () => {
    const art = svg("div.louvre", `<svg viewBox="0 0 720 370" fill="none"><path class="faint" d="${glassy}"/><path class="line" d="${glassy}" pathLength="1"/>${stars(louvre.map(([x, y], i) => [x, y, i === 1 ? 15 : 7]))}</svg>`), line = art.querySelector(".line"), stops = [0, .22, .41, .63, .82, 1], train = h("i.train");
    const rail = h("div.rail2", {}, h("i.way2"), h("i.gone2"), stops.map(s => h("i.stop", { style: { left: s * 100 + "%" } })), train, h("div.ends", {}, h("span", {}, h("b", {}, "9:12"), "Paris"), h("span", {}, h("b", {}, "9:52"), "Versailles")));
    return { el: [h("div", { "data-z": .14, "data-n": 11 }, art), free("h3", .04, 11, "The Louvre, Thursday at 9."), lit("p.sub", 12, "Open until 18:00. It is in your calendar."), h("div.ride", { "data-z": .10, "data-n": 13 }, rail), free("h3", .04, 13, "Versailles, Friday by train."), lit("p.sub", 14, "40 minutes with the RER C. That is in your calendar too.")],
      move: p => { line.style.strokeDashoffset = 1 - smooth(clamp((p - 10.2) / 1.5)); const t = smooth(clamp((p - 12.7) / 1.6)); train.style.left = t * 100 + "%"; rail.style.setProperty("--gone", t); } };
  } },
  { n: 3, tall: 96, make: () => {
    const lines = [["Wed", () => `Land at ${lands()}, walk by the river`], ["Thu", () => "The Louvre at 9"], ["Fri", () => "Versailles by train"], ["Sat", () => "Bikes, then dinner"], ["Sun", () => "Market, home at 16:30"]].map(([d, f]) => h("p", {}, h("em", {}, d), say("span", f), sign("check")));
    return { el: [free("h3.serif", .05, 15, "France, 3 to 7 March"), free("div.paper", .10, 17, lines)], move: p => lines.forEach((e, i) => { const on = p > 15.25 + i * .17, read = p > 16.7 + i * .12; if (e.on !== on) e.classList.toggle("on", e.on = on); if (e.read !== read) e.classList.toggle("read", e.read = read); }) };
  } },
  { n: 2, tall: 62, make: () => ({ el: [free("h3", .05, 18, "It thinks of the days before."), h("div.ticks2", { "data-z": .12 }, todo(18, "Check the passport", "20 February"), todo(19, "Check in online", "2 March"))] }) },
  { n: 2, tall: 140, make: () => ({ el: [h("div.city2", { "data-z": .05, "data-n": 20 }, svg("div", paris)), free("h3", .12, 20, "Paris, saved on your iPhone."), lit("p.sub", 20, "The map works without a connection."), h("div.ring3", { "data-z": .16, "data-n": 21 }, say("b", () => early() ? "6:15" : "9:30"), h("i.switch"), h("p.sub", {}, "3 March, flight to Paris"))] }) },
  { n: 2, tall: 84, make: () => ({ el: [free("h3", .05, 22, "Rain on Friday."), free("div.sky3", .12, 22, [["Wed", "sun", 12], ["Thu", "sun", 13], ["Fri", "rain", 9], ["Sat", "sun", 11], ["Sun", "sun", 12]].map(([d, s, t]) => h("span", { "data-kind": s }, h("small", {}, d), svg("i.wea", s === "sun" ? sun : rain), h("b", {}, t + "°")))), h("div.ticks2", { "data-z": .16 }, todo(23, "Pack an umbrella", "2 March"))] }) },
  { n: 4, tall: 158, make: () => {
    const text = () => `Paris, 3 to 7 March! I land at ${lands()}. Coming?`, shown = h("span"), rest = h("span.rest"), box = h("div.bubble", { "data-z": .06 }, shown, rest), sent = h("div.bubble.sent", { "data-z": .10 }, say("span", text), h("small", {}, "9:14", h("i.ic", { html: ticks }))), after = say("p.sub", () => said.maya ? "It went out once, after your yes." : "Nothing went out. The message waits in the box.", { "data-n": 27, "data-z": .06 }); let last = 0; const put = n => { last = n; const t = text(), k = Math.round(t.length * n); shown.textContent = t.slice(0, k); rest.textContent = t.slice(k); }; put(0); live.push(() => put(last), () => sent.classList.toggle("held", !said.maya));
    return { el: [h("div.maya", { "data-z": .04, "data-n": 24 }, h("i", { style: { "background-image": photo("sea", 240) } }), h("h3", {}, "Maya")), box, h("div.pair", {}, h("span", { "data-z": .18 }, asks(26, "maya"))), sent, after], move: p => { const n = Math.round(clamp((p - 24.3) / 1) * 100) / 100; if (n !== last) put(n); const on = p >= 26.9; if (sent.on !== on) sent.classList.toggle("on", sent.on = on); } };
  } },
];
const todo = (n, what, when) => lit("p", n, h("i.ring4", {}, sign("check")), h("span", {}, h("b", {}, what), h("small", {}, when)));
/// The sun and a rain cloud, soft and round, as light would draw them.
const sun = `<svg viewBox="0 0 100 100"><defs><radialGradient id="su1" cx=".4" cy=".34" r=".75"><stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#ffd25c"/><stop offset="1" stop-color="#ff9d2e"/></radialGradient><radialGradient id="su2"><stop offset=".45" stop-color="#ffc860" stop-opacity=".55"/><stop offset="1" stop-color="#ffb040" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="50" r="50" fill="url(#su2)"/><circle cx="50" cy="50" r="27" fill="url(#su1)"/></svg>`;
const rain = `<svg viewBox="0 0 100 100"><defs><linearGradient id="ra1" x2="0" y2="1"><stop offset="0" stop-color="#fbfdff"/><stop offset="1" stop-color="#93a8c8"/></linearGradient><linearGradient id="ra2" x2="0" y2="1"><stop offset="0" stop-color="#b9cbe6"/><stop offset="1" stop-color="#6f86ac"/></linearGradient></defs><path d="M38 22a19 19 0 0 1 35 8 14 14 0 0 1 3 27H40Z" fill="url(#ra2)"/><path d="M28 64a16 16 0 0 1-1-32 21 21 0 0 1 39-3 17.500 17.500 0 0 1 2 35Z" fill="url(#ra1)"/><g stroke="#69b6ff" stroke-width="4" stroke-linecap="round"><path d="m32 73-4 11M46 73l-6 16M60 73l-4 11M72 71l-5 14"/></g></svg>`;
const ticks = `<svg viewBox="0 0 18 11" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"><path d="m1 5.800 3.300 3.500L10.500 1.700M8 9.200 14.600 1.700"/></svg>`;
/// Paris from above, as lines of light: the river, the ring of streets around the arch, and the long avenues.
const paris = (() => {
  const c = [250, 190], ways = []; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + .18, r = 120 + (i * 53 % 90); ways.push(`M${c[0] + 16 * Math.cos(a)} ${c[1] + 16 * Math.sin(a)}L${c[0] + r * Math.cos(a)} ${c[1] + r * Math.sin(a)}`); }
  const far = []; for (let i = 0; i < 15; i++) far.push(`M${-40 + i * 66} -20L${60 + i * 62 + (i * 37 % 60)} 620`); for (let i = 0; i < 11; i++) far.push(`M-20 ${20 + i * 58}L860 ${-60 + i * 62 + (i * 29 % 50)}`);
  return `<svg viewBox="0 0 820 600" fill="none"><g class="small3">${far.map(d => `<path d="${d}"/>`).join("")}</g><g class="big3">${ways.map(d => `<path d="${d}"/>`).join("")}<circle cx="250" cy="190" r="16"/><circle cx="250" cy="190" r="86"/><path d="M262 200 560 330 800 372M300 40 420 330 470 600"/></g><path class="seine" d="M-20 470C90 520 150 420 250 392S420 300 520 372s170 90 320 60"/>${stars([[250, 190, 12], [196, 404, 12], [470, 338, 12], [640, 180, 9], [560, 480, 9]])}<g class="names3"><text x="276" y="182">Arc de Triomphe</text><text x="150" y="434">Tour Eiffel</text><text x="488" y="330">Louvre</text><text x="654" y="184">Montmartre</text><text x="576" y="486">Quartier Latin</text></g></svg>`;
})();

let table = null;
export class Steps {
  constructor(goes) {
    table = this; const box = this.box = $(".steps"); this.city = new City(box.querySelector(".paris canvas")); this.at = -2; this.lean = [0, 0];
    this.rows = act.steps.map((s, i) => { const what = h("b"), see = h("small"), el = h("li", { "data-app": s.app, style: { "--a": lanes.indexOf(s.app) } }, h("button", { onclick: () => goes(this.top + this.ats[i] - innerHeight * .56) }, h("em", {}, i + 1), what, h("i.node", { title: names[s.app] ?? "You" }, tile(s.app)), see)); return { el, what, see, step: s }; });
    this.gone = h("i.gone3"); this.star = svg("i.flyer3", `<svg viewBox="0 0 34 34"><path d="${starPath}"/></svg>`); this.list = h("ol", {}, h("i.path3", { "aria-hidden": "true" }), this.gone, this.rows.map(r => r.el), this.star); this.view = h("div.in3", {}, this.list); box.querySelector(".list3").append(this.view); this.tally = box.querySelector(".tally b");
    const flow = box.querySelector(".flow"); let n = 0; this.parts = parts.map(p => { const made = p.make(), el = h("div.part", { style: { "--tall": p.tall } }, made.el); flow.append(el); const one = { el, from: n, n: p.n, move: made.move }; n += p.n; return one; }); flow.append(h("div.part.last", {}, h("h3", { "data-z": .05 }, "28 steps. Each one checked."), h("p.sub", { "data-z": .05 }, "It booked nothing and paid nothing. And it asked you before it sent anything."), h("p.truth2", {}, act.truth)));
    this.free = [...box.querySelectorAll("[data-z]")].map(el => ({ el, z: +el.dataset.z })); this.lit = [...box.querySelectorAll(".flow [data-n]")].map(el => ({ el, n: +el.dataset.n })); for (const f of live) f(); this.now();
  }
  /// Where everything is, without the moves.
  resize(calm) {
    this.calm = calm; const y = scrollY, box = this.box.getBoundingClientRect(); this.top = box.top + y; this.tall = box.height; for (const f of this.free) f.el.style.transform = ""; const from = box.top; this.ats = []; for (const p of this.parts) { const r = p.el.getBoundingClientRect(); p.top = r.top - from; p.tall = r.height; for (let j = 0; j < p.n; j++) this.ats.push(p.top + r.height * (.10 + .80 * (j + .5) / p.n)); } for (const f of this.free) { const r = f.el.getBoundingClientRect(); f.y = r.top - from; f.h = r.height; }
    const first = this.rows[0].el, R = this.R = first.offsetHeight, nodes = this.rows.map((r, i) => { const n = r.el.querySelector(".node"); return [n.offsetLeft + n.offsetWidth / 2, (i + .5) * R]; }); this.nodes = nodes; this.whole = R * count; this.room = this.view.clientHeight; const d = nodes.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [a, b] = nodes[i - 1], t = (y - b) / 3; return `C${a} ${b + t} ${x} ${y - t} ${x} ${y}`; }).join(""), wide = this.list.clientWidth, line = `<svg width="${wide}" height="${this.whole}" fill="none"><path d="${d}"/></svg>`; this.list.querySelector(".path3").innerHTML = line; this.gone.innerHTML = line; this.at = -2; this.key = "";
  }
  /// The words of the table, after an answer too.
  now() { const no = said.maya === false; this.rows.forEach((r, i) => { const s = r.step, last = i === count - 1; r.what.textContent = last && no ? "Send nothing" : words(s.words, w); r.see.textContent = s.ask ? s.see(said[["flight", "hotel", "maya"][[2, 5, 26].indexOf(i)]]) : last && no ? "You said no" : words(s.see, w); r.el.classList.toggle("not", last && no); }); }
  /// Where in the list you are: 3.5 is half way from the fourth step to the fifth.
  place(line) { const { ats } = this; if (line < ats[0]) return Math.max(-1, (line - ats[0]) / (innerHeight * .3)); for (let i = 1; i < count; i++) if (line < ats[i]) return i - 1 + (line - ats[i - 1]) / (ats[i] - ats[i - 1]); return count - 1; }
  frame(step, lean) {
    const H = innerHeight, top = this.top - scrollY; if (top > H || top + this.tall < -40) return; const p = this.place(H * .58 - top), at = Math.floor(p + .001), key = [p.toFixed(4), top.toFixed(1), lean.map(v => v.toFixed(3))].join(); if (key === this.key) return; this.key = key;
    if (at !== this.at) { this.at = at; this.rows.forEach((r, i) => { const s = i < at ? "done" : i === at ? "now" : "wait"; if (r.s !== s) r.el.dataset.s = r.s = s; }); for (const l of this.lit) { const on = l.n <= at; if (on !== l.on) l.el.classList.toggle("on", l.on = on); } this.tally.textContent = at + 1; }
    // The line, the star on it, and the list, when it is longer than the page.
    const q = clamp(p, 0, count - 1), i = Math.min(count - 2, q | 0), t = q - i, [a, b] = this.nodes[i], [c, d] = this.nodes[i + 1], x = a + (c - a) * smooth(t), y = b + (d - b) * t, pad = 18, up = Math.max(0, this.whole + pad * 2 - this.room) * (y / this.whole) - pad; this.list.style.transform = `translate3d(0, ${-up.toFixed(2)}px, 0)`; this.gone.style.clipPath = `inset(0 0 ${(this.whole - (p < 0 ? 0 : y)).toFixed(1)}px 0)`; this.star.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${(.72 + .28 * Math.sin(Math.PI * t)).toFixed(3)})`; this.star.style.opacity = clamp(p + 1);
    for (const f of this.free) { const from = f.y + top, mid = from + f.h / 2 - H / 2; if (Math.abs(mid) > H * 1.3 + f.h / 2) continue; if (!f.seen && from < H * .94) { f.seen = true; f.el.classList.add("seen"); } if (!this.calm) f.el.style.transform = `translate3d(${(lean[0] * f.z * -46).toFixed(2)}px, ${(mid * f.z + lean[1] * f.z * -30).toFixed(2)}px, 0)`; }
    for (const m of this.parts) if (m.move && m.top + top < H * 1.2 && m.top + m.tall + top > -H * .2) m.move(p);
    const gone = clamp(-top / Math.max(1, this.tall - H)); const day = gone < .6 ? .2 * gone / .6 : gone < .8 ? .2 + .5 * smooth((gone - .6) / .2) : .7 + .3 * (gone - .8) / .2; this.city.draw({ day: this.calm ? .1 : day, soft: this.calm ? .8 : .5 + .5 * Math.sin(gone * Math.PI), lean: this.calm ? [0, 0] : lean, far: gone });
  }
}
