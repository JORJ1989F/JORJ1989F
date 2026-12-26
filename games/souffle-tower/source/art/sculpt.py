# Soft-toy sculpting from distance fields
# Produced by Jack Orville Rose Jr
import numpy as np
from skimage.measure import marching_cubes
def hx(h): c = np.array([int(h[i:i+2], 16)/255 for i in (1, 3, 5)]); return np.where(c <= .04045, c/12.92, ((c+.055)/1.055)**2.4)
def ell(c, r, rot=None):
    c = np.array(c, float); r = np.array(r, float)
    def f(P):
        q = P-c
        if rot is not None: q = q@rot
        k0 = np.sqrt(((q/r)**2).sum(-1)); k1 = np.sqrt(((q/r**2)**2).sum(-1))+1e-9; return k0*(k0-1)/k1
    return f, c-max(r)-.05, c+max(r)+.05
def cone(a, b, r1, r2, flat=None):
    """soft tapered tube; flat=(axis, factor) squashes it"""
    a = np.array(a, float); b = np.array(b, float); s = np.ones(3)
    if flat: s[flat[0]] = flat[1]
    def f(P):
        A, B, Q = a/s, b/s, P/s; ba = B-A; h = np.clip(((Q-A)@ba)/(ba@ba), 0, 1); return (np.sqrt(((Q-A-h[..., None]*ba)**2).sum(-1))-(r1+(r2-r1)*h))*s.min()
    R = max(r1, r2)+.05; return f, np.minimum(a, b)-R, np.maximum(a, b)+R
def torus(c, R, r, sz=1.0, tilt=0):
    c = np.array(c, float); ct, st = np.cos(tilt), np.sin(tilt)
    def f(P):
        q = P-c; y = q[..., 1]*ct+q[..., 2]*st; z = (-q[..., 1]*st+q[..., 2]*ct)/sz; return (np.sqrt((np.sqrt(q[..., 0]**2+y**2)-R)**2+z**2)-r)*min(1, sz)
    return f, c-R-r-.1, c+R+r+.1
def mesh(prims, h=.014, k=.035, carve=None, off=0.0):
    """prims: [(shape, colour)] joined softly. Returns verts, faces, colours"""
    lo = np.min([p[0][1] for p in prims], 0)-.04-off; hi = np.max([p[0][2] for p in prims], 0)+.04+off
    n = np.ceil((hi-lo)/h).astype(int); ax = [lo[i]+np.arange(n[i])*h for i in range(3)]; G = np.stack(np.meshgrid(*ax, indexing='ij'), -1).astype(np.float32)
    D = np.stack([p[0][0](G) for p in prims], -1); m = D.min(-1, keepdims=True); d = (m[..., 0]-k*np.log(np.exp(-(D-m)/k).sum(-1)))-off
    if carve: d = carve(G, d)
    V, F, N, _ = marching_cubes(d, 0); V = V*h+lo
    DV = np.stack([p[0][0](V) for p in prims], -1); w = np.exp(-(DV-DV.min(-1, keepdims=True))/.010); w /= w.sum(-1, keepdims=True); C = w@np.stack([hx(p[1]) for p in prims]); return V, F[:, ::-1], C
def seam(axis=0, at=0.0, w=.0065, depth=.013, where=None):
    def f(G, d):
        g = depth*np.exp(-((G[..., axis]-at)/w)**2)
        if where is not None: g = g*where(G)
        return d+g
    return f
def rotx(a): c, s = np.cos(a), np.sin(a); return np.array([[1, 0, 0], [0, c, s], [0, -s, c]]).T
def roty(a): c, s = np.cos(a), np.sin(a); return np.array([[c, 0, -s], [0, 1, 0], [s, 0, c]]).T
def rotz(a): c, s = np.cos(a), np.sin(a); return np.array([[c, s, 0], [-s, c, 0], [0, 0, 1]]).T
