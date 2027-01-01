# Friday's letters. They are drawn with sharp corners, and then every corner gets round. `field` says how far a place is from the edge, for the glass ones; `way` is the same edge as a path, for the flat ones. Writes ../letters.json.
import json, math, os, sys
import numpy as np
X, CAP, TALL, S, T = 104., 149., 155., 25.5, 21.5             # how high the small letters, the F and the d are, and how thick a line is when it goes up and when it goes across. y = 0 is the line they stand on, and y goes down.
here = os.path.dirname(os.path.abspath(__file__))

# MARK: The letters, with sharp corners
def curve(a, b, c, d, n=22): a, b, c, d = map(np.array, (a, b, c, d)); return [(1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d for t in np.linspace(0, 1, n)]
def turn(a, b, flat, k=.60):
    """A quarter of a round shape from `a` to `b`, a little squarer than a circle. `flat`: it leaves `a` sideways."""
    (ax, ay), (bx, by) = a, b; return curve(a, (ax + (bx - ax) * k, ay) if flat else (ax, ay + (by - ay) * k), (bx, by + (ay - by) * k) if flat else (bx + (ax - bx) * k, by), b)
R, IN = 43., 21.                                                # the one round corner that all letters share: outside and inside
def bowl(x, high):
    """d and a: round on the left, straight on the right. d goes on upwards, a turns."""
    w, m, e = 99., x + 49., x + 99.; side = [(e, -high), (e - S, -high), (e - S, -X)] if high > X else turn((e, -X + R), (e - R, -X), False)
    out = turn((m, -X), (x, -X / 2), True) + turn((x, -X / 2), (m, 0), False) + [(e, 0)] + side; f, t, c, o = e - S, -X + T, -T, x + S; k = IN if high == X else 7.
    return [(out, 1), (turn((m + 1, t), (o, -X / 2), True) + turn((o, -X / 2), (m + 1, c), False) + turn((f - 7, c), (f, c - 7), True) + turn((f, t + k), (f - k, t), False), -1)], w
def shoulder(x, top, w, bar=None):
    """F and r: a line that turns to the right at the top."""
    return [(x, 0)] + turn((x, top + R), (x + R, top), False) + [(x + w, top), (x + w, top + T)] + turn((x + S + IN, top + T), (x + S, top + T + IN), True) + ([(x + S, bar), (x + w - 11, bar), (x + w - 11, bar + T), (x + S, bar + T)] if bar else []) + [(x + S, 0)]
def F(x): return [(shoulder(x, -CAP, 87., -83.), 1)], 87.
def r(x): return [(shoulder(x, -X, 59.), 1)], 59.
def i(x): return [([(x, -X), (x + S, -X), (x + S, 0), (x, 0)], 1)], S
def y(x):
    e, lo = x + 96., 46.; return [([(x, -X), (x + S, -X)] + turn((x + S, -T - IN), (x + S + IN, -T), False) + [(e - S, -T), (e - S, -X), (e, -X)] + turn((e, lo - R), (e - R, lo), False) + [(x + 17, lo), (x + 17, lo - T)] + turn((e - S - IN, lo - T), (e - S, lo - T - IN), True) + [(e - S, 0)] + turn((x + R, 0), (x, -R), True), 1)], 96.
LETTERS = {"F": F, "r": r, "i": i, "d": lambda x: bowl(x, TALL), "a": lambda x: bowl(x, X), "y": y}; GAPS = {"Fr": 10., "ri": 15., "id": 19., "da": 21., "ay": 22.}
def places(word="Friday"):
    x, at = 0., []
    for k, c in enumerate(word): at.append((c, x)); x += LETTERS[c](x)[1] + GAPS.get(word[k:k + 2], 0)
    return at, x

# MARK: The field
def near(p, rows, far=34.):
    """How far every place is from closed rows of points. Only places nearer than `far` are right."""
    xs, ys = p; d = np.full((len(ys), len(xs)), far, np.float32)
    for q in rows:
        q = np.asarray(q, np.float32); q = np.concatenate([q, q[:1]])
        for (ax, ay), (bx, by) in zip(q[:-1], q[1:]):
            x, y = bx - ax, by - ay; n = x * x + y * y
            if n < 1e-9: continue
            i0, i1 = np.searchsorted(ys, (min(ay, by) - far, max(ay, by) + far)); j0, j1 = np.searchsorted(xs, (min(ax, bx) - far, max(ax, bx) + far)); u, v = xs[None, j0:j1] - ax, ys[i0:i1, None] - ay; t = np.clip((u * x + v * y) / n, 0, 1); s = np.s_[i0:i1, j0:j1]; d[s] = np.minimum(d[s], np.hypot(u - t * x, v - t * y))
    return d
def within(p, q):
    """Which places a closed row of points goes around."""
    xs, ys = p; q = np.asarray(q); q = np.concatenate([q, q[:1]]); c = np.zeros((len(ys), len(xs)), bool)
    for (ax, ay), (bx, by) in zip(q[:-1], q[1:]):
        if ay == by: continue
        k = (ys >= min(ay, by)) & (ys < max(ay, by)); at = ax + (ys[k] - ay) * (bx - ax) / (by - ay); c[k] ^= xs[None] < at[:, None]
    return c
def exact(p, d): return near(p, edges(d, *p)) * np.where(d < 0, -1, 1)
def field(xs, ys, soft=6.5, join=6.5):
    """How far every place is from the edge of the letters; less than 0 inside. `soft`: how round the corners that stick out are, `join`: those that go in."""
    whole = np.full((len(ys), len(xs)), 34., np.float32)
    for c, x in places()[0]:
        shapes, w = LETTERS[c](x); j = slice(*np.searchsorted(xs, (x - 36, x + w + 36))); p = xs[j], ys; d = None
        for q, way in shapes: e = near(p, [q]) * np.where(within(p, q), -1, 1); d = np.maximum(d, -e) if way < 0 else e if d is None else np.minimum(d, e)
        d = exact(p, d - join) + join; d = exact(p, d + soft) - soft; whole[:, j] = np.minimum(whole[:, j], exact(p, d))
    return whole

# MARK: From the field to a path
def edges(d, xs, ys):
    """The edge as closed rows of points."""
    H_, W = d.shape; inside = d < 0; pts, link = {}, {}
    def cross(a, b):
        (i, j), (k, l) = a, b; t = d[i, j] / (d[i, j] - d[k, l]); return (xs[j] + (xs[l] - xs[j]) * t, ys[i] + (ys[k] - ys[i]) * t)
    busy = np.argwhere((inside[:-1, :-1] != inside[1:, 1:]) | (inside[:-1, 1:] != inside[1:, :-1]) | (inside[:-1, :-1] != inside[:-1, 1:]))
    for i, j in busy:
        c = [(i, j), (i, j + 1), (i + 1, j + 1), (i + 1, j)]; out = []
        for a, b in zip(c, c[1:] + c[:1]):
            if inside[a] != inside[b]: key = (min(a, b), max(a, b)); pts.setdefault(key, cross(*key)); out.append((key, bool(inside[a])))
        for (k1, in1), (k2, in2) in zip(out[::2], out[1::2]):
            if in1: link[k1] = k2
            else: link[k2] = k1
    rows = []
    while link:
        k = next(iter(link)); row = []
        while k in link: row.append(pts[k]); k = link.pop(k)
        if len(row) > 12: rows.append(np.array(row))
    return rows
def fit(q, t0, t1, tol, out):
    """Curves through a row of points (Schneider's way)."""
    L = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(q, axis=0).T))]); u = L / L[-1]; end = np.hypot(*(q[-1] - q[0]))
    for _ in range(6):
        b0, b1, b2, b3 = (1 - u) ** 3, 3 * u * (1 - u) ** 2, 3 * u * u * (1 - u), u ** 3; A = np.stack([np.outer(b1, t0), np.outer(b2, t1)], 1); rest = q - np.outer(b0 + b1, q[0]) - np.outer(b2 + b3, q[-1]); C = np.einsum("ikc,ilc->kl", A, A); X_ = np.einsum("ikc,ic->k", A, rest); det = np.linalg.det(C); a = np.linalg.solve(C, X_) if abs(det) > 1e-9 else np.array([L[-1] / 3] * 2)
        if (a < L[-1] * 1e-3).any(): a = np.array([L[-1] / 3] * 2)
        P = np.stack([q[0], q[0] + t0 * a[0], q[-1] + t1 * a[1], q[-1]]); c = np.stack([b0, b1, b2, b3], 1) @ P; e = np.hypot(*(c - q).T)
        if e.max() < tol: out.append(P); return
        d1 = 3 * ((1 - u) ** 2)[:, None] * (P[1] - P[0]) + 6 * (u * (1 - u))[:, None] * (P[2] - P[1]) + 3 * (u ** 2)[:, None] * (P[3] - P[2]); u = np.clip(u - ((c - q) * d1).sum(1) / np.maximum((d1 * d1).sum(1), 1e-9), 0, 1)
    if len(q) < 8: out.append(P); return
    k = int(np.clip(e.argmax(), 3, len(q) - 4)); t = q[min(k + 3, len(q) - 1)] - q[max(k - 3, 0)]; t /= np.hypot(*t); fit(q[:k + 1], t0, -t, tol, out); fit(q[k:], t, t1, tol, out)
def way(d, xs, ys, tol=.16):
    """The edge as an SVG path."""
    n = lambda v: f"{v:.1f}".rstrip("0").rstrip(".").replace("-0", "-0") if abs(v) > .04 else "0"; text = ""
    for row in edges(d, xs, ys):
        # Cut where a straight part meets a round one, so that straight lines stay straight.
        m = len(row); step = 6; a = np.roll(row, -step, 0) - row; b = row - np.roll(row, step, 0); bend = np.abs(np.arctan2(a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0], (a * b).sum(1))); straight = bend < .004; cuts = [i for i in range(m) if straight[i] != straight[i - 1]]
        cuts = [c for i, c in enumerate(cuts) if (c - cuts[i - 1]) % m > 8] or [0, m // 2]; row = np.roll(row, -cuts[0], 0); cuts = [c - cuts[0] for c in cuts] + [m]; row = np.concatenate([row, row[:1]]); tan = lambda i: (lambda v: v / np.hypot(*v))(row[(i + 3) % m] - row[(i - 3) % m]); text += f"M{n(row[0][0])} {n(row[0][1])}"
        for s, e in zip(cuts[:-1], cuts[1:]):
            q = row[s:e + 1]; line = q[-1] - q[0]; far = np.abs((q - q[0]) @ np.array([-line[1], line[0]]) / max(np.hypot(*line), 1e-6)).max()
            if far < .06: text += f"L{n(q[-1][0])} {n(q[-1][1])}"; continue
            out = []; fit(q, tan(s), -tan(e), tol, out)
            for P in out: text += "C" + " ".join(f"{n(x)} {n(y)}" for x, y in P[1:])
        text += "Z"
    return text.replace(" -", "-")
if __name__ == "__main__":
    at, wide = places(); xs, ys = np.arange(-12, wide + 12, .5) + .013, np.arange(-TALL - 12, 60, .5) + .017; d = way(field(xs, ys), xs, ys); dot = next(x for c, x in at if c == "i") + S / 2
    json.dump({"d": d, "dot": dot, "wide": wide, "high": CAP, "x": X, "low": 46.}, open(here + "/../letters.json", "w")); print(len(d), "letters in the path,", round(wide, 1), "wide")
