# The Mac and the iPhone as pictures of their own, with their shadows and their light, and the room behind them. So they can go back while the room stays. Runs with Blender's own Python: away.py <pictures> <site>.
# Laid on each other at rest, the three pictures are exactly the desk of finish.py again: the room, then the Mac, then the iPhone. `desk.py` with do=full,empty,bare,alone,cut draws what this needs.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from concurrent.futures import ThreadPoolExecutor
from cut import *
AWAY, EMPTY = (-3.7, 5.3, -3.0, 3.6), (1.25, 5.3, -2.6, 3.2)
desk = J("desk"); left, right, up, down = desk["box"]
def part(name, box):
    """The whole desk with one part put in, with the glow of the lens, and where that part is."""
    x, y = round((box[0] + left) * D), round((box[2] + up) * D); p, _ = without(src + "/desk-full.png", f"{src}/desk-{name}.png", x, y); a = lens(p, 2); os.remove(p); return a
D = size(src + "/desk-full.png")[0] / (left + right); X, Y = round((AWAY[0] + left) * D), round((AWAY[2] + up) * D); W, H = size(src + "/desk-bare.png"); S = np.s_[Y:Y + H, X:X + W]
with ThreadPoolExecutor(4) as pool: full, bare, alone, empty = pool.map(lambda f: f(), (lambda: lens(src + "/desk-full.png", 2), lambda: part("bare", AWAY), lambda: part("alone", AWAY), lambda: part("empty", EMPTY)))
mac = lambda a: screen(a, P(desk["mac"], desk["box"], D), "screen-mac.png", *MAC, .35); mac(full), mac(alone), mac(empty); screen(full, P(desk["phone"], desk["box"], D), "screen-phone.png", *PHONE, .3)
full, bare, alone, empty = (a[S].copy() for a in (full, bare, alone, empty)); cut = {k: read(f"{src}/cut-{k}.png", 4)[..., 3] for k in ("mac", "phone", "stand")}
def soft(a, b):
    """Where two pictures differ, with soft edges, as big as they are."""
    (y0, y1, x0, x1), m = patch(a, b, int(D)); out = np.zeros((*a.shape[:2], 1), np.float32); out[y0:y1, x0:x1] = m; return out, (y0, y1, x0, x1)
smooth = lambda a: np.stack([blur(a[..., i], 2) for i in range(3)], 2)
def layer(under, over, solid):
    """What has to lie on `under` so that you see `over`. The thing itself is solid; its shadow and its light are as clear as they can be."""
    d = over - under; much = np.abs(d).max(2); sure = np.maximum(np.clip(blur(solid, 2) * 4, 0, 1), np.clip((blur(much, 3) - .020) / .020, 0, 1))[..., None]; far = blur(much, int(D) // 12); d = (smooth(d) * (1 - sure) + d * sure) * np.maximum(sure, np.clip((far - .008) / .012, 0, 1)[..., None])
    need = np.where(d > 0, d / np.maximum(1 - under, 1e-3), -d / np.maximum(under, 1e-3)).max(2); a = np.clip(np.maximum(solid, need), 0, 1); return np.concatenate([np.clip((under + d - under * (1 - a[..., None])) / np.maximum(a[..., None], 1e-3), 0, 1), a[..., None]], 2)
on = lambda under, l: under * (1 - l[..., 3:]) + l[..., :3] * l[..., 3:]
# The mug and the notebook at the left stay, and so does the light on them. The iPhone's pictures end where the Mac begins.
xx, yy = (np.arange(W) + X + .5) / D - left, (np.arange(H) + Y + .5) / D - up; ramp = lambda v, a, b: np.clip((v - a) / (b - a), 0, 1); frame = (ramp(xx, -2.36, -2.02) * ramp(xx, 4.9, 4.4))[None] * (ramp(yy, -1.9, -1.5) * ramp(yy, 2.75, 2.25))[:, None]; beside = ramp(xx, 1.3, 1.7)[None] * frame * (1 - np.clip(blur(cut["mac"], 3) * 5, 0, 1))
m, _ = soft(full, bare); m *= frame[..., None]; room = full * (1 - m) + bare * m; mp, _ = soft(full, alone); mp *= beside[..., None]; one = full * (1 - mp) + alone * mp; ms, _ = soft(empty, one); ms *= beside[..., None]; still = one * (1 - ms) + empty * ms; keep = np.argwhere(m[..., 0] > .01); at = (*(v for p in zip(keep.min(0), keep.max(0) + 1) for v in p), )
layers = {"mac": layer(room, one, cut["mac"]), "phone": layer(one, full, cut["phone"]), "stand": layer(one, still, cut["stand"])}
for k in ("phone", "stand"): layers[k][..., 3] *= beside
back = on(on(room, layers["mac"]), layers["phone"]); off = np.abs(back - full).max(2) * 255; print(f"together against the whole picture: mean {off.mean():.2f} of 255, 99.9% under {np.percentile(off, 99.9):.1f}, most {off.max():.0f}")
places = {}; place = lambda y0, y1, x0, x1: [round(v, 4) for v in ((X + x0) / D - left, (Y + y0) / D - up, (x1 - x0) / D, (y1 - y0) / D)]
y0, y1, x0, x1 = at; places["room"] = place(*at)
for s, dots, q in (("-2", D, 70), ("-1", 160, 76)): save(np.concatenate([bare[y0:y1, x0:x1], m[y0:y1, x0:x1]], 2), "away/room" + s, q, round((x1 - x0) / D * dots), 70)
for k, a in layers.items():
    keep = np.argwhere(blur(a[..., 3], 4) > .03); (y0, x0), (y1, x1) = keep.min(0), keep.max(0) + 1; places[k] = place(y0, y1, x0, x1)
    for s, dots, q in (("-2", D, 70), ("-1", 160, 76)): save(a[y0:y1, x0:x1], f"away/{k}{s}", q, round((x1 - x0) / D * dots), 60)
# Things that are pushed straight back over a table run to one point: the one where its edges would meet, far behind the wall. The camera looks down by .185 from 16.8 units away.
places["far"] = [0, round(-np.tan(.185) * 16.8, 4)]
open(site + "/src/away.js", "w").write("// Written by tools/render/away.py. Where the Mac, the iPhone, its stand and the room behind them are, in units of the room. `far`: the point everything runs to that goes straight back over the table.\nexport const away = " + json.dumps(places, separators=(",", ":")) + ";\n")
for k, v in weights.items(): print(f"{v/1000:8.1f} KB  {k}")
