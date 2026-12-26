# Mothglass art kit: helpers for modelling, materials and rendering in Blender.
# Produced by Jack Orville Rose Jr
import bpy, bmesh, math, random, sys, os
import numpy as np
from mathutils import Vector, Matrix, Euler, noise
from math import pi, sin, cos, tan, radians
R = random.Random(7)

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    c = s.cycles
    c.device = 'CPU'
    c.use_adaptive_sampling = True
    c.max_bounces = 6; c.diffuse_bounces = 3; c.glossy_bounces = 3
    c.transmission_bounces = 5; c.volume_bounces = 0; c.transparent_max_bounces = 8
    c.sample_clamp_indirect = 4; c.sample_clamp_direct = 0
    c.caustics_reflective = False; c.caustics_refractive = False
    c.use_denoising = True
    c.denoiser = 'OPENIMAGEDENOISE'
    c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
    s.view_settings.view_transform = 'Raw'
    s.world = bpy.data.worlds.new('W')
    return s

def link(o):
    bpy.context.scene.collection.objects.link(o); return o

def mesh_obj(name, verts, faces, mat=None, smooth=False, uvs=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(v) for v in verts], [], [tuple(f) for f in faces])
    me.update()
    if smooth: me.polygons.foreach_set('use_smooth', [True]*len(me.polygons))
    o = link(bpy.data.objects.new(name, me))
    if mat: me.materials.append(mat)
    return o

def grid_mesh(name, P, mat=None, smooth=True, wrap_u=False):
    """P: (n,m,3) array of points"""
    n, m, _ = P.shape
    idx = np.arange(n*m).reshape(n, m)
    if wrap_u: idx = np.vstack([idx, idx[:1]])
    a = idx[:-1, :-1].ravel(); b = idx[1:, :-1].ravel(); c = idx[1:, 1:].ravel(); d = idx[:-1, 1:].ravel()
    F = np.stack([a, b, c, d], 1)
    me = bpy.data.meshes.new(name)
    V = P.reshape(-1, 3)
    me.vertices.add(len(V)); me.vertices.foreach_set('co', V.astype(np.float32).ravel())
    me.loops.add(F.size); me.loops.foreach_set('vertex_index', F.astype(np.int32).ravel())
    me.polygons.add(len(F)); me.polygons.foreach_set('loop_start', np.arange(0, F.size, 4, dtype=np.int32))
    me.update(calc_edges=True); me.validate()
    if smooth: me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), dtype=bool))
    if mat: me.materials.append(mat)
    return link(bpy.data.objects.new(name, me))

# ---- fast numpy value noise -------------------------------------------------
def _hash(ix, iy, seed):
    h = (ix.astype(np.int64)*374761393 + iy.astype(np.int64)*668265263 + seed*1442695041) & 0xffffffff
    h = ((h ^ (h >> 13))*1274126177) & 0xffffffff
    return ((h ^ (h >> 16)) & 0xffffff)/0xffffff
def vnoise(x, y, seed=0):
    ix = np.floor(x); iy = np.floor(y); fx = x-ix; fy = y-iy
    ux = fx*fx*fx*(fx*(fx*6-15)+10); uy = fy*fy*fy*(fy*(fy*6-15)+10)
    a = _hash(ix, iy, seed); b = _hash(ix+1, iy, seed); c = _hash(ix, iy+1, seed); d = _hash(ix+1, iy+1, seed)
    return (a*(1-ux)+b*ux)*(1-uy)+(c*(1-ux)+d*ux)*uy
def fbm(x, y, oct=6, seed=0, gain=.5, lac=2.03, ridged=False):
    s = 0; a = 1; t = 0
    for i in range(oct):
        n = vnoise(x, y, seed+i*17)
        if ridged: n = 1-abs(2*n-1); n = n*n
        s = s+a*n; t += a; a *= gain; x = x*lac+13.7; y = y*lac+7.1
    return s/t

# ---- node helpers -----------------------------------------------------------
class NT:
    def __init__(s, tree): s.t = tree; s.n = tree.nodes; s.l = tree.links
    def node(s, typ, **kw):
        n = s.n.new(typ)
        ins = kw.pop('ins', {})
        for k, v in kw.items(): setattr(n, k, v)
        for k, v in ins.items(): s.set(n, k, v)
        return n
    def set(s, n, k, v):
        i = n.inputs[k]
        if hasattr(v, 'is_output') or isinstance(v, bpy.types.NodeSocket): s.l.new(v, i)
        else: i.default_value = v
    def math(s, op, a, b=0.0, c=None, clamp=False):
        n = s.n.new('ShaderNodeMath'); n.operation = op; n.use_clamp = clamp
        s.set(n, 0, a); s.set(n, 1, b)
        if c is not None: s.set(n, 2, c)
        return n.outputs[0]
    def noise(s, vec, scale, detail=6, rough=.55, dist=0, out=0, dims='3D'):
        n = s.n.new('ShaderNodeTexNoise'); n.noise_dimensions = dims
        s.l.new(vec, n.inputs['Vector']); n.inputs['Scale'].default_value = scale
        n.inputs['Detail'].default_value = detail; n.inputs['Roughness'].default_value = rough
        n.inputs['Distortion'].default_value = dist
        return n.outputs[out]
    def voro(s, vec, scale, feature='F1', out='Distance', rnd=1):
        n = s.n.new('ShaderNodeTexVoronoi'); n.feature = feature
        s.l.new(vec, n.inputs['Vector']); n.inputs['Scale'].default_value = scale
        n.inputs['Randomness'].default_value = rnd
        return n.outputs[out]
    def ramp(s, f, stops, interp='LINEAR'):
        n = s.n.new('ShaderNodeValToRGB'); e = n.color_ramp.elements; n.color_ramp.interpolation = interp
        while len(e) > 1: e.remove(e[-1])
        for i, (p, c) in enumerate(stops):
            c = c if hasattr(c, '__len__') else (c, c, c)
            el = e[0] if i == 0 else e.new(p)
            el.position = p; el.color = (*c[:3], 1)
        s.l.new(f, n.inputs[0]); return n.outputs[0]
    def mix(s, f, a, b, mode='MIX'):
        n = s.n.new('ShaderNodeMix'); n.data_type = 'RGBA'; n.blend_type = mode
        s.set(n, 0, f)
        for k, v in ((6, a), (7, b)):
            if isinstance(v, bpy.types.NodeSocket): s.l.new(v, n.inputs[k])
            else: n.inputs[k].default_value = (*v[:3], 1)
        return n.outputs[2]
    def bump(s, h, strength=.3, dist=.05, normal=None):
        n = s.n.new('ShaderNodeBump'); s.l.new(h, n.inputs['Height'])
        n.inputs['Strength'].default_value = strength; n.inputs['Distance'].default_value = dist
        if normal is not None: s.l.new(normal, n.inputs['Normal'])
        return n.outputs[0]
    def mapping(s, vec, scale=(1, 1, 1), rot=(0, 0, 0), loc=(0, 0, 0)):
        n = s.n.new('ShaderNodeMapping'); s.l.new(vec, n.inputs['Vector'])
        n.inputs['Scale'].default_value = scale; n.inputs['Rotation'].default_value = rot; n.inputs['Location'].default_value = loc
        return n.outputs[0]
    def objco(s): return s.n.new('ShaderNodeTexCoord').outputs['Object']
    def pos(s): return s.n.new('ShaderNodeNewGeometry').outputs['Position']

def new_mat(name):
    m = bpy.data.materials.new(name)
    try: m.use_nodes = True
    except Exception: pass
    t = NT(m.node_tree)
    for n in list(t.n): t.n.remove(n)
    out = t.n.new('ShaderNodeOutputMaterial')
    p = t.n.new('ShaderNodeBsdfPrincipled')
    t.l.new(p.outputs[0], out.inputs[0])
    return m, t, p, out

def snowify(t, col, rough, nrm, amount=.55, soft=.18, scale=1.6, snow=(.80, .87, .96), co=None):
    """lay snow on every surface that points up"""
    g = t.n.new('ShaderNodeNewGeometry')
    sep = t.n.new('ShaderNodeSeparateXYZ'); t.l.new(g.outputs['Normal'], sep.inputs[0])
    n = t.noise(g.outputs['Position'], scale, 7, .62)
    k = t.math('ADD', sep.outputs['Z'], t.math('MULTIPLY', t.math('SUBTRACT', n, .5), 1.1))
    f = t.n.new('ShaderNodeMapRange'); t.l.new(k, f.inputs[0])
    f.inputs[1].default_value = amount-soft; f.inputs[2].default_value = amount+soft
    f.interpolation_type = 'SMOOTHSTEP'
    f = f.outputs[0]
    c = t.mix(f, col, snow)
    r = t.n.new('ShaderNodeMix'); r.data_type = 'FLOAT'; t.l.new(f, r.inputs[0]); t.set(r, 2, rough); r.inputs[3].default_value = .72
    sn = t.bump(t.noise(g.outputs['Position'], 14, 8, .7), .35, .03)
    if nrm is not None:
        vm = t.n.new('ShaderNodeMix'); vm.data_type = 'VECTOR'
        t.l.new(f, vm.inputs[0]); t.l.new(nrm, vm.inputs[4]); t.l.new(sn, vm.inputs[5]); nn = vm.outputs[1]
    else: nn = sn
    return c, r.outputs[0], nn, f

def M(name, a=(.3, .3, .3), b=None, rough=.6, rvar=.2, metal=0, scale=4, bump=.3, bdist=.03, snow=None, stretch=(1, 1, 1),
      bscale=None, kind='noise', sss=0, sssc=(.3, .6, 1), trans=0, emit=None, coat=0, spots=None, use_pos=False, snowcol=(.80, .87, .96)):
    """general purpose weathered material"""
    if name in bpy.data.materials: return bpy.data.materials[name]
    m, t, p, out = new_mat(name)
    co = t.pos() if use_pos else t.objco()
    # break up repeats between linked copies
    oi = t.n.new('ShaderNodeObjectInfo')
    add = t.n.new('ShaderNodeVectorMath'); add.operation = 'ADD'
    sc = t.n.new('ShaderNodeVectorMath'); sc.operation = 'SCALE'; cm = t.n.new('ShaderNodeCombineXYZ')
    for i in range(3): t.l.new(oi.outputs['Random'], cm.inputs[i])
    t.l.new(cm.outputs[0], sc.inputs[0]); sc.inputs['Scale'].default_value = 0 if use_pos else 37
    t.l.new(co, add.inputs[0]); t.l.new(sc.outputs[0], add.inputs[1])
    v = t.mapping(add.outputs[0], stretch)
    b = b or tuple(x*.45 for x in a)
    n1 = t.noise(v, scale, 8, .65, .4)
    n2 = t.noise(v, scale*5.3, 6, .7)
    f = t.ramp(n1, [(.32, 0), (.68, 1)])
    col = t.mix(f, b, a)
    col = t.mix(t.ramp(n2, [(.45, 0), (.7, .55)]), col, tuple(x*.55 for x in a))
    if spots:
        k = t.ramp(t.noise(v, spots[1], 8, .72, .8), [(spots[2], 0), (spots[2]+.1, 1)]); col = t.mix(k, col, spots[0])
    rr = t.math('ADD', rough-rvar/2, t.math('MULTIPLY', n2, rvar))
    h = t.math('ADD', t.math('MULTIPLY', n1, .6), t.math('MULTIPLY', t.noise(v, (bscale or scale*3), 9, .7), .6))
    if kind == 'crag': h = t.math('ADD', h, t.math('MULTIPLY', t.voro(v, scale*1.7, 'DISTANCE_TO_EDGE'), .8))
    nr = t.bump(h, bump, bdist)
    if snow is not None: col, rr, nr, _ = snowify(t, col, rr, nr, amount=snow, snow=snowcol)
    t.l.new(col, p.inputs['Base Color']); t.l.new(rr, p.inputs['Roughness']); t.l.new(nr, p.inputs['Normal'])
    p.inputs['Metallic'].default_value = metal
    p.inputs['Coat Weight'].default_value = coat
    if sss:
        p.inputs['Subsurface Weight'].default_value = sss; p.inputs['Subsurface Radius'].default_value = sssc; p.inputs['Subsurface Scale'].default_value = .4
    if trans: p.inputs['Transmission Weight'].default_value = trans
    if emit: p.inputs['Emission Color'].default_value = (*emit[:3], 1); p.inputs['Emission Strength'].default_value = emit[3]
    return m

def Emit(name, col, s):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m, t, p, out = new_mat(name)
    p.inputs['Base Color'].default_value = (0, 0, 0, 1)
    p.inputs['Emission Color'].default_value = (*col, 1); p.inputs['Emission Strength'].default_value = s
    return m

def IceMat(name='ice', deep=(.05, .28, .42), lite=(.55, .80, .92), rough=.18, scale=.6, snow=None, sss=.5, glow=0):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m, t, p, out = new_mat(name)
    co = t.pos()
    n = t.noise(co, scale, 9, .62, 1.2)
    cr = t.voro(t.mapping(co, (1, 1, .55)), scale*1.6, 'DISTANCE_TO_EDGE')
    cr2 = t.voro(co, scale*7, 'DISTANCE_TO_EDGE')
    col = t.mix(t.ramp(n, [(.3, 0), (.72, 1)]), deep, lite)
    cm_ = t.ramp(t.noise(co, scale*1.1, 3), [(.5, 0), (.64, 1)])
    col = t.mix(t.math('MULTIPLY', t.ramp(cr, [(0, .55), (.022, 0)]), cm_), col, (.80, .92, 1))
    col = t.mix(t.ramp(cr2, [(0, .10), (.03, 0)]), col, (.8, .92, 1))
    strata = t.noise(t.mapping(co, (.3, .3, 3.2), (.12, .2, 0)), 1.3, 6, .6)
    col = t.mix(t.ramp(strata, [(.5, 0), (.62, .5)]), col, tuple(x*.55 for x in deep))
    h = t.math('ADD', t.math('MULTIPLY', n, .9), t.math('MULTIPLY', t.noise(co, scale*9, 8, .65), .35))
    h = t.math('SUBTRACT', h, t.math('MULTIPLY', t.ramp(cr, [(0, 1), (.05, 0)]), .25))
    nr = t.bump(h, .55, .25)
    rr = t.math('ADD', rough, t.math('MULTIPLY', t.noise(co, 3, 5, .7), .3))
    if snow is not None: col, rr, nr, _ = snowify(t, col, rr, nr, amount=snow)
    t.l.new(col, p.inputs['Base Color']); t.l.new(rr, p.inputs['Roughness']); t.l.new(nr, p.inputs['Normal'])
    p.inputs['Subsurface Weight'].default_value = sss; p.inputs['Subsurface Radius'].default_value = (.35, .8, 1.0); p.inputs['Subsurface Scale'].default_value = .8
    p.inputs['IOR'].default_value = 1.31
    if glow:
        t.l.new(col, p.inputs['Emission Color']); p.inputs['Emission Strength'].default_value = glow
    return m

def WaterMat(name='water', col=(.004, .010, .016), rough=.06, scale=1.2, bump=.25, dist=.2, stretch=(1, 2.2, 1)):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m, t, p, out = new_mat(name)
    v = t.mapping(t.pos(), stretch)
    h = t.math('ADD', t.noise(v, scale, 8, .6, .6), t.math('MULTIPLY', t.noise(v, scale*6, 6, .6), .25))
    p.inputs['Base Color'].default_value = (*col, 1); p.inputs['Roughness'].default_value = rough; p.inputs['IOR'].default_value = 1.33
    t.l.new(t.bump(h, bump, dist), p.inputs['Normal'])
    return m

def BrickMat(name, a, b, mortar, sw=.9, sh=.38, bump=.6, snow=.55, axis='XZ', scale=1.0, stain=(.05, .05, .05), rough=.75):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m, t, p, out = new_mat(name)
    pos = t.objco()
    sep = t.n.new('ShaderNodeSeparateXYZ'); t.l.new(pos, sep.inputs[0])
    cm = t.n.new('ShaderNodeCombineXYZ')
    if axis == 'XZ': t.l.new(sep.outputs[0], cm.inputs[0])
    elif axis == 'YZ': t.l.new(sep.outputs[1], cm.inputs[0])
    else: t.l.new(t.math('ADD', sep.outputs[0], sep.outputs[1]), cm.inputs[0])
    t.l.new(sep.outputs[2], cm.inputs[1])
    wob = t.noise(pos, 2.2, 5, .6, 0, 1)
    va = t.n.new('ShaderNodeVectorMath'); va.operation = 'MULTIPLY_ADD'
    t.l.new(wob, va.inputs[0]); va.inputs[1].default_value = (.07, .07, .07); t.l.new(cm.outputs[0], va.inputs[2])
    br = t.n.new('ShaderNodeTexBrick'); t.l.new(va.outputs[0], br.inputs['Vector'])
    br.inputs['Scale'].default_value = scale; br.inputs['Brick Width'].default_value = sw; br.inputs['Row Height'].default_value = sh
    br.inputs['Mortar Size'].default_value = .022; br.inputs['Mortar Smooth'].default_value = .35
    br.inputs['Color1'].default_value = (*a, 1); br.inputs['Color2'].default_value = (*b, 1); br.inputs['Mortar'].default_value = (*mortar, 1)
    n = t.noise(pos, 3.1, 9, .7); n2 = t.noise(pos, 17, 7, .7)
    col = t.mix(t.ramp(n, [(.35, .75), (.62, 0)]), br.outputs['Color'], stain)
    col = t.mix(t.ramp(n2, [(.4, 0), (.75, .5)]), col, tuple(x*1.25 for x in a))
    h = t.math('ADD', t.math('MULTIPLY', t.math('SUBTRACT', 1, br.outputs['Fac']), .7), t.math('ADD', t.math('MULTIPLY', n, .35), t.math('MULTIPLY', n2, .25)))
    nr = t.bump(h, bump, .06); rr = t.math('ADD', rough-.2, t.math('MULTIPLY', n2, .35))
    if snow is not None: col, rr, nr, _ = snowify(t, col, rr, nr, amount=snow)
    t.l.new(col, p.inputs['Base Color']); t.l.new(rr, p.inputs['Roughness']); t.l.new(nr, p.inputs['Normal'])
    return m

# ---- modelling --------------------------------------------------------------
def bevel(o, w=.02, seg=2):
    m = o.modifiers.new('b', 'BEVEL'); m.width = w; m.segments = seg; m.limit_method = 'ANGLE'; m.angle_limit = radians(40)
    try: m.harden_normals = False
    except Exception: pass
    return o
def box(c, s, mat, rot=(0, 0, 0), bev=.02, name='box'):
    x, y, z = [k/2 for k in s]
    V = [(-x, -y, -z), (x, -y, -z), (x, y, -z), (-x, y, -z), (-x, -y, z), (x, -y, z), (x, y, z), (-x, y, z)]
    F = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    o = mesh_obj(name, V, F, mat); o.location = c; o.rotation_euler = rot
    if bev: bevel(o, bev)
    return o
def lathe(prof, mat, c=(0, 0, 0), seg=48, rot=(0, 0, 0), name='lathe', smooth=True, arc=2*pi, scale=1):
    n = len(prof); full = abs(arc-2*pi) < 1e-6
    k = seg if full else seg+1
    P = np.zeros((k, n, 3))
    for i in range(k):
        a = arc*i/seg
        for j, (r, z) in enumerate(prof): P[i, j] = (r*cos(a), r*sin(a), z)
    o = grid_mesh(name, P*scale, mat, smooth, wrap_u=full)
    o.location = c; o.rotation_euler = rot
    if smooth:
        m = o.modifiers.new('e', 'EDGE_SPLIT'); m.split_angle = radians(38)
    return o
def tube(pts, r, mat, seg=10, name='tube', closed=False, taper=None):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = max(1, seg//4); cu.use_fill_caps = True
    sp = cu.splines.new('POLY'); sp.points.add(len(pts)-1)
    for i, q in enumerate(pts):
        sp.points[i].co = (*q, 1)
        if taper: sp.points[i].radius = taper(i/(len(pts)-1))
    sp.use_cyclic_u = closed; sp.use_smooth = True
    cu.materials.append(mat)
    return link(bpy.data.objects.new(name, cu))
def beam(a, b, w, mat, bev=.01, h=None):
    a = Vector(a); b = Vector(b); d = b-a
    o = box((a+b)/2, (w, h or w, d.length), mat, bev=bev); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = d.to_track_quat('Z', 'Y'); return o
def copy(o, loc=None, rot=None, scale=None):
    c = o.copy(); link(c)
    if loc is not None: c.location = loc
    if rot is not None: c.rotation_mode = 'XYZ'; c.rotation_euler = rot
    if scale is not None: c.scale = scale if hasattr(scale, '__len__') else (scale,)*3
    return c
def rock(c, s, mat, seed=0, sub=5, amp=.35, freq=1.1, flat=False):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1)
    off = Vector((seed*3.1, seed*1.7, seed*5.3))
    for v in bm.verts:
        q = v.co*freq+off
        d = noise.ridged_multi_fractal(q, .9, 2.1, 6, 1.0, 2.0)*.22+noise.fractal(q*1.7, 1, 2, 5)*.5
        v.co *= 1+amp*d
    me = bpy.data.meshes.new('rock'); bm.to_mesh(me); bm.free()
    me.polygons.foreach_set('use_smooth', [not flat]*len(me.polygons))
    o = link(bpy.data.objects.new('rock', me)); o.location = c; o.scale = s if hasattr(s, '__len__') else (s,)*3; me.materials.append(mat); return o

def terrain(x0, x1, y0, y1, nx, ny, fn, mat, name='terrain'):
    X, Y = np.meshgrid(np.linspace(x0, x1, nx), np.linspace(y0, y1, ny), indexing='ij')
    Z = fn(X, Y); return grid_mesh(name, np.stack([X, Y, Z], 2), mat, True)

def floes(x0, x1, y0, y1, n, mat, seed=1, gap=.12, h=.25, hole=None, z=0, tilt=.03, jitter=1.0, growth=0):
    """broken sea ice from a Voronoi pattern"""
    from scipy.spatial import Voronoi
    r = np.random.RandomState(seed)
    v = r.rand(n, 1)[:, 0]
    if growth: v = v**(1+growth)
    P = np.stack([x0+(x1-x0)*r.rand(n), y0+(y1-y0)*v], 1)
    # one relax pass for believable sizes
    vo = Voronoi(P); verts = []; faces = []
    for i, reg in enumerate(vo.point_region):
        rg = vo.regions[reg]
        if -1 in rg or len(rg) < 4: continue
        poly = vo.vertices[rg]; c = poly.mean(0)
        if not (x0 < c[0] < x1 and y0 < c[1] < y1): continue
        if hole is not None and hole(c[0], c[1]): continue
        size = np.sqrt(((poly-c)**2).sum(1).mean())
        if size > (x1-x0)*.25: continue
        g = gap*(.4+r.rand()*1.3)
        poly = c+(poly-c)*max(.2, 1-g/max(size, .01))
        # subdivide and roughen edge
        Q = []
        m = len(poly)
        for a in range(m):
            p, q = poly[a], poly[(a+1) % m]; L = np.hypot(*(q-p)); k = max(1, int(L/max(.12, size*.16)))
            for t in range(k):
                w = p+(q-p)*t/k; w = w+r.randn(2)*size*.018*jitter; Q.append(w)
        Q = np.array(Q); hh = h*(.35+1.1*r.rand()**1.6); tx, ty = r.randn(2)*tilt; b = len(verts); m = len(Q)
        for (w, k, zz) in ((.985, 0, -.3), (1, 1, 0), (1, 1, hh*.8), (.965, 1, hh)):
            for q in Q:
                q2 = c+(q-c)*w; verts.append((q2[0], q2[1], z+zz+(q2[0]-c[0])*tx+(q2[1]-c[1])*ty+(r.randn()*.012 if zz > 0 else 0)))
        for ring in range(3):
            for a in range(m):
                e = (a+1) % m; faces.append((b+ring*m+a, b+ring*m+e, b+(ring+1)*m+e, b+(ring+1)*m+a))
        ctr = len(verts); verts.append((c[0], c[1], z+hh*1.04))
        for a in range(m): faces.append((b+3*m+a, b+3*m+(a+1) % m, ctr))
    return mesh_obj('floes', verts, faces, mat)

def icicles(pts, mat, lmin=.3, lmax=1.6, r=.06, seed=0):
    rr = random.Random(seed); prof = [(0, 0), (1, 0), (.86, -.1), (.62, -.3), (.42, -.52), (.22, -.76), (.08, -.95), (0, -1)]
    base = lathe(prof, mat, seg=9, name='icicle'); base.hide_render = True; base.modifiers.clear()
    for p in pts:
        L = lmin+(lmax-lmin)*rr.random()**2.2; w = r*(.5+L*.8)*(.7+.6*rr.random())
        c = copy(base, p, (rr.uniform(-.04, .04), rr.uniform(-.04, .04), rr.random()*6), (w, w, L)); c.hide_render = False

# ---- camera, sky, light -----------------------------------------------------
CAM_D, CAM_Z, VIEW_H, HORIZON = 20.0, 4.6, 14.4, .62
def camera(w=4096, h=2160, pct=100, z=CAM_Z, horizon=HORIZON, y=-CAM_D, view=VIEW_H):
    s = bpy.context.scene
    cd = bpy.data.cameras.new('cam'); cam = link(bpy.data.objects.new('cam', cd)); s.camera = cam
    cam.location = (0, y, z); cam.rotation_euler = (pi/2, 0, 0)
    cd.sensor_fit = 'VERTICAL'; cd.sensor_height = 24; cd.sensor_width = 24*w/h; cd.lens = 24*CAM_D/view
    cd.shift_y = (horizon-.5); cd.clip_end = 6000; cd.clip_start = .1
    s.render.resolution_x = w; s.render.resolution_y = h; s.render.resolution_percentage = pct
    return cam
def sun(rot, col, strength, angle=.6):
    l = bpy.data.lights.new('sun', 'SUN'); l.color = col; l.energy = strength; l.angle = radians(angle)
    o = link(bpy.data.objects.new('sun', l)); o.rotation_euler = rot; return o
def sun_from(d, col, strength, angle=.6):
    o = sun((0, 0, 0), col, strength, angle); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = Vector(d).to_track_quat('Z', 'Y'); return o
def lamp(c, col, power, r=.1):
    l = bpy.data.lights.new('pt', 'POINT'); l.color = col; l.energy = power; l.shadow_soft_size = r
    o = link(bpy.data.objects.new('pt', l)); o.location = c; return o
def area(c, target, size, col, power):
    l = bpy.data.lights.new('ar', 'AREA'); l.color = col; l.energy = power; l.shape = 'RECTANGLE'; l.size = size[0]; l.size_y = size[1]
    o = link(bpy.data.objects.new('ar', l)); o.location = c; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (Vector(c)-Vector(target)).to_track_quat('Z', 'Y'); return o

def sky(zenith, mid, hor, sun_dir=None, glow=(1, .6, .3), glow_s=2, glow_w=18, cloud=.5, cloud_lit=(1, .8, .7), cloud_dark=(.2, .25, .35), cscale=1.2,
        strength=1, stars=0, cover=.5, disc=0, stretch=(1, 1, 1), seed=0, cdet=9):
    s = bpy.context.scene
    w = s.world
    try: w.use_nodes = True
    except Exception: pass
    t = NT(w.node_tree)
    for n in list(t.n): t.n.remove(n)
    out = t.n.new('ShaderNodeOutputWorld'); bg = t.n.new('ShaderNodeBackground'); t.l.new(bg.outputs[0], out.inputs[0])
    d = t.n.new('ShaderNodeTexCoord').outputs['Generated']
    nv = t.n.new('ShaderNodeVectorMath'); nv.operation = 'NORMALIZE'; t.l.new(d, nv.inputs[0]); d = nv.outputs[0]
    sep = t.n.new('ShaderNodeSeparateXYZ'); t.l.new(d, sep.inputs[0]); z = sep.outputs[2]
    col = t.ramp(z, [(0, hor), (.06, tuple(.65*a+.35*b for a, b in zip(hor, mid))), (.2, mid), (.62, zenith)])
    if sun_dir is not None:
        sd = Vector(sun_dir).normalized()
        dp = t.n.new('ShaderNodeVectorMath'); dp.operation = 'DOT_PRODUCT'; t.l.new(d, dp.inputs[0]); dp.inputs[1].default_value = sd
        dv = t.math('MAXIMUM', dp.outputs['Value'], 0)
        g = t.math('ADD', t.math('MULTIPLY', t.math('POWER', dv, glow_w), .35), t.math('MULTIPLY', t.math('POWER', dv, glow_w*14), 1.0))
        g = t.math('MULTIPLY', g, glow_s)
        col = t.mix(1, col, t.mix(1, t_rgb(t, g), glow, 'MULTIPLY'), 'ADD')
    if stars:
        st = t.voro(t.mapping(d, (1, 1, 1)), 160, 'F1'); st = t.ramp(st, [(0, 1), (.045, 0)])
        st = t.math('MULTIPLY', st, t.math('MULTIPLY', t.ramp(t.noise(d, 60, 2), [(.55, 0), (.7, 1)]), stars))
        col = t.mix(1, col, t_rgb(t, st), 'ADD')
    if cloud:
        # project the direction on a flat cloud deck
        zz = t.math('ADD', t.math('ABSOLUTE', z), .12)
        cx = t.math('DIVIDE', sep.outputs[0], zz); cy = t.math('DIVIDE', sep.outputs[1], zz)
        cm = t.n.new('ShaderNodeCombineXYZ'); t.l.new(cx, cm.inputs[0]); t.l.new(cy, cm.inputs[1]); cm.inputs[2].default_value = seed*3.7
        v = t.mapping(cm.outputs[0], stretch)
        n = t.noise(v, cscale, cdet, .58, .35)
        dens = t.ramp(n, [(1-cover-.12, 0), (1-cover+.16, 1)])
        n2 = t.noise(t.mapping(v, (1, 1, 1), (0, 0, 0), (.12, -.10, .05)), cscale, cdet, .58, .35)
        lit = t.math('ADD', t.math('MULTIPLY', t.math('SUBTRACT', n, n2), 5), .42, clamp=True)
        ccol = t.mix(lit, cloud_dark, cloud_lit)
        fade = t.ramp(z, [(0, .0), (.03, .55), (.16, 1)])
        col = t.mix(t.math('MULTIPLY', t.math('MULTIPLY', dens, cloud), fade), col, ccol)
    t.l.new(col, bg.inputs[0]); bg.inputs[1].default_value = strength
    if disc and sun_dir is not None: pass
    return t
def t_rgb(t, f):
    c = t.n.new('ShaderNodeCombineColor')
    for i in range(3): t.l.new(f, c.inputs[i])
    return c.outputs[0]

def render(path, spp=32, passes=True, border=None):
    s = bpy.context.scene; vl = s.view_layers[0]
    vl.use_pass_z = passes; vl.use_pass_normal = passes
    s.cycles.samples = spp; s.cycles.adaptive_threshold = .02; s.cycles.adaptive_min_samples = min(spp, 12)
    s.render.use_persistent_data = False
    s.render.film_transparent = False
    im = s.render.image_settings
    try: im.media_type = 'MULTI_LAYER_IMAGE'
    except Exception: pass
    im.file_format = 'OPEN_EXR_MULTILAYER'; im.color_depth = '32'; im.exr_codec = 'ZIP'
    if border:
        s.render.use_border = True; s.render.use_crop_to_border = False
        s.render.border_min_x, s.render.border_max_x, s.render.border_min_y, s.render.border_max_y = border
    s.render.filepath = path
    bpy.ops.render.render(write_still=True)

def pano(path, c=(0, 0, 3), w=512, spp=48):
    s = bpy.context.scene
    cd = bpy.data.cameras.new('pano'); cam = link(bpy.data.objects.new('pano', cd)); cam.location = c; cam.rotation_euler = (pi/2, 0, 0)
    cd.type = 'PANO'
    try: cd.panorama_type = 'EQUIRECTANGULAR'
    except Exception: cd.cycles.panorama_type = 'EQUIRECTANGULAR'
    old = s.camera; s.camera = cam; rx, ry, pc = s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage
    s.render.resolution_x = w; s.render.resolution_y = w//2; s.render.resolution_percentage = 100
    render(path, spp, False)
    s.camera = old; s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = rx, ry, pc
