// A sequence of messages, as in Mermaid's sequenceDiagram: columns with arrows where there is room, and a list of who told whom on a phone.
import { signs } from "../src/dom.js";
const safe = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), text = t => safe(t.trim().replace(/"([^"]*)"/g, "“$1”").replace(/<br\/?>/g, "\n")).replace(/\n/g, " ");
const sign = n => `<i class="sign">${signs[n]}</i>`;
const looks = [[/^you$/i, "you", "hand"], [/friday/i, "friday", "star"], [/permit|safety/i, "", "lock"], [/runner|hands/i, "", "check"], [/live line/i, "ai", "wave"], [/brain|claude|gpt/i, "ai", "brain"], [/chatgpt app|mac app/i, "", "laptop"], [/app/i, "", "layers"]], look = name => looks.find(([find]) => find.test(name)) ?? ["", "", "layers"];
const kinds = { loop: "Again and again", alt: "Either", else: "Or", opt: "Only sometimes", par: "At the same time", and: "And" };

export function sequence(lines, name) {
  const who = [], at = id => who.findIndex(w => w.id === id), rows = [], open = [];
  for (const raw of lines.slice(1)) {
    const line = raw.trim(); let m;
    if (!line) continue;
    if (m = line.match(/^(?:actor|participant) (\w+)(?: as (.+))?$/)) { const says = m[2] ?? m[1]; who.push({ id: m[1], name: says.replace(/, if you have one$/, ""), look: look(says) }); }
    else if (m = line.match(/^Note over ([\w, ]+): (.+)$/)) { const over = m[1].split(",").map(s => at(s.trim())), a = Math.min(...over), b = Math.max(...over); rows.push(`<li class="aside12" style="--a:${a};--b:${b}">${over.length === 1 ? `<b class="who12">${safe(who[a].name)}</b>` : ""}<p>${text(m[2])}</p></li>`); }
    else if (m = line.match(/^(\w+)(-{1,2}>>)(\w+): (.+)$/)) { const a = at(m[1]), b = at(m[3]); if (a < 0 || b < 0) throw new Error("nobody called " + line); const self = a === b; rows.push(`<li class="goes12${self ? " self12" : ""}" data-way="${b > a ? "on" : "back"}"${m[2] === "-->>" ? " data-soft" : ""} style="--a:${Math.min(a, b)};--b:${Math.max(a, b)}"><b class="who12">${safe(who[a].name)}<i>→</i>${safe(who[b].name)}</b><p>${text(m[4])}</p><i class="arrow12" aria-hidden="true"></i></li>`); }
    else if (m = line.match(/^(loop|alt|opt|par)(?: (.+))?$/)) { open.push(m[1]); rows.push(`<li class="box12"><h4>${kinds[m[1]]}${m[2] ? `<span>${text(m[2])}</span>` : ""}</h4><ol>`); }
    else if (m = line.match(/^(else|and)(?: (.+))?$/)) rows.push(`</ol><h4>${kinds[m[1]]}${m[2] ? `<span>${text(m[2])}</span>` : ""}</h4><ol>`);
    else if (line === "end") { open.pop(); rows.push(`</ol></li>`); }
    else throw new Error("I can't read this line of a diagram: " + line);
  }
  if (open.length) throw new Error("a box in a diagram isn't closed");
  return `<figure class="talk12" style="--n:${who.length}" aria-label="${safe(name)}, step by step"><div class="who12s" aria-hidden="true">${who.map(w => `<span data-is="${w.look[1]}">${sign(w.look[2])}<b>${safe(w.name)}</b></span>`).join("")}</div><div class="lines12" aria-hidden="true">${who.map((w, i) => `<i style="--a:${i}"></i>`).join("")}</div><ol>${rows.join("")}</ol></figure>`;
}
