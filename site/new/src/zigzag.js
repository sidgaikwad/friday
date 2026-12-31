// The steps as a line of stars that goes up and down: small stars are done, the big one is now, the points are still to come. Amber ones are questions to you.
import { h } from "./dom.js";
import { starPath } from "./sky.js";
import { themes, tones, settings, css } from "./look.js";
const star = new Path2D(starPath), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export class Zigzag {
  /// `gap`: from step to step. `high`: how far it goes up and down. `size`: of a small star.
  constructor({ w, h: tall, gap, high, size, big = size * 2.3, dots = 2 }) { this.el = h("canvas", { "aria-hidden": "true" }); this.pen = this.el.getContext("2d"); this.whole = h("i.zigzag", {}, this.el); Object.assign(this, { w, h: tall, gap, high, size, big, dots, at: 0, want: 0, from: 0, lines: [], flash: 0 }); this.fit(w); }
  fit(w) { const pad = this.pad = Math.round(this.big * 1.7); this.w = w; this.el.width = Math.round((w + pad * 2) * this.dots); this.el.height = Math.round((this.h + pad * 2) * this.dots); this.el.style.width = w + pad * 2 + "px"; this.el.style.height = this.h + pad * 2 + "px"; this.el.style.margin = -pad + "px"; this.key = ""; }
  /// The way is the same each time, and never quite even.
  y(i) { return this.h / 2 + (i % 2 ? -1 : 1) * this.high * (.52 + .48 * Math.abs(Math.sin(i * 2.3 + 1))); }
  show(lines, at, calm) { if (lines !== this.lines) { this.lines = lines; this.at = this.from = 0; this.born = 0; } if (at !== this.want && at > this.want) this.flash = 1; this.want = at; if (calm) { this.at = at; this.born = 1; } }
  draw(step) {
    const { pen, dots, w, h: tall, lines, gap } = this, n = lines.length; const k = 1 - Math.exp(-step * 9); this.at += (this.want - this.at) * k; if (Math.abs(this.want - this.at) < .002) this.at = this.want; this.born = Math.min(1, (this.born ?? 1) + step * 1.3); this.flash *= Math.exp(-step * 4);
    const whole = (n - 1) * gap, room = w - this.big * 1.6, x0 = this.big * .8, shift = whole <= room ? (w - whole) / 2 - 0 : x0 - clamp(this.at * gap - room * .5, 0, whole - room), key = [this.at.toFixed(3), this.born.toFixed(3), this.flash.toFixed(2), lines.map(l => l.state[0]).join(""), settings.theme].join(); if (key === this.key) return; this.key = key;
    const { pad } = this; pen.setTransform(1, 0, 0, 1, 0, 0); pen.clearRect(0, 0, this.el.width, this.el.height); pen.setTransform(dots, 0, 0, dots, pad * dots, pad * dots); if (!n) return; const light = themes[settings.theme].light, X = i => shift + i * gap, seen = i => clamp(this.born * (n + 6) - i, 0, 1), edge = x => whole <= room ? 1 : clamp((x - 2) / 26) * clamp((w - 2 - x) / 26);
    pen.lineCap = "round"; for (let i = 0; i < n - 1; i++) { const a = seen(i + 1) * edge(X(i + .5)); if (!a) continue; const lit = clamp(this.at - i), [x1, y1, x2, y2] = [X(i), this.y(i), X(i + 1), this.y(i + 1)]; pen.lineWidth = Math.max(.7, this.size * .13); pen.strokeStyle = `rgb(255 255 255 / ${.20 * a})`; pen.beginPath(); pen.moveTo(x1, y1); pen.lineTo(x2, y2); pen.stroke(); if (lit) { pen.strokeStyle = css(light, .85 * a); pen.lineWidth = Math.max(1, this.size * .17); pen.beginPath(); pen.moveTo(x1, y1); pen.lineTo(x1 + (x2 - x1) * lit, y1 + (y2 - y1) * lit); pen.stroke(); } }
    for (let i = 0; i < n; i++) {
      const l = lines[i], a = seen(i) * edge(X(i)); if (!a) continue; const x = X(i), y = this.y(i), now = clamp(1 - Math.abs(this.at - i)) * (l.state === "wait" ? .0 : 1), you = l.app === "you", tone = l.state === "skipped" ? [.6, .64, .72] : you ? tones.asks : light, white = tone.map(v => v + (1 - v) * (you ? .2 : .72));
      if (l.state === "wait") { pen.fillStyle = you ? css(tones.asks, .62 * a) : `rgb(255 255 255 / ${.42 * a})`; pen.beginPath(); pen.arc(x, y, this.size * (you ? .21 : .16), 0, 7); pen.fill(); continue; }
      const s = this.size + (this.big - this.size) * now * (l.state === "done" && this.at === this.want && this.at === n - 1 ? .35 : 1); if (now > .02) { const r = s * (1.5 + this.flash * 1.4), g = pen.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, css(tone, .7 * now * a)); g.addColorStop(.35, css(tone, .22 * now * a)); g.addColorStop(1, css(tone, 0)); pen.fillStyle = g; pen.beginPath(); pen.arc(x, y, r, 0, 7); pen.fill(); }
      pen.save(); pen.translate(x, y); pen.scale(s / 34, s / 34); pen.translate(-17, -17); pen.fillStyle = css(white, a * (l.state === "skipped" ? .4 : 1)); pen.fill(star); pen.restore();
    }
  }
}
