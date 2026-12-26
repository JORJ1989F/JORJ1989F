# What the amber has caught: petals, leaves, twigs and a few seeds. Produced by Jack Orville Rose Jr
from orchard import *
s = reset(); r = np.random.default_rng(8); ms = Mesh(); mt = [scan('bark', 'knotted_pine_bark', .5), leafmat('leaf', 1.1), leafmat('flower', 1, .4)]
def pts(n, z=0): return np.stack([r.uniform(-7.8, 7.8, n), r.uniform(-.4, .4, n), r.uniform(-7.8, 7.8, n)], 1)
leafcards(ms, pts(230), r.normal(0, 1, (230, 3)), .52, r, 1, GOLD+GREEN); leafcards(ms, pts(150), np.stack([r.normal(0, .5, 150), -np.ones(150), r.normal(0, .5, 150)], 1), .42, r, 2, PINK, 'flower')
for i in range(60): p = pts(1)[0]; d = r.normal(0, 1, 3); d[1] *= .2; tubes(ms, wander(p, d, r.uniform(.4, 1.3), 8, r, .2), np.linspace(.03, .008, 9), 6, 0, 1, 1)
ms.obj('c', mt); area((-6, -14, 10), (0, 0, 0), (8, 8), (1, .95, .85), 2600); area((6, -10, -8), (0, 0, 0), (8, 8), (1, .7, .4), 900)
cd = bpy.data.cameras.new('c'); c = link(bpy.data.objects.new('c', cd)); c.location = (0, -20, 0); c.rotation_euler = (pi/2, 0, 0); cd.type = 'ORTHO'; cd.ortho_scale = 16; s.camera = c; s.render.resolution_x = s.render.resolution_y = 1400; s.render.film_transparent = True; s.cycles.samples = 24; im = s.render.image_settings; im.file_format = 'PNG'; im.color_mode = 'RGBA'; s.view_settings.view_transform = 'Standard'; s.render.filepath = '/home/claude/ao/out/caught.png'; bpy.ops.render.render(write_still=True)
