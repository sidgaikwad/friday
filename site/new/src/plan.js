// How the page is shared between the desk and the kitchen, in points of the page. Small on purpose: the page needs it before the desk answers.
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = x => x * x * (3 - 2 * x), lerp = (a, b, t) => a + (b - a) * t;
export const isTall = (w, h) => w / h < 1.05;
/// `split`: 0 is the desk alone, 1 is both. `share`: how much the kitchen takes. The Mac is at the left and the kitchen with the iPhone at the right, because most people hold their phone in the right hand; on a tall page the kitchen is above. `edge`: where the wall between them stands. `free`: what the bar at the top, the pill at the bottom and, on a tall page, the headline need.
/// `solo`: the task needs nothing but the iPhone, so the kitchen takes the whole page. There the iPhone stands on the counter, with the can at its left; both together are in the middle.
/// `u`: how many points one unit of the room takes. The Mac's screen is 3.2 units wide. It is never so small that a picture would end before the page does, but for the left side of a low and very wide page, where the wall fades into the dark.
export function plan(w, h, { split, share, free, solo }) {
  const tall = isTall(w, h), [top, low, said = 0] = free, room = h - top - low, whole = tall ? h - low * .55 : w;
  if (solo) {
    const all = plan(w, h, { split, share: tall ? .60 : .45, free }), y = top + room * (tall ? .52 : .53), u = tall ? Math.max(Math.min(room * .90 / 1.70, w * .94 / 1.28), w * .62 / 1.75, w * .5 / 1.45, y / 2, (h - y) / 2.2) : Math.max(Math.min(room * .83 / 1.70, w * .8 / 1.82), w * .62 / 4.3, w * .5 / 2.7, y / 1.95, (h - y) / 1.55), edge = tall ? h * split : w * (1 - split), x = tall ? Math.min(w * .5 + .30 * u, w - .42 * u - 12) : w * .5 + .44 * u;
    return { edge, E: tall ? h : w, desk: all.desk, table: tall ? { x, y: edge - h + y, u } : { x: edge + x, y, u } };
  }
  const E = whole * share, edge = tall ? E * split : w - E * split;
  if (!tall) { const left = lerp(w * .315, 0, split), wide = edge - left, u = Math.max(Math.min(wide * .53 / 3.44, room * .222), (left + wide * .5) / 13, wide * .5 / 5.9, (low + 6) / 1.6); return { edge, E, desk: { x: left + wide * .50, y: top + room - u * 1.98 - 4, u, left, wide, top, room }, table: { x: edge + E * .5, y: top + room * .50, u: Math.max(Math.min(room * .88 / 1.70, E * .60 / .79), E * .5 / 2.2) } }; }
  const up = lerp(Math.min(Math.max(top + room * .34, said), h - low - 210), edge + 8, split), high = h - low - up, x = w * lerp(.398, .46, split), y = up + high * .60, u = Math.max(Math.min(w * .97 / lerp(5.06, 3.9, split), high * .40 / 1.8), x / 6.2, (w - x) / 7.3, (h - y) / 6.2);
  return { edge, E, desk: { x, y, u, left: 0, wide: w, top: up, room: high }, table: { x: w * .53, y: edge - E * .5 + top * .36, u: Math.max(Math.min((E - top - 14) / 1.62, w * .60 / .79), w * .53 / 2.4) } };
}
