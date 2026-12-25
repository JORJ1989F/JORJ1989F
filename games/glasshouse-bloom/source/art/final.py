import sys,time,os; sys.path.insert(0,'/home/claude/gb/bl')
import lib,zones; from lib import *
O='/home/claude/gb/plates/'; os.makedirs(O,exist_ok=True)
z,v=sys.argv[1:3]
if os.path.exists(f'{O}{z}_{v}.png'): sys.exit()
reset()
c=getattr(zones,z)(night='n' in v,wreck='w' in v); W=3840 if 'n' in v else 3840
setup(W,W*9//20,8,exposure=c.get('exp',0)); s=bpy.context.scene
if 'w' not in v: envmap(f'{O}{z}_{v}.hdr',w=768,spp=40)
else: s.render.use_border=True; s.render.use_crop_to_border=True; s.render.border_min_x=0; s.render.border_max_x=1; s.render.border_min_y=.64; s.render.border_max_y=1
playcam(1.05,c['fstop'],c['focus']); render(f'{O}t_{z}_{v}.png'); os.rename(f'{O}t_{z}_{v}.png',f'{O}{z}_{v}.png')
