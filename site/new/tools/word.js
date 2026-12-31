// Draws Friday's wordmark: our own letters, with the star as the dot of the i. `bun tools/word.js` writes src/word.js and assets/wordmark.svg.
// The base line is y = 0 and y goes down. Small letters are X high, the F is CAP high.
import { starPath } from "../src/path.js";
const X = 104, CAP = 148, STEM = 23.5, THIN = 19.5, n = v => +v.toFixed(2);
const box = (x, y, w, h) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`;
/// The left part of a round shape, a little squarer than a circle, cut off at `edge`: from its cut at the top, around the left, to its cut at the bottom.
const left = (cx, cy, rx, ry, edge, k = .6) => {
  // A quarter from the top to the right, and where it meets the edge.
  const px = [cx, cx + rx * k, cx + rx, cx + rx], py = [ry, ry, ry * k, 0], at = (p, t) => (1 - t) ** 3 * p[0] + 3 * (1 - t) ** 2 * t * p[1] + 3 * (1 - t) * t * t * p[2] + t ** 3 * p[3]; let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (at(px, m) < edge) lo = m; else hi = m; }
  const cut = p => { const l = (a, b) => a + (b - a) * lo, a = l(p[0], p[1]), b = l(p[1], p[2]), c = l(p[2], p[3]), d = l(a, b), e = l(b, c); return [a, d, l(d, e)]; }, X = cut(px), Y = cut(py);
  return { top: cy - Y[2], low: cy + Y[2], way: `C${n(X[1])} ${n(cy - Y[1])} ${n(X[0])} ${n(cy - Y[0])} ${n(cx)} ${n(cy - ry)}C${n(cx - rx * k)} ${n(cy - ry)} ${n(cx - rx)} ${n(cy - ry * k)} ${n(cx - rx)} ${n(cy)}S${n(cx - rx * k)} ${n(cy + ry)} ${n(cx)} ${n(cy + ry)}C${n(X[0])} ${n(cy + Y[0])} ${n(X[1])} ${n(cy + Y[1])} ${n(X[2])} ${n(cy + Y[2])}`, back: `C${n(X[1])} ${n(cy + Y[1])} ${n(X[0])} ${n(cy + Y[0])} ${n(cx)} ${n(cy + ry)}C${n(cx - rx * k)} ${n(cy + ry)} ${n(cx - rx)} ${n(cy + ry * k)} ${n(cx - rx)} ${n(cy)}S${n(cx - rx * k)} ${n(cy - ry)} ${n(cx)} ${n(cy - ry)}C${n(X[0])} ${n(cy - Y[0])} ${n(X[1])} ${n(cy - Y[1])} ${n(X[2])} ${n(cy - Y[2])}` };
};
/// d and a are the same bowl, with a long and a short stem. The bowl gets thin where it meets the stem.
const bowl = (x, high) => { const w = 101, ry = X / 2 + 1.6, edge = x + w - STEM, big = left(x + 50, -X / 2, 50, ry, edge), hole = left(x + 54, -X / 2, 32, ry - THIN, edge); return { d: `M${n(edge)} ${n(big.top)}${big.way}V0H${n(x + w)}V${-high}H${n(edge)}ZM${n(edge)} ${n(hole.low)}${hole.back}Z`, w }; };
const letters = {
  F: x => ({ d: `M${n(x)} 0V${-CAP}h88v21.500H${n(x + STEM + .8)}v43.500h55v21H${n(x + STEM + .8)}V0Z`, w: 88 }),
  r: x => ({ d: `M${n(x)} 0V${-X}h${STEM - 1.5}v17.500c6.500-12.500 17.500-19.300 32.500-19.300c3.200 0 5.500.2 7.500.6v22.200c-2.800-.6-5.800-.9-9.500-.9c-18.500 0-29 11-29 32V0Z`, w: 58 }),
  i: x => ({ d: box(x, -X, STEM, X), w: STEM }),
  d: x => bowl(x, 154), a: x => bowl(x, X),
  y: x => { const w = 95, r = x + w; return { d: `M${n(x)} ${-X}h${STEM}v58c0 18 7.500 26.500 23 26.500c16 0 25-10.500 25-29V${-X}h${STEM}V-1.500c0 29.500-16.500 45-46.500 45c-14 0-26.500-3-36.500-8.500l6-19c9 4.800 18.500 7.200 28.500 7.200c17 0 25-8 25-23.700v-13c-7 9.700-17 14.200-30.500 14.200c-27.500 0-41-15.500-41-44.500Z`, w }; },
};
const gaps = { Fr: 12, ri: 15, id: 20, da: 20, ay: 25 };
let x = 0, d = "", dot; const word = "Friday"; [...word].forEach((c, i) => { const one = letters[c](x); d += one.d; if (c === "i") dot = x + STEM / 2; x += one.w + (gaps[c + word[i + 1]] ?? 0); });
const star = { x: n(dot), y: -149, size: 70 }, top = -186, wide = n(x), high = 186 + 45;
const mark = `<path d="${d}"/><path transform="translate(${n(star.x - star.size / 2)} ${n(star.y - star.size / 2)}) scale(${n(star.size / 34)})" d="${starPath}"/>`;
await Bun.write(new URL("../src/word.js", import.meta.url), `// Made by tools/word.js: the wordmark, with the star as the dot of the i.\nexport const word = ${JSON.stringify({ box: [0, top, wide, high], d, star })};\n`);
await Bun.write(new URL("../assets/wordmark.svg", import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${top} ${wide} ${high}" fill="#fff" role="img" aria-label="Friday">${mark}</svg>\n`);
console.log(wide, high);
