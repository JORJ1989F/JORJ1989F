import numpy as np, cv2
from lib_noise import fbm
from scipy.spatial import cKDTree
r = np.random.RandomState(8); W, H = 1600, 340; n = 150; P = np.stack([r.rand(n)*W, r.rand(n)*H], 1); Y, X = np.mgrid[0:H, 0:W].astype(np.float32); w = 26*(fbm(X/160, Y/160, 3, 1)-.5); d, i = cKDTree(P).query(np.stack([X+w, Y+w], -1), k=2); e = d[..., 1]-d[..., 0]; i = i[..., 0]
pal = np.array([[255, 225, 77], [242, 167, 27], [240, 100, 60], [255, 243, 176], [239, 230, 210], [88, 196, 242], [255, 200, 60], [226, 72, 127]])/255; c = pal[r.randint(0, len(pal), n)][i]; st = fbm(X/220, Y/60, 5, 2); c = np.clip(c*(.80+.42*st)[..., None], 0, 1); k = np.clip((e-2)/3, 0, 1)[..., None]; c = c*k+np.array([.10, .10, .12])*(1-k); cv2.imwrite('../game/public/ui/logo.webp', (c[..., ::-1]*255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 88])
for a in ('fox', 'walrus', 'raccoon', 'puffin'):
    q = cv2.imread(f'../out/port_{a}.png', -1); cv2.imwrite(f'../game/public/ui/port_{a}.webp', q, [cv2.IMWRITE_WEBP_QUALITY, 90])
