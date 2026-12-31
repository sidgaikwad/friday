# The five pictures of the trip, wide and upright, for the part under the desk: three from moments.py with their exact screens, and two photos. trip.py <pictures> <site>. The photos lie in <pictures> as flight.jpg and hotel.jpg; without them only the other three are made.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cut import *
os.makedirs(to + "/trip", exist_ok=True)
def put(a, name, shape, more=0):
    for suffix, wide, q in ((("-2", 2560, 76), ("-1", 1360, 78)) if shape == "wide" else (("-2", 1240, 76), ("-1", 720, 78))): save(a, f"trip/{name}{'' if shape == 'wide' else '-tall'}{suffix}", q + more, min(wide, a.shape[1]))
todo = sys.argv[3].split(",") if len(sys.argv) > 3 else ["week", "plan", "message", "flight", "hotel"]
for name, picture, body in (("week", "screen-week.png", MAC), ("plan", "screen-plan.png", PHONE), ("message", "screen-send.png", PHONE)):
    for shape in ("wide", "tall"):
        if name not in todo or not os.path.exists(f"{src}/{name}-{shape}.png"): continue
        j = J(f"{name}-{shape}"); a = lens(f"{src}/{name}-{shape}.png", 1.7); D = a.shape[1] / (j["box"][0] + j["box"][1]); q = P(j["screen"], j["box"], D); k = a.copy(); screen(k, q, picture, *body, .25)
        # Of the week only the near side is quite sharp, as in the picture; and paper on a screen is not as bright as a lamp.
        if name == "plan": s, u, v = onto(q, a.shape); m = inside(u, v, *body, .25)[..., None]; k[s] = k[s] * (1 - m) + k[s] * np.array([.93, .905, .86]) * m
        put(k, name, shape)

# The photos. The subject moves to the right and leaves room for the words, or up on an upright page. What is added at the side or below is only dark cabin, curtain and roofs that fade out.
ease = lambda x: np.clip(x, 0, 1) ** 2 * (3 - 2 * np.clip(x, 0, 1))
def down(a, more, fade, turn=True):
    """More room below: the picture goes on upside down, or only its last line does, and it gets dark."""
    b = np.concatenate([a, a[::-1][:more] if turn else np.repeat(np.stack([blur(a[-40:, :, i].mean(0, keepdims=True).repeat(3, 0), 1) for i in range(3)], 2)[:1], more, 0)]); y = np.arange(len(b))[:, None, None]; return b * (1 - .96 * ease((y - len(a) + fade) / (fade * 1.7)))
def cabin():
    a = read(src + "/flight.jpg"); h = len(a); side = np.repeat(a[:, 4:44].mean(1, keepdims=True), 1017, 1); side = np.stack([blur(side[..., i], 30) for i in range(3)], 2); return np.concatenate([side, a[:, :2707]], 1), down(a[:, 590:2590], 1092, 420, False)
def dusk():
    """From noon to blue hour: less colour, much less light, and a warm strip where the sun has gone."""
    a = read(src + "/hotel.jpg"); h, w = a.shape[:2]; L = (a @ np.array([.3, .59, .11], np.float32))[..., None]; y = np.linspace(0, 1, h)[:, None, None]; stops = ([0, .30, .52, .625, .68, 1], [(.17, .25, .50), (.30, .37, .62), (.66, .52, .62), (1., .66, .50), (.40, .37, .47), (.20, .23, .34)]); tint = np.stack([np.interp(y[:, 0, 0], stops[0], [c[i] for c in stops[1]]) for i in range(3)], 1)[:, None]
    b = np.clip(L + (a - L) * .30, 0, 1) ** 1.75 * tint * 1.08; x = np.arange(w)[None, :, None] / w; cloth = np.maximum(1 - ease((x - .118) / .035), ease((x - .862) / .03)); b = b * (1 - cloth) + (L ** 1.5 * np.array([.30, .32, .42])) * cloth
    cut = 350; wide = 1036; t = np.linspace(0, cut, cut + wide); i = np.clip(t.astype(int), 0, cut - 1); f = (t - i)[None, :, None]; left = b[:, i] * (1 - f) + b[:, i + 1] * f; return np.concatenate([left, b[:, cut:2686]], 1), down(b[:, 545:2445], 932, 380)
for name, make in (("flight", cabin), ("hotel", dusk)):
    if name in todo and os.path.exists(f"{src}/{name}.jpg"):
        for a, shape in zip(make(), ("wide", "tall")): put(a.astype(np.float32), name, shape, 10 if name == "flight" else 0)
print("\n".join(f"{v/1000:8.1f} KB  {k}" for k, v in weights.items()))
