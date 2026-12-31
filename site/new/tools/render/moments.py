# Three moments of the trip, close up, in the same two rooms: the week on the Mac, the plan on the iPhone in the kitchen, and the question before the message goes out.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit; from kit import *
def face(name, picture, bright):
    """Another picture on a screen that is already there."""
    m = bpy.data.materials[name].node_tree; i = next(n for n in m.nodes if n.type == "TEX_IMAGE"); i.image = bpy.data.images.load(here + "/" + picture); m.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = bright
def light(name, much): bpy.data.objects[name].data.energy *= much
def spin(e, up, turn, far): return P(math.sin(turn) * math.cos(up) * far, math.sin(up) * far, math.cos(turn) * math.cos(up) * far) + e
def week():
    import desk; made = desk.build(); face("face", "screen-week.png", g("bright", 1.7))
    for k, o in made.items(): o.hide_render = k.startswith(("phone", "stand"))
    for n in ("edge", "warm", "sky", "rim", "moon"): bpy.data.objects[n].visible_glossy = False
    return made["mac.17"], P(g("x", .62), g("y", 1.36), -1.15), g("up", .13), g("turn", .56), g("far", 7.), g("hole", .10), .35
def plan():
    import kitchen; made = kitchen.build(); face("pface", "screen-plan.png", g("bright", .9))
    for o in list(bpy.data.objects):
        if o.name in ("bowl", "napkin") or o.name in ("fruit", "fruit.001", "fruit.002", "fruit.003"): o.location += P(g("bx", -.42), 0, g("bz", -.62))
        if o.name == "fruit.004" or (o.parent and o.parent.name in ("fruit.004", "twig")): o.hide_render = True
    return made["phone.2"], P(g("x", .05), .10, g("z", .0)), g("up", .80), g("turn", -.30), g("far", 6.), g("hole", .11), .15
def message():
    import desk; made = desk.build(); face("pface", "screen-send.png", g("bright", 2.4)); face("face", "screen-mac.png", g("mac", .8)); light("warm", 1.3)
    m = made["phone.2"].matrix_world @ (sum(quad("phone.2"), Vector()) / 4); return made["phone.2"], Vector((m.x + g("x", 0.), m.y, m.z + g("y", 0.))), g("up", .10), g("turn", -.38), g("far", 6.), g("hole", .16), .4
if __name__ == "__main__":
    out, dots, n, q, name = arg["out"], g("dots", 100.), g("samples", 24), g("noise", .1), arg["do"]; screen, look, up, turn, far, hole, ev = globals()[name](); box = tuple(float(v) for v in arg["box"].split(",")); eye = window(spin(look, up, turn, far), look, box, hole, look)
    json.dump({"box": box, "screen": seen(eye, [screen.matrix_world @ p for p in quad(screen.name)], box)}, open(f"{out}/{name}-{arg.get('shape', 'wide')}.json", "w")); ready(dots, box, n, q, g("ev", ev)); shoot(f"{out}/{name}-{arg.get('shape', 'wide')}.png")
