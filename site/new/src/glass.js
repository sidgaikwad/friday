// Two shaders: the soft dark under a thing, and the moon through the window.
import * as THREE from "three";
const box = "float box(vec2 p, vec2 half_, float r){ vec2 q = abs(p) - half_ + r; return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r; }";
const flat = "varying vec2 at; varying vec3 place; void main(){ at = uv; vec4 w = modelMatrix * vec4(position, 1.); place = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }";

/// The soft dark under a thing that stands on the desk.
export function shade(w, h, r, spread, dark = .8) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w + spread * 2, h + spread * 2), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, toneMapped: false, uniforms: { size: { value: new THREE.Vector2(w, h) }, spread: { value: spread }, round: { value: r }, dark: { value: dark } }, vertexShader: flat,
    fragmentShader: `uniform vec2 size; uniform float spread, round, dark; varying vec2 at; varying vec3 place; ${box}
      void main(){ float d = box((at - .5) * (size + spread * 2.), size * .5, round), k = clamp(1. - d / spread, 0., 1.); gl_FragColor = vec4(0., 0., 0., dark * (d < 0. ? 1. : k * k * k)); }`,
  }));
  m.rotation.x = -Math.PI / 2; m.position.y = .003; m.renderOrder = -1; return m;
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
