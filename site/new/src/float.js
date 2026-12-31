// A window that hangs in front of the desk. It moves as if on a spring, so it can be sent somewhere else at any moment.
import { fit, facing, mapping } from "./fit.js";
/// `x`, `y`: its middle, in points of the page; `s`: how big; `rx`: how far it leans back; `t`: how much of its height; `a`: how much you see of it.
const all = ["x", "y", "rx", "s", "t", "a"], still = { x: 0, y: 0, rx: 0, s: 1, t: 1, a: 1 }, near = { x: .08, y: .08, s: .0006, a: .003 }, deep = 1500;
export class Float {
  constructor(el, w, h) { this.el = el; this.now = { ...still }; this.want = { ...still }; this.speed = Object.fromEntries(all.map(k => [k, 0])); this.soft = .5; this.wait = 0; this.front = 1; el.classList.add("float"); this.size(w, h); }
  size(w, h) { this.w = w; this.h = h; this.el.style.width = w + "px"; this.el.style.height = h ? h + "px" : "auto"; if (!h) this.h = this.el.offsetHeight; this.moves = true; }
  set(pose) { Object.assign(this.now, still, pose); Object.assign(this.want, this.now); for (const k of all) this.speed[k] = 0; this.moves = true; return this; }
  /// `soft`: about how many seconds it takes. `wait`: when it starts. `then` is called when it is there.
  to(pose, { soft = .5, wait = 0, then = null } = {}) { this.next = pose; this.wait = wait; this.soft_ = soft; this.then = then; if (!wait) this.go(); return this; }
  go() { Object.assign(this.want, { rx: 0, t: 1, a: 1, ...this.next }); this.next = null; this.soft = this.soft_; this.moves = true; }
  step(dt, calm) {
    if (this.next) { this.wait -= dt; if (this.wait > 0 && !calm) return false; this.go(); } if (!this.moves) return false; let far = false; const o = 6.283 / Math.max(.05, this.soft) * .78, e = Math.exp(-o * dt);
    for (const k of all) { const d = this.now[k] - this.want[k], v = (this.speed[k] + o * d) * dt; if (calm) { this.now[k] = this.want[k]; this.speed[k] = 0; continue; } this.speed[k] = (this.speed[k] - o * v) * e; this.now[k] = this.want[k] + (d + v) * e; if (Math.abs(d) > (near[k] ?? .0012) || Math.abs(this.speed[k]) > (near[k] ?? .0012) * 8) far = true; }
    if (!far) { Object.assign(this.now, this.want); for (const k of all) this.speed[k] = 0; this.moves = false; const f = this.then; this.then = null; f?.(); } return true;
  }
  /// Puts it on the page. It turns a little to the mouse, and it moves more than the desk behind it.
  lay(lean) {
    const { el, now } = this, seen = now.a > .004; if (seen !== this.seen) { this.seen = seen; el.style.visibility = seen ? "visible" : "hidden"; } if (!seen) return; const w = this.w * now.s / 2, h = this.h * now.s * now.t / 2, ry = lean[0] * .035, rx = now.rx - lean[1] * .02, x = now.x + lean[0] * 5, y = now.y + lean[1] * 3;
    const p = [[-w, -h], [w, -h], [w, h], [-w, h]].map(([a, b]) => { const z = b * Math.sin(rx) - a * Math.sin(ry), k = deep / (deep - z); return [x + a * Math.cos(ry) * k, y + b * Math.cos(rx) * k]; }); if (!facing(p)) { el.style.visibility = "hidden"; this.seen = undefined; return; }
    this.map = mapping(this.w, this.h, p); el.style.transform = fit(this.w, this.h, p); el.style.opacity = now.a > .996 ? "" : now.a.toFixed(3); if (this.over !== this.front) el.style.zIndex = this.over = this.front;
  }
}
