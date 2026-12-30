// The page moves with your scrolling: every scene is a function of how far you are in it, so it runs backwards just as well.
import { Star, Night, lights, grounds } from "./light.js";

const moves = document.documentElement.classList.contains("moves");
const $ = (what, from = document) => from.querySelector(what), all = (what, from = document) => [...from.querySelectorAll(what)];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const lin = (t, a, b) => clamp((t - a) / (b - a)), soft = x => x * x * (3 - 2 * x), part = (t, a, b) => soft(lin(t, a, b));
const blend = (a, b, t) => a.map((x, i) => mix(x, b[i], t));
const palettes = Object.keys(grounds);

const view = { w: 0, h: 0, side: 0, narrow: false, lean: [0, 0], time: 0 };
const night = new Night($("#night")), star = new Star($("#star"));

function put(one, x, y, scale = 1, show = 1, turn = "") {
  one.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) ${turn} scale(${scale.toFixed(4)})`;
  one.style.opacity = show.toFixed(3);
  one.style.visibility = show < 0.004 ? "hidden" : "visible";
}
const middle = one => { const r = one.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

// MARK: The films

let paused = false;
const films = new Map();
/// A film starts from its beginning each time you come to it.
function film(video, on) {
  if (on === films.get(video)) return;
  films.set(video, on);
  if (!moves) return;
  if (on && !paused) { if (video.dataset.gone) video.currentTime = 0; delete video.dataset.gone; video.play().catch(() => {}); } else { video.pause(); video.dataset.gone = "1"; }
}
$(".pause").addEventListener("click", event => {
  paused = !paused;
  event.target.setAttribute("aria-pressed", paused);
  event.target.textContent = paused ? "Play the films" : "Pause the films";
  for (const [video, on] of films) on && !paused ? video.play().catch(() => {}) : video.pause();
});

// MARK: The lid

/// The lid opens in 72 pictures. Only those near where you are stay unpacked, because unpacked they are large.
class Lid {
  constructor(canvas) {
    this.paper = canvas.getContext("2d");
    this.canvas = canvas;
    this.count = 72; this.files = []; this.open = new Map(); this.busy = new Set(); this.want = 0; this.shown = -1;
    this.reach = innerWidth < 860 ? 5 : 9;
  }
  async load() {
    const order = [0, 71];
    for (const step of [12, 4, 2, 1]) for (let i = 0; i < this.count; i += step) if (!order.includes(i)) order.push(i);
    const next = async () => {
      for (let i; (i = order.shift()) !== undefined;) {
        try { this.files[i] = await (await fetch(`assets/lid/${String(i).padStart(3, "0")}.webp`)).blob(); this.keep(); } catch { /* The nearest other one is shown. */ }
      }
    };
    await Promise.all(Array.from({ length: 6 }, next));
  }
  near(i) { return Math.abs(i - this.want) <= this.reach || i % 12 === 0 || i === 71; }
  keep() {
    for (const [i, one] of this.open) if (!this.near(i)) { one.close(); this.open.delete(i); }
    for (let i = 0; i < this.count; i++) {
      if (!this.near(i) || !this.files[i] || this.open.has(i) || this.busy.has(i)) continue;
      this.busy.add(i);
      createImageBitmap(this.files[i], innerWidth < 860 ? { resizeWidth: 1100, resizeQuality: "high" } : {}).then(one => { this.busy.delete(i); this.near(i) ? this.open.set(i, one) : one.close(); this.draw(); });
    }
  }
  show(i) { if (i !== this.want) { this.want = i; this.keep(); } this.draw(); }
  draw() {
    let best = -1;
    for (const i of this.open.keys()) if (best < 0 || Math.abs(i - this.want) < Math.abs(best - this.want)) best = i;
    if (best < 0 || best === this.shown) return;
    this.shown = best;
    this.paper.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.paper.drawImage(this.open.get(best), 0, 0, this.canvas.width, this.canvas.height);
  }
}

// MARK: The scenes. Each draws itself and says where the star is.

const idle = { energy: 0.42, light: lights.ice, show: 1, thinks: false, ground: grounds.midnight };

function macScene(stage) {
  const hero = $(".hero", stage), mac = $(".mac", stage), fine = $("img", mac), talk = $(".talk", stage), pill = $(".pill", stage), video = $("video", pill);
  const lid = new Lid($("canvas", mac));
  let W, H, start, top, wide, tall;
  if (moves) lid.load();
  return {
    layout() {
      top = view.h * (view.narrow ? 0.31 : 0.345);
      W = view.narrow ? view.w * 1.06 : Math.min(view.w * 0.95, view.h * 1.17); H = W * 0.7333;
      mac.style.width = W + "px"; mac.style.height = H + "px";
      start = Math.max(view.h * 0.81, top + hero.offsetHeight + (view.narrow ? 34 : 44)) - 0.761 * H;
      wide = view.narrow ? view.w * 1.02 : Math.min(view.w * 0.9, 960, view.h * 1.12); tall = wide * 866 / 1600;
      pill.style.width = wide + "px";
    },
    draw(p) {
      const rise = part(p, 0, 0.31), open = lin(p, 0.03, 0.37), near = part(p, 0.47, 0.68), big = mix(1, view.narrow ? 1.7 : 2.15, near);
      put(hero, 0, top - p * view.h * 1.5, 1, 1 - part(p, 0.025, 0.12));
      lid.show(Math.round(open * 71));
      // Almost unseen a little earlier, so that it is unpacked by the time it is needed.
      fine.style.visibility = open > 0.5 ? "visible" : "hidden"; fine.style.opacity = open >= 1 ? 1 : 0.01;
      // The camera goes to where the pill stands on the screen.
      const y = mix(start, view.h * 0.535 - 0.4965 * H, rise), spot = [view.w / 2, mix(y + 0.69 * H, view.h * 0.66, near)];
      this.corner = [spot[0] - 0.5 * W * big, spot[1] - 0.69 * H * big]; this.big = big; this.p = p;
      put(mac, ...this.corner, big, 1 - part(p, 0.515, 0.62));
      put(talk, 0, view.h * (view.narrow ? 0.14 : 0.125) + 70 * (1 - part(p, 0.60, 0.74)), 1, part(p, 0.60, 0.72));
      const come = part(p, 0.56, 0.71), size = mix(0.4, 1, come);
      this.pill = [view.w / 2 - wide * size / 2, mix(spot[1], view.h * (view.narrow ? 0.60 : 0.655), come) - tall * size * 0.60, size];
      put(pill, ...this.pill, part(p, 0.605, 0.65));
      film(video, p > 0.625);
    },
    star() {
      const p = this.p, go = part(p, 0.07, 0.38), then = part(p, 0.535, 0.625);
      const from = [view.w / 2, view.h * (view.narrow ? 0.185 : 0.205)], home = [this.corner[0] + 0.5621 * W * this.big, this.corner[1] + 0.3076 * H * this.big];
      const inside = [this.pill[0] + wide * this.pill[2] * 0.5, this.pill[1] + tall * this.pill[2] * 0.683];
      const unit = mix(mix(Math.min(view.w * 0.0165, view.h * 0.0098), W * 0.0042 * this.big, go), wide * this.pill[2] * 0.0021, then);
      const x = mix(mix(from[0], home[0], go) - Math.sin(go * Math.PI) * view.w * 0.05, inside[0], then), at = mix(mix(from[1], home[1], go), inside[1], then);
      return { ...idle, x, y: at, unit, energy: 0.42 + 0.3 * Math.sin(go * Math.PI), show: 1 - part(p, 0.625, 0.65), strong: 1 };
    },
  };
}

function onceScene(stage) {
  const words = $(".words", stage), turns = all(".turn", stage), bars = $(".bars", stage), grow = all(".bar i", bars), deep = $(".deep", stage), plan = $(".plan", stage), seat = $(".seat", plan), rows = all("li", plan), list = $("ol", plan), who = $("u", plan), said = all(".said > span", plan), tags = all(".tag > span", plan);
  let x, y, w, h;
  /// Up to which step it is, resting a moment at each.
  const walk = t => { const whole = Math.min(4, Math.floor(t * 5)), rest = t * 5 - whole; return Math.min(4, whole + part(rest, 0.6, 1)); };
  return {
    layout() {
      w = view.narrow ? view.w - 32 : Math.min(640, view.w * 0.455);
      deep.style.width = w + "px"; h = plan.offsetHeight;
      words.style.width = (view.narrow ? view.w - 2 * view.side : view.w - w - 3 * view.side) + "px";
      bars.style.width = view.narrow ? view.w - 2 * view.side + "px" : Math.min(460, words.offsetWidth) + "px";
      x = view.narrow ? 16 : view.w - w - view.side; y = view.narrow ? Math.max(82 + words.offsetHeight + 12, view.h * 0.33) : (view.h - h) / 2 + 20;
      this.top = view.narrow ? 82 : Math.max(96, (view.h - words.offsetHeight - bars.offsetHeight - 30) / 2 + 14);
    },
    draw(p) {
      this.p = p;
      const enter = part(p, 0, 0.08);
      put(words, view.side, this.top - (view.narrow ? 0 : 30) * p);
      for (const [i, one] of turns.entries()) put(one, 0, 26 * (1 - part(p, [0, 0.31, 0.62][i], [0.03, 0.36, 0.67][i])) - 26 * part(p, [0.28, 0.59, 2][i], [0.33, 0.64, 3][i]), 1, (i ? part(p, [0, 0.31, 0.62][i], [0, 0.36, 0.67][i]) : 1) * (1 - part(p, [0.28, 0.59, 2][i], [0.33, 0.64, 3][i])));
      const tilt = `rotateX(${mix(9, 3, enter) - view.lean[1] * 2.2}deg) rotateY(${view.narrow ? 0 : mix(-20, -7, part(p, 0, 0.6)) + view.lean[0] * 3}deg)`;
      put(deep, x, y + 46 * (1 - enter) - 16 * p);
      plan.style.transform = tilt;
      const again = p > 0.745, t = again ? lin(p, 0.80, 0.895) : lin(p, 0.34, 0.585);
      for (const [i, one] of rows.entries()) {
        const come = part(p, 0.045 + i * 0.043, 0.095 + i * 0.043);
        one.style.opacity = come; one.style.transform = `translate3d(${(18 * (1 - come)).toFixed(1)}px, 0, 0)`;
        one.classList.toggle("ok", t * 5 > i + 0.42);
      }
      list.style.setProperty("--done", (walk(t) / 4).toFixed(4));
      const name = again ? "Ben" : "Maya";
      if (who.textContent !== name) who.textContent = name;
      const forget = part(p, 0.645, 0.69), other = part(p, 0.745, 0.785);
      said[0].style.opacity = 1 - forget; said[1].style.opacity = forget * (1 - other); said[2].style.opacity = other;
      tags[0].style.opacity = 1 - forget; tags[1].style.opacity = forget * (1 - other); tags[2].style.opacity = other;
      put(bars, view.side, view.narrow ? y + h + 8 : this.top + words.offsetHeight + 30, 1, part(p, 0.80, 0.87));
      for (const [i, one] of grow.entries()) one.style.transform = `scaleX(${part(p, 0.83, i ? 0.875 : 0.95).toFixed(4)})`;
      this.t = t; this.again = again;
    },
    star() {
      const p = this.p, on = walk(this.t), stop = i => { const r = rows[i].getBoundingClientRect(); return [r.left + 22 * r.width / rows[i].offsetWidth, r.top + r.height / 2]; };
      const from = middle(seat), i = Math.floor(on), here = blend(stop(i), stop(Math.min(4, i + 1)), on - i);
      const down = this.again ? part(p, 0.785, 0.80) * (1 - part(p, 0.90, 0.93)) : part(p, 0.32, 0.345) * (1 - part(p, 0.595, 0.63));
      const [x, y] = blend(from, here, down), step = this.t * 5, asks = down > 0.6 && step > 2.95 && step < 3.42, done = this.again ? p > 0.895 : p > 0.585 && p < 0.70;
      return { ...idle, x, y, unit: mix(2.1, 1.35, down), energy: 0.42, thinks: p > 0.03 && p < 0.31, light: asks ? lights.amber : done ? lights.mint : lights.ice, flare: done, strong: done ? 0.4 : 0.72 };
    },
  };
}

function askScene(stage) {
  const side = $(".side", stage), words = $(".words", stage), lift = $(".lift", stage), ask = $(".ask", stage), seat = $(".seat", ask), hint = $(".hint", stage), facts = $(".facts", stage), each = all("li", facts);
  let W, H, back;
  for (const one of all("button", ask)) one.addEventListener("click", () => {
    ask.dataset.now = one.dataset.say;
    clearTimeout(back); back = setTimeout(() => { ask.dataset.now = "asking"; }, 2800);
  });
  return {
    layout() {
      W = view.narrow ? view.w * 1.75 : Math.min(view.w * 1.02, view.h * 1.72); H = W * 1575 / 2800;
      side.style.width = W + "px"; side.style.height = H + "px";
      words.style.width = (view.narrow ? view.w - 2 * view.side : Math.min(view.w * 0.38, 600)) + "px";
      lift.style.width = Math.min(420, view.w - 40) + "px";
      this.low = view.h - facts.offsetHeight - (view.narrow ? 22 : 54);
    },
    draw(p) {
      this.p = p;
      const come = part(p, 0, 0.55), up = part(p, 0.10, 0.44), late = part(p, 0.48, 0.66);
      const x = view.w * (view.narrow ? 0.53 : 0.725) - 0.545 * W + view.w * 0.07 * (1 - come) - view.lean[0] * 8, y = view.h * (view.narrow ? 0.60 : 0.45) - 0.475 * H - 40 * come - view.lean[1] * 5;
      put(side, x, y, 1, 1 - 0.68 * late);
      put(words, view.side, view.narrow ? 84 : Math.max(118, view.h * 0.155 + 14) - 30 * p);
      // Out of the screen, towards you.
      const w = lift.offsetWidth, h = ask.offsetHeight, end = [view.w * (view.narrow ? 0.5 : 0.71), view.h * (view.narrow ? 0.535 : 0.47)], big = mix(W * 0.00031 / 1, view.narrow ? 0.94 : 1.16, up);
      const at = blend([x + 0.443 * W, y + 0.585 * H], end, up);
      put(lift, at[0] - w / 2 + view.lean[0] * 14 * up, at[1] - h / 2 + view.lean[1] * 10 * up, big, part(p, 0.06, 0.13), `perspective(1200px) rotateY(${mix(34, 0, up) + view.lean[0] * 4 * up}deg) rotateX(${mix(-5, 0, up) - view.lean[1] * 4 * up}deg) rotateZ(${mix(-5, 0, up)}deg)`);
      hint.style.opacity = part(p, 0.42, 0.5);
      put(facts, 0, this.low);
      for (const [i, one] of each.entries()) { const t = part(p, 0.50 + i * 0.05, 0.62 + i * 0.05); one.style.opacity = t; one.style.transform = `translate3d(0, ${(40 * (1 - t)).toFixed(1)}px, 0)`; }
      lift.style.pointerEvents = up > 0.9 ? "auto" : "none";
    },
    star() {
      const [x, y] = middle(seat), now = ask.dataset.now, there = part(this.p, 0.02, 0.12);
      return { ...idle, x, y, unit: mix(0.7, view.narrow ? 1.45 : 1.75, part(this.p, 0.10, 0.44)), light: now === "done" ? lights.mint : now === "not" ? lights.coral : there > 0.5 ? lights.amber : lights.ice, flare: now === "done", strong: 0.66 };
    },
  };
}

function colourScene(stage, section) {
  const words = $(".words", stage), windows = $(".windows", stage), swatches = $(".swatches", stage);
  const pages = document.createElement("div");
  windows.append(pages);
  const layers = palettes.map((name, i) => {
    const one = new Image(2200, 1484);
    Object.assign(one, { alt: i ? "" : "Friday's window in midnight blue. The other seven colours open out of its star.", loading: "lazy", decoding: "async", sizes: "(max-width: 700px) 100vw, 1200px" });
    one.srcset = `assets/theme-${name}-s.webp 1100w, assets/theme-${name}.webp 2200w`; one.src = `assets/theme-${name}-s.webp`;
    pages.append(one);
    return one;
  });
  const buttons = palettes.map((name, i) => {
    const one = document.createElement("button");
    one.type = "button"; one.style.setProperty("--own", lights[name].map(x => Math.round(x * 255)).join(" "));
    one.innerHTML = `<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M0 17Q15.4 15.6 17 1Q18.6 15.6 34 17Q18.6 18.4 17 33Q15.4 18.4 0 17Z"/></svg>${name[0].toUpperCase() + name.slice(1)}`;
    one.addEventListener("click", () => {
      if (moves) return scrollTo({ top: section.offsetTop + (i ? from(i) + 0.09 : 0.14) * (section.offsetHeight - view.h), behavior: "smooth" });
      layers.forEach((layer, at) => { layer.style.clipPath = at && at !== i ? "" : "none"; }); pick(i);
    });
    swatches.append(one);
    return one;
  });
  const from = i => 0.15 + (i - 1) * 0.108;
  let W, H, x, y, now = -1;
  function pick(i) { if (i === now) return; now = i; buttons.forEach((one, at) => one.setAttribute("aria-pressed", at === i)); }
  pick(0);
  return {
    layout() {
      const top = view.narrow ? 84 : Math.max(92, view.h * 0.12);
      words.style.width = view.w - 2 * view.side + "px"; swatches.style.width = view.narrow ? view.w - 32 + "px" : view.w + "px";
      const under = swatches.offsetHeight + (view.narrow ? 34 : 52), room = view.h - top - words.offsetHeight - under, all = view.h - 88 - under;
      // As big as it gets, once the words have made room for it.
      W = Math.min(view.w * (view.narrow ? 0.95 : 0.9), all * 1.4825); H = W / 1.4825;
      windows.style.width = W + "px"; windows.style.height = H + "px";
      this.small = Math.min(1, (room - 26) * 1.4825 / W, view.narrow ? 1 : 0.8); this.top = top;
      x = view.w / 2; y = [top + words.offsetHeight + 26 + (room - 26) / 2, 88 + all / 2];
      this.low = view.h - swatches.offsetHeight - (view.narrow ? 16 : 24);
    },
    draw(p) {
      this.p = p;
      const enter = part(p, 0, 0.09), room = part(p, 0.055, 0.135), size = mix(this.small, 1, room);
      put(words, view.side, this.top - 90 * room, 1, 1 - part(p, 0.055, 0.10));
      put(windows, x - W * size / 2, mix(y[0], y[1], room) - H * size / 2 + 60 * (1 - enter), size); put(swatches, view.narrow ? 16 : 0, this.low, 1, enter);
      this.size = size;
      pages.style.transform = `rotateX(${mix(26, 0, part(p, 0, 0.12)) - view.lean[1] * 2.4}deg) rotateY(${view.lean[0] * 3.4}deg)`;
      let on = 0; this.open = 0;
      for (let i = 1; i < layers.length; i++) {
        const t = lin(p, from(i), from(i) + 0.085), r = t * t * (3 - 2 * t) * W * 0.86;
        layers[i].style.clipPath = t >= 1 ? "none" : `circle(${r.toFixed(1)}px at 61.32% 35.25%)`;
        layers[i].style.visibility = t > 0 && !(i + 1 < layers.length && p > from(i + 1) + 0.085) ? "visible" : "hidden";
        if (t > 0.16) on = i;
        if (t > 0 && t < 1) this.open = Math.sin(t * Math.PI);
      }
      pick(on);
      this.palette = palettes[on];
    },
    star() {
      const r = pages.getBoundingClientRect();
      return { ...idle, x: r.left + r.width * 0.6132, y: r.top + r.height * 0.3525, unit: W * this.size * 0.0074, energy: 0.40 + 0.5 * this.open, light: lights[this.palette], ground: grounds[this.palette], show: 0.9, strong: 0.95, wash: 1 };
    },
  };
}

function phoneScene(stage) {
  const words = $(".words", stage), phones = $(".phones", stage), phone = $(".phone", stage), video = $("video", phone), sleep = $(".sleep", phone), [one, two] = all(".far", stage);
  let W, H, far;
  return {
    layout() {
      words.style.width = (view.narrow ? view.w - 2 * view.side : Math.min(view.w * 0.345, 540)) + "px";
      H = view.narrow ? Math.min(view.h * 0.66, view.w * 1.55) : Math.min(view.h * 0.81, view.w * 0.52); W = H * 900 / 1824; far = H * 0.98;
      phone.style.width = W + "px";
      for (const it of [one, two]) { it.style.height = far + "px"; it.style.width = far * 0.8 + "px"; }
      this.middle = [view.w * (view.narrow ? 0.5 : 0.70), view.narrow ? 84 + words.offsetHeight + 26 + H / 2 : view.h * 0.53];
    },
    draw(p) {
      this.p = p;
      const come = part(p, 0, 0.32), fan = part(p, 0.16, 0.60), [cx, cy] = this.middle, drift = p - 0.5;
      put(words, view.side, view.narrow ? 84 : (view.h - words.offsetHeight) / 2 - 60 * drift);
      put(phones, 0, 0);
      const rise = view.h * 0.16 * (1 - come);
      this.at = [cx - W / 2 + view.lean[0] * 9, cy - H / 2 + rise - 26 * drift + view.lean[1] * 5];
      put(phone, ...this.at);
      const out = W * (view.narrow ? 0.66 : 0.83) * fan;
      put(one, cx - far * 0.4 - out - view.lean[0] * 7, cy - far / 2 + rise * 1.7 + 74 * drift, 0.9, part(p, 0.12, 0.26), `rotateZ(${-5 * fan}deg)`);
      put(two, cx - far * 0.4 + out - view.lean[0] * 7, cy - far / 2 + rise * 1.9 + 108 * drift, 0.9, part(p, 0.12, 0.26), `rotateZ(${5 * fan}deg)`);
      const wake = part(p, 0.015, 0.17);
      sleep.style.visibility = wake < 1 ? "visible" : "hidden"; sleep.style.setProperty("--wake", mix(-90, H * 0.72, wake) + "px");
      film(video, p > 0.20);
    },
    star() {
      return { ...idle, x: this.at[0] + W * 0.5, y: this.at[1] + H * 0.382, unit: W * 0.0215, energy: 0.6, show: 1 - part(this.p, 0.16, 0.24), strong: 1 };
    },
  };
}

/// A part that simply scrolls: the star waits at its place.
function flowScene(section) {
  const rest = $("[data-star]", section), isBig = rest.classList.contains("big");
  return { layout() {}, draw() {}, star() { const [x, y] = middle(rest); return { ...idle, x, y, unit: isBig ? Math.min(view.w * 0.021, view.h * 0.0125) : 2.6, energy: isBig ? 0.62 : 0.42, strong: isBig ? 1.15 : 0.7 }; } };
}

// MARK: What was measured

$(".tries").innerHTML = [
  ["10", 10, 0, "Sums in Calculator, about half a second each."],
  ["10", 10, 0, "New notes in Notes, with emoji, Hindi and quotes."],
  ["10", 10, 0, "WhatsApp drafts, in the chat with yourself."],
  ["19", 20, 1, "Messages to other people in a practice WhatsApp, planned by a real AI. The last time, it asked who “the dentist” is."],
  ["135", 138, 3, "Risky buttons noticed the first time it saw them. The gaps were fixed afterwards."],
].map(([good, of, missed, words]) => `<li><b>${good} <small>of ${of}</small></b><p>${words}</p><div class="${of > 20 ? "many" : ""}" aria-hidden="true">${Array.from({ length: of }, (_, i) => `<svg viewBox="-1 -1 36 36" style="--at:${Math.round(i * (of > 20 ? 7 : 45))}"${i >= of - missed ? ' class="miss"' : ""}><path d="M0 17Q15.4 15.6 17 1Q18.6 15.6 34 17Q18.6 18.4 17 33Q15.4 18.4 0 17Z"/></svg>`).join("")}</div></li>`).join("");

const seen = new IntersectionObserver(list => { for (const one of list) if (one.isIntersecting) { one.target.classList.add("here"); seen.unobserve(one.target); } }, { rootMargin: "0px 0px -12% 0px" });
for (const one of all("[data-rise]")) { one.style.setProperty("--at", all(":scope > [data-rise]", one.parentElement).indexOf(one)); seen.observe(one); }
for (const one of all(".tries div")) seen.observe(one);

// MARK: Everything together

const made = { mac: macScene, once: onceScene, asks: askScene, colours: colourScene, iphone: phoneScene };
const scenes = all("[data-scene]").map(section => {
  const make = made[section.dataset.scene];
  return { section, isTrack: !!make, ...(make ? make($(".stage", section), section) : flowScene(section)) };
});
// Methods keep their own `this`, so each scene is one object of its own.
const glass = new Set(), inView = new IntersectionObserver(list => { for (const one of list) one.isIntersecting ? glass.add(one.target) : glass.delete(one.target); });
for (const one of all(".glass, .ask")) inView.observe(one);

function layout() {
  view.w = document.documentElement.clientWidth; view.h = moves ? $(".stage").clientHeight : innerHeight; view.narrow = view.w < 860;
  view.side = parseFloat(getComputedStyle($("footer")).paddingLeft);
  for (const one of scenes) if (moves || !one.isTrack) one.layout();
  for (const one of scenes) { one.top = one.top ?? 0; one.from = one.section.offsetTop; one.long = one.section.offsetHeight; }
  // A name in the menu leads to where something can already be seen.
  if (moves) for (const mark of all(".mark")) mark.style.top = (mark.parentElement.offsetHeight - view.h) * 0.07 + 90 + "px";
  night.resize?.();
  star.canvas.width = star.canvas.height = Math.min(view.narrow ? 1200 : 2000, Math.round(1000 * Math.min(devicePixelRatio, 2)));
}

let scroll = scrollY, light = [...idle.light], ground = [...idle.ground], energy = 0.42, flare = 0, wasFlaring = false, turn = 0, before = performance.now(), slow = 0, told = "";
const aim = [0, 0];
if (moves) addEventListener("pointermove", event => { if (event.pointerType === "mouse") { aim[0] = event.clientX / view.w * 2 - 1; aim[1] = event.clientY / view.h * 2 - 1; } }, { passive: true });

function starNow(y) {
  let now;
  for (const one of scenes) {
    const come = soft(clamp((y + view.h - one.from) / view.h * 1.25 - 0.2));
    if (now && come <= 0) break;
    if (one.from + one.long < y - view.h * 0.2 && one !== scenes.at(-1)) continue;
    const its = one.star();
    if (!now || come >= 1) { now = its; continue; }
    const away = Math.sin(come * Math.PI);
    now = { ...its, x: mix(now.x, its.x, come) + away * view.w * 0.03, y: mix(now.y, its.y, come), unit: mix(now.unit, its.unit, come) * (1 + away * 0.35), show: Math.max(mix(now.show, its.show, come), away * 0.95), energy: mix(now.energy, its.energy, come) + away * 0.2, strong: mix(now.strong, its.strong, come), ...(come < 0.5 && { light: now.light, ground: now.ground, thinks: now.thinks, flare: now.flare }) };
  }
  return now;
}

function frame(time) {
  const step = Math.min(0.05, (time - before) / 1000); before = time; view.time = time / 1000;
  const real = scrollY;
  scroll = Math.abs(real - scroll) > view.h * 3 ? real : mix(scroll, real, 1 - Math.exp(-step * 13));
  if (Math.abs(real - scroll) < 0.05) scroll = real;
  for (const i of [0, 1]) view.lean[i] = mix(view.lean[i], aim[i], 1 - Math.exp(-step * 5));
  for (const one of scenes) {
    if (!one.isTrack) continue;
    const near = real > one.from - view.h * 1.3 && real < one.from + one.long + view.h * 0.3;
    if (near || !one.drawn) { one.draw(clamp((scroll - one.from) / (one.long - view.h))); one.drawn = true; }
    if (!near) for (const video of all("video", one.section)) film(video, false);
  }
  const now = starNow(real);
  const quick = 1 - Math.exp(-step * 7);
  light = blend(light, now.light, quick); ground = blend(ground, now.ground, quick); energy = mix(energy, now.energy, quick);
  if (now.flare && !wasFlaring) flare = 1;
  wasFlaring = !!now.flare; flare *= Math.exp(-step * 2.6);
  // It turns while it thinks, a quarter at a time, and always ends a turn it began.
  if (now.thinks || turn > 0) { turn += step / 0.75; if (turn >= 1) turn = now.thinks ? turn - 1 : 0; }
  const body = star.canvas.style;
  body.visibility = now.show > 0.01 ? "visible" : "hidden";
  if (now.show > 0.01) {
    body.opacity = now.show.toFixed(3);
    body.transform = `translate3d(${(now.x - 500).toFixed(2)}px, ${(now.y - 500).toFixed(2)}px, 0) scale(${(now.unit / 10).toFixed(4)})`;
    star.draw({ light, energy, flare, turn: soft(clamp(turn)), time: view.time, step });
  }
  night.draw({ x: now.x, y: now.y, light, ground, second: blend([0.62, 0.40, 1], light, now.wash ?? 0.15), strong: now.strong * (view.narrow ? 0.78 : 1), time: view.time, scroll: scroll / view.h, lean: view.lean });
  const name = light.map(x => Math.round(x * 255)).join(" ");
  if (name !== told) { told = name; document.documentElement.style.setProperty("--light", name); }
  const places = [...glass].map(one => [one, one.getBoundingClientRect()]);
  for (const [one, r] of places) { one.style.setProperty("--x", (now.x - r.left).toFixed(1) + "px"); one.style.setProperty("--y", (now.y - r.top).toFixed(1) + "px"); }
  // A slower computer gets a coarser night, not a slower page.
  slow = mix(slow, step, 0.03);
  if (slow > 0.024 && night.fine > 0.75 && time > 4000) { night.coarser(); star.canvas.width = star.canvas.height = 1000; slow = 0.012; }
  requestAnimationFrame(frame);
}

/// For people who asked for less movement: nothing follows the scrolling, and the star waits in three places.
function calm() {
  const places = [[$(".hero"), 0.55], ...all("[data-star]").map(one => [one, 0])];
  let best = { near: Infinity };
  for (const [one, up] of places) { const r = one.getBoundingClientRect(), y = up ? r.top + view.h * 0.20 : r.top + r.height / 2, near = Math.abs(y - view.h * 0.4); if (near < best.near) best = { near, x: up || one.classList.contains("big") ? view.w / 2 : r.left + r.width / 2, y, unit: up ? view.h * 0.0095 : one.classList.contains("big") ? view.h * 0.011 : 2.1 }; }
  const body = star.canvas.style;
  body.opacity = clamp(1.6 - best.near / view.h * 2).toFixed(3);
  body.transform = `translate3d(${best.x - 500}px, ${best.y - 500}px, 0) scale(${best.unit / 10})`;
  star.draw({ light: lights.ice, energy: 0.45, time: 1, step: 0, still: true });
  night.draw({ x: view.w / 2, y: view.h * 0.2, light: lights.ice, ground: grounds.midnight, second: [0.62, 0.40, 1], strong: 0.8, time: 1, scroll: 0, lean: [0, 0] });
}

layout();
let waiting;
const again = () => { cancelAnimationFrame(waiting); waiting = requestAnimationFrame(() => { layout(); if (!moves) calm(); }); };
addEventListener("resize", again);
document.fonts?.ready.then(again);
if (moves) requestAnimationFrame(frame);
else { for (const video of all("video")) {
  video.controls = true;
  // The pill's film starts with an almost empty picture, so its answer stands there until it plays.
  if (video.closest(".pill")) video.poster = "assets/film/pill.webp";
}  addEventListener("scroll", () => requestAnimationFrame(calm), { passive: true }); calm(); }
