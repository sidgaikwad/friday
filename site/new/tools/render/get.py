# Get Friday: the same desk, from straight in front, with nothing on it but the MacBook. The page lays a live screen over its screen.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit, desk; from kit import *
BOX = (5.4, 5.4, 3.5, 2.5); LOOK = P(0, 1.28, -1.3); RISE = g("rise", .135); EYE = LOOK + P(0, math.sin(RISE), math.cos(RISE)) * 15.5
def build():
    made = desk.build(); gone = ("phone", "stand", "papers", "mug", "coffee", "bow", "pen", "clip", "ring")
    for o in list(bpy.data.objects):
        if o.type in ("MESH", "CURVE") and o.name.startswith(gone) and not o.name.startswith("mac"): bpy.data.objects.remove(o)
    lamps = {o.name: o for o in bpy.data.objects if o.type == "LIGHT"}
    for n, k in (("moon", g("moon", .0)), ("warm", g("warm", .16)), ("sky", g("sky", .09)), ("rim", 1.3), ("left", 2.2), ("edge", .7)):
        if n in lamps: lamps[n].data.energy *= k
    # It is night: a soft blue light from behind the Mac on the wall, and all else comes from its screen.
    kit.lamp("AREA", "halo", P(0, .35, -2.5), P(0, 1.9, -3.4), g("halo", 40.), (.36, .58, 1.), size=3.4, size_y=.3, shape="RECTANGLE"); return made
if __name__ == "__main__":
    made = build(); out, dots, n, q = arg["out"], g("dots", 100.), g("samples", 48), g("noise", .06); eye = window(EYE, LOOK, BOX, g("hole", .10), P(0, 1.1, -.75))
    json.dump({"box": BOX, "mac": seen(eye, [made["mac.17"].matrix_world @ p for p in quad("mac.17")], BOX)}, open(out + "/get.json", "w")); todo = arg.get("do", "full,light").split(",")
    if "full" in todo: ready(dots, BOX, n, q, g("ev", .2)); shoot(out + "/get.png")
    # The room once more, and then with more light behind the Mac: for the moment when Friday opens.
    if "light" in todo:
        halo = bpy.data.objects["halo"].data
        for name, k in (("dim", 1.), ("lit", 3.4)): halo.energy = g("halo", 40.) * k; ready(80., BOX, 96, .04, g("ev", .2)); shoot(f"{out}/get-{name}.png")
