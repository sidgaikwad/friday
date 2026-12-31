# Unrolls a photo of the real can into its flat label, monster.webp. Runs with Blender's own Python: label.py <photo> <where to>.
# The photo is by a contributor of Open Food Facts, CC BY-SA 3.0: https://world.openfoodfacts.org/product/4897036695678 (picture 2). See licences.txt.
import sys, os, subprocess, numpy as np
photo, to = sys.argv[1:3]; W, H = 587, 1752
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", photo, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout; p = np.frombuffer(raw, np.uint8).reshape(H, W, 3).astype(np.float32) / 255
# The camera stood at 5.5 times the can's radius from its middle, level with y0. The can leans by less than a degree.
far, half, y0, lean = 5.5, 268.5, 880., .0145; f = half * np.sqrt(far ** 2 - 1); wide, high = 2070, 1670; low, tall, size = 5., 145.2, 28.7
u, v = np.meshgrid((np.arange(wide) + .5) / wide, (np.arange(high) + .5) / high); a = (u - .5) * 2 * np.pi; edge = np.radians(76.5); a = np.clip(a, -edge, np.radians(73.5)); z = low + tall * (1 - v)
mid = 76.86; r = np.where(z > 141, 1 - (z - 141) / 9.2 * .09, np.where(z < 13, 1 - ((13 - z) / 13) ** 2 * .22, 1.)); d = far - r * np.cos(a); y = y0 - f * 1.034 * (z - mid) / size / d; x = 279 + (y - 300) * lean + f * r * np.sin(a) / d
def at(img, x, y):
    x, y = np.clip(x, 0, W - 1.01), np.clip(y, 0, H - 1.01); i, j = x.astype(int), y.astype(int); s, t = (x - i)[..., None], (y - j)[..., None]; return (img[j, i] * (1 - s) + img[j, i + 1] * s) * (1 - t) + (img[j + 1, i] * (1 - s) + img[j + 1, i + 1] * s) * t
flat = at(p, x, y)
# The light in the photo is taken out: how bright the plain paint is, as a smooth hill over the whole label.
R, G, B = flat[..., 0], flat[..., 1], flat[..., 2]; plain = (R > .72) & (G > .16) & (G < .42) & (B > .14) & (B < .42) & (np.abs(u - .5) < .21); s, t = a / edge, v * 2 - 1; terms = [s ** i * t ** j for i in range(5) for j in range(5 - i)]; m = np.stack([q[plain][::40] for q in terms], 1); glow = (R * .5 + G + B * .5)
k = np.linalg.lstsq(m, np.log(glow[plain][::40]), rcond=None)[0]; hill = np.exp(sum(c * q for c, q in zip(k, terms))); flat = flat / np.clip(hill / np.median(hill[plain]), .75, 1.35)[..., None]
# A phone turns this coral into orange. Only the paint goes back, not the black and the white.
paint = np.median(flat[plain], 0); want = np.array([float(q) for q in (sys.argv[3] if len(sys.argv) > 3 else ".925,.330,.395").split(",")]); sat = flat.max(2) - flat.min(2); share = np.clip(sat / (paint.max() - paint.min()), 0, 1.1)[..., None]; flat = np.clip(flat + (want - paint) * share, 0, 1); flat = np.clip(flat * (1 + .22 * np.clip(1 - share, 0, 1)), 0, 1); print("paint", paint.round(3), "->", want)
# Around the back: plain paint. Nobody sees it.
back = np.clip((np.abs(u - .5) * 360 - 77) / 11, 0, 1)[..., None]; flat = flat * (1 - back) + want * back
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{wide}x{high}", "-i", "-", "-vf", "unsharp=5:5:0.6", "-frames:v", "1", to + ".png"], input=(flat * 255).round().astype(np.uint8).tobytes(), check=True); subprocess.run(["cwebp", "-quiet", "-q", "90", to + ".png", "-o", to], check=True); os.remove(to + ".png")
