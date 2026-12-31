// Draws the wall's plaster, from numbers alone. `bun tools/surfaces.js <folder>` writes it there. The wood is drawn while the page runs, see src/wood.js.
import { writeFileSync } from "fs";
const out = process.argv[2] ?? ".";

const hash = (x, y, s) => { let h = (x * 374761393 + y * 668265263 + s * 1274126177) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/// Noise that repeats after `px` and `py`, so that the edges meet.
function noise(x, y, px, py, s) {
  const X = Math.floor(x), Y = Math.floor(y), u = x - X, v = y - Y, f = u * u * u * (u * (u * 6 - 15) + 10), g = v * v * v * (v * (v * 6 - 15) + 10), m = (a, n) => ((a % n) + n) % n;
  const at = (i, j) => hash(m(X + i, px), m(Y + j, py), s);
  return (at(0, 0) * (1 - f) + at(1, 0) * f) * (1 - g) + (at(0, 1) * (1 - f) + at(1, 1) * f) * g;
}
const many = (x, y, px, py, s, n) => { let sum = 0, a = .5, all = 0; for (let i = 0; i < n; i++) { sum += a * noise(x, y, px, py, s + i); all += a; a *= .5; x *= 2; y *= 2; px *= 2; py *= 2; } return sum / all; };

function draw(name, w, h, at) {
  const data = Buffer.alloc(w * h * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = at(x / w, y / h); for (let i = 0; i < 3; i++) data[(y * w + x) * 3 + i] = Math.max(0, Math.min(255, Math.round(c[i] * 255))); }
  writeFileSync(`${out}/${name}.ppm`, Buffer.concat([Buffer.from(`P6\n${w} ${h}\n255\n`), data]));
}

// Plaster: how high it is, in grey.
draw("plaster", 1024, 1024, (u, v) => {
  const wide = many(u * 5, v * 5, 5, 5, 7, 4), trowel = many(u * 9 + wide * 2, v * 26, 9, 26, 17, 4), grit = many(u * 190, v * 190, 190, 190, 27, 2);
  const h = .5 + .5 * (wide - .5) + .34 * (trowel - .5) + .20 * (grit - .5);
  return [h, h, h];
});
