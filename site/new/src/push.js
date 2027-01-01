// The way back. While the next part comes up like a sheet, the Mac, the iPhone and the cards go back over the table, and the room stays where it is.
// They don't just get smaller: everything that is pushed straight back over a table runs to one point far behind the wall, so it gets smaller towards that point. What is nearer to you gets smaller faster. So the cards go first, then the iPhone, then the Mac.
import { away } from "./away.js";
import { clamp, smooth } from "./plan.js";
/// How much smaller each gets, and when it starts.
const ways = { cards: [.27, 0], phone: [.235, .02], mac: [.21, .045] };
/// Most of the way comes first, while you still see them above the sheet.
const far = c => 1 - (1 - c) ** 2;

export class Push {
  /// `groups`: what goes back, by name. Elements that fill the page run to the point directly; the pictures on the desk know where it is in their own measure.
  constructor(groups) { this.groups = groups; this.in = 0; this.last = {}; }
  /// Where the point is, in points of the page. `desk`: where the desk is laid.
  aim(desk) { const key = `${desk.x.toFixed(1)}px ${(desk.y + away.far[1] * desk.u).toFixed(1)}px`; if (key === this.at) return; this.at = key; for (const all of Object.values(this.groups)) for (const e of all) if (!e.at) e.style.transformOrigin = key; }
  /// `cover`: how far the sheet has come up. `split`, `carry`: while the iPhone is away or the kitchen is open, things are not where they belong, so they stay.
  /// The cut-outs come a little after the page. If somebody is already scrolling then, the way back begins softly.
  frame(step, cover, { split, carry, ready }) {
    if (ready && this.in < 1) this.in = cover > 0 ? Math.min(1, this.in + step * 2.5) : 1; const free = smooth(this.in) * (1 - smooth(clamp(split * 3))), on = cover > 0;
    for (const [name, [much, late]] of Object.entries(ways)) {
      const k = far(clamp((cover - late) / (1 - late))) * much * free * (name === "phone" ? 1 - clamp(carry * 8) : 1), v = on && k ? `scale(${(1 - k).toFixed(5)})` : ""; if (this.last[name] === v) continue; this.last[name] = v; for (const e of this.groups[name]) e.style.transform = v;
    }
  }
}
