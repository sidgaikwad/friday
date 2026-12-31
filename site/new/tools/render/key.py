# The Esc key, very close: once up and once pressed down. The page puts the second over the first when somebody presses it.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit; from kit import *
from moments import face, light, spin
def split(o, inside):
    """Takes the triangles whose middle is `inside` out of a shape and gives them back as one of their own."""
    me = o.data; n = len(me.polygons); mid = np.empty(n * 3, np.float32); me.polygons.foreach_get("center", mid); mid = mid.reshape(-1, 3); keep = inside(mid)
    new = o.copy(); new.data = me.copy(); kit.coll.objects.link(new)
    import bmesh
    for ob, drop in ((o, keep), (new, ~keep)):
        b = bmesh.new(); b.from_mesh(ob.data); b.faces.ensure_lookup_table(); bmesh.ops.delete(b, geom=[b.faces[i] for i in np.nonzero(drop)[0]], context="FACES"); b.to_mesh(ob.data); b.free()
    return new
def build():
    import desk; made = desk.build(); face("face", "screen-mac.png", g("bright", .40))
    for k, o in made.items(): o.hide_render = k.startswith(("phone", "stand"))
    for n in ("mug", "coffee", "bow", "pen", "clip", "ring", "papers.0", "papers.1", "papers.2"):
        if n in bpy.data.objects: bpy.data.objects[n].hide_render = True
    light("warm", g("warm", .42)); light("moon", g("moon", .7)); light("left", g("left", .6)); light("edge", g("edge", .6))
    # Letters, sharp enough for this distance (keys.html draws them).
    PART = (.34, .72); m = bpy.data.materials["letters"].node_tree; tex = next(n for n in m.nodes if n.type == "TEX_IMAGE"); tex.image = bpy.data.images.load(here + "/keys-near.png"); tex.extension = "CLIP"; uv = m.nodes.new("ShaderNodeUVMap"); mp = m.nodes.new("ShaderNodeMapping"); mp.vector_type = "POINT"; mp.inputs["Scale"].default_value = (1 / PART[0], 1 / PART[1], 1); mp.inputs["Location"].default_value = (0, 1 - 1 / PART[1], 0); m.links.new(uv.outputs[0], mp.inputs[0]); m.links.new(mp.outputs[0], tex.inputs[0]); next(n for n in m.nodes if n.type == "EMISSION").inputs[1].default_value = g("letters", 1.1)
    keys, words = made["mac.2"], bpy.data.objects["mac.3"]; x1, y0 = -1.204, .767      # the gaps at the right of the Esc key and below it
    inv = keys.matrix_world.inverted(); a, b = inv @ Vector((x1, y0, .13)), inv @ Vector((-9, 9, .13)); lo, hi = np.minimum(a, b), np.maximum(a, b)
    esc = split(keys, lambda c: (c[:, 0] > lo[0]) & (c[:, 0] < hi[0]) & (c[:, 1] > lo[1]) & (c[:, 1] < hi[1])); co = np.array([esc.matrix_world @ v.co for v in esc.data.vertices]); a, b = co.min(0), co.max(0); print("LOOK esc", a, b, len(esc.data.polygons)); return esc, words, (a[0], b[0], a[1], b[1], b[2])
if __name__ == "__main__":
    out, dots, n, q = arg["out"], g("dots", 100.), g("samples", 24), g("noise", .1); box = tuple(float(v) for v in arg["box"].split(",")); esc, words, (x0, x1, y0, y1, top) = build(); mid = Vector(((x0 + x1) / 2, (y0 + y1) / 2, top)); eye = window(spin(mid, g("up", .42), g("turn", -.5), g("far", 5.)), mid, box, g("hole", .10), mid); shape = arg.get("shape", "wide")
    corners = [(x0, y1), (x1, y1), (x1, y0), (x0, y0)]; place = seen(eye, [Vector((*c, top)) for c in corners], box); low = seen(eye, [Vector((*c, top - .011)) for c in corners], box); m = .035; part = (min(p[0] for p in place) - m, max(p[0] for p in place) + m, min(p[1] for p in place) - m, max(p[1] for p in place) + m)
    json.dump({"box": box, "key": place, "part": part, "sink": round(sum(b[1] - a[1] for a, b in zip(place, low)) / 4, 5)}, open(f"{out}/key-{shape}.json", "w"))
    if "up" in arg.get("do", "up,down"): ready(dots, box, n, q, g("ev", .12)); shoot(f"{out}/key-{shape}.png")
    # Only the part around the key is drawn again. Its word goes down with it.
    if "down" in arg.get("do", "up,down"): esc.location.z -= .011; words.location.z -= .011; ready(dots, box, n, q, g("ev", .12), part=part); shoot(f"{out}/key-{shape}-down.png")
