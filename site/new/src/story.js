// The trip as a clock: every moment is worked out from the time alone, so any of them can be stopped and looked at.
// Nothing here draws. `at(t)` says where the star is, how far each app is, and what the pill and the laptop show.

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const part = (t, from, to) => clamp((t - from) / (to - from));
export const smooth = x => x * x * x * (x * (x * 6 - 15) + 10);
export const out = x => 1 - (1 - x) ** 4;
const inOut = x => x < .5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2;

/// Which app, which of its steps, and how many seconds the work takes to watch.
const steps = [["web", 0, 1.8], ["web", 1, 1.7], ["calendar", 0, .9], ["calendar", 1, .9], ["notes", 0, 1.9], ["calendar", 2, .9], ["reminders", 0, .85], ["reminders", 1, .85], ["whatsapp", 0, 1.6]];
export const opened = 1.5, heard = 4.1;
const fly = .62;

const plan = [];
let clock = heard;
steps.forEach(([pane, i, long], k) => {
  const same = k && steps[k - 1][0] === pane, flight = same ? .42 : fly;
  plan.push({ pane, i, k: k + 1, from: clock, land: clock + flight, end: clock + flight + long, same });
  clock += flight + long;
});
/// When Friday asks. The clock stops here until you answer.
export const asks = clock + .1, sentAt = .62, doneAt = 1.75, over = 3.2, patience = 16;

/// `answer` is null, or { yes, at }: what was pressed, and when.
export function at(t, answer = null) {
  const s = { lid: out(part(t, .1, opened)), lights: smooth(part(t, 0, 1.1)), pill: ["hear", "hear", 1], seen: smooth(part(t, 1.35, 1.8)), screen: ["0", "0", 1], panes: {}, near: {}, colour: 0, green: 0, red: 0 };
  if (t < 2.9) s.pill = t < 2.15 ? ["hear1", "hear1", 1] : ["hear1", "hear2", part(t, 2.15, 2.4)]; else s.pill = ["hear2", "hear", part(t, 2.9, 3.15)];
  s.star = { from: "pill", to: "pill", way: 1, seen: 0, busy: 0, flash: 0 };
  for (const one of plan) {
    (s.panes[one.pane] ??= [])[one.i] = part(t, one.land - .04, one.end - .18);
    // An app comes closer while the star is there.
    const next = plan[one.k], stays = next?.pane === one.pane, before = one.same ? 1 : smooth(part(t, one.from + .05, one.land + .25)), after = stays ? 0 : smooth(part(t, one.end - .02, one.end + .6));
    if (t >= one.from && (!stays || t < next.from)) s.near[one.pane] = Math.max(s.near[one.pane] ?? 0, before * (1 - after));
    if (t < one.from) continue;
    const last = plan[one.k - 2];
    s.step = one.k;
    s.pill = [last ? String(last.k) : "hear", String(one.k), part(t, one.from, one.from + .34)];
    s.screen = [last ? String(last.k) : "0", String(one.k), part(t, one.from, one.from + .4)];
    s.star = { from: last ? `${last.pane}.${last.i}` : "pill", to: `${one.pane}.${one.i}`, way: inOut(part(t, one.from, one.land)), seen: last ? 1 : part(t, one.from, one.from + .12), busy: smooth(part(t, one.land + .1, one.land + .55)), flash: t > one.land - .05 ? Math.exp(-(t - one.land + .05) * 5) : 0 };
    // It asks which flight too, and hears the answer.
    if (one.k === 2) s.colour = smooth(part(t, one.from, one.land)) * (1 - smooth(part(t, one.end - .5, one.end)));
  }
  if (t >= asks - .1) {
    const a = t - asks + .1, last = plan.at(-1);
    s.colour = smooth(part(a, 0, .5)); s.asking = !answer;
    s.star = { from: `${last.pane}.${last.i}`, to: "pill", way: inOut(part(a, 0, .7)), seen: 1 - part(a, .55, .8), busy: 0, flash: 0 };
    s.pill = ["9", "ask", part(a, .28, .62)]; s.screen = ["9", "ask", part(a, .2, .6)]; s.near.whatsapp = 1; s.step = 10;
  }
  if (answer) {
    const b = t - answer.at;
    if (answer.yes) {
      s.colour = 1 - smooth(part(b, 0, .4)); s.panes.whatsapp[1] = part(b, sentAt - .05, sentAt + .8);
      s.star = b < doneAt - .5 ? { from: "pill", to: "whatsapp.1", way: inOut(part(b, 0, sentAt)), seen: part(b, 0, .1), busy: smooth(part(b, sentAt + .1, sentAt + .5)), flash: b > sentAt - .05 ? Math.exp(-(b - sentAt + .05) * 5) : 0 } : { from: "whatsapp.1", to: "pill", way: inOut(part(b, doneAt - .5, doneAt + .1)), seen: 1 - part(b, doneAt, doneAt + .2), busy: 0, flash: 0 };
      s.pill = b < doneAt - .1 ? ["ask", "9", part(b, .05, .4)] : ["9", "done", part(b, doneAt - .1, doneAt + .25)]; s.screen = b < doneAt - .1 ? ["ask", "9", part(b, .05, .5)] : ["9", "done", part(b, doneAt - .1, doneAt + .4)];
      s.green = smooth(part(b, doneAt - .1, doneAt + .5)); s.near.whatsapp = 1 - smooth(part(b, doneAt + .3, doneAt + 1.1)); s.finished = b > over;
    } else {
      s.colour = 1 - smooth(part(b, 0, .4)); s.red = smooth(part(b, 0, .4)); s.pill = ["ask", "no", part(b, 0, .34)]; s.screen = ["ask", "9", part(b, .05, .5)]; s.near.whatsapp = 1 - smooth(part(b, .5, 1.3)); s.finished = b > 1.8;
    }
  }
  return s;
}
