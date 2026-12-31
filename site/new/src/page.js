// The first view. Two rooms are drawn in 3D: the desk with the MacBook, and the dining table with the iPhone. What is on the screens, and the windows around the Mac, are real pieces of the page laid exactly into those rooms, so everything can be used.
import Lenis from "lenis";
import { wheel } from "./wheel.js";
import * as THREE from "three";
import { Stage, clamp, smooth, part } from "./stage.js";
import { fit, facing, mapping } from "./fit.js";
import { h, tile, nap } from "./dom.js";
import { settings, set, listen, themes, tones, isNight } from "./look.js";
import { job, tell, watch } from "./job.js";
import { tasks, Runner } from "./tasks.js";
import { Star } from "./star.js";
import { Around } from "./around.js";
import { Trip } from "./trip.js";
import * as M from "./mac.js";
import * as P from "./ios.js";

const $ = s => document.querySelector(s), ask = new URLSearchParams(location.search), box = $(".stage"), first = $(".opening"), reduce = matchMedia("(prefers-reduced-motion: reduce)");
document.documentElement.classList.toggle("plain", ask.has("plain"));
/// What moves on its own path to where it should be: how near you are, which room, how close to the screen.
class Soft { constructor(at, long) { this.at = this.want = at; this.long = long; this.speed = 0; } step(dt, calm) { if (this.at === this.want) return false; if (calm) { this.at = this.want; return true; } const o = 4.9 / this.long, d = this.at - this.want, e = Math.exp(-o * dt), v = (this.speed + o * d) * dt; this.speed = (this.speed - o * v) * e; this.at = this.want + (d + v) * e; if (Math.abs(this.at - this.want) < .0006 && Math.abs(this.speed) < .004) { this.at = this.want; this.speed = 0; } return true; } }
const near = new Soft(0, .34), slide_ = new Soft(0, 1.15), deep = new Soft(0, .8), come = new Soft(0, 1.9), flip = new Soft(0, 1.25), badge = new Soft(0, 1.6), softs = [near, slide_, deep, come, flip, badge];
const page = { near, room: "mac", lean: [0, 0], aim: [0, 0], calm: reduce.matches, head: 76, free: 92, get slide() { return slide_.at; }, get deepWant() { return deep.want; } };

const runner = new Runner(), star = new Star($("#star"), box); let around = null;
const act = {
  /// The four tasks come out of the Mac's screen, to pick from.
  offer: i => { if (runner.busy) return; dive(0); around.offer(i); },
  async go(id) {
    if (!id) { tell({ state: "rest", task: null, lines: [], at: -1, ask: null }); around.back(); mac.tidy(); phone.reset(); phone.open("friday"); return; }
    dive(0); around.shut(); await closer(); const t = tasks.find(t => t.id === id);
    // Asked on the iPhone: you go there first, and press it yourself.
    if (t.from === "phone" && settings.link && page.room !== "phone") { if (job.state !== "rest") act.go(null); await turnTo("phone"); phone.open("friday"); phone.el.classList.add("invites"); return; }
    if (t.from === "mac" && page.room !== "mac") await turnTo("mac"); phone.el.classList.remove("invites"); around.unload(); runner.run(id);
  },
  async ask(words, from) { phone.el.classList.remove("invites"); runner.ask_(words, from); }, stop: () => runner.stop(), answer: v => runner.answer(v), busy: () => runner.busy,
  /// From the big table back up to the Mac, where the same trip runs in the apps.
  async watchTrip() { await up(); act.go("trip"); },
  async connect(on) { set("link", on); if (on) mac.friday.sky.burst(); },
};
const mac = new M.Mac(tasks, act), phone = new P.Phone(tasks, act); phone.reset(); runner.meet(mac, phone);
const lays = { mac: { el: h("div.lay.on-mac", { "aria-label": "Friday on a Mac. You can use it.", role: "group" }, mac.el), w: M.W, h: M.H }, phone: { el: h("div.lay.on-phone", { "aria-label": "Friday on an iPhone. You can use it.", role: "group" }, phone.el), w: P.W, h: P.H } };
const rooms = { mac: h("div.room"), phone: h("div.room") }; for (const [n, l] of Object.entries(lays)) { l.el.style.width = l.w + "px"; l.el.style.height = l.h + "px"; rooms[n].append(l.el); } $(".screens").append(rooms.mac, rooms.phone);
for (const [device, l] of [[mac, lays.mac], [phone, lays.phone]]) device.local = (x, y) => { if (!l.map) return [0, 0]; const b = box.getBoundingClientRect(); return l.map.from(x - b.left, y - b.top); };
for (const d of [mac, phone]) { d.touch = (el, signal, how) => star.touch(el, signal, how); d.calm = page.calm; } runner.rest = () => star.hide(); runner.calm = star.calm = page.calm;

// MARK: From room to room, as if you swiped
const spot = where => () => { const l = lays[where]; if (!l.map || !l.seen) return [box.clientWidth * (where === "mac" ? -.3 : 1.3), box.clientHeight * .5]; return where === "mac" ? l.map.to(M.W / 2, settings.barAt === "top" ? 47 : M.H - 88) : l.map.to(P.W / 2, 23); };
async function turnTo(room, signal) {
  if (page.room === room) return; page.room = room; for (const b of document.querySelectorAll("[data-room]")) b.setAttribute("aria-pressed", String(b.dataset.room === room)); mark(); around.shut(); dive(0); slide_.want = room === "phone" ? 1 : 0; if (room === "phone") { come.want = 1; if (!page.met) { page.met = true; flip.at = page.calm ? 1 : 0; setTimeout(() => flip.want = 1, page.calm ? 0 : 1050); } }
  await nap(page.calm ? 60 : 900, signal);
}
/// The star takes the task with it.
async function fly(from, to, signal) { if (page.calm) { await turnTo(to, signal); return nap(150, signal); } if (to === "phone") around.load(job.task?.id === "pack" ? job.lines : null); star.show(spot(from)); await nap(140, signal); star.go(spot(to), 980, .10); turnTo(to).catch(() => {}); const slow = to === "phone" && flip.at < .9; await nap(slow ? 2100 : 1080, signal); star.hide(); (to === "mac" ? mac.pill.sky : phone.sky).burst(); }
runner.fly = fly; runner.look = turnTo;

// MARK: The panel under it
const panel = $(".panel"), now = $(".does"), pick = $(".choose"), said = $(".said"), truth = now.lastElementChild, idle = truth.textContent;
for (const b of panel.querySelectorAll("[data-room]")) b.onclick = () => { if (runner.busy) return; turnTo(b.dataset.room); };
pick.onclick = async () => { if (runner.busy) return runner.stop(); if (around.fan) return around.shut(); await closer(); await turnTo("mac"); if (job.state !== "rest") act.go(null); around.offer(0); };
watch(j => {
  const t = j.task, on = j.state !== "rest" && t, step = j.lines[j.at], words = !on ? now.dataset.idle : j.state === "work" && step ? step.words : j.state === "asks" ? j.ask.line : ["done", "stopped"].includes(j.state) ? j.note : j.said || "I'm listening"; now.firstElementChild.textContent = words; truth.textContent = on ? `${t.truth}. All made up here.` : idle; now.style.setProperty("--much", on && j.lines.length ? j.lines.filter(l => l.state === "done").length / j.lines.length : 0); now.dataset.state = j.state;
  pick.textContent = runner.busy ? "Stop" : on ? "Another task" : "Pick a task"; const heard = j.state === "asks" ? j.ask.line : ["done", "stopped"].includes(j.state) ? j.note : ""; if (said.textContent !== heard) said.textContent = heard; around?.watch(j); if (j.state === "done" && j.task.on === "mac") setTimeout(() => job.state === "done" && around.back(), 1500);
});

// MARK: Coming closer. The scroll opens the Mac.
const lenis = page.calm ? null : new Lenis({ lerp: .1 }), reach = () => innerHeight * (page.calm ? .5 : 1.55), closeness = () => { const much = clamp((scrollY - first.offsetTop) / reach()); return page.calm ? +(much > .5) : much; }, open = () => near.want > .92;
wheel(box, page.calm);
async function closer() { if (open()) return; const to = first.offsetTop + reach() * 1.06; if (lenis) lenis.scrollTo(to, { duration: 1.9, easing: t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2 }); else scrollTo(0, to); await nap(page.calm ? 160 : 2050); }
addEventListener("scroll", () => { const to = closeness(); if (page.calm && to !== near.want) { box.classList.remove("cut"); box.offsetWidth; box.classList.add("cut"); } near.want = to; if (near.want < .9 && page.room === "phone" && !runner.busy) turnTo("mac"); if (near.want < .9) dive(0); mark(); }, { passive: true });
box.addEventListener("pointermove", e => { if (e.pointerType === "touch") return; page.aim = e.target.closest(".lay, .float") ? page.aim : [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; });
/// Close to the screen, to read and set things.
function dive(to) { if (deep.want === to) return; deep.want = to; box.classList.toggle("deep", !!to); around?.update(); }
lays.mac.el.addEventListener("click", e => { if (runner.busy || around.fan || !open() || e.target.closest(".try, .big, .pill, .box, .menubar")) return; if (e.target.closest(".win, .dock")) dive(1); });
box.addEventListener("click", e => { if (e.target.closest(".lay, .float, .panel")) return; if (around.fan) around.shut(); else if (deep.want) dive(0); else if (!runner.busy) around.back(); });
let last = 0; addEventListener("keydown", e => {
  if (around?.fan && (e.key === "ArrowLeft" || e.key === "ArrowRight")) { e.preventDefault(); around.turn(clamp(around.pick + (e.key === "ArrowRight" ? 1 : -1), 0, tasks.length - 1)); } if (e.key !== "Escape") return;
  if (runner.busy) { if (e.timeStamp - last < 700) runner.stop(); last = e.timeStamp; } else if (around.fan) around.shut(); else if (deep.want) dive(0); else around.back();
});
document.addEventListener("focusin", e => { if (e.target.closest(".room") && !open() && e.target.matches(":focus-visible")) closer(); });
// A finger that swipes beside the devices goes to the other room.
let from = null; box.addEventListener("pointerdown", e => { from = e.pointerType === "touch" && !e.target.closest(".lay, .float, .panel") ? [e.clientX, e.clientY] : null; }); box.addEventListener("pointerup", e => { if (!from || !open() || runner.busy) return; const x = e.clientX - from[0]; if (Math.abs(x) > 56 && Math.abs(x) > Math.abs(e.clientY - from[1]) * 1.4) turnTo(x < 0 ? "phone" : "mac"); });

// MARK: The bar
const links = [...document.querySelectorAll(".sections a")], above = (id, much) => $(id).getBoundingClientRect().top < innerHeight * much; function mark() { const at = above("#get", .55) ? "get" : above("#trip", .5) ? "trip" : near.want < .5 ? "" : page.room; for (const a of links) a.toggleAttribute("aria-current", a.dataset.to === at); }
/// Back to the desk with the open Mac, from wherever you are on the page.
async function up() { if (scrollY > first.offsetTop + first.offsetHeight - innerHeight) { const to = first.offsetTop + reach() * 1.1; lenis ? lenis.scrollTo(to, { duration: 1.4 }) : scrollTo(0, to); await nap(page.calm ? 160 : 1450); } await closer(); }
for (const a of links) a.onclick = async e => { const to = a.dataset.to; if (to === "get" || to === "trip") { if (lenis) { e.preventDefault(); lenis.scrollTo("#" + to, { duration: 1.6, offset: to === "trip" ? Math.max(0, $(".trip h2").offsetTop - innerHeight * .15) : 0 }); } return; } e.preventDefault(); await up(); if (!runner.busy) turnTo(to); };
$(".logo").onclick = e => { e.preventDefault(); lenis ? lenis.scrollTo(0, { duration: 1.4 }) : scrollTo(0, 0); };

// MARK: Sounds, only when you turn them on
let audio; runner.sound = kind => { if (!settings.sounds) return; audio ??= new AudioContext(); const now = audio.currentTime; ({ hear: [660], asks: [520, 780], done: [620, 930], stopped: [420] })[kind].forEach((f, i) => { const o = audio.createOscillator(), g = audio.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0, now + i * .11); g.gain.linearRampToValueAtTime(.055, now + i * .11 + .015); g.gain.exponentialRampToValueAtTime(.0001, now + i * .11 + .42); o.connect(g).connect(audio.destination); o.start(now + i * .11); o.stop(now + i * .11 + .5); }); };

// MARK: Every frame
let stage = null, before = performance.now(), key = "", still = 0, seen = true; const light = new THREE.Color(...themes[settings.theme].light), at = new THREE.Color();
const dye = () => { document.documentElement.style.setProperty("--light", themes[settings.theme].light.map(v => Math.round(v * 255)).join(" ")); $(".screens").dataset.night = isNight(); }; listen(dye); dye();
new IntersectionObserver(all => { seen = all.at(-1).isIntersecting; }).observe(box);
const put = (el, name, value) => { if (el[name] !== value) { el[name] = value; el.style.setProperty(name, value); } };
function frame(time) {
  const step = Math.min(.05, (time - before) / 1000); before = time; if (!seen) return; const soft = 1 - Math.exp(-step * 5); for (const s of softs) s.step(step, page.calm);
  for (const i of [0, 1]) { const to = page.calm ? 0 : page.aim[i]; page.lean[i] += (to - page.lean[i]) * soft; if (Math.abs(to - page.lean[i]) < .002) page.lean[i] = to; }
  const tone = job.state === "asks" ? tones.asks : job.state === "done" ? tones.done : job.state === "stopped" ? tones.stopped : themes[settings.theme].light; at.setRGB(...tone); light.lerp(at, 1 - Math.exp(-step * 4)); if (Math.abs(light.r - at.r) + Math.abs(light.g - at.g) + Math.abs(light.b - at.b) < .004) light.copy(at);
  const n = near.at, lid = smooth(part(n, .03, .60)), wake = smooth(part(n, .24, .50)); put(box, "--words", (1 - smooth(part(n, .03, .30))).toFixed(3)); put(box, "--hint", (1 - smooth(part(n, .01, .12))).toFixed(3)); if ((n > .8) !== page.close) { page.close = n > .8; box.classList.toggle("close", page.close); $(".words").inert = page.close; around.show(page.close); }
  stage.light.copy(light); const place = star.draw(time, step), moves = around.step(step, false), slide = slide_.at, now_ = [n, slide, deep.at, come.at, flip.at, badge.at, page.free, page.lean.map(v => v.toFixed(3)), light.getHexString(), isNight(), stage.w, stage.h, slide < 1 && stage.shade.mac > 0 || slide > 0 && stage.shade.phone > 0 || moves || place ? time : 0].join();
  if (now_ !== key) {
    key = now_; still = 0; const far = place && stage.camera.position.length() * .72, points = stage.look({ near: n, deep: deep.at, slide, lid, wake, badge: badge.at * (1 - part(lid, .1, .55)), come: come.at, flip: flip.at, free: [page.head, page.free], lean: page.lean, night: isNight() ? 1 : .8, light, star: place && { at: stage.under(place.x, place.y, slide < .5 ? far : stage.table.camera.position.length() * .9, stage.cameraOf(slide < .5 ? "mac" : "phone")), much: place.much, light } }); stage.draw();
    for (const [name, l] of Object.entries(lays)) { const p = points[name], front = !!p && facing(p) && (name === "phone" || wake > .01); if (front !== l.seen) { l.seen = front; l.el.classList.toggle("there", front); } if (!front) continue; l.map = mapping(l.w, l.h, p); l.el.style.transform = fit(l.w, l.h, p); } put(lays.mac.el, "opacity", wake > .995 ? "1" : wake.toFixed(3)); around.step(0, true);
    if (slide !== page.edge) { page.edge = slide; const on = slide > 0 && slide < 1; box.classList.toggle("turns", on); put(box, "--edge", ((1 - slide) * 100).toFixed(3) + "%"); rooms.mac.style.visibility = slide === 1 ? "hidden" : ""; rooms.phone.style.visibility = slide === 0 ? "hidden" : ""; rooms.mac.inert = slide === 1; rooms.phone.inert = slide === 0; }
  } else still += step;
  // While they move, the pieces are pictures; at rest they are sharp again.
  const moving = still < .14; if (moving !== page.moving) { page.moving = moving; box.classList.toggle("moving", moving); }
  if (slide < 1 && wake > 0) { if (mac.wins.friday.open) mac.friday.sky.draw(step); if (job.state !== "rest") mac.pill.sky.draw(step); } if (slide > 0 && phone.now === "friday") phone.sky.draw(step);
}
function resize() { star.resize(); page.free = Math.round(box.clientHeight - panel.parentNode.offsetTop - panel.offsetTop) + 14; page.head = innerWidth < 700 ? 66 : 76; stage.resize(); key = ""; around?.update({ soft: .3 }); dispatchEvent(new Event("scroll")); }

const load = src => new Promise((ok, no) => new THREE.TextureLoader().load(src, ok, undefined, no));
async function start() {
  try { if (ask.has("flat")) throw 0; stage = new Stage($("#room"), box, { plaster: await load("assets/plaster.webp") }); } catch (error) { if (error) console.info("No 3D here:", error.message); stage = new Stage(null, box); document.documentElement.classList.add("flat"); }
  stage.look({ near: 1, deep: 0, slide: 0, lid: 1, wake: 1, badge: 0, come: 0, flip: 0, free: [0, 0], lean: [0, 0], night: 1, light }); around = new Around(h("div.around"), stage, { mac, page, act, tasks }); rooms.mac.append(around.layer); around.table = h("div.around"); rooms.phone.append(around.table); around.watch(job);
  addEventListener("resize", resize); new ResizeObserver(resize).observe(panel); near.at = near.want = closeness(); resize(); document.documentElement.classList.add("lit"); badge.at = page.calm ? 1 : 0; badge.want = 1;
  // The table is made ready while you read, so that the first swipe does not stop.
  setTimeout(() => stage.ready(), 1200);
  const trip = window.friday.trip = new Trip(page, act); let was = performance.now(); addEventListener("pointermove", e => { if (e.pointerType !== "touch" && !seen) page.aim = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; }, { passive: true });
  setTimeout(() => trip.ready(), 1700);
  const go = time => { lenis?.raf(time); frame(time); trip.frame(Math.min(.05, Math.max(0, time - was) / 1000)); was = time; requestAnimationFrame(go); }; before = performance.now(); requestAnimationFrame(go);
}
window.friday = { page, runner, mac, phone, job, act, settings, set, star, turnTo, dive, softs: { near, slide: slide_, deep, come, flip, badge }, get stage() { return stage; }, get around() { return around; } }; start();
