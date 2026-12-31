// The iPhone's screen: Friday, a home screen, and the small apps the tasks need.
import { h, sign, tile, names, nap } from "./dom.js";
import { Sky, paper } from "./sky.js";
import { settings, listen, themes, tones, weather, dress, css } from "./look.js";
import { watch, job, greeting, count, steps, trail } from "./job.js";
import { card } from "./pill.js";
import { chat } from "./apps.js";
export const W = 290, H = 630.5;
const burgundy = { light: [.98, .66, .70], deep: [.46, .13, .18] };

export class Phone {
  constructor(tasks, act) {
    this.act = act; this.local = (x, y) => [x, y]; this.calm = false; this.wall = paper(W, 631, burgundy.light, burgundy.deep, 23, 2); this.wall.className = "wall"; this.body = h("div.screen"); this.bar = h("div.status", {}, h("b"), h("span.gap"), h("i.bars", {}, h("i"), h("i"), h("i"), h("i")), sign("wifi"), h("i.battery", {}, h("i")));
    const tick = () => this.bar.firstChild.textContent = new Date().toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" }); tick(); setInterval(tick, 5000);
    this.island = this.makeIsland(); this.makeFriday(tasks); this.chat = chat({ small: true });
    this.screens = { home: this.home(), friday: this.fridayEl, clock: this.clock(), weather: this.weather(), maps: this.maps(), wallet: this.wallet(), music: this.music(), settings: this.settings(), whatsapp: h("div.app.wa", {}, this.chat.el) };
    this.el = h("div.ios", {}, this.wall, this.body, this.bar, this.island, h("button.homebar", { "aria-label": "Home Screen", onclick: () => this.open("home") }), this.ask); this.body.append(...Object.values(this.screens)); for (const e of Object.values(this.screens)) e.hidden = true;
    this.open("friday"); listen(() => this.dress()); this.dress(); watch(j => this.show(j));
  }
  open(name) { if (this.now === name) return this.screens[name]; const before = this.screens[this.now], next = this.screens[name]; this.now = name; this.el.dataset.app = name; next.hidden = false; if (before) { before.hidden = true; if (!this.calm) next.animate(name === "home" ? [{ opacity: .2, transform: "scale(1.12)" }, { opacity: 1, transform: "none" }] : [{ opacity: 0, transform: "scale(.82)", borderRadius: "50px" }, { opacity: 1, transform: "none", borderRadius: "44px" }], { duration: 340, easing: "cubic-bezier(.23,1,.32,1)" }); } this.show(job); return next; }

  // MARK: Friday
  makeFriday(tasks) {
    this.canvas = h("canvas.sky"); this.sky = new Sky(this.canvas, W, 631); this.head = h("h3"); this.sub = h("p"); this.said = h("div.said"); this.list = steps(); this.count = h("b.count"); this.ask = h("div.asks2", { role: "group" }); this.input = h("input", { placeholder: "Ask Friday", "aria-label": "Ask Friday on the iPhone", autocomplete: "off" });
    const chips = h("div.chips", { "data-lenis-prevent": "" }, tasks.filter(t => t.chip).map(t => h("button", { onclick: () => this.act.go(t.id) }, t.chip)), ["Make it purple", "What is 12 times 48?"].map(w => h("button", { onclick: () => this.act.ask(w, "phone") }, w)));
    this.fridayEl = h("div.app.fri", {}, this.canvas, h("button.big", { "aria-label": "The star on the iPhone", onclick: () => this.sky.burst() }), h("div.head", {}, this.head, this.sub), this.said, h("div.list", {}, this.count, this.list.el), chips, h("form.box", { onsubmit: e => { e.preventDefault(); const said = this.input.value.trim(); if (said) { this.input.value = ""; this.act.ask(said, "phone"); } } }, sign("plus"), this.input, h("button.mic", { "aria-label": "Talk", onclick: () => ["work", "hear", "think"].includes(job.state) ? this.act.stop() : this.input.focus() }, sign("mic"), sign("stop"))));
  }
  dress() { this.el.style.setProperty("--light", css(themes[settings.theme].light)); dress(this.fridayEl, { glass: false, night: true }); const s = this.sky; s.weather = weather(); s.sparks = settings.sparks; this.tint(); }
  tint() { const s = job.state, on = job.from === "phone" || s === "rest"; this.sky.light = !on ? themes[settings.theme].light : s === "asks" ? tones.asks : s === "done" ? tones.done : s === "stopped" ? tones.stopped : themes[settings.theme].light; this.sky.energy = on ? ({ hear: 1, think: .6, work: .5 }[s] ?? .42) : .42; }
  reply(words, sub = "") { this.answer = [words, sub]; this.show(job); this.sky.burst(); }
  show(j) {
    if (!this.screens) return; if (j.state !== "rest") this.answer = null; const mine = j.from === "phone" && j.state !== "rest", lists = mine && j.lines.length > 0 && !["hear", "think"].includes(j.state), hears = mine && j.state === "hear"; this.fridayEl.dataset.state = mine ? j.state : this.answer ? "answer" : "rest"; this.fridayEl.classList.toggle("lists", lists);
    this.head.textContent = this.answer ? this.answer[0] : hears ? j.said || "I'm listening" : mine ? (j.state === "think" ? "Thinking" : "") : greeting(); this.sub.textContent = this.answer ? this.answer[1] : hears ? "Tap the star when you're done" : mine ? "" : "Tap the star, or say “Hey Friday”"; this.said.textContent = lists || (mine && j.state === "think") ? j.said : "";
    if (lists) { this.list.show(j); this.count.textContent = j.state === "done" || j.state === "stopped" ? j.note : `Your Mac: ${count(j.lines)}`; }
    const asks = j.state === "asks" && j.ask.on === "phone"; if (asks && this.asked !== j.ask) this.ask.replaceChildren(h("b", {}, j.ask.line), ...card(j.ask, this.act.answer)); if (!asks) this.ask.replaceChildren(); this.asked = asks ? j.ask : null; this.ask.hidden = !asks;
    this.sky.at = lists ? { x: W / 2, y: 104, size: 92 } : hears ? { x: W / 2, y: 236, size: 210 } : { x: W / 2, y: 232, size: 176 }; this.sky.thin = lists ? .38 : 1; this.tint(); if (mine && j.state === "done" && this.was !== "done") this.sky.burst(); this.was = j.state; this.pulse(j);
  }

  // MARK: The island
  makeIsland() { this.iwords = h("span"); this.itrail = trail(); this.iside = h("b"); return h("div.island", {}, h("i.istar", {}, sign("star")), this.iwords, this.iside, h("i.lens")); }
  /// It opens a little while Friday works on or for this iPhone, and closes again.
  pulse(j) {
    const here = this.now !== "friday" && j.task?.on === "phone", busy = ["work", "asks", "think"].includes(j.state), over = j.state === "done" || j.state === "stopped", wide = this.sent || (here && (busy || over)); this.island.dataset.wide = this.sent ? "words" : wide ? (over ? "words" : "small") : ""; this.island.dataset.tone = this.sent ? "" : j.state;
    this.iwords.textContent = this.sent ?? (over && here ? j.note : ""); this.iside.textContent = !this.sent && here && busy ? `${j.lines.filter(l => l.state === "done").length}/${j.lines.length}` : "";
  }
  async passes(words, signal) { this.sent = words; this.pulse(job); try { await nap(this.calm ? 300 : 1500, signal); } finally { this.sent = null; this.pulse(job); } }

  // MARK: The small apps
  home() { const icon = n => h("button", { "aria-label": `${names[n]} on the iPhone`, onclick: () => this.open(n) }, tile(n), h("span", {}, names[n])); return h("div.springboard", {}, h("div.icons", {}, ["clock", "weather", "maps", "wallet", "music", "settings"].map(icon)), h("div.shelf", {}, ["friday", "whatsapp"].map(icon))); }
  app(name, title, ...inside) { return h("div.app." + name, {}, h("h4", {}, title), inside); }
  toggle(on, label) { const b = h("button.switch", { role: "switch", "aria-label": label, "aria-checked": String(on), onclick: () => b.setAttribute("aria-checked", b.getAttribute("aria-checked") !== "true") }, h("i")); return b; }
  clock() { const list = h("div.list"); this.alarms = list; this.alarm = (t, name, on, fresh) => { const e = h("div.alarm", { "data-t": t }, h("span", {}, h("b", {}, t), h("small", {}, name)), this.toggle(on, `Alarm at ${t}`)); list.append(e); if (fresh) e.classList.add("new"); return e; }; return this.app("clock", "Alarms", list); }
  weather() { const list = h("div.list"); this.cities = list; this.city = (n, now, about, tone, fresh) => { const e = h("div.city", { "data-tone": tone }, h("span", {}, h("b", {}, n), h("small", {}, about)), h("em", {}, now)); list.prepend(e); if (fresh) e.classList.add("new"); return e; }; return this.app("weather", "Weather", list); }
  maps() { this.save = h("button.save", { onclick: () => this.offline() }, h("i"), h("span", {}, "Save this map")); this.map = h("div.map", { html: `<svg viewBox="0 0 290 631" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="290" height="631" fill="#e8e5da"/><path d="M0 0h130v150L40 200 0 160Z" fill="#cfe3bd"/><path d="M210 430h80v120l-60 30-50-60Z" fill="#cfe3bd"/><g stroke="#fff" fill="none"><path d="M-10 120 300 40M-10 250 300 170M-10 460 300 520M40-10 110 640M170-10 210 640M250-10 220 640" stroke-width="7"/><path d="M-10 180 300 100M-10 540 300 600M80-10 150 640M-10 60 300-20M130-10 180 640M-10 400 300 450" stroke-width="3"/></g><path d="M-20 390C60 400 70 300 140 290s90 60 170 10" stroke="#9cc9f0" stroke-width="30" fill="none"/><g stroke="#f6d27a" stroke-width="6" fill="none"><path d="M-10 330C90 330 120 220 300 230"/></g><g font-family="-apple-system, Inter, sans-serif" font-size="11" fill="#5a6270"><text x="24" y="100">Montmartre</text><text x="176" y="370">Le Marais</text><text x="26" y="452">Saint-Germain</text></g><text x="112" y="322" font-size="10" font-style="italic" fill="#4d85b8" transform="rotate(-24 112 322)">La Seine</text><text x="116" y="250" font-size="22" font-weight="700" fill="#2b313c" font-family="-apple-system, Inter, sans-serif">Paris</text></svg>` }); return h("div.app.maps", {}, this.map, h("div.find", {}, sign("search"), "Paris"), this.save); }
  async offline(signal) { this.save.dataset.state = "going"; const text = this.save.lastChild; for (let i = 0; i <= 10; i++) { this.save.style.setProperty("--much", i / 10); text.textContent = `Saving, ${i * 21} of 210 MB`; await nap(this.calm ? 20 : 95, signal); } this.save.dataset.state = "done"; text.textContent = "Paris is saved. It works offline"; return this.save; }
  wallet() { const pass = h("div.pass", {}, h("div", {}, h("small", {}, "Blue Air"), h("small", {}, "3 March")), h("div.way", {}, h("b", {}, "HOME"), sign("plane"), h("b", {}, "CDG")), h("div", {}, h("span", {}, h("small", {}, "Leaves"), "9:40"), h("span", {}, h("small", {}, "Gate"), "B22"), h("span", {}, h("small", {}, "Seat"), "14A")), h("i.stripes")); this.pass = pass; return this.app("wallet", "Wallet", h("div.stack", {}, pass, h("div.pass.old", {}, h("div", {}, h("small", {}, "Library card"))))); }
  music() { this.get = h("button.save", { onclick: () => this.load() }, h("i"), h("span", {}, "Download")); return this.app("music", "Long flight", h("p", {}, "42 songs, 2 h 51 min"), this.get, h("div.songs", {}, ["Slow river", "Window seat", "Paper moon", "North, then east", "Blue hour", "Before we land"].map((s, i) => h("div", {}, h("em", {}, i + 1), h("span", {}, s), h("i", {}, sign("check")))))); }
  async load(signal) { const songs = [...this.screens.music.querySelectorAll(".songs div")], text = this.get.lastChild; this.get.dataset.state = "going"; for (let i = 0; i <= 42; i += 3) { this.get.style.setProperty("--much", i / 42); text.textContent = `${i} of 42`; songs[Math.floor(i / 7)]?.classList.add("have"); await nap(this.calm ? 15 : 70, signal); } this.get.dataset.state = "done"; text.textContent = "All 42 are here"; return this.get; }
  settings() { const row = (id, name, about, on) => { const t = this.toggle(on, name + " on the iPhone"); (this.sw ??= {})[id] = t; return h("div.row", {}, h("span", {}, h("b", {}, name), about ? h("small", {}, about) : null), t); }; return this.app("settings", "Settings", h("div.card", {}, row("wifi", "Wi-Fi", "Home", true), row("roam", "Data roaming", "It can cost money abroad", false)), h("div.card", {}, row("sleep", "Sleep focus", "From 22:00 to 5:30", false), row("power", "Low Power Mode", null, false))); }
  flip(id, on = true) { this.sw[id].setAttribute("aria-checked", String(on)); return this.sw[id]; }
  reset() { this.alarms.replaceChildren(); this.alarm("7:00", "Weekdays", true); this.alarm("8:30", "Weekend", false); this.cities.replaceChildren(); this.city("Oslo", "-3°", "Snow", "snow"); this.city("Lisbon", "17°", "Clear", "sun"); for (const [b, t] of [[this.save, "Save this map"], [this.get, "Download"]]) { b.removeAttribute("data-state"); b.style.setProperty("--much", 0); b.lastChild.textContent = t; } this.pass.classList.remove("in"); for (const s of this.screens.music.querySelectorAll(".have")) s.classList.remove("have"); for (const id of ["roam", "sleep", "power"]) this.flip(id, false); this.chat.reset(); }

}
