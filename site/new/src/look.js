// How Friday looks: the same eight colours, two materials, night and day, and weathers as in the app. One place holds what you picked; everything that shows it listens.
const T = (name, light, night, day, deep = light) => ({ name, light, night, day, deep });
export const themes = {
  midnight: T("Midnight", [.55, .80, 1], [.031, .043, .074], [.945, .957, .976], [.16, .36, .86]), carbon: T("Carbon", [.86, .89, .95], [.066, .066, .070], [.945, .945, .950], [.42, .42, .46]),
  lavender: T("Lavender", [.80, .74, 1], [.105, .095, .155], [.918, .896, .985]), purple: T("Purple", [.78, .52, 1], [.080, .036, .135], [.936, .882, .988]),
  indigo: T("Indigo", [.54, .60, 1], [.038, .042, .135], [.886, .900, .992]), ocean: T("Ocean", [.42, .87, .93], [.018, .066, .086], [.868, .945, .960]),
  rose: T("Rose", [1, .62, .78], [.102, .046, .072], [.985, .902, .930]), sand: T("Sand", [.95, .86, .73], [.088, .076, .062], [.960, .930, .884]),
};
export const tones = { asks: [1, .76, .38], done: [.42, .95, .70], stopped: [1, .47, .42] };
export const weathers = { season: "By season", snow: "Snow", blossom: "Cherry blossom", autumn: "Autumn", rain: "Rain", sun: "Sun", eerie: "Eerie", none: "None" };
/// Snow in winter, blossom in spring, sun in summer, leaves in autumn.
export const season = (month = new Date().getMonth()) => ["snow", "snow", "blossom", "blossom", "blossom", "sun", "sun", "sun", "autumn", "autumn", "autumn", "snow"][month];

export const settings = {
  theme: "midnight", glass: true, looks: "night", weather: "season", sparks: true, barAt: "bottom", sharing: true, sounds: false, login: true,
  hey: true, keeps: true, ears: "redux", mine: false, voice: "heart", speed: 1, speaks: true,
  brain: "claude", asksForClaude: true, answerSeconds: 30, mouseStops: true, learns: true, history: true, double: true, ignore: .25, link: true,
};
const ears = new Set();
export const listen = f => { ears.add(f); return () => ears.delete(f); };
export function set(name, value) { if (settings[name] === value) return; settings[name] = value; for (const f of ears) f(name, value); }

export const isNight = () => settings.looks !== "day";
export const weather = () => settings.weather === "season" ? season() : settings.weather;
export const css = (c, a = 1) => `rgb(${c.map(v => Math.round(v * 255)).join(" ")}${a < 1 ? ` / ${+a.toFixed(3)}` : ""})`;
export const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

/// The colours of the picked look, as names for the style sheet.
export function dress(element, { theme = settings.theme, glass = settings.glass, night = isNight() } = {}) {
  const t = themes[theme], base = night ? t.night : t.day, ground = glass ? mix(base, night ? mix(t.deep, t.light, .15) : t.light, night ? .20 : .14) : base, glow = night ? t.light : mix(t.deep, [0, 0, 0], theme === "midnight" ? .05 : .45);
  const all = { ground: css(ground, glass ? .84 : 1), floor: css(ground), side: glass ? (night ? "rgb(18 23 34 / .62)" : "rgb(255 255 255 / .42)") : (night ? "rgb(255 255 255 / .035)" : "rgb(0 0 0 / .035)"), glow: css(glow), soft: css(glow, night ? .20 : .16), light: css(t.light),
    words: night ? "rgb(255 255 255 / .95)" : "rgb(18 24 38 / .94)", quiet: night ? (glass ? "rgb(255 255 255 / .74)" : "rgb(255 255 255 / .62)") : "rgb(18 24 38 / .66)", faint: night ? (glass ? "rgb(255 255 255 / .60)" : "rgb(255 255 255 / .50)") : "rgb(18 24 38 / .56)",
    card: night ? (glass ? "rgb(255 255 255 / .075)" : "rgb(255 255 255 / .05)") : "rgb(255 255 255 / .62)", line: night ? (glass ? "rgb(255 255 255 / .11)" : "rgb(255 255 255 / .075)") : "rgb(18 24 38 / .10)", hover: night ? "rgb(255 255 255 / .10)" : "rgb(18 24 38 / .07)", solid: night ? css(mix(base, t.light, .16)) : "#fff",
    warn: night ? "#ffc979" : "#9a5b00", good: night ? "#7df0b4" : "#0b7a48", bad: night ? "#ff8d80" : "#b3261e" };
  for (const [name, value] of Object.entries(all)) element.style.setProperty("--" + name, value); element.dataset.night = night; element.dataset.glass = glass; element.style.colorScheme = night ? "dark" : "light";
}
