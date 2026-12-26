import numpy as np
# ---- fast numpy value noise -------------------------------------------------
def _hash(ix, iy, seed):
    h = (ix.astype(np.int64)*374761393 + iy.astype(np.int64)*668265263 + seed*1442695041) & 0xffffffff
    h = ((h ^ (h >> 13))*1274126177) & 0xffffffff
    return ((h ^ (h >> 16)) & 0xffffff)/0xffffff
def vnoise(x, y, seed=0):
    ix = np.floor(x); iy = np.floor(y); fx = x-ix; fy = y-iy
    ux = fx*fx*fx*(fx*(fx*6-15)+10); uy = fy*fy*fy*(fy*(fy*6-15)+10)
    a = _hash(ix, iy, seed); b = _hash(ix+1, iy, seed); c = _hash(ix, iy+1, seed); d = _hash(ix+1, iy+1, seed)
    return (a*(1-ux)+b*ux)*(1-uy)+(c*(1-ux)+d*ux)*uy
def fbm(x, y, oct=6, seed=0, gain=.5, lac=2.03, ridged=False):
    s = 0; a = 1; t = 0
    for i in range(oct):
        n = vnoise(x, y, seed+i*17)
        if ridged: n = 1-abs(2*n-1); n = n*n
        s = s+a*n; t += a; a *= gain; x = x*lac+13.7; y = y*lac+7.1
    return s/t

