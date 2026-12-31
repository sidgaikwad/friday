// The shaders: the face of an app window, the laptop's screen, the pill, the star, and the light through the window.
import * as THREE from "three";

const box = "float box(vec2 p, vec2 half_, float r){ vec2 q = abs(p) - half_ + r; return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r; }";
const grain = "float grain(vec2 c){ return fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453) - .5; }";
const flat = "varying vec2 at; varying vec3 place; void main(){ at = uv; vec4 w = modelMatrix * vec4(position, 1.); place = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }";
const end = "\n#include <colorspace_fragment>\n";

/// The front of a floating window: frosted glass. What is behind it is blurred, and bent at the edge as a thick pane does. The edge catches the light from above, and lights up where the star is.
export function face(map, w, h, r) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { map: { value: map }, behind: { value: null }, whole: { value: new THREE.Vector2(1, 1) }, plain: { value: 0 }, size: { value: new THREE.Vector2(w, h) }, round: { value: r }, star: { value: new THREE.Vector3(0, -9, 0) }, light: { value: new THREE.Color(.55, .8, 1) }, glow: { value: 0 }, seen: { value: 1 }, dim: { value: 0 } },
    vertexShader: flat,
    fragmentShader: `uniform sampler2D map, behind; uniform vec2 size, whole; uniform float round, glow, seen, dim, plain; uniform vec3 star, light; varying vec2 at; varying vec3 place; ${box} ${grain}
      vec3 blurred(vec2 uv, float lod){
        vec2 one = exp2(lod) / whole * .75; vec3 c = textureLod(behind, uv, lod).rgb * 4.;
        c += (textureLod(behind, uv + one * vec2(1.6, .7), lod).rgb + textureLod(behind, uv + one * vec2(-1.6, -.7), lod).rgb + textureLod(behind, uv + one * vec2(.7, -1.6), lod).rgb + textureLod(behind, uv + one * vec2(-.7, 1.6), lod).rgb) * 2.;
        c += textureLod(behind, uv + one * vec2(2.6, -2.2), lod).rgb + textureLod(behind, uv + one * vec2(-2.6, 2.2), lod).rgb + textureLod(behind, uv + one * vec2(2.2, 2.6), lod).rgb + textureLod(behind, uv + one * vec2(-2.2, -2.6), lod).rgb;
        return c / 16.;
      }
      void main(){
        vec2 p = (at - .5) * size; float d = box(p, size * .5, round), px = fwidth(d), inside = 1. - smoothstep(-px, px * .2, d);
        vec4 t = texture2D(map, at);
        float far = distance(place, star), near = exp(-far * far * 1.5) * glow, wide = exp(-far * 1.15) * glow;
        vec3 c = vec3(.03, .035, .045);
        if (plain < .5) {
          vec2 way = normalize(vec2(dFdx(d), dFdy(d)) + 1e-6), uv = gl_FragCoord.xy / whole; float bend = pow(smoothstep(-.085, 0., d), 2.4);
          c = blurred(uv - way * bend * vec2(.030, .046), 3.5 - bend * 2.1);
          #ifdef TONE_MAPPING
          c = toneMapping(c);
          #endif
          // Smoked: darker below, so that the words stay easy to read.
          float grey = dot(c, vec3(.3, .55, .15)); c = mix(vec3(grey), c, 1.25) * mix(.30, .46, at.y) + mix(vec3(.010, .012, .017), vec3(.026, .030, .040), at.y);
          c *= 1. + bend * 1.1;
        }
        c += light * (near * .17 + wide * .045);
        c = mix(c, t.rgb, t.a * (1. - dim));
        float line = smoothstep(px * 2.2, 0., abs(d + px * 1.05)), rim = .07 + .50 * pow(at.y, 2.6) * (.55 + .45 * (1. - at.x)) + .16 * smoothstep(.4, 0., at.y) * at.x;
        c = mix(c, vec3(.86, .91, 1.), line * rim * .8);
        c += light * line * (near * 2.6 + wide * .9) + light * exp(d * 26.) * (near * .5 + wide * .13);
        c += grain(gl_FragCoord.xy) / 255.;
        gl_FragColor = vec4(c, inside * seen); ${end}
      }`,
  });
}

/// The soft dark under a thing that stands on the desk.
export function shade(w, h, r, spread, dark = .8) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w + spread * 2, h + spread * 2), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, toneMapped: false, uniforms: { size: { value: new THREE.Vector2(w, h) }, spread: { value: spread }, round: { value: r }, dark: { value: dark } }, vertexShader: flat,
    fragmentShader: `uniform vec2 size; uniform float spread, round, dark; varying vec2 at; varying vec3 place; ${box}
      void main(){ float d = box((at - .5) * (size + spread * 2.), size * .5, round), k = clamp(1. - d / spread, 0., 1.); gl_FragColor = vec4(0., 0., 0., dark * (d < 0. ? 1. : k * k * k)); }`,
  }));
  m.rotation.x = -Math.PI / 2; m.position.y = .003; m.renderOrder = -1; return m;
}

/// The laptop's screen, or the phone's: from one picture to the next.
export function screen(w, h, r) {
  return new THREE.ShaderMaterial({
    toneMapped: false, transparent: true,
    uniforms: { a: { value: null }, b: { value: null }, mixed: { value: 0 }, lit: { value: 0 }, size: { value: new THREE.Vector2(w, h) }, round: { value: r }, eye: { value: 0 } },
    vertexShader: flat,
    fragmentShader: `uniform sampler2D a, b; uniform float mixed, lit, round, eye; uniform vec2 size; varying vec2 at; varying vec3 place; ${box} ${grain}
      void main(){
        vec2 p = (at - .5) * size; float d = box(p, size * .5, round), px = fwidth(d);
        vec3 c = mix(texture2D(a, at).rgb, texture2D(b, at).rgb, mixed) * lit * 1.12;
        // The window of the room in the glass. It moves with your head.
        float x = at.x * 1.5 - at.y * .55 + eye, s = smoothstep(.62, .66, x) * smoothstep(1.02, .94, x) * smoothstep(.0, .9, at.y) + .45 * smoothstep(1.06, 1.09, x) * smoothstep(1.24, 1.2, x) * smoothstep(.1, 1., at.y);
        c += vec3(.42, .56, .82) * s * .034 + grain(gl_FragCoord.xy) / 255.;
        gl_FragColor = vec4(c, 1. - smoothstep(-px, 0., d)); ${end}
      }`,
  });
}

/// A see-through picture of the real pill.
export function pill() {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false, toneMapped: false,
    uniforms: { a: { value: null }, b: { value: null }, mixed: { value: 0 }, seen: { value: 0 }, press: { value: 0 } },
    vertexShader: flat,
    fragmentShader: `uniform sampler2D a, b; uniform float mixed, seen; varying vec2 at;
      void main(){
        vec4 x = texture2D(a, at), y = texture2D(b, at); x.rgb *= x.a; y.rgb *= y.a;
        // One goes as the other comes: never both half there.
        vec4 c = x * (1. - smoothstep(0., .62, mixed)) + y * smoothstep(.30, 1., mixed); float most = min(1., c.a);
        gl_FragColor = vec4(c.rgb / max(c.a, 1e-4), most * seen); ${end}
      }`,
  });
}

/// Friday's star as in the app: four points, 52 rays, a halo and a long thin cross of light.
export function star() {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, toneMapped: false,
    uniforms: { light: { value: new THREE.Color(.55, .8, 1) }, energy: { value: .3 }, turn: { value: 0 }, time: { value: 0 }, seen: { value: 0 } },
    vertexShader: flat,
    fragmentShader: `uniform vec3 light; uniform float energy, turn, time, seen; varying vec2 at; ${grain}
      float four(vec2 q, float r){ q = abs(q) / r; float f = pow(q.x + 1e-4, .56) + pow(q.y + 1e-4, .56); return 1. - smoothstep(1. - fwidth(f) * .75, 1. + fwidth(f) * .75, f); }
      void main(){
        vec2 u = (at - .5) * 100.; float r = length(u);
        float h = r / (16. * (.5 + .5 * energy)), halo = h < .4 ? mix(.5, .17, h / .4) : h < 1. ? mix(.17, 0., (h - .4) / .6) : 0.;
        halo = halo * .7 + .15 * exp(-r / 7.) + .035 * exp(-r / 15.);
        float across = exp(-abs(u.y) * 3.2) * pow(max(0., 1. - abs(u.x) / 42.), 2.4), down = exp(-abs(u.x) * 3.2) * pow(max(0., 1. - abs(u.y) / 26.), 2.4);
        vec3 c = light * halo + mix(light, vec3(1.), .3) * (across * .5 + down * .3);
        float turned = atan(u.y, u.x) * 8.276, one = floor(turned + .5), side = abs(turned - one), long_ = 21. * (.5 + .5 * abs(sin(one * 3.1))) * (.45 + .55 * abs(sin(time * 3.4 * (.5 + .5 * abs(sin(one * 3.1))) + one * 2.39))) * (3. + 13. * energy) / 16.;
        float ray = smoothstep(.5, .12, side * (1. + r * .02)) * smoothstep(long_, long_ * .3, r) * smoothstep(1., 4., r);
        c += mix(light, vec3(1.), .4) * ray * .42;
        float a = turn * 1.5708; vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * u;
        c += vec3(1.) * four(q, 3.6 + 2. * energy) + vec3(.4) * exp(-r / 1.6);
        c *= smoothstep(50., 32., r) * seen; c += grain(gl_FragCoord.xy) / 255. * step(.004, c.b);
        gl_FragColor = vec4(max(c, 0.), 1.); ${end}
      }`,
  });
}

/// What falls off the star while it flies.
export class Sparks {
  constructor(count = 150) {
    this.next = 0; this.count = count;
    const geometry = this.geometry = new THREE.BufferGeometry();
    for (const [name, size] of [["position", 3], ["speed", 3], ["born", 2]]) geometry.setAttribute(name, new THREE.BufferAttribute(new Float32Array(count * size).fill(name === "born" ? -99 : 0), size));
    this.points = new THREE.Points(geometry, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
      uniforms: { time: { value: 0 }, light: { value: new THREE.Color() }, tall: { value: 900 } },
      vertexShader: `attribute vec3 speed; attribute vec2 born; uniform float time, tall; varying float left, kind;
        void main(){ float age = (time - born.x) / (.7 + born.y * 1.1); left = age > 0. && age < 1. ? (1. - age) * (1. - age) : 0.; kind = step(.72, born.y);
          vec3 p = position + speed * age * (1. - .35 * age) - vec3(0., .16 * age * age, 0.); vec4 v = viewMatrix * vec4(p, 1.);
          gl_Position = projectionMatrix * v; gl_PointSize = left > 0. ? tall / -v.z * mix(.035, .085, kind) : 0.; }`,
      fragmentShader: `uniform vec3 light; varying float left, kind;
        void main(){ vec2 q = gl_PointCoord * 2. - 1.; vec2 f = pow(abs(q) + 1e-4, vec2(.56)); float a = mix(pow(max(0., 1. - length(q)), 1.7), 1. - smoothstep(.86, 1., f.x + f.y), kind);
          gl_FragColor = vec4(mix(light, vec3(1.), .45), a * left * .9); ${end} }`,
    }));
    this.points.frustumCulled = false;
  }
  add(at, time, much = 1) {
    const { position, speed, born } = this.geometry.attributes, i = this.next = (this.next + 1) % this.count, r = () => Math.random() - .5;
    position.setXYZ(i, at.x + r() * .06, at.y + r() * .06, at.z + r() * .06); speed.setXYZ(i, r() * .5 * much, r() * .5 * much, r() * .5 * much); born.setXY(i, time, Math.random());
    for (const one of [position, speed, born]) one.needsUpdate = true;
  }
}

/// The light of the moon through a window with six panes, and a twig in front of it. A light's own picture, so it falls on everything alike.
export function moonWindow() {
  const c = document.createElement("canvas"); c.width = c.height = 512;
  const g = c.getContext("2d"); g.fillStyle = "#000"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#fff";
  for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) g.fillRect(112 + x * 76, 96 + y * 82, 68, 74);
  // The twig
  g.strokeStyle = g.fillStyle = "rgba(0,0,0,.62)"; g.lineCap = "round";
  let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const grow = (x, y, a, long, wide) => {
    const X = x + Math.cos(a) * long, Y = y + Math.sin(a) * long; g.lineWidth = wide; g.beginPath(); g.moveTo(x, y); g.lineTo(X, Y); g.stroke();
    if (wide < 1.6) return;
    for (let i = 0; i < 4; i++) { const t = .25 + r() * .65; g.save(); g.translate(x + (X - x) * t, y + (Y - y) * t); g.rotate(a + (r() - .5) * 2.4); g.beginPath(); g.ellipse(9, 0, 10, 3.8, 0, 0, 7); g.fill(); g.restore(); }
    grow(X, Y, a + .1 + r() * .5, long * .78, wide * .72); grow(X, Y, a - .2 - r() * .6, long * .72, wide * .66);
  };
  grow(436, 470, -2.2, 86, 6); grow(430, 250, -2.7, 62, 4.5);
  // Soft, because the moon is small and the window is far. Three passes of a simple blur.
  const image = g.getImageData(0, 0, 512, 512), n = 512, from = new Float32Array(n * n), to = new Float32Array(n * n);
  for (let i = 0; i < n * n; i++) from[i] = image.data[i * 4];
  const pass = (a, b, dx, dy, k) => { for (let y = 0; y < n; y++) { for (let x = 0; x < n; x++) { let sum = 0; for (let j = -k; j <= k; j++) sum += a[Math.min(n - 1, Math.max(0, y + dy * j)) * n + Math.min(n - 1, Math.max(0, x + dx * j))]; b[y * n + x] = sum / (2 * k + 1); } } };
  for (const k of [3, 2]) { pass(from, to, 1, 0, k); pass(to, from, 0, 1, k); }
  for (let i = 0; i < n * n; i++) image.data[i * 4] = image.data[i * 4 + 1] = image.data[i * 4 + 2] = from[i];
  g.putImageData(image, 0, 0);
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.NoColorSpace; return map;
}
