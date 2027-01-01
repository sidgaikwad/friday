// One evening: the desk with the open MacBook, and on the other side of the wall the kitchen, with its table and its counter. Both are pictures, made with tools/render. Here they are only laid, moved and mixed: what is on the screens, and the windows around them, are real pages on top.
import { clamp, smooth, lerp, plan, isLow, isTall } from "./plan.js";
import { proj, after } from "./fit.js";
import { h } from "./dom.js";
import { size, lay, boxOf } from "./plate.js";
import * as at from "./places.js";
import { counter } from "./counter.js";
import { away } from "./away.js";
const part = (x, a, b) => clamp((x - a) / (b - a)), slow = x => x * x * x * (x * (x * 6 - 15) + 10), px = v => v.toFixed(2) + "px", N = at.flight.corners.length, W = 290, H = 631;
const mean = q => [0, 1].map(i => q.reduce((s, p) => s + p[i], 0) / 4), long = q => q.reduce((s, p, i) => s + Math.hypot(p[0] - q[(i + 3) % 4][0], p[1] - q[(i + 3) % 4][1]), 0), mix = (a, b, t) => a.map((p, i) => [lerp(p[0], b[i][0], t), lerp(p[1], b[i][1], t)]);
/// Points of a picture on the page. `u`: how many points of the page one unit takes.
const on = (q, p) => q.map(([x, y]) => [p.x + x * p.u, p.y + y * p.u]);
const put = (el, name, v) => { if ((el.last ??= {})[name] !== v) el.style[name] = el.last[name] = v; };
const image = (src, more = {}) => h("img", { alt: "", decoding: "async", draggable: "false", ...more, src });

export class Stage {
  /// `desk`: the plate that is already on the page. `hand`: where the iPhone lives.
  constructor(box, desk, hand) {
    this.box = box; this.desk = desk; this.hand = hand; const piece = (kind, where) => { const e = h("i." + kind); e.at = where; return e; }; this.glow = piece("glow", at.desk.glow);
    // The Mac and the iPhone once more, each as a picture of its own with its shadow, and the room behind them. At rest you see no difference; they are there so that they can go back while the room stays, and so that the iPhone can leave its stand.
    this.behind = piece("cut5", away.room); this.macs = piece("cut5.goes5", away.mac); this.bare = piece("bare.goes5", away.stand); this.phones = piece("cut5.goes5", away.phone); for (const e of [this.macs, this.bare, this.phones, this.glow]) e.style.transformOrigin = [0, 1].map(i => `${((away.far[i] - e.at[i]) / e.at[i + 2] * 100).toFixed(3)}%`).join(" "); desk.append(this.behind, this.macs, this.bare, this.phones, this.glow);
    this.halo = piece("halo", [-1.7, -1.7, 3.4, 3.4]); this.falls = piece("falls", [-.62, -1.0, 1.3, 2.1]); this.lies = piece("lies", at.kitchen.lies); this.plate = h("div.plate", {}, this.halo, this.falls, this.lies); this.leans = piece("lies", counter.wide.leans); this.counter = h("div.plate", {}, this.leans); this.kitchen = h("div.kitchen", { "aria-hidden": "true" }, this.plate, this.counter); this.frames = []; this.solo = false; this.resize();
  }
  resize() { this.w = this.box.clientWidth; this.h = this.box.clientHeight; this.tall = isTall(this.w, this.h); this.low = isLow(this.w, this.h); this.sized = ""; }
  /// Gets everything that is needed away from the desk. The page does not wait for it; the way to the kitchen does.
  ready(solo) { return Promise.all([this.moves(), solo ? this.bar() : this.table()]); }
  get sharp() { return this.w > 700 && this.w * (devicePixelRatio || 1) > 1700; }
  fill(plate, name, part, cut) { const all = image(`assets/${name}.webp`), one = image(`assets/${cut}.webp`); all.className = "whole"; plate.prepend(all); part.append(one); return Promise.all([all, one].map(i => i.decode().catch(() => {}))); }
  table() { return this.sat ??= this.fill(this.plate, `kitchen-${this.sharp ? 2 : 1}`, this.lies, "lies"); }
  /// The counter has one picture for wide pages and one for upright ones, where the can stands half behind the iPhone.
  bar() {
    const kind = this.tall ? "tall" : "wide", all = this.bars ??= {}, had = all[kind]; if (this.kind !== kind) { this.kind = kind; this.sized = ""; for (const e of [this.counter.querySelector(".whole"), this.leans.firstChild]) e?.remove(); this.leans.at = counter[kind].leans; if (had) { this.counter.prepend(had.whole); this.leans.append(had.part); } }
    return had?.done ?? (all[kind] = { done: this.fill(this.counter, `counter${this.tall ? "-tall" : `-${this.sharp ? 2 : 1}`}`, this.leans, `leans${this.tall ? "-tall" : ""}`), whole: this.counter.querySelector(".whole"), part: this.leans.firstChild }).done;
  }
  cuts() {
    return this.cut ??= (async () => { const all = Object.entries({ room: this.behind, mac: this.macs, stand: this.bare, phone: this.phones }).map(([name, e]) => [e, image(`assets/away/${name}-${this.sharp ? 2 : 1}.webp`)]); await Promise.all(all.map(([, i]) => i.decode().catch(() => {}))); for (const [e, i] of all) e.append(i); await new Promise(requestAnimationFrame); this.desk.classList.add("cut"); this.apart = true; })();
  }
  moves() {
    return this.got ??= (async () => {
      this.frames = at.flight.corners.map((q, i) => { const e = image(`assets/flight/${String(i).padStart(2, "0")}.webp`); e.className = "frame"; this.hand.append(e); return e; }); await Promise.all([this.cuts(), ...this.frames.map(i => i.decode().catch(() => {}))]); const s = this.frames[0].naturalWidth || 857, half = at.flight.half, k = s / 2 / half; for (const e of this.frames) e.style.width = e.style.height = s + "px"; this.back = at.flight.corners.map(q => q.map(([x, y]) => [(x + half) * k, (y + half) * k])); this.has = true; this.box.classList.add("whole");
    })();
  }
  /// Where both pictures are for this moment, in points of the page.
  aim(s) { return plan(this.w, this.h, { ...s, solo: this.solo }); }
  look(s) {
    const { desk, kitchen, tall, w, h: high, solo } = this, plate = solo ? this.counter : this.plate, place = solo ? counter[tall ? "tall" : "wide"] : at.kitchen, { split, carry, lean, tint } = s, p = this.aim(s), sway = (q, k) => ({ x: q.x - lean[0] * q.u * k, y: q.y - lean[1] * q.u * k * .5, u: q.u }), edge = this.edge = p.edge, a = this.at = sway(p.desk, .045), b = sway({ ...p.table, u: p.table.u * lerp(.92, 1, smooth(split)) }, .02);
    // Each picture is given its size for the quiet page. When the page is shared, it only gets smaller.
    if (solo !== this.shows) { this.shows = solo; this.plate.style.display = solo ? "none" : ""; this.counter.style.display = solo ? "" : "none"; } if (solo && this.kind !== (tall ? "tall" : "wide")) this.bar(); const mark = `${w} ${high} ${solo}`; if (mark !== this.sized) { this.sized = mark; const q = this.aim({ ...s, split: 0 }), r = this.aim({ ...s, split: 1, share: tall ? .60 : .45, near: 1 }); size(desk, boxOf(tall), q.desk.u); size(plate, place.box, r.table.u); }
    lay(desk, a); const seen = split > 0; if (seen !== this.seen) { this.seen = seen; kitchen.style.visibility = seen ? "visible" : ""; } if (seen) { const e = Math.round(edge); put(kitchen, "transform", tall ? `translate3d(0, ${e - high}px, 0)` : `translate3d(${e}px, 0, 0)`); lay(plate, tall ? { ...b, y: b.y + high - e } : { ...b, x: b.x - e }); }
    const flies = carry > 0 && carry < 1, home = on(at.desk.phone, a), table = on(place.phone, b), phone = carry <= 0 ? home : carry >= 1 ? table : this.fly(carry, home, table);
    put(this.bare, "opacity", part(carry, 0, .018).toFixed(3)); put(this.phones, "opacity", (1 - part(carry, .018, .035)).toFixed(3)); put(solo ? this.leans : this.lies, "opacity", part(carry, .95, 1).toFixed(3)); const near = part(carry, .62, .97); put(this.falls, "opacity", (near * (1 - part(carry, .97, 1)) * .8).toFixed(3)); put(this.falls, "transform", `translate(${((1 - near) * 26).toFixed(1)}%, ${((1 - near) * 18).toFixed(1)}%) scale(${(1.3 - .3 * near).toFixed(3)})`);
    put(this.glow, "opacity", (tint * .75).toFixed(3)); put(this.halo, "opacity", (part(carry, .8, 1) * (.42 + tint * .3)).toFixed(3)); if (!flies && this.shown) { for (const e of this.shown) put(e, "opacity", "0"); this.shown = null; }
    return { mac: on(at.desk.mac, a), phone };
  }
  /// Where the iPhone is while it is carried: where on the page, how big, and how it is turned. How it looks there is in the pictures, one for every moment; two neighbours are mixed.
  fly(t, home, table) {
    // On the way to the counter it stays upright: the first few pictures, and back.
    const { solo } = this, all = at.flight.corners, start = q => { const f = q === home || solo ? all[0] : all[N - 1], k = long(q) / long(f), c = mean(q), m = mean(f); return { k, x: c[0] - m[0] * k, y: c[1] - m[1] * k, rest: q.map((p, i) => [p[0] - c[0] + (m[0] - f[i][0]) * k, p[1] - c[1] + (m[1] - f[i][1]) * k]) }; }, a = start(home), b = start(table);
    const up = smooth(part(t, 0, .22)) * (1 - slow(part(t, .55, 1))), go = slow(part(t, .06, .97)), arc = Math.sin(Math.PI * go), k = lerp(a.k, b.k, go) * (1 + .10 * up + .20 * arc), x = lerp(a.x, b.x, go), y = lerp(a.y, b.y, go) - this.h * (.035 * up + .055 * arc), f = solo ? 3.4 * Math.sin(Math.PI * t) : t * (N - 1), i = Math.min(N - 2, Math.floor(f)), m = f - i, from = 1 - smooth(part(t, 0, .22)), to = smooth(part(t, .78, 1));
    const q = mix(all[i], all[i + 1], m).map((p, j) => [x + p[0] * k + a.rest[j][0] * from + b.rest[j][0] * to, y + p[1] * k + a.rest[j][1] * from + b.rest[j][1] * to]);
    if (this.has) { const two = [this.frames[i], this.frames[i + 1]]; for (const e of this.shown ?? []) if (!two.includes(e)) put(e, "opacity", "0"); const goal = proj([[0, 0], [1, 0], [1, 1], [0, 1]], q); two.forEach((e, j) => { put(e, "transform", after(goal, this.back[i + j])); put(e, "opacity", Math.min(1, 2 * (j ? m : 1 - m)).toFixed(3)); }); this.shown = two; }
    return q;
  }
}
