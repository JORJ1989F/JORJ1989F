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
    coat = dict(fox='#E3A313', raccoon='#4B2A66', walrus='#8C8577', puffin='#2C6E8F', otter='#B5402B', badger='#3F5A46', magpie='#2b2f45', hedgehog='#2F6F7E', mole='#4B5A78', seal='#1F3A5A', axolotl='#E8A52C', pelican='#23272e', turtle='#9A5A74')[kind]; paw = dict(fox=FOXD, raccoon='#28262B', walrus='#7A5A4A', puffin='#17181d', otter='#5a3720', badger='#1f1d20', magpie='#15161d', hedgehog='#E3C39A', mole='#E59A93', seal='#8d949c', axolotl='#F2A8B4', pelican='#E9E4DA', turtle='#7f9c5a')[kind]; big = 1.18 if kind == 'walrus' else 1.12 if kind == 'pelican' else 1.05 if kind == 'seal' else 1.0
    C = [(ell((0, 0, .50), (.215*big, .185*big, .25)), coat), (cone((0, 0, .46), (0, -.005, .26), .20*big, .285*big, (1, .85)), coat), (ell((0, -.01, .70), (.20*big, .16*big, .10)), coat)]
    hands = []
    if pose == 'drive': arms = [((s*.19*big, .02, .66), (s*.33, .16, .56), (s*.25, .37, .66)) for s in (-1, 1)]
    elif pose == 'hold': arms = [((s*.19*big, .02, .66), (s*.33*big, .13, .50), (s*.10, .30, .52)) for s in (-1, 1)]
    else: arms = [((s*.19*big, .02, .66), (s*.34*big, .05, .50), (s*.33*big, .16, .36)) for s in (-1, 1)]
    for a, b, c in arms:
        C += [(cone(a, b, .088, .082), coat), (cone(b, c, .082, .084), coat)]; c = np.array(c); e = c+(c-np.array(b))*.22; hands.append((ell(e, (.075, .075, .07)), paw))
    out = dict(oil=mesh(C, .0135, .03, lambda G, d: seam(0, 0, .006, .014, lambda G: (G[..., 1] < 0)*(G[..., 2] > .22))(G, d)+.010*np.exp(-((G[..., 2]-.285)/.007)**2)+.006*np.sin(np.arctan2(G[..., 0], G[..., 1])*9+G[..., 2]*6)*np.clip((.55-G[..., 2])/.3, 0, 1)), fur=mesh(hands, .0125, .01))
    out['boot' if kind != 'puffin' else 'felt'] = mesh([(ell((s*.12, .045, .055), (.095, .15, .075)), '#20302b' if kind != 'puffin' else '#E4772E') for s in (-1, 1)]+[(cone((s*.12, 0, .06), (s*.12, 0, .25), .078, .085), '#20302b' if kind != 'puffin' else '#E4772E') for s in (-1, 1)], .013, .02)
    sc = dict(fox='#B3261E', raccoon='#C9A227', walrus='#1D3557', puffin='#F2C230', otter='#F3E6C4', badger='#C9A227', magpie='#C4343A', hedgehog='#F0A43C', mole='#c9a24a', seal='#F58A72', axolotl='#2A9D94', pelican='#B4322C', turtle='#F0C878')[kind]; out['knit'] = mesh([(torus((0, .0, .775), .150*big, .062, .85, .10), sc), (torus((0, .015, .745), .165*big, .052, .8, -.12), sc), (ell((.11, .16, .72), (.06, .05, .06)), sc)]+([(cone((.11, .18, .70), (.14, .215, .48), .045, .055, (1, .45)), sc)] if pose != 'drive' else []), .0115, .008)
    out['brass'] = mesh([(ell((.0, .185*big+.012, z), (.022, .012, .022)), '#B08430') for z in (.60, .48, .36)], .007, .003)
    return out
KINDS = dict(fox=(head_fox, tail_fox), raccoon=(head_raccoon, tail_raccoon), walrus=(head_walrus, None), puffin=(head_puffin, None))
HEADZ = dict(fox=1.0, raccoon=1.0, walrus=1.06, puffin=1.02)
# ---- the Lightning Rod cast -------------------------------------------------
def gog(y=.20, z=.135, x=.098, tint='#c98a2a', st='#4a2f1c'):  # flying goggles pushed up on the brow
    return dict(brass=mesh([(torus((s*x, y, z), .066, .017, 1, .95), '#B08430') for s in (-1, 1)], .009, .006), glass=mesh([(ell((s*x, y+.004, z+.002), (.056, .050, .022), rotx(-.62)), tint) for s in (-1, 1)], .008, .004), strap=mesh([(torus((0, -.01, .125), .243, .018, 1.6, .10), st)], .010, .006))
def merge(*ds):
    out = {}
    for d in ds:
        for k, (V, F, C) in d.items():
            if k in out: a = out[k]; out[k] = (np.concatenate([a[0], V]), np.concatenate([a[1], F+len(a[0])]), np.concatenate([a[2], C]))
            else: out[k] = (V, F, C)
    return out
def eyes(x, y, z, r=(.046, .032, .052)): return dict(eyes=mesh([(ell((s*x, y, z), r), DARK) for s in (-1, 1)], .007, .005))
def head_otter():
    B, L = '#6B4327', '#E6CFAC'; P = [(ell((0, 0, 0), (.275, .25, .225)), B), (ell((0, .02, .07), (.21, .20, .17)), B), (ell((0, .10, -.12), (.20, .15, .115)), L)]
    for s in (-1, 1): P += [(ell((s*.075, .235, -.065), (.095, .072, .068)), L), (ell((s*.215, -.03, .165), (.060, .038, .060)), B), (ell((s*.218, -.008, .165), (.036, .022, .036)), '#c08d6a')]
    wh = [(ell((s*(.10+.03*i), .285-.012*i, -.055-j*.030), (.0085,)*3), DARK) for s in (-1, 1) for i in range(2) for j in (0, 1)]
    return merge(dict(fur=mesh(P, .0135, .022, seam(0, 0, where=lambda G: (G[..., 1] < .16))), button=mesh([(ell((0, .300, -.018), (.050, .030, .034)), DARK)], .008, .01), dots=mesh(wh, .006, .003)), eyes(.125, .232, .038), gog())
def head_badger():
    K, W, G = '#1f1d20', '#ECE7DC', '#8b8a88'; P = [(ell((0, 0, 0), (.285, .26, .235)), W), (ell((0, .02, .09), (.10, .22, .17)), W), (cone((0, .16, -.05), (0, .34, -.075), .115, .062), W)]
    for s in (-1, 1): P += [(ell((s*.135, .10, .055), (.072, .165, .150), roty(s*.30)), K), (ell((s*.215, -.05, .185), (.066, .045, .066)), K), (ell((s*.215, -.022, .190), (.042, .030, .042)), W), (ell((s*.21, -.05, -.05), (.10, .16, .15)), G)]
    return merge(dict(fur=mesh(P, .0135, .018, seam(0, 0, where=lambda G: (G[..., 1] < .14))), button=mesh([(ell((0, .395, -.055), (.046, .032, .034)), DARK)], .008, .01), felt=mesh([(torus((0, -.02, .02), .285, .022, 1.4, .05), '#2b2b30')]+[(ell((s*.285, -.02, .0), (.045, .095, .095)), '#2b2b30') for s in (-1, 1)], .011, .008)), eyes(.128, .262, .035, (.044, .034, .050)))
def head_magpie():
    K, W, B = '#15161d', '#EDEBE6', '#26508c'; P = [(ell((0, 0, .02), (.255, .245, .245)), K), (ell((0, .03, -.13), (.20, .17, .10)), K)]
    for s in (-1, 1): P += [(ell((s*.15, .07, -.10), (.09, .12, .09)), W)]
    P += [(cone((0, -.02, .20), (.0, -.14, .36), .055, .018), B), (cone((.05, -.02, .19), (.07, -.13, .32), .045, .015), B)]
    return merge(dict(fur=mesh(P, .0135, .018), felt=mesh([(cone((0, .20, -.02), (0, .47, -.075), .080, .018, (0, .75)), '#35353c')], .010, .006)), eyes(.135, .222, .045), gog(.185, .150, .098, '#b0323a', '#7a1f28'))
def head_hedgehog():
    F, S, D = '#E3C39A', '#6a4a32', '#3a261a'; P = [(ell((0, .05, -.02), (.225, .20, .190)), F), (cone((0, .18, -.045), (0, .33, -.062), .085, .035), F)]
    for s in (-1, 1): P += [(ell((s*.185, .06, .125), (.055, .040, .055)), F)]
    r = np.random.default_rng(4); Q = [(ell((0, -.06, .05), (.285, .235, .255)), S)]
    for i in range(110):
        a = r.uniform(0, 6.283); z = r.uniform(-.55, 1); v = np.array([np.cos(a)*np.sqrt(1-z*z), np.sin(a)*np.sqrt(1-z*z), z])
        if v[1] > .30-.45*v[2]*(v[2] > 0): continue
        c = np.array([0, -.06, .05])+v*np.array([.27, .22, .24]); Q.append((cone(c, c+v*.085+np.array([0, -.02, .02]), .030, .007), D if i % 3 else '#9a7350'))
    return merge(dict(fur=mesh(P, .0135, .022), felt=mesh(Q, .015, .012), button=mesh([(ell((0, .372, -.058), (.040, .030, .030)), DARK)], .008, .01)), eyes(.105, .222, .032, (.040, .030, .045)))
def head_mole():
    G1, P1 = '#4a4650', '#E59A93'; P = [(ell((0, 0, 0), (.285, .26, .235)), G1), (cone((0, .16, -.05), (0, .32, -.055), .12, .060), G1)]
    dots = [(ell((s*(.045+.045*i), .335-.02*i, -.10-j*.028), (.0085,)*3), DARK) for s in (-1, 1) for i in range(2) for j in (0, 1)]
    return dict(fur=mesh(P, .0135, .022, seam(0, 0, where=lambda G: (G[..., 1] < .14))), felt=mesh([(ell((0, .385, -.045), (.062, .045, .050)), P1)], .009, .008), dots=mesh(dots, .006, .003), eyes=mesh([(ell((s*.105, .262, .045), (.030, .026, .034)), DARK) for s in (-1, 1)], .006, .004), brass=mesh([(torus((s*.105, .240, .045), .058, .010, 1, 1.45), '#c9a24a') for s in (-1, 1)]+[(cone((-.05, .262, .05), (.05, .262, .05), .008, .008), '#c9a24a')], .007, .004), boot=mesh([(ell((0, -.01, .125), (.275, .262, .155)), '#d8a417'), (torus((0, .02, .105), .275, .022, 1.1, .1), '#b88609'), (ell((0, .225, .185), (.05, .035, .05)), '#efe7c8')], .012, .010))
def tail_otter(): return dict(fur=mesh([(cone((0, 0, 0), (.10, -.22, -.02), .085, .07, (2, .7)), '#6B4327'), (cone((.10, -.22, -.02), (.22, -.42, .02), .07, .03, (2, .7)), '#6B4327')], .0145, .02))
def tail_magpie(): return dict(felt=mesh([(cone((0, 0, 0), (s*.06, -.42, -.04), .05, .03, (2, .4)), '#1c3f74') for s in (-1, 0, 1)], .012, .008))
KINDS.update(otter=(head_otter, tail_otter), badger=(head_badger, None), magpie=(head_magpie, tail_magpie), hedgehog=(head_hedgehog, None), mole=(head_mole, None)); HEADZ.update(otter=1.0, badger=1.02, magpie=1.0, hedgehog=.98, mole=1.0)

# ---- the Domes of Coral cast ------------------------------------------------
def head_seal():
    G1, G2, L = '#9aa2aa', '#6d757e', '#dfe3e4'; P = [(ell((0, 0, 0), (.30, .275, .25)), G1), (ell((0, .02, .10), (.22, .21, .16)), G2)]
    for s in (-1, 1): P += [(ell((s*.085, .245, -.075), (.110, .080, .078)), L), (ell((s*.17, .06, .14), (.05, .05, .04)), G2)]
    P += [(ell((0, .21, -.15), (.085, .075, .05)), L)]; r = np.random.default_rng(2)
    P += [(ell((np.sin(a)*.27, -.05-.1*b, .02+.16*np.cos(a)), (.045, .04, .04)), G2) for a, b in zip(r.uniform(-2, 2, 9), r.uniform(0, 1, 9))]
    wh = [(ell((s*(.075+.036*i), .322-.012*i-.006*j, -.060-j*.030), (.0092,)*3), DARK) for s in (-1, 1) for i in range(3) for j in (0, 1)]; wk = [(cone((s*(.10+.02*i), .30, -.07-.02*i), (s*(.33+.02*i), .30-.05*i, -.05-.055*i), .0055, .003), '#f4f0e6') for s in (-1, 1) for i in range(3)]
    cap = [(ell((0, -.03, .235), (.225, .215, .075)), '#1F3A5A'), (cone((0, -.02, .165), (0, -.03, .225), .222, .215), '#16293f'), (ell((0, .175, .165), (.150, .105, .018), rotx(.25)), '#10161d')]
    return merge(dict(fur=mesh(P, .0135, .022, seam(0, 0, where=lambda G: (G[..., 1] < .18))), button=mesh([(ell((0, .318, -.022), (.044, .026, .030)), DARK)], .008, .01), dots=mesh(wh, .006, .003), ivory=mesh(wk, .0055, .002), felt=mesh(cap, .012, .008), brass=mesh([(ell((0, .200, .215), (.034, .014, .034)), '#C79A3C'), (torus((0, -.02, .178), .226, .010, 1.4, .02), '#C79A3C')], .008, .004)), eyes(.128, .245, .045, (.055, .036, .062)))
def head_axolotl():
    P1, P2, C = '#F2A8B4', '#F8CDD2', '#D2557A'; P = [(ell((0, 0, 0), (.335, .245, .215)), P1), (ell((0, .10, -.10), (.235, .155, .105)), P2)]
    for s in (-1, 1): P += [(ell((s*.215, .165, -.055), (.050, .032, .035)), '#EE8296')]
    G = []
    for s in (-1, 1):
        for i, (dx, dz) in enumerate(((.20, .26), (.31, .08), (.26, -.12))):
            a = np.array([s*.25, -.06, .09-.09*i]); b = a+np.array([s*dx, -.05, dz]); G.append((cone(a, b, .034, .018), C))
            for t in np.linspace(.25, 1, 6):
                p = a+(b-a)*t; n = np.array([-dz*s, 0, dx]); n = n/np.linalg.norm(n)
                for q in (-1, 1): G.append((cone(p, p+n*q*.075*(1.2-.5*t)+(b-a)*.12, .016, .008), C))
    sm = [(ell((.115*np.sin(t), .243-.03*abs(np.sin(t)), -.085-.030*np.cos(t)), (.012, .012, .008)), '#8a2f4a') for t in np.linspace(-1.15, 1.15, 17)]
    return merge(dict(fur=mesh(P, .0135, .022, seam(0, 0, where=lambda G: (G[..., 1] < .14))), felt=mesh(G, .010, .008), dots=mesh(sm, .006, .004), brass=mesh([(torus((-.30, .06, .02), .070, .016, 1, .2), '#C79A3C')], .008, .005), strap=mesh([(cone((-.31*np.cos(a), .02, .03+.215*np.sin(a)), (-.31*np.cos(a+.18), .02, .03+.215*np.sin(a+.18)), .014, .014), '#2b3036') for a in np.linspace(0, np.pi-.18, 17)]+[(cone((-.30, .10, -.02), (-.16, .25, -.12), .012, .009), '#2b3036'), (ell((-.145, .262, -.125), (.028, .022, .022)), '#15181b')], .008, .005)), eyes(.170, .195, .045, (.044, .032, .050)))
def head_pelican():
    W, Y, O = '#EFEAE0', '#E9B44A', '#E0703A'; P = [(ell((0, -.02, .02), (.245, .235, .25)), W), (cone((0, -.04, .02), (0, -.03, -.22), .19, .16), W), (cone((0, -.18, .20), (0, -.30, .27), .06, .018), W), (cone((.03, -.18, .14), (.05, -.31, .18), .05, .015), W)]
    bk = [(cone((0, .16, -.02), (0, .62, -.13), .088, .042, (2, .55)), Y), (ell((0, .625, -.155), (.036, .036, .045)), O)]; po = [(ell((0, .34, -.165), (.085, .225, .125), rotx(-.12)), O)]
    cap = [(ell((0, -.03, .275), (.235, .225, .080)), '#23272e'), (cone((0, -.03, .20), (0, -.03, .26), .226, .222), '#14171c'), (ell((0, .165, .200), (.150, .105, .018), rotx(.25)), '#0d0f12')]
    return merge(dict(fur=mesh(P, .0135, .018, seam(0, 0, where=lambda G: (G[..., 1] < .10))), felt=mesh(bk+po, .011, .008), knit=mesh(cap, .012, .008), brass=mesh([(ell((0, .200, .250), (.034, .014, .034)), '#C79A3C')], .008, .004), dots=mesh([(cone((s*.075, .262, .135), (s*.185, .205, .150), .016, .013), '#3a3f46') for s in (-1, 1)], .007, .004)), eyes(.120, .215, .075, (.040, .030, .046)))
def head_turtle():
    G1, G2 = '#8FAE62', '#6c8a48'; P = [(ell((0, 0, 0), (.265, .245, .235)), G1), (ell((0, .12, -.07), (.175, .145, .115)), '#B9CC86')]
    P += [(ell((np.sin(a)*.25*np.cos(e), np.cos(a)*-.22*np.cos(e), .22*np.sin(e)), (.05, .05, .04)), G2) for a, e in ((.4, .3), (-.5, .5), (1.2, .1), (-1.3, .1), (0, .0))]
    sm = [(ell((.075*np.sin(t), .262-.02*abs(np.sin(t)), -.095-.018*np.cos(t)), (.010, .010, .007)), '#45592c') for t in np.linspace(-1.1, 1.1, 13)]
    return merge(dict(fur=mesh(P, .0135, .020, seam(0, 0, where=lambda G: (G[..., 1] < .14))), dots=mesh(sm+[(ell((s*.026, .268, -.045), (.008,)*3), '#45592c') for s in (-1, 1)], .006, .003), knit=mesh([(ell((0, -.05, .10), (.285, .245, .225)), '#9A5A74'), (torus((0, .015, .055), .262, .042, 1.2, -.62), '#F0C878'), (ell((0, -.07, .335), (.055, .055, .05)), '#F0C878')], .013, .012), brass=mesh([(torus((s*.105, .252, .030), .072, .011, 1, 1.35), '#C79A3C') for s in (-1, 1)]+[(cone((-.035, .268, .035), (.035, .268, .035), .009, .009), '#C79A3C')], .007, .003)), eyes(.105, .222, .028, (.040, .028, .046)))
KINDS.update(seal=(head_seal, None), axolotl=(head_axolotl, None), pelican=(head_pelican, None), turtle=(head_turtle, None)); HEADZ.update(seal=1.03, axolotl=1.0, pelican=1.10, turtle=1.0)
