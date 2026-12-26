# The five places of Amber Orchard, path traced in layers. Produced by Jack Orville Rose Jr
# python3 places.py <place> <far|mid|near|env> [percent] [samples]
from orchard import *
import sys
place, layer = sys.argv[1], sys.argv[2]; PCT = int(sys.argv[3]) if len(sys.argv) > 3 else 54; SPP = int(sys.argv[4]) if len(sys.argv) > 4 else 24
VW = dict(far=36, mid=40, near=46, env=36)[layer]; s = reset(); s.cycles.transparent_max_bounces = 6; s.cycles.max_bounces = 5; s.cycles.diffuse_bounces = 2; rr = random.Random(5); nr = np.random.default_rng(5)
bark = lambda: scan('bark', 'knotted_pine_bark', .5, (1.05, .92, .78), .9, 1.3); leaf = lambda g=1: leafmat('leaf', g); flower = lambda: leafmat('flower', 1.0, .45); amber = lambda g=.35: ambermat('amber', g)
def ground(fn, x=(-90, 90), y=(-14, 260), mat=None):
    ys = y[0]+(y[1]-y[0])*np.linspace(0, 1, 420)**2.1; xs = np.linspace(*x, 420); X, Y = np.meshgrid(xs, ys, indexing='ij'); return grid_mesh('ground', np.stack([X, Y, fn(X, Y)], 2), mat, True)
def cam(z=3.4, hor=.27): return camera(int(2160*VW/14.4), 2160, PCT, z=z, horizon=1-hor)
def wood(name='wood', a=(.20, .125, .07), b=(.075, .045, .025), rough=.75): return M(name, a, b, rough, .25, scale=1.6, bump=.55, bdist=.025, stretch=(6, 6, .5))
def ladder(c, h, tilt, m, w=.55):
    g = []
    for sx in (-1, 1): g.append(((sx*w*.6, 0, 0), (sx*w*.36, 0, h)))
    for k in range(int(h/.42)): t = (k+.6)*.42/h; g.append(((-w*(.6-.24*t), 0, h*t), (w*(.6-.24*t), 0, h*t)))
    R_ = Euler(tilt).to_matrix()
    for a, b in g: beam(Vector(c)+R_@Vector(a), Vector(c)+R_@Vector(b), .085, m, .015)
def lantern(c, k=1.0, on=30):
    m = M('iron', (.07, .07, .075), (.03, .03, .033), .5, .35, .85, scale=2, bump=.3, bdist=.01, spots=((.22, .085, .03), 1.6, .55)); x, y, z = c; lathe([(0, .62), (.05, .60), (.07, .54), (.22, .42), (.24, .38), (.05, .38)], m, c, 20, scale=k); lathe([(0, 0), (.20, 0), (.22, .05), (.16, .08), (0, .08)], m, c, 20, scale=k); lathe([(.0, .09), (.09, .10), (.11, .2), (.08, .34), (0, .37)], Emit('lampglow', (1, .55, .2), 22), c, 16, scale=k)
    for i in range(4): a = i*pi/2; beam((x+.19*k*cos(a), y+.19*k*sin(a), z+.04*k), (x+.19*k*cos(a), y+.19*k*sin(a), z+.40*k), .022*k, m, 0)
    tube([(x+.10*k*cos(t), y, z+.70*k+.10*k*sin(t)) for t in np.linspace(0, 6.28, 14)], .012*k, m, 6)
    if on: lamp((x, y-.3*k, z+.22*k), (1, .55, .22), on*k*k, .12)
def rope(a, b, sag=.0, r=.035, n=16):
    m = M('rope', (.36, .27, .16), (.16, .11, .06), .9, .1, scale=9, bump=.7, bdist=.012); a, b = np.array(a, float), np.array(b, float); tube([tuple(a+(b-a)*t-np.array([0, 0, sag*4*t*(1-t)])) for t in np.linspace(0, 1, n)], r, m, 6)
def bucket(c, k=1.0): lathe([(0, 0), (.30, 0), (.40, .62), (.43, .62), (.43, .67), (.37, .67), (.28, .06), (0, .06)], wood(), c, 22, scale=k); [lathe([(.325+.02*i*2, .12+i*.36), (.345+.05*i, .12+i*.36), (.35+.05*i, .18+i*.36), (.33+.04*i, .18+i*.36)], M('iron', (.07, .07, .075), None, .5, .3, .85), c, 22, scale=k) for i in (0, 1)]
def apples(c, n, w, k=.16, col=None, seed=1):
    r = random.Random(seed); m = M('apple', (.42, .045, .02), (.50, .24, .04), .32, .1, scale=1.3, bump=.05, coat=.5); st = wood(); base = lathe([(0, .12), (.35, -.02), (.75, .05), (.98, .42), (1.0, .85), (.8, 1.4), (.45, 1.62), (.16, 1.52), (0, 1.36)], m, seg=20, name='apple'); base.hide_render = True
    for i in range(n): q = copy(base, (c[0]+r.gauss(0, w), c[1]+r.gauss(0, w*.7), c[2]+r.random()*.02), (r.uniform(-1.4, 1.4), r.uniform(-1.4, 1.4), 0), k*r.uniform(.8, 1.15)); q.hide_render = False
def crate(c, rot=0, k=1.0, fill=1):
    w = wood('crate', (.34, .23, .12), (.14, .085, .045)); o = Matrix.Translation(Vector(c))@Matrix.Rotation(rot, 4, 'Z')
    for z in (.10, .30, .50):
        for (p, sz) in (((0, -.36, z), (1.1, .03, .15)), ((0, .36, z), (1.1, .03, .15)), ((-.55, 0, z), (.03, .72, .15)), ((.55, 0, z), (.03, .72, .15))): b = box((0, 0, 0), [q*k for q in sz], w, bev=.008); b.matrix_world = o@Matrix.Translation(Vector(p)*k)
    if fill: apples((c[0], c[1], c[2]+.38*k), 26, .24*k, .10*k, seed=int(abs(c[0]*10)))
def put(o, loc, rot=0, sc=1.0, tw=None): c = copy(o, loc, (0, 0, rot), sc); c.hide_render = False; return c
def meadow(fn, n, x, y, gm, seed=3, k=1.0, near=True):
    r = np.random.default_rng(seed); gs = [grassmesh(i, 800, 1.3, .62, mat=gm) for i in range(5)]; Y = y[0]+(y[1]-y[0])*r.random(n)**1.8; X = r.uniform(*x, n)*(1+Y/40*.6); scatter(gs, [(a, b, float(fn(np.array(a), np.array(b)))-.03, k*(1+b/60)) for a, b in zip(X, Y)], (.7, 1.5), seed)
def grove(bloom=False):
    fn = lambda X, Y: .32*fbm(X*.12+3, Y*.12, 4, 2)*(1+np.maximum(0, Y)/30)+.05*fbm(X*1.1, Y*1.1, 3, 8)+np.maximum(0, Y-60)*.045; gm = leafmat('grassm', 1.0, .45); G = scan('soil', 'grass' if bloom else 'forest_leaves_03', .33, (.95, .85, .62) if not bloom else (.8, .95, .5), .95, uvm='POS'); sd = (-.30, .93, .17) if not bloom else (.34, .93, .15)
    sky((.10, .20, .42) if not bloom else (.16, .30, .60), (.62, .50, .42) if not bloom else (.66, .56, .62), (1.3, .72, .30) if not bloom else (1.35, .84, .55), sd, (1, .62, .25), 7, 26, .85, (1.25, .78, .45), (.32, .28, .36), 1.0, 1.0, cover=.46, seed=2); sun_from(sd, (1, .66, .34) if not bloom else (1, .74, .52), 7.5, 1.6); area((0, -16, 14), (0, 6, 4), (26, 10), (.75, .85, 1), 900)
    lv = GOLD if not bloom else GREEN; mt = [bark(), leaf(1.15), flower()]; dn = .50 if not bloom else .34; bl = 0 if not bloom else 1.5
    if layer in ('far', 'env'):
        cam(); ground(fn, mat=G); T = [appletree(i+1, lv, dn, bl, mt, 18)[0] for i in range(4)]
        for t in T: t.hide_render = True
        pts = []
        for row, x0 in enumerate((-34, -21.5, -9.5, 8.5, 21, 34)):
            for k in range(11): y = 9+k*12.5+rr.uniform(-1.5, 1.5)+(row % 2)*4; x = x0*(1+.0*k)+rr.uniform(-1, 1); pts.append((x, y))
        for i, (x, y) in enumerate(pts):
            if abs(x) < 11 and y < 22: continue
            z = float(fn(np.array(x), np.array(y))); put(T[i % 4], (x, y, z-.1), rr.random()*6, rr.uniform(1.25, 1.65))
            if not bloom and y < 60: drips((x+rr.uniform(-.3, .3), y-.75, z+rr.uniform(2.0, 3.4)), .32, 5, amber(.55), i, 1.8, .15, .09, .1)
        meadow(fn, 1500, (-22, 22), (-9, 46), gm); hills = scan('hill', 'grass', .05, (.6, .62, .5), .95, uvm='POS')
        for i, (y, h, sx) in enumerate(((150, 16, .021), (210, 34, .014), (330, 62, .009))): X = np.linspace(-260, 260, 300); ys = np.linspace(0, 60, 24); XX, YY = np.meshgrid(X, ys, indexing='ij'); grid_mesh('hl%d' % i, np.stack([XX, YY+y, (YY/60)**.6*h*(.35+.9*fbm(XX*sx+i*9, YY*sx, 5, i))], 2), hills)
        ladder((-13.2, 8.2, 0), 6.2, (-.22, .12, .2), wood()); [crate((x, y, float(fn(np.array(x), np.array(y)))), a, 1.5) for x, y, a in ((-10.6, 6.6, .3), (-8.9, 7.2, -.2), (12.2, 6.4, .5))]; put(glb('Lantern_01')[0], (0, -40, 0)); apples((1.5, 5, .22), 26, 2.6, .15); r = nr
    if layer == 'mid':
        cam(); G2 = ground(fn, (-30, 30), (-9, 3.5), G); T = [appletree(i+21, lv, dn*1.25, bl*1.1, mt, 40, 1.05, 2.5, lean=.10*(1 if i % 2 else -1))[0] for i in range(2)]; T[0].location = (-18.6, 1.6, .1); T[0].scale = (2.15,)*3; T[1].location = (18.9, 1.2, .1); T[1].scale = (2.3,)*3; T[1].rotation_euler = (0, 0, 2.2)
        meadow(fn, 520, (-22, 22), (-7, 3.2), gm, 9)
        if not bloom: [drips(c, w, n, amber(.55), i, L, .26, .07, .3) for i, (c, w, n, L) in enumerate((((-18.2, .55, 5.0), .55, 9, 3.4), ((18.6, .1, 5.2), .6, 9, 3.6), ((-15.4, .8, 8.6), .5, 6, 1.5), ((15.2, .6, 9.0), .6, 6, 1.6)))]
        crate((-13.6, -1.0, .15), .35, 1.7); crate((13.2, -.6, .15), -.3, 1.6); lantern((-14.9, -1.6, 7.6), 2.0, 60); rope((-14.9, -1.6, 9.0), (-14.7, -1.2, 11.2)); ladder((14.6, -.2, 0), 8.4, (-.10, .16, -.1), wood())
def boulder(c, sz, seed, amp=.55, mat=None): return rock(c, sz, mat, seed, 6, amp*.8, .72)
def resin():
    st = scan('cliff', 'mossy_rock', .22, (.95, .92, .86), .9, uvm='POS', bump=.3); sd = (.55, .55, .62); W_ = wood('scaf', (.42, .30, .18), (.18, .12, .07)); sky((.10, .27, .62), (.42, .62, .88), (.92, .96, 1.0), sd, (1, .92, .75), 3, 40, .7, (1.2, 1.2, 1.2), (.62, .70, .82), 1.0, 1.15, cover=.38, seed=8); sun_from((.55, -.42, .72), (1, .95, .86), 5.2, .6); mt = [bark(), leaf(1.0), flower()]
    if layer in ('far', 'env'):
        cam(9.0, .52); hills = scan('hill', 'grass', .04, (.75, .80, .55), .95, uvm='POS')
        for i, (y, h, sx, b) in enumerate(((90, 26, .022, -34), (150, 46, .015, -40), (250, 88, .010, -46), (420, 150, .006, -50))): X = np.linspace(-420, 420, 420); ys = np.linspace(0, 1, 60); XX, YY = np.meshgrid(X, ys, indexing='ij'); q = fbm(XX*sx+i*9, YY*2.2+i, 6, i, ridged=i > 1); grid_mesh('hl%d' % i, np.stack([XX, YY*70+y, b+YY**.7*h*(.30+1.0*q)], 2), hills if i < 2 else st)
        T = [appletree(i+1, GOLD, .5, 0, mt, 10)[0] for i in range(2)]; [setattr(t, 'hide_render', True) for t in T]
        for i in range(150): x, y = rr.uniform(-75, 75), rr.uniform(50, 105); put(T[i % 2], (x, y, -34+rr.uniform(0, 2)+(y-50)*.10), rr.random()*6, rr.uniform(.9, 1.5))
        # the dam: a slumped sheet of resin between two cliffs, with whole logs set in it
        X = np.linspace(-19, 19, 260); Z = np.linspace(-20, 1, 200); XX, ZZ = np.meshgrid(X, Z, indexing='ij'); dep = 24+.018*XX**2; fold = fbm(XX*.34, ZZ*.05+2, 5, 4)*3.0+fbm(XX*1.5, ZZ*.12, 4, 7)*.55; top = 7.2+1.1*fbm(XX*.25, XX*0, 3, 2)-.008*XX**2; H = ZZ+top; grid_mesh('dam', np.stack([XX, dep-fold+np.exp(-((ZZ-1)/.8)**2)*1.4+np.maximum(0, ZZ+.6)*1.6, H], 2), ambermat('amberbig', .30, .10))
        [drips((x, 21.0+.018*x*x-1.0, 6.4), .5, 6, amber(.4), 40+i, rr.uniform(3, 8), .30, .12, .3) for i, x in enumerate((-13, -7.5, 1.5, 6.5, 12.5))]
        for i in range(9): x = -17+i*4.2+rr.uniform(-1, 1); tube([(x-rr.uniform(1, 3), 20.4+.018*x*x, rr.uniform(-6, 5)), (x+rr.uniform(1, 3), 22.4+.018*x*x, rr.uniform(-6, 6))], rr.uniform(.25, .5), bark(), 14)
        for x, sx in ((-25, 1), (25, -1)):
            for k in range(5): boulder((x+sx*rr.uniform(-1.5, 1.8), 19+k*3, -10+k*6.2), (7.5, 6, 8.5), k+int(x) % 7, .7, st)
        for z in (-3.2, 1.0, 5.2):
            for x in np.arange(-16, 16.1, 4): y = 18.6+.018*x*x; beam((x, y, z-4.2), (x, y, z+1.2), .22, W_, .02); beam((x, y, z), (x+4, 18.6+.018*(x+4)**2, z), .2, W_, .02); beam((x, y, z-4.2), (x+4, 18.6+.018*(x+4)**2, z), .13, W_, .02); box((x+2, y-.55, z+.14), (4.1, 1.3, .09), W_, (0, 0, .036*x))
        ladder((-6, 17.2, 1.1), 4.4, (.12, 0, 0), W_, .8); ladder((9, 17.6, -3.0), 4.4, (.12, 0, 0), W_, .8)
    if layer == 'mid':
        cam(6.5, .45)
        for sx in (-1, 1):
            for k in range(4): boulder((sx*(22.6-.5*k+rr.uniform(-.5, .5)), 2.4-k*.4, .2+k*4.8), (4.6, 3.6, 3.9), k+(9 if sx > 0 else 2), .7, st)
        for k in range(9): boulder((-20+k*5+rr.uniform(-1, 1), 1.5, -2.1+.9*rr.random()+.0035*(k*5-20)**2), (3.4, 2.4, 2.1), k+30, .6, st)
        [drips(c, w, n, amber(.45), i, L, .28, .07, .35) for i, (c, w, n, L) in enumerate((((-17.6, -.8, 13.6), .8, 10, 4.4), ((17.6, -.8, 13.2), .9, 11, 4.0), ((-18.6, -.8, 7.0), .8, 8, 3.2), ((18.3, -.8, 6.4), .7, 8, 3.0), ((0, .2, 15.4), 7.5, 16, 1.9)))]
        beam((-19, .4, 15.0), (19, .4, 15.0), .9, wood('beamw', (.30, .20, .12), (.12, .08, .045)), .06); T, _ = appletree(31, GOLD, .7, 0, mt, 24, .8, 1.4, -.5); T.location = (18.4, .4, 9.2); T.scale = (1.1,)*3; lantern((-15.6, -1, 10.6), 1.9, 40); rope((-15.6, -1, 12.0), (-15.5, -.4, 15))
        for x in (-17.2, 16.8): bucket((x, -1.4, 1.1), 1.5)
        for i in range(60): p = (rr.uniform(-21, 21), rr.uniform(-1.5, 1.2)); 
        gm = leafmat('grassm', 1.0, .45); gs = [grassmesh(i, 500, .9, .5, mat=gm) for i in range(4)]; scatter(gs, [(x, rr.uniform(-1.2, .4), -.35+.0035*x*x+rr.uniform(-.2, .3)) for x in np.linspace(-20, 20, 70)], (.5, 1.1), 3)
def woodwall(name='innerwood', tint=(.40, .235, .12)):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m, t, p, out = new_mat(name); co = t.pos(); v = t.mapping(co, (1, 1, .12)); g = t.noise(v, 2.6, 9, .68, .9); g2 = t.noise(v, 11, 8, .7, .4); rot = t.ramp(t.noise(co, .45, 6, .6), [(.42, 0), (.66, 1)]); c = t.mix(t.ramp(g, [(.32, 0), (.68, 1)]), tuple(x*.28 for x in tint), tint); c = t.mix(t.ramp(g2, [(.5, 0), (.74, .75)]), c, tuple(x*.12 for x in tint)); c = t.mix(rot, c, (.10, .085, .055)); ms = t.ramp(t.noise(co, 1.1, 7, .65), [(.56, 0), (.66, 1)]); c = t.mix(t.math('MULTIPLY', ms, .55), c, (.07, .10, .025)); t.l.new(c, p.inputs['Base Color']); p.inputs['Roughness'].default_value = .62; p.inputs['Coat Weight'].default_value = .12; t.l.new(t.bump(t.math('ADD', t.math('MULTIPLY', g, 1.2), t.math('MULTIPLY', g2, .5)), .9, .14), p.inputs['Normal']); return m
def hollow():
    W_ = woodwall(); s.world.use_nodes = True; bg = [n for n in s.world.node_tree.nodes if n.type == 'BACKGROUND']; bg = bg[0] if bg else s.world.node_tree.nodes.new('ShaderNodeBackground'); bg.inputs[0].default_value = (.10, .13, .20, 1); bg.inputs[1].default_value = .22; o_ = [n for n in s.world.node_tree.nodes if n.type == 'OUTPUT_WORLD'] or [s.world.node_tree.nodes.new('ShaderNodeOutputWorld')]; s.world.node_tree.links.new(bg.outputs[0], o_[0].inputs[0]); P_ = wood('plank', (.33, .21, .12), (.13, .08, .04))
    if layer in ('far', 'env'):
        cam(7.0, .48); th = np.linspace(-.24*pi, 1.24*pi, 700); z = np.linspace(-26, 60, 420); T, Z = np.meshgrid(th, z, indexing='ij'); rib = fbm(np.cos(T)*3.4+5, np.sin(T)*3.4+Z*.018, 5, 3, ridged=True); rib2 = fbm(np.cos(T)*11, np.sin(T)*11+Z*.05, 5, 9); q = 23+3*np.sin(T*2+.6)-5.2*rib-1.3*rib2+2.2*fbm(np.cos(T)*1.3, Z*.10, 4, 6); hole = np.exp(-(((T-pi*.58)/.20)**2+((Z-15)/4.2)**2)*1.0); q = q+hole*9; tr = grid_mesh('trunk', np.stack([q*np.cos(T), 6+q*np.sin(T), Z], 2), W_)
        area((-7, 25, 20), (4, 6, 2), (3.4, 6), (1, .82, .50), 9500); area((0, 8, 54), (0, 6, 0), (12, 12), (.55, .72, 1), 5200); box((-6.8, 28.8, 16.4), (7, .1, 9), Emit('daylight', (1, .82, .52), 9), bev=0)
        for i in range(34):  # a stair that winds up the wall
            a = pi*1.02-i*.085; r_ = 17.2-.35*sin(a*3); c = (r_*cos(a), 6+r_*sin(a), -3.2+i*.66); box(c, (3.0, 1.35, .16), P_, (0, 0, a)); 
            if i % 3 == 0: beam((c[0]*.93, 6+(c[1]-6)*.93, c[2]), (c[0]*.93, 6+(c[1]-6)*.93, c[2]+1.5), .10, P_, .01)
        for x, y, z0, k in ((-12.5, 14, 9.0, 2.3), (-3.5, 19, 5.0, 2.1), (6.5, 18, 10.5, 2.4), (13, 13.5, 5.6, 2.3), (1.5, 21, 15.2, 2.4), (-15, 10, 2.0, 2.1), (15.6, 8.5, 12.8, 2)): lantern((x, y, z0), k, 240); rope((x, y, z0+.7*k), (x+.2, y+.4, 40), 0, .05, 3)
        for x, y, z0 in ((-9, 13, 1.5), (9.5, 15, 1.0), (4, 19, 6.0)): bucket((x, y, z0), 2.0); rope((x, y, z0+1.3), (x, y, 40), 0, .05, 3)
        for z0, a0, a1 in ((8.4, .35, 1.15), (3.4, 1.7, 2.5)):
            for a in np.arange(a0, a1, .06): r_ = 18; box((r_*cos(a), 6+r_*sin(a), z0), (3.2, 1.25, .14), P_, (0, 0, a))
        for a, z0, n in ((.5, 8.5, 4), (.8, 8.5, 3), (2.0, 3.5, 4), (2.3, 3.5, 3)):
            for k in range(n): crate(((17.4-1.5*(k % 2))*cos(a+.05*k), 6+(17.4-1.5*(k % 2))*sin(a+.05*k), z0+(k//2)*.9), a+.2*k, 1.5)
        [drips(((17.6)*cos(a), 6+17.6*sin(a), z0), .9, 9, amber(.5), i, 4.5, .34, .12, .3) for i, (a, z0) in enumerate(((1.35, 11), (.95, 14), (1.9, 12), (2.6, 9.5), (.45, 6)))]
        fn = lambda X, Y: -4+1.6*fbm(X*.2, Y*.2, 5, 4); ground(fn, (-26, 26), (-12, 32), scan('rot', 'forest_leaves_03', .3, (.6, .5, .4), .8, uvm='POS'))
    if layer == 'mid':
        cam(7.2, .5); R_ = scan('barkin', 'knotted_pine_bark', .16, (1.0, .8, .6), .8, uvm='POS', bump=.5)
        for sgn in (-1, 1):  # torn ledges of heartwood, top and bottom
            X = np.linspace(-24, 24, 900); Y = np.linspace(-3.2, 4.5, 60); XX, YY = np.meshgrid(X, Y, indexing='ij'); base = 1.0+.9*fbm(XX*.16+sgn*3, XX*0+sgn, 4, 5)+.010*XX**2*.55; tip = base-.16*np.maximum(0, np.abs(YY+1.2))**1.5+(.95*(fbm(XX*.9, YY*.10+sgn*7, 6, 2, gain=.62)-.5)+.8*(fbm(XX*.35+9, YY*.2+sgn, 3, 12, ridged=True)-.4))*np.exp(-((YY+1.4)/2.4)**2); ZZ = tip if sgn < 0 else 14.6-tip; grid_mesh('ledge%d' % sgn, np.stack([XX, YY, ZZ], 2), W_)
        for sx in (-1, 1):
            X = np.linspace(0, 1, 60); Z = np.linspace(-1, 16, 400); XX, ZZ = np.meshgrid(X, Z, indexing='ij'); q = 19.0-1.0*fbm(ZZ*.25+sx, XX*0, 4, 6)-1.6*fbm(ZZ*.12+sx*4, XX*3.4, 6, 1, ridged=True)*XX; grid_mesh('side%d' % sx, np.stack([sx*(q+4*(1-XX)**1.5), -2+XX*5, ZZ], 2), W_)
        for x, z0, k in ((-15.6, 9.4, 1.9), (15.4, 8.8, 1.9)): lantern((x, -1.6, z0), k, 130); rope((x, -1.6, z0+.7*k), (x, -1.0, 15.2), 0, .04, 4)
        area((0, -14, 16), (0, 0, 2), (18, 5), (.70, .80, 1), 420); area((-8, 8, 12), (0, 0, 3), (5, 5), (1, .8, .5), 900); area((0, 6, -6), (0, 0, 13), (22, 3), (1, .6, .3), 380); [drips(c, w, n, amber(.55), i, L, .24, .07, .3) for i, (c, w, n, L) in enumerate((((-11, -1.4, 13.0), 1.3, 8, 1.9), ((9, -1.4, 13.2), 1.6, 9, 2.0), ((17.4, -1.4, 11), .5, 6, 4), ((-17.6, -1.4, 12), .5, 6, 4)))]
        gl = [grassmesh(i, 260, .5, .3, ((.08, .12, .03), (.14, .18, .05), (.05, .08, .02)), leafmat('grassm', 1, .4)) for i in range(3)]; scatter(gl, [(x, -1.6, .75+.9*float(fbm(np.array(x*.16-3), np.array(-1.), 4, 5))+.0055*x*x) for x in np.linspace(-18, 18, 60)], (.5, 1), 4); crate((-13.2, -1.8, 1.9), .3, 1.4); bucket((12.6, -1.8, 1.9), 1.3)
def root():
    s.world.use_nodes = True; bg = s.world.node_tree.nodes.new('ShaderNodeBackground'); bg.inputs[0].default_value = (.06, .12, .15, 1); bg.inputs[1].default_value = .9; o_ = s.world.node_tree.nodes.new('ShaderNodeOutputWorld'); s.world.node_tree.links.new(bg.outputs[0], o_.inputs[0]); R_ = scan('roots', 'knotted_pine_bark', .30, (.95, .88, .80), .8, 1.2, wet=.25); soil = scan('soil2', 'mossy_rock', .20, (.42, .34, .27), .85, uvm='POS', bump=.5, wet=.2)
    iron = M('ironp', (.13, .16, .17), (.05, .06, .065), .42, .35, .9, scale=1.6, bump=.35, bdist=.015, spots=((.26, .10, .035), 1.3, .56)); green = M('enamel', (.05, .16, .13), (.03, .09, .08), .35, .3, .1, scale=1.3, bump=.3, bdist=.01, spots=((.24, .10, .04), 1.7, .60), coat=.4); brass = M('brassp', (.62, .42, .16), (.32, .20, .08), .28, .3, 1, scale=3, bump=.15, bdist=.005); strip = Emit('strip', (.62, .90, 1), 26)
    def roots(n, y0, y1, seed, rad=(.35, 1.1), xr=22):
        r = np.random.default_rng(seed); ms = Mesh()
        for i in range(n):
            x = r.uniform(-xr, xr); y = r.uniform(y0, y1); P = wander((x, y, 21), (r.normal(0, .35), r.normal(0, .15), -1), r.uniform(18, 30), 46, r, .13, 0, .1); a = r.uniform(*rad); rr_ = a*np.linspace(1, .22, 47); tubes(ms, P, rr_, 26, 0, .30, .30, ridge=.30)
            for j in range(6, 44, 3):
                if r.random() < .62: d = r.normal(0, 1, 3); d[2] = -abs(d[2])*.8; tubes(ms, wander(P[j], d, r.uniform(1.5, 6), 16, r, .22, 0, .4), rr_[j]*.40*np.linspace(1, .12, 17), 9, 0, .5, .4, ridge=.2)
        return ms.obj('rts%d' % seed, [R_])
    def pipe(pts, r, m=None, fl=True):
        m = m or iron; tube(pts, r, m, 18)
        if fl:
            for a, b in zip(pts[:-1], pts[1:]): v = Vector(b)-Vector(a); e = v.to_track_quat('Z', 'Y').to_euler(); [lathe([(r, -.09), (r*1.35, -.09), (r*1.35, .09), (r, .09)], brass if m is green else m, Vector(a)+v*t, 20, e) for t in ((.12, .88) if v.length > 3 else (.5,))]
    def light(c, L, e=(0, 0, 0), pw=260, on=True):
        box(c, (L, .16, .09), strip if on else M('dead', (.2, .24, .25), None, .3), e, .02); box((c[0], c[1]+.05, c[2]+.10), (L+.3, .34, .12), iron, e, .02)
        if on: a = area((c[0], c[1]-.25, c[2]-.12), (c[0], c[1]+1.2, c[2]-4), (L, .3), (.60, .88, 1), pw*3.6)
    if layer in ('far', 'env'):
        cam(6.4, .42); X = np.linspace(-34, 34, 420); Z = np.linspace(-8, 26, 220); XX, ZZ = np.meshgrid(X, Z, indexing='ij'); grid_mesh('back', np.stack([XX, 27-5.5*fbm(XX*.12, ZZ*.12, 7, 2, ridged=True)-.018*XX**2, ZZ], 2), soil); ground(lambda X, Y: -2.2+1.1*fbm(X*.22, Y*.22, 6, 3), (-34, 34), (-12, 30), soil); roots(13, 13, 22, 3); roots(7, 8, 13, 8, (.25, .6))
        for x, y, h, r_ in ((-13.5, 17, 9.5, 2.6), (12.5, 18, 11, 3.0), (1.0, 22, 8.5, 2.3)):
            lathe([(0, 0), (r_*1.12, 0), (r_*1.12, .5), (r_, .6), (r_, h*.8), (r_*.86, h*.92), (r_*.5, h), (0, h+.1)], green, (x, y, -1.8), 40); [lathe([(r_, z), (r_*1.05, z), (r_*1.05, z+.28), (r_, z+.28)], brass, (x, y, -1.8), 40) for z in (h*.25, h*.55, h*.78)]
            c = (x-.2*r_, y-r_*1.02, h*.32); lathe([(0, .10), (.62, .10), (.62, 0), (.75, 0), (.75, .2), (0, .2)], brass, c, 28, (pi/2, 0, 0)); box((c[0], c[1]-.16, c[2]), (1.0, .02, .06), M('needle', (.5, .05, .02), None, .4), (0, .7, 0), 0); box((x, y-r_*1.0, h*.62), (r_*.9, .1, .55), Emit('fire', (1, .36, .08), 8), bev=.03); lamp((x, y-r_-1.1, h*.6), (1, .42, .12), 260, .3)
        for pts, r_ in ((((-30, 15, 11), (-8, 15, 11), (-8, 15, 6.4), (30, 15, 6.4)), .34), (((-30, 16, 2.8), (6, 16, 2.8), (6, 16, 13), (30, 16, 13)), .42), (((-19, 13, -3), (-19, 13, 12.5), (-2, 13, 12.5), (-2, 13, 22)), .28), (((20, 13, -3), (20, 13, 9.4), (9, 13, 9.4), (9, 13, 22)), .30)): pipe(pts, r_)
        for x, z, L, on in ((-15, 13.2, 4.4, 1), (-4.5, 12.0, 4.4, 1), (6.5, 13.4, 4.4, 1), (16.5, 12.4, 4.4, 1), (-10, 4.4, 3, 0), (10.6, 3.4, 3, 1)): light((x, 12 if z > 8 else 14, z), L, (0, rr.uniform(-.03, .03), 0), 520, on)
        [drips((x, y, z), 1.0, 10, amber(.8), i, 5, .32, .12, .4) for i, (x, y, z) in enumerate(((-6.8, 14, 10.8), (3.2, 14.2, 7.4), (17, 14, 9.2), (-17, 14, 7.2)))]; lamp((-6.8, 12, 8.4), (1, .5, .12), 120, .5); lamp((17, 12, 6.4), (1, .5, .12), 120, .5)
    if layer == 'mid':
        cam(7.0, .5); X = np.linspace(-24, 24, 700); Y = np.linspace(-3, 4.5, 60)
        for sgn in (-1, 1): XX, YY = np.meshgrid(X, Y, indexing='ij'); b = .55+1.0*fbm(XX*.2+sgn*3, YY*.25+sgn, 6, 5)+.0062*XX**2-.10*np.abs(YY+1)**1.5; grid_mesh('lg%d' % sgn, np.stack([XX, YY, b if sgn < 0 else 14.9-b], 2), soil)
        r = np.random.default_rng(12); ms = Mesh()
        for i in range(15):
            sx = -1 if i % 2 else 1; x = sx*r.uniform(16.6, 21.5); P = wander((x, r.uniform(-1.5, 2.5), 17), (-sx*r.uniform(-.1, .35), r.normal(0, .1), -1), 20, 40, r, .12); tubes(ms, P, r.uniform(.3, .85)*np.linspace(1, .5, 41), 28, 0, .3, .3, ridge=.3)
            for j in range(4, 38, 4): d = r.normal(0, 1, 3); d[0] = -sx*abs(d[0]); d[2] = -abs(d[2]); tubes(ms, wander(P[j], d, r.uniform(1, 4), 12, r, .24, 0, .5), .16*np.linspace(1, .1, 13), 8, 0, .5, .4, ridge=.2)
        for i in range(26): x = r.uniform(-18, 18); tubes(ms, wander((x, r.uniform(-1, 1), 15.2), (r.normal(0, .3), 0, -1), r.uniform(1, 3.4), 14, r, .2, 0, .2), r.uniform(.05, .18)*np.linspace(1, .1, 15), 9, 0, .5, .4, ridge=.2)
        ms.obj('mroots', [R_]); pipe(((-23, -1, 12.9), (-9.5, -1, 12.9), (-9.5, -1, 17)), .30, green); pipe(((23, -1, 12.4), (12, -1, 12.4), (12, -1, 17)), .34, green); pipe(((-23, -1.4, 1.5), (-15.5, -1.4, 1.5), (-15.5, -1.4, -2)), .36, green); pipe(((23, -1.4, 1.9), (16, -1.4, 1.9), (16, -1.4, -2)), .30, green); light((-14, -1.6, 11.9), 3.4, (0, .03, 0), 130); light((15.2, -1.6, 11.3), 3.4, (0, -.05, 0), 130); area((0, -14, 15), (0, 0, 3), (20, 5), (.6, .85, 1), 1300); lamp((-17, -3, 4), (1, .45, .14), 60, .4); lamp((17.4, -3, 5), (1, .45, .14), 60, .4); [drips(c, w, n, amber(.8), i, L, .24, .07, .3) for i, (c, w, n, L) in enumerate((((-18, -1.6, 11), .8, 9, 3.4), ((18.2, -1.6, 10.4), .7, 9, 3.6), ((3, -.6, 14), 1.6, 7, 1.4)))]
def cloudsea(y0, y1, z, n, seed, mat, r0=2.2):
    """heaps of cloud: lumpy puffs, small in front and huge far away"""
    r = np.random.default_rng(seed); base = []
    for k in range(7):
        bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=6, radius=1); off = Vector((k*7.3, k*3.1, k*5.7))
        for v in bm.verts:
            q = v.co*1.15+off; d = 0; a = .42; f = 1.0
            for i in range(5): c = noise.voronoi(q*f)[0][0]; d += a*(1-min(1, c*1.35)); a *= .5; f *= 2.1
            v.co *= .62+d; v.co.z = v.co.z*.62 if v.co.z > 0 else v.co.z*.25
        me = bpy.data.meshes.new('puff'); bm.to_mesh(me); bm.free(); me.polygons.foreach_set('use_smooth', [True]*len(me.polygons)); me.materials.append(mat); o = link(bpy.data.objects.new('puff', me)); o.hide_render = True; base.append(o)
    for i in range(n):
        t = r.random()**1.7; y = y0+(y1-y0)*t; k = r0*(1+y/26)*r.uniform(.6, 1.5); x = r.uniform(-1, 1)*(24+max(0, y)*1.05); big = fbm(np.array(x*.02+seed), np.array(y*.03), 3, seed); put(base[i % 7], (x, y, z-k*.10+(float(big)-.5)*k*1.1-(.9 if y < 6 else 0)), r.random()*6.28, (k*1.5, k*1.2, k*r.uniform(.7, 1.15)))
    X, Y = np.meshgrid(np.linspace(-500, 500, 90), np.linspace(y0-10, 700, 90), indexing='ij'); grid_mesh('floor%d' % seed, np.stack([X, Y, X*0+z-.9], 2), mat)
def cloudmat():
    m, t, p, out = new_mat('cloudm'); p.inputs['Base Color'].default_value = (.92, .92, .95, 1); p.inputs['Roughness'].default_value = 1; p.inputs['Specular IOR Level'].default_value = 0; p.inputs['Subsurface Weight'].default_value = 1; p.inputs['Subsurface Radius'].default_value = (1, .85, .75); p.inputs['Subsurface Scale'].default_value = 1.6; t.l.new(t.bump(t.noise(t.pos(), .8, 8, .7), .5, .8), p.inputs['Normal']); return m
def blossom():
    sd = (.10, .97, .115); sky((.10, .20, .46), (.70, .50, .56), (1.55, .80, .42), sd, (1, .66, .34), 9, 30, .9, (1.35, .80, .62), (.36, .32, .46), 1.3, 1.1, cover=.50, stretch=(1, 2.2, 1), seed=5); sun_from(sd, (1, .66, .42), 6.0, 2.0); area((0, -18, 16), (0, 4, 4), (30, 10), (.62, .70, 1), 900); mt = [bark(), leaf(1.1), flower()]
    if layer in ('far', 'env'):
        cam(8.0, .47); T = [appletree(i+51, GOLD, .10, .035, mt, 16)[0] for i in range(4)]; [setattr(t, 'hide_render', True) for t in T]
        for i in range(46): y = 22+rr.random()**1.6*120; x = rr.uniform(-1, 1)*(14+y*.75); put(T[i % 4], (x, y, 1.0+rr.uniform(-5.5, -2.0)*1.4), rr.random()*6, rr.uniform(1.5, 2.6))
        iron = M('ironp', (.13, .12, .12), None, .5, .3, .9); [beam((x, y, -4), (x, y, 7), .5, iron) for x, y in ()]
    if layer == 'mid':
        cam(7.0, .5); T = [appletree(61+i, GOLD, .16, .05, mt, 34, 1.1, 1.8)[0] for i in range(3)]
        for t, (x, y, z, rz, k) in zip(T, ((-18.5, 1.6, -3.6, .4, 2.3), (18.2, 1.2, -3.2, 2.0, 2.3), (1.0, 3.4, -8.6, 1.0, 2.2))): t.location = (x, y, z); t.rotation_euler = (0, 0, rz); t.scale = (k,)*3
        [drips(c_, w, n, amber(.6), i, L, .24, .07, .3) for i, (c_, w, n, L) in enumerate((((-15.6, .2, 7), .8, 7, 1.8), ((15.6, .2, 7.2), .9, 7, 1.8)))]; lantern((-13.2, -.8, 6.4), 1.8, 30); rope((-13.2, -.8, 7.7), (-13.4, -.2, 9.6))
def near():
    cam(); mt = [bark(), leaf(.8), flower()]; bl = place in ('blossom', 'spring'); area((0, 6, 12), (0, 0, 4), (30, 6), (1, .7, .4), 1600); area((0, -14, 10), (0, 0, 5), (30, 8), (.6, .7, 1), 300)
    if place in ('hollow', 'root'):
        ms = Mesh(); r = np.random.default_rng(3)
        for i in range(16): x = r.uniform(-23, 23); tubes(ms, wander((x, 0, 15.2), (r.normal(0, .5), 0, -1), r.uniform(1.0, 2.6), 14, r, .25, 0, .2), r.uniform(.10, .3)*np.linspace(1, .1, 15), 12, 0, .5, .4, ridge=.3)
        for i in range(12): x = r.uniform(-23, 23); tubes(ms, wander((x, 0, -.8), (r.normal(0, .6), 0, 1), r.uniform(.8, 1.7), 14, r, .3, 0, .6), r.uniform(.12, .3)*np.linspace(1, .1, 15), 12, 0, .5, .4, ridge=.3)
        ms.obj('n', mt[:1]); return
    T = [appletree(71+i, GREEN if bl else GOLD, .5 if not bl else .25, .9 if bl else 0, mt, 20)[0] for i in range(2)]; [setattr(t, 'hide_render', True) for t in T]
    for i, x in enumerate((-23, -14.5, -4, 7, 15.5, 23.5)): put(T[i % 2], (x, .5, 19.6+rr.uniform(-.3, .8)+(1.1 if abs(x) < 10 else 0)), rr.random()*6, 1.5).rotation_euler = (pi, 0, rr.random()*6)
if layer == 'near': near()
else: dict(grove=grove, spring=lambda: grove(True), resin=resin, hollow=hollow, root=root, blossom=blossom)[place]()
if layer in ('mid', 'near'): s.render.film_transparent = True
out = f'/home/claude/ao/out/{place}_{layer}.exr'
_r = render
def go(path, spp):
    vl = s.view_layers[0]; vl.use_pass_z = True; s.cycles.samples = spp; s.cycles.adaptive_threshold = .03; s.cycles.adaptive_min_samples = 8; im = s.render.image_settings
    try: im.media_type = 'MULTI_LAYER_IMAGE'
    except Exception: pass
    im.file_format = 'OPEN_EXR_MULTILAYER'; im.color_depth = '32'; im.exr_codec = 'ZIP'; s.render.filepath = path; bpy.ops.render.render(write_still=True)
if layer == 'env':
    cd = bpy.data.cameras.new('pano'); c = link(bpy.data.objects.new('pano', cd)); c.location = (0, -2, 7); c.rotation_euler = (pi/2, 0, 0); cd.type = 'PANO'
    try: cd.panorama_type = 'EQUIRECTANGULAR'
    except Exception: cd.cycles.panorama_type = 'EQUIRECTANGULAR'
    s.camera = c; s.render.resolution_x = 512; s.render.resolution_y = 256; s.render.resolution_percentage = 100; go(out, 40)
else: go(out, SPP)
print('DONE', place, layer, flush=True)
