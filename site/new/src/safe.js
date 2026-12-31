// What holds Friday back: the question before anything risky, the Esc key, and what leaves the Mac. You can answer the question, and press the key.
import { h, sign } from "./dom.js";
import { key } from "./near.js";
const $ = s => document.querySelector(s), px = v => v.toFixed(2) + "px", calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/// The four things Friday asks about, in the words the app uses.
const asks = [
  { verb: "Send", line: "Send to Maya?", text: "“Paris, 3 to 7 March! I land at 13:20. Coming?”", did: "Sent, once.", more: "The next message needs a new yes.", not: "Not sent.", still: "No answer would have meant no, too." },
  { verb: "Delete", line: "May I delete?", text: "I would press “Delete note”. On the screen: “Packing list”.", did: "Deleted.", more: "One yes is for one press.", not: "Not deleted.", still: "The note stays where it is." },
  { verb: "Pay", line: "May I pay?", text: "I would press “Pay €24”. On the screen: “2 tickets for the Louvre”.", did: "Pressed, once.", more: "A second payment needs a second yes.", not: "Not paid.", still: "No answer would have meant no, too." },
  { verb: "Sign in", line: "May I sign in?", text: "I would press “Sign in”. On the screen: “City library”.", did: "Pressed.", more: "It never types your password. That stays with you.", not: "Not signed in.", still: "Nothing was pressed." },
];
function questions(box) {
  let at = 0; const card = h("div.asks2.big2", { role: "group", "aria-live": "polite" }), tabs = asks.map((a, i) => h("button", { onclick: () => show(i) }, a.verb));
  const over = () => h("div.over", {}, h("i.istar", {}, sign("star")), "Friday asks"), foot = (...b) => h("div.foot", {}, b);
  const answer = yes => { const a = asks[at]; card.dataset.said = yes ? "yes" : "no"; const again = h("button", { onclick: () => { show(at); card.querySelector(".yes").focus({ preventScroll: true }); } }, h("b", {}, "Ask again")); fill(over(), h("h3", {}, yes ? a.did : a.not), h("p", {}, yes ? a.more : a.still), foot(again)); again.focus({ preventScroll: true }); };
  const fill = (...parts) => { card.replaceChildren(...parts); if (!calm) card.animate([{ opacity: .35, transform: "translateY(7px)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "cubic-bezier(.23, 1, .32, 1)" }); };
  function show(i) { at = i; const a = asks[i]; delete card.dataset.said; card.setAttribute("aria-label", a.line); tabs.forEach((t, k) => t.setAttribute("aria-pressed", k === i)); fill(over(), h("h3", {}, a.line), h("p", {}, a.text), foot(h("button.yes", { onclick: () => answer(true) }, h("b", {}, a.verb)), h("button", { onclick: () => answer(false) }, h("b", {}, "Don't")))); }
  box.append(h("div.verbs", { role: "group", "aria-label": "What Friday asks about" }, tabs), card); show(0);
}

/// The Esc key. The picture of the key pressed down lies over the other one, and is only seen while somebody presses.
export class Escape {
  constructor() {
    questions($(".asking3")); this.box = $(".escape"); this.times = 0; const root = document.documentElement;
    this.shape = document.createElementNS("http://www.w3.org/2000/svg", "svg"); this.shape.setAttribute("aria-hidden", "true"); this.press = h("button.esc", { "aria-label": "Esc key. Press it twice" }); this.under = h("img.down3", { alt: "", draggable: false }); this.near = h("div.near", {}, this.under, this.shape, this.press); this.box.prepend(this.near);
    this.pill = h("p.runs", { role: "status" }, h("i.istar", {}, sign("star")), this.words = h("span")); $(".escape .words3").append(this.pill); this.say();
    this.press.onpointerdown = e => { this.press.setPointerCapture(e.pointerId); this.go(true); }; this.press.onpointerup = this.press.onpointercancel = () => this.go(false); this.press.onkeydown = e => { if ([" ", "Enter"].includes(e.key) && !e.repeat) this.go(true); }; this.press.onkeyup = e => { if ([" ", "Enter"].includes(e.key)) this.go(false); };
    // Your own Esc key does it too, while this part is in front of you.
    addEventListener("keydown", e => { if (e.key === "Escape" && !e.repeat && this.seen && !$("dialog[open]")) this.go(true); }); addEventListener("keyup", e => { if (e.key === "Escape") this.go(false); }); addEventListener("blur", () => this.go(false));
    new IntersectionObserver(([e]) => { this.seen = e.intersectionRatio > .5; root.classList.toggle("near2", e.intersectionRatio > .12 && e.boundingClientRect.top < 60); }, { threshold: [0, .12, .3, .5, .7, .88, .95, 1] }).observe(this.box);
    new IntersectionObserver(([e], me) => { if (e.isIntersecting) { this.fetch(); me.disconnect(); } }, { rootMargin: "90% 0px" }).observe(this.box);
  }
  say() { const now = this.times; this.box.dataset.times = now; this.words.replaceChildren(...(now === 2 ? [h("b", {}, "Stopped"), h("small", {}, "Nothing else is pressed.")] : now ? [h("b", {}, "Once more"), h("small", {}, "One may be for the app.")] : [h("b", {}, "Working, 17 of 28"), h("small", {}, "Writing the plan in Notes")])); }
  go(down) {
    if (down === !!this.down) return; this.down = down; this.near.classList.toggle("pressed", down); if (!down) return;
    clearTimeout(this.wait); this.times = this.times === 2 ? 0 : this.times + 1; this.say(); if (this.times === 1) this.wait = setTimeout(() => { this.times = 0; this.say(); }, 2600);
  }
  /// Each shape of the page has its own picture, and the key is somewhere else in it.
  fetch() {
    this.asked = true; const set = kind => ["-1", "-2"].map((s, i) => `assets/safe/key${kind}${s}.webp ${(kind ? [720, 1240] : [1360, 2560])[i]}w`).join(", "), img = h("img", { srcset: set(""), sizes: "max(100vw, 175vh)", src: "assets/safe/key-1.webp", alt: "The upper left corner of a MacBook's keyboard at night, with the Esc key", draggable: false }), p = h("picture", {}, h("source", { media: "(max-aspect-ratio: 1/1)", srcset: set("-tall"), sizes: "max(100vw, 65vh)" }), img), show = () => { this.near.prepend(p); requestAnimationFrame(() => this.near.classList.add("here")); }; img.decode().then(show, show); this.resize();
  }
  resize() {
    const tall = matchMedia("(max-aspect-ratio: 1/1)").matches, at = tall ? key.tall : key.wide, [l, r, u, d] = at.box, W = this.box.clientWidth, H = this.box.clientHeight, wide = l + r, high = u + d, k = Math.max(W / wide, H / high), [fx, fy] = tall ? [.5, 0] : [.72, .5], s = this.near.style, to = ([x, y]) => [(x + l) * k, (y + u) * k];
    s.width = px(wide * k); s.height = px(high * k); s.left = px((W - wide * k) * fx); s.top = px((H - high * k) * fy); s.setProperty("--sink", px(at.sink * k));
    const [a, b, c, e] = at.part, put = (el, x0, y0, x1, y1) => Object.assign(el.style, { left: px((x0 + l) * k), top: px((y0 + u) * k), width: px((x1 - x0) * k), height: px((y1 - y0) * k) }); put(this.under, a, c, b, e); const xs = at.key.map(p => p[0]), ys = at.key.map(p => p[1]); put(this.press, Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)); if (this.asked) { const want = `assets/safe/key${tall ? "-tall" : ""}-down.webp`; if (this.under.getAttribute("src") !== want) this.under.src = want; }
    // The light around the key: its four corners, rounded.
    const q = at.key.map(to), mid = (p, o, t) => [p[0] + (o[0] - p[0]) * t, p[1] + (o[1] - p[1]) * t], line = q.map((p, i) => { const f = mid(p, q[(i + 3) % 4], .09), g = mid(p, q[(i + 1) % 4], .09); return `${i ? "L" : "M"}${f.map(v => v.toFixed(1))}Q${p.map(v => v.toFixed(1))} ${g.map(v => v.toFixed(1))}`; }).join("") + "Z"; this.shape.setAttribute("viewBox", `0 0 ${(wide * k).toFixed(1)} ${(high * k).toFixed(1)}`); this.shape.innerHTML = `<path class="halo3" d="${line}"/><path class="edge3" d="${line}"/>`;
  }
}
