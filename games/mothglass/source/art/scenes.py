# Mothglass places. Produced by Jack Orville Rose Jr
from lib import *

def mats():
    m = {}
    m['snow'] = M('snow', (.80, .87, .96), (.70, .79, .92), .75, .15, scale=.8, bump=.35, bdist=.12, bscale=9, sss=.0)
    m['stone'] = M('stone', (.23, .23, .25), (.12, .12, .14), .8, .25, scale=1.3, bump=.6, bdist=.08, snow=.55, use_pos=True)
    m['rock'] = M('rock', (.13, .135, .15), (.05, .055, .065), .8, .25, scale=.35, bump=.9, bdist=.4, snow=.5, use_pos=True, kind='crag')
    m['wood'] = M('wood', (.20, .125, .075), (.075, .048, .032), .7, .25, scale=1.6, bump=.5, bdist=.02, stretch=(6, 6, .5), snow=.62)
    m['woodd'] = M('woodd', (.09, .06, .045), (.03, .022, .018), .65, .3, scale=1.6, bump=.5, bdist=.02, stretch=(6, 6, .5), snow=.62)
    m['iron'] = M('iron', (.07, .07, .075), (.03, .03, .033), .5, .35, .85, scale=2, bump=.3, bdist=.01, spots=((.22, .085, .03), 1.6, .55), snow=.72)
    m['rust'] = M('rust', (.27, .10, .04), (.09, .04, .025), .75, .3, .35, scale=2, bump=.5, bdist=.02, snow=.72)
    m['brass'] = M('brass', (.62, .42, .16), (.32, .20, .08), .28, .3, 1, scale=3, bump=.15, bdist=.005)
    m['rope'] = M('rope', (.26, .2, .13), (.12, .09, .06), .9, .1, scale=8, bump=.6, bdist=.01, snow=.5)
    m['canvas'] = M('canvas', (.50, .46, .39), (.33, .30, .26), .9, .1, scale=1.2, bump=.4, bdist=.05, snow=.55)
    m['warm'] = Emit('warm', (1, .52, .18), 14)
    m['warmdim'] = Emit('warmdim', (1, .48, .16), 3.2)
    m['hot'] = Emit('hot', (1, .72, .36), 60)
    m['ice'] = IceMat('ice', snow=.62)
    m['floe'] = IceMat('floe', deep=(.10, .32, .42), lite=(.55, .75, .86), scale=.5, snow=.35)
    m['icicle'] = IceMat('icicle', deep=(.25, .5, .62), lite=(.75, .9, .98), scale=2, rough=.08, sss=.6)
    m['water'] = WaterMat()
    m['brick'] = BrickMat('brick', (.23, .085, .06), (.15, .055, .042), (.20, .19, .18), .5, .17, .6, .6, 'YZ')
    m['brickx'] = BrickMat('brickx', (.23, .085, .06), (.15, .055, .042), (.20, .19, .18), .5, .17, .6, .6, 'XZ')
    m['block'] = BrickMat('block', (.27, .265, .26), (.17, .17, .175), (.07, .07, .075), 1.1, .46, .8, .5, 'SUM')
    m['lblock'] = BrickMat('lblock', (.42, .39, .34), (.30, .275, .245), (.14, .13, .12), 1.0, .44, .7, .55, 'SUM')
    return m

GLASS_COLS = [(.95, .16, .07), (1, .55, .06), (1, .85, .2), (.08, .45, .95), (.05, .7, .55), (.45, .14, .75), (.85, .12, .35)]
def stained(name, s=3, scale=2.6, cols=GLASS_COLS, lead=.03):
    """glowing leaded glass"""
    if name in bpy.data.materials: return bpy.data.materials[name]
    m, t, p, out = new_mat(name); co = t.objco()
    c = t.n.new('ShaderNodeTexVoronoi'); c.inputs['Scale'].default_value = scale; t.l.new(co, c.inputs['Vector'])
    sep = t.n.new('ShaderNodeSeparateColor'); t.l.new(c.outputs['Color'], sep.inputs[0])
    n = len(cols); col = t.ramp(sep.outputs[0], [(i/n, k) for i, k in enumerate(cols)], 'CONSTANT')
    e = t.voro(co, scale, 'DISTANCE_TO_EDGE'); k = t.ramp(e, [(lead, 0), (lead+.012, 1)])
    var = t.math('ADD', .55, t.math('MULTIPLY', t.noise(co, scale*2.2, 5), .9))
    f = t.math('MULTIPLY', k, t.math('MULTIPLY', var, s))
    t.l.new(col, p.inputs['Emission Color']); t.l.new(f, p.inputs['Emission Strength'])
    p.inputs['Base Color'].default_value = (.02, .02, .02, 1); p.inputs['Roughness'].default_value = .25
    return m

def lighthouse(m, c, s=1.0, glow=1, detail=True):
    x, y, z = c
    prof = [(4.6, 0), (4.6, .7), (4.2, .9), (4.1, 3.2), (4.35, 3.35), (4.35, 3.7), (3.95, 3.9), (3.4, 9), (2.9, 15), (2.55, 21), (2.7, 21.3), (3.5, 21.9), (3.7, 22.2), (3.7, 22.6), (2.2, 22.6)]
    lathe(prof, m['lblock'], c, 64, scale=s)
    # stained panes round the base
    g = stained('basepane', 3.5*glow, 2.1)
    for i in range(24):
        a = 2*pi*i/24; o = box((x+cos(a)*4.17*s, y+sin(a)*4.17*s, z+2.05*s), (.12*s, .82*s, 1.75*s), g, (0, 0, a), .0)
        for d in (-1, 1): box((x+(cos(a)*4.2-sin(a)*d*.47)*s, y+(sin(a)*4.2+cos(a)*d*.47)*s, z+2.05*s), (.2*s, .13*s, 2*s), m['stone'], (0, 0, a), .01)
    for h, a in ((7, -1.2), (12, -1.75), (17, -1.4)):
        r = 3.6-(h-7)*.085; box((x+cos(a)*r*s, y+sin(a)*r*s, z+h*s), (.3*s, .6*s, 1.2*s), m['warmdim'], (0, 0, a), .02)
    # gallery rail
    for i in range(32):
        a = 2*pi*i/32; beam((x+cos(a)*3.55*s, y+sin(a)*3.55*s, z+22.6*s), (x+cos(a)*3.55*s, y+sin(a)*3.55*s, z+23.7*s), .06*s, m['iron'], 0)
    for h in (23.1, 23.7):
        tube([(x+cos(2*pi*i/48)*3.55*s, y+sin(2*pi*i/48)*3.55*s, z+h*s) for i in range(48)], .045*s, m['iron'], 6, closed=True)
    # lantern
    lathe([(2.3, 22.6), (2.3, 23.5), (2.1, 23.6)], m['iron'], c, 24, scale=s)
    for i in range(12):
        a = 2*pi*i/12; beam((x+cos(a)*2.15*s, y+sin(a)*2.15*s, z+23.5*s), (x+cos(a)*2.15*s, y+sin(a)*2.15*s, z+26.6*s), .11*s, m['iron'], 0)
    lathe([(2.6, 26.5), (2.65, 26.7), (2.3, 27.2), (1.4, 28.2), (.5, 28.8), (.35, 29.3), (.5, 29.6), (.3, 30), (0, 30.1)], M('dome', (.14, .20, .20), (.05, .09, .09), .5, .3, .7, scale=1.4, snow=.5), c, 40, scale=s)
    beam((x, y, z+30*s), (x, y, z+32*s), .06*s, m['iron'], 0)
    if glow:
        lathe([(0, 23.7), (.9, 24), (1.2, 25), (.9, 26), (0, 26.3)], Emit('lamp', (1, .8, .45), 45*glow), c, 24, scale=s)

def hull(L, B, H, n=40, k=14, sheer=.5):
    """(n,k,3) one closed skin, x along the length"""
    P = np.zeros((n, 2*k+1, 3))
    for i in range(n):
        u = i/(n-1); x = (u-.5)*L
        bw = max(0.02, (sin(pi*min(1, u*1.05+.0))**.55 if u < .5 else (1-((u-.5)*2)**3.2)))*B/2
        bw = max(bw, .03) if u > .02 else B*.28
        top = H*(1+sheer*((u-.45)*2)**2*.45); keel = -.05+(.55*H*max(0, (u-.82)/.18)**2)
        for j in range(2*k+1):
            v = (j-k)/k; a = abs(v)
            yy = bw*(a**.52)*(1 if a > 0 else 0); zz = keel+(top-keel)*(a**2.1)
            P[i, j] = (x, math.copysign(yy, v), zz)
    return P

def ship(m, c, rot=0, L=22, masts=2, heel=0, sails=True, name='ship', trim=None):
    B, H = L*.27, L*.17
    root = link(bpy.data.objects.new(name, None)); root.location = c; root.rotation_euler = (heel, 0, rot)
    ob = []
    hm = M('hullp', (.045, .065, .075), (.02, .03, .036), .55, .3, scale=1.2, bump=.5, bdist=.03, stretch=(.5, 1, 6), spots=((.25, .1, .04), 1.3, .62), snow=.75)
    P = hull(L, B, H); ob.append(grid_mesh('hull', P, hm)); ob.append(mesh_obj('transom', P[0], [tuple(range(P.shape[1]))], hm))
    d = np.stack([np.stack([P[:, 0], P[:, -1]], 1)], 0)[0]; dk = np.zeros((40, 6, 3))
    for j in range(6): dk[:, j] = P[:, 0]+(P[:, -1]-P[:, 0])*j/5; dk[:, j, 2] -= .55-.12*sin(pi*j/5)
    ob.append(grid_mesh('deck', dk, m['woodd']))
    for sgn in (0, -1):
        ob.append(tube([P[i, sgn]+np.array([0, 0, .06]) for i in range(40)], .10*L/22, m['wood'], 8))
        ob.append(tube([P[i, 3 if sgn == 0 else -4]+np.array([0, (-.05 if sgn == 0 else .05), 0]) for i in range(1, 40)], .07*L/22, m['wood'], 6))
    ob.append(box((-L*.27, 0, H*1.15), (L*.17, B*.5, H*.62), m['wood'], bev=.05)); ob.append(box((-L*.27, 0, H*1.5), (L*.2, B*.58, .14), m['woodd'], bev=.03))
    for q in (-.31, -.23): ob.append(box((L*q, -B*.255, H*1.2), (.7, .05, .55), m['warm'], bev=0))
    ob.append(box((L*.08, 0, H*.92), (L*.12, B*.4, .5), m['woodd'], bev=.04))
    def shroud(a, b, r=.018): ob.append(tube([a, b], r*L/22, m['rope'], 4))
    xs = [L*.16, -L*.12][:masts]; hs = [L*.86, L*.72]
    for x, h in zip(xs, hs):
        ob.append(tube([(x, 0, H*.4), (x-.02*h, 0, H+h*.6), (x-.045*h, 0, H+h)], .17*L/22, m['wood'], 10, taper=lambda t: 1-.55*t))
        for f, w in ((.42, .36), (.68, .27)):
            z = H+h*f; ob.append(tube([(x-.03*h, -h*w/1.6, z), (x-.03*h+.1, 0, z+.05), (x-.03*h, h*w/1.6, z)], .085*L/22, m['wood'], 8))
            if sails:
                pts = [(x-.03*h+.12+.07*sin(i*2.1), -h*w/1.8+h*w/.9*i/14, z+.12+.05*sin(i*3.3)) for i in range(15)]
                ob.append(tube(pts, .2*L/22, m['canvas'], 8, taper=lambda t: .55+.45*abs(sin(t*pi*5))))
        for s in (-1, 1):
            for k in range(4):
                shroud((x-L*.05+k*L*.025, s*B*.47, H*1.02), (x-.03*h, 0, H+h*.68))
            for q in range(9):
                f = q/11; a = Vector((x-L*.05, s*B*.47, H*1.02)).lerp(Vector((x-.03*h, 0, H+h*.68)), f); b = Vector((x+L*.025, s*B*.47, H*1.02)).lerp(Vector((x-.03*h, 0, H+h*.68)), f); shroud(a, b, .012)
    shroud((xs[0]-.04*hs[0], 0, H+hs[0]*.95), (L*.66, 0, H*1.75), .022); shroud((xs[0]-.03*hs[0], 0, H+hs[0]*.68), (L*.6, 0, H*1.65), .022)
    if masts > 1: shroud((xs[0]-.04*hs[0], 0, H+hs[0]*.95), (xs[1]-.04*hs[1], 0, H+hs[1]*.95), .02); shroud((xs[1]-.04*hs[1], 0, H+hs[1]*.95), (-L*.5, 0, H*1.35), .02)
    ob.append(tube([(L*.42, 0, H*1.15), (L*.68, 0, H*1.8)], .13*L/22, m['wood'], 8, taper=lambda t: 1-.4*t))
    for o in ob: o.parent = root
    # ice hanging from rails
    ics = [tuple(P[i, 0]+np.array([0, 0, .02])) for i in range(2, 38)]+[tuple(P[i, -1]) for i in range(2, 38)]
    n0 = len(bpy.data.objects); before = set(bpy.data.objects); icicles(ics, m['icicle'], .15, .8, .045, 4)
    for o in set(bpy.data.objects)-before: o.parent = root
    return root

def streetlamp(m, c, h=4.2, on=True, p=260):
    x, y, z = c
    lathe([(.24, 0), (.24, .12), (.14, .25), (.09, .5), (.07, 1.2), (.055, h-.5), (.09, h-.45), (.05, h-.3)], m['iron'], c, 14)
    lathe([(.09, h-.3), (.2, h+.18), (.21, h+.2), (0, h+.21)], m['warm'] if on else m['icicle'], c, 6, smooth=False)
    lathe([(.27, h+.2), (.16, h+.36), (.05, h+.44), (.03, h+.55), (0, h+.56)], m['iron'], c, 6, smooth=False)
    for i in range(6):
        a = i*pi/3; beam((x+cos(a)*.09, y+sin(a)*.09, z+h-.3), (x+cos(a)*.21, y+sin(a)*.21, z+h+.2), .022, m['iron'], 0)
    if on: lamp((x, y, z+h), (1, .55, .22), p, .12)

def barrel(m, c, s=1, rot=(0, 0, 0)):
    o = lathe([(0, 0), (.27, 0), (.29, .02), (.35, .28), (.365, .45), (.35, .62), (.29, .88), (.27, .9), (.25, .86), (0, .86)], m['wood'], c, 20, rot, scale=s)
    for h in (.12, .3, .6, .78):
        r = .30+.07*sin(pi*h/.9); q = lathe([(r+.004, h-.025), (r+.014, h-.02), (r+.014, h+.02), (r+.004, h+.025)], m['rust'], c, 20, rot, scale=s)
def crate(m, c, s=.8, rot=0):
    box((c[0], c[1], c[2]+s/2), (s*.94, s*.94, s*.94), m['woodd'], (0, 0, rot), .01); ca, sa = cos(rot), sin(rot)
    for dx in (-1, 1):
        for dz in (0, 1):
            for ax in (0, 1):
                lx, ly = ((0, dx*s*.47) if ax == 0 else (dx*s*.47, 0)); sz = (s, .05, .11) if ax == 0 else (.05, s, .11)
                box((c[0]+lx*ca-ly*sa, c[1]+lx*sa+ly*ca, c[2]+.06+dz*(s-.12)), sz, m['wood'], (0, 0, rot), .008)

def warehouse(m, x, y, w, d, h, side=1, door=True, seed=0):
    """gable end faces the water; side=+1 faces +x"""
    r = random.Random(seed); face = x+side*d/2
    rh = w*.42; hw = w/2
    V = []; F = []
    for sx in (-1, 1):
        fx = x+sx*d/2
        V += [(fx, y-hw, 0), (fx, y+hw, 0), (fx, y+hw, h), (fx, y, h+rh), (fx, y-hw, h)]
    F = [(0, 4, 3, 2, 1), (5, 6, 7, 8, 9), (0, 5, 9, 4), (1, 2, 7, 6)]
    o = mesh_obj('wh', V, F, m['brick']); o.location = (0, 0, 0)
    sl = m['slate']
    for s in (-1, 1):   # roof slabs with thick uneven snow
        L = math.hypot(hw+.5, rh*(hw+.5)/hw); a = math.atan2(rh, hw)
        cy = y+s*(hw+.5)/2; cz = h+rh-(rh*(hw+.5)/hw)/2+.1
        box((x, cy, cz), (d+.7, L, .16), sl, (-s*a, 0, 0), .02)
        n1, n2 = 60, 24; X, Y = np.meshgrid(np.linspace(-(d+.8)/2, (d+.8)/2, n1), np.linspace(-L/2-.02, L/2+.12, n2), indexing='ij')
        edge = np.minimum(1, np.minimum(((d+.8)/2-np.abs(X))/.25, (L/2+.13-np.abs(Y))/.25)); edge = np.sqrt(np.clip(edge, 0, 1))
        Z = .08+(.22+.16*fbm(X*.7+seed*9, Y*.7, 5, seed))*edge
        q = grid_mesh('rs', np.stack([X, Y, Z], 2), m['snow']); q.location = (x, cy, cz); q.rotation_euler = (-s*a, 0, 0)
        ey = y+s*(hw+.52); ez = h-rh*.5/hw+.02
        icicles([(x-d/2+d*i/70, ey, ez) for i in range(71) if r.random() < .8], m['icicle'], .12, .95, .045, seed+s)
    wm = m['warm']
    for lv in range(int(h//2.6)):
        for k in (-1, 1):
            z = 1.6+lv*2.6; yy = y+k*w*.28; lit = r.random() < .4
            box((face, yy, z), (.16, 1.0, 1.25), m['stone'], bev=.02); box((face+side*.06, yy, z), (.06, .8, 1.05), wm if lit else m['darkglass'], bev=0)
            for g in (-.13, .13): box((face+side*.10, yy+g, z), (.04, .04, 1.05), m['woodd'], bev=0)
            box((face+side*.10, yy, z+.1), (.04, .8, .04), m['woodd'], bev=0); box((face+side*.14, yy, z-.64), (.24, 1.15, .1), m['stone'], bev=.02)
    if door:
        box((face+side*.03, y, 1.35), (.12, 1.9, 2.7), m['woodd'], bev=.02)
        for k in range(7): box((face+side*.10, y-.8+k*.27, 1.35), (.05, .24, 2.6), m['wood'], bev=.01)
        beam((x, y, h+rh*.55), (face+side*1.7, y, h+rh*.55), .2, m['woodd']); tube([(face+side*1.5, y, h+rh*.55), (face+side*1.5, y, h*.55)], .025, m['rope'], 5)
        box((face+side*.05, y, h+rh*.2), (.1, 1.3, 1.6), m['woodd'], bev=.02)
    lathe([(.34, 0), (.34, 1.3), (.42, 1.35), (.42, 1.5), (.25, 1.5)], m['brickx'], (x-side*d*.2, y+hw*.35, h+rh*.55), 12)

def crane(m, c, broken=False, s=1.0):
    x, y, z = c
    lathe([(2.0, 0), (2.0, .4), (1.7, .5), (1.6, 1.6), (1.75, 1.7), (1.75, 1.95), (0, 1.95)], m['block'], c, 28)
    if not broken: root = Matrix.Translation(Vector((x, y, z+1.95))) @ Matrix.Rotation(radians(168), 4, 'Z')
    else: root = Matrix.Translation(Vector((x+.6, y-.3, z+1.5))) @ Matrix.Rotation(radians(196), 4, 'Z') @ Matrix.Rotation(radians(24), 4, 'Y') @ Matrix.Rotation(radians(16), 4, 'X')
    T = lambda p: root @ Vector(p)
    q = root.to_euler()
    def bx(p, sz, mt, bev=.03): return box(T(p), sz, mt, q, bev)
    bx((-1.1, 0, 1.5), (3.4, 2.5, 2.6), m['wood']); bx((-1.1, 0, 2.95), (3.9, 3.0, .18), m['woodd']); bx((-1.1, 0, 3.12), (3.8, 2.9, .22), m['snow'], .1)
    bx((-2.6, 0, .6), (1.4, 2.2, 1.4), m['iron']); bx((.62, .5, 1.8), (.06, .9, .9), m['warm'], 0); bx((-.6, -1.27, 1.8), (.9, .06, .8), m['warm'], 0); bx((-1.9, -1.27, 1.8), (.7, .06, .8), m['darkglass'], 0)
    def lattice(a, b, w0, w1, n):
        a = Vector(a); b = Vector(b); d = (b-a).normalized(); up = Vector((0, 1, 0)); sd = d.cross(up).normalized()
        P = lambda i, sx, sy: T(a.lerp(b, i/n)+(up*sx+sd*sy)*(w0+(w1-w0)*i/n)/2)
        for sx in (-1, 1):
            for sy in (-1, 1): beam(P(0, sx, sy), P(n, sx, sy), .13, m['iron'], .01)
        for i in range(n):
            for (s1, s2) in (((-1, -1), (1, -1)), ((1, -1), (1, 1)), ((1, 1), (-1, 1)), ((-1, 1), (-1, -1))):
                beam(P(i, *s1), P(i+1, *s2), .06, m['iron'], 0); beam(P(i, *s1), P(i, *s2), .06, m['iron'], 0)
    if not broken:
        lattice((.6, 0, .5), (9.4, 0, 11.6), 1.5, .5, 13); lattice((-1.4, 0, 3.1), (-1.8, 0, 7.6), 1.0, .5, 6)
        for d in (-.18, .18): tube([T((-1.8, d, 7.6)), T((9.3, d, 11.7))], .035, m['iron'], 5); tube([T((-1.8, d, 7.6)), T((-2.9, d, 1.3))], .035, m['iron'], 5)
        tip = T((9.5, 0, 11.4)); tube([tip, tip+Vector((0, 0, -4.2))], .03, m['iron'], 5)
        lathe([(0, .5), (.18, .5), (.24, .3), (.24, -.1), (.1, -.3), (0, -.3)], m['rust'], tip+Vector((0, 0, -4.5)), 12)
        icicles([T((.6+8.8*i/40, 0, .3+11.1*i/40)) for i in range(41)], m['icicle'], .2, 1.2, .05, 2)
    else:
        lattice((.6, 0, .5), (3.6, .2, 4.6), 1.5, 1.2, 5)
        for d in (-.18, .18): tube([T((-1.8, d, 6.0)), T((-1, d-.6, 3.4)), T((1.5, d-1.4, 2.0)), T((4, d-2, -.4))], .035, m['iron'], 5)
        root = Matrix.Translation(Vector((x-9.5, y-1.0, z-1.4))) @ Matrix.Rotation(radians(22), 4, 'Z') @ Matrix.Rotation(radians(-13), 4, 'Y')
        T = lambda p: root @ Vector(p)
        lattice((-4, 0, 0), (4.6, 0, .8), 1.2, .5, 9)

def common(m):
    m['slate'] = M('slate', (.10, .105, .12), (.05, .052, .06), .55, .3, scale=2, bump=.7, bdist=.03, snow=.6)
    m['darkglass'] = M('darkglass', (.02, .03, .045), (.01, .015, .02), .1, .1, scale=3, bump=.05)

# =============================================================================
def quay(broken=False):
    m = mats(); common(m)
    sd = (-.50, 1, .135)
    sky((.10, .20, .42), (.36, .45, .62), (.98, .62, .40), sd, (1.0, .50, .20), 7, 26, 1, (1.0, .66, .46), (.24, .29, .42), .62, .62, cover=.50, seed=2, stretch=(.55, 1.5, 1))
    sun_from(sd, (1, .60, .32), 5.0, .7)
    # deck in front: cobbles under trodden snow
    def deck(X, Y):
        p = fbm(X*.5, Y*.5, 6, 3); r1 = np.exp(-((X-.8*np.sin(Y*.4)-2.4)/.55)**2)+np.exp(-((X-.8*np.sin(Y*.4)-4.0)/.55)**2)
        return .05+.42*p*np.clip((np.abs(X)-1)/9+.35, 0, 1.4)-.10*r1+.05*fbm(X*5, Y*5, 4, 9)
    terrain(-24, 24, -14, 5.6, 420, 190, deck, m['snow'])
    for i in range(46):   # coping stones at the quay edge
        x = -23+i*1.02; box((x, 6.0, -.02+R.uniform(-.02, .02)), (.98, .95, .5), m['stone'], (0, 0, R.uniform(-.01, .01)), .05)
    box((0, 6.0, -1.6), (48, .8, 2.8), m['block'], bev=.03)
    icicles([(-23+i*.21, 5.98+.5, -.2) for i in range(220)], m['icicle'], .2, 1.0, .05, 8)
    for x in (-9.5, -4.6, 1.2, 6.8): lathe([(.3, 0), (.26, .1), (.2, .45), (.32, .62), (.33, .75), (.2, .85), (0, .87)], m['iron'], (x, 5.6, .2), 18)
    # left quay with warehouses
    box((-22, 34, -1.3), (16, 60, 3.0), m['block'], bev=.05); terrain(-30, -13.9, 4, 64, 80, 260, lambda X, Y: .24+.3*fbm(X*.6, Y*.6, 5, 5), m['snow'])
    for i, (y, w, d, h) in enumerate(((13, 7.6, 8, 6.2), (22.4, 8.6, 8, 8.2), (32.5, 9, 8, 6.8), (43, 9, 8, 9.4), (54, 9, 8, 7.4))): warehouse(m, -21.2-i*.0, y, w, d, h, 1, seed=i+1)
    for y in (8.5, 17.8, 27.4, 37.6, 48): streetlamp(m, (-15.2, y, .4), 4.4)
    for (x, y, s, r) in ((-15.6, 11.5, 1, .2), (-14.9, 12.6, .8, .6), (-15.5, 12.0, .75, .1), (-15.8, 20.5, 1, .3)): crate(m, (x, y, .4 if s != .75 else 1.4), s, r)
    for i in range(6): barrel(m, (-15+R.uniform(-.5, .5), 23.5+i*.8, .4), 1.1)
    # right mole with the crane
    box((17.5, 22, -1.3), (12.5, 34, 3.0), m['block'], bev=.05); terrain(11.1, 24, 5, 39, 90, 200, lambda X, Y: .24+.35*fbm(X*.6+9, Y*.6, 5, 6), m['snow'])
    crane(m, (13.6, 17, .2), broken)
    streetlamp(m, (11.9, 9.5, .4)); streetlamp(m, (11.9, 29, .4))
    for i in range(5): barrel(m, (17+(i % 3)*.85, 10+i//3*.9, .4), 1.15)
    barrel(m, (16.0, 9.0, .75), 1.15, (pi/2, 0, .4)); crate(m, (19.5, 11, .4), 1.3, .3); crate(m, (20.6, 12.4, .4), 1.1, .9); crate(m, (19.8, 11.4, 1.7), .9, .6)
    warehouse(m, 27.5, 31, 9, 9, 6.5, -1, seed=9)
    # the harbour
    mesh_obj('sea', [(-400, 6, -2.0), (400, 6, -2.0), (400, 900, -2.0), (-400, 900, -2.0)], [(0, 1, 2, 3)], m['water'])
    chan = lambda x, y: abs(x-1.5-2.8*sin(y*.045)) < 1.3+y*.012
    floes(-15, 12, 6.6, 60, 520, m['floe'], 3, .12, .26, chan, -2.05)
    floes(-90, 90, 60, 330, 900, m['floe'], 5, .7, .5, lambda x, y: abs(x-3-9*sin(y*.03)) < 5+y*.02, -2.05)
    ship(m, (-8.2, 27, -2.6), radians(82), 21, 2, .03)
    ship(m, (6.4, 47, -2.7), radians(104), 20, 2, -.02)
    # far shore
    lx, ly = 7.5, 175
    rock((lx, ly, -6), (30, 20, 13), m['rock'], 4, 6, .5); lighthouse(m, (lx, ly, 4.5), 1.0, 1.2)
    for i, (x, y, sx, sz) in enumerate(((-120, 460, 90, 24), (-50, 520, 100, 34), (170, 460, 130, 58), (70, 600, 120, 36), (-300, 430, 90, 26), (290, 420, 120, 80))): rock((x, y, -8), (sx, 60, sz), m['far'] if 'far' in m else m['rock'], 20+i, 6, .55, 1.4)


def arch_pts(w, spring, n=12):
    """pointed arch from (-w/2,0) up and over to (w/2,0)"""
    R0 = w*1.0; pts = [(-w/2, 0)]
    a1 = math.acos((R0-w/2)/R0)
    L = [(-w/2+R0-R0*cos(a1*i/n), spring+R0*sin(a1*i/n)) for i in range(n+1)]
    return pts+L+[(-x, z) for x, z in L[-2::-1]]+[(w/2, 0)]
def prism(pts, d, c, rotz=0, mat=None):
    if sum(a[0]*b[1]-b[0]*a[1] for a, b in zip(pts, pts[1:]+pts[:1])) < 0: pts = pts[::-1]
    n = len(pts); V = [(x, -d/2, z) for x, z in pts]+[(x, d/2, z) for x, z in pts]
    F = [tuple(range(n)), tuple(range(2*n-1, n-1, -1))]+[(i, i+n, (i+1) % n+n, (i+1) % n) for i in range(n)]
    o = mesh_obj('pr', V, F, mat); o.location = c; o.rotation_euler = (0, 0, rotz); return o
def cut(o, cutters):
    for c in cutters:
        b = o.modifiers.new('c', 'BOOLEAN'); b.object = c; b.operation = 'DIFFERENCE'
        c.hide_render = True; c.display_type = 'WIRE'
def clean(o, keep_below=2.0):
    """bake the cuts and drop any crumb left floating"""
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bm = bmesh.new(); bm.from_mesh(me)
    seen = set(); dead = []
    for v in bm.verts:
        if v in seen: continue
        st = [v]; isl = []; seen.add(v)
        while st:
            a = st.pop(); isl.append(a)
            for e in a.link_edges:
                b = e.other_vert(a)
                if b not in seen: seen.add(b); st.append(b)
        if min((o.matrix_world @ a.co).z for a in isl) > keep_below: dead += isl
    bmesh.ops.delete(bm, geom=dead, context='VERTS'); bm.to_mesh(me); bm.free(); o.modifiers.clear(); o.data = me
def moulding(m, w, spring, c, rotz, r=.14, d=0):
    ca, sa = cos(rotz), sin(rotz); return tube([(c[0]+x*ca-d*sa, c[1]+x*sa+d*ca, c[2]+z) for x, z in arch_pts(w, spring, 14)], r, m, 10)
def rubble(m, c, spread, n, seed, s=(.25, .9), mat=None):
    r = random.Random(seed)
    for i in range(n):
        a = r.random()*6.28; q = r.random()**.7; sz = s[0]+(s[1]-s[0])*r.random()**2
        x, y = c[0]+cos(a)*q*spread[0], c[1]+sin(a)*q*spread[1]; z = c[2]+(1-q)*spread[2]*r.random()+sz*.2
        if r.random() < .6: box((x, y, z), (sz*r.uniform(.8, 1.6), sz*r.uniform(.6, 1), sz*r.uniform(.5, .8)), mat or m['stone'], (r.uniform(-.6, .6), r.uniform(-.6, .6), r.random()*3), .05)
        else: rock((x, y, z), (sz*.6, sz*.5, sz*.4), mat or m['stone'], seed*31+i, 3, .4)

def chapel(broken=False):
    m = mats(); common(m)
    sd = (-1, .42, .62)
    sky((.16, .27, .50), (.44, .54, .68), (.92, .78, .62), sd, (1, .72, .42), 2.2, 9, 1, (1, .86, .70), (.38, .44, .56), .8, .8, cover=.48, seed=5, stretch=(1, .6, 1))
    sun_from(sd, (1, .74, .46), 9.0, .5)
    X0 = 12.2; st = m['lblock']; sm = M('smooth', (.44, .41, .36), (.30, .28, .25), .75, .25, scale=1.7, bump=.5, bdist=.04, snow=.6, use_pos=True)
    def fl(X, Y):
        p = fbm(X*.45, Y*.45, 6, 13); d = np.clip((np.abs(X)-7.5)/4, 0, 1)
        slab = np.minimum(np.abs((X/1.6) % 1-.5), np.abs((Y/1.6) % 1-.5)); return .02+.5*p*(.35+d)+.25*d-.05*np.exp(-(slab/.03)**2)
    terrain(-15, 15, -14, 60, 330, 620, fl, m['snow'])
    r = random.Random(5); n = 6; bay = 7.0
    for side in (-1, 1):
        x = side*X0; H = [13.5, 15.5, 13, 16.5, 17, 18] if side < 0 else [15, 12.2, 15.5, 11, 15, 18]
        for i in range(-2, n):
            y = 1.5+i*bay; h = H[max(0, i)]
            w = box((x, y, h/2), (1.3, bay+.02, h), st, bev=0); cs = [prism(arch_pts(3.5, 5.4), 4, (x, y, 1.9), pi/2)]
            for k in range(4):
                yy = y-bay/2+bay*(k+.5)/4; cs.append(rock((x, yy, h+r.uniform(-.1, .9)), (2.2, r.uniform(.8, 1.6), r.uniform(.6, 2.2)), st, i*7+k+(50 if side > 0 else 0), 3, .4, flat=True))
            cut(w, cs); clean(w)
            for dd, rr in ((-side*.66, .17), (-side*.45, .12)): moulding(sm, 3.5+.25, 5.4, (x+dd, y, 1.9), pi/2, rr)
            # mullion and tracery
            for q in (-.0,): beam((x, y+q, 1.9), (x, y+q, 7.6), .17, sm, .03)
            for s2 in (-1, 1): moulding(sm, 1.65, 4.3, (x, y+s2*.85, 1.9), pi/2, .085)
            tube([(x, y+.52*cos(a*pi/10), 8.55+.52*sin(a*pi/10)) for a in range(20)], .085, sm, 8, closed=True)
            if r.random() < .75:   # surviving glass
                g = stained('sg%d%d' % (i % 3, side > 0), .9 if side < 0 else .4, 3.0+i % 3)
                for s2 in (-1, 1):
                    if r.random() < .6: 
                        z1 = r.uniform(2.5, 5.2); o = mesh_obj('g', [(x, y+s2*.85-.72, 1.9), (x, y+s2*.85+.72, 1.9), (x, y+s2*.85+.72, 1.9+z1*r.uniform(.4, 1)), (x, y+s2*.85+r.uniform(-.4, .4), 1.9+z1), (x, y+s2*.85-.72, 1.9+z1*r.uniform(.3, .9))], [(0, 1, 2, 3, 4)], g)
            box((x-side*.75, y, 1.72), (.5, 4.2, .3), sm, bev=.05)
            # clustered pier with broken vault rib
            py = y+bay/2; hh = min(h, H[min(n-1, max(0, i+1))])-1.0
            for dx, dy, rr in ((0, 0, .5), (-side*.42, 0, .2), (0, .42, .2), (0, -.42, .2)):
                lathe([(rr*1.6, 0), (rr*1.6, .35), (rr*1.25, .5), (rr, .75), (rr, hh-1), (rr*1.2, hh-.85), (rr*1.75, hh-.3), (rr*1.75, hh)], sm, (x-side*.95+dx, py+dy, 0), 18)
            k = r.randint(3, 8)
            tube([(x-side*(.95+8*(1-cos(a*pi/2/14))), py, hh-.1+7*sin(a*pi/2/14)) for a in range(k)], .3, sm, 8, taper=lambda t: 1-.25*t*t)
            for a in range(k): pass
            icicles([(x-side*.8, py-.5+q*.1, hh+.1) for q in range(11)], m['icicle'], .2, .9, .045, i+9)
    # the great wall at the end
    ye = 1.5+n*bay-bay/2+.6
    W = box((0, ye, 11), (27, 1.6, 22), st, bev=0); cs = []
    zc = 13.2; RR = 5.2; r0 = r; r = random.Random(77)
    if not broken:
        cs = [prism([(RR*cos(a*pi/24), RR*sin(a*pi/24)) for a in range(48)], 5, (0, ye, zc))]+[prism(arch_pts(1.9, 3.2), 5, (q, ye, 2.6)) for q in (-3, 0, 3)]
        cs += [rock((q, ye, 21.6+abs(q)*-.12+r.uniform(-1, 1)), (2.6, 3, 2.0), st, 90+k, 3, .4, True) for k, q in enumerate(range(-13, 14, 3))]
        cs += [rock((8.8, ye, 20), (3.4, 3, 4), st, 77, 3, .4, True)]
        cut(W, cs); clean(W)
        for rr in (RR+.1, RR-.25): tube([(rr*cos(a*pi/32), ye-.85, zc+rr*sin(a*pi/32)) for a in range(64)], .2, sm, 10, closed=True)
        for a in range(8):
            t = a*pi/4+pi/8; beam((1.2*cos(t), ye-.4, zc+1.2*sin(t)), (RR*cos(t), ye-.4, zc+RR*sin(t)), .26, sm, .05)
            q = a*pi/4; tube([(2.95*cos(q)+.95*cos(k*pi/10), ye-.4, zc+2.95*sin(q)+.95*sin(k*pi/10)) for k in range(20)], .12, sm, 8, closed=True)
        tube([(1.2*cos(a*pi/12), ye-.4, zc+1.2*sin(a*pi/12)) for a in range(24)], .16, sm, 8, closed=True)
        for a in (0, 1, 3, 4, 6): q = a*pi/4; prism([(.9*cos(k*pi/10), .9*sin(k*pi/10)) for k in range(20)], .05, (2.95*cos(q), ye-.4, zc+2.95*sin(q)), 0, stained('rs%d' % (a % 3), .8, 2.4+a*.2))
        for q in (-3, 0, 3):
            moulding(sm, 2.05, 3.2, (q, ye-.85, 2.6), 0, .14)
            if q: prism([(-.85, 0), (.85, 0), (.85, 2.2+q*.3), (.1, 3.6), (-.85, 2.7)], .05, (q, ye-.2, 2.6), 0, stained('rs1', .8, 2.6))
        # bell tower beyond
        box((8.2, ye+12, 13), (7.5, 7.5, 26), st, bev=.05)
        for q in (6.5, 9.9): prism(arch_pts(1.7, 3.6), .3, (q, ye+8.2, 17.5), 0, m['darkglass']); moulding(sm, 1.8, 3.6, (q, ye+8.1, 17.5), 0, .13)
        for q in range(4): lathe([(1, 0), (.9, .3), (0, 5)], m['slate'], (8.2+(-1, 1, 1, -1)[q]*3.4, ye+12+(-1, -1, 1, 1)[q]*3.4, 26), 6, smooth=False)
        lathe([(4.6, 0), (4.2, .6), (0, 11)], m['slate'], (8.2, ye+12, 26), 8, smooth=False)
    else:
        cs = [rock((q, ye, 8.5+abs(q)*.55+r.uniform(-1.2, 1.2)+7), (3.2, 3, 7.5), st, 190+k, 3, .4, True) for k, q in enumerate(range(-12, 13, 3))]+[prism(arch_pts(1.9, 3.2), 5, (q, ye, 2.6)) for q in (-3, 3)]+[rock((0, ye, 5.5), (3.2, 3, 5), st, 230, 3, .4, True)]
        cut(W, cs); clean(W); rubble(m, (0, ye-3, .2), (9.5, 4.5, 3.2), 150, 4, (.4, 1.9), st)
        box((8.6, ye+12, 6), (7.5, 7.5, 12), st, (0, .06, 0), .05); rubble(m, (8, ye+7, 1), (6, 5, 5), 40, 14, (.6, 2.2), st)
        a = lathe([(.0, 1.7), (.5, 1.68), (.75, 1.2), (.85, .6), (1.15, .1), (1.2, 0), (1.05, 0), (.7, .8), (0, 1.4)], m['brass'], (-3.6, ye-6, .8), 32, (1.2, .5, .3), scale=1.5)
    r = r0
    # pews, candles, fallen stone
    for i in range(7):
        for s in (-1, 1):
            if r.random() < .25: continue
            y = 5+i*4.1; x = s*r.uniform(6.6, 7.0); t = (r.uniform(-.1, .1), r.uniform(-.06, .06), r.uniform(-.12, .12))
            box((x, y, .62), (4.2, .55, .09), m['wood'], t, .015); box((x, y+.3, 1.05), (4.2, .07, .8), m['wood'], t, .015)
            for e in (-2.1, 2.1): box((x+e, y+.05, .65), (.1, .8, 1.35), m['woodd'], t, .03)
    rubble(m, (-9.5, 12, .1), (2.4, 9, .8), 40, 21, (.25, 1.0), st); rubble(m, (9.5, 20, .1), (2.4, 12, .8), 44, 22, (.25, 1.1), st)
    for (x, y) in ((-4.0, 9), (4.4, 11.5), (-4.3, 19), (4.2, 25)):
        lathe([(.4, 0), (.36, .06), (.08, .14), (.05, .6), (.08, .7), (.045, .8), (.045, 1.9), (.3, 2.0), (.32, 2.05), (0, 2.05)], m['iron'], (x, y, .1), 16)
        for k in range(5):
            a = k*1.257; h = r.uniform(.2, .5); lathe([(.05, 0), (.05, h), (0, h+.01)], M('wax', (.8, .74, .6), (.7, .6, .45), .5, sss=.3), (x+.22*cos(a), y+.22*sin(a), 2.15), 10); lathe([(0, 0), (.022, .03), (0, .12)], m['hot'], (x+.22*cos(a), y+.22*sin(a), 2.17+h), 8)
        lamp((x, y, 2.8), (1, .52, .2), 110, .15)
    for i, (x, y, sx, sz) in enumerate(((-120, 300, 110, 50), (90, 380, 130, 64))): rock((x, y, -8), (sx, 60, sz), m['rock'], 40+i, 5, .55, 1.4)

def arch3d(f, w, x0, h, R1, seed):
    pass

def icearch(broken=False):
    m = mats(); common(m); sd = (.35, 1, .55)
    sky((.70, .77, .84), (.82, .87, .92), (.96, .97, .99), sd, (1, .97, .92), 1.0, 5, 1, (1, 1, 1), (.72, .79, .86), .9, .85, cover=.55, seed=8)
    sun_from(sd, (1, .95, .88), 2.2, 14)
    big = IceMat('bigice', deep=(.05, .25, .40), lite=(.58, .80, .92), scale=.16, snow=.42, rough=.2, sss=.35)
    def band(y0, W, H, thick, seed, gap=None, mat=big, nu=360, nv=150, zoff=-2):
        """an ice arch: tube swept over a half ellipse with fluted, broken skin"""
        U = np.linspace(-.14, 1.14, nu); V = np.linspace(0, 2*pi, nv+1)
        segs = [(0, nu)] if gap is None else [(0, int(nu*gap[0])), (int(nu*gap[1]), nu)]
        for (a, b) in segs:
            u, v = np.meshgrid(U[a:b], V, indexing='ij'); th = pi*(1-u)
            cx, cz = W*np.cos(th), H*np.sin(np.clip(th, -.5, pi+.5)); nx, nz = np.cos(th), np.sin(th)
            tk = thick*(.62+.75*np.abs(np.cos(th))**1.6)
            if gap is not None: e = np.minimum(1, (np.abs(u-(U[b-1] if a == 0 else U[a]))/.05)); tk = tk*np.sqrt(np.clip(e, 0.02, 1))
            f = fbm(u*22+seed, np.cos(v)*1.4+np.sin(v)*.9+seed, 6, seed, .55, ridged=True); g = fbm(u*70, v*3.2+seed, 5, seed+3); k = fbm(u*5+seed, v*.6, 3, seed+5)
            vor = vnoise(u*46+seed, v*5)  # scallops
            r = tk*(.62+.42*f+.16*g+.35*k-.10*vor)
            X = cx+nx*r*np.cos(v); Z = cz+nz*r*np.cos(v); Y = y0+r*np.sin(v)*1.25+3*(k-.5)
            grid_mesh('arch', np.stack([X, Y, Z+zoff], 2), mat, True)
        # icicle curtain underneath
        rr = random.Random(seed); P = []
        for i in range(420):
            u = rr.uniform(.12, .88)
            if gap and gap[0]-.02 < u < gap[1]+.02: continue
            th = pi*(1-u); t = thick*(.62+.75*abs(cos(th))**1.6)*.72; P.append((cos(th)*(W-t), y0+rr.uniform(-2.2, 2.2), sin(th)*(H-t)+zoff+1.0))
        icicles(P, m['icicle'], .5, 4.2, .10, seed)
    if not broken: band(18, 19.5, 22, 4.9, 11)
    else: band(18, 19.5, 22, 4.9, 11, (.33, .70))
    band(66, 40, 37, 9, 23); band(120, 52, 40, 13, 35, nu=240)
    def fl(X, Y):
        p = fbm(X*.16, Y*.16, 6, 33); s = fbm(X*.5+Y*.1, Y*2.2, 5, 34); d = np.clip((np.abs(X)-9)/8, 0, 1.5); return .05+1.0*p*(.3+d)+.18*s+1.6*d**2-.35*np.exp(-(X/3.2)**2)
    terrain(-60, 60, -14, 150, 420, 560, fl, m['snow'])
    r = random.Random(3)
    for i in range(26):
        s = -1 if i % 2 else 1; y = r.uniform(4, 90); x = s*(10+r.uniform(0, 5)+y*.18); h = r.uniform(1.2, 5)*(1+y*.012); rock((x, y, h*.2), (h*.5, h*.5, h), big, 60+i, 5, .5, 1.3)
    if broken:
        for i in range(34):
            q = r.gauss(0, 5); rock((q, 15+r.uniform(-3.5, 5), r.uniform(-.2, 1.2)*(1-abs(q)/14)), (r.uniform(.5, 2.4), r.uniform(.5, 2), r.uniform(.5, 1.9)), big, 160+i, 4, .5, 1.2, True)
    # lamp-railway posts marching through the arch
    for i in range(9):
        y = 5+i*7.5
        for s in (-1, 1): streetlamp(m, (s*(5.6+i*.05), y, .1), 3.4, True, 60)
        if i < 8:
            for s in (-1, 1): tube([(s*5.6, y+7.5*k/8, 3.2-.5*sin(pi*k/8)) for k in range(9)], .02, m['iron'], 4)
    for i, (x, y, sx, sz) in enumerate(((-210, 420, 150, 90), (190, 460, 170, 110), (0, 700, 200, 60))): rock((x, y, -8), (sx, 60, sz), m['snow'], 70+i, 5, .55, 1.4)

def berg(c, s, seed, m):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=6, radius=1); off = Vector((seed*2.3, seed*4.1, seed))
    for v in bm.verts:
        q = v.co.copy(); d = noise.ridged_multi_fractal(q*.9+off, .9, 2.0, 6, 1, 2)*.35+noise.fractal(q*2.4+off, 1, 2, 5)*.25
        z = q.z; k = 1+.5*d; v.co = Vector((q.x*k, q.y*k, z*k*(1.0+.5*noise.noise(Vector((q.x*1.6, q.y*1.6, seed))))))
        v.co.x += .12*sin(v.co.z*9)*.4
    me = bpy.data.meshes.new('berg'); bm.to_mesh(me); bm.free(); me.polygons.foreach_set('use_smooth', [True]*len(me.polygons)); me.materials.append(m)
    o = link(bpy.data.objects.new('berg', me)); o.location = c; o.scale = s; return o

def blacksea(broken=False):
    m = mats(); common(m); sd = (.10, 1, .20)
    sky((.035, .05, .075), (.12, .155, .20), (.86, .90, .92), sd, (1, .97, .90), 16, 34, 1, (.62, .68, .74), (.055, .07, .095), .75, .95, cover=.63, seed=21, stretch=(.7, 1.6, 1))
    sun_from(sd, (1, .96, .88), 4.6, 2.5)
    w = WaterMat('bsea', (.0025, .006, .010), .05, 1.6, .35, .16)
    def sea(X, Y):
        a = .55*np.sin(X*.13+Y*.35+2*fbm(X*.06, Y*.06, 3, 1))+.35*np.sin(-X*.21+Y*.62+3*fbm(X*.1, Y*.1, 3, 2)); c = fbm(X*.35, Y*.8, 6, 4, .5, ridged=True); return -1.5+.55*a+.75*c+.10*fbm(X*2.4, Y*4, 4, 5, ridged=True)
    terrain(-34, 34, -14, 70, 520, 700, sea, w); terrain(-240, 240, 70, 700, 420, 460, lambda X, Y: -1.5+1.1*fbm(X*.12, Y*.22, 5, 7, ridged=True)*1.2, w)
    big = IceMat('bergice', deep=(.02, .14, .24), lite=(.45, .70, .82), scale=.22, snow=.45, rough=.2, sss=.3)
    berg((-17, 40, -1), (9, 7, 12), 3, big); berg((-30, 95, -2), (18, 12, 17), 9, big); berg((44, 130, -2), (26, 16, 15), 15, big); berg((21, 60, -1.5), (6, 5, 5), 5, big)
    f = floes(-26, 26, 7, 60, 330, m['floe'], 6, .5, .34, lambda x, y: (abs(x-1.5-3*sin(y*.09)) < 4+y*.05) or R.random() < .35, -1.25, .05)
    floes(-120, 120, 60, 300, 420, m['floe'], 9, 1.4, .8, lambda x, y: R.random() < .45 or abs(x-6) < 14, -1.0, .02)
    if not broken:
        ship(m, (8.6, 27, -3.0), radians(152), 25, 2, radians(17)); berg((11.5, 30, -2.2), (7.5, 4.5, 3.4), 27, big); berg((3.8, 25.5, -2.0), (3, 2.2, 1.6), 28, big)
    else:
        P = hull(25, 6.6, 4.2); q = link(bpy.data.objects.new('wreck', None)); q.location = (9.5, 28, -3.4); q.rotation_euler = (radians(28), radians(-14), radians(150))
        for i in range(3, 34, 3): 
            t = tube([tuple(P[i, k]) for k in range(2 if i % 2 else 9, 27)], .16, m['woodd'], 8); t.parent = q
        t = tube([(P[i, 14, 0], 0, P[i, 14, 2]) for i in range(1, 38)], .26, m['woodd'], 8); t.parent = q
        for i in range(24):
            s = R.random()*2-1; box((8+R.uniform(-9, 7), 24+R.uniform(-5, 6), -1.0), (R.uniform(1, 3.4), .28, .08), m['wood'], (R.uniform(-.4, .4), R.uniform(-.4, .4), R.random()*3), .01)
        berg((15, 32, -2.4), (4, 3.5, 2.6), 27, big)
    rock((-46, 250, -5), (36, 22, 15), m['rock'], 4, 5, .5); lighthouse(m, (-46, 250, 7), 1.25, 1.6)
    for i, (x, y, sx, sz) in enumerate(((-300, 620, 150, 44), (300, 640, 180, 56))): rock((x, y, -8), (sx, 60, sz), m['rock'], 80+i, 5, .55, 1.4)

def rosemat(name, s, tex='/home/claude/mg/out/rose.png'):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m, t, p, out = new_mat(name); im = t.n.new('ShaderNodeTexImage'); im.image = bpy.data.images.load(tex); im.extension = 'CLIP'
    co = t.objco(); sep = t.n.new('ShaderNodeSeparateXYZ'); t.l.new(co, sep.inputs[0]); cm = t.n.new('ShaderNodeCombineXYZ')
    t.l.new(t.math('ADD', t.math('MULTIPLY', sep.outputs[0], .5), .5), cm.inputs[0]); t.l.new(t.math('ADD', t.math('MULTIPLY', sep.outputs[2], .5), .5), cm.inputs[1]); t.l.new(cm.outputs[0], im.inputs[0])
    v = t.math('ADD', .6, t.math('MULTIPLY', t.noise(co, 9, 6, .6), .8)); t.l.new(im.outputs[0], p.inputs['Emission Color']); t.l.new(t.math('MULTIPLY', v, s), p.inputs['Emission Strength'])
    p.inputs['Base Color'].default_value = (.01, .01, .012, 1); p.inputs['Roughness'].default_value = .2; return m

def fresnel(m, c, s=1, glow=1):
    """a working lighthouse lens: brass cage, bullseye and prism rings"""
    x, y, z = c; gl, t, p, out = new_mat('lens%g' % s)
    p.inputs['Base Color'].default_value = (.75, .95, .88, 1); p.inputs['Roughness'].default_value = .03; p.inputs['Transmission Weight'].default_value = .85; p.inputs['IOR'].default_value = 1.45
    p.inputs['Emission Color'].default_value = (1, .72, .34, 1); p.inputs['Emission Strength'].default_value = .5*glow
    prof = []
    for i in range(25):
        h = -2.6+5.2*i/24; r = 1.55*math.sqrt(max(0, 1-(h/3.1)**2)); prof += [(r, h), (r+.17, h+.10), (r-.02, h+.19)]
    lathe(prof, gl, c, 40, scale=s, smooth=False)
    lathe([(0, -.5), (.25, -.3), (.32, .1), (.2, .5), (0, .7)], Emit('flame%g' % s, (1, .70, .34), 55*glow), c, 16, scale=s)
    for i in range(8):
        a = i*pi/4; tube([(x+s*cos(a)*(1.62*math.sqrt(max(0, 1-(h/3.1)**2))+.14), y+s*sin(a)*(1.62*math.sqrt(max(0, 1-(h/3.1)**2))+.14), z+h*s) for h in np.linspace(-2.75, 2.75, 15)], .055*s, m['brass'], 8)
        cx, cy = x+s*cos(a+pi/8)*1.72, y+s*sin(a+pi/8)*1.72
    for h, r in ((-2.8, 1.0), (0, 1.76), (2.8, .95)): tube([(x+s*r*cos(k*pi/20), y+s*r*sin(k*pi/20), z+h*s) for k in range(40)], .08*s, m['brass'], 8, closed=True)
    lathe([(1.5, -4.0), (1.5, -3.8), (1.1, -3.6), (.7, -3.3), (.75, -3.0), (1.15, -2.85), (1.15, -2.75), (0, -2.75)], m['brass'], c, 40, scale=s)
    lathe([(1.0, 2.75), (.9, 2.95), (.4, 3.2), (.18, 3.3), (.18, 3.7), (.26, 3.85), (0, 4)], m['brass'], c, 32, scale=s)
def gear(m, c, r, teeth, mat, rot=0, w=.22):
    pts = []
    for i in range(teeth*4):
        a = 2*pi*i/(teeth*4); q = r if i % 4 in (0, 1) else r*.9; pts.append((q*cos(a), q*sin(a)))
    o = prism(pts, w, c, 0, mat); o.rotation_euler = (0, rot, 0)
    k = [prism([(r*.62*cos(a), r*.62*sin(a)) for a in np.linspace(q+.18, q+pi*.4-.18, 8)]+[(r*.24*cos(a), r*.24*sin(a)) for a in np.linspace(q+pi*.4-.35, q+.35, 5)], 2, c) for q in [i*pi*.4 for i in range(5)]]
    for j in k: j.rotation_euler = (0, rot, 0)
    cut(o, k); bevel(o, .02); lathe([(0, -.3), (r*.14, -.3), (r*.14, .3), (0, .3)], m['brass'], c, 20, (pi/2, 0, 0))

def lantern(state=False):
    m = mats(); common(m); healed = state == 'c'; broken = state is True
    sd = (.05, 1, .16)
    if healed: sky((.22, .42, .74), (.62, .72, .82), (1, .80, .55), sd, (1, .76, .42), 8, 22, 1, (1, .88, .74), (.50, .56, .68), .8, 1.1, cover=.42, seed=3); sun_from(sd, (1, .78, .50), 6, .6)
    else: sky((.018, .028, .09), (.075, .07, .19), (.55, .21, .13), sd, (1, .40, .18), 1.7, 16, 1, (.40, .19, .22), (.06, .06, .13), .8, .75, cover=.52, seed=12, stars=1.2); area((0, 60, 22), (0, 10, 4), (30, 14), (.55, .55, 1), 5200)
    dw = M('oak', (.17, .085, .042), (.07, .034, .018), .42, .25, scale=1.4, bump=.35, bdist=.015, stretch=(5, 5, .45), coat=.25); dwx = M('oakx', (.19, .10, .05), (.085, .042, .022), .40, .25, scale=1.3, bump=.35, bdist=.012, stretch=(.4, 5, 5), coat=.3)
    iron = M('giron', (.05, .062, .066), (.025, .03, .033), .42, .3, .85, scale=2, bump=.25, bdist=.01, spots=((.2, .08, .03), 1.5, .62))
    # floor boards follow the depth of the room
    fb = M('floorb', (.17, .095, .05), (.075, .04, .022), .34, .3, scale=1.2, bump=.3, bdist=.01, stretch=(5, .35, 5), coat=.35)
    for i in range(76): box((-19+i*.5, 9, -.06+R.uniform(-.006, .006)), (.485, 50, .12), fb, bev=.012)
    # round iron grating with brass inlay
    for r in (3.4, 5.6, 8.2): lathe([(r-.09, 0), (r-.09, .03), (r+.09, .03), (r+.09, 0)], m['brass'], (0, 13, .0), 96)
    XW = 14.5
    for s in (-1, 1):   # tall side windows between oak posts
        for i in range(7):
            y = -8+i*6.2; box((s*XW, y, 9), (.9, .9, 18), dw, bev=.06); box((s*(XW-.5), y, 9), (.25, .5, 18), dw, bev=.05); lathe([(.62, 0), (.62, .5), (.5, .7)], m['brass'], (s*XW, y, 0), 20); box((s*XW, y, 13.4), (1.15, 1.15, .4), m['brass'], bev=.08); box((s*XW, y, 13.75), (1.3, 1.3, .14), m['brass'], bev=.04)
            box((s*XW, y+3.1, .9), (.6, 5.3, 1.8), dw, bev=.05)
            for q in range(3): box((s*(XW-.33), y+1.35+q*1.75, .95), (.08, 1.45, 1.25), dwx, bev=.06)
            box((s*(XW-.1), y+3.1, 1.9), (.95, 5.4, .16), dw, bev=.04)
            for q in range(1, 6): beam((s*XW, y+q*1.033, 1.9), (s*XW, y+q*1.033, 18), .08, iron, 0)
            for q in range(1, 9): beam((s*XW, y, 1.9+q*1.75), (s*XW, y+6.2, 1.9+q*1.75), .08, iron, 0)
    # end wall with the great round frame
    ye = 34; zc, RR = 12.2, 7.4
    W = box((0, ye, 11), (30, 1.2, 24), dw, bev=0); cs = [prism([((RR+.1)*cos(a*pi/40), (RR+.1)*sin(a*pi/40)) for a in range(80)], 5, (0, ye, zc))]
    if broken: cs += [rock((q, ye, 21+r0), (3.6, 3, 5), dw, 300+int(q), 3, .5, True) for q, r0 in ((-9, 0), (-3, 1.4), (1, 1.6), (4.5, 1), (10, -1))]
    cut(W, cs); clean(W)
    if not broken:
        for i in range(-7, 8): box((i*2, ye-.65, 11), (.22, .14, 23), dw, bev=.04) if abs(i*2) > RR+.3 else None
    lathe([(RR-.35, -.9), (RR-.3, -1.1), (RR+.15, -1.15), (RR+.7, -.95), (RR+.75, -.5), (RR-.35, -.4)], m['brass'], (0, ye, zc), 120, (-pi/2, 0, 0) if False else (pi/2, 0, 0))
    if healed: o = mesh_obj('rose', [(-1, 0, -1), (1, 0, -1), (1, 0, 1), (-1, 0, 1)], [(0, 1, 2, 3)], rosemat('rosemat', 6.0)); o.location = (0, ye-.3, zc); o.scale = (RR, 1, RR); area((0, ye-1, zc), (0, 6, 0), (9, 9), (1, .62, .42), 2600)
    else:
        for i in range(16):   # bare lead ribs, some snapped
            a = i*pi/8+.05; q = RR*R.uniform(.5, 1) if i % 3 else 1.3; tube([(RR*cos(a), ye-.3, zc+RR*sin(a)), ((RR+q)/2*cos(a+.02), ye-.35, zc+(RR+q)/2*sin(a+.02)), (q*cos(a+.05), ye-.5+R.uniform(-.3, .3), zc+q*sin(a+.05))], .075, iron, 6)
            if R.random() < .75:
                b = a+pi/16; g = stained('rim%d' % (i % 4), .7, 1.8, [GLASS_COLS[i % 7], GLASS_COLS[(i+3) % 7]]); mesh_obj('gl', [(RR*cos(a+.03), ye-.3, zc+RR*sin(a+.03)), (RR*cos(a+.36), ye-.3, zc+RR*sin(a+.36)), ((RR-R.uniform(.5, 2))*cos(a+.3), ye-.3, zc+(RR-1.2)*sin(a+.3)), ((RR-R.uniform(.8, 3))*cos(b), ye-.3, zc+(RR-R.uniform(.8, 2.6))*sin(b))], [(0, 1, 2, 3)], g)
        tube([(1.3*cos(k*pi/12), ye-.35, zc+1.3*sin(k*pi/12)) for k in range(24)], .09, iron, 6, closed=True)
    # lamps, gears, lens
    fresnel(m, (0, 24, 4.1), 1.0, 1.0 if not healed else .5); lamp((0, 21.5, 4.4), (1, .62, .28), 900 if not healed else 300, .8)
    for (x, y, h) in ((-10.6, 9, 3.4), (10.6, 9, 3.4), (-10.8, 21, 3.6), (10.8, 21, 3.6)):
        lathe([(.7, 0), (.66, .1), (.2, .3), (.1, .6), (.09, h-.9), (.16, h-.8), (.42, h-.5), (.46, h-.2), (.2, h)], m['brass'], (x, y, 0), 24); lathe([(.2, 0), (.34, .3), (.36, .6), (.22, 1.0), (.15, 1.3)], m['icicle'], (x, y, h), 20); lathe([(0, 0), (.12, .15), (.10, .4), (0, .7)], m['hot'], (x, y, h+.1), 12); lamp((x*.97, y-.3, h+.6), (1, .50, .20), 620 if not healed else 200, .3)
    for (x, z, r, tt, mt) in ((-9.8, 8.3, 2.3, 26, 'brass'), (-12.1, 11.2, 1.5, 18, 'iron'), (-10.6, 13.2, 1.1, 14, 'brass'), (9.9, 8.6, 2.2, 24, 'brass'), (12.3, 11.2, 1.45, 18, 'iron'), (10.2, 13.0, 1.25, 16, 'brass')): gear(m, (x, ye-1.2, z), r, tt, m[mt], z)
    for s in (-1, 1):
        for q in range(3): tube([(s*(9+q*.35), ye-.9, 0), (s*(9+q*.35), ye-.9, 4.2+q*.3), (s*(9.3+q*.35), ye-.9, 4.6+q*.3), (s*14, ye-.9, 4.6+q*.3)], .10, m['brass'], 10)
        # chest, books, coil of rope
        crate(m, (s*12.6, 6.6, 0), 1.2, .2*s); barrel(m, (s*12.3, 12.4, 0), 1.2); 
        for q in range(5): tube([(s*12.2+(.55-.03*q)*cos(k*pi/12), 16+(.55-.03*q)*sin(k*pi/12), .08+q*.13) for k in range(24)], .07, m['rope'], 6, closed=True)
    if broken:
        r = random.Random(4)
        for i in range(70): box((r.uniform(-12, 12), r.uniform(16, 32), r.uniform(.05, .5)), (r.uniform(.5, 3.2), r.uniform(.12, .4), r.uniform(.06, .2)), dwx, (r.uniform(-.5, .5), r.uniform(-.5, .5), r.random()*3), .02)
        for i in range(60): a = r.random()*6; mesh_obj('sh', [(0, 0, 0), (.5, .1, 0), (.3, .5, .1)], [(0, 1, 2)], stained('rim%d' % (i % 4), .8, 1.8)).location = (r.uniform(-9, 9), r.uniform(8, 31), .1)
    else:  # roof ribs
        for i in range(6): y = -2+i*6.2; tube([(-XW+2*XW*k/16, y, 18+4.2*sin(pi*k/16)) for k in range(17)], .3, dw, 8)

def title(broken=False):
    m = mats(); common(m); sd = (-.62, 1, .10)
    sky((.018, .035, .10), (.10, .13, .28), (.62, .34, .32), sd, (1, .45, .25), 2.4, 14, 1, (.46, .36, .46), (.05, .07, .15), .8, .85, cover=.47, seed=31, stars=2.2, stretch=(.6, 1.5, 1))
    sun_from((.55, -.35, .62), (.48, .60, 1), .85, 1)
    rock((9.5, 34, -5.2), (17, 11, 7.4), m['rock'], 4, 6, .42); rock((-9, 26, -3.4), (6, 5, 3.2), m['rock'], 14, 5, .45); rock((24, 24, -4.4), (9, 8, 6), m['rock'], 24, 6, .45)
    lighthouse(m, (8.4, 33.5, 1.4), .82, 1.5)
    # the keeper's cottage and steps
    box((16.2, 35, 4.0), (6, 5, 3.4), m['lblock'], bev=.04)
    for s in (-1, 1): box((16.2, 35+s*1.55, 6.75), (6.8, 3.9, .3), m['snow'], (-s*.7, 0, 0), .1)
    for x in (14.6, 17.6): box((x, 32.45, 4.1), (.9, .1, 1.1), m['warm'], bev=0)
    for i in range(16): box((3.4-i*.42, 28.6-i*.35, 1.6-i*.21), (1.6, .6, .22), m['stone'], (0, 0, .6), .03)
    streetlamp(m, (2.4, 27.2, .8), 3.2); lamp((8, 27.5, 3.2), (1, .5, .22), 700, .6)
    mesh_obj('sea', [(-400, -20, -1.6), (400, -20, -1.6), (400, 900, -1.6), (-400, 900, -1.6)], [(0, 1, 2, 3)], m['water'])
    floes(-34, 34, -10, 70, 900, m['floe'], 13, .16, .3, lambda x, y: abs(x+7-3*sin(y*.08)) < 1.6+y*.03, -1.65); floes(-110, 110, 70, 330, 800, m['floe'], 5, .7, .5, lambda x, y: abs(x+14-9*sin(y*.03)) < 6, -1.65)
    for i, (x, y, sx, sz) in enumerate(((-160, 420, 120, 40), (-40, 560, 110, 34), (190, 460, 140, 60))): rock((x, y, -8), (sx, 60, sz), m['rock'], 20+i, 5, .55, 1.4)

# registry --------------------------------------------------------------------
SCENES = {'quay': quay, 'chapel': chapel, 'icearch': icearch, 'blacksea': blacksea, 'lantern': lantern, 'title': title}
def build(name, broken=False):
    s = reset(); camera(); SCENES[name](broken); return s
if __name__ == '__main__':
    import time
    name, state, mode = sys.argv[1:4]; t0 = time.time()
    build(name, {'a': False, 'b': True}.get(state, state))
    print('build', time.time()-t0, 'objs', len(bpy.data.objects)); t0 = time.time()
    s = bpy.context.scene; out = f'/home/claude/mg/out/{name}_{state}'
    if mode == 'prev':
        s.render.resolution_percentage = int(sys.argv[4]) if len(sys.argv) > 4 else 24
        render(out+'_prev.exr', int(sys.argv[5]) if len(sys.argv) > 5 else 16)
    elif mode == 'final':
        B = {'quay_b': (.33, .93, 0, .92), 'chapel_b': (.27, .73, .16, 1), 'blacksea_b': (.40, .94, .05, .95)}.get(name+'_'+state)
        render(out+'.exr', int(sys.argv[4]) if len(sys.argv) > 4 else 10, border=B)
    elif mode == 'pano': pano(out+'_pano.exr')
    print('render', time.time()-t0)
