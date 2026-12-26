# Turns the path-traced layers into the pictures the game loads. Produced by Jack Orville Rose Jr
import sys, os; sys.path.insert(0, '/home/claude/ao/art')
from exr import *; from cl import clouds
from lib_noise import fbm
P = '/home/claude/ao/game/public/'; O = '/home/claude/ao/out/'; [os.makedirs(P+d, exist_ok=True) for d in ('plates', 'env', 'ui')]
enc = lambda x: (np.power(np.clip(x/(1+x), 0, 1), 1/2.2)*255+.5).astype(np.uint8)
# mist: color, start, end, most, and how high it reaches
FOG = dict(grove=((1.25, .72, .34), 24, 210, .80), spring=((1.2, .82, .66), 24, 230, .78), resin=((.70, .86, 1.10), 34, 420, .82), hollow=((.50, .30, .13), 18, 70, .40), root=((.06, .15, .19), 16, 60, .55), blossom=((1.2, .74, .55), 30, 260, .55))
SUN = dict(grove=(-.30, .30), spring=(.34, .28), resin=(.3, .1), hollow=(-.2, .3), root=(0, .3), blossom=(.10, .33))
def alpha(d): return next((v[..., 3] for k, v in d['_raw'].items() if 'ombined' in k and v.ndim == 3 and v.shape[2] == 4), None)
def one(p, l):
    f = O+f'{p}_{l}.exr'
    if not os.path.exists(f): return print('no', p, l)
    d = load(f); x = d['rgb'].copy(); h, w = x.shape[:2]
    if l == 'far':
        if p == 'blossom': x = clouds(d)
        z = np.minimum(d['z'], 2000); z = cv2.min(z, z) if 0 else z; c, a, b, m = FOG[p]; t = np.clip((z-a)/(b-a), 0, 1); y, X = np.mgrid[0:h, 0:w]; Y = 1-y/h; hz = np.exp(-((Y-.36)/.30)**2); n = fbm(X/w*7, Y*5, 5, 3); k = m*(1-np.exp(-t*3.2))*np.where(z > 1500, .35*hz, 1)*(.75+.5*n); sx, sy = SUN[p]; r = np.hypot(X/w-.5-sx*.55, (Y-.36-sy)*h/w); g = 1+1.6*np.exp(-(r/.16)**2); k = np.clip(k, 0, .95)[..., None]
        if p != 'blossom': x = x*(1-k)+np.array(c)*g[..., None]*k
        s = cv2.GaussianBlur(x, (0, 0), 1.2); x = np.clip(x+.45*(x-s), 0, 60); cv2.imwrite(P+f'plates/{p}_far.webp', enc(x)[..., ::-1], [cv2.IMWRITE_WEBP_QUALITY, 90])
    elif l == 'env': cv2.imwrite(P+f'env/{p}.webp', enc(x)[..., ::-1], [cv2.IMWRITE_WEBP_QUALITY, 90])
    else:
        a = alpha(d); c = x/np.maximum(a, 1e-3)[..., None]; e = np.dstack([enc(c)[..., ::-1], (a*255).astype(np.uint8)]); m = a < .02; q = e[..., :3].copy()
        for _ in range(3): bl = cv2.blur(q*(~m)[..., None].astype(np.uint8), (5, 5)); wt = cv2.blur((~m).astype(np.float32), (5, 5)); q = np.where(m[..., None], np.where(wt[..., None] > 0, bl/np.maximum(wt, 1e-3)[..., None], q).clip(0, 255), q).astype(np.uint8); m = m & (wt <= 0)
        e[..., :3] = q; cv2.imwrite(P+f'plates/{p}_{l}.webp', e, [cv2.IMWRITE_WEBP_QUALITY, 90])
    print(p, l, x.shape)
for a in sys.argv[1:]: one(*a.split('_'))
