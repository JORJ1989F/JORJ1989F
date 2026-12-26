# Turn finished renders into game plates: picture under water, and a map of slopes and distance. Produced by Jack Orville Rose Jr
import sys, os, numpy as np, cv2
from exr import load, tone
from prev import W
OUT = '/home/claude/dc/game/public/plates/'; SRC = '/home/claude/dc/out/'; os.makedirs(OUT, exist_ok=True)
def enc(x): x = np.maximum(x, 0); return np.power(x/(1+x), 1/2.2)
def w8(p, a, q=None): cv2.imwrite(p, (np.clip(a, 0, 1)*255+np.random.RandomState(1).rand(*a.shape)*.999).astype(np.uint8)[..., ::-1], [cv2.IMWRITE_WEBP_QUALITY, q or 101])
def gb(d): n = d['n']; z = np.nan_to_num(d['z'], posinf=1e9); far = z > 390; inv = np.clip(20/np.maximum(z, 18), 0, 1); inv[far] = 0; return np.dstack([np.where(far, 0, n[..., 0])*.5+.5, np.where(far, 0, n[..., 2])*.5+.5, inv]).astype(np.float32)
# red fades first, then the water's own colour takes over. The open water is left black for the game to paint
def water(name, d):
    k, lo, hi = [np.array(q, np.float32) for q in W[name]]; z = np.nan_to_num(d['z'], posinf=1e9).astype(np.float32); far = z > 390; h, w = z.shape; T = np.exp(-np.maximum(z-19, 0)[..., None]*k*1.25); y = np.linspace(1, 0, h, dtype=np.float32)[:, None, None]; g = np.clip((y-.18)/.95, 0, 1)**1.35; c = d['rgb']*T+(lo*(1-g)+hi*g)*(1-T); c[far] = (lo*(1-g)+hi*g+0*T)[far]; return np.minimum(c, 60)
def comp(name):
    from reef_border import BORDER
    a, b = load(SRC+f'{name}_a.exr'), load(SRC+f'{name}_b.exr'); h, w = a['rgb'].shape[:2]; x0, x1, y0, y1 = BORDER[name+'_b']; m = np.zeros((h, w), np.float32); f = int(w*.02); X0, X1, Y0, Y1 = int(x0*w), int(x1*w), int((1-y1)*h), int((1-y0)*h)
    m[Y0+(f if Y0 > 0 else 0):Y1-(f if Y1 < h else 0), X0+f:X1-f] = 1; m = cv2.GaussianBlur(m, (0, 0), f*.35); m[:, :X0+2] = 0; m[:, X1-2:] = 0
    if Y0: m[:Y0+2] = 0
    if Y1 < h: m[Y1-2:] = 0
    k = m[..., None]; b['z'] = np.where(m > 0, b['z'], a['z']); return water(name, a)*(1-k)+water(name, b)*k, gb(a)*(1-k)+gb(b)*k
def out(name, st, c, g):
    e = enc(c.astype(np.float32)); b = cv2.GaussianBlur(e, (0, 0), 1.0); e = np.clip(e+.30*(e-b), 0, 1); H = [4096, 2160]
    w8(OUT+f'{name}_{st}_4k.webp', e if e.shape[1] == 4096 else cv2.resize(e, H, interpolation=cv2.INTER_CUBIC), 88); w8(OUT+f'{name}_{st}_2k.webp', cv2.resize(e, (2048, 1080), interpolation=cv2.INTER_AREA), 86); w8(OUT+f'{name}_{st}_g.webp', cv2.resize(g, (1024, 540), interpolation=cv2.INTER_AREA)); cv2.imwrite(f'{SRC}{name}_{st}_t.jpg', cv2.resize(tone(c, .9), (1280, 675), interpolation=cv2.INTER_AREA)[..., ::-1]); print(name, st, os.path.getsize(OUT+f'{name}_{st}_4k.webp')//1024, 'KB', flush=True)
if __name__ == '__main__':
    for j in sys.argv[1:]:
        n, st = j.split('_')[:2]
        if j.endswith('prev'): d = load(SRC+f'{n}_{st}_prev.exr'); out(n, st, water(n, d), gb(d))
        elif st == 'b': out(n, 'b', *comp(n))
        else: d = load(SRC+f'{n}_a.exr'); out(n, 'a', water(n, d), gb(d))
