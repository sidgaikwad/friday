# The long table behind "what the AI sees": your Mac at its left end, the window and the city outside at its right end. Everything is far out of focus, because the page itself stands in front of it.
import sys, os, random; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit, desk; from kit import *
BOX = (15.4, 15.4, 5.2, 4.4); LOOK = P(8.2, 1.9, -1.5); EYE = LOOK + P(0, math.sin(.10), math.cos(.10)) * 24
def build():
    made = desk.build(); [bpy.data.objects.remove(o) for o in list(bpy.data.objects) if o.name.split(".")[0] in ("phone", "stand", "wall", "desk")]; box, lamp, lathe = kit.box, kit.lamp, kit.lathe; wall = plaster(); dark = plastic("frame", (.012, .013, .016), .42)
    box("desk", (60, 17.0, .5), P(10, -.25, 5.5), walnut(), .035)
    # The wall ends where the window starts.
    a, b, low, top = 10.2, 24.0, -.9, 8.6; box("wall", (a + 40, .5, 40), P((a - 40) / 2, 12, -3.6), wall, .02); box("under", (50, .5, 12), P(a + 25, low - 6, -3.6), wall, .02); box("over", (50, .5, 20), P(a + 25, top + 10, -3.6), wall, .02); box("sill", (b - a, .9, .10), P((a + b) / 2, low + .05, -3.5), dark, .01)
    for x in (a + .08, a + 4.7, a + 9.3): box("post", (.15, .22, top - low), P(x, (top + low) / 2, -3.6), dark, .012)
    # The city: some two hundred small lights far away. Out of focus each becomes a disc.
    luck = random.Random(11); tones = [((1., .62, .30), 1.), ((1., .78, .52), .9), ((.62, .78, 1.), .55), ((1., .34, .22), .35), ((.55, .90, 1.), .25)]; mats = []
    for i, (c, _) in enumerate(tones):
        for k, power in enumerate((1.6, 5., 14.)): m = Mat(f"city{i}{k}"); e = m.add("ShaderNodeEmission", {"Color": (*c, 1), "Strength": power * g("city", 1.)}); m.t.links.new(e.outputs[0], m.o.inputs[0]); mats.append(m)
    me = bpy.data.meshes.new("dot"); r = .085; me.from_pydata([(r * math.cos(t * math.pi / 4), 0, r * math.sin(t * math.pi / 4)) for t in range(8)], [], [tuple(range(8))]); dots = [me.copy() for _ in mats]; [d.materials.append(m.m) for d, m in zip(dots, mats)]
    for _ in range(260):
        far = luck.uniform(44, 120); k = far / 24 + 1; x = LOOK.x + luck.uniform(1.5, 17.5) * k; h = luck.random() ** 1.7 * 9.4 - 4.6; i = luck.choices(range(5), [w for _, w in tones])[0]; o = bpy.data.objects.new("light", dots[i * 3 + luck.choices((0, 1, 2), (6, 4, 2))[0]]); o.location = P(x, 1.9 + h * k * .62, -far); o.scale = (k * luck.uniform(.10, .26),) * 3; o.visible_diffuse = o.visible_shadow = False; kit.coll.objects.link(o)
    sky = Mat("dusk"); t = sky.add("ShaderNodeTexCoord"); z = sky.add("ShaderNodeSeparateXYZ", {"Vector": t.outputs["Generated"]}).outputs[2]; e = sky.add("ShaderNodeEmission", {"Color": sky.ramp(z, [(.36, (.060, .036, .050)), (.44, (.020, .026, .056)), (.62, (.004, .008, .022))]), "Strength": g("dusk", 1.)}); sky.t.links.new(e.outputs[0], sky.o.inputs[0]); box("dusk", (420, .1, 200), P(90, 10, -130), sky)
    lamp("AREA", "outside", P(17, 4.2, -3.9), P(14, 0, 3), g("outside", 150.), (.44, .60, 1.), size=12., size_y=8., shape="RECTANGLE"); lamp("AREA", "streets", P(18, .4, -3.7), P(15, .2, 2), g("streets", 60.), (1., .60, .30), size=11., size_y=1., shape="RECTANGLE")
    return made
if __name__ == "__main__":
    build(); eye = window(EYE, LOOK, BOX, g("hole", .34), P(8.2, 2.2, 13.)); ready(g("dots", 60.), BOX, g("samples", 64), g("noise", .06), g("ev", .4)); shoot(arg["out"] + "/sees.png")
