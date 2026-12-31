// The small part of Markdown that docs/ uses, turned into the parts of our pages.
import { signs } from "../src/dom.js";
import { code } from "./parts.js";
import { sequence } from "./sequence.js";
import { flow } from "./flows.js";
export const safe = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const slug = t => t.toLowerCase().replace(/[`*"“”?!.,:;()'’/]/g, "").trim().replace(/\s+/g, "-");
export const plain = t => t.replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*`]/g, "").replace(/"([^"]*)"/g, "“$1”").trim();
const sign = n => `<i class="sign" aria-hidden="true">${signs[n]}</i>`;

/// `to(link)` says where a link of the docs leads on the site.
export function inline(text, to, { keys = true } = {}) {
  const kept = [], keep = html => `\u0001${kept.push(html) - 1}\u0002`;
  let t = safe(text).replace(/`([^`]+)`/g, (_, c) => keep(`<code>${c}</code>`));
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, words, link) => { const [href, away] = to(link); return keep(`<a href="${href}"${away ? ` class="away12"` : ""}>`) + words + keep("</a>"); });
  t = t.replace(/\*\*(.+?)\*\*/g, (_, b) => / &gt; /.test(b) ? keep(`<b class="path12">`) + b.split(" &gt; ").join(keep(`<i>›</i>`)) + keep("</b>") : keep("<b>") + b + keep("</b>")).replace(/(^|[\s(])\*([^*]+)\*/g, (_, a, e) => a + keep("<em>") + e + keep("</em>"));
  t = t.replace(/(^|[\s(\u0002])"/g, "$1“").replace(/"/g, "”");
  if (keys) t = t.replace(/\bEsc\b(?! throws)/g, keep("<kbd>esc</kbd>")).replace(/⌘/g, keep("<kbd>⌘</kbd>"));
  for (let i = 0; i < 3; i++) t = t.replace(/\u0001(\d+)\u0002/g, (_, n) => kept[n]);
  return t;
}

const cells = line => line.trim().replace(/^\||\|$/g, "").split("|").map(c => c.trim());
/// How far something is, as one short mark and the rest of the words.
const tried = text => { const [first, ...rest] = text.split(/, |: /), s = /^yes/i.test(first) ? "yes" : /^only/i.test(first) ? "some" : "no", said = s === "yes" ? "Tried" : s === "some" ? "Partly" : "Not yet", more = s === "yes" ? rest.join(", ") : s === "some" ? text.replace(/^only /i, "") : rest.join(": ") || text.replace(/^not /i, "not "); return `<span class="tried12" data-s="${s}"><b>${said}</b>${more && !/^not checked yet$/i.test(text) ? `<small>${safe(more[0].toUpperCase() + more.slice(1))}</small>` : ""}</span>`; };

function table(lines, to) {
  const head = cells(lines[0]), sides = cells(lines[1]).map(c => /-:$/.test(c)), rows = lines.slice(2).map(cells), bare = head.every(c => !c), says = /^Say or/.test(head[0]);
  const cell = (c, i) => {
    if (says && i === 0) { const quoted = c.match(/^"(.+)"$/); return `<th scope="row">${quoted ? `<span class="say12">${sign("star")}<span>${safe(quoted[1][0].toUpperCase() + quoted[1].slice(1))}</span></span>` : `<span class="does12">${inline(c, to)}</span>`}</th>`; }
    if (head[i] === "Tried?") return `<td data-h="Tried?">${tried(c)}</td>`;
    const tag = i === 0 ? "th" : "td"; return `<${tag}${i === 0 ? ` scope="row"` : ""}${head[i] ? ` data-h="${safe(plain(head[i]))}"` : ""}${sides[i] ? ` class="right12"` : ""}>${inline(c, to)}</${tag}>`;
  };
  return `<div class="table12${says ? " says12" : ""}${bare ? " bare12" : ""}" data-n="${head.length}"><table>${bare ? "" : `<thead><tr>${head.map((c, i) => `<th scope="col"${sides[i] ? ` class="right12"` : ""}>${inline(c, to, { keys: false })}</th>`).join("")}</tr></thead>`}<tbody>${rows.map(r => `<tr>${r.map(cell).join("")}</tr>`).join("")}</tbody></table></div>`;
}

/// The page as HTML, its headings, and its sections as plain words for the search.
export function read(source, to, id) {
  const lines = source.replace(/\r/g, "").split("\n"), out = [], heads = [], parts = []; let i = 0, title = "", part = null, charts = 0;
  const word = t => part && part.text.push(plain(t)), item = /^(\s*)(?:[-*]|\d+\.)\s+(.*)$/;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const h = line.match(/^(#{1,4}) (.*)$/);
    if (h) { const text = h[2], n = h[1].length, anchor = slug(plain(text)); i++; if (n === 1) { title = plain(text); part = { id: "", name: title, text: [] }; parts.push(part); continue; } heads.push({ n, id: anchor, name: plain(text) }); part = { id: anchor, name: plain(text), text: [] }; parts.push(part); out.push(`<h${n} id="${anchor}"><a href="#${anchor}">${inline(text, to, { keys: false })}</a></h${n}>`); continue; }
    if (/^```/.test(line)) { const kind = line.slice(3).trim(), body = []; i++; while (i < lines.length && !/^```/.test(lines[i])) body.push(lines[i++]); i++; if (kind === "mermaid") { out.push(/^\s*sequence/.test(body[0]) ? sequence(body, part?.name ?? title) : flow(body, `${id}-${++charts}`, part?.name ?? title)); continue; } word(body.join(" ")); out.push(`<figure class="code12"><button type="button" class="copy12" aria-label="Copy">${sign("copy")}<span>Copy</span></button><pre><code>${body.map(l => { const m = kind === "bash" && l.match(/^(\S.*?)(\s+#.*)$/); return m ? safe(m[1]) + `<i>${safe(m[2])}</i>` : safe(l); }).join("\n")}</code></pre></figure>`); continue; }
    if (/^\|/.test(line)) { const rows = []; while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]); rows.filter((_, n) => n !== 1).forEach(r => word(cells(r).join(". "))); out.push(table(rows, to)); continue; }
    if (/^>/.test(line)) { const body = []; while (i < lines.length && /^>/.test(lines[i])) body.push(lines[i++].replace(/^> ?/, "")); word(body.join(" ")); out.push(`<aside class="note12">${sign("info")}<p>${inline(body.join(" "), to)}</p></aside>`); continue; }
    if (item.test(line)) { const ordered = /^\s*\d/.test(line), list = [], start = line.match(/^\s*(\d+)/)?.[1]; while (i < lines.length && (item.test(lines[i]) || /^\s{2,}\S/.test(lines[i]))) { const m = lines[i].match(item); if (m) list.push(m[2]); else list[list.length - 1] += " " + lines[i].trim(); i++; if (!lines[i]?.trim() && item.test(lines[i + 1] ?? "") && /^\s*\d/.test(lines[i + 1]) === ordered) i++; } list.forEach(word); out.push(`<${ordered ? "ol" : "ul"}${ordered && start !== "1" ? ` start="${start}" style="counter-reset: step ${start - 1}"` : ""}>${list.map(l => `<li>${inline(l, to)}</li>`).join("")}</${ordered ? "ol" : "ul"}>`); continue; }
    if (/^<|^---$/.test(line)) { i++; continue; }
    const body = []; while (i < lines.length && lines[i].trim() && !/^(#|```|\||>)/.test(lines[i]) && !item.test(lines[i])) body.push(lines[i++]); word(body.join(" ")); out.push(`<p>${inline(body.join(" "), to)}</p>`);
  }
  return { title, html: out, heads, parts: parts.map(p => ({ ...p, text: p.text.filter(Boolean).join(" ") })) };
}
