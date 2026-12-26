# Domes of Coral scenery: five reef places built from reusable pieces, path traced with depth.
# Produced by Jack Orville Rose Jr
from lib import *
import lib, time
lib.CAM_Z = 5.0; HOR = 5.0/14.4; FLOOR = 1.25
rr = random.Random(5); U = rr.uniform; NR = np.random.RandomState(5)
def reseed(k): rr.seed(k); NR.seed(k)
hx = lambda h: tuple(((int(h[i:i+2], 16)/255) ** 2.2) for i in (1, 3, 5))
# ---- materials ----------------------------------------------------------------
def coral(name, a, b, tip=None, glow=0, scale=6, bump=.6, kind='polyp', sss=.25, rough=.6, tipc=None):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m, t, p, out = new_mat(name); co = t.objco(); n = t.noise(co, scale*.35, 6, .6, .6)
    col = t.mix(t.ramp(n, [(.32, 0), (.68, 1)]), a, b)
    if kind == 'brain': d = t.voro(t.mapping(co, (1, 1, 1)), scale, 'DISTANCE_TO_EDGE'); w = t.noise(co, scale*1.2, 4, .5, 2.6); h = t.ramp(t.math('ABSOLUTE', t.math('SUBTRACT', w, .5)), [(0, 0), (.09, 1)])
    else: h = t.ramp(t.voro(co, scale*3.2, 'F1'), [(0, 1), (.42, 0)])
    col = t.mix(t.math('MULTIPLY', h, .45), col, tuple(min(1, x*1.9) for x in a)); col = t.mix(t.ramp(t.noise(co, 1.1, 5), [(.5, 0), (.75, .5)]), col, tuple(x*.35 for x in b))
    oi = t.n.new('ShaderNodeObjectInfo'); hs = t.n.new('ShaderNodeHueSaturation'); t.l.new(t.math('ADD', .455, t.math('MULTIPLY', oi.outputs['Random'], .09)), hs.inputs['Hue']); hs.inputs['Saturation'].default_value = .84; t.l.new(t.math('ADD', .42, t.math('MULTIPLY', t.math('FRACT', t.math('MULTIPLY', oi.outputs['Random'], 7.13)), .62)), hs.inputs['Value']); t.l.new(col, hs.inputs['Color']); col = hs.outputs[0]
    t.l.new(col, p.inputs['Base Color']); p.inputs['Roughness'].default_value = rough; t.l.new(t.bump(t.math('ADD', h, t.math('MULTIPLY', t.noise(co, scale*7, 5, .7), .5)), bump, .05), p.inputs['Normal'])
    p.inputs['Subsurface Weight'].default_value = sss; p.inputs['Subsurface Radius'].default_value = (.5, .3, .25); p.inputs['Subsurface Scale'].default_value = .12
    if glow:
        at = t.n.new('ShaderNodeAttribute'); at.attribute_name = 'tip'; g = t.math('MULTIPLY', t.math('POWER', at.outputs['Fac'], 2.2), glow); t.l.new(t.mix(1, t_rgb(t, t.math('ADD', .3, h)), tipc or tip, 'MULTIPLY'), p.inputs['Emission Color']); t.l.new(g, p.inputs['Emission Strength'])
    return m
def tipattr(o, f=None):
    me = o.data; n = len(me.vertices); v = np.zeros(n*3, np.float32); me.vertices.foreach_get('co', v); z = v.reshape(-1, 3)[:, 2]; k = (z-z.min())/max(1e-6, z.max()-z.min()) if f is None else f(v.reshape(-1, 3)); a = me.attributes.new('tip', 'FLOAT', 'POINT'); a.data.foreach_set('value', k.astype(np.float32)); return o
def sandmat(name, a, b, ripple=1.0, scale=1.0):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m, t, p, out = new_mat(name); co = t.pos(); w = t.n.new('ShaderNodeTexWave'); w.bands_direction = 'Y'; w.inputs['Scale'].default_value = .55*scale; w.inputs['Distortion'].default_value = 5; w.inputs['Detail'].default_value = 4; w.inputs['Detail Scale'].default_value = .7; t.l.new(t.mapping(co, (.35, 1, 1)), w.inputs[0])
    n = t.noise(co, .35, 8, .62); n2 = t.noise(co, 9, 8, .75); col = t.mix(t.ramp(n, [(.35, 0), (.65, 1)]), a, b); col = t.mix(t.ramp(n2, [(.5, 0), (.74, .55)]), col, tuple(x*.4 for x in b)); col = t.mix(t.ramp(t.noise(co, .55, 7, .7, .7), [(.50, 0), (.63, .8)]), col, (.075, .085, .045)); sp = t.ramp(t.voro(co, 7, 'F1'), [(0, 1), (.10, 0)]); col = t.mix(t.math('MULTIPLY', sp, .6), col, (.8, .74, .66))
    t.l.new(col, p.inputs['Base Color']); p.inputs['Roughness'].default_value = .88; t.l.new(t.bump(t.math('ADD', t.math('MULTIPLY', w.outputs[1], .55*ripple), t.math('ADD', t.math('MULTIPLY', n2, .30), t.math('MULTIPLY', sp, .25))), .6, .09), p.inputs['Normal']); return m
def rockmat(name, a=(.13, .12, .11), b=(.05, .055, .06), algae=(.16, .20, .07), pink=(.34, .10, .15)):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m, t, p, out = new_mat(name); co = t.pos(); n = t.noise(co, .8, 10, .66, .5); n2 = t.noise(co, 5.5, 9, .72); v = t.voro(co, 2.3, 'DISTANCE_TO_EDGE'); col = t.mix(t.ramp(n, [(.35, 0), (.66, 1)]), b, a)
    col = t.mix(t.ramp(t.noise(co, .9, 6, .7, 1.2), [(.52, 0), (.64, .85)]), col, algae); col = t.mix(t.ramp(t.noise(co, 1.7, 7, .7, .8), [(.57, 0), (.66, .9)]), col, pink); col = t.mix(t.ramp(t.noise(co, 2.6, 6, .7, .8), [(.62, 0), (.70, .9)]), col, (.42, .20, .05)); col = t.mix(t.ramp(n2, [(.42, .6), (.62, 0)]), col, tuple(x*.25 for x in b))
    g = t.n.new('ShaderNodeNewGeometry'); s = t.n.new('ShaderNodeSeparateXYZ'); t.l.new(g.outputs['Normal'], s.inputs[0]); col = t.mix(t.ramp(t.math('ADD', s.outputs[2], t.math('MULTIPLY', t.math('SUBTRACT', n2, .5), .8)), [(.72, 0), (.95, .75)]), col, (.36, .34, .28))
    h = t.math('ADD', t.math('MULTIPLY', n, .7), t.math('ADD', t.math('MULTIPLY', n2, .5), t.math('MULTIPLY', t.ramp(v, [(0, 0), (.12, 1)]), .22))); t.l.new(col, p.inputs['Base Color']); p.inputs['Roughness'].default_value = .82; t.l.new(t.bump(h, .9, .16), p.inputs['Normal']); return m
def metal(name, a, b, rust=.6, rough=.5): return M(name, a, b, rough, .3, .75, scale=1.3, bump=.35, bdist=.02, spots=((.20, .075, .03), 1.3, rust), use_pos=True)
def leafmat(name, a, b, trans=.5):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m, t, p, out = new_mat(name); co = t.objco(); n = t.noise(co, 2.5, 6, .6); col = t.mix(t.ramp(n, [(.3, 0), (.7, 1)]), a, b); t.l.new(col, p.inputs['Base Color']); p.inputs['Roughness'].default_value = .35; t.l.new(t.bump(t.noise(co, 14, 5, .6, 2), .5, .03), p.inputs['Normal'])
    tr = t.n.new('ShaderNodeBsdfTranslucent'); t.l.new(t.mix(1, col, (1.5, 1.4, .8), 'MULTIPLY'), tr.inputs[0]); mx = t.n.new('ShaderNodeMixShader'); mx.inputs[0].default_value = trans; t.l.new(p.outputs[0], mx.inputs[1]); t.l.new(tr.outputs[0], mx.inputs[2]); t.l.new(mx.outputs[0], out.inputs[0]); return m
def glassmat(name='pane', tint=(.55, .85, .85), rough=.05, op=.30, glow=None):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m, t, p, out = new_mat(name); p.inputs['Base Color'].default_value = (*[x*.25 for x in tint], 1); p.inputs['Roughness'].default_value = rough; p.inputs['Metallic'].default_value = 0; n = t.noise(t.pos(), 1.3, 6, .6); t.l.new(t.bump(n, .12, .05), p.inputs['Normal']); p.inputs['Specular IOR Level'].default_value = 1
    tr = t.n.new('ShaderNodeBsdfTransparent'); tr.inputs[0].default_value = (*tint, 1); lw = t.n.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .35; f = t.math('ADD', t.math('MULTIPLY', lw.outputs[1], .7), t.math('MULTIPLY', t.ramp(n, [(.45, 0), (.7, 1)]), op)); mx = t.n.new('ShaderNodeMixShader'); t.l.new(f, mx.inputs[0]); t.l.new(tr.outputs[0], mx.inputs[1]); t.l.new(p.outputs[0], mx.inputs[2]); t.l.new(mx.outputs[0], out.inputs[0])
    if glow: p.inputs['Emission Color'].default_value = (*glow[:3], 1); p.inputs['Emission Strength'].default_value = glow[3]
    return m
# ---- living pieces ------------------------------------------------------------
SRC = []
def source(o): o.hide_render = True; o.location = (0, 0, -500); SRC.append(o); return o
def put(src, loc, s=1, rz=None, tilt=0):
    c = copy(src, loc, (U(-tilt, tilt), U(-tilt, tilt), U(0, 6.28) if rz is None else rz), s if hasattr(s, '__len__') else (s*U(.9, 1.1), s*U(.9, 1.1), s*U(.85, 1.15))); c.hide_render = False; return c
def tubes(name, segs, mat, seg=7):
    """many tapered tubes joined in one mesh: segs = (a, b, r0, r1, tip0, tip1)"""
    A = np.array([s[0] for s in segs], float); B = np.array([s[1] for s in segs], float); r0 = np.array([s[2] for s in segs]); r1 = np.array([s[3] for s in segs]); t0 = np.array([s[4] for s in segs]); t1 = np.array([s[5] for s in segs]); D = B-A; L = np.linalg.norm(D, axis=1, keepdims=True); D /= L+1e-9; X = np.cross(D, np.where(np.abs(D[:, 2:3]) < .9, [[0, 0, 1.]], [[1., 0, 0]])); X /= np.linalg.norm(X, axis=1, keepdims=True); Y = np.cross(D, X); n = len(segs)
    an = np.arange(seg)*2*pi/seg; rings = []; tips = []
    for c, r, t in ((A, r0, t0), (B, r1, t1), (B+D*(r1*.7)[:, None], r1*.45, t1)): rings.append(c[:, None]+(X[:, None]*np.cos(an)[None, :, None]+Y[:, None]*np.sin(an)[None, :, None])*r[:, None, None]); tips.append(np.repeat(t[:, None], seg, 1))
    V = np.stack(rings, 1).reshape(-1, 3); T = np.stack(tips, 1).reshape(-1); base = np.arange(n)[:, None, None]*seg*3; i = np.arange(seg); j = (i+1) % seg; q = np.stack([i, j, j+seg, i+seg], 1); q = np.concatenate([q, q+seg]); F = (base+q[None]).reshape(-1, 4); cap = (np.arange(n)[:, None]*seg*3+seg*2+i[None])
    me = bpy.data.meshes.new(name); me.vertices.add(len(V)); me.vertices.foreach_set('co', V.astype(np.float32).ravel()); nl = F.size+cap.size; me.loops.add(nl); me.loops.foreach_set('vertex_index', np.concatenate([F.ravel(), cap.ravel()]).astype(np.int32)); me.polygons.add(len(F)+n); me.polygons.foreach_set('loop_start', np.concatenate([np.arange(len(F))*4, F.size+np.arange(n)*seg]).astype(np.int32)); me.update(calc_edges=True); me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), bool)); a = me.attributes.new('tip', 'FLOAT', 'POINT'); a.data.foreach_set('value', T.astype(np.float32)); me.materials.append(mat); return link(bpy.data.objects.new(name, me))
def branchy(mat, depth=5, n=7, L=.34, r=.055, spread=.55, up=.5, flat=False, seed=1, kids=(2, 3)):
    q = random.Random(seed); S = []
    def go(p, d, l, rad, k):
        e = [p[i]+d[i]*l for i in range(3)]; t0, t1 = 1-(k)/depth, 1-(k-1)/depth; S.append((p, e, rad, rad*.80, t0, t1))
        if k <= 1: return
        for _ in range(q.randint(*kids)):
            v = Vector(d)+Vector((q.gauss(0, spread), 0 if flat else q.gauss(0, spread), q.gauss(0, spread)+up*.3)); v.normalize(); go(e, v, l*q.uniform(.72, .98), rad*.78, k-1)
    for i in range(n): a = i*2*pi/n+q.uniform(-.3, .3); d = Vector((cos(a)*.7, 0 if flat else sin(a)*.7, 1)); d.normalize(); go((cos(a)*.05, sin(a)*.05*(not flat), 0), d, L, r, depth)
    return source(tubes('branch', S, mat))
def fan(mat, seed=1, H=1.5):
    q = random.Random(seed); S = []
    def go(x, z, a, l, rad, k):
        X, Z = x+sin(a)*l, z+cos(a)*l; y0, y1 = .10*sin(x*2.2), .10*sin(X*2.2); S.append(((x, y0, z), (X, y1, Z), rad, rad*.86, z/H*.8, Z/H*.8))
        if k <= 0 or Z > H*1.15: return
        go(X, Z, a+q.uniform(-.14, .14), l*.96, rad*.90, k-1)
        if q.random() < .72: go(X, Z, a+q.choice((-1, 1))*q.uniform(.35, .75), l*.9, rad*.66, k-1)
    for a in (-.75, -.4, -.12, .15, .45, .8): go(0, 0, a, H*.105, .032, 9)
    return source(tubes('fan', S[:7000], mat, 5))
def spongetubes(mat, seed=1, n=6):
    q = random.Random(seed); obs = []
    for i in range(n):
        a = q.uniform(0, 6.28); d = q.uniform(0, .32); h = q.uniform(.5, 1.25); r = q.uniform(.09, .16); o = lathe([(r*.7, 0), (r*.95, h*.3), (r*1.08, h*.75), (r*1.15, h*.96), (r*1.02, h), (r*.82, h*.97), (r*.7, h*.6), (0, h*.55)], mat, (cos(a)*d, sin(a)*d, 0), 16, (q.uniform(-.2, .2), q.uniform(-.2, .2), 0)); o.modifiers.clear(); obs.append(o)
    return join(obs)
def join(obs):
    dg = bpy.context.evaluated_depsgraph_get(); bm = bmesh.new()
    for o in obs: me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); me.transform(o.matrix_world if o.matrix_world != Matrix() else Matrix.LocRotScale(o.location, o.rotation_euler, o.scale)); bm.from_mesh(me)
    me = bpy.data.meshes.new('j'); bm.to_mesh(me); bm.free(); me.materials.append(obs[0].data.materials[0]); [bpy.data.objects.remove(o, do_unlink=True) for o in obs]; o = link(bpy.data.objects.new('j', me)); tipattr(o); return source(o)
def brain(mat, seed=0):
    o = rock((0, 0, 0), (1, 1, 1), mat, seed, 5, .10, 1.3); tipattr(o); return source(o)
def table(mat, seed=0):
    q = np.random.RandomState(seed); n, k = 90, 26; P = np.zeros((n, k, 3)); 
    for j in range(k):
        t = j/(k-1); r = (t*2 if t < .5 else (1-t)*2); a = np.arange(n)*2*pi/n; w = 1+.13*np.sin(a*3+seed)+.09*np.sin(a*7+seed*2)+.04*np.sin(a*17); top = t < .5; rad = r*w; z = .55+.10*rad**2+.03*np.sin(a*9+rad*8)*rad+(.0 if top else -.10+.06*rad); 
        if not top and r < .3: z = z-(.3-r)*1.9
        P[:, j] = np.stack([rad*np.cos(a), rad*np.sin(a), np.broadcast_to(z, a.shape)], 1)
    o = grid_mesh('table', P, mat, True, True); tipattr(o, lambda v: np.clip(np.hypot(v[:, 0], v[:, 1])-.55, 0, .6)/.6); return source(o)
def anemone(mat, seed=0, n=150, L=.42):
    q = random.Random(seed); S = []
    for i in range(n):
        a = q.uniform(0, 6.28); r = sqrt_(q.random())*.30; d = Vector((cos(a)*r*2.2+q.gauss(0, .15), sin(a)*r*2.2+q.gauss(0, .15), 1)); d.normalize(); p = Vector((cos(a)*r, sin(a)*r, .10-r*.2)); l = L*q.uniform(.7, 1.1)
        for k in range(3): d2 = (d+Vector((q.gauss(0, .16), q.gauss(0, .16), .05))).normalized(); e = p+d2*l/3; S.append((tuple(p), tuple(e), .020*(1-k*.15), .020*(1-(k+1)*.15)+(.006 if k == 2 else 0), k/3, (k+1)/3)); p = e; d = d2
    return source(tubes('anem', S, mat, 6))
def sqrt_(x): return x**.5
def kelp(mat, H=22, seed=0, lean=1.2, dens=2.3):
    """a tall stem with long rippled blades"""
    q = random.Random(seed); ph = q.uniform(0, 6); f = lambda z: (sin(z*.23+ph)*lean*z/H+sin(z*.6+ph)*.18, cos(z*.19+ph)*lean*.6*z/H, z); V = []; F = []; T = []
    N = 60
    for i in range(N):   # stem
        p = f(H*i/N); 
        for k in range(5): a = k*2*pi/5; V.append((p[0]+cos(a)*.045, p[1]+sin(a)*.045, p[2])); T.append(0)
        if i: b = (i-1)*5; [F.append((b+k, b+(k+1) % 5, b+5+(k+1) % 5, b+5+k)) for k in range(5)]
    for i in range(int(H*dens)):
        z = .8+(H-.8)*i/(H*dens)+q.uniform(-.2, .2); p = f(z); a = q.uniform(0, 6.28); l = q.uniform(1.0, 2.1); w = q.uniform(.11, .19); up = q.uniform(.2, .9); b0 = len(V); M_ = 9; pr = q.uniform(0, 6)
        for j in range(M_):
            t = j/(M_-1); r = l*t; zz = p[2]+up*r-.35*r*r*.5; cx = p[0]+cos(a)*r*.85+.55*t*l*.4; cy = p[1]+sin(a)*r*.85; ww = w*(sin(pi*min(1, t*.93+.06))**.6); 
            for s in (-1, 1): V.append((cx-sin(a)*ww*s, cy+cos(a)*ww*s, zz+.07*sin(t*13+pr+s))); T.append(t)
            if j: k = b0+(j-1)*2; F.append((k, k+1, k+3, k+2))
    o = mesh_obj('kelp', V, F, mat, True); a = o.data.attributes.new('tip', 'FLOAT', 'POINT'); a.data.foreach_set('value', np.array(T, np.float32)); return source(o)
PAL = dict(coral=('#D9553C', '#8E3323', '#FF8A5C'), rose=('#C4527A', '#6E2A48', '#FF8FC0'), gold=('#CF9A3E', '#7C5220', '#FFD873'), violet=('#80609C', '#43305E', '#C79CFF'), teal=('#3C8F86', '#1C4F50', '#6FFFE6'), cream=('#CDB994', '#836A48', '#FFF0C0'), lime=('#8C9E48', '#485A24', '#DDFF7A'), blue=('#4A6FA6', '#243A68', '#7FC4FF'))
def kit(glow=1.0, pal=None):
    K = {}; C = {}; W_ = pal or list(PAL); Z_ = lambda *n: [(i, x if x in W_ else W_[i % len(W_)]) for i, x in enumerate(n)]
    for n, (a, b, t) in PAL.items(): C[n] = coral('c_'+n, hx(a), hx(b), hx(t), .55*glow, 7, tipc=hx(t)); C['b_'+n] = coral('b_'+n, hx(a), hx(b), hx(t), .12*glow, 5, .9, 'brain', tipc=hx(t))
    K['stag'] = [branchy(C[n], 6, 7, .30, .050, .5, .5, seed=i) for i, n in Z_('coral', 'violet', 'cream', 'blue', 'gold')]
    K['bush'] = [branchy(C[n], 6, 9, .20, .034, .7, .3, seed=20+i, kids=(2, 3)) for i, n in Z_('rose', 'gold', 'teal', 'coral')]
    K['fan'] = [fan(C[n], 40+i, 1.6) for i, n in Z_('rose', 'violet', 'coral', 'gold')]
    K['brain'] = [brain(C['b_'+n], i) for i, n in Z_('lime', 'cream', 'teal', 'coral', 'gold', 'rose')]
    K['table'] = [table(C[n], i) for i, n in Z_('cream', 'teal', 'violet', 'coral')]
    K['tube'] = [spongetubes(C[n], i) for i, n in Z_('gold', 'violet', 'rose', 'teal')]
    K['anem'] = [anemone(C[n], i) for i, n in Z_('rose', 'lime', 'teal', 'cream')]
    return K
# weights: which piece, how big, how deep it sits
MIX = (('stag', 1.2, .10, 5), ('bush', 1.1, .06, 5), ('fan', 1.2, .05, 3), ('brain', .62, .30, 5), ('table', 1.25, .25, 3), ('tube', 1.0, .05, 3), ('anem', 1.25, .05, 4))
def garden(K, pts, z, s=1.0, only=None, sv=(.5, 1.35)):
    bag = [m for m in MIX for _ in range(m[3]) if not only or m[0] in only]
    for (x, y) in pts:
        k, sz, dz, _ = rr.choice(bag); q = s*sz*U(*sv); zz = z(x, y) if callable(z) else z
        put(rr.choice(K[k]), (x, y, zz-dz*q), q, U(-.5, .5) if k == 'fan' else None, .16)
def scatter(n, x0, x1, y0, y1, keep=lambda x, y: True, gap=.55):
    P = []
    for _ in range(n*12):
        x, y = U(x0, x1), U(y0, y1)
        if keep(x, y) and all((x-a)**2+(y-b)**2 > gap*gap for a, b in P[-400:]): P.append((x, y))
        if len(P) >= n: break
    return P
def seabed(fn, mat, x=70, y0=-13, y1=110):
    X = np.concatenate([np.linspace(-x, -18, 90), np.linspace(-17.8, 17.8, 420), np.linspace(18, x, 90)]); Y = np.concatenate([np.linspace(y0, 12, 260), np.linspace(12.3, 45, 170), np.linspace(46, y1, 70)]); A, B = np.meshgrid(X, Y, indexing='ij'); return grid_mesh('bed', np.stack([A, B, fn(A, B)], 2), mat, True)
def ledge(X, Y, amp=.10, sd=0): return FLOOR-.02+amp*(fbm(X*.7+sd, Y*.7, 5, 3+sd)-.5)
def water_light(sun_d, col, strength, sky_top, sky_side, sky_low, amb=1.0, ang=6):
    sky(sky_top, sky_side, sky_side, None, cloud=0, strength=amb*.62); sun_from(sun_d, col, strength, ang)
    # darker water below
def bigrock(c, s, mat, seed, sub=6, amp=.42, freq=1.15): return rock(c, s, mat, seed, sub, amp, freq)
def onrock(K, o, n, s=.8, up=.25, only=None, sv=(.45, 1.2), front=True):
    """plant pieces on a rock's own surface"""
    bpy.context.view_layer.update(); me = o.data; V = np.zeros(len(me.vertices)*3, np.float32); me.vertices.foreach_get('co', V); V = V.reshape(-1, 3); N = np.zeros_like(V.ravel()); me.vertices.foreach_get('normal', N); N = N.reshape(-1, 3); mw = np.array(o.matrix_world); P = V@mw[:3, :3].T+mw[:3, 3]; Nn = N@np.linalg.inv(mw[:3, :3]); Nn /= np.linalg.norm(Nn, axis=1, keepdims=True)+1e-9; ok = np.where((Nn[:, 2] > up)&((Nn[:, 1] < .35) if front else True)&(P[:, 2] > .3))[0]
    if not len(ok): return
    bag = [m for m in MIX for _ in range(m[3]) if not only or m[0] in only]
    for i in NR.choice(ok, min(n, len(ok)), False):
        k, sz, dz, _ = rr.choice(bag); q = s*sz*U(*sv); nn = Vector(Nn[i]); nn = (nn+Vector((0, 0, 1.0))).normalized(); p = Vector(P[i])-nn*dz*q; c = copy(rr.choice(K[k]), p, None, q); c.hide_render = False; c.rotation_mode = 'QUATERNION'; c.rotation_quaternion = nn.to_track_quat('Z', 'Y') @ Euler((0, 0, U(-.5, .5) if k == 'fan' else U(0, 6.28))).to_quaternion()
def shells(n, x0, x1, y0, y1, z):
    m = M('shell', (.75, .62, .5), (.45, .28, .22), .4, .2, scale=9, bump=.3); b = lathe([(0, .0), (.10, .02), (.13, .05), (.08, .10), (.05, .13), (.0, .19)], m, seg=14); b.modifiers.clear(); source(b)
    for _ in range(n): put(b, (U(x0, x1), U(y0, y1), z+.02), U(.5, 1.3), None, 1.4)
# ---- the five places ----------------------------------------------------------
def rubble_(n, x0, x1, y0, y1, z, keep=lambda x, y: True, big=.32, turf=True):
    rk = bpy.data.materials.get('rk') or rockmat('rk'); R_ = [source(rock((0, 0, 0), (1, .8, .55), rk, 700+i, 3, .6, 1.5)) for i in range(6)]
    for _ in range(n):
        x, y = U(x0, x1), U(y0, y1)
        if keep(x, y): put(rr.choice(R_), (x, y, z(x, y)), big*U(.12, 1)**1.7+.03, None, .5)
    if turf:
        gm = leafmat('turf', (.10, .17, .04), (.05, .10, .03), .4); B = []
        for q in range(3):
            V = []; F = []
            for i in range(60): a = U(0, 6.28); r = U(0, .3)**1; x, y = cos(a)*r, sin(a)*r; h = U(.14, .42); dx, dy = U(-.16, .16), U(-.16, .16); b = len(V); V += [(x-.012, y, 0), (x+.012, y, 0), (x+dx*.4+.010, y+dy*.4, h*.6), (x+dx*.4-.010, y+dy*.4, h*.6), (x+dx, y+dy, h)]; F += [(b, b+1, b+2, b+3), (b+3, b+2, b+4)]
            B.append(source(mesh_obj('turf', V, F, gm)))
        for _ in range(n//2):
            cx, cy = U(x0, x1), U(y0, y1)
            if keep(cx, cy): [put(rr.choice(B), (cx+U(-.7, .7), cy+U(-.5, .5), z(cx, cy)-.02), U(.6, 1.3)) for _ in range(3)]
def front(K, bed, dens=90, s=.62, only=None):
    """the near ledge: busy at the bottom edge and corners, clear where the domes stand"""
    garden(K, scatter(dens, -19, 19, -9.6, -4.6, gap=.42), bed, s, only, (.5, 1.2)); garden(K, scatter(int(dens*.55), -19, 19, 2.6, 6.5, gap=.6), bed, s*.95, only); shells(26, -17, 17, -4, 2, FLOOR); rubble_(520, -18, 18, -10, 7, bed)
def kelpgate(b=False):
    K = kit(1.0, ['gold', 'coral', 'cream', 'lime', 'rose']); rk = rockmat('rk', (.17, .15, .12), (.06, .06, .05), (.20, .24, .06), (.36, .12, .16)); sd = sandmat('sand', (.36, .31, .23), (.21, .18, .13)); bedf = lambda X, Y: ledge(X, Y)+np.where(Y > 6, -(np.clip(Y-6, 0, 14)/14)**1.5*2.0+1.1*(fbm(X*.11, Y*.11, 5, 9)-.5)*np.clip((Y-6)/8, 0, 1)*2+np.clip(np.abs(X)-9-Y*.05, 0, 40)*.16*np.clip((Y-6)/10, 0, 1), 0); seabed(bedf, sd); z = lambda x, y: float(bedf(np.array([x]), np.array([y]))[0])
    front(K, z)
    # the gate: a natural arch, its two legs and a keystone
    legs = [bigrock((-10.5, 27, 3), (4.4, 4, 8.5), rk, 3), bigrock((10.8, 28, 3), (4.8, 4, 9), rk, 8), bigrock((-7.2, 26.5, 10.5), (4.2, 3, 2.6), rk, 13), bigrock((8.0, 27.5, 10.6), (4.0, 3, 2.6), rk, 17)]
    if not b: legs += [bigrock((.2, 27, 12.2), (6.4, 2.8, 2.0), rk, 21)]
    else: legs += [bigrock((-1.2, 25, .2), (3.6, 2.4, 1.7), rk, 23), bigrock((3.4, 23.5, -.2), (2.0, 1.8, 1.3), rk, 24)]+[bigrock((U(-7, 8), U(17, 25), U(-.6, .1)), U(.35, 1.0), rk, 40+i, 4) for i in range(16)]
    for i, o in enumerate(legs[:5]): reseed(20+i); onrock(K, o, 46, 1.25, .1)
    reseed(30)
    for i, (x, y, s) in enumerate(((-17, 14, 3.0), (17.5, 13, 3.2), (-13, 40, 6), (15, 44, 7), (-24, 25, 6), (25, 24, 6.5), (4, 60, 7), (-6, 70, 9))): o = bigrock((x, y, 0), (s, s*.8, s*U(.7, 1.2)), rk, 50+i, 5); onrock(K, o, 34, 1.2, .1)
    garden(K, scatter(130, -22, 22, 7, 34, lambda x, y: abs(x) > 3.5+y*.10 or U(0, 1) < .12, 1.1), z, 1.25); garden(K, scatter(60, -30, 30, 34, 60, gap=2), z, 1.7)
    km = leafmat('kelp', (.30, .24, .035), (.15, .16, .03), .55); ks = [kelp(km, H, i, L) for i, (H, L) in enumerate(((24, 1.6), (21, 1.1), (18, 1.8), (26, 1.2), (14, .8)))]
    for x, y in scatter(95, -30, 30, 9, 58, lambda x, y: abs(x) > 6.2+y*.13, 1.0): put(rr.choice(ks), (x, y, z(x, y)-.2), U(.8, 1.1))
    for x, y in ((-15.8, 6), (-14.4, 8.5), (16.0, 6.5), (14.9, 9), (-17, 9), (17.6, 9.5)): put(rr.choice(ks[:3]), (x, y, z(x, y)-.2), U(.85, 1.05))
    water_light((.25, -.25, 1), (1, .95, .80), 5.2, (.55, .90, .80), (.13, .34, .30), (.02, .08, .08), 1.0)
def ribs(m, c, R, n, r=.06, arc=pi, rings=5, sq=1.0, rot=0):
    x, y, z0 = c
    for i in range(n): a = rot+i*2*pi/n; tube([(x+R*cos(t)*cos(a), y+R*cos(t)*sin(a), z0+R*sq*sin(t)) for t in np.linspace(0, pi/2, 14)], r, m, 8)
    for k in range(rings): t = k*pi/2/rings; tube([(x+R*cos(t)*cos(a), y+R*cos(t)*sin(a), z0+R*sq*sin(t)) for a in np.linspace(0, 2*pi, 49)[:-1]], r*1.1, m, 8, closed=True)
def domeglass(m, c, R, sq=1.0, n=48, holes=0, seed=0):
    x, y, z0 = c; q = random.Random(seed); V = []; F = []; k = 12
    for j in range(k+1):
        t = j*pi/2/k
        for i in range(n): a = i*2*pi/n; V.append((x+R*cos(t)*cos(a), y+R*cos(t)*sin(a), z0+R*sq*sin(t)))
    for j in range(k):
        for i in range(n):
            if holes and q.random() < holes*(.5+1.0*(j/k)): continue
            F.append((j*n+i, j*n+(i+1) % n, (j+1)*n+(i+1) % n, (j+1)*n+i))
    return mesh_obj('dg', V, F, m, True)
def glasshouse(gm, im, c, W=5, L=9, H=5, holes=0, seed=0, lit=None, leaf=None):
    """a barrel-vaulted conservatory seen end on"""
    x, y, z = c; q = random.Random(seed); nR = 12; bays = 6; prof = [(-W, 0), (-W, H*.5)]+[(-W*cos(t), H*.5+W*.72*sin(t)) for t in np.linspace(0, pi, nR+1)[1:-1]]+[(W, H*.5), (W, 0)]
    for b_ in range(bays+1):
        yy = y+L*b_/bays; tube([(x+px, yy, z+pz) for px, pz in prof], .085, im, 8)
        for s in (-1, 1): lathe([(.22, 0), (.22, .3), (.13, .4), (.11, H*.45), (.2, H*.5), (0, H*.52)], im, (x+s*W, yy, z), 14)
    for px, pz in prof[1:-1]: beam((x+px, y, z+pz), (x+px, y+L, z+pz), .07, im, 0)
    for b_ in range(bays):
        y0, y1 = y+L*b_/bays, y+L*(b_+1)/bays
        for i in range(len(prof)-1):
            if holes and q.random() < holes: continue
            (a0, b0), (a1, b1) = prof[i], prof[i+1]; mesh_obj('p', [(x+a0, y0, z+b0), (x+a1, y0, z+b1), (x+a1, y1, z+b1), (x+a0, y1, z+b0)], [(0, 1, 2, 3)], gm)
    # the end wall: sunburst of panes
    cz = z+H*.5
    for i in range(nR+1):
        t = pi*i/nR; 
        if not holes or q.random() > holes*.8: beam((x-cos(t)*.9, y, cz+.65*sin(t)), (x-W*cos(t), y, cz+W*.72*sin(t)), .06, im, 0)
        if i < nR and (not holes or q.random() > holes*1.1): t2 = pi*(i+1)/nR; mesh_obj('p', [(x-cos(t)*.9, y, cz+.65*sin(t)), (x-W*cos(t), y, cz+W*.72*sin(t)), (x-W*cos(t2), y, cz+W*.72*sin(t2)), (x-cos(t2)*.9, y, cz+.65*sin(t2))], [(0, 1, 2, 3)], gm)
    for px in np.linspace(-W, W, 9): beam((x+px, y, z), (x+px, y, cz), .07, im, 0)
    for pz in (z+.05, z+H*.25, cz): beam((x-W, y, pz), (x+W, y, pz), .09, im, 0)
    for r_ in (.45, .72): tube([(x-W*r_*cos(t), y, cz+W*.72*r_*sin(t)) for t in np.linspace(0, pi, 25)], .04, im, 6)
    if lit:
        for k in range(3): lamp((x+U(-W, W)*.5, y+L*(.2+.3*k), z+H*.75), lit[:3], lit[3], .4)
def glassgardens(b=False):
    K = kit(1.1, ['rose', 'violet', 'cream', 'teal']); rk = rockmat('rk', (.24, .20, .20), (.09, .08, .10), (.12, .22, .12), (.42, .14, .24)); sd = sandmat('sand', (.42, .35, .30), (.26, .21, .20)); st = M('stone', (.46, .40, .38), (.26, .22, .22), .75, .2, scale=1.4, bump=.5, bdist=.03, use_pos=True)
    bedf = lambda X, Y: ledge(X, Y)+np.where(Y > 6, .9*(fbm(X*.13, Y*.13, 5, 4)-.5)*np.clip((Y-6)/8, 0, 1)*1.6-.5*np.clip((Y-6)/8, 0, 1)+np.clip(np.abs(X)-12, 0, 40)*.10*np.clip((Y-6)/10, 0, 1), 0); seabed(bedf, sd); z = lambda x, y: float(bedf(np.array([x]), np.array([y]))[0]); front(K, z)
    im = metal('verd', (.14, .33, .28), (.06, .16, .15), .60, .5); gm = glassmat('pane', (.70, .95, .92), .04, .22); lf = leafmat('leaf', (.10, .30, .05), (.04, .16, .05), .5)
    # terraces with balustrades
    for i, (y, h, w) in enumerate(((10.5, .9, 34), (16, 1.9, 40), (22, 3.0, 50))):
        for s in (-1, 1):
            x0, x1 = s*(3.4-i*.4), s*w/2; box(((x0+x1)/2, y+3, h/2), (abs(x1-x0), 6, h), st, bev=.06); box(((x0+x1)/2, y+.0, h+.05), (abs(x1-x0), .5, .14), st, bev=.05); n = int(abs(x1-x0)/.42)
            for k in range(n): lathe([(.09, 0), (.05, .08), (.10, .25), (.06, .42), (.09, .5)], st, (x0+(x1-x0)*(k+.5)/n, y, h+.1), 8)
            box(((x0+x1)/2, y, h+.66), (abs(x1-x0), .30, .12), st, bev=.03)
        for q in range(4): box((0, y-1.2+q*.3, h*(q+.5)/4-.4), (6.6-i*.8, .34, h/4), st, bev=.02)
    glasshouse(gm, im, (0, 27, 2.9), 8.2, 14, 8.6, .42 if b else 0, 5, (1, .78, .5, 1500))
    for s in (-1, 1): glasshouse(gm, im, (s*14.0, 17.5, 1.9), 3.7, 8, 4.0, .06, 9+s, (1, .72, .45, 420)); ribs(im, (s*19, 31, 3), 6.5, 16, .10); domeglass(gm, (s*19, 31, 3), 6.45); lamp((s*19, 31, 6), (1, .75, .5), 700, .5)
    if b:
        for i in range(70): x, y = U(-9, 9), U(17, 27.5); o = mesh_obj('sh', [(-.5, 0, 0), (.5, 0, .1), (.4, .1, .9), (-.3, 0, .7)], [(0, 1, 2, 3)], gm); o.location = (x, y, 3.05 if y > 22 else 2); o.scale = (U(.4, 1.5),)*3; o.rotation_euler = (U(-1.6, 1.6), U(-1, 1), U(0, 6))
        for i in range(9): tube([(U(-7, 7), 26.5, U(3, 9)), (U(-6, 6), 25, U(3, 6)), (U(-7, 7), 23, 3.0)], .08, im, 6)
    reseed(31)
    for x, y in scatter(70, -7, 7, 28, 39, gap=.8): put(rr.choice(K[rr.choice(('stag', 'bush', 'fan', 'tube'))]), (x, y, 2.95), U(1.4, 2.6))
    for i, (y, h) in enumerate(((12.5, .9), (18, 1.9), (24, 3.0))): garden(K, scatter(70, -22, 22, y-1.4, y+2.6, lambda x, y: abs(x) > 4.4, .8), h, 1.15, None, (.6, 1.5))
    garden(K, scatter(46, -17, 17, 7, 9.6, lambda x, y: abs(x) > 3, .8), z, 1.1)
    for i, (x, y, s) in enumerate(((-19, 11, 2.8), (19.5, 12, 3), (-30, 50, 9), (30, 52, 10), (0, 75, 9))): o = bigrock((x, y, 0), (s, s*.8, s*1.0), rk, 60+i, 5); onrock(K, o, 36, 1.2, .1)
    water_light((-.35, -.35, 1), (1, .93, .86), 4.6, (.62, .84, .95), (.20, .34, .46), (.05, .08, .12), 1.0)
def reactor(b=False):
    K = kit(1.8, ['teal', 'cream', 'coral']); st = metal('steel', (.17, .20, .22), (.07, .085, .10), .66, .45); dk = metal('dark', (.05, .06, .07), (.02, .025, .03), .7, .4); br = metal('brs', (.50, .33, .13), (.20, .12, .05), .72, .32); fl = M('floor', (.13, .15, .16), (.06, .07, .08), .45, .3, .2, scale=1.2, bump=.4, bdist=.02, use_pos=True, spots=((.22, .10, .05), .9, .62)); con = M('conc', (.22, .23, .23), (.11, .12, .13), .7, .2, scale=1, bump=.5, bdist=.03, use_pos=True, spots=((.05, .10, .08), .8, .55))
    bedf = lambda X, Y: ledge(X, Y, .05); seabed(bedf, fl, 60, -13, 60); z = lambda x, y: FLOOR
    for i in range(-9, 10): box((i*2.1, 1, FLOOR+.0), (.05, 24, .05), dk, bev=0)
    for y in (-3.2, 2.8, 8, 13): box((0, y, FLOOR+.0), (40, .07, .05), dk, bev=0)
    cold = Emit('cold', (.55, .85, 1), 9); dead = Emit('dead', (.55, .85, 1), .5); warm = Emit('warm', (1, .42, .25), 10); heart = Emit('heart', (1, .33, .22), 5.5)
    # the ribbed shell of the hall
    for i in range(-7, 8):
        a = i*pi/15; X = lambda t: 30*sin(a)*cos(t); tube([(24*sin(a*1.02), 36-6*(1-cos(a)), 0), (24.5*sin(a), 37-6*(1-cos(a)), 10), (20*sin(a), 34, 18), (10*sin(a), 26, 25)], .42, st, 10)
    lathe([(33, 0), (33, 11), (28, 19), (18, 25), (0, 27)], con, (0, 12, 0), 60, smooth=True)
    for h in (4.2, 9.5, 14.5): tube([(24*sin(t), 12+23.5*cos(t), h) for t in np.linspace(-1.35, 1.35, 40)], .30, st, 8)
    for i in range(-6, 7):   # strip lights, one failing
        if i == 0: continue
        a = i*.20; x, y = 23.0*sin(a), 12+22.6*cos(a); o = box((x, y, 11.8), (.32, .16, 3.8), dead if i == 3 else cold, (0, 0, -a), .02); box((x, y+.18, 11.8), (.6, .2, 4.3), dk, (0, 0, -a), .04)
        if i != 3 and abs(i) < 6: area((x*.96, y-.8, 11.8), (x*.4, 6, 1.5), (.5, 3.6), (.62, .87, 1), 420)
    # the core: a caged heart of living coral
    c = (0, 25, 0); lathe([(6.4, 0), (6.4, 1.6), (5.6, 1.9), (5.4, 2.5), (4.4, 2.8), (4.2, 3.4), (0, 3.4)], st, c, 64); lathe([(4.6, 13.2), (4.8, 13.6), (4.2, 14.6), (2.6, 16.2), (1.8, 21), (0, 21)], st, c, 64)
    for k in range(12): a = k*pi/6+.13; r = 4.3; tube([(r*cos(a), 25+r*sin(a), 3.2), (r*1.12*cos(a), 25+r*1.12*sin(a), 8.3), (r*cos(a), 25+r*sin(a), 13.6)] if not (b and k in (7, 8, 9)) else [(r*cos(a), 25+r*sin(a), 3.2), (r*1.35*cos(a), 25+r*1.35*sin(a), 5.2), (r*1.9*cos(a), 25+r*1.9*sin(a), 5.0)], .17, br, 10)
    for h, r in ((3.5, 4.35), (6, 4.72), (8.4, 4.8), (10.8, 4.70), (13.3, 4.35)):
        if b and h in (6, 8.4): tube([(r*cos(t), 25+r*sin(t), h) for t in np.linspace(-.9, 3.9, 40)], .13, br, 8)
        else: tube([(r*cos(t), 25+r*sin(t), h) for t in np.linspace(0, 2*pi, 65)[:-1]], .13, br, 8, closed=True)
    hm = coral('heartc', (.95, .22, .12), (.55, .06, .07), hx('#FF9A6A'), 5.5, 6, .7, tipc=(1, .34, .2)); hb = branchy(hm, 7, 11, .40, .085, .50, .5, seed=77); 
    for s, q in ((3.4, 0), (3.0, 1.3), (2.6, 2.4)): put(hb, (0, 25, 3.4), s, q)
    lamp((0, 24.0, 8), (1, .42, .28), 5200 if not b else 9000, 1.6); lamp((0, 20.5, 5), (1, .42, .28), 900 if not b else 2600, .8)
    if not b: domeglass(glassmat('cg', (.9, .95, .95), .04, .06), (0, 25, 3.5), 4.15, 2.3, 48)
    # pipes and catwalks
    for s in (-1, 1):
        for j in range(4): r = .36-.05*j; tube([(s*(6.0), 24+j*.6, 1.0+j*.75), (s*(10+j), 23+j*.6, 1.0+j*.75), (s*(13+j*.9), 20, 1.4+j*.9), (s*(15.5+j*.8), 16, 2+j*1.0), (s*(16.2+j*.8), 15, 12), (s*(16.2+j*.8), 15, 22)], r, (br, st, st, br)[j], 12)
        for j, yy in enumerate((11.5, 17)): 
            x = s*(13.2+j*1.7); lathe([(1.5, 0), (1.5, .4), (1.35, .5), (1.35, 4.6), (1.5, 4.7), (1.5, 5.0), (.9, 5.9), (0, 6.1)], (st, con)[j], (x, yy, FLOOR), 36); [tube([(x+1.4*cos(t), yy+1.4*sin(t), FLOOR+h) for t in np.linspace(0, 2*pi, 33)[:-1]], .06, br, 6, closed=True) for h in (1.2, 2.4, 3.6)]; box((x-s*.9, yy-1.35, FLOOR+2.4), (.5, .2, .5), warm if j == 0 else cold, bev=.05)
        for q in np.linspace(5.5, 21, 14): beam((s*q, 19.5, 6.6), (s*q, 19.5, 7.7), .06, st, 0)
        beam((s*5.5, 19.5, 6.55), (s*21, 19.5, 6.55), .9, dk, .03, .12); beam((s*5.5, 19.5, 7.7), (s*21, 19.5, 7.7), .08, br, 0); beam((s*5.5, 19.5, 7.2), (s*21, 19.5, 7.2), .05, br, 0)
        for q in (7, 12, 17): beam((s*q, 20, 1), (s*q, 20, 6.5), .18, st)
    rockmat('rk'); rubble_(150, -18, 18, -9.5, 6, z, big=.2, turf=False); garden(K, scatter(26, -19, 19, -9.6, -7, lambda x, y: abs(x) > 6, .5), FLOOR-.03, .45, ('bush', 'anem', 'tube', 'brain')); garden(K, scatter(34, -20, 20, 3.4, 9.5, lambda x, y: abs(x) > 8, .8), z, .85); garden(K, scatter(26, -9, 9, 16.5, 21, lambda x, y: abs(x) > 2.5, .8), .9, 1.0, ('stag', 'bush', 'fan'))
    if b:
        for i in range(26): beam((U(-7, 7), U(12, 19), FLOOR+.1), (U(-7, 7), U(12, 19), FLOOR+U(.1, 1.2)), U(.08, .22), rr.choice((br, st)), .01)
    sky((.03, .05, .07), (.02, .035, .05), (.02, .03, .04), None, cloud=0, strength=1); area((0, -12, 16), (0, 6, 0), (24, 6), (.6, .82, 1), 1500)
def trench(b=False):
    K = kit(3.0, ['teal', 'blue', 'violet', 'rose']); rk = rockmat('rk', (.13, .13, .15), (.045, .05, .065), (.06, .13, .12), (.24, .07, .17)); sd = sandmat('sand', (.30, .29, .31), (.17, .17, .20), .6); st = metal('steel', (.20, .21, .22), (.09, .10, .11), .56, .5); br = metal('brs', (.45, .30, .13), (.20, .12, .05), .7, .35); warm = Emit('warm', (1, .55, .22), 14); vent = Emit('vent', (1, .32, .10), 7)
    bedf = lambda X, Y: ledge(X, Y)-np.where(Y > 6.5, np.clip((Y-6.5)/2.2, 0, 1)**2*16+.6*(fbm(X*.3, Y*.3, 5, 2)-.5), 0); seabed(bedf, sd, 60, -13, 30); z = lambda x, y: float(bedf(np.array([x]), np.array([y]))[0]); front(K, z)
    # two walls that lean in, with ledges
    n = 0
    for s in (-1, 1):
        for y in np.arange(10, 86, 6.0):
            w = 11.5+y*.09+2.2*sin(y*.21+s); 
            for h in (-12, -3.5, 5, 13.5, 21):
                n += 1; o = bigrock((s*(w+5.5+U(-1, 1.2)+(h > 10)*1.0), y+U(-1, 1), h+U(-1, 1)), (U(5.2, 6.6), U(4.2, 5.2), U(4.6, 5.8)), rk, 100+n, 6 if y < 34 else 5, .5, 1.25)
                if y < 52 and h > -8: onrock(K, o, 26 if y < 30 else 14, 1.15 if y < 30 else 1.7, .0, ('fan', 'stag', 'tube', 'bush', 'table', 'anem'), (.6, 1.5))
    for i in range(12): y = U(40, 95); o = bigrock((U(-6, 6), y, -14+U(0, 5)), (U(2, 5), U(2, 4), U(4, 10)), rk, 300+i, 5, .5)
    # the old lift bridge across the drop
    def span(x0, x1, y, z0, z1, k=14):
        for q in (-.7, .7):
            beam((x0, y+q, z0), (x1, y+q, z1), .20, st); beam((x0, y+q, z0+1.3), (x1, y+q, z1+1.3), .13, st)
            for i in range(k): 
                t0, t1 = i/k, (i+1)/k; P = lambda t, u: (x0+(x1-x0)*t, y+q, z0+(z1-z0)*t+u); beam(P(t0, 0), P(t1, 1.3) if i % 2 else P(t0, 1.3), .08, st, 0); beam(P(t0, 1.3 if i % 2 else 0), P(t1, 0 if i % 2 else 1.3), .08, st, 0)
        for i in range(k*2): t = i/(k*2); c = (x0+(x1-x0)*t, y, z0+(z1-z0)*t+.12); box(c, (.36, 1.5, .08), br, bev=.01)
    if not b: span(-15, 15, 30, 8.4, 8.4, 24)
    else: span(-15, -4.8, 30, 8.4, 7.2, 9); span(15, 5.2, 30, 8.4, 5.4, 9); span(-3, 3.5, 28, -3.5, 1.0, 6)
    for x in ((-11.5, -7.5, 7.5, 11.5) if b else (-11.5, -7.5, -3, 3, 7.5, 11.5)): zz = 9.9 if not b else 9.6-abs(abs(x)-12)*.22; lathe([(.06, 0), (.06, .5), (.22, .55), (.22, .62)], br, (x, 29.2, zz-.3), 10); lathe([(.17, 0), (.22, .25), (.12, .5), (0, .52)], warm, (x, 29.2, zz+.3), 12); lamp((x, 28.6, zz+.5), (1, .60, .28), 420, .3)
    for s in (-1, 1):   # cables and wall lamps
        for j in range(3): tube([(s*13, 12+j*8, 12-j), (s*(6-j), 20+j*8, 9.2-j*.4+U(-1, 1)), (s*2, 30+j*6, 14)], .05, st, 6) if j < 2 else None
        for y, h in ((13, 3.5), (18, 8.5), (24, 3)): x = s*(10.6+y*.05); lathe([(0, 0), (.3, .05), (.3, .2), (.24, .3)], br, (x, y-2.4, h), 12); lathe([(0, 0), (.2, .1), (.2, .3), (0, .42)], warm, (x, y-2.4, h-.4), 12); lamp((x-s*.8, y-3.2, h-.3), (1, .60, .28), 520, .3)
    for x, y, s in ((-6, 44, 1.4), (5.5, 50, 1.7), (-2, 62, 2.0), (9, 38, 1.1)):   # smoking vents far below
        lathe([(1.4*s, 0), (.9*s, 1.6*s), (.55*s, 3.4*s), (.42*s, 4.6*s), (.3*s, 4.5*s), (.25*s, 3.8*s)], rk, (x, y, -9), 20); lathe([(0, 0), (.27*s, .1), (.2*s, .5), (0, .7)], vent, (x, y, -9+4.2*s), 14); lamp((x, y-.5, -9+5.4*s), (1, .34, .12), 2600, .6)
    sky((.10, .24, .42), (.03, .075, .16), (.012, .03, .075), None, cloud=0, strength=1.1); sun_from((.10, .30, 1), (.60, .82, 1), 2.4, 9); area((0, 95, 22), (0, 30, 2), (26, 20), (.40, .70, 1), 26000)
def storm(b=False):
    K = kit(.9, ['coral', 'cream', 'gold', 'blue', 'rose']); rk = rockmat('rk', (.20, .18, .17), (.07, .07, .08), (.18, .22, .09), (.42, .15, .18)); sd = sandmat('sand', (.34, .32, .28), (.20, .19, .18), 1.2); st = metal('steel', (.20, .16, .14), (.09, .07, .06), .46, .6); wd = M('wreck', (.20, .15, .11), (.09, .07, .055), .8, .2, scale=1.5, bump=.6, bdist=.04, stretch=(.3, 4, 4), use_pos=True)
    bedf = lambda X, Y: ledge(X, Y)+np.where(Y > 6, 2.6*(fbm(X*.10, Y*.10, 5, 21)-.42)*np.clip((Y-6)/9, 0, 1)+np.clip(np.abs(X)-8-Y*.08, 0, 40)*.22*np.clip((Y-6)/10, 0, 1), 0); seabed(bedf, sd); z = lambda x, y: float(bedf(np.array([x]), np.array([y]))[0]); front(K, z)
    # coral spires that almost touch the waves
    P = [(-12.5, 17, 2.9, 7.4), (13, 18.5, 3.1, 8.2), (-7.5, 32, 2.6, 7.0), (8.4, 35, 3.0, 7.9), (-19, 30, 4.5, 9.5), (20.5, 33, 5, 10), (1.0, 52, 4.4, 8.0), (-14, 55, 6, 10.5), (17, 60, 7, 11)]
    for i, (x, y, r, h) in enumerate(P):
        reseed(60+i)
        if b and i in (2, 3):
            o = bigrock((x, y, 0), (r, r*.9, h*.42), rk, 200+i, 6, .5, 1.3); onrock(K, o, 40, 1.3, .05); o = bigrock((x+(1 if x < 0 else -1)*3.6, y-3, .6), (h*.5, r*.6, r*.6), rk, 240+i, 6, .5, 1.3); o.rotation_euler = (0, .35, .2); onrock(K, o, 20, 1.1, .05); continue
        o = bigrock((x, y, 0), (r, r*.9, h), rk, 200+i, 6, .5, 1.3); onrock(K, o, 74, 1.35, .0, ('table', 'stag', 'fan', 'brain', 'bush', 'tube'), (.6, 1.6)); [bigrock((x+U(-r, r), y+U(-r, 0), 0), (r*.5, r*.5, h*U(.3, .6)), rk, 400+i*4+q, 5) for q in range(2)]
    # an old trawler that lost this fight before
    reseed(80)
    for i in range(13): t = i/12; y0 = 24+t*2; x = -3.4+t*9.5; w = 1.9*sin(pi*(.12+.80*t))**.6; tube([(x, y0-w, 3.2+t*.8), (x+.1, y0-w*.9, 1.3), (x+.1, y0, .3), (x+.1, y0+w*.9, 1.3), (x, y0+w, 3.2+t*.8)], .10, wd, 6)
    for q in range(5): box((1.2, 23.4-q*.02, 1.0+q*.42), (9.0-q*.3 if q < 3 else 5, .08, .36), wd, (0, -.08, .20), .02)
    beam((1.6, 25, .5), (-.6, 24, 7.6), .22, wd); beam((-.2, 24.2, 5.6), (3.8, 25.6, 6.4), .13, wd)
    garden(K, scatter(150, -22, 22, 7, 36, lambda x, y: abs(x) > 2.5 or U(0, 1) < .3, 1.05), z, 1.3); garden(K, scatter(70, -34, 34, 36, 64, gap=2), z, 1.9)
    water_light((.12, -.10, 1), (.86, .94, 1), 5.6, (.56, .74, .84), (.20, .32, .40), (.05, .09, .12), 1.0)
def title(b=False):
    K = kit(1.7); rk = rockmat('rk', (.17, .14, .15), (.06, .055, .075), (.12, .20, .10), (.42, .13, .22)); sd = sandmat('sand', (.30, .26, .23), (.18, .155, .155)); bedf = lambda X, Y: ledge(X, Y)+np.where(Y > 6, 2.2*(fbm(X*.09, Y*.09, 5, 33)-.5)*np.clip((Y-6)/9, 0, 1)-1.2*np.clip((Y-6)/20, 0, 1)+np.clip(np.abs(X-3)-9-Y*.06, 0, 40)*.26*np.clip((Y-6)/10, 0, 1), 0); seabed(bedf, sd); z = lambda x, y: float(bedf(np.array([x]), np.array([y]))[0]); front(K, z, 110)
    for i, (x, y, r, h) in enumerate(((16.5, 14, 4, 6.5), (-18, 17, 4.5, 5.5), (11, 30, 4.5, 8), (-13, 38, 6, 9), (22, 36, 8, 14), (-28, 40, 9, 13), (2, 62, 8, 8), (18, 70, 11, 15), (-14, 75, 12, 14))): o = bigrock((x, y, 0), (r, r*.9, h), rk, 500+i, 6 if y < 40 else 5, .5, 1.25); onrock(K, o, 80 if y < 40 else 40, 1.35 if y < 40 else 2.2, .0, None, (.6, 1.6))
    garden(K, scatter(190, -22, 22, 7, 40, lambda x, y: abs(x-1) > 1.8+y*.05, 1.0), z, 1.35); garden(K, scatter(70, -34, 34, 40, 66, gap=2), z, 2)
    water_light((-.30, -.20, 1), (1, .92, .84), 3.6, (.40, .72, .80), (.12, .27, .36), (.03, .06, .10), 1.0)
SC = dict(kelp=kelpgate, garden=glassgardens, reactor=reactor, trench=trench, storm=storm, title=title)
BORDER = dict(kelp_b=(.20, .80, .0, 1), garden_b=(.20, .80, .08, 1), reactor_b=(.24, .76, .0, 1), trench_b=(.14, .86, .10, 1), storm_b=(.14, .86, .05, 1))
if __name__ == '__main__':
    name, state, mode = sys.argv[1:4]; t0 = time.time(); s = reset(); reseed(dict(kelp=5, garden=11, reactor=17, trench=23, storm=31, title=41)[name]); SC[name](state == 'b'); s.cycles.max_bounces = 4; s.cycles.diffuse_bounces = 2; s.cycles.glossy_bounces = 2; s.cycles.transparent_max_bounces = 12; camera(z=5.0, horizon=HOR); s.camera.data.clip_end = 400
    print('build', round(time.time()-t0), 'objs', len(bpy.data.objects), flush=True); out = f'/home/claude/dc/out/{name}_{state}'; t0 = time.time()
    if mode == 'prev': s.render.resolution_percentage = int(sys.argv[4]) if len(sys.argv) > 4 else 25; render(out+'_prev.exr', int(sys.argv[5]) if len(sys.argv) > 5 else 12)
    elif mode == 'final': render(out+'.exr', int(sys.argv[4]) if len(sys.argv) > 4 else 12, border=BORDER.get(name+'_'+state))
    elif mode == 'pano': pano(out+'_pano.exr', (0, 0, 4), 512, 32)
    print('render', round(time.time()-t0), flush=True)
