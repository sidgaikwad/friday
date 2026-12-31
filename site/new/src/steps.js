// The first task in five moments. Each one has the whole page: one picture and one sentence. At the left a straight line goes down through five stops, and it fills while you scroll. One press shows all 28 steps.
import { h, sign, tile, names } from "./dom.js";
import { starPath } from "./sky.js";
import { acts, words } from "./acts.js";
const act = acts[0], count = act.steps.length, w = { said: { flight: "9:40", hotel: "Hôtel du Quai", maya: true } }, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = x => x * x * (3 - 2 * x), $ = s => document.querySelector(s);
const svg = (what, d = starPath, box = 34) => h(what, { "aria-hidden": "true", html: `<svg viewBox="0 0 ${box} ${box}"><path d="${d}"/></svg>` });

/// `n`: how many of the steps are in it.
const moments = [
  { id: "flight", name: "Flight", n: 4, line: "It finds the flights. You pick one.", more: "Four to Paris, and two fit your day. It picks the one you say, and books nothing.", alt: "The window of a plane at sunrise, seen from a dark cabin" },
  { id: "hotel", name: "Hotel", n: 3, line: "A room by the Seine.", more: "Three hotels, compared for you. The one you like is on your list.", alt: "The Eiffel Tower between the curtains of a hotel room" },
  { id: "week", name: "Week", n: 8, line: "Your week makes room.", more: "Both flights, the Louvre and the train to Versailles are in your calendar.", alt: "A MacBook on a desk at night. Its calendar shows the first week of March, with France from Wednesday to Sunday" },
  { id: "plan", name: "Plan", n: 9, line: "A plan for each day.", more: "It is in your notes. The passport, the alarm and the umbrella are not forgotten.", alt: "An iPhone on a kitchen table, with a note: France, 3 to 7 March, and one line for each day" },
  { id: "message", name: "Message", n: 4, line: "It asks before it sends.", more: "The words to Maya wait for your yes. Then they go out, once.", alt: "An iPhone on its stand. Friday asks: Send this to Maya?" },
];
let sum = 0; for (const m of moments) { m.from = sum; sum += m.n; }
/// Which pictures there are already.
const drawn = new Set(["week", "plan", "message"]);
const picture = m => { const set = kind => ["-1", "-2"].map((s, i) => `assets/trip/${m.id}${kind}${s}.webp ${(kind ? [720, 1240] : [1360, 2560])[i]}w`).join(", "); return h("picture", {}, h("source", { media: "(max-aspect-ratio: 1/1)", srcset: set("-tall"), sizes: "max(100vw, 65vh)" }), h("img", { srcset: set(""), sizes: "max(100vw, 175vh)", src: `assets/trip/${m.id}-1.webp`, alt: m.alt, decoding: "async" })); };

/// All 28 steps, over the page. Escape, the cross and a press beside it close it.
class List {
  constructor(hold) {
    const row = i => { const s = act.steps[i], you = s.app === "you"; return h("li", { "data-you": you ? "" : null }, h("i.app3", { title: names[s.app] ?? "You" }, tile(s.app)), h("span", {}, h("b", {}, words(s.words, w)), h("small", {}, s.ask ? s.see(w.said[["flight", "hotel", "maya"][[2, 5, 26].indexOf(i)]]) : words(s.see, w)))); };
    const shut = () => this.el.close(); this.el = h("dialog.all", { "aria-labelledby": "all28", "data-lenis-prevent": "", onclick: e => { if (e.target === this.el) shut(); }, onclose: () => hold(false) }, h("div.sheet", {}, h("header", {}, h("h3", { id: "all28" }, "All 28 steps"), h("p", {}, "Each one is checked before the next one starts."), h("button.shut", { "aria-label": "Close", onclick: shut }, sign("cross"))), h("div.cols", {}, moments.map(m => [h("h4", {}, m.name), h("ol", { start: m.from + 1 }, Array.from({ length: m.n }, (_, j) => row(m.from + j)))])), h("p.truth2", {}, act.truth)));
    this.open = () => { hold(true); this.el.showModal(); this.el.firstChild.scrollTop = 0; }; document.body.append(this.el);
  }
}
export class Steps {
  constructor(goes, hold) {
    const box = this.box = $(".steps"), scene = box.querySelector(".scene"); this.at = -1; this.list = new List(hold);
    this.stops = moments.map((m, k) => h("button", { onclick: () => goes(this.top + this.long * (k + .12)) }, svg("i.point"), h("span", {}, m.name))); this.gone = h("i.run"); this.star = svg("i.flyer"); this.path = h("nav.path", { "aria-label": "The five moments" }, h("i.under"), this.gone, this.stops, this.star);
    this.shots = moments.map(m => h("div.moment", { "data-id": m.id })); this.says = moments.map(m => h("li", {}, h("h3", {}, m.line), h("p", {}, m.more))); this.tally = h("b", {}, "0");
    scene.append(h("div.moments", {}, this.shots), h("i.shade", { "aria-hidden": "true" }), this.path, h("div.words2", {}, h("ol", {}, this.says), h("div.deed", {}, h("button.all28", { onclick: this.list.open }, "All 28 steps"), h("p.tally", { "aria-hidden": "true" }, this.tally, " of 28"))), h("p.truth2", {}, act.truth));
  }
  /// Where it is on the page, and how far you scroll for one moment.
  resize(calm) { this.calm = calm; const r = this.box.getBoundingClientRect(); this.top = r.top + scrollY; this.tall = r.height; this.long = (r.height - innerHeight) / moments.length; this.room = this.path.clientHeight; this.key = ""; }
  /// The picture of a moment is only fetched when you come near it, and only shown when it is unpacked, so that the scrolling never waits for it.
  fetch(k) { const m = moments[k], shot = this.shots[k]; if (!m || m.asked || !drawn.has(m.id)) return; m.asked = true; const p = picture(m), show = () => { shot.append(p); requestAnimationFrame(() => shot.classList.add("here")); }; p.lastChild.decode().then(show, show); }
  frame(step, lean) {
    const H = innerHeight, top = this.top - scrollY; if (top > H * 1.6 || top + this.tall < -H) return; if (top > H) { this.fetch(0); return; }
    const p = clamp(-top / this.long, 0, moments.length - .0001), k = Math.floor(p), f = p - k, key = [p.toFixed(4), top.toFixed(0), lean.map(v => v.toFixed(3))].join(); if (key === this.key) return; this.key = key; for (const j of [k, k + 1, k - 1]) this.fetch(j);
    // One picture goes over into the next in the last quarter of its way, and the star travels meanwhile.
    const last = k === moments.length - 1, over = last ? 0 : smooth(clamp((f - .70) / .30)), come = smooth(clamp(1 - top / H));
    this.shots.forEach((e, i) => { const on = i === k ? 1 : i === k + 1 ? over : 0; if (e.on !== on) { e.on = on; e.style.opacity = on; e.style.visibility = on ? "" : "hidden"; } if (!on || this.calm) return; const way = i === k ? f : f - 1; e.style.transform = `translate3d(${(lean[0] * -12).toFixed(2)}px, ${(lean[1] * -8 - way * 14).toFixed(2)}px, 0) scale(${(1.075 - .045 * way).toFixed(4)})`; });
    this.says.forEach((e, i) => { const a = i === k ? (last ? 1 : 1 - smooth(clamp((f - .62) / .18))) * (i || top <= 0 ? 1 : smooth(clamp((come - .45) / .55))) : i === k + 1 ? smooth(clamp((f - .84) / .16)) : 0; if (e.a !== a) { e.a = a; e.style.opacity = a; e.style.transform = this.calm ? "" : `translate3d(0, ${((i === k ? -1 : 1) * (1 - a) * 34).toFixed(2)}px, 0)`; } });
    const y = (k + (last ? 0 : smooth(clamp((f - .45) / .55)))) / (moments.length - 1); this.star.style.transform = `translate3d(0, ${(y * this.room).toFixed(2)}px, 0)`; this.gone.style.transform = `scaleY(${y.toFixed(4)})`;
    const at = f > .86 && !last ? k + 1 : k; if (at !== this.at) { this.at = at; this.stops.forEach((e, i) => { e.classList.toggle("done", i < at); if (i === at) e.setAttribute("aria-current", "step"); else e.removeAttribute("aria-current"); }); }
    const n = Math.min(count, moments[k].from + Math.ceil((last ? clamp(f / .6) : clamp(f / .7)) * moments[k].n)); if (n !== this.n) this.tally.textContent = this.n = n;
  }
}
