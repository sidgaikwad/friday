// Plays the task you picked: says the sentence, thinks once, and goes from step to step. When Friday asks, it waits for you, as the real one does.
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
  /// How long the iPhone is on its way. Nobody is made to watch it who turned movement off.
  way(ms) { return this.calm ? 0 : ms; }
  /// Starts a task. `to`: the step to jump to.
  async start(i, to = -1) {
    this.stop?.abort(); this.stop = new AbortController(); const act = this.act = acts[i]; this.i = i; this.clock.speed = to >= 0 ? Infinity : 1; this.clock.runs = true; this.star.hide(); this.deck.ask(null); this.answer = null;
    try { await this.run(act, to); } catch (e) { if (!(e instanceof Stopped)) throw e; }
  }
  /// Stops, puts the iPhone back, and shows the four tasks again.
  async rest() {
    if (this.state.phase === "rest") return; this.stop?.abort(); this.stop = new AbortController(); this.clock.speed = 1; this.star.hide(); this.deck.ask(null); this.deck.focus(null); this.answer = null; this.tell({ phase: "rest", lines: [], at: -1, words: "", under: "", heard: "", step: "", where: "mac" });
    try { if (this.away) await this.bring(true); } catch (e) { if (!(e instanceof Stopped)) throw e; }
  }
  async run(act, to) {
    const { signal } = this.stop;
    const w = this.world = { said: {}, phone: this.phone, nap: ms => this.nap(ms * 1.4), touch: (el, how) => this.star.touch(el, this.stop.signal, how), type: async (text, put, each = 34) => { if (this.calm || this.clock.speed === Infinity) return put(text); for (let n = 1; n <= text.length; n++) { put(text.slice(0, n)); await this.nap(each); } } };
    this.phone.reset(); const cards = act.cards(); for (const [k, [card]] of Object.entries(cards)) w[k] = card; this.deck.deal(cards); const lines = act.steps.map(s => ({ app: s.app, words: "", state: "wait", see: "" }));
    this.tell({ phase: "hear", act, lines: [], at: -1, heard: "", words: "I'm listening", under: act.from === "mac" ? "You talk to your Mac" : "You talk to your iPhone", where: act.from, step: "" }); if (this.away && (!act.away || !!act.solo !== !!this.solo)) await this.bring(); else if (!act.away) await this.nap(260); if (act.away) await this.take();
    // You say it, word by word.
    const say = act.said.split(" "); this.want(act.away ? .47 : this.share); this.tell({ phase: "hear", words: "I'm listening", under: act.from === "mac" ? "You talk to your Mac" : "You talk to your iPhone" }); for (let n = 1; n <= say.length; n++) { this.tell({ heard: say.slice(0, n).join(" ") }); await this.nap(190); } await this.nap(650);
    this.tell({ phase: "think", lines, at: -1, words: act.fast ? "I know this one" : "Thinking once", under: act.fast ? "No AI, no waiting" : `${lines.length} steps` }); await Promise.all([this.nap(act.fast ? 900 : 1700), this.looks?.()]); await this.looks?.(); if (signal.aborted) throw new Stopped(); /* Whoever looks inside sees how the plan is made, and the task waits for that. */ this.star.show(this.spots.task(this.i));
    let end = "done", skip = 0, no = ""; for (let n = 0; n < act.steps.length; n++) {
      if (n === to) { this.clock.speed = 1; this.star.hide(); this.star.show(this.spots.task(this.i)); } const s = act.steps[n], line = lines[n]; if (skip > 0) { skip--; line.state = "skipped"; line.words = words(s.words, w); continue; }
      if (s.take && !this.away) await this.take(); line.words = words(s.words, w); line.state = s.ask ? "asks" : "going"; if (s.ask) { const v = await this.ask(s, line, n, w); if (v === false) { skip = s.ask.no.skip; if (skip > 90) { end = "stopped"; no = s.ask.no.words; } } } else if (s.hand) { if (!await this.hand(s, line, n, w)) { end = "stopped"; no = s.no; skip = 99; } } else await this.do_(s, line, n, w, act);
      if (this.clock.speed === Infinity && to === n) this.clock.speed = 1;
    }
    this.clock.speed = 1; this.star.hide(); this.deck.focus(null); this.tell({ phase: end, at: lines.length - 1, words: no || act.end(w), under: end === "stopped" ? "Friday stopped where you said no" : `${lines.filter(l => l.state === "done").length} steps, each one checked`, step: "" }); if (this.away) { await this.nap(this.way(act.solo ? 3200 : 1900)); await this.bring(true); }
  }
  async do_(s, line, n, w, act) {
    const phone = s.on === "phone", quick = act.fast ? .7 : 1, fresh = this.last !== s.on; this.want(phone ? .47 : .40); if (!phone) { this.deck.focus(s.on); if (this.phone.now !== "friday" && this.phone.now) this.phone.open("friday"); }
    this.tell({ phase: "work", at: n, words: line.words, step: line.words, where: phone ? "phone" : "mac", under: `Step ${n + 1} of ${this.state.lines.length}` });
    if (!phone) await this.star.touch(w[s.on].el.querySelector("header"), this.stop.signal, { press: false, long: (fresh ? 850 : 420) * quick, arc: fresh ? .24 : .1 }); else if (fresh) await this.star.touch(this.spots.phone, this.stop.signal, { press: false, long: 760, arc: .12 }); this.last = s.on; await this.nap((fresh ? 450 : 200) * quick); // The time to see where we are, then the work, then the time to read what came of it.
    await s.act(w); line.see = words(s.see, w); line.state = "done"; this.tell({ under: line.see }); await this.nap((s.long ? 1300 : 1050) * quick);
  }
  /// Friday stops and asks. On the iPhone if you took it with you, otherwise in front of the Mac.
  async ask(s, line, n, w) {
    const ask = s.ask, far = this.away, { signal } = this.stop; this.want(.47); const answered = new Promise((ok, no) => { this.answer = v => { this.answer = null; ok(v); }; signal.addEventListener("abort", () => no(new Stopped()), { once: true }); }); answered.catch(() => {}); this.deck.focus(null); const best = far ? question(this.phone.card, ask, w, v => this.answer?.(v)) : question(this.card, ask, w, v => this.answer?.(v)); if (!far) this.deck.ask(this.card);
    this.tell({ phase: "asks", at: n, words: line.words, step: line.words, where: far ? "phone" : "mac", under: far ? "Your turn: answer on the iPhone" : "Your turn: press an answer", asked: ask.line }); this.last = "phone"; const heading = (far ? this.phone.card : this.card).querySelector(".over"); await this.star.touch(heading, this.stop.signal, { press: false, long: 820, arc: .12 }); this.star.hide();
    const v = this.clock.speed === Infinity ? ask.options ? ask.options[0][0] : true : await answered; this.answer = null; if (ask.key) w.said[ask.key] = v; line.see = s.see(v); line.state = v === false ? "skipped" : "done"; if (v === false) line.words = ask.no.words;
    if (!far) this.deck.ask(null); this.star.show(best); this.tell({ phase: "work", under: line.see, words: v === false ? ask.no.words : line.words, step: line.words }); await this.nap(1000); return v;
  }
  /// The one thing that only you can do. Friday goes as far as it may, and then it is your finger and your face.
  async hand(s, line, n, w) {
    const { signal } = this.stop; line.state = "going"; this.tell({ phase: "work", at: n, words: line.words, step: line.words, where: "phone", under: `Step ${n + 1} of ${this.state.lines.length}` }); await s.act(w); this.star.hide(); line.state = "asks";
    const answered = new Promise((ok, no) => { this.answer = v => { this.answer = null; ok(v); }; signal.addEventListener("abort", () => no(new Stopped()), { once: true }); }); answered.catch(() => {}); s.hand(w, v => this.answer?.(v)); this.tell({ phase: "asks", sheet: true, words: s.turn, under: s.under, asked: s.turn });
    const v = this.clock.speed === Infinity ? true : await answered; this.answer = null; this.tell({ phase: "work", sheet: false, words: v ? line.words : s.no, under: "" }); line.see = v ? words(s.see, w) : "You said no"; await s.after(w, v); line.state = v ? "done" : "skipped"; if (!v) line.words = s.no; this.tell({ under: line.see }); await this.nap(v ? 1500 : 500); return v;
  }
  // MARK: You take the iPhone with you, and put it back
  want(share) { if (this.away && this.shared !== share) { this.shared = share; this.aims?.(); } }
  async take() { const solo = this.solo = !!this.act.solo; await Promise.race([this.before?.(solo), this.nap(4000)]); if (!this.away) this.goes?.(solo); this.away = true; this.shared = .47; this.star.hide(); this.deck.focus(null); this.tell({ phase: this.state.phase === "hear" ? "hear" : "moves", words: "Taking your iPhone", under: "To the kitchen", step: "" }); this.aims?.(); this.split.go(1, this.way(1500)); this.carry.go(1, this.way(1950), this.way(240)); await this.nap(this.way(2250)); }
  async bring(over) { this.star.hide(); this.deck.focus(null); if (!over) this.tell({ phase: "hear", words: "You come back to your desk", under: "With your iPhone" }); this.carry.go(0, this.way(1900)); this.split.go(0, this.way(1450), this.way(620)); this.away = false; this.aims?.(); await this.nap(this.way(2150)); }
  pause(on = this.clock.runs) { this.clock.runs = !on; }
}
