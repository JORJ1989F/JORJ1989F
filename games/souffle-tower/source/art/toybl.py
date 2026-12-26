# Puts the plush cast into Blender with real strands of fur. Produced by Jack Orville Rose Jr
from kit import *
import cast as K
A3 = Matrix(((1, 0, 0), (0, 0, -1), (0, 1, 0)))   # game axes to Blender axes
def e3(x=0, y=0, z=0): return A3 @ Euler((x, y, z)).to_matrix() @ A3.transposed()
def tmat(kind):
    n = 'toy_'+kind
    if n in bpy.data.materials: return bpy.data.materials[n]
    m, t, p, out = new_mat(n); at = t.n.new('ShaderNodeAttribute'); at.attribute_name = 'Col'; c = at.outputs['Color']; co = t.pos(); P = p.inputs
    if kind in ('fur', 'skin'): P['Roughness'].default_value = .8; P['Sheen Weight'].default_value = .4; c = t.mix(1, c, t.ramp(t.noise(co, 40, 4), [(.3, .72), (.7, 1.08)]), 'MULTIPLY')
    elif kind in ('cloth', 'scarf'):
        se = t.n.new('ShaderNodeSeparateXYZ'); tc = t.n.new('ShaderNodeTexCoord'); t.l.new(tc.outputs['Object'], se.inputs[0]); w = [t.math('SINE', t.math('MULTIPLY', se.outputs[i], 420)) for i in range(3)]; h = t.math('MULTIPLY', t.math('ADD', w[0], w[2]), w[1]); t.l.new(t.bump(t.math('ADD', h, t.math('MULTIPLY', t.noise(co, 14, 5), 6)), .35, .004), P['Normal']); P['Roughness'].default_value = .88; P['Sheen Weight'].default_value = .25; c = t.mix(1, c, t.ramp(t.noise(co, 9, 5), [(.3, .82), (.7, 1.05)]), 'MULTIPLY')
    elif kind == 'felt': P['Roughness'].default_value = .95; P['Sheen Weight'].default_value = .5; t.l.new(t.bump(t.noise(co, 90, 5), .4, .004), P['Normal'])
    elif kind == 'gloss': P['Roughness'].default_value = .06; P['Coat Weight'].default_value = 1
    elif kind == 'metal': P['Roughness'].default_value = .22; P['Metallic'].default_value = 1
    elif kind == 'ivory': P['Roughness'].default_value = .3; P['Coat Weight'].default_value = .3
    t.l.new(c, P['Base Color']); return m
def hairmat():
    if 'toy_hair' in bpy.data.materials: return bpy.data.materials['toy_hair']
    m, t, p, out = new_mat('toy_hair'); at = t.n.new('ShaderNodeAttribute'); at.attribute_name = 'Col'; hi = t.n.new('ShaderNodeHairInfo') if hasattr(bpy.types, 'ShaderNodeHairInfo') else None; c = at.outputs['Color']
    if hi: c = t.mix(1, c, t.ramp(hi.outputs['Intercept'], [(0, .55), (1, 1.25)]), 'MULTIPLY'); c = t.mix(1, c, t.ramp(hi.outputs['Random'], [(0, .82), (1, 1.15)]), 'MULTIPLY')
    t.l.new(c, p.inputs['Base Color']); p.inputs['Roughness'].default_value = .62; p.inputs['Specular IOR Level'].default_value = .3; return m
def toy(name, loc=(0, 0, 0), s=1.65, rz=0, pose={}, hide=(), hairs=46000, furl=.040, seed=1, tint=None, look=None, squash=1):
    """pose: part -> (rx, ry, rz) in game axes, or ((r), (move)), or ((r), (move), (scale))"""
    T = K.CAST[name](2); r = np.random.default_rng(seed); M0 = Matrix.Translation(loc) @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Diagonal((s/squash**.5, s/squash**.5, s*squash, 1)); toB = np.array([1, -1, 1]); HP = None; mats = {}; HR = []
    def pm(part):
        q = pose.get(part, (0, 0, 0)); q = (q, (0, 0, 0)) if not isinstance(q[0], (tuple, list)) else q; sc = q[2] if len(q) > 2 else (1, 1, 1); pv = Vector(np.array(T.piv.get(part, (0, 0, 0)))*toB); mv = A3 @ Vector(q[1]); return Matrix.Translation(pv+mv) @ e3(*q[0]).to_4x4() @ Matrix.Diagonal((sc[0], sc[2], sc[1], 1)) @ Matrix.Translation(-pv)
    par = dict(head='body', armL='body', armR='body', tail='body', browL='head', browR='head', jaw='head', hat='head', lid='head')
    def full(part): m = pm(part); q = par.get(part); return (full(q) @ m) if q else m
    for part in T.p:
        if part in hide: continue
        W = M0 @ full(part)
        for mat, L in T.p[part].items():
            for V, F, C in L:
                if scarfc and mat == 'scarf' and tint: C = np.tile(np.array(K.hx(tint)), (len(C), 1))
                Vb = V*toB; k = 'skin' if mat == 'fur' else mat; F2 = F[:, ::-1]; o = raw(name+part+mat, Vb, F2, tmat(k), True, C*(.6 if mat == 'fur' else 1)); o.matrix_world = W
                if mat == 'fur' and hairs:
                    a = np.linalg.norm(np.cross(V[F[:, 1]]-V[F[:, 0]], V[F[:, 2]]-V[F[:, 0]]), axis=1); HR.append((V, F, C, a, W, part))
    if hairs:
        tot = sum(h[3].sum() for h in HR); allp, allc = [], []
        for V, F, C, a, W, part in HR:
            n = int(hairs*a.sum()/tot); fi = r.choice(len(F), n, p=a/a.sum()); u, v = r.random(n), r.random(n); f = u+v > 1; u[f], v[f] = 1-u[f], 1-v[f]; w = np.stack([1-u-v, u, v], 1)[..., None]; P = (V[F[fi]]*w).sum(1); N = K.normals(V, F); N = (N[F[fi]]*w).sum(1); N /= np.linalg.norm(N, axis=1, keepdims=True); N *= np.sign((N*(P-V.mean(0))).sum(1).mean()); c = (C[F[fi]]*w).sum(1); L = K.furlen(T, P, np.zeros(n, int)); L = L*furl*r.uniform(.55, 1.15, n); d = N+r.normal(0, .24, (n, 3))+np.array([0, 0, -.35]); d /= np.linalg.norm(d, axis=1, keepdims=True); p1 = P+(N*.7+d*.3)*L[:, None]*.5; p2 = p1+d*L[:, None]*.5+np.array([0, 0, -.12])*L[:, None]; Q = np.stack([P, p1, p2], 1)*toB; Wm = np.array(W); Q = Q@Wm[:3, :3].T+Wm[:3, 3]; allp.append(Q); allc.append(c)
        Q = np.concatenate(allp); c = np.concatenate(allc); n = len(Q); cu = bpy.data.hair_curves.new('fur'); cu.add_curves([3]*n); cu.points.foreach_set('position', Q.astype(np.float32).ravel()); rad = np.tile(np.array([.0032, .0026, .0005])*s/1.65*(46000/hairs)**.3, n).astype(np.float32); at = cu.attributes.get('radius') or cu.attributes.new('radius', 'FLOAT', 'POINT'); at.data.foreach_set('value', rad); ca = cu.attributes.new('Col', 'FLOAT_COLOR', 'CURVE'); ca.data.foreach_set('color', np.concatenate([c, np.ones((n, 1))], 1).astype(np.float32).ravel()); cu.materials.append(hairmat()); ob = link(bpy.data.objects.new('fur', cu)); return ob
scarfc = True
UP = dict(armL=(-.15, 0, -2.75), armR=(-.15, 0, 2.75))
if __name__ == '__main__':
    s = reset(); names = sys.argv[1].split(','); n = len(names); [toy(k, ((i-(n-1)/2)*2.1, 0, 0), hairs=30000, tint=['#2f9488', '#b3261e', '#2f5fa8'][i % 3], pose=dict(lid=((0, 0, 0), (0, 0, 0), (.01, .01, .01)))) for i, k in enumerate(names)]; box((0, 0, -.1), (60, 60, .2), M('gr', (.35, .30, .25)), bev=0)
    cd = bpy.data.cameras.new('c'); c = link(bpy.data.objects.new('c', cd)); s.camera = c; c.location = (0, -14, 1.6); c.rotation_euler = (pi/2-.02, 0, 0); cd.sensor_fit = 'HORIZONTAL'; cd.sensor_width = 24; cd.lens = 24*14/(n*2.15); s.render.resolution_x = min(1800, 330*n); s.render.resolution_y = int(s.render.resolution_x*2.9/(n*2.15)); s.render.resolution_percentage = 100
    area((-5, -8, 7), (0, 0, 1), (4, 4), (1, .85, .7), 900); area((7, -4, 5), (0, 0, 1), (3, 3), (.7, .8, 1), 400); sky((.3, .35, .42), (.4, .42, .45), (.5, .48, .45), None, cloud=0, strength=.8); render('/home/claude/st/out/toys', 14, False)
