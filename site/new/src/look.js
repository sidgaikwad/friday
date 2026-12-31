// How Friday looks: its colours, and the tones for a question, for done and for stopped. The same as in the app.
const T = (name, light, night, day, deep = light) => ({ name, light, night, day, deep });
export const themes = {
  midnight: T("Midnight", [.55, .80, 1], [.031, .043, .074], [.945, .957, .976], [.16, .36, .86]), carbon: T("Carbon", [.86, .89, .95], [.066, .066, .070], [.945, .945, .950], [.42, .42, .46]),
  lavender: T("Lavender", [.80, .74, 1], [.105, .095, .155], [.918, .896, .985]), purple: T("Purple", [.78, .52, 1], [.080, .036, .135], [.936, .882, .988]),
  indigo: T("Indigo", [.54, .60, 1], [.038, .042, .135], [.886, .900, .992]), ocean: T("Ocean", [.42, .87, .93], [.018, .066, .086], [.868, .945, .960]),
  rose: T("Rose", [1, .62, .78], [.102, .046, .072], [.985, .902, .930]), sand: T("Sand", [.95, .86, .73], [.088, .076, .062], [.960, .930, .884]),
};
export const tones = { asks: [1, .76, .38], done: [.42, .95, .70], stopped: [1, .47, .42] };
/// What is picked: the look of the show.
export const settings = { theme: "midnight", glass: true, weather: "none" };
export const css = (c, a = 1) => `rgb(${c.map(v => Math.round(v * 255)).join(" ")}${a < 1 ? ` / ${+a.toFixed(3)}` : ""})`;
