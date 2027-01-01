// The end of the page: Friday's name in thick glass, on the desk. The star is its only light. Blender drew the desk once for every place the star can be at, so wherever the star goes, the light and the shadows are right.
import { Sky } from "./sky.js";
import { name } from "./end.js";
import { themes } from "./look.js";
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), { star, home, box } = name, last = star.length - 1, gap = (star[last][0] - star[0][0]) / last, from = new URL("../assets/end/", import.meta.url).href;
/// Where the star is, in the picture, at place `at`. Past the last place it goes up and out of the picture.
const place = at => { const i = clamp(Math.floor(at), 0, last - 1), t = clamp(at - i), s = t * t * (3 - 2 * t), past = at > last ? at - last : at < 0 ? -at : 0; return [star[0][0] + at * gap, star[i][1] + (star[i + 1][1] - star[i][1]) * s - past * past * .035]; };
export class Foot {
  constructor(el, { calm = false, top } = {}) {
    this.calm = calm; this.el = el.querySelector(".name11"); this.glass = el.querySelector(".glass11"); const canvas = this.canvas = this.el.querySelector("canvas"); this.sky = new Sky(canvas, 10, 10); Object.assign(this.sky, { sparks: false, calm, energy: .4, light: themes.midnight.light });
    const [dark, here] = this.glass.children; this.dark = dark; this.all = []; this.all[home] = here; this.at = calm ? home : last + 4; this.speed = 0; this.time = -1; this.lit = 0; this.el.classList.add("on11");
    this.el.onclick = e => { e.preventDefault(); this.sky.burst(); (top ?? (() => scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" })))(); }; this.el.onfocus = () => this.sky.burst();
    // The star goes where the mouse is, or the finger, and back to its i afterwards.
    const goes = e => { if (calm || !this.w) return; clearTimeout(this.rests); const b = this.el.getBoundingClientRect(); this.want = clamp(((e.clientX - b.left - b.width / 2) / this.u + .026 - star[0][0]) / gap, -.4, last + .4); }, rests = long => () => { clearTimeout(this.rests); this.rests = setTimeout(() => this.want = null, long); };
    this.el.onpointermove = goes; this.el.onpointerdown = goes; this.el.onpointerleave = rests(120); this.el.onpointercancel = rests(500); this.el.onpointerup = e => { if (e.pointerType === "touch") rests(900)(); };
    new ResizeObserver(() => this.size()).observe(this.el); this.size();
    new IntersectionObserver(([e]) => { if (e.isIntersecting) this.load(); }, { rootMargin: "60% 0px" }).observe(this.el);
    new IntersectionObserver(([e]) => { this.sees = e.isIntersecting; if (this.sees && !this.runs) { this.runs = true; this.before = performance.now(); requestAnimationFrame(t => this.frame(t)); } if (e.intersectionRatio > .46) this.near = true; }, { threshold: [0, .2, .46, .6] }).observe(this.el);
  }
  /// The pictures come when you get near: first those the star flies over on its way in.
  async load() {
    if (this.loads) return; this.loads = true; const { dark } = this, ready = async img => { img.loading = "eager"; try { await img.decode(); } catch { await new Promise(ok => { if (img.complete) ok(); else img.onload = img.onerror = ok; }); } img.there = img.naturalWidth > 0; };
    await Promise.all([ready(dark), ready(this.all[home])]); if (this.calm) { this.full = true; return; } const big = dark.currentSrc.includes("-2."), make = i => { const img = new Image(); img.alt = ""; img.src = `${from}${String(i).padStart(2, "0")}-${big ? 2 : 1}.webp`; this.all[i] = img; return ready(img); };
    await Promise.all(Array.from({ length: last - home }, (_, i) => make(last - i))); this.put(); this.full = true; await Promise.all(Array.from({ length: home }, (_, i) => make(home - 1 - i))); this.put();
  }
  /// In the order of their places, so that the picture of the next place always lies over this one.
  put() { const some = this.all.filter(x => x?.there); some.forEach(x => { if (x.parentNode !== this.glass || x === this.all[home]) this.glass.append(x); }); some.sort((a, b) => this.all.indexOf(a) - this.all.indexOf(b)).forEach(x => this.glass.append(x)); }
  size() { const w = this.el.clientWidth, h = this.el.clientHeight; if (!w || !h) return; this.w = w; this.u = h / (box[2] + box[3]); const big = this.u * .96; this.half = Math.max(64, big * 1.3); this.canvas.style.width = this.canvas.style.height = this.half * 2 + "px"; this.sky.dots = Math.min(2, devicePixelRatio || 1); this.sky.resize(this.half * 2, this.half * 2); this.sky.at = { x: this.half, y: this.half, size: big }; this.sky.first = false; this.mark = ""; }
  /// The desk with the star between two places: one picture, and the next one half through it.
  show() {
    const at = clamp(this.at, 0, last), i = Math.min(Math.floor(at), last - 1), f = at - i, near = k => { for (let d = 0; d <= last; d++) { if (this.all[k + d]?.there) return this.all[k + d]; if (this.all[k - d]?.there) return this.all[k - d]; } }, a = near(i), b = near(i + 1), mark = `${i} ${f.toFixed(3)} ${this.lit.toFixed(3)}`; if (mark === this.mark || !a) return; this.mark = mark;
    const l = this.lit, over = a === b ? 0 : l * f, under = a === b ? l : over >= 1 ? 1 : l * (1 - f) / (1 - l * f); for (const x of this.all) { if (!x?.there) continue; const o = x === a ? under : x === b ? over : 0; if (x.much === o) continue; x.much = o; x.style.opacity = o.toFixed(3); x.style.visibility = o > .001 ? "visible" : "hidden"; }
  }
  frame(now) {
    if (!this.sees) { this.runs = false; return; } requestAnimationFrame(t => this.frame(t)); const step = clamp((now - this.before) / 1000, 0, .05); this.before = now; if (this.near && this.full && this.time < 0) { this.time = 0; this.start = this.at; } if (this.time >= 0) this.time += step;
    // It comes in from the right, over every letter, and lands as the dot of the i. Whoever wants it earlier gets it.
    const long = 2.5, t = clamp(this.time / long), flies = t < 1 && !this.calm && this.want == null && !this.landed;
    if (flies) { const k = t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2; if (this.time >= 0) { const was = this.at; this.at = this.start + (home - this.start) * (1 - (1 - k) ** 1.25); this.speed = step ? (this.at - was) / step : 0; } }
    else { const w = this.want == null ? 4.6 : 9.5, to = this.want ?? home; this.speed += (-2 * w * this.speed - w * w * (this.at - to)) * step; this.at += this.speed * step; if (Math.abs(this.at - to) < .002 && Math.abs(this.speed) < .01) { this.at = to; this.speed = 0; } }
    if (!this.landed && this.time >= 0 && Math.abs(this.at - home) < .06 && this.want == null) { this.landed = true; if (!this.calm) this.sky.burst(); }
    const shines = this.time < 0 ? 0 : clamp(1 - Math.max(this.at - last - .4, -this.at - .6, 0) / 3); this.lit += (shines - this.lit) * (1 - Math.exp(-step * (this.calm ? 30 : 7)));
    const [x, y] = place(this.at), X = this.w / 2 + (x - .026) * this.u, Y = (y + box[2]) * this.u; this.canvas.style.transform = `translate(${(X - this.half).toFixed(1)}px, ${(Y - this.half).toFixed(1)}px)`; this.canvas.style.opacity = this.time < 0 ? 0 : clamp(this.time * 4).toFixed(2); this.sky.energy = this.want == null ? .4 : .7; this.show(); this.sky.draw(step);
  }
}
