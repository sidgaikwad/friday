# The kitchen counter at eye level, for the task that needs nothing but the iPhone: it leans on the bowl of clementines, next to a cold can.
import sys, os, random; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit, kitchen; from kit import *
SLIM = arg.get("shape") == "tall"                          # on an upright page the can stands half behind the iPhone
BOX = (1.75, 1.45, 2.0, 2.2) if SLIM else (4.3, 2.7, 1.95, 1.55); EV = .45; TILT = .20; TALL = 150 * mm; LOOK = P(0, TALL / 2 * math.cos(TILT), 0); RISE = .15; EYE = LOOK + P(math.sin(-.05) * math.cos(RISE), math.sin(RISE), math.cos(.05) * math.cos(RISE)) * 10.5
STANDS = R @ (Matrix.Translation((0, TALL / 2 * math.cos(TILT) + .012, 0)) @ Euler((-TILT, -.10, 0), "XYZ").to_matrix().to_4x4()); EMPTY = (-1.3, 1.45, -1.25, 2.2) if SLIM else (-1.3, 2.7, -1.25, 1.55); TAG = "-tall" if SLIM else ""
def printed(label="can", low=8, tall=148):
    """The sheet of the can: colour on aluminium, so that the metal shines through."""
    m = Mat(label); p = m.at(); s = m.add("ShaderNodeSeparateXYZ", {"Vector": p}); a = m.math("ARCTAN2", s.outputs[0], m.math("MULTIPLY", s.outputs[1], -1.)); u = m.math("ADD", m.math("DIVIDE", a, 2 * math.pi), .5); v = m.math("DIVIDE", m.math("SUBTRACT", s.outputs[2], low * mm), tall * mm)
    t = m.add("ShaderNodeTexImage", {"Vector": m.add("ShaderNodeCombineXYZ", {"X": u, "Y": v}).outputs[0]}, image=bpy.data.images.load(f"{here}/{label}.webp"), extension="EXTEND"); on = m.math("MULTIPLY", m.math("GREATER_THAN", v, .0), m.math("LESS_THAN", v, 1.)); fine = m.noise(p, 700., 2.); mist = m.noise(p, 5.5, 5., .62)
    return m.set(Base_Color=m.mix(on, (.80, .81, .83), t.outputs["Color"]), Metallic=m.math("SUBTRACT", 1., m.math("MULTIPLY", on, .66)), Roughness=m.math("ADD", .20, m.math("MULTIPLY", mist, .22)), Coat_Weight=.35, Coat_Roughness=.12, Normal=m.bump(fine, .05, .001))
def drops(at, seed=11, n=620, wide=33., tall=146.):
    """Cold drops: many small ones, a few that are about to run. None of them touch."""
    luck = random.Random(seed); ico = bpy.data.meshes.new("i"); import bmesh; b = bmesh.new(); bmesh.ops.create_icosphere(b, subdivisions=3, radius=1); b.to_mesh(ico); b.free(); V = np.array([v.co for v in ico.vertices], np.float32); F = np.array([p.vertices for p in ico.polygons], np.int32); vs, fs, done, k = [], [], [], 0
    for _ in range(n * 5):
        if k >= n: break
        a, z = luck.uniform(-1.9, 1.9), luck.uniform(13, tall); r = min(2.9, .34 + luck.expovariate(1.9)); r *= .7 if z > 120 else 1.
        if any(abs(z - q[1]) < (r + q[2]) * 1.15 and abs(a - q[0]) * wide < (r + q[2]) * 1.1 for q in done): continue
        done.append((a, z, r)); long = 1. + (luck.uniform(.15, .7) if r > 1.5 else 0.); flat = luck.uniform(.42, .60); e = Vector((math.sin(a), -math.cos(a), 0)); t = Vector((math.cos(a), math.sin(a), 0)); q = V * r; pos = np.outer(q[:, 0], t) + np.outer(q[:, 2] * long * np.where(q[:, 2] > 0, 1.12, .92), (0, 0, 1)) + np.outer(q[:, 1] * flat, e); pos += np.array(e) * (wide + .02) + np.array((0, 0, z)); vs.append(pos * mm); fs.append(F + len(V) * k); k += 1
    me = bpy.data.meshes.new("drops"); me.from_pydata(np.concatenate(vs).tolist(), [], np.concatenate(fs).tolist()); me.polygons.foreach_set("use_smooth", [True] * len(me.polygons)); w = Mat("water").set(Base_Color=(1, 1, 1, 1), Roughness=.0, IOR=1.33, Transmission_Weight=1.); me.materials.append(w.m); o = bpy.data.objects.new("drops", me); o.location = at; kit.coll.objects.link(o); return o
# The slim can of 350 ml, as it is sold in India, and the wide one of 500 ml: the outline from the bottom to the lid, in millimetres.
SLEEK = [(0, 9), (13, 8.4), (20, 3.2), (21.6, .5), (22.8, 0), (24, .7), (25.2, 2.8), (27, 6), (28.2, 9.4), (28.7, 13), (28.7, 60), (28.7, 100), (28.7, 141), (28.4, 143.4), (27.6, 146), (26.7, 148.4), (26.1, 150.2), (25.9, 151.6), (26.3, 152.8), (27, 153.6), (27.2, 154.5), (26.7, 155.3), (26, 155.4), (25.4, 154.8), (24.9, 152.6), (24.3, 149.6), (23.6, 148.8), (22.8, 149.4), (22.2, 150.5), (14, 150.8), (0, 150.9)]
def can(at, turn=0., label="can", wet=True, sleek=False):
    side = SLEEK if sleek else [(0, 9), (14, 8.4), (21.5, 3.2), (23.4, .5), (24.6, 0), (25.8, .7), (27.4, 3.2), (30.4, 7.2), (32.3, 11.2), (33, 15.5), (33, 60), (33, 100), (33, 146), (32.6, 149.4), (31.2, 153.2), (29.2, 157.2), (27.6, 160.2), (26.6, 162.6), (26.3, 164.4), (26.7, 165.6), (27.4, 166.4), (27.6, 167.3), (27.1, 168.1), (26.4, 168.2), (25.8, 167.6), (25.3, 165.4), (24.7, 162.4), (24, 161.6), (23.2, 162.2), (22.6, 163.3), (14, 163.6), (0, 163.7)]; tin = metal("tin", (.78, .79, .81), .24, .3)
    o = kit.lathe("can", [(r * mm, z * mm) for r, z in side], printed(label, *((5, 145.2) if sleek else ())), at, 192); o.rotation_euler = (0, 0, turn); me = o.data; me.materials.append(tin.m); n = 192
    for i, p in enumerate(me.polygons): p.material_index = 1 if i // n >= 16 else 0
    ring = bpy.data.curves.new("tab", "CURVE"); ring.dimensions = "3D"; ring.bevel_depth = 1.0 * mm; ring.bevel_resolution = 4; s = ring.splines.new("NURBS"); s.points.add(15); s.use_cyclic_u = True
    for i, q in enumerate(s.points): a = i * math.pi / 8; q.co = (7.6 * math.cos(a) * mm, (5. + 11.5 * math.sin(a)) * mm, (152.6 if sleek else 165.4) * mm, 1)
    ring.materials.append(tin.m); r = bpy.data.objects.new("tab", ring); r.location = at; r.rotation_euler = (0, 0, turn + .7); kit.coll.objects.link(r)
    if wet: drops(at, *((11, 330, 28.7, 140.) if sleek else ())).rotation_euler = (0, 0, turn)
    return o
def build():
    fresh(); solid, box, lathe, lamp = kit.solid, kit.box, kit.lathe, kit.lamp
    oak = wood("oak", 2.6, ((.350, .222, .130), (.250, .150, .084), (.166, .094, .050), (.082, .044, .023)), 5.2, .20, .62, 0., fine=1.9); box("table", (34, 11., .4), P(0, -.2, 1.6), oak, .05); box("wall", (60, .2, 30), P(0, 8, -9.5), plaster())
    red, panes = metal("burgundy", (.115, .010, .022), .38, .4), glass("pane"); made = {}
    for n, o in parts.items():
        if n.startswith("phone") and n != "phone.2" and int(n.split(".")[1]) < 9: made[n] = solid(n, panes if n == "phone.1" else plastic("dark", (.010, .010, .011), .62) if n == "phone.3" else red)
    made["phone.2"] = solid("phone.2", glass("pface", rough=.04, face=here + "/screen-phone.png", bright=1.5)); body = m4(parts["phone.0"]["at"])
    for n, o in made.items(): o.matrix_world = STANDS @ body.inverted() @ m4(parts[n]["at"])
    clay = glaze("bowl", (.42, .40, .36), (.52, .50, .455), (.30, .21, .14), (.02, .05), .60, .20); bx, bz = g("bx", .70 if SLIM else .34), g("bz", -1.17); lathe("bowl", [(0, .02), (.34, .02), (.37, 0), (.40, .02), (.46, .07), (.66, .20), (.80, .37), (.865, .52), (.868, .545), (.855, .560), (.838, .555), (.828, .53), (.76, .38), (.62, .23), (.42, .115), (.2, .085), (0, .08)], clay, P(bx, 0, bz), 160)
    skin, stem, leaf, bark = kitchen.peel(), kitchen.greens("calyx", (.060, .085, .022)), kitchen.greens("green", (.050, .120, .030)), plastic("bark", (.13, .085, .045), .7)
    for (x, y, z), s, t in (((-.36, .47, .05), .335, (.35, .20, .4)), ((.36, .46, .10), .325, (-.30, -.25, 2.)), ((.02, .45, -.38), .325, (.42, -.10, 1.1)), ((.10, .93, -.06), .315, (-.12, .22, 3.)), ((.60, .72, -.24), .30, (.4, .1, 1.))): kitchen.fruit(P(bx + x, y, bz + z), s, t, skin, stem)
    kitchen.fruit(P(1.62, .285, -.10), .325, (.55, .25, .3), skin, stem); kitchen.leaves(P(1.30, .02, .62), .28, leaf, bark, 1.15, 8, .44, 3, .06); can(P(g("cx", -.70 if SLIM else -1.06), 0, g("cz", -.62 if SLIM else .22)), g("ct", .02), "monster", sleek=True)
    # A warm lamp hangs at the left, the moon comes through the window at the right, and two strips of light draw the edges of the can.
    lamp("AREA", "lamp", P(-3.4, 5.2, 3.6), P(-.4, .5, 0), g("lamp", 10.), (1., .76, .52), size=1.2, shape="DISK"); lamp("AREA", "strip", P(-4.6, 1.8, -1.5), P(-1.3, .9, 0), g("strip", 110.), (1., .66, .40), size=.5, size_y=3.4, shape="RECTANGLE", spread=math.radians(46)); lamp("AREA", "cool", P(3.8, 2.4, -2.6), P(-.6, .9, 0), g("cool", 140.), (.48, .66, 1.), size=.7, size_y=3.6, shape="RECTANGLE", spread=math.radians(60)); lamp("AREA", "front", P(-3.6, 3.0, 7.5), P(-1., .9, 0), g("front", 25.), (1., .90, .80), size=1.6, size_y=3.2, shape="RECTANGLE", spread=math.radians(34)); surround("interior.exr", .05, (.80, .86, 1.))
    aim, src = P(1.6, 2.4, -9.3), P(-7., 8.4, 4.); far = (aim - src).normalized(); lamp("SUN", "moon", src, aim, g("moon", 2.6), (.46, .64, 1.), angle=math.radians(1.7)); hold = bpy.data.objects.new("window", None); hold.matrix_world = Matrix.LocRotScale(aim - far * 9., far.to_track_quat("-Z", "Y"), None); kit.coll.objects.link(hold); kit.blinds(hold, 5.6, 6.6, .1, .1, .16, 3, 3); kit.twigs(hold, .1, .4, 5.6, 6.6)
    # Only the moon comes through the window. The lamps of the room must not stop at its frame.
    real = bpy.data.collections.new("real"); [real.objects.link(o) for o in kit.scene.objects if o.type in ("MESH", "CURVE") and o.visible_camera]
    for o in kit.scene.objects:
        if o.type == "LIGHT" and o.name != "moon": o.light_linking.blocker_collection = real
    return made
if __name__ == "__main__":
    made = build(); out, dots, n, q = arg["out"], g("dots", 200.), g("samples", 48), g("noise", .06); mid = Vector((0, 0, LOOK.z)); eye = window(EYE, LOOK, BOX, g("hole", .13), P(0, .9, .1)); todo = arg.get("do", "full").split(",")
    json.dump({"box": BOX, "empty": EMPTY, "phone": seen(eye, [made["phone.2"].matrix_world @ p for p in quad("phone.2")], BOX)}, open(f"{out}/solo{TAG}.json", "w"))
    if "full" in todo: ready(dots, BOX, n, q, g("ev", EV)); shoot(f"{out}/solo{TAG}-full.png")
    if "empty" in todo:
        for o in made.values(): o.hide_render = True
        ready(dots, BOX, n, q, g("ev", EV), part=EMPTY); shoot(f"{out}/solo{TAG}-empty.png")
