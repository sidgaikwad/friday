// The dining table, in another room: a lamp above it, breakfast half eaten, and the iPhone lying between the things for the journey. We look at it from above. Everything is made here, from numbers.
import * as THREE from "three";
import { slab, boarding } from "./things.js";
import { moonWindow } from "./glass.js";
import { starPath } from "./sky.js";
import { own, boards } from "./wood.js";
const lerp = (a, b, t) => a + (b - a) * t, soft = t => t * t * (3 - 2 * t);
const oak = (color, name, wide = 1.62, along, more) => own(new THREE.MeshPhysicalMaterial({ color, roughness: .50, clearcoat: .22, clearcoatRoughness: .42, envMapIntensity: .5 }), boards(wide, along, more), name);
const stone = (color, name) => own(new THREE.MeshPhysicalMaterial({ color, roughness: .38, clearcoat: .55, clearcoatRoughness: .22, envMapIntensity: .8 }), `float px = length(fwidth(at_)); vec2 q = at_.xz * 26. + at_.y * 17.; float s_ = step(.955, h_(floor(q))) * smoothstep(.34, .22, length(fract(q) - .5)); diffuseColor.rgb *= 1. - .5 * s_ * (1. - smoothstep(.01, .03, px)) - .10 * (m_(at_.xz * 2.4) - .5); rough_ = 1. + .5 * (m_(at_.xz * 5.) - .5);`, name);
const put = (parent, geometry, material, [x, y, z] = [0, 0, 0], [a, b, c] = [0, 0, 0], casts = true) => { const m = new THREE.Mesh(geometry, material); m.position.set(x, y, z); m.rotation.set(a, b, c); m.castShadow = casts; m.receiveShadow = true; parent.add(m); return m; };
const turned = (points, n = 96) => new THREE.LatheGeometry(new THREE.SplineCurve(points.map(p => new THREE.Vector2(...p))).getPoints(points.length * 7), n), sharp = (points, n = 96) => new THREE.LatheGeometry(points.map(p => new THREE.Vector2(...p)), n);
const print = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

function cup() {
  const g = new THREE.Group(), clay = stone(0xd9d3c8, "clay"); put(g, turned([[0, .035], [.42, .035], [.62, .055], [.80, .115], [.835, .135], [.815, .15], [.60, .09], [.40, .07], [0, .07]]), clay);
  put(g, turned([[0, .08], [.24, .08], [.27, .10], [.36, .24], [.425, .46], [.44, .66], [.432, .685], [.418, .67], [.40, .50], [.33, .27], [.2, .15], [0, .14]]), clay);
  const handle = new THREE.TorusGeometry(.155, .042, 16, 40, Math.PI * 1.16); put(g, handle, clay, [.43, .43, 0], [0, 0, -Math.PI * .58]);
  // Coffee, with a leaf of milk on it.
  const milk = print(512, 512, (x, w) => { const base = x.createRadialGradient(256, 256, 40, 256, 256, 256); base.addColorStop(0, "#a5672f"); base.addColorStop(.72, "#8a4d1e"); base.addColorStop(.93, "#6b3812"); base.addColorStop(1, "#3c1d09"); x.fillStyle = base; x.fillRect(0, 0, w, w); x.filter = "blur(3px)"; x.strokeStyle = "#f0dcbd"; x.lineCap = "round"; for (let i = 0; i < 6; i++) { const y = 372 - i * 42, r = 150 - i * 21; x.lineWidth = 19 - i * 1.4; x.beginPath(); x.moveTo(256 - r, y - 34 + i * 3); x.quadraticCurveTo(256 - r * .55, y + 44 - i * 4, 256, y); x.quadraticCurveTo(256 + r * .55, y + 44 - i * 4, 256 + r, y - 34 + i * 3); x.stroke(); } x.fillStyle = "#f3e2c6"; x.beginPath(); x.moveTo(256, 150); x.bezierCurveTo(206, 96, 186, 146, 256, 196); x.bezierCurveTo(326, 146, 306, 96, 256, 150); x.fill(); x.strokeStyle = "#8a4d1e"; x.lineWidth = 7; x.beginPath(); x.moveTo(256, 120); x.lineTo(256, 410); x.stroke(); x.filter = "none"; });
  put(g, new THREE.CircleGeometry(.408, 64), new THREE.MeshPhysicalMaterial({ map: milk, roughness: .26, clearcoat: .5, clearcoatRoughness: .12, envMapIntensity: .7 }), [0, .59, 0], [-Math.PI / 2, 0, .5], false);
  const steel = new THREE.MeshPhysicalMaterial({ color: 0xc9ccd1, metalness: 1, roughness: .2, envMapIntensity: 1.2 }), spoon = new THREE.Group(), bowl = new THREE.SphereGeometry(.12, 32, 16, 0, 7, Math.PI * .5, Math.PI * .5); bowl.scale(1.5, .42, 1); const s = put(spoon, bowl, steel, [-.42, .06, 0]); s.material.side = THREE.DoubleSide; const stem = new THREE.CapsuleGeometry(.022, .78, 6, 16); stem.rotateZ(Math.PI / 2); stem.scale(1, .6, 1.2); put(spoon, stem, steel, [.14, .062, 0]); spoon.position.set(.08, .085, -.56); spoon.rotation.y = -.16; g.add(spoon); return g;
}
/// A croissant: a rolled piece of dough, bent, with a step for every turn of the roll.
function croissant() {
  const rings = 150, round = 44, at = [], colour = [], index = [], hash = x => (Math.sin(x * 127.1) * 43758.5453 % 1 + 1) % 1, wave = (x, y) => Math.sin(x * 31 + y * 7) * .4 + Math.sin(x * 83 - y * 13) * .3 + Math.sin(x * 19 + y * 23) * .3;
  for (let i = 0; i <= rings; i++) { const u = i / rings * 2 - 1, a = u * 1.72, roll = Math.abs(u) * 3.9 + .5, step = roll % 1, r = (.285 * Math.pow(Math.max(0, 1 - Math.abs(u) ** 2.1), .62) + .024) * (1.10 - .17 * step), cx = Math.sin(a) * .66, cz = -Math.cos(a) * .66 + .34;
    for (let j = 0; j <= round; j++) { const b = j / round * Math.PI * 2, bump = 1 + .022 * wave(u * 1.6, b), rr = r * bump, y = Math.max(-.20, Math.sin(b) * rr * .92), out = Math.cos(b) * rr; at.push(cx + Math.sin(a) * out, y + .2, cz - Math.cos(a) * out); const top = Math.max(0, Math.sin(b)), edge = Math.exp(-(1 - step) * 7) + .6 * Math.exp(-step * 9), k = .30 + .55 * top + .35 * edge * top + .10 * (hash(i * 7 + j) - .5) + .12 * wave(u * 3, b * 2); colour.push(lerp(.70, .27, k), lerp(.40, .082, k), lerp(.15, .016, k)); } }
  for (let i = 0; i < rings; i++) for (let j = 0; j < round; j++) { const a = i * (round + 1) + j, b = a + round + 1; index.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(at, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(colour, 3)); g.setIndex(index); g.computeVertexNormals(); return new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .46, clearcoat: .35, clearcoatRoughness: .4, side: THREE.DoubleSide, envMapIntensity: .7 }));
}
function plate() {
  const g = new THREE.Group(), clay = stone(0xc4cbcc, "clay2"); put(g, turned([[0, .03], [.80, .03], [.94, .05], [1.30, .16], [1.46, .20], [1.475, .215], [1.455, .228], [1.28, .19], [.98, .085], [.85, .07], [0, .068]], 128), clay);
  const c = croissant(); c.position.set(.10, .07, -.02); c.rotation.y = .5; c.castShadow = c.receiveShadow = true; g.add(c); const crumb = new THREE.IcosahedronGeometry(.016, 0), brown = new THREE.MeshStandardMaterial({ color: 0xb3743a, roughness: .9 }); let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 46; i++) { const a = r() * 6.3, d = .3 + r() * .75, one = put(g, crumb, brown, [Math.cos(a) * d + .1, .075, Math.sin(a) * d], [r() * 3, r() * 3, 0]); one.scale.set(.5 + r() * 1.4, .35 + r() * .5, .5 + r() * 1.2); } return g;
}
/// Linen, folded twice.
function linen() {
  const g = new THREE.Group(), weave = own(new THREE.MeshStandardMaterial({ color: 0x8b94a0, roughness: .96, side: THREE.DoubleSide, envMapIntensity: .35 }), `float px = length(fwidth(at_.xy)); vec2 q = at_.xy * 88.; float w_ = (sin(q.x * 3.14159) * sin(q.y * 3.14159)) * .5 + .5; diffuseColor.rgb *= .88 + .10 * m_(at_.xy * vec2(3., 40.)) + .10 * m_(at_.xy * vec2(40., 3.)) + (w_ - .5) * .34 * (1. - smoothstep(.005, .016, px)); float hem = min(min(at_.x + 1.25, 1.25 - at_.x), min(at_.y + .92, .92 - at_.y)); diffuseColor.rgb *= 1. - .16 * smoothstep(.012, .0, abs(hem - .085));`, "linen");
  for (const [w, h, y, dx, dz, k] of [[2.5, 1.84, .014, 0, 0, 1], [2.46, 1.80, .034, .02, -.03, 2]]) { const p = new THREE.PlaneGeometry(w, h, 90, 70), a = p.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getY(i), edge = Math.min(w / 2 - Math.abs(x), h / 2 - Math.abs(z)); a.setZ(i, .010 * Math.sin(x * 2.1 + k) * Math.sin(z * 2.7 + k * 2) + .006 * Math.sin(x * 6 + z * 4 + k) - (edge < .03 ? .012 : 0)); } p.computeVertexNormals(); put(g, p, weave, [dx, y, dz], [-Math.PI / 2, 0, 0]); } return g;
}
function passport() {
  const g = new THREE.Group(), cover = print(560, 800, (x, w, h) => { x.fillStyle = "#0a1d4e"; x.fillRect(0, 0, w, h); let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 16000; i++) { x.fillStyle = `rgb(${r() > .5 ? "255 255 255" : "0 0 0"} / ${r() * .05})`; x.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2); } x.fillStyle = x.strokeStyle = "#cda65a"; x.textAlign = "center"; x.font = "600 50px Georgia, serif"; x.letterSpacing = "7px"; x.fillText("PASSPORT", w / 2 + 3, 690); x.save(); x.translate(w / 2 - 102, 250); x.scale(6, 6); x.fill(new Path2D(starPath)); x.restore(); x.lineWidth = 5; x.beginPath(); x.arc(w / 2, 352, 146, 0, 7); x.stroke(); x.lineWidth = 2; x.beginPath(); x.arc(w / 2, 352, 158, 0, 7); x.stroke(); }), skin = new THREE.MeshPhysicalMaterial({ color: 0x081640, roughness: .62, clearcoat: .15 }), paper = new THREE.MeshStandardMaterial({ color: 0xc9c2b2, roughness: .95 });
  const flat = [-Math.PI / 2, 0, 0]; put(g, slab(.965, 1.365, .012, .055, .004), skin, [0, .008, 0], flat); put(g, slab(.93, 1.33, .036, .05, .004), paper, [-.008, .030, 0], flat); put(g, slab(.965, 1.365, .012, .055, .004), skin, [0, .053, 0], flat); const top = put(g, new THREE.PlaneGeometry(.94, 1.34), new THREE.MeshPhysicalMaterial({ map: cover, roughness: .58, clearcoat: .2, clearcoatRoughness: .5, transparent: true }), [0, .0598, 0], flat, false); top.renderOrder = 1;
  const white = new THREE.MeshStandardMaterial({ color: 0xd8d5cc, roughness: .8 }), card = put(g, new THREE.BoxGeometry(2.05, .006, .91), [white, white, new THREE.MeshPhysicalMaterial({ map: boarding(), roughness: .7, color: 0xb9b6b0 }), white, white, white], [.42, .069, .34], [.004, .10, 0]); card.castShadow = true; return g;
}
function chair() {
  const g = new THREE.Group(), wood = oak(0x3c2718, "chair", 9), cloth = new THREE.MeshStandardMaterial({ color: 0x20262d, roughness: .97 }); put(g, slab(4.5, 4.3, .3, .9, .12), wood, [0, -3.3, 0], [-Math.PI / 2, 0, 0]); put(g, slab(4.2, 4.0, .34, .85, .16), cloth, [0, -3.06, 0], [-Math.PI / 2, 0, 0]);
  const back = new THREE.CylinderGeometry(3.4, 3.4, .85, 48, 1, true, -.68, 1.36), rim = new THREE.TorusGeometry(3.4, .16, 14, 60, 1.5); put(g, back, new THREE.MeshPhysicalMaterial({ color: 0x33200f, roughness: .5, side: THREE.DoubleSide, clearcoat: .2 }), [0, .35, -1.15]); rim.rotateX(Math.PI / 2); rim.rotateY(-Math.PI / 2 + .75); put(g, rim, wood, [0, .80, -1.15]); for (const x of [-1.95, 1.95]) put(g, new THREE.CylinderGeometry(.15, .17, 4.6, 16), wood, [x, -1.5, 1.68], [-.05, 0, 0]); return g;
}

export class Table {
  constructor(phone, env) {
    const s = this.scene = new THREE.Scene(); s.background = new THREE.Color(0x050406); s.environment = env; s.environmentIntensity = .34; this.camera = new THREE.PerspectiveCamera(20, 1, .5, 80); this.phone = phone; phone.group.position.set(0, 0, 0); phone.group.rotation.y = .055; s.add(phone.group);
    const wood = oak(0x4a2c17, "table", 1.62, "at_.xz", { pores: .08 }); put(s, sharp([[0, 0], [6.0, 0], [6.14, -.02], [6.22, -.09], [6.24, -.2], [6.2, -.32], [6.0, -.40], [0, -.42]], 160), wood); put(s, new THREE.CylinderGeometry(.75, .9, 8, 32), oak(0x2b1c12, "leg", 9), [0, -4.6, 0], [0, 0, 0], false);
    const floor = oak(0x1d1510, "floor", 2.1); const f = new THREE.PlaneGeometry(60, 60); f.rotateX(-Math.PI / 2); put(s, f, floor, [0, -8.2, 0], [0, 0, 0], false);
    for (const [a, r] of [[.42, 7.4], [2.25, 7.9], [3.65, 7.2], [5.35, 7.8]]) { const c = chair(); c.position.set(Math.sin(a) * r, 0, -Math.cos(a) * r); c.rotation.y = -a; s.add(c); }
    const add = (g, x, z, turn, y = 0) => { g.position.set(x, y, z); g.rotation.y = turn; s.add(g); return g; }; this.things = [add(linen(), -2.55, -1.75, .22), add(plate(), -2.35, -1.62, .3, .04), add(cup(), 1.62, -1.12, -.55), add(passport(), 1.42, .46, -.16)];
    const lamp = this.lamp = new THREE.SpotLight(0xffc27e, 0, 0, .44, 1, 1.5); lamp.position.set(-1.5, 8.8, -2.3); lamp.target.position.set(.1, 0, -.1); lamp.castShadow = true; lamp.shadow.mapSize.set(2048, 2048); lamp.shadow.camera.near = 3; lamp.shadow.camera.far = 22; lamp.shadow.radius = 11; lamp.shadow.blurSamples = 20; lamp.shadow.bias = -.0006; lamp.shadow.normalBias = .03;
    const moon = this.moon = new THREE.SpotLight(0xa9c2f5, 0, 0, .52, .3, 1.6); moon.position.set(9.5, 8.6, 5.2); moon.target.position.set(-.4, 0, -.2); moon.map = moonWindow(); this.sky = new THREE.HemisphereLight(0x7f8fb0, 0x3a2a1c, .14); this.small = new THREE.PointLight(0x9cc6ff, 0, 2.6, 1.8); this.small.position.set(0, .45, 0);
    this.shine = new THREE.PointLight(0x9cc6ff, 0, 5, 1.8); s.add(lamp, lamp.target, moon, moon.target, this.sky, this.small, this.shine);
  }
  /// `come`: 0 is high above the table, 1 is right over the phone.
  aim({ w, h, tall, come, lean, free, shift }, camera = this.camera) { if (tall) free = [free[0] + 62, free[1]]; // Above the iPhone there is room for the step that comes over.
   
    const k = soft(Math.min(1, Math.max(0, come))), ratio = w / h, tan = Math.tan(camera.fov * Math.PI / 360), open = h / Math.max(200, h - free[0] - free[1]);
    const view = lerp(tall ? 15.5 / Math.max(.75, ratio) : 13.5, Math.max((tall ? .99 : 2.5) / ratio, 1.70 * open), Math.pow(k, .72)), long = view / (2 * tan), rise = lerp(1.545, tall ? 1.30 : 1.16, k) + lean[1] * .035 * k, swing = lerp(-.62, 0, k) + lean[0] * .05 * k, x = lerp(-.2, tall ? 0 : .02, k);
    camera.position.set(x + long * Math.sin(swing) * Math.cos(rise), .1 + long * Math.sin(rise), .02 + long * Math.cos(swing) * Math.cos(rise)); camera.lookAt(x, .1, .02); camera.aspect = ratio; camera.setViewOffset(w, h, shift, (free[1] - free[0]) / 2 * k, w, h); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); return camera;
  }
  look(s) {
    const { phone } = this, { night, light, flip, lit, star } = s; this.aim(s); phone.turn(flip); this.lamp.intensity = 92; this.moon.intensity = 16; this.small.color.copy(light); this.small.intensity = .5 * lit * flip; phone.face.material.color.copy(light).multiplyScalar(.10 * lit);
    if (star) { this.shine.position.copy(star.at); this.shine.intensity = star.much * 4; this.shine.color.copy(star.light); } else this.shine.intensity = 0; this.scene.updateMatrixWorld();
  }
}
