// What else is in the room: the desk, the wall, and a notebook, and the iPhone's stand. All of it is made here, from numbers.
import * as THREE from "three";
import { City } from "./city.js";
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
    this.mesh = mesh(new THREE.PlaneGeometry(17, 20), material, [0, 0, 6.6], [-Math.PI / 2, 0, 0]);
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

/// A postcard from Paris: the same evening as behind the big table, in a white frame.
export function postcard() {
  const c = document.createElement("canvas"), w = 1000, h = 664; c.width = w; c.height = h; const x = c.getContext("2d"), photo = document.createElement("canvas"); for (const [k, v] of [["clientWidth", 940], ["clientHeight", 604]]) Object.defineProperty(photo, k, { value: v }); new City(photo).draw({ day: .06, soft: .04 }); x.fillStyle = "#efece4"; x.fillRect(0, 0, w, h); x.drawImage(photo, 30, 30, 940, 604);
  x.fillStyle = "#fff"; x.font = "600 118px Georgia, serif"; x.letterSpacing = "-4px"; x.shadowColor = "rgb(20 20 50 / .5)"; x.shadowBlur = 26; x.fillText("Paris", 72, 168); const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 12; return map;
}
/// A notebook with a postcard on it.
export function papers() {
  const g = new THREE.Group(), cover = new THREE.MeshStandardMaterial({ color: 0x5c3222, roughness: .66, metalness: 0 }), page = new THREE.MeshStandardMaterial({ color: 0xb9b2a4, roughness: .95 });
  g.add(casts(mesh(slab(.98, 1.36, .022, .05, .007), cover, [0, .012, 0], [-Math.PI / 2, 0, 0]))); g.add(casts(mesh(slab(.93, 1.31, .075, .03, .004), page, [.012, .058, 0], [-Math.PI / 2, 0, 0]))); g.add(casts(mesh(slab(.98, 1.36, .022, .05, .007), cover, [0, .105, 0], [-Math.PI / 2, 0, 0])));
  g.add(glass.shade(.94, 1.3, .04, .16));
  // The band that holds it shut.
  g.add(mesh(new THREE.BoxGeometry(.034, .125, 1.375), new THREE.MeshStandardMaterial({ color: 0x0d1218, roughness: .7 }), [.34, .0605, 0]));
  const map = postcard();
  const card = casts(mesh(new THREE.BoxGeometry(.78, .006, .518), [page, page, new THREE.MeshStandardMaterial({ map, roughness: .7, color: 0xc9c9c9 }), page, page, page], [.05, .1195, .02], [0, .32, 0])); g.add(card);
  return g;
}

/// The iPhone's stand: a heavy foot, a thin arm, and a round holder behind its back. You see it whole only when the iPhone is away.
export function stand() {
  const g = new THREE.Group(), metal = new THREE.MeshPhysicalMaterial({ color: 0x9a9da4, metalness: 1, roughness: .38, envMapIntensity: 1.1 }), dark = new THREE.MeshPhysicalMaterial({ color: 0x15171c, roughness: .5, clearcoat: .3, clearcoatRoughness: .3 }), lean = -.235;
  const turned = (points, n = 72) => new THREE.LatheGeometry([...points].reverse().map(p => new THREE.Vector2(...p)), n);
  g.add(casts(mesh(turned([[0, .062], [.36, .062], [.385, .055], [.40, .038], [.40, .010], [.392, 0], [0, 0]]), metal, [0, 0, -.20]))); const under = glass.shade(.74, .74, .37, .22); under.position.z = -.20; g.add(under);
  const way = new THREE.CatmullRomCurve3([[0, .04, -.36], [0, .34, -.385], [0, .74, -.345], [0, .985, -.225], [0, 1.015, -.12]].map(p => new THREE.Vector3(...p))); g.add(casts(mesh(new THREE.TubeGeometry(way, 48, .034, 16), metal)));
  const puck = new THREE.Group(); puck.position.set(0, .985, 0); puck.rotation.x = lean; const round = (r, deep, z, m, soft = .012) => { const one = casts(mesh(turned([[0, deep], [r - soft, deep], [r, deep - soft], [r, soft], [r - soft, 0], [0, 0]]), m)); one.rotation.x = Math.PI / 2; one.position.z = z; puck.add(one); };
  round(.31, .06, -.118, metal); round(.282, .012, -.060, dark, .004); const ring = mesh(new THREE.RingGeometry(.206, .236, 64), new THREE.MeshPhysicalMaterial({ color: 0xc8ccd4, metalness: .9, roughness: .3 }), [0, 0, -.0465]); puck.add(ring); g.add(puck); return g;
}
