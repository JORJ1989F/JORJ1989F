# Amberdeep. Produced by Jack Orville Rose Jr. Draws the app icon: a core-sample column of the five layers with one amber bead.
import cv2, numpy as np, sys
from PIL import Image, ImageDraw, ImageFilter
N = 1024; T = sys.argv[1]; im = Image.new('RGBA', (N, N), (0, 0, 0, 0)); bg = Image.new('RGBA', (N, N), (0, 0, 0, 0)); d = ImageDraw.Draw(bg); d.rounded_rectangle((24, 24, N - 24, N - 24), 210, fill=(74, 47, 32, 255)); d.rounded_rectangle((52, 52, N - 52, N - 52), 186, outline=(229, 172, 63, 255), width=18); im = Image.alpha_composite(im, bg)
x0, x1, y0, y1 = 300, 724, 150, 874; col = np.zeros((y1 - y0, x1 - x0, 3), np.float32); hs = np.linspace(0, y1 - y0, 6).astype(int)
for i, (n, g) in enumerate((('loam', 1.25), ('clay', 1.2), ('shale', 1.25), ('amber', 1.25), ('basalt', 1.35))): t = cv2.resize(cv2.imread(f'{T}/{n}_c.webp')[..., ::-1], (520, 520))[:hs[i + 1] - hs[i], :x1 - x0].astype(np.float32) * g; t[:10] *= .55; col[hs[i]:hs[i + 1]] = t
u = np.linspace(-1, 1, x1 - x0)[None, :, None]; col *= (.35 + .75 * np.sqrt(np.clip(1 - u ** 2, 0, 1))); col += 70 * np.exp(-((u + .55) / .09) ** 2); im.paste(Image.fromarray(np.clip(col, 0, 255).astype(np.uint8)), (x0, y0)); d = ImageDraw.Draw(im)
for y in (y0, y1):
    for k in range(60): c = int(150 + 95 * np.sin(k / 60 * np.pi) ** 1.5); d.rectangle((x0 - 46, y - 30 + k, x1 + 46, y - 30 + k), fill=(c, int(c * .72), int(c * .3), 255))
g = Image.new('RGBA', (N, N), (0, 0, 0, 0)); ImageDraw.Draw(g).ellipse((392, 392, 632, 632), fill=(255, 190, 70, 210)); im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(46))); b = np.zeros((220, 220, 4), np.uint8); yy, xx = np.mgrid[-1:1:220j, -1:1:220j]; r = np.hypot(xx, yy); hl = np.exp(-((xx + .35) ** 2 + (yy + .4) ** 2) / .03); s = np.clip(1.15 - .55 * np.hypot(xx - .25, yy - .35 + .7) , .45, 1.2)
for c, v in enumerate((255, 176, 48)): b[..., c] = np.clip(v * s + 230 * hl, 0, 255)
b[..., 3] = np.clip((1 - r) * 110, 0, 1) * 255; im.alpha_composite(Image.fromarray(b), (402, 402)); im.resize((256, 256), Image.LANCZOS).save(sys.argv[2]); im.save(sys.argv[3], sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])
