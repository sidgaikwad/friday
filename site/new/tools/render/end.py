# From what Blender drew to what the page loads: the glass name with the star at every place, and the Mac of "Get Friday". Runs with Blender's own Python: end.py <pictures> <site>.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from concurrent.futures import ThreadPoolExecutor
from cut import *
os.makedirs(to + "/end", exist_ok=True); name = J("name"); places = {"name": name}; stops = ["dark", *(f"{i:02d}" for i in range(len(name["star"])))]
def one(k):
    a = lens(f"{src}/name-{k}.png", 1.5)
    for suffix, wide, q in (("-2", 2100, 60), ("-1", 1120, 66)): save(a, f"end/{k}{suffix}", q, wide)
with ThreadPoolExecutor(3) as pool: list(pool.map(one, stops))
if os.path.exists(src + "/get.png"):
    get = J("get"); a = lens(src + "/get.png", 2); left, right, up, down = get["box"]; G = a.shape[1] / (left + right); places["get"] = get
    for suffix, dots, q in (("-2", G, 74), ("-1", 190, 78)): save(a, "end/mac" + suffix, q, round((left + right) * dots))
    # What gets brighter in the room when Friday opens: only the difference, so the page can add it.
    dim, lit = read(src + "/get-dim.png"), read(src + "/get-lit.png"); b = np.stack([blur(np.clip(lit - dim, 0, 1)[..., i], 2) for i in range(3)], 2); save(b, "end/light", 62, 900)
short = lambda v: [short(x) for x in v] if isinstance(v, (list, tuple)) else {k: short(x) for k, x in v.items()} if isinstance(v, dict) else round(v, 4)
open(site + "/src/end.js", "w").write("// Written by tools/render/end.py. Where things are in the pictures of the last two parts: in units of the room, to the right of and below the point the picture looks at.\n" + "".join(f"export const {k} = {json.dumps(short(v), separators=(',', ':'))};\n" for k, v in places.items()))
for s in ("-1", "-2"): print(f"{sum(v for k, v in weights.items() if k.endswith(s) and 'mac' not in k) / 1000:.0f} KB  the name{s}")
for k, v in weights.items():
    if "mac" in k or "light" in k: print(f"{v / 1000:.0f} KB  {k}")
