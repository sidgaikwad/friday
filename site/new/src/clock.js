// The time of the show. It stands still while you pause it, look away or scroll on, and everything that waits, waits with it.
export class Stopped extends Error { constructor() { super("stopped"); this.name = "Stopped"; } }
export class Clock {
  constructor() { this.now = 0; this.waits = []; this.speed = 1; this.runs = true; }
  /// Waits for so many milliseconds of the show.
  nap(ms, signal) { return new Promise((ok, no) => { if (signal?.aborted) return no(new Stopped()); const one = { at: this.now + ms, ok }; if (signal) { const off = () => { this.waits = this.waits.filter(w => w !== one); no(new Stopped()); }; signal.addEventListener("abort", off, { once: true }); one.free = () => signal.removeEventListener("abort", off); } if (this.speed === Infinity) { one.free?.(); ok(); } else this.waits.push(one); }); }
  tick(seconds) { if (!this.runs || this.speed === Infinity) return; this.now += seconds * 1000 * this.speed; for (const w of this.waits.filter(w => w.at <= this.now)) { this.waits.splice(this.waits.indexOf(w), 1); w.free?.(); w.ok(); } }
}
/// Something that takes a certain time of the show to get from one value to another.
export class Tween { constructor(clock, at) { this.clock = clock; this.at = this.to = at; } go(to, long, wait = 0) { this.from = this.at; this.to = to; this.start = this.clock.now + wait; this.long = long; if (this.clock.speed === Infinity || !long) this.at = to; } step() { if (this.at === this.to) return false; const t = Math.min(1, Math.max(0, (this.clock.now - this.start) / this.long)); this.at = t >= 1 ? this.to : this.from + (this.to - this.from) * t; return true; } }
