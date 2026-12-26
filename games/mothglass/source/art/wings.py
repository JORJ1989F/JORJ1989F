# Stained-glass wings: outline, veins of lead, hammered glass. One drawing per moth.
# Produced by Jack Orville Rose Jr
import numpy as np, cv2, json, os
from lib_noise import fbm, vnoise
OUT = '/home/claude/mg/game/public/tex'; os.makedirs(OUT, exist_ok=True)
def hexc(h): return np.array([int(h[i:i+2], 16)/255 for i in (1, 3, 5)])
def smooth(pts, n=14):
    P = np.array(pts, float); m = len(P); out = []
    for i in range(m):
        a, b, c, d = P[i-1], P[i], P[(i+1) % m], P[(i+2) % m]
        for t in np.linspace(0, 1, n, endpoint=False): out.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
    return np.array(out)
def wing(N, outline, root, cols, veins=7, bands=(.35, .62, .84), eyes=(), seed=0, jag=0, wav=.05, lead=.0075, metal=0, zig=0, fan=1.0, rim=.011):
    """one wing on an NxN tile; x 0..1 outward, y up -.5...5. returns colour, alpha, lead mask, height"""
    pts = smooth(outline) if not jag else np.array(outline, float)
    if jag:
        r = np.random.RandomState(seed); q = []
        for i in range(len(pts)):
            a, b = pts[i], pts[(i+1) % len(pts)]; k = max(1, int(np.hypot(*(b-a))/.06))
            for t in range(k): w = a+(b-a)*t/k; w = w+r.randn(2)*jag*(0 if t == 0 and np.hypot(*(w-root)) < .1 else 1); q.append(w)
        pts = np.array(q)
    ip = np.stack([pts[:, 0]*N, (.5-pts[:, 1])*N], 1); S = 16
    mask = np.zeros((N, N), np.uint8); cv2.fillPoly(mask, [np.round(ip*S).astype(np.int32)], 255, cv2.LINE_AA, 4)
    X, Y = np.meshgrid((np.arange(N)+.5)/N, .5-(np.arange(N)+.5)/N); dx, dy = X-root[0], Y-root[1]
    n1 = fbm(X*5+seed, Y*5, 4, seed)-.5; ang = np.arctan2(dy, dx)+wav*n1*4; rad = np.hypot(dx, dy)
    a0, a1 = np.percentile(ang[mask > 128], [1, 99]); R = np.zeros(361); ai = np.clip(((ang-a0)/(a1-a0)*360), 0, 360).astype(int)
    mm = mask > 128; np.maximum.at(R, ai[mm], rad[mm]); R = np.convolve(np.pad(R, 12, 'edge'), np.ones(25)/25, 'valid'); rn = rad/np.maximum(R[ai], .02)
    u = np.clip((ang-a0)/(a1-a0), 0, .9999)**fan*veins; sec = np.floor(u).astype(int)
    r2 = rn+wav*n1*1.4+zig*(np.abs((u % 1)-.5)-.25)+.05*((sec % 2)-.5); band = np.digitize(r2, bands)
    # veins fork past the middle
    fork = (band >= max(1, len(bands)-1)); sub = np.where(fork, (np.floor(u*2)).astype(int) % 2, 0); lab = band*64+sec*2+sub+1
    nb = len(bands)+1; C = np.zeros((N, N, 3)); rs = np.random.RandomState(seed+5); J = rs.rand(4096)
    for b in range(nb):
        pal = cols[min(b, len(cols)-1)]; pal = pal if isinstance(pal, (list, tuple)) else [pal]; pc = np.array([hexc(c) for c in pal]); m = band == b; C[m] = pc[(sec[m]+sub[m]) % len(pc)]
    for k, (ex, ey, er, rings) in enumerate(eyes):
        d = np.hypot(X-ex, (Y-ey)*1.0)*(1+.10*n1); 
        for q, (f, col) in enumerate(rings): m = d < er*f; C[m] = hexc(col); lab[m] = 9000+k*10+q
    lab[~mm] = 0; L8 = lab.astype(np.float32); e = (np.abs(np.diff(L8, axis=0, prepend=L8[:1])) > 0)|(np.abs(np.diff(L8, axis=1, prepend=L8[:, :1])) > 0)
    d = cv2.distanceTransform((~e).astype(np.uint8), cv2.DIST_L2, 5)/N; ins = cv2.distanceTransform(mask, cv2.DIST_L2, 5)/N if False else cv2.distanceTransform((mask > 100).astype(np.uint8), cv2.DIST_L2, 5)/N
    lw = lead*(1.35-.6*np.clip(rn, 0, 1))*np.clip(.34+rn*2.0, 0, 1); ld = np.clip((lw-d)/(1.4/N)+.5, 0, 1); rimm = np.clip((rim-ins)/(1.4/N)+.5, 0, 1); LM = np.maximum(ld, rimm)
    # the glass itself: streaks, seeds, hammered skin, dark at the leads
    jit = J[(lab*37) % 4096]; streak = fbm(X*4+jit*9, Y*22+jit*5, 5, seed+2); mott = fbm(X*26, Y*26, 4, seed+3)
    C = C*(.62+.55*streak+.25*(jit-.5))[..., None]; C = C*(.80+.4*mott)[..., None]; C = C+(.25*np.clip(streak-.62, 0, 1)*1.6)[..., None]*(1-C)
    edge = np.clip((d-lw)/.016, 0, 1); C *= (.34+.66*edge**.6)[..., None]
    if metal: g = C.mean(-1, keepdims=True); C = C*(1-metal)+metal*g*np.array([.95, .98, 1.02])
    bub = cv2.GaussianBlur((np.random.RandomState(seed+9).rand(N, N) > .9992).astype(np.float32), (0, 0), N/700)*N/60
    H = np.where(LM > .5, .55+.75*np.sqrt(np.clip(1-(np.minimum(d/np.maximum(lw, 1e-6), np.where(rimm > .5, ins/rim*.9, 9))).clip(0, 1)**2, 0, 1)), .30*edge**.5+.16*mott+.10*fbm(X*60, Y*60, 3, seed+7)+.2*np.minimum(bub, 1))
    lc = np.array([.105, .11, .125])*(.6+.8*fbm(X*30, Y*30, 3, seed+4))[..., None]; C = C*(1-LM[..., None])+lc*LM[..., None]
    return C, mask/255., LM, H*mm
def over(a, b):
    """b laid over a"""
    m = b[1][..., None]; return a[0]*(1-m)+b[0]*m, np.maximum(a[1], b[1]), a[2]*(1-b[1])+b[2]*b[1], np.where(b[1] > .5, b[3]+.25, a[3])
def pack(w, k):
    C, A, L, H = w; N = C.shape[0]; H = cv2.GaussianBlur(H.astype(np.float32), (0, 0), max(.6, N/1400)); gx = cv2.Sobel(H, cv2.CV_32F, 1, 0, ksize=3)*N/1024*k; gy = cv2.Sobel(H, cv2.CV_32F, 0, 1, ksize=3)*N/1024*k; n = np.stack([-gx, gy, np.ones_like(gx)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
    # bleed colour past the edge so the rim never shows a halo
    m = (A > .02).astype(np.uint8); C2 = C.copy(); inv = cv2.distanceTransformWithLabels(1-m, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)[1]; ys, xs = np.where(m > 0); lut = np.zeros(inv.max()+1, int); lut[inv[ys, xs]] = np.arange(len(ys)); q = lut[inv]; C2 = C[ys[q], xs[q]]
    return np.clip(C2, 0, 1), A, L, n*.5+.5
FORE = [(0, .03), (.10, .14), (.38, .36), (.70, .46), (.93, .44), (.97, .34), (.86, .16), (.70, .02), (.40, -.02), (.12, -.02)]; HIND = [(0, .0), (.16, .02), (.46, .03), (.68, -.06), (.72, -.22), (.58, -.38), (.36, -.42), (.18, -.30), (.05, -.12)]
def two(N, f, h, fk, hk): return over(wing(N, h, (0, 0), **hk), wing(N, f, (0, .03), **fk))
def eye(x, y, r, *c): return (x, y, r, [(1, c[0]), (.72, c[1]), (.42, c[2])]+([(.18, c[3])] if len(c) > 3 else []))
def types(N):
    T = {}
    T['pane'] = two(N, FORE, HIND, dict(cols=['#7a2d0c', ['#e8961e', '#f6b43a'], ['#ffd34d', '#f08a1c'], ['#2f6fd0', '#1d4fa8']], veins=6, eyes=[eye(.62, .25, .075, '#12306e', '#58c4f2', '#ffe89a')], seed=1), dict(cols=['#8c2f10', ['#f0a02a', '#ffc648'], ['#1f63c4', '#3a8be0']], bands=(.4, .75), veins=6, eyes=[eye(.42, -.20, .07, '#12306e', '#58c4f2', '#ffe89a')], seed=2))
    T['lancet'] = two(N, [(0, .10), (.18, .22), (.52, .40), (.94, .49), (.98, .45), (.72, .24), (.42, .08), (.12, .0)], [(0, .05), (.16, .02), (.30, -.10), (.34, -.30), (.26, -.48), (.20, -.47), (.10, -.24), (.02, -.05)], dict(cols=['#4d0818', ['#d11a3a', '#f0405a'], ['#ff8aa0', '#e42048'], ['#ffd9b0', '#ff6b6b']], veins=5, seed=3, zig=.12), dict(cols=['#6a0c22', ['#f0405a', '#c0102e'], ['#ffd9b0', '#ff8aa0']], bands=(.45, .8), veins=4, seed=4))
    T['shutter'] = two(N, [(0, .10), (.14, .30), (.42, .44), (.72, .46), (.80, .30), (.80, .02), (.62, -.05), (.2, -.03)], [(0, .06), (.2, .05), (.62, .02), (.78, -.06), (.78, -.32), (.58, -.45), (.28, -.42), (.08, -.22)], dict(cols=['#07382f', ['#0f7a63', '#13967a'], ['#2ec29a', '#0f7a63'], ['#9be8c4', '#2ec29a']], veins=5, lead=.013, rim=.022, seed=5, wav=.02), dict(cols=['#07382f', ['#13967a', '#0b5c4c'], ['#7fe0bb', '#2ec29a']], bands=(.45, .78), veins=5, lead=.013, rim=.022, seed=6, wav=.02))
    T['censer'] = two(N, [(0, .05), (.12, .24), (.36, .42), (.62, .42), (.76, .26), (.70, .06), (.46, -.02), (.14, -.02)], [(0, .02), (.2, .0), (.52, .0), (.70, -.12), (.66, -.32), (.46, -.44), (.24, -.38), (.08, -.16)], dict(cols=['#2a0f52', ['#6b2fc0', '#8a46e0'], ['#c79af5', '#6b2fc0'], ['#f2b632', '#ffd866']], veins=6, eyes=[eye(.44, .22, .10, '#f2b632', '#2a0f52', '#ff8b2e', '#fff0b0')], seed=7), dict(cols=['#2a0f52', ['#8a46e0', '#53209c'], ['#ffd866', '#f2b632']], bands=(.42, .8), veins=6, eyes=[eye(.42, -.20, .09, '#f2b632', '#2a0f52', '#ff8b2e', '#fff0b0')], seed=8))
    T['diptych'] = two(N, FORE, [(0, .0), (.16, .02), (.46, .03), (.60, -.08), (.56, -.24), (.66, -.44), (.56, -.47), (.38, -.36), (.16, -.28), (.04, -.12)], dict(cols=['#d9dee6', ['#f2f4f7', '#c4d0de'], ['#9fb6cf', '#e6edf5'], ['#f7f0dc', '#c9b98e']], veins=7, seed=9, eyes=[eye(.68, .30, .06, '#8a6d2a', '#fff3c4', '#5a7898')]), dict(cols=['#d9dee6', ['#c4d0de', '#f2f4f7'], ['#f7f0dc', '#c9b98e']], bands=(.45, .78), veins=6, seed=10))
    T['rime'] = two(N, [(0, .05), (.20, .30), (.44, .34), (.60, .49), (.74, .36), (.97, .36), (.80, .18), (.86, .02), (.52, .02), (.14, -.02)], [(0, .0), (.26, .0), (.56, -.02), (.72, -.20), (.54, -.22), (.52, -.46), (.34, -.30), (.18, -.40), (.08, -.14)], dict(cols=['#3f7fa8', ['#bfe6f5', '#8fcbe6'], ['#eefaff', '#bfe6f5'], ['#ffffff', '#a8dcf0']], veins=6, jag=.008, seed=11, zig=.2), dict(cols=['#3f7fa8', ['#a8dcf0', '#e0f5fc'], ['#ffffff', '#bfe6f5']], bands=(.4, .75), veins=5, jag=.008, seed=12, zig=.2))
    T['prism'] = two(N, [(0, .06), (.30, .30), (.92, .47), (.80, .22), (.70, .0), (.3, -.02)], [(0, .02), (.34, .0), (.68, -.04), (.60, -.26), (.44, -.47), (.2, -.24)], dict(cols=['#f4f7ff', '#ff4a4a', '#ff9d2e', '#ffe14d', '#3fd07a', '#3a8bff', '#9a4dff'], bands=(.3, .44, .56, .68, .79, .9), veins=3, seed=13, wav=.0, lead=.006), dict(cols=['#f4f7ff', '#9a4dff', '#3a8bff', '#3fd07a', '#ffe14d', '#ff4a4a'], bands=(.32, .48, .62, .76, .9), veins=3, seed=14, wav=0, lead=.006))
    T['gleaner'] = two(N, [(0, .04), (.14, .20), (.40, .36), (.74, .40), (.66, .30), (.92, .26), (.74, .18), (.84, .06), (.50, .0), (.14, -.02)], [(0, .0), (.2, .01), (.5, .0), (.64, -.12), (.50, -.18), (.60, -.32), (.42, -.30), (.40, -.47), (.24, -.32), (.08, -.14)], dict(cols=['#1e2b10', ['#4c6b1f', '#6f8f2c'], ['#b8a030', '#5a7a24'], ['#e8cf5a', '#8a9a34']], veins=6, seed=15, eyes=[eye(.42, .20, .065, '#1e2b10', '#ffd23a', '#101408')]), dict(cols=['#1e2b10', ['#6f8f2c', '#3e5a1a'], ['#e8cf5a', '#b8a030']], bands=(.45, .78), veins=5, seed=16))
    T['mirror'] = two(N, [(0, .06), (.16, .28), (.44, .44), (.78, .48), (.90, .34), (.78, .10), (.46, .0), (.14, -.02)], [(0, .02), (.2, .0), (.56, -.02), (.72, -.18), (.60, -.38), (.34, -.45), (.14, -.24)], dict(cols=['#8f98a6', ['#e6ebf2', '#b9c3d0'], ['#cfd8e4', '#f4f7fb'], ['#aeb9c8', '#e6ebf2']], veins=5, seed=17, metal=.8, eyes=[eye(.50, .24, .08, '#5b6878', '#ffffff', '#8fd8ff')]), dict(cols=['#8f98a6', ['#cfd8e4', '#f4f7fb'], ['#aeb9c8', '#e6ebf2']], bands=(.45, .78), veins=5, seed=18, metal=.8))
    T['cinder'] = two(N, [(0, .05), (.18, .24), (.40, .30), (.64, .46), (.72, .32), (.88, .30), (.70, .12), (.58, .10), (.40, -.01), (.12, -.02)], [(0, .0), (.22, .0), (.44, -.06), (.62, -.22), (.44, -.24), (.40, -.40), (.24, -.30), (.08, -.16)], dict(cols=['#ffb347', ['#ff5a1a', '#d62a08'], ['#ff8c2e', '#a81a06'], ['#5c0f08', '#ff4a14']], veins=7, jag=.014, seed=19, lead=.010), dict(cols=['#ffb347', ['#ff5a1a', '#a81a06'], ['#5c0f08', '#ff7a24']], bands=(.4, .75), veins=6, jag=.014, seed=20, lead=.010))
    T['mote'] = two(N, [(0, .08), (.26, .34), (.62, .36), (.74, .18), (.5, .02), (.14, -.02)], [(0, .02), (.3, .0), (.56, -.10), (.46, -.32), (.22, -.32)], dict(cols=['#ffffff', ['#f2f6ff', '#dfe8fa'], ['#ffffff', '#e8eefc']], bands=(.4, .75), veins=4, seed=21, lead=.012, rim=.018), dict(cols=['#ffffff', ['#f2f6ff', '#dfe8fa']], bands=(.5,), veins=4, seed=22, lead=.012, rim=.018))
    T['foreman'] = two(N, FORE, HIND, dict(cols=['#3a1c08', ['#c98a1c', '#8f3a10'], ['#f2c14e', '#b8541a'], ['#d9e6f2', '#7fb2d9'], ['#1b3a6b', '#2a5a9c']], bands=(.25, .48, .68, .86), veins=9, seed=23, eyes=[eye(.60, .24, .095, '#1b3a6b', '#f2c14e', '#b3261e', '#fff3c4'), eye(.32, .13, .045, '#1b3a6b', '#f2c14e', '#b3261e')]), dict(cols=['#3a1c08', ['#f2c14e', '#b8541a'], ['#7fb2d9', '#d9e6f2'], ['#1b3a6b', '#2a5a9c']], bands=(.3, .58, .82), veins=9, seed=24, eyes=[eye(.42, -.20, .085, '#1b3a6b', '#f2c14e', '#b3261e', '#fff3c4')]))
    T['oldrime'] = two(N, [(0, .05), (.16, .30), (.36, .34), (.46, .49), (.62, .40), (.78, .49), (.84, .34), (.99, .28), (.82, .14), (.84, .0), (.5, .02), (.14, -.02)], [(0, .0), (.26, .0), (.62, -.02), (.80, -.16), (.62, -.20), (.70, -.38), (.50, -.32), (.46, -.49), (.32, -.34), (.18, -.44), (.08, -.14)], dict(cols=['#1f5f8a', ['#7cc4e4', '#4a9cc6'], ['#d6f2fc', '#7cc4e4'], ['#ffffff', '#a8dcf0'], ['#c9f0ff', '#ffffff']], bands=(.25, .48, .68, .86), veins=9, jag=.007, seed=25, zig=.18), dict(cols=['#1f5f8a', ['#a8dcf0', '#4a9cc6'], ['#ffffff', '#bfe6f5'], ['#e0f5fc', '#ffffff']], bands=(.3, .58, .82), veins=8, jag=.007, seed=26, zig=.18))
    T['sister'] = two(N, [(0, .06), (.14, .26), (.40, .44), (.72, .49), (.96, .42), (.86, .22), (.66, .06), (.40, .0), (.12, -.02)], [(0, .02), (.2, .0), (.50, -.02), (.62, -.16), (.50, -.30), (.56, -.49), (.44, -.47), (.30, -.32), (.12, -.20)], dict(cols=['#6b7686', ['#e6ebf2', '#a9b6c8'], ['#ffd9ec', '#d9e6ff'], ['#f4f7fb', '#b9c3d0']], veins=8, seed=27, metal=.45, eyes=[eye(.62, .28, .08, '#3b4654', '#ffffff', '#ff8ac0', '#ffffff')]), dict(cols=['#6b7686', ['#cfd8e4', '#f4f7fb'], ['#d9e6ff', '#ffd9ec']], bands=(.45, .78), veins=7, seed=28, metal=.45))
    return T
ORDER = ['pane', 'lancet', 'shutter', 'censer', 'diptych', 'rime', 'prism', 'gleaner', 'mirror', 'cinder', 'mote', 'foreman', 'oldrime', 'sister']
def bosses(N):
    B = {}
    B['saltwing'] = two(N, [(0, .06), (.12, .22), (.34, .40), (.66, .49), (.90, .47), (.985, .38), (.97, .28), (.86, .22), (.74, .06), (.44, -.02), (.12, -.02)], [(0, .0), (.18, .02), (.52, .0), (.74, -.08), (.80, -.24), (.68, -.40), (.44, -.48), (.22, -.38), (.06, -.14)],
        dict(cols=['#4a1408', ['#b3361a', '#8c2210'], ['#e8762a', '#f29a3c'], ['#f7dba0', '#e8b45a'], ['#7a3414', '#c45a22'], ['#f7e6c0', '#d99a4a']], bands=(.18, .36, .52, .70, .86), veins=13, seed=41, lead=.0042, rim=.007, wav=.05, eyes=[(.56, .20, .085, [(1, '#f7e6c0'), (.84, '#12324f'), (.60, '#f7e6c0'), (.5, '#7fc4d9')]), eye(.93, .40, .030, '#1a1210', '#d9402a', '#f7e6c0')]), dict(cols=['#4a1408', ['#8c2210', '#c4481e'], ['#f29a3c', '#e8762a'], ['#f7dba0', '#fff0cc'], ['#123a5c', '#1f5f8a']], bands=(.22, .46, .66, .84), veins=12, seed=42, lead=.0042, rim=.007, eyes=[(.44, -.20, .080, [(1, '#f7e6c0'), (.84, '#12324f'), (.60, '#f7e6c0'), (.5, '#7fc4d9')])]))
    B['choir'] = two(N, [(0, .16), (.12, .30), (.34, .43), (.62, .485), (.80, .44), (.74, .32), (.56, .20), (.30, .12), (.08, .10)], [(0, .12), (.18, .13), (.42, .15), (.58, .08), (.54, -.04), (.42, -.12), (.40, -.24), (.50, -.38), (.54, -.485), (.44, -.485), (.30, -.36), (.24, -.20), (.12, -.06)],
        dict(cols=['#f4e9c8', ['#7fd6a8', '#a9ecc6'], ['#d9f7dc', '#7fd6a8'], ['#4fb58a', '#c4f2d4'], ['#f2c14e', '#d99a2e']], bands=(.22, .46, .70, .88), veins=11, seed=43, lead=.0045, rim=.008, eyes=[eye(.50, .33, .055, '#6b1f4a', '#ffe89a', '#e2487f', '#ffffff')]), dict(cols=['#f4e9c8', ['#a9ecc6', '#7fd6a8'], ['#4fb58a', '#d9f7dc'], ['#f2c14e', '#fff0b0']], bands=(.3, .58, .84), veins=9, seed=44, lead=.0045, rim=.008, eyes=[eye(.34, .03, .055, '#6b1f4a', '#ffe89a', '#e2487f', '#ffffff')]))
    B['emperor'] = two(N, [(0, .08), (.10, .20), (.34, .32), (.70, .46), (.97, .49), (.99, .45), (.86, .32), (.80, .24), (.66, .16), (.60, .08), (.40, .0), (.12, -.04)], [(0, .0), (.18, .0), (.46, -.02), (.62, -.10), (.60, -.22), (.52, -.28), (.50, -.40), (.36, -.42), (.18, -.32), (.05, -.14)],
        dict(cols=['#02131f', ['#0b3b52', '#0a2b44'], ['#13708a', '#0b4f66'], ['#5fd0d0', '#13708a'], ['#0a2b44', '#1a8a9c'], ['#d9f7f0', '#5fd0d0']], bands=(.16, .34, .52, .70, .87), veins=13, seed=45, lead=.0048, rim=.008, eyes=[(.40, .15, .06, [(1, '#b08430'), (.78, '#ffe89a'), (.6, '#f08a1c')]), (.62, .29, .045, [(1, '#b08430'), (.78, '#ffe89a'), (.6, '#f08a1c')]), (.78, .39, .030, [(1, '#b08430'), (.78, '#ffe89a')])]), dict(cols=['#02131f', ['#0b4f66', '#0a2b44'], ['#1a8a9c', '#5fd0d0'], ['#7a1f3a', '#c23a5a']], bands=(.3, .58, .82), veins=11, seed=46, lead=.0048, rim=.008, eyes=[(.36, -.18, .06, [(1, '#b08430'), (.78, '#ffe89a'), (.6, '#f08a1c')])]))
    ks = ['#d8281c', '#ffe14d', '#1c5fd6', '#0fa58c', '#f0643c', '#7a35c8', '#efe6d2', '#e2487f', '#4fb6f0']
    B['kite'] = wing(N, [(0, .16), (.30, .30), (.70, .40), (.98, .42), (.90, .22), (.86, .02), (.66, -.06), (.62, -.16), (.40, -.18), (.34, -.30), (.10, -.30), (0, -.22)], (0, .1), cols=[ks[:5], ks[3:8], ks[1:7], ks], bands=(.25, .48, .72), veins=8, seed=47, lead=.007, rim=.014, wav=.01)
    return B
def save(name, w, k, q=90):
    C, A, L, n = pack(w, k); a = np.dstack([C[..., ::-1], A]); cv2.imwrite(f'{OUT}/{name}.webp', (a*255+.5).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, q]); b = np.dstack([L, n[..., 1], n[..., 0]]); return (b*255+.5).astype(np.uint8)
if __name__ == '__main__':
    cell = 1024; A = np.zeros((4096, 4096, 4), np.uint8); B = np.zeros((4096, 4096, 3), np.uint8); B[...] = (0, 128, 128)
    import sys
    T = types(cell) if len(sys.argv) < 2 or sys.argv[1] == "all" else {}
    for i, n in enumerate(ORDER if T else []):
        C, a, L, nn = pack(T[n], 5.0); y, x = divmod(i, 4); s = np.s_[y*cell:(y+1)*cell, x*cell:(x+1)*cell]; A[s] = (np.dstack([C[..., ::-1], a])*255+.5).astype(np.uint8); B[s] = (np.dstack([L, nn[..., 1], nn[..., 0]])*255+.5).astype(np.uint8)
    if T: cv2.imwrite(OUT+'/wings.webp', A, [cv2.IMWRITE_WEBP_QUALITY, 90]); cv2.imwrite(OUT+'/wings_n.webp', cv2.resize(B, (2048, 2048), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 88])
    if T: cv2.imwrite(OUT+'/wings_half.webp', cv2.resize(A, (2048, 2048), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 88])
    for n, w in bosses(2048).items(): b = save('b_'+n, w, 5.0); cv2.imwrite(f'{OUT}/b_{n}_n.webp', cv2.resize(b, (1024, 1024), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 88])
    json.dump(ORDER, open('../game/src/data/wings.json', 'w'))
