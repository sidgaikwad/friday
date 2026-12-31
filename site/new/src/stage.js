// Two rooms: the desk with the MacBook, and the dining table with the iPhone. It only draws: what is on the screens, and the windows around them, are real pages laid into the rooms.
import * as THREE from "three";
import * as glass from "./glass.js";
import { Desk, wall, papers } from "./things.js";
import { MacBook } from "./macbook.js";
import { IPhone } from "./iphone.js";
import { Table } from "./table.js";
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = x => x * x * (3 - 2 * x), part = (x, a, b) => clamp((x - a) / (b - a)), lerp = (a, b, t) => a + (b - a) * t;

export class Stage {
  /// Without `canvas` it only works out where everything is, and draws nothing.
  constructor(canvas, box, pictures) {
    this.box = box; this.light = new THREE.Color(.55, .8, 1); this.shade = { mac: 2, phone: 2 }; const lit = () => new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false }); this.mac = new MacBook(lit()); this.phone = new IPhone(lit());
    const scene = this.scene = new THREE.Scene(); scene.background = new THREE.Color(0x05070c); this.camera = new THREE.PerspectiveCamera(20, 1, .5, 60); scene.add(this.mac.group);
    // The windows that float throw a shadow and are seen in the desk, but only the page itself shows them.
    this.veil = new THREE.MeshBasicMaterial({ color: 0x1b2029, colorWrite: false, depthWrite: false, side: THREE.DoubleSide }); this.veils = [];
    if (canvas) {
      const renderer = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" }); renderer.toneMapping = THREE.AgXToneMapping; renderer.toneMappingExposure = 1.3; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.VSMShadowMap; renderer.shadowMap.autoUpdate = false; renderer.autoClear = false;
      scene.environment = this.softboxes(renderer); scene.environmentIntensity = .62; this.desk = new Desk(); this.papers = papers(); this.papers.position.set(2.75, 0, .35); this.papers.rotation.y = -.34; scene.add(this.desk.mesh, wall(pictures.plaster), this.papers);
      const moon = this.moon = new THREE.SpotLight(0xb9cdf5, 900, 0, .46, .2, 1.7); moon.position.set(-6.2, 6.4, 7.4); moon.target.position.set(1.0, 1.25, -2.4); moon.map = glass.moonWindow(); moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048); moon.shadow.camera.near = 4; moon.shadow.camera.far = 20; moon.shadow.radius = 7; moon.shadow.blurSamples = 20; moon.shadow.bias = -.0002; moon.shadow.normalBias = .02;
      this.sky = new THREE.HemisphereLight(0x7f8fb0, 0x4a3524, .26);
      // The Mac's own light, on its keys and on the desk.
      this.glow = new THREE.SpotLight(0x9cc6ff, 0, 7, 1.15, 1, 1.6); this.glow.position.set(0, 1.35, -1.25); this.glow.target.position.set(0, -.1, .9); const lamp = new THREE.PointLight(0xffb27c, 8, 0, 1.7); lamp.position.set(6.4, 1.7, 1.6);
      // The star lights what it flies over, and shines out of the lid while it is shut.
      this.shine = new THREE.PointLight(0x9cc6ff, 0, 5, 1.8); scene.add(moon, moon.target, this.sky, this.glow, this.glow.target, lamp, this.shine);
      this.table = new Table(this.phone, scene.environment);
    } else { this.table = Object.assign(Object.create(Table.prototype), { scene: new THREE.Scene(), camera: new THREE.PerspectiveCamera(20, 1, .5, 80), phone: this.phone, lamp: {}, moon: {}, small: { color: new THREE.Color() }, shine: { position: new THREE.Vector3(), color: new THREE.Color() } }); this.table.scene.add(this.phone.group); this.phone.group.rotation.y = .055; }
    this.resize();
  }

  /// What shines on the glass and the metal: a dim room with three long lights.
  softboxes(renderer) {
    const s = new THREE.Scene(), box = (w, h, x, y, z, c, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.MeshBasicMaterial({ color: 0x0b0f18, side: THREE.BackSide }))); box(3, 9, -9, 4, 5, 0xbcd2ff, 9); box(12, 1.6, 1, 9, -3, 0xcfdcf5, 7); box(1.2, 8, 10, 3, 1, 0x9fb8e8, 4); box(9, 3, 0, 3, 11, 0x5d6d8c, .8); box(15, 6, 2, 6.5, -10, 0x8fa9d6, 1.15);
    const maker = new THREE.PMREMGenerator(renderer), map = maker.fromScene(s, .03).texture; maker.dispose(); return map;
  }
  resize() {
    const w = this.w = this.box.clientWidth, h = this.h = this.box.clientHeight; this.tall = w / h < 1.05; this.shade = { mac: 2, phone: 2 }; if (!this.renderer) return;
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, this.most ?? 1.75)); this.renderer.setSize(w, h, false); const at = this.renderer.getDrawingBufferSize(new THREE.Vector2()); this.desk.target.setSize(Math.ceil(at.x / 3), Math.ceil(at.y / 3));
  }
  /// A window that floats in one of the rooms.
  /// Makes the other room ready to be drawn, without showing it.
  async ready() { const { renderer, table } = this; if (!renderer) return; await renderer.compileAsync(table.scene, table.camera); const small = new THREE.WebGLRenderTarget(16, 16); renderer.shadowMap.needsUpdate = true; renderer.setRenderTarget(small); renderer.render(table.scene, table.camera); renderer.setRenderTarget(null); small.dispose(); this.shade.phone = 2; this.shade.mac = 2; this.box.dispatchEvent(new Event("again")); }
  cast(room) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.veil); m.castShadow = true; m.visible = false; (room === "phone" ? this.table.scene : this.scene).add(m); this.veils.push(m); return m; }

  /// The camera at the desk. `near`: 0 is the shut Mac beside the words, 1 is the open one with the apps around it. `deep`: how close you are to the screen while you use it.
  desk_({ near, deep, lean, free, shift, slide }, camera = this.camera) {
    const { w, h, tall } = this, k = smooth(clamp(near)), ratio = w / h, tan = Math.tan(camera.fov * Math.PI / 360), open = h / Math.max(200, h - free[0] - free[1]), at = [clamp(1 - k * 1.7), 0, k], d = smooth(deep);
    const wide = tall ? lerp(4.5, lerp(4.05, 3.55, d), k) : lerp(6.5, lerp(6.35, 4.35, d), k), high = tall ? lerp(6.2, lerp(5.2, 2.6, d) * open, k) : lerp(3.5, lerp(3.35, 2.32, d) * open, k), view = Math.max(wide / ratio, high), long = view / (2 * tan);
    const x = tall ? 0 : lerp(-.98, 0, smooth(part(k, .15, 1))), y = tall ? lerp(1.15, lerp(1.45, 1.32, d), k) : lerp(.62, lerp(1.40, 1.30, d), k), z = lerp(-.1, -1.2, k), swing = lean[0] * lerp(.07, lerp(.05, .015, d), k) + lerp(-.20, 0, k) + slide * .16, rise = lerp(tall ? .50 : .43, lerp(.065, .06, d), smooth(part(k, 0, .92))) + lean[1] * lerp(.03, .012, k);
    camera.position.set(x + long * Math.sin(swing) * Math.cos(rise), y + long * Math.sin(rise), z + long * Math.cos(swing) * Math.cos(rise)); camera.lookAt(x, y, z); camera.aspect = ratio; camera.setViewOffset(w, h, shift, (free[1] - free[0]) / 2 * k, w, h); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); return camera;
  }
  look(s) {
    const { mac, phone, light, w, h, tall } = this, { slide, lid, wake, night } = s; this.slide = slide;
    if (slide < 1) {
      mac.open(lid); this.desk_({ ...s, shift: slide * w }); mac.face.material.color.copy(light).multiplyScalar(.10 * wake); mac.badge.emissive.copy(light); mac.badge.emissiveIntensity = 2.2 * s.badge; mac.aura.color.copy(light); mac.aura.opacity = .62 * s.badge; this.scene.updateMatrixWorld();
      if (this.renderer) { this.moon.intensity = 130 + 300 * night; this.glow.color.copy(light); this.glow.intensity = 5 * wake; mac.letters.opacity = .86 * wake; mac.letters.color.setRGB(.93, .96, 1); mac.under.opacity = .05 * wake; mac.under.color.copy(light); if (s.star && slide < .5) { this.shine.position.copy(s.star.at); this.shine.intensity = s.star.much * 6; this.shine.color.copy(s.star.light); } else this.shine.intensity = 0; }
      const key = lid.toFixed(4); if (key !== this.key) { this.key = key; this.shade.mac = 2; }
    }
    if (slide > 0) { this.table.look({ w, h, tall, lit: 1, ...s, light, star: slide >= .5 ? s.star : null, shift: (slide - 1) * w }); const key = s.flip.toFixed(4); if (key !== this.flipped) { this.flipped = key; this.shade.phone = 2; } }
    return { mac: slide < 1 ? this.flat(mac.corners()) : null, phone: slide > 0 ? this.flat(phone.corners(), "phone") : null };
  }
  draw() {
    const { renderer, slide, w, h } = this; if (!renderer) return; const both = slide > 0 && slide < 1, edge = Math.round(w * (1 - slide)), show = (scene, camera, room, x, wide) => { if (this.shade[room] > 0) { renderer.shadowMap.needsUpdate = true; this.shade[room]--; } if (both) { renderer.setScissorTest(true); renderer.setScissor(x, 0, wide, h); } renderer.clear(); renderer.render(scene, camera); if (both) renderer.setScissorTest(false); };
    if (slide < 1) { this.veil.colorWrite = true; this.desk.reflect(renderer, this.scene, this.camera, [this.desk.mesh]); this.veil.colorWrite = false; show(this.scene, this.camera, "mac", 0, edge); } if (slide > 0) show(this.table.scene, this.table.camera, "phone", edge, w - edge);
  }

  cameraOf(room) { return room === "phone" ? this.table.camera : this.camera; }
  /// The camera as it stands when everything has arrived. What floats is placed with it.
  plan(room, s) { const c = this.planned ??= { mac: new THREE.PerspectiveCamera(20, 1, .5, 60), phone: new THREE.PerspectiveCamera(20, 1, .5, 80) }, rest = { near: 1, deep: 0, come: 1, lean: [0, 0], shift: 0, slide: 0, w: this.w, h: this.h, tall: this.tall, ...s }; return room === "phone" ? this.table.aim(rest, c.phone) : this.desk_(rest, c.mac); }
  /// The place in the room under a point of the page. `far` is how far that is from the camera.
  under(x, y, far, camera = this.camera) { const v = new THREE.Vector3(x / this.w * 2 - 1, 1 - y / this.h * 2, .5).unproject(camera).sub(camera.position).normalize(), ahead = camera.getWorldDirection(new THREE.Vector3()); return v.multiplyScalar(far / v.dot(ahead)).add(camera.position); }
  /// How many points of the page one unit takes, that far away.
  unit(far, camera = this.camera) { return this.h / (2 * far * Math.tan(camera.fov * Math.PI / 360)); }
  /// From the room to the page.
  flat(points, room = "mac") { const c = this.cameraOf(room); return points.map(p => { const v = p.clone().project(c); return [(v.x + 1) / 2 * this.w, (1 - v.y) / 2 * this.h]; }); }
}
