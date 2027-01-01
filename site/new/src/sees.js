// What the AI sees when you ask about your screen: one picture goes from your Mac to the AI, and you go along with it, sideways. All of it hangs on how far you have scrolled, so it runs backwards too. What is shown is what Sources/MacHands/FrontWindow.swift and Picture.swift do.
import { h, sign } from "./dom.js";
import { isLow } from "./plan.js";
const $ = s => document.querySelector(s), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = x => x * x * (3 - 2 * x), part = (t, a, b) => smooth(clamp((t - a) / (b - a))), mix = (a, b, x) => a + (b - a) * x;
const FROM = -.24, LAST = 5, TO = LAST + .34, REST = .3;
/// Where the camera is when you have scrolled to `t`. Near a stop it only drifts, so that you can read. Between two stops it goes fast.
function way(t, SLOW) { const k = Math.floor(t), u = t - k, a = SLOW * REST; if (u <= REST) return k + SLOW * u; if (u >= 1 - REST) return k + 1 - SLOW * (1 - u); const long = 1 - 2 * REST, s = (u - REST) / long, m = SLOW * long; return k + (2 * s ** 3 - 3 * s * s + 1) * a + (s ** 3 - 2 * s * s + s) * m + (3 * s * s - 2 * s ** 3) * (1 - a) + (s ** 3 - s * s) * m; }

// MARK: The window. The same page four times: as it is, only the frames around its words, only the grey blocks, and the picture that leaves.
const w = (text, cls = "") => h(`span.w7${cls}`, {}, text), field = (name, value, cls = "") => h(`div.field7${cls}`, {}, w(name, ".name7"), h("i.box7", {}, value));
const page = kind => h(`div.page7.${kind}7`, { "aria-hidden": "true" },
  h("div.bar7", {}, h("i.dots7"), h("span.where7", {}, sign("lock"), w("hotelduquai.example"))),
  h("div.site7", {}, h("div.form7", {}, h("div.brand7", {}, w("Hôtel du Quai")), h("h6", {}, w("Paiement")),
    field("Nom sur la carte", w("Alex Morgan"), ".who7"), field("Numéro de carte", h("span.w7.hide7", {}, "4111 1111 1111 1111"), ".card7"),
    h("div.two7", {}, field("Expiration", w("09 / 28")), field("Code postal", h("i.caret7"), ".post7")), field("Mot de passe", h("span.w7.hide7.dots8", {}, "••••••••••"), ".pass7"), h("div.pay7", {}, w("Payer 512 €"))),
    h("div.stay7", {}, h("i.photo7"), h("b", {}, w("Chambre sur cour")), h("p", {}, w("3 – 7 mars"), w("4 nuits")), h("hr"), h("p", {}, w("4 × 128 €"), w("512 €")), h("p.sum7", {}, w("Total"), w("512 €")))));
const other = (cls, name, ...inside) => h(`div.other7.${cls}`, { "aria-hidden": "true" }, h("div.bar7", {}, h("i.dots7"), h("b", {}, name)), inside);
const said = (cls, text) => { const words = text.split(" ").map(t => h("span", {}, t + " ")); return { words, el: h(`div.said7.${cls}`, {}, h("i.istar", {}, sign("star")), h("p", {}, words)) }; };
const stops = ["Ask", "Read", "Cover", "Send", "Answer"];

/// How the window stands at each stop: to the right and down in parts of the page, how large, and how it is turned.
const poses = { wide: [[.03, .01, .86, -27, 5], [0, 0, 1, -13, 3], [.005, .005, .96, -29, 7], [0, .02, 1.32, -8, 2], [0, .005, .94, 13, 3], [0, -.02, 1, -8, 2]], tall: [[0, .01, .84, -24, 5], [0, 0, .97, -11, 3], [0, .005, .92, -26, 7], [0, 0, 1.22, -6, 2], [0, 0, .92, 13, 3], [0, -.01, .97, -6, 2]] };

export class Sees {
  constructor(goes, push) {
    const box = this.box = $(".sees"), stage = this.stage = box.querySelector(".stage7"); this.says = [...box.querySelectorAll("article")]; this.goes = goes; this.on = false;
    this.live = page("live"); this.marks = page("marks"); this.covers = page("covers"); this.sent = page("sent"); this.band = h("i.band7"); this.wall = h("i.wall7", {}, h("i")); this.round = h("i.round7");
    this.tags = [h("span.tag7", {}, "A bank card"), h("span.tag7", {}, "A password")]; this.blocks = [...this.covers.querySelectorAll(".hide7")];
    this.pane = h("div.pane7", {}, h("i.back7"), this.live, this.sent, this.marks, this.covers, this.round, this.band, this.wall, this.tags);
    this.ask = said("ask7", "What do they want here?"); this.tell = said("tell7", "The postcode of your card's billing address. The same one your bank has.");
    this.chat = other("chat7", "Maya", h("p", {}, "Did you get the key?"), h("p.me7", {}, "Yes! The code is 4471."), h("p", {}, "Perfect. See you at eight")); this.note = other("note7", "Notes", h("h6", {}, "Packing list"), ["Passport", "Charger", "Blue jacket", "Umbrella"].map(t => h("p", {}, t)));
    this.world = h("div.world7", { role: "img", "aria-label": "A hotel's payment page in French. The card number and the password get covered with solid grey blocks before the picture goes to the AI. Then Friday answers." }, this.pane);
    this.gone = h("i.run7"); this.star = h("i.flyer7", {}, sign("star")); this.stops = stops.map((name, i) => h("button", { onclick: () => this.go(i + 1) }, h("i"), h("span", {}, name)));
    this.nav = h("nav.line7", { "aria-label": "What happens to the picture", onkeydown: e => { const to = { ArrowRight: 1, ArrowLeft: -1 }[e.key], at = this.stops.indexOf(document.activeElement); if (to && this.stops[at + to]) { e.preventDefault(); this.stops[at + to].focus({ preventScroll: true }); this.go(at + to + 1); } } }, h("div.track7", {}, h("i.under7"), this.gone, h("i.gate7"), this.stops, this.star), h("p.sides7", { "aria-hidden": "true" }, h("span", {}, "On your Mac"), h("span", {}, "At the AI")));
    this.room = h("div.room7", { "aria-hidden": "true" }); stage.prepend(this.room); stage.append(h("div.others7", {}, this.chat, this.note), this.world, h("div.talk7", { "aria-live": "off" }, this.ask.el, this.tell.el), this.nav);
    // Sideways works too: two fingers on a trackpad, or a finger on the phone.
    stage.addEventListener("wheel", e => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); push(e.deltaX * (e.deltaMode ? 30 : 1.5)); }, { passive: false });
    let last = null, speed = 0; stage.addEventListener("pointerdown", e => { if (e.pointerType === "touch") { last = [e.clientX, e.timeStamp]; speed = 0; } }); stage.addEventListener("pointermove", e => { if (!last || e.pointerType !== "touch") return; const d = last[0] - e.clientX, dt = Math.max(1, e.timeStamp - last[1]); speed = mix(speed, d / dt, .4); last = [e.clientX, e.timeStamp]; scrollBy(0, d * 3); }); const lift = () => { if (last && Math.abs(speed) > .15) push(speed * 800); last = null; }; stage.addEventListener("pointerup", lift); stage.addEventListener("pointercancel", () => { last = null; });
    new IntersectionObserver(([e]) => { this.on = e.isIntersecting; if (this.on) this.key = ""; }, { rootMargin: "20% 0px" }).observe(box); new IntersectionObserver(([e], me) => { if (e.isIntersecting) { this.fetch(); me.disconnect(); } }, { rootMargin: "110% 0px" }).observe(box);
  }
  /// Where a stop stands on the page, for its button and for src/pace.js.
  stands(k) { return this.top + (k + .04 - FROM) / (TO - FROM) * this.long; }
  get holds() { return Array.from({ length: LAST + 1 }, (_, k) => [this.stands(k), (REST - .08) / (TO - FROM) * this.long]); }
  go(k) { this.goes(this.stands(k), 1.3); }
  fetch() { const img = h("img", { src: "assets/safe/room.webp", alt: "", draggable: false }), show = () => { this.room.append(img); requestAnimationFrame(() => this.room.classList.add("here")); }; img.decode().then(show, show); }
  resize(calm) {
    this.calm = calm; const W = this.W = this.stage.clientWidth, H = this.H = this.stage.clientHeight, tall = this.tall = W / H < 1.05, low = isLow(W, H), r = this.box.getBoundingClientRect(); this.top = r.top + scrollY; this.long = r.height - H; this.stage.classList.toggle("tall7", tall); this.stage.classList.toggle("slim7", W < 620 && !low);
    const wide = this.pane.offsetWidth, high = this.pane.offsetHeight; if (!wide) return; this.size = tall ? Math.min(W * (W < 620 ? .86 : .78) / wide, H * .46 / high) : low ? Math.min(W * .50 / wide, (H - 112) / high) : Math.min(W * .47 / wide, H * .60 / high); this.mid = tall ? [W * .5, H * .335] : low ? [W * .69, H * .5 - 4] : [W * .685, H * .465];
    const spot = el => { let x = 0, y = 0; for (let e = el; e && e !== this.pane; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; } return [x, y, el.offsetWidth, el.offsetHeight]; }, [a, b] = this.blocks.map(spot); this.aim = [(a[0] + a[2] / 2 + b[0] + b[2] / 2) / 2 - wide / 2 + (tall ? 60 : 70), (a[1] + b[1] + b[3]) / 2 - high / 2]; this.wide = wide;
    [a, b].forEach((s, i) => { this.tags[i].style.left = s[0] + s[2] + 26 + "px"; this.tags[i].style.top = s[1] + s[3] / 2 + "px"; }); const box = spot(this.sent.querySelector(".post7 .box7")); this.round.style.cssText = `left:${box[0]}px;top:${box[1]}px;width:${box[2]}px;height:${box[3]}px`; this.roomW = Math.max(H * 3.2, W * 1.75); this.room.style.width = this.roomW + "px"; this.track = this.nav.firstChild.clientWidth; this.key = "";
  }
  frame(step, lean) {
    if (!this.on || !this.long) return; const at = scrollY - this.top; let t = mix(FROM, TO, clamp(at / this.long)); if (this.calm) t = clamp(Math.round(t), 0, LAST); const lx = this.calm ? 0 : lean[0], ly = this.calm ? 0 : lean[1], key = [t.toFixed(4), lx.toFixed(3), ly.toFixed(3)].join(); if (key === this.key) return; this.key = key;
    // Standing still, everything of a stop has already happened. That is for people who asked for less motion.
    const T = this.calm ? t + .3 : t, { W, H, tall } = this, f = this.calm ? t : way(t, tall ? .05 : .17), k = clamp(Math.floor(f), 0, LAST - 1), s = clamp(f - k, -.1, 1.1), all = poses[tall ? "tall" : "wide"], pose = all[k].map((v, i) => mix(v, all[k + 1][i], s)), put = (el, x, y = 0, more = "") => { el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)${more}`; }, see = (el, a) => { a = +a.toFixed(3); if (el.a !== a) { el.a = a; el.style.opacity = a; el.style.visibility = a ? "" : "hidden"; } };
    put(this.room, -(clamp((f + .1) / (LAST + .25)) * (this.roomW - W)) - lx * 9);
    this.says.forEach((e, i) => { const x = (i - f) * (tall ? 1.02 : 1) * W, near = Math.abs(i - f) < 1.15; if (this.calm) { see(e, i === t ? 1 : 0); put(e, 0); } else { see(e, near ? 1 : 0); if (near) put(e, x); } });
    // The other windows stand further back, and stay behind.
    const away = part(T, .55, 1.15); see(this.chat, 1 - away); see(this.note, 1 - away); put(this.chat, -f * W * .42 - lx * 5, ly * -4); put(this.note, -f * W * .30 - lx * 7, ly * -5);
    // The window: where it stands, and its layers. `zoom` is how close it is to the two rows that get covered.
    const near = clamp(1 - Math.abs(f - 3)), size = this.size * pose[2], fast = Math.sin(Math.PI * clamp(s)) * (this.calm ? 0 : 1), x = this.mid[0] + pose[0] * W - this.aim[0] * size * smooth(near), y = this.mid[1] + pose[1] * H - this.aim[1] * size * smooth(near) * .9;
    this.pane.style.transform = `translate3d(${(x + lx * 10).toFixed(2)}px, ${(y + ly * 6).toFixed(2)}px, ${(-90 * fast).toFixed(1)}px) rotateX(${(pose[4] - ly * 2.2).toFixed(2)}deg) rotateY(${(pose[3] + lx * 3.4).toFixed(2)}deg) scale(${size.toFixed(4)}) translate(-50%, -50%)`;
    const sweep = clamp((T - 1.72) / .5), up = part(T, 1.62, 1.90) * (1 - part(T, 1.98, 2.26)), marks = 1 - part(T, 2.72, 2.95); see(this.marks, sweep ? marks : 0); this.marks.style.clipPath = `inset(0 ${(100 - sweep * 100).toFixed(2)}% 0 0)`; this.marks.style.transform = `translateZ(${(up * 46 + 1).toFixed(1)}px)`; see(this.band, Math.min(part(sweep, 0, .06), 1 - part(sweep, .94, 1))); this.band.style.transform = `translate3d(${(sweep * this.wide).toFixed(1)}px, 0, ${(up * 24 + 2).toFixed(1)}px)`;
    // First an amber frame says what was found. Then the block goes over it.
    const wall = clamp((T - 3.56) / .74), cut = mix(106, -6, wall), here = `inset(-4% ${(100 - clamp(cut, 0, 100)).toFixed(2)}% -4% -4%)`, crossed = wall > 0; see(this.covers, T > 2.6 && wall < 1 ? 1 : 0); this.covers.style.transform = `translateZ(${((1 - part(T, 2.80, 3.08)) * 120 + 2).toFixed(1)}px)`; this.blocks.forEach((e, i) => { const a = part(T, 2.62 + i * .06, 2.76 + i * .06), b = part(T, 2.84 + i * .1, 3.02 + i * .1); e.style.setProperty("--ring", a.toFixed(3)); e.style.setProperty("--block", b.toFixed(4)); see(this.tags[i], a * (1 - part(T, 3.34, 3.5))); this.tags[i].style.transform = `translate3d(${((1 - a) * -14).toFixed(1)}px, -50%, ${(60 + (1 - a) * 60).toFixed(1)}px)`; });
    if (crossed !== this.crossed) { this.crossed = crossed; this.sent.style.visibility = crossed ? "" : "hidden"; } for (const e of [this.live, this.covers]) e.style.clipPath = crossed ? here : ""; if (crossed) this.sent.style.clipPath = `inset(-4% -4% -4% ${clamp(cut, 0, 100).toFixed(2)}%)`; see(this.wall, crossed ? part(wall, 0, .1) * (1 - part(wall, .9, 1)) : 0); this.wall.style.transform = `translate3d(${(cut / 100 * this.wide).toFixed(1)}px, 0, 0) rotateY(-68deg)`; see(this.round, part(T, 3.86, 4.0)); this.round.style.setProperty("--much", part(T, 4.72, 4.95).toFixed(3));
    const speak = (what, a, b, off) => { const p = clamp((T - a) / (b - a)), n = what.words.length; see(what.el, part(p, 0, .12) * (1 - off)); what.el.style.transform = `translate3d(0, ${((1 - part(p, 0, .2)) * 16 - off * 14).toFixed(2)}px, 0)`; what.words.forEach((e, i) => { const o = part(p, .12 + i / n * .72, .12 + (i + 1.6) / n * .72).toFixed(2); if (e.o !== o) e.style.opacity = e.o = o; }); }; speak(this.ask, .70, 1.10, part(T, 1.36, 1.56)); speak(this.tell, 4.66, 5.10, 0);
    const on = clamp((f - 1) / (LAST - 1)), stop = Math.round(clamp(f, 0, LAST)); put(this.star, on * this.track); this.gone.style.transform = `scaleX(${on.toFixed(4)})`; see(this.nav, part(T, .34, .74)); if (stop !== this.stop) { this.stop = stop; this.stops.forEach((e, i) => { e.classList.toggle("done", i + 1 < stop); if (i + 1 === stop) e.setAttribute("aria-current", "step"); else e.removeAttribute("aria-current"); }); }
  }
}
