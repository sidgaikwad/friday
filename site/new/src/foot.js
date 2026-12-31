// The end of the page. The star comes down, lands as the dot of the i and lights the letters. The light goes where the mouse goes, and back to the star.
import { Sky } from "./sky.js";
import { word } from "./word.js";
import { themes } from "./look.js";
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), out = x => 1 - (1 - x) ** 4;
export class Foot {
  constructor(el, { calm = false, top } = {}) {
    this.calm = calm; this.el = el; this.word = el.querySelector(".word11"); this.lit = el.querySelector(".lit11"); const canvas = this.canvas = el.querySelector("canvas"); this.sky = new Sky(canvas, 10, 10); Object.assign(this.sky, { sparks: false, calm, energy: .4, light: themes.midnight.light });
    this.at = [0, 0]; this.spread = 0; this.much = 0; this.time = -1; this.word.onclick = e => { e.preventDefault(); this.sky.burst(); (top ?? (() => scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" })))(); };
    this.word.onpointermove = e => { if (e.pointerType === "touch" || calm) return; const b = this.word.getBoundingClientRect(); this.mouse = [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]; }; this.word.onpointerleave = () => this.mouse = null; this.word.onfocus = () => this.sky.burst();
    new ResizeObserver(() => this.size()).observe(this.word); this.size(); this.word.classList.add("on11");
    new IntersectionObserver(([e]) => { this.sees = e.isIntersecting; if (this.sees && !this.runs) { this.runs = true; this.before = performance.now(); requestAnimationFrame(t => this.frame(t)); } if (e.intersectionRatio > .42 && this.time < 0) this.time = calm ? 9 : 0; }, { threshold: [0, .2, .42, .6] }).observe(this.word);
  }
  size() { const { box, star } = word, w = this.word.clientWidth, k = w / box[2]; if (!w) return; this.w = w; this.h = this.word.clientHeight; this.home = [(star.x - box[0]) * k, (star.y - box[1]) * k]; const big = star.size * k * 1.42; this.half = Math.max(70, big * 1.3); this.canvas.style.width = this.canvas.style.height = this.half * 2 + "px"; this.sky.dots = Math.min(2, devicePixelRatio || 1); this.sky.resize(this.half * 2, this.half * 2); this.sky.at = { x: this.half, y: this.half, size: big }; this.sky.first = false; if (!this.mouse) this.at = [...this.home]; }
  frame(now) {
    if (!this.sees) { this.runs = false; return; } requestAnimationFrame(t => this.frame(t)); const step = clamp((now - this.before) / 1000, 0, .05); this.before = now; if (this.time >= 0) this.time += step;
    // Down in a bow, a little too low, and back up to its place.
    const t = clamp(this.time / 1.15), k = out(t), sway = Math.sin(Math.PI * k) * this.w * .10, x = this.home[0] + (1 - k) * this.w * .30 - sway, y = this.home[1] - (1 - k) * Math.max(260, this.h * 1.1) + Math.sin(clamp((t - .55) / .45) * Math.PI) * this.half * .10, size = .35 + .65 * k;
    if (t > .62 && !this.landed) { this.landed = true; if (!this.calm) this.sky.burst(); this.lands = this.time; }
    this.canvas.style.transform = `translate(${(x - this.half).toFixed(1)}px, ${(y - this.half).toFixed(1)}px) scale(${size.toFixed(3)})`; this.canvas.style.opacity = this.time < 0 ? 0 : clamp(t * 5); this.sky.energy = this.mouse ? .7 : .4; this.sky.draw(step);
    // The light: one wave through all the letters when it lands, and then a warm place around the star.
    const since = this.landed ? this.time - this.lands : -1, wave = since < 0 ? 0 : Math.exp(-since * 1.15) * clamp(since * 3.4), to = this.mouse ? [this.mouse[0] * this.w, this.mouse[1] * this.h] : this.home, ease = 1 - Math.exp(-step * (this.mouse ? 10 : 4)); this.at = this.at.map((v, i) => v + (to[i] - v) * ease);
    this.much += ((this.landed ? 1 : 0) - this.much) * (1 - Math.exp(-step * 6)); const far = this.w * (.36 + .85 * wave + (this.mouse ? .02 : 0)), s = this.lit.style, mark = [this.at[0], this.at[1], far, this.much].map(v => v.toFixed(2)).join(); if (mark === this.mark) return; this.mark = mark;
    s.setProperty("--x", this.at[0].toFixed(1) + "px"); s.setProperty("--y", this.at[1].toFixed(1) + "px"); s.setProperty("--far", far.toFixed(1) + "px"); s.setProperty("--much", this.much.toFixed(3));
  }
}
