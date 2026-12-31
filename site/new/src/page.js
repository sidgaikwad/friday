// The first view. The room is drawn in 3D; what is on the two screens is a real page, laid exactly over them, so everything on it can be pressed.
import Lenis from "lenis";
import * as THREE from "three";
import { Stage, clamp, smooth, part } from "./stage.js";
import { fit, facing, mapping } from "./fit.js";
import { h, sign, tile, nap } from "./dom.js";
import { settings, set, listen, themes, tones, isNight } from "./look.js";
import { starPath } from "./sky.js";
import { job, tell, watch, count } from "./job.js";
import { card } from "./pill.js";
import { tasks, Runner } from "./tasks.js";
import * as M from "./mac.js";
import * as P from "./ios.js";

const $ = s => document.querySelector(s), ask = new URLSearchParams(location.search), box = $(".stage"), first = $(".first"), reduce = matchMedia("(prefers-reduced-motion: reduce)");
const page = { near: 0, want: 0, focus: 0, eye: 0, lean: [0, 0], aim: [0, 0], lid: 1, turn: 1, star: null, calm: reduce.matches, shown: false };
const runner = new Runner(), act = {
  async go(id) { if (!id) { tell({ state: "rest", task: null, lines: [], at: -1, ask: null }); mac.tidy(); phone.reset(); phone.open("friday"); return; } await closer(); runner.run(id); },
  async ask(words, from) { runner.ask_(words, from); }, stop: () => runner.stop(), answer: v => runner.answer(v),
  async connect(on) { if (on) { await fly("phone", "mac").catch(() => {}); mac.friday.sky.burst(); } set("link", on); },
};
const mac = new M.Mac(tasks, act), phone = new P.Phone(tasks, act); phone.reset(); runner.meet(mac, phone);
const lays = { mac: { el: h("div.lay.on-mac", { "aria-label": "Friday on a Mac. You can use it.", role: "group" }, mac.el), w: M.W, h: M.H }, phone: { el: h("div.lay.on-phone", { "aria-label": "Friday on an iPhone. You can use it.", role: "group" }, phone.el), w: P.W, h: P.H } };
for (const l of Object.values(lays)) { l.el.style.width = l.w + "px"; l.el.style.height = l.h + "px"; } $(".screens").append(lays.mac.el, lays.phone.el);
for (const [device, l] of [[mac, lays.mac], [phone, lays.phone]]) device.local = (x, y) => { if (!l.map) return [0, 0]; const b = box.getBoundingClientRect(); return l.map.from(x - b.left, y - b.top); };

// MARK: The list under the devices
const ways = { trip: ["mac", "mac"], week: ["iphone", "mac"], pack: ["mac", "iphone"], again: ["mac", "mac"] }, small = { mac: '<svg viewBox="0 0 26 18" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4.5" y="1.5" width="17" height="11.5" rx="1.8"/><path d="M1.5 16h23" stroke-linecap="round"/></svg>', iphone: '<svg viewBox="0 0 12 18" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="1.2" width="8" height="15.6" rx="2.2"/></svg>' };
const list = $(".tasks"), truth = $(".truth"), said = $(".said");
list.append(...tasks.map(t => { const [a, b] = ways[t.id]; return h("button", { "data-id": t.id, "aria-pressed": "false", onclick: () => job.task?.id === t.id && runner.busy ? runner.stop() : act.go(t.id) }, h("i.way", { html: a === b ? small[a] : small[a] + '<svg class="to" viewBox="0 0 14 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 5h11M8.500 1.500 12 5 8.500 8.500"/></svg>' + small[b] }), h("span", {}, h("b", {}, t.tab), h("small", {}, t.about))); }));
const idle = truth.textContent, more = h("div.more", { hidden: true }); list.after(more);
watch(j => { for (const b of list.children) { const on = b.dataset.id === j.task?.id && j.state !== "rest"; b.setAttribute("aria-pressed", String(on)); b.style.setProperty("--much", on && j.lines.length ? j.lines.filter(l => l.state === "done").length / j.lines.length : 0); } truth.textContent = j.task && j.state !== "rest" ? `${j.task.truth}. Everything here is made up.` : idle; follow(j); const words = j.state === "asks" ? j.ask.line : ["done", "stopped"].includes(j.state) ? j.note : ""; if (said.textContent !== words) said.textContent = words; });

/// Where the work is. In a tall window the camera goes there, and the step and the question stand under it, large enough for a finger.
let asked = null; function follow(j) {
  const t = j.task, on = j.state === "asks" ? j.ask.on : t && ["hear", "think"].includes(j.state) ? t.from : t && j.state === "work" ? t.on : t && ["done", "stopped"].includes(j.state) ? (t.id === "week" ? "phone" : t.on) : null; if (on) page.eye = on === "phone" ? 1 : 0;
  const step = j.lines[j.at], mine = j.state === "asks" && j.ask.on === "mac"; more.hidden = !t || j.state === "rest" || !(step || j.said); if (mine) { if (asked !== j.ask) more.replaceChildren(h("b", {}, j.ask.line), ...card(j.ask, v => runner.answer(v))); } else more.replaceChildren(h("b", {}, j.state === "work" && step ? step.words : j.state === "asks" ? j.ask.line : ["done", "stopped"].includes(j.state) ? j.note : j.said), h("small", {}, j.lines.length ? count(j.lines) : "")); asked = mine ? j.ask : null;
}
// MARK: Coming closer. The scroll says how near you are; a task takes you there.
const lenis = page.calm ? null : new Lenis({ lerp: .11 }); const reach = () => innerHeight * .92;
async function closer() { if (page.calm || page.near > .9) return; const to = first.offsetTop + reach() * 1.04; if (lenis) lenis.scrollTo(to, { duration: 1.25, easing: t => 1 - (1 - t) ** 4 }); else scrollTo(0, to); await nap(620); }
$("#try").onclick = e => { e.preventDefault(); closer(); };
addEventListener("scroll", () => { page.want = page.calm ? 0 : clamp((scrollY - first.offsetTop) / reach()); }, { passive: true });
box.addEventListener("pointermove", e => { if (e.pointerType === "touch") return; const on = e.target.closest(".lay"); page.aim = on ? page.aim : [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; });
for (const [name, l] of Object.entries(lays)) l.el.addEventListener("pointerdown", () => { page.eye = name === "phone" ? 1 : 0; }, true);
let last = 0; addEventListener("keydown", e => { if (e.key !== "Escape" || !runner.busy) return; if (e.timeStamp - last < 700) runner.stop(); last = e.timeStamp; });
document.addEventListener("focusin", e => { if (e.target.closest(".lay") && page.want < .5 && e.target.matches(":focus-visible") && !e.target.matches("input")) closer(); });

// MARK: The star flies from one device to the other
const over = $("#star"), pen = over.getContext("2d"), shape = new Path2D(starPath), bits = [];
const spot = where => where === "mac" ? lays.mac.map.to(...(settings.barAt === "top" ? [430, 44] : [404, 500])) : lays.phone.map.to(P.W / 2, 23);
async function fly(from, to, signal) {
  if (page.calm || !lays.mac.map) return nap(150, signal); const long = 780, start = performance.now(); page.star = { from, to, start, long }; try { await nap(long, signal); } finally { page.star = null; } (to === "mac" ? mac.pill.sky : phone.sky).burst();
}
runner.fly = fly; runner.calm = page.calm; mac.calm = phone.calm = page.calm;
function flight(now, step) {
  const s = page.star; if (!s && !bits.length) { if (over.used) { pen.setTransform(1, 0, 0, 1, 0, 0); pen.clearRect(0, 0, over.width, over.height); over.used = false; } return null; }
  over.used = true; const dots = over.dots; pen.setTransform(dots, 0, 0, dots, 0, 0); pen.clearRect(0, 0, box.clientWidth, box.clientHeight); pen.globalCompositeOperation = "lighter"; const light = themes[settings.theme].light, c = a => `rgb(${light.map(v => Math.round(v * 255)).join(" ")} / ${a})`; let place = null;
  if (s) { const t = clamp((now - s.start) / s.long), k = t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2, a = spot(s.from), b = spot(s.to), top = Math.min(a[1], b[1]) - Math.abs(a[0] - b[0]) * .16, m = [(a[0] + b[0]) / 2, top - 30], q = n => (1 - k) ** 2 * a[n] + 2 * k * (1 - k) * m[n] + k * k * b[n]; place = [q(0), q(1)]; const grow = Math.sin(Math.PI * t), size = 16 + 26 * grow;
    for (let i = 0; i < 3; i++) bits.push({ x: place[0] + (Math.random() - .5) * 7, y: place[1] + (Math.random() - .5) * 7, vx: (Math.random() - .5) * 34, vy: (Math.random() - .3) * 40, life: 1, size: .6 + Math.random() * 1.7 });
    const g = pen.createRadialGradient(...place, 0, ...place, size * 3.6); g.addColorStop(0, c(.62)); g.addColorStop(.25, c(.2)); g.addColorStop(1, c(0)); pen.fillStyle = g; pen.beginPath(); pen.arc(...place, size * 3.6, 0, 7); pen.fill(); pen.save(); pen.translate(...place); pen.rotate(grow * .5); pen.scale(size / 17, size / 17); pen.translate(-17, -17); pen.fillStyle = "#fff"; pen.shadowColor = c(1); pen.shadowBlur = 14 * dots; pen.fill(shape); pen.restore(); place = { x: place[0], y: place[1], much: .35 + .65 * grow }; }
  for (let i = bits.length - 1; i >= 0; i--) { const p = bits[i]; p.life -= step * 1.5; if (p.life <= 0) { bits.splice(i, 1); continue; } p.x += p.vx * step; p.y += p.vy * step; p.vy += 46 * step; pen.fillStyle = c(p.life * .9); pen.beginPath(); pen.arc(p.x, p.y, p.size * p.life, 0, 7); pen.fill(); }
  return place;
}

// MARK: Sounds, only when you turn them on
let audio; runner.sound = kind => { if (!settings.sounds) return; audio ??= new AudioContext(); const now = audio.currentTime; ({ hear: [660], asks: [520, 780], done: [620, 930], stopped: [420] })[kind].forEach((f, i) => { const o = audio.createOscillator(), g = audio.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0, now + i * .11); g.gain.linearRampToValueAtTime(.055, now + i * .11 + .015); g.gain.exponentialRampToValueAtTime(.0001, now + i * .11 + .42); o.connect(g).connect(audio.destination); o.start(now + i * .11); o.stop(now + i * .11 + .5); }); };

// MARK: Every frame
let stage = null, before = performance.now(), key = "", still = 0, seen = true; const light = new THREE.Color(...themes[settings.theme].light), at = new THREE.Color();
const dye = () => { const c = themes[settings.theme].light.map(v => Math.round(v * 255)).join(" "); document.documentElement.style.setProperty("--light", c); }; listen(dye); dye();
new IntersectionObserver(all => { seen = all.at(-1).isIntersecting; }).observe(box);
function frame(now) {
  const step = Math.min(.05, (now - before) / 1000); before = now; if (!seen) return; const soft = 1 - Math.exp(-step * 5);
  page.near += (page.want - page.near) * (1 - Math.exp(-step * 14)); if (Math.abs(page.want - page.near) < .0004) page.near = page.want; page.focus += (page.eye - page.focus) * (1 - Math.exp(-step * 5)); if (Math.abs(page.eye - page.focus) < .0008) page.focus = page.eye; for (const i of [0, 1]) { page.lean[i] += ((page.calm ? 0 : page.aim[i]) - page.lean[i]) * soft; if (Math.abs(page.aim[i] - page.lean[i]) < .002) page.lean[i] = page.aim[i]; }
  if (page.open !== undefined) { const t = (now - page.open) / 1000; page.lid = smooth(part(t, .15, 1.55)); page.turn = .5 + .5 * smooth(part(t, .95, 2.35)); lays.mac.el.style.opacity = part(t, 1.15, 1.6); lays.phone.el.style.opacity = part(t, 2.1, 2.5); if (t > 2.6) { page.open = undefined; page.lid = page.turn = 1; box.classList.add("ready"); mac.friday.sky.burst(); phone.sky.burst(); } }
  const place = flight(now, step), tone = job.state === "asks" ? tones.asks : job.state === "done" ? tones.done : job.state === "stopped" ? tones.stopped : themes[settings.theme].light; at.setRGB(...tone); light.lerp(at, 1 - Math.exp(-step * 4)); if (Math.abs(light.r - at.r) + Math.abs(light.g - at.g) + Math.abs(light.b - at.b) < .004) light.copy(at);
  const words = 1 - smooth(part(page.near, .06, .5)); if (words !== page.words) { page.words = words; box.style.setProperty("--words", words); $(".words").inert = words < .1; box.classList.toggle("close", page.near > .6); }
  if (stage) {
    const now_ = [page.near.toFixed(4), stage.tall ? page.focus.toFixed(4) : 0, page.free, page.lean.map(v => v.toFixed(3)), page.lid, page.turn, light.getHexString(), isNight(), stage.w, stage.h, stage.shade > 0 ? now : 0, place ? now : 0].join(); if (now_ !== key) {
      key = now_; still = 0; stage.light.copy(light); const points = stage.look({ near: page.near, focus: smooth(page.focus), free: [page.head, page.free], lean: page.lean, lid: page.lid, turn: page.turn, night: isNight() ? 1 : .8, star: place && { at: stage.under(place.x, place.y), much: place.much, light } }); stage.draw(); lay(points);
    } else still += step;
  }
  // While they move, the two screens are pictures; at rest they are sharp again.
  const moves = still < .12; if (moves !== page.moves) { page.moves = moves; for (const l of Object.values(lays)) l.el.style.willChange = moves ? "transform" : "auto"; }
  if (mac.wins.friday.open) mac.friday.sky.draw(step); if (job.state !== "rest") mac.pill.sky.draw(step); if (phone.now === "friday") phone.sky.draw(step);
}
function lay(points) { for (const [name, l] of Object.entries(lays)) { const front = facing(points[name]); l.el.classList.toggle("there", front); if (!front) continue; l.map = mapping(l.w, l.h, points[name]); l.el.style.transform = fit(l.w, l.h, points[name]); } }
/// Without 3D the two screens stand side by side in plain frames.
function plain() { const w = box.clientWidth, tall = w / box.clientHeight < 1.05, s = tall ? (w - 40) / M.W : Math.min(w * .60 / M.W, box.clientHeight * .62 / M.H), x = tall ? 20 : w - s * M.W - w * .035 - 60, y = tall ? box.clientHeight * .46 : box.clientHeight * .17, r = s * (tall ? .62 : .82), px = Math.min(w - r * P.W - 16, x + s * M.W - r * P.W * .42), py = y + s * M.H - r * P.H + (tall ? 40 : 46), rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; lay({ mac: rect(x, y, s * M.W, s * M.H), phone: rect(px, py, r * P.W, r * P.H) }); }
const panel = $(".panel"); new ResizeObserver(() => { page.free = Math.round(box.clientHeight - panel.parentNode.offsetTop - panel.offsetTop) + 6; page.head = 68; }).observe(panel);
function resize() { if (innerWidth < 600 && !runner.busy && !page.met) { page.met = true; page.eye = page.focus = 1; } over.dots = Math.min(2, devicePixelRatio || 1); over.width = box.clientWidth * over.dots; over.height = box.clientHeight * over.dots; if (stage) { stage.resize(); key = ""; } else plain(); dispatchEvent(new Event("scroll")); }

const load = src => new Promise((ok, no) => new THREE.TextureLoader().load(src, ok, undefined, no));
async function start() {
  try { if (ask.has("flat")) throw 0; const [wood, plaster] = await Promise.all([load("assets/wood.webp"), load("assets/plaster.webp")]); stage = new Stage($("#room"), box, { wood, plaster }); } catch (error) { stage = null; document.documentElement.classList.add("flat"); }
  addEventListener("resize", resize); resize(); page.near = page.want; document.documentElement.classList.add("lit"); document.documentElement.classList.toggle("still", page.calm);
  if (stage && !page.calm && !ask.has("fast") && page.want < .3) { page.open = performance.now() + 120; page.lid = 0; page.turn = .5; } else box.classList.add("ready");
  const go = now => { lenis?.raf(now); frame(now); requestAnimationFrame(go); }; before = performance.now(); requestAnimationFrame(go);
}
window.friday = { page, runner, mac, phone, job, act, settings, set, get stage() { return stage; } }; start();
