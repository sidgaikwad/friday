# What finish.py and trip.py share: reading and saving pictures, the glow of a lens, and putting an exact screen into a picture. Needs ffmpeg and cwebp.
import json, os, subprocess, sys, tempfile
import numpy as np
src, site = sys.argv[1], sys.argv[2]; here = os.path.dirname(os.path.abspath(__file__)); to = site + "/assets"; weights = {}; J = lambda n: json.load(open(f"{src}/{n}.json"))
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
P = lambda q, box, d: [((x + box[0]) * d, (y + box[2]) * d) for x, y in q]; MAC, PHONE = (302.4, 196.4, 0.), (66.59, 144.78, 11.)
def without(p, empty, x, y):
    """The whole picture again, with the part put in that was drawn without the iPhone."""
    a = np.rint(read(p) * 65535).astype(np.uint16); e = np.rint(read(empty) * 65535).astype(np.uint16); h, w = e.shape[:2]; a[y:y + h, x:x + w] = e; to = tempfile.mktemp(suffix=".png"); subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb48le", "-s", f"{a.shape[1]}x{a.shape[0]}", "-i", "-", to], input=a.tobytes(), check=True); return to, np.s_[y:y + h, x:x + w]
def patch(with_, without, dots):
    """What has changed between two pictures, with soft edges, cut out. Gives the part and where it is."""
    d = np.abs(with_ - without).max(2); m = blur(np.clip((blur(d, max(1, dots // 50)) - .016) / .016, 0, 1), max(1, dots // 30)); m = np.clip(m * 2.2, 0, 1); m = blur(m, max(1, dots // 40)); e = dots // 10; h, w = m.shape; edge = np.minimum(np.minimum(np.arange(w)[None], np.arange(w)[::-1][None]), np.minimum(np.arange(h)[:, None], np.arange(h)[::-1][:, None])) / e; m *= np.clip(edge, 0, 1); keep = np.argwhere(m > .01); (y0, x0), (y1, x1) = keep.min(0), keep.max(0) + 1; return (y0, y1, x0, x1), m[y0:y1, x0:x1, None]
