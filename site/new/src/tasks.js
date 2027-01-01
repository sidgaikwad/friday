// The four tasks: cards of glass that hang around the Mac, until you press one. The one that runs shows how far it is.
import { h, sign, tile } from "./dom.js";
import { tasks } from "./list.js";
import { clamp, lerp } from "./plan.js";
/// Where each card hangs: beside which edge of the Mac, how high, how it is turned, and how near it is.
const places = [[-1, 0, 5, .7], [1, 0, -5, .7], [-2, 1, 15, 1.3], [2, 1, -15, 1.3]];
export class Tasks {
  constructor(pick) {
    this.row = 0;
    this.cards = tasks.map((t, i) => { const el = h("button.task", { style: { "--i": i }, onclick: () => pick(i) }, h("b", {}, h("span.long", {}, t.title), h("span.short", {}, t.short)), h("em.way4", {}, t.way.map(s => sign(s)), h("span", {}, t.on)), h("span.with", {}, h("i.apps", {}, t.apps.map(a => tile(a))), h("small", {}, t.note)), h("i.play", { "aria-hidden": "true" }, h("i.ring", { html: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="18.200"/><circle class="much" cx="20" cy="20" r="18.200" pathLength="1" transform="rotate(-90 20 20)"/></svg>` }), sign("play"), sign("stop"), sign("check"))); return { el, t, much: el.querySelector(".much") }; });
    this.el = h("div.tasks", { role: "group", "aria-label": "Pick a task" }, this.cards.map(c => c.el)); this.show(-1, 0, "rest");
  }
  /// `on`: the task that runs. `much`: how much of it is done.
  show(on, much, phase) {
    this.el.dataset.phase = phase; this.cards.forEach((c, i) => { const mine = i === on, end = mine && phase === "done", s = !mine ? "" : phase === "done" ? "done" : phase === "stopped" ? "" : phase === "wait" ? "wait" : "on"; if (c.s !== s) { c.el.dataset.s = c.s = s; c.el.setAttribute("aria-label", s === "on" || s === "wait" ? `Stop: ${c.t.title}` : `${s === "done" ? "Again" : "Start"}: ${c.t.title}. ${c.t.on}, ${c.t.note}`); } c.much.style.strokeDashoffset = mine ? 1 - (end ? 1 : much) : 1; });
  }
  /// While Friday works the cards are small and in one row, so that nothing lies over the Mac's screen.
  small(tall, low) { const { phase } = this.el.dataset; return low || phase !== "rest" && phase !== "wait" && (tall || phase !== "done" && phase !== "stopped"); }
  /// How big a card is on a tall page: with its apps, or on a phone only its name.
  size(w, h = 900) { const slim = w < 560, k = slim ? 1 : clamp(w / 720, .86, 1.12); return { slim, k, w: slim ? Math.min(230, (w - 34) / 2) : 262 * k, h: slim ? h < 600 ? 58 : 78 : 118 * k }; }
  /// Hangs the cards around the Mac: in an arc, or on a tall page two above it and two below. `said`: where the headline ends. `foot`: where the small line at the bottom begins.
  lay({ x, y, u, wide, left }, { lean, tall, low, w: page, h: high0, said, foot, step, calm }) {
    const small = this.small(tall, low); if (small !== this.was) { if (this.was === undefined) this.row = +small; this.was = small; this.el.toggleAttribute("data-small", small); }
    this.row += (+small - this.row) * (calm ? 1 : 1 - Math.exp(-step * 9)); if (Math.abs(+small - this.row) < .002) this.row = +small;
    const key = [x, y, u, wide, lean, tall, low, page, high0, said, foot, this.row].join(); if (key === this.key) return; this.key = key; const r = this.row, top = y - 1.12 * u, has = this.size(page, high0), k = tall ? has.k : clamp(u / 150, .82, 1.34), w = tall ? has.w : 262 * k, high = tall ? has.h : 118 * k, gap = tall ? 7 : 8 * k, chip = tall ? (Math.min(page, 744) - 24 - gap * 3) / 4 : low ? Math.min(152, (wide - 21) / 4) : Math.min(150 * k, (wide - 20 - gap * 3) / 4), far = Math.min(Math.max(2.28 * u, w * 1.06), wide / 2 - w / 2 - 8);
    for (const [n, v] of [["--k", k.toFixed(3)], ["--wide", w.toFixed(1) + "px"], ["--high", high.toFixed(1) + "px"], ["--chip", chip.toFixed(1) + "px"]]) this.el.style.setProperty(n, v); 
    // On a phone the names share the row by their length, and the smallest has no room for the play sign.
    const names = this.cards.map(c => c.t.short.length * 6.9), byName = low || has.slim, free = byName ? chip * 4 - names.reduce((a, b) => a + b) : 0, each = byName ? names.map(n => n + free / 4) : null, at = each?.map((v, i) => each.slice(0, i).reduce((a, b) => a + b + 7, 0) + v / 2 - (chip * 4 + 21) / 2); this.el.dataset.tight = !low || chip >= 128 ? "" : free / 4 > 40 ? "some" : "much"; this.cards.forEach((c, i) => c.el.style.width = low || byName && small ? each[i].toFixed(1) + "px" : "");
    this.cards.forEach((c, i) => {
      const [side, row, turn, near] = places[i]; let X, Y, tilt = turn; if (tall) { const s = i % 2 ? 1 : -1; tilt = -s * (has.slim ? 3 : 7); X = page / 2 + s * (w / 2 + 5); Y = i < 2 ? Math.max(top - 16 - high / 2, said + high / 2) : foot - 14 - high / 2; if (!has.slim) Y += (i === 1 || i === 2 ? -5 : 5); } else { X = x + (Math.abs(side) === 1 ? side * (w / 2 + 9 * k) : Math.sign(side) * far); Y = top - high / 2 - 20 * k + row * (high + 24 * k); }
      X = lerp(X - lean[0] * near * 13, low ? left + wide / 2 + at[i] : (tall ? page / 2 : x) + (at?.[i] ?? (i - 1.5) * (chip + gap)), r); Y = lerp(Y - lean[1] * near * 8, tall ? foot - 31 : low ? foot - 30 : top - 38 * k, r); // The place is its own property: inside `transform`, the growing under the mouse would move the card away from the mouse, which then loses it, and so on.
      const at2 = more => `calc(${X.toFixed(2)}px - 50%) calc(${(Y + more).toFixed(2)}px - 50%)`; if (!c.from) { c.from = true; c.el.style.setProperty("--from", at2(26)); } c.el.style.translate = at2(0); c.el.style.transform = `perspective(1000px) rotateY(${(tilt * (1 - r)).toFixed(2)}deg)`;
    });
  }
}
