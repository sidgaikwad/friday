// The app that Friday works in. It comes up out of the Mac when it is needed, big enough to read, and goes back when the next one is.
import { Float } from "./float.js";
import { h } from "./dom.js";
export class Deck {
  constructor(stage, layer) { this.stage = stage; this.layer = layer; this.all = new Map(); this.casts = []; this.now = null; }
  /// Where a window belongs, in points of the page: its middle, how big, and how far away. In front of the Mac's screen while it is needed, in the screen before and after.
  spot(card, near) {
    const { w, h: high, tall } = this.stage, p = this.plan.desk, back = high / (2 * p.u * Math.tan(Math.PI / 18)); let k, y;
    if (tall) { const { split, free } = this.target, top = p.top + (split ? 8 : 0) + Math.max(0, (free[2] ?? 0) + 14 - p.top) * (1 - split); k = Math.min((w - 24) / card.w, p.room * (split ? .66 : .60) / card.h, (p.top + p.room - top) * .94 / card.h, 1.2); y = top + card.h * k / 2; }
    else { k = Math.min(p.u * 3.5 / card.w, p.u * 2.36 / card.h, card.most ?? 1.5); y = p.y - 1.10 * p.u + card.h * k / 2; }
    return near ? { x: tall ? w * .5 : p.x, y, k, far: back - 2 } : { x: p.x, y: p.y, k: Math.min(p.u * 2.5 / card.w, k * .8), far: back - .12 };
  }
  pose(one, near) { const { stage } = this, s = this.spot(one.card, near), at = stage.under(s.x, s.y, s.far, stage.still.desk); return { x: at.x, y: at.y, z: at.z, rx: near ? -.17 : -.11, ry: 0, s: s.k / stage.unit(s.far), a: near ? 1 : 0, d: 0 }; }
  /// New windows come out of the Mac's screen, and the old ones go back.
  deal(cards) {
    for (const [key, one] of this.all) { one.leaves = true; one.float.to({ ...one.float.want, s: one.float.want.s * .86, a: 0 }, { soft: .3, then: () => { one.float.el.remove(); if (one.float.mesh) { one.float.mesh.visible = false; this.casts.push(one.float.mesh); } one.gone = true; } }); this.all.delete(key); (this.old ??= []).push(one); }
    this.now = null; for (const [key, [card]] of Object.entries(cards)) { const float = new Float(card.el, card.w, card.h, { mesh: this.casts.pop() ?? this.stage.cast() }), one = { key, card, float }; this.layer.append(card.el); this.all.set(key, one); float.set(this.pose(one, 0)); }
  }
  focus(key) { if (key === this.now) return; this.now = key; this.go(.42); }
  /// The question, when you sit at the desk: a card in front of the Mac.
  ask(el) { if (!el) { this.asks?.float.to({ ...this.asks.float.want, a: 0, s: this.asks.float.want.s * .94 }, { soft: .24 }); if (this.asks) this.asks.off = true; return; } if (!this.asks) { this.asks = { card: { w: 400, h: 0, most: 1.12 }, float: new Float(el, 400, 0) }; this.layer.append(el); } this.asks.float.size(400, 0); this.asks.card.h = this.asks.float.h; this.asks.off = false; const p = this.pose(this.asks, 1); this.asks.float.set({ ...p, s: p.s * .94, a: 0 }).to(p, { soft: .34 }); }
  state(one) { return one === this.asks || one.key === this.now ? 1 : 0; }
  /// The camera moves: every window keeps its place on the page, and whatever it was doing goes on.
  aim(target) { this.target = target; this.plan = this.stage.aim(target, false); for (const one of this.all.values()) this.carry(one); if (this.asks) this.carry(this.asks); }
  carry(one) { const { float } = one, p = this.pose(one, this.state(one)); for (const k of ["x", "y", "z", "s"]) { float.now[k] += p[k] - float.want[k]; float.want[k] = p[k]; if (float.next) float.next[k] = p[k]; } float.moves = true; }
  go(soft) { if (!this.plan) return; for (const one of this.all.values()) one.float.to(this.pose(one, this.state(one)), { soft }); if (this.asks && !this.asks.off) this.asks.float.to(this.pose(this.asks, 1), { soft }); }
  step(dt, calm) { let moves = false; for (const one of this.each()) moves = one.float.step(dt, calm) || moves; if (this.old) this.old = this.old.filter(o => !o.gone); return moves; }
  lay() { for (const one of this.each()) one.float.lay(this.stage); }
  *each() { yield* this.all.values(); if (this.asks) yield this.asks; if (this.old) yield* this.old; }
}
