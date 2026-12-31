// Draws the desk's wood and the wall's plaster, from numbers alone. `bun tools/surfaces.js <folder>` writes them there.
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

// Smoked oak in boards along x: the colour in red, green and blue. Its darkness also makes the shine uneven.
draw("wood", 2048, 1024, (u, v) => {
  const board = Math.floor(v * 4), inBoard = v * 4 - board, own = hash(board, 3, 9), slide = own * 7;
  const bend = many(u * 3 + slide, v * 4, 3, 4, 20 + board, 3) - .5;
  const rings = Math.sin((inBoard * 5.5 + bend * 5.2 + own * 6) * 6.283) * .5 + .5;
  const fibre = many(u * 8, v * 240, 8, 240, 40, 3), pore = many(u * 26, v * 420, 26, 420, 60, 2), cloud = many(u * 4, v * 6, 4, 6, 80, 4);
  let light = .30 + .16 * (own - .5) + .10 * (rings - .5) * (.5 + fibre) + .12 * (fibre - .5) + .16 * (cloud - .5);
  light -= .30 * Math.max(0, pore - .62) * 2.2;
  const seam = Math.min(inBoard, 1 - inBoard) * 256; light *= seam < 1.6 ? .35 + .3 * seam : 1;
  return [light * 1.06, light * .80, light * .60];
});

// Plaster: how high it is, in grey.
draw("plaster", 1024, 1024, (u, v) => {
  const wide = many(u * 5, v * 5, 5, 5, 7, 4), trowel = many(u * 9 + wide * 2, v * 26, 9, 26, 17, 4), grit = many(u * 190, v * 190, 190, 190, 27, 2);
  const h = .5 + .5 * (wide - .5) + .34 * (trowel - .5) + .20 * (grit - .5);
  return [h, h, h];
});
