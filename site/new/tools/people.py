# Cuts, darkens and shrinks the five photos of "who it's for". Runs with Blender's own Python, for numpy: people.py <folder with the five photos>
# Where they are from: licences.txt. Nothing about the people is changed, only the light and the colour of the whole picture.
import subprocess, sys, os, numpy as np
at, to = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), "../assets/people"); os.makedirs(to, exist_ok=True)
# name: (left, top, width) of a cut that is three wide and four high; light; warmth of the light; how much colour stays
cuts = {
    "hands": ("flour", 50, 0, 1500, 1.18, .02, .95),
    "voice": ("arms", 470, 620, 1130, .50, -.05, .90),
    "button": ("woman", 130, 470, 1400, .84, .02, .92),
    "again": ("workshop", 60, 440, 1470, .56, .05, .92),
    "check": ("night", 100, 0, 1380, 1.25, .00, 1.0),
}
def load(path):
    w, h = map(int, subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=width,height", "-of", "csv=p=0", path], capture_output=True, text=True).stdout.strip().split(","))
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout, np.uint8).reshape(h, w, 3).astype(np.float32) / 255
for name, (photo, x, y, w, light, warm, color) in cuts.items():
    a = load(f"{at}/{photo}.jpg"); h = min(round(w * 4 / 3), a.shape[0] - y); a = a[y:y + h, x:x + w] ** 2.2 * light
    # Bright windows roll off softly instead of staying white, and the shadows end in the page's own dark blue.
    a = a * (1 + a / 1.1 ** 2) / (1 + a); a = a * np.array([1 + warm, 1, 1 - warm]); g = a @ np.array([.2126, .7152, .0722]); a = g[..., None] + (a - g[..., None]) * color
    v, u = np.mgrid[-1:1:h * 1j, -1:1:w * 1j]; a *= (1 - .34 * np.clip(u * u * .5 + v * v * .7, 0, 1) ** 1.4)[..., None]; a = np.clip(a, 0, 1) ** (1 / 2.2); a = a * (1 - np.array([10, 13, 19]) / 255 * .5) + np.array([10, 13, 19]) / 255 * .5
    raw = (np.clip(a, 0, 1) * 255 + .5).astype(np.uint8).tobytes(); png = f"{to}/{name}.png"; subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{w}x{h}", "-i", "-", png], input=raw)
    for n, wide, q in (("1", 560, "72"), ("2", 1060, "66")): subprocess.run(["cwebp", "-quiet", "-m", "6", "-q", q, "-sharp_yuv", "-metadata", "none", "-resize", str(wide), "0", png, "-o", f"{to}/{name}-{n}.webp"])
    edge = a[:, int(w * .72):].reshape(-1, 3); print(name, [os.path.getsize(f"{to}/{name}-{n}.webp") // 1024 for n in "12"], "KB, its right side is", (np.median(edge, 0) * 255).astype(int)); os.remove(png)
