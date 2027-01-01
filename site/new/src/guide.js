// The star on its way through the page. It is the one on the Mac's screen: when the next part comes up, it leaves the screen, flies behind the headline, and lands in the sentence that was asked. From there it goes down onto the line of the trip (src/steps.js).
// It hangs on the scrolling and not on a clock, so it flies back the same way, and stops in the air when you stop.
import { h } from "./dom.js";
import { Sky } from "./sky.js";
import { settings, themes } from "./look.js";
import { clamp, smooth } from "./plan.js";
/// Half the width of its canvas, which goes along with it: a canvas as big as the page would cost ten times the memory.
const R = 210, part = (v, a, b) => clamp((v - a) / (b - a)), mix = (a, b, k) => a + (b - a) * k;
/// A soft line through some points that never swings out past them. `s` goes up from point to point.
const along = (s, all) => {
  const slope = i => (all[i + 1][1] - all[i][1]) / (all[i + 1][0] - all[i][0]), lean = i => { if (i === 0 || i === all.length - 1) return 0; const a = slope(i - 1), b = slope(i); return a * b <= 0 ? 0 : 2 * a * b / (a + b); };
  let i = 0; while (i < all.length - 2 && s > all[i + 1][0]) i++; const [x0, y0] = all[i], [x1, y1] = all[i + 1], w = x1 - x0, t = clamp((s - x0) / w), u = 1 - t; return y0 * (1 + 2 * t) * u * u + lean(i) * w * t * u * u + y1 * t * t * (3 - 2 * t) - lean(i + 1) * w * t * t * u;
};

export class Guide {
  constructor(page) {
    this.page = page; this.canvas = h("canvas.guide", { "aria-hidden": "true" }); document.querySelector("main").append(this.canvas); this.canvas.style.width = this.canvas.style.height = R * 2 + "px"; this.pen = this.canvas.getContext("2d");
    this.sky = new Sky(this.canvas, R * 2, R * 2); Object.assign(this.sky, { dots: Math.min(2, devicePixelRatio || 1), light: themes[settings.theme].light, at: { x: R, y: R, size: 100 } });
    this.asked = document.querySelector(".asked"); this.mark = this.asked.querySelector("svg"); this.way = []; this.own = 0; this.t = 0; document.documentElement.classList.add("guided"); page.steps.guided = true; this.resize();
  }
  /// Its way down the page. It may go behind the headline, but not through the small text: it goes through the gap between the two columns, or along the edge where there is only one.
  /// All in how far you have scrolled: when the small text comes up to it, when that is above it, and when it lands.
  resize() {
    const W = innerWidth, H = innerHeight, Y = scrollY, [a, b] = [...document.querySelectorAll(".tells2 p")].map(e => e.getBoundingClientRect()), two = b.left > a.right, side = W - b.right, box = this.asked.parentElement.getBoundingClientRect(), mark = this.mark.getBoundingClientRect();
    this.gap = two ? [(a.right + b.left) / 2 + 14, (a.right + b.left) / 2 - 20] : [W - side * .6, W - side * .8]; this.to = mark.left + mark.width / 2; this.meets = a.top + Y - H * .47; this.past = Math.max(a.bottom, b.bottom) + Y + 20 - H * .52; this.lands = Math.max(this.past + H * .2, box.top + Y + this.asked.offsetHeight / 2 - H * .34); this.down = box.top + Y + this.asked.offsetHeight / 2 - this.lands;
  }
  /// Where the star of the Mac is right now, and how big: [x, y, size].
  home() { const { screen } = this.page, b = screen.canvas.getBoundingClientRect(), { now, w, h } = screen.sky, k = b.width / w; return [b.left + now.x * k, b.top + now.y / h * b.height, now.size * k]; }
  /// It leaves when the edge of the sheet is close under it. While a task runs, the star has work to do on the Mac. Then this one rises from the edge of the sheet instead.
  frame(step) {
    const { page, sky, asked } = this, W = innerWidth, H = innerHeight, y = scrollY, desk = page.screen && page.show; if (y < H * .04 || y > this.lands) { this.set(y > this.lands ? 1 : 0); this.rest(step); return; }
    const free = desk && page.show.state.phase === "rest" && !page.show.away && page.show.split.at < .01, edge = H - y, from = desk ? this.home() : [W * .7, H * .33, 90]; this.own += ((free ? 1 : 0) - this.own) * (this.t <= 0 ? 1 : 1 - Math.exp(-step * 6));
    const leaves = H - from[1] - H * .19, t = clamp((y - leaves) / (this.lands - leaves)), { own } = this; this.set(t); if (t <= 0 || t >= 1) { this.rest(step); return; }
    // Up and out of the screen, behind the headline, past the small text, and into the sentence.
    const a = [mix(W * .72, from[0], own), mix(Math.max(edge - 10, H * .2), from[1], own)], meets = Math.max(this.meets, leaves + H * .12), past = Math.max(this.past, meets + H * .05), at = [along(y, [[leaves, a[0]], [meets, this.gap[0]], [past, this.gap[1]], [this.lands, this.to]]), along(y, [[leaves, a[1]], [meets, H * .47], [past, H * .52], [this.lands, this.down]])];
    const was = this.at ?? at, gone = [at[0] - was[0], at[1] - was[1]], fast = Math.hypot(...gone) / Math.max(step, .004); this.at = at; this.fast = (this.fast ?? 0) + (fast - (this.fast ?? 0)) * (1 - Math.exp(-step * 9));
    sky.at.size = sky.now.size = mix(mix(70, from[2], own), this.mark.clientWidth / 24 * 132, smooth(part(t, 0, .6))) * (1 + .22 * Math.sin(Math.PI * t)); sky.energy = .34 + Math.min(.5, this.fast / 2600); this.shown = own > .5 ? part(t, 0, .07) : part(t, .06, .2); this.see(this.shown);
    // Its sparks and its light stay where they were on the page, while it goes on.
    const down = gone[1] + y - (this.y ?? y); this.y = y; for (const one of sky.dust) { one.x -= gone[0]; one.y -= down; } sky.draw(step); this.tail([at[0], at[1] + y]); this.soft(); this.canvas.style.transform = `translate3d(${(at[0] - R).toFixed(2)}px, ${(at[1] - R).toFixed(2)}px, 0)`;
  }
  /// How far it is. On the Mac there is then no star, and in the sentence there is one only when it has landed.
  set(t) {
    const { page, asked } = this, sky = page.screen?.sky; if (sky) sky.away = this.own * part(t, 0, .07); this.t = t; const has = t >= 1 && !(page.steps.hop > .12); if (has !== this.has) { this.has = has; asked.classList.toggle("has", has); }
  }
  see(much) { if (much === this.much) return; this.much = much; this.canvas.style.opacity = much.toFixed(3); this.canvas.style.display = much ? "block" : ""; }
  /// Landed, or back on the Mac: what is left of its light goes out.
  rest(step) {
    if (!this.at) return; if (this.t <= 0) { this.see(0); this.at = null; this.way = []; this.sky.dust = []; return; }
    const b = this.mark.getBoundingClientRect(); this.shown *= Math.exp(-step * 7); if (this.shown < .01) { this.see(0); this.at = null; this.way = []; this.sky.dust = []; return; } this.see(this.shown); const down = scrollY - (this.y ?? scrollY); this.y = scrollY; for (const one of this.sky.dust) one.y -= down; this.sky.energy = .2; this.sky.draw(step); this.soft(); this.canvas.style.transform = `translate3d(${(b.left + b.width / 2 - R).toFixed(2)}px, ${(b.top + b.height / 2 - R).toFixed(2)}px, 0)`;
  }
  /// Towards the edge of its canvas everything gets fainter, so that you never see where that ends.
  soft() {
    const { pen, sky } = this, g = this.edge ??= (() => { const g = pen.createRadialGradient(R, R, R * .62, R, R, R); g.addColorStop(0, "#000"); g.addColorStop(1, "transparent"); return g; })(); pen.setTransform(sky.dots, 0, 0, sky.dots, 0, 0); pen.globalCompositeOperation = "destination-in"; pen.fillStyle = g; pen.fillRect(0, 0, R * 2, R * 2); pen.globalCompositeOperation = "source-over";
  }
  /// The way it came, as a line of light that gets thinner and fades.
  tail(at) {
    const { way, pen, sky } = this, now = performance.now(), c = a => `rgb(${sky.shown.map(v => Math.round(v * 255)).join(" ")} / ${a.toFixed(3)})`; way.push([at[0], at[1], now]); while (way.length && now - way[0][2] > 480) way.shift(); if (way.length < 3) return; const d = sky.dots; pen.setTransform(d, 0, 0, d, (R - at[0]) * d, (R - at[1]) * d); pen.globalCompositeOperation = "destination-over"; pen.lineCap = "round";
    for (let i = 1; i < way.length; i++) { const a = way[i - 1], b = way[i], long = Math.hypot(b[0] - a[0], b[1] - a[1]); if (long < .4) continue; const k = i / way.length * clamp(1 - Math.hypot(a[0] - at[0], a[1] - at[1]) / (R * .96)); for (const [wide, much] of [[2.2, .8], [11, .12]]) { pen.strokeStyle = c(much * k * k); pen.lineWidth = Math.max(.4, wide * k); pen.beginPath(); pen.moveTo(a[0], a[1]); pen.lineTo(b[0], b[1]); pen.stroke(); } } pen.globalCompositeOperation = "source-over";
  }
}
