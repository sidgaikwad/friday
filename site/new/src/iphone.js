// An iPhone 18 Pro in burgundy, from its published size (71.9 by 150 by 8.75 mm, display 1206 by 2622 at 460 to the inch) and from photos.
import * as THREE from "three";
import { mm, outline, loft, face, merge, round, plate } from "./shape.js";
import { grain } from "./macbook.js";
import * as glass from "./glass.js";

const wide = 71.9, high = 150, deep = 8.75, corner = 12.9, lift = 36;
export const screenOf = { w: 1206 / 460 * 25.4, h: 2622 / 460 * 25.4 };
const mesh = (g, m, casts = false, takes = false) => { g.scale(mm, mm, mm); const one = new THREE.Mesh(g, m); one.castShadow = casts; one.receiveShadow = takes; return one; };

export class IPhone {
  constructor(screen) {
    const g = this.group = new THREE.Group(), body = this.body = new THREE.Group(); body.position.set(0, (high / 2 + lift) * mm, 0); body.rotation.x = -.22; g.add(body);
    const metal = new THREE.MeshPhysicalMaterial({ color: 0x6b383d, metalness: 1, roughness: .5, roughnessMap: grain(256, 160, 225), envMapIntensity: 1.5 }), pane = new THREE.MeshPhysicalMaterial({ color: 0x010102, roughness: .06, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: .9 });
    // Four thin lines in the frame let the radio through.
    metal.onBeforeCompile = s => {
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 at_;").replace("#include <begin_vertex>", "#include <begin_vertex>\nat_ = position;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 at_;").replace("#include <color_fragment>", `#include <color_fragment>\nfloat line_ = 1. - smoothstep(${(.42 * mm).toFixed(5)}, ${(.62 * mm).toFixed(5)}, abs(abs(at_.y) - ${(61.8 * mm).toFixed(5)})); diffuseColor.rgb *= 1. - .45 * line_;`)
        .replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\nmetalnessFactor *= 1. - .8 * line_;");
    };
    const options = { corner: 22 }, z = deep / 2, bend = [...round(2.9, -z, -1, 9).reverse(), ...round(2.9, z, 1, 9).slice(0, 7)];
    body.add(mesh(merge([loft(wide, high, corner, [bend], options), face(outline(wide - 5.8, high - 5.8, corner - 2.9, options), -z, [], true)]), metal, true));
    // The glass comes up out of the frame and bends over at its edge.
    const inset = round(2.9, z, 1, 9)[6], w = wide - inset[0] * 2, h = high - inset[0] * 2, r = corner - inset[0];
    body.add(mesh(merge([loft(w, h, r, [[[0, inset[1]], [.12, z - .38], [.42, z - .12], [.95, z]]], options), face(outline(w - 1.9, h - 1.9, r - .95, options), z)]), pane, true));
    this.face = mesh(face(outline(screenOf.w, screenOf.h, 9.6, options), 0), screen); this.face.position.z = (z + .03) * mm; body.add(this.face);
    const slit = mesh(plate(13.5, .55, .27, .05, .02, { corner: 4 }), new THREE.MeshStandardMaterial({ color: 0x17171a, roughness: .9 })); slit.position.set(0, (high / 2 - 1.75) * mm, (z - .02) * mm); body.add(slit);
    // Left: action, louder, quieter. Right: the side button, and the camera's, which lies flat. Millimetres from the top.
    const button = (side, from, to, out = .55, high_ = 3.3) => { const long = to - from, k = plate(long, high_, high_ / 2, out + .5, .3, { corner: 8 }); k.rotateZ(Math.PI / 2); k.rotateY(side * Math.PI / 2); const one = mesh(k, metal, true); one.position.set(side * (wide / 2 - .5) * mm, (high / 2 - (from + to) / 2) * mm, 0); body.add(one); };
    button(-1, 30.6, 37.6); button(-1, 42.9, 53.6); button(-1, 57, 67.7); button(1, 46.6, 64.2); button(1, 88.5, 105.5, .08, 3.6);
    this.back(body, metal, options);
    // A stand of aluminium. Its magnet holds the phone from behind.
    const silver = new THREE.MeshPhysicalMaterial({ color: 0xb9bcc2, metalness: 1, roughness: .42, envMapIntensity: 1.1 }), foot = mesh(plate(62, 62, 31, 4.2, .9, { corner: 28, circle: true }), silver, true, true); foot.rotation.x = -Math.PI / 2; foot.position.set(0, 0, -.16); g.add(foot);
    const post = mesh(new THREE.CylinderGeometry(4.6, 4.6, high * .44 + lift, 28).translate(0, (high * .44 + lift) / 2, 0), silver, true, true); post.position.z = -24 * mm; g.add(post);
    // Its round head holds the phone from behind.
    const back = merge([plate(54, 54, 27, 5.4, 1.2, { corner: 30, circle: true }), new THREE.CylinderGeometry(9, 9, 12, 32).rotateX(Math.PI / 2).translate(0, 0, 8)]); back.rotateY(Math.PI); const arm = mesh(back, silver, true, true); arm.position.set(0, -14 * mm, (-deep / 2 - .1) * mm); body.add(arm);
    const under = glass.shade(.62, .62, .31, .2, .9); under.position.z = -.16; g.add(under);
  }
  /// The back, for when it turns around: the raised plate with its three cameras, and the glass under it. No maker's mark.
  back(body, metal, options) {
    const put = (g, m, x = 0, y = 0, z = 0) => { g.rotateY(Math.PI); const one = mesh(g, m, true, true); one.position.set(x * mm, y * mm, z * mm); body.add(one); return one; }, z = -deep / 2;
    const dull = new THREE.MeshPhysicalMaterial({ color: 0x3d1c20, metalness: .4, roughness: .46, envMapIntensity: 1.1 }), black = new THREE.MeshPhysicalMaterial({ color: 0x030304, roughness: .12, clearcoat: 1, clearcoatRoughness: .03 }), lens = new THREE.MeshPhysicalMaterial({ color: 0x0c1024, roughness: .04, metalness: .4, clearcoat: 1, envMapIntensity: 1.6 });
    // The plate rises softly out of the frame.
    const rise = Array.from({ length: 9 }, (_, i) => { const t = i / 8, e = t * t * (3 - 2 * t); return [t * 3.2, e * 2.5]; });
    put(merge([loft(66.5, 42.5, 11.2, [rise], options), face(outline(66.5 - 6.4, 42.5 - 6.4, 8, options), 2.5)]), metal, 0, 50.4, z + .1);
    put(plate(63, 90, 9.4, .28, .16, options), dull, 0, -21.4, z + .1);
    for (const [x, y] of [[-19.6, 60.2], [-19.6, 41.2], [-2.6, 50.7]]) {
      put(merge([loft(17.2, 17.2, 8.6, [[[0, 0], [0, 1.5]], [[0, 1.5], [.18, 1.8], [.5, 1.95], [1.25, 1.95]], [[1.25, 1.95], [1.4, 1.5]]], { corner: 14, circle: true })]), metal, -x, y, z - 2.3);
      put(new THREE.CylinderGeometry(7.3, 7.3, 1.5, 48).rotateX(Math.PI / 2), black, -x, y, z - 3.1); put(new THREE.CircleGeometry(3.4, 40), lens, -x, y, z - 3.87); put(new THREE.RingGeometry(3.4, 3.75, 40), new THREE.MeshStandardMaterial({ color: 0x2b2b33, metalness: .8, roughness: .3 }), -x, y, z - 3.88);
    }
    put(new THREE.CircleGeometry(3.3, 40), new THREE.MeshPhysicalMaterial({ color: 0xe8e2d2, roughness: .35, clearcoat: 1 }), -21.5, 60.4, z - 2.46); put(new THREE.CircleGeometry(3.3, 40), black, -21.5, 41.2, z - 2.46); put(new THREE.CircleGeometry(.62, 20), black, -21.5, 50.6, z - 2.46);
  }
  corners() { const w = screenOf.w * mm / 2, h = screenOf.h * mm / 2; return [[-w, h], [w, h], [w, -h], [-w, -h]].map(([x, y]) => this.face.localToWorld(new THREE.Vector3(x, y, .001))); }
}
