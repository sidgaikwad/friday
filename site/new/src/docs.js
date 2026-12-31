// What the docs pages do: the search, the place where you are, copying, and the end of the page. Without it, every page can still be read.
import { h, sign } from "./dom.js";
import { Ask } from "./ask.js";
import { Foot } from "./foot.js";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], { docs } = document.body.dataset, calm = matchMedia("(prefers-reduced-motion: reduce)").matches, crown = $(".crown");

// MARK: Ask or search
const here = $("[data-here]"); let ask = here && new Ask(here, { docs, calm }), over;
const search = () => { if (ask && here) { scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }); ask.input.focus({ preventScroll: true }); return; } if (!over) { const box = h("div.ask12"); over = h("dialog.over12", { "aria-label": "Ask or search", onclick: e => { if (e.target === over) over.close(); } }, box); document.body.append(over); ask = new Ask(box, { docs, calm, leave: () => over.close() }); } if (!over.open) over.showModal(); ask.input.focus(); ask.input.select(); ask.load(); };
$(".find12").onclick = search;
addEventListener("keydown", e => { const types = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable; if (e.key === "/" && !types && !e.metaKey && !e.ctrlKey && !e.altKey || e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); search(); } });
for (const a of $$(".quick12 a")) a.onclick = e => { e.preventDefault(); ask.answer(a.hash.slice(1)); };
/// A link to a short answer opens it.
const reveal = () => { const one = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (one?.tagName === "DETAILS") { one.open = true; one.scrollIntoView({ block: "center" }); } }; addEventListener("hashchange", reveal); reveal();

// MARK: Where you are
const links = $$(".here12 a"), heads = links.map(a => document.getElementById(a.hash.slice(1))).filter(Boolean), where = $(".where12"), side = $(".here12 nav"), dot = side && h("i", { "aria-hidden": "true" }, sign("star")); side?.append(dot); let at = -2;
function mark() {
  crown.style.setProperty("--cover", Math.min(1, scrollY / 60).toFixed(3)); if (!heads.length) return; const line = innerHeight * .3, end = scrollY + innerHeight > document.documentElement.scrollHeight - 4; let now = heads.findLastIndex(e => e.getBoundingClientRect().top < line); if (end && now < 0) now = heads.length - 1; if (now === at) return; at = now;
  links.forEach((a, i) => { if (i === now) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); }); const a = links[Math.max(0, now)]; if (dot) { dot.style.transform = `translateY(${a.offsetTop + Math.min(a.offsetHeight, 30) / 2 - 5.5}px)`; dot.style.opacity = now < 0 ? .45 : 1; } if (where) where.querySelector("em").textContent = now < 0 ? "" : links[now].textContent; if (now >= 0 && side.parentElement.scrollHeight > side.parentElement.clientHeight) a.scrollIntoView({ block: "nearest" });
}
addEventListener("scroll", mark, { passive: true }); addEventListener("resize", () => { at = -2; mark(); }); mark();

// MARK: The menu on a phone
if (where) {
  const sheet = h("nav.sheet12", { id: "sheet12", "aria-label": "All docs pages" }); sheet.append(...[...$(".rail12 nav").children].map(e => e.cloneNode(true))); const now = sheet.querySelector("[aria-current]"); if (links.length) now?.after(h("div.in12", {}, links.map(a => h("a", { href: a.hash }, a.textContent)))); document.body.append(sheet);
  const show = on => { where.setAttribute("aria-expanded", String(on)); sheet.classList.toggle("open12", on); if (on) now?.scrollIntoView({ block: "nearest" }); }; where.onclick = () => show(where.getAttribute("aria-expanded") !== "true"); sheet.onclick = e => { if (e.target.closest("a")) show(false); }; addEventListener("keydown", e => { if (e.key === "Escape" && sheet.classList.contains("open12")) { show(false); where.focus(); } }); addEventListener("pointerdown", e => { if (!sheet.contains(e.target) && !where.contains(e.target)) show(false); });
}

// MARK: Copying
const copy = async (button, text) => { const word = button.querySelector("span"), before = button.dataset.word ??= word.textContent; try { await navigator.clipboard.writeText(await text()); word.textContent = "Copied"; button.dataset.done = ""; } catch { word.textContent = "Couldn't copy"; } clearTimeout(button.wait); button.wait = setTimeout(() => { word.textContent = before; delete button.dataset.done; }, 1800); };
for (const b of $$(".copy12")) b.onclick = () => copy(b, async () => b.parentElement.querySelector("code").textContent); for (const b of $$(".take12")) b.onclick = () => copy(b, async () => { const r = await fetch(b.dataset.from); if (!r.ok) throw new Error(); return await r.text(); });

// MARK: The diagrams. What you are reading is bright, and a box shows its own ways.
if (!calm) { const sees = new IntersectionObserver(list => { for (const e of list) if (e.isIntersecting || e.boundingClientRect.top < innerHeight * .4) e.target.classList.add("on12"); else e.target.classList.remove("on12"); }, { rootMargin: "0px 0px -24% 0px" }); for (const t of $$(".talk12")) { t.classList.add("moves12"); for (const li of t.querySelectorAll(".goes12, .aside12")) sees.observe(li); } }
for (const f of $$(".flow12")) { const show = id => { f.classList.toggle("asks12", !!id); if (!id) return; const near = new Set([id]); for (const w of f.querySelectorAll(".way, .says")) { const on = w.dataset.from === id || w.dataset.to === id; w.classList.toggle("near12", on); if (on) near.add(w.dataset.from).add(w.dataset.to); } for (const b of f.querySelectorAll(".box")) b.classList.toggle("near12", near.has(b.dataset.id)); }; for (const b of f.querySelectorAll(".box")) { b.onpointerenter = () => show(b.dataset.id); b.onpointerleave = () => show(null); } }

window.docs12 = { ask: () => ask, foot: new Foot($(".foot11"), { calm }) };
