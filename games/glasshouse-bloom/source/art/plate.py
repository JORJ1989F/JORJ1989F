import sys,time; sys.path.insert(0,'/home/claude/gb/bl')
import lib,zones; from lib import *
a=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]
z,var,w,spp,out=a[0],a[1],int(a[2]),int(a[3]),a[4]; env=len(a)>5
t=time.time(); reset(); c=getattr(zones,z)(night='n' in var,wreck='w' in var); print('built',time.time()-t)
setup(w,int(w*9/20),spp,exposure=c.get('exp',0),look=c.get('look','AgX - Medium High Contrast'))
if env: envmap(a[5])
playcam(1.05,c['fstop'],c['focus']); render(out); print('done',time.time()-t)
