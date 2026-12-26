# The skin and bubbles of the amber. Produced by Jack Orville Rose Jr
import numpy as np, cv2
N = 1024; r = np.random.default_rng(3); h = np.zeros((N, N))
def tile_noise(f, seed):  # wraps at the edges
    g = np.random.default_rng(seed).random((f, f)); y, x = np.mgrid[0:N, 0:N]/N*f; xi = x.astype(int); yi = y.astype(int); u = x-xi; v = y-yi; u = u*u*u*(u*(u*6-15)+10); v = v*v*v*(v*(v*6-15)+10); G = lambda a, b: g[b % f, a % f]; return (G(xi, yi)*(1-u)+G(xi+1, yi)*u)*(1-v)+(G(xi, yi+1)*(1-u)+G(xi+1, yi+1)*u)*v
a = 1; 
for i, f in enumerate((5, 10, 20, 40, 80, 160)): h += a*tile_noise(f, i); a *= .5
flow = tile_noise(6, 20)*2+tile_noise(13, 21); s = .5+.5*np.sin((np.mgrid[0:N, 0:N][0]/N*8+flow*1.4)*2*np.pi); h = h*.7+s*.35
# shell-shaped chips, the way amber breaks
for i in range(46):
    cx, cy, R = r.random()*N, r.random()*N, r.uniform(40, 130); y, x = np.mgrid[0:N, 0:N]; dx = (x-cx+N/2) % N-N/2; dy = (y-cy+N/2) % N-N/2; d = np.hypot(dx, dy)/R; m = np.clip(1-d, 0, 1); h += (np.minimum(m*3, 1))*(.022*np.cos(d*26)*m*m+.34*(d-.6)*(d < 1))
nx = (np.roll(h, 1, 1)-np.roll(h, -1, 1))*9; ny = (np.roll(h, 1, 0)-np.roll(h, -1, 0))*9; b = np.zeros((N, N))
for i in range(900):
    R = r.exponential(3.4)+1.6; cx, cy = r.integers(0, N, 2); k = int(R*2+3); yy, xx = np.mgrid[-k:k+1, -k:k+1]; d = np.hypot(xx, yy)/R; q = np.clip(np.exp(-((d-.86)/.14)**2)*.8+np.exp(-((xx/R+.3)**2+(yy/R+.35)**2)/.03)*1.0, 0, 1); ix = (cx+xx) % N; iy = (cy+yy) % N; b[iy, ix] = np.maximum(b[iy, ix], q*r.uniform(.4, 1))
im = np.dstack([b, np.clip(ny*.5+.5, 0, 1), np.clip(nx*.5+.5, 0, 1)]); cv2.imwrite('/home/claude/ao/game/public/tex/amber.webp', (im*255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 101])
