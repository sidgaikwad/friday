// A picture of a room, laid so that the place it looks at is where the page wants it.
import { desk } from "./places.js";
const px = v => v.toFixed(2) + "px";
/// The place at which each part of a picture begins and ends, for a page that is wide or tall.
export const boxOf = tall => tall ? desk.tall : desk.wide;
/// Gives a picture its size once, so that afterwards it only has to be moved. `box`: how far it goes to the left, right, up and down of that place, in units; `u`: how many points of the page one unit takes.
export function size(el, box, u) { el.u = u; el.box = box; el.style.width = px((box[0] + box[1]) * u); el.style.height = px((box[2] + box[3]) * u); for (const c of el.children) if (c.at) Object.assign(c.style, { left: px((c.at[0] + box[0]) * u), top: px((c.at[1] + box[2]) * u), width: px(c.at[2] * u), height: px(c.at[3] * u) }); }
export function lay(el, p) { const ends = p.x - el.box[0] * p.u > 1; if (el.ends !== ends) el.classList.toggle("ends", el.ends = ends); const v = `translate3d(${px(p.x - el.box[0] * p.u)}, ${px(p.y - el.box[2] * p.u)}, 0) scale(${(p.u / el.u).toFixed(5)})`; if (el.last !== v) el.style.transform = el.last = v; }
