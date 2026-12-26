# Amber Orchard: trees, leaves, blossom and resin, grown from rules. Produced by Jack Orville Rose Jr
from lib import *
A = '/home/claude/ao/assets/'
class Mesh:
    def __init__(s): s.V = []; s.F = []; s.U = []; s.M = []; s.C = []; s.n = 0
    def add(s, V, F, U, m, c=None):  # F quads (n,4); U per vertex
        V = np.asarray(V, np.float32); s.V.append(V); s.F.append(np.asarray(F, np.int32)+s.n); s.U.append(np.asarray(U, np.float32)); s.M.append(np.full(len(F), m, np.int32)); s.C.append(np.ones((len(V), 3), np.float32)*(1 if c is None else c)); s.n += len(V)
    def obj(s, name, mats, smooth=True):
        V = np.concatenate(s.V); F = np.concatenate(s.F); U = np.concatenate(s.U); M_ = np.concatenate(s.M); C = np.concatenate(s.C); me = bpy.data.meshes.new(name); me.vertices.add(len(V)); me.vertices.foreach_set('co', V.ravel()); me.loops.add(F.size); me.loops.foreach_set('vertex_index', F.ravel()); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start', np.arange(0, F.size, 4, dtype=np.int32)); me.update(calc_edges=True)
        uv = me.uv_layers.new(name='UV'); uv.data.foreach_set('uv', U[F.ravel()].ravel()); a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate([C, np.ones((len(C), 1), np.float32)], 1).ravel()); me.polygons.foreach_set('material_index', M_); me.polygons.foreach_set('use_smooth', np.full(len(F), smooth)); 
        for m in mats: me.materials.append(m)
        return link(bpy.data.objects.new(name, me))
def tubes(ms, P, r, sides, m=0, us=1.0, vs=1.0, c=None, ridge=0, rg=None):
    P = np.asarray(P, float); r = np.asarray(r, float); n = len(P); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True)+1e-9; up = np.array([0, 0, 1.]) if abs(T[0, 2]) < .9 else np.array([1., 0, 0]); a = np.cross(up, T[0]); a /= np.linalg.norm(a); R_ = []
    for i in range(n): a = a-T[i]*(a@T[i]); a /= np.linalg.norm(a)+1e-9; R_.append(np.stack([a, np.cross(T[i], a)]))
    R_ = np.array(R_); th = np.arange(sides+1)/sides*2*pi; cs = np.stack([np.cos(th), np.sin(th)], 1); L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]); rr = r[:, None]*np.ones((n, sides+1))
    if ridge: q = fbm(th[None]*sides/14+0*L[:, None]+7*r[0], L[:, None]*.55+th[None]*0, 5, int(abs(P[0, 0]*97)) % 999, ridged=True); q[:, -1] = q[:, 0]; k = fbm(np.cos(th)[None]*1.2+L[:, None]*.35, np.sin(th)[None]*1.2+L[:, None]*.2, 3, 5); rr = rr*(1+ridge*(q-.4)*1.0+ridge*1.6*(k-.5))
    V = P[:, None]+np.einsum('sk,nkd->nsd', cs, R_)*rr[..., None]; idx = np.arange(n*(sides+1)).reshape(n, sides+1); F = np.stack([idx[:-1, :-1], idx[:-1, 1:], idx[1:, 1:], idx[1:, :-1]], -1).reshape(-1, 4); circ = max(1, round(2*pi*r[0]*us)); U = np.stack(np.broadcast_arrays(th[None]/(2*pi)*circ, L[:, None]*vs), -1).reshape(-1, 2); ms.add(V.reshape(-1, 3), F, U, m, c)
def wander(p, d, L, n, r, wig=.18, up=0, sag=0):
    P = [np.array(p, float)]; d = np.array(d, float); d /= np.linalg.norm(d); st = L/n
    for i in range(n): d = d+r.normal(0, wig, 3)+np.array([0, 0, up/n-sag*(i/n)/n]); d /= np.linalg.norm(d); P.append(P[-1]+d*st)
    return np.array(P)
def leafcards(ms, pos, dr, size, r, m, cols, kind='leaf'):
    n = len(pos); d = dr+r.normal(0, .55, (n, 3)); d[:, 2] -= .25; d /= np.linalg.norm(d, axis=1, keepdims=True); s = np.cross(d, r.normal(0, 1, (n, 3))+[0, 0, 1.2]); s /= np.linalg.norm(s, axis=1, keepdims=True)+1e-9; nn = np.cross(s, d); ln = size*r.uniform(.6, 1.2, n)[:, None]; col = np.array(cols)[r.integers(0, len(cols), n)]*r.uniform(.65, 1.25, (n, 1))
    if kind == 'leaf':  # two folded halves, pointed
        w = ln*.30; q = [pos, pos+d*ln*.35+s*w+nn*w*.5, pos+d*ln*.75+s*w*.75+nn*w*.25-nn*ln*.05, pos+d*ln-nn*ln*.16, pos+d*ln*.75-s*w*.75+nn*w*.25-nn*ln*.05, pos+d*ln*.35-s*w+nn*w*.5]; V = np.stack(q, 1).reshape(-1, 3); b = np.arange(n)[:, None]*6; F = np.concatenate([b+np.array([[0, 1, 2, 3]]), b+np.array([[0, 3, 4, 5]])]); U = np.tile(np.array([[.5, 0], [1, .35], [.9, .75], [.5, 1], [.1, .75], [0, .35]]), (n, 1)); ms.add(V, F, U, m, np.repeat(col, 6, 0))
    else:  # five round petals and a middle
        Vs, Fs, Us, Cs = [], [], [], []; o = 0; u, v = s, np.cross(d, s)
        for k in range(5):
            a = k/5*2*pi; a1 = a+.62; a0 = a-.62; dirv = lambda t: u*np.cos(t)+v*np.sin(t); q = [pos, pos+dirv(a0)*ln*.42+d*ln*.10, pos+dirv(a)*ln*.60+d*ln*.17, pos+dirv(a1)*ln*.42+d*ln*.13]; Vs.append(np.stack(q, 1).reshape(-1, 3)); b = np.arange(n)[:, None]*4+o; Fs.append(b+np.array([[0, 1, 2, 3]])); Us.append(np.tile(np.array([[.5, 0], [0, .7], [.5, 1], [1, .7]]), (n, 1))); c4 = np.repeat(col, 4, 0).copy(); c4[0::4] *= [1.0, .72, .55]; Cs.append(c4); o += n*4
        ms.add(np.concatenate(Vs), np.concatenate(Fs), np.concatenate(Us), m, np.concatenate(Cs))
GOLD = [(.42, .20, .035), (.50, .30, .05), (.30, .12, .03), (.20, .16, .04), (.55, .38, .08)]; GREEN = [(.10, .19, .03), (.16, .26, .05), (.22, .28, .06), (.07, .14, .03)]; PINK = [(.95, .80, .82), (.98, .90, .90), (.92, .66, .72), (.97, .86, .84)]
def appletree(seed, leaves=GOLD, dens=1.0, bloom=0, mats=None, sides=26, reach=1.0, trunk=2.3, lean=0, bare=False, size=.13):
    r = np.random.default_rng(seed); ms = Mesh(); T = wander((0, 0, -.2), (lean, r.normal(0, .08), 1), trunk, 12, r, .05); rt = .46*(1+.9*np.exp(-np.arange(13)/1.6))*np.linspace(1, .82, 13); tubes(ms, T, rt, sides, 0, .35, .5, ridge=.34); tip = T[-1]; twigs = []; k = r.integers(4, 6); a0 = r.uniform(0, 6)
    for i in range(k):
        a = a0+i/k*2*pi+r.normal(0, .22); e = r.uniform(.30, .85); L = r.uniform(3.4, 5.0)*reach; P = wander(T[-2]*.5+tip*.5, (cos(a)*cos(e), sin(a)*cos(e), sin(e)), L, 18, r, .15, .35, .5); rr = .235*np.linspace(1, .18, 19)**.9; tubes(ms, P, rr, sides*2//3, 0, .5, .6, ridge=.30)
        for j in range(3, 19):
            for q in range(2 if j > 5 else 1):
                if r.random() < .25: continue
                b = r.normal(0, 1, 3); b[2] = abs(b[2])*.8+.15; t = P[min(j, 18)]-P[j-1]; t /= np.linalg.norm(t); b = b-t*(b@t)*.7; l2 = r.uniform(.9, 2.3)*reach*(1.15-j/30); S = wander(P[min(j, 18)], b, l2, 9, r, .24, .15, .35); tubes(ms, S, max(.012, rr[min(j, 18)]*.42)*np.linspace(1, .2, 10), 7, 0, 1, 1, ridge=.12)
                for g in range(2, 10):
                    if r.random() < .22: continue
                    c = r.normal(0, 1, 3); c[2] = abs(c[2])*.7; W = wander(S[g], c, r.uniform(.25, .75), 5, r, .30, .1, .3); tubes(ms, W, np.linspace(.011, .003, 6), 4, 0, 1, 1); twigs.append(W)
    if not bare:
        W = np.array(twigs); d = np.gradient(W, axis=1); P = W[:, 1:].reshape(-1, 3); D = d[:, 1:].reshape(-1, 3); D /= np.linalg.norm(D, axis=1, keepdims=True)+1e-9; n = int(len(P)*2.2*dens); i = r.integers(0, len(P), n); leafcards(ms, P[i]+r.normal(0, .035, (n, 3)), D[i], size, r, 1, leaves)
        if bloom: n = int(len(P)*2.4*bloom); i = r.integers(0, len(P), n); leafcards(ms, P[i]+r.normal(0, .06, (n, 3)), D[i]+r.normal(0, .8, (n, 3)), .135, r, 2, PINK, 'flower')
    o = ms.obj('tree%d' % seed, mats); o['twigs'] = len(twigs); return o, np.array(twigs) if twigs else None
def img(t, f, uv, srgb=True):
    n = t.n.new('ShaderNodeTexImage'); n.image = bpy.data.images.load(A+f, check_existing=True); n.image.colorspace_settings.name = 'sRGB' if srgb else 'Non-Color'; t.l.new(uv, n.inputs[0]); return n.outputs[0]
def scan(name, base, scale=1, tint=(1, 1, 1), rough=.85, nrm=1.0, uvm='UV', bump=0, wet=0, proj=None):
    """photographed surface, by UV or by box projection"""
    if name in bpy.data.materials: return bpy.data.materials[name]
    m, t, p, out = new_mat(name)
    if uvm == 'UV': v = t.mapping(t.n.new('ShaderNodeTexCoord').outputs['UV'], (scale,)*3)
    else: v = t.mapping(t.pos() if uvm == 'POS' else t.objco(), (scale,)*3)
    c = img(t, base+'_c.webp', v); n = img(t, base+'_n.webp', v, False)
    if uvm != 'UV':
        for l in (c, n): l.node.projection = 'BOX'; l.node.projection_blend = .3
    big = t.noise(t.pos(), .35, 5, .6); c = t.mix(1, c, tint, 'MULTIPLY'); c = t.mix(t.ramp(big, [(.35, .55), (.65, 0)]), c, tuple(x*.25 for x in tint)); t.l.new(c, p.inputs['Base Color'])
    if uvm == 'UV': nm = t.n.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = nrm; t.l.new(n, nm.inputs['Color']); nn = nm.outputs[0]
    else: nn = None
    g = t.n.new('ShaderNodeRGBToBW'); t.l.new(c, g.inputs[0]); nn = t.bump(t.math('ADD', g.outputs[0], t.math('MULTIPLY', t.noise(t.pos(), 9, 7, .7), .12)), .5+bump, .06, nn); t.l.new(nn, p.inputs['Normal']); p.inputs['Roughness'].default_value = rough-wet*.45; p.inputs['Coat Weight'].default_value = wet; return m
def leafmat(name='leaf', gain=1.0, trans=.5):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m, t, p, out = new_mat(name); a = t.n.new('ShaderNodeAttribute'); a.attribute_name = 'Col'; uv = t.n.new('ShaderNodeSeparateXYZ'); t.l.new(t.n.new('ShaderNodeTexCoord').outputs['UV'], uv.inputs[0]); vein = t.ramp(t.math('ABSOLUTE', t.math('SUBTRACT', uv.outputs[0], .5)), [(0, .45), (.05, 0)]); c = t.mix(vein, a.outputs['Color'], (.6, .5, .25)); c = t.mix(1, c, (gain,)*3, 'MULTIPLY'); t.l.new(c, p.inputs['Base Color']); p.inputs['Roughness'].default_value = .5; tr = t.n.new('ShaderNodeBsdfTranslucent'); t.l.new(t.mix(1, c, (1.6, 1.5, .9) if name == 'leaf' else (1.1, 1.0, 1.0), 'MULTIPLY'), tr.inputs[0]); mx = t.n.new('ShaderNodeMixShader'); mx.inputs[0].default_value = trans; t.l.new(p.outputs[0], mx.inputs[1]); t.l.new(tr.outputs[0], mx.inputs[2]); t.l.new(mx.outputs[0], out.inputs[0]); return m
def ambermat(name='amber', glow=.35, rough=.07):
    """honey you can see into: bright rims, dark heart, bubbles"""
    if name in bpy.data.materials: return bpy.data.materials[name]
    m, t, p, out = new_mat(name); co = t.pos(); lw = t.n.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .35; n = t.noise(co, .9, 7, .6, 1.4); fl = t.noise(t.mapping(co, (1, 1, .35)), 2.2, 6, .6, 2.0); b = t.ramp(t.voro(co, 7), [(0, 1), (.10, .3), (.13, 0)]); k = t.math('ADD', t.math('MULTIPLY', lw.outputs['Facing'], .55), t.math('MULTIPLY', fl, .55)); c = t.ramp(k, [(.18, (.07, .010, .001)), (.42, (.30, .062, .003)), (.68, (.78, .27, .018)), (.95, (1, .66, .17))]); c = t.mix(t.math('MULTIPLY', b, .5), c, (1, .85, .45)); t.l.new(c, p.inputs['Base Color']); t.l.new(c, p.inputs['Emission Color']); p.inputs['Emission Strength'].default_value = glow*.42; p.inputs['Roughness'].default_value = rough; p.inputs['Coat Weight'].default_value = 1; p.inputs['IOR'].default_value = 1.54; p.inputs['Subsurface Weight'].default_value = .5; p.inputs['Subsurface Radius'].default_value = (1, .35, .06); p.inputs['Subsurface Scale'].default_value = .5; t.l.new(t.bump(t.math('ADD', n, t.math('MULTIPLY', fl, .4)), .35, .12), p.inputs['Normal']); return m
def blob(pts, mat, res=.10, name='blob', stiff=1.0):
    """runny resin: points are (x,y,z,r)"""
    mb = bpy.data.metaballs.new(name); mb.resolution = res; mb.render_resolution = res; mb.threshold = .35; o = link(bpy.data.objects.new(name, mb))
    for x, y, z, r in pts: e = mb.elements.new(); e.co = (x, y, z); e.radius = r*1.45; e.stiffness = 2
    mb.materials.append(mat); return o
def drips(c, w, n, mat, seed=0, L=2.0, R0=.16, res=.07, d=.3):
    r = np.random.default_rng(seed); P = []
    for i in range(n):
        x = c[0]+r.normal(0, w); y = c[1]+r.normal(0, d); l = L*r.uniform(.25, 1)**1.5; k = max(3, int(l/.13)); q = R0*r.uniform(.6, 1.3)
        for j in range(k): t = j/k; P.append((x+.05*sin(j*.7+i), y, c[2]-t*l, q*(1-.62*t if j < k-1 else .95)))
        P.append((x, y, c[2]+.05, q*1.9))
    return blob(P, mat, res)
_g = {}
def glb(name, hide=True):
    if name in _g: return _g[name]
    old = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=A+name+'.glb'); new = [o for o in bpy.data.objects if o not in old]; L = []
    for o in new:
        if o.type == 'MESH': mw = o.matrix_world.copy(); o.parent = None; o.matrix_world = mw; o.data.transform(mw); o.matrix_world = Matrix(); c = np.array([v.co[:] for v in o.data.vertices]); o.data.transform(Matrix.Translation(-Vector((c[:, 0].mean(), c[:, 1].mean(), c[:, 2].min())))); o.hide_render = True; L.append(o)
        else: bpy.data.objects.remove(o)
    _g[name] = L; return L
def scatter(objs, pts, s=(.8, 1.3), seed=0, tilt=.08):
    r = random.Random(seed)
    for p in pts: c = copy(r.choice(objs), p[:3], (r.uniform(-tilt, tilt), r.uniform(-tilt, tilt), r.random()*6.28), r.uniform(*s)*(p[3] if len(p) > 3 else 1)); c.hide_render = False
def grassmesh(seed, n=900, R=1.4, h=.55, cols=((.16, .17, .035), (.28, .24, .06), (.38, .30, .10), (.10, .13, .03)), mat=None):
    r = np.random.default_rng(seed); ms = Mesh(); a = r.uniform(0, 6.28, n); d = R*np.sqrt(r.random(n)); p = np.stack([d*np.cos(a), d*np.sin(a), np.zeros(n)], 1); L = h*r.uniform(.4, 1.15, n)[:, None]*(1.1-.5*(d/R)[:, None]); b = r.normal(0, .42, (n, 3)); b[:, 2] = 0; w = r.normal(0, 1, (n, 3)); w[:, 2] = 0; w /= np.linalg.norm(w, axis=1, keepdims=True); w *= .011; up = np.array([0, 0, 1.]); q = []
    for t, k in ((0, 1), (.45, .85), (.8, .5), (1, .04)): c = p+up*L*(t-.18*t*t)+b*L*t*t; q += [c-w*k, c+w*k]
    V = np.stack(q, 1).reshape(-1, 3); o = np.arange(n)[:, None]*8; F = np.concatenate([o+np.array([[2*i, 2*i+1, 2*i+3, 2*i+2]]) for i in range(3)]); C = np.repeat(np.array(cols)[r.integers(0, len(cols), n)]*r.uniform(.6, 1.3, (n, 1)), 8, 0); C *= np.tile(np.array([.35, .35, .8, .8, 1.1, 1.1, 1.3, 1.3])[:, None], (n, 1)); ms.add(V, F, np.tile([[.3, .3]], (len(V), 1)), 0, C); o = ms.obj('gr%d' % seed, [mat]); o.hide_render = True; return o
