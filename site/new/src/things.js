// What else is in the room: the desk, the wall, and a notebook with a boarding card. All of it is made here, from numbers.
import * as THREE from "three";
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
  const m = mesh(new THREE.PlaneGeometry(22, 11), new THREE.MeshStandardMaterial({ color: 0x4b4d50, roughness: 1, bumpMap: plaster, bumpScale: 1.6, envMapIntensity: .22 }), [0, 4.4, -3.3]);
  m.receiveShadow = true; return m;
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
