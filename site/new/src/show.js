// Plays the tasks: says the sentence, thinks once, and goes from step to step. You can press Friday's questions yourself. If you don't, it answers for you after a while, so that the show goes on.
import { acts, words } from "./acts.js";
import { h } from "./dom.js";
import { Stopped, Tween } from "./clock.js";
import { question } from "./ios.js";
export class Show {
  constructor({ clock, star, phone, screen, pill, deck, spots }) {
    Object.assign(this, { clock, star, phone, screen, pill, deck, spots }); this.state = { phase: "rest", act: acts[0], lines: [], at: -1, words: "", under: "", heard: "", step: "", where: "mac" }; this.ears = []; this.away = false; this.calm = false; this.split = new Tween(clock, 0); this.carry = new Tween(clock, 0); this.share = .42; this.card = h("div.asks2.desk", { role: "group" });
  }
  tell(more) { Object.assign(this.state, more); this.state.calm = this.calm || this.clock.speed === Infinity; for (const f of this.ears) f(this.state); }
  nap(ms) { return this.clock.nap(this.calm ? Math.min(ms, 420) : ms, this.stop?.signal); }
  /// Starts a task. `to`: the step to jump to.
  async start(i, to = -1) {
    this.stop?.abort(); const stop = this.stop = new AbortController(), act = acts[i]; this.i = i; this.clock.speed = to >= 0 ? Infinity : 1; this.clock.runs = true; this.star.hide(); this.deck.ask(null); this.answer = null;
    try { await this.run(act, to); await this.nap(this.calm ? 6000 : 4300); if (this.stop === stop) this.start((i + 1) % acts.length); } catch (e) { if (!(e instanceof Stopped)) throw e; }
  }
  async run(act, to) {
    const w = this.world = { said: {}, phone: this.phone, nap: ms => this.nap(ms), touch: (el, how) => this.star.touch(el, this.stop.signal, how), type: async (text, put, each = 22) => { if (this.calm || this.clock.speed === Infinity) return put(text); for (let n = 1; n <= text.length; n++) { put(text.slice(0, n)); await this.nap(each); } } };
    this.phone.reset(); const cards = act.cards(); for (const [k, [card]] of Object.entries(cards)) w[k] = card; this.deck.deal(cards, this.calm || to >= 0); const lines = act.steps.map(s => ({ app: s.app, words: "", state: "wait", see: "" }));
    this.tell({ phase: "hear", act, lines: [], at: -1, heard: "", words: "“Hey Friday”", under: act.from === "mac" ? "You talk to your Mac" : "You talk to your iPhone", where: act.from, step: "" }); if (act.away) await this.take(); else if (this.away) await this.bring(); else await this.nap(500);
    // You say it, word by word.
    const say = act.said.split(" "); this.want(act.away ? .47 : this.share); this.tell({ phase: "hear", words: "I'm listening", under: act.from === "mac" ? "You talk to your Mac" : "You talk to your iPhone" }); for (let n = 1; n <= say.length; n++) { this.tell({ heard: say.slice(0, n).join(" ") }); await this.nap(act.fast ? 92 : 118); } await this.nap(420);
    this.tell({ phase: "think", lines, at: -1, words: act.fast ? "I know this one" : "Thinking once", under: act.fast ? "No AI, no waiting" : `${lines.length} steps` }); await this.nap(act.fast ? 520 : 1250); this.star.show(this.spots.pill);
    let end = "done", skip = 0, no = ""; for (let n = 0; n < act.steps.length; n++) {
      if (n === to) { this.clock.speed = 1; this.star.hide(); this.star.show(this.spots.pill); } const s = act.steps[n], line = lines[n]; if (skip > 0) { skip--; line.state = "skipped"; line.words = words(s.words, w); continue; }
      if (s.take && !this.away) await this.take(); line.words = words(s.words, w); line.state = s.ask ? "asks" : "going"; if (s.ask) { const v = await this.ask(s, line, n, w); if (v === false) { skip = s.ask.no.skip; if (skip > 90) { end = "stopped"; no = s.ask.no.words; } } } else await this.do_(s, line, n, w, act);
      if (this.clock.speed === Infinity && to === n) this.clock.speed = 1;
    }
    this.clock.speed = 1; this.star.hide(); this.deck.focus(null); this.tell({ phase: end, at: lines.length - 1, words: no || act.end(w), under: end === "stopped" ? "Friday stopped where you said no" : `${lines.filter(l => l.state === "done").length} steps, each one checked`, step: "" }); if (this.away) { await this.nap(2300); await this.bring(true); }
  }
  async do_(s, line, n, w, act) {
    const phone = s.on === "phone", quick = act.fast ? .52 : 1; this.want(phone ? .47 : .40); if (!phone) { this.deck.focus(s.on); if (this.phone.now !== "friday" && this.phone.now) this.phone.open("friday"); }
    this.tell({ phase: "work", at: n, words: line.words, step: line.words, where: phone ? "phone" : "mac", under: `Step ${n + 1} of ${this.state.lines.length}` });
    if (!phone) await this.star.touch(w[s.on].el.querySelector("header"), this.stop.signal, { press: false, long: (this.last === s.on ? 260 : 600) * (act.fast ? .7 : 1), arc: this.last === s.on ? .1 : .24 }); else if (this.last !== "phone") await this.star.touch(this.spots.phone, this.stop.signal, { press: false, long: 760, arc: .12 }); this.last = s.on;
    await s.act(w); line.see = words(s.see, w); line.state = "done"; this.tell({ under: line.see }); await this.nap((s.long ? 420 : 330) * quick);
  }
  /// Friday stops and asks. On the iPhone if you took it with you, otherwise in front of the Mac.
  async ask(s, line, n, w) {
    const ask = s.ask, far = this.away; this.want(.47); const answered = new Promise(ok => this.answer = v => { this.answer = null; if (!this.clock.runs) this.pause(false); ok(v); }); if (far) this.deck.focus(null); const best = far ? question(this.phone.card, ask, w, v => this.answer?.(v)) : question(this.card, ask, w, v => this.answer?.(v)); if (!far) this.deck.ask(this.card);
    this.tell({ phase: "asks", at: n, words: line.words, step: line.words, where: far ? "phone" : "mac", under: far ? "Waiting for you, on your iPhone" : "Waiting for you", asked: ask.line }); this.last = "phone"; const heading = (far ? this.phone.card : this.card).querySelector(".over"); await this.star.touch(heading, this.stop.signal, { press: false, long: 820, arc: .12 }); this.star.hide();
    const late = (async () => { await this.nap(ask.picture ? 3600 : 2700); if (!this.answer) return; this.star.show(heading); await this.star.touch(best, this.stop.signal, { long: 420 }); return ask.options ? ask.options[0][0] : true; })(); const v = await Promise.race([answered, late.then(v => v === undefined ? answered : v)]); this.answer = null; if (ask.key) w.said[ask.key] = v; line.see = s.see(v); line.state = v === false ? "skipped" : "done"; if (v === false) line.words = ask.no.words;
    if (!far) this.deck.ask(null); this.star.show(best); this.tell({ phase: "work", under: line.see, words: v === false ? ask.no.words : line.words, step: line.words }); await this.nap(420); return v;
  }
  // MARK: You take the iPhone with you, and put it back
  want(share) { if (this.away && this.shared !== share) { this.shared = share; this.aims?.(); } }
  async take() { this.away = true; this.shared = .47; this.star.hide(); this.deck.focus(null); this.deck.clear(2); this.tell({ phase: this.state.phase === "hear" ? "hear" : "moves", words: "You take your iPhone along", under: "To the kitchen", step: "" }); this.aims?.(); this.split.go(1, this.calm ? 0 : 1500); this.carry.go(1, this.calm ? 0 : 1950, 240); this.cut?.(); await this.nap(1900); this.deck.clear(0); await this.nap(320); this.star.show(this.spots.pill); }
  async bring(over) { this.star.hide(); this.deck.focus(null); this.deck.clear(2); if (!over) this.tell({ phase: "hear", words: "You come back to your desk", under: "With your iPhone" }); this.carry.go(0, this.calm ? 0 : 1900); this.split.go(0, this.calm ? 0 : 1450, 620); this.away = false; this.aims?.(); this.cut?.(); await this.nap(2100); this.deck.clear(0); await this.nap(200); }
  pause(on = this.clock.runs) { this.clock.runs = !on; this.pill.paused(on); }
}
