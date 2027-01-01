# The end of the page: Friday's name in thick glass on the dark desk. Nothing lights it but the star, which is drawn by the page. One picture for each place the star can be at.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit, letters; from kit import *
import openvdb as vdb
K = .01; AT, WIDE = letters.places(); MID = (WIDE / 2, -letters.X / 2); DOT = next(x for c, x in AT if c == "i") + letters.S / 2
on = lambda x, y, z=0.: Vector(((x - MID[0]) * K, -(y - MID[1]) * K, z))                       # a place in the word, in the room
HIGH, EDGE, FINE = g("high", 20.), g("edge", 11.5), g("fine", .55); TILT = g("tilt", .50); BOX = (3.5, 3.5, 2.35, 1.75)
LOOK = Vector((0, 0, .1)); EYE = LOOK + Vector((0, -math.sin(TILT), math.cos(TILT))) * 15.
def calm(a, s):
    """Takes the sharp folds out of the field, so that the glass has none."""
    r = int(s * 3) + 1; k = np.exp(-.5 * (np.arange(-r, r + 1) / s) ** 2); k /= k.sum(); h, w = a.shape; a = np.pad(a, r, "edge"); a = sum(v * a[i:i + h] for i, v in enumerate(k)); return sum(v * a[:, i:i + w] for i, v in enumerate(k))
def word(mat):
    """The letters as one body: flat on top, with a wide round edge."""
    xs, ys, zs = np.arange(-14, WIDE + 14, FINE), np.arange(-letters.TALL - 14, 61, FINE), np.arange(-HIGH - 4, HIGH + 4 + FINE, FINE); d = calm(letters.field(xs, ys, g("soft", 9.), g("join", 9.)), g("calm", 2.4) / FINE); u = np.maximum(d + EDGE, 0)[..., None]; w = np.abs(zs)[None, None] - (HIGH - EDGE); f = np.minimum(np.maximum(d[..., None] + EDGE, w), 0) + np.hypot(u, np.maximum(w, 0)) - EDGE
    f = np.clip(f, -3 * FINE, 3 * FINE).transpose(1, 0, 2).astype(np.float32); grid = vdb.FloatGrid(3 * FINE); grid.copyFromArray(np.ascontiguousarray(f)); p, q = grid.convertToQuads(); p = p * FINE; x, y, z = xs[0] + p[:, 0], ys[0] + p[:, 1], zs[0] + p[:, 2]
    pos = np.stack([(x - MID[0]) * K, -(y - MID[1]) * K, (z + HIGH) * K + .002], 1); me = bpy.data.meshes.new("word"); me.vertices.add(len(pos)); me.vertices.foreach_set("co", pos.astype(np.float32).ravel()); me.loops.add(q.size); me.loops.foreach_set("vertex_index", q.astype(np.int32).ravel()); me.polygons.add(len(q)); me.polygons.foreach_set("loop_start", np.arange(0, q.size, 4, dtype=np.int32)); me.polygons.foreach_set("use_smooth", np.ones(len(q), bool)); me.update(calc_edges=True); me.validate(); me.materials.append(mat.m); o = bpy.data.objects.new("word", me); kit.coll.objects.link(o)
    import bmesh; b = bmesh.new(); b.from_mesh(me); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(me); b.free(); print("WORD", len(pos), "points"); return o
def frost():
    """Frosted glass under a clear coat: it takes the light of the star in, and still shines."""
    return Mat("frost").set(Base_Color=(.90, .95, 1., 1), Roughness=g("rough", .46), IOR=1.45, Transmission_Weight=1., Coat_Weight=1., Coat_Roughness=.02)
def build():
    fresh(); kit.box("desk", (44, 17.6, .5), (0, 1.2, -.25), walnut(), .035); w = word(frost()); surround("interior.exr", g("room", .03))
    kit.lamp("AREA", "strip", (-1., 6.5, 3.0), (0, 0, 0), g("strip", 80.), (.50, .68, 1.), size=10., size_y=.4, shape="RECTANGLE")
    kit.lamp("AREA", "moon", (7.5, -2.5, 3.4), (1.4, 0, 0), g("moon", 46.), (.42, .60, 1.), size=.8, size_y=5., shape="RECTANGLE", spread=math.radians(70)); return w
def path(x):
    """Where the star flies: at the height of the dot, and around the top of the F and the d."""
    hill = lambda a, b: 1 / (1 + math.exp(-(x - a) / 7)) * 1 / (1 + math.exp((x - b) / 7)); return -149. - 36 * hill(-60, 112) - 36 * hill(AT[3][1] + 52, AT[3][1] + 118)
def star(x):
    """The star, as a small ball of light over the word."""
    y, up = path(x), g("up", .36); old = bpy.data.objects.get("star"); r = g("ball", .12)
    if old: old.location = on(x, y, up); return old
    l = bpy.data.lights.new("star", "POINT"); l.energy = g("star", 220.); l.color = (.72, .87, 1.); l.shadow_soft_size = r; o = bpy.data.objects.new("star", l); o.location = on(x, y, up); kit.coll.objects.link(o); return o
if __name__ == "__main__":
    build(); out, dots, n, q = arg["out"], g("dots", 110.), g("samples", 96), g("noise", .05); eye = window(EYE, LOOK, BOX, 0, LOOK); STEP, FIRST, MANY = 36., 5, 16; stops = [DOT + STEP * (k - FIRST) for k in range(MANY)]
    flat = lambda x, y, z=0.: seen(eye, [on(x, y, z)], BOX)[0]
    if "json" in arg: json.dump({"box": BOX, "star": [flat(x, path(x), g("up", .36)) for x in stops], "home": FIRST, "word": [flat(0, -letters.CAP), flat(WIDE, 46.)]}, open(out + "/name.json", "w"))
    todo = range(-1, MANY) if arg.get("do", "all") == "all" else [int(v) for v in arg["do"].split(",")]
    for k in todo:
        o = star(stops[max(k, 0)]); o.hide_render = k < 0; ready(dots, BOX, n, q, g("ev", .1)); kit.scene.cycles.max_bounces = 14; kit.scene.cycles.transmission_bounces = 12; shoot(f"{out}/name-{'dark' if k < 0 else f'{k:02d}'}.png")
