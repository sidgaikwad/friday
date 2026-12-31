// Solid things with soft edges, made from numbers. Lengths are in millimetres here; `mm` turns them into the room's units.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
export const mm = .011;

/// The outline of a rectangle with corners that start softly, as Apple's do. Always the same number of points, so outlines can be joined.
export function outline(w, h, r, { corner = 18, edge = 1, front = edge, circle = false } = {}) {
  const R = Math.min(circle ? r : r * 1.16, w / 2, h / 2), n = circle ? 2 : 2.32, x = w / 2, y = h / 2, all = [];
  const line = (a, b, count) => { for (let i = 1; i <= count; i++) all.push([a[0] + (b[0] - a[0]) * i / (count + 1), a[1] + (b[1] - a[1]) * i / (count + 1)]); };
  const bend = (cx, cy, sx, sy, turn) => { for (let i = 0; i <= corner; i++) { const a = i / corner * Math.PI / 2, c = Math.pow(Math.abs(Math.cos(a)), 2 / n), s = Math.pow(Math.abs(Math.sin(a)), 2 / n), [u, v] = turn ? [s, c] : [c, s]; all.push([cx + sx * R * u, cy + sy * R * v]); } };
  // From the lower right, against the clock. The lower edge is the one in front.
  bend(x - R, -y + R, 1, -1, true); line([x, -y + R], [x, y - R], edge);
  bend(x - R, y - R, 1, 1, false); line([x - R, y], [-x + R, y], edge);
  bend(-x + R, y - R, -1, 1, true); line([-x, y - R], [-x, -y + R], edge);
  bend(-x + R, -y + R, -1, -1, false); line([-x + R, -y], [x - R, -y], front);
  return all;
}

/// Joins outlines at different heights. Each list in `parts` is smooth in itself, and there is an edge between two lists. A step is [inset, z].
export function loft(w, h, r, parts, options = {}) {
  const { dent } = options, made = parts.map(steps => {
    const at = [], index = [], rings = steps.map(([inset, z]) => outline(w - inset * 2, h - inset * 2, Math.max(.05, r - inset), options).map(([x, y]) => [x, dent ? dent(x, y, z) : y, z])), n = rings[0].length;
    for (const ring of rings) for (const p of ring) at.push(...p);
    for (let i = 0; i + 1 < rings.length; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n; index.push(a, b, a + n, b, b + n, a + n); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(at, 3)); g.setIndex(index); g.computeVertexNormals(); g.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(at.length / 3 * 2), 2)); return g.toNonIndexed();
  });
  return merge(made);
}
/// A flat face within an outline, with holes in it.
export function face(points, z, holes = [], down = false) {
  const s = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y))); for (const hole of holes) s.holes.push(new THREE.Path(hole.map(([x, y]) => new THREE.Vector2(x, y))));
  const g = new THREE.ShapeGeometry(s); if (down) { const i = g.index.array; for (let k = 0; k < i.length; k += 3) [i[k], i[k + 1]] = [i[k + 1], i[k]]; g.computeVertexNormals(); }
  g.translate(0, 0, z); return g.toNonIndexed();
}
export const moved = (points, x, y) => points.map(([a, b]) => [a + x, b + y]);
export function merge(list) { const one = mergeGeometries(list.map(g => { g = g.index ? g.toNonIndexed() : g; for (const name of Object.keys(g.attributes)) if (!["position", "normal", "uv"].includes(name)) g.deleteAttribute(name); return g; })); for (const g of list) g.dispose(); return one; }
/// A quarter of a circle as steps, from the side to the face: how an edge is rounded.
export const round = (r, z, up = 1, n = 7, flat = 1) => Array.from({ length: n + 1 }, (_, i) => { const a = i / n * Math.PI / 2; return [r * (1 - Math.cos(a)), z - up * r * flat * (1 - Math.sin(a))]; });
/// A plate with soft edges on its upper side.
export function plate(w, h, r, deep, soft, options) { return merge([loft(w, h, r, [[[0, 0], [0, deep - soft]], round(soft, deep, 1, 4)], options), face(outline(w - soft * 2, h - soft * 2, Math.max(.05, r - soft), options), deep)]); }
