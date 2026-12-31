// Lays a flat piece of the page exactly over four points, as if it were stuck on the thing in the picture. Four points always go from the upper left with the clock.
/// The nine numbers that take the square from 0 to 1 to four points.
function square([a, b, c, d]) {
  const x1 = b[0] - c[0], x2 = d[0] - c[0], x3 = a[0] - b[0] + c[0] - d[0], y1 = b[1] - c[1], y2 = d[1] - c[1], y3 = a[1] - b[1] + c[1] - d[1], n = x1 * y2 - x2 * y1, g = (x3 * y2 - x2 * y3) / n, k = (x1 * y3 - x3 * y1) / n;
  return [b[0] - a[0] + g * b[0], d[0] - a[0] + k * d[0], a[0], b[1] - a[1] + g * b[1], d[1] - a[1] + k * d[1], a[1], g, k, 1];
}
const times = (m, n) => [0, 3, 6].flatMap(r => [0, 1, 2].map(c => m[r] * n[c] + m[r + 1] * n[c + 3] + m[r + 2] * n[c + 6]));
const undo = ([a, b, c, d, e, f, g, h, i]) => [e * i - f * h, c * h - b * i, b * f - c * e, f * g - d * i, a * i - c * g, c * d - a * f, d * h - e * g, b * g - a * h, a * e - b * d];
const css = m => { const s = m[8]; return `matrix3d(${[m[0], m[3], 0, m[6], m[1], m[4], 0, m[7], 0, 0, s, 0, m[2], m[5], 0, s].map(v => +(v / s).toFixed(9)).join()})`; };
/// From four points to four others, and the same as a transform.
export const proj = (from, to) => times(square(to), undo(square(from)));
/// For a picture in which something has its corners at `q`: brings those corners to where `goal` takes the square.
export const after = (goal, q) => css(times(goal, undo(square(q))));
export const fit = (w, h, q) => { const [a, b, c, d, e, f, g, k] = square(q); return css([a / w, b / h, c, d / w, e / h, f, g / w, k / h, 1]); };
/// Is it turned to you?
export const facing = ([a, b, c]) => (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) > 60;
/// The same, for single points: from the flat piece to the page, and back again.
export function mapping(w, h, q) {
  const m = square(q), n = undo(m), go = (m, x, y) => { const s = m[6] * x + m[7] * y + m[8]; return [(m[0] * x + m[1] * y + m[2]) / s, (m[3] * x + m[4] * y + m[5]) / s]; };
  return { to: (x, y) => go(m, x / w, y / h), from: (x, y) => { const [a, b] = go(n, x, y); return [a * w, b * h]; } };
}
