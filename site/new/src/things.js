// What stands in the room: the desk, the laptop, the phone, a notebook with a boarding card, a cup. All of it is made here, from numbers.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import * as glass from "./glass.js";

/// A slab with round corners and soft edges, lying in x and y, its front at z = deep / 2.
export function slab(w, h, deep, r, soft = Math.min(deep * .32, .02), fine = 10) {
  const s = new THREE.Shape(), x = w / 2 - soft, y = h / 2 - soft; r = Math.max(.001, r - soft);
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
  const g = new THREE.ExtrudeGeometry(s, { depth: deep - soft * 2, bevelEnabled: true, bevelThickness: soft, bevelSize: soft, bevelSegments: 4, curveSegments: fine });
  g.translate(0, 0, -deep / 2 + soft); return g;
}
const mesh = (geometry, material, place = [0, 0, 0], turn = [0, 0, 0]) => { const m = new THREE.Mesh(geometry, material); m.position.set(...place); m.rotation.set(...turn); return m; };
const casts = (m, takes = true) => { m.castShadow = true; m.receiveShadow = takes; return m; };

/// The desk mirrors what stands on it: blurred, and more so at a flat angle.
export class Desk {
  constructor(wood) {
    this.eye = new THREE.PerspectiveCamera();
    this.target = new THREE.WebGLRenderTarget(512, 512, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 0 });
    this.matrix = new THREE.Matrix4();
    wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(1.1, 2); wood.offset.set(.13, .06); wood.anisotropy = 8; wood.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.MeshStandardMaterial({ map: wood, color: 0xb7aaa0, roughness: .60, metalness: 0, bumpMap: wood, bumpScale: .55, envMapIntensity: .35 });
    material.onBeforeCompile = s => {
      s.uniforms.mirror = { value: this.target.texture }; s.uniforms.mirrored = { value: this.matrix };
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform mat4 mirrored; varying vec4 seenAt;").replace("#include <fog_vertex>", "#include <fog_vertex>\nseenAt = mirrored * modelMatrix * vec4(transformed, 1.);");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform sampler2D mirror; varying vec4 seenAt;").replace("#include <opaque_fragment>", `
        vec2 m = seenAt.xy / seenAt.w; float wood_ = dot(diffuseColor.rgb, vec3(.33)); m += (wood_ - .08) * vec2(.006, .03);
        vec3 back = vec3(0.); for (int i = 0; i < 5; i++) { float k = float(i) - 2.; back += texture2D(mirror, m + vec2(0., k * .008), 1.6).rgb * (1. - abs(k) * .26); } back /= 3.44;
        float flat_ = pow(1. - max(0., dot(normal, normalize(vViewPosition))), 3.2);
        outgoingLight += back * (.05 + .62 * flat_) * (.65 + wood_ * 2.4);
        #include <opaque_fragment>`);
    };
    this.mesh = mesh(new THREE.PlaneGeometry(17, 12), material, [0, 0, 2.6], [-Math.PI / 2, 0, 0]);
    this.mesh.receiveShadow = true;
  }
  /// Looks from below the desk, as the mirror does.
  reflect(renderer, scene, camera, hide) {
    const { eye } = this, at = camera.getWorldPosition(new THREE.Vector3()), to = camera.getWorldDirection(new THREE.Vector3());
    eye.position.set(at.x, -at.y, at.z); eye.up.set(0, -1, 0); eye.lookAt(at.x + to.x, -(at.y + to.y), at.z + to.z); eye.updateMatrixWorld();
    // Looking up from below with "up" turned over mirrors left and right as well: the picture is read back the same way.
    eye.projectionMatrix.copy(camera.projectionMatrix); eye.projectionMatrix.elements[8] *= -1; eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();
    this.matrix.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(eye.projectionMatrix).multiply(eye.matrixWorldInverse);
    for (const one of hide) one.visible = false;
    renderer.setRenderTarget(this.target); renderer.clear(); renderer.render(scene, eye); renderer.setRenderTarget(null);
    for (const one of hide) one.visible = true;
  }
}

/// The wall, matte.
export function wall(plaster) {
  plaster.wrapS = plaster.wrapT = THREE.RepeatWrapping; plaster.repeat.set(2.6, 1.3); plaster.anisotropy = 4;
  const m = mesh(new THREE.PlaneGeometry(22, 11), new THREE.MeshStandardMaterial({ color: 0x595b5c, roughness: 1, bumpMap: plaster, bumpScale: 1.6, envMapIntensity: .22 }), [0, 4.4, -3.3]);
  m.receiveShadow = true; return m;
}

/// Our own laptop: two slabs of smoked glass and dark metal. No maker's mark, because it is nobody's.
export class Laptop {
  constructor() {
    const metal = new THREE.MeshPhysicalMaterial({ color: 0x25282d, metalness: .86, roughness: .36, clearcoat: .35, clearcoatRoughness: .3 }), dark = new THREE.MeshStandardMaterial({ color: 0x07090d, metalness: .3, roughness: .62 }), pane = new THREE.MeshPhysicalMaterial({ color: 0x030407, metalness: 0, roughness: .12, clearcoat: 1, clearcoatRoughness: .06 });
    const g = this.group = new THREE.Group(), flat = [-Math.PI / 2, 0, 0];
    g.add(glass.shade(3.2, 2.2, .1, .34, .86));
    g.add(casts(mesh(slab(3.36, 2.34, .085, .13, .022, 14), metal, [0, .062, 0], flat)));
    // Where the keys are, the metal is cut out.
    g.add(mesh(slab(2.94, 1.06, .004, .05, .001), dark, [0, .105, -.36], flat));
    const keys = [], tops = [], put = (x, z, w, d = .172) => { tops.push([x, z, w]); const k = slab(w, d, .018, .028, .005, 3); k.rotateX(-Math.PI / 2); k.translate(x, .114, z); keys.push(k); };
    const left = -1.42, step = .2045;
    for (let row = 0; row < 5; row++) {
      const z = -.79 + row * .2, sides = [[.172, .172], [.27, .27], [.32, .325], [.42, .43], [.172, .172]][row]; let x = left;
      if (row === 4) { for (const w of [.172, .172, .172, .22, .905, .22, .172, .172, .172, .172]) { put(x + w / 2, z, w); x += w + .0325; } continue; }
      const n = [14, 12, 11, 10][row], free = 2.84 - sides[0] - sides[1] - (n - 2 + 1) * .0325, w = free / (n - 2);
      put(x + sides[0] / 2, z, sides[0]); x += sides[0] + .0325; for (let i = 0; i < n - 2; i++) { put(x + w / 2, z, w); x += w + .0325; } put(x + sides[1] / 2, z, sides[1]);
    }
    const all = mergeGeometries(keys); for (const k of keys) k.dispose();
    this.keys = new THREE.MeshStandardMaterial({ color: 0x08090c, metalness: 0, roughness: .66, envMapIntensity: .25 });
    g.add(mesh(all, this.keys)); g.children.at(-1).receiveShadow = true;
    // The letters let the light through.
    const c = document.createElement("canvas"); c.width = 2048; c.height = 740; const x2 = c.getContext("2d"), dots = 2048 / 2.96; x2.fillStyle = "#fff"; x2.textAlign = "center"; x2.textBaseline = "middle";
    const signs = ["§ 1 2 3 4 5 6 7 8 9 0 - = ⌫", "⇥ Q W E R T Y U I O P ↩", "⇪ A S D F G H J K L ;", "⇧ Z X C V B N M , ⇧", "fn ⌃ ⌥ ⌘ _ ⌘ ⌥ ◀ ▼ ▶"].join(" ").split(" ");
    tops.forEach(([x, z], i) => { const t = signs[i]; if (!t || t === "_") return; x2.font = `500 ${/^[a-z]/.test(t) ? 28 : 42}px -apple-system, "SF Pro Text", Inter, sans-serif`; x2.fillText(t, (x + 1.48) * dots, (z + .36) * dots + 370); });
    const letters = new THREE.CanvasTexture(c); letters.anisotropy = 8; this.letters = new THREE.MeshBasicMaterial({ color: 0xffffff, alphaMap: letters, map: letters, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 });
    g.add(mesh(new THREE.PlaneGeometry(2.96, 740 / dots), this.letters, [0, .1238, -.36], flat));
    // The light between the keys.
    this.under = new THREE.MeshBasicMaterial({ color: 0x6fa6e8, toneMapped: false, transparent: true, opacity: 0 });
    g.add(mesh(new THREE.PlaneGeometry(2.9, 1.02), this.under, [0, .1075, -.36], flat));
    g.add(mesh(slab(1.24, .74, .004, .05, .0015), new THREE.MeshPhysicalMaterial({ color: 0x262d38, metalness: .55, roughness: .26, clearcoat: .6, clearcoatRoughness: .2 }), [0, .105, .69], flat));
    g.add(mesh(new THREE.CylinderGeometry(.036, .036, 2.5, 20), dark, [0, .108, -1.13], [0, 0, Math.PI / 2]));
    // The lid turns about its lower edge.
    const lid = this.lid = new THREE.Group(); lid.position.set(0, .108, -1.13); g.add(lid);
    lid.add(casts(mesh(slab(3.36, 2.2, .05, .12, .016, 14), metal, [0, 1.12, -.012]), false));
    lid.add(mesh(slab(3.31, 2.15, .006, .105, .002, 14), pane, [0, 1.12, .0135]));
    this.screen = glass.screen(3.2, 2.0, .055);
    this.face = mesh(new THREE.PlaneGeometry(3.2, 2.0), this.screen, [0, 1.13, .0175]); lid.add(this.face);
  }
  /// 0 is shut, 1 is open.
  open(much) { this.lid.rotation.x = 1.53 - 1.77 * much; }
  /// A place on the screen, from its middle.
  at(x, y, z = .03) { return this.face.localToWorld(new THREE.Vector3(x, y, z)); }
}

/// The phone, and the small stand that holds it.
export class Phone {
  constructor() {
    const g = this.group = new THREE.Group(), rim = new THREE.MeshPhysicalMaterial({ color: 0x39424f, metalness: .95, roughness: .24, clearcoat: .4, clearcoatRoughness: .2 }), pane = new THREE.MeshPhysicalMaterial({ color: 0x030407, roughness: .08, clearcoat: 1, clearcoatRoughness: .05 });
    const body = this.body = new THREE.Group(); body.position.set(0, .93, 0); body.rotation.x = -.24; g.add(body);
    body.add(casts(mesh(slab(.80, 1.66, .082, .135, .02, 16), rim), false)); body.add(mesh(slab(.782, 1.642, .006, .127, .002, 16), pane, [0, 0, .0395]));
    this.screen = glass.screen(.742, 1.602, .108); this.face = mesh(new THREE.PlaneGeometry(.742, 1.602), this.screen, [0, 0, .0435]); body.add(this.face);
    for (const [y, h] of [[.36, .17], [.12, .1]]) body.add(mesh(slab(.012, h, .034, .005, .002, 4), rim, [.404, y, 0]));
    // The stand: a foot, and an arm behind.
    const under = glass.shade(.58, .58, .29, .2); under.position.z = -.1; g.add(under);
    const metal = new THREE.MeshStandardMaterial({ color: 0x2a313c, metalness: .9, roughness: .34 });
    g.add(casts(mesh(slab(.62, .62, .045, .31, .012, 24), metal, [0, .0225, -.1], [-Math.PI / 2, 0, 0])));
    g.add(casts(mesh(slab(.13, .92, .035, .05, .01), metal, [0, .47, -.115], [-.24, 0, 0])));
    g.add(casts(mesh(slab(.34, .05, .16, .02, .008), metal, [0, .098, .235], [-.24, 0, 0])));
  }
}

/// A notebook with a boarding card between its pages. They say what the evening is about.
export function papers() {
  const g = new THREE.Group(), cover = new THREE.MeshStandardMaterial({ color: 0x5c3222, roughness: .66, metalness: 0 }), page = new THREE.MeshStandardMaterial({ color: 0xb9b2a4, roughness: .95 });
  g.add(casts(mesh(slab(.98, 1.36, .022, .05, .007), cover, [0, .012, 0], [-Math.PI / 2, 0, 0]))); g.add(casts(mesh(slab(.93, 1.31, .075, .03, .004), page, [.012, .058, 0], [-Math.PI / 2, 0, 0]))); g.add(casts(mesh(slab(.98, 1.36, .022, .05, .007), cover, [0, .105, 0], [-Math.PI / 2, 0, 0])));
  g.add(glass.shade(.94, 1.3, .04, .16));
  // The band that holds it shut.
  g.add(mesh(new THREE.BoxGeometry(.034, .125, 1.375), new THREE.MeshStandardMaterial({ color: 0x0d1218, roughness: .7 }), [.34, .0605, 0]));
  const c = document.createElement("canvas"); c.width = 900; c.height = 400; const x = c.getContext("2d");
  x.fillStyle = "#e9e6dd"; x.fillRect(0, 0, 900, 400); x.fillStyle = "#23344c"; x.fillRect(0, 0, 900, 74);
  const say = (t, a, b, s, w = 500, k = "#1a2230") => { x.font = `${w} ${s}px -apple-system, Inter, "Segoe UI", sans-serif`; x.fillStyle = k; x.fillText(t, a, b); };
  say("Boarding card", 34, 50, 34, 600, "#f2efe6"); say("Paris", 34, 188, 92, 650); say("3 March", 34, 262, 38); say("9:40", 330, 262, 38); say("Seat 14A", 34, 344, 38);
  x.strokeStyle = "#a9a697"; x.lineWidth = 4; x.setLineDash([10, 12]); x.beginPath(); x.moveTo(640, 90); x.lineTo(640, 392); x.stroke(); x.fillStyle = "#1a2230"; let at = 690; for (const w of [6, 3, 9, 4, 4, 10, 3, 6, 5, 9, 3, 4, 8]) { x.fillRect(at, 120, w, 240); at += w + 7; }
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  const card = casts(mesh(new THREE.BoxGeometry(1.02, .006, .453), [page, page, new THREE.MeshStandardMaterial({ map, roughness: .7, color: 0xc9c9c9 }), page, page, page], [.05, .1195, .02], [0, .32, 0])); g.add(card);
  return g;
}

/// A cup, turned on the wheel.
export function cup() {
  const g = new THREE.Group(), glaze = new THREE.MeshPhysicalMaterial({ color: 0x857a6c, roughness: .55, clearcoat: .35, clearcoatRoughness: .35, side: THREE.DoubleSide });
  const way = [[0, .02], [.2, .02], [.235, .035], [.262, .09], [.285, .3], [.292, .54], [.29, .572], [.28, .58], [.268, .572], [.268, .54], [.262, .3], [.24, .1], [.2, .06], [0, .055]].map(p => new THREE.Vector2(...p));
  g.add(casts(mesh(new THREE.LatheGeometry(new THREE.SplineCurve(way).getPoints(60), 56), glaze)));
  g.add(mesh(new THREE.CircleGeometry(.266, 40), new THREE.MeshPhysicalMaterial({ color: 0x120b07, roughness: .08, clearcoat: 1 }), [0, .47, 0], [-Math.PI / 2, 0, 0]));
  g.add(glass.shade(.42, .42, .21, .16));
  const ear = new THREE.CatmullRomCurve3([[.275, .46], [.40, .475], [.465, .36], [.43, .22], [.272, .15]].map(([x, y]) => new THREE.Vector3(x, y, 0)));
  g.add(casts(mesh(new THREE.TubeGeometry(ear, 40, .032, 12), glaze))); return g;
}
