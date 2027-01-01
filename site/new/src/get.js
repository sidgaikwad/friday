// Get Friday: try it before you load it. The disk lies on the Mac's screen; drag Friday into Applications, or just press it, and Friday opens.
import { h, tile } from "./dom.js";
import { Screen, W, H } from "./screen.js";
import { fit, mapping } from "./fit.js";
import { get } from "./end.js";
const folder = `<svg viewBox="0 0 148 148" aria-hidden="true"><defs><linearGradient id="ap13" x2="0" y2="1"><stop stop-color="#8ed6ff"/><stop offset="1" stop-color="#3f9bf2"/></linearGradient><linearGradient id="aq13" x2="0" y2="1"><stop stop-color="#55b0f6"/><stop offset="1" stop-color="#2f83dc"/></linearGradient></defs><path d="M10 36a12 12 0 0 1 12-12h32c4 0 7 1.500 9.500 4.500L70 36h56a12 12 0 0 1 12 12v66a12 12 0 0 1-12 12H22a12 12 0 0 1-12-12Z" fill="url(#aq13)"/><path d="M10 54a10 10 0 0 1 10-10h108a10 10 0 0 1 10 10v62a12 12 0 0 1-12 12H22a12 12 0 0 1-12-12Z" fill="url(#ap13)"/><path d="M11 55a10 10 0 0 1 9-10h108a10 10 0 0 1 9 10" fill="none" stroke="#d5f0ff" stroke-width="1.400" opacity=".9"/><g fill="none" stroke="#2579cf" stroke-width="6.500" stroke-linecap="round" opacity=".82"><path d="M74 66 56 104M74 66l18 38M62 92h24"/></g></svg>`;
const nap = ms => new Promise(ok => setTimeout(ok, ms)), EASE = "cubic-bezier(.45, .05, .25, 1)";
export class Get {
  constructor({ calm = false } = {}) {
    this.calm = calm; this.el = document.querySelector(".get"); this.scene = this.el.querySelector(".scene13"); this.img = this.scene.querySelector("img"); this.os = new Screen(); this.os.calm = this.os.sky.calm = calm; this.os.show({ phase: "rest", lines: [], at: 0, calm });
    this.icon = h("i.lifts", {}, tile("friday")); this.app = h("button.app13", { "aria-label": "Friday. Put it into Applications" }, this.icon, h("b", {}, "Friday")); this.apps = h("div.apps13", { html: folder }, h("b", {}, "Applications")); this.hint = h("p.hint13", {}, "Try it: drag Friday into Applications"); this.said = h("p.said13", { "aria-live": "polite" });
    this.disk = h("section.disk13", {}, h("header", {}, h("i.lights3", {}, h("i"), h("i"), h("i")), h("b", {}, "Friday")), this.app, h("i.way13", { html: `<svg viewBox="0 0 118 40" aria-hidden="true"><path d="M4 20h104M92 5l17 15-17 15"/></svg>` }), this.apps, this.hint, h("i.bar13"));
    this.again = h("button.again13", { onclick: () => this.back() }, "Again"); this.lay = h("div.lay13", { role: "group", "aria-label": "Try it: put Friday into Applications" }, this.os.el, this.disk, this.said); this.os.win.append(this.again); this.os.el.removeAttribute("aria-hidden"); for (const e of this.os.el.children) if (e !== this.os.win) e.setAttribute("aria-hidden", "true"); this.front = this.os.el.querySelector(".menu2 b"); this.front.textContent = "Finder"; this.dock = this.os.el.querySelector(".dock2").lastElementChild; this.dock.classList.add("new13"); this.scene.append(this.lay);
    this.app.onpointerdown = e => this.grab(e); this.app.onclick = e => { if (!this.moved) this.alone(); this.moved = false; }; this.app.ondragstart = e => e.preventDefault(); new IntersectionObserver(([e]) => { this.sees = e.isIntersecting; }).observe(this.scene); this.resize(); this.sends(); const shows = () => this.lay.classList.add("there"); if (this.img.complete && this.img.naturalWidth) shows(); else this.img.addEventListener("load", shows, { once: true });
  }
  resize() {
    const b = this.img, u = b.offsetWidth / (get.box[0] + get.box[1]); if (!u) return; const x = b.offsetLeft + get.box[0] * u, y = b.offsetTop + get.box[2] * u, at = get.mac.map(([a, c]) => [x + a * u, y + c * u]); this.map = mapping(W, H, at); this.lay.style.transform = fit(W, H, at); this.lay.classList.toggle("small13", u * 3.28 / W < .44);
  }
  /// A phone can't do anything with an app for the Mac. So there the button sends the link over, by AirDrop or a message.
  sends() { const a = this.el.querySelector(".load13"); if (!navigator.share || !matchMedia("(hover: none) and (pointer: coarse)").matches) return; a.querySelector("span").textContent = "Send it to your Mac"; a.querySelector("path").setAttribute("d", "M12 15V4m0 0 4.600 4.600M12 4 7.400 8.600M6.500 12H5v8h14v-8h-1.500"); a.onclick = e => { e.preventDefault(); navigator.share({ title: "Friday for Mac", url: a.href }).catch(() => {}); }; }
  /// A place of the page, on the Mac's screen.
  on(e) { const b = this.scene.getBoundingClientRect(); return this.map.from(e.clientX - b.left, e.clientY - b.top); }
  /// How far the icon is from the folder.
  far() { const a = this.app, f = this.apps; return [f.offsetLeft + f.offsetWidth / 2 - a.offsetLeft - a.offsetWidth / 2, f.offsetTop - a.offsetTop + 6]; }
  grab(e) {
    if (e.button || this.busy) return; const start = this.on(e), [fx, fy] = this.far(), app = this.app, reach = this.lay.classList.contains("small13") ? 190 : 130; let at = [0, 0], over = false; app.setPointerCapture(e.pointerId); this.moved = false;
    const move = e => { const [x, y] = this.on(e); at = [x - start[0], y - start[1]]; if (!this.moved && Math.hypot(...at) < 9) return; this.moved = true; this.lay.classList.add("drag13"); this.icon.style.transform = `translate(${at[0].toFixed(1)}px, ${at[1].toFixed(1)}px)`; const is = Math.hypot(at[0] - fx, at[1] - fy) < reach; if (is !== over) { over = is; this.lay.classList.toggle("over13", over); } };
    const end = () => { app.onpointermove = app.onpointerup = app.onpointercancel = null; if (!this.moved) return; if (over) this.put(at); else { this.lay.classList.remove("drag13"); this.icon.style.transform = ""; } };
    app.onpointermove = move; app.onpointerup = end; app.onpointercancel = () => { over = false; end(); };
  }
  /// Pressed, not dragged: the icon goes there on its own, at the pace of a hand.
  async alone() {
    if (this.busy) return; this.busy = true; const [x, y] = this.far(); if (!this.calm) { this.lay.classList.add("drag13"); setTimeout(() => this.lay.classList.add("over13"), 640); await this.icon.animate([{ transform: "none" }, { transform: `translate(${x * .5}px, ${y - 46}px)`, offset: .5 }, { transform: `translate(${x}px, ${y}px)` }], { duration: 950, easing: EASE, fill: "forwards" }).finished; } this.busy = false; this.put([x, y]);
  }
  async put([x, y]) {
    if (this.busy) return; this.busy = true; const [fx, fy] = this.far(), { lay, icon, calm } = this, focus = document.activeElement === this.app; lay.classList.add("busy13"); this.said.textContent = "Friday goes into Applications.";
    for (const a of icon.getAnimations()) a.cancel(); icon.style.transform = `translate(${fx}px, ${fy}px) scale(.2)`; icon.style.opacity = "0"; if (!calm) await icon.animate([{ transform: `translate(${x}px, ${y}px)`, opacity: 1 }, { transform: `translate(${fx}px, ${fy + 6}px) scale(.2)`, opacity: 0 }], { duration: 300, easing: "cubic-bezier(.4, 0, .3, 1)" }).finished; lay.classList.remove("over13", "drag13"); this.home();
    await nap(calm ? 500 : 1400); lay.classList.add("gone13", "has13"); await nap(calm ? 100 : 420); if (!calm && !lay.classList.contains("small13")) { this.dock.classList.add("jumps13"); await nap(1180); this.dock.classList.remove("jumps13"); }
    this.front.textContent = "Friday"; this.os.answer("Hi, I'm Friday.", "Tell me what you need."); this.os.sky.at = { x: 430, y: lay.classList.contains("small13") ? 132 : 128, size: 200 }; this.os.sky.first = false; lay.classList.add("in13"); this.el.classList.add("in13", "calls13"); this.os.sky.burst(); this.said.textContent = "Friday is on the Mac. Hi, I'm Friday. Tell me what you need."; if (focus) this.again.focus({ preventScroll: true }); this.busy = false;
  }
  /// A copy went into the folder, so the icon on the disk is still there.
  home() { const { icon } = this; icon.style.transition = "none"; icon.style.transform = icon.style.opacity = ""; void icon.offsetWidth; icon.style.transition = ""; icon.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: "ease" }); }
  back() { this.front.textContent = "Finder"; const { lay } = this, focus = document.activeElement === this.again; lay.classList.remove("in13", "gone13", "busy13", "has13"); this.el.classList.remove("in13", "calls13"); this.said.textContent = ""; if (focus) this.app.focus({ preventScroll: true }); }
  frame(step) { if (this.sees && this.lay.classList.contains("in13")) this.os.draw(step); }
}
