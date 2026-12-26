# Portraits of the plush cast with real fur strands. Produced by Jack Orville Rose Jr
from lib import *
import plush, cast as CAST, sys
def to_mesh(name, d, mat):
    V, F, C = d; o = mesh_obj(name, V, F, mat, True); me = o.data; a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate([C, np.ones((len(C), 1))], 1).astype(np.float32).ravel()); return o
def cmat(name, rough=.8, sheen=0, bump=None, coat=0, metal=0, trans=0, gain=1):
    m, t, p, out = new_mat(name); a = t.n.new('ShaderNodeAttribute'); a.attribute_name = 'Col'; co = t.objco(); n = t.noise(co, 9, 6, .6)
    c = t.mix(t.ramp(n, [(.3, .25), (.7, 0)]), a.outputs['Color'], (.02, .015, .01)); t.l.new(c, p.inputs['Base Color']); p.inputs['Roughness'].default_value = rough; p.inputs['Sheen Weight'].default_value = sheen; p.inputs['Coat Weight'].default_value = coat; p.inputs['Metallic'].default_value = metal; p.inputs['Transmission Weight'].default_value = trans
    if bump == 'knit':
        w = t.n.new('ShaderNodeTexWave'); w.wave_type = 'BANDS'; w.bands_direction = 'Z'; w.inputs['Scale'].default_value = 26; w.inputs['Distortion'].default_value = 1.5; t.l.new(co, w.inputs[0]); w2 = t.n.new('ShaderNodeTexWave'); w2.bands_direction = 'X'; w2.inputs['Scale'].default_value = 30; w2.inputs['Distortion'].default_value = 1; t.l.new(co, w2.inputs[0])
        t.l.new(t.bump(t.math('MULTIPLY', w.outputs[1], w2.outputs[1]), .8, .012), p.inputs['Normal'])
    elif bump: t.l.new(t.bump(t.noise(co, bump, 8, .65), .35, .01), p.inputs['Normal'])
    return m
def fur(name, d, dens, L, rad=.0009, seed=0, droop=.25):
    V, F, C = d; r = np.random.default_rng(seed); a, b, c = V[F[:, 0]], V[F[:, 1]], V[F[:, 2]]; nn = np.cross(b-a, c-a); A = np.linalg.norm(nn, axis=1)/2; nn /= (2*A[:, None]+1e-12); n = int(A.sum()*dens)
    fi = r.choice(len(F), n, p=A/A.sum()); u, v = r.random(n), r.random(n); k = u+v > 1; u[k], v[k] = 1-u[k], 1-v[k]; w = np.stack([1-u-v, u, v], 1)
    p = (V[F[fi]]*w[..., None]).sum(1); col = (C[F[fi]]*w[..., None]).sum(1); N = nn[fi]
    vn = np.zeros_like(V); [np.add.at(vn, F[:, i], np.cross(b-a, c-a)) for i in range(3)]; vn /= np.linalg.norm(vn, axis=1, keepdims=True)+1e-9; N = (vn[F[fi]]*w[..., None]).sum(1)
    if (N*(p-V.mean(0))).sum(1).mean() < 0: N = -N
    q = np.sin(p*23+1.3)@np.array([[0, 1, .5], [.7, 0, 1], [1, .4, 0]]); swirl = q*.22+r.normal(0, .30, (n, 3)); ln = L*r.uniform(.55, 1.1, n)[:, None]; pts = np.zeros((n, 4, 3))
    for i in range(4): t = i/3; pts[:, i] = p+(N*t+swirl*t*t*.8+np.array([0, 0, -droop])*t*t)*ln
    h = bpy.data.hair_curves.new(name); h.add_curves([4]*n); h.attributes['position'].data.foreach_set('vector', pts.astype(np.float32).ravel())
    ra = h.attributes.get('radius') or h.attributes.new('radius', 'FLOAT', 'POINT'); ra.data.foreach_set('value', np.tile(np.array([1, .9, .6, .12])*rad, n).astype(np.float32)); ca = h.attributes.new('Col', 'FLOAT_COLOR', 'CURVE'); ca.data.foreach_set('color', np.concatenate([col*r.uniform(.72, 1.2, (n, 1)), np.ones((n, 1))], 1).astype(np.float32).ravel())
    o = link(bpy.data.objects.new(name, h)); m, t, pr, out = new_mat(name); at = t.n.new('ShaderNodeAttribute'); at.attribute_name = 'Col'; t.l.new(at.outputs['Color'], pr.inputs['Base Color']); pr.inputs['Roughness'].default_value = .62; pr.inputs['Specular IOR Level'].default_value = .25; pr.inputs['Sheen Weight'].default_value = .4; h.materials.append(m); return o
MATS = lambda: dict(fur=cmat('fur', .95, .3), oil=cmat('oil', .34, 0, 22, .35), velvet=cmat('velvet', .8, 1, 40), knit=cmat('knit', .95, .4, 'knit'), button=cmat('button', .12, 0, None, 1), eyes=cmat('eyes', .05, 0, None, 1), dots=cmat('dots', .5), boot=cmat('boot', .3, 0, 20, .4), felt=cmat('felt', .95, .5, 60), brass=cmat('brassc', .25, 0, 30, 0, 1), glass=cmat('glassc', .05, 0, None, 1, .2), strap=cmat('strap', .6, 0, 30), ivory=cmat('ivory', .3, 0, 30, .3))
def cast(kind, pose='rest', m=None, turn=0, head=(0, 0, 0), dens=260000, L=.026, at=(0, 0, 0), scale=1.0, tail=True):
    m = m or MATS(); root = link(bpy.data.objects.new(kind, None)); hd = link(bpy.data.objects.new(kind+'h', None)); hd.parent = root; hd.location = (0, .02, dict(sable=1.0, bib=1.0, hob=1.0, quill=1.0, mudge=.90)[kind]); hd.rotation_euler = head
    def put(parts, par, off=(0, 0, 0)):
        for k, d in parts.items():
            mk = 'knit' if (k == 'boot' and kind == 'mudge') else k; o = to_mesh(kind+k, d, m[mk]); o.parent = par; o.location = off
            if k == 'fur': f = fur(kind+'f%d' % len(bpy.data.objects), d, dens, L*(.72 if kind in ('walrus', 'puffin') else 1.0)); f.parent = par; f.location = off
            if k == 'velvet': f = fur(kind+'v%d' % len(bpy.data.objects), d, dens*1.3, L*.46, .0009, 5, .15); f.parent = par; f.location = off
            if k == 'knit' or mk == 'knit': f = fur(kind+'k%d' % len(bpy.data.objects), d, 30000, .012, .0006, 3, .1); f.parent = par; f.location = off
    put(getattr(CAST, 'head_'+kind)(), hd); put(CAST.bust(kind), root); Tl = None
    if Tl and tail: put(Tl(), root, (0, -.20, .30))
    root.rotation_euler = (0, 0, turn); root.location = at; root.scale = (scale,)*3; return root
def wings(kind):
    im = bpy.data.images.load(f'/home/claude/ao/out/wing_{kind}.png'); m, t, p, out = new_mat('wing'); n = t.n.new('ShaderNodeTexImage'); n.image = im; t.l.new(n.outputs[0], p.inputs['Base Color']); t.l.new(n.outputs[1], p.inputs['Alpha']); p.inputs['Roughness'].default_value = .9; p.inputs['Sheen Weight'].default_value = .8
    for sx in (-1, 1):
        N = 24; V = []; F = []; U = []
        for i in range(N+1):
            for j in range(N+1): u, v = i/N, j/N; V.append((sx*(.12+u*.95), -.16-.22*u-.10*sin(v*3.1), .70+(v-.5)*1.15+u*.12)); U.append((u, v))
        for i in range(N):
            for j in range(N): a = i*(N+1)+j; F.append((a, a+1, a+N+2, a+N+1))
        o = mesh_obj('w%d' % sx, V, F, m, True); uv = o.data.uv_layers.new(name='UV'); [setattr(uv.data[k], 'uv', U[l.vertex_index]) for k, l in enumerate(o.data.loops)]; o.rotation_euler = (0, 0, dict(sable=-.34, bib=.30)[kind])
def studio(col=(1, .62, .34), rim=(.35, .55, 1), key=1.0):
    area((1.7, 2.3, 2.4), (0, 0, .85), (1.2, 1.2), col, 150*key); area((-2.2, -1.2, 2.2), (0, 0, .9), (.9, 1.6), rim, 140); area((2.0, -1.8, 1.8), (0, 0, .9), (.7, 1.6), (1, .8, .5), 70); area((-2.0, 2.4, .9), (0, 0, .8), (2, 2), (.55, .66, 1), 60)
if __name__ == '__main__':
    kind, w, h, spp = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]); s = reset(); s.world.node_tree.nodes['Background'].inputs[0].default_value = (.02, .03, .06, 1) if s.world.node_tree and 'Background' in s.world.node_tree.nodes else (0, 0, 0, 1)
    cast(kind, dict(raccoon='hold').get(kind, 'rest'), None, dict(sable=-.34, hob=.34, quill=.42, bib=.30, mudge=.30)[kind], dict(sable=(.02, .08, .12), hob=(-.02, -.08, -.1), quill=(.0, -.08, -.14), bib=(0, .08, -.1), mudge=(.03, -.03, -.1))[kind])
    if kind in ('sable', 'bib'): wings(kind)
    studio(); cd = bpy.data.cameras.new('c'); c = link(bpy.data.objects.new('c', cd)); s.camera = c; c.location = (0, 3.6, 1.10); c.rotation_euler = (pi/2-.045, 0, pi); cd.lens = 98; cd.sensor_width = 36; cd.sensor_fit = 'HORIZONTAL' if w <= h else 'VERTICAL'; cd.sensor_height = 36
    s.render.resolution_x = w; s.render.resolution_y = h; s.render.film_transparent = True; s.cycles.samples = spp; im = s.render.image_settings; im.file_format = 'PNG'; im.color_mode = 'RGBA'; s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Medium High Contrast'; s.view_settings.exposure = float(sys.argv[5]) if len(sys.argv) > 5 else 0
    s.render.filepath = f'/home/claude/ao/out/port_{kind}.png'; bpy.ops.render.render(write_still=True)
