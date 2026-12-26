# Domes of Coral models: ten boats, ten big boats, the seven domes, guns and sea things.
# Material names p_RRGGBB are painted plate in that colour. Produced by Jack Orville Rose Jr
from lib import *
import plush, pathlib
S = reset(); MT = {}
def mt(n):
    if n not in MT: MT[n] = bpy.data.materials.new(n)
    return MT[n]
Bx = lambda c, s, m, rot=(0, 0, 0), b=.02: box(c, s, mt(m), rot, b)
Lt = lambda p, m, c=(0, 0, 0), seg=28, rot=(0, 0, 0), smooth=True, scale=1: lathe(p, mt(m), c, seg, rot, smooth=smooth, scale=scale)
Tb = lambda p, r, m, seg=7, closed=False, taper=None: tube(p, r, mt(m), seg, closed=closed, taper=taper)
Bm = lambda a, b, w, m, bev=.006, h=None: beam(a, b, w, mt(m), bev, h)
def ring(c, R, r, m, ax='z', n=28, seg=6, sq=1):
    f = dict(z=lambda a: (c[0]+R*cos(a), c[1]+R*sin(a)*sq, c[2]), y=lambda a: (c[0]+R*cos(a), c[1], c[2]+R*sin(a)*sq), x=lambda a: (c[0], c[1]+R*cos(a), c[2]+R*sin(a)*sq))[ax]; return Tb([f(2*pi*i/n) for i in range(n)], r, m, seg, True)
GROUPS = []
def group(name, fn, uv=1.0):
    before = set(bpy.data.objects); fn(); obs = [o for o in bpy.data.objects if o not in before]; bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); bm = bmesh.new(); mats = []; col = bm.verts.layers.float_color.new('Col'); uvl = bm.loops.layers.uv.new('UVMap')
    for o in obs:
        if o.type not in ('MESH', 'CURVE') or o.hide_render: continue
        me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); nb = len(bm.verts); nf = len(bm.faces); me.transform(o.matrix_world); hascol = 'Col' in me.color_attributes; bm.from_mesh(me); bm.verts.ensure_lookup_table(); bm.faces.ensure_lookup_table(); idx = []
        for m in me.materials or [mt('iron')]:
            if m not in mats: mats.append(m)
            idx.append(mats.index(m))
        for f in bm.faces[nf:]: f.material_index = idx[min(f.material_index, len(idx)-1)]
        if not hascol:
            for v in bm.verts[nb:]: v[col] = (1, 1, 1, 1)
    bmesh.ops.triangulate(bm, faces=bm.faces)
    for f in bm.faces:
        n = f.normal; a = max(range(3), key=lambda i: abs(n[i]))
        for l in f.loops: p = l.vert.co; l[uvl].uv = ((p.y, p.z) if a == 0 else (p.x, p.z) if a == 1 else (p.x, p.y)); l[uvl].uv *= uv
    # soft baked shade: darker in the folds
    bm.normal_update(); from mathutils.bvhtree import BVHTree; tree = BVHTree.FromBMesh(bm); rd = random.Random(1); dirs = [Vector((rd.gauss(0, 1), rd.gauss(0, 1), rd.gauss(0, 1))).normalized() for _ in range(18)]; big = max(max(abs(q) for q in v.co) for v in bm.verts); R = min(.9, big*.35)
    for v in bm.verts:
        n = v.normal; o_ = v.co+n*.012*max(1, big*.4); h = t = 0
        for d in dirs:
            d = d if d.dot(n) > 0 else -d; w = d.dot(n); t += w; hit = tree.ray_cast(o_, d, R)
            if hit[0] is not None: h += w*(1-hit[3]/R*.6)
        k = 1-.78*h/max(t, 1e-6); c = v[col]; v[col] = (c[0]*k, c[1]*k, c[2]*k, 1)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); [me.materials.append(m) for m in mats]; ca = me.color_attributes.get('Col'); me.color_attributes.active_color = ca; me.color_attributes.render_color_index = me.color_attributes.find('Col'); [bpy.data.objects.remove(o, do_unlink=True) for o in obs]; o = link(bpy.data.objects.new(name, me)); GROUPS.append(o); print(name, len(me.polygons), flush=True)
def col(o, c):
    c = tuple(((int(c[i:i+2], 16)/255)**2.2) for i in (1, 3, 5)) if isinstance(c, str) else c; me = o.data; a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.tile(np.array([*c, 1], np.float32), len(me.vertices))); return o
def soft(d, m): V, F, C = d; o = mesh_obj('s', V, F, mt(m), True); a = o.data.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate([C, np.ones((len(C), 1))], 1).astype(np.float32).ravel()); return o
# ---- boat parts -------------------------------------------------------------
def rivets(P, r=.018, m='brass'):
    for p, n in P: Lt([(0, 0), (r, 0), (r*.7, r*.6), (0, r*.8)], m, p, 6, tuple(Vector(n).to_track_quat('Z', 'Y').to_euler()))
def sect(L, B, H, bow=2.4, st=3.2, sheer=.10):
    def f(u, a):   # u -1 stern .. 1 bow
        k = (1-abs(u)**(bow if u > 0 else st))**.5; x = u*L/2; c, s = cos(a), sin(a); e = .72; y = np.sign(c)*abs(c)**e*B/2*k**.9; z = np.sign(s)*abs(s)**(e if s < 0 else .85)*H/2*(k**.55 if s < 0 else k**.75); return (x, y, z+sheer*u*u*H)
    return f
def hull(L, B, H, top, low='p_6A2A22', stripe='p_E9E0CE', bow=2.4, st=3.2, bands=3, ports=3, fr=1.0, sheer=.10):
    f = sect(L, B, H, bow, st, sheer); n, k = 34, 28; us = np.sin(np.linspace(-1, 1, n)*pi/2)*.999
    for a0, a1, m, off in ((-pi, 0, low, 0), (0, pi, top, 0)):
        P = np.array([[f(u, a) for a in np.linspace(a0, a1, k//2+1)] for u in us]); grid_mesh('h', P, mt(m), True)
    P = np.array([[np.array(f(u, a))*np.array([1.004, 1.03, 1]) for a in np.linspace(-.05, .17, 3)] for u in us]); grid_mesh('h', P, mt(stripe), True); P = np.array([[np.array(f(u, a))*np.array([1.004, 1.03, 1]) for a in np.linspace(pi-.17, pi+.05, 3)] for u in us]); grid_mesh('h', P, mt(stripe), True)
    R = []
    for i in range(bands):   # raised armour bands
        u = -.62+1.24*(i+.5)/bands; w = .055/ L*2
        P = np.array([[np.array(f(u+d, a))*np.array([1, 1.045, 1.05]) for a in np.linspace(0, 2*pi, 41)] for d in (-w, w)]); o = grid_mesh('b', P, mt('iron'), True); s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = .035*fr
        for a in np.linspace(.3, 2*pi-.3, 13): p = np.array(f(u, a))*np.array([1, 1.06, 1.07]); R.append((tuple(p), (0, p[1], p[2])))
    rivets(R, .022*fr)
    for s in (-1, 1):
        for i in range(ports):
            u = -.48+.96*(i+.5)/ports; a = .42 if s > 0 else pi-.42; p = np.array(f(u, a)); r = .085*fr; y = p[1]*1.02; Lt([(0, 0), (r*.9, 0), (r*.8, .02), (0, .026)], 'port', (p[0], y, p[2]), 18, (-pi/2*s, 0, 0)); ring((p[0], y+.012*s, p[2]), r, .020*fr, 'brass', 'y', 18, 6)
        Tb([tuple(np.array(f(u, 0.02 if s > 0 else pi-.02))*np.array([1.01, 1.07, 1])) for u in np.linspace(-.97, .97, 22)], .026*fr, 'iron')
    Tb([(f(u, -pi/2)[0], 0, f(u, -pi/2)[2]-.02) for u in np.linspace(-.9, .93, 16)], .035*fr, 'iron'); return f
def prop(x, z, r=.24):
    Lt([(0, 0), (.05, 0), (.06, .06), (.03, .16), (0, .18)], 'brass', (x, 0, z), 14, (0, -pi/2, 0)); ring((x-.06, 0, z), r*1.12, .022, 'iron', 'x')
    for k in range(4): a = k*pi/2+.4; o = Bx((x-.08, cos(a)*r*.55, z+sin(a)*r*.55), (.016, r*.95, r*.42), 'brass', (a, .5, 0), .006)
    for a in (.8, 2.3, 3.9, 5.5): Bm((x+.14, 0, z), (x-.06, cos(a)*r*1.1, z+sin(a)*r*1.1), .018, 'iron')
def cabin(x, z, w, d, h, m, roof='p_4A2F22', win=2):
    Bx((x, 0, z+h/2), (w, d, h), m, b=.05); Bx((x, 0, z+h+.02), (w*1.16, d*1.18, .05), roof, b=.02); Bx((x, 0, z+.03), (w*1.05, d*1.05, .05), 'iron', b=.01)
    for s in (-1, 1):
        for i in range(win): xx = x-w/2+w*(i+.5)/win; Bx((xx, s*d/2, z+h*.60), (w/win*.66, .03, h*.42), 'port', b=.012); [Bx((xx+q*w/win*.36, s*(d/2+.01), z+h*.6), (.025, .035, h*.5), 'brass', b=.006) for q in (-1, 1)]; Bx((xx, s*(d/2+.01), z+h*.83), (w/win*.78, .035, .025), 'brass', b=.006); Bx((xx, s*(d/2+.01), z+h*.37), (w/win*.78, .035, .025), 'brass', b=.006)
    Bx((x+w/2, 0, z+h*.6), (.03, d*.66, h*.42), 'port', b=.012)
def funnel(x, z, h=.5, r=.12, m='p_1E2A30', band='p_E4B23A'): Lt([(r*1.25, 0), (r*1.1, .06), (r, .1), (r*.94, h*.55), (r*.94, h*.6), (r, h*.6), (r*.98, h*.78), (r*.92, h*.78), (r*.9, h), (r*1.08, h), (r*1.08, h+.05), (r*.8, h+.05), (r*.75, h*.8), (0, h*.8)], m, (x, 0, z), 22); Lt([(r*1.02, h*.60), (r*1.0, h*.77)], band, (x, 0, z), 22)
def mast(x, z, h, m='p_C9A06A', lamp_='lampy', boom=None):
    Tb([(x, 0, z), (x, 0, z+h)], .030, m, 8, taper=lambda t: 1-.45*t); Lt([(0, 0), (.045, .01), (.05, .06), (.03, .10), (0, .11)], lamp_, (x, 0, z+h), 12)
    if boom: Tb([(x, 0, z+h*.25), (x+boom[0], 0, z+boom[1])], .024, m, 7, taper=lambda t: 1-.4*t); Tb([(x, 0, z+h*.96), (x+boom[0], 0, z+boom[1])], .007, 'rope', 5); Tb([(x+boom[0], 0, z+boom[1]), (x+boom[0], 0, z+boom[1]-.22)], .007, 'rope', 5); ring((x+boom[0], 0, z+boom[1]-.26), .035, .011, 'iron', 'y', 12, 5)
def rail(x0, x1, y, z, n=5, h=.13):
    for s in (-1, 1):
        Tb([(x0, s*y, z+h), (x1, s*y, z+h)], .010, 'brass', 5); [Tb([(x0+(x1-x0)*i/(n-1), s*y, z), (x0+(x1-x0)*i/(n-1), s*y, z+h)], .009, 'brass', 5) for i in range(n)]
def netting(x0, x1, z0, z1, sag=.12, nx=9, nz=8, m='rope', y=0, r=.010):
    P = lambda i, j: (x0+(x1-x0)*i/nx, y+.05*sin(i*1.3+j), z0+(z1-z0)*j/nz-sag*sin(pi*i/nx)*(1-j/nz*.6))
    for i in range(nx+1): Tb([P(i, j) for j in range(nz+1)], r, m, 4)
    for j in range(nz+1): Tb([P(i, j) for i in range(nx+1)], r*(2 if j in (0, nz) else 1), m, 4)
    for i in range(0, nx+1, 2): Lt([(0, -.05), (.04, -.03), (.045, 0), (.04, .03), (0, .05)], 'p_E4572E', P(i, nz), 10)
def tyre(c, r=.11, ax='y'): ring(c, r, r*.36, 'rubber', ax, 18, 8)
# ---- the ten boats ----------------------------------------------------------
def putter(): hull(1.75, .78, .62, 'p_E07A3A', bands=2, ports=2); prop(-.86, -.05, .20); cabin(-.12, .22, .50, .46, .34, 'p_EFE3CB'); funnel(-.50, .22, .36, .085); mast(.38, .24, .55, boom=(.52, .62)); rail(.15, .72, .22, .28, 4, .10); [tyre((x, s*.40, .02), .075) for x in (-.4, .1, .55) for s in (-1, 1)]
def netter(): hull(1.95, .82, .66, 'p_3F7D5A', bands=2, ports=3); prop(-.96, -.05, .22); cabin(.28, .24, .52, .48, .36, 'p_E6DCC0', 'p_244A38'); funnel(-.08, .24, .32, .08); [Tb([(-.55, s*.32, .15), (-.92, s*.26, .82), (-1.02, 0, .90)], .032, 'p_E4B23A') for s in (-1, 1)]; Lt([(.10, -.28), (.10, -.24), (.055, -.22), (.055, .22), (.10, .24), (.10, .28)], 'brass', (-.55, 0, .38), 16, (pi/2, 0, 0)); Lt([(.085, -.2), (.09, .2)], 'rope', (-.55, 0, .38), 16, (pi/2, 0, 0)); Tb([(-.55, 0, .46), (-1.0, 0, .88), (-1.15, 0, .3)], .012, 'rope')
def net(): netting(-1.0, 1.0, .1, -1.7, -.15, 10, 8, y=0, r=.012); Tb([(-1.05, 0, .1), (1.05, 0, .1)], .035, 'p_C9A06A'); [Lt([(0, -.05), (.05, -.04), (.05, .04), (0, .05)], 'iron', (x, 0, -1.75), 10, (0, pi/2, 0)) for x in np.linspace(-.9, .9, 6)]
def lamper():
    f = hull(1.8, .86, .82, 'p_6B4B8A', 'p_33284A', 'p_D9C39A', 1.9, 3, 2, 2); prop(-.88, -.02, .22); [Lt([(0, 0), (.045, 0), (.03, .10), (0, .20)], 'p_EFE3C4', (.52+.07*i, s*(.30-.055*i), .06 if up else -.10), 8, (0 if up else pi, .35, 0)) for i in range(5) for s in (-1, 1) for up in (0, 1)]
    Bx((.70, 0, -.02), (.34, .46, .07), 'p_1A1420', b=.03); Tb([(.05, 0, .42), (.35, 0, .86), (.80, 0, .92), (1.02, 0, .70)], .030, 'iron', taper=lambda t: 1-.4*t); Lt([(.05, .13), (.03, .16), (0, .17)], 'brass', (1.03, 0, .50), 14); Lt([(0, -.09), (.08, -.05), (.10, .02), (.07, .10), (.045, .13), (0, .13)], 'lure', (1.03, 0, .50), 18); [Lt([(0, 0), (.13, .01), (.13, .05), (0, .09)], 'port', (.34, s*.36, .20), 18, (-pi/2*s, 0, 0)) for s in (-1, 1)]; [ring((.34, s*.38, .20), .13, .028, 'brass', 'y', 20) for s in (-1, 1)]; [Bx((-.45+.2*i, 0, .46+.05*(i == 1)), (.05, .05, .26-.05*abs(i-1)), 'p_4A3366', (0, -.4, 0), .015) for i in range(4)]
def shellback():
    hull(1.7, .84, .70, 'p_8A6A46', 'p_5A3B26', 'p_C9A06A', 3, 3, 1, 2); prop(-.88, -.04, .22); cabin(-.42, .24, .46, .46, .30, 'p_A8834F', 'p_3A2418', 1); 
    for i, (x, r) in enumerate(((.30, .50), (.52, .53), (.74, .51), (.94, .42))): o = Lt([(r*sin(t), .22*cos(t)) for t in np.linspace(pi/2, .16, 9)]+[(0, .22)], 'steel', (x, 0, .02), 26, (0, pi/2, 0)); o.modifiers.new('s', 'SOLIDIFY').thickness = .05; ring((x+.02, 0, .02), r*1.01, .032, 'brass', 'x', 30); rivets([((x+.05, cos(a)*r*.93, .02+sin(a)*r*.93), (.5, cos(a), sin(a))) for a in np.linspace(0, 2*pi, 15)[:-1]], .026)
    [Bx((1.04, 0, .02+q), (.10, .42, .05), 'p_E4B23A', b=.01) for q in (-.14, 0, .14)]
def drill():
    hull(1.05, .62, .56, 'p_B4322C', 'p_4A1A18', 'p_EFE3CB', 3, 3, 1, 1); prop(-.55, -.02, .20); Lt([(.27, 0), (.29, .05), (.24, .08), (.21, .20), (.23, .22), (.17, .34), (.18, .36), (.11, .48), (.12, .50), (0, .66)], 'steel', (.42, 0, .0), 26, (0, pi/2, 0), smooth=False); ring((.42, 0, 0), .29, .035, 'brass', 'x'); Tb([(.45+.60*t, (.29-.27*t)*cos(t*16), (.29-.27*t)*sin(t*16)) for t in np.linspace(0, 1, 60)], .028, 'brass', 5, taper=lambda t: 1-.7*t); Lt([(0, .2), (.16, .14), (.20, 0)], 'port', (-.02, 0, .24), 18); ring((-.02, 0, .25), .20, .025, 'brass'); [Bx((-.42, s*.30, .16), (.26, .03, .24), 'p_E4B23A', (s*.4, -.5, 0), .01) for s in (-1, 1)]
def minebody(c=(0, 0, 0), s=1.0):
    Lt([(.30*s*sin(t), .30*s*cos(t)) for t in np.linspace(pi, 0, 15)], 'p_2E3A40', c, 24); ring(c, .305*s, .026*s, 'brass')
    for v in [(1, 0, 0), (-1, 0, 0), (0, 0, -1), (.7, -.7, .5), (-.7, -.7, .5), (.7, -.7, -.6), (-.7, -.7, -.6), (0, -1, 0), (.7, .7, .5), (-.7, .7, .5)]: n = Vector(v).normalized(); p = Vector(c)+n*.29*s; Lt([(.05*s, 0), (.045*s, .03*s), (.028*s, .04*s), (.028*s, .10*s), (0, .11*s)], 'p_E4B23A', tuple(p), 9, tuple(n.to_track_quat('Z', 'Y').to_euler()))
    Lt([(.05*s, 0), (.05*s, .05*s), (0, .06*s)], 'lampr', (c[0], c[1], c[2]+.29*s), 12)
def strewer(): hull(2.2, .84, .66, 'p_7A5A3A', 'p_3A2A20', bands=3, ports=3); prop(-1.08, -.02, .22); cabin(.55, .24, .46, .48, .34, 'p_CDB994'); funnel(.12, .24, .40, .10); Bm((-.95, 0, -.40), (.35, 0, -.40), .06, 'iron'); [Bm((x, 0, -.40), (x, 0, -.2), .05, 'iron') for x in (-.9, -.3, .3)]; [minebody((-.75+.42*i, 0, -.62), .62) for i in range(3)]; rail(-.9, -.1, .26, .28, 5, .12)
def magnet(): hull(1.9, .86, .74, 'p_33454F', 'p_1C262C', 'p_B4322C', bands=3, ports=2); prop(-.94, -.02, .22); cabin(-.35, .28, .46, .46, .30, 'p_5A6E78', 'p_1C262C'); o = Tb([(.55-.36, 0, -.92), (.55-.36, 0, -.52), (.55-.30, 0, -.34), (.55, 0, -.20), (.55+.30, 0, -.34), (.55+.36, 0, -.52), (.55+.36, 0, -.92)], .13, 'p_C2302A', 12); [Lt([(.135, 0), (.135, .16), (0, .16)], 'steel', (.55+s*.36, 0, -1.02), 16) for s in (-1, 1)]; [ring((.55, 0, .02), .25+.05*i, .035, 'copper', 'z') for i in range(1)]; [ring((.62, 0, .34+.05*i), .20, .026, 'copper', 'z') for i in range(5)]; Lt([(.19, 0), (.19, .30), (.10, .34), (0, .34)], 'iron', (.62, 0, .30), 18)
def bellows():
    hull(2.0, .84, .64, 'p_B08430', 'p_4A2F1C', 'p_EFE3CB', bands=2, ports=2); prop(-1.0, -.02, .20); P = []
    for i in range(15): P += [(.34 if i % 2 else .24, .055*i)]
    Lt(P, 'p_7A2A22', (0, 0, .26), 26, smooth=False); Bx((0, 0, 1.06), (.62, .56, .07), 'oak', b=.03); Lt([(.10, 0), (.12, -.12), (.22, -.34), (.36, -.46), (.38, -.46), (.24, -.30), (.14, -.10), (.14, 0)], 'brass', (0, 0, -.28), 28); cabin(.60, .22, .36, .42, .28, 'p_E6DCC0', win=1); funnel(-.62, .22, .3, .08)
def tug(): hull(1.35, .84, .74, 'p_E4B23A', 'p_5A2A20', bands=1, ports=2); prop(-.68, -.02, .25); cabin(.18, .28, .44, .46, .40, 'p_EFE3CB', 'p_B4322C'); funnel(-.26, .28, .52, .13, 'p_B4322C', 'p_EFE3CB'); [tyre((x, s*.44, .06), .10) for x in (-.4, -.05, .3) for s in (-1, 1)]; tyre((.70, 0, .10), .14, 'x'); Lt([(.06, 0), (.04, .1), (.07, .16), (0, .17)], 'iron', (-.55, 0, .26), 12)
def barge():
    Bx((0, 0, -.18), (1.85, .86, .46), 'p_4A5A60', b=.10); Bx((0, 0, .07), (1.95, .94, .08), 'iron', b=.03); rivets([((x, s*.44, z), (0, s, 0)) for x in np.linspace(-.8, .8, 9) for z in (-.32, -.04) for s in (-1, 1)], .024); [Bx((-.55+.52*i, (-.12, .1, -.05)[i], .28), (.42, .44, .36), 'oak', (0, 0, (.1, -.08, .12)[i]), .02) for i in range(3)]; [Bx((-.55+.52*i, (-.12, .1, -.05)[i], .28), (.44, .46, .05), 'iron', (0, 0, (.1, -.08, .12)[i]), .008) for i in range(3)]; Bx((-.3, 0, .62), (.36, .38, .30), 'oak', (0, 0, .3), .02); [tyre((x, s*.48, -.10), .12) for x in (-.6, 0, .6) for s in (-1, 1)]
def harpoon(): hull(2.0, .78, .62, 'p_2A7F86', 'p_1C3A44', 'p_EFE3CB', 1.8, 3, 2, 3); prop(-.99, -.02, .22); cabin(-.35, .22, .52, .46, .38, 'p_EFE3CB', 'p_1C3A44'); mast(-.02, .22, .72, 'p_EFE3CB'); Lt([(.13, 0), (.13, .05), (.06, .10), (.06, .24), (0, .24)], 'iron', (.62, 0, .24), 18); Bm((.42, 0, .50), (1.05, 0, .50), .11, 'brass', .03); ring((.60, 0, .50), .085, .02, 'iron', 'x'); ring((.95, 0, .50), .075, .02, 'iron', 'x'); Tb([(1.0, 0, .50), (1.32, 0, .50)], .022, 'steel'); Lt([(.06, 0), (0, .16)], 'steel', (1.30, 0, .50), 8, (0, pi/2, 0)); Lt([(.10, -.14), (.10, -.12), (.07, -.11), (.07, .11), (.10, .12), (.10, .14)], 'rope', (.28, 0, .42), 16, (pi/2, 0, 0))
for f in (putter, netter, net, lamper, shellback, drill, strewer, magnet, bellows, tug, barge, harpoon): group(f.__name__, f)
group('mine', minebody)
def urchin():
    Lt([(.24*sin(t), .24*cos(t)) for t in np.linspace(pi, 0, 13)], 'p_3A2A10', (0, 0, 0), 20); g = (1+5**.5)/2; V = [(a, b*g, 0) for a in (-1, 1) for b in (-1, 1)]+[(0, a, b*g) for a in (-1, 1) for b in (-1, 1)]+[(b*g, 0, a) for a in (-1, 1) for b in (-1, 1)]+[(a, b, c) for a in (-1, 1) for b in (-1, 1) for c in (-1, 1)]
    for v in V: n = Vector(v).normalized(); Lt([(.055, 0), (.03, .10), (0, .22)], 'lampy', tuple(n*.21), 7, tuple(n.to_track_quat('Z', 'Y').to_euler()))
def spear(): Tb([(-.75, 0, 0), (.45, 0, 0)], .035, 'steel'); Lt([(0, -.02), (.10, 0), (0, .34)], 'lampy', (.42, 0, 0), 8, (0, pi/2, 0)); [Bx((.40, 0, s*.10), (.20, .02, .05), 'steel', (0, s*.6, 0), .004) for s in (-1, 1)]; ring((-.75, 0, 0), .05, .016, 'brass', 'y', 12)
def rockm(): o = rock((0, 0, 0), (.55, .5, .48), mt('rock'), 4, 3, .5, 1.4)
def slag(): o = rock((0, 0, 0), (.28, .28, .28), mt('hot'), 6, 3, .4, 1.6)
group('urchin', urchin); group('spear', spear); group('rockball', rockm); group('ember', slag)
# ---- the ten big boats ------------------------------------------------------
def b_reel(): hull(2.6, 1.2, .9, 'p_3F7D5A', 'p_244A38', bands=3, ports=3, fr=1.3); prop(-1.3, 0, .34); cabin(-.55, .36, .6, .62, .42, 'p_E6DCC0', 'p_1C3A2A'); [Lt([(.78, -.04), (.78, .04), (.66, .05), (.64, .0)], 'p_E4B23A', (.45, s*.42, .35), 36, (pi/2, 0, 0)) for s in (-1, 1)]; Lt([(.46, -.38), (.50, -.2), (.47, 0), (.51, .2), (.46, .38)], 'rope', (.45, 0, .35), 30, (pi/2, 0, 0)); [Bm((.45, s*.44, .35), (.45+.72*cos(a), s*.44, .35+.72*sin(a)), .05, 'p_E4B23A') for s in (-1, 1) for a in np.linspace(0, 2*pi, 9)[:-1]]; [Lt([(.10, -.04), (.10, .04), (0, .06)], 'brass', (.45, s*.48, .35), 16, (-s*pi/2, 0, 0)) for s in (-1, 1)]
def b_marrow():
    hull(6.0, 2.1, 1.9, 'p_3A4A56', 'p_5A2620', 'p_D9C9A6', 3, 3.4, 5, 6, 1.9); prop(-3.05, 0, .62)
    for i in range(7): x = -1.9+i*.55; [Tb([(x, s*1.12, -.7), (x+.05, s*1.25, .0), (x+.05, s*1.10, .8), (x, s*.6, 1.18)], .085, 'p_E6DCC0', 8, taper=lambda t: 1-.4*t) for s in (-1, 1)]
    cabin(-1.6, .95, 1.2, 1.2, .8, 'p_D9C9A6', 'p_3A1A18', 3); funnel(-2.45, .85, 1.0, .24, 'p_1E2A30', 'p_B4322C'); funnel(-.75, .92, .85, .20, 'p_1E2A30', 'p_B4322C')
    Bx((.0, 0, 1.12), (1.2, 1.1, .34), 'iron', b=.06); Lt([(.48, -.5), (.48, -.42), (.30, -.40), (.30, .40), (.48, .42), (.48, .5)], 'brass', (0, 0, 1.45), 30, (pi/2, 0, 0)); Lt([(.36, -.38), (.38, 0), (.36, .38)], 'rope', (0, 0, 1.45), 26, (pi/2, 0, 0)); Lt([(0, 0), (.55, .0), (.55, .06), (0, .1)], 'lure', (0, -.98, .30), 30, (pi/2, 0, 0)); ring((0, -1.05, .30), .58, .07, 'brass', 'y', 34, 8)
    Tb([(.8, 0, .9), (1.6, 0, 2.1), (2.7, 0, 2.2)], .11, 'p_C9A06A', 9, taper=lambda t: 1-.4*t)
def b_jaw():
    for up in (1, -1):
        P = np.array([[(-.7+1.9*t, .82*cos(a)*(1-.55*t**2), up*(.10+.42*sin(a)*(1-.35*t))) for a in np.linspace(0, pi, 13)] for t in np.linspace(0, 1, 10)]); o = grid_mesh('j', P, mt('p_3A4A56'), True); o.modifiers.new('s', 'SOLIDIFY').thickness = .07
        [Lt([(.075, 0), (.05, .14), (0, .28)], 'p_EFE3C4', (-.45+.24*i, s*.80*(1-.55*((-.45+.24*i+.7)/1.9)**2), up*.10), 8, (0 if up < 0 else pi, 0, 0)) for i in range(7) for s in (-1, 1)]; Tb([(-.7+1.9*t, 0, up*(.56-.17*t)) for t in np.linspace(0, 1, 9)], .05, 'brass')
def anchor(): Tb([(0, 0, .9), (0, 0, -.55)], .11, 'iron', 10); ring((0, 0, 1.02), .16, .05, 'iron', 'y'); Bm((-.42, 0, .62), (.42, 0, .62), .10, 'iron', .02); Tb([(-.72, 0, .05), (-.62, 0, -.32), (-.32, 0, -.58), (0, 0, -.66), (.32, 0, -.58), (.62, 0, -.32), (.72, 0, .05)], .11, 'iron', 10, taper=lambda t: .7+.6*sin(pi*t)); [Lt([(.16, 0), (.10, .14), (0, .34)], 'p_E4B23A', (s*.72, 0, -.02), 9, (0, s*.25, 0)) for s in (-1, 1)]
def b_glazier(): hull(2.9, 1.2, 1.0, 'p_7FB8B0', 'p_35606A', 'p_EFE3CB', bands=3, ports=3, fr=1.3); prop(-1.45, 0, .38); cabin(-.3, .42, .8, .7, .55, 'p_EFE3CB', 'p_35606A', 2); funnel(-.95, .40, .6, .15); [Bm((.35, s*.36, .4), (1.05, s*.36, 1.35), .06, 'brass') for s in (-1, 1)]; [mesh_obj('g', [(.45+.12*i, -.34, .5), (.45+.12*i, .34, .5), (.95+.12*i, .34, 1.3), (.95+.12*i, -.34, 1.3)], [(0, 1, 2, 3)], mt('glass')) for i in range(3)]
def mirror(): Bx((0, 0, 0), (.86, .05, .98), 'mirror', b=.02); [Bx((s*.45, 0, 0), (.09, .10, 1.1), 'brass', b=.02) for s in (-1, 1)]; [Bx((0, 0, s*.52), (.98, .10, .09), 'brass', b=.02) for s in (-1, 1)]; [Lt([(0, 0), (.07, 0), (.05, .05), (0, .06)], 'brass', (x*.45, -.05, z*.52), 12, (pi/2, 0, 0)) for x in (-1, 1) for z in (-1, 1)]
def b_longarm():
    hull(5.4, 2.0, 1.6, 'p_C98A2E', 'p_5A3A20', 'p_33454F', 3, 3, 4, 5, 1.8); prop(-2.75, 0, .58); Bx((0, 0, 1.0), (2.0, 1.5, .24), 'iron', b=.05); cabin(0, 1.1, 1.5, 1.2, .9, 'p_E9D9B0', 'p_5A3A20', 3); funnel(-1.6, .75, .8, .2)
    for s in (-1, 1): Lt([(.42, 0), (.42, .2), (.34, .26), (.34, .5), (0, .5)], 'iron', (s*1.9, 0, .55), 24); Bm((s*1.9, 0, .9), (s*2.1, 0, -.9), .20, 'p_E4B23A', .03); [Bm((s*1.9+q*.0, y, .9), (s*2.1, y, -.9), .05, 'p_E4B23A') for q in (0,) for y in (-.2, .2)]
def claw():
    Lt([(.16, 0), (.20, .08), (.20, .28), (.10, .36), (0, .36)], 'iron', (0, 0, .15), 18); ring((0, 0, .28), .21, .035, 'brass')
    for k in range(4): a = k*pi/2+pi/4; d = (cos(a), sin(a)); Tb([(d[0]*.14, d[1]*.14, .2), (d[0]*.50, d[1]*.50, .05), (d[0]*.62, d[1]*.62, -.35), (d[0]*.40, d[1]*.40, -.68)], .075, 'p_E4B23A', 8, taper=lambda t: 1-.5*t); Lt([(.06, 0), (0, .16)], 'steel', (d[0]*.42, d[1]*.42, -.64), 7, (pi-.3*d[1], .3*d[0], 0))
def b_pump():
    hull(6.2, 1.8, 1.3, 'p_4E6A72', 'p_26363E', 'p_E4B23A', 4, 4, 6, 0, 1.6); prop(-3.1, 0, .5); [Lt([(.62, 0), (.62, .7), (.52, .95), (.2, 1.05), (0, 1.05)], 'copper', (x, 0, .55), 28) for x in (-2, 0, 2)]; [ring((x, 0, h), .635, .04, 'brass') for x in (-2, 0, 2) for h in (.75, 1.15)]; Tb([(-2, 0, 1.6), (-2, 0, 1.95), (-1.8, 0, 2.05), (1.8, 0, 2.05), (2, 0, 1.95), (2, 0, 1.6)], .11, 'brass', 10); Tb([(0, 0, 1.6), (0, 0, 2.0)], .11, 'brass', 10)
    for x in (-2, 0, 2): Lt([(.78, 0), (.78, .10), (.66, .16), (.58, .10), (0, .06)], 'iron', (x, -.86, -.30), 36, (pi/2, 0, 0)); rivets([((x+.72*cos(a), -.98, -.3+.72*sin(a)), (0, -1, 0)) for a in np.linspace(0, 2*pi, 13)[:-1]], .04)
def valve():
    ring((0, 0, 0), .42, .055, 'p_C2302A', 'y', 32, 8); [Bm((0, 0, 0), (.42*cos(a), 0, .42*sin(a)), .06, 'p_C2302A') for a in np.linspace(0, 2*pi, 6)[:-1]]; Lt([(0, -.1), (.10, -.1), (.12, 0), (.08, .06), (0, .08)], 'brass', (0, 0, 0), 16, (pi/2, 0, 0))
def b_clinker():
    Lt([(0, -1.25), (.55, -1.2), (1.0, -.9), (1.32, -.35), (1.40, .15), (1.30, .55), (1.0, .95), (.6, 1.2), (.5, 1.5), (.62, 1.55), (.62, 1.65), (0, 1.65)], 'p_3A3230', (0, 0, 0), 48); [ring((0, 0, z), r, .05, 'iron', n=44) for z, r in ((-.9, 1.02), (-.3, 1.34), (.35, 1.38), (.9, 1.05))]; Lt([(0, 0), (.62, 0), (.62, .05), (0, .05)], 'hot', (0, -1.28, .0), 36, (pi/2, 0, 0)); ring((0, -1.36, 0), .68, .09, 'brass', 'y', 40, 8)
    [Bm((-.6+.24*i, -1.40, -.42), (-.6+.24*i, -1.40, .42), .05, 'iron') for i in range(6)]; [funnel(x, 1.0-.12*abs(x)*2, .9, .16, 'p_1E1A1A', 'p_E07A3A') for x in (-.75, .75)]; [Tb([(s*1.2, 0, .4), (s*1.9, 0, .5), (s*2.0, 0, -.2), (s*1.9, 0, -.7)], .16, 'copper', 10) for s in (-1, 1)]; [Lt([(.17, 0), (.24, .1), (.30, .34), (.26, .34), (.12, .1)], 'brass', (s*1.9, 0, -.7), 20, (pi, 0, 0)) for s in (-1, 1)]; rivets([((1.40*cos(a), 1.40*sin(a), .15), (cos(a), sin(a), 0)) for a in np.linspace(0, 2*pi, 25)[:-1]], .04)
def b_gulp():
    hull(3.2, 1.4, 1.15, 'p_E9E4DA', 'p_33454F', 'p_E07A3A', 2.2, 3, 2, 3, 1.4); prop(-1.62, 0, .44); cabin(-.55, .48, .8, .8, .55, 'p_E9E4DA', 'p_1E2A30', 2); funnel(-1.2, .42, .6, .15, 'p_1E2A30', 'p_E07A3A'); Tb([(-.4, 0, 1.05), (-.4, 0, 1.7)], .03, 'p_C9A06A'); mesh_obj('fl', [(-.4, 0, 1.68), (-1.0, .05, 1.62), (-1.05, -.03, 1.28), (-.4, 0, 1.30)], [(0, 1, 2, 3)], mt('p_B4322C')); [Lt([(0, 0), (.20, .01), (.18, .07), (0, .12)], 'port', (.62, s*.56, .34), 22, (-pi/2*s, 0, 0)) for s in (-1, 1)]; [ring((.62, s*.60, .34), .20, .045, 'brass', 'y', 24) for s in (-1, 1)]
def beak():
    o = Tb([(-.2, 0, .1), (.6, 0, .12), (1.3, 0, .02), (1.62, 0, -.16)], .20, 'p_E4A03A', 12, taper=lambda t: 1.25-.95*t)
def pouch():
    P = np.array([[(-.2+1.7*t, .42*cos(a)*(sin(pi*min(1, t*.86+.14))**.6), -.02-(.75*sin(pi*(t*.80+.10))**.8)*sin(a)) for a in np.linspace(0, pi, 17)] for t in np.linspace(0, 1, 16)]); o = grid_mesh('p', P, mt('p_E0703A'), True); o.modifiers.new('s', 'SOLIDIFY').thickness = .05; Tb([(-.2+1.7*t, .43*(sin(pi*min(1, t*.86+.14))**.6), -.02) for t in np.linspace(0, 1, 12)], .035, 'p_E4A03A'); Tb([(-.2+1.7*t, -.43*(sin(pi*min(1, t*.86+.14))**.6), -.02) for t in np.linspace(0, 1, 12)], .035, 'p_E4A03A')
def b_ladder(): hull(2.4, 1.5, 1.5, 'p_5A4A3A', 'p_2A221C', 'p_E4B23A', 3, 3, 3, 0, 1.6); cabin(-.1, .62, .9, .9, .5, 'p_8A7A5A', 'p_2A221C'); [Lt([(.42, 0), (.42, .12), (.3, .16), (.26, .1), (0, .06)], 'brass', (.45, s*.68, .1), 26, (-pi/2*s, 0, 0)) for s in (-1, 1)]; [Lt([(0, 0), (.27, .0), (.2, .12), (0, .16)], 'lure', (.45, s*.74, .1), 22, (-pi/2*s, 0, 0)) for s in (-1, 1)]; [Lt([(.10, 0), (.06, .2), (0, .42)], 'steel', (1.15, y, z), 9, (0, pi/2, 0)) for y in (-.35, 0, .35) for z in (-.35, .05)]
def bucket():
    P = np.array([[(.50*cos(a)*(1-.35*t), .42*sin(a)*(1-.3*t), .32-.72*t) for a in np.linspace(0, 2*pi, 25)] for t in np.linspace(0, 1, 7)]); o = grid_mesh('b', P, mt('p_7A5A30'), True); o.modifiers.new('s', 'SOLIDIFY').thickness = .05; Bx((0, 0, -.40), (.62, .56, .06), 'iron', b=.03); ring((0, 0, .32), .50, .045, 'iron', 'z', 26, 6, .84); [Lt([(.06, 0), (0, .2)], 'steel', (.5*cos(a), .42*sin(a), .33), 7) for a in np.linspace(0, 2*pi, 9)[:-1]]; o = rock((0, 0, .24), (.38, .32, .18), mt('rock'), 3, 3, .4, 2); Bm((-.62, 0, .0), (.62, 0, 0), .09, 'iron')
def b_haul():
    hull(20.5, 5.2, 3.6, 'p_2F3B42', 'p_5E2620', 'p_CDB27A', 5, 5, 13, 16, 3.0, .06); prop(-10.3, -.2, 1.2)
    for x, w in ((-6.4, 2.6), (0, 4.6), (6.4, 2.6)): cabin(x, 1.75, w, 2.2, 1.2, 'p_B5A27A', 'p_3A1A18', 5)
    for x in (-3.4, 3.4): funnel(x, 1.7, 2.6, .55, 'p_1E2226', 'p_B4322C')
    for i in range(21): x = -9.0+i*.9; [Tb([(x, s*2.55, 1.1), (x, s*2.75, .1), (x, s*2.2, -1.0)], .09, 'iron') for s in (-1,)]
    for x in np.linspace(-8.6, 8.6, 9): tyre((x, -2.72, .55), .34)
    Lt([(0, 0), (1.5, 0), (1.45, .22), (1.2, .30), (1.1, .1), (0, .05)], 'iron', (0, -1.55, -1.1), 44, (pi/2+.5, 0, 0)); [Bx((x, -2.62, 1.05), (.7, .1, .5), 'p_CDB27A', b=.03) for x in (-7.5, -5.2, 5.2, 7.5)]
def derrick(): Bx((0, 0, .5), (.8, .7, .3), 'iron', b=.05); [Bm((s*.30, q*.25, .4), (s*.12, q*.1, -.9), .10, 'p_E4B23A', .02) for s in (-1, 1) for q in (-1, 1)]; [Bm((-.28+.03*i, -.22, .25-.3*i), (.28-.03*i, -.22, .0-.3*i), .05, 'p_E4B23A') for i in range(4)]; Lt([(.36, -.3), (.36, -.24), (.22, -.22), (.22, .22), (.36, .24), (.36, .3)], 'brass', (0, 0, -.1), 24, (pi/2, 0, 0)); Lt([(0, -.1), (.17, -.06), (.19, .03), (.10, .12), (0, .12)], 'lure', (0, -.1, -1.0), 18)
def tower(): Lt([(.62, .7), (.62, .4), (.5, .3), (.5, -.3), (.60, -.36), (.45, -.72), (0, -.82)], 'p_2A7F86', (0, 0, 0), 30); ring((0, 0, .36), .62, .05, 'brass'); ring((0, 0, -.34), .60, .05, 'brass'); Bm((0, -.2, -.3), (0, -.5, -1.15), .20, 'brass', .04); Tb([(0, -.48, -1.1), (0, -.60, -1.5)], .045, 'steel'); [Lt([(0, 0), (.12, 0), (.1, .05), (0, .07)], 'port', (.5*sin(a), -.5*cos(a), 0), 14, (pi/2, 0, a)) for a in (-.6, 0, .6)]
def heart(): Lt([(1.0*sin(t), 1.0*cos(t)) for t in np.linspace(pi, 0, 24)], 'hot', (0, 0, 0), 40); [Tb([(1.08*sin(t)*cos(a), 1.08*sin(t)*sin(a), 1.08*cos(t)) for t in np.linspace(.2, pi-.2, 16)], .07, 'iron', 8) for a in np.linspace(0, pi*2, 11)[:-1]]; [ring((0, 0, z), (1.17-z*z)**.5, .07, 'brass') for z in (-.5, 0, .5)]
for n, f in dict(b_reel=b_reel, b_marrow=b_marrow, b_jaw=b_jaw, anchor=anchor, b_glazier=b_glazier, mirror=mirror, b_longarm=b_longarm, claw=claw, b_pump=b_pump, valve=valve, b_clinker=b_clinker, b_gulp=b_gulp, beak=beak, pouch=pouch, b_ladder=b_ladder, bucket=bucket, b_haul=b_haul, derrick=derrick, tower=tower, heart=heart).items(): group(n, f)
# ---- the city: radius 1, floor at 0 -----------------------------------------
def dome_base():
    Lt([(0, -.16), (1.16, -.16), (1.20, -.10), (1.20, -.02), (1.10, .02), (1.10, .10), (1.04, .14), (.97, .14), (.97, .04), (0, .04)], 'brass', (0, 0, 0), 64); ring((0, 0, -.06), 1.21, .035, 'iron', n=64)
    for i in range(20): a = i*2*pi/20; Lt([(0, 0), (.040, 0), (.030, .028), (0, .034)], 'brass', (1.10*cos(a), 1.10*sin(a), .06), 9, (0, pi/2, a)); 
    for i in range(10): a = i*2*pi/10+.15; Lt([(0, 0), (.045, .01), (.045, .05), (0, .07)], 'domelamp', (1.19*cos(a), 1.19*sin(a), -.055), 10, (0, pi/2, a))
    for i in range(12): a = i*2*pi/12; Tb([(1.0*cos(t)*cos(a), 1.0*cos(t)*sin(a), .12+.92*sin(t)) for t in np.linspace(0, pi/2, 14)], .017, 'brass', 5)
    for t in (.42, .86): Tb([(1.0*cos(t)*cos(a), 1.0*cos(t)*sin(a), .12+.92*sin(t)) for a in np.linspace(0, 2*pi, 49)[:-1]], .014, 'brass', 5, True)
    Lt([(.14, 1.03), (.12, 1.07), (.05, 1.10), (.03, 1.18), (0, 1.20)], 'brass', (0, 0, 0), 20)
def house(x, y, w, d, h, m, roof, z=.04, win=2, fl=1):
    Bx((x, y, z+h/2), (w, d, h), m, b=.015); V = [(-w*.58, -d*.6, 0), (w*.58, -d*.6, 0), (w*.58, d*.6, 0), (-w*.58, d*.6, 0), (-w*.58, 0, w*.42), (w*.58, 0, w*.42)]; o = mesh_obj('r', V, [(0, 1, 5, 4), (2, 3, 4, 5), (0, 4, 3), (1, 2, 5), (0, 3, 2, 1)], mt(roof)); o.location = (x, y, z+h)
    for f in range(fl):
        for i in range(win): xx = x-w/2+w*(i+.5)/win; Bx((xx, y-d/2, z+h*(f+.55)/fl), (w/win*.52, .014, h/fl*.42), 'window', b=.004); Bx((xx, y-d/2-.004, z+h*(f+.30)/fl), (w/win*.66, .022, .014), 'p_EFE3CB', b=.003)
def tree(x, y, s=.2, m='p_4E7A3A'): Tb([(x, y, .04), (x, y, .04+s)], .015, 'oak'); rock((x, y, .04+s*1.3), (s*.5, s*.5, s*.55), mt(m), int(x*50)+9, 2, .3, 2)
def lampost(x, y, h=.26): Tb([(x, y, .04), (x, y, .04+h)], .009, 'iron', 5); Lt([(0, 0), (.024, .008), (.024, .04), (0, .055)], 'window', (x, y, .04+h), 8)
def d_nursery(): house(-.32, .12, .42, .34, .34, 'p_F2B8A0', 'p_C4527A'); house(.30, .22, .36, .30, .26, 'p_BFE0E4', 'p_2A7F86'); [Bx((-.05+.11*i, -.42, .08+.0*i), (.08, .08, .08), m, (0, 0, .3*i), .008) for i, m in enumerate(('p_E4572E', 'p_E4B23A', 'p_2A7F86'))]; Tb([(.1, -.12, .04), (.18, -.12, .42), (.5, -.12, .42), (.58, -.12, .04)], .014, 'p_E4B23A'); [Tb([(x, -.12, .42), (x+.03, -.2, .16)], .005, 'rope', 4) for x in (.27, .40)]; Bx((.365, -.2, .15), (.16, .07, .015), 'oak'); lampost(-.05, -.18); tree(-.62, -.2, .2, 'p_D98AA0'); ring((-.42, -.42, .09), .07, .024, 'p_C4527A', 'y', 16)
def d_bakery(): house(0, .10, .62, .42, .40, 'p_E9C48A', 'p_B4522C', fl=1, win=3); Lt([(.06, 0), (.06, .30), (.08, .32), (.08, .36), (0, .36)], 'p_8A4A32', (.20, .18, .56), 12); Bx((0, -.18, .30), (.60, .16, .02), 'p_E4572E', (.35, 0, 0), .004); [Bx((-.24+.12*i, -.185, .30), (.06, .165, .022), 'p_EFE3CB', (.35, 0, 0), .004) for i in range(5)]; Bx((-.45, -.30, .12), (.28, .16, .14), 'oak'); [Lt([(0, 0), (.045, .01), (.04, .05), (0, .065)], 'p_D9963E', (-.54+.09*i, -.30, .19), 10) for i in range(3)]; Lt([(0, -.03), (.13, -.03), (.13, .03), (0, .03)], 'p_D9963E', (0, -.24, .62), 20, (pi/2, 0, 0)); lampost(.5, -.25); tree(.62, .15, .22)
def d_library(): house(0, .16, .60, .44, .56, 'p_9A8AB0', 'p_43305E', fl=2, win=3); [Lt([(.045, 0), (.03, .03), (.028, .32), (.045, .35)], 'p_EFE3CB', (-.24+.16*i, -.12, .04), 12) for i in range(4)]; Bx((0, -.12, .42), (.62, .12, .05), 'p_EFE3CB'); [Bx((.42+.0*i, -.38, .06+.045*i), (.20, .15, .04), m, (0, 0, .2*i), .006) for i, m in enumerate(('p_B4322C', 'p_2A7F86', 'p_E4B23A', 'p_3F7D5A'))]; Bx((-.45, -.38, .08), (.10, .20, .10), 'oak'); lampost(-.2, -.45); lampost(.2, -.45)
def d_lantern():
    Lt([(.34, 0), (.34, .06), (.28, .08), (.24, .46), (.28, .50), (.28, .54), (.0, .54)], 'p_EFE3CB', (0, .1, .04), 24); Lt([(.17, .54), (.17, .76), (.0, .76)], 'window', (0, .1, .04), 20); [Bm((.18*cos(a), .1+.18*sin(a), .58), (.18*cos(a), .1+.18*sin(a), .80), .018, 'brass') for a in np.linspace(0, 2*pi, 9)[:-1]]; Lt([(.24, .76), (.20, .80), (.05, .92), (0, .94)], 'p_B4522C', (0, .1, .04), 24); [house(s*.50, -.05, .26, .24, .24, 'p_E4B26A', 'p_33454F', win=1) for s in (-1, 1)]; Bx((0, -.20, .15), (.13, .02, .22), 'oak', b=.01); lampost(-.22, -.40); lampost(.22, -.40)
def d_garden():
    for x in (-.40, 0, .40):
        Bx((x, -.02, .08), (.30, .72, .09), 'oak', b=.01)
        for j in range(4): y = -.26+.18*j; rock((x, y, .20), (.10, .08, .10), mt(('p_5C8F3A', 'p_7FA84A', 'p_3F7D5A')[j % 3]), int(x*10)+j, 2, .5, 2.4); [Lt([(0, 0), (.026, .01), (.02, .045), (0, .05)], ('p_E4572E', 'p_E4B23A', 'p_C4527A')[(j+q) % 3], (x+(-.05+.05*q), y-.07, .20+.03*q), 8) for q in range(3)]
    house(0, .56, .40, .24, .30, 'p_E6DCC0', 'p_3F7D5A'); lampost(-.2, -.45); lampost(.2, -.45); tree(-.62, .25, .24, 'p_8FB52F')
def d_workshop(): house(-.10, .15, .62, .42, .36, 'p_7F8F98', 'p_33454F', win=3); Lt([(.07, 0), (.06, .40), (.08, .42), (0, .42)], 'p_1E2A30', (.12, .2, .45), 12); ring((-.42, -.32, .20), .13, .03, 'brass', 'y', 24); [Bx((-.42+.15*cos(a), -.32, .20+.15*sin(a)), (.045, .04, .045), 'brass', (0, -a, 0), .004) for a in np.linspace(0, 2*pi, 11)[:-1]]; Bx((.42, -.28, .13), (.34, .20, .03), 'oak'); [Bx((.42+q*.14, -.28, .08), (.03, .16, .10), 'oak') for q in (-1, 1)]; Bx((.40, -.28, .19), (.10, .07, .09), 'iron'); Tb([(.3, -.28, .15), (.3, -.22, .30)], .014, 'p_B4322C'); lampost(.02, -.44)
def d_belfry():
    [Bm((x, y, .04), (x*.72, .12+(y-.12)*.72, .72), .05, 'oak', .01) for x in (-.26, .26) for y in (-.12, .36)]; [Bm((-.25+.0*q, -.10, .16+.24*q), (.23, -.08, .38+.2*q), .03, 'oak') for q in range(2)]; Bx((0, .12, .74), (.52, .52, .05), 'oak'); Lt([(.36, 0), (.30, .05), (.05, .22), (0, .26)], 'p_2A7F86', (0, .12, .76), 4, (0, 0, pi/4), smooth=False); Lt([(.17, 0), (.16, .03), (.115, .08), (.10, .18), (.05, .23), (0, .24)], 'brass', (0, .12, .44), 24); Lt([(0, 0), (.03, .02), (0, .05)], 'iron', (0, .12, .41), 10); house(-.52, .15, .24, .26, .22, 'p_EFE3CB', 'p_B4522C', win=1); house(.52, .15, .24, .26, .22, 'p_EFE3CB', 'p_B4522C', win=1); lampost(-.25, -.42); lampost(.25, -.42)
group('dome_base', dome_base)
for n, f in dict(nursery=d_nursery, bakery=d_bakery, library=d_library, lantern=d_lantern, garden=d_garden, workshop=d_workshop, belfry=d_belfry).items(): group('d_'+n, f, 3.0)
# ---- guns: a brass nautilus with two barrels --------------------------------
def gun_mount(): Lt([(.62, -1.5), (.55, -.9), (.40, -.55), (.42, -.45), (.42, -.38), (.30, -.34), (0, -.34)], 'p_35606A', (0, 0, 0), 32); ring((0, 0, -.42), .43, .035, 'brass'); [Bm((s*.36, 0, -.42), (s*.36, 0, .04), .10, 'brass', .02, .2) for s in (-1, 1)]; [Lt([(0, 0), (.09, 0), (.08, .06), (0, .08)], 'brass', (s*.40, 0, .0), 16, (0, s*pi/2, 0)) for s in (-1, 1)]; rivets([((.52*cos(a), .52*sin(a), -.75), (cos(a), sin(a), 0)) for a in np.linspace(0, 2*pi, 13)[:-1]], .03)
def gun():
    P = []; N = 90
    for i in range(N): t = i/(N-1); a = -pi/2+t*2.35*2*pi; r = .40*np.exp(-t*2.0); P.append((0+.0*t, -.06-.0, 0) if False else (r*cos(a)*1.0, 0, r*sin(a)-.10))
    Tb(P, .21, 'shellcase', 14, taper=lambda t: np.exp(-t*1.75)); [ring((s*.13, 0, .30+.55*q), (.125, .105, .13)[q], .022, 'brass', 'z', 20) for s in (-1, 1) for q in range(3)]
    for s in (-1, 1): Lt([(.10, .10), (.115, .2), (.10, .30), (.085, .75), (.085, 1.1), (.12, 1.28), (.155, 1.36), (.155, 1.40), (.115, 1.40), (.08, 1.25), (.06, .8), (0, .8)], 'brass', (s*.13, 0, 0), 24)
    Bx((0, 0, .55), (.34, .12, .06), 'iron'); Lt([(0, 0), (.035, .01), (.03, .06), (0, .08)], 'gunlamp', (0, -.14, .52), 12, (pi/2, 0, 0))
group('gun_mount', gun_mount); group('gun', gun)
def seat(): Lt([(0, 0), (.36, .02), (.42, .14), (.40, .18), (.32, .10), (0, .06)], 'brass', (0, 0, 0), 26); Bx((0, .30, .30), (.46, .08, .46), 'p_B4322C', (-.15, 0, 0), .06)
group('seat', seat)
# ---- reef pieces ------------------------------------------------------------
def cl(o, a, tip):   # coral colour by height
    me = o.data; n = len(me.vertices); v = np.zeros(n*3, np.float32); me.vertices.foreach_get('co', v); v = v.reshape(-1, 3); z = (v[:, 2]-v[:, 2].min())/(np.ptp(v[:, 2])+1e-6); h = lambda c: np.array([((int(c[i:i+2], 16)/255)**2.2) for i in (1, 3, 5)]); C = h(a)*(1-z[:, None])*.75+h(tip)*z[:, None]; at = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); at.data.foreach_set('color', np.concatenate([C, np.ones((n, 1))], 1).astype(np.float32).ravel()); return o
def branch(c, s, a, tip, seed=1, depth=5, n=6, sp=.5):
    q = random.Random(seed); obs = []
    def go(p, d, l, r, k):
        e = [p[i]+d[i]*l for i in range(3)]; obs.append((p, e, r))
        if k <= 1: return
        for _ in range(q.randint(2, 3) if k > 2 else 2): v = Vector(d)+Vector((q.gauss(0, sp), q.gauss(0, sp), q.gauss(0, sp)+.15)); v.normalize(); go(e, v, l*q.uniform(.72, .95), r*.8, k-1)
    for i in range(n): t = i*2*pi/n; d = Vector((cos(t)*.7, sin(t)*.7, 1)).normalized(); go((c[0]+cos(t)*.04*s, c[1]+sin(t)*.04*s, c[2]), d, .28*s, .045*s, depth)
    V = []; F = []; g = 5
    for p, e, r in obs:
        d = (Vector(e)-Vector(p)).normalized(); x = d.orthogonal().normalized(); y = d.cross(x); b = len(V)
        for ce, rr_ in ((p, r), (e, r*.82), (tuple(Vector(e)+d*r*.6), r*.3)): V += [tuple(Vector(ce)+(x*cos(t)+y*sin(t))*rr_) for t in np.arange(g)*2*pi/g]
        for k in range(2): F += [(b+k*g+i, b+k*g+(i+1) % g, b+(k+1)*g+(i+1) % g, b+(k+1)*g+i) for i in range(g)]
        F.append(tuple(b+2*g+i for i in range(g)))
    return cl(mesh_obj('br', V, F, mt('coral'), True), a, tip)
def mound(sd, cs):
    def f():
        q = random.Random(sd); rock((0, .1, -.75), (1.5, 1.05, .95), mt('rock'), sd, 4, .30, 1.4)
        for i in range(9): a = q.uniform(-pi, 0) if i < 7 else q.uniform(0, pi); r = q.uniform(1.12, 1.5); c = cs[i % len(cs)]; k = q.random(); p = (cos(a)*r, sin(a)*r*.75, -.42-.25*(r-1.1)-q.uniform(0, .25)); (branch(p, q.uniform(.6, 1.0), c[0], c[1], sd*20+i, 4, 5) if k < .6 else cl(rock(p, (q.uniform(.16, .28),)*3, mt('coral'), sd+i, 3, .16, 2.4), c[0], c[1]))
    return f
CC = dict(a=('#8E3323', '#F08A6C'), b=('#7C5220', '#F0C060'), c=('#6E2A48', '#EE8FB4'), d=('#1C4F50', '#6FE6D0'), e=('#43305E', '#B99AE0'))
for i, k in enumerate((('a', 'b', 'd'), ('c', 'd', 'b'), ('e', 'a', 'd'))): group(f'mound_{i}', mound(3+i, [CC[q] for q in k]))
for i, k in enumerate('abcde'): group('coral_'+k, lambda k=k, i=i: branch((0, 0, 0), 1.6, CC[k][0], CC[k][1], 90+i, 5, 7))
def shelf(): rock((0, .3, .1), (1.45, .9, .50), mt('rock'), 21, 4, .45, 1.5); [branch((x, -.35, .35), .55, *CC[c], 140+i, 4, 5) for i, (x, c) in enumerate(((-.8, 'd'), (.0, 'e'), (.75, 'c')))]; [Tb([(x, -.2, .4), (x*1.1, .1, 2.6)], .035, 'iron') for x in (-.9, .9)]; Lt([(0, -.05), (.10, 0), (.10, .1), (0, .14)], 'lampy', (0, -.75, -.25), 14)
def arm(): Bm((-1.55, 0, 0), (1.55, 0, 0), .24, 'steel', .05); [Bx((x, -.13, 0), (.16, .03, .20), 'p_E4B23A', (0, .5, 0), .006) for x in np.linspace(-1.35, 1.35, 9)]; Lt([(0, -.22), (.30, -.22), (.34, -.12), (.34, .12), (.30, .22), (0, .22)], 'brass', (0, 0, 0), 28, (pi/2, 0, 0)); [Lt([(0, -.16), (.2, -.12), (.2, .12), (0, .16)], 'coldl', (s*1.55, 0, 0), 20, (pi/2, 0, 0)) for s in (-1, 1)]
def lensring(): ring((0, 0, 0), 1.02, .075, 'brass', 'y', 56, 10); [Lt([(0, 0), (.09, 0), (.07, .07), (0, .09)], 'brass', (1.02*cos(a), -.05, 1.02*sin(a)), 12, (pi/2, 0, 0)) for a in np.linspace(0, 2*pi, 9)[:-1]]; [Tb([(s*1.0, 0, .3), (s*1.28, 0, .5), (s*1.35, 0, .95)], .025, 'iron') for s in (-1, 1)]; [Lt([(0, 0), (.16, .06), (.18, .16), (.10, .28), (0, .30)], 'p_C4527A', (s*1.35, 0, .92), 16) for s in (-1, 1)]
def bell(): Lt([(.42, 0), (.44, .03), (.36, .12), (.28, .26), (.25, .48), (.14, .60), (0, .63)], 'brass', (0, 0, -.3), 32); ring((0, 0, .37), .08, .03, 'brass', 'y', 16); Lt([(0, -.04), (.07, 0), (.05, .06), (0, .1)], 'iron', (0, 0, -.36), 12); ring((0, 0, -.10), .30, .02, 'iron')
def chest(): Lt([(0, 0), (.30, .02), (.30, .34), (.26, .42), (0, .44)], 'brass', (0, 0, -.22), 24); [ring((0, 0, z), .31, .025, 'iron') for z in (-.16, .08)]; Lt([(0, 0), (.16, 0), (.14, .03), (0, .04)], 'crateglow', (0, -.29, .0), 20, (pi/2, 0, 0))
for f in (shelf, arm, lensring, bell, chest): group(f.__name__, f)
# ---- soft things: the whale is a plush toy the size of a house --------------
W, WL, B = '#3E6A84', '#D9E4E4', '#14181c'
sh = [((-1.9+.0, 0, .02), (-.6, 0, 0), .34, .78), ((-.6, 0, 0), (.8, 0, .02), .78, .86), ((.8, 0, .02), (1.75, 0, .06), .86, .62)]
P = [(plush.cone(a, b, r0, r1), W) for a, b, r0, r1 in sh]+[(plush.cone((-1.9, 0, .02), (-2.75, 0, .25), .34, .16), W), (plush.ell((.75, 0, -.34), (1.45, .66, .52)), WL)]
for s in (-1, 1): P += [(plush.cone((-2.7, 0, .25), (-3.15, s*.75, .38), .17, .08, (2, .55)), W), (plush.cone((.55, s*.70, -.35), (-.15, s*1.35, -.85), .20, .10, (2, .6)), W)]
def whale():
    soft(plush.mesh(P, .045, .10, plush.seam(1, 0, .02, .03, lambda G: G[..., 2] > .1)), 'fur'); soft(plush.mesh([(plush.ell((1.55, s*.62, .10), (.085, .05, .09)), B) for s in (-1, 1)], .016, .01), 'button'); [Tb([(1.0+.12*i, s*.80, -.25+.0*i), (.95+.12*i, s*.70, -.52)], .012, 'p_8FA8AE', 4) for i in range(5) for s in (-1, 1)]; [Bx((.30*i-.4, s*.80, .22+.02*i), (.12, .02, .02), 'p_E4B23A', (0, 0, 0), .003) for i in range(3) for s in (-1, 1)]
group('whale', whale, .7)
def jellybell(): Lt([(0, .42), (.20, .40), (.38, .28), (.47, .08), (.48, -.04), (.42, -.08), (.38, 0), (.28, .18), (0, .28)], 'jelly', (0, 0, 0), 32); [Tb([(cos(a)*.40, sin(a)*.40, -.02), (cos(a)*.44, sin(a)*.44, -.35), (cos(a)*.34, sin(a)*.34, -.75)], .018, 'jelly', 5, taper=lambda t: 1-.7*t) for a in np.linspace(0, 2*pi, 11)[:-1]]
group('jellybell', jellybell)
def fishy():
    V = [(.5, 0, 0), (.15, 0, .19), (.15, .075, 0), (.15, 0, -.17), (.15, -.075, 0), (-.28, 0, .05), (-.28, 0, -.05), (-.52, 0, .19), (-.44, 0, 0), (-.52, 0, -.19)]; mesh_obj('f', V, [(0, 2, 1), (0, 3, 2), (0, 4, 3), (0, 1, 4), (1, 2, 5), (2, 6, 5), (2, 3, 6), (3, 4, 6), (4, 5, 6), (4, 1, 5), (5, 6, 8), (5, 8, 7), (6, 9, 8)], mt('fish'), True)
group('fish', fishy)
pathlib.Path('/home/claude/dc/game/public/models').mkdir(parents=True, exist_ok=True)
bpy.ops.export_scene.gltf(filepath='/home/claude/dc/game/public/models/kit.glb', export_format='GLB', export_yup=True, export_apply=False, export_materials='EXPORT', export_normals=True, export_texcoords=True, export_vertex_color='ACTIVE', export_all_vertex_colors=True, export_animations=False)
print('total', sum(len(o.data.polygons) for o in GROUPS)); bpy.ops.wm.save_as_mainfile(filepath='/home/claude/dc/out/kit.blend')
