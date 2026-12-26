# The story pictures: the real places, the real cast, rendered with strands of fur. Produced by Jack Orville Rose Jr
from places import *; from toybl import *; import props as PR, toybl, time
def pm(kind):
    n = 'prop_'+kind
    if n in bpy.data.materials: return bpy.data.materials[n]
    m, t, p, out = new_mat(n); at = t.n.new('ShaderNodeAttribute'); at.attribute_name = 'Col'; c = at.outputs['Color']; P = p.inputs; co = t.n.new('ShaderNodeTexCoord').outputs['Object']
    if kind == 'crust': P['Roughness'].default_value = .7; P['Subsurface Weight'].default_value = .25; P['Subsurface Radius'].default_value = (.5, .2, .08); P['Subsurface Scale'].default_value = .06; t.l.new(t.bump(t.noise(co, 34, 8, .7), .5, .012), P['Normal'])
    elif kind == 'ceram': P['Roughness'].default_value = .12; P['Coat Weight'].default_value = .6; c = t.mix(1, c, (.92, .88, .80), 'MULTIPLY')
    elif kind == 'metal': P['Roughness'].default_value = .2; P['Metallic'].default_value = 1
    elif kind == 'paper': P['Roughness'].default_value = .8; P['Subsurface Weight'].default_value = .2; P['Subsurface Scale'].default_value = .02
    elif kind == 'glaze': P['Roughness'].default_value = .06; P['Coat Weight'].default_value = 1
    elif kind == 'ember': P['Emission Color'].default_value = (1, .15, .02, 1); P['Emission Strength'].default_value = 8
    t.l.new(c, P['Base Color']); return m
CA = {}
def prop(k, loc, s=1, rot=(0, 0, 0), wash=None):
    if k not in CA: CA[k] = PR.ALL[k]()
    for V, F, C, M in CA[k].L:
        for mi in np.unique(M): o = raw(k, V*[1, -1, 1], F[M[F[:, 0]] == mi], pm(PR.PM[mi]), True, C if wash is None else C*wash); o.location = loc; o.rotation_euler = rot; o.scale = (s, s, s)
def flamem():
    if 'flameV' in bpy.data.materials: return bpy.data.materials['flameV']
    m, t, p, out = new_mat('flameV'); tc = t.n.new('ShaderNodeTexCoord').outputs['Object']; se = t.n.new('ShaderNodeSeparateXYZ'); t.l.new(tc, se.inputs[0]); lw = t.n.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .5; f = t.math('SUBTRACT', 1, lw.outputs['Facing']); h = t.math('DIVIDE', se.outputs[2], 1.5); a = t.math('MULTIPLY', t.math('POWER', f, 1.5), t.ramp(h, [(0, 1), (.75, .75), (1, 0)])); em = t.n.new('ShaderNodeEmission'); t.l.new(t.ramp(t.math('ADD', h, t.math('SUBTRACT', .55, f)), [(0, (1, .80, .36, 1)), (.45, (1, .38, .05, 1)), (1, (.9, .08, .01, 1))]) if False else t.mix(t.math('ADD', h, t.math('SUBTRACT', .5, f), clamp=True), (1, .66, .24), (1, .16, .02)), em.inputs[0]); t.l.new(t.math('ADD', 1.2, t.math('MULTIPLY', f, 4.2)), em.inputs[1]); tr = t.n.new('ShaderNodeBsdfTransparent'); mx = t.n.new('ShaderNodeMixShader'); t.l.new(a, mx.inputs[0]); t.l.new(tr.outputs[0], mx.inputs[1]); t.l.new(em.outputs[0], mx.inputs[2]); t.l.new(mx.outputs[0], out.inputs[0]); return m
def flame(loc, s=1, tilt=(0, 0), seed=0, light=70):
    n, m = 40, 36; th = np.arange(n)*2*pi/n; z = np.linspace(0, 1, m); r = .36*np.sin(np.clip(z*1.18+.12, 0, 1)*pi)**.8*(1-z)**.35; V = np.zeros((m, n, 3))
    for i in range(m): w = z[i]; rr = r[i]*(1+.35*w*np.sin(3*th+seed+w*5)+.2*w*np.sin(5*th-w*9+seed*2)); V[i, :, 0] = rr*np.cos(th)+.16*w*sin(w*6+seed); V[i, :, 1] = rr*np.sin(th)+.10*w*cos(w*5+seed); V[i, :, 2] = w*1.5+.10*w*np.sin(4*th+seed)
    idx = lambda i, j: i*n+j % n; F = [(idx(i, j), idx(i, j+1), idx(i+1, j+1), idx(i+1, j)) for i in range(m-1) for j in range(n)]; o = raw('fl', V.reshape(-1, 3), F, flamem(), True); o.location = loc; o.scale = (s, s, s); o.rotation_euler = (tilt[1], tilt[0], 0); 
    try: o.visible_shadow = False
    except Exception: pass
    if light: blamp((loc[0], loc[1]-.1, loc[2]+.4*s), (1, .5, .18), light*s*s, .12*s)
def souf(k, loc, s=1, rot=(0, 0, 0), tilt=(0, 0), light=70): prop(k, loc, s, rot); flame((loc[0], loc[1], loc[2]+.12*s), .82*s, tilt, loc[0]*7+loc[2], light)
def stack(loc, n, s=1, lean=0): [prop('dish', (loc[0]+lean*i*i, loc[1], loc[2]+i*.41*s), s, (0, lean*i*1.5, i*.6)) for i in range(n)]
def look(c, t, lens=50, w=2560, h=1440, dof=None, f=2.8):
    s = bpy.context.scene; cd = bpy.data.cameras.new('pc'); o = link(bpy.data.objects.new('pc', cd)); s.camera = o; o.location = c; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (Vector(t)-Vector(c)).to_track_quat('-Z', 'Y'); cd.lens = lens; cd.clip_end = 5000
    if dof: cd.dof.use_dof = True; cd.dof.focus_distance = dof; cd.dof.aperture_fstop = f
    s.render.resolution_x = w; s.render.resolution_y = h
def lights(day=1, lamp=1):
    for o in LAMPS: o.data.energy *= lamp
    for m, s in EM: m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = s*lamp**.4
    for o in DAY: o.data.energy *= day
    for n in bpy.context.scene.world.node_tree.nodes:
        if n.type == 'BACKGROUND': n.inputs[1].default_value *= day
OP = dict(lid=((0, 0, 0), (0, 0, 0), (.01, .01, .01))); HOLD = dict(armL=((-.1, 0, -2.6), (0, 0, 0), (1, 1.5, 1)), armR=((-.1, 0, 2.6), (0, 0, 0), (1, 1.5, 1)))
MAD = dict(browL=((0, 0, -.5), (0, -.015, .01)), browR=((0, 0, .5), (0, -.015, .01))); GLAD = dict(browL=((0, 0, .35), (0, .03, .01)), browR=((0, 0, -.35), (0, .03, .01))); J = lambda k: dict(jaw=((0, 0, 0), (0, 0, 0), (1, k, 1)))
T_ = '#2f9488'; HAIR = int(os.environ.get('HAIR', 90000)) if 'os' in globals() else 90000
def t(n, loc, rz=0, pose={}, hide=(), tint=None, s=1.65, hairs=1, **k): return toy(n, loc, s, rz, {**OP, **pose}, hide, int(HAIR*hairs), .033, tint=tint, **k)
def s0():
    yard(); lights(1, 18); t('remy', (1.9, -7.2, 0), -.45, {**HOLD, 'head': (-.42, -.15, 0), **GLAD}, ('hat',), T_); stack((1.9, -7.2, 2.12), 3, 1, .01); t('valdo', (-1.5, -.1, 7.85), .12, {'armL': (0, 0, -2.4), 'armR': (0, 0, 2.5), 'head': (.35, .1, 0), **MAD, **J(1.5)}, s=1.9); souf('cheese', (-3.05, -.6, 10.4), 1.0, light=60); souf('cheese', (.6, -.8, 10.6), 1.0, light=60); souf('cheese', (-.9, -2.5, 6.6), 1.0, (.3, .2, 0), (.1, .2)); souf('cheese', (2.6, -4.2, 6.2), 1.05, (-.2, .4, 0), (-.1, .2)); souf('cheese', (4.3, -3.0, 8.1), 1.0, (.2, -.3, 1), (0, .2)); look((3.4, -13.6, .75), (.75, -2.5, 5.2), 27, dof=7, f=4)
def s1():
    yard(); lights(1, 14); t('remy', (.15, -5.0, 0), .10, {**HOLD, 'head': (0, .55, .08), 'browL': (0, 0, .5), 'browR': (0, 0, -.5), **J(1.4)}, ('hat',), T_); stack((.15, -5.0, 2.12), 3, 1, .02); prop('cheese', (.27, -5.0, 3.62), 1); t('odile', (-2.2, -5.2, 0), .55, {'armL': (0, 0, -1.9), 'armR': (-.5, 0, 2.1), 'head': (-.25, 0, .1), 'jaw': (.55, 0, 0)}, (), '#e2b34a'); t('valdo', (2.95, -4.6, 0), -.45, {'armL': (-1.75, .35, .1), 'armR': (0, 0, 2.7), 'head': (.05, .25, 0), **MAD, **J(1.3)}, s=1.72); souf('cheese', (3.75, -5.0, 3.55), .95, light=50); look((.3, -13.4, 1.9), (.35, -4, 2.35), 40, dof=8.3)
def s2():
    landing(); lights(1, 14); t('remy', (.6, -5.6, -.30), -.55, {'armL': (-.9, .3, .2), 'armR': (-.9, -.3, -.2), 'legL': (-1.4, .15, 0), 'legR': (-1.4, -.15, 0), 'head': (.42, .1, .06), 'browL': (0, 0, .55), 'browR': (0, 0, -.55), **J(.5)}, ('hat',), T_); t('odile', (-1.75, -5.0, 0), .62, {'armL': (-.8, .4, .25), 'armR': (-.8, -.4, -.25), 'head': (.35, 0, -.22), 'jaw': (.1, 0, 0), 'browL': (0, 0, .5), 'browR': (0, 0, -.5)}, (), '#e2b34a'); q = np.random.default_rng(2)
    D = PR.dish(); V, F, C, M = D.flat(); a = np.arctan2(V[:, 0], V[:, 1]); k = ((a+pi+.35*np.sin(V[:, 2]*9))/(2*pi)*6).astype(int) % 6
    for i in range(6):
        f = F[(k[F] == i).all(1)]; g = i/6*2*pi+.4; o = raw('shard', (V-V[k == i].mean(0))*[1, -1, 1], f, pm('ceram'), True, C); o.location = (.95+cos(g)*(.55+.45*q.random()), -7.1+sin(g)*(.35+.3*q.random()), .13); o.scale = (.85, .85, .85); o.rotation_euler = (g*0+q.uniform(-.35, .35), q.uniform(-.35, .35), g*2+q.random()*2)
    prop('rasp', (-.75, -7.2, .22), .8, (1.2, .4, .3)); look((.1, -13.4, 2.0), (-.35, -5, 1.05), 52, dof=7.6)
def letter(loc, rz=0, rx=-.35): G = np.zeros((30, 40, 3)); X = np.linspace(-.34, .34, 30); Z = np.linspace(-.45, .45, 40); G[..., 0] = X[:, None]; G[..., 2] = Z; G[..., 1] = .05*np.sin(Z*7)+.03*np.cos(X[:, None]*5); o = grid_mesh('let', G, M('letter', (.80, .72, .55), (.68, .57, .40), .85, .1, 0, 5)); o.location = loc; o.rotation_euler = (rx, 0, rz); r = random.Random(1); [setattr(box((-.02+.0*j, -.03, .30-j*.085), (.5*r.uniform(.6, 1), .006, .014), M('ink', (.05, .03, .03), None, .9), bev=0), 'parent', o) for j in range(7)]; s_ = lathe([(0, .02), (.06, .018), (.07, 0)], M('seal', (.5, .02, .02), None, .3), (.16, -.05, -.34), 20, (pi/2, 0, 0)); s_.parent = o
def s3():
    bells(); lights(1.3, 26); t('remy', (.95, -5.4, 0), -.25, {'armL': (-1.05, .25, .15), 'armR': (-1.05, -.25, -.15), 'head': (.34, .12, .05), 'browL': (0, 0, .4), 'browR': (0, 0, -.4), **J(.8)}, ('hat',), T_); letter((.70, -6.60, .98), -.15, -.55); t('odile', (-1.35, -5.0, 0), .45, {'armL': (-.3, 0, -.1), 'armR': (-1.0, -.3, .1), 'head': (.22, .2, .12), 'jaw': (.2, 0, 0), 'browL': (0, 0, .4), 'browR': (0, 0, -.4)}, (), '#e2b34a'); box((-3.4, -5.6, .45), (1.3, 1.1, .9), woodm('crate', (.30, .19, .10)), (0, 0, .2), .02); stack((-3.4, -5.6, .92), 1); prop('cheese', (-3.4, -5.6, 1.05), .95); candle((-2.95, -6.0, .92), .4, .06, 40); lantern((3.1, -5.2, .42), p=420, s=1.3); look((.1, -13.6, 2.2), (-.25, -5, 1.5), 50, dof=8)
def s4():
    clock(); lights(.75, 1.5); EMk = [m for m, _ in EM if m.name == 'milk']; t('remy', (.75, -5.8, -.30), -.35, {'armL': (-1.0, .3, .2), 'armR': (-1.55, -.1, -.1), 'legL': (-1.4, .15, 0), 'legR': (-1.4, -.15, 0), 'head': (-.10, .55, .05), 'browL': (0, 0, .55), 'browR': (0, 0, -.55), **J(.7)}, ('hat',), T_); stack((2.2, -6.2, .02), 1); t('odile', (-1.55, -5.4, 0), .75, {'armL': (-1.35, .3, .2), 'armR': (-1.35, -.3, -.2), 'head': (.25, .1, 0), 'jaw': (.15, 0, 0), 'browL': (0, 0, .35), 'browR': (0, 0, -.35)}, (), '#e2b34a'); stack((-.62, -6.55, 1.10), 1, .95); area((5, -10, 5), (0, -5, 1), (3, 3), (.55, .7, 1), 500); area((-6, -9, 4), (0, -5, 1), (2, 2), (1, .6, .3), 260); r = random.Random(3); rn = M('rain', (.75, .82, .95), None, .1, .05, 0, 3, trans=.6)
    V, F = [], []
    for i in range(1500): x, y, z = r.uniform(-7, 7), r.uniform(-11, -1), r.uniform(0, 7); b = len(V); w = .0045; L = .32; V += [(x-w, y, z), (x+w, y, z), (x+w+.03, y, z+L), (x-w+.03, y, z+L)]; F.append((b, b+1, b+2, b+3))
    raw('rain', V, F, emit('rainl', (.5, .62, .85), .55)); look((.0, -13.6, 1.5), (-.15, -4.5, 1.75), 45, dof=8, f=3.5)
def s5():
    hall(); lights(1, 1.15); t('remy', (-.55, -5.7, 0), .30, {'armL': (-.95, .35, .2), 'armR': (-.95, -.35, -.2), 'head': (-.05, .1, 0), 'hat': ((.10, 0, .20), (.03, -.05, .04), (1.18, 1.1, 1.18)), **GLAD, **J(1.4)}, (), T_); stack((-.22, -6.75, .58), 1, .92); prop('cheese', (-.22, -6.75, .87), .94); t('valdo', (1.75, -5.0, 0), -.35, {'armL': (-1.9, .5, .35), 'armR': (-.4, 0, .5), 'head': (-.22, .15, .06), 'lid': (0, 0, 0), 'browL': (0, 0, .45), 'browR': (0, 0, -.45), **J(1.9)}, ('hat',), s=1.78); t('odile', (-3.0, -4.6, 0), .5, {'armL': (-1.3, .5, .3), 'armR': (-1.3, -.5, -.3), 'head': (-.2, 0, .1), 'jaw': (.5, 0, 0)}, (), '#e2b34a')
    for i, (k, x) in enumerate((('g_lamb', -4.9), ('g_bear', 4.5), ('g_koala', 6.1), ('g_cat', -6.4))): t(k, (x, -2.9+.3*(i % 2), 0), -.12*x/3, {'armL': (0, 0, -2.5), 'armR': (0, 0, 2.6), 'head': (-.2, 0, 0), **J(1.4)}, (), ('#c23a34', T_)[i % 2], hairs=.5)
    r = random.Random(5); cs = [M('cf%d' % i, c, None, .6) for i, c in enumerate([(.85, .18, .05), (.9, .8, .55), (.08, .45, .40), (.9, .55, .08)])]
    for i in range(240): box((r.uniform(-6, 6), r.uniform(-9.5, -2), r.uniform(.4, 5.2)), (.075, .004, .05), cs[i % 4], (r.random()*6, r.random()*6, r.random()*6), 0)
    look((.1, -13.4, 1.75), (.15, -4.5, 1.70), 43, dof=8, f=3.5)
def cover():
    yard(); lights(1, 20); t('remy', (1.35, -7.0, 0), -.12, {**HOLD, 'head': (-.30, -.05, 0), 'tail': (0, -.3, 0), **GLAD, **J(1.5)}, ('hat',), T_); stack((1.35, -7.0, 2.12), 3, 1, .012); souf('cheese', (1.45, -7.0, 4.15), 1.0, (0, .1, 0), light=90); t('valdo', (-1.6, -.2, 7.85), .15, {'armL': (0, 0, -2.4), 'armR': (0, 0, 2.5), 'head': (.40, .1, 0), **MAD, **J(1.5)}, s=2.0); souf('rasp', (-2.6, -3.6, 5.7), 1.0, (.2, .3, 0), (.1, .2)); souf('choc', (3.7, -4.4, 5.6), 1.0, (-.2, -.3, 0), (-.1, .2)); souf('mint', (-.6, -2.0, 7.0), 1.0, (.3, .1, 0)); souf('cheese', (4.6, -1.5, 8.2), 1.0, (.1, .2, 0)); souf('gold', (-3.8, -5.4, 3.3), .95, (.1, -.3, 0)); look((1.0, -14.2, 1.0), (.35, -3, 4.2), 31, dof=7.5, f=5)
def icon():
    sky((.3, .35, .42), (.4, .42, .45), (.5, .46, .40), None, cloud=0, strength=.5); w = M('icw', (.105, .048, .024), (.06, .026, .014), .7, .1, 0, 2); box((0, 3, 1), (20, .2, 20), w, bev=0); box((0, 0, -.1), (20, 20, .2), w, bev=0); stack((0, 0, 0), 3, 1.15, .012); prop('cheese', (.05, 0, 1.70), 1.18, (0, 0, .4)); flame((.05, .02, 1.95), .86, (0, .06), 2, 260); area((-3, -5, 5), (0, 0, 1), (2.5, 2.5), (1, .86, .70), 520); area((4, -3, 3), (0, 0, 1), (2, 2), (1, .45, .2), 260); area((0, 1.8, 4), (0, 2.9, 1.5), (3, 1), (1, .35, .12), 90); look((0, -9, 1.75), (0, 0, 1.52), 62, 1024, 1024)
if __name__ == '__main__':
    n, pct, spp = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); s = reset(); globals()[n](); s.render.resolution_percentage = pct; s.cycles.max_bounces = 7; s.cycles.transparent_max_bounces = 24; t0 = time.time(); render(f'/home/claude/st/out/pic_{n}_{pct}', spp, False); print(n, time.time()-t0, flush=True)
    from exr import load, show; a = load(f'/home/claude/st/out/pic_{n}_{pct}.exr'); ex = dict(s0=1.0, s1=1.0, s2=.8, s3=1.3, s4=1.6, s5=4.0, cover=1.0, icon=1.1)[n]; print(np.percentile(a, [50, 95])); show(a, f'/home/claude/st/out/pic_{n}.jpg', ex)
