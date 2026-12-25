# Workbench War. Produced by Jack Orville Rose Jr. Packs surface detail into one strip: color variation in RGB, height in alpha.
import cv2, glob, numpy as np
S=512; ph=lambda n,k:cv2.imread(glob.glob(f'/home/claude/ph/textures-*/{n}/1k/{n}_{k}_1k.jpg')[0])
rng=np.random.default_rng(5)
def fbm(sz,o=6,p=.55,base=4):
    a=np.zeros((sz,sz),np.float32); w=1; t=0
    for i in range(o):
        n=base*2**i
        if n>sz: break
        g=rng.random((n,n)).astype(np.float32); g=np.pad(g,2,'wrap'); u=cv2.resize(g,None,fx=sz/n,fy=sz/n,interpolation=cv2.INTER_CUBIC); k=int(2*sz/n); a+=w*u[k:k+sz,k:k+sz]; t+=w; w*=p
    a/=t; return (a-a.min())/(a.max()-a.min())
def scratch(sz,n,L=90):
    m=np.zeros((sz*3,sz*3),np.uint8)
    for _ in range(n):
        x,y=rng.integers(0,sz,2); a=rng.random()*6.28; l=rng.random()**2*L+6; c=int(rng.integers(60,255))
        for ox in(0,sz,2*sz):
            for oy in(0,sz,2*sz): cv2.line(m,(int(x+ox),int(y+oy)),(int(x+ox+np.cos(a)*l),int(y+oy+np.sin(a)*l)),c,1,cv2.LINE_AA)
    return m[sz:2*sz,sz:2*sz].astype(np.float32)/255
def photo(n,sat=.8,con=1.,dk='diff',sz=1024):
    c=ph(n,dk).astype(np.float32); d=glob.glob(f'/home/claude/ph/textures-*/{n}/1k/{n}_disp_1k.jpg'); h=cv2.imread(d[0],0) if d else cv2.cvtColor(c.astype(np.uint8),cv2.COLOR_BGR2GRAY)
    c=cv2.resize(c,(S,S),interpolation=cv2.INTER_AREA); m=c.reshape(-1,3).mean(0); q=c/m; g=q.mean(2,keepdims=True); q=g+(q-g)*sat; q=1+(q-1)*con; h=cv2.resize(h,(S,S),interpolation=cv2.INTER_AREA).astype(np.float32); h=(h-h.min())/(h.max()-h.min()+1e-6); return np.clip(q*.5,0,1),h
def flat(v,h): v=np.repeat(v[...,None],3,2) if v.ndim==2 else v; return np.clip(v,0,1),np.clip(h,0,1)
n1=fbm(S); n2=fbm(S,7,.7,8); n3=fbm(S,5,.8,32); sc=scratch(S,420); sc2=scratch(S,90,260)
L=[]
L.append(flat(.5+(n1-.5)*.22-sc*.10+sc2*.12, .5+(n2-.5)*.35-sc*.35-sc2*.4))        # 0 worn metal
L.append(photo('fine_grained_wood',.8,1.3,'col'))                                     # 1 dark wood
L.append(photo('coated_pine',.9,.95))                                                 # 2 pine
L.append(photo('rough_wood',.7,1.0))                                                  # 3 old timber
L.append(photo('plywood',.9,1.2))                                                     # 4 ply
sp=(n3>.62).astype(np.float32); sp=cv2.GaussianBlur(sp,(0,0),1.2); L.append(flat(.52-sp*.2+(n1-.5)*.2,.6-sp*.5+(n2-.5)*.3)) # 5 cork, grit
L.append(photo('poly_wool_herringbone',.3,1.0))                                       # 6 cloth
L.append(flat(.5+(n2-.5)*.12+(n3-.5)*.07,.5+(n3-.5)*.35))                             # 7 card, paper, plastic
L.append(flat(.5+(n1-.5)*.3+(n3-.5)*.12,.5+(n3-.5)*.7+(n2-.5)*.4))                    # 8 cast iron, sugar
L.append(photo('rust_coarse_01',.9,1.1))                                              # 9 rust
L.append(photo('knitted_fleece',.4,1.0))                                              # 10 felt
br=np.pad(rng.random((S,S)).astype(np.float32),128,'wrap'); br=cv2.GaussianBlur(br,(0,0),sigmaX=26,sigmaY=.6)[128:-128,128:-128]; br=(br-br.min())/(br.max()-br.min()); L.append(flat(.5+(br-.5)*.22-sc*.06,br)) # 11 brushed
out=np.concatenate([np.dstack([c,h]) for c,h in L],0); cv2.imwrite('public/tex/layers.webp',(out*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,90])
g=np.dstack([fbm(S,7,.62,4),fbm(S,6,.75,16),scratch(S,260,60)*.7+scratch(S,40,220)*.3]); cv2.imwrite('public/tex/noise.webp',(np.clip(g,0,1)*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,92]); print(out.shape)
