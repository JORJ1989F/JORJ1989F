# Mothglass models at real size: lamp cart, plush crew, moth bodies, boss parts, walls, pickups.
# Produced by Jack Orville Rose Jr
from lib import *
import plush
S = reset(); MT = {}
def mt(n):
    if n not in MT: m = bpy.data.materials.new(n); MT[n] = m
    return MT[n]
Bx = lambda c, s, m, rot=(0, 0, 0), b=.012: box(c, s, mt(m), rot, b)
Lt = lambda p, m, c=(0, 0, 0), seg=32, rot=(0, 0, 0), smooth=True, scale=1: lathe(p, mt(m), c, seg, rot, smooth=smooth, scale=scale)
Tb = lambda p, r, m, seg=8, closed=False, taper=None: tube(p, r, mt(m), seg, closed=closed, taper=taper)
def ring(c, R, r, m, ax='z', n=40, seg=8):
    f = dict(z=lambda a: (c[0]+R*cos(a), c[1]+R*sin(a), c[2]), y=lambda a: (c[0]+R*cos(a), c[1], c[2]+R*sin(a)), x=lambda a: (c[0], c[1]+R*cos(a), c[2]+R*sin(a)))[ax]; return Tb([f(2*pi*i/n) for i in range(n)], r, m, seg, True)
GROUPS = []
def group(name, fn, origin=(0, 0, 0), uv=1.0, decim=None):
    """build, bake modifiers, join, lay out UVs in metres"""
    before = set(bpy.data.objects); fn(); obs = [o for o in bpy.data.objects if o not in before]; dg = bpy.context.evaluated_depsgraph_get(); bm = bmesh.new(); mats = []; cl = bm.loops.layers.color.new('Col') if False else None
    col = bm.verts.layers.float_color.new('Col'); uvl = bm.loops.layers.uv.new('UVMap')
    for o in obs:
        if o.type not in ('MESH', 'CURVE') or o.hide_render: continue
        ev = o.evaluated_get(dg); me = bpy.data.meshes.new_from_object(ev); nb = len(bm.verts); nf = len(bm.faces); me.transform(o.matrix_world); hascol = 'Col' in me.color_attributes; tmp = bmesh.new(); tmp.from_mesh(me)
        if o.matrix_world.determinant() < 0: bmesh.ops.reverse_faces(tmp, faces=tmp.faces)
        tmp.to_mesh(me); tmp.free(); bm.from_mesh(me); bm.verts.ensure_lookup_table(); bm.faces.ensure_lookup_table(); idx = []
        for m in me.materials or [mt('iron')]:
            if m not in mats: mats.append(m)
            idx.append(mats.index(m))
        for f in bm.faces[nf:]: f.material_index = idx[min(f.material_index, len(idx)-1)]
        if not hascol:
            for v in bm.verts[nb:]: v[col] = (1, 1, 1, 1)
    bmesh.ops.triangulate(bm, faces=bm.faces)
    for f in bm.faces:   # box projection
        n = f.normal; a = max(range(3), key=lambda i: abs(n[i]))
        for l in f.loops: p = l.vert.co; l[uvl].uv = ((p.y, p.z) if a == 0 else (p.x, p.z) if a == 1 else (p.x, p.y)); l[uvl].uv *= uv
    me = bpy.data.meshes.new(name); bmesh.ops.translate(bm, vec=-Vector(origin), verts=bm.verts); bm.to_mesh(me); bm.free()
    for m in mats: me.materials.append(m)
    ca = me.color_attributes.get('Col')
    if ca: me.color_attributes.active_color = ca; me.color_attributes.render_color_index = me.color_attributes.find('Col')
    if name.split('_')[0] in ('body', 'larva', 'kite', 'shipback'): me.transform(Matrix.Rotation(-pi/2, 4, 'X') @ Matrix.Identity(4)) if False else me.transform(Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1))))
    for o in obs: bpy.data.objects.remove(o, do_unlink=True)
    o = link(bpy.data.objects.new(name, me)); GROUPS.append(o)
    if decim: 
        d = o.modifiers.new('d', 'DECIMATE'); d.ratio = decim; me2 = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); o.modifiers.clear(); o.data = me2
    print(name, len(o.data.polygons)); return o
# ---- the lamp cart ----------------------------------------------------------
def cart():
    for s in (-1, 1):
        Bx((0, s*.40, .30), (1.95, .09, .16), 'iron'); Bx((0, s*.455, .30), (1.8, .03, .05), 'brass')
        for x in (-.66, .66):
            Lt([(0, -.045), (.06, -.045), (.07, -.03), (.13, -.025), (.15, -.045), (.185, -.045), (.185, .025), (.215, .03), (.215, .045), (0, .045)], 'iron', (x, s*.38, .185), 28, (s*pi/2, 0, 0)); Lt([(0, -.09), (.045, -.09), (.055, -.05), (0, -.05)], 'brass', (x, s*.38, .185), 14, (s*pi/2, 0, 0))
            for k in range(5): a = k*2*pi/5; beam((x+.05*cos(a), s*.41, .185+.05*sin(a)), (x+.15*cos(a), s*.41, .185+.15*sin(a)), .024, mt('iron'), .004)
            Bx((x, s*.40, .41), (.18, .12, .10), 'iron'); Tb([(x-.17, s*.40, .37), (x-.1, s*.40, .43), (x, s*.40, .455), (x+.1, s*.40, .43), (x+.17, s*.40, .37)], .016, 'iron')
    for x in (-.66, .66): beam((x, -.38, .185), (x, .38, .185), .05, mt('iron'), .01)
    for i in range(9): Bx((-.88+i*.22, 0, .505), (.21, 1.0, .055), 'oak', b=.012)
    Bx((0, -.51, .50), (2.0, .045, .10), 'brass'); Bx((0, .51, .50), (2.0, .045, .10), 'brass')
    for x in (-1.0, 1.0): Bx((x, 0, .46), (.10, .72, .20), 'iron', b=.04); Lt([(0, 0), (.09, 0), (.10, .02), (.09, .06), (0, .07)], 'rubber', (x*1.03, 0, .46), 20, (0, pi/2*(1 if x > 0 else -1), 0))
    for x in (-.93, .93):  # rails and side lamps
        Tb([(x, -.42, .53), (x, -.42, .92), (x, -.34, 1.0), (x, .34, 1.0), (x, .42, .92), (x, .42, .53)], .022, 'brass'); Tb([(x, -.42, .76), (x, .42, .76)], .014, 'brass')
        Lt([(.05, 0), (.075, .02), (.075, .05), (.05, .06)], 'brass', (x, -.44, 1.0), 16); Lt([(.05, .06), (.062, .10), (.062, .19), (.045, .22)], 'lampglass', (x, -.44, 1.0), 16); Lt([(.075, .22), (.06, .26), (.02, .30), (.012, .33), (0, .33)], 'brass', (x, -.44, 1.0), 16)
        for k in range(4): a = k*pi/2+.78; beam((x+.066*cos(a), -.44+.066*sin(a), 1.05), (x+.066*cos(a), -.44+.066*sin(a), 1.23), .009, mt('brass'), 0)
    # pedestal, gears
    Lt([(.40, .53), (.40, .57), (.30, .60), (.22, .66), (.20, .80), (.24, .84), (.24, .88), (0, .88)], 'iron', (0, .16, 0), 32); ring((0, .16, .575), .36, .022, 'brass')
    for x in (-.30, .30): beam((x*.7, .16, .84), (x, .16, 1.28), .075, mt('iron'), .015, .12); Lt([(0, -.06), (.085, -.06), (.095, -.03), (.095, .03), (.085, .06), (0, .06)], 'brass', (x*1.06, .16, 1.30), 24, (0, pi/2, 0))
    for k in range(14): a = k*2*pi/14; Bx((.47+.13*cos(a), .10, .80+.13*sin(a)), (.035, .035, .035), 'brass', (0, -a, 0), .003)
    Lt([(0, -.016), (.125, -.016), (.125, .016), (0, .016)], 'brass', (.47, .10, .80), 28, (pi/2, 0, 0)); beam((.24, .10, .80), (.47, .10, .80), .03, mt('iron'), .004)
    Bx((-.62, .22, .68), (.42, .34, .28), 'oak', b=.02); Bx((-.62, .22, .83), (.45, .37, .03), 'brass', b=.008); Bx((-.62, .035, .70), (.10, .02, .10), 'brass', b=.006)
def gun():   # origin at the trunnion, muzzle up
    Lt([(0, -.52), (.10, -.52), (.13, -.49), (.13, -.44), (.20, -.42), (.24, -.36), (.255, -.26), (.255, -.10), (.23, -.05), (.23, .08), (.255, .10), (.255, .14), (.225, .17), (.205, .42), (.24, .45), (.24, .50), (.28, .54), (.33, .66), (.345, .74), (.345, .80), (.30, .82), (.29, .76), (.18, .52), (0, .50)], 'brass', seg=48)
    for h, r in ((-.33, .262), (-.13, .264), (.12, .268), (.475, .252)): ring((0, 0, h), r, .016, 'iron')
    for k in range(8): a = k*pi/4+pi/8; Bx((.248*cos(a), .248*sin(a), -.23), (.012, .10, .12), 'lampglass', (0, 0, a), .004)
    for k in range(12): a = k*pi/6; Lt([(0, 0), (.018, 0), (.014, .012), (0, .016)], 'brass', (.252*cos(a), .252*sin(a), .12), 8, (0, pi/2, a))
    for i in range(6): r0, r1 = .045+i*.042, .045+(i+1)*.042; Lt([(r0, .735+.0*i), (r1, .775-.018*i*.2), (r1, .72), (r0, .70)], 'lens', seg=40, smooth=False)
    Lt([(0, .80), (.03, .79), (.045, .755), (.045, .70), (0, .70)], 'lens', seg=24)
    for k in range(4): a = k*pi/2+pi/4; beam((.0, 0, .80), (.31*cos(a), .31*sin(a), .81), .014, mt('brass'), .002)
    for s in (-1, 1): Tb([(s*.16, -.20, -.30), (s*.21, -.33, -.34), (s*.22, -.42, -.40), (s*.22, -.50, -.40)], .020, 'iron'); Lt([(0, 0), (.032, 0), (.036, .05), (.030, .12), (0, .13)], 'oak', (s*.22, -.47, -.40), 14, (pi/2, 0, 0))
    Lt([(0, 0), (.055, 0), (.06, .02), (.05, .03), (0, .03)], 'lampglass', (0, -.262, -.02), 20, (pi/2, 0, 0)); ring((0, -.268, -.02), .06, .010, 'brass', 'y', 24, 6)
group('cart', cart); group('gun', gun)
# ---- plush crew -------------------------------------------------------------
def put(parts, off=(0, 0, 0), kind=''):
    for k, (V, F, C) in parts.items():
        nm = {'oil': 'velvet' if kind == 'raccoon' else 'oil', 'eyes': 'button', 'glass': 'gogglass', 'dots': 'button', 'strap': 'boot'}.get(k, k); o = mesh_obj(k, V, F, mt(nm), True); a = o.data.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate([C, np.ones((len(C), 1))], 1).astype(np.float32).ravel()); o.location = off; bpy.context.view_layer.update()
for kd in ('fox', 'puffin', 'raccoon'):
    H, Tl = plush.KINDS[kd]; group(kd+'_head', lambda: put(H(), kind=kd), uv=4, decim=.42); group(kd+'_body', lambda: put(plush.body(kd, 'drive'), kind=kd), uv=4, decim=.42)
    if Tl: group(kd+'_tail', lambda: put(Tl()), uv=4, decim=.42)
# ---- moth bodies: length 1 along y, head at +y ------------------------------
def antenna(s, m='lead', L=.42, w=.34, comb=.085):
    P = [(s*(.035+w*t**.8), .40+L*(t-.30*t*t), .05+.07*t) for t in np.linspace(0, 1, 9)]; Tb(P, .0085, m, 5, taper=lambda t: 1-.6*t)
    for i in range(2, 15):
        t = i/15; p = Vector((s*(.035+w*t**.8), .40+L*(t-.30*t*t), .05+.07*t)); ln = comb*sin(pi*min(1, t*1.05))**.7
        for q in (-1, 1): Tb([p, p+Vector((s*.35*ln+q*ln*.55, ln*(.55-.55*q), .01))], .0034, m, 3)
def bodyf(fat=1.0, spikes=0, slim=1.0):
    def f():
        r = fat*.085
        Lt([(0, -.02), (r*.7, 0), (r*1.30, .06), (r*1.42, .14), (r*1.25, .22), (r*.75, .28), (0, .30)], 'lead', (0, .10, 0), 20, (-pi/2, 0, 0))
        for i in range(5): Lt([(r*(1.32-.05*i)*sin(q)+.004, .03+i*.05+.030*cos(q)) for q in np.linspace(.2, pi-.2, 7)], 'lead', (0, .10, 0), 20, (-pi/2, 0, 0))
        n = 6
        for i in range(n):   # glass beads for a tail
            t = i/(n-1); q = r*(1.18-.72*t**1.3); y = .08-.105*slim*i; Lt([(q*sin(a), q*.82*cos(a)) for a in np.linspace(0, pi, 11)], 'bead', (0, y, 0), 18, (-pi/2, 0, 0)); ring((0, y-.052*slim, 0), q*.86, .012, 'lead', 'y', 18, 5)
        Lt([(0, 0), (.02, .0), (.012, .06), (0, .10)], 'lead', (0, .08-.105*slim*(n-1)-.05, 0), 8, (pi/2, 0, 0))
        Lt([(r*.92*sin(a), r*.85*cos(a)) for a in np.linspace(0, pi, 12)], 'lead', (0, .415, .01), 20)
        for s in (-1, 1): Lt([(.040*fat*sin(a), .040*fat*cos(a)) for a in np.linspace(0, pi, 10)], 'eye', (s*.062*fat, .445, .045), 16); antenna(s)
        for s in (-1, 1):
            for i in range(3): Tb([(s*r*.6, .30-.07*i, .05), (s*(r+.07), .34-.10*i, .11), (s*(r+.10), .28-.12*i, .15)], .0075, 'lead', 4)
        for k in range(spikes): a = k*2*pi/spikes; Lt([(0, 0), (.028, 0), (0, .16)], 'bead', (r*1.1*cos(a), .22, r*1.1*sin(a)), 6, (0, pi/2-a, 0), False)
    return f
group('body_a', bodyf(), decim=.42); group('body_b', bodyf(.72, 0, 1.25), decim=.42); group('body_c', bodyf(1.45, 0, .95), decim=.42); group('body_d', bodyf(1.05, 7), decim=.42)
# ---- boss parts --------------------------------------------------------------
def wheel():   # Saltwing carries a ship's wheel
    ring((0, 0, 0), .62, .055, 'oak', 'y', 60, 10); ring((0, 0, 0), .62, .018, 'brass', 'y', 60, 6); ring((0, -.05, 0), .55, .016, 'brass', 'y', 60, 6)
    for k in range(8):
        a = k*pi/4; Tb([(cos(a)*q, 0, sin(a)*q) for q in (.14, .30, .45, .62, .74, .84, .90)], .034, 'oak', 8, taper=lambda t: [1.0, 1.25, .8, 1.1, .75, 1.15, .7][int(t*6)])
    Lt([(0, -.10), (.13, -.10), (.17, -.05), (.17, .05), (.13, .10), (0, .10)], 'brass', (0, 0, 0), 28, (pi/2, 0, 0)); Lt([(0, 0), (.07, 0), (.06, .05), (0, .07)], 'bead', (0, -.10, 0), 20, (pi/2, 0, 0))
group('wheel', wheel)
def pipes():   # the Choir sings through these
    for i in range(7):
        x = -.33+i*.11; h = .55+.42*sin(pi*(i+.5)/7); Lt([(.028, 0), (.036, .05), (.046, .12), (.046, h), (.040, h), (.040, .13), (0, .13)], 'brass', (x, 0, 0), 16); Bx((x, -.044, .145), (.05, .02, .035), 'lead', b=.004)
    Bx((0, 0, -.02), (.84, .14, .10), 'oak', b=.02); Bx((0, -.06, .32), (.80, .03, .05), 'oak', b=.01)
group('pipes', pipes)
def larva_seg():
    Lt([(.0, -.40), (.20, -.38), (.40, -.24), (.50, 0), (.40, .24), (.20, .38), (0, .40)], 'segglass', (0, 0, 0), 10, (-pi/2, 0, 0), False)
    for h, r in ((-.24, .41), (0, .515), (.24, .41)): ring((0, h, 0), r, .030, 'lead', 'y', 30, 6)
    for k in range(10): a = 2*pi*k/10; Tb([(cos(a)*r, h, sin(a)*r) for h, r in ((-.38, .20), (-.24, .405), (0, .505), (.24, .405), (.38, .20))], .020, 'lead', 5)
    for s in (-1, 1):
        Lt([(0, 0), (.055, 0), (.04, .10), (0, .30)], 'ice', (s*.47, 0, .10), 7, (0, s*1.15, 0), False); Tb([(s*.42, .10, -.12), (s*.62, .14, -.22), (s*.66, .16, -.40)], .026, 'lead', 6, taper=lambda t: 1-.6*t)
def larva_head():
    Lt([(0, -.42), (.30, -.36), (.52, -.12), (.55, .10), (.42, .34), (.18, .46), (0, .48)], 'segglass', (0, 0, 0), 12, (-pi/2, 0, 0), False); ring((0, -.05, 0), .555, .035, 'lead', 'y', 36, 6); ring((0, .25, 0), .49, .032, 'lead', 'y', 36, 6)
    for k in range(12): a = 2*pi*k/12; Tb([(cos(a)*r, h, sin(a)*r) for h, r in ((-.36, .30), (-.12, .525), (.10, .555), (.34, .425), (.46, .18))], .022, 'lead', 5)
    for s in (-1, 1):
        for q, (x, y, z, r) in enumerate(((.26, .30, .30, .115), (.42, .16, .24, .075), (.13, .42, .22, .06))): Lt([(r*sin(a), r*cos(a)) for a in np.linspace(0, pi, 12)], 'eye', (s*x, y, z), 18); ring((s*x, y, z), r*1.02, .014, 'lead', 'z', 20, 5)
        Tb([(s*.20, .42, -.05), (s*.34, .62, -.02), (s*.26, .80, .02), (s*.10, .86, .03)], .055, 'lead', 8, taper=lambda t: 1-.8*t); Tb([(s*.24, .1, .45), (s*.40, .16, .80), (s*.62, .10, 1.0)], .035, 'ice', 6, taper=lambda t: 1-.85*t)
group('larva_seg', larva_seg); group('larva_head', larva_head)
def shipback():   # the wreck the Emperor wears
    P = hull_(3.4, 1.0, .72)
    for i in range(3, 36, 3): Tb([(P[i, k, 1], -P[i, k, 0]*1.0, P[i, k, 2]) for k in range(0, 29, 2)], .032, 'oakdark', 6)
    Tb([(0, -P[i, 14, 0], P[i, 14, 2]) for i in range(1, 39)], .05, 'oakdark', 8)
    for sg in (0, -1):
        for q in (0, 3, 6): Tb([(P[i, sg-q if sg else q, 1], -P[i, sg-q if sg else q, 0], P[i, sg-q if sg else q, 2]) for i in range(2, 38)], .026, 'oakdark', 6)
    for y, h in ((-.5, 1.5), (.7, 1.25)): Tb([(0, y, .15), (.10, y, .15+h*.6), (.32, y+.05, .15+h)], .045, 'oakdark', 8, taper=lambda t: 1-.5*t); Tb([(-.55, y, .15+h*.55), (.70, y+.05, .15+h*.70)], .025, 'oakdark', 6)
    r = random.Random(3)
    for i in range(16): Tb([(r.uniform(-.4, .4), r.uniform(-1.4, 1.4), .72), (r.uniform(-.5, .5), r.uniform(-1.2, 1.2), 1.3)], .006, 'rope', 3)
def hull_(L, B, H):
    import types; g = {}; src = open('scenes.py').read(); a = src.index('def hull('); b = src.index('def ship('); exec('import numpy as np, math\nfrom math import *\n'+src[a:b], g); return g['hull'](L, B, H)
group('shipback', shipback)
def kite():   # Vesper's glass kite (wings are added in the game)
    Tb([(0, -1.15, 0), (0, -.4, -.05), (0, .5, -.03), (0, 1.05, .05)], .035, 'oak', 8); Tb([(-.5, .30, .02), (0, .34, .04), (.5, .30, .02)], .028, 'oak', 8)
    for s in (-1, 1): Tb([(s*.02, .30, .02), (s*.10, 0, -.34), (s*.03, -.30, -.03)], .018, 'brass', 6); Tb([(s*.10, 0, -.34), (s*.14, -.05, -.10)], .012, 'brass', 5); Tb([(0, -1.1, 0), (s*.42, -1.32, .02), (0, -1.0, 0)], .016, 'oak', 6)
    Bx((0, -.02, -.33), (.42, .36, .045), 'oak'); Bx((0, .16, -.20), (.40, .04, .26), 'strap')
    Lt([(0, 0), (.09, 0), (.11, .04), (.11, .14), (.08, .18), (0, .18)], 'brass', (0, .98, .0), 20, (-pi/2, 0, 0)); Lt([(0, 0), (.08, 0), (.05, .05), (0, .06)], 'lampglass', (0, 1.16, 0), 20, (-pi/2, 0, 0))
group('kite', kite)
# ---- pickups ------------------------------------------------------------------
def lensring(): 
    ring((0, 0, 0), .40, .050, 'brass', 'y', 44, 10); ring((0, -.03, 0), .345, .014, 'iron', 'y', 44, 6)
    for k in range(8): a = k*pi/4+.39; Lt([(0, 0), (.035, 0), (.028, .03), (0, .04)], 'brass', (.40*cos(a), -.045, .40*sin(a)), 10, (pi/2, 0, 0))
    Lt([(.045, .46), (.045, .50), (.02, .52), (0, .52)], 'brass', (0, 0, 0), 12)
group('lensring', lensring)
def glassdisc(): Lt([(0, -.075), (.12, -.068), (.22, -.048), (.35, 0), (.22, .048), (.12, .068), (0, .075)], 'pick', (0, 0, 0), 36, (pi/2, 0, 0))
group('glassdisc', glassdisc)
def beaconlens():
    for i in range(7): z = -.36+i*.12; r = .36*math.sqrt(max(.05, 1-(z/.50)**2)); Lt([(r-.05, z-.055), (r+.03, z), (r-.05, z+.055)], 'lens', seg=36, smooth=False)
    Lt([(.10*sin(a), .20*cos(a)) for a in np.linspace(0, pi, 12)], 'flame', seg=16)
    for k in range(8): a = k*pi/4; Tb([(cos(a)*(.38*math.sqrt(max(.03, 1-(z/.50)**2))+.02), sin(a)*(.38*math.sqrt(max(.03, 1-(z/.50)**2))+.02), z) for z in np.linspace(-.44, .44, 9)], .015, 'brass', 5)
    for z, r in ((-.45, .16), (.45, .16)): Lt([(0, z-.04), (r+.05, z-.04), (r+.07, z), (r+.05, z+.04), (0, z+.04)], 'brass', seg=28)
group('beaconlens', beaconlens)
# ---- hanging things and hazards -------------------------------------------------
def iceblock():
    rock((0, 0, 0), (.62, .5, .74), mt('ice'), 5, 4, .30, 1.0, True); 
    for a in (0, pi/2): Tb([(.68*cos(t)*cos(a), .56*cos(t)*sin(a), .80*sin(t)) for t in np.linspace(0, 2*pi, 25)], .032, 'rope', 6)
    ring((0, 0, .92), .12, .03, 'iron', 'y', 20, 6)
group('iceblock', iceblock)
def hook(): Tb([(0, 0, 1.4), (0, 0, .35)], .03, 'rope', 6); Lt([(0, .38), (.09, .36), (.12, .28), (.12, .12), (.05, .06), (0, .06)], 'iron', seg=16); Tb([(0, 0, .1), (0, 0, -.02), (.10, 0, -.12), (.06, 0, -.24), (-.05, 0, -.23), (-.10, 0, -.12)], .034, 'iron', 8, taper=lambda t: 1-.5*t)
group('hook', hook)
def chain():
    for i in range(8): ring((0, 0, i*.125), .045, .014, 'iron', 'y' if i % 2 else 'x', 14, 5)
group('chain', chain)
def icicleb(): Lt([(0, 0), (.20, 0), (.19, -.12), (.14, -.42), (.09, -.80), (.045, -1.2), (0, -1.55)], 'ice', seg=10); Lt([(0, .02), (.08, 0), (.05, -.4), (0, -.8)], 'ice', (.17, .03, 0), 8); Lt([(0, .02), (.07, 0), (.04, -.3), (0, -.6)], 'ice', (-.16, -.03, 0), 8)
group('icicle', icicleb)
def dockbell(): Lt([(0, .40), (.08, .40), (.14, .36), (.17, .26), (.19, .12), (.26, .0), (.27, -.03), (.23, -.03), (.15, .10), (.12, .25), (0, .32)], 'brass', seg=36); Lt([(0, -.02), (.045, -.05), (.05, -.10), (0, -.14)], 'iron', seg=14); Tb([(0, 0, .3), (0, 0, -.08)], .012, 'iron', 5); ring((0, 0, .45), .06, .018, 'iron', 'y', 16, 6); ring((0, 0, .03), .262, .010, 'brass', 'z', 36, 5)
group('dockbell', dockbell)
def secretlamp():
    Lt([(0, -.26), (.15, -.26), (.17, -.22), (.12, -.17), (0, -.17)], 'brass', seg=20); Lt([(.095, -.17), (.125, -.06), (.125, .06), (.08, .17)], 'secretglass', seg=20); Lt([(.13, .17), (.10, .23), (.04, .27), (0, .28)], 'brass', seg=20); ring((0, 0, .34), .07, .012, 'iron', 'y', 18, 5)
    for k in range(4): a = k*pi/2; Tb([(cos(a)*.10, sin(a)*.10, -.17), (cos(a)*.14, sin(a)*.14, 0), (cos(a)*.10, sin(a)*.10, .17)], .010, 'iron', 5)
group('secretlamp', secretlamp)
def biglens():   # the turning lens in the Lantern Room
    ring((0, 0, 0), 1.0, .07, 'brass', 'y', 72, 10); ring((0, 0, 0), .80, .02, 'brass', 'y', 72, 6); ring((0, 0, 0), .40, .02, 'brass', 'y', 48, 6)
    for i in range(9): r0 = .10+i*.095; Lt([(r0, -.03), (r0+.095, .06-.004*i), (r0+.095, -.05), (r0, -.05)], 'lens', (0, 0, 0), 64, (pi/2, 0, 0), False)
    Lt([(0, .11), (.06, .10), (.10, .05), (.10, -.05), (0, -.05)], 'lens', (0, 0, 0), 28, (pi/2, 0, 0))
    for k in range(6): a = k*pi/3; beam((.12*cos(a), 0, .12*sin(a)), (.97*cos(a), 0, .97*sin(a)), .035, mt('brass'), .006)
group('biglens', biglens)
# ---- the parapet that carries the rail, one 4 m piece for each place --------------
def rail(top=0):
    for y in (-.38, .38): Bx((0, y, -.045), (4, .055, .05), 'steel', b=.012); Bx((0, y, -.10), (4, .025, .07), 'iron', b=.004); Bx((0, y, -.135), (4, .13, .02), 'iron', b=.004)
    for i in range(8): Bx((-1.75+i*.5, 0, -.165), (.20, 1.15, .07), 'oakdark', b=.015)
def snowtop(y0, y1, z, seed, amp=.10, mat='snow'):
    n1, n2 = 90, 22; X, Y = np.meshgrid(np.linspace(-2, 2, n1), np.linspace(y0, y1, n2), indexing='ij'); per = lambda q: np.sin(q*pi/2); f = .5+.25*np.sin(X*pi/2*3+seed)+.25*np.sin(X*pi/2*5+seed*2+Y*4); v = (Y-y0)/(y1-y0); e = np.clip(np.minimum(v, 1-v)/.22, 0, 1)**.5; grid_mesh('snow', np.stack([X, Y, z-.02+(.05+amp*f)*e], 2), mt(mat), True)
def wall(kind):
    def f():
        rail(); sd = dict(quay=1, chapel=2, icearch=3, blacksea=4, lantern=5)[kind]; r = random.Random(sd); st = dict(quay='granite', chapel='limestone', icearch='granite', blacksea='hullplate', lantern='oak')[kind]
        Bx((0, .1, -.27), (4, 1.7, .14), st, b=.03)
        if kind in ('quay', 'chapel', 'icearch'):
            for i in range(4): Bx((-1.5+i, -.78, -.30), (.985, .28, .20), st, (0, 0, r.uniform(-.008, .008)), .03)
            for i in range(3): Bx((-1.333+i*1.333, -.70, -1.42), (1.32, .30, .30), st, b=.035)
            for x in (-2, -1, 0, 1, 2): Bx((x, -.74, -.85), (.24 if abs(x) < 2 else .24, .30, .92), st, b=.03)
        elif kind == 'blacksea':
            Bx((0, -.80, -.32), (4, .12, .16), 'iron', b=.02); Bx((0, -.80, -1.40), (4, .12, .26), 'iron', b=.02)
            for x in (-2, -1, 0, 1, 2):
                Bx((x, -.80, -.85), (.20, .10, 1.0), 'hullplate', b=.02)
                for z in (-.45, -.65, -.85, -1.05, -1.25):
                    for q in (-.06, .06): Lt([(0, 0), (.020, 0), (.014, .014), (0, .018)], 'iron', (x+q, -.85, z), 8, (pi/2, 0, 0))
        else:
            Bx((0, -.80, -.33), (4, .20, .15), 'oak', b=.03); Bx((0, -.905, -.33), (4, .02, .04), 'brass', b=.006); Bx((0, -.78, -1.40), (4, .22, .26), 'oak', b=.03)
            for x in (-2, -1, 0, 1, 2): Bx((x, -.79, -.85), (.20, .16, .92), 'oak', b=.025); Bx((x, -.875, -.85), (.10, .02, .74), 'brass', b=.008); 
        if kind != 'lantern': snowtop(-.94, -.52, -.215 if kind != 'blacksea' else -.25, sd, .09 if kind != 'blacksea' else .04); snowtop(.50, .95, -.20, sd+3, .10)
        if kind in ('quay', 'icearch', 'blacksea'):
            for i in range(36 if kind != 'icearch' else 60): x = r.uniform(-1.98, 1.98); L = r.uniform(.05, .22)*(1.6 if kind == 'icearch' else 1); Lt([(0, 0), (.016, 0), (.009, -L*.5), (0, -L)], 'ice', (x, -.925 if kind != 'blacksea' else -.862, -.39), 6)
    return f
for k in ('quay', 'chapel', 'icearch', 'blacksea', 'lantern'): group('wall_'+k, wall(k), uv=1)
bpy.ops.object.select_all(action='DESELECT') if bpy.context.view_layer.objects.active else None
import pathlib; pathlib.Path('/home/claude/mg/game/public/models').mkdir(parents=True, exist_ok=True)
bpy.ops.export_scene.gltf(filepath='/home/claude/mg/game/public/models/kit.glb', export_format='GLB', export_yup=True, export_apply=False, export_materials='EXPORT', export_normals=True, export_texcoords=True, export_vertex_color='ACTIVE', export_all_vertex_colors=True, export_animations=False)
print('total tris', sum(len(o.data.polygons) for o in GROUPS))
