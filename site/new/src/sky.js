// Friday's star at rest and at work, its sparks, and the weather. Drawn on one canvas behind the words.
import { css } from "./look.js";
const TAU = Math.PI * 2, wave = (d, k) => Math.abs(Math.sin(d * k));
const rays = Array.from({ length: 34 }, (_, d) => ({ angle: d / 34 * TAU + Math.sin(d * 7.3) * .12, phase: d * 2.39, size: .5 + .5 * wave(d, 3.1) }));
import { starPath } from "./path.js";
export { starPath };
const star = new Path2D(starPath), rnd = (a = 1, b = 0) => b + Math.random() * (a - b);

/// `at` says where the star is: { x, y, size }. All in the units of the screen it lies on.
export class Sky {
  constructor(canvas, w, h) { this.canvas = canvas; this.c = canvas.getContext("2d"); this.w = w; this.h = h; this.light = [.55, .8, 1]; this.shown = [...this.light]; this.at = { x: w / 2, y: h / 2, size: 200 }; this.now = { ...this.at }; this.energy = .42; this.lively = .42; this.flare = 0; this.time = rnd(50); this.weather = "none"; this.night = true; this.sparks = true; this.calm = false; this.away = 0; this.dust = []; this.things = []; this.dots = 2; }
  resize(w, h) { this.w = w; this.h = h; this.sized = false; }
  burst() { this.flare = 1; }
  draw(step) {
    const { c, canvas, w, h } = this; if (!this.sized) { canvas.width = Math.round(w * this.dots); canvas.height = Math.round(h * this.dots); this.sized = true; }
    c.setTransform(this.dots, 0, 0, this.dots, 0, 0); c.clearRect(0, 0, w, h); this.time += this.calm ? 0 : step;
    const k = 1 - Math.exp(-step * 7); for (const n of ["x", "y", "size"]) this.now[n] += (this.at[n] - this.now[n]) * (this.first ? k : 1); this.first = true;
    this.shown = this.shown.map((v, i) => v + (this.light[i] - v) * k); this.lively += (this.energy - this.lively) * k; this.flare *= Math.exp(-step * 3.2);
    if (this.weather !== "none") this.fall(step);
    const { x, y } = this.now, size = this.now.size * (1 - this.away), { night, flare } = this, light = this.shown, e = Math.min(1.25, this.lively + flare * .5), u = size / 46; if (size < 2) return;
    c.save(); c.translate(x, y);
    // By day the star needs a piece of night behind it.
    if (!night) { const g = c.createRadialGradient(0, 0, 0, 0, 0, 18 * u); g.addColorStop(0, css(light.map(v => v * .32), .88)); g.addColorStop(.6, css(light.map(v => v * .5), .4)); g.addColorStop(1, css(light, 0)); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 18 * u, 0, TAU); c.fill(); }
    c.globalCompositeOperation = "lighter";
    const wide = (night ? 46 : 20) * u * (.7 + .3 * e), halo = c.createRadialGradient(0, 0, 0, 0, 0, wide); halo.addColorStop(0, css(light, night ? .62 : .5)); halo.addColorStop(.16, css(light, .30)); halo.addColorStop(.45, css(light, .09)); halo.addColorStop(1, css(light, 0)); c.fillStyle = halo; c.fillRect(-wide, -wide, wide * 2, wide * 2);
    // The long thin cross of light.
    for (const [a, b] of [[36 * u, .22 * u], [.22 * u, 23 * u]]) { const g = c.createRadialGradient(0, 0, 0, 0, 0, Math.max(a, b)); g.addColorStop(0, css(light, .5 + .3 * flare)); g.addColorStop(1, css(light, 0)); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, a, b, 0, 0, TAU); c.fill(); }
    const reach = (3 + 13 * e) / 16 * 21 * u; c.lineCap = "round"; c.lineWidth = Math.max(.5, .62 * u);
    for (const one of rays) { const long = reach * one.size * (.5 + .5 * Math.abs(Math.sin(this.time * 1.9 * one.size + one.phase))), X = Math.cos(one.angle) * long, Y = Math.sin(one.angle) * long, g = c.createLinearGradient(0, 0, X, Y); g.addColorStop(0, "rgb(255 255 255 / .9)"); g.addColorStop(.35, css(light.map(v => v + (1 - v) * .4), .7)); g.addColorStop(1, css(light, 0)); c.strokeStyle = g; c.beginPath(); c.moveTo(0, 0); c.lineTo(X, Y); c.stroke(); }
    if (this.sparks && !this.calm) {
      const much = (night ? 26 : 12) * (.6 + e) + flare * 60; for (let i = 0; i < much * step * 1.6 || (flare > .8 && i < 9); i++) { const a = rnd(TAU), v = rnd(26, 7) * u * (.35 + flare * 1.3); this.dust.push({ x: Math.cos(a) * 3 * u, y: Math.sin(a) * 3 * u, vx: Math.cos(a) * v, vy: Math.sin(a) * v, age: 0, life: rnd(5.2, 1.8), size: rnd(1.5, .4) * Math.max(.7, Math.min(1.5, u * .28)), four: Math.random() > .72 }); }
      this.dust = this.dust.filter(d => (d.age += step) < d.life); for (const d of this.dust) { d.x += d.vx * step; d.y += d.vy * step; d.vx *= 1 - step * .35; d.vy *= 1 - step * .35; const a = Math.sin(d.age / d.life * Math.PI) * .85; c.fillStyle = css(light.map(v => v + (1 - v) * .5), a); if (d.four) { c.save(); c.translate(d.x, d.y); c.scale(d.size * .19, d.size * .19); c.translate(-17, -17); c.fill(star); c.restore(); } else { c.beginPath(); c.arc(d.x, d.y, d.size * .6, 0, TAU); c.fill(); } }
    } else this.dust = [];
    c.globalCompositeOperation = "source-over"; const core = (7 + 4 * e) * u; c.shadowColor = "rgb(255 255 255 / .85)"; c.shadowBlur = 2.6 * u * this.dots; c.fillStyle = "#fff"; c.scale(core / 34, core / 34); c.translate(-17, -17); c.fill(star); c.restore();
  }

  /// What falls or drifts through the window.
  fall(step) {
    const { c, w, h, weather: kind, night, time } = this, many = { snow: 54, blossom: 22, autumn: 17, rain: 64, sun: 26, eerie: 7 }[kind];
    if (this.kind !== kind) { this.kind = kind; this.things = Array.from({ length: many }, () => ({ x: rnd(w), y: rnd(h), z: rnd(1), p: rnd(TAU), s: rnd(1, .5) })); }
    c.save(); this.thinned = (this.thinned ?? 1) + ((this.thin ?? 1) - (this.thinned ?? 1)) * Math.min(1, step * 4); c.globalAlpha = this.thinned;
    if (kind === "sun") { const g = c.createRadialGradient(w * .92, -h * .12, 0, w * .92, -h * .12, w * .95); g.addColorStop(0, `rgb(255 214 140 / ${night ? .34 : .55})`); g.addColorStop(.5, `rgb(255 190 110 / ${night ? .08 : .16})`); g.addColorStop(1, "rgb(255 190 110 / 0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.translate(w * .92, -h * .12); for (let i = 0; i < 7; i++) { const a = 1.75 + i * .16 + Math.sin(time * .22 + i) * .035; c.fillStyle = `rgb(255 220 160 / ${.030 + .018 * Math.sin(time * .5 + i * 2)})`; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * w * 1.3, Math.sin(a) * w * 1.3); c.lineTo(Math.cos(a + .07) * w * 1.3, Math.sin(a + .07) * w * 1.3); c.fill(); } c.setTransform(this.dots, 0, 0, this.dots, 0, 0); }
    for (const t of this.things) {
      const d = this.calm ? 0 : step;
      if (kind === "snow") { t.y += (11 + 21 * t.z) * d; t.x += Math.sin(time * .7 + t.p) * 6 * d; c.fillStyle = night ? `rgb(255 255 255 / ${.22 + .5 * t.z})` : `rgb(90 130 190 / ${.18 + .3 * t.z})`; c.beginPath(); c.arc(t.x, t.y, .7 + 1.7 * t.z * t.s, 0, TAU); c.fill(); }
      else if (kind === "blossom" || kind === "autumn") { const leaf = kind === "autumn"; t.y += (13 + 16 * t.z) * d; t.x += (8 + Math.sin(time * .9 + t.p) * 14) * d; const turn = time * (.5 + t.s * .8) + t.p; c.save(); c.translate(t.x, t.y); c.rotate(turn); c.scale(1, .35 + .65 * Math.abs(Math.cos(turn * 1.3))); const s = (leaf ? 4.6 : 3.4) * (.6 + t.z * .7); c.fillStyle = leaf ? ["#d9822b", "#b9502a", "#e0b04a"][Math.floor(t.s * 5.9) % 3] : ["#ffc6da", "#ffb0cb", "#ffe0ea"][Math.floor(t.s * 5.9) % 3]; c.globalAlpha = .45 + .45 * t.z; c.beginPath(); if (leaf) { c.moveTo(-s * 1.4, 0); c.quadraticCurveTo(0, -s * 1.1, s * 1.5, 0); c.quadraticCurveTo(0, s * 1.1, -s * 1.4, 0); } else { c.moveTo(-s, 0); c.bezierCurveTo(-s * .6, -s, s * .7, -s * .9, s, -.2 * s); c.lineTo(s * .72, 0); c.lineTo(s, .2 * s); c.bezierCurveTo(s * .7, s * .9, -s * .6, s, -s, 0); } c.fill(); c.restore(); }
      else if (kind === "rain") { t.y += (330 + 260 * t.z) * d; t.x -= 34 * d; c.strokeStyle = night ? `rgb(190 220 255 / ${.10 + .24 * t.z})` : `rgb(60 100 160 / ${.12 + .22 * t.z})`; c.lineWidth = .5 + .6 * t.z; c.beginPath(); c.moveTo(t.x, t.y); c.lineTo(t.x + 1.4, t.y - 9 - 12 * t.z); c.stroke(); }
      else if (kind === "sun") { t.y -= 5 * d * t.s; t.x += Math.sin(time * .4 + t.p) * 5 * d; c.fillStyle = `rgb(255 226 170 / ${(.18 + .34 * t.z) * (.5 + .5 * Math.sin(time * 1.1 + t.p))})`; c.beginPath(); c.arc(t.x, t.y, .8 + t.z * 1.4, 0, TAU); c.fill(); }
      else { t.x += (4 + 7 * t.z) * d; const r = 90 + 90 * t.s, X = (t.x % (w + r * 2)) - r, Y = h * (.45 + .5 * t.z) + Math.sin(time * .2 + t.p) * 16, g = c.createRadialGradient(X, Y, 0, X, Y, r); g.addColorStop(0, t.s > .75 ? "rgb(96 230 160 / .12)" : "rgb(140 110 230 / .14)"); g.addColorStop(1, "rgb(0 0 0 / 0)"); c.fillStyle = g; c.fillRect(X - r, Y - r, r * 2, r * 2); continue; }
      if (t.y > h + 12) { t.y = -10; t.x = rnd(w); } if (t.y < -14) { t.y = h + 8; t.x = rnd(w); } if (t.x > w + 12) t.x = -8; if (t.x < -12) t.x = w + 8;
    } c.restore();
  }
}

/// A wallpaper of our own: long ribbons of light, in one colour. The iPhone has the same one in its own colour.
export function paper(w, h, light, deep, seed = 1, dots = 2) {
  const canvas = document.createElement("canvas"); canvas.width = w * dots; canvas.height = h * dots; const c = canvas.getContext("2d"); c.scale(dots, dots); const g = c.createLinearGradient(0, 0, w * .4, h); g.addColorStop(0, css(deep.map(v => v * .20))); g.addColorStop(.55, css(deep.map(v => v * .55))); g.addColorStop(1, css(deep.map(v => v * .12))); c.fillStyle = g; c.fillRect(0, 0, w, h);
  let s = seed; const next = () => (s = (s * 16807) % 2147483647) / 2147483647; next();
  for (let i = 0; i < 6; i++) {
    const t = i / 5, y = h * (-.02 + t * .92), lift = h * (.34 - .22 * next()), p = new Path2D(), a = [-.1 * w, y + lift * (next() - .1)], b = [w * 1.1, y - lift * (next() - .2)];
    p.moveTo(...a); p.bezierCurveTo(w * (.22 + .2 * next()), y - lift * 1.25, w * (.5 + .2 * next()), y + lift * 1.35, ...b); const edge = new Path2D(p); p.lineTo(w * 1.1, h * 1.2); p.lineTo(-.1 * w, h * 1.2); p.closePath();
    const f = c.createLinearGradient(w * next() * .5, y - lift, w * (.5 + next() * .5), y + h * .55), tone = deep.map((v, j) => v * (.55 + .5 * t) + light[j] * .16 * next()); f.addColorStop(0, css(tone, .95)); f.addColorStop(.35, css(tone.map(v => v * .5), .92)); f.addColorStop(1, css(deep.map(v => v * .08), .96)); c.fillStyle = f; c.shadowColor = "rgb(0 0 0 / .5)"; c.shadowBlur = 38 * dots; c.shadowOffsetY = -7 * dots; c.fill(p); c.shadowColor = "transparent"; c.shadowOffsetY = 0;
    const shine = c.createLinearGradient(0, 0, w, 0); shine.addColorStop(0, css(light, 0)); shine.addColorStop(.25 + .4 * next(), css(light.map(v => v + (1 - v) * .4), .85)); shine.addColorStop(1, css(light, .05)); c.strokeStyle = shine; c.globalCompositeOperation = "lighter"; for (const [wide, a] of [[26, .05], [9, .11], [2.6, .22], [.9, .8]]) { c.globalAlpha = a; c.lineWidth = wide; c.stroke(edge); } c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
  }
  return canvas;
}
/// The same picture out of focus: what shines through the glass of a window.
export function blurred(canvas, w = 90) { const h = Math.round(canvas.height / canvas.width * w), a = document.createElement("canvas"); a.width = w; a.height = h; const c = a.getContext("2d"); c.imageSmoothingQuality = "high"; c.drawImage(canvas, 0, 0, w, h); const b = document.createElement("canvas"); b.width = 24; b.height = Math.round(h / w * 24); b.getContext("2d").drawImage(a, 0, 0, b.width, b.height); c.drawImage(b, 0, 0, w, h); return a; }
