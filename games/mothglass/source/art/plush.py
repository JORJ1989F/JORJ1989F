# The plush cast: soft toys sculpted from distance fields, with seams and button eyes.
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
FOX, FOXD, CREAM, DARK = '#C9581C', '#3A1D12', '#F3E6D0', '#1A1412'
def rotx(a): c, s = np.cos(a), np.sin(a); return np.array([[1, 0, 0], [0, c, s], [0, -s, c]]).T
def roty(a): c, s = np.cos(a), np.sin(a); return np.array([[c, 0, -s], [0, 1, 0], [s, 0, c]]).T
def head_fox():
    P = [(ell((0, 0, 0), (.285, .25, .235)), FOX), (ell((0, .02, .10), (.20, .20, .17)), FOX)]
    for s in (-1, 1):
        P += [(ell((s*.205, .07, -.075), (.130, .115, .105), roty(s*.5)), CREAM), (cone((s*.155, -.03, .14), (s*.225, -.05, .43), .105, .022, (1, .5)), FOX), (cone((s*.202, -.052, .32), (s*.228, -.055, .45), .058, .02, (1, .55)), FOXD), (cone((s*.158, .012, .17), (s*.212, -.018, .37), .062, .014, (1, .4)), '#EBC9B0')]
    P += [(cone((0, .16, -.02), (0, .35, -.055), .115, .05), FOX), (cone((0, .16, -.100), (0, .345, -.092), .118, .050), CREAM)]
    return dict(fur=mesh(P, .0135, .022, seam(0, 0, where=lambda G: (G[..., 1] < .16))), button=mesh([(ell((0, .398, -.045), (.040, .032, .030)), DARK)], .008, .01), eyes=mesh([(ell((s*.122, .238, .030), (.050, .034, .056)), DARK) for s in (-1, 1)], .007, .005))
def head_raccoon():
    G1, G2, W = '#8C8A8E', '#28262B', '#E9E4DC'
    P = [(ell((0, 0, 0), (.29, .25, .235)), G1), (ell((0, .03, .10), (.2, .2, .15)), G1)]
    for s in (-1, 1): P += [(ell((s*.235, .03, -.07), (.11, .10, .10)), W), (ell((s*.13, .17, .02), (.115, .088, .072), roty(s*.35)), G2), (ell((s*.12, .185, .105), (.085, .06, .035), roty(s*.25)), W), (ell((s*.20, -.03, .215), (.092, .055, .105)), G2), (ell((s*.20, .0, .21), (.066, .045, .08)), W)]
    P += [(cone((0, .16, -.05), (0, .315, -.07), .10, .055), W), (cone((0, .17, .05), (0, .30, -.02), .04, .03), G2)]
    return dict(fur=mesh(P, .0135, .02, seam(0, 0, where=lambda G: (G[..., 1] < .14))), button=mesh([(ell((0, .37, -.05), (.042, .032, .030)), DARK)], .008, .01), eyes=mesh([(ell((s*.128, .262, .030), (.047, .032, .052)), '#0c0b10') for s in (-1, 1)], .007, .005),
        brass=mesh([(torus((s*.105, .155, .225), .078, .018, 1, 1.05), '#B08430') for s in (-1, 1)], .009, .006), glass=mesh([(ell((s*.105, .160, .228), (.066, .060, .022), rotx(-.55)), '#3d6f86') for s in (-1, 1)], .008, .004), strap=mesh([(torus((0, -.01, .17), .232, .020, 1.6, .18), '#3b2418')], .010, .006))
def head_walrus():
    B, B2, L = '#7A5A4A', '#8F6D5A', '#C9A78F'
    P = [(ell((0, 0, 0), (.32, .28, .27)), B), (ell((0, .04, -.12), (.33, .26, .19)), B)]
    for s in (-1, 1): P += [(ell((s*.105, .245, -.085), (.145, .115, .11)), L), (ell((s*.15, .20, .125), (.06, .05, .022)), B2)]
    P += [(ell((0, .22, -.20), (.10, .09, .06)), B2)]
    wh = [(ell((s*(.06+.05*i), .345-.012*i-.01*abs(j), -.085+j*.038), (.0095,)*3), DARK) for s in (-1, 1) for i in range(3) for j in (-1, 0, 1)]
    return dict(fur=mesh(P, .0145, .022, seam(0, 0, where=lambda G: (G[..., 1] < .2))), button=mesh([(ell((0, .33, .005), (.055, .032, .036)), DARK)], .008, .01), dots=mesh(wh, .006, .003), eyes=mesh([(ell((s*.150, .262, .060), (.043, .030, .048)), DARK) for s in (-1, 1)], .007, .005),
        ivory=mesh([(cone((s*.085, .275, -.15), (s*.10, .30, -.40), .036, .014), '#EFE3C4') for s in (-1, 1)], .009, .004), knit=mesh([(ell((0, -.03, .175), (.285, .262, .17)), '#1D3557'), (torus((0, -.02, .115), .285, .045, 1.25, .12), '#27466f'), (ell((0, -.04, .37), (.06, .06, .055)), '#C44536')], .013, .012))
def head_puffin():
    K, W = '#17181d', '#EDEAE4'
    P = [(ell((0, -.015, .02), (.265, .245, .255)), K)]
    for s in (-1, 1): P += [(ell((s*.10, .075, .005), (.180, .178, .172)), W)]
    bk = [(cone((0, .20, -.01), (0, .270, -.012), .115, .112, (0, .62)), '#3B4B6B'), (cone((0, .285, -.012), (0, .33, -.016), .110, .098, (0, .60)), '#F2C230'), (cone((0, .345, -.018), (0, .50, -.055), .096, .035, (0, .6)), '#E4572E')]
    return dict(fur=mesh(P, .0135, .018, seam(0, 0, where=lambda G: (G[..., 1] < .16))), felt=mesh(bk, .011, .006), eyes=mesh([(ell((s*.150, .238, .055), (.044, .030, .050)), DARK) for s in (-1, 1)], .007, .005), knit=mesh([(ell((0, -.03, .19), (.225, .21, .12)), '#1f7a6d'), (torus((0, -.02, .15), .232, .035, 1.3, .12), '#2a9485'), (ell((0, -.04, .33), (.05, .05, .045)), '#f2c230')], .013, .012))
def tail_fox():
    P = []; pts = [(0, 0, 0), (.02, -.10, .02), (.06, -.22, .08), (.11, -.31, .20), (.15, -.35, .34), (.16, -.33, .47), (.13, -.27, .58)]; rr = [.045, .075, .11, .135, .13, .095, .035]
    for i in range(6): P.append((cone(pts[i], pts[i+1], rr[i], rr[i+1]), FOX if i < 4 else CREAM))
    return dict(fur=mesh(P, .0145, .02))
def tail_raccoon():
    P = []; n = 9
    for i in range(n): a = i/n; b = (i+1)/n; q = lambda t: (.22*t, -.05-.42*np.sin(t*1.9), .02+.45*t*t); r = lambda t: .06+.075*np.sin(min(1, t*1.15)*np.pi)**.7; P.append((cone(q(a), q(b), r(a), r(b)), '#8C8A8E' if i % 2 == 0 else '#28262B'))
    return dict(fur=mesh(P, .0145, .012))
def body(kind, pose='drive'):
    coat = dict(fox='#E3A313', raccoon='#4B2A66', walrus='#8C8577', puffin='#2C6E8F')[kind]; paw = dict(fox=FOXD, raccoon='#28262B', walrus='#7A5A4A', puffin='#17181d')[kind]; big = 1.18 if kind == 'walrus' else 1.0
    C = [(ell((0, 0, .50), (.215*big, .185*big, .25)), coat), (cone((0, 0, .46), (0, -.005, .26), .20*big, .285*big, (1, .85)), coat), (ell((0, -.01, .70), (.20*big, .16*big, .10)), coat)]
    hands = []
    if pose == 'drive': arms = [((s*.19*big, .02, .66), (s*.33, .16, .56), (s*.25, .37, .66)) for s in (-1, 1)]
    elif pose == 'hold': arms = [((s*.19*big, .02, .66), (s*.33*big, .13, .50), (s*.10, .30, .52)) for s in (-1, 1)]
    else: arms = [((s*.19*big, .02, .66), (s*.34*big, .05, .50), (s*.33*big, .16, .36)) for s in (-1, 1)]
    for a, b, c in arms:
        C += [(cone(a, b, .088, .082), coat), (cone(b, c, .082, .084), coat)]; c = np.array(c); e = c+(c-np.array(b))*.22; hands.append((ell(e, (.075, .075, .07)), paw))
    out = dict(oil=mesh(C, .0135, .03, lambda G, d: seam(0, 0, .006, .014, lambda G: (G[..., 1] < 0)*(G[..., 2] > .22))(G, d)+.010*np.exp(-((G[..., 2]-.285)/.007)**2)+.006*np.sin(np.arctan2(G[..., 0], G[..., 1])*9+G[..., 2]*6)*np.clip((.55-G[..., 2])/.3, 0, 1)), fur=mesh(hands, .0125, .01))
    out['boot' if kind != 'puffin' else 'felt'] = mesh([(ell((s*.12, .045, .055), (.095, .15, .075)), '#20302b' if kind != 'puffin' else '#E4772E') for s in (-1, 1)]+[(cone((s*.12, 0, .06), (s*.12, 0, .25), .078, .085), '#20302b' if kind != 'puffin' else '#E4772E') for s in (-1, 1)], .013, .02)
    sc = dict(fox='#B3261E', raccoon='#C9A227', walrus='#1D3557', puffin='#F2C230')[kind]; out['knit'] = mesh([(torus((0, .0, .775), .150*big, .062, .85, .10), sc), (torus((0, .015, .745), .165*big, .052, .8, -.12), sc), (ell((.11, .16, .72), (.06, .05, .06)), sc)]+([(cone((.11, .18, .70), (.14, .215, .48), .045, .055, (1, .45)), sc)] if pose != 'drive' else []), .0115, .008)
    out['brass'] = mesh([(ell((.0, .185*big+.012, z), (.022, .012, .022)), '#B08430') for z in (.60, .48, .36)], .007, .003)
    return out
KINDS = dict(fox=(head_fox, tail_fox), raccoon=(head_raccoon, tail_raccoon), walrus=(head_walrus, None), puffin=(head_puffin, None))
HEADZ = dict(fox=1.0, raccoon=1.0, walrus=1.06, puffin=1.02)
