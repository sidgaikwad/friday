// What stands around the Mac: the five apps, the four tasks to pick from, and Friday's question. On the dining table: what comes over from the Mac.
import { h, sign, tile } from "./dom.js";
import { Float } from "./float.js";
import { clamp } from "./stage.js";
import { job } from "./job.js";
import { card } from "./pill.js";
import { W } from "./mac.js";
import { display } from "./macbook.js";
import { mm } from "./shape.js";
const sizes = { browser: [470, 352], calendar: [520, 372], notes: [424, 344], reminders: [300, 336], whatsapp: [450, 404] }, names = Object.keys(sizes), S = .00318;
/// Where they stand while nothing happens, in a wide window. The Mac is in the middle.
const wide = { browser: { x: -2.12, y: 2.36, z: -.95, ry: .26 }, notes: { x: -2.16, y: 1.13, z: -.25, ry: .32 }, calendar: { x: 2.08, y: 2.36, z: -1.0, ry: -.25 }, whatsapp: { x: 2.13, y: 1.07, z: -.15, ry: -.31 }, reminders: { x: -1.42, y: .56, z: .75, ry: .18 } };

export class Around {
  constructor(layer, stage, { mac, page, act, tasks }) {
    Object.assign(this, { layer, stage, mac, page, act, tasks }); this.apps = {}; this.out = false; this.front = null; this.others = []; mac.around = this;
    for (const n of names) { const f = this.apps[n] = new Float(mac.wins[n].el, ...sizes[n], { mesh: stage.cast("mac") }); f.name = n; f.el.hidden = false; layer.append(f.el); f.set({ ...this.dockOf(n), a: 0 }); this.hold(f); }
    this.shade = h("div.shade"); layer.append(this.shade); this.makeCards(); this.parcels = []; this.mac.apps.calendar.where = p => { const f = this.apps.calendar; return f.in ? mac.local(p.clientX, p.clientY) : this.local(f, p); };
  }
  local(f, p) { const b = this.stage.box.getBoundingClientRect(); return f.map ? f.map.from(p.clientX - b.left, p.clientY - b.top) : [0, 0]; }
  get view() { return { free: [this.page.head, this.page.free] }; }
  camera(room = "mac", deep = 0) { return this.stage.plan(room, { ...this.view, deep }); }
  /// A place given in points of the page, `ahead` units before what the camera looks at, and so large that one point of the piece takes `scale` points of the page.
  place(x, y, ahead, scale, room = "mac", more = {}) { const c = this.camera(room), long = room === "phone" ? c.position.distanceTo({ x: 0, y: .1, z: 0 }) : c.position.distanceTo({ x: 0, y: 1.4, z: -1.2 }), far = long - ahead, p = this.stage.under(x, y, far, c); return { x: p.x, y: p.y, z: p.z, s: scale / this.stage.unit(far, c), ...more }; }
  /// Where a piece of the Mac's screen is in the room.
  onScreen([x, y, w, tall], width) { const u = display.w * mm / W, f = this.stage.mac.face; this.stage.mac.group.updateMatrixWorld(true); const p = f.localToWorld(f.position.clone().set((x + w / 2) * u - display.w * mm / 2, display.h * mm / 2 - (y + tall / 2) * u, .004)); return { x: p.x, y: p.y, z: p.z, rx: this.stage.mac.lid.rotation.x, s: u * w / width }; }
  dockOf(n) { const i = this.mac.icon(n), d = this.mac.dock, f = this.apps[n]; return { ...this.onScreen([d.offsetLeft - d.offsetWidth / 2 + i.offsetLeft + 4, d.offsetTop + 6, 36, 36 * (f ? f.h / f.w : .75)], f?.w ?? 450), a: 0 }; }

  // MARK: The apps
  rest(n) {
    const f = this.apps[n], deep = this.page.deepWant, busy = this.front && this.front !== n; if (f.moved) return { ...f.moved, d: deep || busy ? .5 : 0 }; if (!this.stage.tall) { const p = { ...wide[n], s: S }, side = Math.sign(p.x); if (deep) Object.assign(p, { x: p.x + side * .95, z: p.z + .5, d: .62 }); else if (busy) Object.assign(p, { x: p.x + side * .10, d: .42 }); if (this.fan || job.state === "asks") p.d = .62; return p; }
    // On a tall page they stand above and below the Mac, inside what is free.
    const { w, h: tall } = this.stage, top = this.page.head, room = tall - top - this.page.free, k = Math.min(w * .49 / 470, room * .235 / 352), [, high] = sizes[n], up = y => top + room * y + high * k / 2, down = y => tall - this.page.free - room * y - high * k / 2;
    const [x, y, ahead, ry, more] = { notes: [.27, up(.012), .3, .14, 1], calendar: [.72, up(.05), .5, -.14, 1], browser: [.30, up(.135), .9, .14, 1], reminders: [.21, down(.05), 1.5, .12, .96], whatsapp: [.71, down(.02), 1.8, -.12, .96] }[n];
    return this.place(w * x, y, ahead, k * more, "mac", { ry, d: this.fan || busy || deep || job.state === "asks" ? .6 : 0 });
  }
  /// The one Friday works in, or the one you pressed, stands before the others.
  before(n) { const { w, h: tall } = this.stage, [fw, fh] = sizes[n], top = this.page.head, room = tall - top - this.page.free; return this.stage.tall ? this.place(w / 2, top + room * .30, 2.4, Math.min((w - 26) / fw, room * .54 / fh, 1.25)) : this.place(w * .395, top + room * .49, 2.1, Math.min(1.26, w * .43 / fw, room * .82 / fh), "mac", { ry: .05 }); }
  update(how = {}) { for (const n of names) { const f = this.apps[n]; if (f.in || f.gone || f.held) continue; if (!this.out) f.to(this.dockOf(n), { soft: .42 }); else f.to(this.front === n ? this.before(n) : this.rest(n), { soft: .62, ...how }); f.el.classList.toggle("active", this.front === n || !this.front); } this.cards_(); this.ask_(); }
  /// They come out of the dock one after the other, and go back into it.
  show(on) { if (this.out === on) return; this.out = on; if (!on) { this.front = null; this.shut(); } names.forEach((n, i) => { const f = this.apps[n]; if (f.in || f.gone) return; const icon = this.mac.icon(n); if (on) { f.set(this.dockOf(n)); icon.dataset.open = true; } f.to(on ? this.rest(n) : this.dockOf(n), { soft: on ? .95 : .4, wait: on ? .07 * i : .02 * i }); f.el.classList.add("active"); }); }
  bring(n) { const f = this.apps[n]; if (this.front === n && !f.in) return f; this.front = n; if (f.gone) { f.gone = false; f.set(this.dockOf(n)); } this.update(); return f; }
  back() { if (!this.front) return; this.front = null; this.update(); }
  /// Into the Mac's screen, where it becomes a window; and out of it again.
  enter(n, at, done) { const f = this.apps[n], mac = this.mac; if (this.front === n) this.front = null; f.in = true; f.gone = false; f.el.hidden = false; const land = () => { f.el.classList.remove("float"); if (f.mesh) f.mesh.visible = false; f.el.style.cssText = ""; mac.field.append(f.el); f.moves = false; f.next = null; mac.put(n, at); f.el.offsetWidth; done(); }; if (!this.out || this.page.calm) return land(); f.size(at[2], at[3]); f.now.s *= sizes[n][0] / at[2]; f.to({ ...this.onScreen(at, at[2]) }, { soft: .46, then: land }); }
  leave(n) { const f = this.apps[n], o = this.mac.wins[n]; f.in = false; const pose = this.onScreen([o.x, o.y, o.w, o.h], sizes[n][0]); f.el.classList.add("float"); this.layer.append(f.el); f.size(...sizes[n]); f.set({ ...pose, t: o.h / o.w / (sizes[n][1] / sizes[n][0]) }); f.seen = undefined; if (!this.out) return f.to(this.dockOf(n), { soft: .3 }); this.update(); }
  into(n) { const f = this.apps[n]; f.gone = true; if (this.front === n) this.front = null; delete this.mac.icon(n).dataset.open; f.to(this.dockOf(n), { soft: .4 }); this.update(); }
  /// You can take a window by its bar, and put it somewhere else in the room.
  hold(f) {
    f.el.addEventListener("pointerdown", e => {
      if (f.in || e.button) return; const bar = !e.target.closest("button, input, textarea, a, [contenteditable], .scroll, .list, .page, .talk"); if (this.front !== f.name && !this.act.busy()) { if (!bar) { this.bring(f.name); return; } } if (!bar || this.local(f, e)[1] > 46) return;
      const c = this.stage.camera, box = this.stage.box.getBoundingClientRect(), ahead = { x: 0, y: 0, z: 0 }; c.getWorldDirection(c.position.clone()).toArray().forEach((v, i) => ahead["xyz"[i]] = v); const far = (f.now.x - c.position.x) * ahead.x + (f.now.y - c.position.y) * ahead.y + (f.now.z - c.position.z) * ahead.z, at = q => this.stage.under(q.clientX - box.left, q.clientY - box.top, far, c), from = at(e), start = { ...f.want }; let moves = false; f.el.setPointerCapture(e.pointerId);
      const move = q => { const p = at(q); if (!moves && Math.hypot(q.clientX - e.clientX, q.clientY - e.clientY) < 4) return; moves = f.held = true; f.to({ ...start, x: start.x + p.x - from.x, y: start.y + p.y - from.y, z: start.z + p.z - from.z, ry: start.ry * .4 }, { soft: .16 }); }, end = () => { f.el.removeEventListener("pointermove", move); f.held = false; if (!moves) { if (!this.act.busy()) this.front === f.name ? this.back() : this.bring(f.name); return; } if (this.front === f.name) this.front = null; f.moved = { ...f.want, d: 0 }; this.update(); }; f.el.addEventListener("pointermove", move); f.el.addEventListener("pointerup", end, { once: true }); f.el.addEventListener("pointercancel", end, { once: true });
    });
  }

  // MARK: The four tasks. They come out of the Mac's screen, one before the others, and you pick.
  makeCards() {
    const way = { mac: "mac", phone: "iphone" }, kind = t => t.id === "again" ? "good" : t.id === "pack" ? "far" : "new"; this.cards = this.tasks.map((t, i) => {
      const lines = t.lines(), mine = lines.filter(l => l.app !== "you"), some = mine.filter((l, j) => !j || l.app !== mine[j - 1].app).slice(0, 5), start = h("button.start", { onclick: e => { e.stopPropagation(); this.pick !== i ? this.turn(i) : this.start(t); } }, t.from === "phone" ? "Go to the iPhone" : "Start"), el = h("article.taskcard", { "aria-label": t.tab, onclick: () => { if (this.pick !== i) this.turn(i); } },
        h("div.over", {}, h("span.way", {}, tile(way[t.from], 26), t.from !== t.on ? [sign("next"), tile(way[t.on], 26)] : null), h("small", { "data-kind": kind(t) }, { good: "Works today", new: "New", far: "Not built yet" }[kind(t)])), h("h3", {}, t.tab), h("p", {}, `“${t.said}”`), h("ol", {}, some.map(l => h("li", {}, tile(l.app, 19), l.words)), lines.length > some.length ? h("li.rest", {}, `and ${lines.length - some.length} more steps`) : null), start);
      this.layer.append(el); const f = new Float(el, 300, 398, { mesh: this.stage.cast("mac") }); f.set({ a: 0 }); el.inert = true; el.addEventListener("pointerdown", e => { const x = e.clientX; el.addEventListener("pointerup", q => { if (Math.abs(q.clientX - x) > 46) this.turn(clamp(this.pick + (q.clientX < x ? 1 : -1), 0, 3)); }, { once: true }); }); return f;
    });
  }
  from(i) { const e = this.mac.friday.tries[i]; if (!e.offsetWidth || this.mac.friday.page !== "home") return { ...this.onScreen([W / 2 - 130, 330, 260, 54], 300), t: .14 }; const b = e.getBoundingClientRect(), [x, y] = this.mac.local(b.left + b.width / 2, b.top + b.height / 2); return { ...this.onScreen([x - e.offsetWidth / 2, y - e.offsetHeight / 2, e.offsetWidth, e.offsetHeight], 300), t: e.offsetHeight / e.offsetWidth * 300 / 398 }; }
  offer(i = 0) { if (this.fan) return this.turn(i); this.fan = true; this.pick = i; this.front = null; this.cards.forEach((f, j) => { f.set({ ...this.from(j), a: 0 }); f.el.inert = false; }); this.layer.classList.add("picks"); for (const e of this.mac.friday.tries) e.style.opacity = 0; this.update(); setTimeout(() => this.fan && this.cards[this.pick].el.querySelector(".start").focus({ preventScroll: true }), 420); }
  turn(i) { this.pick = i; this.cards_(); this.cards[i].el.querySelector(".start").focus({ preventScroll: true }); }
  shut() { if (!this.fan) return; this.fan = false; this.layer.classList.remove("picks"); this.cards.forEach((f, i) => { f.el.inert = true; f.to({ ...this.from(i), a: 0 }, { soft: .36, wait: .02 * Math.abs(i - this.pick) }); }); setTimeout(() => { for (const e of this.mac.friday.tries) e.style.opacity = ""; }, 260); this.update(); }
  start(t) { this.shut(); this.act.go(t.id); }
  cards_() { if (!this.fan) return; const { w, h: tall } = this.stage, top = this.page.head, room = tall - top - this.page.free;
    // With room for all four they stand side by side, and the picked one comes forward.
    if (w >= 1040 && !this.stage.tall) { const k = Math.min(1.14, (w - 90) / 1160, room * .92 / 420), y = top + room * .5; this.cards.forEach((f, i) => { const o = i - 1.5, a = i - this.pick; f.el.classList.toggle("picked", !a); f.to(this.place(w / 2 + o * 280 * k + Math.sign(a) * 11 * k, y + (a ? 9 : -5), a ? 2.75 - Math.abs(o) * .12 : 3.35, k * (a ? .94 : 1.05), "mac", { ry: a ? -o * .13 : -o * .035, d: a ? .16 : 0 }), { soft: .62, wait: .04 * Math.abs(a) }); }); return; }
    const k = Math.min(1.12, (w - 88) / 300, room * .94 / 398), y = top + room * .5; this.cards.forEach((f, i) => { const o = i - this.pick, a = Math.abs(o), side = Math.sign(o); f.el.classList.toggle("picked", !o); f.to(this.place(w / 2 + side * (a ? (this.stage.tall ? 292 : 268) * k + (a - 1) * (this.stage.tall ? 280 : 172) * k : 0), y + a * 4, 3.3 - a * 1.05, k * (a ? .93 - .05 * a : 1), "mac", { ry: -side * Math.min(.62, .34 + .12 * a), d: a ? .20 + .16 * a : 0 }), { soft: .62, wait: .035 * a }); }); }

  // MARK: The question. It comes out of the bar on the Mac.
  ask(j) { const mine = j.state === "asks" && j.ask.on === "mac"; if (!mine) { if (this.asks) { const f = this.asks; this.asks = null; this.others.push(f); f.el.inert = true; f.to({ ...this.onScreen([W / 2 - 60, 548, 120, 34], 330), t: .3, a: 0 }, { soft: .3, then: () => { this.others = this.others.filter(o => o !== f); f.el.remove(); f.mesh?.removeFromParent(); } }); this.update(); } return; } if (this.asks?.of === j.ask) return; const el = h("div.askcard", { role: "group", "aria-label": j.ask.line }, h("span.who2", {}, tile(j.ask.app, 22), h("small", {}, "Friday asks")), h("b", {}, j.ask.line), ...card(j.ask, this.act.answer)); this.layer.append(el); const f = this.asks = new Float(el, 330, 0, { mesh: this.stage.cast("mac") }); f.of = j.ask; f.set({ ...this.onScreen([W / 2 - 60, 548, 120, 34], 330), t: .3, a: 0 }); this.update(); el.querySelector(".yes")?.focus({ preventScroll: true }); }
  ask_() { const f = this.asks; if (!f) return; const { w, h: tall } = this.stage, top = this.page.head, room = tall - top - this.page.free; f.to(this.place(this.stage.tall ? w / 2 : w * .5, top + room * (this.stage.tall ? .70 : .54), 3.5, Math.min(1.16, (w - 36) / 330)), { soft: .5 }); }

  // MARK: What comes over from the Mac to the iPhone
  load(lines) { this.unload(); if (!lines) return; this.parcels = lines.filter(l => !["you", "iphone", "mac"].includes(l.app)).map((l, i) => { const el = h("div.parcel", {}, tile(l.app, 28), h("span", {}, h("b", {}, l.words), h("small", {}, "from your Mac"))); this.table.append(el); const f = new Float(el, 236, 54, { room: "phone" }); f.line = l; f.set({ ...this.queue(i), a: 0 }); f.now.x -= 3.2; f.want.x = f.now.x; return f; }); this.sort(true); }
  unload() { for (const f of this.parcels ?? []) { f.el.remove(); f.mesh?.removeFromParent(); } this.parcels = []; }
  queue(k) { const { w, h: tall } = this.stage, top = this.page.head, room = tall - top - this.page.free; if (this.stage.tall) return { ...this.place(w * .5 - w * .9, top + 34, 1.3, .86, "phone"), rx: -1.22, a: 0 }; const x = w / 2 - Math.min(w * .335, room * .36 + 150) - k * 15; return { ...this.place(x, top + room * (.30 + k * .128), .9 - k * .16, Math.max(.8, 1.06 - k * .05), "phone"), rx: -1.10, ry: .16, a: k > 4 ? 0 : 1, d: Math.min(.6, k * .13) }; }
  /// The next one goes to the iPhone, the others move up.
  sort(first) { let k = 0; const { w, h: tall } = this.stage, top = this.page.head, room = tall - top - this.page.free; for (const f of this.parcels) { const s = f.line.state; if (s === "done") { if (!f.done) { f.done = true; f.to({ ...this.place(w / 2, top + room * .5, .1, .3, "phone"), rx: -1.3, a: 0 }, { soft: .42 }); } } else if (s === "going") f.to({ ...this.queue(0), ...this.place(this.stage.tall ? w / 2 : w / 2 - Math.min(w * .27, room * .285 + 96), this.stage.tall ? top + 34 : top + room * .30, 1.7, this.stage.tall ? .92 : 1.14, "phone"), d: 0, a: 1 }, { soft: .5 }), k++; else { f.to(this.queue(k), { soft: .72, wait: first ? .10 * k : 0 }); k++; } } }
  watch(j) { this.ask(j); if (this.parcels.length && j.lines.length) this.sort(); }

  // MARK: Every frame
  step(dt, seen) { let moves = false; const calm = this.page.calm; this.every(f => { if ((!f.in || f.next || f.moves) && f.step(dt, calm)) { moves = true; if (f.mesh && f.now.a > .02) this.stage.shade[f.room] = 1; } }); if (moves || seen) this.every(f => { if (f.in && !f.next && !f.moves) return; if (f.room === "phone" ? this.page.slide > 0 : this.page.slide < 1) { f.lay(this.stage); } else if (f.seen !== false) { f.seen = false; f.el.style.visibility = "hidden"; if (f.mesh) f.mesh.visible = false; } }); return moves; }
  every(f) { for (const n of names) f(this.apps[n]); this.cards.forEach(f); if (this.asks) f(this.asks); for (const one of [...this.others, ...this.parcels]) f(one); }
}
