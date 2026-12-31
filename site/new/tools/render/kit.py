# What the desk, the kitchen and the flying iPhone share: materials, lamps, simple shapes, the camera and the renderer. For Blender 5.3, without a window.
import bpy, json, math, os, sys, time
import numpy as np
from mathutils import Matrix, Vector, Quaternion, Euler
from bpy_extras.object_utils import world_to_camera_view
here = os.path.dirname(os.path.abspath(__file__)); arg = dict(a.split("=", 1) for a in sys.argv[sys.argv.index("--") + 1:]) if "--" in sys.argv else {}
g = lambda k, d: type(d)(arg.get(k, d))
R = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1))); mm = .011; pack = np.load(here + "/shapes.npz"); meta = json.loads(str(pack["meta"])); parts = {p["name"]: p for p in meta["parts"]}
m4 = lambda e: Matrix([[e[c * 4 + r] for c in range(4)] for r in range(4)])
P = lambda x, y, z: Vector((x, -z, y))                      # a place in the page's room (y is up), in Blender's axes (z is up)
def fresh():
    global scene, coll
    bpy.ops.wm.read_factory_settings(use_empty=True); scene = bpy.context.scene; coll = scene.collection; return scene

# MARK: Materials
class Mat:
    def __init__(s, name):
        s.m = bpy.data.materials.new(name); s.m.use_nodes = True; s.t = s.m.node_tree; s.n = s.t.nodes; s.b = next(n for n in s.n if n.type == "BSDF_PRINCIPLED"); s.o = next(n for n in s.n if n.type == "OUTPUT_MATERIAL")
    def add(s, kind, ins={}, **props):
        n = s.n.new(kind)
        for k, v in props.items(): setattr(n, k, v)
        for k, v in ins.items(): s.put(n.inputs[k], v)
        return n
    def put(s, socket, v):
        if isinstance(v, bpy.types.NodeSocket): s.t.links.new(v, socket)
        else: socket.default_value = v
    def set(s, **k):
        for a, v in k.items(): s.put(s.b.inputs[a.replace("_", " ")], v)
        return s
    def math(s, op, a, b=0., c=0.):
        n = s.add("ShaderNodeMath", {}, operation=op); s.put(n.inputs[0], a); s.put(n.inputs[1], b); s.put(n.inputs[2], c); return n.outputs[0]
    def ramp(s, f, stops, ease="LINEAR"):
        n = s.add("ShaderNodeValToRGB", {"Fac": f}); r = n.color_ramp; r.interpolation = ease
        while len(r.elements) < len(stops): r.elements.new(.5)
        for e, (p, c) in zip(r.elements, stops): e.position = p; e.color = (*(c if isinstance(c, tuple) else (c, c, c)), 1)
        return n.outputs[0]
    def noise(s, vec, scale, detail=4., rough=.55, distort=0.):
        return s.add("ShaderNodeTexNoise", {"Vector": vec, "Scale": scale, "Detail": detail, "Roughness": rough, "Distortion": distort}).outputs["Fac"]
    def at(s, scale=(1, 1, 1), turn=(0, 0, 0)):
        c = s.add("ShaderNodeTexCoord"); return s.add("ShaderNodeMapping", {"Vector": c.outputs["Object"], "Scale": scale, "Rotation": turn}).outputs[0]
    def bump(s, h, strength, dist, under=None):
        n = s.add("ShaderNodeBump", {"Height": h, "Strength": strength, "Distance": dist});
        if under is not None: s.put(n.inputs["Normal"], under)
        return n.outputs[0]
    def mix(s, f, a, b, blend="MIX"):
        n = s.add("ShaderNodeMix", {}, data_type="RGBA", blend_type=blend); s.put(n.inputs[0], f)
        for k, v in ((6, a), (7, b)): s.put(n.inputs[k], (*v, 1) if isinstance(v, tuple) and len(v) == 3 else v)
        return n.outputs[2]

def metal(name, color, rough, grain=.5, smudge=.06):
    m = Mat(name); p = m.at(); fine = m.noise(p, 900., 2.); wide_ = m.noise(p, 2.6, 5., .62)
    r = m.math("ADD", rough - smudge / 2, m.math("MULTIPLY", m.ramp(wide_, [(.36, 0.), (.68, 1.)]), smudge)); r = m.math("ADD", r, m.math("MULTIPLY", m.math("SUBTRACT", fine, .5), .10))
    return m.set(Base_Color=(*color, 1), Metallic=1., Roughness=r, Normal=m.bump(fine, .10 * grain, .0012))
def glass(name, color=(.003, .003, .004), rough=.035, face=None, bright=1.):
    m = Mat(name); p = m.at(); smear = m.ramp(m.noise(m.at((1, 1, 1), (0, 0, .5)), 1.7, 6., .66, .6), [(.42, 0.), (.72, 1.)])
    m.set(Base_Color=(*color, 1), Roughness=m.math("ADD", rough, m.math("MULTIPLY", smear, .05)), IOR=1.52)
    if face: i = bpy.data.images.load(face); t = m.add("ShaderNodeTexImage", {}, image=i, extension="EXTEND"); m.set(Emission_Color=t.outputs["Color"], Emission_Strength=bright)
    return m
def plastic(name, color, rough, grain=.5, scale=700.):
    m = Mat(name); p = m.at(); f = m.noise(p, scale, 2.); worn = m.ramp(m.noise(p, 1.9, 4.), [(.35, 0.), (.7, 1.)])
    return m.set(Base_Color=(*color, 1), Roughness=m.math("ADD", rough - .05, m.math("MULTIPLY", worn, .10)), Normal=m.bump(f, .16 * grain, .0016))

def wood(name, wide, tones, rings=4.6, rough=.30, pores=.72, turn=0., gloss=1., fine=1.):
    m = Mat(name); c = m.add("ShaderNodeMapping", {"Vector": m.add("ShaderNodeTexCoord").outputs["Object"], "Rotation": (0, 0, turn), "Scale": (fine, fine, 1)}).outputs[0]; split = m.add("ShaderNodeSeparateXYZ", {"Vector": c}); x, y = split.outputs[0], split.outputs[1]
    # Boards run from left to right, each cut from another tree.
    at = m.math("DIVIDE", m.math("ADD", y, .37), wide); own = m.add("ShaderNodeTexWhiteNoise", {"W": m.math("FLOOR", at)}, noise_dimensions="1D"); luck = own.outputs["Value"], m.add("ShaderNodeSeparateXYZ", {"Vector": own.outputs["Color"]}).outputs[1]
    px = m.math("ADD", x, m.math("MULTIPLY", luck[0], 37.)); py = m.math("ADD", y, m.math("MULTIPLY", luck[1], 11.))
    vec = lambda sx, sy, z=0.: m.add("ShaderNodeCombineXYZ", {"X": m.math("MULTIPLY", px, sx), "Y": m.math("MULTIPLY", py, sy), "Z": z}).outputs[0]
    # The rings of the tree, cut along it: long arches that wander.
    bend = m.noise(vec(.060, .42), 1., 2., .45); drift = m.noise(vec(.32, 3.4), 1., 5., .6); ring = m.math("ADD", m.math("MULTIPLY", py, 1.3), m.math("ADD", m.math("MULTIPLY", bend, 3.4), m.math("MULTIPLY", drift, .26)))
    late = m.ramp(m.math("FRACT", m.math("MULTIPLY", ring, rings)), [(0., .0), (.55, .30), (.86, 1.), (1., .0)], "EASE")
    streak = m.noise(vec(.34, 17.), 1., 7., .66); hair = m.noise(vec(2.2, 130.), 1., 3., .6); cloud = m.noise(vec(.16, 1.3), 1., 4., .55)
    tone = m.math("ADD", m.math("MULTIPLY", late, .24), m.math("ADD", m.math("MULTIPLY", streak, .54), m.math("MULTIPLY", cloud, .42))); tone = m.math("ADD", tone, m.math("MULTIPLY", m.math("SUBTRACT", luck[0], .5), .22))
    color = m.ramp(tone, list(zip((.34, .52, .68, .90), tones)))
    # Pores: short dark lines, deeper than the rest.
    pore = m.math("MULTIPLY", m.ramp(m.noise(vec(5.5, 210.), 1., 2., .5), [(.58, 0.), (.68, 1.)]), m.ramp(m.noise(vec(1.1, 9.), 1., 2.), [(.36, .15), (.60, 1.)])); deep = tuple(v * .16 for v in tones[3])
    color = m.mix(m.math("MULTIPLY", pore, pores), color, deep); color = m.mix(m.math("MULTIPLY", m.math("SUBTRACT", hair, .5), .6), color, tuple(min(1, v * 1.2) for v in tones[0]))
    gap = m.ramp(m.math("ABSOLUTE", m.math("SUBTRACT", m.math("FRACT", at), .5)), [(.4955, 0.), (.4985, 1.)]); color = m.mix(gap, color, tuple(v * .08 for v in tones[3]))
    dull = m.noise(m.at(), 1.3, 6., .65); r = m.math("ADD", rough, m.math("ADD", m.math("MULTIPLY", dull, .16 * gloss), m.math("ADD", m.math("MULTIPLY", pore, .30), m.math("MULTIPLY", streak, .10))))
    height = m.math("SUBTRACT", m.math("MULTIPLY", hair, .24), m.math("ADD", m.math("MULTIPLY", pore, .85), m.math("MULTIPLY", gap, 2.4))); return m.set(Base_Color=color, Roughness=r, IOR=1.46, Normal=m.bump(height, .5, .010))
walnut = lambda: wood("walnut", 1.62, ((.285, .162, .092), (.186, .098, .053), (.108, .054, .030), (.048, .023, .014)))
def glaze(name, low, high, raw=(.26, .19, .13), foot=(.10, .125), dots=.66, rough=.16):
    m = Mat(name); p = m.at(); spots = m.ramp(m.noise(p, 42., 2.), [(dots, 0.), (dots + .06, 1.)]); body = m.noise(p, 3., 5., .6); z = m.add("ShaderNodeSeparateXYZ", {"Vector": p}).outputs[2]; bare = m.ramp(m.math("ADD", z, m.math("MULTIPLY", body, .05)), [(foot[0], 1.), (foot[1], 0.)])
    c = m.mix(bare, m.mix(spots, m.ramp(body, [(.3, low), (.7, high)]), tuple(v * .3 for v in low)), raw); return m.set(Base_Color=c, Roughness=m.math("ADD", rough, m.math("MULTIPLY", bare, .6)), IOR=1.5, Normal=m.bump(body, .16, .02))
def plaster():
    m = Mat("plaster"); p = m.at(); a = m.noise(p, 1.1, 6., .6); b = m.noise(p, 16., 5., .62, .4); c = m.noise(p, 95., 3., .6)
    h = m.math("ADD", m.math("MULTIPLY", a, .9), m.math("ADD", m.math("MULTIPLY", b, .22), m.math("MULTIPLY", c, .05)))
    return m.set(Base_Color=m.ramp(a, [(.3, (.235, .24, .25)), (.7, (.31, .315, .325))]), Roughness=.92, Normal=m.bump(h, .5, .05))
def leather(color):
    m = Mat("leather"); p = m.at(); v = m.add("ShaderNodeTexVoronoi", {"Vector": p, "Scale": 95.}, feature="DISTANCE_TO_EDGE").outputs["Distance"]; n = m.noise(p, 7., 5., .6); h = m.math("ADD", m.ramp(v, [(0., 0.), (.16, 1.)]), m.math("MULTIPLY", n, .8))
    return m.set(Base_Color=m.ramp(n, [(.3, tuple(x * .72 for x in color)), (.7, color)]), Roughness=m.math("ADD", .42, m.math("MULTIPLY", n, .22)), Normal=m.bump(h, .34, .006))

def none():
    m = bpy.data.materials.get("none"); return m or Mat("none").m

# MARK: Shapes
def solid(name, mat, uv=None):
    o = parts[name]; pos = pack[name + "/p"].astype(np.float32) / 65535 * np.array(o["size"], np.float32) + np.array(o["lo"], np.float32); nor = pack[name + "/n"].astype(np.float32); nor /= np.maximum(np.linalg.norm(nor, axis=1, keepdims=True), 1e-6)
    me = bpy.data.meshes.new(name); me.from_pydata(pos.tolist(), [], np.arange(len(pos)).reshape(-1, 3).tolist()); u = pack[name + "/u"].astype(np.float32) if name + "/u" in pack and name != "phone.2" else ((pos - pos.min(0)) / np.maximum(np.ptp(pos, 0), 1e-9))[:, :2]
    me.uv_layers.new(name="UV").data.foreach_set("uv", np.ascontiguousarray(u, np.float32).ravel()); me.polygons.foreach_set("use_smooth", [True] * len(me.polygons)); me.normals_split_custom_set(nor.tolist()); me.materials.append(mat.m)
    ob = bpy.data.objects.new(name, me); ob.matrix_world = R @ m4(o["at"]); coll.objects.link(ob); return ob
def quad(name):
    """The corners of a screen in its own axes, from the upper left with the clock."""
    lo, size = Vector(parts[name]["lo"]), Vector(parts[name]["size"]); return [lo + Vector((size.x * a, size.y * b, 0)) for a, b in ((0, 1), (1, 1), (1, 0), (0, 0))]
def box(name, size, at, mat, soft=.0, turn=(0, 0, 0)):
    me = bpy.data.meshes.new(name); x, y, z = (s / 2 for s in size); v = [(a, b, c) for a in (-x, x) for b in (-y, y) for c in (-z, z)]; me.from_pydata(v, [], [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]); me.materials.append(mat.m if mat else none()); ob = bpy.data.objects.new(name, me); ob.location = at; ob.rotation_euler = turn; coll.objects.link(ob)
    if soft: b = ob.modifiers.new("b", "BEVEL"); b.width = soft; b.segments = 4; me.polygons.foreach_set("use_smooth", [True] * 6)
    return ob
def lathe(name, line, mat, at, n=96, scale=1.):
    v = [(r * math.cos(2 * math.pi * i / n) * scale, r * math.sin(2 * math.pi * i / n) * scale, y * scale) for r, y in line for i in range(n)]; k = len(line); f = [(a * n + i, a * n + (i + 1) % n, (a + 1) * n + (i + 1) % n, (a + 1) * n + i) for a in range(k - 1) for i in range(n)]
    me = bpy.data.meshes.new(name); me.from_pydata(v, [], f); me.polygons.foreach_set("use_smooth", [True] * len(f)); me.materials.append(mat.m); ob = bpy.data.objects.new(name, me); ob.location = at; coll.objects.link(ob); return ob
def handle(mat, at, turn, bend, thick):
    c = bpy.data.curves.new("bow", "CURVE"); c.dimensions = "3D"; c.bevel_depth = thick; c.bevel_resolution = 8; s = c.splines.new("BEZIER"); s.bezier_points.add(len(bend) - 1)
    for b, (co, l, r) in zip(s.bezier_points, bend): b.co, b.handle_left, b.handle_right = co, l, r
    c.materials.append(mat.m); o = bpy.data.objects.new("bow", c); o.location = at; o.rotation_euler = (0, 0, turn); coll.objects.link(o); return o
def shadow_only(o):
    for k in ("camera", "diffuse", "glossy", "transmission", "volume_scatter"): setattr(o, "visible_" + k, False)
    return o
def blinds(hold, W, H, ox, oy, bar, across, down):
    def one(size, at): me = box("blind", size, (0, 0, 0), None); me.parent = hold; me.location = at; shadow_only(me)
    for s in (-1, 1): one((60, 60, .05), (ox + s * (W / 2 + 30), oy, 0)); one((W, 60, .05), (ox, oy + s * (H / 2 + 30), 0))
    for i in range(1, across): one((bar, H, .05), (ox - W / 2 + W * i / across, oy, 0))
    for i in range(1, down): one((W, bar, .05), (ox, oy - H / 2 + H * i / down, 0))
def twigs(hold, ox, oy, W, H, n=3, seed=5):
    import random; luck = random.Random(seed)
    def leaf(at, long, turn):
        me = bpy.data.meshes.new("leaf"); v, f = [], []
        for i in range(13): t = i / 12; w = .19 * math.sin(math.pi * t ** .8) * long; v += [(-w, t * long, 0), (w, t * long, 0)]
        for i in range(12): f.append((2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2))
        me.from_pydata(v, [], f); me.materials.append(none()); o = bpy.data.objects.new("leaf", me); o.parent = hold; o.location = at; o.rotation_euler = (0, 0, turn); coll.objects.link(o); shadow_only(o)
    for b in range(n):
        x, y, a = ox - W / 2 - .5 + b * .55, oy + H / 2 - 5.0 - b * .5, -.62 + b * .30
        for i in range(16): t = i / 15; leaf((x + math.sin(a) * -t * 3.2, y + math.cos(a) * t * 3.2, -2.5), .62 - .28 * t, a + (1 if i % 2 else -1) * (1.0 - .35 * t) + luck.uniform(-.16, .16))
def lamp(kind, name, at, to, energy, color, **k):
    l = bpy.data.lights.new(name, kind); l.energy = energy; l.color = color
    for a, v in k.items(): setattr(l, a, v)
    ob = bpy.data.objects.new(name, l); ob.location = at; ob.rotation_euler = (Vector(to) - Vector(at)).to_track_quat("-Z", "Y").to_euler(); coll.objects.link(ob); return ob
def surround(name="interior.exr", much=.05, tint=(.55, .70, 1.)):
    world = bpy.data.worlds.new("w"); scene.world = world; world.use_nodes = True; t = world.node_tree; bg = next(n for n in t.nodes if n.type == "BACKGROUND"); e = t.nodes.new("ShaderNodeTexEnvironment"); e.image = bpy.data.images.load(os.path.join(bpy.utils.resource_path("LOCAL"), "datafiles/studiolights/world", name))
    mix = t.nodes.new("ShaderNodeMix"); mix.data_type = "RGBA"; mix.blend_type = "MULTIPLY"; mix.inputs[0].default_value = 1.; t.links.new(e.outputs[0], mix.inputs[6]); mix.inputs[7].default_value = (*tint, 1); t.links.new(mix.outputs[2], bg.inputs[0]); bg.inputs[1].default_value = much

# MARK: Camera and renderer
def window(place, to, box_, hole, sharp):
    """Looks from `place` to `to`. `box_`: how far the picture goes to the left, right, up and down of that point, in units of the room."""
    left, right, up, down = box_; wide, high = left + right, up + down; far = (to - place).length; c = bpy.data.cameras.new("eye"); eye = bpy.data.objects.new("eye", c); eye.matrix_world = Matrix.Translation(place) @ (to - place).to_track_quat("-Z", "Y").to_matrix().to_4x4(); coll.objects.link(eye); scene.camera = eye
    scene.render.resolution_x, scene.render.resolution_y = round(wide * 100), round(high * 100)
    c.sensor_fit = "HORIZONTAL"; c.angle_x = 2 * math.atan(wide / 2 / far); c.shift_x = (right - left) / 2 / wide; c.shift_y = (up - down) / 2 / wide; c.clip_end = 400; c.dof.use_dof = hole > 0
    if hole: c.dof.focus_distance = -(eye.matrix_world.inverted() @ sharp).z; c.dof.aperture_fstop = c.lens / 1000 / hole; c.dof.aperture_blades = 9
    return eye
def seen(eye, points, box_):
    """Where points of the room are in the picture: units to the right of and below the point it looks at."""
    bpy.context.view_layer.update(); left, right, up, down = box_; out = []
    for p in points: s = world_to_camera_view(scene, eye, p); out.append([round(s.x * (left + right) - left, 5), round((1 - s.y) * (up + down) - up, 5)])
    return out
def ready(dots, box_, samples, noise, ev=0., clear=False, part=None, plain=False):
    left, right, up, down = box_; r = scene.render; r.resolution_x, r.resolution_y, r.resolution_percentage = round((left + right) * dots), round((up + down) * dots), 100; r.engine = "CYCLES"; c = scene.cycles; c.device = "GPU"; c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = noise; c.use_denoising = True; c.denoiser = "OPENIMAGEDENOISE"; c.denoising_input_passes = "RGB_ALBEDO_NORMAL"; c.max_bounces = 8; c.sample_clamp_indirect = 6
    p = bpy.context.preferences.addons["cycles"].preferences; p.compute_device_type = "METAL"; p.get_devices()
    for d in p.devices: d.use = d.type == "METAL"
    v = scene.view_settings; v.view_transform = "Standard" if plain else "AgX"; v.look = "None" if plain else "AgX - Medium High Contrast"; v.exposure = ev; r.film_transparent = clear; r.image_settings.file_format = "PNG"; r.image_settings.color_mode = "RGBA" if clear else "RGB"; r.image_settings.color_depth = "8" if clear else "16"
    if part: a, b, t, d = part; r.use_border = r.use_crop_to_border = True; r.border_min_x, r.border_max_x = (a + left) / (left + right), (b + left) / (left + right); r.border_max_y, r.border_min_y = 1 - (t + up) / (up + down), 1 - (d + up) / (up + down)
def shoot(path):
    t = time.time(); scene.render.filepath = path; bpy.ops.render.render(write_still=True); print("SHOT", os.path.basename(path), round(time.time() - t, 1), "s", flush=True)
