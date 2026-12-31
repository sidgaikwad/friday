// The four tasks you can start, step by step, and what Friday says to the things you type yourself.
import { nap, Stopped } from "./dom.js";
import { job, tell, history } from "./job.js";
import { type } from "./apps.js";
import { settings, set, themes, weathers } from "./look.js";
const L = (app, words) => ({ app, words, state: "waiting", proof: "" });

export const tasks = [
  { id: "trip", from: "mac", on: "mac", short: "Plan a trip to Paris and tell Maya", about: "16 steps, five apps", tab: "Plan a trip to Paris", path: ["browser", "calendar", "notes", "reminders", "whatsapp"], said: "Plan my trip to Paris, 3 to 7 March, and tell Maya", truth: "New, and not tried with real apps yet",
    lines: () => [L("browser", "Search flights to Paris"), L("browser", "Read times and prices"), L("you", "Which flight?"), L("browser", "Search hotels by the Seine"), L("calendar", "Look at 3 to 7 March"), L("calendar", "Add the trip"), L("calendar", "Add the flight out"), L("calendar", "Add the flight back"), L("notes", "New note: Paris"), L("notes", "Write a plan for each day"), L("reminders", "Check the passport"), L("reminders", "Check in online"), L("whatsapp", "Open Maya's chat"), L("whatsapp", "Write the message"), L("you", "Send it?"), L("whatsapp", "Send it, once")] },
  { id: "week", from: "phone", on: "mac", short: "Move my Monday to Tuesday, from the iPhone", about: "13 steps, asked on the iPhone", tab: "iPhone runs the Mac", chip: "Move my Monday to Tuesday", path: ["iphone", "mac"], said: "On my Mac, move Monday's meetings to Tuesday and tell the team", truth: "New, and not tried with real apps yet",
    lines: () => [L("mac", "Pass it to the Mac"), L("calendar", "Find Monday's meetings"), L("calendar", "Look at Tuesday"), L("calendar", "Move Stand-up"), L("calendar", "Move Design review"), L("calendar", "Move Lunch with Sam"), L("you", "Where does Budget go?"), L("calendar", "Move Budget"), L("calendar", "Move Interview"), L("calendar", "Check that nothing overlaps"), L("whatsapp", "Write to the team"), L("you", "Send it?"), L("whatsapp", "Send it, once")] },
  { id: "pack", from: "mac", on: "phone", short: "Get my iPhone ready for the flight", about: "11 steps, done on the iPhone", tab: "Mac runs the iPhone", path: ["mac", "iphone"], said: "Get my iPhone ready for the flight tomorrow", truth: "Not built yet. This is where Friday is going",
    lines: () => [L("iphone", "Pass it to the iPhone"), L("clock", "Alarm at 5:30"), L("clock", "A second one at 5:45"), L("weather", "Add Paris"), L("maps", "Save the map of Paris"), L("wallet", "Put in the boarding card"), L("music", "Download “Long flight”"), L("settings", "Sleep focus from 22:00"), L("settings", "Low Power Mode on"), L("you", "Turn on roaming?"), L("settings", "Data roaming")] },
  { id: "again", from: "mac", on: "mac", short: "WhatsApp myself: buy bread", about: "Learned, so no AI", tab: "Again, without AI", path: ["whatsapp"], said: "WhatsApp myself: buy bread", truth: "Works today",
    lines: () => [L("whatsapp", "Open my own chat"), L("whatsapp", "Write “buy bread”"), L("you", "Send it?"), L("whatsapp", "Send it, once")] },
];
export const task = id => tasks.find(t => t.id === id);

/// Runs them. `mac` and `phone` are the two screens, `fly(from, to)` sends the star through the room.
export class Runner {
  constructor() { this.calm = false; this.fly = async () => {}; this.sound = () => {}; }
  meet(mac, phone) { this.mac = mac; this.phone = phone; }
  get busy() { return ["hear", "think", "work", "asks"].includes(job.state); }
  stop() { if (this.busy) this.off?.abort(); }
  answer(value) { this.reply?.(value); }
  nap(ms) { return nap(this.calm ? ms * .25 : ms, this.off.signal); }

  async run(id, how = {}) {
    const t = task(id); if (this.busy) { this.off.abort(); await nap(30); } if (id !== "again" && t.from !== t.on && !settings.link || t.id === "week" && !settings.link) { this.mac.friday.reply("I don't see your iPhone", "Connect it under Settings, iPhone."); setTimeout(() => this.mac.friday.open("iphone"), 1400); return; }
    const off = this.off = new AbortController(), began = performance.now(); this.waited = 0; const lines = t.lines(); this.mac.tidyFor?.(t); this.phone.reset(); this.mac.wisp.classList.remove("there"); if (t.from === "phone") this.phone.open("friday"); else if (t.on !== "phone") this.phone.open("friday");
    try {
      tell({ state: "hear", task: t, said: "", note: "", lines: [], from: t.from, at: -1, ask: null }); this.sound("hear");
      if (how.typed) { tell({ said: t.said }); await this.nap(250); } else { const words = t.said.split(" "); await this.nap(420); for (let i = 1; i <= words.length; i++) { tell({ said: words.slice(0, i).join(" ") }); await this.nap(i % 4 ? 85 : 140); } await this.nap(420); }
      tell({ state: "think", said: t.said }); await this.nap(t.id === "again" ? 180 : 950); tell({ state: "work", lines, at: -1 }); await this.nap(250);
      const note = await this[t.id](lines); const took = (performance.now() - began - this.waited) / 1000; tell({ state: "done", note, seconds: took }); this.sound("done"); if (settings.history) history.unshift({ words: t.said, how: note, took: `${took.toFixed(1)} s${t.id === "again" ? ", no AI" : ""}`, ok: true }); this.mac.rest(); this.phone.rest(); return true;
    } catch (error) {
      if (!(error instanceof Stopped)) throw error; this.reply = null; this.mac.rest(); this.phone.rest(); if (this.off !== off) return false;
      for (const l of lines) if (l.state === "going" || l.state === "asks") l.state = "stopped"; tell({ state: "stopped", ask: null, note: this.why ?? "Stopped. Nothing more was done" }); this.why = null; this.sound("stopped"); if (settings.history) history.unshift({ words: t.said, how: job.note, took: `${((performance.now() - began - this.waited) / 1000).toFixed(1)} s`, ok: false }); return false;
    }
  }

  /// One step: it goes, and it is only done with a proof.
  async step(i, proof, work) { const l = job.lines[i]; l.state = "going"; tell({ state: "work", at: i, ask: null }); const said = await work(); l.state = "done"; l.proof = typeof said === "string" ? said : proof; tell({}); await this.nap(230); }
  /// It asks, and waits. No answer is a no.
  async ask(i, ask) {
    const l = job.lines[i], began = performance.now(); l.state = "asks"; this.mac.rest(); this.phone.rest(); tell({ state: "asks", at: i, ask: { on: "mac", ...ask } }); this.sound("asks"); const signal = this.off.signal;
    const said = await new Promise((ok, no) => { const late = setTimeout(() => ok(undefined), 40000), off = () => { clearTimeout(late); no(new Stopped()); }; signal.addEventListener("abort", off, { once: true }); this.reply = v => { clearTimeout(late); signal.removeEventListener("abort", off); ok(v); }; }); this.reply = null; this.waited += performance.now() - began;
    if (said === undefined && ask.options) { l.proof = `No answer, so ${ask.options[ask.best]}`; l.state = "done"; tell({ state: "work" }); return ask.options[ask.best]; }
    if (said === undefined || said === false) { if (ask.soft) { l.state = "done"; l.proof = said === false ? "You said no" : "No answer, so no"; tell({ state: "work" }); return false; } this.why = said === false ? "All right, nothing was sent" : "No answer, so nothing was sent"; throw new Stopped(); }
    l.state = "done"; l.proof = `You said ${said === true ? "yes" : said}`; tell({ state: "work" }); await this.nap(260); return said;
  }
  write(field, words, speed) { return type(v => { field.value = v; }, words, { signal: this.off.signal, calm: this.calm, speed }); }

  // MARK: Paris
  async trip() {
    const { mac } = this, on = this.off.signal; mac.open("friday", [614, 32, 278, 440], true); const at = { browser: [14, 34, 470, 392], calendar: [40, 54, 552, 408], notes: [22, 92, 470, 330], reminders: [300, 60, 290, 330], whatsapp: [48, 74, 540, 380] }, show = async n => { mac.open(n, at[n]); await this.nap(420); return mac.apps[n]; };
    let b, c, n, r, w, flight;
    await this.step(0, "The page is open", async () => { b = await show("browser"); await mac.touch(b.address, on); b.show("flights"); await this.nap(500); });
    await this.step(1, "6 found", async () => { for (const row of b.rows()) { row.classList.add("read"); await this.nap(150); } await this.nap(300); });
    flight = await this.ask(2, { app: "browser", line: "Which flight on 3 March?", options: ["9:40, €118", "14:15, €96"], best: 0 }); const early = flight.startsWith("9"), go = early ? 9 + 2 / 3 : 14.25;
    await this.step(3, "3 found", async () => { await mac.touch(b.pick(early ? "9:40" : "14:15"), on); b.show("hotels"); await this.nap(420); for (const row of b.rows()) { row.classList.add("read"); await this.nap(170); } });
    await this.step(4, "Nothing in the way", async () => { c = await show("calendar"); await this.nap(520); });
    await this.step(5, "Wednesday to Sunday", async () => { await mac.touch(c.add({ week: 0, day: 2, long: 5, whole: true, title: "Paris", tone: "violet" }), on); });
    await this.step(6, early ? "3 March, 9:40" : "3 March, 14:15", async () => { await mac.touch(c.add({ week: 0, day: 2, from: go, to: go + 2.2, title: "Flight to Paris", tone: "blue" }), on); });
    await this.step(7, "7 March, 16:30", async () => { await mac.touch(c.add({ week: 0, day: 6, from: 16.5, to: 18.5, title: "Flight home", tone: "blue" }), on); });
    await this.step(8, "The title says Paris", async () => { n = await show("notes"); await mac.touch(n.el.querySelector("button"), on); n.add(""); await type(v => n.write(v), "Paris, 3 to 7 March", { signal: on, calm: this.calm }); });
    await this.step(9, "5 days in the note", async () => { const start = n.text; await type(v => n.write(start + v), `\n\nWed  Land at ${early ? "13:20" : "17:55"}, walk by the river\nThu  The Louvre at 9, before the crowds\nFri  Montmartre, dinner with a view\nSat  Bikes along the canal\nSun  Market, then home at 16:30\n\nStay: Hôtel du Quai, or Maison Lune`, { signal: on, calm: this.calm, speed: 13 }); });
    await this.step(10, "20 February", async () => { r = await show("reminders"); await mac.touch(r.input, on); await this.write(r.input, "Check the passport"); r.input.value = ""; r.add("Check the passport", "20 February, 9:00"); });
    await this.step(11, "2 March", async () => { await this.write(r.input, "Check in online"); r.input.value = ""; r.add("Check in online", "2 March, 10:00"); });
    await this.step(12, "The title says Maya", async () => { w = await show("whatsapp"); await mac.touch(w.el.querySelector('[data-who="Maya"]'), on); w.open("Maya"); });
    const words = `I'm in Paris from 3 to 7 March and land at ${early ? "13:20" : "17:55"}. The plan is in my notes. Coming?`;
    await this.step(13, "The box says exactly that", async () => { await mac.touch(w.box, on); await this.write(w.box, words, 18); });
    await this.ask(14, { app: "whatsapp", line: "Send this to Maya?", text: words, hint: "Say “send” or “no”", yes: "Send" });
    await this.step(15, "It is in the chat", async () => { await mac.touch(w.go, on); w.send(); await this.nap(500); }); return "Done. Paris is planned, and Maya knows";
  }

  // MARK: The iPhone runs the Mac
  async week() {
    const { mac, phone } = this, on = this.off.signal, c = mac.apps.calendar, five = ["Stand-up", "Design review", "Lunch with Sam", "Budget", "Interview"]; let w;
    await this.step(0, "Your Mac has it", async () => { phone.passes("To your Mac", on).catch(() => {}); await this.fly("phone", "mac", on); });
    await this.step(1, "5 found", async () => { mac.close("friday", true); mac.open("calendar", [66, 40, 640, 440]); await this.nap(480); await mac.touch(c.el.querySelectorAll(".round")[1], on); c.week(1); await this.nap(300); c.mark(five); await this.nap(450); });
    await this.step(2, "Dentist at 14:00", async () => { await mac.touch(c.box("Dentist"), on, { press: false }); await this.nap(250); });
    const move = (i, t, from) => this.step(i, `Tuesday, ${from}`, async () => { await mac.touch(c.box(t), on); const [a, b] = from.split(":"); c.move(t, 1, +a + b / 60); await this.nap(420); });
    await move(3, "Stand-up", "9:00"); await move(4, "Design review", "10:30"); await move(5, "Lunch with Sam", "12:30"); await this.fly("mac", "phone", on);
    const to = await this.ask(6, { on: "phone", app: "calendar", line: "You're at the dentist at 14:00. Where does Budget go?", options: ["15:00", "17:00"], best: 0 }); await this.fly("phone", "mac", on);
    await move(7, "Budget", to); await move(8, "Interview", "16:00"); await this.step(9, "All clear", async () => { for (const t of five) { c.box(t).classList.add("found"); await this.nap(110); } await this.nap(300); for (const t of five) c.box(t).classList.remove("found"); });
    const words = `Monday's meetings are on Tuesday now, at the same times. Only Budget moves, to ${to}.`;
    await this.step(10, "The box says exactly that", async () => { w = mac.open("whatsapp", [270, 84, 540, 380]) && mac.apps.whatsapp; await this.nap(420); await mac.touch(w.el.querySelector('[data-who="Design team"]'), on); w.open("Design team"); await mac.touch(w.box, on); await this.write(w.box, words, 18); }); await this.fly("mac", "phone", on);
    await this.ask(11, { on: "phone", app: "whatsapp", line: "Send this to Design team?", text: words, hint: "Say “send” or “no”", yes: "Send" }); await this.fly("phone", "mac", on);
    await this.step(12, "It is in the chat", async () => { await mac.touch(w.go, on); w.send(); await this.nap(500); }); return "Done. Your Monday is free, and the team knows";
  }

  // MARK: The Mac runs the iPhone
  async pack() {
    const { mac, phone } = this, on = this.off.signal; mac.open("friday", [85, 32, 730, 440]); const app = async n => { if (phone.now !== n) { if (phone.now !== "home") { phone.open("home"); await this.nap(330); } await phone.touch(phone.screens.home.querySelector(`[aria-label^="${n[0].toUpperCase() + n.slice(1)}"]`), on); phone.open(n); await this.nap(380); } };
    await this.step(0, "Your iPhone has it", async () => { await this.fly("mac", "phone", on); await phone.passes("From your Mac", on); });
    await this.step(1, "It is on", async () => { await app("clock"); await phone.touch(phone.alarm("5:30", "Flight", true, true), on); }); await this.step(2, "It is on", async () => { await phone.touch(phone.alarm("5:45", "Really", true, true), on); });
    await this.step(3, "11°, rain on Thursday", async () => { await app("weather"); await phone.touch(phone.city("Paris", "11°", "Rain on Thursday", "rain", true), on); });
    await this.step(4, "210 MB, works offline", async () => { await app("maps"); await phone.touch(phone.save, on); await phone.offline(on); });
    await this.step(5, "9:40, seat 14A", async () => { await app("wallet"); phone.pass.classList.add("in"); await this.nap(560); });
    await this.step(6, "42 songs", async () => { await app("music"); await phone.touch(phone.get, on); await phone.load(on); });
    await this.step(7, "It is on", async () => { await app("settings"); await phone.touch(phone.sw.sleep, on); phone.flip("sleep"); }); await this.step(8, "It is on", async () => { await phone.touch(phone.sw.power, on); phone.flip("power"); }); await this.fly("phone", "mac", on);
    const yes = await this.ask(9, { app: "settings", line: "Turn on data roaming on your iPhone?", text: "It can cost money abroad.", hint: "Say “yes” or “no”", yes: "Turn it on", no: "Leave it off", soft: true }); if (yes) await this.fly("mac", "phone", on);
    await this.step(10, yes ? "It is on" : "Left off", async () => { if (yes) { await phone.touch(phone.sw.roam, on); phone.flip("roam"); } await this.nap(300); }); return "Done. Your iPhone is ready to fly";
  }

  // MARK: Learned
  async again() {
    const { mac } = this, on = this.off.signal; let w; await this.step(0, "The title says You", async () => { w = mac.open("whatsapp", [170, 60, 540, 380]); w.open("You"); await this.nap(160); }); await this.step(1, "The box says exactly that", async () => { w.box.value = "buy bread"; await this.nap(120); });
    await this.ask(2, { app: "whatsapp", line: "Send this to yourself?", text: "buy bread", hint: "Say “send” or “no”", yes: "Send" }); await this.step(3, "It is in the chat", async () => { await mac.touch(w.go, on); w.send(); await this.nap(200); }); return "Sent to yourself";
  }

  /// What you type yourself. It knows a few words, and says so when it doesn't.
  ask_(said, from = "mac") {
    const s = said.toLowerCase(), { mac, phone } = this, say = (a, b) => (from === "phone" ? phone : mac.friday).reply(a, b), has = (...w) => w.some(x => s.includes(x)), look = Object.entries(themes).find(([id, t]) => has(id, t.name.toLowerCase())), sky = Object.entries(weathers).find(([id]) => has(id));
    if (has("paris", "trip", "maya")) return this.run("trip", { typed: true }); if (has("monday", "tuesday", "meeting", "week")) return this.run("week", { typed: true }); if (has("iphone", "flight", "pack")) return this.run("pack", { typed: true }); if (has("bread", "myself")) return this.run("again", { typed: true });
    if (look) { set("theme", look[0]); return say(`${look[1].name} it is`, "Under Look and feel there are seven more."); } if (has("solid")) { set("glass", false); return say("Solid it is"); } if (has("glass")) { set("glass", true); return say("Glass it is"); } if (sky && sky[0] !== "none") { set("weather", sky[0]); return say({ snow: "Let it snow", rain: "Rain it is", sun: "Here comes the sun", blossom: "Petals it is", autumn: "Leaves it is", eerie: "Mind the fog" }[sky[0]] ?? "By season it is"); }
    if (/\b(day|light|bright)\b/.test(s)) { set("looks", "day"); return say("Good morning, then"); } if (/\b(night|dark)\b/.test(s)) { set("looks", "night"); return say("Lights out"); } if (has("time")) return say(`It's ${new Date().toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" })}`);
    const sum = s.replace(/times|x|×/g, "*").replace(/plus/g, "+").replace(/minus/g, "-").replace(/divided by|÷/g, "/").match(/(-?\d+(?:\.\d+)?)\s*([*+\-/])\s*(-?\d+(?:\.\d+)?)/); if (sum) { const [, a, o, b] = sum, v = { "*": a * b, "+": +a + +b, "-": a - b, "/": a / b }[o]; return say(`That's ${+v.toFixed(4)}`, "No AI needed for that."); }
    const app = ["notes", "calendar", "reminders", "whatsapp", "browser"].find(a => s.includes(a)), rest = (s.includes(":") ? said.slice(said.indexOf(":") + 1) : (said.match(/(?:remind me to|note that|write down)\s+(.+)/i)?.[1] ?? "")).trim(); if (rest && has("remind")) { mac.open("reminders").add(rest, "Today"); return say("It's on your list", rest); } if (rest && has("note", "write down")) { mac.open("notes").add(rest); return say("It's in your notes", rest); } if (app) { mac.open(app); return say("There you go"); }
    if (/\b(hi|hello|hey)\b/.test(s)) return say("Hello", "Try one of the four below, or “make it purple”."); say("On this page I only know a few things", "Try “plan a trip”, “make it purple”, “let it rain” or “12 times 48”.");
  }
}
