// The desk: the MacBook and the iPhone in one room, drawn in 3D, and the app that Friday works in, in front of the Mac. It is quiet until you pick a task.
import * as THREE from "three";
import { Stage } from "./stage.js";
import { clamp, smooth } from "./plan.js";
import { fit, facing, mapping } from "./fit.js";
import { h } from "./dom.js";
import { themes, tones } from "./look.js";
import { Clock } from "./clock.js";
import { Star } from "./star.js";
import { Deck } from "./deck.js";
import { Show } from "./show.js";
import { Pill } from "./pill.js";
import * as M from "./screen.js";
import * as P from "./ios.js";

const load = src => new Promise((ok, no) => new THREE.TextureLoader().load(src, ok, undefined, no));
export async function open(page) {
  const $ = s => document.querySelector(s), { calm, tasks, room: desk } = page, box = $(".stage"), put = (el, name, value) => { if (el[name] !== value) { el[name] = value; el.style.setProperty(name, value); } };
  /// A number that goes softly to where it should be.
  class Soft { constructor(at, long) { this.at = this.want = at; this.long = long; } step(dt) { if (this.at === this.want) return; this.at += (this.want - this.at) * (calm ? 1 : 1 - Math.exp(-dt * 4.6 / this.long)); if (Math.abs(this.at - this.want) < .0008) this.at = this.want; } }
  const clock = new Clock(), star = new Star($("#star"), box, clock), screen = new M.Screen(), phone = new P.Phone(), share = new Soft(.42, .75); star.calm = phone.calm = calm;
  const lays = { mac: { el: h("div.lay.on-mac", { "aria-hidden": "true" }, screen.el), w: M.W, h: M.H }, phone: { el: h("div.lay.on-phone", {}, phone.el), w: P.W, h: P.H } }, hand = h("div.room.hand"), windows = h("div.around"); for (const l of Object.values(lays)) { l.el.style.width = l.w + "px"; l.el.style.height = l.h + "px"; } desk.prepend(lays.mac.el); desk.append(windows); hand.append(lays.phone.el); $(".screens").append(hand);
  const pill = new Pill({ stop: () => show.rest() }); $(".bar").append(pill.el);
  let stage; try { if (page.ask.has("flat")) throw 0; stage = new Stage($("#room"), box, { plaster: await load("assets/plaster.webp") }); } catch (error) { if (error) console.info("No 3D here:", error.message); stage = new Stage(null, box); document.documentElement.classList.add("flat"); }
  const deck = new Deck(stage, windows), over = (l, x, y) => () => l.map ? l.map.to(x, y) : [innerWidth / 2, innerHeight / 2], show = new Show({ clock, star, phone, screen, pill, deck, spots: { pill: pill.canvas, phone: over(lays.phone, P.W / 2, 40), task: i => { const { el } = tasks.cards[i], play = el.querySelector(".play"); return play.getClientRects().length ? play : el; } } }); show.calm = calm;

  // MARK: What everybody shows
  const truth = $(".truth"), said = $(".said"), rest = truth.textContent;
  show.ears.push(s => {
    screen.show(s); phone.show(s); pill.show(s); const n = s.lines.length, idle = s.phase === "rest", much = n ? s.lines.filter(l => l.state === "done" || l.state === "skipped").length / n : 0; tasks.show(idle ? -1 : show.i, much, s.phase); if (box.dataset.phase !== s.phase) box.dataset.phase = s.phase; const t = idle ? rest : s.act.truth; if (truth.textContent !== t) truth.textContent = t;
    const heard = s.phase === "asks" ? s.asked : s.phase === "done" || s.phase === "stopped" ? s.words : ""; if (heard && said.textContent !== heard) said.textContent = heard;
  });
  /// How much of the page the kitchen takes: more when the iPhone is busy, less when the Mac is.
  const shared = () => { const busy = (show.shared ?? .42) > .43; return stage.tall ? busy ? .60 : .40 : busy ? .45 : .385; }; show.aims = () => { share.want = shared(); };

  // MARK: Every frame
  let key = "", still = 0; const now = { split: 0, share: share.at }, light = new THREE.Color(...themes.midnight.light), tone = new THREE.Color(), state = {};
  function frame(time, step) {
    clock.tick(step); share.step(step); show.split.step(); show.carry.step(); const { free } = page;
    const { phase } = show.state; tone.setRGB(...(phase === "asks" ? tones.asks : phase === "done" ? tones.done : phase === "stopped" ? tones.stopped : themes.midnight.light)); light.lerp(tone, 1 - Math.exp(-step * 4)); if (Math.abs(light.r - tone.r) + Math.abs(light.b - tone.b) < .004) light.copy(tone);
    const x = show.split.at, split = x * x * x * (x * (x * 6 - 15) + 10), carry = show.carry.at, place = star.draw(time, step), shape = `${split} ${share.at} ${free}`; if (shape !== state.shape) { state.shape = shape; deck.aim({ split, share: share.at, free, lean: [0, 0] }); } const moves = deck.step(step, calm); put(box, "--words", (1 - smooth(clamp(split * 2.2))).toFixed(3));
    const mark = [split, free, carry, share.at, page.lean.map(v => v.toFixed(3)), light.getHexString(), stage.w, stage.h, stage.shade.desk > 0 || split && stage.shade.table > 0 || moves || place ? time : 0].join(); if (mark !== key) {
      key = mark; still = 0; const there = place && split > 0 && (stage.tall ? place.y < stage.edge : place.x > stage.edge), room = there ? "table" : "desk", camera = place && stage.cameraOf(room);
      const points = stage.look({ split, carry, share: share.at, free, lean: page.lean, night: 1, light, star: place && { room, at: stage.under(place.x, place.y, camera.position.length() * (there ? .92 : .80), camera), much: place.much, light } }); stage.draw();
      for (const [name, l] of Object.entries(lays)) { const p = points[name], front = facing(p); if (front !== l.seen) { l.seen = front; l.el.classList.toggle("there", front); } if (front) { l.map = mapping(l.w, l.h, p); l.el.style.transform = fit(l.w, l.h, p); } }
      deck.lay(); const edge = Math.round(stage.edge); if (edge !== state.edge || stage.tall !== state.tall) { state.edge = edge; state.tall = stage.tall; put(box, "--edge", edge + "px"); box.classList.toggle("split", split > 0); desk.style.clipPath = split > 0 ? stage.tall ? `inset(${edge}px 0 0 0)` : `inset(0 ${stage.w - edge}px 0 0)` : ""; } const up = carry > 0; if (up !== state.up) { state.up = up; hand.classList.toggle("up", up); }
    } else still += step;
    const moving = still < .14; if (moving !== state.moving) { state.moving = moving; box.classList.toggle("moving", moving); } screen.draw(step); phone.draw(step); pill.draw(step);
    now.split = split; now.share = share.at; return now;
  }
  const resize = () => { star.resize(); pill.fit(page.w); stage.resize(); share.want = shared(); state.shape = ""; key = ""; };
  deck.aim({ split: 0, share: share.at, free: page.free, lean: [0, 0] }); stage.look({ split: 0, carry: 0, share: share.at, free: page.free, lean: [0, 0], night: 1, light }); show.tell({}); resize(); Object.assign(page, { clock, show, star, stage, deck, phone, screen, pill });
  // The kitchen is made ready while you read, so that the first step into it does not stop.
  setTimeout(() => stage.ready(), 700); addEventListener("keydown", e => { if (e.key === "Escape") show.rest(); });
  return { frame, resize, pick: i => show.i === i && !["rest", "done", "stopped"].includes(show.state.phase) ? show.rest() : show.start(i) };
}
