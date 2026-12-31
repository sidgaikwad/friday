// The room at night, with the MacBook and the iPhone on the desk. It only draws: what is on the two screens is a real page, laid over them.
import * as THREE from "three";
import * as glass from "./glass.js";
import { Desk, wall, papers } from "./things.js";
import { MacBook } from "./macbook.js";
import { IPhone } from "./iphone.js";
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = x => x * x * (3 - 2 * x), part = (x, a, b) => clamp((x - a) / (b - a));

const lerp = (a, b, t) => a + (b - a) * t;

export class Stage {
  constructor(canvas, box, pictures) {
    this.box = box;
    const renderer = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    renderer.toneMapping = THREE.AgXToneMapping; renderer.toneMappingExposure = 1.3;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.VSMShadowMap; renderer.shadowMap.autoUpdate = false;
    const scene = this.scene = new THREE.Scene(); scene.background = new THREE.Color(0x05070c);
    this.camera = new THREE.PerspectiveCamera(20, 1, .5, 60);
    scene.environment = this.softboxes(renderer); scene.environmentIntensity = .62;

    this.desk = new Desk(pictures.wood); scene.add(this.desk.mesh, wall(pictures.plaster));
    // The two screens shine, and nothing else. The page lies in front of them.
    const lit = () => new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
    this.mac = new MacBook(lit()); this.phone = new IPhone(lit()); this.papers = papers();
    scene.add(this.mac.group, this.phone.group, this.papers);

    const moon = this.moon = new THREE.SpotLight(0xb9cdf5, 900, 0, .46, .2, 1.7);
    moon.position.set(-6.2, 6.4, 7.4); moon.target.position.set(1.0, 1.25, -2.4); moon.map = glass.moonWindow(); moon.castShadow = true;
    moon.shadow.mapSize.set(2048, 2048); moon.shadow.camera.near = 4; moon.shadow.camera.far = 20; moon.shadow.radius = 7; moon.shadow.blurSamples = 20; moon.shadow.bias = -.0002; moon.shadow.normalBias = .02;
    this.sky = new THREE.HemisphereLight(0x7f8fb0, 0x4a3524, .26);
    // The Mac's own light, on its keys and on the desk; the same for the phone.
    this.glow = new THREE.SpotLight(0x9cc6ff, 0, 7, 1.15, 1, 1.6); this.glow.position.set(0, 1.35, -1.25); this.glow.target.position.set(0, -.1, .9);
    this.small = new THREE.PointLight(0x9cc6ff, 0, 2.4, 1.8);
    const lamp = new THREE.PointLight(0xffb27c, 8, 0, 1.7); lamp.position.set(6.4, 1.7, 1.6);
    // The star lights what it flies over.
    this.shine = new THREE.PointLight(0x9cc6ff, 0, 5, 1.8);
    scene.add(moon, moon.target, this.sky, this.glow, this.glow.target, this.small, lamp, this.shine);
    this.light = new THREE.Color(.55, .8, 1); this.shade = 2; this.resize();
  }

  /// What shines on the glass and the metal: a dim room with three long lights.
  softboxes(renderer) {
    const s = new THREE.Scene(), box = (w, h, x, y, z, c, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.MeshBasicMaterial({ color: 0x0b0f18, side: THREE.BackSide })));
    box(3, 9, -9, 4, 5, 0xbcd2ff, 9); box(12, 1.6, 1, 9, -3, 0xcfdcf5, 7); box(1.2, 8, 10, 3, 1, 0x9fb8e8, 4); box(9, 3, 0, 3, 11, 0x5d6d8c, .8);
    const maker = new THREE.PMREMGenerator(renderer), map = maker.fromScene(s, .03).texture; maker.dispose(); return map;
  }

  resize() {
    const w = this.w = this.box.clientWidth, h = this.h = this.box.clientHeight; this.tall = w / h < 1.05;
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, this.most ?? 1.75)); this.renderer.setSize(w, h, false);
    const at = this.renderer.getDrawingBufferSize(new THREE.Vector2()); this.desk.target.setSize(Math.ceil(at.x / 3), Math.ceil(at.y / 3));
    // One arrangement for a wide window and one for a tall one, where the phone stands in front.
    const put = (g, x, y, z, turn) => { g.position.set(x, y, z); g.rotation.y = turn; };
    if (this.tall) { put(this.phone.group, 1.02, 0, 1.75, -.10); put(this.papers, -2.9, 0, 1.0, .3); } else { put(this.phone.group, 2.24, 0, -.26, -.17); put(this.papers, -2.95, 0, -.1, .36); }
    this.phoneTurn = this.phone.group.rotation.y; this.shade = 2;
  }

  /// `near`: 0 is the whole desk, 1 is close enough to work. `lean`: where the pointer is, from -1 to 1. `lid`: 0 to 1. `turn`: how far the phone has turned round.
  /// `focus` is for a tall window, where close means one device at a time: 0 the Mac, 1 the iPhone. `free` is what the page covers above and below, in points.
  look({ near = 0, lean = [0, 0], lid = 1, turn = 0, lit = 1, night = 1, star = null, focus = 0, free = [62, 100] }) {
    const { camera, w, h, mac, phone } = this, k = smooth(clamp(near)), ratio = w / h, tan = Math.tan(camera.fov * Math.PI / 360), open = h / Math.max(200, h - free[0] - free[1]), f = this.tall ? focus : 0;
    mac.open(lid); phone.group.rotation.y = this.phoneTurn * (this.tall ? 1 - k * .4 : 1) + Math.PI * 2 * turn; if (this.tall) phone.group.position.set(lerp(1.02, 1.86, k), 0, lerp(1.75, .9, k));
    // How many units must fit: far away for the words as well, near only for what you use. A screen stands in the middle of what the page leaves free.
    const mid = lerp(1.34, 1.23, f), wide = this.tall ? lerp(3.95, lerp(3.6, .9, f), k) : lerp(6.85, 4.92, k), tall = this.tall ? lerp(6.6, lerp(2.2, 1.74, f) * open, k) : lerp(3.62, 2.2 * open, k);
    const view = Math.max(wide / ratio, tall), long = view / (2 * tan), x = this.tall ? lerp(0, lerp(0, phone.group.position.x, f), k) : lerp(-.36, .56, k), y = lerp(this.tall ? 1.72 : 1.10, mid - (free[1] - free[0]) / 2 / h * view, k), look = new THREE.Vector3(x, y, lerp(-1.2, phone.group.position.z, f * k));
    const swing = lean[0] * lerp(.075, .02, k) + lerp(-.045, 0, k), rise = lerp(.115, this.tall ? lerp(.16, .05, f) : .075, k) + lean[1] * lerp(.032, .010, k);
    camera.position.set(look.x + long * Math.sin(swing) * Math.cos(rise), look.y + long * Math.sin(rise), look.z + long * Math.cos(swing) * Math.cos(rise)); camera.lookAt(look);
    camera.aspect = ratio; camera.updateProjectionMatrix(); camera.updateMatrixWorld(); this.scene.updateMatrixWorld();

    this.moon.intensity = 130 + 300 * night; const { light } = this;
    mac.face.material.color.copy(light).multiplyScalar(.10 * lit); phone.face.material.color.copy(light).multiplyScalar(.10 * lit);
    this.glow.color.copy(light); this.glow.intensity = 5 * lit * smooth(part(lid, .4, 1)); mac.letters.opacity = .86 * lit; mac.letters.color.setRGB(.93, .96, 1); mac.under.opacity = .05 * lit; mac.under.color.copy(light);
    this.small.color.copy(light); this.small.intensity = .55 * lit; phone.face.localToWorld(this.small.position.set(0, 0, .45));
    if (star) { this.shine.position.copy(star.at); this.shine.intensity = star.much * 6; this.shine.color.copy(star.light); } else this.shine.intensity = 0;
    const key = `${lid.toFixed(4)} ${turn.toFixed(4)} ${phone.group.position.x.toFixed(3)}`; if (key !== this.key) { this.key = key; this.shade = 2; } if (this.shade > 0) { this.renderer.shadowMap.needsUpdate = true; this.shade--; }
    return { mac: this.flat(mac.corners()), phone: this.flat(phone.corners()) };
  }
  draw() { this.desk.reflect(this.renderer, this.scene, this.camera, [this.desk.mesh]); this.renderer.render(this.scene, this.camera); }

  /// A place in the room under a point of the page, `z` deep.
  under(x, y, z = -.4) { const v = new THREE.Vector3(x / this.w * 2 - 1, 1 - y / this.h * 2, .5).unproject(this.camera).sub(this.camera.position); return v.multiplyScalar((z - this.camera.position.z) / v.z).add(this.camera.position); }
  /// From the room to the page.
  flat(points) { return points.map(p => { const v = p.clone().project(this.camera); return [(v.x + 1) / 2 * this.w, (1 - v.y) / 2 * this.h]; }); }
}
