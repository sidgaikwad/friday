# The five pictures of the trip, wide and upright, for the part under the desk: three from moments.py with their exact screens, and two photos. trip.py <pictures> <site>. The photos lie in <pictures> as flight.jpg and hotel.jpg; without them only the other three are made.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cut import *
os.makedirs(to + "/trip", exist_ok=True)
def put(a, name, shape): 
    for suffix, wide, q in ((("-2", 2560, 76), ("-1", 1360, 78)) if shape == "wide" else (("-2", 1240, 76), ("-1", 720, 78))): save(a, f"trip/{name}{'' if shape == 'wide' else '-tall'}{suffix}", q, min(wide, a.shape[1]))
for name, picture, body in (("week", "screen-week.png", MAC), ("plan", "screen-plan.png", PHONE), ("message", "screen-send.png", PHONE)):
    for shape in ("wide", "tall"):
        if not os.path.exists(f"{src}/{name}-{shape}.png"): continue
        j = J(f"{name}-{shape}"); a = lens(f"{src}/{name}-{shape}.png", 1.7); D = a.shape[1] / (j["box"][0] + j["box"][1]); q = P(j["screen"], j["box"], D); k = a.copy(); screen(k, q, picture, *body, .25)
        # Of the week only the near side is quite sharp, as in the picture; and paper on a screen is not as bright as a lamp.
        if name == "plan": s, u, v = onto(q, a.shape); m = inside(u, v, *body, .25)[..., None]; k[s] = k[s] * (1 - m) + k[s] * np.array([.93, .905, .86]) * m
        put(k, name, shape)
print("\n".join(f"{v/1000:8.1f} KB  {k}" for k, v in weights.items()))
