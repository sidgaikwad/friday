// A piece of the page that stands in a room. It moves as if on a spring, so it can be sent somewhere else at any moment.
import * as THREE from "three";
import { fit, facing, mapping } from "./fit.js";
/// Where it is; how it is turned; `s`: units for one point; `t`: how much of its height; `a`: how much you see of it; `d`: how dark it is.
const all = ["x", "y", "z", "rx", "ry", "rz", "s", "t", "a", "d"], still = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: .0036, t: 1, a: 1, d: 0 }, near = { s: .000004, a: .003, d: .003 };
const turn = new THREE.Euler(0, 0, 0, "YXZ"), whole = new THREE.Quaternion();

export class Float {
  constructor(el, w, h, { room = "desk", mesh = null } = {}) { this.el = el; this.w = w; this.h = h; this.room = room; this.mesh = mesh; this.now = { ...still }; this.want = { ...still }; this.speed = Object.fromEntries(all.map(k => [k, 0])); this.soft = .5; this.wait = 0; this.moves = true; el.classList.add("float"); this.size(w, h); }
  size(w, h) { this.w = w; this.h = h; this.el.style.width = w + "px"; this.el.style.height = h ? h + "px" : "auto"; if (!h) this.h = this.el.offsetHeight; this.moves = true; }
  set(pose) { Object.assign(this.now, still, pose); Object.assign(this.want, this.now); for (const k of all) this.speed[k] = 0; this.moves = true; return this; }
  /// `soft`: about how many seconds it takes. `wait`: when it starts. `then` is called when it is there.
  to(pose, { soft = .5, wait = 0, then = null } = {}) { this.next = pose; this.wait = wait; this.soft_ = soft; this.then = then; if (!wait) this.go(); return this; }
  go() { Object.assign(this.want, pose_(this.next)); this.next = null; this.soft = this.soft_; this.moves = true; }
  step(dt, calm) {
    if (this.next) { this.wait -= dt; if (this.wait > 0 && !calm) return false; this.go(); } if (!this.moves) return false; let far = false; const o = 6.283 / Math.max(.05, this.soft) * .78, e = Math.exp(-o * dt);
    for (const k of all) { const d = this.now[k] - this.want[k], v = (this.speed[k] + o * d) * dt; if (calm) { this.now[k] = this.want[k]; this.speed[k] = 0; continue; } this.speed[k] = (this.speed[k] - o * v) * e; this.now[k] = this.want[k] + (d + v) * e; if (Math.abs(d) > (near[k] ?? .0012) || Math.abs(this.speed[k]) > (near[k] ?? .0012) * 8) far = true; }
    if (!far) { Object.assign(this.now, this.want); for (const k of all) this.speed[k] = 0; this.moves = false; const f = this.then; this.then = null; f?.(); } return true;
  }
  corners() { const { x, y, z, rx, ry, rz, s, t } = this.now, w = this.w * s / 2, h = this.h * s * t / 2; whole.setFromEuler(turn.set(rx, ry, rz)); return [[-w, h], [w, h], [w, -h], [-w, -h]].map(([a, b]) => new THREE.Vector3(a, b, 0).applyQuaternion(whole).add({ x, y, z })); }
  /// Puts it on the page.
  lay(stage) {
    const { el, now, mesh } = this, seen = now.a > .004; if (seen !== this.seen) { this.seen = seen; el.style.visibility = seen ? "visible" : "hidden"; if (mesh) mesh.visible = false; } if (!seen) return;
    const p = stage.flat(this.corners(), this.room); if (!facing(p)) { el.style.visibility = "hidden"; this.seen = undefined; return; } this.map = mapping(this.w, this.h, p); el.style.transform = fit(this.w, this.h, p); el.style.opacity = now.a > .996 ? "" : now.a.toFixed(3); el.style.setProperty("--dark", now.d.toFixed(3));
    const c = stage.cameraOf(this.room).position, far = Math.hypot(now.x - c.x, now.y - c.y, now.z - c.z); this.far = far; el.style.zIndex = Math.round((40 - far) * 100); if (mesh) { mesh.visible = now.a > .5; mesh.position.set(now.x, now.y, now.z); mesh.rotation.set(now.rx, now.ry, now.rz, "YXZ"); mesh.scale.set(this.w * now.s, this.h * now.s * now.t, 1); }
  }
}
const pose_ = p => ({ rx: 0, ry: 0, rz: 0, t: 1, a: 1, d: 0, ...p });
