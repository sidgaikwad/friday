# The kitchen table from above, by lamplight: the iPhone lies between a cup of coffee, clementines and a passport.
import sys, os, random; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit; from kit import *
BOX = (2.5, 2.3, 1.75, 1.75); EV = .25; LOOK = P(0, .06, 0); RISE = 1.20; EYE = LOOK + P(-math.sin(.05) * math.cos(RISE), math.sin(RISE), math.cos(.05) * math.cos(RISE)) * 6.9
FLAT = R @ (Matrix.Translation((0, (8.75 / 2 + .4) * mm, 0)) @ Euler((-math.pi / 2, 0, .055), "XYZ").to_matrix().to_4x4())
def peel():
    m = Mat("peel"); p = m.at(); v = m.add("ShaderNodeTexVoronoi", {"Vector": p, "Scale": 34.}).outputs["Distance"]; n = m.noise(p, 3.2, 4., .6); h = m.math("ADD", m.ramp(v, [(.0, 0.), (.34, 1.)]), m.math("MULTIPLY", n, 1.6))
    return m.set(Base_Color=m.ramp(n, [(.3, (.80, .205, .012)), (.7, (.86, .285, .020))]), Roughness=m.math("ADD", .30, m.math("MULTIPLY", n, .16)), IOR=1.45, Subsurface_Weight=.22, Subsurface_Radius=(.10, .035, .008), Subsurface_Scale=.5, Normal=m.bump(h, .42, .012))
def greens(name, color):
    m = Mat(name); p = m.at(); n = m.noise(p, 9., 4., .6); return m.set(Base_Color=m.ramp(n, [(.3, tuple(c * .65 for c in color)), (.7, color)]), Roughness=.42, IOR=1.45, Subsurface_Weight=.12, Subsurface_Radius=(.03, .05, .01), Normal=m.bump(m.noise(p, 26., 3.), .2, .01))
def linen():
    m = Mat("linen"); c = m.add("ShaderNodeTexCoord").outputs["UV"]; s = m.add("ShaderNodeSeparateXYZ", {"Vector": c}); u, v = m.math("MULTIPLY", s.outputs[0], 340.), m.math("MULTIPLY", s.outputs[1], 300.); wave = lambda t: m.math("ADD", .5, m.math("MULTIPLY", .5, m.math("SINE", m.math("MULTIPLY", t, 6.2832)))); vec = lambda a, b: m.add("ShaderNodeCombineXYZ", {"X": m.math("MULTIPLY", s.outputs[0], a), "Y": m.math("MULTIPLY", s.outputs[1], b)}).outputs[0]
    slub = m.math("ADD", m.noise(vec(5., 240.), 1., 3.), m.noise(vec(260., 5.), 1., 3.)); weave = m.math("MULTIPLY", wave(u), wave(v)); return m.set(Base_Color=m.mix(m.math("MULTIPLY", weave, .5), m.ramp(m.math("MULTIPLY", slub, .5), [(.36, (.40, .40, .385)), (.62, (.60, .595, .565))]), (.70, .69, .66)), Roughness=.94, Sheen_Weight=.25, Normal=m.bump(m.math("ADD", weave, slub), .42, .006))
def crema():
    m = Mat("crema"); p = m.at(); r = m.add("ShaderNodeVectorMath", {0: p}, operation="LENGTH").outputs["Value"]; n = m.noise(p, 3.4, 3., .5, .5); v = m.add("ShaderNodeTexVoronoi", {"Vector": p, "Scale": 48.}).outputs["Distance"]; foam = m.math("ADD", m.math("MULTIPLY", n, .34), m.math("MULTIPLY", m.math("POWER", m.math("DIVIDE", r, .4), 5.), .40)); foam = m.math("ADD", foam, m.math("MULTIPLY", m.math("SUBTRACT", m.noise(p, 42., 3.), .5), .12))
    return m.set(Base_Color=m.ramp(foam, [(.08, (.300, .140, .046)), (.24, (.235, .098, .028)), (.44, (.115, .040, .010)), (.60, (.045, .014, .004))]), Roughness=.22, IOR=1.34, Coat_Weight=.4, Coat_Roughness=.08, Normal=m.bump(v, .05, .003))
def cloth(at, turn, wide, deep, seed):
    """A napkin that falls onto the table: Blender lets it drop, so the folds are real."""
    luck = random.Random(seed); n, k = 150, 130; me = bpy.data.meshes.new("napkin"); v = []; a, b = luck.uniform(0, 6), luck.uniform(0, 6)
    for j in range(k + 1):
        for i in range(n + 1): x, y = i / n - .5, j / k - .5; v.append((x * wide * .965, y * deep * .965, .16 + .055 * math.sin(x * 17 + y * 6 + a) + .035 * math.sin(y * 21 - x * 9 + b)))
    f = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(k) for i in range(n)]; me.from_pydata(v, [], f); uv = me.uv_layers.new(name="UV"); idx = np.empty(len(me.loops), np.int32); me.loops.foreach_get("vertex_index", idx); co = np.array(v, np.float32)[idx]; uv.data.foreach_set("uv", np.c_[co[:, 0] / wide + .5, co[:, 1] / deep + .5].astype(np.float32).ravel()); me.polygons.foreach_set("use_smooth", [True] * len(f)); me.materials.append(linen().m)
    o = bpy.data.objects.new("napkin", me); o.location = at; o.rotation_euler = (0, 0, turn); kit.coll.objects.link(o); floor = kit.box("floor", (12, 12, .4), (0, 0, -.2), None); floor.modifiers.new("c", "COLLISION"); floor.collision.thickness_outer = .012
    c = o.modifiers.new("cloth", "CLOTH"); q = c.settings; q.quality = 6; q.mass = .25; q.tension_stiffness = q.compression_stiffness = 22; q.shear_stiffness = 8; q.bending_stiffness = .35; q.air_damping = 2.; c.collision_settings.distance_min = .008; c.collision_settings.use_self_collision = False; c.point_cache.frame_end = 46
    for t in range(1, 47): kit.scene.frame_set(t)
    done = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); o.modifiers.clear(); o.data = done; bpy.data.objects.remove(floor); t = o.modifiers.new("t", "SOLIDIFY"); t.thickness = .012; t.offset = 1; o.modifiers.new("s", "SUBSURF").render_levels = 1; return o
def fruit(at, size, turn, skin, stem, leaf=None):
    n, k = 96, 64; v, f = [], []
    for j in range(k + 1):
        for i in range(n): a, b = 2 * math.pi * i / n, math.pi * j / k; r = 1 + .012 * math.cos(a * 9) * math.sin(b) ** 3 + .02 * math.sin(a * 2 + 1); z = math.cos(b) * .86; dip = .10 * math.exp(-(math.sin(b) / .20) ** 2) * (1 if z > 0 else .55); v.append((math.sin(b) * math.cos(a) * r, math.sin(b) * math.sin(a) * r, z - math.copysign(dip, z)))
    for j in range(k):
        for i in range(n): f.append((j * n + i, (j + 1) * n + i, (j + 1) * n + (i + 1) % n, j * n + (i + 1) % n))
    me = bpy.data.meshes.new("fruit"); me.from_pydata(v, [], f); me.polygons.foreach_set("use_smooth", [True] * len(f)); me.materials.append(skin.m); o = bpy.data.objects.new("fruit", me); o.location = at; o.scale = (size,) * 3; o.rotation_euler = turn; kit.coll.objects.link(o)
    star = bpy.data.meshes.new("calyx"); p = [(0, 0, .80)]; [p.append(((.13 if i % 2 else .055) * math.cos(i * math.pi / 5), (.13 if i % 2 else .055) * math.sin(i * math.pi / 5), .775 + (.02 if i % 2 else .0))) for i in range(10)]; star.from_pydata(p, [], [(0, i + 1, (i + 1) % 10 + 1) for i in range(10)]); star.materials.append(stem.m); c = bpy.data.objects.new("calyx", star); c.parent = o; kit.coll.objects.link(c); t = c.modifiers.new("t", "SOLIDIFY"); t.thickness = .03; return o
def leaves(at, turn, mat, bark, long, n, size, seed, lift=.05):
    """A twig: a thin bent stem and leaves at both sides."""
    luck = random.Random(seed); root = bpy.data.objects.new("twig", None); root.location = at; root.rotation_euler = (0, 0, turn); kit.coll.objects.link(root); c = bpy.data.curves.new("stem", "CURVE"); c.dimensions = "3D"; c.bevel_depth = .013; s = c.splines.new("NURBS"); s.points.add(5); way = lambda t: Vector((t * long, .16 * math.sin(t * 2.6), lift + .05 * math.sin(t * 3.1)))
    for i, q in enumerate(s.points): q.co = (*way(i / 5), 1); q.radius = 1.2 - .7 * i / 5
    s.use_endpoint_u = True; c.materials.append(bark.m); o = bpy.data.objects.new("stem", c); o.parent = root; kit.coll.objects.link(o)
    for i in range(n):
        t = .12 + .88 * i / (n - 1); side = 1 if i % 2 else -1; L, W = size * (1.1 - .45 * t) * luck.uniform(.85, 1.1), size * .20 * luck.uniform(.85, 1.15); v, f = [], []
        for a in range(15):
            u = a / 14; w = W * math.sin(math.pi * min(1, u * .97 + .02) ** .82)
            for b in range(7): e = b / 3 - 1; v.append((u * L, e * w, .09 * L * math.sin(u * 2.4) - .30 * u * u * L * .35 + .20 * abs(e) ** 1.5 * w + (.012 if abs(e) < .1 else 0) * -1))
        for a in range(14):
            for b in range(6): f.append((a * 7 + b, a * 7 + b + 1, a * 7 + b + 8, a * 7 + b + 7))
        me = bpy.data.meshes.new("leaf"); me.from_pydata(v, [], f); me.polygons.foreach_set("use_smooth", [True] * len(f)); me.materials.append(mat.m); o = bpy.data.objects.new("leaf", me); o.parent = root; o.location = way(t); o.rotation_euler = (luck.uniform(-.35, .35), luck.uniform(-.22, .05), side * (.95 - .5 * t) + luck.uniform(-.15, .15)); kit.coll.objects.link(o); o.modifiers.new("s", "SUBSURF").render_levels = 1
def passport(at, turn):
    skin = leather((.012, .024, .070)); gold = metal("gold", (.72, .47, .18), .34, .6); root = bpy.data.objects.new("pass", None); root.location = at; root.rotation_euler = (0, 0, turn); kit.coll.objects.link(root)
    def slab(name, w, h, z, thick, r, mat):
        c = bpy.data.curves.new(name, "CURVE"); c.dimensions = "2D"; c.fill_mode = "BOTH"; c.extrude = thick / 2 - .004; c.bevel_depth = .004; c.bevel_resolution = 3; s = c.splines.new("POLY"); pts = [(sx * (w / 2 - r) + r * math.cos(a0 + i * math.pi / 16), sy * (h / 2 - r) + r * math.sin(a0 + i * math.pi / 16)) for sx, sy, a0 in ((1, 1, 0), (-1, 1, math.pi / 2), (-1, -1, math.pi), (1, -1, 1.5 * math.pi)) for i in range(9)]; s.points.add(len(pts) - 1); s.use_cyclic_u = True
        for q, (x, y) in zip(s.points, pts): q.co = (x, y, 0, 1)
        c.materials.append(mat.m); o = bpy.data.objects.new(name, c); o.location = (0, 0, z); o.parent = root; kit.coll.objects.link(o)
    slab("cover", .965, 1.365, .008, .014, .055, skin); slab("pages", .945, 1.34, .030, .032, .05, plastic("pages", (.62, .58, .50), .9)); slab("cover2", .965, 1.365, .053, .014, .055, skin)
    def text(words, y, size):
        c = bpy.data.curves.new("t", "FONT"); c.body = words; c.size = size; c.align_x = "CENTER"; c.extrude = .0012; c.space_character = 1.12; f = "/System/Library/Fonts/Supplemental/Georgia Bold.ttf"
        if os.path.exists(f): c.font = bpy.data.fonts.load(f)
        c.materials.append(gold.m); o = bpy.data.objects.new("t", c); o.location = (0, y, .0606); o.parent = root; kit.coll.objects.link(o)
    text("PASSPORT", -.50, .118); star = bpy.data.meshes.new("star"); v = [(0, 0, 0)]
    for i in range(96): a = 2 * math.pi * i / 96; c_, s_ = abs(math.cos(a)), abs(math.sin(a)); r = .21 / (c_ ** .52 + s_ ** .52) ** (1 / .52); v.append((r * math.cos(a), r * math.sin(a), 0))
    star.from_pydata(v, [], [(0, i + 1, (i + 1) % 96 + 1) for i in range(96)]); star.materials.append(gold.m); o = bpy.data.objects.new("star", star); o.location = (0, .13, .0612); o.parent = root; kit.coll.objects.link(o)
    lathe_ring = bpy.data.curves.new("round", "CURVE"); lathe_ring.dimensions = "3D"; lathe_ring.bevel_depth = .0035; s = lathe_ring.splines.new("NURBS"); s.points.add(63); s.use_cyclic_u = True
    for i, q in enumerate(s.points): q.co = (.27 * math.cos(i * math.pi / 32), .27 * math.sin(i * math.pi / 32), 0, 1)
    lathe_ring.materials.append(gold.m); o = bpy.data.objects.new("round", lathe_ring); o.location = (0, .13, .0605); o.parent = root; kit.coll.objects.link(o)
def build():
    fresh(); solid, box, lathe, lamp = kit.solid, kit.box, kit.lathe, kit.lamp; cloth(P(-1.62, 0, -1.18), .32, 2.5, 2.1, 4)
    oak = wood("oak", 2.6, ((.350, .222, .130), (.250, .150, .084), (.166, .094, .050), (.082, .044, .023)), 5.2, .32, .62, math.radians(90) + .06, fine=1.9); top = box("table", (16, 16, .4), (0, 0, -.2), oak, .03)
    red, panes = metal("burgundy", (.115, .010, .022), .38, .4), glass("pane"); made = {}
    for n, o in parts.items():
        if n.startswith("phone") and n != "phone.2" and int(n.split(".")[1]) < 9: made[n] = solid(n, panes if n == "phone.1" else plastic("dark", (.010, .010, .011), .62) if n == "phone.3" else red)
    made["phone.2"] = solid("phone.2", glass("pface", rough=.04, face=here + "/screen-phone.png", bright=1.5)); base = (R @ m4(parts["phone.2"]["at"])).copy(); body = m4(parts["phone.0"]["at"])
    for n, o in made.items(): o.matrix_world = FLAT @ body.inverted() @ m4(parts[n]["at"])
    # A bowl of clementines on the napkin.
    clay = glaze("bowl", (.42, .40, .36), (.52, .50, .455), (.30, .21, .14), (.02, .05), .60, .20); at = P(-1.50, .035, -1.12); lathe("bowl", [(0, .02), (.34, .02), (.37, 0), (.40, .02), (.46, .07), (.66, .20), (.80, .37), (.865, .52), (.868, .545), (.855, .560), (.838, .555), (.828, .53), (.76, .38), (.62, .23), (.42, .115), (.2, .085), (0, .08)], clay, at, 160)
    skin, stem, leaf, bark = peel(), greens("calyx", (.060, .085, .022)), greens("green", (.050, .120, .030)), plastic("bark", (.13, .085, .045), .7)
    for (x, y, z), s, t in (((-1.78, .43, -1.20), .330, (.35, .20, .4)), ((-1.22, .42, -1.28), .318, (-.30, -.25, 2.)), ((-1.46, .44, -.80), .325, (.42, -.10, 1.1)), ((-1.52, .74, -1.16), .305, (-.12, .22, 3.))): fruit(P(x, y, z), s, t, skin, stem)
    fruit(P(-.93, .285, .02), .325, (.55, .25, .3), skin, stem); leaves(P(-1.95, .02, 1.18), .55, leaf, bark, 1.25, 9, .50, 3, .06)
    # Coffee, its saucer and a spoon.
    white = glaze("cup", (.60, .58, .54), (.70, .68, .635), (.34, .25, .17), (.0, .02), .70, .14); at = P(1.30, 0, -1.02); lathe("saucer", [(0, .035), (.34, .035), (.37, .0), (.41, .02), (.62, .055), (.755, .115), (.775, .135), (.765, .150), (.745, .145), (.60, .090), (.40, .070), (.33, .060), (0, .060)], white, at, 160); lathe("cup", [(0, .075), (.21, .075), (.235, .062), (.255, .085), (.33, .17), (.395, .32), (.428, .50), (.440, .640), (.438, .662), (.425, .668), (.412, .655), (.400, .52), (.365, .34), (.30, .20), (.2, .14), (0, .13)], white, at, 160); lathe("crema", [(0, .555), (.30, .555), (.385, .558), (.4035, .566)], crema(), at, 128); kit.handle(white, at, -.62, [((.41, 0, .54), (.34, 0, .55), (.53, 0, .56)), ((.665, 0, .40), (.67, 0, .50), (.66, 0, .30)), ((.375, 0, .24), (.50, 0, .20), (.30, 0, .26))], .042)
    steel = metal("spoon", (.72, .73, .75), .16, .15, .10); c = bpy.data.curves.new("stem", "CURVE"); c.dimensions = "3D"; c.bevel_depth = .017; c.bevel_resolution = 6; s = c.splines.new("NURBS"); s.points.add(4)
    for q, (x, y, z, r) in zip(s.points, ((-.02, 0, .172, .8), (.25, 0, .185, .9), (.55, 0, .200, 1.2), (.85, 0, .205, 1.7), (1.02, 0, .200, 1.9))): q.co = (x, y, z, 1); q.radius = r
    s.use_endpoint_u = True; c.materials.append(steel.m); spoon = bpy.data.objects.new("spoon", c); spoon.location = at + Vector((-.36, -.47, .0)); spoon.rotation_euler = (0, 0, .10); kit.coll.objects.link(spoon); sp = lathe("scoop", [(0, .0), (.05, .004), (.09, .02), (.115, .045), (.118, .05), (.112, .05), (.088, .028), (.05, .012), (0, .008)], steel, (0, 0, 0), 64); sp.parent = spoon; sp.location = (-.17, 0, .125); sp.scale = (1.55, 1, 1); sp.rotation_euler = (0, .06, 0)
    passport(P(1.42, 0, .92), -.16)
    # A lamp hangs above the table, and the moon comes in low from the other side.
    lamp("AREA", "lamp", P(-2.3, 5.6, -2.7), P(.1, 0, .1), g("lamp", 170.), (1., .74, .48), size=.85, shape="DISK"); lamp("AREA", "bounce", P(5, 4.5, 4.5), P(0, 0, 0), g("bounce", 44.), (.50, .66, 1.), size=3.5, size_y=3.5, shape="RECTANGLE"); surround("interior.exr", .045, (.80, .86, 1.))
    aim, src = P(.9, 0, .5), P(9.5, 7.2, 6.2); far = (aim - src).normalized(); lamp("SUN", "moon", src, aim, g("moon", 1.5), (.46, .64, 1.), angle=math.radians(1.7)); hold = bpy.data.objects.new("window", None); hold.matrix_world = Matrix.LocRotScale(aim - far * 7.5, far.to_track_quat("-Z", "Y"), None); kit.coll.objects.link(hold); kit.blinds(hold, 3.0, 4.2, .1, .1, .12, 2, 3); kit.twigs(hold, .1, .4, 3.0, 4.2, 2, 9); return made
def only_screen(made):
    for o in list(bpy.data.objects):
        if o.type == "LIGHT": o.hide_render = True
    kit.scene.world.node_tree.nodes["Background"].inputs[1].default_value = 0.; b = bpy.data.materials["pface"].node_tree; b.links.remove(next(l for l in b.links if l.to_socket.name == "Emission Color")); b.nodes["Principled BSDF"].inputs["Emission Color"].default_value = (1, 1, 1, 1)
if __name__ == "__main__":
    made = build(); out, dots, n, q = arg["out"], g("dots", 200.), g("samples", 48), g("noise", .06); eye = window(EYE, LOOK, BOX, g("hole", .10), P(0, .10, 0)); todo = arg.get("do", "full").split(","); ev = g("ev", EV)
    json.dump({"box": BOX, "phone": seen(eye, [made["phone.2"].matrix_world @ p for p in quad("phone.2")], BOX)}, open(out + "/kitchen.json", "w"))
    if "full" in todo: ready(dots, BOX, n, q, ev); shoot(out + "/kitchen-full.png")
    if "empty" in todo:
        for o in made.values(): o.hide_render = True
        ready(dots, BOX, n, q, ev, part=(-.85, 1.05, -1.25, 1.35)); shoot(out + "/kitchen-empty.png")
