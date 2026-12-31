// What is on the Mac's screen: the menu bar, the Dock, and Friday's window, with words big enough to read from where you sit.
import { fresh, h, sign, tile } from "./dom.js";
import { Sky, paper } from "./sky.js";
import { Zigzag } from "./zigzag.js";
import { themes, tones, settings, css } from "./look.js";
export const W = 1000, H = 649.4;
const hello = () => { const t = new Date().getHours(); return t >= 5 && t < 12 ? "Good morning" : t >= 12 && t < 18 ? "Good afternoon" : "Good evening"; };
export class Screen {
  constructor() {
    const t = themes[settings.theme]; this.wall = paper(W, 650, t.light, t.deep, 7, 1.5); this.wall.className = "wall"; this.canvas = h("canvas.sky"); this.sky = new Sky(this.canvas, 860, 480); this.sky.at = { x: 430, y: 190, size: 200 }; this.sky.dots = 1.5; this.sky.weather = "none"; this.line = new Zigzag({ w: 790, h: 104, gap: 27.5, high: 22, size: 17, big: 50, dots: 1.6 });
    this.clock = h("span"); this.said = h("p.said2"); this.count = h("p.count2"); this.win = h("section.fwin", {}, this.canvas, h("i.lights3", {}, h("i"), h("i"), h("i")), h("div.in", {}, this.said, this.count, this.line.whole));
    this.el = h("div.os", { "aria-hidden": "true" }, this.wall, h("div.menu2", {}, sign("star"), h("b", {}, "Friday"), h("span", {}, "File"), h("span", {}, "Edit"), h("span", {}, "Window"), h("i.gap"), sign("wifi"), h("i.battery", {}, h("i")), this.clock), h("i.notch"), this.win, h("div.dock2", {}, ["files", "browser", "calendar", "notes", "reminders", "whatsapp", "terminal", "friday"].map(n => tile(n))));
    const tick = () => this.clock.textContent = new Date().toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" }); tick(); setInterval(tick, 5000); this.el.style.setProperty("--light", css(t.light));
  }
  show(s) {
    const lists = s.lines.length > 0 && !["hear"].includes(s.phase), here = s.act?.from === "mac"; this.win.dataset.state = s.phase; this.win.classList.toggle("lists", lists); this.said.textContent = s.phase === "rest" ? hello() : s.phase === "hear" ? s.heard : `“${s.act.said}”`; const done = s.lines.filter(l => l.state === "done").length, n = s.lines.length;
    this.count.textContent = s.phase === "rest" ? "What can I do for you?" : s.phase === "hear" ? here ? "I'm listening" : "From your iPhone" : s.phase === "think" ? (s.act.fast ? "I know this one" : `${n} steps`) : s.phase === "done" || s.phase === "stopped" ? s.words : `${done} of ${n} done`;
    this.sky.light = s.phase === "asks" ? tones.asks : s.phase === "done" ? tones.done : s.phase === "stopped" ? tones.stopped : themes[settings.theme].light; this.sky.at = lists ? { x: 430, y: 74, size: 96 } : s.phase === "rest" ? { x: 430, y: 128, size: 190 } : { x: 430, y: 170, size: 230 }; this.win.classList.toggle("idle0", s.phase === "rest"); this.win.classList.remove("talks0"); this.sky.energy = { hear: 1, think: .7 }[s.phase] ?? .45; if (s.phase === "done" && this.was !== "done") this.sky.burst(); this.was = s.phase;
    this.line.show(s.lines, Math.max(0, s.at), s.calm);
  }
  /// The answer to a small question. `more`: only the second line is new.
  answer(a, b, more) { this.win.classList.add("talks0"); this.said.textContent = a; this.count.textContent = b || "\u00a0"; this.sky.at = { x: 430, y: 96, size: 150 }; this.sky.burst(); if (!this.calm) fresh(more ? [this.count] : [this.said, this.count]); }
  draw(step) { this.sky.draw(step); if (this.win.classList.contains("lists")) this.line.draw(step); }
}
