// What is on the Mac's screen: the menu bar, the Dock, and Friday's window, with words big enough to read from where you sit.
import { h, sign, tile } from "./dom.js";
import { Sky, paper } from "./sky.js";
import { Zigzag } from "./zigzag.js";
import { themes, tones, settings, css } from "./look.js";
export const W = 1000, H = 649.4;
export class Screen {
  constructor() {
    const t = themes[settings.theme]; this.wall = paper(W, 650, t.light, t.deep, 7, 1.5); this.wall.className = "wall"; this.canvas = h("canvas.sky"); this.sky = new Sky(this.canvas, 860, 480); this.sky.at = { x: 430, y: 190, size: 200 }; this.sky.dots = 1.5; this.sky.weather = "none"; this.line = new Zigzag({ w: 790, h: 104, gap: 27.5, high: 22, size: 17, big: 50, dots: 1.6 });
    this.clock = h("span"); this.said = h("p.said2"); this.count = h("p.count2"); this.apps = h("div.apps2"); this.win = h("section.fwin", {}, this.canvas, h("i.lights3", {}, h("i"), h("i"), h("i")), h("div.in", {}, this.said, this.count, this.line.whole, this.apps));
    this.el = h("div.os", {}, this.wall, h("div.menu2", {}, sign("star"), h("b", {}, "Friday"), h("span", {}, "File"), h("span", {}, "Edit"), h("span", {}, "Window"), h("i.gap"), sign("wifi"), h("i.battery", {}, h("i")), this.clock), h("i.notch"), this.win, h("div.dock2", {}, ["files", "browser", "calendar", "notes", "reminders", "whatsapp", "terminal", "friday"].map(n => tile(n))));
    const tick = () => this.clock.textContent = new Date().toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" }); tick(); setInterval(tick, 5000); this.el.style.setProperty("--light", css(t.light));
  }
  show(s) {
    const lists = s.lines.length > 0 && !["hear"].includes(s.phase), here = s.act?.from === "mac"; this.win.dataset.state = s.phase; this.win.classList.toggle("lists", lists); this.said.textContent = s.phase === "rest" ? "Say it" : s.phase === "hear" ? s.heard : `“${s.act.said}”`; const done = s.lines.filter(l => l.state === "done").length, n = s.lines.length;
    this.count.textContent = s.phase === "rest" ? "“Hey Friday”" : s.phase === "hear" ? here ? "I'm listening" : "From your iPhone" : s.phase === "think" ? (s.act.fast ? "I know this one" : `${n} steps`) : s.phase === "done" || s.phase === "stopped" ? s.words : `${done} of ${n} done`;
    this.sky.light = s.phase === "asks" ? tones.asks : s.phase === "done" ? tones.done : s.phase === "stopped" ? tones.stopped : themes[settings.theme].light; this.sky.at = lists ? { x: 430, y: 74, size: 96 } : { x: 430, y: 170, size: 230 }; this.sky.energy = { hear: 1, think: .7 }[s.phase] ?? .45; if (s.phase === "done" && this.was !== "done") this.sky.burst(); this.was = s.phase;
    if (s.lines !== this.lines) { this.lines = s.lines; const all = [...new Set(s.lines.map(l => l.app))]; this.apps.replaceChildren(...all.map((a, i) => h("span", { "data-app": a, style: { "--n": i } }, tile(a), h("i.much")))); }
    for (const e of this.apps.children) { const mine = s.lines.filter(l => l.app === e.dataset.app), d = mine.filter(l => l.state !== "wait" && l.state !== "going" && l.state !== "asks").length; e.classList.toggle("now", ["work", "asks"].includes(s.phase) && s.lines[s.at]?.app === e.dataset.app); e.classList.toggle("ok", d === mine.length); e.lastChild.replaceChildren(d === mine.length ? sign("check") : `${d}/${mine.length}`); }
    this.line.show(s.lines, Math.max(0, s.at), s.calm);
  }
  draw(step) { this.sky.draw(step); if (this.win.classList.contains("lists")) this.line.draw(step); }
}
