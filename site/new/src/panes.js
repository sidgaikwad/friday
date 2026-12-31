// The five apps around the laptop, drawn here so that they can move and stay sharp. They stand for any app: no logos, and everything in them is made up.
// Each one gets `a`: how far each of its steps is, from 0 to 1.

const font = (size, weight = 400) => `${weight} ${size}px -apple-system, BlinkMacSystemFont, "SF Pro Text", Inter, "Segoe UI", system-ui, sans-serif`;
const ink = "rgba(244,248,255,.96)", quiet = "rgba(214,226,250,.62)", faint = "rgba(214,226,250,.38)";
const ease = t => 1 - (1 - t) ** 3;
const part = (t, from, to) => Math.min(1, Math.max(0, (t - from) / (to - from)));

function words(c, text, x, y, size, color = ink, weight = 400, align = "left") {
  c.font = font(size, weight); c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic";
  c.letterSpacing = size > 26 ? "-0.02em" : "-0.008em";
  c.fillText(text, x, y);
}
function box(c, x, y, w, h, r, color) { c.fillStyle = color; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }
function tick(c, x, y, size, much) {
  if (much <= 0) return;
  c.save(); c.globalAlpha *= Math.min(1, much * 2); c.strokeStyle = "rgb(110,242,178)"; c.lineWidth = size * .17; c.lineCap = c.lineJoin = "round";
  const way = [[0, .5], [.36, .84], [1, .1]], long = .5 + .94, now = ease(much) * long;
  c.beginPath(); c.moveTo(x, y + way[0][1] * size);
  const first = Math.min(1, now / .5), second = part(now, .5, long);
  c.lineTo(x + way[1][0] * size * first, y + (way[0][1] + (way[1][1] - way[0][1]) * first) * size);
  if (second > 0) c.lineTo(x + (way[1][0] + (way[2][0] - way[1][0]) * second) * size, y + (way[1][1] + (way[2][1] - way[1][1]) * second) * size);
  c.stroke(); c.restore();
}
function head(c, w, name, right) { words(c, name, 40, 66, 30, ink, 620); if (right) words(c, right, w - 40, 66, 25, quiet, 400, "right"); }
const typed = (text, much) => text.slice(0, Math.round(text.length * Math.min(1, much)));

export const apps = {
  // step 1: the search. Step 2: you pick one.
  web: { size: [840, 580], at: [[.30, .43], [.16, .43]], draw(c, w, h, [found = 0, picked = 0]) {
    head(c, w, "Browser");
    box(c, 40, 96, w - 80, 62, 31, "rgba(255,255,255,.075)");
    words(c, typed("Flights to Paris, 3 March", found * 1.7), 68, 136, 26, found > 0 ? ink : faint);
    [["9:40", "11:55", "Air France"], ["14:15", "16:30", "Air France"], ["18:05", "20:20", "Air France"]].forEach(([from, to, who], i) => {
      const come = ease(part(found, .42 + i * .13, .74 + i * .13)), y = 184 + i * 122, mine = i === 0 ? ease(picked) : 0;
      if (come <= 0) return;
      c.save(); c.globalAlpha = come * (i ? 1 - .5 * ease(picked) : 1); c.translate(0, (1 - come) * 22);
      box(c, 40, y, w - 80, 106, 22, `rgba(${255 - 115 * mine},${255 - 51 * mine},255,${.05 + .13 * mine})`);
      words(c, from, 70, y + 66, 38, ink, 600); words(c, to, 330, y + 66, 38, ink, 600);
      c.strokeStyle = faint; c.lineWidth = 3; c.beginPath(); c.moveTo(192, y + 53); c.lineTo(300, y + 53); c.stroke();
      words(c, who, w - 70 - 54 * mine, y + 64, 26, quiet, 400, "right");
      if (!i) tick(c, w - 104, y + 38, 30, picked);
      c.restore();
    });
  } },
  // steps 3, 4 and 6
  calendar: { size: [880, 620], at: [[.18, .52], [.18, .74], [.86, .80]], draw(c, w, h, [out = 0, hotel = 0, home = 0]) {
    head(c, w, "Calendar", "March");
    const left = 40, wide = (w - 80) / 5;
    ["Wed 3", "Thu 4", "Fri 5", "Sat 6", "Sun 7"].forEach((day, i) => {
      words(c, day, left + i * wide + 6, 128, 24, i === 0 || i === 4 ? ink : quiet, i === 0 || i === 4 ? 600 : 400);
      c.fillStyle = "rgba(255,255,255,.075)"; if (i) c.fillRect(left + i * wide - 5, 150, 2, h - 190);
    });
    for (let i = 0; i < 4; i++) { c.fillStyle = "rgba(255,255,255,.05)"; c.fillRect(left, 200 + i * 104, w - 80, 2); }
    const event = (much, day, y, tall, what, when, rgb) => {
      const come = ease(part(much, 0, .7)); if (come <= 0) return;
      c.save(); c.globalAlpha = come; const x = left + day * wide, wideNow = wide - 14;
      c.translate(x + wideNow / 2, y + tall / 2); c.scale(.9 + .1 * come, .9 + .1 * come); c.translate(-wideNow / 2, -tall / 2);
      box(c, 0, 0, wideNow, tall, 14, `rgba(${rgb},.24)`); box(c, 0, 0, 6, tall, 3, `rgb(${rgb})`);
      what.forEach((line, i) => words(c, line, 18, 34 + i * 29, 24, ink, 600)); words(c, when, 18, 34 + what.length * 29 + 2, 22, `rgba(${rgb},1)`);
      c.restore();
    };
    event(out, 0, 176, 112, ["Flight", "to Paris"], "9:40", "140,204,255");
    event(hotel, 0, 352, 112, ["Check in", "at hotel"], "15:00", "184,168,255");
    event(home, 4, 440, 112, ["Flight", "home"], "18:20", "140,204,255");
  } },
  // step 5
  notes: { size: [600, 640], at: [[.40, .55]], draw(c, w, h, [much = 0]) {
    head(c, w, "Notes");
    const lines = ["Paris, 3 to 7 March", "Flight at 9:40, lands 11:55", "Hotel from 15:00", "Home on the 7th at 18:20"];
    let left = much * 1.12 * lines.join("").length;
    lines.forEach((line, i) => {
      const now = line.slice(0, Math.max(0, Math.round(left))); left -= line.length;
      if (!i) { words(c, now, 40, 164, 40, ink, 650); return; }
      if (now) { c.fillStyle = "rgb(255,207,112)"; c.beginPath(); c.arc(50, 232 + (i - 1) * 66, 5, 0, 7); c.fill(); }
      words(c, now, 72, 242 + (i - 1) * 66, 29, quiet);
    });
    if (much <= 0) words(c, "New note", 40, 164, 40, faint, 650);
  } },
  // steps 7 and 8
  reminders: { size: [700, 390], at: [[.12, .43], [.12, .76]], draw(c, w, h, a) {
    head(c, w, "Reminders", "2 March");
    [["Pack for Paris", "18:00"], ["Print the tickets", "19:00"]].forEach(([what, when], i) => {
      const come = ease(part(a[i] ?? 0, 0, .7)), y = 168 + i * 126;
      c.strokeStyle = come > 0 ? `rgba(255,190,98,${.35 + .65 * come})` : "rgba(255,255,255,.16)"; c.lineWidth = 4; c.beginPath(); c.arc(62, y - 2, 19, 0, 7); c.stroke();
      if (come <= 0) { box(c, 104, y - 16, 300 - i * 40, 26, 13, "rgba(255,255,255,.05)"); return; }
      c.save(); c.globalAlpha = come; c.translate((1 - come) * 18, 0);
      words(c, what, 104, y - 2, 33, ink, 560); words(c, "Remind me at " + when, 104, y + 36, 25, "rgb(255,196,112)"); c.restore();
    });
  } },
  // step 9: the words, and only after your yes the message
  whatsapp: { size: [660, 780], at: [[.42, .91], [.62, .60]], draw(c, w, h, [write = 0, sent = 0]) {
    c.fillStyle = "rgba(140,204,255,.30)"; c.beginPath(); c.arc(74, 66, 34, 0, 7); c.fill(); words(c, "M", 74, 78, 34, ink, 600, "center");
    words(c, "Maya", 128, 62, 32, ink, 620); words(c, "WhatsApp", 128, 95, 23, quiet);
    c.fillStyle = "rgba(255,255,255,.07)"; c.fillRect(0, 126, w, 2);
    const bubble = (text, y, mine, much) => {
      const come = ease(Math.min(1, much)); if (come <= 0) return;
      c.font = font(30); c.letterSpacing = "-0.008em"; const wide = Math.max(...text.map(t => c.measureText(t).width)) + 52, tall = 34 + text.length * 40, x = mine ? w - 36 - wide : 36;
      c.save(); c.globalAlpha = come; c.translate(mine ? x + wide : x, y + tall); c.scale(.92 + .08 * come, .92 + .08 * come); c.translate(mine ? -wide : 0, -tall);
      box(c, 0, 0, wide, tall, 26, mine ? "rgba(64,190,132,.42)" : "rgba(255,255,255,.10)"); text.forEach((t, i) => words(c, t, 26, 49 + i * 40, 30)); c.restore();
    };
    bubble(["Which flight did you take?"], 170, false, 1); bubble(["And when do you land?"], 262, false, 1);
    bubble(["I land in Paris on", "3 March at 11:55"], 380, true, sent); if (sent > .6) tick(c, w - 74, 512, 24, part(sent, .6, 1));
    box(c, 36, h - 124, w - 72, 88, 34, "rgba(255,255,255,.075)");
    const text = "I land in Paris on 3 March at 11:55", now = sent > 0 ? "" : typed(text, write);
    words(c, now || "Message", 66, h - 70, 29, now ? ink : faint);
  } },
};
