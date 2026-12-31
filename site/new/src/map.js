// The way of one request through Friday, as a map: six places, the ways between them, and one light that runs along. It draws any moment you ask it for, so the page can drive it with the scroll bar, and a running task can drive it with its own steps. The way is that of docs/how-it-works.md.
import { h, sign } from "./dom.js";
import { chat } from "./cards.js";
import { themes, tones, settings, css } from "./look.js";
import { clamp, lerp, smooth } from "./plan.js";
export const part = (t, a, b) => smooth(clamp((t - a) / (b - a)));
export const LAST = 8, places = ["ears", "memory", "claude", "permit", "hands", "ask"];
/// Where everything is, in its own units. A place: the middle, how wide, how high. `out` is the edge of your Mac: what lies behind it is somewhere else.
export const maps = {
  wide: {
    at: { ears: [0, 0, 560, 336], memory: [820, 0, 560, 470], claude: [1330, -800, 640, 580], permit: [1800, 0, 540, 452], hands: [2600, 0, 790, 480], ask: [2020, 690, 560, 322] }, box: [-300, -1110, 3010, 880], name: 58,
    ways: { in: [[-900, 0], [-280, 0]], heard: [[280, 0], [540, 0]], no: [[820, -235], [820, -800], [1010, -800]], yes: [[1100, 0], [1530, 0]], plan: [[1650, -800], [1800, -800], [1800, -226]], go: [[2070, 0], [2205, 0]], ask: [[2600, 240], [2600, 690], [2300, 690]], keep: [[1740, 690], [820, 690], [820, 235]] },
    out: [[600, -2200], [600, -430], [4600, -430]], tags: { no: [820, -288, 1], yes: [1316, 0, 0], sends: [820, -590, -1], plan: [1800, -590, 1], keep: [1280, 690, 0] },
  },
  tall: {
    at: { ears: [0, 0, 560, 336], memory: [0, 543, 560, 470], claude: [800, 900, 560, 520], permit: [0, 1254, 540, 452], hands: [0, 1880, 560, 520], ask: [0, 2441, 560, 322] }, box: [-460, -190, 1110, 2620], name: 112,
    ways: { in: [[0, -760], [0, -168]], heard: [[0, 168], [0, 308]], no: [[280, 543], [800, 543], [800, 640]], yes: [[0, 778], [0, 1028]], plan: [[800, 1160], [800, 1254], [270, 1254]], go: [[0, 1480], [0, 1620]], ask: [[0, 2140], [0, 2280]], keep: [[-280, 2441], [-410, 2441], [-410, 543], [-280, 543]] },
    out: [[410, -150], [410, 6000]], tags: { no: [780, 408, 0], yes: [0, 903, 0], sends: [540, 543, 0], plan: [540, 1254, 0], keep: [-410, 1560, -1] },
  },
  low: {
    at: { ears: [0, 0, 560, 336], memory: [760, 0, 620, 370], claude: [1220, -580, 760, 370], permit: [1680, 0, 620, 370], hands: [2535, 0, 790, 370], ask: [3360, 0, 560, 322] }, box: [-300, -790, 3660, 360], name: 98,
    ways: { in: [[-900, 0], [-280, 0]], heard: [[280, 0], [450, 0]], no: [[760, -185], [760, -580], [840, -580]], yes: [[1070, 0], [1370, 0]], plan: [[1600, -580], [1680, -580], [1680, -185]], go: [[1990, 0], [2140, 0]], ask: [[2930, 0], [3080, 0]], keep: [[3360, 161], [3360, 320], [760, 320], [760, 185]] },
    out: [[680, -2200], [680, -290], [6000, -290]], tags: { no: [840, -300, 1], yes: [1220, 0, 0], keep: [2060, 320, 0] },
  },
};
/// When the light is on which way. The second time it leaves two of them out.
const first = { in: [.52, .92], heard: [1.42, 1.88], no: [2.42, 2.90], plan: [3.42, 3.90], go: [4.42, 4.86], ask: [5.42, 5.88], keep: [6.42, 7.04] }, again = { in: [7.26, 7.38], heard: [7.42, 7.50], yes: [7.58, 7.72], go: [7.80, 7.88], ask: [7.96, 8.06] };
const visits = { ears: [.90, 1.46, 7.36, 7.44], memory: [1.86, 2.46, 7.48, 7.60], claude: [2.88, 3.46], permit: [3.88, 4.46, 7.70, 7.82], hands: [4.84, 5.46, 7.86, 7.98], ask: [5.86, 6.46, 8.04, 9] };
/// A line with round bends, as many short pieces, and how long it is up to each of them.
function bent(points, r = 64) {
  const all = [points[0]]; for (let i = 1; i < points.length - 1; i++) { const [a, b, c] = [points[i - 1], points[i], points[i + 1]], one = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.min(r, d / 2) / d; return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]; }, p = one(b, a), q = one(b, c); for (let n = 0; n <= 10; n++) { const t = n / 10, u = 1 - t; all.push([u * u * p[0] + 2 * u * t * b[0] + t * t * q[0], u * u * p[1] + 2 * u * t * b[1] + t * t * q[1]]); } } all.push(points.at(-1));
  let sum = 0; const long = all.map((p, i) => sum += i ? Math.hypot(p[0] - all[i - 1][0], p[1] - all[i - 1][1]) : 0); return { all, long, sum };
}
function spot(way, s) { const d = clamp(s) * way.sum; let i = 1; while (i < way.long.length - 1 && way.long[i] < d) i++; const t = (d - way.long[i - 1]) / (way.long[i] - way.long[i - 1] || 1), a = way.all[i - 1], b = way.all[i]; return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), i]; }

// MARK: What is in each place
export const top = (icon, text, where) => h("header", {}, sign(icon), h("b", {}, text), h("em", {}, where));
const SAID = "Tell Maya I'll be there at five", WORDS = "I'll be there at five", words = text => text.split(" ").map((w, i) => h("span", {}, (i ? " " : "") + w)), blank = t => h("u", {}, t);
export const place = (id, name, icon, ...inside) => { const body = h("div.in1", {}, inside), title = h("div.name1", {}, h("i", {}, sign(icon)), h("b", {}, name), h("small")), card = h("div.card1", {}, h("i.lit1"), body, title); return { id, el: h("div.place1." + id + "1", {}, card), card, body, title, note: title.lastChild }; };
const plan = [`open "WhatsApp"`, `see field "Search"`, `press row "Maya"`, `see title "Maya"`, `type field "Message" "${WORDS}"`, `see field "Message" = "${WORDS}"`, `press button "Send"`, `see field "Message" = ""`, `see text "${WORDS}"`, `done "Sent to Maya."`];
const steps = [["Open WhatsApp", "It is in front"], ["Find Maya", "The title says Maya"], ["Write the message", "The box says exactly that"]];

export class Map1 {
  /// `story`: what another map wants to put into the places.
  constructor(story) {
    this.story = story; this.canvas = h("canvas.ways1"); this.c = this.canvas.getContext("2d"); this.star = h("i.star1", {}, sign("star")); this.time = 0; this.maps = maps; this.bars = Array.from({ length: 46 }, () => h("i")); this.places = this.build();
    this.tags = { no: h("span.tag1", {}, h("b", {}, "No"), h("em", {}, " ask an AI, once")), yes: h("span.tag1", {}, h("b", {}, "Yes"), h("em", {}, " no AI")), sends: h("span.tag1.dim1", {}, "your words, button names"), plan: h("span.tag1.dim1", {}, this.planned ?? "the plan, 10 lines"), keep: h("span.tag1.dim1", {}, "saved", h("em", {}, ", with blanks")) }; this.sides = [h("span.side1", {}, "Outside your Mac"), h("span.side1", {}, "On your Mac")];
    for (const [k, el] of Object.entries(this.tags)) el.dataset.way = k; this.el = h("div.map1", { "aria-hidden": "true" }, this.canvas, this.sides, this.star, Object.values(this.tags), Object.values(this.places).map(p => p.el));
  }
  /// What is in the six places: here the sentence of docs/how-it-works.md.
  build() {
    this.heard = words(`“${SAID}”`);
    this.saved = [["Make a note: ", blank("what")], ["Find ", blank("what"), " in my notes"], ["Open ", blank("who"), "'s chat"], ["Tell ", blank("who"), " ", blank("what")]].map(t => h("p", {}, h("i.mark1", {}, sign("cross"), sign("check")), h("span", {}, t))); this.verdict = h("div.verdict1"); this.asked = h("q", {}, SAID);
    this.sent = [h("p.gets1", {}, h("small", {}, "It gets your words"), h("q", {}, SAID)), h("p.gets1", {}, h("small", {}, "and the names of buttons and boxes"), ["Search", "Message", "Send"].map(t => h("span", {}, t)))]; this.lines = plan.map(t => h("p", {}, t)); this.count = h("small", {}, "It writes the plan, once");
    this.rules = [["App", "WhatsApp"], ["Person", "Maya"], ["May", "open, press, type"], ["Send", "only after your yes", "yours"], ["Anything else", "refused", "never"]].map(([a, b, kind]) => h("p" + (kind ? "." + kind + "1" : ""), {}, h("span", {}, a), h("b", {}, b), h("i.mark1", {}, sign(kind === "never" ? "cross" : kind === "yours" ? "hand" : "check"))));
    this.chat = chat("Maya", [["in", "Dinner at mine today?", "16:02"], ["in", "When will you be here?", "16:04"]]); this.steps = steps.map(([a, b]) => h("li", {}, h("i.mark1", {}, sign("check")), h("b", {}, a), h("small", {}, b))); this.yes = h("i.yes1", {}, "Send"); this.foot = h("div.foot1", {}, h("i", {}, "Don't"), this.yes); this.done = h("p.done1", {}, sign("check"), "Sent, once.");
    return { ears: place("ears", "Hear", "mic", top("mic", "Ears", "on your Mac"), h("div.wave1", {}, this.bars), h("p.heard1", {}, this.heard)), memory: place("memory", "Done before?", "clock", top("clock", "Memory", "on your Mac"), h("p.new1", {}, this.asked), h("div.saved1", {}, h("small", {}, "What it has learned"), this.saved), this.verdict), claude: place("claude", "Claude plans", "brain", top("brain", "Claude", "or another AI you pick"), h("div.sent1", {}, this.sent), h("div.plan1", {}, this.count, this.lines)), permit: place("permit", "Allowed?", "lock", top("lock", "Permit", "made from your words"), h("div.rules1", {}, this.rules)), hands: place("hands", "Do and check", "hand", top("hand", "Hands and checker", "on your Mac"), h("ol", {}, this.steps), h("div.app1", {}, this.chat.el)), ask: place("ask", "Ask you", "wave", h("h4", {}, "Send this to Maya?"), h("blockquote", {}, WORDS), this.foot, this.done) };
  }
  /// `rooms`: where on the page one place may be (`near`), and where the whole map (`far`): left, top, right, bottom.
  resize(W, H, kind, near, far) {
    const tall = kind === "tall", m = this.m = this.maps[kind], fit = (w, h, [l, t, r, b], most = 9) => Math.min((r - l) / w, (b - t) / h, most), mid = ([l, t, r, b]) => [(l + r) / 2, (t + b) / 2]; Object.assign(this, { W, H, tall, near }); this.dots = Math.min(devicePixelRatio || 1, 2); this.canvas.width = W * this.dots; this.canvas.height = H * this.dots; this.ways = Object.fromEntries(Object.entries(m.ways).map(([k, p]) => [k, bent(p)])); this.edge = bent(m.out, 90); this.el.classList.toggle("tall1", tall); this.el.classList.toggle("low1", kind === "low"); this.low = kind === "low"; this.whole = rect => { const [l, t, r, b] = m.box; return [(l + r) / 2, (t + b) / 2, fit(r - l, b - t, rect), ...mid(rect)]; };
    this.eyes = []; places.forEach((_, i) => this.seat(i)); this.far = this.whole(far); this.tiny = tall && this.far[2] < .135; this.el.classList.toggle("tiny1", this.tiny);
    this.key = "";
  }
  /// How big one place is when you stand in front of it.
  seat(i) { const k = places[i], p = this.places[k], [x, y, w, h] = this.m.at[k], [l, t, r, b] = this.near, z = p.z = Math.min((r - l) / w, (b - t) / h, 1.7); this.eyes[i] = [x, y, z, (l + r) / 2, (t + b) / 2]; p.card.style.cssText = `width:${w}px;height:${h}px;left:${-w / 2}px;top:${-h / 2}px;zoom:${z.toFixed(4)}`; p.title.style.fontSize = this.m.name + "px"; this.key = ""; }
  /// Where to look from at `f`: 0 is the whole map in `start`, then one place after the other, and from 7 on the whole map again.
  eye(f, start) { const all = [start ?? this.far, ...this.eyes, this.far, this.far], k = clamp(Math.floor(f), 0, all.length - 2), s = clamp(f - k), a = all[k], b = all[k + 1], back = k > 0 && k < 6 ? 1 - .16 * Math.sin(Math.PI * s) : 1; return [lerp(a[0], b[0], s), lerp(a[1], b[1], s), Math.exp(lerp(Math.log(a[2]), Math.log(b[2]), s)) * back, lerp(a[3], b[3], s), lerp(a[4], b[4], s)]; }
  see(el, a) { a = +a.toFixed(3); if (el.a !== a) { el.a = a; el.style.opacity = a; el.style.visibility = a ? "" : "hidden"; } }
  flag(el, name, on) { const k = "$" + name; if (el[k] !== on) { el[k] = on; el.classList.toggle(name, on); } }
  /// `t`: how far the request is. `eye`: from where. `step`: seconds since the last picture, for what moves by itself.
  draw(t, eye, step, lean, calm) { const talks = !calm && t > .8 && t < 1.12; if (talks) this.time += step; const mark = t.toFixed(4) + (talks ? this.time : ""); if (mark !== this.mark) { this.mark = mark; this.fill(t); } this.paint({ ...this.moment(t), mark }, eye, lean, calm); }
  /// Where the light is and how bright everything is at `t`. `runs`: a way, how far the light is on it, how much you see of it, and whether it runs back. `dim`: a way that is not taken. `places`: here now, been here, not needed.
  moment(t) {
    const twice = part(t, 7.12, 7.26), short = part(t, 7.50, 7.66), runs = [], at = {}, tall = this.tall, end = t > 6.5; for (const name of Object.keys(this.ways)) { const a = first[name], b = again[name]; if (a) runs.push([name, clamp((t - a[0]) / (a[1] - a[0])), 1 - twice]); if (b) runs.push([name, clamp((t - b[0]) / (b[1] - b[0])), twice]); }
    for (const id of places) { const v = visits[id]; at[id] = [Math.max(...[0, 2].filter(n => v[n] !== undefined).map(n => part(t, v[n] - .03, v[n] + .05) * (1 - part(t, v[n + 1] - .02, v[n + 1] + .10)))), Math.max(part(t, v[1] ?? 9, (v[1] ?? 9) + .1) * (1 - twice), v[3] ? part(t, v[3], v[3] + .04) : 0, id === "ask" ? part(t, 8.12, 8.2) : 0), id === "claude" ? short : 0]; }
    return { runs, dim: { no: short, plan: short }, places: at, win: short > .5, end, sides: tall ? end ? part(t, 6.76, 6.96) : part(t, 2.5, 2.8) * (1 - part(t, 3.6, 3.8)) : clamp(t * 4 - 2.4), tags: { no: (tall ? part(t, 2.40, 2.50) : part(t, 2.20, 2.34)) * (1 - part(t, 3.0, 3.2)) + part(t, 6.7, 7) * (1 - short), yes: part(t, 2.20, 2.34) * (1 - part(t, 2.7, 2.9)) + part(t, 6.7, 7), sends: part(t, 2.56, 2.72) * (1 - part(t, 3.1, 3.3)), plan: part(t, 3.42, 3.56) * (1 - part(t, 3.98, 4.14)), keep: part(t, 6.56, 6.76) * (1 - twice) } };
  }
  paint(s, eye, lean, calm) {
    const { c, W, H, m, dots } = this, [cx, cy, z, ax, ay] = eye, X = x => ax + (x - cx) * z, Y = y => ay + (y - cy) * z, light = themes[settings.theme].light, amber = tones.asks, green = tones.done;
    const key = [s.mark, ...eye.map(v => v.toFixed(2)), ...lean.map(v => v.toFixed(3))].join(); if (key === this.key) return; this.key = key;
    // The ways.
    c.setTransform(dots, 0, 0, dots, 0, 0); c.clearRect(0, 0, W, H); c.lineCap = c.lineJoin = "round"; const run = (w, a = 0, b = 1) => { const A = spot(w, a), B = spot(w, b); c.beginPath(); c.moveTo(X(A[0]), Y(A[1])); for (let i = A[2]; i < B[2]; i++) c.lineTo(X(w.all[i][0]), Y(w.all[i][1])); c.lineTo(X(B[0]), Y(B[1])); }, wide = clamp(z * 3.4, 1.4, 4);
    c.fillStyle = "rgb(170 200 255 / .13)"; const gap = 88 * z, k = .86; if (gap > 9) { const x0 = ((ax - cx * z * k - lean[0] * 8) % gap + gap) % gap, y0 = ((ay - cy * z * k - lean[1] * 6) % gap + gap) % gap, r = clamp(z * 1.7, .8, 1.9); for (let x = x0; x < W; x += gap) for (let y = y0; y < H; y += gap) c.fillRect(x - r / 2, y - r / 2, r, r); }
    const e = this.edge; run(e); if (this.tall) { c.lineTo(W + 99, H + 99); c.lineTo(W + 99, Y(e.all[0][1])); } else { c.lineTo(W + 99, -99); c.lineTo(X(e.all[0][0]), -99); } c.closePath(); let out = "rgb(150 140 255 / .045)"; if (this.tall) { const a = Y(m.out[0][1]), g = c.createLinearGradient(0, a, 0, a + 90); g.addColorStop(0, "rgb(150 140 255 / 0)"); g.addColorStop(1, out); out = g; } c.fillStyle = out; c.fill(); run(e); c.setLineDash([2, 9]); c.lineWidth = 1.8; c.strokeStyle = "rgb(214 222 255 / .42)"; c.stroke(); c.setLineDash([]);
    let head = null; for (const [name, w] of Object.entries(this.ways)) {
      const skip = s.dim[name] ?? 0; c.lineWidth = wide; if (name === "in") { const g = c.createLinearGradient(X(w.all[0][0]), Y(w.all[0][1]), X(w.all.at(-1)[0]), Y(w.all.at(-1)[1])); g.addColorStop(0, "rgb(190 210 250 / 0)"); g.addColorStop(1, "rgb(190 210 250 / .26)"); c.strokeStyle = g; } else c.strokeStyle = `rgb(190 210 250 / ${(.26 * (1 - skip * .55)).toFixed(3)})`; run(w); c.stroke();
      for (const [on, p, much, back] of s.runs) if (on === name && p > 0 && much > .01) { const tone = name === "ask" ? amber : name === "yes" ? green : light, tail = Math.max(0, p - 190 / w.sum), from = name === "in" ? tail : 0, go = (a, b) => back ? run(w, 1 - b, 1 - a) : run(w, a, b); if (from < p) { go(from, p); c.lineWidth = wide * 4.2; c.strokeStyle = css(tone, .13 * much); c.stroke(); c.lineWidth = wide; c.strokeStyle = css(tone, .82 * much); c.stroke(); } if (p < 1) { go(tail, p); c.lineWidth = wide * 1.5; c.strokeStyle = css(tone.map(v => lerp(v, 1, .7)), much); c.stroke(); head = [...spot(w, back ? 1 - p : p), tone, Math.min(1, p * 14, (1 - p) * 14)]; } }
    }
    if (head) { const [x, y, , tone, a] = head, r = clamp(z * 88, 34, 100), g = c.createRadialGradient(X(x), Y(y), 0, X(x), Y(y), r); g.addColorStop(0, css(tone, .62 * a)); g.addColorStop(.24, css(tone, .22 * a)); g.addColorStop(1, css(tone, 0)); c.fillStyle = g; c.fillRect(X(x) - r, Y(y) - r, 2 * r, 2 * r); this.star.style.transform = `translate3d(${X(x).toFixed(2)}px, ${Y(y).toFixed(2)}px, 0) scale(${clamp(z * 1.2, .55, 1.2).toFixed(3)})`; this.see(this.star, a); } else this.see(this.star, 0);
    // The places. From far away you read only their names.
    for (const [i, id] of places.entries()) {
      const p = this.places[id], [x, y, w, high] = m.at[id], [on, was, off] = s.places[id], sx = X(x), sy = Y(y), size = z / p.z, away = clamp((.80 - size) / .24), sleeps = (1 - Math.max(on, was, away * .7)) * .5; if (sx + w * z / 2 < -60 || sx - w * z / 2 > W + 60 || sy + high * z / 2 < -60 || sy - high * z / 2 > H + 60) { this.see(p.el, 0); continue; }
      const tx = calm ? 0 : clamp((sx - ax) / W, -1, 1), ty = calm ? 0 : clamp((sy - ay) / H, -1, 1); p.el.style.transform = `translate3d(${(sx + (calm ? 0 : lean[0] * 7)).toFixed(2)}px, ${(sy + (calm ? 0 : lean[1] * 5)).toFixed(2)}px, 0) rotateX(${((calm ? 0 : -lean[1] * 2.4) + ty * 7 * (1 - away)).toFixed(2)}deg) rotateY(${((calm ? 0 : lean[0] * 3.2) - tx * 9 * (1 - away)).toFixed(2)}deg) scale(${size.toFixed(4)})`; this.see(p.el, (1 - sleeps) * (1 - off * .50)); this.see(p.body, 1 - away); this.see(p.title, clamp(away * 2 - 1)); p.card.style.setProperty("--on", on.toFixed(3)); p.card.style.setProperty("--was", was.toFixed(3)); const note = off > .5 ? "not asked" : was > .5 ? "done" : ""; if (p.said !== note) { p.said = note; p.title.classList.toggle("off1", note === "not asked"); p.note.replaceChildren(...(note === "done" ? [sign("check")] : [note])); }
    }
    // Small words on the ways, always big enough to read.
    const show = s.tags; for (const [k, el] of Object.entries(this.tags)) { if (!m.tags[k]) { this.see(el, 0); continue; } const [x, y, side] = m.tags[k]; this.see(el, show[k]); if (show[k] > 0) el.style.transform = `translate3d(${(X(x) + side * 16).toFixed(1)}px, ${Y(y).toFixed(1)}px, 0) translate(${side > 0 ? "0" : side < 0 ? "-100%" : "-50%"}, -50%)`; this.flag(el, "win1", k === "yes" && s.win); }
    const line = this.tall ? X(m.out[0][0]) : Y(m.out[1][1]), here = this.tall ? line > 60 && line < W - 60 : line > 90 && line < H - 40, { end, sides: seen } = s; this.sides.forEach((el, i) => { this.see(el, here && !(end && (this.tiny || (this.low && i))) ? seen : 0); if (here) el.style.transform = this.tall ? `translate3d(${(line + (i ? -13 : 13)).toFixed(1)}px, ${(end ? Y(1990) : this.under).toFixed(1)}px, 0) translate(-50%, -50%) rotate(-90deg)` : `translate3d(${(W - this.side).toFixed(1)}px, ${(line + (i ? 10 : -10)).toFixed(1)}px, 0) translate(-100%, ${i ? 0 : -100}%)`; });
  }
  /// The voice, as a row of lines. `loud`: from 0 to 1.
  wave(loud) { const n = this.bars.length; this.bars.forEach((e, i) => { const x = i / (n - 1), env = Math.sin(Math.PI * x) ** .7, live = .34 + .66 * Math.abs(Math.sin(i * 1.7 + this.time * 7.4) * Math.sin(i * .61 - this.time * 4.3)); e.style.transform = `scaleY(${Math.max(.05, env * live * loud).toFixed(3)})`; }); }
  /// What is written in the places at this moment.
  fill(t) {
    const u = i => clamp((t - i + .30) / .60), { see, flag } = this, one = u(1); this.wave(part(t, .74, .94) * (1 - part(one, .62, .95) * .86)); this.heard.forEach((e, i) => see(e, part(one, .16 + i * .09, .28 + i * .09)));
    // Memory: it looks at one after the other.
    const two = u(2), late = t > 7.2, knows = t > 6.98; if (this.late !== late) { this.late = late; this.asked.textContent = late ? "Tell Ben I'm running late" : SAID; } this.saved.forEach((e, i) => { const at = .12 + i * .2, now = i < 3 && two > at && two < at + .2; flag(e, "looks1", now && !late); flag(e, "no1", i < 3 && two >= at + .2); if (i === 3) { flag(e, "there1", knows); flag(e, "yes1", late && t > 7.5); } }); const said = two > .80 ? late ? "Yes. It knows this one." : "No. This one is new." : ""; if (this.said !== said) { this.said = said; this.verdict.textContent = said; flag(this.verdict, "here1", !!said); }
    const three = u(3); this.sent.forEach((e, i) => { see(e, part(three, .02 + i * .1, .16 + i * .1)); }); see(this.count, part(three, .24, .34)); this.lines.forEach((e, i) => see(e, part(three, .30 + i * .062, .36 + i * .062)));
    const four = u(4); this.rules.forEach((e, i) => flag(e, "here1", four > .12 + i * .17));
    const five = u(5), at = five * 3.3; this.steps.forEach((e, i) => { flag(e, "now1", at > i + .1); flag(e, "here1", at > i + .8); }); this.chat.el.classList.toggle("found1", at > 1.5); const typed = t > 6.24 ? "" : WORDS.slice(0, Math.round(WORDS.length * clamp((at - 2.1) / .6))); if (this.typed !== typed) { this.typed = typed; this.chat.put(typed); } const sent = t > 6.24; if (sent !== !!this.out) { if (sent) { this.out = this.chat.say("out", WORDS, "16:05"); } else { this.out.remove(); this.out = null; } }
    flag(this.yes, "press1", t > 6.12 && t < 6.24); flag(this.places.ask.card, "sent1", t > 6.2);
  }
}
