// Lays a flat piece of the page exactly over four points, as if it were stuck on the thing in the room.
export function fit(w, h, [a, b, c, d]) {
  // From the upper left with the clock: a, b, c, d. Solved by hand for a rectangle that starts at 0, 0.
  const x1 = b[0] - c[0], x2 = d[0] - c[0], x3 = a[0] - b[0] + c[0] - d[0], y1 = b[1] - c[1], y2 = d[1] - c[1], y3 = a[1] - b[1] + c[1] - d[1], n = x1 * y2 - x2 * y1;
  const g = (x3 * y2 - x2 * y3) / n, k = (x1 * y3 - x3 * y1) / n;
  const m = [(b[0] - a[0] + g * b[0]) / w, (b[1] - a[1] + g * b[1]) / w, 0, g / w, (d[0] - a[0] + k * d[0]) / h, (d[1] - a[1] + k * d[1]) / h, 0, k / h, 0, 0, 1, 0, a[0], a[1], 0, 1];
  return `matrix3d(${m.map(v => +v.toFixed(9)).join()})`;
}
/// Is it turned to you?
export const facing = ([a, b, c]) => (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) > 60;
/// The same, for single points: from the flat piece to the page, and back again.
export function mapping(w, h, [a, b, c, d]) {
  const x1 = b[0] - c[0], x2 = d[0] - c[0], x3 = a[0] - b[0] + c[0] - d[0], y1 = b[1] - c[1], y2 = d[1] - c[1], y3 = a[1] - b[1] + c[1] - d[1], n = x1 * y2 - x2 * y1, g = (x3 * y2 - x2 * y3) / n, k = (x1 * y3 - x3 * y1) / n;
  const A = b[0] - a[0] + g * b[0], B = d[0] - a[0] + k * d[0], C = a[0], D = b[1] - a[1] + g * b[1], E = d[1] - a[1] + k * d[1], F = a[1];
  return {
    to: (x, y) => { const u = x / w, v = y / h, s = g * u + k * v + 1; return [(A * u + B * v + C) / s, (D * u + E * v + F) / s]; },
    from: (x, y) => { const p = A - x * g, q = B - x * k, r = x - C, s = D - y * g, t = E - y * k, m = y - F, n = p * t - q * s; return [(r * t - q * m) / n * w, (p * m - r * s) / n * h]; },
  };
}
