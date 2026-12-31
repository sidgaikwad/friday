# From what Blender drew to what the page loads: the glow of a lens, the exact colours of the screens, cut to size, and saved small. Runs with Blender's own Python: finish.py <pictures> <site>. Needs ffmpeg and cwebp.
import json, os, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
import numpy as np
src, site = sys.argv[1], sys.argv[2]; here = os.path.dirname(os.path.abspath(__file__)); to = site + "/assets"; os.makedirs(to + "/flight", exist_ok=True); J = lambda n: json.load(open(f"{src}/{n}.json")); desk, kitchen, flight = J("desk"), J("kitchen"), J("flight"); weights = {}
def size(p): return tuple(map(int, subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=width,height", "-of", "csv=p=0", p]).decode().strip().split(",")[:2]))
def read(p, n=3, vf=None):
    w, h = size(p); f = {1: "gray16le", 3: "rgb48le", 4: "rgba64le"}[n]; return np.frombuffer(subprocess.check_output(["ffmpeg", "-v", "error", "-i", p, *(["-vf", vf] if vf else []), "-f", "rawvideo", "-pix_fmt", f, "-"]), np.uint16).reshape(h, w, n).astype(np.float32) / 65535
def save(a, name, q, wide=None, alpha_q=90):
    a = np.clip(a, 0, 1); h, w, n = a.shape
    with tempfile.TemporaryDirectory() as t:
        p = subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24" if n == 3 else "rgba", "-s", f"{w}x{h}", "-i", "-", t + "/a.png"], input=(a * 255 + .5).astype(np.uint8).tobytes(), check=True); subprocess.run(["cwebp", "-quiet", "-m", "6", "-q", str(q), "-alpha_q", str(alpha_q), *(["-resize", str(wide), "0"] if wide else []), t + "/a.png", "-o", f"{to}/{name}.webp"], check=True)
    weights[name] = os.path.getsize(f"{to}/{name}.webp")
def lens(p, k):
    """Bright things glow a little; `k` is how many dots one point of a 1440 page takes."""
    f = f"format=gbrp,split=3[a][b][c];[b]curves=all='0/0 .55/0 .8/.35 1/1',gblur=sigma={9*k}[g];[c]curves=all='0/0 .45/0 .8/.5 1/1',gblur=sigma={46*k}[h];[a][g]blend=all_mode=screen:all_opacity=.22[x];[x][h]blend=all_mode=screen:all_opacity=.18"; return read(p, 3, f)
def flat(q):
    """From the unit square to four corners, with the clock from the upper left."""
    a, b, c, d = map(np.array, q); x, y = b - c, d - c; s = a - b + c - d; n = x[0] * y[1] - y[0] * x[1]; g = (s[0] * y[1] - y[0] * s[1]) / n; h = (x[0] * s[1] - s[0] * x[1]) / n; return np.array([[b[0] - a[0] + g * b[0], d[0] - a[0] + h * d[0], a[0]], [b[1] - a[1] + g * b[1], d[1] - a[1] + h * d[1], a[1]], [g, h, 1]])
def onto(q, shape, off=(0, 0)):
    """For the dots around a screen: where on the screen they are, 0 to 1."""
    q = np.array(q) - off; x0, y0 = np.floor(q.min(0)).astype(int) - 3; x1, y1 = np.ceil(q.max(0)).astype(int) + 4; x0, y0, x1, y1 = max(0, x0), max(0, y0), min(shape[1], x1), min(shape[0], y1); yy, xx = np.mgrid[y0:y1, x0:x1]; p = np.linalg.inv(flat(q)) @ np.stack([xx.ravel() + .5, yy.ravel() + .5, np.ones(xx.size)]); return np.s_[y0:y1, x0:x1], (p[0] / p[2]).reshape(xx.shape), (p[1] / p[2]).reshape(xx.shape)
def inside(u, v, w, h, r, soft):
    """How much of a dot is within a rectangle with round corners, all in millimetres."""
    x, y = np.abs(u - .5) * w - (w / 2 - r), np.abs(v - .5) * h - (h / 2 - r); d = np.hypot(np.maximum(x, 0), np.maximum(y, 0)) + np.minimum(np.maximum(x, y), 0) - r; return np.clip(.5 - d / soft, 0, 1)
def screen(a, q, picture, w, h, r, soft, off=(0, 0)):
    k, u, v = onto(q, a.shape, off); m = inside(u, v, w, h, r, soft)[..., None]; s = read(here + "/" + picture); H, W = s.shape[:2]; x, y = np.clip(u * W - .5, 0, W - 1.001), np.clip(v * H - .5, 0, H - 1.001); i, j = x.astype(int), y.astype(int); fx, fy = (x - i)[..., None], (y - j)[..., None]; c = (s[j, i] * (1 - fx) + s[j, i + 1] * fx) * (1 - fy) + (s[j + 1, i] * (1 - fx) + s[j + 1, i + 1] * fx) * fy; a[k] = a[k] * (1 - m) + c * m
def blur(a, n):
    for _ in range(3):
        for ax in (0, 1): p = np.pad(a, [(n, n) if i == ax else (0, 0) for i in range(2)], mode="edge").cumsum(ax); p = np.insert(p, 0, 0, ax); L = a.shape[ax]; a = (np.take(p, np.arange(2 * n + 1, 2 * n + 1 + L), ax) - np.take(p, np.arange(0, L), ax)) / (2 * n + 1)
    return a
def without(p, empty, x, y):
    """The whole picture again, with the part put in that was drawn without the iPhone."""
    a = np.rint(read(p) * 65535).astype(np.uint16); e = np.rint(read(empty) * 65535).astype(np.uint16); h, w = e.shape[:2]; a[y:y + h, x:x + w] = e; to = tempfile.mktemp(suffix=".png"); subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb48le", "-s", f"{a.shape[1]}x{a.shape[0]}", "-i", "-", to], input=a.tobytes(), check=True); return to, np.s_[y:y + h, x:x + w]
def patch(with_, without, dots):
    """What has changed between two pictures, with soft edges, cut out. Gives the part and where it is."""
    d = np.abs(with_ - without).max(2); m = blur(np.clip((blur(d, max(1, dots // 50)) - .016) / .016, 0, 1), max(1, dots // 30)); m = np.clip(m * 2.2, 0, 1); m = blur(m, max(1, dots // 40)); e = dots // 10; h, w = m.shape; edge = np.minimum(np.minimum(np.arange(w)[None], np.arange(w)[::-1][None]), np.minimum(np.arange(h)[:, None], np.arange(h)[::-1][:, None])) / e; m *= np.clip(edge, 0, 1); keep = np.argwhere(m > .01); (y0, x0), (y1, x1) = keep.min(0), keep.max(0) + 1; return (y0, y1, x0, x1), m[y0:y1, x0:x1, None]
blur3 = lambda a: np.stack([blur(a[..., i], 3) for i in range(3)], 2)
P = lambda q, box, d: [((x + box[0]) * d, (y + box[2]) * d) for x, y in q]; MAC, PHONE = (302.4, 196.4, 0.), (66.59, 144.78, 11.)
places = {}

# The desk
full = lens(src + "/desk-full.png", 2); D = full.shape[1] / (desk["box"][0] + desk["box"][1]); left, right, up, down = desk["box"]
ex, ey = round((1.25 + left) * D), round((-2.6 + up) * D); p, s = without(src + "/desk-full.png", src + "/desk-empty.png", ex, ey); empty = lens(p, 2)[s]; os.remove(p); (y0, y1, x0, x1), m = patch(full[s], empty, int(D)); save(np.concatenate([empty[y0:y1, x0:x1], m], 2), "stand", 76, round((x1 - x0) * .8), 70); stand = [(ex + x0) / D - left, (ey + y0) / D - up, (x1 - x0) / D, (y1 - y0) / D]
screen(full, P(desk["mac"], desk["box"], D), "screen-mac.png", *MAC, .35); screen(full, P(desk["phone"], desk["box"], D), "screen-phone.png", *PHONE, .3)
crops = {"desk": (8.6, 4.7, 7.7, 3.6), "desk-tall": (6.3, 7.4, 7.5, 6.3)}
for name, (l, r, u, d) in crops.items():
    a = full[round((up - u) * D):round((up + d) * D), round((left - l) * D):round((left + r) * D)]
    for suffix, dots, q in (("-2", D if name == "desk" else 230, 78), ("-1", 160, 80), ("-0", 24, 50)): save(a, name + suffix, q, round((l + r) * dots))
glow = read(src + "/desk-glow.png").mean(2); GD = D / 2; k, u_, v_ = onto(P(desk["mac"], (3., 0, 2., 0), GD), glow.shape); glow[k] *= 1 - inside(u_, v_, 302.4 + 4, 196.4 + 4, 1., 1.); glow = np.clip(blur(glow, 1) * 1.5, 0, 1); e = np.minimum(np.minimum(np.arange(glow.shape[1])[None], np.arange(glow.shape[1])[::-1][None]), np.minimum(np.arange(glow.shape[0])[:, None], np.arange(glow.shape[0])[::-1][:, None])) / (GD * .3); glow *= np.clip(e, 0, 1); save(np.concatenate([np.ones((*glow.shape, 3), np.float32), glow[..., None]], 2), "glow", 10, 700, 60)
places["desk"] = {"wide": crops["desk"], "tall": crops["desk-tall"], "mac": desk["mac"], "phone": desk["phone"], "stand": stand, "glow": [-3., -2., 6., 5.4]}

# The kitchen
full = lens(src + "/kitchen-full.png", 2.4); K = full.shape[1] / (kitchen["box"][0] + kitchen["box"][1]); left, right, up, down = kitchen["box"]; ex, ey = round((-.85 + left) * K), round((-1.25 + up) * K); p, s = without(src + "/kitchen-full.png", src + "/kitchen-empty.png", ex, ey); bare = lens(p, 2.4); os.remove(p); (y0, y1, x0, x1), m = patch(full[s], bare[s], int(K))
screen(full, P(kitchen["phone"], kitchen["box"], K), "screen-phone.png", *PHONE, .15); save(np.concatenate([full[s][y0:y1, x0:x1], m], 2), "lies", 76, round((x1 - x0) * .72), 70)
for suffix, dots, q in (("-2", K, 70), ("-1", 360, 74)): save(bare, "kitchen" + suffix, q, round((left + right) * dots))
places["kitchen"] = {"box": kitchen["box"], "phone": kitchen["phone"], "lies": [(ex + x0) / K - left, (ey + y0) / K - up, (x1 - x0) / K, (y1 - y0) / K]}

# The flight: over the page's own screen lies only what the glass mirrors.
def moment(i):
    q = flight["corners"][i]; a = read(f"{src}/flight-{i:02d}.png", 4); F = a.shape[1] / 2 / flight["half"]; k, u, v = onto([((x + flight["half"]) * F, (y + flight["half"]) * F) for x, y in q], a.shape); m = inside(u, v, *PHONE, .25); c = a[k]; light = blur3(np.clip(c[..., :3] - .02, 0, 1)) * .7; much = np.minimum(light.max(2), .46); color = light / np.maximum(light.max(2, keepdims=True), 1e-4); alpha = c[..., 3] * (1 - m) + much * m; rgb = (c[..., :3] * (c[..., 3] * (1 - m))[..., None] + color * (much * m)[..., None]) / np.maximum(alpha, 1e-4)[..., None]; a[k] = np.concatenate([rgb, alpha[..., None]], 2); save(a, f"flight/{i:02d}", 62, 640, 86)
with ThreadPoolExecutor(4) as pool: list(pool.map(moment, range(len(flight["corners"]))))
places["flight"] = {"half": flight["half"], "corners": flight["corners"]}
short = lambda v: [short(x) for x in v] if isinstance(v, (list, tuple)) else {k: short(x) for k, x in v.items()} if isinstance(v, dict) else round(v, 4)
open(site + "/src/places.js", "w").write("// Written by tools/render/finish.py. Where things are in the pictures: in units of the room, to the right of and below the point the picture looks at.\n" + "".join(f"export const {k} = {json.dumps(short(v), separators=(',', ':'))};\n" for k, v in places.items()))
for k, v in weights.items():
    if not k.startswith("flight"): print(f"{v/1000:8.1f} KB  {k}")
print(f"{sum(v for k, v in weights.items() if k.startswith('flight'))/1000:8.1f} KB  flight, {len(flight['corners'])} pictures")
