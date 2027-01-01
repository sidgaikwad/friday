// How the page is shared between the desk and the kitchen, in points of the page. Small on purpose: the page needs it before the desk answers.
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = x => x * x * (3 - 2 * x), lerp = (a, b, t) => a + (b - a) * t;
export const isTall = (w, h) => w / h < 1.05;
/// A phone on its side: wide, and so low that every line counts. style.css asks the same.
export const isLow = (w, h) => !isTall(w, h) && h <= 520;
/// `split`: 0 is the desk alone, 1 is both. `share`: how much the kitchen takes. The Mac is at the left and the kitchen with the iPhone at the right, because most people hold their phone in the right hand; on a tall page the kitchen is above. `edge`: where the wall between them stands. `free`: what the bar at the top, the pill at the bottom and, on a tall page, the headline need.
/// `solo`: the task needs nothing but the iPhone, so the kitchen takes the whole page. There the iPhone stands on the counter, with the can at its left; both together are in the middle.
/// While nothing runs, the Mac and the iPhone stand a little closer. From there the scrolling pushes them back: see `mark` in src/page.js.
/// `u`: how many points one unit of the room takes. The Mac's screen is 3.2 units wide. It is never so small that a picture would end before the page does, but for the left side of a low and very wide page, where the wall fades into the dark.
export function plan(w, h, { split, share, free, solo, near = 0, needs = 360 }) {
  if (isLow(w, h)) return lying(w, h, { split, share, free, solo, near, needs });
  const tall = isTall(w, h), [top, low, said = 0] = free, room = h - top - low, whole = tall ? h - low * .55 : w;
  if (solo) {
    const all = plan(w, h, { split, share: tall ? .60 : .45, free }), y = top + room * (tall ? .52 : .53), u = tall ? Math.max(Math.min(room * .90 / 1.70, w * .94 / 1.28), w * .62 / 1.75, w * .5 / 1.45, y / 2, (h - y) / 2.2) : Math.max(Math.min(room * .83 / 1.70, w * .8 / 1.82), w * .62 / 4.3, w * .5 / 2.7, y / 1.95, (h - y) / 1.55), edge = tall ? h * split : w * (1 - split), x = tall ? Math.min(w * .5 + .30 * u, w - .42 * u - 12) : w * .5 + .44 * u;
    if (tall && near) return { edge, E: h, desk: all.desk, table: closer({ x, y: edge - h + y, u }, { near, needs, w, high: room - 4, low: edge - h + top + room + 4 }) };
    return { edge, E: tall ? h : w, desk: all.desk, table: tall ? { x, y: edge - h + y, u } : { x: edge + x, y, u } };
  }
  const E = whole * share, edge = tall ? E * split : w - E * split;
  if (!tall) { const left = lerp(w * .315, 0, split), wide = edge - left, u = Math.max(Math.min(wide * lerp(.555, .53, split) / 3.44, room * lerp(.238, .222, split)), (left + wide * .5) / 13, wide * .5 / 5.9, (low + 6) / 1.6); return { edge, E, desk: { x: left + wide * .50, y: top + room - u * 1.98 - 4, u, left, wide, top, room }, table: { x: edge + E * .5, y: top + room * .50, u: Math.max(Math.min(room * .88 / 1.70, E * .60 / .79), E * .5 / 2.2) } }; }
  const up = lerp(Math.min(Math.max(top + room * .34, said), h - low - 210), edge + 8, split), high = h - low - up, x = w * lerp(.398, .46, split), y = up + high * .60, u = Math.max(Math.min(w * .97 / lerp(5.06, 3.9, split), high * .40 / 1.8), x / 6.2, (w - x) / 7.3, (y - edge) / 7.4, (h - y) / 6.2);
  return { edge, E, desk: { x, y, u, left: 0, wide: w, top: up, room: high }, table: closer({ x: w * .53, y: edge - E * .5 + top * .36, u: Math.max(Math.min((E - top - 14) / 1.62, w * .60 / .79), w * .53 / 2.4) }, { near, needs, w, high: E - top - 4, low: edge - 16 }) };
}
/// On a phone the drawn iPhone is small. While it asks, we go closer, until its buttons are big enough for a finger. `needs`: how much of its screen the question takes, in points of the iPhone. `high`: the room for that. `low`: where the iPhone ends then.
function closer(at, { near, needs, w, high, low }) { const u = Math.max(at.u, Math.min(high / needs * 394, w * .90 / .80)); return near ? { x: lerp(at.x, w * .5, u > at.u ? near : 0), y: lerp(at.y, u > at.u ? low - .80 * u : at.y, near), u: lerp(at.u, u, near) } : at; }
/// On its side the words keep the left, the Mac and the iPhone get the right, and the pill lies under the Mac alone, so that the kitchen has the whole height.
function lying(w, h, { split, share, free, solo, near = 0, needs = 360 }) {
  const [top, low, , side = 20] = free, room = h - top - low, high = h - top - 10, E = w * (solo ? .45 : share), edge = w - (solo ? w : E) * split, left = lerp(side + Math.min(384, w * .29) + 14, 0, split), wide = lerp(w - side, solo ? w * .55 : edge, split) - left, long = lerp(4.67, 3.34, split), u = Math.max(Math.min((wide - 8) / long, (room - 4) / 2.16), wide * .5 / 5.4);
  const whole = Math.max(high / 1.66, w * .67 / (solo ? 4.2 : 9)), close = Math.max(whole, Math.min(high / needs * 394, (solo ? w * .5 : E - side) * .84 / .76)), k = lerp(whole, close, near), y = lerp(top + high * .5, h - 10 - .80 * close, near);
  return { edge, E: solo ? w : E, desk: { x: left + (wide - long * u) / 2 + 1.65 * u, y: top + 2 + 1.142 * u, u, left, wide, top, room }, table: { x: edge + (solo ? w * .67 : (E - side * .6) * .5), y, u: k } };
}
