// Paris from a high window, in the evening. Everything is drawn here, from numbers. It is out of focus, as when you look at something near: every light becomes a disc, and the nearer it is the bigger.
const mix = (a, b, t) => a + (b - a) * t, blend = (a, b, t) => a.map((v, i) => mix(v, b[i], t)), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = x => x * x * (3 - 2 * x), rgb = (c, a = 1) => `rgb(${c.map(Math.round).join(" ")} / ${a})`;
const sheet = (w, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
const dice = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647;

/// The sky from the top down to the roofs: in the evening, at night, and in the morning.
const skies = [
  [[13, 20, 44], [27, 41, 80], [66, 78, 122], [142, 118, 134], [214, 152, 118]],
  [[7, 11, 24], [11, 18, 39], [20, 30, 58], [38, 46, 76], [66, 62, 82]],
  [[22, 33, 66], [52, 68, 114], [118, 116, 156], [214, 158, 152], [255, 204, 152]],
];
const stops = [0, .34, .64, .87, 1], hues = [[255, 188, 104], [255, 160, 78], [255, 222, 174], [206, 226, 255], [255, 84, 62], [255, 206, 128]];

export class City {
  constructor(canvas) { this.canvas = canvas; this.pen = canvas.getContext("2d", { alpha: false }); this.discs = hues.map(disc); this.points = hues.map(point); this.key = ""; }
  resize() {
    const c = this.canvas, dots = Math.min(1.5, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; if (!w || w === this.w && h === this.h) return; this.w = w; this.h = h; this.dots = dots; c.width = Math.round(w * dots); c.height = Math.round(h * dots); this.key = "";
    // A tall page looks at the same place, only narrower.
    this.tall = w < h; this.line = h * (this.tall ? .74 : .72); this.tower = [w * (this.tall ? .70 : .735), h * (this.tall ? .40 : .60)]; this.lights = lamps(w, h, this.line, this.tower); this.land = levels(land(w, h, this.line, this.tower), dots); this.clouds = clouds(w, h);
  }
  /// `day` goes from the evening (0) over the night (.5) to the morning (1). `soft` is how far out of focus it is, `lean` where the mouse is, and `far` how far you have scrolled.
  draw({ day, soft, lean = [0, 0], far = 0 }) {
    this.resize(); const { pen, w, h, dots, line } = this; if (!w) return; const key = [day.toFixed(3), soft.toFixed(3), lean.map(v => v.toFixed(3)), far.toFixed(3), w, h].join(); if (key === this.key) return; this.key = key;
    const at = day * 2, a = skies[Math.min(1, at | 0)], b = skies[Math.min(1, at | 0) + 1], t = smooth(at - Math.min(1, at | 0)), move = z => [lean[0] * -(4 + 40 * z), lean[1] * -(2 + 18 * z) - far * h * (.02 + .16 * z)];
    pen.setTransform(dots, 0, 0, dots, 0, 0); pen.globalCompositeOperation = "source-over"; pen.globalAlpha = 1; const low = line + move(.05)[1], sky = pen.createLinearGradient(0, 0, 0, low); stops.forEach((s, i) => sky.addColorStop(s, rgb(blend(a[i], b[i], t)))); pen.fillStyle = sky; pen.fillRect(0, 0, w, h);
    // The last light, behind the tower, and thin clouds that catch it.
    const warm = blend([232, 160, 116], [255, 206, 158], day), much = Math.abs(day - .5) * 2, sun = pen.createRadialGradient(this.tower[0] - w * .1, low, 0, this.tower[0] - w * .1, low, h * .8); sun.addColorStop(0, rgb(warm, .46 * much)); sun.addColorStop(.4, rgb(warm, .14 * much)); sun.addColorStop(1, rgb(warm, 0)); pen.globalCompositeOperation = "screen"; pen.fillStyle = sun; pen.fillRect(0, 0, w, h);
    pen.globalAlpha = .16 + .40 * much; const c = move(.02); pen.drawImage(this.clouds, -w * .04 + c[0] * .7, c[1] * .6 - h * .02, w * 1.08, low * 1.02); pen.globalAlpha = 1; pen.globalCompositeOperation = "source-over";
    // Tower and roofs: sharp, or as blurred as the eye is far away.
    const [x, y] = move(.09), blur = soft * (this.land.length - 1.001), i = blur | 0; pen.globalAlpha = 1; pen.drawImage(this.land[i], x - w * .05, y - h * .05, w * 1.1, h * 1.18); pen.globalAlpha = blur - i; pen.drawImage(this.land[i + 1], x - w * .05, y - h * .05, w * 1.1, h * 1.18); pen.globalAlpha = 1;
    // Mist over the roofs
    const mist = pen.createLinearGradient(0, line - h * .20, 0, line + h * .16), m = blend(blend(a[3], b[3], t), [120, 130, 170], .25); mist.addColorStop(0, rgb(m, 0)); mist.addColorStop(.55, rgb(m, .30)); mist.addColorStop(1, rgb(m, 0)); pen.fillStyle = mist; pen.fillRect(0, line - h * .20 + y, w, h * .36);
    pen.globalCompositeOperation = "lighter"; const bright = 1.05 - .55 * smooth(clamp(day * 2 - 1));
    for (const l of this.lights) {
      const [dx, dy] = move(l.z), r = l.r + soft * l.blur, X = l.x + dx, Y = l.y + dy; if (X < -r || X > w + r || Y < -r || Y > h + r) continue; const k = clamp((r - 2.4) / 4);
      if (k < 1) { const s = (l.r * 5 + r * 1.4); pen.globalAlpha = (1 - k) * l.a * bright; pen.drawImage(this.points[l.hue], X - s, Y - s, s * 2, s * 2); }
      if (k > 0) { pen.globalAlpha = k * bright * l.a * clamp(2.2 * (6 / (r + 5)) ** .95, .05, .85); pen.drawImage(this.discs[l.hue], X - r, Y - r, r * 2, r * 2); }
    }
    pen.globalAlpha = 1; pen.globalCompositeOperation = "source-over";
  }
}

/// A light out of focus: a flat disc, a little brighter at the rim, as a lens draws it.
function disc(c) { const s = sheet(160, 160), p = s.getContext("2d"), g = p.createRadialGradient(80, 80, 0, 80, 80, 79), hot = blend(c, [255, 255, 255], .28); for (const [at, a, k] of [[0, .50, c], [.55, .54, c], [.82, .64, c], [.915, .92, hot], [.95, .84, hot], [.985, .20, c], [1, 0, c]]) g.addColorStop(at, rgb(k, a)); p.fillStyle = g; p.fillRect(0, 0, 160, 160); return s; }
/// A light in focus: a bright middle and a glow around it.
function point(c) { const s = sheet(96, 96), p = s.getContext("2d"), g = p.createRadialGradient(48, 48, 0, 48, 48, 48), hot = blend(c, [255, 255, 255], .75); for (const [at, a, k] of [[0, 1, hot], [.10, .95, hot], [.17, .42, c], [.36, .12, c], [1, 0, c]]) g.addColorStop(at, rgb(k, a)); p.fillStyle = g; p.fillRect(0, 0, 96, 96); return s; }

/// Where the lights are: windows far away, the lamps along two wide streets that run to the tower, cars, and windows in the houses near by.
function lamps(w, h, line, [tx]) {
  const some = dice(4711), u = h / 900, all = [], add = (x, y, z, hue, a = 1, r = 1) => all.push({ x, y, z, hue, a, r: r * u, blur: (7 + 40 * z ** .8) * u }), one = list => list[some() * list.length | 0];
  for (let i = 0; i < Math.round(w / 12); i++) add(some() * w, line + (some() * some() * 46 - 4) * u, .03 + some() * .08, one([0, 0, 1, 2, 5, 3]), .30 + some() * .5, .6 + some() * .5);
  for (const [foot, bend, n] of [[-.10 * w, -.10 * w, 21], [tx + w * .30, w * .06, 15]]) for (let i = 0; i < n; i++) { const t = ((i + .5) / n) ** 1.9, x = mix(tx - w * .02, foot, t) + bend * Math.sin(t * 3.1) + (some() - .5) * 9 * u, y = mix(line + 12 * u, h * 1.02, t), z = .07 + t * .72; add(x, y - 14 * u * t, z, one([0, 1, 5, 0]), .85, .8 + 1.5 * t); if (some() < .34) add(x + (some() - .5) * 90 * t * u, y + 10 * u * t, z, one([4, 4, 3]), .65, .8 + t); }
  for (let i = 0; i < 52; i++) { const t = some() ** 1.5, z = .10 + t * .6; add(some() * w, mix(line + 24 * u, h * .99, t), z, one([0, 2, 5, 2, 0, 3]), .30 + some() * .45, .7 + 1.1 * t); }
  for (let i = 0; i < 8; i++) add((some() < .55 ? some() * .34 : .70 + some() * .32) * w, h * (.84 + some() * .2), .9 + some() * .5, one([0, 1, 3, 5]), .36, 2.2);
  return all.sort((a, b) => a.z - b.z);
}

/// The hills, the tower and the roofs, dark against the sky.
function land(w, h, line, [tx, high]) {
  const W = w * 1.1, H = h * 1.18, c = sheet(W * 1.5, H * 1.5), p = c.getContext("2d"), some = dice(99), u = h / 900; p.scale(1.5, 1.5); p.translate(w * .05, h * .05);
  p.fillStyle = "#4b5376"; p.beginPath(); p.moveTo(-w * .05, h * 1.2); for (let x = -w * .05; x <= w * 1.06; x += 6) p.lineTo(x, line - 4 * u - 24 * u * (.5 + .5 * Math.sin(x / w * 5 + 1.4) * Math.sin(x / w * 2.3 + 2.8))); p.lineTo(w * 1.06, h * 1.2); p.fill();
  // Row after row of houses, as you see them from high up. There is mist between the rows, so each one is clear at its roofs and pale at its foot. `d` is how near it is.
  const row = d => {
    const size = mix(9, 92, d ** 1.5) * u, y = mix(line + 5 * u, h * 1.13, d ** 1.25), dark = blend([66, 74, 108], [15, 19, 34], d ** .55), pale = blend(dark, [92, 98, 134], .52 * (1 - d * .72)), zinc = blend(dark, [112, 124, 164], .20), face = p.createLinearGradient(0, y - size, 0, y + size * 1.3); face.addColorStop(0, rgb(dark)); face.addColorStop(1, rgb(pale)); let x = -w * .06 - some() * size;
    while (x < w * 1.06) {
      const wide = size * (.8 + some() * 2.1), tall = size * (.66 + some() * .5) * (some() < .06 ? 1.3 : 1), roof = size * (.20 + some() * .12), top = y - tall, slope = roof * (.30 + some() * .3);
      p.fillStyle = face; p.fillRect(x, top, wide + .7, h * 1.3 - top); p.fillStyle = rgb(zinc); p.beginPath(); p.moveTo(x, top + .5); p.lineTo(x + slope, top - roof); p.lineTo(x + wide - slope, top - roof); p.lineTo(x + wide, top + .5); p.fill();
      p.fillStyle = rgb(dark); p.fillRect(x + slope * .7, top - roof - size * .018, wide - slope * 1.4, size * .035); if (size > 12) for (let k = .5; k < wide / size * 2.6 - .4; k++) p.fillRect(x + k * size / 2.6, top - roof * .76, size * .11, roof * .55);
      for (let k = 0; k < .6 + some() * 2.6; k++) { const cw = size * (.09 + some() * .20), ch = size * (.12 + some() * .16), cx = x + slope + some() * Math.max(0, wide - slope * 2 - cw), foot = top - roof; p.fillRect(cx, foot - ch, cw, ch + 1); if (size > 9) for (let q = 0; q < cw / size * 16; q++) p.fillRect(cx + q * size / 16 + size * .012, foot - ch - size * .05, size * .034, size * .055); }
      if (size > 16) for (let a = 0; a < wide / size * 5 - 1; a++) for (let b = 0; b < 4; b++) { const lit = some(); if (lit > .30) continue; p.fillStyle = lit < .10 ? rgb([255, 204, 132], .62) : rgb([24, 28, 48], .5); p.fillRect(x + (a + .7) * size / 5, top + size * (.10 + b * .20), size * .062, size * .115); }
      x += wide;
    }
    const mist = p.createLinearGradient(0, y - size * .4, 0, y + size * 1.1); mist.addColorStop(0, "rgb(104 108 146 / 0)"); mist.addColorStop(1, `rgb(104 108 146 / ${(.20 * (1 - d)).toFixed(3)})`); p.fillStyle = mist; p.fillRect(-w * .06, y - size * .4, w * 1.12, h);
  };
  const rows = Array.from({ length: 15 }, (_, i) => i / 14); for (const d of rows.slice(0, 2)) row(d); tower(p, tx, line + 14 * u, high, "#2b3150"); for (const d of rows.slice(2)) row(d); return c;
}
/// The tower: two legs that lean on each other, three platforms, and iron between them.
function tower(p, x, foot, tall, colour) {
  const m = tall / 330, half = y => 59 * Math.exp(-y / 86) + 2.6, thick = y => y < 57 ? mix(25, 14.5, y / 57) : y < 115 ? mix(13, 9, (y - 57) / 58) : 9, at = (y, k) => { const o = half(y), i = Math.max(0, o - thick(y)); return mix(o, i, k); };
  p.save(); p.translate(x, foot); p.scale(m, -m); p.strokeStyle = p.fillStyle = colour; p.lineCap = "round"; p.lineJoin = "round";
  const lineTo = (pts, wide) => { p.lineWidth = wide; p.beginPath(); pts.forEach(([a, b], i) => i ? p.lineTo(a, b) : p.moveTo(a, b)); p.stroke(); };
  for (const s of [-1, 1]) {
    for (const k of [0, 1]) lineTo(Array.from({ length: 70 }, (_, i) => [s * at(i / 69 * 276, k), i / 69 * 276]), k ? 1.5 : 2.3); lineTo(Array.from({ length: 30 }, (_, i) => [s * at(i / 29 * 115, .5), i / 29 * 115]), .9);
    let y = 0; while (y < 272) { const o = Math.max(3.4, thick(y) * .72 + (y > 115 ? -(y - 115) * .012 : 0)), up = Math.min(276, y + o); if (y < 190) { lineTo([[s * at(y, 0), y], [s * at(up, 1), up]], .95); lineTo([[s * at(y, 1), y], [s * at(up, 0), up]], .95); lineTo([[s * at(up, 0), up], [s * at(up, 1), up]], .8); } else { lineTo([[s * half(y), y], [-s * half(up), up]], .8); } y = up; }
  }
  // The arch between the legs, and the platforms.
  for (const [r, wide] of [[35.5, 1.7], [38.8, 1.1]]) { p.lineWidth = wide; p.beginPath(); p.ellipse(0, 13, r, r * .97, 0, .08, Math.PI - .08); p.stroke(); } for (let i = 1; i < 26; i++) { const a = i / 26 * Math.PI; lineTo([[Math.cos(a) * 35.5, 13 + Math.sin(a) * 34.4], [Math.cos(a) * 38.8, 13 + Math.sin(a) * 37.6]], .6); }
  for (const [y, over, deep] of [[57, 3.4, 5], [115, 2.4, 4], [276, 3.6, 3.4]]) { const o = half(y) + over; p.fillRect(-o, y - deep / 2, o * 2, deep); p.fillRect(-o + 1.4, y + deep / 2, (o - 1.4) * 2, deep * .55); } p.fillRect(-half(57), 50.5, half(57) * 2, 1.3);
  p.fillRect(-3.8, 278, 7.6, 7); p.fillRect(-2.6, 285, 5.2, 6); p.beginPath(); p.arc(0, 291, 2.7, 0, 7); p.fill(); lineTo([[0, 291], [0, 312]], 1.7); lineTo([[0, 312], [0, 330]], .8);
  p.globalAlpha = .30; p.beginPath(); for (let i = 0; i <= 40; i++) p.lineTo(half(115 + i * 4.02), 115 + i * 4.02); for (let i = 40; i >= 0; i--) p.lineTo(-half(115 + i * 4.02), 115 + i * 4.02); p.fill(); p.restore();
}
/// The same picture, less and less sharp. Halving it and drawing it big again is a soft blur, and every browser can do that.
function levels(c, dots) {
  const all = [c]; for (const n of [2, 3, 4, 5]) { let from = c; const small = []; for (let i = 0; i < n; i++) { const s = sheet(from.width / 2, from.height / 2), p = s.getContext("2d"); p.imageSmoothingQuality = "high"; p.drawImage(from, 0, 0, s.width, s.height); small.push(s); from = s; } for (let i = n - 2; i >= 0; i--) { const s = sheet(small[i].width, small[i].height), p = s.getContext("2d"); p.imageSmoothingQuality = "high"; p.drawImage(from, 0, 0, s.width, s.height); from = s; } all.push(from); } return all;
}
/// Long thin clouds, brighter towards the light below them.
function clouds(w, h) {
  const W = 360, H = 220, c = sheet(W, H), p = c.getContext("2d"), d = p.createImageData(W, H), some = dice(23), grid = Array.from({ length: 4096 }, some), n2 = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), u = smooth(x - X), v = smooth(y - Y), g = (i, j) => grid[(X + i & 63) + (Y + j & 63) * 64]; return mix(mix(g(0, 0), g(1, 0), u), mix(g(0, 1), g(1, 1), u), v); };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let a = 0, k = .5, X = x / 74 + y / 190, Y = y / 13; for (let i = 0; i < 5; i++) { a += k * n2(X + i * 9, Y + i * 5); X *= 2.03; Y *= 1.9; k *= .5; } const t = y / H, v = clamp((a - .47) * 3.1) * smooth(clamp(t * 1.6)) * (1 - smooth(clamp((t - .86) / .14))), o = (y * W + x) * 4; d.data.set([mix(150, 255, t), mix(150, 190, t), mix(200, 164, t), v * 255 * mix(.4, .85, t)], o); }
  p.putImageData(d, 0, 0); return c;
}
