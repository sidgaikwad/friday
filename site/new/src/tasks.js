// The four tasks: cards of glass that hang around the Mac, until you press one. The one that runs shows how far it is.
import { h, sign, tile } from "./dom.js";
import { tasks } from "./list.js";
import { clamp } from "./plan.js";
/// Where each card hangs: beside which edge of the Mac, how high, how it is turned, and how near it is.
const places = [[-1, 0, 5, .7], [1, 0, -5, .7], [-2, 1, 15, 1.3], [2, 1, -15, 1.3]];
export class Tasks {
  constructor(pick) {
    this.cards = tasks.map((t, i) => { const el = h("button.task", { style: { "--i": i }, onclick: () => pick(i) }, h("b", {}, h("span.long", {}, t.title), h("span.short", {}, t.short)), h("span.with", {}, h("i.apps", {}, t.apps.map(a => tile(a))), h("small", {}, t.note)), h("i.play", { "aria-hidden": "true" }, h("i.ring", { html: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="18.200"/><circle class="much" cx="20" cy="20" r="18.200" pathLength="1" transform="rotate(-90 20 20)"/></svg>` }), sign("play"), sign("stop"), sign("check"))); return { el, t, much: el.querySelector(".much") }; });
    this.el = h("div.tasks", { role: "group", "aria-label": "Pick a task" }, this.cards.map(c => c.el)); this.show(-1, 0, "rest");
  }
  /// `on`: the task that runs. `much`: how much of it is done.
  show(on, much, phase) {
    this.el.dataset.phase = phase; this.cards.forEach((c, i) => { const mine = i === on, end = mine && phase === "done", s = !mine ? "" : phase === "done" ? "done" : phase === "stopped" ? "" : phase === "wait" ? "wait" : "on"; if (c.s !== s) { c.el.dataset.s = c.s = s; c.el.setAttribute("aria-label", s === "on" || s === "wait" ? `Stop: ${c.t.title}` : `${s === "done" ? "Again" : "Start"}: ${c.t.title}, ${c.t.note}`); } c.much.style.strokeDashoffset = mine ? 1 - (end ? 1 : much) : 1; });
  }
  /// Hangs the cards around the Mac. On a tall page the style sheet puts them in rows below it.
  lay({ x, y, u, wide }, lean, tall) {
    const key = [x, y, u, wide, lean, tall].join(); if (key === this.key) return; this.key = key; if (tall) { for (const c of this.cards) c.el.style.transform = ""; this.el.style.removeProperty("--k"); return; }
    const k = clamp(u / 150, .82, 1.34), w = 262 * k, high = 118 * k, far = Math.min(Math.max(2.28 * u, w * 1.06), wide / 2 - w / 2 - 8), above = y - 1.12 * u - high / 2 - 20 * k; this.el.style.setProperty("--k", k.toFixed(3));
    this.cards.forEach((c, i) => { const [side, row, turn, near] = places[i], X = x + (Math.abs(side) === 1 ? side * (w / 2 + 9 * k) : Math.sign(side) * far) - lean[0] * near * 13, Y = above + row * (high + 24 * k) - lean[1] * near * 8; c.el.style.transform = `translate3d(${X.toFixed(2)}px, ${Y.toFixed(2)}px, 0) translate(-50%, -50%) perspective(1000px) rotateY(${turn}deg)`; });
  }
}
