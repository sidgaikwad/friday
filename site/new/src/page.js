// The page. First the desk: the MacBook and the iPhone in one room, drawn in 3D, with the app windows around them. A show of four tasks runs there. Then the big table comes up over it and tells the first task step by step.
import Lenis from "lenis";
import * as THREE from "three";
import { Stage, clamp, smooth } from "./stage.js";
import { fit, facing, mapping } from "./fit.js";
import { h, tile } from "./dom.js";
import { themes, tones, settings } from "./look.js";
import { Clock } from "./clock.js";
import { Star } from "./star.js";
import { Deck } from "./deck.js";
import { Show } from "./show.js";
import { Pill } from "./pill.js";
import { acts } from "./acts.js";
import { Steps } from "./steps.js";
import * as M from "./screen.js";
import * as P from "./ios.js";

const $ = s => document.querySelector(s), ask = new URLSearchParams(location.search), box = $(".stage"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches, slim = () => innerWidth < 700;
document.documentElement.classList.toggle("plain", ask.has("plain")); document.documentElement.classList.toggle("calm", calm);
/// A number that goes softly to where it should be.
class Soft { constructor(at, long) { this.at = this.want = at; this.long = long; } step(dt) { if (this.at === this.want) return; this.at += (this.want - this.at) * (calm ? 1 : 1 - Math.exp(-dt * 4.6 / this.long)); if (Math.abs(this.at - this.want) < .0008) this.at = this.want; } }

const clock = new Clock(), star = new Star($("#star"), box, clock), screen = new M.Screen(), phone = new P.Phone(), share = new Soft(.42, .75), page = { lean: [0, 0], aim: [0, 0], cover: 0 }; star.calm = phone.calm = calm;
const lays = { mac: { el: h("div.lay.on-mac", { "aria-hidden": "true" }, screen.el), w: M.W, h: M.H }, phone: { el: h("div.lay.on-phone", {}, phone.el), w: P.W, h: P.H } }, desk = h("div.room"), hand = h("div.room.hand"), windows = h("div.around"); for (const l of Object.values(lays)) { l.el.style.width = l.w + "px"; l.el.style.height = l.h + "px"; } desk.append(lays.mac.el, windows); hand.append(lays.phone.el); $(".screens").append(desk, hand);
const pill = new Pill({ pause: () => show.pause() }); $(".bar").append(pill.el);
let stage = null, show = null, light = new THREE.Color(...themes.midnight.light), tone = new THREE.Color();

// MARK: The four tasks, to pick from
const tabs = acts.map((a, i) => h("button", { "aria-pressed": "false", onclick: () => show.start(i) }, h("i.much"), h("b", {}, h("span.long", {}, a.name), h("span.short", {}, a.short)), h("small", {}, `${a.steps.length} steps`))); $(".tabs").append(...tabs);
const truth = $(".truth"), said = $(".said");
function watch(s) {
  screen.show(s); phone.show(s); pill.show(s); const n = s.lines.length, much = s.phase === "done" ? 1 : n ? s.lines.filter(l => l.state === "done" || l.state === "skipped").length / n : 0; tabs.forEach((t, i) => { const on = acts[i] === s.act; if (t.on !== on) { t.on = on; t.setAttribute("aria-pressed", String(on)); } t.firstChild.style.transform = `scaleX(${on ? much : 0})`; }); if (truth.textContent !== s.act.truth) truth.textContent = s.act.truth;
  const heard = s.phase === "asks" ? s.asked : s.phase === "done" || s.phase === "stopped" ? s.words : ""; if (heard && said.textContent !== heard) said.textContent = heard;
}

// MARK: Scrolling. The table comes up over the desk like a cover.
const lenis = calm ? null : new Lenis({ lerp: .1 }), next = $("#steps"), goes = (to, long = 1.5) => lenis ? lenis.scrollTo(to, { duration: long }) : scrollTo({ top: typeof to === "number" ? to : $(to).offsetTop });
const links = [...document.querySelectorAll(".sections a")]; function mark() { page.cover = clamp(1 - next.getBoundingClientRect().top / innerHeight); for (const e of [box, next]) e.style.setProperty("--cover", page.cover.toFixed(4)); const above = id => $(id).getBoundingClientRect().top < innerHeight * .5, at = above("#get") ? "get" : above("#steps") ? "steps" : "top"; for (const a of links) a.toggleAttribute("aria-current", a.dataset.to === at); }
addEventListener("scroll", mark, { passive: true }); for (const a of [...links, $(".logo")]) a.onclick = e => { e.preventDefault(); const to = a.dataset.to ?? "top"; goes(to === "top" ? 0 : "#" + to); };
addEventListener("pointermove", e => { if (e.pointerType !== "touch") page.aim = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; }, { passive: true });

// MARK: Every frame
let before = performance.now(), key = "", still = 0; const free = [76, 150], put = (el, name, value) => { if (el[name] !== value) { el[name] = value; el.style.setProperty(name, value); } };
function frame(time) {
  const step = clamp((time - before) / 1000, 0, .05); before = time; const soft = 1 - Math.exp(-step * 4);
  for (const i of [0, 1]) { const to = calm ? 0 : page.aim[i]; page.lean[i] += (to - page.lean[i]) * soft; if (Math.abs(to - page.lean[i]) < .002) page.lean[i] = to; }
  steps.frame(step, page.lean); const gone = page.cover >= 1; if (gone !== page.gone) { page.gone = gone; box.style.visibility = gone ? "hidden" : ""; } if (gone) return; clock.tick(step); share.step(step); show.split.step(); show.carry.step();
  const { phase } = show.state; tone.setRGB(...(phase === "asks" ? tones.asks : phase === "done" ? tones.done : phase === "stopped" ? tones.stopped : themes.midnight.light)); light.lerp(tone, 1 - Math.exp(-step * 4)); if (Math.abs(light.r - tone.r) + Math.abs(light.b - tone.b) < .004) light.copy(tone);
  const x = show.split.at, split = x * x * x * (x * (x * 6 - 15) + 10), carry = show.carry.at, place = star.draw(time, step), shape = `${split} ${share.at}`; if (shape !== page.shape) { page.shape = shape; deck.aim({ split, share: share.at, free, lean: [0, 0] }); } const moves = deck.step(step, calm); put(box, "--words", (1 - smooth(clamp(split * 2.2))).toFixed(3));
  const now = [split, carry, share.at, page.lean.map(v => v.toFixed(3)), light.getHexString(), stage.w, stage.h, stage.shade.desk > 0 || split && stage.shade.table > 0 || moves || place ? time : 0].join(); if (now !== key) {
    key = now; still = 0; const there = place && split > 0 && (stage.tall ? place.y : place.x) < stage.edge, room = there ? "table" : "desk", camera = place && stage.cameraOf(room);
    const points = stage.look({ split, carry, share: share.at, free, lean: page.lean, night: 1, light, star: place && { room, at: stage.under(place.x, place.y, camera.position.length() * (there ? .92 : .80), camera), much: place.much, light } }); stage.draw();
    for (const [name, l] of Object.entries(lays)) { const p = points[name], front = facing(p); if (front !== l.seen) { l.seen = front; l.el.classList.toggle("there", front); } if (front) { l.map = mapping(l.w, l.h, p); l.el.style.transform = fit(l.w, l.h, p); } }
    deck.lay(); const edge = Math.round(stage.edge); if (edge !== page.edge || stage.tall !== page.tall) { page.edge = edge; page.tall = stage.tall; put(box, "--edge", edge + "px"); box.classList.toggle("split", split > 0); desk.style.clipPath = split > 0 ? stage.tall ? `inset(${edge}px 0 0 0)` : `inset(0 0 0 ${edge}px)` : ""; } const up = carry > 0; if (up !== page.up) { page.up = up; hand.classList.toggle("up", up); }
  } else still += step;
  const moving = still < .14; if (moving !== page.moving) { page.moving = moving; box.classList.toggle("moving", moving); } screen.draw(step); phone.draw(step); pill.draw(step);
}
let deck = null; const steps = new Steps(y => goes(y, 1.1));
function resize() { star.resize(); free[0] = slim() ? 64 : 76; free[1] = Math.round(box.clientHeight - $(".below").offsetTop) + 6; const said = $(".words"); free[2] = said.offsetTop + said.offsetHeight + 12; pill.fit(innerWidth); stage.resize(); share.want = shared(); page.shape = ""; mark(); steps.resize(calm); key = ""; }
/// How much of the page the kitchen takes: more when the iPhone is busy, less when the Mac is.
const shared = () => { const busy = (show.shared ?? .42) > .43; return stage.tall ? busy ? .60 : .40 : busy ? .45 : .385; };

const load = src => new Promise((ok, no) => new THREE.TextureLoader().load(src, ok, undefined, no));
async function start() {
  try { if (ask.has("flat")) throw 0; stage = new Stage($("#room"), box, { plaster: await load("assets/plaster.webp") }); } catch (error) { if (error) console.info("No 3D here:", error.message); stage = new Stage(null, box); document.documentElement.classList.add("flat"); }
  deck = new Deck(stage, windows); const over = (l, x, y) => () => l.map ? l.map.to(x, y) : [innerWidth / 2, innerHeight / 2]; show = new Show({ clock, star, phone, screen, pill, deck, spots: { pill: pill.canvas, phone: over(lays.phone, P.W / 2, 40) } }); show.calm = calm; show.ears.push(watch); show.aims = () => { share.want = shared(); }; deck.aim({ split: 0, share: .42, free, lean: [0, 0] });
  stage.look({ split: 0, carry: 0, share: .42, free, lean: [0, 0], night: 1, light }); show.tell({}); pill.paused(false); addEventListener("resize", resize); resize(); const sizes = new ResizeObserver(resize); sizes.observe($(".below")); sizes.observe($(".flow")); document.documentElement.classList.add("lit"); window.friday = { page, clock, show, star, stage, deck, phone, screen, pill, acts, steps };
  // The kitchen is made ready while you read, so that the first step into it does not stop.
  setTimeout(() => stage.ready(), 500); const first = +(ask.get("task") ?? 1) - 1; if (calm) { show.start(first, 7).then(() => {}); show.pause(true); } else setTimeout(() => show.start(first), 900);
  const go = time => { requestAnimationFrame(go); lenis?.raf(time); frame(time); }; before = performance.now(); requestAnimationFrame(go);
}
start();
