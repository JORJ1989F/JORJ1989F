# Cathedral of Light - builds the game's surfaces from CC0 photographs (Poly Haven) and maths. Produced by Jack Orville Rose Jr
import cv2, numpy as np, sys
SRC=sys.argv[1]; OUT='public/tex'; rng=np.random.default_rng(3)
def rd(n): return cv2.imread(f'{SRC}/{n}.webp')[:,:,::-1].astype(np.float32)/255
def wr(n,x,q=88): cv2.imwrite(f'{OUT}/{n}.webp',(np.clip(x,0,1)*255).astype(np.uint8)[:,:,::-1],[cv2.IMWRITE_WEBP_QUALITY,q])
def toN(h,s): 
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*s; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*s; n=np.dstack([-dx,dy,np.ones_like(h)]); return n/np.linalg.norm(n,axis=2,keepdims=True)
def fz(x): x=x.copy(); x[...,:2]*=.9; x[...,2]=np.sqrt(np.clip(1-(x[...,:2]**2).sum(2),.08,1)); return x/np.linalg.norm(x,axis=2,keepdims=True)
def blend(a,b): n=np.dstack([a[...,0]/a[...,2]+b[...,0]/b[...,2],a[...,1]/a[...,2]+b[...,1]/b[...,2],np.ones(a.shape[:2])]); return n/np.linalg.norm(n,axis=2,keepdims=True)
def tone(c,col,sat=.35): g=c.mean(2,keepdims=True); c=g+(c-g)*sat; return c/c.mean()*np.array(col)
def pn(n,sz): x=cv2.resize(rd(n+'_n'),(sz,sz),interpolation=cv2.INTER_CUBIC)*2-1; x[...,2]=np.maximum(x[...,2],.2); return x
N=2048
def tile2(x): return np.tile(x,(2,2,1))
stc=tile2(rd('rock_boulder_dry_c')); stn=tile2(fz(rd('rock_boulder_dry_n')*2-1))
def blocks(rows,cols,seed,joint,gap=.0):
    r=np.random.default_rng(seed); col=np.zeros((N,N,3),np.float32); nor=np.zeros_like(col); h=np.ones((N,N),np.float32); rh=N//rows; off=0
    for j in range(rows):
        w=r.dirichlet(np.ones(cols)*14)*N; e=np.round(np.concatenate([[0],np.cumsum(w)])).astype(int); e[-1]=N; off=int(r.integers(0,N//cols))
        for i in range(cols):
            a,b=e[i],e[i+1]; sx,sy=r.integers(0,N-(b-a)) if b-a<N else 0,r.integers(0,N-rh); t=1+r.uniform(-.16,.14); tint=1+r.uniform(-.04,.04,3); xs=(np.arange(a,b)+off)%N
            col[j*rh:(j+1)*rh][:,xs]=stc[sy:sy+rh,sx:sx+b-a]*t*tint; nor[j*rh:(j+1)*rh][:,xs]=stn[sy:sy+rh,sx:sx+b-a]
            yy=np.minimum(np.arange(rh),rh-1-np.arange(rh))[:,None]; xx=np.minimum(np.arange(b-a),b-a-1-np.arange(b-a))[None]; wob=cv2.GaussianBlur(r.normal(0,1,(rh,b-a)).astype(np.float32),(0,0),9)*joint*3; d=np.minimum(yy,xx)+wob; h[j*rh:(j+1)*rh][:,xs]=np.clip(d/joint,0,1)
    return col,nor,h
# dressed limestone blocks
c,n,h=blocks(8,4,1,11); hs=h*h*(3-2*h); c=tone(c,(.52,.475,.41)); c*=(.42+.58*hs)[...,None]; wr('ashlar_c',c); nn=blend(n,toN(cv2.GaussianBlur(hs,(0,0),2)*9,1)); wr('ashlar_n',nn*.5+.5,92)
# floor slabs
c,n,h=blocks(4,4,2,9); hs=h*h*(3-2*h); c=tone(c,(.36,.34,.32),.3); c*=(.35+.65*hs)[...,None]; wr('floor_c',c); wr('floor_n',blend(n,toN(cv2.GaussianBlur(hs,(0,0),2)*7,1))*.5+.5,92)
# carved stone without joints, for shafts and mouldings
c=tone(rd('rock_boulder_dry_c'),(.55,.505,.44),.35); wr('carved_c',c); wr('carved_n',fz(rd('rock_boulder_dry_n')*2-1)*.5+.5,92)
# rough crypt wall
wr('crypt_c',tone(rd('medieval_blocks_05_c'),(.34,.30,.26),.5)); wr('crypt_n',fz(rd('medieval_blocks_05_n')*2-1)*.5+.5,92)
# oak
c=np.rot90(rd('old_planks_02_c')).copy(); wr('oak_c',tone(c,(.36,.25,.16),.75)); n=np.rot90(rd('old_planks_02_n')*2-1).copy(); n=fz(np.dstack([-n[...,1],n[...,0],n[...,2]])); wr('oak_n',n*.5+.5,92)
# metal wear: R scratches, G smudge, B pits
M=1024; g=np.zeros((M,M),np.float32)
for _ in range(1500):
    p=rng.integers(0,M,2); a=rng.normal(0,.5) if rng.random()<.7 else rng.uniform(0,3.14); l=rng.uniform(20,260); cv2.line(g,tuple(int(v) for v in p),(int(p[0]+np.cos(a)*l),int(p[1]+np.sin(a)*l)),float(rng.uniform(.15,1)),1,cv2.LINE_AA)
def cn(s,seed): x=np.random.default_rng(seed).normal(0,1,(M,M)); f=np.fft.fftfreq(M); k=np.exp(-(f[:,None]**2+f[None]**2)*(s*6.28)**2/2); y=np.fft.ifft2(np.fft.fft2(x)*k).real; return ((y-y.min())/(y.max()-y.min())).astype(np.float32)
pits=np.clip((cn(2.2,4)-.66)*8,0,1); wr('metal',np.dstack([np.clip(cv2.GaussianBlur(g,(0,0),.7)*1.2,0,1),cn(26,2)*.6+cn(7,3)*.4,pits]),90)
# hand-made glass: ripples and seeds; RG normal, B seeds/thickness, plus height
rip=cn(34,5)*1.0+cn(14,6)*.35+cn(6,16)*.06; seeds=np.zeros((M,M),np.float32)
for _ in range(420): p=rng.integers(8,M-8,2); r=float(rng.uniform(1.5,6)); cv2.ellipse(seeds,(int(p[0]),int(p[1])),(int(r),int(r*rng.uniform(1,2.4))),float(rng.uniform(-20,20)),0,360,1.,-1,cv2.LINE_AA)
seeds=cv2.GaussianBlur(seeds,(0,0),1.1); nn=toN(rip*15-seeds*.7,1); wr('glass',np.dstack([nn[...,0]*.5+.5,nn[...,1]*.5+.5,np.clip(rip*.75+seeds*.25,0,1)]),93)
# soft noise for mist and light
wr('noise',np.dstack([cn(30,8),cn(12,9),cn(4,10)]),88)
print('done')
