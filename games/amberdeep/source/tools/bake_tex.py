# Amberdeep. Produced by Jack Orville Rose Jr. Turns photographed CC0 surfaces (Poly Haven, via this repo's Windhusk) and painted ones into the game's soil set.
import cv2, numpy as np, json, os, sys
SRC = sys.argv[1]; OUT = sys.argv[2]; os.makedirs(OUT, exist_ok=True); N = 1024; rng = np.random.default_rng(5)
def noise(f, oct=4, n=N):  # tiling noise from a filtered spectrum
    fx = np.fft.fftfreq(n) * n; r = np.hypot(*np.meshgrid(fx, fx)); s = np.zeros((n, n))
    for o in range(oct): c = f * 2 ** o; s += np.exp(-((r - c) / (c * .5 + 1)) ** 2) / 2 ** o
    v = np.fft.ifft2(np.fft.fft2(rng.standard_normal((n, n))) * s).real; v -= v.mean(); return v / (np.abs(v).max() + 1e-9)
def nrm(h, k): dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * k; dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * k; l = np.sqrt(dx * dx + dy * dy + 1); return np.dstack([-dx / l * .5 + .5, dy / l * .5 + .5])
def save(name, rgb, n2, h, q=88):
    a = np.clip(rgb, 0, 255).astype(np.uint8); cv2.imwrite(f'{OUT}/{name}_c.webp', a[..., ::-1], [cv2.IMWRITE_WEBP_QUALITY, q])
    h = (h - h.min()) / (h.max() - h.min() + 1e-6); m = np.dstack([h, n2[..., 1], n2[..., 0]]) * 255; cv2.imwrite(f'{OUT}/{name}_n.webp', np.clip(m, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 90])
def photo(src, name, mean, sat=1., con=1., nk=1.):  # retone a photo to a mean colour, keep its detail
    c = cv2.imread(f'{SRC}/t/{src}_c.webp')[..., ::-1].astype(np.float32); n = cv2.imread(f'{SRC}/t/{src}_n.webp')[..., ::-1].astype(np.float32) / 255; g = c.mean(2, keepdims=True); m = c.reshape(-1, 3).mean(0); d = (g + (c - g) * sat); d = d / d.reshape(-1, 3).mean(0) ; d = (d - 1) * con + 1; out = d * np.array(mean, np.float32)
    big = cv2.GaussianBlur(np.tile(g[..., 0], (3, 3)), (0, 0), 90)[N:2 * N, N:2 * N]; out *= (g.mean() / big)[..., None] ** .7; xy = (n[..., :2] - .5) * nk + .5; h = cv2.GaussianBlur(g[..., 0], (0, 0), 1.2); save(name, out, np.clip(xy, 0, 1), h)
photo('roots', 'loam', (92, 68, 50), .62, 1.5, 1.5)
photo('terrain_red_01', 'gravel', (142, 128, 112), .55, 1.35, 1.3)
photo('rock_face', 'clay', (172, 112, 82), .8, 1.35, 1.3)
photo('cliff_side', 'shale', (104, 116, 128), .35, 1.35, 1.4)
photo('dark_rock_02', 'basalt', (56, 54, 62), .6, 1.4, 1.3)
photo('riet_01', 'ash', (150, 142, 146), .4, .62, .8)
photo('knotted_pine_bark', 'root', (112, 78, 48), 1.2, 1.4, 1.5)
photo('rock_boulder_dry', 'bone', (214, 198, 168), .8, 1.2, 1.2)
photo('burned_ground_01', 'magma', (52, 40, 38), .7, 1.3, 1.3)
photo('medieval_blocks_05', 'stone', (148, 112, 88), .9, 1.1, 1.2)
photo('old_planks_02', 'timber', (134, 98, 64), 1.2, 1.25, 1.2)
photo('leafy_grass', 'grass', (104, 118, 52), 1.2, 1.2, 1.)
# amber: honey swirls, bubbles and hairline cracks, painted here
sw = noise(3, 4); w2 = noise(5, 3); yy, xx = np.mgrid[0:N, 0:N]; band = np.sin((yy / N * 2 * np.pi * 3) + sw * 5 + w2 * 2) * .5 + .5; cr = np.abs(noise(4, 5)); cr = np.exp(-(cr / .012) ** 2); hh = band * .4 + noise(12, 3) * .3
A, B, C = [np.array(v, float) for v in ((120, 52, 8), (232, 142, 28), (255, 205, 96))]; t = np.clip(band * .8 + noise(8, 3) * .35 + .1, 0, 1)[..., None]; rgb = np.where(t < .5, A + (B - A) * t * 2, B + (C - B) * (t - .5) * 2); rgb = rgb.copy()
bub = np.zeros((N, N), np.float32)
for _ in range(420):
    x, y = rng.integers(0, N, 2); r = int(rng.exponential(5) + 2)
    for ox in (-N, 0, N):
        for oy in (-N, 0, N): cv2.circle(bub, (int(x + ox), int(y + oy)), r, 1, -1, cv2.LINE_AA); cv2.circle(bub, (int(x + ox - r * .3), int(y + oy - r * .3)), max(1, r // 3), 2.4, -1, cv2.LINE_AA)
rgb += (bub * 26)[..., None] * np.array([1, .9, .6]); rgb += cr[..., None] * np.array([60, 50, 30]); save('amber', rgb, nrm(cv2.GaussianBlur(hh.astype(np.float32), (0, 0), 3), 14) , hh + bub * .1)
# plants and trees with see-through edges, packed into one sheet
J = json.load(open(f'{SRC}/flora.json')); S = 2048; sheet = np.zeros((S, S, 4), np.uint8); rects = {}; x = y = row = 4
im = {k: (cv2.imread(f'{SRC}/t/{k}_c.webp'), cv2.imread(f'{SRC}/t/{k}_a.webp', cv2.IMREAD_UNCHANGED)) for k in ('flora', 'trees')}
pick = [p.split(':') for p in open(os.path.join(os.path.dirname(__file__), 'plants.txt')).read().split()]; items = []
for sheetn, group, key, hpx in pick:
    u0, v0, u1, v1, ww, hhh = J[group][key]; c, a = im[sheetn]; H, W = c.shape[:2]; y0, y1 = sorted((int((1 - v0) * H), int((1 - v1) * H))); ha, wa = a.shape[:2]; al = a if a.ndim == 2 else a[..., 0] if a.shape[2] < 4 else a[..., 3]
    al = cv2.resize(al, (W, H)); cc = c[y0:y1, int(u0 * W):int(u1 * W)]; aa = al[y0:y1, int(u0 * W):int(u1 * W)]; k = int(hpx) / cc.shape[0]; sz = (max(1, int(cc.shape[1] * k)), int(hpx)); cc = cv2.resize(cc, sz, interpolation=cv2.INTER_AREA); aa = cv2.resize(aa, sz, interpolation=cv2.INTER_AREA); items.append((key, np.dstack([cc, aa]), ww, hhh))
for key, p, ww, hhh in sorted(items, key=lambda i: -i[1].shape[0]):
    h, w = p.shape[:2]
    if x + w + 6 > S: x = 4; y += row + 6; row = 0
    if y + h > S: print('sheet full at', key); break
    sheet[y:y + h, x:x + w] = p; rects[key] = [x / S, y / S, w / S, h / S, round(ww, 2), round(hhh, 2)]; x += w + 6; row = max(row, h)
m = sheet[..., 3] < 8; blur = cv2.GaussianBlur(sheet[..., :3], (0, 0), 6); sheet[..., :3][m] = blur[m]; g = sheet[..., :3].astype(np.float32); sheet[..., :3] = np.clip(g * np.array([1.15, 1.35, 1.3]), 0, 255).astype(np.uint8)
cv2.imwrite(f'{OUT}/plants.webp', sheet, [cv2.IMWRITE_WEBP_QUALITY, 88]); json.dump(rects, open(f'{OUT}/plants.json', 'w')); print(len(rects), 'plants', sum(os.path.getsize(f'{OUT}/{f}') for f in os.listdir(OUT)) / 1e6, 'MB')
