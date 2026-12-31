// "It asks first", on a MacBook: the real app, Friday's star that waits in front of the button, and the question that comes out of the notch. You answer, and the app does what you said. The words and the rules are those of docs/safety.md.
import { h, sign, tile } from "./dom.js";
import { icon, photo } from "./icons.js";
import { Sky, paper } from "./sky.js";
import { themes, tones } from "./look.js";
import { isLow } from "./plan.js";
const $ = s => document.querySelector(s), calm = matchMedia("(prefers-reduced-motion: reduce)").matches, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, x) => a + (b - a) * x, soft = "cubic-bezier(.23, 1, .32, 1)", LONG = 30;
const lights = () => h("i.dots9"), face = (kind, cls = "") => h("i.face9" + cls, { style: { "background-image": photo(kind) } });

// MARK: The four apps. Each has the button that Friday would press (`aim`), and knows how it looks after that (`did`).
const app = (cls, aim, did, ...inside) => ({ el: h("section.win9." + cls, { "aria-hidden": "true" }, inside), aim, did });
function chat() {
  const words = "Paris, 3 to 7 March! I land at 13:20. Coming?", box = h("span.box9", {}, words), go = h("i.go9", {}, icon("send")), talk = h("div.talk9", {}, h("p", {}, "So, are you really going to Paris?", h("small", {}, "18:58")), h("p.out9", {}, "Yes! The flights are on my list.", h("small", {}, "19:01")), h("p", {}, "Which days are you there?", h("small", {}, "19:02")));
  const row = (kind, name, last, time, on) => h(`div.row9${on ? ".on9" : ""}`, {}, kind ? face(kind) : h("i.face9.letter9", {}, name[0]), h("span", {}, h("b", {}, name), h("small", {}, last)), h("em", {}, time));
  return app("chat9", go, () => { box.textContent = "Message"; box.classList.add("empty9"); go.classList.add("off9"); const p = h("p.out9.new9", {}, words, h("small", {}, "19:04")); talk.append(p); }, h("aside", {}, h("header", {}, lights()), h("h6", {}, "Chats"), row("sea", "Maya", "Which days are you there?", "19:02", true), row("hills", "Papa", "Call me when you land", "18:40"), row("leaf", "Book club", "Thursday at mine?", "17:15"), row("", "Ana", "Done, thank you!", "Tue")), h("main", {}, h("header", {}, face("sea"), h("span", {}, h("b", {}, "Maya"), h("small", {}, "online")), h("i.gap"), icon("video"), icon("call")), talk, h("footer", {}, h("i.plus9", {}, sign("plus")), box, go)));
}
function notes() {
  const rows = [["Packing list", "Passport, charger, blue jacket"], ["Paris with Maya", "The Louvre opens at 9:00"], ["Lentil soup", "Two onions, one carrot"], ["Gift ideas", "The blue lamp, a good pen"]].map(([a, b], i) => h(`div.row9${i ? "" : ".on9"}`, {}, h("span", {}, h("b", {}, a), h("small", {}, b)))), press = h("p.bad9", {}, "Delete Note"), menu = h("div.menu9", {}, h("p", {}, "Pin Note"), h("p", {}, "Move to…"), h("hr"), press);
  const sheet = (t, when, ...lines) => [h("small", {}, when), h("h5", {}, t), lines.map(l => h("p", {}, h("i.ring9"), l))], page = h("div.sheet9", {}, sheet("Packing list", "28 February at 21:14", "Passport", "Charger", "Blue jacket", "Umbrella"));
  return app("notes9", press, () => { menu.classList.add("off9"); rows[0].classList.add("gone9"); rows[1].classList.add("on9"); page.replaceChildren(...sheet("Paris with Maya", "1 March at 19:30", "The Louvre opens at 9:00", "Train to Versailles at 9:42", "Dinner at eight").flat()); }, h("aside", {}, h("header", {}, lights()), h("h6", {}, "Notes"), rows, menu), h("main", {}, h("header", {}, h("i.gap"), icon("ticks"), icon("compose")), page));
}
const web = (cls, where, aim, did, ...page) => app("web9." + cls, aim, did, h("header", {}, lights(), h("span.where9", {}, sign("lock"), where)), h("div.page9", {}, page));
function tickets() {
  const pay = h("i.press9", {}, "Pay €44"), done = h("div.thanks9", {}, h("i.ok9", {}, sign("check")), h("h5", {}, "Thank you, Alex"), h("p", {}, "Your two tickets are on their way.")), row = (a, b, cls = "") => h("p" + cls, {}, h("span", {}, a), h("b", {}, b));
  return web("tickets9", "museum-tickets.example", pay, el => el.classList.add("done9"), h("div.art9"), h("div.order9", {}, h("small", {}, "Your visit"), h("h5", {}, "Louvre"), row("Sunday, 5 March", "10:30"), row("2 adults", "2 × €22"), row("Card", "ending in 1111"), row("Total", "€44", ".sum9"), pay), done);
}
function library() {
  const go = h("i.press9", {}, "Sign in"), done = h("div.thanks9", {}, h("h5", {}, "Good evening, Alex"), h("p", {}, "2 books are due on Monday."));
  return web("library9", "citylibrary.example", go, el => el.classList.add("done9"), h("div.spines9", {}, Array.from({ length: 13 }, () => h("i"))), h("div.order9", {}, h("small", {}, "City Library"), h("h5", {}, "Welcome back"), h("label", {}, "Card number", h("i.in9", {}, "L 20 418")), h("label", {}, "Password", h("i.in9.dots8", {}, "••••••••")), go), done);
}
const asks = [
  { tab: "Send a message", short: "Send", app: "whatsapp", make: chat, line: "Send this to Maya?", show: () => h("blockquote", {}, "Paris, 3 to 7 March! I land at 13:20. Coming?"), yes: "Send", by: "Or just say “send”.", did: "Sent, once.", more: "The next message needs a new yes.", not: "Not sent.", still: "Your words are still in the box." },
  { tab: "Delete a note", short: "Delete", app: "notes", make: notes, line: "Delete this note?", show: () => h("div.what9", {}, h("b", {}, "Packing list"), h("span", {}, "Passport, charger, blue jacket")), yes: "Delete", by: "This always needs a press.", did: "Deleted.", more: "One yes is for one press.", not: "Not deleted.", still: "The note stays where it is." },
  { tab: "Pay", short: "Pay", app: "wallet", make: tickets, line: "Pay €44?", show: () => h("div.what9", {}, h("b", {}, "2 tickets for the Louvre"), h("span", {}, "Friday would press “Pay €44”")), yes: "Pay €44", by: "This always needs a press.", did: "Pressed, once.", more: "A second payment needs a second yes.", not: "Not paid.", still: "The tickets are still there." },
  { tab: "Sign in", short: "Sign in", app: "browser", make: library, line: "Sign in here?", show: () => h("div.what9", {}, h("b", {}, "City Library"), h("span", {}, "You typed the password. Friday never does.")), yes: "Sign in", by: "This always needs a press.", did: "Pressed, once.", more: "Your password stayed with you.", not: "Not signed in.", still: "Nothing was pressed." },
];

export class Asks {
  constructor() {
    const box = this.box = $(".asking3"); this.at = 0; this.turn = 0; this.tabs = asks.map((a, i) => h("button", { onclick: () => this.show(i) }, tile(a.app), h("span", {}, a.tab), h("span.short9", { "aria-hidden": "true" }, a.short)));
    this.wall = h("i.wall9"); this.app = h("div.apps9"); this.dim = h("i.dim9"); this.star = h("i.star9", { "aria-hidden": "true" }, sign("star")); this.hole = h("i.hole9", { "aria-hidden": "true" }); this.canvas = h("canvas.sky9", { "aria-hidden": "true" }); this.sky = new Sky(this.canvas, 120, 96); this.sky.at = { x: 60, y: 48, size: 62 }; this.sky.dots = 2; this.sky.sparks = false; this.left = h("span.left9"); this.body = h("div.body9"); this.ask = h("div.ask9", { role: "group", "aria-live": "polite" }, this.hole, this.canvas, this.left, this.body);
    const time = h("span"), tick = () => { time.textContent = new Date().toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" }); }; tick(); setInterval(tick, 5000); this.menu = h("b");
    this.os = h("div.os9", {}, this.wall, h("div.bar9", { "aria-hidden": "true" }, sign("star"), this.menu, ["File", "Edit", "View", "Window"].map(t => h("span", {}, t)), h("i.gap"), sign("wifi"), h("i.battery", {}, h("i")), time), this.app, this.dim, this.star, this.ask); this.mac = h("div.mac9", {}, h("i.glow9"), h("div.lid9", {}, h("div.glass9", {}, this.os)));
    box.append(h("div.picks9", { role: "group", "aria-label": "What Friday asks about" }, this.tabs), this.mac);
    new IntersectionObserver(([e]) => { this.on = e.isIntersecting; }, { rootMargin: "12% 0px" }).observe(this.mac); new IntersectionObserver(([e], me) => { if (e.isIntersecting) { const t = themes.midnight ?? Object.values(themes)[0], p = paper(1180, 740, t.light, t.deep, 7, 1.25); p.className = "wall9"; this.wall.replaceWith(p); this.wall = p; me.disconnect(); } }, { rootMargin: "80% 0px" }).observe(this.mac);
  }
  resize() {
    const wide = innerWidth, low = isLow(wide, innerHeight), slim = low ? wide < 800 : wide < 900, W = slim ? low ? wide / .65 : clamp(Math.max(wide * .86, wide * 648 / Math.max(420, innerHeight - 195)), 390, 860) : 1180, H = slim ? 648 : 740, k = slim ? wide / W : Math.min((wide - 2 * parseFloat(getComputedStyle(this.box.parentNode).paddingLeft)) / (W + 28), 1360 / W, low ? (innerHeight - 40) / 440 : Math.max(480, innerHeight - 226) / H); this.k = k; this.mac.classList.toggle("slim9", slim); this.mac.style.setProperty("--k", k.toFixed(4)); Object.assign(this.os.style, { width: W + "px", height: H + "px", zoom: k }); this.key = "";
    if (!this.begun) { this.begun = true; this.show(0, true); } else if (this.state === "asks") this.settle(); else this.open();
  }
  spot() { let x = 0, y = 0, el = this.now.aim; const w = el.offsetWidth, t = el.offsetHeight; for (let e = el; e && e !== this.os; e = e.offsetParent) { x += e.offsetLeft - (e === el ? 0 : e.scrollLeft); y += e.offsetTop - (e === el ? 0 : e.scrollTop); } return { x, y, w, h: t }; }
  /// Where the star is: `[x, y]` of its middle.
  fly(to, ms, ease = "cubic-bezier(.45, .05, .2, 1)") { const from = this.star.at ?? to, pose = ([x, y, s = 1]) => `translate(${x}px, ${y}px) scale(${s})`; this.star.at = to; this.star.style.transform = pose(to); if (!calm && ms) return this.star.animate([{ transform: pose(from) }, { transform: pose([(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 - 26, ((from[2] ?? 1) + (to[2] ?? 1)) / 2]), offset: .5 }, { transform: pose(to) }], { duration: ms, easing: ease }).finished.catch(() => {}); }
  settle() { const s = this.spot(); this.place(s); this.fly(this.wait, 0); this.open(); }
  place(s) { this.aim = [s.x + s.w / 2, s.y + s.h / 2]; this.wait = [s.x - 30, s.y + s.h / 2]; this.dim.style.cssText = `--x:${this.aim[0]}px;--y:${this.aim[1]}px;--r:${Math.max(s.w, s.h) * .5 + 58}px`; }
  /// The black piece grows out of the notch until what it says has room.
  open() { const b = this.body, high = b.firstChild ? b.offsetHeight + 8 : 34; this.hole.style.width = b.firstChild ? this.ask.offsetWidth + "px" : ""; this.hole.style.height = high + "px"; this.ask.classList.toggle("open9", !!b.firstChild); }
  fill(...parts) { this.body.replaceChildren(...parts); this.open(); if (!calm) [...this.body.children].forEach((e, i) => e.animate([{ opacity: 0, transform: "translateY(-10px)", filter: "blur(6px)" }, { opacity: 1, transform: "none", filter: "none" }], { duration: 420, delay: 110 + i * 45, easing: soft, fill: "backwards" })); }
  tone(name) { this.state = name; this.mac.dataset.state = name; this.sky.light = { asks: tones.asks, yes: tones.done }[name] ?? themes.midnight?.light ?? tones.asks; this.sky.energy = name === "asks" ? .6 : .4; if (name === "yes" && !calm) this.sky.burst(); }
  async show(i, first) {
    const turn = ++this.turn, a = asks[i], here = () => turn === this.turn, wait = ms => new Promise(ok => setTimeout(ok, ms)); this.at = i; this.time = null; this.tabs.forEach((t, k) => t.setAttribute("aria-pressed", k === i)); const old = this.now; this.now = a.make(); this.menu.textContent = ["WhatsApp", "Notes", "Browser", "Browser"][i]; this.app.append(this.now.el); this.ask.setAttribute("aria-label", a.line);
    if (first || calm) { old?.el.remove(); this.question(a); this.tone("asks"); this.settle(); if (!first) this.time = LONG; return; }
    this.now.el.animate([{ opacity: 0, transform: "scale(.965)" }, { opacity: 1, transform: "none" }], { duration: 340, easing: soft }); old?.el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "forwards" }).finished.then(() => old.el.remove(), () => {}); this.tone("goes"); this.body.replaceChildren(); this.open(); this.place(this.spot());
    if (!this.star.at || this.star.at[1] < 60) this.star.at = [this.os.offsetWidth / 2 - 60, 17, .5]; await wait(180); if (!here()) return; await this.fly(this.wait, 780); if (!here()) return; this.tone("asks"); await wait(120); if (!here()) return; this.question(a, true); this.time = LONG;
  }
  question(a, moves) { const parts = [h("h3", {}, a.line), a.show(), h("div.foot9", {}, h("button", { onclick: () => this.answer(false) }, "Don't"), h("button.yes", { onclick: () => this.answer(true) }, a.yes)), h("p.by9", {}, a.by)]; this.left.textContent = LONG + " s"; this.ask.style.setProperty("--left", 1); if (moves) this.fill(...parts); else { this.body.replaceChildren(...parts); this.open(); } }
  async answer(yes, late) {
    if (this.state !== "asks") return; const turn = ++this.turn, a = asks[this.at], held = this.ask.contains(document.activeElement); this.time = null; const again = h("button", { onclick: () => this.show(this.at) }, "Ask again"), end = () => { this.tone(yes ? "yes" : "no"); this.left.textContent = ""; this.fill(h("h3", {}, yes ? a.did : late ? `No answer. ${a.not}` : a.not), h("p.more9", {}, yes ? a.more : late ? "After 30 seconds, silence is a no." : a.still), h("div.foot9", {}, again)); if (held) again.focus({ preventScroll: true }); };
    if (!yes) { this.fly([this.os.offsetWidth / 2 - 60, 20, .4], 520); return end(); }
    this.tone("press"); await this.fly(this.aim, 230); if (turn !== this.turn) return; if (!calm) this.now.aim.animate([{ scale: 1 }, { scale: .9 }, { scale: 1 }], { duration: 240, easing: "ease-out" }); await new Promise(ok => setTimeout(ok, calm ? 0 : 120)); if (turn !== this.turn) return; this.now.did(this.now.el); this.fly([this.aim[0], this.aim[1], .01], 260); end();
  }
  /// The time runs only after you picked something, and only while you see it.
  frame(step, lean) {
    if (!this.on || !this.k) return; this.sky.draw(step); if (this.time !== null && this.time !== undefined && !document.hidden) { this.time = Math.max(0, this.time - step); const s = Math.ceil(this.time) + " s"; if (this.left.textContent !== s) this.left.textContent = s; this.ask.style.setProperty("--left", (this.time / LONG).toFixed(4)); if (this.time === 0) this.answer(false, true); }
    const r = this.box.getBoundingClientRect(), p = calm ? 1 : clamp((innerHeight * 1.02 - r.top - 60) / (innerHeight * .72)), up = 1 - (1 - p) ** 3, key = [up.toFixed(4), ...lean.map(v => v.toFixed(3))].join(); if (key === this.key) return; this.key = key;
    this.mac.style.transform = `perspective(1900px) rotateX(${mix(24, 0, up) - (calm ? 0 : lean[1] * .9)}deg) rotateY(${calm ? 0 : lean[0] * 1.5}deg) scale(${mix(.86, 1, up)})`; if (!calm) { this.wall.style.transform = `translate(${lean[0] * -9}px, ${lean[1] * -7}px) scale(1.03)`; this.app.style.transform = `translate(${lean[0] * 3}px, ${lean[1] * 2}px)`; }
  }
}
