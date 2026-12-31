// The four tasks: cards of glass that hang around the Mac, until you press one. The one that runs shows how far it is.
import { h, sign, tile } from "./dom.js";
import { tasks } from "./list.js";
import { clamp, lerp } from "./plan.js";
/// Where each card hangs: beside which edge of the Mac, how high, how it is turned, and how near it is.
const places = [[-1, 0, 5, .7], [1, 0, -5, .7], [-2, 1, 15, 1.3], [2, 1, -15, 1.3]];
export class Tasks {
  constructor(pick) {
    this.row = 0;
    this.cards = tasks.map((t, i) => { const el = h("button.task", { style: { "--i": i }, onclick: () => pick(i) }, h("b", {}, h("span.long", {}, t.title), h("span.short", {}, t.short)), h("span.with", {}, h("i.apps", {}, t.apps.map(a => tile(a))), h("small", {}, t.note)), h("i.play", { "aria-hidden": "true" }, h("i.ring", { html: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="18.200"/><circle class="much" cx="20" cy="20" r="18.200" pathLength="1" transform="rotate(-90 20 20)"/></svg>` }), sign("play"), sign("stop"), sign("check"))); return { el, t, much: el.querySelector(".much") }; });
    this.el = h("div.tasks", { role: "group", "aria-label": "Pick a task" }, this.cards.map(c => c.el)); this.show(-1, 0, "rest");
  }
  /// `on`: the task that runs. `much`: how much of it is done.
  show(on, much, phase) {
    this.el.dataset.phase = phase; this.cards.forEach((c, i) => { const mine = i === on, end = mine && phase === "done", s = !mine ? "" : phase === "done" ? "done" : phase === "stopped" ? "" : phase === "wait" ? "wait" : "on"; if (c.s !== s) { c.el.dataset.s = c.s = s; c.el.setAttribute("aria-label", s === "on" || s === "wait" ? `Stop: ${c.t.title}` : `${s === "done" ? "Again" : "Start"}: ${c.t.title}, ${c.t.note}`); } c.much.style.strokeDashoffset = mine ? 1 - (end ? 1 : much) : 1; });
  }
  /// Hangs the cards around the Mac. While Friday works they are small, in one row above it, so that nothing lies over its screen. On a tall page the style sheet puts them below the Mac.
  lay({ x, y, u, wide }, lean, tall, step, calm) {
    const { phase } = this.el.dataset, over = phase === "done" || phase === "stopped", small = tall ? phase !== "rest" && phase !== "wait" : !over && phase !== "rest" && phase !== "wait"; if (small !== this.small) { this.small = small; this.el.toggleAttribute("data-small", small); }
    this.row += (+small - this.row) * (calm ? 1 : 1 - Math.exp(-step * 9)); if (Math.abs(+small - this.row) < .002) this.row = +small;
    const key = [x, y, u, wide, lean, tall, this.row].join(); if (key === this.key) return; this.key = key; if (tall) { for (const c of this.cards) c.el.style.transform = ""; this.el.style.removeProperty("--k"); return; }
    const k = clamp(u / 150, .82, 1.34), w = 262 * k, high = 118 * k, far = Math.min(Math.max(2.28 * u, w * 1.06), wide / 2 - w / 2 - 8), top = y - 1.12 * u, gap = 8 * k, chip = Math.min(150 * k, (wide - 20 - gap * 3) / 4); for (const [n, v] of [["--k", k.toFixed(3)], ["--chip", chip.toFixed(1) + "px"]]) this.el.style.setProperty(n, v);
    this.cards.forEach((c, i) => { const [side, row, turn, near] = places[i], r = this.row, X = lerp(x + (Math.abs(side) === 1 ? side * (w / 2 + 9 * k) : Math.sign(side) * far) - lean[0] * near * 13, x + (i - 1.5) * (chip + gap), r), Y = lerp(top - high / 2 - 20 * k + row * (high + 24 * k) - lean[1] * near * 8, top - 38 * k, r); c.el.style.transform = `translate3d(${X.toFixed(2)}px, ${Y.toFixed(2)}px, 0) translate(-50%, -50%) perspective(1000px) rotateY(${(turn * (1 - r)).toFixed(2)}deg)`; });
  }
}
