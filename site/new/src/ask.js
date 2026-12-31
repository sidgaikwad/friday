// The docs' search, in Friday's pill. It finds short answers first and then the places in the docs. No AI: it compares words, right here in the browser.
import { h, sign } from "./dom.js";
import { Sky } from "./sky.js";
import { themes, tones } from "./look.js";
const small = new Set("a an and are as at be but by can could did do does for from get has have how i if in is it its me my of on or our so that the their them then there they this to was we what when where which who why will with would you your friday please need needs without about tell show use using have there".split(" "));
/// Words that people use, and the words that the docs use.
const also = { cost: "free price pay key plan", price: "cost free pay", money: "cost free pay", expensive: "cost free", free: "cost", private: "leaves privacy", privacy: "leaves", data: "leaves sent", secure: "safe", danger: "safe", dangerous: "safe", trust: "safe", phone: "iphone", ios: "iphone", ipad: "iphone", siri: "iphone shortcuts", stop: "esc", cancel: "stop esc", quit: "stop", download: "install", setup: "set install", installing: "install", uninstall: "removing", remove: "removing", delete: "asks removing", microphone: "listen hear voice", mic: "listen microphone voice", hear: "listen voice", hindi: "languages", marathi: "languages", language: "languages", offline: "internet", wifi: "internet", online: "internet", chatgpt: "openai plan", openai: "chatgpt key", claude: "anthropic plan", anthropic: "claude", gemini: "google", windows: "mac need", intel: "silicon", warning: "warn open", malware: "warn", virus: "warn", unidentified: "warn", broken: "doesnt work", crash: "doesnt work", bug: "doesnt work telling", problem: "doesnt work", error: "doesnt work", freefall: "compared", skydive: "compared", better: "compared", vs: "compared", password: "touches", passwords: "touches", fast: "ready seconds real", slow: "ready seconds real", speed: "seconds real", quick: "seconds real", learn: "memory next saved", remember: "memory keeps", memory: "keeps saved", github: "code open", source: "code open", license: "mit licence", licence: "mit" };
const stem = w => w.length > 3 ? w.replace(/(ing|ed|es|s|e)$/, "") : w, cut = t => t.toLowerCase().replace(/[’']/g, "").match(/[\p{L}\p{N}]+/gu) ?? [];
const safe = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export class Ask {
  constructor(box, { docs, calm, leave }) {
    this.docs = docs; this.calm = calm; this.leave = leave; const id = this.id = "found" + Math.random().toString(36).slice(2, 7), canvas = h("canvas", { "aria-hidden": "true" });
    this.sky = new Sky(canvas, 96, 76); Object.assign(this.sky, { dots: Math.min(3, (devicePixelRatio || 1) + .5), sparks: false, calm, energy: .42, light: themes.midnight.light, at: { x: 48, y: 38, size: 52 } });
    this.input = h("input", { type: "search", role: "combobox", placeholder: "Ask in your own words", autocomplete: "off", spellcheck: "false", enterkeyhint: "search", "aria-label": "Ask or search the docs", "aria-expanded": "false", "aria-controls": id, "aria-autocomplete": "list", maxlength: 120 }); this.says = h("small", { role: "status" }); this.clear = h("button", { "aria-label": "Clear", onclick: () => { if (!this.input.value && leave) return leave(); this.input.value = ""; this.look(); this.input.focus(); } }, sign("cross")); this.clear.hidden = !leave;
    this.inner = h("div", { id }); this.out = h("div.out12", {}, this.inner); this.pill = h("div.pill12", { role: "search" }, h("div.top12", {}, canvas, this.input, this.says, this.clear), this.out); box.append(this.pill); this.box = box;
    this.input.oninput = () => { this.sky.energy = 1; this.look(); }; this.input.onfocus = () => { this.load(); if (this.inner.childElementCount) this.open(true); }; this.input.onkeydown = e => this.key(e); this.inner.onclick = e => { const hit = e.target.closest("[data-n]"); if (hit && this.hits[hit.dataset.n].q) { e.preventDefault(); this.pick(this.hits[hit.dataset.n]); } else if (e.target.closest("a")) leave?.(); };
    addEventListener("pointerdown", e => { if (!box.contains(e.target) && !leave && !e.target.closest?.(".quick12")) this.open(false); }); new ResizeObserver(() => this.fit()).observe(this.inner); new IntersectionObserver(([e]) => { this.seen = e.isIntersecting; if (this.seen) this.run(); }).observe(box);
  }
  run() { if (this.runs) return; this.runs = true; let before = performance.now(); const go = now => { if (!this.seen) { this.runs = false; return; } requestAnimationFrame(go); this.sky.draw(Math.min(.05, (now - before) / 1000)); before = now; if (this.sky.energy > .42) this.sky.energy = Math.max(.42, this.sky.energy - .012); }; requestAnimationFrame(go); }
  load() { return this.words ??= fetch(this.docs + "words.json").then(r => r.json()).then(list => { this.list = list.map(x => ({ ...x, head: cut(x.q ?? x.h ?? "").map(stem), page: cut(x.p ?? "").map(stem), body: cut(x.t).map(stem) })); const seen = this.seenIn = new Map(); for (const x of this.list) for (const w of new Set([...x.head, ...x.page, ...x.body])) seen.set(w, (seen.get(w) ?? 0) + 1); return this.list; }).catch(() => { this.words = null; }); }
  open(on) { this.isOpen = on; this.input.setAttribute("aria-expanded", String(on)); this.fit(); }
  fit() { this.out.style.height = this.isOpen ? this.inner.offsetHeight + "px" : "0px"; this.out.inert = !this.isOpen; }
  state(s, says = "") { this.pill.dataset.s = s; this.says.textContent = says; this.sky.light = s === "knows" ? tones.done : themes.midnight.light; }

  find(text) {
    const words = cut(text), own = words.filter(w => !small.has(w)), asks = (own.length ? own : words).map(w => ({ w: stem(w), more: (also[w] ?? also[stem(w)] ?? "").split(" ").filter(Boolean).map(stem) })), last = asks.at(-1);
    const has = (list, w, start) => list.reduce((n, x) => n + (x === w ? 1 : start && w.length > 1 && x.startsWith(w) ? .7 : 0), 0);
    /// A word that stands in few places says more.
    const rare = w => { let n = 0; for (const [x, k] of this.seenIn) if (x === w || w.length > 3 && x.startsWith(w)) n += k; return Math.log(1 + this.list.length / (n || 4)); }; for (const a of asks) a.rare = rare(a.w); const all = asks.reduce((n, a) => n + a.rare, 0);
    return this.list.map(x => { let score = 0, met = 0; for (const a of asks) { const start = a === last || a.w.length > 3, own = 7 * Math.min(1, has(x.head, a.w, start)) + 3.5 * Math.min(1, has(x.page, a.w, start)) + 1.4 * Math.min(2.5, has(x.body, a.w, start)), more = a.more.length ? Math.max(...a.more.map(w => 4 * Math.min(1, has(x.head, w)) + 1.6 * Math.min(1, has(x.page, w)) + .5 * Math.min(2, has(x.body, w)))) : 0, one = Math.max(own, more); if (one > .6) met += a.rare; score += one * a.rare; } return { x, score: score * (met / all) ** 1.6 * (x.q ? 1.5 : 1) }; }).filter(r => r.score > 1.2).sort((a, b) => b.score - a.score).slice(0, 6).map(r => r.x);
  }
  async look() {
    const text = this.input.value.trim(); this.clear.hidden = !text && !this.leave; if (!text) { this.at = -1; this.hits = []; this.state(""); this.open(false); return; } if (!this.list) { this.state("", "Looking…"); await this.load(); if (this.input.value.trim() !== text) return; if (!this.list) { this.state("", "Can't look now"); return; } }
    const hits = this.hits = this.find(text), words = cut(text).filter(w => w.length > 1 && !small.has(w)).map(w => stem(w).replace(/[^\p{L}\p{N}]/gu, "")).filter(Boolean), light = t => words.length ? safe(t).replace(new RegExp(`(?<![\\p{L}\\p{N}&])(${words.join("|")})[\\p{L}]*`, "giu"), "<mark>$&</mark>") : safe(t);
    if (!hits.length) { this.at = -1; this.state("", "Nothing found"); this.inner.removeAttribute("role"); this.inner.replaceChildren(h("p.none12", { html: `I don't know that one. Try other words, or <a href="https://github.com/sidgaikwad/friday/issues">ask on GitHub</a>.` })); this.open(true); return; }
    /// The words around the first place where one of yours stands.
    const near = t => { const i = words.length ? t.toLowerCase().search(new RegExp(words.join("|"), "u")) : -1; if (i < 90) return t.slice(0, 190); const from = t.lastIndexOf(" ", i - 50) + 1; return "… " + t.slice(from, from + 190); };
    this.state("", "No AI needed"); this.inner.setAttribute("role", "listbox"); this.inner.setAttribute("aria-label", "What was found"); this.inner.replaceChildren(...hits.map((x, n) => h("a.hit12", { href: (x.q ? this.docs || "./" : this.docs) + x.u, id: this.id + n, role: "option", "aria-selected": "false", "data-n": String(n), tabindex: "-1" }, sign(x.q ? "star" : "next"), h("b", { html: x.q ? light(x.q) : `${light(x.h || x.p)}${x.h ? ` <i>in ${safe(x.p)}</i>` : ""}` }), h("small", { html: light(near(x.t)) })))); this.inner.scrollTop = 0; this.mark(0); this.open(true);
  }
  mark(n) { const all = [...this.inner.querySelectorAll(".hit12")]; if (!all.length) return; this.at = (n + all.length) % all.length; all.forEach((e, i) => e.setAttribute("aria-selected", String(i === this.at))); this.input.setAttribute("aria-activedescendant", all[this.at].id); if (n) all[this.at].scrollIntoView({ block: "nearest" }); }
  key(e) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { if (!this.inner.querySelector(".hit12")) return; e.preventDefault(); this.open(true); this.mark(this.at + (e.key === "ArrowDown" ? 1 : -1)); }
    else if (e.key === "Enter" && !e.isComposing) { const hit = this.inner.querySelectorAll(".hit12")[this.at]; if (!hit) return; e.preventDefault(); const x = this.hits[this.at]; if (x.q) this.pick(x); else { hit.click(); } }
    else if (e.key === "Escape" && this.leave) { e.preventDefault(); this.leave(); }
    else if (e.key === "Escape" && (this.input.value || this.isOpen)) { e.preventDefault(); e.stopPropagation(); this.input.value = ""; this.look(); }
  }
  /// A short answer comes out of the pill.
  pick(x) {
    this.input.value = x.q; this.clear.hidden = false; this.at = -1; this.input.removeAttribute("aria-activedescendant"); this.state("knows", "I know this one"); if (!this.calm) this.sky.burst(); this.inner.removeAttribute("role"); this.inner.removeAttribute("aria-label");
    const answer = h("div.said12", { role: "status" }, h("p", {}, x.t), x.go && h("a.go12", { href: /^(https|#)/.test(x.go[0]) ? x.go[0] : this.docs + x.go[0] }, x.go[1], sign("next"))); this.inner.replaceChildren(answer); this.open(true); if (!this.calm) answer.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 280, easing: "cubic-bezier(.23,1,.32,1)" });
  }
  async answer(id) { await this.load(); const x = this.list?.find(x => x.u === "#" + id); if (x) this.pick(x); return !!x; }
}
