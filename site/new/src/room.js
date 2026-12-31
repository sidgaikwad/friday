// The first view: a desk at night, a laptop, a phone, and Friday at work in five apps at once.
import * as THREE from "three";
import Lenis from "lenis";
import { apps } from "./panes.js";
import * as glass from "./glass.js";
import { Desk, wall, Laptop, Phone, papers, cup, slab } from "./things.js";
import * as story from "./story.js";
const { clamp, smooth, part } = story;

const ask = new URLSearchParams(location.search), frozen = ask.has("t") ? +ask.get("t") : null, clay = ask.has("clay");
const calm = matchMedia("(prefers-reduced-motion: reduce)"), stage = document.querySelector(".stage"), canvas = document.querySelector("#room"), $ = s => document.querySelector(s);
const colours = { ice: new THREE.Color(.55, .80, 1), amber: new THREE.Color(1, .76, .38), mint: new THREE.Color(.42, .95, .70), coral: new THREE.Color(1, .47, .42) };

/// Where the apps hang: from the middle of the laptop, and how they come closer. One set for a wide window, one for a tall one.
const places = {
  wide: {
    web: { at: [-1.22, 3.30, -1.95], turn: [.03, .15, 0], near: [.26, -.10, 1.8] },
    calendar: { at: [.98, 3.42, -2.35], turn: [.05, -.06, 0], near: [-.26, -.46, 2.2] },
    notes: { at: [2.66, 2.96, -1.6], turn: [.02, -.26, 0], near: [-.38, -.26, 1.5] },
    reminders: { at: [-2.02, 2.10, -.95], turn: [0, .24, 0], near: [.42, .20, 1.7] },
    whatsapp: { at: [2.12, 1.20, .30], turn: [0, -.30, 0], near: [-.34, .12, .85] },
    pill: [-.02, .52, 2.5], pillSize: 1.36, phone: [-2.16, 0, .92, .34], papers: [2.22, 0, 1.45, -.42], cup: [-3.25, 0, .1, 2.5],
  },
  tall: {
    web: { at: [-.72, 3.30, -1.3], turn: [.03, .10, 0], near: [.55, -.30, 2.6] },
    calendar: { at: [.86, 3.66, -2.1], turn: [.05, -.08, 0], near: [-.70, -.42, 3.4] },
    notes: { at: [1.12, 2.62, -.9], turn: [.02, -.16, 0], near: [-.80, .25, 2.4] },
    reminders: { at: [-.98, 2.36, -.4], turn: [0, .16, 0], near: [.70, .35, 2.3] },
    whatsapp: { at: [.98, 1.62, .5], turn: [0, -.16, 0], near: [-.72, .62, 1.3] },
    pill: [0, .56, 3.0], pillSize: 1.42, phone: [-1.42, 0, 1.3, .30], papers: [1.62, 0, 2.02, -.36], cup: [-3.25, 0, .1, 2.5],
  },
};
const size = .00235;

class Room {
  constructor(pictures) {
    this.pictures = pictures;
    const renderer = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    renderer.toneMapping = THREE.AgXToneMapping; renderer.toneMappingExposure = 1.25;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.VSMShadowMap; renderer.shadowMap.autoUpdate = false;
    const scene = this.scene = new THREE.Scene(); scene.background = new THREE.Color(0x05070c);
    this.camera = new THREE.PerspectiveCamera(28, 1, .1, 60);
    scene.environment = this.softboxes(renderer); scene.environmentIntensity = .5;

    this.desk = new Desk(pictures.wood); scene.add(this.desk.mesh, wall(pictures.plaster));
    this.laptop = new Laptop(); this.phone = new Phone(); this.papers = papers(); this.cup = cup();
    this.set = new THREE.Group(); this.set.add(this.laptop.group, this.phone.group, this.papers, this.cup); scene.add(this.set);

    const moon = this.moon = new THREE.SpotLight(0xb9cdf5, 900, 0, .46, .2, 1.7);
    moon.position.set(-6.2, 6.4, 7.4); moon.target.position.set(1.0, 1.25, -2.4); moon.map = glass.moonWindow(); moon.castShadow = true;
    moon.shadow.mapSize.set(2048, 2048); moon.shadow.camera.near = 4; moon.shadow.camera.far = 20; moon.shadow.radius = 7; moon.shadow.blurSamples = 20; moon.shadow.bias = -.0002; moon.shadow.normalBias = .02;
    this.sky = new THREE.HemisphereLight(0x7f8fb0, 0x4a3524, .22);
    // The laptop's own light on its keys and on the desk.
    this.glow = new THREE.SpotLight(0x9cc6ff, 0, 7, 1.15, 1, 1.6); this.glow.position.set(0, 1.35, -1.2); this.glow.target.position.set(0, -.1, .9);
    // A lamp in the next room, and the star, which lights what it passes.
    const lamp = new THREE.PointLight(0xffa765, 13, 0, 1.7); lamp.position.set(6.4, 1.7, 1.6); this.shine = new THREE.PointLight(0x9cc6ff, 0, 5, 1.8); scene.add(lamp, this.shine);
    scene.add(moon, moon.target, this.sky, this.glow, this.glow.target);

    this.behind = new THREE.WebGLRenderTarget(512, 512, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    this.panes = {}; this.glassy = [];
    const body = new THREE.MeshPhysicalMaterial({ color: 0x10151f, metalness: .1, roughness: .16, transparent: true, opacity: .42, depthWrite: false, envMapIntensity: 1.6, clearcoat: 1, clearcoatRoughness: .1 });
    for (const [name, app] of Object.entries(apps)) {
      const [w, h] = app.size, c = document.createElement("canvas"); c.width = w * 1.5; c.height = h * 1.5;
      const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
      const group = new THREE.Group(), face = glass.face(map, w * size, h * size, .085);
      const back = new THREE.Mesh(slab(w * size, h * size, .05, .085, .012, 14), body); back.castShadow = true; back.position.z = -.027;
      const front = new THREE.Mesh(new THREE.PlaneGeometry(w * size, h * size), face); group.add(back, front); front.renderOrder = 1;
      scene.add(group); face.uniforms.behind.value = this.behind.texture; this.panes[name] = { app, c, map, group, face, w: w * size, h: h * size, drawn: "" }; this.glassy.push(group);
    }
    this.pill = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.15), glass.pill()); this.pill.renderOrder = 8; scene.add(this.pill);
    this.star = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glass.star()); this.star.renderOrder = 9; scene.add(this.star);
    this.sparks = new glass.Sparks(); this.sparks.points.renderOrder = 9; scene.add(this.sparks.points);
    if (clay) scene.overrideMaterial = null;
    this.lean = new THREE.Vector2(); this.wish = new THREE.Vector2(); this.scroll = 0; this.time = 0; this.clock = 0; this.at = story.at; this.last = new THREE.Vector3();
    this.resize();
  }

  /// What shines on the glass and the metal: a dim room with three long lights.
  softboxes(renderer) {
    const s = new THREE.Scene(), box = (w, h, x, y, z, c, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.MeshBasicMaterial({ color: 0x0b0f18, side: THREE.BackSide })));
    box(3, 9, -9, 4, 5, 0xbcd2ff, 9); box(12, 1.6, 1, 9, -3, 0xcfdcf5, 7); box(1.2, 8, 10, 3, 1, 0x9fb8e8, 4); box(9, 3, 0, 3, 11, 0x5d6d8c, .8);
    const maker = new THREE.PMREMGenerator(renderer), map = maker.fromScene(s, .03).texture; maker.dispose(); return map;
  }

  resize() {
    const w = stage.clientWidth, h = stage.clientHeight; this.w = w; this.h = h;
    this.tall = w / h < 1.05; this.place = places[this.tall ? "tall" : "wide"];
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, this.most ?? 1.75)); this.renderer.setSize(w, h, false);
    const [pw, ph] = this.renderer.getDrawingBufferSize(new THREE.Vector2()); const small = [Math.ceil(pw / 3), Math.ceil(ph / 3)]; this.desk.target.setSize(...small); this.behind.setSize(...small); for (const p of Object.values(this.panes)) p.face.uniforms.whole.value.set(pw, ph);
    this.sparks.points.material.uniforms.tall.value = ph / (2 * Math.tan(this.camera.fov * Math.PI / 360));
    const put = (g, [x, y, z, turn]) => { g.position.set(x, y, z); g.rotation.y = turn; };
    put(this.phone.group, this.place.phone); put(this.papers, this.place.papers); put(this.cup, this.place.cup);
    this.phone.group.visible = this.w > 600; this.cup.visible = this.w > 1120; this.shade = 2;
  }

  /// Where a name like "web.1" or "pill" is, in the room.
  spot(name, pills) {
    if (name === "pill") { const at = pillStar[pills] ?? pillStar.hear; return this.pill.localToWorld(new THREE.Vector3((at[0] - .5) * 2.6, (.5 - at[1]) * 1.15, .02)); }
    const [pane, i] = name.split("."), p = this.panes[pane], [u, v] = p.app.at[+i]; return p.group.localToWorld(new THREE.Vector3((u - .5) * p.w, (.5 - v) * p.h, .05));
  }

  draw(now, step, s) {
    const { camera, laptop, place, scene } = this, still = calm.matches;
    this.time = now; this.clock += step;
    this.lean.lerp(this.wish, 1 - Math.exp(-step * 4.2)); this.scroll += ((this.goal ?? 0) - this.scroll) * (1 - Math.exp(-step * 7));
    if (frozen !== null) { this.lean.copy(this.wish); this.scroll = this.goal ?? 0; }

    // The camera: beside the desk at first, and in front of the laptop's screen at the end of the scroll.
    const k = smooth(clamp(this.scroll)), far = this.tall ? 7.7 / Math.min(.72, this.w / this.h) : Math.max(10.4, 10.4 * 1.55 / (this.w / this.h));
    const look = new THREE.Vector3(0, this.tall ? 2.05 : 1.62, -.5).lerp(laptop.at(.10, .04, 0), k), from = new THREE.Vector3(this.tall ? 0 : -.5, this.tall ? 2.9 : 2.25, far).lerp(laptop.at(.10, .10, this.tall ? 7.7 / Math.min(.72, this.w / this.h) * .82 : 4.9), k);
    const orbit = from.sub(look), long = orbit.length(), turn = Math.atan2(orbit.x, orbit.z) + this.lean.x * .085 * (1 - k * .6), rise = Math.asin(orbit.y / long) + this.lean.y * .045 * (1 - k * .6);
    camera.position.set(look.x + long * Math.sin(turn) * Math.cos(rise), look.y + long * Math.sin(rise), look.z + long * Math.cos(turn) * Math.cos(rise)); camera.lookAt(look);
    const aside = this.tall ? 0 : clamp((this.w - 900) / 900, 0, .135) * (1 - k), down = this.tall ? .128 * (1 - k) : .03 * (1 - k);
    camera.aspect = this.w / this.h; camera.setViewOffset(this.w, this.h, -this.w * aside, -this.h * down, this.w, this.h); camera.updateMatrixWorld();

    // The lights come up, and the laptop opens.
    const light = new THREE.Color().copy(colours.ice).lerp(colours.amber, s.colour).lerp(colours.mint, s.green).lerp(colours.coral, s.red);
    this.moon.intensity = 150 + 300 * s.lights; laptop.open(s.lid); laptop.group.updateMatrixWorld(true);
    const lit = smooth(part(s.lid, .55, 1));
    laptop.screen.uniforms.lit.value = lit; this.phone.screen.uniforms.lit.value = .25 + .6 * s.lights;
    laptop.screen.uniforms.eye.value = this.lean.x * .22; this.phone.screen.uniforms.eye.value = this.lean.x * .3 + .1;
    this.glow.color.copy(light); this.glow.intensity = 9 * lit; laptop.letters.opacity = .82 * lit; laptop.letters.color.copy(light).lerp(new THREE.Color(1, 1, 1), .35); laptop.under.opacity = .32 * lit; laptop.under.color.copy(light).multiplyScalar(.5);
    this.show(laptop.screen, "screen-", s.screen); this.phone.screen.uniforms.a.value = this.phone.screen.uniforms.b.value = this.pictures["phone-rest"];

    // The apps
    for (const [name, p] of Object.entries(this.panes)) {
      const { at, turn: t, near } = place[name], n = s.near[name] ?? 0, come = smooth(part(now, .5 + Object.keys(this.panes).indexOf(name) * .1, 1.5 + Object.keys(this.panes).indexOf(name) * .1)), away = k * (at[0] < .4 ? -1 : 1);
      p.group.position.set(at[0] + near[0] * n + away * 1.5, at[1] + near[1] * n + (1 - come) * .30 + k * .5, at[2] + near[2] * n + k * 2.2); p.group.rotation.set(t[0], t[1] * (1 - n * .45), t[2]); p.group.updateMatrixWorld();
      const a = s.panes[name] ?? [], key = a.map(x => x?.toFixed(3)).join(); if (key !== p.drawn) { p.drawn = key; const c = p.c.getContext("2d"); c.setTransform(1.5, 0, 0, 1.5, 0, 0); c.clearRect(0, 0, ...p.app.size); p.app.draw(c, ...p.app.size, a); p.map.needsUpdate = true; }
      p.face.uniforms.seen.value = come * (1 - smooth(part(k, .35, .8))); p.group.children[0].visible = come > .5 && k < .5; p.face.uniforms.dim.value = (1 - n) * (s.step && !s.finished ? .22 : .06); p.face.uniforms.light.value.copy(light);
    }

    // The pill, always turned to you
    this.pill.position.set(place.pill[0], place.pill[1] - k * .55, place.pill[2]); this.pill.quaternion.copy(camera.quaternion); this.pill.scale.setScalar(place.pillSize * (1 + .012 * (this.press ?? 0) * -1)); this.pill.updateMatrixWorld();
    this.show(this.pill.material, "pill-", s.pill); this.pill.material.uniforms.seen.value = s.seen * (1 - smooth(part(k, .25, .7)));

    // The star
    const star = this.star.material.uniforms, A = this.spot(s.star.from, s.pill[0]), B = this.spot(s.star.to, s.pill[1]), w = s.star.way, far_ = A.distanceTo(B), C = A.clone().lerp(B, .5).add(new THREE.Vector3(0, .22 * far_ + .1, .30 * far_));
    const spot = A.multiplyScalar((1 - w) * (1 - w)).add(C.multiplyScalar(2 * w * (1 - w))).add(B.clone().multiplyScalar(w * w)), flying = Math.sin(Math.PI * w);
    this.star.position.copy(spot); this.star.quaternion.copy(camera.quaternion); this.star.scale.setScalar(1.55 + .55 * flying + .5 * s.star.flash - .62 * s.star.busy);
    star.light.value.copy(light); star.energy.value = .28 + .4 * flying + .65 * s.star.flash; star.turn.value = w * .5; star.time.value = still ? 1 : now; star.seen.value = s.star.seen * (1 - .42 * s.star.busy) * (1 - smooth(part(k, .25, .7)));
    for (const p of Object.values(this.panes)) { p.face.uniforms.star.value.copy(spot); p.face.uniforms.glow.value = s.star.seen * (1 - .35 * s.star.busy); }
    if (!still && s.star.seen > .3 && frozen === null) { const moved = spot.distanceTo(this.last); for (let i = 0; i < Math.min(5, moved * 26); i++) this.sparks.add(spot.clone().lerp(this.last, Math.random()), this.clock, .5 + flying * .5); if (s.star.flash > .75 && step) for (let i = 0; i < 3; i++) this.sparks.add(spot, this.clock, 1.7); }
    const inPill = (1 - s.star.seen) * s.seen * (1 - k); this.shine.position.copy(spot).add(new THREE.Vector3(0, 0, .25)); this.shine.color.copy(light); this.shine.intensity = star.seen.value * (2.2 + 5 * s.star.flash) + inPill * 1.5;
    this.last.copy(spot); this.sparks.points.material.uniforms.time.value = this.clock; this.sparks.points.material.uniforms.light.value.copy(light);

    if (s.lid < 1 || this.shade > 0 || frozen !== null) { this.renderer.shadowMap.needsUpdate = true; this.shade--; }
    const { renderer } = this, faces = Object.values(this.panes).map(p => p.face.uniforms.plain); for (const one of faces) one.value = 1;
    this.desk.reflect(renderer, scene, camera, [this.desk.mesh, this.sparks.points, this.pill]); for (const one of faces) one.value = 0;
    // The room without the apps: what their glass blurs.
    const over = [...this.glassy, this.pill, this.star, this.sparks.points]; for (const one of over) one.visible = false;
    renderer.setRenderTarget(this.behind); renderer.clear(); renderer.render(scene, camera); renderer.setRenderTarget(null); for (const one of over) one.visible = true;
    this.renderer.render(scene, camera);
  }

  show(material, kind, [a, b, mixed]) { const u = material.uniforms, A = this.pictures[kind + a], B = this.pictures[kind + b]; u.a.value = A ?? B; u.b.value = B ?? A; u.mixed.value = mixed; }

  /// Puts a real button exactly over one on the pill.
  cover(button, [x, y, w, h]) {
    const a = this.pill.localToWorld(new THREE.Vector3((x - w / 2 - .5) * 2.6, (.5 - y + h / 2) * 1.15, 0)).project(this.camera), b = this.pill.localToWorld(new THREE.Vector3((x + w / 2 - .5) * 2.6, (.5 - y - h / 2) * 1.15, 0)).project(this.camera);
    const X = (a.x + 1) / 2 * this.w, Y = (1 - a.y) / 2 * this.h; button.style.transform = `translate(${X}px,${Y}px)`; button.style.width = (b.x - a.x) / 2 * this.w + "px"; button.style.height = (a.y - b.y) / 2 * this.h + "px";
  }
  /// Puts a button to the right of the pill, or under it where there is no room.
  beside(button, x) {
    const a = this.pill.localToWorld(new THREE.Vector3((x - .5) * 2.6, -.25 * 1.15, 0)).project(this.camera), X = (a.x + 1) / 2 * this.w, Y = (1 - a.y) / 2 * this.h, w = button.offsetWidth, h = button.offsetHeight;
    button.style.transform = X + w < this.w - 12 ? `translate(${X}px,${Y - h / 2}px)` : `translate(${(this.w - w) / 2}px,${Y - h - 34}px)`;
  }
}
/// Where the star sits in each picture of the pill, and its two buttons.
const pillStar = { hear: [.286, .745], hear1: [.40, .745], hear2: [.355, .745], ask: [.176, .668], done: [.284, .75], no: [.386, .745] }, send = [.779, .667, .142, .125], no = [.669, .667, .056, .125];

async function pictures(names, renderer) {
  const load = new THREE.TextureLoader(), all = {};
  await Promise.all(names.map(async name => { const t = await load.loadAsync(`assets/${name}.webp`); if (/screen|pill|phone/.test(name)) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; all[name] = t; }));
  return all;
}

async function start() {
  const first = ["wood", "plaster", "screen-0", "pill-hear1", "pill-hear2", "pill-hear", "phone-rest"], rest = [...[1, 2, 3, 4, 5, 6, 7, 8, 9, "ask", "done"].flatMap(i => [`screen-${i}`, `pill-${i}`]), "pill-no"];
  const all = await pictures(frozen === null && !calm.matches ? first : [...first, ...rest]);
  const room = window.room = new Room(all);
  const later = frozen === null && !calm.matches ? pictures(rest).then(async more => { for (const [name, t] of Object.entries(more)) { room.renderer.initTexture(t); all[name] = t; await new Promise(requestAnimationFrame); } }) : Promise.resolve();
  let ready = false; later.then(() => ready = true);

  let answer = ask.has("yes") ? { yes: true, at: story.asks + 1.2 } : ask.has("no") ? { yes: false, at: story.asks + 1.2 } : null, t = frozen ?? 0, was = 0, asked = 0;
  const buttons = $(".answers"), yes = $(".answers .yes"), nope = $(".answers .no"), again = $(".again"), said = $(".said");
  const reply = value => { if (answer || t < story.asks) return; answer = { yes: value, at: t }; said.textContent = value ? "Sent to Maya. All 9 steps are done." : "Nothing was sent."; };
  yes.onclick = () => reply(true); nope.onclick = () => reply(false);
  again.onclick = () => { answer = null; t = story.heard - .9; said.textContent = ""; };
  const read = () => { if (ask.has("k")) { room.goal = +ask.get("k"); return; } if (calm.matches) { room.goal = 0; return; } const more = document.querySelector(".first").offsetHeight - innerHeight; room.goal = more > 0 ? clamp(scrollY / more) : 0; };
  addEventListener("scroll", read, { passive: true }); read();
  addEventListener("resize", () => { room.resize(); read(); room.dirty = true; });
  if (matchMedia("(hover: hover) and (pointer: fine)").matches && !calm.matches) {
    addEventListener("pointermove", e => room.wish.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight * 2 - 1)), { passive: true }); document.addEventListener("pointerleave", () => room.wish.set(0, 0));
    if (frozen === null) { const lenis = new Lenis({ lerp: .11, anchors: true }); const go = ms => { lenis.raf(ms); requestAnimationFrame(go); }; requestAnimationFrame(go); }
  }
  if (ask.has("bare")) document.documentElement.classList.add("bare"); if (ask.has("x")) room.wish.set(+ask.get("x"), +(ask.get("y") ?? 0));

  const finish = calm.matches || frozen !== null; if (calm.matches && frozen === null) t = story.asks + 1.5;
  let slow = 0, seen = true, faded = 0, lit = false, drawn = -1, still = 0; const leaves = document.querySelectorAll(".words, .note"); new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(stage);
  const frame = ms => {
    requestAnimationFrame(frame); if (!seen || document.hidden) { was = ms; return; }
    const step = Math.min(.05, (ms - was) / 1000 || .016); was = ms;
    if (!finish) {
      // It never goes past the question by itself, nor past what has not arrived yet.
      const next = t + step; t = !ready && next > story.heard - .1 ? t : !answer && next > story.asks + .75 ? story.asks + .75 : next;
      asked = !answer && t >= story.asks + .74 ? asked + step : 0; if (asked > story.patience) { reply(false); said.textContent = "No answer, so nothing was sent."; }
      // A machine that can't keep up gets fewer points instead of fewer pictures.
      if (ms > 4000) { slow = slow * .97 + (step > .024 ? .03 : 0); if (slow > .6 && (room.most ?? 1.75) > .9) { room.most = Math.max(.9, Math.min(devicePixelRatio, room.most ?? 1.75) * .8); slow = 0; room.resize(); } }
    } else if (calm.matches && answer) t = answer.at + 4;
    // When nothing moves, nothing is drawn: the last sparks go out first.
    const moves = t !== drawn || room.dirty || Math.abs(room.wish.x - room.lean.x) + Math.abs(room.wish.y - room.lean.y) > .002 || Math.abs((room.goal ?? 0) - room.scroll) > .0004; still = moves ? 0 : still + step; drawn = t; room.dirty = false;
    if (still > 2.2) return;
    const s = story.at(t, answer); room.draw(t, step, s);
    const gone = smooth(part(room.scroll, .04, .34)); if (gone !== faded) { faded = gone; for (const one of leaves) { one.style.opacity = 1 - gone; one.style.transform = `translateY(${-gone * 46}px)`; one.style.visibility = gone === 1 ? "hidden" : ""; } }
    const open = !!s.asking && t >= story.asks + .3 && room.scroll < .2; buttons.hidden = !open; if (open) { room.cover(yes, send); room.cover(nope, no); }
    again.hidden = !s.finished || room.scroll > .2; if (!again.hidden) room.beside(again, answer?.yes ? .765 : .662);
    if (!lit) { lit = true; performance.mark("lit"); document.documentElement.classList.add("lit"); } if (frozen !== null) document.documentElement.classList.add("frozen");
  };
  requestAnimationFrame(frame);
}

start().catch(error => { console.warn("The room could not be drawn:", error); document.documentElement.classList.add("flat"); });
