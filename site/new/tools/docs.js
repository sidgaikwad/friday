// Makes the docs pages, llms.txt and the search from docs/*.md, so that the site can't say anything else. `bun tools/docs.js`, or with --check: only says whether they still match.
import { readdirSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { signs, art } from "../src/dom.js";
import { code, foot, github, logo } from "./parts.js";
import { inline, plain, read, safe } from "./markdown.js";
const site = new URL("../", import.meta.url).pathname, books = new URL("../../../docs/", import.meta.url).pathname, check = process.argv.includes("--check"), version = (await Bun.file(new URL("../../../VERSION", import.meta.url)).text()).trim();
const sign = n => `<i class="sign" aria-hidden="true">${signs[n]}</i>`;
/// name: the file. short: in the menu. about: one line, for the menu's cards, the browser's tab and the search machines.
const groups = [
  ["Get going", [["start", "Start", "play", "Install it, set it up, and say your first sentence."], ["say", "What you can say", "wave", "Sentences to try on the Mac and the iPhone, and how sure each one is."], ["iphone", "On your iPhone", "phone", "What it does there, how to put it on, and how to connect your Mac."], ["keys", "Brain and keys", "brain", "The Claude or ChatGPT plan you have, or your own key."], ["help", "When it doesn't work", "info", "What you see, and what to do about it."]]],
  ["Trust", [["safety", "Safety", "lock", "What it asks, what it refuses, and how you stop it."], ["privacy", "What leaves your Mac", "eye", "What goes to which company, and what never does."], ["tested", "What was tested", "check", "Every number we have, and what it doesn't prove."]]],
  ["How it is built", [["how-it-works", "How it works", "layers", "From your sentence to the finished task, step by step."], ["compared", "Compared", "gauge", "How Skydive, Freefall and Friday are built, and where the others are ahead."]]],
];
const pages = groups.flatMap(([group, list]) => list.map(([id, short, icon, about]) => ({ id, short, icon, about, group }))), known = new Set(pages.map(p => p.id));
/// Where a link of the docs leads, seen from a page. `base` leads to the docs' own first page.
const links = base => link => {
  if (/^https?:/.test(link)) return [link, true]; const [file, spot] = link.split("#"), hash = spot ? "#" + spot : ""; if (!file) return [hash, false];
  const id = file.replace(/\.md$/, ""); if (id === "answers") return [(base || "./") + hash, false]; if (known.has(id)) return [`${base}${id}/${hash}`, false];
  return [`${code}/blob/main/${file.startsWith("../") ? file.slice(3) : "docs/" + file}${hash}`, true];
};
/// The same page as plain Markdown. What isn't on the site leads to the code.
const copied = source => source.replace(/\]\((?!https?:|#)([^)\s]+)\)/g, (all, link) => { const [file, spot] = link.split("#"); return known.has(file.replace(/\.md$/, "")) || file === "answers.md" ? all : `](${links("")(link)[0]})`; });
const files = new Map(), found = [];
const head = ({ title, about, root, at, more = "" }) => `<!doctype html>
<html lang="en" class="docs">
<head>
<meta charset="utf-8">
<title>${safe(title)}</title>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="${safe(about)}">
<meta name="theme-color" content="#0a0e15">
<link rel="canonical" href="%HOME%/${at}">
<meta property="og:type" content="article">
<meta property="og:title" content="${safe(title)}">
<meta property="og:description" content="${safe(about)}">
<meta property="og:url" content="%HOME%/${at}">
<meta property="og:image" content="%HOME%/assets/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}assets/star.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${root}assets/icon.png">
<link rel="stylesheet" href="${root}style.css">
<link rel="stylesheet" href="${root}docs.css">
<link rel="modulepreload" href="${root}js/docs.js">${more}
</head>`;
const crown = (root, base) => `<header class="crown crown12">
  <div class="left12">${logo(root || "./", "Friday, to the first page")}<a class="docs12" href="${base || "./"}">Docs</a></div>
  <button type="button" class="find12" aria-haspopup="dialog">${sign("search")}<span>Ask or search</span><kbd>/</kbd></button>
  ${github}
</header>`;
const menu = (base, here) => groups.map(([group, list]) => `<div><h2>${group}</h2>${list.map(([id, short, icon]) => `<a href="${base}${id}/"${id === here ? ` aria-current="page"` : ""}>${sign(icon)}${short}</a>`).join("")}</div>`).join("");
const end = root => `<link rel="stylesheet" href="${root}foot.css">
${foot(root)}
<script type="speculationrules">{"prefetch":[{"where":{"selector_matches":".rail12 a, .turn12 a, .all12 a"},"eagerness":"moderate"}]}</script>
<script type="module" src="${root}js/docs.js"></script>
</body>
</html>
`;

// MARK: The pages
const minutes = text => Math.max(1, Math.round(text.split(/\s+/).length / 220));
for (const [n, page] of pages.entries()) {
  const source = await Bun.file(books + page.id + ".md").text(), { title, html, heads, parts } = read(source, links("../"), page.id), root = "../../", tops = heads.filter(h => h.n === 2), lead = html[0]?.startsWith("<p>") ? html.shift().replace("<p>", `<p class="lead12">`) : "", before = pages[n - 1], after = pages[n + 1];
  for (const part of parts) if (part.text || part.id) found.push({ p: page.short, u: page.id + "/" + (part.id ? "#" + part.id : ""), h: part.id ? part.name : "", t: part.text.slice(0, 900) });
  files.set(`docs/${page.id}/index.html`, `${head({ title: `${title} · Friday`, about: page.about, root, at: `docs/${page.id}/`, more: `\n<link rel="alternate" type="text/markdown" href="../${page.id}.md">` })}
<body data-root="${root}" data-docs="../">
${crown(root, "../")}
<div class="page12">
  <aside class="rail12"><nav aria-label="All docs pages">${menu("../", page.id)}</nav></aside>
  <main id="top">
    <button type="button" class="where12" aria-expanded="false" aria-controls="sheet12"><span>${sign(page.icon)}<b>${page.short}</b><em></em></span>${sign("back")}</button>
    <article>
      <h1>${safe(title)}</h1>
      ${lead}
      <p class="tools12"><button type="button" class="take12" data-from="../${page.id}.md">${sign("copy")}<span>Copy for an AI</span></button><a href="${code}/blob/main/docs/${page.id}.md">Correct this page</a><span>${minutes(parts.map(p => p.text).join(" "))} min to read</span></p>
      ${html.join("\n      ")}
    </article>
    <nav class="turn12" aria-label="The page before and after">${before ? `<a href="../${before.id}/" rel="prev"><small>Before</small><b>${before.short}</b></a>` : "<span></span>"}${after ? `<a href="../${after.id}/" rel="next"><small>Next</small><b>${after.short}</b></a>` : `<a href="../" rel="next"><small>Back to</small><b>All docs</b></a>`}</nav>
  </main>
  <aside class="here12">${tops.length > 1 ? `<nav aria-label="On this page"><h2>On this page</h2>${tops.map(h => `<a href="#${h.id}">${safe(h.name)}</a>`).join("")}</nav>` : ""}</aside>
</div>
${end(root)}`);
  files.set(`docs/${page.id}.md`, copied(source));
}

// MARK: The first page of the docs: the short answers, three steps and all pages
{
  const source = await Bun.file(books + "answers.md").text(), root = "../", { parts, html, heads } = read(source, links(""), "answers"), asked = [];
  for (const h of heads) { const i = html.findIndex(x => x.includes(`id="${h.id}"`)), body = html.slice(i + 1).join("\n").split(/<h2 /)[0], go = body.match(/\s*<a href="([^"]*)"[^>]*>(?:<b>)?([^<]*)(?:<\/b>)?<\/a>\s*<\/p>\s*$/), text = go ? body.slice(0, go.index) + "</p>" : body; asked.push({ id: h.id, q: h.name, a: text.replace(/^<p>|<\/p>$/g, "").trim(), go: go && [go[1], go[2]] }); }
  for (const a of asked) found.push({ q: a.q, u: "#" + a.id, t: a.a.replace(/<[^>]+>/g, ""), go: a.go });
  const tile = name => `<svg viewBox="0 0 64 64" font-family="-apple-system, Inter, sans-serif" aria-hidden="true">${art[name].replace(/id="(\w+)"/g, `id="$1-${name}"`).replace(/url\(#(\w+)\)/g, `url(#$1-${name})`)}</svg>`;
  const folder = `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="fold" x2="0" y2="1"><stop stop-color="#7fd0ff"/><stop offset="1" stop-color="#3a94ee"/></linearGradient></defs><path d="M6 16a5 5 0 0 1 5-5h13l6 6h23a5 5 0 0 1 5 5v26a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5Z" fill="#2f7fd4"/><path d="M6 24h52v24a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5Z" fill="url(#fold)"/><path d="m32 30 8 16m-8-16-8 16m-3-5h22" stroke="#1b5ea8" stroke-width="2.600" stroke-linecap="round" fill="none"/></svg>`;
  files.set("docs/index.html", `${head({ title: "Friday's docs: ask or search", about: "How to install Friday, what you can say, what it may do, what leaves your Mac, and what was really tested.", root, at: "docs/", more: `\n<link rel="alternate" type="text/markdown" href="answers.md">` })}
<body data-root="${root}" data-docs="" class="first12">
${crown(root, "")}
<main id="top">
  <section class="hello12">
    <h1>What do you want to know?</h1>
    <div class="ask12" data-here></div>
    <p class="quick12">${asked.slice(0, 7).map(a => `<a href="#${a.id}">${safe(a.q)}</a>`).join("")}</p>
  </section>
  <section class="three12" aria-labelledby="first">
    <h2 id="first">Three steps to your first sentence.</h2>
    <ol>
      <li><a href="start/#install"><div class="drag12" aria-hidden="true"><span>${tile("friday")}<small>Friday</small></span><i class="sign">${signs.next}</i><span>${folder}<small>Applications</small></span></div><b>Download it, and drag it over.</b><small>Your Mac warns you once, because Apple hasn't checked it.</small></a></li>
      <li><a href="start/#set-it-up"><div class="allow12" aria-hidden="true"><p>${tile("friday")}<span>Friday<small>Accessibility</small></span><i></i></p><p>${sign("brain")}<span>Your Claude plan<small>Brain</small></span>${sign("check")}</p></div><b>Allow one thing, and pick a brain.</b><small>So that it can press buttons for you, and think.</small></a></li>
      <li><a href="start/#first-things-to-try"><div class="first12s" aria-hidden="true"><p>${sign("star")}<span>“Make a note: buy milk”</span></p><div>${tile("notes")}<span>Buy milk<small>Notes</small></span>${sign("check")}</div></div><b>Hold the right <kbd>⌘</kbd> key and say it.</b><small>Or type it, if somebody is asleep.</small></a></li>
    </ol>
  </section>
  <section class="all12" aria-labelledby="all"><h2 id="all">Everything, page by page.</h2><div>${groups.map(([group, list]) => `<nav aria-label="${group}"><h3>${group}</h3>${list.map(([id, short, icon, about]) => `<a href="${id}/">${sign(icon)}<b>${short}</b><small>${about}</small></a>`).join("")}</nav>`).join("")}</div></section>
  <section class="short12" aria-labelledby="short"><h2 id="short">Short answers.</h2><div>${asked.map(a => `<details id="${a.id}"><summary>${safe(a.q)}${sign("plus")}</summary><p>${a.a}${a.go ? ` <a href="${a.go[0]}">${a.go[1]}</a>` : ""}</p></details>`).join("")}</div></section>
</main>
${end(root)}`);
  files.set("docs/answers.md", copied(source));
}
files.set("docs/words.json", JSON.stringify(found));

// MARK: For AI tools
const list = p => `- [${p.short}](docs/${p.id}.md): ${p.about}`;
files.set("llms.txt", `# Friday

> A personal AI agent for the Mac, and an early one for the iPhone. An AI writes the plan once, plain code carries it out and proves every step, and what worked is repeated with no AI. Version ${version}, early: "What was tested" says what was really tried. Free, MIT licence.

Every page below is plain Markdown. All of them in one file: [llms-full.txt](llms-full.txt). The code: ${code}

## First

- [Short answers](docs/answers.md): What people ask first: safety, cost, privacy, iPhone, what works today.

${groups.map(([group, items]) => `## ${group}\n\n${items.map(([id, short, icon, about]) => list({ id, short, about })).join("\n")}`).join("\n\n")}
`);
files.set("llms-full.txt", await Bun.file(books + "llms.txt").text());

// MARK: Write them, or only compare
let old = []; for (const [name, text] of files) if (!existsSync(site + name) || await Bun.file(site + name).text() !== text) old.push(name);
const there = existsSync(site + "docs") ? readdirSync(site + "docs", { recursive: true }).filter(f => /\.\w+$/.test(f)).map(f => "docs/" + f).filter(f => !files.has(f)) : [];
if (check) { if (old.length || there.length) { console.error("The docs on the site are old. Run ./llms\n" + [...old, ...there].join("\n")); process.exit(1); } }
else { for (const f of there) rmSync(site + f); for (const name of old) { mkdirSync(site + name.replace(/[^/]+$/, ""), { recursive: true }); await Bun.write(site + name, files.get(name)); } console.log(`${files.size} files, ${old.length} new or changed`); }
