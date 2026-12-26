# Seamless surfaces for the models, 512 px a metre or more. Produced by Jack Orville Rose Jr
import numpy as np, cv2, sys
OUT = '/home/claude/mg/game/public/tex/'; N = 1024; rs = np.random.RandomState(3)
fy, fx = np.meshgrid(np.fft.fftfreq(N)*N, np.fft.fftfreq(N)*N, indexing='ij')
def sn(beta=2.0, lo=1, hi=400, sx=1, sy=1):
    f = np.sqrt((fx*sx)**2+(fy*sy)**2); a = np.where((f >= lo) & (f <= hi), 1/np.maximum(f, 1)**(beta/2), 0); z = np.fft.ifft2(a*np.exp(2j*np.pi*rs.rand(N, N))).real; z -= z.mean(); return z/z.std()
S = lambda x, a, b: np.clip((x-a)/(b-a), 0, 1)**2*(3-2*np.clip((x-a)/(b-a), 0, 1))
H = lambda h: np.array([int(h[i:i+2], 16)/255 for i in (1, 3, 5)])
def mix(a, b, t): return a*(1-t[..., None])+b*t[..., None]
U, V = np.meshgrid(np.arange(N)/N, np.arange(N)/N)
def save(name, col, h, rough, k):
    pad = 8; q = np.pad(h, pad, 'wrap').astype(np.float32); gx = cv2.Sobel(q, cv2.CV_32F, 1, 0, ksize=3)[pad:-pad, pad:-pad]*k; gy = cv2.Sobel(q, cv2.CV_32F, 0, 1, ksize=3)[pad:-pad, pad:-pad]*k; n = np.stack([-gx, gy, np.ones_like(gx)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
    w = lambda f, im, s=N: cv2.imwrite(OUT+f, cv2.resize((np.clip(im, 0, 1)*255+.5).astype(np.uint8), (s, s), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 86])
    w(f't_{name}_c.webp', col[..., ::-1]); w(f't_{name}_n.webp', (n*.5+.5)[..., ::-1]); r = np.clip(rough, .04, 1); w(f't_{name}_r.webp', np.dstack([r]*3), 512)
def scratches(n, L=.25, w=1):
    m = np.zeros((N, N), np.float32)
    for _ in range(n):
        x, y = rs.rand(2)*N; a = rs.rand()*6.28; l = rs.rand()*L*N; 
        for ox in (-N, 0, N):
            for oy in (-N, 0, N): cv2.line(m, (int(x+ox), int(y+oy)), (int(x+ox+l*np.cos(a)), int(y+oy+l*np.sin(a))), float(rs.uniform(.3, 1)), w, cv2.LINE_AA)
    return m
n1, n2, n3 = sn(2.4, 2), sn(1.6, 12), sn(.6, 60)
sc = scratches(170)
g = S(n1+.4*n2, .5, 1.6); save('brass', mix(mix(H('#c69a4c'), H('#9a6d2c'), S(n1, -.8, 1.4)), H('#3f3a22'), g*.75), .25*n2-.6*sc-.5*g+.06*n3, .24+.10*S(n2, -1, 1)+.35*g+.12*sc, .20)
r = S(n1+.35*n2, .9, 1.7); save('iron', mix(mix(H('#4a4c50'), H('#2c2e32'), S(n2, -1, 1)), H('#7a3a18'), r*.8), .5*n2+.35*n3+.5*r, .48+.14*S(n2, -1, 1)+.34*r, .30)
save('steel', mix(H('#b9bfc6'), H('#7d848c'), S(n1, -1, 1.2)), .15*sn(1, 20, 400, .1, 2)-.4*sc, .24+.12*S(n1, -1, 1)+.1*sc, .16)
save('lead', mix(H('#6d7278'), H('#3e4247'), S(n1+.3*n2, -1, 1)), .6*n2+.35*n1+.25*n3-.4*sc, .46+.2*S(n2, -1, 1), .24)
def oak(name, a, b, c):
    gr = sn(1.7, 4, 420, .10, 1.0); ring = np.sin(2*np.pi*(V*9+.35*sn(3, 1, 6, .3, 1))); fine = sn(.8, 40, 500, .05, 1); k = .5*ring+.7*gr; cr = S(-fine-.4*gr, 1.5, 2.6); save(name, mix(mix(H(a), H(b), S(k, -1.2, 1.3)), H(c), np.clip(cr*.85+.25*S(n1, .4, 1.6), 0, 1)), .5*gr+.5*fine-1.4*cr, .42+.18*S(gr, -1, 1)+.2*cr, .30)
oak('oak', '#8a5a32', '#59341a', '#24130a'); oak('oakdark', '#4e3726', '#2f2016', '#120c08')
def stone(name, a, b, c, sp): 
    k = sn(2.2, 3); pit = S(-sn(1.2, 30, 260), 1.3, 2.4); save(name, mix(mix(mix(H(a), H(b), S(k, -1, 1.2)), H(c), .55*S(sn(2.6, 2), .4, 1.6)), H(sp), .35*S(n3, .8, 2)), .9*k+.7*n2+.4*n3-1.5*pit, .72+.16*S(n2, -1, 1), .34)
stone('granite', '#7c8088', '#565a62', '#33373d', '#a9adb4'); stone('limestone', '#b3a68e', '#8f836e', '#5d5546', '#cfc4ad')
save('snow', mix(H('#eef4fb'), H('#c9d8ea'), S(sn(2.4, 3), -1, 1.5)), 1.0*sn(2.3, 4, 60)+.35*n3, .62+.2*S(n3, -1, 1), .26)
ck = np.abs(sn(2.6, 3, 60)); cr = 1-S(ck, .0, .06); save('ice', mix(mix(H('#a9d6e8'), H('#5fa3c2'), S(sn(2.4, 2), -1, 1.2)), H('#f0fbff'), .6*cr), .8*sn(2.4, 3, 90)+.12*n3+.5*cr, .10+.18*S(n2, -.5, 1.5)+.25*cr, .22)
def plates():
    x, y = (U*2) % 1, (V*2) % 1; e = np.minimum(np.minimum(x, 1-x), np.minimum(y, 1-y)); seam = 1-S(e, .0, .018); rv = np.zeros((N, N))
    for ex, ey in ((x, y),): d = np.minimum(np.hypot(((ex*8) % 1-.5)/8, np.minimum(np.abs(ey-.06), np.abs(ey-.94))), np.hypot(((ey*8) % 1-.5)/8, np.minimum(np.abs(ex-.06), np.abs(ex-.94)))); rv = np.sqrt(np.clip(1-(d/.014)**2, 0, 1))
    r = S(n1+.4*n2+1.2*seam, .7, 1.7); save('hullplate', mix(mix(H('#27404a'), H('#1a2c34'), S(n2, -1, 1)), H('#8a4420'), r*.8), 7*rv-7*seam+.4*n2+.5*r+.3*n3, .42+.4*r+.1*S(n2, -1, 1), .20)
plates()
tw = np.sin(2*np.pi*(U*24+V*24)); save('rope', mix(H('#9c8258'), H('#5b472c'), S(-tw+.5*n2, -1, 1.2)), 2.2*tw+.8*n3, np.full((N, N), .88), .32)
# soft toy pile: short tufts leaning every way
tuft = sn(.9, 40, 300, 1.4, .7)+.7*sn(1.2, 14, 70); save('plush', np.clip(.80+.17*tuft[..., None]*.6*np.ones(3), 0, 1), 1.6*tuft, .90+.05*n3*.2, .36)
# knitted wool: rows of little v stitches
kx, ky = (U*20) % 1, V*22; v = np.abs(kx-.5)*2; row = (ky+v*.55) % 1; kn = np.sin(np.pi*row)*(.5+.5*np.sin(np.pi*np.clip(v*1.0, 0, 1)))*(1-np.exp(-(v/.12)**2)*.8); save('knit', np.clip((.45+.62*kn+.05*n3)[..., None]*np.ones(3), 0, 1), 8*kn+.5*n3, np.full((N, N), .92), .30)
save('oilskin', np.clip((.93+.05*n1)[..., None]*np.ones(3), 0, 1), 1.0*sn(2.6, 4, 40)+.10*n3, .30+.12*S(n2, -1, 1), .16)
print('textures ok')
