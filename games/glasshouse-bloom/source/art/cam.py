# solve the play camera: field x +-12, y 0..15 inside 16:9
import numpy as np, math
def proj(p,cam,pitch,f,asp):
    d=np.array(p)-cam; c,s=math.cos(pitch),math.sin(pitch)
    fwd=np.array([0,c,-s]); up=np.array([0,s,c]); z=d@fwd
    return d[0]/z/f/asp, d@up/z/f
for pd in (50,54,58):
  for fv in (24,28,32):
    p=math.radians(pd); f=math.tan(math.radians(fv/2))
    best=None
    for D in np.arange(20,60,.25):
      for ty in np.arange(5,10,.1):
        cam=np.array([0,ty,0])-D*np.array([0,math.cos(p),-math.sin(p)])
        pts=[proj((12.6,-.9,0),cam,p,f,16/9),proj((12.6,15,0),cam,p,f,16/9)]
        if max(abs(pts[0][0]),abs(pts[1][0]))<=.985 and pts[0][1]>=-.93 and pts[1][1]<=.80: best=(D,ty,pts,cam);break
      if best:break
    if best: print(pd,fv,best)
