// Friday's wordmark: our own letters, with the star as the dot of the i. tools/render/letters.py draws the letters and writes letters.json; `bun tools/word.js` makes src/word.js and assets/wordmark.svg of it.
// The letters stand on y = 0, and y goes down.
import { starPath } from "../src/path.js";
const { d, dot, wide, low } = await Bun.file(new URL("letters.json", import.meta.url)).json(), n = v => +v.toFixed(2);
const star = { x: n(dot), y: -149, size: 70 }, top = -186, high = 186 + low;
const mark = `<path d="${d}"/><path transform="translate(${n(star.x - star.size / 2)} ${n(star.y - star.size / 2)}) scale(${n(star.size / 34)})" d="${starPath}"/>`;
await Bun.write(new URL("../src/word.js", import.meta.url), `// Made by tools/word.js: the wordmark, with the star as the dot of the i.\nexport const word = ${JSON.stringify({ box: [0, top, n(wide), n(high)], d, star })};\n`);
await Bun.write(new URL("../assets/wordmark.svg", import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${top} ${n(wide)} ${n(high)}" fill="#fff" role="img" aria-label="Friday">${mark}</svg>\n`);
console.log(n(wide), n(high), d.length);
