// The five apps on the Mac. Small, but they work: you can type, tick, move and send. Everything in them is made up, and nothing leaves the page.
import { h, sign, tile, nap } from "./dom.js";
const hour = 28, first = 8, days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const time = t => `${Math.floor(t)}:${String(Math.round(t % 1 * 60)).padStart(2, "0")}`;
/// Types like a quick hand, a few letters at a time.
export async function type(put, words, { signal, calm, speed = 26 } = {}) { if (calm) { put(words); return; } for (let i = 0; i < words.length;) { i = Math.min(words.length, i + (words.length > 60 ? 3 : 1 + (Math.random() > .7))); put(words.slice(0, i)); await nap(speed * (words[i - 1] === " " ? 1.5 : 1), signal); } }

export function calendar() {
  const grid = h("div.grid"), head = h("div.head"), all = h("div.all"), title = h("b"), body = h("div.scroll", {}, h("div.hours", {}, Array.from({ length: 11 }, (_, i) => h("span", { style: { top: i * hour + "px" } }, `${first + i}:00`))), grid);
  const el = h("div.cal", {}, h("div.bar", {}, title, h("span.gap"), h("button.round", { "aria-label": "The week before", onclick: () => api.week(0) }, sign("back")), h("button.round", { "aria-label": "The next week", onclick: () => api.week(1) }, sign("next"))), head, all, body);
  let week = 0, events = [], id = 0, picked = null;
  const start = () => [
    { week: 0, day: 0, from: 9, to: 9.5, title: "Stand-up", tone: "blue" }, { week: 0, day: 1, from: 11, to: 12, title: "Dentist", tone: "red" }, { week: 0, day: 0, from: 14, to: 15.5, title: "Workshop", tone: "green" }, { week: 0, day: 1, from: 15, to: 16, title: "Call Dad", tone: "gold" },
    { week: 1, day: 0, from: 9, to: 9.5, title: "Stand-up", tone: "blue" }, { week: 1, day: 0, from: 10.5, to: 11.5, title: "Design review", tone: "violet" }, { week: 1, day: 0, from: 12.5, to: 13.5, title: "Lunch with Sam", tone: "gold" }, { week: 1, day: 0, from: 14, to: 15, title: "Budget", tone: "green" }, { week: 1, day: 0, from: 16, to: 17, title: "Interview", tone: "blue" },
    { week: 1, day: 1, from: 14, to: 14.75, title: "Dentist", tone: "red" }, { week: 1, day: 3, from: 10, to: 12, title: "Workshop", tone: "green" },
  ].map(e => ({ ...e, id: ++id }));
  const place = (e, box) => { box.style.setProperty("--day", e.day); box.style.setProperty("--top", (e.from - first) * hour + "px"); box.style.setProperty("--high", (e.to - e.from) * hour - 2 + "px"); box.classList.toggle("short", e.to - e.from < .95); box.querySelector("small").textContent = time(e.from); };
  const show = () => {
    const from = week ? 8 : 1; title.textContent = `March, ${from} to ${from + 6}`; head.replaceChildren(...days.map((d, i) => h("span", { class: !week && i === 2 ? "today" : null }, d + " ", h("b", {}, from + i))));
    all.replaceChildren(...events.filter(e => e.week === week && e.whole).map(e => h("div.whole", { "data-id": e.id, "data-tone": e.tone, style: { "--day": e.day, "--long": e.long } }, e.title)));
    grid.replaceChildren(...events.filter(e => e.week === week && !e.whole).map(e => { const box = h("button.event", { "data-id": e.id, "data-tone": e.tone, "aria-label": `${e.title}, ${days[e.day]} at ${time(e.from)}`, onclick: () => pick(e, box) }, h("b", {}, e.title), h("small")); place(e, box); drag(e, box); return box; }));
  };
  const pick = (e, box) => { picked?.classList.remove("picked"); picked = box; box.classList.add("picked"); };
  // You can move an event with the mouse, by quarters of an hour.
  const drag = (e, box) => { box.onpointerdown = p => { if (p.button) return; const at = api.where(p), day = e.day, from = e.from; let moves = false; box.setPointerCapture(p.pointerId); box.onpointermove = q => { const to = api.where(q), dx = to[0] - at[0], dy = to[1] - at[1]; if (!moves && Math.hypot(dx, dy) < 3) return; moves = true; box.classList.add("held"); const long = e.to - e.from; e.day = Math.min(6, Math.max(0, day + Math.round(dx / (grid.offsetWidth / 7)))); e.from = Math.min(19 - long, Math.max(first, from + Math.round(dy / hour * 4) / 4)); e.to = e.from + long; place(e, box); }; box.onpointerup = box.onpointercancel = () => { box.onpointermove = null; box.classList.remove("held"); }; }; };
  const find = one => events.find(e => e.id === one || (e.title === one && e.week === week)), box = e => el.querySelector(`[data-id="${e.id}"]`);
  const api = {
    where: p => [p.clientX, p.clientY], reset() { events = start(); week = 0; show(); }, week(n) { if (n === week) return; week = n; show(); }, find: (t, w = week) => events.find(e => e.title === t && e.week === w),
    add(e) { const n = { tone: "blue", ...e, id: ++id }; events.push(n); week = n.week; show(); const b = box(n); b.classList.add("new"); return b; },
    box: t => box(find(t)), mark(titles) { for (const t of titles) box(find(t))?.classList.add("found"); }, move(t, day, from) { const e = find(t), b = box(e), long = e.to - e.from; b.classList.remove("found"); b.classList.add("moving"); setTimeout(() => b.classList.remove("moving"), 520); e.day = day; e.from = from; e.to = from + long; place(e, b); return b; }, el,
  }; api.reset(); return api;
}

export function notes() {
  const list = h("div.list"), body = h("div.body", { contenteditable: "plaintext-only", role: "textbox", "aria-multiline": "true", "aria-label": "The note", spellcheck: "false" }); let all = [], open = null;
  const el = h("div.notes", {}, h("div.side", {}, h("div.bar", {}, h("b", {}, "Notes"), h("span.gap"), h("button.round", { "aria-label": "New note", onclick: () => { api.add(""); body.focus(); } }, sign("plus"))), list), body);
  const show = () => { list.replaceChildren(...all.map(n => { const [top, next = "No more text"] = n.text.split("\n").filter(Boolean); return h("button.item", { class: n === open ? "item on" : "item", onclick: () => { open = n; body.textContent = n.text; show(); } }, h("b", {}, top || "New note"), h("small", {}, next)); })); };
  body.oninput = () => { if (open) { open.text = body.innerText; show(); } };
  const api = { el, body, reset() { all = [{ text: "Shopping\nMilk, eggs, coffee" }, { text: "Ideas\nA star that listens" }, { text: "Books\nThe one Sam talked about" }]; open = all[0]; body.textContent = open.text; show(); }, add(text) { open = { text }; all.unshift(open); body.textContent = text; show(); return body; }, write(text) { open.text = text; body.textContent = text; body.scrollTop = body.scrollHeight; show(); }, get text() { return open.text; } }; api.reset(); return api;
}

export function reminders() {
  const list = h("div.list"), input = h("input", { placeholder: "New reminder", "aria-label": "New reminder", autocomplete: "off" }), count = h("span.count"); let all = [];
  const el = h("div.rem", {}, h("div.bar", {}, h("b", {}, "Reminders"), h("span.gap"), count), list, h("form.new", { onsubmit: e => { e.preventDefault(); if (input.value.trim()) { api.add(input.value.trim()); input.value = ""; } } }, h("i.ring"), input));
  const tally = () => count.textContent = all.filter(r => !r.done).length;
  const row = r => { const b = h("button.item", { "aria-pressed": String(!!r.done), onclick: () => { r.done = !r.done; b.setAttribute("aria-pressed", r.done); tally(); } }, h("i.ring", {}, sign("check")), h("span", {}, h("b", {}, r.title), r.when ? h("small", {}, r.when) : null)); return b; };
  const api = { el, input, reset() { all = [{ title: "Water the plants", when: "Today, 18:00" }, { title: "Send the invoice", when: "Tomorrow, 9:00" }, { title: "Call the bank", done: true }]; list.replaceChildren(...all.map(row)); input.value = ""; tally(); }, add(title, when) { const r = { title, when }, b = row(r); all.push(r); list.append(b); b.classList.add("new"); list.scrollTop = 999; tally(); return b; } }; api.reset(); return api;
}

/// Also used on the iPhone.
export function chat({ small = false } = {}) {
  const start = () => ({ Maya: [["in", "Are we still on for March?", "18:02"], ["in", "I can take the dates off", "18:03"]], "Design team": [["in", "Sam: The review is on Monday, right?", "17:20"], ["out", "Yes, 10:30", "17:24"]], You: [["out", "Printer: 2nd floor, by the window", "Mon"]], Dad: [["in", "Call me when you can", "12:11"]] });
  const tones = { Maya: "#d98b63", "Design team": "#6f86e8", You: "#4aa37b", Dad: "#b0893f" }; let all = start(), open = "Maya";
  const list = h("div.list"), title = h("b"), who = h("i.face"), talk = h("div.talk"), box = h("textarea", { placeholder: "Message", "aria-label": "Message", rows: 1, spellcheck: "false", onkeydown: e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); if (box.value.trim()) api.send(); } } }), send = h("button.go", { "aria-label": "Send", type: "submit" }, sign("send")); send.type = "submit";
  const el = h(small ? "div.chat.small" : "div.chat", {}, small ? null : h("div.side", {}, h("div.bar", {}, h("b", {}, "Chats")), list), h("div.main", {}, h("div.bar", {}, who, title), talk, h("form.new", { onsubmit: e => { e.preventDefault(); if (box.value.trim()) api.send(); } }, box, send)));
  const bubble = ([side, words, when]) => h("div.bubble", { "data-side": side }, words, h("small", {}, when, side === "out" ? h("i", {}, " ✓✓") : null));
  const show = () => { title.textContent = open; who.textContent = open[0]; who.style.background = tones[open]; talk.replaceChildren(...all[open].map(bubble)); talk.scrollTop = 9999; list.replaceChildren(...Object.keys(all).map(n => h("button.item", { class: n === open ? "item on" : "item", "data-who": n, onclick: () => api.open(n) }, h("i.face", { style: { background: tones[n] } }, n[0]), h("span", {}, h("b", {}, n), h("small", {}, all[n].at(-1)[1]))))); };
  const api = { el, box, go: send, reset() { all = start(); open = "Maya"; box.value = ""; show(); }, open(n) { open = n; box.value = ""; show(); return el.querySelector(`[data-who="${n}"]`); }, send() { all[open].push(["out", box.value.trim(), "now"]); box.value = ""; show(); const b = talk.lastElementChild; b.classList.add("new"); return b; } }; api.reset(); return api;
}

export function browser() {
  const page = h("div.page"), address = h("span.address"), back = h("button.round", { "aria-label": "Back", onclick: () => api.show("start") }, sign("back")), el = h("div.web", {}, h("div.bar", {}, back, h("div.where", {}, sign("lock"), address)), page);
  const flights = [["6:15", "9:55", "Northline", 142], ["9:40", "13:20", "Blue Air", 118], ["11:05", "14:45", "Northline", 171], ["14:15", "17:55", "Blue Air", 96], ["17:30", "21:10", "Vela", 133], ["20:45", "0:25", "Vela", 88]], hotels = [["Hôtel du Quai", "8.9", "By the river, 2 minutes on foot", 128], ["Maison Lune", "8.6", "A quiet street, breakfast included", 114], ["Le Petit Pont", "8.2", "Small rooms, a view of the bridge", 97]];
  const link = (name, about, icon, go) => h("button.link", { onclick: go }, sign(icon), h("span", {}, h("b", {}, name), h("small", {}, about)));
  const pages = {
    start: ["Start page", () => [h("h4", {}, "Where to?"), link("Flights to Paris", "3 March", "plane", () => api.show("flights")), link("Hotels by the Seine", "3 to 7 March", "moon", () => api.show("hotels")), h("a.link", { href: "https://github.com/sidgaikwad/friday", target: "_blank", rel: "noopener" }, sign("star"), h("span", {}, h("b", {}, "Friday on GitHub"), h("small", {}, "The real one. It opens in a new tab")))]],
    flights: ["flights.example/paris/3-march", () => [h("h4", {}, "Flights to Paris"), h("p", {}, "3 March · 6 found"), ...flights.map(([a, b, who, much]) => h("button.row", { "data-key": a, onclick: e => pick(e.currentTarget) }, h("b", {}, `${a} to ${b}`), h("span", {}, who), h("em", {}, `€${much}`)))]],
    hotels: ["stay.example/paris/seine", () => [h("h4", {}, "Hotels by the Seine"), h("p", {}, "3 to 7 March · 3 found"), ...hotels.map(([n, mark, about, much], i) => h("button.row.hotel", { "data-key": n, onclick: e => pick(e.currentTarget) }, h("i.photo", { "data-n": i }), h("span", {}, h("b", {}, n), h("small", {}, about)), h("u", {}, String(+mark)), h("em", {}, `€${much}`)))]],
  };
  const pick = b => { page.querySelector(".picked")?.classList.remove("picked"); b.classList.add("picked"); return b; };
  const api = { el, address, reset() { api.show("start"); }, show(name) { const [url, make] = pages[name]; address.textContent = url; back.disabled = name === "start"; page.replaceChildren(...make()); page.dataset.page = name; page.scrollTop = 0; }, row: k => page.querySelector(`[data-key="${k}"]`), rows: () => [...page.querySelectorAll(".row")], pick: k => pick(api.row(k)) }; api.reset(); return api;
}
