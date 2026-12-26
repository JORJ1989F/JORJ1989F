# Every surface in the game, packed as two sheets of 1 m tiles. Produced by Jack Orville Rose Jr
import numpy as np, cv2
OUT = '../game/public/tex/'; N = 1024; rs = np.random.RandomState(8)
fy, fx = np.meshgrid(np.fft.fftfreq(N)*N, np.fft.fftfreq(N)*N, indexing='ij')
def sn(beta=2.0, lo=1, hi=400, sx=1, sy=1):
    f = np.sqrt((fx*sx)**2+(fy*sy)**2); a = np.where((f >= lo) & (f <= hi), 1/np.maximum(f, 1)**(beta/2), 0); z = np.fft.ifft2(a*np.exp(2j*np.pi*rs.rand(N, N))).real; z -= z.mean(); return z/z.std()
def S(x, a, b): t = np.clip((x-a)/(b-a), 0, 1); return t*t*(3-2*t)
H = lambda h: np.array([int(h[i:i+2], 16)/255 for i in (1, 3, 5)])
def mix(a, b, t): return a*(1-t[..., None])+b*t[..., None]
U, V = np.meshgrid(np.arange(N)/N, np.arange(N)/N); C, R = [], []
def save(col, h, rough, k):
    pad = 8; q = np.pad(h, pad, 'wrap').astype(np.float32); gx = cv2.Sobel(q, cv2.CV_32F, 1, 0, ksize=3)[pad:-pad, pad:-pad]*k; gy = cv2.Sobel(q, cv2.CV_32F, 0, 1, ksize=3)[pad:-pad, pad:-pad]*k; l = np.sqrt(gx**2+gy**2+1); C.append(np.clip(col, 0, 1)); R.append(np.stack([-gx/l*.5+.5, gy/l*.5+.5, np.clip(rough, .03, 1)], -1))
def cells(n, warp=.0):
    p = rs.rand(n, 2)*N; wx, wy = sn(2.6, 2, 40)*warp*N, sn(2.6, 2, 40)*warp*N; d1 = np.full((N, N), 1e9); d2 = d1.copy(); x, y = U*N+wx, V*N+wy
    for px, py in p:
        dx = np.abs(x-px) % N; dx = np.minimum(dx, N-dx); dy = np.abs(y-py) % N; dy = np.minimum(dy, N-dy); d = np.hypot(dx, dy); m = d < d1; d2 = np.where(m, d1, np.minimum(d2, d)); d1 = np.where(m, d, d1)
    return d1, d2
n1, n2, n3 = sn(2.4, 2), sn(1.6, 12), sn(.6, 60)
def scr(n, L=.25):
    m = np.zeros((N, N), np.float32)
    for _ in range(n):
        x, y = rs.rand(2)*N; a = rs.rand()*6.28; l = rs.rand()*L*N
        for ox in (-N, 0, N):
            for oy in (-N, 0, N): cv2.line(m, (int(x+ox), int(y+oy)), (int(x+ox+l*np.cos(a)), int(y+oy+l*np.sin(a))), float(rs.uniform(.3, 1)), 1, cv2.LINE_AA)
    return m
sc = scr(170)
# 0 steel 1 brass 2 cabinet wood 3 dark wood 4 plate 5 knit 6 rope 7 rock 8 moss 9 sand 10 smooth 11 snow 12 ice 13 basalt 14 crust 15 bark 16 paint 17 leaf 18 cloud 19 felt
save(mix(H('#b9bfc6'), H('#7d848c'), S(n1, -1, 1.2)), .15*sn(1, 20, 400, .1, 2)-.4*sc, .26+.12*S(n1, -1, 1)+.1*sc, .16)
g = S(n1+.4*n2, .5, 1.6); save(mix(mix(H('#cda24e'), H('#a0722e'), S(n1, -.8, 1.4)), H('#4a4326'), g*.6), .25*n2-.6*sc-.5*g+.06*n3, .22+.10*S(n2, -1, 1)+.32*g+.12*sc, .20)
def oak(a, b, c, gl):
    gr = sn(1.7, 4, 420, .10, 1.0); ring = np.sin(2*np.pi*(V*9+.35*sn(3, 1, 6, .3, 1))); fine = sn(.8, 40, 500, .05, 1); k = .5*ring+.7*gr; cr = S(-fine-.4*gr, 1.6, 2.7); save(mix(mix(H(a), H(b), S(k, -1.2, 1.3)), H(c), np.clip(cr*.8+.2*S(n1, .4, 1.6), 0, 1)), .35*gr+.35*fine-1.2*cr, gl+.16*S(gr, -1, 1)+.2*cr, .26)
oak('#a8693a', '#74401f', '#2a150b', .30); oak('#5a3f2b', '#38261a', '#140d08', .40)
x, y = (U*2) % 1, (V*2) % 1; e = np.minimum(np.minimum(x, 1-x), np.minimum(y, 1-y)); seam = 1-S(e, .0, .016); d = np.minimum(np.hypot(((x*8) % 1-.5)/8, np.minimum(abs(y-.06), abs(y-.94))), np.hypot(((y*8) % 1-.5)/8, np.minimum(abs(x-.06), abs(x-.94)))); rv = np.sqrt(np.clip(1-(d/.013)**2, 0, 1)); r = S(n1+.4*n2+1.2*seam, .8, 1.8)
save(mix(mix(H('#b8b4a8'), H('#96928a'), S(n2, -1, 1)), H('#7a5a3c'), r*.7), 7*rv-7*seam+.4*n2+.5*r+.3*n3, .42+.35*r+.1*S(n2, -1, 1), .20)
kx, ky = (U*20) % 1, V*22; v = np.abs(kx-.5)*2; row = (ky+v*.55) % 1; kn = np.sin(np.pi*row)*(.5+.5*np.sin(np.pi*np.clip(v, 0, 1)))*(1-np.exp(-(v/.12)**2)*.8); save((.45+.55*kn+.05*n3)[..., None]*np.ones(3), 8*kn+.5*n3, np.full((N, N), .92), .30)
tw = np.sin(2*np.pi*(U*24+V*24)); save(mix(H('#b89a68'), H('#6b5434'), S(-tw+.5*n2, -1, 1.2)), 2.2*tw+.8*n3, np.full((N, N), .88), .32)
def ridged(b, lo, hi): z = 1-np.abs(sn(b, lo, hi)); return z
k = sn(2.3, 2); d1, d2 = cells(60, .03); cr = 1-S(d2-d1, 1, 9); hh = .9*k+1.1*ridged(2.0, 4, 200)+.4*n3-1.8*cr; save(mix(mix(H('#8d877b'), H('#5b564d'), S(k+.4*n2, -1.2, 1.3)), H('#2f2b26'), np.clip(cr*.8+.4*S(-hh, 1, 2.5), 0, 1)), hh, .74+.16*S(n2, -1, 1), .30)
t1 = sn(.9, 30, 300)+.8*sn(1.4, 10, 60); k = sn(2.4, 2, 60); save(mix(mix(H('#7f9a34'), H('#3f5c1c'), S(t1*.6+k*.7, -1.3, 1.3)), H('#b8a848'), .5*S(sn(2.0, 5), .9, 2.0)), 1.5*t1+1.4*k, .88+.06*S(n3, -1, 1), .30)
rp = np.sin(2*np.pi*(V*17+.25*sn(3, 1, 9)))*.5+.5; save(mix(mix(H('#dcb985'), H('#b98f58'), S(-rp*1.4+.6*n1, -1.4, 1)), H('#8a6238'), .25*S(n3, 1, 2.4)), 3.0*rp+.5*n3+.4*n2, .80+.1*S(n3, -1, 1), .24)
save(mix(H('#e8f2f2'), H('#c4d6d8'), S(n1, -1, 1.4)), .3*sn(2.6, 3, 30), .06+.05*S(n2, 0, 2), .10)
save(mix(H('#f2f6fb'), H('#cddbec'), S(sn(2.4, 3), -1, 1.5)), 1.0*sn(2.3, 4, 60)+.35*n3, .58+.2*S(n3, -1, 1), .26)
ck = np.abs(sn(2.6, 3, 60)); cr = 1-S(ck, .0, .05); save(mix(mix(H('#b4dcec'), H('#6aaccb'), S(sn(2.4, 2), -1, 1.2)), H('#f3fbff'), .6*cr), .8*sn(2.4, 3, 90)+.12*n3+.5*cr, .10+.18*S(n2, -.5, 1.5)+.25*cr, .22)
d1, d2 = cells(90, .02); cr = 1-S(d2-d1, 2, 14); k = sn(2.2, 3); pit = S(-sn(1.2, 40, 260), 1.2, 2.2); save(mix(mix(H('#5b5654'), H('#383433'), S(k, -1, 1.2)), H('#1a1716'), np.clip(cr+pit*.5, 0, 1)), .8*k-3*cr+.6*n2+.4*n3-1.2*pit, .70+.16*S(n2, -1, 1), .30)
d1, d2 = cells(38, .035); e = d2-d1; cr = 1-S(e, 2, 26); save(mix(mix(H('#4a4340'), H('#2a2523'), S(n1+.3*n2, -1, 1.2)), H('#1a0d08'), cr*.8), .7*n1+.8*n2+.4*n3-4*cr, .80-.0*cr, .30); CR = 1-S(e, 1, 9)
gr = sn(1.6, 4, 300, 1.0, .12); save(mix(H('#8a6a4a'), H('#4a3524'), S(gr+.3*n2, -1.2, 1.2)), 2.4*gr+.6*n2, .85+.08*S(n2, -1, 1), .32)
chip = S(n1*.6+n2*.7+.5*n3, 1.9, 2.3); save(mix(H('#d8d4cc')*(1+.06*n1[..., None]), H('#6e675e'), chip), -.8*chip+.12*n2+.05*n3, .36+.35*chip+.06*S(n2, -1, 1), .16)
vn = np.minimum(np.abs(((U*4) % 1)-.5), np.abs((((V*8+np.abs(((U*4) % 1)-.5)*3)) % 1)-.5)*.5); save(mix(H('#8cb04a'), H('#54762a'), S(n1+.4*n2, -1, 1))*(1+.5*S(-vn, -.05, 0))[..., None], -2*S(-vn, -.05, 0)+.4*n2, .55+.1*S(n2, -1, 1), .25)
save(mix(H('#ffffff'), H('#cfdbe4'), S(sn(2.8, 1), -1, 1.2)), sn(2.8, 2, 50), np.full((N, N), .95), .3)
f = sn(.7, 40, 480)+.5*sn(1.2, 10, 60); save((.80+.08*f)[..., None]*np.ones(3), f, np.full((N, N), .94), .22)
L = len(C); print(L); G = 4; rows = (L+G-1)//G; A = np.zeros((rows*N, G*N, 3)); B = np.full_like(A, .5)
for i in range(L): y0, x0 = i//G*N, i % G*N; A[y0:y0+N, x0:x0+N] = C[i]; B[y0:y0+N, x0:x0+N] = R[i]
for n, im, s, q in (('col', A, 1, 88), ('nrm', B, 1, 88), ('col_s', A, 2, 86), ('nrm_s', B, 2, 86)): o = cv2.resize((np.clip(im, 0, 1)*255+.5).astype(np.uint8), (G*N//s, rows*N//s), interpolation=cv2.INTER_AREA); cv2.imwrite(OUT+n+'.webp', o[..., ::-1], [cv2.IMWRITE_WEBP_QUALITY, q])
cv2.imwrite(OUT+'crack.webp', (CR*255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 80]); cv2.imwrite('/tmp/tex.jpg', cv2.resize((A*255).astype(np.uint8), (1200, 300*rows))[..., ::-1]); print(np.round([c.mean((0, 1)) for c in C], 2).tolist())
