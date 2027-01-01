// The desk: the MacBook and the iPhone in one room, and the app that Friday works in, in front of the Mac. It is quiet until you pick a task.
import { Stage } from "./stage.js";
import { Push } from "./push.js";
import { clamp, smooth } from "./plan.js";
import { fit, facing, mapping } from "./fit.js";
import { h } from "./dom.js";
import { themes, tones } from "./look.js";
import { Clock } from "./clock.js";
import { Star } from "./star.js";
import { Deck } from "./deck.js";
import { Show } from "./show.js";
import { acts } from "./acts.js";
import { Pill } from "./pill.js";
import { Talk } from "./talk.js";
import * as M from "./screen.js";
import * as P from "./ios.js";

export async function open(page) {
  const $ = s => document.querySelector(s), { calm, tasks, room: desk } = page, box = $(".stage"), put = (el, name, value) => { if (el[name] !== value) { el[name] = value; el.style.setProperty(name, value); } };
  /// A number that goes softly to where it should be.
  class Soft { constructor(at, long) { this.at = this.want = at; this.long = long; } step(dt) { if (this.at === this.want) return; this.at += (this.want - this.at) * (calm ? 1 : 1 - Math.exp(-dt * 4.6 / this.long)); if (Math.abs(this.at - this.want) < .0008) this.at = this.want; } }
  const clock = new Clock(), star = new Star($("#star"), box, clock), screen = new M.Screen(), phone = new P.Phone(), share = new Soft(.42, .75), near = new Soft(0, .6); star.calm = phone.calm = screen.calm = calm;
  const talk = new Talk({ screen, phone, free: () => show.state.phase === "rest", rest: () => { screen.show(show.state); phone.show(show.state); }, said: $(".said"), source: city => { const a = (href, text) => h("a", { href, target: "_blank", rel: "noopener" }, text); if (city === null) { if (truth.firstElementChild) truth.textContent = rest; } else truth.replaceChildren(city ? `${city} now. ` : "", a("https://open-meteo.com/", "Weather data by Open-Meteo.com"), " (", a("https://creativecommons.org/licenses/by/4.0/", "CC BY 4.0"), ")"); } });
  const lays = { mac: { el: h("div.lay.on-mac", {}, screen.el, talk.mac), w: M.W, h: M.H }, phone: { el: h("div.lay.on-phone", {}, phone.el, talk.hand), w: P.W, h: P.H } }, hand = h("div.room.hand"), windows = h("div.around"); for (const l of Object.values(lays)) { l.el.style.width = l.w + "px"; l.el.style.height = l.h + "px"; } desk.prepend(lays.mac.el); desk.append(windows); hand.append(lays.phone.el);
  const pill = new Pill({ stop: () => show.rest(), inside: () => inside().then(l => l.turn()) }); $(".bar").append(pill.el);
  const stage = new Stage(box, $(".desk"), hand); $(".screens").append(stage.kitchen, hand);
  const push = calm ? null : new Push({ cards: [tasks.el], phone: [stage.phones, stage.bare, hand], mac: [stage.macs, stage.glow, desk] }), deck = new Deck(stage, windows), over = (l, x, y) => () => l.map ? l.map.to(x, y) : [innerWidth / 2, innerHeight / 2], show = new Show({ clock, star, phone, screen, pill, deck, spots: { pill: pill.canvas, phone: over(lays.phone, P.W / 2, 40), task: i => { const el = tasks.cards[i]?.el, play = el?.querySelector(".play"); return play?.checkVisibility({ visibilityProperty: true }) ? play : el?.checkVisibility({ visibilityProperty: true }) ? el : pill.canvas; } } }); show.calm = calm;

  // MARK: See inside. It is fetched when the first task starts, so that the button answers at once.
  let live = null, loads = null; const inside = () => loads ??= Promise.all([import("./live.js"), page.look("inside.css"), page.look("live.css")]).then(([{ Live }]) => live = page.live = new Live({ box, show, page, button: pill, phone: { el: phone.el, w: P.W, h: P.H, phone: true }, card: key => deck.all.get(key)?.card, quad: () => { const alone = stage.solo && show.away, l = alone ? lays.phone : lays.mac, w = alone ? P.W : M.W, high = alone ? P.H : M.H; return l.map ? [[0, 0], [w, 0], [w, high], [0, high]].map(p => l.map.to(...p)) : [[.35, .3], [.65, .3], [.65, .65], [.35, .65]].map(([a, b]) => [a * stage.w, b * stage.h]); } })).then(l => (l.onclose = () => { key = ""; }, l)); show.ears.push(s => { if (s.phase !== "rest" && !loads) inside(); });

  // MARK: What everybody shows
  const truth = $(".truth"), said = $(".said"), rest = truth.textContent;
  show.ears.push(s => {
    if (s.phase !== "rest") talk.stop(); screen.show(s); phone.show(s); pill.show(s); const n = s.lines.length, idle = s.phase === "rest", much = n ? s.lines.filter(l => l.state === "done" || l.state === "skipped").length / n : 0; tasks.show(idle ? -1 : show.i, much, s.phase); if (box.dataset.phase !== s.phase) box.dataset.phase = s.phase; const t = idle ? rest : s.act.truth; if (truth.textContent !== t) truth.textContent = t;
    const heard = s.phase === "asks" ? s.asked : s.phase === "done" || s.phase === "stopped" ? s.words : ""; if (heard && said.textContent !== heard) said.textContent = heard;
  });
  /// How much of the page the kitchen takes: more when the iPhone is busy, less when the Mac is.
  const shared = () => { const busy = (show.shared ?? .42) > .43; return stage.tall ? busy ? .60 : .40 : busy ? .45 : .385; }; show.aims = () => { share.want = shared(); };

  // MARK: Every frame
  let key = "", still = 0, needs = 360; const now = { split: 0, share: share.at }, light = [...themes.midnight.light], state = {}; let tint = 0;
  function frame(time, step) {
    clock.tick(step); share.step(step); near.want = (stage.low || stage.tall) && show.away && show.state.phase === "asks" ? 1 : 0; if (near.want && near.at < .02) needs = Math.max(300, (show.state.sheet ? 440 : phone.card.offsetHeight + 24) + 22); near.step(step); show.split.step(); show.carry.step(); const { free } = page;
    // What Friday says, the light of its screens says too: amber for a question, green for done.
    const { phase } = show.state, tone = phase === "asks" ? tones.asks : phase === "done" ? tones.done : phase === "stopped" ? tones.stopped : null, soft = 1 - Math.exp(-step * 4); if (tone) for (const i of [0, 1, 2]) light[i] += (tone[i] - light[i]) * (tint < .02 ? 1 : soft); tint += ((tone ? 1 : 0) - tint) * soft; if (!tone && tint < .004) tint = 0;
    const x = show.split.at, split = x * x * x * (x * (x * 6 - 15) + 10), carry = show.carry.at, solo = stage.solo, shape = `${split} ${share.at} ${free} ${solo} ${near.at}`; star.draw(time, step); if (shape !== state.shape) { state.shape = shape; deck.aim({ split, share: share.at, free, near: near.at, needs, lean: [0, 0] }); } const moves = deck.step(step, calm); put(box, "--words", (1 - smooth(clamp(split * 2.2))).toFixed(3));
    /// The cards make room while the iPhone is away on its own, and come back while it is on its way home.
    const alone = solo && (show.away || split > .3), mark = [split, solo, alone, free, carry, share.at, near.at, page.sway.map(v => v.toFixed(3)), tint.toFixed(3), stage.w, stage.h, stage.has, moves ? time : 0].join(); if (live?.full) still += step; else if (mark !== key) {
      key = mark; still = 0; const points = stage.look({ split, carry, share: share.at, near: near.at, needs, free, lean: page.sway, tint }), glow = tint ? light.map(v => Math.round(v * 255)).join(" ") : "140 204 255"; put(box, "--glow", glow);
      for (const [name, l] of Object.entries(lays)) { const p = points[name], front = facing(p); if (front !== l.seen) { l.seen = front; l.el.classList.toggle("there", front); } if (front) { l.map = mapping(l.w, l.h, p); l.el.style.transform = fit(l.w, l.h, p); } }
      deck.lay(page.sway); const edge = Math.round(stage.edge); if (edge !== state.edge || stage.tall !== state.tall) { state.edge = edge; state.tall = stage.tall; put(box, "--edge", edge + "px"); } const apart = split > 0, full = split >= 1; if (apart !== state.apart) { state.apart = apart; box.classList.toggle("split", apart); } if (alone !== state.solo || full !== state.full) { state.solo = alone; state.full = full; box.classList.toggle("solo", alone); box.classList.toggle("full", alone && full); } const up = carry > 0; if (up !== state.up) { state.up = up; hand.classList.toggle("up", up); }
    } else still += step;
    if (push) { if (stage.at) push.aim(stage.at); push.frame(step, page.cover, { split, carry, ready: stage.apart }); }
    const moving = still < .14; if (moving !== state.moving) { state.moving = moving; box.classList.toggle("moving", moving); } if (!live?.full) { screen.draw(step); phone.draw(step); } pill.draw(step); live?.frame(step, page.sway);
    now.split = split; now.share = share.at; now.solo = solo; return now;
  }
  const resize = () => { star.resize(); pill.fit(page.w, page.low); stage.resize(); share.want = shared(); const { u } = stage.aim({ split: 0, share: .4, free: page.need }).desk; talk.mac.classList.toggle("small0", u * 3.27 / M.W < .36); screen.win.classList.toggle("small0", u * 3.27 / M.W < .36); phone.tiny = u * .82 / P.W < .36; phone.low = !!page.low; for (const e of [talk.hand, phone.home]) e.classList.toggle("small0", phone.tiny); const kind = `${phone.tiny} ${phone.low}`; if (kind !== state.kind) { if (state.kind && show.state.phase === "rest") { talk.stop(); phone.show(show.state); } state.kind = kind; } state.shape = ""; key = ""; live?.resize(); };
  deck.aim({ split: 0, share: share.at, free: page.free, lean: [0, 0] }); resize(); show.tell({}); Object.assign(page, { talk, clock, show, star, stage, deck, phone, screen, pill }); show.before = solo => stage.ready(solo); show.goes = solo => { stage.solo = !!solo; };
  // The kitchen is fetched while you read, so that the first step into it does not wait.
  stage.cuts(); setTimeout(() => stage.ready(), 700); addEventListener("keydown", e => { if (e.key === "Escape") live?.open ? live.close() : show.rest(); });
  /// The counter is only fetched when somebody is about to start the task that needs it.
  for (const e of ["pointerenter", "focus", "touchstart"]) tasks.cards.forEach((c, i) => { if (acts[i].solo) c.el.addEventListener(e, () => stage.ready(true), { passive: true, once: true }); });
  return { frame, resize, start: i => show.start(i), pick: i => show.i === i && !["rest", "done", "stopped"].includes(show.state.phase) ? show.rest() : show.start(i) };
}
