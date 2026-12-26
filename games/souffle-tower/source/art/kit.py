# Building blocks for the five places. Produced by Jack Orville Rose Jr
from lib import *
CD, CE, V0, VH = 24.0, 4.2, -1.0, 12.4   # camera distance, eye height, bottom of view, height of view at the play plane
EM = []; LAMPS = []; DAY = []
def cam(w=5040, h=2160, pct=100): return camera(w, h, pct, z=CE, horizon=.5+((V0+VH/2)-CE)/VH, y=-CD, view=VH) if False else _cam(w, h, pct)
def _cam(w, h, pct):
    s = bpy.context.scene; cd = bpy.data.cameras.new('cam'); c = link(bpy.data.objects.new('cam', cd)); s.camera = c; c.location = (0, -CD, CE); c.rotation_euler = (pi/2, 0, 0)
    cd.sensor_fit = 'VERTICAL'; cd.sensor_height = 24; cd.sensor_width = 24*w/h; cd.lens = 24*CD/VH; cd.shift_y = ((V0+VH/2)-CE)/VH; cd.clip_end = 5000; cd.clip_start = .1
    s.render.resolution_x = w; s.render.resolution_y = h; s.render.resolution_percentage = pct; return c
def emit(name, col, s): m = Emit(name, col, s); (EM.append((m, s)) if m not in [a for a, _ in EM] else None); return m
def blamp(c, col, p, r=.12): o = lamp(c, col, p, r); LAMPS.append(o); return o
def barea(c, t, size, col, p): o = area(c, t, size, col, p); LAMPS.append(o); return o
def raw(name, V, F, mat, smooth=False, col=None):
    V = np.asarray(V, np.float32).reshape(-1, 3); F = np.asarray(F, np.int32); k = F.shape[1]; me = bpy.data.meshes.new(name); me.vertices.add(len(V)); me.vertices.foreach_set('co', V.ravel()); me.loops.add(F.size); me.loops.foreach_set('vertex_index', F.ravel()); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start', np.arange(0, F.size, k, dtype=np.int32)); me.update(calc_edges=True); me.validate()
    if smooth: me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), dtype=bool))
    if col is not None: a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate([col, np.ones((len(col), 1))], 1).astype(np.float32).ravel())
    me.materials.append(mat); return link(bpy.data.objects.new(name, me))
def cham(n, c, s, b, R3=None):
    """n chamfered boxes at once: centres c, sizes s, chamfer b"""
    h = np.asarray(s, float)/2; V = []; b = np.broadcast_to(np.asarray(b, float), (n,))[:, None]
    for sx in (-1, 1):
        for sy in (-1, 1):
            for sz in (-1, 1):
                sg = np.array([sx, sy, sz]); q = h*sg
                for ax in range(3): d = np.full(3, 1.0); d[ax] = 0; V.append(q-sg*b*d)
    V = np.stack(V, 1); idx = lambda x, y, z, a: ((x*4+y*2+z)*3+a); F = []
    for ax in range(3):
        o = [i for i in range(3) if i != ax]
        for s0 in (0, 1):
            q = []
            for (u, v) in ((0, 0), (1, 0), (1, 1), (0, 1)): k = [0, 0, 0]; k[ax] = s0; k[o[0]] = u; k[o[1]] = v; q.append(idx(*k, ax))
            fl = (s0 == 1) ^ (ax == 1); F.append(q if fl else q[::-1])
    for ax in range(3):  # edges along ax
        o = [i for i in range(3) if i != ax]
        for u in (0, 1):
            for v in (0, 1):
                k0 = [0, 0, 0]; k0[o[0]] = u; k0[o[1]] = v; k1 = list(k0); k1[ax] = 1; q = [idx(*k0, o[0]), idx(*k1, o[0]), idx(*k1, o[1]), idx(*k0, o[1])]; F.append(q)
    T = []
    for x in (0, 1):
        for y in (0, 1):
            for z in (0, 1): T.append([idx(x, y, z, 0), idx(x, y, z, 1), idx(x, y, z, 2), idx(x, y, z, 2)])
    F = np.array(F+[[t[0], t[1], t[2], t[2]] for t in T]); 
    if R3 is not None: V = np.einsum('nij,nkj->nki', R3, V)
    V = V+np.asarray(c, float)[:, None]; return V.reshape(-1, 3), F
def multi(name, c, s, b, mat, R3=None, tint=None, seed=0):
    n = len(c); V, F = cham(n, c, s, b, R3); quads = F[:18]; tris = F[18:, :3]; k = 24; off = (np.arange(n)*k)[:, None, None]; r = np.random.default_rng(abs(int(seed))); t = tint if tint is not None else r.uniform(.72, 1.18, (n, 1))*np.ones((1, 3))*np.stack([1+r.normal(0, .02, n), np.ones(n), 1+r.normal(0, .03, n)], 1); C = np.repeat(t, k, 0)
    a = raw(name, V, (quads[None]+off).reshape(-1, 4), mat, False, C); raw(name+'t', V, (tris[None]+off).reshape(-1, 3), mat, False, C); return a
def tinted(name, a, b=None, rough=.8, bump=.35, scale=3, bdist=.02, stain=(.05, .045, .035), stains=.6, metal=0, coat=0, stretch=(1, 1, 1), wet=0, moss=0, grain=0):
    """weathered material that takes each block's own tint"""
    if name in bpy.data.materials: return bpy.data.materials[name]
    m, t, p, out = new_mat(name); co = t.pos(); v = t.mapping(co, stretch); at = t.n.new('ShaderNodeAttribute'); at.attribute_name = 'Col'; b = b or tuple(x*.55 for x in a); n1 = t.noise(v, scale, 8, .62, .5); n2 = t.noise(v, scale*6, 7, .7); n3 = t.noise(co, .35, 6, .6, .8)
    c = t.mix(t.ramp(n1, [(.35, 0), (.65, 1)]), b, a); c = t.mix(t.ramp(n2, [(.42, .5), (.62, 0)]), c, tuple(x*.5 for x in a)); c = t.mix(1, c, at.outputs['Color'], 'MULTIPLY'); c = t.mix(t.math('MULTIPLY', t.ramp(n3, [(.42, 0), (.72, 1)]), stains), c, stain)
    if grain: g = t.noise(t.mapping(v, (1, 1, 1)), scale*2, 10, .7, 1.4); c = t.mix(t.ramp(g, [(.40, grain), (.6, 0)]), c, tuple(x*.35 for x in a))
    h = t.math('ADD', t.math('MULTIPLY', n1, .6), t.math('MULTIPLY', n2, .5)); rr = t.math('ADD', rough-.12, t.math('MULTIPLY', n2, .3))
    if moss:
        g = t.n.new('ShaderNodeNewGeometry'); se = t.n.new('ShaderNodeSeparateXYZ'); t.l.new(g.outputs['Position'], se.inputs[0]); f = t.math('MULTIPLY', t.ramp(se.outputs[2], [(0, 1), (moss/10, 0)]) if False else t.math('SUBTRACT', 1, t.math('DIVIDE', se.outputs[2], moss), clamp=True), t.ramp(t.noise(co, 1.4, 8, .7), [(.42, 0), (.62, 1)])); c = t.mix(f, c, (.06, .095, .025))
    if wet: w = t.ramp(t.noise(co, .5, 5, .55, .6), [(.40, 0), (.58, 1)]); rr = t.math('MULTIPLY', rr, t.math('SUBTRACT', 1, t.math('MULTIPLY', w, wet))); c = t.mix(t.math('MULTIPLY', w, .45), c, tuple(x*.25 for x in a)); h = t.math('MULTIPLY', h, t.math('SUBTRACT', 1, t.math('MULTIPLY', w, .8)))
    t.l.new(c, p.inputs['Base Color']); t.l.new(rr, p.inputs['Roughness']); t.l.new(t.bump(h, bump, bdist), p.inputs['Normal']); p.inputs['Metallic'].default_value = metal; p.inputs['Coat Weight'].default_value = coat; return m
def wall(name, x0, x1, z0, z1, y, mat, bw=1.0, bh=.48, dep=.5, hole=None, seed=1, gap=.018, ch=.022, axis='x', rough=.03, mortar=None):
    """a wall of separate stones; hole(x, z) leaves openings; axis y turns it side on"""
    r = np.random.default_rng(abs(int(seed))); C, S = [], []; z = z0; row = 0
    while z < z1-.05:
        h = min(bh*r.uniform(.86, 1.14), z1-z); h = h if z1-z-h > .12 else z1-z; x = x0-(row % 2)*bw*.5
        while x < x1:
            w = bw*r.uniform(.62, 1.35); a, b = max(x, x0), min(x+w, x1); x += w
            if b-a < .10: continue
            cx, cz = (a+b)/2, z+h/2
            if hole is not None:
                k = [hole(q, zz) for q in np.linspace(a+.03, b-.03, 7) for zz in (z+.04, cz, z+h-.04)]
                if all(k): continue
                if any(k):   # trim the stone to the opening
                    xs = np.linspace(a+.01, b-.01, 25); ok = [not (hole(q, z+.04) or hole(q, z+h-.04)) for q in xs]; run = [q for q, o in zip(xs, ok) if o]
                    if len(run) < 3: continue
                    if ok[0] and ok[-1]:
                        i = ok.index(False) if False in ok else 0
                        if i: C.append(((a+xs[i-1])/2, y, cz)); S.append((xs[i-1]-a-gap, dep, h-gap)); j = len(ok)-1-ok[::-1].index(False); a = xs[min(j+1, 24)]
                    elif ok[0]: b = max(run)
                    else: a = min(run)
                    if b-a < .08: continue
                    cx = (a+b)/2
            C.append((cx, y+r.normal(0, rough), cz)); S.append((b-a-gap, dep, h-gap))
        z += h; row += 1
    C, S = np.array(C), np.array(S)
    if axis == 'y': C = C[:, [1, 0, 2]]; S = S[:, [1, 0, 2]]
    o = multi(name, C, S, np.minimum(ch, S.min(1)*.3), mat, None, None, seed)
    if mortar and hole is None: box(((x0+x1)/2, y+.06, (z0+z1)/2) if axis == 'x' else (y, (x0+x1)/2, (z0+z1)/2), (x1-x0, dep*.8, z1-z0) if axis == 'x' else (dep*.8, x1-x0, z1-z0), mortar, bev=0)
    return o
def arch(cx, y, zs, r, mat, n=13, d=.42, dep=.7, seed=0, a0=0, a1=pi, bev=.03):
    C, S, Q = [], [], []
    for i in range(n): a = a0+(a1-a0)*(i+.5)/n; C.append((cx+cos(a)*(r+d/2), y, zs+sin(a)*(r+d/2))); S.append((d*(1.18 if i == n//2 else 1), dep*(1.12 if i == n//2 else 1), (a1-a0)*(r+d/2)/n-.02)); c, s = cos(a), sin(a); Q.append([[c, 0, -s], [0, 1, 0], [s, 0, c]])
    return multi('arch', np.array(C), np.array(S), bev, mat, np.array(Q), None, seed+3)
def cobbles(name, x0, x1, y0, y1, n, mat, seed=1, z=0, h=.07, gap=.05): o = floes(x0, x1, y0, y1, n, mat, seed, gap, h, None, z-h, .012, .5); me = o.data; c = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); r = np.random.default_rng(abs(int(seed))); co = np.zeros(len(me.vertices)*3); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); k = .75+.5*vnoise(co[:, 0]*1.3, co[:, 1]*1.3, seed); c.data.foreach_set('color', np.concatenate([np.repeat(k[:, None], 3, 1), np.ones((len(k), 1))], 1).astype(np.float32).ravel()); return o
def leaves(name, P, N, size, mat, seed=0, hang=.5):
    r = np.random.default_rng(abs(int(seed))); n = len(P); up = r.normal(0, 1, (n, 3)); t = np.cross(N, up); t /= np.linalg.norm(t, axis=1, keepdims=True)+1e-6; b = np.cross(N, t); b[:, 2] -= hang; b /= np.linalg.norm(b, axis=1, keepdims=True)+1e-6; t = np.cross(b, N); t /= np.linalg.norm(t, axis=1, keepdims=True)+1e-6; s = size*r.uniform(.55, 1.25, (n, 1)); nn = np.cross(t, b)
    sh = [(0, 0, 0), (.42, .30, .10), (.36, .72, .06), (0, 1, -.12), (-.36, .72, .06), (-.42, .30, .10), (0, .45, -.04)]; V = np.stack([P+s*(t*a+b*q+nn*c) for a, q, c in sh], 1).reshape(-1, 3); f = np.array([(6, 0, 1), (6, 1, 2), (6, 2, 3), (6, 3, 4), (6, 4, 5), (6, 5, 0)]); F = (f[None]+(np.arange(n)*7)[:, None, None]).reshape(-1, 3); k = r.uniform(.55, 1.35, (n, 1))*np.stack([r.uniform(.8, 1.4, n), np.ones(n), r.uniform(.6, 1.1, n)], 1); return raw(name, V, F, mat, True, np.repeat(k, 7, 0))
def leafmat(name='leaf', a=(.075, .16, .03)):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m, t, p, out = new_mat(name); at = t.n.new('ShaderNodeAttribute'); at.attribute_name = 'Col'; t.l.new(t.mix(1, a, at.outputs['Color'], 'MULTIPLY'), p.inputs['Base Color']); p.inputs['Roughness'].default_value = .45; p.inputs['Subsurface Weight'].default_value = .25; p.inputs['Subsurface Radius'].default_value = (.1, .2, .02); p.inputs['Subsurface Scale'].default_value = .05; return m
def ball(c, r, n, seed=0): q = np.random.default_rng(abs(int(seed))); d = q.normal(0, 1, (n, 3)); d /= np.linalg.norm(d, axis=1, keepdims=True); return np.array(c)+d*np.array(r)*q.uniform(.82, 1.05, (n, 1)), d
def ivy(c, w, h, n, y, seed=0, size=.17, taper=1): r = np.random.default_rng(abs(int(seed))); u = r.random(n); x = r.normal(0, 1, n)*w*(1-taper*u*.7)*.5; z = u*h; k = vnoise((x+c[0])*1.1+seed, z*.9, seed) > .42; x, z, u = x[k], z[k], u[k]; P = np.stack([c[0]+x, y-r.uniform(.02, .16, len(x)), c[1]+z], 1); N = np.stack([r.normal(0, .45, len(x)), -np.ones(len(x)), r.normal(.25, .4, len(x))], 1); N /= np.linalg.norm(N, axis=1, keepdims=True); return leaves('ivy%d' % seed, P, N, size, leafmat(), seed, 1.0)
def planks(name, x0, x1, y0, y1, z, mat, w=.26, th=.07, along='x', seed=2, L=2.6):
    r = np.random.default_rng(abs(int(seed))); C, S = [], []; a0, a1, b0, b1 = (x0, x1, y0, y1) if along == 'x' else (y0, y1, x0, x1); b = b0; i = 0
    while b < b1-.02:
        q = min(w*r.uniform(.8, 1.2), b1-b); a = a0-r.random()*L
        while a < a1: l = L*r.uniform(.7, 1.3); p, e = max(a, a0), min(a+l, a1); a += l; (C.append(((p+e)/2, b+q/2, z+r.normal(0, .004))), S.append((max(e-p-.008, .02), q-.012, th))) if e-p > .05 else None
        b += q; i += 1
    C, S = np.array(C), np.array(S)
    if along == 'y': C = C[:, [1, 0, 2]]; S = S[:, [1, 0, 2]]
    return multi(name, C, S, .008, mat, None, None, seed)
def woodm(name, a, rough=.55, stretch=(.25, 3, 3), coat=0, stains=.35, grain=.8): return tinted(name, a, None, rough, .25, 2.2, .01, (.03, .02, .012), stains, 0, coat, stretch, 0, 0, grain)
def lantern(c, col=(1, .56, .22), p=60, arm=None, s=1, iron=None):
    iron = iron or M('iron', (.03, .03, .033), (.10, .05, .03), .45, .2, .85, 9); g = emit('flameglass', (1, .55, .18), 9); x, y, z = c
    for a in range(4): q = a*pi/2+pi/4; beam((x+cos(q)*.17*s, y+sin(q)*.17*s, z-.26*s), (x+cos(q)*.22*s, y+sin(q)*.22*s, z+.22*s), .03*s, iron, .005)
    lathe([(0, .52), (.05, .50), (.07, .42), (.30, .24), (.31, .21), (.25, .21)], iron, c, 4, (0, 0, pi/4), smooth=False, scale=s); lathe([(0, -.30), (.24, -.30), (.24, -.25), (0, -.25)], iron, c, 4, (0, 0, pi/4), smooth=False, scale=s); lathe([(0, -.16), (.035, -.14), (.05, -.05), (.03, .05), (0, .12)], g, c, 12, scale=s); lathe([(0, -.25), (.05, -.25), (.05, -.14), (0, -.14)], M('wax', (.8, .74, .6), None, .5, .1, 0, 5, sss=.3, sssc=(.8, .4, .2)), c, 12, scale=s)
    if arm: tube([(arm[0], arm[1], arm[2]), ((arm[0]+x)/2, (arm[1]+y)/2, z+.72*s), (x, y, z+.62*s), (x, y, z+.50*s)], .025*s, iron)
    blamp((x, y, z-.02), col, p, .06); return c
def candle(c, h=.5, r=.05, p=6, light=True):
    lathe([(0, 0), (r, 0), (r*1.02, h*.6), (r*.96, h), (r*.5, h-.01), (0, h-.02)], M('wax', (.8, .74, .6), None, .5, .1, 0, 5, sss=.3, sssc=(.8, .4, .2)), c, 14); f = (c[0], c[1], c[2]+h+.075); lathe([(0, -.07), (.024, -.045), (.030, -.01), (.018, .045), (0, .11)], emit('flame', (1, .62, .22), 34), f, 10)
    if light: blamp(f, (1, .55, .22), p, .03)
def barrel(c, s=1, mat=None, iron=None, rot=0):
    mat = mat or woodm('barrelw', (.20, .11, .05), stretch=(3, 3, .3)); iron = iron or M('iron', (.03, .03, .033), (.10, .05, .03), .45, .2, .85, 9); P = [(.30+.09*sin(pi*i/10), i*.09) for i in range(11)]; lathe([(0, .02)]+P+[(P[-1][0]-.04, .90), (.25, .86), (0, .86)], mat, c, 26, (0, 0, rot), scale=s)
    for z in (.09, .27, .63, .81): i = z/.09; rr = .30+.09*sin(pi*i/10); lathe([(rr+.004, z-.03), (rr+.016, z-.03), (rr+.016, z+.03), (rr+.004, z+.03)], iron, c, 26, scale=s)
def house(c, w, d, h, rh, wm, rm, seed=0, lit=.4, wins=True):
    r = random.Random(seed); x, y, z = c; box((x, y, z+h/2), (w, d, h), wm, bev=0); o = .25; V = [(x-w/2-o, y-d/2-o, z+h-.1), (x+w/2+o, y-d/2-o, z+h-.1), (x+w/2+o, y+d/2+o, z+h-.1), (x-w/2-o, y+d/2+o, z+h-.1)]
    if r.random() < .5: V += [(x-w/2-o, y, z+h+rh), (x+w/2+o, y, z+h+rh)]; F = [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5, 5), (3, 0, 4, 4)]
    else: V += [(x, y-d/2-o, z+h+rh), (x, y+d/2+o, z+h+rh)]; F = [(0, 4, 5, 3), (1, 2, 5, 4), (0, 1, 4, 4), (2, 3, 5, 5)]
    mesh_obj('roof', V, [tuple(dict.fromkeys(f)) for f in F], rm); box((x+w*.25*r.choice((-1, 1)), y, z+h+rh*.75), (.5, .5, rh*.9), wm, bev=0)
    if wins:
        dk = M('winDark', (.02, .025, .03), None, .1, .05, 0, 3); lt = emit('winLit', (1, .62, .25), 3.2); fr = M('winFrame', (.5, .45, .36), None, .7)
        for i in range(max(1, int(w/1.5))):
            for j in range(max(1, int(h/2.2))):
                q = x-w/2+(i+.5)*w/max(1, int(w/1.5)); k = z+1.2+j*2.1
                if k > z+h-.6: continue
                box((q, y-d/2-.03, k), (.62, .08, 1.0), fr, bev=0); box((q, y-d/2-.06, k), (.5, .08, .88), lt if r.random() < lit else dk, bev=0)
def dayonly(st=None):
    for m, s in EM: m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 0
    for o in LAMPS: o.hide_render = True
    for o in DAY: o.hide_render = False
def lamponly():
    for m, s in EM: m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = s
    for o in LAMPS: o.hide_render = False
    for o in DAY: o.hide_render = True
    s = bpy.context.scene
    for n in s.world.node_tree.nodes:
        if n.type == 'BACKGROUND': n.inputs[1].default_value = 0
def bsun(d, col, st, a=.6): o = sun_from(d, col, st, a); DAY.append(o); return o
