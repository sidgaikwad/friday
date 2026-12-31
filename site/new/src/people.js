// Who it is for: five people side by side. Press one, and it opens while the others make room. On an upright page they lie on top of each other instead.
import { h, sign, tile } from "./dom.js";
import { clamp, isLow, isTall, lerp, smooth } from "./plan.js";

/// `tone`: the dark colour that the photo goes over into, taken from the photo itself. `at`: what to look at when only a slice of it shows. `now`: how far it really is.
const five = [
  { id: "hands", tone: "24 25 29", at: [.33, .30], alt: "Two hands covered in flour, over a heap of it.", name: "Your hands are busy.", more: "Say “Hey Friday” and go on cooking. When it needs to know something, it asks out loud, and you just answer.", app: "notes", said: "Make a note: buy milk.", now: "Works today, once you turn on listening for its name." },
  { id: "voice", tone: "27 31 41", at: [.54, .20], alt: "A man in a wheelchair, with two artificial arms. Another man adjusts one of them.", name: "A mouse is hard work.", more: "Open an app, fill in a box or send a message with your voice alone. Only deleting, paying and signing in still need a press.", app: "whatsapp", said: "Open WhatsApp.", now: "Works today. Not tried yet by people who depend on it." },
  { id: "button", tone: "37 29 30", at: [.46, .30], alt: "An older woman at her table, with a tablet in front of her.", name: "You can't find the button.", more: "Say what you want in your own words, and Friday finds it. Or ask about the window in front of you, and it tells you what goes where.", app: "browser", said: "What should I fill in here?", now: "Works today, once you let it see your screen." },
  { id: "again", tone: "40 32 26", at: [.34, .33], alt: "A woman packs an order in her workshop.", name: "It's the same every week.", more: "The first time, an AI works out the steps. After that Friday repeats them without AI, and only the name or the words change.", app: "whatsapp", said: "Tell Ben his order is ready.", now: "Repeats work today in WhatsApp and Notes." },
  { id: "check", tone: "10 15 24", at: [.42, .46], alt: "Somebody reads code on a laptop at night, high above a city.", name: "You'd rather check.", more: "Every line of Friday is open. Read what it does, or build it yourself. It has no account and no server.", link: "https://github.com/sidgaikwad/friday", said: "Read the code", now: "Free, under the MIT licence." },
];
/// A number that goes to where it should be like a spring that never swings over. All of them have the same strength, so that together they always fill the row.
class Spring { constructor(at) { this.at = this.want = at; this.speed = 0; } step(dt, soft) { const o = 4.9 / soft, d = this.at - this.want, v = (this.speed + o * d) * dt, e = Math.exp(-o * dt); this.speed = (this.speed - o * v) * e; this.at = this.want + (d + v) * e; if (Math.abs(d) > .0006 || Math.abs(this.speed) > .004) return true; this.at = this.want; this.speed = 0; return false; } }

export class People {
  /// `goes`: scrolls the page to a place, in so many seconds.
  constructor(goes) {
    this.goes = goes; this.box = document.querySelector(".five5"); this.now = -1; this.key = "";
    this.cards = five.map((p, i) => {
      const photo = h("img", { alt: p.alt, loading: "lazy", decoding: "async", draggable: "false" }); photo.onload = () => photo.classList.add("here");
      const tells = h("div.tells5", { id: "for-" + p.id }, h("h3", {}, p.name), h("p", {}, p.more), p.link ? h("a.said5", { href: p.link }, sign("star"), p.said, sign("next")) : h("p.said5", {}, tile(p.app), h("span", {}, `“${p.said}”`)), h("small", {}, p.now)); tells.inert = true;
      const press = h("button", { "aria-expanded": "false", "aria-controls": "for-" + p.id, "aria-label": p.name, onclick: () => { this.open(i); this.follow(i); } }), el = h("li", { "data-id": p.id, style: { "--tone": p.tone } }, photo, h("i.melt5"), h("i.dim5"), h("b.name5", { "aria-hidden": "true" }, p.name), h("i.more5", { "aria-hidden": "true" }, sign("plus")), press, tells);
      const card = { ...p, el, photo, tells, press, open: new Spring(.2), near: new Spring(0) }; press.onpointerenter = e => { if (e.pointerType === "mouse") card.near.want = 1; }; press.onpointerleave = () => { card.near.want = 0; }; return card;
    });
    this.box.append(...this.cards.map(c => c.el));
    // The arrows go from one to the next, as in any row of choices.
    this.box.onkeydown = e => { const way = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key], i = this.cards.findIndex(c => c.press === e.target); if (!way || i < 0) return; e.preventDefault(); const next = (i + way + five.length) % five.length; this.open(next); this.cards[next].press.focus({ preventScroll: true }); this.follow(next); };
  }
  open(i) {
    if (this.now === i) return; this.now = i; this.key = "";
    this.cards.forEach((c, n) => { const on = n === i; c.open.want = on ? 1 : 0; if (this.calm) c.open.at = c.open.want; c.near.want = 0; c.tells.inert = !on; c.press.setAttribute("aria-expanded", on); c.el.classList.toggle("on", on); });
  }
  /// In a pile the open one moves when those above it close. The page goes along, so that you never lose the one you pressed.
  follow(i) { if (!this.tall) return; const at = this.top + i * (this.slice + this.gap), high = Math.min(at - 78, Math.max(scrollY, at + this.whole - innerHeight + 14)); if (Math.abs(high - scrollY) > 4) this.goes(high, .7); }
  resize(calm) {
    this.calm = calm; const W = innerWidth, H = innerHeight, low = isLow(W, H), tall = this.tall = isTall(W, H), w = this.box.clientWidth; this.key = ""; this.box.classList.toggle("tall5", tall);
    // `slice`: a closed one. `whole`: the open one. `photo`: how much of that is the picture. All along the row, or down the pile.
    if (tall) { this.gap = w < 600 ? 8 : 12; this.slice = w < 600 ? 60 : 88; this.box.style.setProperty("--slice", this.slice + "px"); for (const c of this.cards) c.el.style.width = "100%"; for (const c of this.cards) c.high = c.tells.offsetHeight; this.whole = Math.round(clamp(Math.max(...this.cards.map(c => c.high)) + Math.min(w * .60, 380), 440, 760)); // Room for a face above the longest words.
      this.photo = this.whole; this.long = this.whole + 4 * (this.slice + this.gap); this.across = w; }
    else { this.gap = low ? 8 : 12; this.slice = clamp(w * .066, low ? 40 : 56, 98); this.long = w; this.across = low ? clamp(H - 84, 232, 330) : clamp(H * .68, 430, 740); this.whole = w - 4 * (this.slice + this.gap); this.photo = Math.min(this.across * .78, this.whole * (low ? .42 : .54)); }
    for (const c of this.cards) c.el.style[tall ? "width" : "height"] = "100%"; this.box.style.height = (tall ? this.long : this.across) + "px"; this.box.style.setProperty("--photo", this.photo + "px"); this.box.style.setProperty("--slice", this.slice + "px");
    // The photos are three wide and four high, and a little bigger than their place, so that they can move in it.
    const equal = (this.long - 4 * this.gap) / 5, [pw, ph] = tall ? [w, this.whole] : [Math.max(this.photo, equal), this.across]; this.pw = Math.max(pw, ph * .75) * 1.07;
    for (const c of this.cards) { c.photo.style.width = this.pw + "px"; c.photo.sizes = Math.round(this.pw) + "px"; if (!c.photo.srcset) { c.photo.srcset = `assets/people/${c.id}-1.webp 560w, assets/people/${c.id}-2.webp 1060w`; c.photo.src = `assets/people/${c.id}-1.webp`; } }
    this.top = this.box.getBoundingClientRect().top + scrollY; if (calm && this.now < 0) this.open(0);
  }
  frame(step, lean) {
    const H = innerHeight, top = this.top - scrollY, high = this.tall ? this.long : this.across; if (top > H * 1.2 || top + high < -H * .2) return;
    // First you see all five. When they have come up far enough, the first one opens, and from then on it is yours.
    if (this.now < 0 && top < H * (this.tall ? .56 : .42)) this.open(0);
    let moves = false; for (const c of this.cards) for (const s of [c.open, c.near]) { if (this.calm) s.at = s.want; else if (s.at !== s.want || s.speed) moves = s.step(step, s === c.open ? .62 : .3) || moves; }
    const pass = clamp((top + high / 2) / H - .5, -1, 1), key = [pass.toFixed(3), lean.map(v => v.toFixed(3))].join(); if (!moves && key === this.key) return; this.key = moves ? "" : key;
    const { slice, whole, photo, gap, long, across, tall, pw } = this, raw = this.cards.map(c => slice * (1 + (tall ? 0 : .24 * c.near.at * (1 - c.open.at))) + c.open.at * (whole - slice)), k = (long - 4 * gap) / raw.reduce((a, b) => a + b); let at = 0;
    this.cards.forEach((c, i) => {
      const o = c.open.at, size = raw[i] * k, t = clamp((o - .2) / .8), seen = tall ? size : size - (whole - photo) * t, ph = pw * 4 / 3, s = c.el.style, [w, h] = tall ? [across, size] : [size, across];
      s.transform = tall ? `translate3d(0, ${at.toFixed(2)}px, 0)` : `translate3d(${at.toFixed(2)}px, 0, 0)`; s[tall ? "height" : "width"] = size.toFixed(2) + "px"; at += size + gap;
      // What you should look at stays in the middle of the part you see.
      const vw = tall ? across : seen, room = .035 * pw, x = clamp(vw / 2 - lerp(c.at[0], .5, tall ? 1 : t) * pw, vw - pw + room, -room), y = clamp(lerp(h * .5, tall ? (whole - c.high) * .47 : h * .5, t) - lerp(c.at[1], tall ? c.at[1] : .5, t) * ph, h - ph + room, -room);
      const dx = this.calm ? 0 : -lean[0] * room * .5, dy = this.calm ? 0 : -lean[1] * room * .3 + pass * room * .7; c.photo.style.transform = `translate3d(${(x + dx).toFixed(2)}px, ${(y + dy).toFixed(2)}px, 0) scale(${(1 + .035 * c.near.at * (1 - t)).toFixed(4)})`;
      const words = smooth(clamp((o - .62) / .38)), shut = smooth(clamp((o < .2 ? 1 : 1 - t * 2.4))); s.setProperty("--t", smooth(tall ? t : clamp(t * 3)).toFixed(3)); s.setProperty("--shut", shut.toFixed(3)); s.setProperty("--near", c.near.at.toFixed(3)); if (!tall) s.setProperty("--end", Math.min(photo, x + dx + pw - 3).toFixed(1) + "px");
      c.tells.style.opacity = words.toFixed(3); c.tells.style.visibility = words > 0 ? "" : "hidden"; c.tells.style.transform = this.calm ? "" : tall ? `translate3d(0, ${((1 - words) * 16).toFixed(2)}px, 0)` : `translate3d(${((1 - words) * 22).toFixed(2)}px, 0, 0)`;
    });
  }
}
