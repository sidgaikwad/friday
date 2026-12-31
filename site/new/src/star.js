// Friday's star, as it flies over the page: to a button, from window to window, from the Mac to the iPhone.
import { starPath } from "./sky.js";
import { settings, themes } from "./look.js";
const clamp = x => Math.min(1, Math.max(0, x)), shape = new Path2D(starPath);
export class Star {
  constructor(canvas, box, clock) { this.clock = clock; this.way = []; this.flash = 0; this.canvas = canvas; this.pen = canvas.getContext("2d"); this.box = box; this.at = null; this.bits = []; this.much = 0; this.calm = false; }
  resize() { const c = this.canvas; this.dots = Math.min(2, devicePixelRatio || 1); c.width = this.box.clientWidth * this.dots; c.height = this.box.clientHeight * this.dots; }
  /// The middle of something on the page, or a place that is worked out anew in every frame. What has left the page keeps the star where it was.
  spot(to) { if (typeof to === "function") return to(); const a = to.getBoundingClientRect(), b = this.box.getBoundingClientRect(); if (!a.width && !a.height && this.at) return [...this.at]; return [a.left + a.width / 2 - b.left, a.top + a.height / 2 - b.top]; }
  show(where) { this.at = this.spot(where); this.on = where; this.want = 1; }
  hide() { this.want = 0; }
  go(to, long = 430, arc = .16) { if (!this.at || !this.want) { this.at = this.at && this.much > .1 ? this.at : this.spot(to); } this.want = 1; this.path = { from: [...this.at], to, start: performance.now(), long, arc }; }
  /// Flies to something, and presses it if it is a button.
  async touch(el, signal, { press = true, long = 480, arc = .2 } = {}) { if (!el) return; const { clock } = this; if (clock.speed === Infinity) { this.at = null; this.on = el; return; } this.go(el, this.calm ? 1 : long / clock.speed, arc); await clock.nap(this.calm ? 60 : long + 10, signal); this.flash = 1; if (!press) return; this.ring = performance.now(); el.classList.add("pressed"); setTimeout(() => el.classList.remove("pressed"), 300); await clock.nap(this.calm ? 40 : 150, signal); }
  draw(now, step) {
    const { pen, bits, dots, box } = this; this.much += ((this.want ?? 0) - this.much) * (1 - Math.exp(-step * 11)); if (this.much < .01 && !this.want && !bits.length) { if (this.used) { pen.setTransform(1, 0, 0, 1, 0, 0); pen.clearRect(0, 0, this.canvas.width, this.canvas.height); this.used = false; } return null; } if (!this.at) return null;
    this.used = true; pen.setTransform(dots, 0, 0, dots, 0, 0); pen.clearRect(0, 0, box.clientWidth, box.clientHeight); pen.globalCompositeOperation = "lighter"; const light = themes[settings.theme].light, c = a => `rgb(${light.map(v => Math.round(v * 255)).join(" ")} / ${a})`, p = this.path; let fast = 0;
    if (p) { const t = clamp((now - p.start) / p.long), k = t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2, a = p.from, b = this.spot(p.to), long = Math.hypot(b[0] - a[0], b[1] - a[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - long * p.arc], q = n => (1 - k) ** 2 * a[n] + 2 * k * (1 - k) * m[n] + k * k * b[n]; this.at = [q(0), q(1)]; fast = Math.sin(Math.PI * t) * Math.min(1, long / 260); if (t >= 1) { this.on = p.to; this.path = null; } } else if (this.on) { const s = this.spot(this.on); this.at = [this.at[0] + (s[0] - this.at[0]) * Math.min(1, step * 18), this.at[1] + (s[1] - this.at[1]) * Math.min(1, step * 18)]; }
    const [x, y] = this.at; this.flash *= Math.exp(-step * 4.2); const size = (15 + 17 * fast + 15 * this.flash) * (.4 + .6 * this.much);
    // The way it came, as a thin line of light that fades.
    this.way.push({ x, y, t: now }); while (this.way.length && now - this.way[0].t > 420) this.way.shift(); if (this.way.length > 2 && !this.calm) { pen.lineCap = "round"; for (let i = 1; i < this.way.length; i++) { const a = this.way[i - 1], b = this.way[i], k = i / this.way.length; if (Math.hypot(b.x - a.x, b.y - a.y) < .3) continue; for (const [wide, much] of [[9, .10], [1.8, .85]]) { pen.strokeStyle = c(much * k * k * this.much); pen.lineWidth = wide * k; pen.beginPath(); pen.moveTo(a.x, a.y); pen.lineTo(b.x, b.y); pen.stroke(); } } }
    if (this.flash > .03) { pen.globalAlpha = this.flash * this.much; for (const [wide, tall] of [[size * 7.5, 1.5], [1.3, size * 3.6]]) { const f = pen.createRadialGradient(0, 0, 0, 0, 0, 1); f.addColorStop(0, c(.95)); f.addColorStop(1, c(0)); pen.save(); pen.translate(x, y); pen.scale(wide, tall); pen.fillStyle = f; pen.beginPath(); pen.arc(0, 0, 1, 0, 7); pen.fill(); pen.restore(); } }
    if (fast > .05) for (let i = 0; i < 1 + fast * 2.4; i++) bits.push({ x: x + (Math.random() - .5) * 7, y: y + (Math.random() - .5) * 7, vx: (Math.random() - .5) * 34, vy: (Math.random() - .3) * 40, life: 1, size: .5 + Math.random() * 1.6 });
    pen.globalAlpha = this.much; const g = pen.createRadialGradient(x, y, 0, x, y, size * 3.4); g.addColorStop(0, c(.55)); g.addColorStop(.25, c(.18)); g.addColorStop(1, c(0)); pen.fillStyle = g; pen.beginPath(); pen.arc(x, y, size * 3.4, 0, 7); pen.fill();
    if (this.ring) { const t = (now - this.ring) / 480; if (t > 1) this.ring = 0; else { pen.strokeStyle = c((1 - t) * .9); pen.lineWidth = 1.6 * (1 - t) + .4; pen.beginPath(); pen.arc(x, y, 7 + 24 * (1 - (1 - t) ** 3), 0, 7); pen.stroke(); } }
    // Dark around it, so that it is seen on a white page too.
    pen.globalCompositeOperation = "source-over"; pen.save(); pen.translate(x, y); pen.rotate(fast * .5); pen.scale(size / 17, size / 17); pen.translate(-17, -17); pen.fillStyle = "#fff"; pen.shadowColor = `rgb(8 18 44 / .75)`; pen.shadowBlur = 5 * dots; pen.fill(shape); pen.shadowColor = c(1); pen.shadowBlur = 13 * dots; pen.fill(shape); pen.restore(); pen.globalCompositeOperation = "lighter"; pen.globalAlpha = 1;
    for (let i = bits.length - 1; i >= 0; i--) { const b = bits[i]; b.life -= step * 1.5; if (b.life <= 0) { bits.splice(i, 1); continue; } b.x += b.vx * step; b.y += b.vy * step; b.vy += 46 * step; pen.fillStyle = c(b.life * .9); pen.beginPath(); pen.arc(b.x, b.y, b.size * b.life, 0, 7); pen.fill(); }
    return { x, y, much: (.3 + .7 * Math.max(fast, this.flash)) * this.much };
  }
}
