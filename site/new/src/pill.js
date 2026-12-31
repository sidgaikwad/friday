// Friday's pill: a lean piece of dark glass. Its star, the app it is in, the step, and all steps as a zigzag line of stars.
import { h, sign, tile } from "./dom.js";
import { Sky } from "./sky.js";
import { Zigzag } from "./zigzag.js";
import { themes, tones, settings } from "./look.js";
export class Pill {
  constructor({ stop, inside }) {
    this.canvas = h("canvas.spark", { "aria-hidden": "true" }); this.sky = new Sky(this.canvas, 96, 76); this.sky.at = { x: 48, y: 38, size: 50 }; this.sky.dots = 3; this.sky.sparks = false;
    this.icon = h("i.icon"); this.words = h("b"); this.under = h("small"); this.line = new Zigzag({ w: 330, h: 54, gap: 11.4, high: 9.5, size: 8.2, big: 25 }); this.halt = h("button.halt", { onclick: stop, "aria-label": "Stop, and back to the tasks" }, sign("cross")); this.see = h("button.see10", { onclick: inside, "aria-pressed": "false", "aria-label": "See inside" }, sign("layers"), h("span", {}, "See inside")); this.el = h("div.pill", { "data-state": "rest" }, this.canvas, this.icon, h("span.tells", {}, this.words, this.under), this.line.whole, this.see, this.halt);
  }
  /// The button that takes the glass off, and puts it back.
  set(on) { const word = on ? "Back" : "See inside"; this.see.setAttribute("aria-pressed", String(on)); this.see.setAttribute("aria-label", on ? "Back to the desk" : word); this.see.lastChild.textContent = word; }
  fit(w, low) { const slim = !low && w <= 700, wide = low ? 170 : slim ? w - (w <= 350 ? 112 : 172) : w < 1100 ? 250 : 338; this.line.gap = slim ? Math.max(15, (wide - 60) / 27) : 11.4; this.line.fit(wide); }
  show(s) {
    this.state = s.phase; const now = s.lines[s.at], mark = `${s.phase} ${s.words} ${now?.app}`; this.sky.light = s.phase === "asks" ? tones.asks : s.phase === "done" ? tones.done : s.phase === "stopped" ? tones.stopped : themes[settings.theme].light; this.sky.energy = { hear: 1, think: .7, asks: .6, moves: .7 }[s.phase] ?? .45; this.el.dataset.state = s.phase;
    if (mark !== this.mark) { this.mark = mark; this.words.textContent = s.phase === "rest" ? "What should I do?" : s.words; if (!s.calm && s.phase !== "hear") this.words.animate([{ opacity: 0, transform: "translateY(7px)" }, { opacity: 1, transform: "none" }], { duration: 240, easing: "cubic-bezier(.23,1,.32,1)" }); const app = ["work", "asks"].includes(s.phase) ? now?.app : s.phase === "hear" ? s.act.from === "mac" ? "mac" : "iphone" : s.phase === "moves" ? "iphone" : "friday"; if (app !== this.app) { this.app = app; this.el.dataset.app = app; this.icon.replaceChildren(tile(app)); } }
    this.under.textContent = s.phase === "rest" ? "Pick a task" : s.under; this.halt.inert = this.see.inert = s.phase === "rest"; this.line.show(s.lines, Math.max(0, s.at), s.calm);
  }
  draw(step) { this.sky.draw(step); this.line.draw(step); }
}
