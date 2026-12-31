// How the page is shared between the desk and the kitchen, in points of the page. Small on purpose: the page needs it before the 3D is there.
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = x => x * x * (3 - 2 * x), lerp = (a, b, t) => a + (b - a) * t;
export const isTall = (w, h) => w / h < 1.05;
/// `split`: 0 is the desk alone, 1 is both. `share`: how much the kitchen takes. The kitchen is at the left; on a tall page it is above. `free`: what the bar at the top, the pill at the bottom and, on a tall page, the headline need.
/// `u`: how many points one unit of the room takes. The Mac's screen is 3.2 units wide.
export function plan(w, h, { split, share, free }) {
  const tall = isTall(w, h), [top, low, said = 0] = free, room = h - top - low, whole = tall ? h - low * .55 : w, E = whole * share, edge = E * split;
  if (!tall) { const left = lerp(w * .315, E, split), wide = w - left, u = Math.min(wide * .53 / 3.44, room * .222); return { edge, E, desk: { x: left + wide * .50, y: top + room - u * 1.98 - 4, u, left, wide, top, room }, table: { x: edge - E * .5, y: top + room * .50, u: Math.min(room * .88 / 1.70, E * .60 / .79) } }; }
  const up = lerp(Math.min(Math.max(top + room * .34, said), h - low - 210), edge + 8, split), high = h - low - up, u = Math.min(w * .94 / lerp(4.62, 3.9, split), high * .40 / 1.8);
  return { edge, E, desk: { x: w * lerp(.60, .54, split), y: up + high * .60, u, left: 0, wide: w, top: up, room: high }, table: { x: w * .5, y: edge - E * .5 + top * .36, u: Math.min((E - top - 14) / 1.62, w * .60 / .79) } };
}
