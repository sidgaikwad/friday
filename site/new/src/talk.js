// Small questions for the Mac and the iPhone while Friday has nothing to do, as in the app: how it is, a joke, the time, the weather. Everything is answered here on the page; only the weather is asked for, and only when somebody presses it.
import { h, sign } from "./dom.js";
export const jokes = [
  ["Why does everyone like me?", "My name is Friday."],
  ["Why did the password go to therapy?", "Everyone called it weak."],
  ["Why does the cursor win every argument?", "It always has a point."],
  ["What is a spider's favourite app?", "The web browser."],
  ["Why was the phone wearing glasses?", "It lost all its contacts."],
  ["How do trees get online?", "They log in."],
  ["Why did the Mac catch a cold?", "Too many open windows."],
  ["What does a laptop eat between meals?", "Chips. One byte at a time."],
  ["Did you hear the joke about the cloud?", "It went over everyone's head."],
  ["Why was the calendar so popular?", "It had a lot of dates."],
  ["Why did the battery leave the party?", "It felt drained."],
  ["Why can nobody trust the alarm?", "It goes off every morning."],
  ["Why did the robot take a holiday?", "To recharge."],
  ["How do two routers fall in love?", "They have a connection."],
];
const fine = [["I'm good, thanks.", "What can I do for you?"], ["Very well, thank you.", "For me it's Friday every day."], ["Never better.", "Nice of you to ask."]];
const sky = { 0: "clear", 1: "mostly clear", 2: "partly cloudy", 3: "cloudy", 45: "foggy", 48: "foggy", 51: "drizzle", 53: "drizzle", 55: "drizzle", 56: "icy drizzle", 57: "icy drizzle", 61: "light rain", 63: "rain", 65: "heavy rain", 66: "icy rain", 67: "icy rain", 71: "light snow", 73: "snow", 75: "heavy snow", 77: "snow", 80: "showers", 81: "showers", 82: "heavy showers", 85: "snow showers", 86: "snow showers", 95: "thunderstorms", 96: "thunderstorms", 99: "thunderstorms" };
/// Goes through a list in a new order each time, and never says the same thing twice in a row.
export function mixed(list) { let left = [], last; return () => { if (!left.length) { left = [...list]; for (let i = left.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [left[i], left[j]] = [left[j], left[i]]; } if (left.at(-1) === last) left.unshift(left.pop()); } return last = left.pop(); }; }
const joke = mixed(jokes), well = mixed(fine);
/// The weather in the big city of your time zone. The page does not ask where you are.
async function weather() {
  const { cityOf } = await import("./zones.js"), at = cityOf(Intl.DateTimeFormat().resolvedOptions().timeZone); if (!at) return null; const f = /-US$/.test(navigator.language), r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${at.lat}&longitude=${at.lon}&current=temperature_2m,weather_code${f ? "&temperature_unit=fahrenheit" : ""}`, { signal: AbortSignal.timeout(6000), referrerPolicy: "no-referrer", credentials: "omit" }); if (!r.ok) throw new Error(r.status);
  const { current: c } = await r.json(); return { city: at.city, warm: `${Math.round(c.temperature_2m)}°`, sky: sky[c.weather_code] ?? "" };
}
export class Talk {
  /// `free`: is Friday at rest now? `rest`: puts the two screens back. `said`: what a screen reader hears. `source`: the line at the bottom, which says where the weather is from.
  constructor({ screen, phone, free, rest, said, source }) {
    Object.assign(this, { screen, phone, free, back: rest, said, source }); const one = (on, kind, long, short, what) => h("button.chip0", { onclick: () => this.ask(on, kind), "aria-label": long, "data-kind": kind }, what ?? null, h("span.long0", {}, long), h("span.short0", {}, short));
    this.mac = h("div.chips0", { role: "group", "aria-label": "Small questions for the Mac" }, one(screen, "well", "How are you?", "Hi"), one(screen, "joke", "Tell me a joke", "Joke"), one(screen, "time", "What time is it?", "Time"));
    this.hand = h("div.chips0", { role: "group", "aria-label": "Small questions for the iPhone" }, one(phone, "weather", "How's the weather?", "", sign("sun")), one(phone, "joke", "Tell me a joke", ""), one(phone, "time", "What time is it?", ""));
  }
  tell(on, a, b, more) { on.answer(a, b, more); this.said.textContent = [a, b].filter(Boolean).join(" "); }
  /// Says it on the screen that was asked. `turn` makes sure that only the last question is answered.
  async ask(on, kind) {
    if (!this.free()) return; const turn = this.turn = {}, mine = () => this.turn === turn && this.free(), nap = ms => new Promise(ok => { this.wait = setTimeout(ok, ms); }); clearTimeout(this.wait); if (this.on && this.on !== on) this.back(); this.on = on; this.source(null);
    if (kind === "well") this.tell(on, ...well()); else if (kind === "time") { const now = new Date(); this.tell(on, `It's ${now.toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" })}.`, now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })); }
    else if (kind === "joke") { const [a, b] = joke(); this.tell(on, a, ""); await nap(1900); if (!mine()) return; this.tell(on, a, b, true); }
    else { const small = on.tiny; this.tell(on, small ? "…" : "Let me look.", ""); let w = null, bad = ""; try { w = this.had && Date.now() - this.had.at < 6e5 ? this.had : await weather(); if (w && !w.at) this.had = { ...w, at: Date.now() }; } catch { bad = "The weather doesn't answer."; } if (!mine()) return;
      if (w) { small ? on.answer(w.warm, w.sky, true) : this.tell(on, `${w.warm} and ${w.sky} in ${w.city}`, "The big city of your time zone", true); this.said.textContent = `${w.warm} and ${w.sky} in ${w.city}`; this.source(small ? w.city : ""); } else { const no = bad || "I can't tell where you are."; small ? on.answer("–", "no answer", true) : this.tell(on, no, "Try again in a moment", true); this.said.textContent = no; } }
    await nap(kind === "weather" ? 14000 : 9000); if (mine()) this.stop();
  }
  /// Back to the greeting. When a task starts, it comes at once.
  stop() { if (!this.turn) return; clearTimeout(this.wait); this.turn = this.on = null; this.source(null); this.back(); }
}
