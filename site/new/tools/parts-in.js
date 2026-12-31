// Puts the logo and the end of the page into index.html, between their marks.
import { foot, logo } from "./parts.js";
const place = new URL("../index.html", import.meta.url), before = await Bun.file(place).text(); let page = before;
for (const [name, html] of [["logo", logo("#top", "Friday, to the top")], ["foot", foot("")]]) { const find = new RegExp(`(<!-- ${name} -->)[\\s\\S]*?(<!-- /${name} -->)`); if (!find.test(page)) throw new Error("no place for " + name); page = page.replace(find, (_, a, b) => a + html + b); }
if (page !== before) await Bun.write(place, page);
