// What else is in the room: the desk, the wall, and a notebook with a boarding card. All of it is made here, from numbers.
import * as THREE from "three";
import * as glass from "./glass.js";
import { own, boards } from "./wood.js";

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
  constructor() {
    this.eye = new THREE.PerspectiveCamera();
    this.target = new THREE.WebGLRenderTarget(512, 512, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 4 });
    this.matrix = new THREE.Matrix4();
    const material = new THREE.MeshStandardMaterial({ color: 0x3f2718, roughness: .58, metalness: 0, envMapIntensity: .35 });
    material.onBeforeCompile = s => {
      s.uniforms.mirror = { value: this.target.texture }; s.uniforms.mirrored = { value: this.matrix };
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform mat4 mirrored; varying vec4 seenAt;").replace("#include <fog_vertex>", "#include <fog_vertex>\nseenAt = mirrored * modelMatrix * vec4(transformed, 1.);");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform sampler2D mirror; varying vec4 seenAt;").replace("#include <opaque_fragment>", `
        vec2 m = seenAt.xy / seenAt.w; float wood_ = dot(diffuseColor.rgb, vec3(.33)); m += (wood_ - .08) * vec2(.006, .03);
        vec3 back = vec3(0.); float all = 0.; for (int i = 0; i < 13; i++) { float k = float(i) - 6., w = exp(-k * k * .07); back += texture2D(mirror, m + vec2(k * .0009, k * .0034), 1.9).rgb * w; all += w; } back /= all;
        float flat_ = pow(1. - max(0., dot(normal, normalize(vViewPosition))), 3.2);
        outgoingLight += back * (.05 + .62 * flat_) * (.65 + wood_ * 2.4);
        #include <opaque_fragment>`);
    };
    own(material, boards(1.9, "at_.xy", { pores: .22 }), "desk");
    this.mesh = mesh(new THREE.PlaneGeometry(17, 12), material, [0, 0, 2.6], [-Math.PI / 2, 0, 0]);
    this.mesh.receiveShadow = true;
  }
  /// Looks from below the desk, as the mirror does.
  reflect(renderer, scene, camera, hide) {
    const { eye } = this, at = camera.getWorldPosition(new THREE.Vector3()), to = camera.getWorldDirection(new THREE.Vector3());
    eye.position.set(at.x, -at.y, at.z); eye.up.set(0, -1, 0); eye.lookAt(at.x + to.x, -(at.y + to.y), at.z + to.z); eye.updateMatrixWorld();
    // Looking up from below with "up" turned over mirrors left and right as well: the picture is read back the same way.
    eye.near = camera.near; eye.far = camera.far; eye.projectionMatrix.copy(camera.projectionMatrix); eye.projectionMatrix.elements[8] *= -1; eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();
    this.matrix.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(eye.projectionMatrix).multiply(eye.matrixWorldInverse);
    for (const one of hide) one.visible = false;
    renderer.setRenderTarget(this.target); renderer.clear(); renderer.render(scene, eye); renderer.setRenderTarget(null);
    for (const one of hide) one.visible = true;
  }
}

/// The wall, matte.
export function wall(plaster) {
  plaster.wrapS = plaster.wrapT = THREE.RepeatWrapping; plaster.repeat.set(2.6, 1.3); plaster.anisotropy = 4;
  const m = mesh(new THREE.PlaneGeometry(22, 11), new THREE.MeshStandardMaterial({ color: 0x4b4d50, roughness: 1, bumpMap: plaster, bumpScale: 1.6, envMapIntensity: .22 }), [0, 4.4, -3.3]);
  m.receiveShadow = true;
  // Where it meets the desk it is dark.
  own(m.material, "float up_ = max(0., at_.y + 4.4); diffuseColor.rgb *= mix(.05, 1., 1. - exp(-up_ * 5.5)) * mix(.72, 1., smoothstep(0., 1.4, up_));", "wall"); return m;
}

/// What is printed on the boarding card. It says what the evening is about.
export function boarding() {
  const c = document.createElement("canvas"); c.width = 1640; c.height = 728; const x = c.getContext("2d"), dark = "#182236", soft = "#6d7484", face = '-apple-system, "SF Pro Display", "Helvetica Neue", Inter, sans-serif';
  x.fillStyle = "#eceae4"; x.fillRect(0, 0, 1640, 728); x.fillStyle = "#1c46a8"; x.fillRect(0, 0, 1640, 112);
  const say = (t, a, b, s, w = 500, k = dark, gap = 0) => { x.font = `${w} ${s}px ${face}`; x.fillStyle = k; x.letterSpacing = gap + "px"; x.fillText(t, a, b); }, pair = (name, value, a, b, s = 46) => { say(name, a, b, 21, 500, soft, .6); say(value, a, b + s + 6, s, 600, dark, -s * .02); };
  x.fillStyle = "#fff"; x.save(); x.translate(56, 36); x.scale(1.9, 1.9); x.fill(new Path2D("M0 20C9 19 15 9 24 3 18 14 13 19 6 21Z")); x.restore(); say("Blue Air", 116, 72, 40, 650, "#fff", -.6); say("Boarding pass", 870, 70, 29, 500, "rgb(255 255 255 / .86)");
  say("HOM", 56, 262, 118, 700, dark, -4); say("CDG", 640, 262, 118, 700, dark, -4); say("Home", 60, 308, 26, 500, soft); say("Paris, Charles de Gaulle", 644, 308, 26, 500, soft); x.strokeStyle = "#a9b0bf"; x.lineWidth = 3; x.setLineDash([3, 11]); x.lineCap = "round"; x.beginPath(); x.moveTo(350, 222); x.lineTo(604, 222); x.stroke(); x.setLineDash([]); x.fillStyle = "#1c46a8"; x.save(); x.translate(500, 222); x.rotate(Math.PI / 2); x.scale(2.1, 2.1); x.fill(new Path2D("M0-15c1.500 0 2.200 2 2.200 4.500V-4.500L13 2.500V5.500L2.200 2V8.500L5.500 11.500V13.500L0 12-5.500 13.500V11.500L-2.200 8.500V2L-13 5.500V2.500L-2.200-4.500V-10.500C-2.200-13-1.500-15 0-15Z")); x.restore();
  pair("Date", "3 March", 60, 410); pair("Boarding", "9:05", 330, 410); pair("Departs", "9:40", 540, 410); pair("Gate", "B22", 740, 410); pair("Seat", "14A", 920, 410); pair("Flight", "318", 60, 560, 36); pair("Class", "Economy", 330, 560, 36); pair("Group", "3", 540, 560, 36);
  x.strokeStyle = "#b8b6ad"; x.lineWidth = 4; x.setLineDash([4, 14]); x.beginPath(); x.moveTo(1150, 130); x.lineTo(1150, 716); x.stroke(); x.setLineDash([]); say("CDG", 1200, 224, 74, 700, dark, -2); pair("Seat", "14A", 1200, 290, 40); pair("Gate", "B22", 1390, 290, 40);
  // The code to scan. It says nothing.
  x.fillStyle = dark; let seed = 11; const r = () => (seed = seed * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 30; i++) for (let j = 0; j < 30; j++) if (r() > .52 || i < 2 || j < 2) x.fillRect(1200 + i * 9.4, 410 + j * 9.4, 9.6, 9.6);
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 12; return map;
}
/// A notebook with a boarding card between its pages. They say what the evening is about.
export function papers() {
  const g = new THREE.Group(), cover = new THREE.MeshStandardMaterial({ color: 0x5c3222, roughness: .66, metalness: 0 }), page = new THREE.MeshStandardMaterial({ color: 0xb9b2a4, roughness: .95 });
  g.add(casts(mesh(slab(.98, 1.36, .022, .05, .007), cover, [0, .012, 0], [-Math.PI / 2, 0, 0]))); g.add(casts(mesh(slab(.93, 1.31, .075, .03, .004), page, [.012, .058, 0], [-Math.PI / 2, 0, 0]))); g.add(casts(mesh(slab(.98, 1.36, .022, .05, .007), cover, [0, .105, 0], [-Math.PI / 2, 0, 0])));
  g.add(glass.shade(.94, 1.3, .04, .16));
  // The band that holds it shut.
  g.add(mesh(new THREE.BoxGeometry(.034, .125, 1.375), new THREE.MeshStandardMaterial({ color: 0x0d1218, roughness: .7 }), [.34, .0605, 0]));
  const map = boarding();
  const card = casts(mesh(new THREE.BoxGeometry(1.02, .006, .453), [page, page, new THREE.MeshStandardMaterial({ map, roughness: .7, color: 0xc9c9c9 }), page, page, page], [.05, .1195, .02], [0, .32, 0])); g.add(card);
  return g;
}
