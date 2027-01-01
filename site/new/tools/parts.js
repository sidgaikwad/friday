// What every page has: the logo and the end of the page. tools/docs.js puts them into index.html and into the docs.
import { word } from "../src/word.js";
import { starPath } from "../src/path.js";
export const code = "https://github.com/sidgaikwad/friday";
const n = v => +v.toFixed(2);
/// The word, with the star as the dot of its i. A small one gets a bigger star, or nobody would see it.
export const mark = (name, { big = 1, up = 0 } = {}) => { const { box, d, star } = word, s = star.size * big, top = Math.min(box[1], star.y - up - s / 2); return `<svg class="${name}" viewBox="${box[0]} ${n(top)} ${box[2]} ${n(box[1] + box[3] - top)}" aria-hidden="true"><path d="${d}"/><path class="dot" transform="translate(${n(star.x - s / 2)} ${n(star.y - up - s / 2)}) scale(${n(s / 34)})" d="${starPath}"/></svg>`; };
export const one = `<svg class="one" viewBox="0 0 34 34" aria-hidden="true"><path d="${starPath}"/></svg>`;
export const logo = (to, says) => `<a class="logo" href="${to}" aria-label="${says}">${one}${mark("name", { big: 1.36, up: 6 })}</a>`;
export const github = `<a class="github" href="${code}"><svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 .2a8 8 0 0 0-2.500 15.600c.4.100.550-.170.550-.380v-1.330c-2.230.480-2.700-1.070-2.700-1.070-.360-.930-.890-1.170-.890-1.170-.730-.500.060-.490.060-.490.800.060 1.230.830 1.230.830.710 1.220 1.870.870 2.330.660.070-.520.280-.870.510-1.070-1.780-.200-3.640-.890-3.640-3.950 0-.870.310-1.590.820-2.150-.080-.200-.360-1.020.080-2.120 0 0 .670-.210 2.200.820a7.700 7.700 0 0 1 4 0c1.530-1.040 2.200-.820 2.200-.820.440 1.100.160 1.920.080 2.120.510.560.820 1.270.820 2.150 0 3.070-1.870 3.750-3.650 3.950.290.250.540.730.540 1.480v2.200c0 .210.150.460.550.380A8 8 0 0 0 8 .2Z"/></svg>GitHub</a>`;
/// The end of the page. `root` leads to the top folder of the site, and is empty on the first page.
export const foot = root => {
  const list = (name, ...links) => `<nav aria-label="${name}"><h3>${name}</h3>${links.map(([text, to]) => `<a href="${/^https/.test(to) ? to : root + to}">${text}</a>`).join("")}</nav>`;
  return `<footer class="foot11">
  <div class="ways11">
    ${list("Friday", ["See it work", "#top"], ["What it does", "#steps"], ["Who it is for", "#people"], ["See inside", "#inside"])}
    ${list("Learn", ["Start", "docs/start/"], ["What you can say", "docs/say/"], ["On your iPhone", "docs/iphone/"], ["When it doesn't work", "docs/help/"])}
    ${list("Trust", ["Safety", "docs/safety/"], ["What leaves your Mac", "docs/privacy/"], ["What was tested", "docs/tested/"], ["Compared", "docs/compared/"])}
    ${list("Code", ["GitHub", code], ["All versions", code + "/releases"], ["How it works", "docs/how-it-works/"], ["For AI tools", "llms.txt"])}
  </div>
  <a class="name11" href="#top" aria-label="Friday. Back to the top"><span class="glass11">${["dark", "05"].map(k => `<img src="${root}assets/end/${k}-1.webp" srcset="${root}assets/end/${k}-1.webp 1120w, ${root}assets/end/${k}-2.webp 2100w" sizes="min(122vw, 155vh)" width="2100" height="1230" loading="lazy" decoding="async" alt="">`).join("")}</span><canvas aria-hidden="true"></canvas></a>
  <div class="small11">
    <p>Free and open source, under the MIT licence.</p>
    <p>Friday isn't connected to Apple, OpenAI, Anthropic, Google, WhatsApp, Zepto or Monster Energy. Their names belong to them. Weather by <a href="https://open-meteo.com/">Open-Meteo</a>. <a href="${root}licences.txt">Photos and licences</a></p>
  </div>
</footer>`;
};
