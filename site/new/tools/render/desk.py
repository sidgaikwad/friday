# The desk at night: the MacBook, the iPhone on its stand, a mug and a notebook, by the light of the moon and of the two screens.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit; from kit import *
BOX = (8.6, 7.4, 7.7, 6.3); LOOK = P(0, 1.28, -1.3)          # what the picture shows, around the middle of the Mac's screen
EYE = LOOK + P(0, math.sin(.185), math.cos(.185)) * 16.8
EMPTY = (1.25, 5.3, -2.6, 3.2)                              # the part that is drawn again without the iPhone
AWAY = (-3.7, 5.3, -3.0, 3.6)                               # the part that is drawn again without the Mac, the iPhone and its stand
def build():
    s = fresh(); solid, box, lathe, lamp = kit.solid, kit.box, kit.lathe, kit.lamp
    silver, pads, dark = metal("silver", (.80, .81, .83), .36), metal("pad", (.77, .78, .80), .40, .35), plastic("dark", (.010, .010, .011), .62); red = metal("burgundy", (.115, .010, .022), .38, .4); panes, ink = glass("pane"), glass("lens", (.004, .005, .012), .02)
    look = {"mac.0": silver, "mac.2": plastic("keys", (.0125, .0125, .0135), .46, 1., 520.), "mac.5": metal("ring", (.10, .10, .11), .3), "mac.7": pads, "mac.15": silver, "mac.16": panes, "phone.1": panes, "phone.10": plastic("back", (.10, .012, .022), .4), "phone.23": plastic("flash", (.7, .66, .56), .3), "stand.4": plastic("puck", (.02, .022, .026), .5), "papers.0": leather((.135, .046, .026)), "papers.1": plastic("paper", (.60, .55, .46), .9)}; look["papers.2"] = look["papers.0"]
    skip = {"mac.3", "mac.4", "mac.8", "mac.9", "mac.17", "mac.19", "mac.18", "phone.2", "papers.4", "papers.5"}; made = {}
    for name, o in parts.items():
        if name not in skip: made[name] = solid(name, look.get(name) or (red if o["color"] == "481721" else silver if name.startswith("stand") else ink if o["color"] == "0c1024" else dark))
    # The light of the keys, and the holes of the speakers.
    m = Mat("letters"); t = m.add("ShaderNodeTexImage", {}, image=bpy.data.images.load(here + "/keys.png")); e = m.add("ShaderNodeEmission", {"Color": (.86, .93, 1., 1), "Strength": .55}); clear = m.add("ShaderNodeBsdfTransparent"); mix = m.add("ShaderNodeMixShader", {0: t.outputs["Alpha"]}); m.t.links.new(clear.outputs[0], mix.inputs[1]); m.t.links.new(e.outputs[0], mix.inputs[2]); m.t.links.new(mix.outputs[0], m.o.inputs[0]); solid("mac.3", m).visible_shadow = False
    w, h = 190, 1760; a = np.zeros((h, w), np.float32); yy, xx = np.mgrid[0:h, 0:w]
    for r in range(88):
        for i in range(9): cx, cy = 10 + i * 20 + (r % 2) * 10, 10 + r * 20; k = np.s_[max(0, cy - 8):cy + 9, max(0, cx - 8):cx + 9]; a[k] = np.maximum(a[k], np.clip(6.0 - np.hypot(xx[k] - cx, yy[k] - cy), 0, 1))
    im = bpy.data.images.new("holes", w, h, alpha=True); px = np.zeros((h, w, 4), np.float32); px[..., 3] = a; im.pixels.foreach_set(px.ravel()); m = Mat("holes"); t = m.add("ShaderNodeTexImage", {}, image=im); m.set(Base_Color=(.004, .004, .004, 1), Roughness=.9, Alpha=t.outputs["Alpha"]); solid("mac.8", m); solid("mac.9", m)
    made["mac.17"] = solid("mac.17", glass("face", rough=.05, face=here + "/screen-mac.png", bright=2.2)); made["phone.2"] = solid("phone.2", glass("pface", rough=.04, face=here + "/screen-phone.png", bright=2.))
    box("desk", (44, 17.6, .5), P(0, -.25, 5.85), walnut(), .035); box("wall", (90, .2, 40), P(0, 12, -3.4), plaster())
    # A mug with coffee, and a pen on the notebook.
    pot = glaze("glaze", (.050, .058, .066), (.085, .095, .105)); at = P(-3.35, 0, -.35); lathe("mug", [(0, .012), (.30, .012), (.335, 0), (.36, .012), (.385, .05), (.415, .16), (.43, .4), (.43, .80), (.427, .93), (.420, .952), (.405, .957), (.393, .945), (.388, .90), (.388, .3), (.36, .12), (.25, .075), (0, .07)], pot, at); lathe("coffee", [(0, .74), (.30, .74), (.375, .742), (.3895, .752)], Mat("coffee").set(Base_Color=(.018, .007, .003, 1), Roughness=.06, IOR=1.34), at)
    kit.handle(pot, at, .55, [((-.40, 0, .78), (-.30, 0, .80), (-.55, 0, .79)), ((-.70, 0, .50), (-.71, 0, .66), (-.69, 0, .34)), ((-.39, 0, .22), (-.52, 0, .20), (-.28, 0, .23))], .055)
    steel = metal("steel", (.62, .63, .66), .22, .2); pen = lathe("pen", [(0, -.72), (.012, -.70), (.02, -.66), (.043, -.52), (.046, -.50), (.046, .02), (.049, .025), (.049, .05), (.046, .055), (.046, .60), (.040, .625), (.02, .63), (0, .63)], plastic("lacquer", (.010, .011, .014), .16), P(-2.57, .163, 1.04), 48); pen.rotation_euler = (math.pi / 2, 0, -.95)
    clip = box("clip", (.026, .012, .46), P(0, 0, 0), steel, .004); clip.parent = pen; clip.location = (0, .062, .36); ring = lathe("ring", [(.0465, .0), (.0505, .004), (.0505, .042), (.0465, .046)], steel, (0, 0, .015), 48); ring.parent = pen
    # The moon comes in through a window that only the light sees, with a twig in front of it.
    aim, src = P(1.0, 1.7, -3.3), P(-6.2, 7.0, 7.4); far = (aim - src).normalized(); lamp("SUN", "moon", src, aim, 3., (.50, .68, 1.), angle=math.radians(1.5)); hold = bpy.data.objects.new("window", None); hold.matrix_world = Matrix.LocRotScale(aim - far * 9.5, far.to_track_quat("-Z", "Y"), None); kit.coll.objects.link(hold); kit.blinds(hold, 5.8, 8.2, .45, -.95, .15, 3, 4); kit.twigs(hold, .45, -.95, 5.8, 8.2)
    lamp("AREA", "sky", P(-9, 7, 5), P(0, .5, -1), 260., (.46, .60, 1.), size=6., size_y=6., shape="RECTANGLE"); lamp("AREA", "warm", P(8.4, 3.4, .4), P(1.2, .2, -.6), 260., (1., .56, .26), size=1.1, size_y=1.6, shape="RECTANGLE"); lamp("AREA", "edge", P(2.6, 8.5, -.9), P(.4, .6, -.5), 95., (.62, .76, 1.), size=4., size_y=.8, shape="RECTANGLE", spread=math.radians(46))
    lamp("AREA", "rim", P(6.4, 2.3, -.4), P(2.3, 1.0, .6), 26., (1., .80, .66), size=.5, size_y=3.2, shape="RECTANGLE"); lamp("AREA", "left", P(-6.5, 2.6, -1.6), P(-1.5, .9, -.8), 15., (.55, .72, 1.), size=.5, size_y=3., shape="RECTANGLE"); surround("interior.exr", .05); return made
def only_screen(made):
    """Everything dark but the Mac's screen, in white: where its light falls, the page can show another colour."""
    for o in list(bpy.data.objects):
        if o.type == "LIGHT": o.hide_render = True
    kit.scene.world.node_tree.nodes["Background"].inputs[1].default_value = 0.
    for n, v in (("letters", 0.), ): next(x for x in bpy.data.materials[n].node_tree.nodes if x.type == "EMISSION").inputs[1].default_value = v
    for n in ("pface", ): bpy.data.materials[n].node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 0.
    b = bpy.data.materials["face"].node_tree; b.links.remove(next(l for l in b.links if l.to_socket.name == "Emission Color")); b.nodes["Principled BSDF"].inputs["Emission Color"].default_value = (.32, .32, .32, 1)
if __name__ == "__main__":
    made = build(); out, dots, n, q = arg["out"], g("dots", 100.), g("samples", 48), g("noise", .06); eye = window(EYE, LOOK, BOX, g("hole", .10), P(0, 1.1, -.75)); todo = arg.get("do", "full").split(",")
    json.dump({"box": BOX, "mac": seen(eye, [made["mac.17"].matrix_world @ p for p in quad("mac.17")], BOX), "phone": seen(eye, [made["phone.2"].matrix_world @ p for p in quad("phone.2")], BOX)}, open(out + "/desk.json", "w"))
    if "full" in todo: ready(dots, BOX, n, q, .5); shoot(out + "/desk-full.png")
    if "empty" in todo:
        for k, o in made.items():
            if k.startswith("phone"): o.hide_render = True
        ready(dots, BOX, n, q, .5, part=EMPTY); shoot(out + "/desk-empty.png")
        for k, o in made.items(): o.hide_render = False
    # For the scrolling, where only the Mac and the iPhone go back and the room stays: the room without them, the Mac alone in it, and how much of each dot is the Mac, the iPhone with its stand, or the stand.
    things = [o for o in bpy.data.objects if o.type == "MESH"]; of = lambda *kinds: [o for o in things if o.name.split(".")[0] in kinds]
    for name, gone in (("bare", of("mac", "phone", "stand")), ("alone", of("phone", "stand"))):
        if name in todo:
            for o in gone: o.hide_render = True
            ready(dots, BOX, n, q, .5, part=AWAY); shoot(f"{out}/desk-{name}.png")
            for o in gone: o.hide_render = False
    if "cut" in todo:
        for name, kinds in (("mac", ("mac", )), ("phone", ("phone", "stand")), ("stand", ("stand", ))):
            for o in things: o.hide_render = o not in of(*kinds)
            ready(dots, BOX, 64, q, 0., clear=True, part=AWAY); shoot(f"{out}/cut-{name}.png")
        for o in things: o.hide_render = False
    if "glow" in todo: only_screen(made); ready(dots / 2, BOX, n, q, 0., part=(-3., 3., -2., 3.4), plain=True); shoot(out + "/desk-glow.png")
