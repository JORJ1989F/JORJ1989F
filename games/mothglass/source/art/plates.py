# Turn finished renders into game plates: picture, light map (normal + depth) and sky light. Produced by Jack Orville Rose Jr
import sys, os, numpy as np, cv2
from exr import load
OUT = '/home/claude/mg/game/public/plates/'; os.makedirs(OUT, exist_ok=True); SRC = '/home/claude/mg/out/'
def enc(x): x = np.maximum(x, 0); return np.power(x/(1+x), 1/2.2)
def w8(p, a, q=None): cv2.imwrite(p, (np.clip(a, 0, 1)*255+np.random.RandomState(1).rand(*a.shape)*.999).astype(np.uint8)[..., ::-1], [cv2.IMWRITE_WEBP_QUALITY, q] if q else [cv2.IMWRITE_WEBP_QUALITY, 101])
def gb(d):
    n = d['n']; z = np.nan_to_num(d['z'], posinf=1e9); nx = n[..., 0]; ny = n[..., 2]; sky = z > 4000; inv = np.clip(20/np.maximum(z, 18), 0, 1); inv[sky] = 0; nx = np.where(sky, 0, nx); ny = np.where(sky, 0, ny); return np.dstack([nx*.5+.5, ny*.5+.5, inv]).astype(np.float32)
BORD = {'quay': (.33, .93, 0, .92), 'chapel': (.27, .73, .16, 1), 'blacksea': (.40, .94, .05, .95)}
def comp(name):  # paste the broken part over the whole picture with a soft edge
    a, b = load(SRC+f'{name}_a.exr'), load(SRC+f'{name}_b.exr'); h, w = a['rgb'].shape[:2]
    if b['rgb'].shape != a['rgb'].shape: raise SystemExit('size')
    x0, x1, y0, y1 = BORD[name]; m = np.zeros((h, w), np.float32); f = int(w*.02); X0, X1, Y0, Y1 = int(x0*w), int(x1*w), int((1-y1)*h), int((1-y0)*h); m[Y0+(f if Y0 > 0 else 0):Y1-(f if Y1 < h else 0), X0+f:X1-f] = 1; m = cv2.GaussianBlur(m, (0, 0), f*.35); m[:, :X0+2] = 0; m[:, X1-2:] = 0; m[:Y0+(2 if Y0 else 0)] = 0
    if Y1 < h: m[Y1-2:] = 0
    k = m[..., None]; return dict(rgb=a['rgb']*(1-k)+b['rgb']*k, g=gb(a)*(1-k)+gb(b)*k)
def out(name, st, d):
    c = d['rgb'].astype(np.float32); c = np.minimum(c, 60); g = d.get('g', None); g = gb(d) if g is None else g; e = enc(c)
    b = cv2.GaussianBlur(e, (0, 0), 1.0); e = np.clip(e+.35*(e-b), 0, 1)   # a touch of crispness
    w8(OUT+f'{name}_{st}_4k.webp', e, 88); w8(OUT+f'{name}_{st}_2k.webp', cv2.resize(e, (2048, 1080), interpolation=cv2.INTER_AREA), 86); s = cv2.resize(g, (1024, 540), interpolation=cv2.INTER_AREA); w8(OUT+f'{name}_{st}_g.webp', s)
    from exr import tone; cv2.imwrite(f'{OUT}{name}_{st}_t.jpg', cv2.resize(tone(c, .85), (640, 338), interpolation=cv2.INTER_AREA)[..., ::-1], [cv2.IMWRITE_JPEG_QUALITY, 84]); print(name, st, os.path.getsize(OUT+f'{name}_{st}_4k.webp')//1024, 'KB')
def pano(name): d = load(SRC+f'{name}_a_pano.exr'); w8(OUT+f'{name}_env.webp', enc(np.minimum(cv2.resize(d['rgb'], (512, 256)), 40)), 92)
if __name__ == '__main__':
    todo = sys.argv[1:]
    for j in todo:
        n, st = j.split('_')
        if st == 'env': pano(n)
        elif st == 'b' and n in BORD: out(n, 'b', comp(n))
        elif st == 'prev': 
            for q in 'ab':
                p = SRC+f'{n}_{q}_prev.exr'
                if os.path.exists(p): out(n, q, load(p))
        else: out(n, st, load(SRC+f'{n}_{st}.exr'))
