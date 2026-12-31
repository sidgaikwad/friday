// The app windows around the Mac. They look like the apps you know, with one thing in each, and big enough to read. Everything in them is made up.
import { h, sign } from "./dom.js";
import { icon, photo } from "./icons.js";
const lights = () => h("i.lights3", { "aria-hidden": "true" }, h("i"), h("i"), h("i")), gap = () => h("i.gap");
const frame = (kind, w, high, bar, ...body) => ({ kind, w, h: high, el: h("section.pane." + kind, { "aria-hidden": "true" }, h("header", {}, lights(), bar), h("div.inside", {}, body)) });
/// Something that has just come: it rises a little and shines for a moment.
const fresh = el => { el.classList.add("fresh"); return el; };

// MARK: Browser
const airlines = { "Blue Air": ["#1457c7", "M3 14c6 1 9-3 18-8-3 8-9 13-18 11Z"], Northline: ["#c8102e", "M4 17 12 6l8 11h-4.5L12 12l-3.5 5Z"], Vela: ["#0b7d6e", "M12 4v13H4ZM13.5 8v9H20Z"] }, logo = n => h("i.airline", { html: `<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="${airlines[n][0]}"/><path d="${airlines[n][1]}" fill="#fff" transform="translate(3.600 3.600) scale(.7)"/></svg>` });
const top = (name, ...more) => h("div.top", {}, h("b", {}, name), more), vase = (d, k) => `<svg viewBox="0 0 80 80"><ellipse cx="40" cy="71" rx="19" ry="3.5" fill="#000" opacity=".16"/><path d="${d}" fill="${k}"/><path d="${d}" fill="url(#v)"/><defs><linearGradient id="v"><stop stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".30"/></linearGradient></defs></svg>`;
const pages = {
  start: () => [h("h5", {}, "Favorites"), h("div.liked", {}, [["News", "#d9534a"], ["Mail", "#2f7cf0"], ["Music", "#8b5cf0"], ["Recipes", "#e8912d"], ["Photos", "#1fa968"]].map(([n, k]) => h("span", {}, h("i", { style: { background: k } }, n[0]), n)))],
  flights: () => [top("meridian", h("span.on", {}, icon("plane"), "Flights"), h("span", {}, icon("bed"), "Hotels")), h("div.rows", {}, [["6:15", "9:55", "Northline", 142], ["9:40", "13:20", "Blue Air", 118], ["14:15", "17:55", "Blue Air", 96], ["20:45", "0:25", "Vela", 88]].map(([a, b, who, much]) => h("p.row", { "data-key": a }, logo(who), h("span", {}, h("b", {}, `${a} – ${b}`), h("small", {}, who)), h("em", {}, "€" + much))))],
  hotels: () => [top("meridian", h("span", {}, icon("plane"), "Flights"), h("span.on", {}, icon("bed"), "Hotels")), h("div.stays", {}, [["Hôtel du Quai", "8.9", 128], ["Maison Lune", "8.6", 114], ["Le Petit Pont", "8.2", 97]].map(([n, mark, much], i) => h("figure", { "data-key": n }, h("i.photo", { style: { "background-image": `url(assets/room-${i + 1}.webp)` } }), h("b", {}, n), h("span", {}, h("u", {}, mark), h("em", {}, "€" + much)))))],
  louvre: () => [top("Louvre", h("span", {}, "Visit"), h("span", {}, "Works")), h("h5", {}, "Opening hours"), h("div.hours", {}, [["Wednesday", "9:00 – 21:00"], ["Thursday", "9:00 – 18:00"], ["Friday", "9:00 – 21:00"], ["Saturday", "9:00 – 18:00"]].map(([d, t]) => h("p", { "data-key": d }, d, h("b", {}, t))))],
  train: () => [top("lignes", h("span.on", {}, "Trains")), h("h5", {}, "Paris to Versailles"), h("div.way", { "data-key": "way" }, h("b", {}, "Paris"), h("i.rail", {}, h("em", {}, "RER C, 40 min")), h("b", {}, "Versailles")), h("div.hours", {}, [["9:12", "9:52"], ["9:42", "10:22"]].map(([a, b]) => h("p", { "data-key": a }, a, h("b", {}, b))))],
  dentist: () => [h("div.hero", {}, h("small", {}, "Family dentist since 1998"), h("h5", {}, "Bright Street Dental"), h("p", { "data-key": "hours" }, h("i.dot"), "Open today until 19:00"), h("button.main", { "data-key": "book", tabindex: -1 }, "Book online"))],
  kinds: () => [top("Bright Street Dental", h("span.count", {}, "1 of 3")), h("div.rows", {}, [["Check-up", "30 min"], ["Cleaning", "45 min"], ["Toothache", "20 min"]].map(([n, t]) => h("p.row.pick", { "data-key": n }, h("i.radio"), h("b", {}, n), h("em", {}, t))))],
  times: () => [top("Bright Street Dental", h("span.count", {}, "2 of 3")), h("div.times", {}, [["Mon", "9:20", "11:00"], ["Tue", "10:40", "17:30"], ["Wed", "8:40", "17:10"], ["Thu", "12:00", "17:40"], ["Fri", "9:00"]].map(([d, ...all]) => h("div", {}, h("small", {}, d), all.map(t => h("i", { "data-key": `${d} ${t}`, "data-late": parseInt(t) >= 17 || null }, t)))))],
  form: () => [top("Bright Street Dental", h("span.count", {}, "3 of 3")), h("div.form", {}, [["name", "Name"], ["phone", "Phone"], ["why", "Reason"]].map(([k, n]) => h("label", {}, n, h("i.field", { "data-key": k }))), h("button.main", { "data-key": "press", tabindex: -1 }, "Book"))],
  booked: when => [h("div.hero.good", {}, h("i.tick", { "data-key": "tick" }, icon("check")), h("h5", {}, "You're booked in"), h("p", { "data-key": "when" }, when), h("small", {}, "Check-up, Bright Street Dental"))],
  shop: () => [h("div.shop", {}, h("div.top", {}, h("b", {}, "Loom & Clay"), h("span", {}, "Vases"), h("span", {}, "Bowls"), h("i.moon", { "data-key": "moon" }, sign("moon"))), h("div.goods", {}, [["M29 12h22c-1 9 13 17 13 34 0 15-9 25-24 25s-24-10-24-25c0-17 14-25 13-34Z", "#c26e4a", "Terra", 48], ["M33 10h14v16c12 6 15 15 13 27-2 11-9 18-20 18s-18-7-20-18c-2-12 1-21 13-27Z", "#6f8a7a", "Sage", 62], ["M24 24c0-9 32-9 32 0 2 16 6 20 5 31-1 10-10 16-21 16s-20-6-21-16c-1-11 3-15 5-31Z", "#d8c5a2", "Sand", 39]].map(([d, k, n, much]) => h("figure", {}, h("i", { html: vase(d, k) }), h("b", {}, n), h("em", {}, "€" + much)))))],
  merge: () => [top("code.example", h("span", {}, "shop")), h("div.pull", {}, h("h5", {}, "Dark mode"), h("p", {}, h("u", {}, "Open"), "dark-mode into main"), h("p.ok", { "data-key": "checks" }, icon("check"), h("b", {}, "42 of 42 tests pass")), h("p.ok", {}, icon("check"), h("b", {}, "3 commits, 4 files")))],
};
export function browser() {
  const address = h("span", {}, "Search"), page = h("div.page", {}, pages.start()), one = frame("web", 440, 306, h("div.where2", {}, icon("lock"), address), page), find = k => page.querySelector(`[data-key="${k}"]`);
  return Object.assign(one, { find, page, go(url, name, ...more) { address.textContent = url; one.el.dataset.page = name; page.replaceChildren(...pages[name](...more)); page.classList.remove("comes"); page.offsetWidth; page.classList.add("comes"); return page.firstChild; },
    pick(k) { page.querySelector(".picked")?.classList.remove("picked"); const e = find(k); e.classList.add("picked"); return e; }, only(sel) { for (const e of page.querySelectorAll(sel)) e.classList.add("out"); }, dark(on) { page.querySelector(".shop").classList.toggle("dark", on); } });
}

// MARK: Calendar. Five days side by side.
export function calendar(month, days, busy = []) {
  const cols = days.map(([d, n]) => h("div.day", {}, h("small", {}, d), h("b", {}, n), h("i.track"))), all = h("div.all2"), grid = h("div.grid2", {}, cols), one = frame("cal2", 440, 306, [h("b", {}, month), gap(), h("span.week", {}, "Week")], grid, all), at = t => (t - 8) / 12 * 100;
  const time = t => `${Math.floor(t)}:${String(Math.round(t % 1 * 60)).padStart(2, "0")}`, api = Object.assign(one, { cols, add(day, from, to, title, tone = "blue", new_ = true) { const e = h("div.what", { "data-tone": tone, style: { top: at(from) + "%", "--high": (to - from) / 12 * 100 + "%" } }, h("b", {}, title), to - from > 1.6 ? h("small", {}, time(from)) : null); cols[day].lastChild.append(e); return new_ ? fresh(e) : e; },
    long(from, many, title) { const e = h("div.whole2", { style: { "--from": from, "--many": many } }, title); all.append(e); grid.classList.add("down"); return fresh(e); }, light(list, k = "lit2") { cols.forEach((c, i) => c.classList.toggle(k, list.includes(i))); return cols[list[0]]; } }); for (const b of busy) api.add(...b, false); return api;
}

// MARK: Notes, reminders, chat
export function notes(before) {
  const page = h("div.sheet2", {}), one = frame("note2", 340, 316, [icon("ticks"), gap(), icon("compose")], page); const api = Object.assign(one, { page, clear() { page.replaceChildren(); }, title(t = "") { const e = h("h5", {}, t); page.append(e); return e; }, line(day, words = "") { const e = h("p", {}, day ? h("em", {}, day) : h("i.bullet"), h("span", {}, words)); page.append(e); page.scrollTop = 9999; return e.lastChild; } });
  if (before) { api.title(before[0]); before.slice(1).forEach(l => api.line(null, l)); } return api;
}
export function reminders(before = []) {
  const list = h("div.todo"), many = h("em"), one = frame("rem2", 340, 226, null, h("h5", {}, "Reminders", many), list), api = Object.assign(one, { add(title, when, new_ = true) { const e = h("p", {}, h("i.ring2"), h("span", {}, h("b", {}, title), h("small", {}, when))); list.append(e); many.textContent = list.childElementCount; list.scrollTop = 9999; return new_ ? fresh(e) : e; } }); for (const b of before) api.add(...b, false); return api;
}
const ticks = `<svg viewBox="0 0 18 11" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"><path d="m1 5.800 3.300 3.5L10.500 1.700M8 9.200 14.600 1.700"/></svg>`;
export function chat(name, before = []) {
  const talk = h("div.talk2"), box = h("span.write2", {}, h("i.type2")), go = h("i.go2", {}, icon("send")), one = frame("chat2", 370, 372, [h("i.face2", { style: { "background-image": photo("sea") } }), h("span", {}, h("b", {}, name), h("small", {}, "online")), gap(), icon("video"), icon("call")], talk, h("div.foot2", {}, box, go));
  const say = (side, words, when) => { const e = h("p", { "data-side": side }, words, h("small", {}, when, side === "out" ? h("i", { html: ticks }) : null)); talk.append(e); return e; }; for (const b of before) say(...b);
  return Object.assign(one, { go, box, say: (...a) => fresh(say(...a)), put(words) { box.firstChild.textContent = words; one.el.classList.toggle("typed", !!words); return box; } });
}

// MARK: Terminal and code
export function terminal(name) {
  const page = h("div.lines2"), one = frame("term", 450, 300, h("b", {}, name), page);
  return Object.assign(one, { page, line(words, tone = "", mark = "") { const e = h("p", { "data-tone": tone }, mark ? h("i", {}, mark) : null, h("span", {}, words)); page.append(e); page.scrollTop = 9999; return e.lastChild; } });
}
export function editor() {
  const tab = h("b"), sum = h("span.sum"), page = h("div.lines2"), one = frame("term.edit", 450, 300, [tab, gap(), sum], page);
  return Object.assign(one, { page, file(name, plus, minus) { tab.textContent = name; sum.replaceChildren(h("i", { "data-tone": "good" }, "+" + plus), minus ? h("i", { "data-tone": "bad" }, "−" + minus) : ""); page.replaceChildren(); return tab; }, line(words, tone = "") { const e = h("p", { "data-tone": tone }, h("i", {}, tone === "good" ? "+" : tone === "bad" ? "−" : ""), h("span", {}, words)); page.append(e); return e.lastChild; } });
}
export function checks() { const list = h("div.todo"), one = frame("rem2.check2", 340, 226, null, h("h5", {}, "Tests"), list); return Object.assign(one, { add(title, good) { const e = h("p", { "data-good": String(good) }, h("i.ring2", {}, sign(good ? "check" : "cross")), h("span", {}, h("b", {}, title))); list.append(e); return fresh(e); }, clear() { list.replaceChildren(); } }); }

// MARK: People, a call, and what Friday has learned
export function contact() { const card = h("div.person"), one = frame("who2", 340, 240, null, h("div.find2", {}, icon("search"), h("i.type2")), card); return Object.assign(one, { card, seek(t) { one.el.querySelector(".type2").textContent = t; return card; }, show(name, job, mail) { const e = h("div", {}, h("i.face2.big2", { style: { "background-image": photo("hills") } }), h("b", {}, name), h("small", {}, job), h("small.mail", {}, mail)); card.replaceChildren(e); return fresh(e); } }); }
export function call() { const link = h("p.link"), one = frame("call2", 350, 236, h("b", {}, "Call"), h("div.two", {}, h("i.face2.big2", { style: { "background-image": photo("hills") } }), h("i.face2.big2.me2", {}, "You")), link); return Object.assign(one, { link, make(t) { link.replaceChildren(icon("video"), t); return fresh(link); } }); }
export function memory() {
  const who = h("i.slot", {}, "who"), when = h("i.slot", {}, "when"), one = frame("mem", 440, 270, [h("i.star2", {}, sign("star")), h("b", {}, "Learned")], h("div.plan", { "data-key": "plan" }, h("p", {}, "Set up a meeting with ", who, " on ", when), h("small", {}, "Learned on 12 February. 8 steps, no AI")), h("div.plan.old", {}, h("p", {}, "WhatsApp ", h("i.slot", {}, "who"), ": ", h("i.slot", {}, "what"))), h("div.plan.old", {}, h("p", {}, "Make a note: ", h("i.slot", {}, "what"))));
  return Object.assign(one, { plan: one.el.querySelector(".plan"), fill(a, b) { who.textContent = a; when.textContent = b; for (const e of [who, when]) e.classList.add("full"); one.el.querySelector(".plan").classList.add("picked"); return who; } });
}
