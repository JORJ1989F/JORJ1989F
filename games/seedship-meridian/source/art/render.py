# Renders every planet at full size and packs it. Produced by Jack Orville Rose Jr
import os, subprocess, numpy as np, cv2, time, sys
OUT='../game/public/sky/'; rng=np.random.default_rng(1)
def go(p,md,W,H,S):
    f=f'/tmp/{p}_{md}.raw'; subprocess.run(['./world',p,md,str(W),str(H),str(S),f],check=True); a=np.fromfile(f,'<u2').reshape(H,W,3)[...,::-1]; subprocess.run(['rm',f]); return a
def to8(a): 
    n=rng.integers(0,257,a.shape[:2]+(1,),dtype=np.uint16); return np.minimum((a.astype(np.uint32)+n)>>8,255).astype(np.uint8)
def w(n,a,q): cv2.imwrite(OUT+n+'.webp',a,[cv2.IMWRITE_WEBP_QUALITY,q])
for p in ['moss','glass','isles','ice','ember','new']:
    t=time.time()
    if os.path.exists(OUT+p+'_g2k.webp'): continue
    w(p+'_oe',to8(go(p,'envo',512,256,4)),92); w(p+'_ge',to8(go(p,'envp',512,256,4)),92)
    a=go(p,'orbit',3840,2160,2); w(p+'_o4k',to8(a),90); w(p+'_o2k',to8(cv2.resize(a,(1920,1080),interpolation=cv2.INTER_AREA)),90)
    a=go(p,'pano',8192,1640,1); w(p+'_g4k',to8(a),88); w(p+'_g2k',to8(cv2.resize(a,(4096,820),interpolation=cv2.INTER_AREA)),88); print(p,round(time.time()-t),flush=True)
print('done',flush=True)
