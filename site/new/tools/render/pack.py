# The drinks as the shop shows them: cans alone on nothing, by the light of a studio. pack.py do=monster,mango,lime,berry
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit, solo; from kit import *
def cans(cols, rows, label="can", sleek=False):
    fresh(); r = 67.5 * mm
    for j in range(rows):
        for i in range(cols): solo.can(P((i - (cols - 1) / 2) * r, 0, (j - (rows - 1) / 2) * r), .12 + .05 * ((i * 7 + j * 3) % 5 - 2), label, False, sleek)
    kit.lamp("AREA", "key", P(-4., 4.2, 5.), P(0, .8, 0), 170., (1., .97, .93), size=2.6, size_y=3.4, shape="RECTANGLE"); kit.lamp("AREA", "left", P(-4.6, 1.4, -.6), P(0, .9, 0), 95., (1., 1., 1.), size=.7, size_y=4., shape="RECTANGLE"); kit.lamp("AREA", "right", P(4.4, 1.6, .2), P(0, .9, 0), 120., (.94, .97, 1.), size=.8, size_y=4., shape="RECTANGLE"); kit.lamp("AREA", "top", P(0, 5., -1.), P(0, 1.6, 0), 60., (1., 1., 1.), size=3., size_y=2., shape="RECTANGLE"); surround("interior.exr", .22, (1., 1., 1.))
kinds = {"monster": (1, 1, "monster"), "mango": (1, 1, "mango"), "lime": (1, 1, "lime"), "berry": (1, 1, "berry")}
if __name__ == "__main__":
    for name in arg.get("do", ",".join(kinds)).split(","):
        cols, rows, label = kinds[name]; sleek = name == "monster"; cans(cols, rows, label, sleek); tall = (155.5 if sleek else 168.3) * mm; high = tall / 2 + .045; wide = (28.7 if sleek else 33) * mm + .03; BOX = (wide, wide, high, high); look = P(0, tall / 2, 0); eye = window(look + P(0, math.sin(.085), math.cos(.085)) * 16, look, BOX, 0, None)
        ready(g("size", 900) / 2 / high, BOX, g("samples", 48), g("noise", .06), g("ev", .5), clear=True); shoot(f"{arg['out']}/{name}.png")
