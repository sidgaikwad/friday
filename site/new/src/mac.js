// The Mac's desktop: windows you can move, a dock, a menu bar around the notch, and Friday.
import { h, sign, tile, names } from "./dom.js";
import { paper, blurred } from "./sky.js";
import { settings, set, listen, themes, isNight, css } from "./look.js";
import * as apps from "./apps.js";
import { Friday } from "./friday.js";
import { Pill } from "./pill.js";
export const W = 1000, H = 649.4;
const homes = { files: [150, 70, 560, 340], friday: [70, 36, 860, 540], browser: [70, 50, 660, 470], calendar: [110, 46, 720, 500], notes: [120, 66, 680, 440], reminders: [250, 80, 520, 380], whatsapp: [130, 54, 720, 490] };

export class Mac {
  constructor(tasks, act) {
    this.wall = h("canvas.wall"); this.field = h("div.field"); this.local = (x, y) => [x, y]; this.wins = {}; this.top = 1; this.calm = false;
    this.apps = { browser: apps.browser(), calendar: apps.calendar(), notes: apps.notes(), reminders: apps.reminders(), whatsapp: apps.chat(), files: apps.files() };
    this.friday = new Friday({ tasks, ...act }); this.pill = new Pill({ stop: act.stop, answer: act.answer, name: "mac", card: false });
    this.dock = h("div.dock", { role: "toolbar", "aria-label": "Dock" }, Object.keys(homes).map(n => h("button", { "aria-label": names[n], "data-app": n, onclick: () => this.press(n) }, tile(n), h("span", {}, names[n]))), h("hr"), h("button.trash", { "aria-label": "Trash", onclick: () => { this.apps.files.show("Trash"); this.open("files"); } }, tile("trash"), h("span", {}, "Trash"))); this.swell();
    this.el = h("div.mac", {}, this.wall, this.field, this.dock, this.menus(tasks, act), h("i.notch", {}, h("i")), this.pill.el);
    for (const n of Object.keys(homes)) this.make(n); this.paper(); listen(n => { if (n === "theme") this.paper(); }); this.open("friday");
  }
  paper() { const t = themes[settings.theme], c = paper(W, 650, t.light, t.deep, 11, 1.6); this.wall.width = c.width; this.wall.height = c.height; this.wall.getContext("2d").drawImage(c, 0, 0); this.el.style.setProperty("--light", css(t.light)); this.el.style.setProperty("--behind", `url(${blurred(c).toDataURL()})`); }

  // MARK: Windows
  make(name) {
    const inside = name === "friday" ? this.friday.el : this.apps[name].el, light = (kind, label, f) => h("button." + kind, { "aria-label": `${label} ${names[name]}`, onclick: e => { e.stopPropagation(); f(); } }), el = h("section.win", { "data-app": name, "aria-label": names[name], hidden: true }, h("div.lights", {}, light("close", "Close", () => this.close(name)), light("mini", "Minimise", () => this.close(name, true)), light("zoom", "Enlarge", () => this.zoom(name))), inside);
    const w = this.wins[name] = { name, el, open: false }; this.put(name, homes[name]); el.addEventListener("pointerdown", () => this.front(name), true);
    // Taken by its bar, a window moves with the hand, also on a screen that leans back.
    el.addEventListener("pointerdown", e => { if (e.button || e.target.closest("button, input, a, [contenteditable], .scroll, .list, .page, .talk")) return; const box = el.getBoundingClientRect(), y = this.local(e.clientX, e.clientY)[1] - w.y; if (y > (name === "friday" ? 60 : 46) || !box.width) return; const at = this.local(e.clientX, e.clientY), from = [w.x, w.y]; el.setPointerCapture(e.pointerId); el.classList.add("held"); const move = q => { const to = this.local(q.clientX, q.clientY); this.put(name, [Math.min(W - 60, Math.max(60 - w.w, from[0] + to[0] - at[0])), Math.min(H - 70, Math.max(23, from[1] + to[1] - at[1])), w.w, w.h]); }, end = () => { el.classList.remove("held"); el.removeEventListener("pointermove", move); }; el.addEventListener("pointermove", move); el.addEventListener("pointerup", end, { once: true }); el.addEventListener("pointercancel", end, { once: true }); });
    this.field.append(el);
  }
  put(name, [x, y, w, tall], slim = false) { const o = this.wins[name]; Object.assign(o, { x, y, w, h: tall }); for (const [k, v] of Object.entries({ x, y })) o.el.style.setProperty("--" + k, v + "px"); if (o.el.style.width !== w + "px" || o.el.style.height !== tall + "px" || name === "friday" && this.friday.slim !== slim) { o.el.style.width = w + "px"; o.el.style.height = tall + "px"; if (name === "friday") this.friday.size(w, tall, slim); } }
  /// The apps stand around the Mac. One that you open here comes into its screen, and one that you close goes back out.
  floats(name) { const f = this.around?.apps[name]; return f && !f.in ? f : null; }
  open(name, at, slim = false) { if (this.floats(name)) { this.around.enter(name, at ?? homes[name], () => this.show(name)); return this.apps[name]; } return this.show(name, at, slim); }
  show(name, at, slim = false) { const o = this.wins[name]; if (at) this.put(name, at, slim); o.small = false; if (!o.open) { o.open = true; o.el.hidden = false; o.el.classList.add("comes"); o.el.offsetWidth; o.el.classList.remove("comes", "goes"); } this.icon(name).dataset.open = true; this.front(name); return this.apps[name] ?? this.friday; }
  close(name, small = false) { if (this.floats(name)) return this.around.into(name); const o = this.wins[name]; if (!o.open) return; if (this.around?.apps[name] && !small) { o.open = false; if (this.active === name) this.active = null; this.around.leave(name); return; } o.open = false; o.small = small; o.el.style.setProperty("--to", this.icon(name).offsetLeft + this.dock.offsetLeft + 20 - o.x - o.w / 2 + "px"); o.el.classList.add("goes"); o.el.classList.toggle("shrinks", small); setTimeout(() => { if (!o.open) { o.el.hidden = true; o.el.classList.remove("goes", "shrinks"); } }, 260); if (!small) delete this.icon(name).dataset.open; }
  /// Before a task: the apps are out of the Mac and as new, and Friday has its usual size.
  tidyFor() { for (const n of Object.keys(this.apps)) { const o = this.wins[n]; if (o.open) this.close(n); else if (this.around?.apps[n]?.gone) this.around.apps[n].gone = false; this.apps[n].reset(); } this.around?.update(); if (this.friday.slim || !this.wins.friday.open) this.open("friday", homes.friday); else this.front("friday"); }
  /// Friday, narrow at the side: you see each step while the apps are used.
  aside() { this.open("friday", [690, 36, 296, 540], true); }
  zoom(name) { const o = this.wins[name], big = [8, 27, W - 16, H - 95]; if (this.floats(name)) return this.open(name, big); this.put(name, o.w === big[2] ? homes[name] : big); }
  front(name) { if (this.floats(name)) return; const o = this.wins[name]; if (this.active !== name) { o.el.style.zIndex = ++this.top; this.active = name; for (const w of Object.values(this.wins)) w.el.classList.toggle("active", w.name === name); this.title.textContent = names[name]; } }
  press(name) { if (name === "files") this.apps.files.show("Documents"); const o = this.wins[name]; if (o.open && this.active === name) return this.close(name, true); if (!o.open) { const i = this.icon(name).firstChild; if (!this.calm) i.animate([{ transform: "none" }, { transform: "translateY(-14px)", offset: .4 }, { transform: "none" }], { duration: 420, easing: "ease-out" }); } this.open(name, o.small ? null : o.open ? null : homes[name]); }
  icon(name) { return this.dock.querySelector(`[data-app="${name}"]`); }
  /// Only Friday is open, in the middle.
  tidy() { this.tidyFor(); }
  /// The icons under the pointer grow, as on a real one.
  swell() { const all = [...this.dock.querySelectorAll("button")]; this.dock.onpointermove = e => { if (e.pointerType === "touch" || this.calm) return; const x = this.local(e.clientX, e.clientY)[0] - this.dock.offsetLeft + this.dock.offsetWidth / 2; for (const b of all) b.style.setProperty("--big", 1 + .42 * Math.max(0, 1 - Math.abs(b.offsetLeft + 20 - x) / 82) ** 1.4); }; this.dock.onpointerleave = () => { for (const b of all) b.style.setProperty("--big", 1); }; }

  // MARK: The menu bar
  menus(tasks, act) {
    this.title = h("b", {}, "Friday"); const time = h("span.time"), tick = () => { const d = new Date(); time.textContent = d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }) + "  " + d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }); }; tick(); setInterval(tick, 5000);
    const page = (n, id) => [n, () => { this.open("friday"); this.friday.open(id); }], menu = (name, rows) => { const box = h("div.menu", { role: "menu", hidden: true }), b = h("button", { "aria-haspopup": "menu", "aria-expanded": "false", onclick: () => box.hidden ? open(b, box, rows) : shut() }, name); b.onpointerenter = () => { if (this.menu && this.menu !== box) open(b, box, rows); }; return h("span", {}, b, box); };
    const shut = () => { if (!this.menu) return; this.menu.hidden = true; this.menu.previousSibling.setAttribute("aria-expanded", "false"); this.menu = null; }, open = (b, box, rows) => { shut(); box.replaceChildren(...rows().map(r => r ? h("button", { role: "menuitem", onclick: () => { shut(); r[1](); } }, h("i", {}, r[2] ? "✓" : ""), r[0]) : h("hr"))); box.hidden = false; b.setAttribute("aria-expanded", "true"); this.menu = box; };
    document.addEventListener("pointerdown", e => { if (this.menu && !this.menu.parentNode.contains(e.target)) shut(); }); document.addEventListener("keydown", e => { if (e.key === "Escape") shut(); });
    return h("div.menubar", {}, menu(sign("star"), () => [page("About Friday", "about"), page("Look and feel…", "look"), page("Privacy…", "privacy")]), this.title, menu("File", () => [["New note", () => { this.open("notes").add(""); }], ["Close window", () => this.close(this.active)], ["Minimise", () => this.close(this.active, true)]]), menu("View", () => [...Object.entries(themes).map(([id, t]) => [t.name, () => set("theme", id), settings.theme === id]), null, ["Night", () => set("looks", "night"), isNight()], ["Day", () => set("looks", "day"), !isNight()]]), menu("Window", () => [...Object.keys(homes).map(n => [names[n], () => this.open(n), this.wins[n].open || !!this.floats(n)]), null, ["Tidy up", () => this.tidy()]]), menu("Try", () => tasks.map((t, i) => [t.short, () => act.offer(i)])), h("span.gap"), sign("wifi"), h("i.battery", {}, h("i")), time);
  }

}
