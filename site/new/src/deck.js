// The app windows around the Mac. Each has its own place, and the one that Friday works in comes closer to you.
import { Float } from "./float.js";
import { h } from "./dom.js";
import { clamp } from "./stage.js";
const swing = { A: .17, B: -.03, C: -.22, D: .22, E: -.24, M: 0 };
export class Deck {
  constructor(stage, layer) { this.stage = stage; this.layer = layer; this.all = new Map(); this.casts = []; this.now = null; this.before = null; }
  /// Where a window belongs, in points of the page: its middle, how big, and how far away.
  spot(slot, card, near) {
    const { stage } = this, { w, h: high, tall } = stage, p = this.plan.desk, back = high / (2 * p.u * Math.tan(Math.PI / 18));
    if (tall) { const { split, free } = this.target, top = p.top + (split ? 8 : 0) + Math.max(0, (free[2] ?? 0) + 14 - p.top) * (1 - split), k = Math.min((w - 24) / card.w, p.room * (split ? .62 : .56) / card.h, (p.top + p.room - top) * .94 / card.h, 1.12), one = near === 1, k2 = k * (one ? 1 : .84), y = top + card.h * k / 2; return { x: w * .5 + (one ? 0 : 10), y: one ? y : y - card.h * k * .10 - 8, k: k2, far: back - (one ? 1.9 : 1.1), a: near ? 1 : 0, ry: 0 }; }
    const U = Math.min(p.wide / 987, p.room / 674), k = .70 * U, big = Math.min(k * 1.44, 1.16), L = p.left, R = L + p.wide, T = p.top, aw = 440 * k, W = card.w * k, H = card.h * k;
    const [x, y] = { A: [L + p.wide * .100 + W / 2, T + 18 * U + H / 2], B: [L + p.wide * .100 + aw + 9 + W / 2, T + 18 * U + H / 2], C: [R - 14 - W / 2, T + 66 * U + H / 2], D: [L + 3 + W / 2, T + 238 * U + H / 2], E: [R - 9 - W / 2, T + (this.has("C") ? 296 : 252) * U + H / 2], M: [p.x, p.y + 20 * U] }[slot];
    if (!near) return { x, y, k, far: back - .2, a: 1, ry: swing[slot] }; const W2 = card.w * big / 2 + 12, H2 = card.h * big / 2; return { x: clamp(x + (p.x - x) * .20, L + W2, R - W2), y: clamp(y + (p.y - y) * .24, T + 14 + H2, T + p.room - H2), k: big, far: back - 2.1, a: 1, ry: swing[slot] * .32 };
  }
  has(slot) { for (const one of this.all.values()) if (one.slot === slot && !one.leaves) return true; return false; }
  pose(one, near) { const { stage } = this, s = this.spot(one.slot, one.card, near), at = stage.under(s.x, s.y, s.far, stage.still.desk), hide = this.cleared && (stage.tall || one.slot === "D" || (one.slot === "A" && this.cleared === 2)); return { x: at.x, y: at.y, z: at.z, rx: near ? -.17 : -.11, ry: s.ry, s: s.k / stage.unit(s.far), a: hide ? 0 : s.a, d: near ? 0 : this.now ? .40 : .08 }; }
  /// New windows come out of the Mac's screen, and the old ones go back.
  deal(cards, calm) {
    for (const [key, one] of this.all) { one.leaves = true; one.float.to({ ...one.float.want, s: one.float.want.s * .86, a: 0 }, { soft: .3, then: () => { one.float.el.remove(); if (one.float.mesh) { one.float.mesh.visible = false; this.casts.push(one.float.mesh); } one.gone = true; } }); this.all.delete(key); (this.old ??= []).push(one); }
    this.now = this.before = null; let i = 0; for (const [key, [card, slot]] of Object.entries(cards)) { const float = new Float(card.el, card.w, card.h, { mesh: this.casts.pop() ?? this.stage.cast() }), one = { key, card, slot, float }; this.layer.append(card.el); this.all.set(key, one); one.i = i++; }
    for (const one of this.all.values()) { const p = this.pose(one, 0); one.float.set({ ...p, y: p.y - .5, z: p.z - .6, s: p.s * .72, a: 0 }).to(p, { soft: calm ? .01 : .62, wait: calm ? 0 : .12 + one.i * .07 }); }
  }
  focus(key) { if (key === this.now) return; if (this.now) this.before = this.now; this.now = key; this.go(.52); }
  /// The question, when you sit at the desk: a card in front of the Mac.
  ask(el) { if (!el) { this.asks?.float.to({ ...this.asks.float.want, a: 0, s: this.asks.float.want.s * .94 }, { soft: .24 }); if (this.asks) this.asks.off = true; return; } if (!this.asks) { this.asks = { slot: "M", card: { w: 400, h: 0 }, float: new Float(el, 400, 0) }; this.layer.append(el); } this.asks.float.size(400, 0); this.asks.card.h = this.asks.float.h; this.asks.off = false; const p = this.pose(this.asks, 1); this.asks.float.set({ ...p, s: p.s * .94, a: 0 }).to(p, { soft: .34 }); }
  /// Makes room for the iPhone on its way. 2: for the whole left side.
  clear(on) { this.cleared = on; this.go(.34); }
  state(one) { return one === this.asks || one.key === this.now ? 1 : this.stage.tall && one.key === this.before ? .5 : 0; }
  /// The camera moves: every window keeps its place on the page, and whatever it was doing goes on.
  aim(target) { this.target = target; this.plan = this.stage.aim(target, false); for (const one of this.all.values()) this.carry(one); if (this.asks) this.carry(this.asks); }
  carry(one) { const { float } = one, p = this.pose(one, this.state(one)); for (const k of ["x", "y", "z", "s"]) { float.now[k] += p[k] - float.want[k]; float.want[k] = p[k]; if (float.next) float.next[k] = p[k]; } float.moves = true; }
  go(soft) { if (!this.plan) return; for (const one of this.all.values()) one.float.to(this.pose(one, this.state(one)), { soft }); if (this.asks && !this.asks.off) this.asks.float.to(this.pose(this.asks, 1), { soft }); }
  step(dt, calm) { let moves = false; for (const one of this.each()) moves = one.float.step(dt, calm) || moves; if (this.old) this.old = this.old.filter(o => !o.gone); return moves; }
  lay() { for (const one of this.each()) one.float.lay(this.stage); }
  *each() { yield* this.all.values(); if (this.asks) yield this.asks; if (this.old) yield* this.old; }
}
