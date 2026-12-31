// One evening, two places: the desk with the open MacBook and the iPhone on its stand, and the kitchen table on the other side of the wall. It only draws: what is on the screens, and the windows around them, are real pages laid into the rooms.
import * as THREE from "three";
import * as glass from "./glass.js";
import { Desk, wall, papers, stand } from "./things.js";
import { MacBook } from "./macbook.js";
import { IPhone, deep } from "./iphone.js";
import { mm } from "./shape.js";
import { Table } from "./table.js";
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = x => x * x * (3 - 2 * x), part = (x, a, b) => clamp((x - a) / (b - a)), lerp = (a, b, t) => a + (b - a) * t;
const slow = x => x * x * x * (x * (x * 6 - 15) + 10), fov = 20, tan = Math.tan(fov * Math.PI / 360), eye = () => new THREE.PerspectiveCamera(fov, 1, .5, 90);
/// The screen of the Mac, and the middle of the iPhone on the kitchen table: what the two cameras look at.
const screen = new THREE.Vector3(0, 1.28, -1.3), plate = new THREE.Vector3(0, .06, 0);

export class Stage {
  /// Without `canvas` it only works out where everything is, and draws nothing.
  constructor(canvas, box, pictures) {
    this.box = box; this.light = new THREE.Color(.55, .8, 1); this.shade = { desk: 2, table: 2 }; const lit = () => new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false }); this.mac = new MacBook(lit()); this.phone = new IPhone(lit()); this.stand = stand();
    const scene = this.scene = new THREE.Scene(); scene.background = this.dark = new THREE.Color(0x05070c); this.camera = eye(); this.still = { desk: eye(), table: eye() }; scene.add(this.mac.group, this.stand, this.phone.group); this.mac.open(1);
    this.home = new THREE.Object3D(); this.home.rotation.order = "YXZ"; this.lies = new THREE.Object3D(); this.lies.position.set(0, (deep / 2 + .4) * mm, 0); this.lies.rotation.set(-Math.PI / 2, 0, .055); scene.add(this.home);
    // The windows that float throw a shadow and are seen in the desk, but only the page itself shows them.
    this.veil = new THREE.MeshBasicMaterial({ color: 0x1b2029, colorWrite: false, depthWrite: false, side: THREE.DoubleSide }); this.veils = [];
    if (canvas) {
      const renderer = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" }); renderer.toneMapping = THREE.AgXToneMapping; renderer.toneMappingExposure = 1.3; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.VSMShadowMap; renderer.shadowMap.autoUpdate = false; renderer.autoClear = false;
      scene.environment = this.softboxes(renderer); scene.environmentIntensity = .62; this.desk = new Desk(); this.papers = papers(); scene.add(this.desk.mesh, wall(pictures.plaster), this.papers);
      const moon = this.moon = new THREE.SpotLight(0xb9cdf5, 430, 0, .46, .2, 1.7); moon.position.set(-6.2, 6.4, 7.4); moon.target.position.set(1.0, 1.25, -2.4); moon.map = glass.moonWindow(); moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048); moon.shadow.camera.near = 4; moon.shadow.camera.far = 20; moon.shadow.radius = 7; moon.shadow.blurSamples = 20; moon.shadow.bias = -.0002; moon.shadow.normalBias = .02;
      this.sky = new THREE.HemisphereLight(0x7f8fb0, 0x4a3524, .26);
      // The Mac's own light, on its keys and on the desk.
      this.glow = new THREE.SpotLight(0x9cc6ff, 0, 7, 1.15, 1, 1.6); this.glow.position.set(0, 1.35, -1.25); this.glow.target.position.set(0, -.1, .9); const lamp = new THREE.PointLight(0xffb27c, 8, 0, 1.7); lamp.position.set(6.4, 1.7, 1.6);
      // The star lights what it flies over.
      this.shine = new THREE.PointLight(0x9cc6ff, 0, 5, 1.8); scene.add(moon, moon.target, this.sky, this.glow, this.glow.target, lamp, this.shine);
      this.table = new Table(scene.environment); this.table.scene.background = this.dusk = new THREE.Color(0x050406);
      // While it is carried, the iPhone is drawn once more, alone, over both rooms. Every light shines on it there too.
      this.phone.group.traverse(o => o.layers.enable(1)); for (const s of [scene, this.table.scene]) s.traverse(o => { if (o.isLight) o.layers.enable(1); });
    } else this.table = { scene: new THREE.Scene(), things: [], bare: true };
    this.table.camera = eye(); this.table.scene.add(this.lies); this.at = {}; this.resize();
  }

  /// What shines on the glass and the metal: a dim room with three long lights.
  softboxes(renderer) {
    const s = new THREE.Scene(), box = (w, h, x, y, z, c, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.MeshBasicMaterial({ color: 0x0b0f18, side: THREE.BackSide }))); box(3, 9, -9, 4, 5, 0xbcd2ff, 9); box(12, 1.6, 1, 9, -3, 0xcfdcf5, 7); box(1.2, 8, 10, 3, 1, 0x9fb8e8, 4); box(9, 3, 0, 3, 11, 0x5d6d8c, .8); box(15, 6, 2, 6.5, -10, 0x8fa9d6, 1.15);
    const maker = new THREE.PMREMGenerator(renderer), map = maker.fromScene(s, .03).texture; maker.dispose(); return map;
  }
  resize() {
    const w = this.w = this.box.clientWidth, h = this.h = this.box.clientHeight; this.tall = w / h < 1.05; this.shade = { desk: 2, table: 2 }; this.settle(); if (!this.renderer) return;
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, this.most ?? 1.75)); this.renderer.setSize(w, h, false); const at = this.renderer.getDrawingBufferSize(new THREE.Vector2()); this.desk.target.setSize(Math.ceil(at.x / 3), Math.ceil(at.y / 3));
  }
  /// Where the things on the desk stand: closer together on a tall page.
  settle() {
    const t = this.tall, p = t ? [-2.16, .70, .28] : [-2.28, .62, .30], lean = .235; this.stand.position.set(p[0], 0, p[1]); this.stand.rotation.y = p[2]; this.home.rotation.set(-lean, p[2], 0); this.home.position.set(p[0], .985, p[1]);
    if (this.papers) { this.papers.position.set(t ? 1.55 : 2.62, 0, t ? 1.95 : 1.02); this.papers.rotation.y = t ? -.36 : -.40; } this.home.updateMatrixWorld(); this.lies.updateMatrixWorld();
  }
  /// Makes the other room ready to be drawn, without showing it.
  async ready() { const { renderer, table } = this; if (!renderer) return; this.aim({ split: 1, share: .42, lean: [0, 0], free: [76, 150] }); table.scene.updateMatrixWorld(); await renderer.compileAsync(table.scene, table.camera); const small = new THREE.WebGLRenderTarget(16, 16); renderer.shadowMap.needsUpdate = true; renderer.setRenderTarget(small); renderer.render(table.scene, table.camera); renderer.setRenderTarget(null); small.dispose(); this.shade = { desk: 2, table: 2 }; this.box.dispatchEvent(new Event("again")); }
  cast() { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.veil); m.castShadow = true; m.visible = false; this.scene.add(m); this.veils.push(m); return m; }

  /// How the page is shared between the two rooms. `split`: 0 is the desk alone, 1 is both. `share`: how much the kitchen takes. The kitchen is at the left; on a tall page it is above.
  plan({ split, share, free, words = 1 }) {
    const { w, h, tall } = this, [top, low, said = 0] = free, room = h - top - low, whole = tall ? h - low * .55 : w, E = whole * share, edge = E * split;
    if (!tall) { const left = lerp(w * .315 * words, E, split), wide = w - left, u = Math.min(wide * .52 / 3.44, room * .222); return { edge, E, desk: { x: left + wide * .50, y: top + room - u * 1.98 - 4, u, left, wide, top, room }, table: { x: edge - E * .5, y: top + room * .50, u: Math.min(room * .88 / 1.70, E * .60 / .79) } }; }
    const up = lerp(Math.min(Math.max(top + room * .34, said) * words, h - low - 236), edge + 8, split), high = h - low - up, u = Math.min(w * .94 / lerp(4.62, 3.9, split), high * .40 / 1.8); return { edge, E, desk: { x: w * lerp(.60, .54, split), y: up + high * .60, u, left: 0, wide: w, top: up, room: high }, table: { x: w * .5, y: edge - E * .5 + top * .36, u: Math.min((E - top - 14) / 1.62, w * .60 / .79) } };
  }
  /// Points the two cameras. `u`: how many points of the page one unit takes.
  aim(s, now = true) {
    const p = this.plan(s), { w, h } = this, lean = now ? s.lean : [0, 0], set = (c, to, { x, y, u }, swing, rise) => { const long = h / (2 * u * tan); c.position.set(to.x + long * Math.sin(swing) * Math.cos(rise), to.y + long * Math.sin(rise), to.z + long * Math.cos(swing) * Math.cos(rise)); c.lookAt(to); c.aspect = w / h; c.setViewOffset(w, h, w / 2 - x, h / 2 - y, w, h); c.updateProjectionMatrix(); c.updateMatrixWorld(); };
    set(now ? this.camera : this.still.desk, screen, p.desk, lean[0] * .062 - .035 * s.split, .185 + lean[1] * .018);
    if (s.split > 0 || !now) set(now ? this.table.camera : this.still.table, plate, { ...p.table, u: p.table.u * lerp(.80, 1, smooth(s.split)) }, lean[0] * .05 - .05, (this.tall ? 1.28 : 1.17) + lean[1] * .03);
    return p;
  }
  look(s) {
    const { mac, phone, light } = this, { split, carry, night } = s; this.split = split; this.carry = carry; const p = this.laid = this.aim(s); this.edge = p.edge; const flies = carry > 0 && carry < 1, room = carry < .5 ? "desk" : "table", scene = room === "desk" ? this.scene : this.table.scene;
    if (phone.group.parent !== scene) { scene.add(phone.group); this.shade.desk = this.shade.table = 2; } if (flies || carry !== this.carried) { this.shade[room] = 2; this.carried = carry; }
    this.hold(carry, room); this.room = room;
    mac.face.material.color.copy(light).multiplyScalar(.10); mac.badge.emissive.copy(light); mac.badge.emissiveIntensity = .5; mac.aura.color.copy(light); mac.aura.opacity = .1; phone.face.material.color.copy(light).multiplyScalar(.10);
    if (this.renderer) {
      this.moon.intensity = 130 + 300 * night; this.glow.color.copy(light); this.glow.intensity = 5; mac.letters.opacity = .86; mac.letters.color.setRGB(.93, .96, 1); mac.under.opacity = .05; mac.under.color.copy(light);
      const star = s.star, there = star && star.room === "table"; this.shine.intensity = 0; if (star && !there) { this.shine.position.copy(star.at); this.shine.intensity = star.much * 6; this.shine.color.copy(star.light); } if (split > 0) this.table.look({ ...s, light, star: there ? star : null, lies: smooth(part(carry, .80, 1)) });
    }
    this.scene.updateMatrixWorld(); if (split > 0 || room === "table") this.table.scene.updateMatrixWorld(); return { mac: this.flat(mac.corners()), phone: this.flat(phone.corners(), room) };
  }
  /// Where the iPhone is while it is carried. The way is worked out on the page, not in one of the rooms, so that it can go through the wall: where on the page, how big, and how it is turned.
  hold(t, room) {
    const g = this.phone.group; if (t <= 0 || t >= 1) { const o = t <= 0 ? this.home : this.lies; g.position.copy(o.position); g.quaternion.copy(o.quaternion); return; }
    const seen = (o, c) => { const v = o.position.clone().applyMatrix4(c.matrixWorldInverse), q = c.quaternion.clone().invert().multiply(o.quaternion), at = o.position.clone().project(c); return { x: (at.x + 1) / 2 * this.w, y: (1 - at.y) / 2 * this.h, k: 1 / -v.z, q }; };
    const a = seen(this.home, this.camera), b = seen(this.lies, this.table.camera), up = smooth(part(t, 0, .22)) * (1 - slow(part(t, .55, 1))), go = slow(part(t, .06, .97)), arc = Math.sin(Math.PI * go), near = lerp(a.k, b.k, go) * (1 + .10 * up + .20 * arc), c = room === "desk" ? this.camera : this.table.camera;
    const x = lerp(a.x, b.x, go), y = lerp(a.y, b.y, go) - this.h * (.035 * up + .055 * arc), q = a.q.clone().slerp(b.q, go), more = new THREE.Quaternion().setFromEuler(new THREE.Euler(-.20 * up - .12 * arc, .42 * arc, -.10 * up + .16 * arc)); g.position.copy(this.under(x, y, 1 / near, c)); g.quaternion.copy(c.quaternion).multiply(more).multiply(q);
  }
  draw() {
    const { renderer, split, w, h, tall } = this; if (!renderer) return; const edge = Math.round(this.edge), both = split > 0 && edge > 0;
    const show = (scene, camera, room, x, y, wide, high) => { if (this.shade[room] > 0) { renderer.shadowMap.needsUpdate = true; this.shade[room]--; } if (both) { renderer.setScissorTest(true); renderer.setScissor(x, h - y - high, wide, high); } renderer.clear(); renderer.render(scene, camera); if (both) renderer.setScissorTest(false); };
    this.veil.colorWrite = true; this.desk.reflect(renderer, this.scene, this.camera, [this.desk.mesh]); this.veil.colorWrite = false; tall ? show(this.scene, this.camera, "desk", 0, edge, w, h - edge) : show(this.scene, this.camera, "desk", edge, 0, w - edge, h);
    if (both) tall ? show(this.table.scene, this.table.camera, "table", 0, 0, w, edge) : show(this.table.scene, this.table.camera, "table", 0, 0, edge, h);
    if (this.carry > 0 && this.carry < 1) { const table = this.room === "table", scene = table ? this.table.scene : this.scene, camera = table ? this.table.camera : this.camera; scene.background = null; camera.layers.set(1); renderer.clearDepth(); renderer.render(scene, camera); camera.layers.set(0); scene.background = table ? this.dusk : this.dark; }
  }

  cameraOf(room) { return room === "table" ? this.table.camera : this.camera; }
  /// The place in the room under a point of the page. `far` is how far that is from the camera.
  under(x, y, far, camera = this.camera) { const v = new THREE.Vector3(x / this.w * 2 - 1, 1 - y / this.h * 2, .5).unproject(camera).sub(camera.position).normalize(), ahead = camera.getWorldDirection(new THREE.Vector3()); return v.multiplyScalar(far / v.dot(ahead)).add(camera.position); }
  /// How many points of the page one unit takes, that far away.
  unit(far) { return this.h / (2 * far * tan); }
  /// From the room to the page.
  flat(points, room = "desk") { const c = this.cameraOf(room); return points.map(p => { const v = p.clone().project(c); return [(v.x + 1) / 2 * this.w, (1 - v.y) / 2 * this.h]; }); }
}
