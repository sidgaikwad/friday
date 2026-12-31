// What Friday is doing right now. The Mac, the iPhone and the pill all show this one thing, each in its own way.
import { h, sign, tile, names } from "./dom.js";
export const job = { state: "rest", task: null, said: "", note: "", lines: [], from: "mac", at: -1, ask: null, seconds: 0 };
const ears = new Set(); export const watch = f => { ears.add(f); f(job); }; export const tell = change => { Object.assign(job, change); for (const f of ears) f(job); };
export const history = [{ words: "Make a note: call the bank", how: "The note is written", took: "1.9 s, no AI", ok: true }, { words: "Tell Alex I'm late on WhatsApp", how: "I see two chats called Alex", took: "3.0 s", ok: false }, { words: "WhatsApp myself: buy bread", how: "Sent to yourself", took: "6.2 s", ok: true }, { words: "What is 48 times 12", how: "48 times 12 is 576", took: "2.1 s, no AI", ok: true }];
export const greeting = (hour = new Date().getHours()) => `Good ${hour < 5 ? "evening" : hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening"}`;
export const count = lines => `${lines.filter(l => l.state === "done").length} of ${lines.length} done`;

/// The list of steps: the app, the step, the proof that it worked, and a star when it is done.
export function steps() {
  const list = h("ol.steps"); let task = null;
  return { el: list, show(j) {
    if (task !== j.lines) { task = j.lines; list.replaceChildren(...j.lines.map((l, i) => h("li", { style: { "--n": i } }, tile(l.app, 17), h("span", {}, h("b", {}, l.words), h("small")), h("i.mark", {}, sign("star"))))); list.scrollTop = 0; }
    j.lines.forEach((l, i) => { const e = list.children[i]; if (e.dataset.state === l.state && e.seen === l.proof) return; e.dataset.state = l.state; e.seen = l.proof; e.querySelector("small").textContent = l.proof ?? ""; if (l.state === "going" || l.state === "asks") { const top = e.offsetTop - list.clientHeight / 2; list.scrollTo({ top, behavior: "smooth" }); } });
  } };
}
/// One star for each step, in a row.
export function trail() { const el = h("i.trail"); return { el, show(lines) { if (el.childElementCount !== lines.length) el.replaceChildren(...lines.map(() => h("i", { html: "" }, sign("star")))); lines.forEach((l, i) => el.children[i].dataset.state = l.state); } }; }
export { names };
