// The page starts here, and this part is small: the headline, the four tasks and the scrolling. The desk that answers and the trip under it come later, when the page is already there to read and to press.
import Lenis from "lenis";
import { Tasks } from "./tasks.js";
import { clamp, isLow, isTall, plan } from "./plan.js";
import { size, lay, boxOf } from "./plate.js";
import { Pace } from "./pace.js";

const $ = s => document.querySelector(s), ask = new URLSearchParams(location.search), box = $(".stage"), below = $(".below"), root = document.documentElement, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
root.classList.toggle("plain", ask.has("plain")); root.classList.toggle("calm", calm);
/// What the parts share: where the mouse is, how far the desk leans with it, how far the table has come up, and what of the page is taken.
const page = window.friday = { calm, ask, lean: [0, 0], sway: [0, 0], aim: [0, 0], cover: 0, free: [76, 110, 0, 20], need: [76, 110, 0, 20], desk: null, steps: null };

// MARK: The four tasks. Press one, and the desk starts it. Press it again, and it stops.
let waits = -1; const room = document.createElement("div"); room.className = "room"; $(".screens").append(room);
const tasks = page.tasks = new Tasks(i => { if (page.desk) return page.desk.pick(i); waits = waits === i ? -1 : i; tasks.show(waits, 0, waits < 0 ? "rest" : "wait"); desk(); }); page.room = room; box.insertBefore(tasks.el, $("#star"));

/// How much smaller the desk gets on its way back.
const BACK = .14;

// MARK: Scrolling. The table comes up over the desk like a cover, and in the parts with steps a hard flick is slowed down.
const pace = new Pace(), lenis = calm ? null : new Lenis({ lerp: .1, virtualScroll: s => { if (s.event.type === "wheel") s.deltaY = pace.allow(s.deltaY, lenis.targetScroll); } }), next = $("#steps"), veil = $(".veil"), crown = $(".crown"), goes = page.goes = (to, long = 1.5, then) => { if (lenis) return lenis.scrollTo(to, { duration: long, onComplete: then }); scrollTo({ top: typeof to === "number" ? to : $(to).offsetTop }); then?.(); };
/// The next part doesn't only lie down on the desk: it pushes the desk back, away from you. Most of the way comes first, while you still see the Mac and the iPhone.
function push() { if (calm) return; const c = page.cover, on = c > 0, far = 1 - (1 - c) ** 2; if (on !== page.pushed) { page.pushed = on; box.classList.toggle("pushed", on); } box.style.transform = on ? `scale(${(1 - far * BACK).toFixed(4)})` : ""; }
const links = [...document.querySelectorAll(".sections a[data-to]")]; function mark() { page.cover = clamp(1 - next.getBoundingClientRect().top / innerHeight); veil.style.opacity = (page.cover * .72).toFixed(4); push(); crown.style.setProperty("--cover", page.cover.toFixed(4)); const above = id => $(id).getBoundingClientRect().top < innerHeight * .5, at = ["get", "safe", "steps"].find(id => above("#" + id)) ?? "top"; for (const a of links) if (a.dataset.to === at) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); }
addEventListener("scroll", mark, { passive: true }); for (const a of [...links, $(".logo"), ...document.querySelectorAll(".ways11 a[href^='#']")]) a.onclick = e => { e.preventDefault(); const to = a.dataset.to ?? a.hash.slice(1); goes(to === "top" ? 0 : "#" + to); };
addEventListener("pointermove", e => { if (e.pointerType !== "touch") page.aim = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; }, { passive: true });

// MARK: Sizes and frames
function resize(now) {
  page.w = box.clientWidth; page.h = box.clientHeight; const tall = page.tall = isTall(page.w, page.h), low = page.low = isLow(page.w, page.h), sizes = tasks.size(page.w, page.h); root.classList.toggle("tall", tall); root.classList.toggle("slim", tall && sizes.slim);
  const said = $(".words"), foot = page.foot = below.offsetTop + $(".truth").offsetTop, row = low ? foot - 58 : tall && !tasks.small(true) ? foot - 14 - sizes.h - 10 : below.offsetTop - 6; page.need = [low ? 50 : innerWidth <= 700 ? 64 : 76, Math.round(page.h - row), tall ? said.offsetTop + said.offsetHeight + 12 : 0, parseFloat(getComputedStyle($(".crown")).paddingLeft)];
  if (now) page.free = [...page.need]; if (!page.desk) first(); mark(); page.desk?.resize(); page.steps?.resize(calm); page.people?.resize(calm); page.inside?.resize(calm); page.asks?.resize(); page.safe?.resize(); page.sees?.resize(calm); page.get?.resize(); if (page.sees) pace.set([page.steps, page.inside, page.sees].flatMap(p => p?.holds ?? []));
}
/// Until the desk is there, only its picture is: laid so that the Mac stands where it will stand.
const plate = $(".desk"), photo = plate.querySelector("img"), sharp = () => plate.classList.add("sharp"); if (photo.complete && photo.naturalWidth) sharp(); else photo.onload = sharp;
function first() { const { desk } = plan(page.w, page.h, { split: 0, share: .4, free: page.need }); size(plate, boxOf(page.tall), desk.u); lay(plate, desk); }
let before = performance.now();
function frame(time) {
  // One bad picture must not stop the page, so the next one is asked for first.
  requestAnimationFrame(frame); const step = clamp((time - before) / 1000, 0, .05); before = time; lenis?.raf(time); pace.frame(scrollY, time);
  for (const i of [0, 1]) { const to = calm ? 0 : page.aim[i]; page.lean[i] += (to - page.lean[i]) * (1 - Math.exp(-step * 4)); if (Math.abs(to - page.lean[i]) < .002) page.lean[i] = to; }
  // While the table comes up, the desk holds still. Otherwise every small move of the mouse draws the whole desk anew under it. When it is free again, it goes over to where the mouse is.
  if (page.cover > .02) page.held = true; else { const back = page.held && !calm, k = back ? 1 - Math.exp(-step * 7) : 1; for (const i of [0, 1]) page.sway[i] += (page.lean[i] - page.sway[i]) * k; if (back && Math.hypot(page.lean[0] - page.sway[0], page.lean[1] - page.sway[1]) < .01) page.held = false; }
  page.free = page.free.map((v, i) => Math.abs(page.need[i] - v) < .5 || calm ? page.need[i] : v + (page.need[i] - v) * (1 - Math.exp(-step * 8)));
  page.steps?.frame(step, page.lean); page.people?.frame(step, page.lean); page.inside?.frame(step, page.lean); page.asks?.frame(step, page.lean); page.sees?.frame(step, page.lean); page.get?.frame(step); const gone = page.cover >= 1; if (gone !== page.gone) { page.gone = gone; box.style.visibility = gone ? "hidden" : ""; } if (gone) return;
  const split = page.desk?.frame(time, step) ?? { split: 0, share: .4 }; tasks.lay(plan(page.w, page.h, { ...split, free: page.free }).desk, { lean: page.sway, tall: page.tall, low: page.low, w: page.w, h: page.h, said: page.need[2], foot: page.foot, step, calm });
}
resize(true); addEventListener("resize", () => resize(true)); new ResizeObserver(() => resize()).observe(below); root.classList.add("here"); requestAnimationFrame(frame);

// MARK: What comes later
const once = make => { let one; return () => one ??= make(); }, sheets = {}, look = page.look = name => sheets[name] ??= new Promise(ok => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = name; l.onload = l.onerror = ok; document.head.append(l); });
const looks = once(() => Promise.all([look("screens.css"), look("cards.css")]));
const steps = once(async () => { const [{ Steps }, { People }, { Inside }, { Asks }, { Escape }, { Sees }] = await Promise.all([import("./steps.js"), import("./people.js"), import("./inside.js"), import("./asks.js"), import("./safe.js"), import("./sees.js"), look("steps.css"), look("people.css"), look("inside.css"), look("safe.css"), look("asks.css"), look("sees.css"), looks()]); page.people = new People(); page.inside = new Inside(goes); page.asks = new Asks(); page.safe = new Escape(); page.sees = new Sees(goes, y => lenis ? lenis.scrollTo(lenis.targetScroll + pace.allow(y, lenis.targetScroll), { programmatic: false, lerp: .1 }) : scrollBy(0, y)); page.steps = new Steps(y => goes(y, 1.1), on => on ? lenis?.stop() : lenis?.start(), i => goes(0, 1.8, async () => { await desk(); page.desk.start(i); })); resize(); });
const desk = once(async () => { const [{ open }] = await Promise.all([import("./desk.js"), looks()]); page.desk = await open(page); resize(true); root.classList.add("lit"); const first = waits >= 0 ? waits : +(ask.get("task") ?? 0) - 1; if (first >= 0) page.desk.pick(first); });
/// On a very slow or counted connection the rest of the desk waits until somebody picks a task.
const line = navigator.connection, thrifty = line?.saveData || /2g/.test(line?.effectiveType ?? "");
const end = once(async () => { const [{ Foot }, { Get }] = await Promise.all([import("./foot.js"), import("./get.js"), looks()]); page.foot11 = new Foot($(".foot11"), { calm, top: () => goes(0, 1.8) }); page.get = new Get({ calm }); });
/// Somebody who comes from the docs to a section of this page lands there.
let moved = false; for (const type of ["wheel", "touchmove", "keydown"]) addEventListener(type, () => { moved = true; }, { once: true, passive: true });
const lands = () => { const to = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (!to || moved) return; if (lenis) { lenis.resize(); lenis.scrollTo(to, { immediate: true, force: true }); } else scrollTo(0, to.offsetTop); };
const later = async () => { await steps(); lands(); end(); if (!thrifty || ask.has("task")) await desk(); }; if (document.readyState === "complete") later(); else addEventListener("load", () => setTimeout(later, 60), { once: true });
