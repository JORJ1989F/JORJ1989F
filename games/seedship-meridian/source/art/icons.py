# Studio pictures of every animal and the crew, with real fur strands. Produced by Jack Orville Rose Jr
import sys, numpy as np
from lib import *
import beasts, portraits as P
def shoot(name, w, h, spp, out, yaw=.55, close=False):
    s = reset(); s.world.node_tree.nodes['Background'].inputs[0].default_value = (.05, .055, .06, 1); m = P.MATS(); root = link(bpy.data.objects.new(name, None)); lo = np.full(3, 9.); hi = -lo
    for i, (part, pv, fur, V, F, C, N, rough, kind) in enumerate(beasts.build(name, .72)):
        lo = np.minimum(lo, V.min(0)); hi = np.maximum(hi, V.max(0)); mk = {'eyes': 'eyes', 'button': 'button', 'brass': 'brass', 'glass': 'glass', 'knit': 'knit', 'glow': 'glow'}.get(kind, 'oil' if fur <= 0 else 'fur')
        if mk == 'glow' and 'glow' not in m: g, t, p, o_ = new_mat('glow'); a = t.n.new('ShaderNodeAttribute'); a.attribute_name = 'Col'; t.l.new(a.outputs['Color'], p.inputs['Base Color']); t.l.new(a.outputs['Color'], p.inputs['Emission Color']); p.inputs['Emission Strength'].default_value = 2; m['glow'] = g
        o = P.to_mesh(name+str(i), (V, F, C), m[mk]); o.parent = root
        if fur > .004: f = P.fur(name+'f%d' % i, (V, F, C), 170000, max(.012, fur*.72), .0010, i, .25); f.parent = root
        if kind == 'knit': f = P.fur(name+'k%d' % i, (V, F, C), 26000, .012, .0006, i, .1); f.parent = root
    root.rotation_euler = (0, 0, -yaw); P.studio((1, .80, .58), (.55, .85, .75), 1.35); H = hi[2]-lo[2]; W = max(hi[0]-lo[0], (hi[1]-lo[1])*.8); cz = (hi[2]+lo[2])/2; sz = max(H, W)*1.12
    if close: cz = .60; sz = .98
    cd = bpy.data.cameras.new('c'); c = link(bpy.data.objects.new('c', cd)); s.camera = c; D = 5; c.location = (0, D, cz+.45); c.rotation_euler = (pi/2-.09, 0, pi); cd.sensor_width = 36; cd.sensor_height = 36; cd.sensor_fit = 'VERTICAL' if h >= w else 'HORIZONTAL'; cd.lens = 36*D/sz
    s.render.resolution_x = w; s.render.resolution_y = h; s.render.film_transparent = True; s.cycles.samples = spp; im = s.render.image_settings; im.file_format = 'PNG'; im.color_mode = 'RGBA'; s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Medium High Contrast'; s.view_settings.exposure = .55; s.render.filepath = out; bpy.ops.render.render(write_still=True)
if __name__ == '__main__':
    import os
    names = sys.argv[1].split(','); 
    for n in names:
        o = f'../out/ico_{n}.png'
        if os.path.exists(o): continue
        crew = n in ('oma', 'pip', 'latch', 'latchface'); shoot(n, 520 if crew else 384, 640 if crew else 384, 48, o, dict(oma=-.45, pip=.45, latch=.5, latchface=.4).get(n, .6), crew); print(n, flush=True)
