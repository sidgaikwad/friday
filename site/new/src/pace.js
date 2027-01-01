// The pace of the parts that hang on the scrolling. After a hard flick a step was gone in a third of a second. Now the flick lands softly on the next step, the step stays for a moment, and then the same flick may go on. A normal swipe is slower than that and hardly notices.
// Only for swipes and the wheel, and only downwards. Going up, the keyboard, the menu and the buttons go as fast as they like. On a touch screen the phone scrolls by itself, so this has no say there.

/// How long a step is held once you have reached it, in milliseconds. With the way to it and away from it, each step is there for at least 0.8 seconds.
const HOLD = 450;

export class Pace {
  constructor() { this.stops = []; this.at = -1; this.since = -Infinity; this.now = 0; }
  /// `stops`: for each step, where it stands on the page and how much further you may drift while it is held. From top to bottom.
  set(stops) { this.stops = stops.filter(s => s[0] > 0).sort((a, b) => a[0] - b[0]); this.at = this.last(this.y ?? 0); }
  last(y) { return this.stops.findLastIndex(([at, drift]) => y >= at - drift * .3); }
  /// Every frame: which step has been reached, and since when.
  frame(y, now) { this.y = y; this.now = now; const at = this.last(y); if (at === this.at) return; this.since = at > this.at ? now : -Infinity; this.at = at; }
  /// How much of a swipe counts. `aim`: where the page is already on its way to.
  allow(swipe, aim) {
    if (swipe <= 0 || !this.stops.length) return swipe; const held = this.now - this.since < HOLD, stop = this.stops[held ? this.at : this.at + 1]; if (!stop) return swipe;
    // Never quite nothing: a swipe of zero would be given back to the browser, which then scrolls on its own.
    return Math.max(.01, Math.min(swipe, stop[0] + stop[1] - aim));
  }
}
