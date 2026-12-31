// A 14-inch MacBook Pro in silver, from its published size (312.6 by 221.2 by 15.5 mm) and from photos: the notch, the keys and their signs, the speakers, the scoop in front.
import * as THREE from "three";
import { mm, outline, loft, face, moved, merge, round, plate } from "./shape.js";
import * as glass from "./glass.js";

const wide = 312.6, deep = 221.2, corner = 12.5, base = 11.2, feet = 1.3;
export const display = { w: 302.4, h: 196.4 };
const well = { w: 277.4, h: 114.2, back: 20.5 }, pad = { w: 130, h: 80.5, front: 3.4 };
const wellY = deep / 2 - well.back - well.h / 2, padY = -deep / 2 + pad.front + pad.h / 2;

const mesh = (g, m, casts = false, takes = true) => { g.scale(mm, mm, mm); const one = new THREE.Mesh(g, m); one.castShadow = casts; one.receiveShadow = takes; return one; };

/// Fine grain, as on blasted aluminium.
export function grain(size = 256, from = 150, to = 215) {
  const c = document.createElement("canvas"); c.width = c.height = size; const x = c.getContext("2d"), d = x.createImageData(size, size); let seed = 7; const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = from + (to - from) * (next() + next()) / 2; d.data[i + 3] = 255; } x.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

// The keyboard, in units of 19.05 mm: six rows of 14.5 units each.
const unit = 19.05, rowHigh = 18.95, gap = 2.6;
const rows = [
  ["esc*1.5", "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12", "touch"],
  ["~|`", "!|1", "@|2", "#|3", "$|4", "%|5", "^|6", "&|7", "*|8", "(|9", ")|0", "_|-", "+|=", "delete*1.5"],
  ["tab*1.5", ..."QWERTYUIOP", "{|[", "}|]", "||\\"],
  ["caps lock*1.75", ..."ASDFGHJKL", ":|;", "\"|'", "return*1.75"],
  ["shift*2.25", ..."ZXCVBNM", "<|,", ">|.", "?|/", "shift*2.25"],
  ["fn", "control", "option", "command*1.25", "space*5", "command*1.25", "option", "left", "updown", "right"],
];

function keyboard() {
  const tops = [], bodies = []; const top = well.h / 2 - (well.h - (rowHigh * 6 - gap)) / 2, left = -(unit * 14.5 - gap) / 2;
  const put = (x, y, w, h) => { const k = plate(w, h, 1.7, 1.25, .28, { corner: 4 }); k.translate(x, y, 0); bodies.push(k); };
  rows.forEach((row, r) => {
    let x = left; const y = top - r * rowHigh, high = rowHigh - gap;
    for (const one of row) {
      const [name, much = "1"] = one.length > 1 && /\*[\d.]+$/.test(one) ? one.split(/\*(?=[\d.]+$)/) : [one], w = unit * +much - gap, cx = x + w / 2;
      if (name === "updown") { const h = (high - .9) / 2; put(cx, y - h / 2, w, h); put(cx, y - high + h / 2, w, h); tops.push(["up", cx, y - h / 2, w, h], ["down", cx, y - high + h / 2, w, h]); }
      else if (name === "left" || name === "right") { const h = (high - .9) / 2; put(cx, y - high + h / 2, w, h); tops.push([name, cx, y - high + h / 2, w, h]); }
      else { put(cx, y - high / 2, w, high); tops.push([name, cx, y - high / 2, w, high, x < 0 ? "left" : "right"]); }
      x += unit * +much;
    }
  });
  return { tops, body: merge(bodies) };
}

/// What is printed on the keys. The light shines through it.
function signs(tops) {
  const c = document.createElement("canvas"), k = 4096 / well.w; c.width = 4096; c.height = Math.round(well.h * k); const x = c.getContext("2d");
  x.scale(k, k); x.translate(well.w / 2, well.h / 2); x.fillStyle = x.strokeStyle = "#fff"; x.lineCap = x.lineJoin = "round"; x.textBaseline = "middle";
  const font = (s, w = 400) => x.font = `${w} ${s}px "SF Pro Text", -apple-system, "Helvetica Neue", Inter, sans-serif`, say = (t, a, b, s, w, align = "center") => { font(s, w); x.textAlign = align; x.fillText(t, a, b); };
  const path = (d, a, b, s = 1, fill = false, wide = .32) => { x.save(); x.translate(a, b); x.scale(s, s); x.lineWidth = wide / s; const p = new Path2D(d); fill ? x.fill(p) : x.stroke(p); x.restore(); };
  const sun = (a, b, r, rays) => { x.lineWidth = .32; x.beginPath(); x.arc(a, b, r, 0, 7); x.stroke(); for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4; x.beginPath(); x.moveTo(a + Math.cos(t) * (r + .55), b + Math.sin(t) * (r + .55)); x.lineTo(a + Math.cos(t) * (r + .55 + rays), b + Math.sin(t) * (r + .55 + rays)); x.stroke(); } };
  const horn = (a, b, waves) => { path("M-2 -.7H-1L.3 -1.8V1.8L-1 .7H-2Z", a - .6, b, 1, true); for (let i = 0; i < waves; i++) { x.lineWidth = .32; x.beginPath(); x.arc(a - .2, b, 1.2 + i * .85, -.75, .75); x.stroke(); } };
  const tools = {
    F1: (a, b) => sun(a, b, .75, .28), F2: (a, b) => sun(a, b, 1, .6),
    F3: (a, b) => { x.lineWidth = .3; for (const [u, v, w, h] of [[-2.2, -1.4, 1.7, 1.2], [-.1, -1.4, 2.3, 1.2], [-2.2, .3, 2.3, 1.2], [.5, .3, 1.7, 1.2]]) x.strokeRect(a + u, b + v, w, h); },
    F4: (a, b) => { x.lineWidth = .36; x.beginPath(); x.arc(a - .3, b - .3, 1.25, 0, 7); x.moveTo(a + .65, b + .65); x.lineTo(a + 1.7, b + 1.7); x.stroke(); },
    F5: (a, b) => { path("M-.7 -1.1A.7 .7 0 0 1 .7 -1.1V.1A.7 .7 0 0 1 -.7 .1Z", a, b - .5, 1); path("M-1.4 0A1.4 1.4 0 0 0 1.4 0M0 1.4V2.1", a, b - .4, 1); },
    F6: (a, b) => path("M1.5 .9A1.9 1.9 0 1 1 -.6 -1.8A1.6 1.6 0 0 0 1.5 .9Z", a, b, 1),
    F7: (a, b) => path("M-.1 -1.1V1.1L-2 0ZM1.9 -1.1V1.1L0 0Z", a, b, 1, true), F8: (a, b) => path("M-2 -1.1V1.1L-.1 0ZM.6 -1.1H1.1V1.1H.6ZM1.6 -1.1H2.1V1.1H1.6Z", a, b, 1, true), F9: (a, b) => path("M.1 -1.1V1.1L2 0ZM-1.9 -1.1V1.1L0 0Z", a, b, 1, true),
    F10: (a, b) => horn(a + .5, b, 0), F11: (a, b) => horn(a, b, 1), F12: (a, b) => horn(a, b, 2),
  };
  const low = { tab: 1, "caps lock": 1, shift: 1, delete: 1, return: 1, esc: 1 };
  for (const [name, cx, cy, w, h, side] of tops) {
    const a = cx, b = -cy;
    if (tools[name]) { tools[name](a, b - 1.4); say(name, a, b + 4.6, 2.1); }
    else if (name === "touch" || name === "space") continue;
    else if (low[name]) { const right = side === "right" && name !== "esc"; say(name, right ? a + w / 2 - 1.9 : a - w / 2 + 1.9, b + h / 2 - 3, 2.75, 400, right ? "right" : "left"); if (name === "caps lock") { x.beginPath(); x.arc(a - w / 2 + 2.6, b - h / 2 + 2.8, .5, 0, 7); x.globalAlpha = .3; x.fill(); x.globalAlpha = 1; } }
    else if (name === "fn") { say("fn", a + w / 2 - 1.8, b - h / 2 + 3.2, 2.75, 400, "right"); x.lineWidth = .3; const u = a - w / 2 + 3.4, v = b + h / 2 - 3.4; x.beginPath(); x.arc(u, v, 1.6, 0, 7); x.moveTo(u - 1.6, v); x.lineTo(u + 1.6, v); x.ellipse(u, v, .7, 1.6, 0, 0, 7); x.stroke(); }
    else if (["control", "option", "command"].includes(name)) { const right = a > 0; say({ control: "⌃", option: "⌥", command: "⌘" }[name], right ? a - w / 2 + 1.8 : a + w / 2 - 1.8, b - h / 2 + 3.5, 3.5, 400, right ? "left" : "right"); say(name, right ? a - w / 2 + 1.8 : a + w / 2 - 1.8, b + h / 2 - 2.9, 2.5, 400, right ? "left" : "right"); }
    else if (["left", "right", "up", "down"].includes(name)) { x.save(); x.translate(a, b); x.rotate({ right: 0, down: Math.PI / 2, left: Math.PI, up: -Math.PI / 2 }[name]); x.beginPath(); x.moveTo(-.75, -1); x.lineTo(.95, 0); x.lineTo(-.75, 1); x.closePath(); x.fill(); x.restore(); }
    else if (name.includes("|") && name.length === 3) { const [up, down] = [name[0], name[2]]; say(up, a, b - 3.1, 3.7); say(down, a, b + 3.1, 3.9); }
    else say(name, a, b + .1, 4.9);
  }
  const t = new THREE.CanvasTexture(c); t.anisotropy = 16; t.colorSpace = THREE.SRGBColorSpace; return t;
}

function holes() {
  const c = document.createElement("canvas"); c.width = 128; c.height = 1408; const x = c.getContext("2d"); x.fillStyle = "#000"; x.fillRect(0, 0, 128, 1408); x.fillStyle = "#fff";
  for (let r = 0; r < 88; r++) for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(8 + i * 14 + (r % 2) * 7, 8 + r * 16, 4.1, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.anisotropy = 16; return t;
}

export class MacBook {
  constructor(screen) {
    const fine = grain(), metal = new THREE.MeshPhysicalMaterial({ color: 0xc4c7cc, metalness: 1, roughness: .52, roughnessMap: fine, envMapIntensity: 1.15 }), black = new THREE.MeshStandardMaterial({ color: 0x050506, roughness: .72, metalness: .1, envMapIntensity: .4 }), pane = new THREE.MeshPhysicalMaterial({ color: 0x020203, roughness: .09, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: .8 });
    this.metal = metal;
    const g = this.group = new THREE.Group(), low = this.low = new THREE.Group(); low.rotation.x = -Math.PI / 2; low.position.y = feet * mm; g.add(low, glass.shade(wide * mm * .97, deep * mm * .95, .13, .34, .9));

    // The body. Where you open it, the front edge is scooped out.
    const scoop = 27.5, dent = (x, y, z) => { if (y > -deep / 2 + 6) return y; const side = THREE.MathUtils.smoothstep(scoop + 1.6 - Math.abs(x), 0, 3.2), rise = THREE.MathUtils.smoothstep(z, base * .42, base * .62); return y + 2.9 * side * rise; };
    const options = { corner: 16, edge: 1, front: 150, dent }, r = 4.6, side = [...round(r, 0, -1, 9).reverse(), [0, base * .40], [0, base * .5], [0, base * .6], [0, base * .75], [0, base - .55]];
    const lip = [[0, base - .55], [.12, base - .2], [.42, base]], edge = outline(wide - .84, deep - .84, corner - .42, options).map(([x, y]) => [x, dent(x, y, base)]);
    const wellHole = moved(outline(well.w, well.h, 3.2, { corner: 8 }), 0, wellY), padHole = moved(outline(pad.w + .5, pad.h + .5, 3.4, { corner: 8 }), 0, padY);
    low.add(mesh(merge([loft(wide, deep, corner, [side, lip], options), face(edge, base, [wellHole, padHole]), face(outline(wide - r * 2, deep - r * 2, corner - r, { corner: 16 }), 0, [], true)]), metal, true));
    // The keys lie in a well, as deep as they are high.
    const bed = mesh(merge([face(wellHole, base - 1.35), loft(well.w, well.h, 3.2, [[[0, base], [0, base - 1.35]]], { corner: 8 }).translate(0, wellY, 0)]), black); bed.material = black; low.add(bed);
    const { tops, body } = keyboard(); body.translate(0, wellY, base - 1.35); const keys = mesh(body, new THREE.MeshStandardMaterial({ color: 0x0a0a0b, roughness: .58, metalness: 0, envMapIntensity: .55 })); low.add(keys);
    const map = signs(tops); this.letters = new THREE.MeshBasicMaterial({ color: 0xffffff, map, alphaMap: map, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 });
    const print = mesh(new THREE.PlaneGeometry(well.w, well.h), this.letters, false, false); print.position.set(0, wellY * mm, (base - .07) * mm); low.add(print);
    this.under = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, toneMapped: false, depthWrite: false }); const between = mesh(new THREE.PlaneGeometry(well.w - 3, well.h - 3), this.under, false, false); between.position.set(0, wellY * mm, (base - 1.3) * mm); low.add(between);
    // Touch ID: a ring around a dark key.
    const [, tx, ty] = tops.find(t => t[0] === "touch"), ring = mesh(new THREE.RingGeometry(5.1, 5.5, 48), new THREE.MeshStandardMaterial({ color: 0x3a3a3e, metalness: .9, roughness: .3 }), false); ring.position.set(tx * mm, (wellY + ty) * mm, (base - .06) * mm); low.add(ring);
    // The trackpad, with a hair of shadow around it.
    const floor = mesh(face(padHole, base - .5), black); low.add(floor); const plateOf = mesh(plate(pad.w, pad.h, 3.2, .5, .1, { corner: 8 }), new THREE.MeshPhysicalMaterial({ color: 0xbcbfc5, metalness: 1, roughness: .56, envMapIntensity: 1.1 })); plateOf.position.set(0, padY * mm, (base - .53) * mm); low.add(plateOf);
    // A speaker on each side of the keys.
    const dots = new THREE.MeshStandardMaterial({ color: 0x101012, alphaMap: holes(), transparent: true, roughness: .9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    for (const s of [-1, 1]) { const one = mesh(new THREE.PlaneGeometry(9.4, 104), dots, false); one.position.set(s * (well.w / 2 + 9.1) * mm, wellY * mm, (base + .02) * mm); low.add(one); }
    for (const [x, y] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const foot = mesh(new THREE.CylinderGeometry(8, 7.4, feet + .4, 32).rotateX(Math.PI / 2), black, false); foot.position.set(x * (wide / 2 - 24) * mm, y * (deep / 2 - 22) * mm, -feet / 2 * mm); low.add(foot); }

    // The lid turns about the black bar at the back.
    const lid = this.lid = new THREE.Group(), high = 215.6, thick = 3.9, back = -deep / 2 * mm; this.top = (feet + base) * mm; lid.position.set(0, this.top, back - .6 * mm); g.add(lid);
    const bar = mesh(new THREE.CylinderGeometry(3.3, 3.3, 268, 24).rotateZ(Math.PI / 2), black, false); bar.position.set(0, (feet + base - 3) * mm, back + 1.2 * mm); g.add(bar);
    const shell = merge([loft(wide, high, corner, [[...round(2.6, -thick, -1, 7).reverse(), [0, -.5]], [[0, -.5], [.15, -.12], [.5, 0]]], { corner: 16 }), face(outline(wide - 5.2, high - 5.2, corner - 2.6, { corner: 16 }), -thick, [], true), face(outline(wide - 1, high - 1, corner - .5, { corner: 16 }), 0, [outline(wide - 2.6, high - 2.6, corner - 1.3, { corner: 16 })])]); shell.translate(0, high / 2, 0); lid.add(mesh(shell, metal, true, false));
    const front = merge([face(outline(wide - 2.6, high - 2.6, corner - 1.3, { corner: 16 }), -.12)]); front.translate(0, high / 2, 0); lid.add(mesh(front, pane, true, false));
    this.face = mesh(new THREE.PlaneGeometry(display.w, display.h), screen, false, false); this.face.position.set(0, (high - 5.2 - display.h / 2) * mm, -.02 * mm); lid.add(this.face);
    // On the lid, where the maker's mark would be, sits Friday's star. It is polished, and a light behind it glows.
    const star = new THREE.Shape(), long = 23, thin = 2; star.moveTo(0, long); star.quadraticCurveTo(thin, thin, long, 0); star.quadraticCurveTo(thin, -thin, 0, -long); star.quadraticCurveTo(-thin, -thin, -long, 0); star.quadraticCurveTo(-thin, thin, 0, long);
    this.badge = new THREE.MeshPhysicalMaterial({ color: 0xe8edf5, metalness: 1, roughness: .16, envMapIntensity: 1.6, emissive: 0x9cc6ff, emissiveIntensity: 0, side: THREE.DoubleSide }); const mark = mesh(new THREE.ShapeGeometry(star, 24), this.badge, false); mark.position.set(0, high * .5 * mm, -(thick + .10) * mm); mark.rotation.y = Math.PI; lid.add(mark);
    const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"), shine = x.createRadialGradient(64, 64, 0, 64, 64, 64); for (const [t, a] of [[0, 1], [.16, .52], [.38, .17], [.7, .035], [1, 0]]) shine.addColorStop(t, `rgb(255 255 255 / ${a})`); x.fillStyle = shine; x.fillRect(0, 0, 128, 128);
    this.aura = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide }); const aura = mesh(new THREE.PlaneGeometry(150, 150), this.aura, false); aura.position.set(0, high * .5 * mm, -(thick + .05) * mm); lid.add(aura);
    this.open(1);
  }
  /// 0 is shut, 1 is open.
  open(much) {
    // Shut, the lid lies flat on the body and covers all of it; the hinge takes it down and back as it opens.
    const up = Math.min(1, much / .12), { lid } = this; lid.rotation.x = Math.PI / 2 - 1.8158 * much; lid.position.y = this.top + (.45 - 1.55 * up) * mm; lid.scale.y = 1 + .0252 * (1 - Math.min(1, much / .5));
  }
  /// The four corners of the display, from the upper left, with the clock.
  corners() { const w = display.w * mm / 2, h = display.h * mm / 2; return [[-w, h], [w, h], [w, -h], [-w, -h]].map(([x, y]) => this.face.localToWorld(new THREE.Vector3(x, y, .001))); }
}
