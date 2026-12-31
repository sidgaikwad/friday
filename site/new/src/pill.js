// Friday's bar: a star in a small piece of dark glass. It says what it does, shows a star for each step, and asks.
import { h, sign, tile } from "./dom.js";
import { Sky } from "./sky.js";
import { settings, listen, themes, tones } from "./look.js";
import { watch, trail } from "./job.js";
const free = (f, el) => { el.style.width = el.style.height = "auto"; const w = el.offsetWidth, tall = el.offsetHeight; f(w, tall); };

export class Pill {
  constructor({ stop, answer, name, card = true }) {
    this.cards = card;
    this.canvas = h("canvas"); this.sky = new Sky(this.canvas, 84, 60); this.sky.at = { x: 42, y: 30, size: 44 }; this.sky.dots = 3; this.sky.sparks = false;
    this.words = h("span.tells"); this.icon = h("i.icon"); this.trail = trail(); this.halt = h("button.halt", { "aria-label": "Stop", onclick: stop }, sign("stop")); this.card = h("div.card"); this.line = h("div.line", {}, this.icon, this.words, this.trail.el, this.halt);
    this.el = h("div.pill", { role: "status" }, this.canvas, this.line, this.card); this.answer = answer; this.name = name; this.el.dataset.at = settings.barAt; listen(() => { this.el.dataset.at = settings.barAt; this.tint(); }); watch(j => this.show(j));
  }
  tint() { const s = this.state; this.sky.light = s === "asks" ? tones.asks : s === "done" ? tones.done : s === "stopped" ? tones.stopped : themes[settings.theme].light; this.sky.energy = { hear: 1, think: .6, work: .5, asks: .6 }[s] ?? .45; }
  show(j) {
    const own = j.state === "asks" && j.ask.on === this.name, mine = own && this.cards, away = j.state === "asks" && !own; this.state = j.state; this.tint(); clearTimeout(this.leaves); this.el.dataset.state = own ? "asks" : j.state; if (j.state === "rest") { this.el.classList.remove("there"); return; } this.el.classList.add("there");
    const now = j.lines[j.at], words = j.state === "hear" ? j.said || "I'm listening" : j.state === "think" ? j.said : j.state === "work" ? now?.words ?? j.said : j.state === "asks" ? (away ? "Waiting for your iPhone" : j.ask.line) : j.note;
    if (this.words.textContent !== words) { this.words.textContent = words; if (j.state !== "hear") this.words.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: "cubic-bezier(.23,1,.32,1)" }); }
    const icon = j.state === "work" && now ? now.app : j.state === "asks" ? j.ask.app : null; if (icon !== this.shown) { this.shown = icon; this.icon.replaceChildren(...(icon ? [tile(icon, 18)] : [])); this.icon.hidden = !icon; }
    this.trail.el.hidden = !(j.lines.length && (j.state === "work" || j.state === "done" || away)); if (j.lines.length) this.trail.show(j.lines); this.halt.hidden = j.state === "done" || j.state === "stopped" || own;
    if (mine && this.asked !== j.ask) this.card.replaceChildren(...card(j.ask, this.answer)); if (!mine) this.card.replaceChildren(); this.asked = mine ? j.ask : null; if (mine) this.card.querySelector(".yes")?.focus?.({ preventScroll: true });
    const was = [this.el.offsetWidth, this.el.offsetHeight]; free((w, tall) => { this.el.style.width = was[0] + "px"; this.el.style.height = was[1] + "px"; this.el.offsetWidth; this.el.style.width = Math.min(520, w) + "px"; this.el.style.height = tall + "px"; }, this.el);
    if (j.state === "done" || j.state === "stopped") { this.sky.burst(); this.leaves = setTimeout(() => this.el.classList.remove("there"), 5200); }
  }
}
/// What your yes is for, and the buttons. The same words on the Mac and on the iPhone.
export function card(ask, answer) {
  return [ask.text ? h("p.text", {}, ask.text) : null, h("div.foot", {}, h("small", {}, ask.hint), ask.options ? ask.options.map((o, i) => h("button", { class: i === ask.best ? "yes" : "", onclick: () => answer(o) }, o)) : [h("button.no", { onclick: () => answer(false) }, ask.no ?? "Don't"), h("button.yes", { onclick: () => answer(true) }, ask.yes)])].filter(Boolean);
}
