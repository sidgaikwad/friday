# The iPhone on its way from the stand to the kitchen table, alone on nothing, once for every moment. The first half has the light of the desk, the second that of the kitchen.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit, desk, kitchen; from kit import *
N, HALF = g("n", 26), 1.02; BOX = (HALF, HALF, HALF, HALF); clamp = lambda x: min(1., max(0., x)); part = lambda x, a, b: clamp((x - a) / (b - a)); smooth = lambda x: x * x * (3 - 2 * x); slow = lambda x: x ** 3 * (x * (x * 6 - 15) + 10); lerp = lambda a, b, t: a + (b - a) * t
def pose(eye, body):
    """How the iPhone is turned for somebody at `eye` who looks straight at it, and how far away it is."""
    way = body.translation - eye; look = way.to_track_quat("-Z", "Y"); return look, look.inverted() @ body.to_quaternion(), way.length
home = R @ m4(parts["phone.0"]["at"]); a, b = pose(desk.EYE, home), pose(kitchen.EYE, kitchen.FLAT); out, all_ = arg["out"], []
def moment(i):
    """The same numbers as in src/stage.js."""
    t = i / (N - 1); up = smooth(part(t, 0, .22)) * (1 - slow(part(t, .55, 1))); go = slow(part(t, .06, .97)); arc = math.sin(math.pi * go); more = Euler((-.20 * up - .12 * arc, -.42 * arc, .10 * up - .16 * arc), "XYZ").to_quaternion(); q, r = a[1].copy(), b[1].copy()
    if q.dot(r) < 0: r.negate()
    return t, more @ q.slerp(r, go), lerp(a[2], b[2], go)
only = [int(x) for x in arg["only"].split(",")] if "only" in arg else range(N)
for room, mod, look, body in (("desk", desk, a[0], home), ("kitchen", kitchen, b[0], kitchen.FLAT)):
    mine = [i for i in range(N) if (i / (N - 1) < .5) == (room == "desk")]
    if not set(mine) & set(only): continue
    made = mod.build(); phone = {n: o for n, o in made.items() if n.startswith("phone")}; first = m4(parts["phone.0"]["at"])
    bpy.data.materials["pface"].node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 0.   # only what the glass mirrors: the page puts its own screen below it
    for o in kit.scene.objects:
        if o.type in ("MESH", "CURVE", "FONT") and o.name not in phone and o.visible_camera: o.visible_camera = False
    for i in mine:
        t, turn, far = moment(i); high = .9 * smooth(clamp((t if room == "desk" else 1 - t) * 3)); mid = body.translation + Vector((0, 0, high)); world = Matrix.Translation(mid) @ (look @ turn).to_matrix().to_4x4()
        for n, o in phone.items(): o.matrix_world = world @ first.inverted() @ m4(parts[n]["at"])
        eye = window(mid - look @ Vector((0, 0, -far)), mid, BOX, 0, None); all_.append((i, seen(eye, [phone["phone.2"].matrix_world @ p for p in quad("phone.2")], BOX)))
        if i in only: ready(g("dots", 200.), BOX, g("samples", 32), g("noise", .08), .5 if room == "desk" else kitchen.EV, clear=True); shoot(f"{out}/flight-{i:02d}.png")
if len(all_) == N: json.dump({"half": HALF, "corners": [c for _, c in sorted(all_)]}, open(out + "/flight.json", "w"))
