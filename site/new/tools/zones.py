# Writes src/zones.js: where the big city of every time zone is. From the time zone database (zone.tab, public domain), which every Mac has. Run: bun -e 'console.log(Intl.supportedValuesOf("timeZone").join("\n"))' | python3 -I tools/zones.py
import os, re, sys
ROOT = "/usr/share/zoneinfo"
def degrees(t):
    s, d = t[0], t[1:]; whole = 2 if len(d) in (4, 6) else 3
    v = int(d[:whole]) + int(d[whole:whole + 2]) / 60
    return round(-v if s == "-" else v, 1)
at = {}
for line in open(ROOT + "/zone.tab"):
    if line.startswith("#"): continue
    _, where, name = line.rstrip("\n").split("\t")[:3]; at[name] = [degrees(p) for p in re.match(r"([+-]\d+)([+-]\d+)", where).groups()]
# A browser may know a zone by its old name: Asia/Calcutta for Asia/Kolkata. The two have the same rules, so their files are the same.
data = {n: open(os.path.join(ROOT, n), "rb").read() for n in at if os.path.exists(os.path.join(ROOT, n))}
old = {}
for name in (l.strip() for l in sys.stdin):
    path = os.path.join(ROOT, name)
    if name in at or "/" not in name or name.startswith("Etc/") or not os.path.exists(path): continue
    same = [n for n in data if data[n] == open(path, "rb").read() and n.split("/")[0] == name.split("/")[0]]
    if len(same) == 1: old[name] = same[0]
rows = "|".join(f"{n},{a:g},{b:g}" for n, (a, b) in sorted(at.items()))
also = "|".join(f"{a},{b}" for a, b in sorted(old.items()))
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../src/zones.js"), "w").write(f'// Written by tools/zones.py. The big city of every time zone, and where it is.\nconst all = "{rows}", old = "{also}", table = t => new Map(t.split("|").map(r => {{ const [name, ...rest] = r.split(","); return [name, rest]; }}));\n/// `Asia/Kolkata` gives {{ city, lat, lon }}, and a zone that is no place gives nothing.\nexport function cityOf(zone) {{ const name = table(old).get(zone)?.[0] ?? zone, at = table(all).get(name); return at && {{ city: name.split("/").pop().replaceAll("_", " "), lat: +at[0], lon: +at[1] }}; }}\n')
print(len(at), "zones,", len(old), "old names:", list(old.items())[:12])
