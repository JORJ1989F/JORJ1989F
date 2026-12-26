# The five places of the tower, built and lit in Blender. Produced by Jack Orville Rose Jr
from kit import *
def iron(): return M('iron', (.03, .03, .033), (.10, .05, .03), .45, .2, .85, 9)
def brass(): return M('brass', (.55, .34, .10), (.22, .12, .04), .28, .18, 1, 7, bump=.1)
def copper(): return M('copper', (.62, .26, .13), (.25, .09, .05), .25, .18, 1, 5, bump=.12)
def gangway(style, x=16.5):
    """the walkway the chef runs on, in front of the wall"""
    if style == 'wood':
        w = woodm('gang', (.24, .135, .065)); planks('gp', -x, x, -.55, .95, 7.80, w, .30, .09, 'y', 5, 1.6); box((0, -.52, 7.66), (2*x, .16, .30), w); 
        for i in range(-5, 6): q = i*3.1; beam((q, .9, 7.7), (q, 3.2, 7.7), .2, w); beam((q, -.35, 7.55), (q, 2.9, 5.95), .17, w); box((q, -.62, 7.66), (.16, .06, .22), iron(), bev=.015)
        for i in range(-21, 22): lathe([(0, .02), (.03, .015), (.035, 0)], iron(), (i*.78, -.61, 7.70), 8, (pi/2, 0, 0))
    elif style == 'iron':
        w = iron(); box((0, -.5, 7.68), (2*x, .10, .36), w); planks('gp', -x, x, -.45, .95, 7.80, woodm('gang', (.24, .135, .065)), .30, .08, 'y', 5, 1.6); box((0, -.56, 7.84), (2*x, .14, .05), w); box((0, -.56, 7.52), (2*x, .14, .05), w)
        for i in range(-10, 11):
            q = i*1.55; pts = [(q+.62*cos(a)*(1-a/9), -.57, 7.18+.30*sin(a)*(1-a/9)) for a in np.linspace(0, 6.2, 26)]; tube(pts, .022, w); tube([(q-.7, -.57, 7.5), (q-.35, -.57, 7.02), (q, -.57, 6.88), (q+.35, -.57, 7.02), (q+.7, -.57, 7.5)], .026, w)
    elif style == 'beam':
        w = woodm('oldbeam', (.17, .10, .055), .7, (.18, 3, 3), stains=.5); box((0, .2, 7.55), (2*x, 1.5, .52), w, bev=.05)
        for i in range(-6, 7): q = i*2.55+.5; box((q, -.60, 7.55), (.34, .10, .60), iron(), bev=.02); [lathe([(0, .05), (.05, .035), (.06, 0)], iron(), (q+a, -.65, 7.55+b), 8, (pi/2, 0, 0)) for a in (-.09, .09) for b in (-.2, .2)]
    elif style == 'rack':
        w = M('gun', (.055, .06, .068), (.12, .06, .03), .34, .2, .95, 6, bump=.25); box((0, .15, 7.66), (2*x, 1.4, .30), w, bev=.03); C = np.array([[i*.30, -.52, 7.44] for i in range(-55, 56)]); multi('teeth', C, np.tile([.17, .22, .20], (len(C), 1)), .03, tinted('gunT', (.09, .095, .11), None, .3, .2, 6, .006, metal=.95)); box((0, -.55, 7.86), (2*x, .10, .07), brass(), bev=.01)
        for i in range(-14, 15): lathe([(0, .06), (.05, .045), (.065, 0)], brass(), (i*1.17, -.56, 7.68), 10, (pi/2, 0, 0))
    else:
        w = woodm('gallery', (.16, .075, .035), .32, (.25, 3, 3), .5); box((0, .2, 7.70), (2*x, 1.6, .20), w, bev=.03); box((0, -.62, 7.52), (2*x, .16, .44), w, bev=.03); box((0, -.70, 7.72), (2*x, .10, .08), brass(), bev=.02)
        for i in range(-8, 9): q = i*1.95; box((q, -.72, 7.50), (1.45, .05, .26), woodm('gallery2', (.23, .11, .05), .3, (.25, 3, 3), .6), bev=.03); lathe([(0, .10), (.05, .09), (.09, .05), (.11, 0)], brass(), (q+.975, -.70, 7.50), 16, (pi/2, 0, 0)); box((q+.975, .3, 7.12), (.30, 1.2, .5), w, bev=.06)
def yard():
    st = tinted('lime', (.56, .45, .32), (.38, .30, .21), .82, .5, 2.4, .03, (.14, .105, .07), .5, moss=1.3); mort = M('mort', (.13, .11, .09), None, .95, .1, 0, 9)
    dc = lambda x, z: abs(x) < 1.75 and (z < 3.0 or x*x+(z-3.0)**2 < 1.75**2); wn = lambda x, z: any(abs(x-c) < .62 and 3.7 < z < 5.5 or (x-c)**2+(z-5.5)**2 < .62**2 for c in (-4.6, 4.6)); H = lambda x, z: dc(x, z) or wn(x, z)
    H2 = lambda x, z: dc(x*.80, z*.86) or any(abs(x-c) < .92 and 3.5 < z < 5.5 or (x-c)**2+(z-5.5)**2 < .95**2 for c in (-4.6, 4.6))
    wall('tower', -7.4, 7.4, 0, 12.5, 3.3, st, 1.15, .50, .7, H2, 3, rough=.035); box((0, 3.75, 6.2), (14.6, .5, 12.5), mort, bev=0)
    arch(0, 3.15, 3.0, 1.75, st, 15, .46, .9); arch(-4.6, 3.15, 5.5, .62, st, 9, .33, .85); arch(4.6, 3.15, 5.5, .62, st, 9, .33, .85)
    for s in (-1, 1):
        C = [(s*1.98, 3.15, .3+i*.60) for i in range(5)]; multi('jamb', C, [(.46+.1*(i % 2), .9, .57) for i in range(5)], .03, st, seed=int(s+4))
        for c in (-4.6, 4.6): multi('wj', [(c+s*.79, 3.15, 3.95+i*.60) for i in range(3)], [(.34, .85, .57)]*3, .03, st, seed=9)
        C = [(s*7.35, 2.9, .4+i*.78) for i in range(16)]; multi('quoin', C, [(1.1-.3*(i % 2), 1.2, .75) for i in range(16)], .05, st, seed=int(20+s))
    dw = woodm('doorw', (.21, .10, .045), .6, (3, 3, .3)); multi('door', [(-1.6+i*.29, 3.45, 2.4) for i in range(12)], [(.275, .14, 4.8)]*12, .015, dw, seed=8)
    for z in (.7, 2.0, 3.3): [box((s*.86, 3.34, z), (1.55, .06, .14), iron(), bev=.02) for s in (-1, 1)]; [lathe([(0, .05), (.03, .04), (.045, 0)], iron(), (s*(.2+.32*i), 3.31, z), 8, (pi/2, 0, 0)) for s in (-1, 1) for i in range(5)]
    for s in (-1, 1): lathe([(.10, -.02), (.12, 0), (.10, .02)], brass(), (s*.22, 3.28, 1.55), 18, (pi/2, 0, 0))
    for c in (-4.6, 4.6):
        box((c, 3.72, 4.6), (1.3, .05, 2.4), emit('winWarm', (1, .58, .22), 2.2), bev=0); f = woodm('winf', (.10, .17, .15), .6); [box((c+q, 3.5, 4.75), (.06, .08, 2.5), f, bev=.01) for q in (-.6, -.2, .2, .6)]; [box((c, 3.5, z), (1.24, .08, .06), f, bev=.01) for z in (3.72, 4.3, 4.9, 5.5)]; box((c, 2.95, 3.6), (1.75, .75, .16), st if False else M('sill', (.40, .345, .27), None, .8, .2, 0, 4), bev=.03)
        box((c, 2.72, 3.80), (1.5, .34, .26), woodm('trough', (.20, .11, .055)), bev=.02); P, N = ball((c, 2.70, 4.06), (.80, .24, .24), 520, int(c*9)); leaves('fl', P, N, .13, leafmat(), 3, .2); P, N = ball((c, 2.58, 4.14), (.80, .22, .24), 90, int(c*7)); r = np.random.default_rng(4); [lathe([(0, .02), (.05, .03), (.065, 0), (.03, -.03)], M(q, k, None, .5, .1, 0, 9), P[i], 7, tuple(r.uniform(-1.2, 1.2, 3)+np.array([1.2, 0, 0]))) for i in range(0, 90, 2) for q, k in [(('geran', (.72, .06, .05)), ('geran2', (.85, .22, .28)))[i % 4 // 2]]]
    ivy((-7.2, .2), 3.0, 9.5, 5200, 2.85, 2, .19); ivy((6.9, .1), 2.2, 6.0, 2600, 2.85, 5, .18)
    cobbles('cob', -19, 19, -7.5, 9, 5200, tinted('cob', (.27, .235, .20), (.17, .15, .13), .7, .45, 3, .02, (.05, .045, .04), .5, wet=.55), 3, 0, .05, .045); box((0, 0, -.14), (60, 60, .1), M('dirt', (.075, .06, .045), None, .95, .1, 0, 6), bev=0)
    for i in range(3): box((0, 2.75-.42*i, .42-.16*i), (5.0+.7*i, .5, .16), M('step', (.42, .37, .30), None, .78, .2, 0, 3, bump=.4), bev=.03)
    # yard walls with openings, houses and sky behind
    w2 = tinted('plast', (.50, .40, .27), (.38, .29, .19), .88, .4, 1.6, .02, (.12, .085, .05), .6)
    for s in (-1, 1):
        hx = lambda x, z: (x-s*11.8)**2+(z-2.7)**2 < 1.5**2 or (abs(x-s*11.8) < 1.5 and z < 2.7); wall('yw', min(s*7.4, s*18), max(s*7.4, s*18), 0, 5.6, 6.6, st, 1.0, .46, .7, hx, 30+s, rough=.03); arch(s*11.8, 6.5, 2.7, 1.5, st, 13, .40, .9); [box((s*(a+b)/2, 6.72, (z0+z1)/2), (b-a, .3, z1-z0), mort, bev=0) for a, b, z0, z1 in ((7.4, 10.15, 0, 5.5), (13.45, 18, 0, 5.5), (10.15, 13.45, 4.4, 5.5))]
        multi('cope', [(s*(7.8+i*.95), 6.6, 5.74) for i in range(11)], [(.92, 1.0, .24)]*11, .05, st, seed=6); ivy((s*15.6, .1), 4.2, 6.4, 3600, 6.2, 12+s, .2)
    rm = tinted('rooft', (.40, .15, .075), None, .8, .8, 9, .06); r = random.Random(5)
    rmm = M('roof', (.40, .15, .07), (.24, .08, .04), .8, .2, 0, 6, bump=.8, bdist=.06); 
    for i in range(16): s = -1 if i % 2 else 1; q = s*(9+r.random()*17); house((q, 15+r.random()*16, -1), 4.2+r.random()*3, 5, 6.5+r.random()*5, 2.3, M('hw%d' % (i % 4), [(.52, .36, .20), (.58, .47, .33), (.46, .25, .16), (.40, .42, .38)][i % 4], None, .9, .1, 0, 2, bump=.4), rmm, i, .3)
    # fountain, left
    fx, fy = -9.7, .9; fs = M('fst', (.42, .38, .32), (.22, .22, .17), .7, .25, 0, 3, bump=.5); lathe([(0, 0), (1.95, 0), (1.95, .10), (1.75, .16), (1.72, .70), (1.88, .80), (1.88, .92), (1.60, .92), (1.55, .35), (0, .35)], fs, (fx, fy, 0), 64); lathe([(0, .3), (.42, .3), (.30, .5), (.22, .8), (.24, 1.3), (.34, 1.5), (.95, 1.72), (1.02, 1.84), (.92, 1.86), (.3, 1.72), (.16, 1.75), (.12, 2.1), (.22, 2.25), (.24, 2.42), (.10, 2.6), (0, 2.62)], fs, (fx, fy, 0), 48); lathe([(0, .74), (1.6, .74)], WaterMat(scale=5, bump=.4, dist=.04), (fx, fy, 0), 48); lathe([(0, 1.80), (.90, 1.80)], WaterMat(), (fx, fy, 0), 32)
    # market cart, right
    cx, cy = 9.8, 1.2; tw = woodm('cart', (.26, .145, .07)); box((cx, cy, 1.0), (3.6, 1.5, .10), tw); [box((cx+a*1.7, cy+b*.65, 1.7 if b > 0 else 1.6), (.10, .10, 3.4), tw) for a in (-1, 1) for b in (-1, 1)]; [box((cx, cy+b*.72, 1.2), (3.6, .05, .34), tw) for b in (-1, 1)]
    for a in (-1, 1): lathe([(.50, -.05), (.60, -.05), (.60, .05), (.50, .05), (.50, -.05)], tw, (cx+a*1.2, cy-.88, .60), 40, (pi/2, 0, 0)); [beam((cx+a*1.2+cos(q)*.05, cy-.88, .60+sin(q)*.05), (cx+a*1.2+cos(q)*.52, cy-.88, .60+sin(q)*.52), .05, tw) for q in np.linspace(0, 2*pi, 9)[:-1]]
    for i in range(12): X = np.linspace(cx-2.0+i/3, cx-2.0+(i+1)/3, 2); Y = np.linspace(cy-1.35, cy+.8, 14); g = np.zeros((2, 14, 3)); g[..., 0] = X[:, None]; g[..., 1] = Y; g[..., 2] = 3.35+.5*np.sqrt(np.linspace(0, 1, 14)); grid_mesh('awn', g, M('awn%d' % (i % 2), ((.62, .07, .05), (.78, .71, .58))[i % 2], None, .85, .1, 0, 5, trans=.0)); box(((X[0]+X[1])/2, cy-1.36, 3.24), (.32, .015, .24), M('awn%d' % (i % 2), (0, 0, 0)), bev=.0)
    crust = M('crust', (.52, .24, .07), (.30, .11, .03), .55, .25, 0, 6, bump=.4, spots=((.74, .5, .25), 9, .56)); q = random.Random(3)
    for i in range(26): b = rock((cx-1.55+q.random()*3.1, cy-.5+q.random()*.9, 1.20+q.random()*.12), (.22+.06*q.random(), .15, .12), crust, i, 3, .12, .8); b.rotation_euler = (0, 0, q.random()*3)
    for i in range(3): box((cx-2.6+i*.1, cy-.5-i*.02, .30+i*.56), (.95, .75, .52), woodm('crate', (.30, .19, .10)), (0, 0, .1*i), .02)
    barrel((12.3, .8, 0), 1.5); barrel((13.4, 1.4, 0), 1.35); barrel((-12.6, 1.6, 0), 1.5)
    for q in (-6.35, 6.35): lathe([(0, 0), (.42, 0), (.50, .1), (.62, .9), (.70, .95), (.70, 1.05), (.58, 1.05), (.55, .9), (0, .9)], M('terra', (.52, .22, .11), (.34, .13, .07), .8, .15, 0, 4, bump=.3), (q, 2.1, 0), 40); lathe([(.05, 0), (.045, 1.3), (0, 1.3)], tw, (q, 2.1, .9), 10); P, N = ball((q, 2.1, 2.75), (.78, .78, .82), 4200, int(q)); leaves('top', P, N, .12, leafmat(), 1, .1)
    for q in (-2.75, 2.75): lantern((q, 2.45, 4.0), p=130, arm=(q, 2.95, 4.35), s=1.15)
    lantern((cx-1.7, cy-1.1, 2.9), p=50, s=.8); lantern((-8.4, 6.0, 4.0), p=90, arm=(-8.4, 6.3, 4.3)); lantern((8.4, 6.0, 4.0), p=90, arm=(8.4, 6.3, 4.3))
    gangway('wood'); fl = [M('flag%d' % i, c, None, .85, .05, 0, 8) for i, c in enumerate([(.70, .10, .05), (.80, .72, .56), (.10, .34, .31)])]
    for k in range(-5, 5):
        pts = [(k*3.1+3.1*u, -.70, 7.42-.62*4*u*(1-u)) for u in np.linspace(0, 1, 13)]; tube(pts, .012, tw)
        for i in range(1, 12, 2): a, b = Vector(pts[i-1]), Vector(pts[i+1]); mesh_obj('fg', [a*.8+b*.2, a*.2+b*.8, (a+b)/2+Vector((0, .01, -.36))], [(0, 1, 2)], fl[(i//2+k) % 3])
    # long bars of sun: a colonnade out of sight
    [setattr(box((-19, -24+i*4.3, 9), (1.0, 1.9, 34), mort, bev=0), 'visible_camera', False) for i in range(9)]
    d = (-.70, -.60, .50); bsun(d, (1, .80, .55), 13.0, .7); sky((.20, .34, .62), (.48, .60, .80), (1.0, .88, .72), d, (1, .7, .4), 1.0, 12, .8, (1.1, 1.0, .90), (.60, .62, .68), 1.4, 1.25, cover=.55)
def landing():
    pl = tinted('ochre', (.74, .53, .33), (.60, .38, .21), .86, .5, 1.1, .03, (.27, .17, .10), .75); st = tinted('lime', (.52, .43, .32), (.38, .30, .22), .8, .45, 2.4, .03, (.14, .10, .07), .5)
    A = (-5.6, 0, 5.6); R_ = 1.95; zs = 4.45; op = lambda x, z: any((abs(x-c) < R_ and z < zs) or (x-c)**2+(z-zs)**2 < R_*R_ for c in A)
    # plaster wall with three arches
    r = np.random.default_rng(1); xs = np.linspace(-17, 17, 680); zz = np.linspace(0, 12.5, 250); X, Z = np.meshgrid(xs, zz, indexing='ij'); inside = np.zeros_like(X, bool)
    for c in A: inside |= ((np.abs(X-c) < R_+.25) & (Z < zs)) | ((X-c)**2+(Z-zs)**2 < (R_+.25)**2)
    Y = 3.0+.05*fbm(X*1.2, Z*1.2, 5, 3)+.02*fbm(X*6, Z*6, 4, 4); idx = np.arange(X.size).reshape(X.shape); q = np.stack([idx[:-1, :-1], idx[1:, :-1], idx[1:, 1:], idx[:-1, 1:]], -1); keep = ~(inside[:-1, :-1] & inside[1:, 1:]); V = np.stack([X, Y, Z], -1).reshape(-1, 3); raw('pw', V, q[keep], pl, True, np.ones((len(V), 3))*.98)
    for c in A:
        arch(c, 3.3, zs, R_, st, 17, .42, 1.15, seed=int(c+9)); [multi('col', [(c+s*(R_+.21), 3.3, .37+i*.74) for i in range(6)], [(.44+.05*(i % 2), 1.15, .71) for i in range(6)], .035, st, seed=int(c*3+s)) for s in (-1, 1)]
        for i in range(9): lathe([(0, 0), (.12, 0), (.12, .06), (.06, .1), (.05, .2), (.13, .42), (.05, .66), (.07, .72), (.12, .75), (.12, .82), (0, .82)], st if False else M('balu', (.56, .47, .35), (.36, .28, .2), .75, .2, 0, 4), (c-1.7+i*.425, 3.5, .16), 18)
        box((c, 3.5, 1.08), (3.9, .42, .20), M('balu', (0, 0, 0)), bev=.04); box((c, 3.5, .08), (3.9, .5, .16), M('balu', (0, 0, 0)), bev=.03)
    for s in (-2.8, 2.8): lantern((s, 2.35, 4.6), p=110, arm=(s, 2.95, 4.95), s=1.1)
    # terracotta floor
    n = 60; C = []; 
    for i in range(-34, 35):
        for j in range(-14, 16): C.append((i*.62+(j % 2)*.31, j*.62, -.03))
    C = np.array(C); multi('tiles', C, np.tile([.60, .60, .08], (len(C), 1)), .012, tinted('tile', (.46, .19, .10), (.34, .13, .07), .62, .3, 3, .012, (.10, .06, .04), .5, wet=.2), None, None, 4); box((0, 0, -.12), (60, 30, .12), M('grout', (.22, .17, .13), None, .9), bev=0)
    # potted lemons, jars, laundry baskets
    te = M('terra', (.52, .22, .11), (.34, .13, .07), .8, .15, 0, 4, bump=.3); tw = woodm('cart', (.26, .145, .07)); lem = M('lemon', (.85, .60, .05), None, .4, .1, 0, 14, bump=.15)
    for q, s in ((-9.4, 1.15), (9.2, 1.0), (13.2, 1.2), (-13.4, 1.1)):
        lathe([(0, 0), (.50, 0), (.56, .1), (.72, .9), (.80, .95), (.80, 1.08), (.66, 1.08), (.62, .9), (0, .9)], te, (q, 1.9, 0), 44, scale=s); tube([(q, 1.9, .8), (q+.1, 1.9, 1.6), (q, 1.9, 2.4)], .07, tw); P, N = ball((q, 1.9, 2.9*s), (1.15*s, 1.0*s, 1.0*s), 4200, int(q*3)); leaves('lm', P, N, .19, leafmat(), 2, .5); P, N = ball((q, 1.8, 2.85*s), (1.05*s, .95*s, .9*s), 34, int(q)); [rock(p, (.09, .09, .11), lem, 1, 3, .06, .5) for p in P if p[1] < 2.0]
    bk = M('basket', (.48, .30, .13), (.28, .16, .06), .8, .2, 0, 14, bump=.8, stretch=(1, 1, 4))
    for q in (-11.6, 11.4): lathe([(0, 0), (.52, 0), (.68, .62), (.74, .64), (.72, .70), (.60, .66), (.5, .1), (0, .1)], bk, (q, .7, 0), 40); [rock((q+dx, .7+dy, .72), (.38, .30, .20), M('lin%d' % i, c, None, .9, .05, 0, 6, bump=.4), i, 4, .5, 1.6) for i, (dx, dy, c) in enumerate([(-.2, 0, (.80, .76, .68)), (.22, .1, (.55, .10, .08)), (.05, -.2, (.75, .70, .60))])]
    for s in (-1, 1): ivy((s*15.2, .1), 4.6, 10, 5200, 2.9, 5+s, .2); ivy((s*8.35, 5.4), 2.4, 3.0, 900, 2.9, 9+s, .17)
    # shutters and a high window each side
    for s in (-1, 1): c = s*11.2; box((c, 2.98, 5.0), (1.3, .1, 1.9), emit('winWarm', (1, .58, .22), 2.2), bev=0); gr = woodm('shut', (.10, .24, .22), .6, (3, 3, .3)); [multi('sh', [(c+k*1.05, 2.86, 4.1+i*.155) for i in range(12)], [(.72, .05, .15)]*12, .01, gr, np.tile(np.array(Euler((.45, 0, 0)).to_matrix()), (12, 1, 1))) for k in (-1, 1)]; [box((c+k*1.05+a*.37, 2.86, 5.0), (.07, .10, 1.95), gr) for k in (-1, 1) for a in (-1, 1)]; [box((c+a, 2.88, 5.0), (.06, .1, 1.95), gr) for a in (-.65, 0, .65)]; box((c, 2.88, 5.0), (1.3, .1, .06), gr); box((c, 2.7, 3.95), (1.7, .5, .12), M('balu', (0, 0, 0)), bev=.02)
    # the town below, the hills and the low sun
    rr = random.Random(11); rm = [M('rf%d' % i, c, tuple(k*.55 for k in c), .8, .2, 0, 5, bump=.9, bdist=.08) for i, c in enumerate([(.50, .17, .07), (.42, .13, .06), (.56, .24, .11)])]; wm = [M('tw%d' % i, c, None, .9, .1, 0, 1, bump=.3) for i, c in enumerate([(.72, .52, .30), (.68, .36, .20), (.76, .64, .46), (.52, .46, .40)])]
    for i in range(260): d = 20+rr.random()**1.3*150; house(((rr.random()-.5)*(26+d*1.05), 5+d, -13-d*.055+rr.random()*2.5), 4+rr.random()*3.5, 4+rr.random()*3, 6+rr.random()*5, 1.6+rr.random()*1.2, wm[i % 4], rm[i % 3], i, .22, d < 60)
    lathe([(0, 0), (2.2, 0), (2.2, 12), (2.5, 12.2), (2.5, 12.8), (1.7, 13), (1.7, 15), (2.0, 15.2), (0, 19.5)], wm[2], (-15, 70, -11), 8, smooth=False); lathe([(0, 0), (3, 0), (3, 9), (3.3, 9.2), (3.1, 11), (2.2, 12.6), (.8, 13.6), (.4, 14.2), (.4, 15.4), (0, 17)], M('dome', (.20, .34, .30), None, .5, .2, .4, 2), (13.5, 88, -12), 30)
    hm = M('hill', (.10, .13, .055), (.05, .07, .035), .95, .1, 0, .06, bump=.3, bdist=2); terrain(-400, 400, 130, 900, 160, 80, lambda x, y: -22+(y-130)*.085*fbm(x*.008+3, y*.004, 5, 2)+13*fbm(x*.006, y*.008, 5, 7)-5, hm); box((0, 200, -21), (900, 420, 1), hm, bev=0)
    gangway('iron'); d = (.42, .80, .34); bsun(d, (1, .60, .28), 13, 1.2); o = area((0, -16, 11), (0, 3, 3), (26, 10), (1, .74, .50), 1500); DAY.append(o); o = area((-15, -6, 8), (4, 3, 4), (6, 10), (1, .62, .34), 1100); DAY.append(o)
    sky((.12, .20, .42), (.62, .46, .46), (1.5, .66, .22), d, (1, .55, .22), 2.6, 10, .85, (1.2, .70, .42), (.42, .32, .42), 1.1, 1.25, cover=.50, stretch=(1, 1.8, 1), seed=2)
def bigbell(c, s, tilt=0, frame=True):
    x, y, z = c; bz = M('bronze', (.30, .20, .09), (.10, .17, .13), .38, .25, 1, 2.2, bump=.25, spots=((.13, .24, .19), 3, .58)); P = [(0, 1.0), (.18, 1.0), (.30, .96), (.40, .85), (.45, .6), (.50, .25), (.60, -.1), (.78, -.42), (.92, -.55), (.98, -.62), (.95, -.68), (.86, -.62), (.70, -.42), (.52, -.1), (.42, .3), (.36, .7), (0, .85)]; lathe(P, bz, c, 80, (0, tilt, 0), scale=s)
    for q in (.78, .30, -.36): rr = np.interp(-q, [-r[1] for r in P[:10]], [r[0] for r in P[:10]]); lathe([(rr, -.02), (rr+.022, 0), (rr, .02)], bz, (x+sin(tilt)*q*s, y, z+q*s), 80, (0, tilt, 0), scale=s)
    lathe([(0, 0), (.03, 0), (.03, 1.2), (0, 1.2)], iron(), (x, y, z-.78*s), 12, scale=s); lathe([(0, -.14), (.10, -.10), (.14, 0), (.10, .10), (0, .14)], iron(), (x, y, z-.72*s), 20, scale=s)
    if frame:
        w = woodm('oldbeam', (.17, .10, .055), .7, (.18, 3, 3), stains=.5); box((x, y, z+1.18*s), (2.5*s, .42*s, .36*s), w, bev=.04); [box((x+a*s*.28, y, z+1.1*s), (.10*s, .5*s, .62*s), iron(), bev=.02) for a in (-1, 1)]
        q = Vector((x+1.45*s, y, z+1.18*s)); lathe([(.92, -.05), (1.0, -.05), (1.0, .05), (.92, .05), (.92, -.05)], iron(), q, 60, (0, pi/2, 0), scale=s); [beam(q, q+Vector((0, cos(a)*.95*s, sin(a)*.95*s)), .06*s, iron()) for a in np.linspace(0, 2*pi, 9)[:-1]]
def bells():
    br = tinted('brick', (.30, .165, .10), (.19, .105, .07), .85, .55, 5, .015, (.09, .07, .055), .7); bm = woodm('oldbeam', (.17, .10, .055), .7, (.18, 3, 3), stains=.5); bv = woodm('oldpost', (.18, .105, .058), .7, (3, 3, .18), stains=.5)
    A = (-5.3, 0, 5.3); W = 1.55; zs = 4.6; H = lambda x, z: any((abs(x-c) < W+.26 and 1.7 < z < zs) or ((x-c)**2+(z-zs)**2 < (W+.26)**2 and z >= zs) for c in A)
    wall('bw', -18, 18, 0, 12.5, 4.6, br, .52, .19, .35, H, 4, .02, .010, rough=.010); mo = M('mort2', (.30, .26, .21), None, .95, .1, 0, 12); 
    xs = np.linspace(-18, 18, 720); zz = np.linspace(0, 12.5, 250); X, Z = np.meshgrid(xs, zz, indexing='ij'); ins = np.vectorize(lambda x, z: H(x, z))(X, Z); idx = np.arange(X.size).reshape(X.shape); q = np.stack([idx[:-1, :-1], idx[1:, :-1], idx[1:, 1:], idx[:-1, 1:]], -1); raw('mo', np.stack([X, X*0+4.47, Z], -1).reshape(-1, 3), q[~(ins[:-1, :-1] | ins[1:, 1:])], mo)
    st = tinted('lime', (.42, .39, .34), (.30, .28, .25), .85, .45, 2.4, .03, (.09, .08, .07), .6)
    for c in A:
        arch(c, 4.45, zs, W, st, 15, .30, .75, seed=int(c+9)); [multi('col', [(c+s*(W+.15), 4.45, 1.95+i*.53) for i in range(5)], [(.31+.06*(i % 2), .75, .51) for i in range(5)], .03, st, seed=int(c*3+s)) for s in (-1, 1)]; box((c, 4.35, 1.62), (3.9, .95, .22), M('sill', (.42, .39, .34), None, .8, .2, 0, 4), bev=.04)
        lz = [2.0+i*.44 for i in range(10)]; S = [(max(.3, 2*(W if z < zs else sqrt_(W*W-(z-zs)**2))), .62, .06) for z in lz]; multi('louv', [(c, 4.6, z) for z in lz], S, .01, bm, np.tile(np.array(Euler((-.62, 0, 0)).to_matrix()), (10, 1, 1)), seed=2)
    planks('fl', -18, 18, -7, 4.6, -.04, woodm('floorb', (.27, .17, .095), .62, (.25, 3, 3), stains=.55), .34, .08, 'x', 3, 3.4); box((0, 0, -.2), (60, 40, .1), M('blk', (.01, .01, .01)), bev=0)
    for s in (-1, 1):
        box((s*7.75, 2.3, 4.2), (.55, .55, 8.6), bv, bev=.05); box((s*12.9, 2.3, 4.2), (.55, .55, 8.6), bv, bev=.05); beam((s*7.75, 2.3, 5.6), (s*5.6, 2.3, 7.6), .34, bm, .03); beam((s*7.75, 2.3, 5.6), (s*9.9, 2.3, 7.6), .34, bm, .03); beam((s*12.9, 2.3, 5.6), (s*10.9, 2.3, 7.6), .34, bm, .03); box((s*10.3, 2.3, 7.05), (5.6, .5, .5), bm, bev=.05); bigbell((s*10.35, 1.7, 4.55), 1.72, s*.10)
        box((s*7.75, 2.3, .15), (.95, .95, .5), st if False else M('sill', (0, 0, 0)), bev=.06); tube([(s*9.1, 1.3, 5.5), (s*9.1, 1.3, 2.2), (s*9.15, 1.28, 1.4)], .045, M('rope', (.50, .38, .22), (.30, .21, .11), .95, .1, 0, 20, bump=1, stretch=(1, 1, .4)))
        for k in range(5): lathe([(.34-.02*k, -.045), (.40-.02*k, 0), (.34-.02*k, .045), (.28-.02*k, 0), (.34-.02*k, -.045)], M('rope', (0, 0, 0)), (s*9.15, 1.15, .06+k*.085), 40)
    planks('roofp', -18, 18, -4, 4.6, 12.2, bm, .4, .1, 'x', 9, 4); [box((q, 0, 11.7), (.45, 9, .55), bm, bev=.04) for q in range(-15, 16, 3)]; box((0, 0, 13), (60, 60, .2), M('blk', (0, 0, 0)), bev=0)
    box((0, 2.3, 8.7), (36, .6, .6), bm, bev=.05); [beam((q, 2.3, 8.6), (q, 4.5, 7.2), .28, bm, .03) for q in (-7.75, -2.6, 2.6, 7.75)]
    q = random.Random(8)
    for x, y, s in ((-12.0, .8, 1.5), (12.4, .9, 1.4), (13.6, .2, 1.2)): barrel((x, y, 0), s)
    for i, (x, y, z, s) in enumerate([(-13.8, 1, .4, .8), (-13.6, 1.1, 1.15, .7), (6.6, 3.4, .35, .7), (-6.7, 3.5, .35, .7), (-6.6, 3.5, 1.0, .55)]): box((x, y, z), (s*1.15, s, s), woodm('crate', (.30, .19, .10)), (0, 0, q.random()*.4), .02)
    r = np.random.default_rng(3); n = 5200; P = np.stack([r.normal(0, 1, n)*.9+np.where(r.random(n) < .5, -8.6, 8.4), 3.5+r.normal(0, .35, n), np.abs(r.normal(0, .16, n))+.03], 1); N = r.normal(0, 1, (n, 3)); N /= np.linalg.norm(N, axis=1, keepdims=True); raw_straw(P, N, M('straw', (.62, .46, .18), None, .8, .1, 0, 9))
    for s in (-1, 1): lantern((s*7.35, 1.6, 4.35), p=120, arm=(s*7.6, 2.05, 4.7), s=1.1); lantern((s*2.65, 4.0, 3.9), p=55, arm=(s*2.65, 4.4, 4.2), s=.9)
    gangway('beam'); barea((0, -14, 13), (0, 2, 1), (30, 10), (1, .6, .3), 0); o = area((0, -15, 12.5), (0, 2, 2), (34, 9), (.72, .84, 1), 1250); DAY.append(o); sky((.50, .58, .68), (.62, .68, .74), (.80, .82, .82), (.2, .9, .5), (1, 1, 1), .5, 6, .8, (.95, .97, 1), (.42, .46, .52), 1.0, 1.1, cover=.72)
    for c in A: o = area((c, 8.5, 7.5), (c, 2.0, 1.0), (3.2, 3.4), (.80, .90, 1), 700); DAY.append(o)
def sqrt_(x): return math.sqrt(max(0, x))
def raw_straw(P, N, mat): L = np.array([.0, .13]); w = np.cross(N, [0, 0, 1])*.006; d = N*.16*np.random.default_rng(1).uniform(.5, 1.4, (len(P), 1)); d[:, 2] *= .25; V = np.stack([P-d-w, P-d+w, P+d+w, P+d-w], 1).reshape(-1, 3); F = np.arange(len(P)*4).reshape(-1, 4); return raw('straw', V, F, mat)
def gear(c, r, n, w, mat, spokes=6, rot=0, hub=.2, dep=.18):
    x, y, z = c; lathe([(r*.80, -dep/2), (r*.95, -dep/2), (r*.95, dep/2), (r*.80, dep/2), (r*.80, -dep/2)], mat, c, 90, (pi/2, 0, 0)); a = rot+np.arange(n)*2*pi/n; C = np.stack([x+np.cos(a)*r, np.full(n, y), z+np.sin(a)*r], 1); Q = np.array([[[cos(q), 0, -sin(q)], [0, 1, 0], [sin(q), 0, cos(q)]] for q in a]); multi('gt', C, np.tile([r*.16, dep, 2*pi*r/n*.48], (n, 1)), .02, mat, Q); lathe([(0, -dep*.8), (r*hub, -dep*.8), (r*hub, dep*.8), (0, dep*.8)], mat, c, 40, (pi/2, 0, 0)); [beam((x+cos(q)*r*hub*.8, y, z+sin(q)*r*hub*.8), (x+cos(q)*r*.84, y, z+sin(q)*r*.84), r*.09, mat, .01, dep*.7) for q in rot+np.arange(spokes)*2*pi/spokes]
def clock():
    st = tinted('dark', (.20, .20, .215), (.12, .12, .135), .62, .5, 2.4, .03, (.03, .032, .04), .6, wet=.6); cz, R_ = 7.35, 5.15; H = lambda x, z: x*x+(z-cz)**2 < (R_+.35)**2
    wall('cw', -7.9, 7.9, 0, 14, 3.0, st, 1.2, .54, .7, H, 7, rough=.04); 
    xs = np.linspace(-8, 8, 400); zz = np.linspace(0, 14, 350); X, Z = np.meshgrid(xs, zz, indexing='ij'); ins = X**2+(Z-cz)**2 < (R_+.4)**2; idx = np.arange(X.size).reshape(X.shape); q = np.stack([idx[:-1, :-1], idx[1:, :-1], idx[1:, 1:], idx[:-1, 1:]], -1); raw('mo', np.stack([X, X*0+3.1, Z], -1).reshape(-1, 3), q[~(ins[:-1, :-1] & ins[1:, 1:])], M('mort3', (.05, .05, .055), None, .9))
    arch(0, 2.85, cz, R_, st, 44, .52, .95, 2, 0, 2*pi, .04); br = brass(); gm = M('gun', (.055, .06, .068), (.12, .06, .03), .34, .2, .95, 6, bump=.25)
    lathe([(R_-.30, -.10), (R_-.24, -.22), (R_-.06, -.22), (R_, -.10), (R_, .2), (R_-.30, .2), (R_-.30, -.10)], br, (0, 2.75, cz), 160, (pi/2, 0, 0)); lathe([(3.55, -.05), (3.62, -.09), (3.70, -.05), (3.70, .05), (3.55, .05), (3.55, -.05)], gm, (0, 2.8, cz), 120, (pi/2, 0, 0))
    # milk glass: lit from behind, with the works showing through as shade
    m, t, p, out = new_mat('milk'); co = t.pos(); n = t.noise(co, .9, 6, .6); se = t.n.new('ShaderNodeSeparateXYZ'); t.l.new(co, se.inputs[0]); rad = t.math('SQRT', t.math('ADD', t.math('POWER', se.outputs[0], 2), t.math('POWER', t.math('SUBTRACT', se.outputs[2], cz), 2))); f = t.math('MULTIPLY', t.ramp(t.math('DIVIDE', rad, R_), [(0, .9), (.5, .62), (1, .22)]), t.math('ADD', .6, t.math('MULTIPLY', n, .8))); sh = None
    for gx, gz, gr, gn in ((-1.7, 5.3, 1.35, 14), (1.35, 4.55, 1.0, 11), (2.7, 6.3, 1.0, 10), (-3.3, 7.2, .75, 9)):
        dx = t.math('SUBTRACT', se.outputs[0], gx); dz = t.math('SUBTRACT', se.outputs[2], gz); d = t.math('SQRT', t.math('ADD', t.math('MULTIPLY', dx, dx), t.math('MULTIPLY', dz, dz))); an = t.math('ARCTAN2', dz, dx); tooth = t.math('MULTIPLY', t.math('SINE', t.math('MULTIPLY', an, gn)), .055*gr); e = t.math('SUBTRACT', t.math('ADD', gr, tooth), d); rim = t.math('MULTIPLY', t.ramp(e, [(0, 0), (.09, 1)]), t.ramp(e, [(.26*gr, 1), (.26*gr+.10, 0)])); sp = t.math('MULTIPLY', t.ramp(t.math('ABSOLUTE', t.math('SINE', t.math('MULTIPLY', an, 2.5))), [(.0, 1), (.28, 0)]), t.ramp(e, [(0, 0), (.09, 1)])); g = t.math('MAXIMUM', rim, sp); sh = g if sh is None else t.math('MAXIMUM', sh, g)
    f = t.math('MULTIPLY', f, t.math('SUBTRACT', 1, t.math('MULTIPLY', sh, .72))); p.inputs['Base Color'].default_value = (.36, .33, .27, 1); p.inputs['Roughness'].default_value = .18; col = t.mix(1, (1, .58, .22), t_rgb(t, f), 'MULTIPLY'); t.l.new(col, p.inputs['Emission Color']); EM.append((m, .34)); lathe([(0, 0), (R_-.2, 0)], m, (0, 2.95, cz), 128, (pi/2, 0, 0))
    for k in range(60):
        a = k*pi/30; big = k % 5 == 0; rr = 4.32 if big else 4.62; Rm = np.array([[cos(a), 0, -sin(a)], [0, 1, 0], [sin(a), 0, cos(a)]])
        if big: dia = [(4.45, .20)] if k % 15 else [(4.55, .16), (4.22, .16)]; [multi('nu', [(cos(a)*q+dq*-sin(a), 2.72, cz+sin(a)*q+dq*cos(a))], [(1.0 if k % 15 == 0 else .72, .10, .11)], .02, gm, Rm[None]) for q in (4.28,) for dq in ((-.13, .13) if k % 15 == 0 else (0,))]
        else: multi('nu', [(cos(a)*rr, 2.74, cz+sin(a)*rr)], [(.16, .08, .05)], .01, gm, Rm[None])
    [beam((cos(a)*.3, 2.80, cz+sin(a)*.3), (cos(a)*3.6, 2.80, cz+sin(a)*3.6), .075, gm, .01) for a in np.arange(12)*pi/6+pi/12]
    # the ledge: wet iron plate over a gear rack
    pt = tinted('plate', (.13, .135, .15), (.09, .09, .10), .42, .35, 4, .008, (.10, .05, .025), .5, metal=.85, wet=.75); C = [((i+.5)*1.9-19+(j % 2)*.95, j*1.5-5.6, -.05) for i in range(20) for j in range(6)]; multi('pl', C, np.tile([1.88, 1.48, .10], (len(C), 1)), .015, pt, None, None, 2)
    for i in range(20):
        for j in range(6): [lathe([(0, .025), (.03, .018), (.045, 0)], pt if False else gm, (C[i*6+j][0]+a*.84, C[i*6+j][1]+b*.64, 0), 8) for a in (-1, 1) for b in (-1, 1)]
    box((0, 0, -.25), (60, 13.6, .2), gm, bev=0)
    for s in (-1, 1):
        wall('butt', s*8.9-.9, s*8.9+.9, 0, 10.5, 2.2, st, 1.0, .54, 1.8, None, 11+s); box((s*8.4, 3.0, 5.2), (1.7, 1.0, 10.4), M('mort3', (.05, .05, .055), None, .9), bev=0); [box((s*8.9, 2.2, 10.6+i*.35), (2.2-.4*i, 2.2-.4*i, .34), M('cap', (.17, .17, .185), None, .6, .2, 0, 3, bump=.5), bev=.06) for i in range(4)]
        gear((s*10.9, 2.6, 1.6), 1.55, 18, .3, br, 6, .1); gear((s*12.9, 2.75, 2.9), 1.05, 13, .3, gm, 5, .2); gear((s*12.6, 2.5, .7), .9, 12, .3, M('copper', (.62, .26, .13), (.25, .09, .05), .25, .18, 1, 5, bump=.12), 5)
        lantern((s*8.9, .85, 5.0), p=170, arm=(s*8.9, 1.25, 5.4), s=1.3); [box((s*(11.4+k*1.5), 4.4, 1.0), (.22, .22, 2.2), M('cap', (0, 0, 0)), bev=.03) for k in range(5)]; box((s*14.6, 4.4, 2.15), (7.5, .3, .22), M('cap', (0, 0, 0)), bev=.04)
    rr = random.Random(11); rm = [M('rfn%d' % i, c, tuple(k*.55 for k in c), .55, .2, 0, 5, bump=.9, bdist=.08) for i, c in enumerate([(.12, .10, .13), (.16, .09, .09), (.09, .10, .13)])]; wm = [M('twn%d' % i, c, None, .8, .1, 0, 1, bump=.3) for i, c in enumerate([(.28, .24, .22), (.24, .20, .21), (.30, .28, .28)])]
    for i in range(300): d = 30+rr.random()**1.2*190; s = rr.choice((-1, 1)); house((s*(5+rr.random()*(9+d*.6)), 5+d, -20-d*.055+rr.random()*4), 4+rr.random()*3.5, 4+rr.random()*3, 6+rr.random()*8, 2+rr.random()*2, wm[i % 3], rm[i % 3], i, .62, d < 150)
    box((0, 200, -30), (900, 420, 1), rm[2], bev=0); gangway('rack'); d = (-.7, .5, .10); o = area((0, -16, 14), (0, 3, 2), (30, 12), (.40, .55, 1), 1300); DAY.append(o); sky((.020, .045, .15), (.055, .10, .30), (.42, .26, .34), (-.9, .5, .02), (1, .35, .25), .8, 7, .9, (.20, .20, .36), (.025, .035, .09), 1.0, 1.0, cover=.62, stretch=(1, 1.8, 1), seed=5)
def hall():
    wn = woodm('pan', (.20, .095, .042), .34, (3, 3, .25), .4); wl = woodm('gallery', (.16, .075, .035), .32, (.25, 3, 3), .5); br = brass(); y0 = 6.0
    # damask
    m, t, p, out = new_mat('damask'); co = t.pos(); se = t.n.new('ShaderNodeSeparateXYZ'); t.l.new(co, se.inputs[0]); u = t.math('MULTIPLY', se.outputs[0], 2*pi/.86); v = t.math('MULTIPLY', se.outputs[2], 2*pi/1.25); a = t.math('ADD', t.math('MULTIPLY', t.math('COSINE', u), t.math('COSINE', v)), t.math('MULTIPLY', t.math('COSINE', t.math('MULTIPLY', u, 3)), t.math('MULTIPLY', t.math('COSINE', t.math('MULTIPLY', v, 2)), .45))); k = t.ramp(a, [(.18, 0), (.26, 1)]); t.l.new(t.mix(k, (.115, .012, .014), (.165, .020, .018)), p.inputs['Base Color']); t.l.new(t.mix(k, (.85, .85, .85), (.42, .42, .42)), p.inputs['Roughness']); t.l.new(t.bump(t.noise(co, 60, 4), .15, .004), p.inputs['Normal'])
    box((0, y0+.2, 9.2), (38, .2, 11.4), m, bev=0); planks('ceil', -19, 19, -4, y0+.2, 13.2, wl, .5, .1, 'x', 9, 4); [box((q, 1, 12.7), (.5, 10.5, .7), wl, bev=.05) for q in range(-15, 16, 3)]; box((0, 0, 14), (60, 60, .2), M('blk', (0, 0, 0)), bev=0); box((0, y0+.1, 1.75), (38, .2, 3.5), wn, bev=0)
    for i in range(-10, 11): q = i*1.75; box((q, y0-.03, 1.85), (1.35, .10, 2.3), wl, bev=.05); box((q, y0-.09, 1.85), (1.05, .06, 2.0), wn, bev=.04)
    box((0, y0-.08, 3.55), (38, .30, .16), wl, bev=.04); box((0, y0-.08, .3), (38, .24, .5), wl, bev=.04); box((0, y0-.12, 3.68), (38, .16, .06), br, bev=.02)
    ng = M('night', (.02, .03, .06), None, .08, .05, 0, 2)
    for c in (-5.0, 5.0, -10.6, 10.6):
        F = woodm('winh', (.24, .12, .055), .35, (3, 3, .3), .4); o = area((c, y0-.05, 5.7), (c*.6, -6, 0), (1.9, 3.4), (.45, .62, 1), 420); DAY.append(o); box((c, y0+.05, 5.6), (2.1, .1, 3.4), M('moonpane', (.05, .08, .16), (.03, .05, .11), .1, .05, 0, 1.5), bev=0); [box((c+q, y0-.03, 5.6), (.07, .12, 3.5), F) for q in (-1.05, -.35, .35, 1.05)]; [box((c, y0-.03, z), (2.15, .12, .07), F) for z in (3.95, 4.8, 5.65, 6.5, 7.3)]
        dr = M('drape', (.30, .022, .024), (.17, .010, .013), .78, .1, 0, 5, bump=.2)
        for s in (-1, 1): X = np.linspace(0, 1, 90); Zs = np.linspace(3.0, 7.7, 50); G = np.zeros((90, 50, 3)); pin = 1-.42*np.exp(-((Zs-4.6)/.75)**2); G[..., 0] = c+s*(1.75-(.5-X[:, None])*1.0*pin*s*s); G[..., 1] = y0-.38+.10*np.sin(X[:, None]*34+np.sin(Zs*1.3)*.5)*pin; G[..., 2] = Zs; grid_mesh('dr', G, dr); lathe([(.36, -.05), (.41, 0), (.36, .05)], br, (c+s*1.75, y0-.38, 4.55), 30)
        tube([(c-2.5, y0-.45, 7.75), (c+2.5, y0-.45, 7.75)], .06, br)
    # tapestry with a crossed whisk and spoon
    tp = M('tapes', (.030, .085, .095), (.02, .055, .065), .92, .05, 0, 14, bump=.5); G = np.zeros((60, 40, 3)); X = np.linspace(-1.55, 1.55, 60); Zs = np.linspace(4.15, 7.4, 40); G[..., 0] = X[:, None]; G[..., 2] = Zs; G[..., 1] = y0-.22+.05*np.sin(X[:, None]*5); grid_mesh('tp', G, tp); gd = M('thread', (.62, .42, .12), (.42, .26, .07), .6, .2, .4, 30, bump=.6); tube([(-1.75, y0-.25, 7.45), (1.75, y0-.25, 7.45)], .06, br); [box((s*1.42, y0-.27, 5.8), (.07, .03, 3.1), gd, bev=0) for s in (-1, 1)]; [box((0, y0-.27, z), (2.8, .03, .07), gd, bev=0) for z in (4.3, 7.2)]
    for s in (-1, 1): a = s*.62; d = Vector((sin(a), 0, cos(a))); c0 = Vector((0, y0-.29, 5.75)); beam(c0-d*1.15, c0+d*.25, .09, gd, .02, .03); [tube([c0+d*.25+Vector((cos(a)*k*w_, 0, -sin(a)*k*w_))+d*h_ for h_, w_ in ((0, .02), (.35, 1), (.65, .95), (.88, 0))], .02, gd) for k in (-.24, -.12, 0, .12, .24)] if s < 0 else lathe([(0, -.05), (.27, -.03), (.27, .03), (0, .05)], gd, c0+d*.6, 30, (pi/2, 0, 0))
    # marble floor
    C = [((i+.5)*1.25-25, (j+.5)*1.25-7.5, -.03) for i in range(40) for j in range(12)]
    for k, (nm, a, b) in enumerate([('mw', (.62, .57, .50), (.42, .37, .32)), ('mb', (.055, .045, .042), (.10, .075, .06))]):
        mm, t, p, out = new_mat(nm); co = t.pos(); n = t.noise(co, 1.3, 9, .65, 2.4); ve = t.ramp(t.math('ABSOLUTE', t.math('SUBTRACT', n, .5)), [(0, .45), (.012, 0)]); t.l.new(t.mix(ve, a, b if k == 0 else (.42, .34, .26)), p.inputs['Base Color']); t.l.new(t.math('ADD', .13, t.math('MULTIPLY', t.noise(co, 3, 6, .7), .16)), p.inputs['Roughness']); q = [c for i, c in enumerate(C) if (i//12+i % 12) % 2 == k]; multi('mf%d' % k, q, np.tile([1.245, 1.245, .06], (len(q), 1)), .006, mm)
    # columns
    cm = M('colm', (.50, .42, .33), (.34, .26, .19), .3, .2, 0, 1.6, bump=.1, spots=((.20, .12, .08), 2, .58))
    for s in (-1, 1): lathe([(.62, 0), (.62, .22), (.55, .28), (.58, .40), (.48, .50), (.44, .56), (.43, 3.4), (.40, 6.6), (.46, 6.66), (.44, 6.75), (.58, 7.05), (.66, 7.10), (.66, 7.4)], cm, (s*7.75, 3.6, 0), 60); box((s*7.75, 3.6, .10), (1.5, 1.5, .2), cm, bev=.03); [lathe([(.445, z-.05), (.49, z), (.445, z+.05)], br, (s*7.75, 3.6, 0), 60) for z in (.62, 6.5)]
    # high table
    cl = M('cloth', (.80, .76, .68), (.68, .62, .52), .85, .1, 0, 3, bump=.15); X = np.linspace(-6.4, 6.4, 400); Zs = np.linspace(.08, 1.18, 12); G = np.zeros((400, 12, 3)); G[..., 0] = X[:, None]; G[..., 2] = Zs; G[..., 1] = 4.05-.10*(1-(Zs-.08)/1.1)*(1+.9*np.sin(X[:, None]*7+1.2*np.sin(X[:, None]*1.7))); grid_mesh('cl', G, cl); box((0, 4.7, 1.17), (12.9, 1.35, .05), cl, bev=.02); rn = M('runner', (.42, .028, .030), None, .8, .1, 0, 9, bump=.3); box((0, 4.35, 1.20), (12.9, .5, .012), rn, bev=0)
    sv = M('silver', (.72, .70, .66), (.45, .42, .38), .16, .12, 1, 4, bump=.05); r = random.Random(4); cr = M('crust', (.52, .24, .07), (.30, .11, .03), .55, .25, 0, 6, bump=.4, spots=((.74, .5, .25), 9, .56)); po = M('porc', (.78, .74, .66), None, .18, .05, 0, 4, coat=.6)
    def cand(x, y, z, s=1): lathe([(0, 0), (.26, 0), (.24, .05), (.06, .12), (.05, .5), (.09, .55), (.05, .62), (.045, .95), (0, .95)], sv, (x, y, z), 30, scale=s); [(tube([(x, y, z+.72*s), (x+a*.22*s, y, z+.60*s), (x+a*.40*s, y, z+.74*s), (x+a*.40*s, y, z+.90*s)], .022*s, sv), candle((x+a*.40*s, y, z+.90*s), .36*s, .036*s, 5)) for a in (-1, 1)]; candle((x, y, z+.95*s), .42*s, .036*s, 5)
    for x in (-5.2, -1.9, 1.9, 5.2): cand(x, 4.85, 1.19, 1.15)
    for x in (-3.6, 0, 3.6): lathe([(.58, .02), (.62, .05), (.60, .06), (.56, .06), (.52, .35), (.36, .55), (.10, .64), (.05, .66), (.06, .72), (.09, .76), (.06, .82), (0, .83)], sv, (x, 4.6, 1.2), 50)
    for i in range(12): x = -5.9+i*1.07; lathe([(0, .01), (.18, .01), (.23, .05), (.24, .05), (.24, .06), (0, .03)], po, (x, 4.22, 1.21), 30); (lathe([(0, 0), (.13, 0), (.16, .16), (.165, .17), (.17, .24), (.10, .30), (0, .32)], cr if i % 2 else po, (x, 4.22, 1.24), 24))
    for i in range(6): x = -4.5+i*1.8; lathe([(.005, 0), (.09, 0), (.012, .02), (.012, .2), (.08, .30), (.09, .42), (.07, .50)], M('glas', (.8, .8, .8), None, .04, .02, 0, 3, trans=.95), (x+.3, 4.4, 1.2), 24)
    # chandeliers and side candle stands
    for s in (-1, 1):
        cx, cyy, zz = s*10.4, 1.6, 5.9; [tube([(cx+cos(a)*q, cyy+sin(a)*q*.98, z) for a in np.linspace(0, 2*pi, 60)], w_, br, closed=True) for q, z, w_ in ((1.35, zz, .06), (.75, zz+.75, .045))]; [tube([(cx+cos(a)*1.35, cyy+sin(a)*1.35, zz), (cx+cos(a)*.75, cyy+sin(a)*.75, zz+.75), (cx, cyy, zz+1.6)], .022, br) for a in np.arange(6)*pi/3]; tube([(cx, cyy, zz+1.5), (cx, cyy, 14)], .035, iron())
        for i in range(12): a = i*pi/6; candle((cx+cos(a)*1.35, cyy+sin(a)*1.35, zz+.05), .34, .042, 7, i % 2 == 0)
        for i in range(6): a = i*pi/3+.3; candle((cx+cos(a)*.75, cyy+sin(a)*.75, zz+.80), .30, .040, 7, i % 2 == 0)
        for x, y, h in ((s*8.7, 1.4, 1.9), (s*13.2, 2.6, 2.3)): lathe([(0, 0), (.36, 0), (.34, .06), (.10, .14), (.05, .3), (.045, h-.1), (.16, h), (.17, h+.03), (0, h+.03)], br, (x, y, 0), 30); candle((x, y, h+.03), .55, .075, 26)
        lantern((s*2.55, y0-.75, 5.2), p=40, arm=(s*2.55, y0-.2, 5.5), s=.95)
    gangway('gallery'); barea((0, -15, 11), (0, 3, 2), (26, 8), (1, .62, .34), 620); barea((0, 1.8, 7.3), (0, 2.5, 0), (14, 1.2), (1, .58, .28), 330); o = area((0, -15, 12), (0, 3, 2), (26, 8), (.5, .65, 1), 160); DAY.append(o); sky((.01, .02, .05), (.02, .035, .09), (.05, .06, .12), None, cloud=0, strength=.6)
PL = dict(yard=yard, landing=landing, bells=bells, clock=clock, hall=hall)
if __name__ == '__main__':
    import time, os; name, layer, pct, spp = sys.argv[1], sys.argv[2], float(sys.argv[3]), int(sys.argv[4]); s = reset(); t0 = time.time(); PL[name](); cam(int(os.environ.get('W', 5040)), 2160, 100); s.render.resolution_percentage = int(pct); s.render.use_persistent_data = True; print('built', time.time()-t0, flush=True); s.cycles.max_bounces = 7; s.cycles.diffuse_bounces = 4
    for L in layer.split(','):
        lamponly() if L == 'lamps' else dayonly(); t0 = time.time(); render(f'/home/claude/st/out/pl_{name}_{L}_{int(pct)}', spp, False); print(name, L, time.time()-t0, flush=True)
    if len(sys.argv) > 5: pano(f'/home/claude/st/out/env_{name}_{layer}', (0, -2, 4), 512, 64)
