# From what Blender drew to what the page loads, for the task on the iPhone alone: the kitchen counter, wide and upright, and the drinks as Zepto shows them. Runs with Blender's own Python: counter.py <pictures> <site>.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cut import *
os.makedirs(to + "/shop", exist_ok=True); places = {}
for kind, tag in (("wide", ""), ("tall", "-tall")):
    at = J("solo" + tag); big = src + f"/solo{tag}-full.png"; left, right, up, down = at["box"]; ex, _, ey, _ = at["empty"]; D = size(big)[0] / (left + right); full = lens(big, D / 352); x, y = round((ex + left) * D), round((ey + up) * D); p, s = without(big, src + f"/solo{tag}-empty.png", x, y); bare = lens(p, D / 352); os.remove(p); (y0, y1, x0, x1), m = patch(full[s], bare[s], int(D))
    screen(full, P(at["phone"], at["box"], D), "screen-phone.png", *PHONE, .2); save(np.concatenate([full[s][y0:y1, x0:x1], m], 2), "leans" + tag, 78, round((x1 - x0) * .9), 70)
    for suffix, dots, q in ((("-2", D, 72), ("-1", 360, 74)) if kind == "wide" else (("", 400, 74),)): save(bare, f"counter{tag}{suffix}", q, round((left + right) * dots))
    places[kind] = {"box": at["box"], "phone": at["phone"], "leans": [round(v, 4) for v in ((x + x0) / D - left, (y + y0) / D - up, (x1 - x0) / D, (y1 - y0) / D)]}
open(site + "/src/counter.js", "w").write("// Written by tools/render/counter.py. The kitchen counter, for the task on the iPhone alone: how far the picture goes to the left, right, up and down of the iPhone, where its screen is, and the part with the iPhone in it.\nexport const counter = " + json.dumps(places, separators=(",", ":")) + ";\n")
for name in ("monster", "mango", "lime", "berry"):
    if not os.path.exists(f"{src}/{name}.png"): continue
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{src}/{name}.png", "-pix_fmt", "rgba", f"{src}/{name}-8.png"], check=True)
    for suffix, high in (("-1", 320), ("-2", 700)) if name == "monster" else (("-1", 320),): subprocess.run(["cwebp", "-quiet", "-m", "6", "-q", "82", "-alpha_q", "80", "-resize", "0", str(high), f"{src}/{name}-8.png", "-o", f"{to}/shop/{name}{suffix}.webp"], check=True); weights[f"shop/{name}{suffix}"] = os.path.getsize(f"{to}/shop/{name}{suffix}.webp")
for k, v in weights.items(): print(f"{v/1000:8.1f} KB  {k}")
