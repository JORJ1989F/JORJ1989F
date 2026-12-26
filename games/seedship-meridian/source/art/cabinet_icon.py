# The game icon: a seed cabinet with a pair of sprouts in the open drawer. Produced by Jack Orville Rose Jr
import bpy, math, sys, os
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; S.render.engine = 'CYCLES'; S.cycles.samples = 160; S.cycles.use_denoising = True; S.render.resolution_x = S.render.resolution_y = 1024; S.render.film_transparent = True; S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Punchy'
oak = bpy.data.images.load(os.path.abspath('../game/public/ui/oak.jpg'))
def mat(n, col, rough=.5, metal=0, wood=0, coat=0, sss=0):
    m = bpy.data.materials.new(n); m.use_nodes = True; N = m.node_tree; b = N.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; b.inputs['Coat Weight'].default_value = coat; b.inputs['Subsurface Weight'].default_value = sss
    if wood:
        c = N.nodes.new('ShaderNodeTexCoord'); p = N.nodes.new('ShaderNodeMapping'); p.inputs['Scale'].default_value = (.42, .42, .42); t = N.nodes.new('ShaderNodeTexImage'); t.image = oak; t.projection = 'BOX'; t.projection_blend = .2; x = N.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = 1; x.inputs[7].default_value = (*col, 1); N.links.new(c.outputs['Object'], p.inputs[0]); N.links.new(p.outputs[0], t.inputs[0]); N.links.new(t.outputs[0], x.inputs[6]); N.links.new(x.outputs[2], b.inputs['Base Color'])
    return m
W1 = mat('case', (2.0, 1.35, .95), .62, wood=1); W2 = mat('front', (3.4, 2.3, 1.55), .40, wood=1, coat=.35); BR = mat('brass', (.95, .60, .18), .22, 1); CR = mat('cream', (1, .90, .68), .6); LF = mat('leaf', (.12, .50, .09), .35, coat=.4, sss=.15); ST = mat('stem', (.30, .62, .20), .45); SO = mat('soil', (.05, .03, .018), .95); IN = mat('in', (.05, .03, .02), .9); SM = mat('smoke', (.024, .028, .037), .5)
def box(x, y, z, sx, sy, sz, m, bev=.03):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z)); o = bpy.context.object; o.scale = (sx, sy, sz); bpy.ops.object.transform_apply(scale=True); o.data.materials.append(m)
    if bev: d = o.modifiers.new('b', 'BEVEL'); d.width = bev; d.segments = 3
    return o
# case, front faces -y
box(0, .1, 1.74, 3.66, 1.62, .24, W1); box(0, .1, -1.74, 3.66, 1.62, .24, W1); box(-1.64, .12, 0, .22, 1.46, 3.3, W1); box(1.64, .12, 0, .22, 1.46, 3.3, W1); box(0, .7, 0, 3.4, .12, 3.4, IN, 0); box(0, .12, 0, .13, 1.42, 3.4, W1); box(0, .12, 0, 3.4, 1.42, .13, W1)
for sx in (-1, 1): box(sx * 1.4, .1, -2.0, .42, .9, .34, BR, .06)
def drawer(x, z, out):
    y = -.62 - out; box(x, y, z, 1.42, .14, 1.42, W2, .045)
    if out: box(x - .62, y + out / 2 + .1, z - .1, .09, out + .3, 1.1, W1, .01); box(x + .62, y + out / 2 + .1, z - .1, .09, out + .3, 1.1, W1, .01); box(x, y + out / 2 + .1, z + .22, 1.2, out + .3, .2, SO, .02)
    box(x, y - .085, z + .16, .92, .05, .44, BR, .02); box(x, y - .115, z + .16, .80, .03, .33, CR, .005)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.17, location=(x, y - .24, z - .36), segments=40, ring_count=20); k = bpy.context.object; k.data.materials.append(BR); bpy.ops.object.shade_smooth(); bpy.ops.mesh.primitive_cylinder_add(radius=.08, depth=.2, location=(x, y - .12, z - .36), rotation=(math.pi / 2, 0, 0)); bpy.context.object.data.materials.append(BR)
for x in (-.8, .8):
    for z in (-.8, .8): drawer(x, z, 1.0 if x > 0 and z > 0 else 0)
def leaf(base, tip, w):
    b, t = Vector(base), Vector(tip); d = t - b; side = Vector((d.z, 0, -d.x)).normalized(); V = []; F = []; n = 18
    for i in range(n + 1):
        u = i / n; hw = w * math.sin(math.pi * min(1, u ** .75)) ** .85 if 0 < u < 1 else 0; c = b + d * u + Vector((0, -.35 * u * (1 - u), .30 * math.sin(u * math.pi)))
        for j in range(5): s = j / 2 - 1; V.append(c + side * hw * s + Vector((0, -.16 * abs(s) * hw / w, .10 * abs(s))))
    for i in range(n):
        for j in range(4): a = i * 5 + j; F.append((a, a + 1, a + 6, a + 5))
    m = bpy.data.meshes.new('l'); m.from_pydata(V, [], F); o = bpy.data.objects.new('l', m); S.collection.objects.link(o); m.materials.append(LF); s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = .07; q = o.modifiers.new('q', 'SUBSURF'); q.levels = q.render_levels = 2; [setattr(p, 'use_smooth', True) for p in m.polygons]
def stem(pts, r):
    c = bpy.data.curves.new('s', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 6; s = c.splines.new('NURBS'); s.points.add(len(pts) - 1); s.use_endpoint_u = True; s.order_u = 3
    for p, q in zip(s.points, pts): p.co = (*q, 1)
    o = bpy.data.objects.new('s', c); S.collection.objects.link(o); c.materials.append(ST)
Y = -1.15; stem([(.8, Y, .9), (.8, Y, 1.7), (.66, Y, 2.05)], .085); leaf((.66, Y, 2.0), (-.55, Y, 2.72), .46); leaf((.68, Y, 2.0), (1.75, Y, 2.95), .50)
def area(loc, e, size, col):
    bpy.ops.object.light_add(type='AREA', location=loc); l = bpy.context.object; l.data.energy = e; l.data.size = size; l.data.color = col; l.rotation_euler = (Vector((0, 0, .2)) - l.location).to_track_quat('-Z', 'Y').to_euler()
area((-4, -6, 6), 900, 3, (1, .93, .82)); area((5, -4, 1), 260, 4, (1, .62, .42)); area((1, 6, 3), 200, 3, (.6, 1, .7)); w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.5, .55, .62, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .55
cd = bpy.data.cameras.new('c'); c = bpy.data.objects.new('c', cd); S.collection.objects.link(c); S.camera = c; cd.type = 'ORTHO'; cd.ortho_scale = 5.55; c.location = (-2.6, -9, 3.3); c.rotation_euler = (Vector((.08, -.3, .42)) - c.location).to_track_quat('-Z', 'Y').to_euler()
S.render.filepath = os.path.abspath('../out/icon.png'); bpy.ops.render.render(write_still=True)
