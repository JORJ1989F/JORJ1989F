# Icebreaker Drift. Produced by Jack Orville Rose Jr. Bakes every surface texture from maths (no outside images).
import numpy as np, sys, os
from PIL import Image
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter
N=2048; out='public/tex'; os.makedirs(out,exist_ok=True); rng=np.random.default_rng(7)
fx=np.fft.rfftfreq(N)*N; fy=np.fft.fftfreq(N)*N; K=np.sqrt(fx[None]**2+fy[:,None]**2); K[0,0]=1
def noise(beta,lo=1,hi=N,seed=None,ax=1,ay=1):
    r=np.random.default_rng(seed) if seed is not None else rng
    k=K if ax==ay==1 else np.sqrt((fx[None]*ax)**2+(fy[:,None]*ay)**2); k=np.where(k==0,1,k)
    s=np.fft.rfft2(r.standard_normal((N,N)).astype(np.float32)); a=k**(-beta)*(1/(1+(lo/k)**6))*np.exp(-(k/hi)**2); a[0,0]=0
    f=np.fft.irfft2(s*a,s=(N,N)); return ((f-f.mean())/f.std()).astype(np.float32)
def worley(n,seed,k=2,warp=None):
    r=np.random.default_rng(seed); p=r.random((n,2))*N; o=np.array([[i,j] for i in(-1,0,1) for j in(-1,0,1)])*N
    t=cKDTree((p[None]+o[:,None]).reshape(-1,2)); y,x=np.mgrid[0:N,0:N].astype(np.float32)
    if warp is not None: x=x+warp[0]; y=y+warp[1]
    d,i=t.query(np.stack([x.ravel()%N,y.ravel()%N],1),k=k,workers=2); return d.reshape(N,N,k).astype(np.float32),(i.reshape(N,N,k)%n)
S=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
g=lambda a,s:gaussian_filter(a,s,mode='wrap')
def normal(h,st):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*st; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*st; l=np.sqrt(dx*dx+dy*dy+1); return -dx/l,dy/l
def ao(h,s=14): return np.clip(1-(g(h,s)-h)*1.6,0.35,1.15)
def save(name,alb,h,rough,st):
    nx,ny=normal(h,st); a=(np.clip(alb,0,1)*255).astype(np.uint8); n=(np.clip(np.stack([nx*.5+.5,ny*.5+.5,rough],-1),0,1)*255).astype(np.uint8)
    for sz,suf in((2048,''),(1024,'_s')):
        A=Image.fromarray(a); B=Image.fromarray(n)
        if sz!=N: A=A.resize((sz,sz),Image.LANCZOS); B=B.resize((sz,sz),Image.LANCZOS)
        A.save(f'{out}/{name}_a{suf}.webp',quality=86,method=4); B.save(f'{out}/{name}_n{suf}.webp',quality=90,method=4)
mix=lambda a,b,t:np.asarray(a,np.float32)*(1-t[...,None])+np.asarray(b,np.float32)*t[...,None]
C=lambda *c:np.array(c,np.float32)
def flat(c): return np.broadcast_to(C(*c),(N,N,3))
# ice: cracked, cloudy, dusty
w=(noise(1.6,2,60,1)*46,noise(1.6,2,60,2)*46)
d,i=worley(46,3,2,w); crack=1-S(0,9,d[...,1]-d[...,0]); d2,_=worley(420,4,2,(w[0]*.5,w[1]*.5)); fine=1-S(0,4,d2[...,1]-d2[...,0])
big=noise(1.9,1,400,5); mid=noise(1.35,8,900,6); gr=noise(.6,120,1000,7); frost=S(-.2,1.3,noise(1.4,4,300,8)); cell=(np.random.default_rng(9).random(46))[i[...,0]]
h=big*.05+mid*.02+cell*.05-crack*.09-fine*.018*(1-frost)+gr*.0028
alb=mix(C(.50,.62,.70),C(.86,.91,.94),np.clip(.45+.28*mid+.5*frost,0,1)); alb=mix(alb,C(.16,.36,.47),np.clip(crack*.75+fine*.22,0,1)); dirt=S(.5,1.9,noise(1.7,3,300,10)); alb=mix(alb,C(.36,.33,.31),dirt*.5); alb*=ao(h*6)[...,None]
save('ice',alb,h,np.clip(.30+.38*frost+.1*mid*.4+.2*dirt-.08*crack,.12,1),62)
# rock: dark regolith, craters, pebbles
h=noise(1.8,1,500,11)*.05+noise(1.2,10,1000,12)*.018
r=np.random.default_rng(13); yy,xx=np.mgrid[0:N,0:N].astype(np.float32)
for k in range(150):
    cx,cy=r.random(2)*N; R=8+150*r.random()**5; b=int(R*2.2); xs=(np.arange(int(cx)-b,int(cx)+b)); ys=(np.arange(int(cy)-b,int(cy)+b)); X,Y=np.meshgrid(xs-cx,ys-cy); q=np.sqrt(X*X+Y*Y)/R; prof=np.where(q<1,(q*q-1)*.9+.25*q**6,.25*np.exp(-(q-1)*4)); ix=np.ix_(ys%N,xs%N); h[ix]+=prof*R*.00065*(1-S(1.6,2.1,q))
d,i=worley(5200,14,1); peb=np.sqrt(np.clip(1-(d[...,0]/11)**2,0,1))*(np.random.default_rng(15).random(5200)[i[...,0]]>.55); h+=peb*.016; gr=noise(.5,150,1000,16); h+=gr*.004
t=np.clip(.5+.25*noise(1.5,2,600,17),0,1); alb=mix(C(.17,.155,.145),C(.36,.33,.30),t); alb=mix(alb,C(.62,.70,.74),S(1.1,1.9,noise(1.5,3,200,18))*.8); alb*=(ao(h*5)*(1+.10*gr))[...,None]
save('rock',alb,h,np.clip(.84+.05*gr,.5,1),70)
# hull: painted plates with seams, rivets, chips and grime (paint is near white so it can be tinted)
def plates(seed,n):
    r=np.random.default_rng(seed); seam=np.zeros((N,N),np.float32); tone=np.zeros((N,N),np.float32); riv=np.zeros((N,N),np.float32); rects=[(0,0,N,N)]
    for _ in range(n):
        rects.sort(key=lambda q:-(q[2]*q[3])); x,y,a,b=rects.pop(0); f=r.choice([.33,.5,.62])
        if a>b: c=int(a*f/16)*16; rects+=[(x,y,c,b),(x+c,y,a-c,b)]
        else: c=int(b*f/16)*16; rects+=[(x,y,a,c),(x,y+c,a,b-c)]
    for x,y,a,b in rects:
        tone[y:y+b,x:x+a]=r.random(); seam[y:y+3,x:x+a]=1; seam[y:y+b,x:x+3]=1; seam[(y+b-3):(y+b),x:x+a]=1; seam[y:y+b,(x+a-3):(x+a)]=1
        if r.random()<.75:
            for u in range(x+18,x+a-12,42):
                for v in(y+17,y+b-17): riv[max(v-4,0):v+4,max(u-4,0):u+4]=1
            for v in range(y+18,y+b-12,42):
                for u in(x+17,x+a-17): riv[max(v-4,0):v+4,max(u-4,0):u+4]=1
    return seam,tone,riv
seam,tone,riv=plates(21,64); nb=noise(1.5,3,500,22); chip=S(1.0,1.35,noise(1.1,10,700,23)+g(seam,7)*3.4); scr=S(2.1,2.9,noise(.7,40,900,24,ax=.05,ay=1)); scr=np.maximum(scr,S(2.3,3.1,noise(.7,40,900,25,ax=1,ay=.07)))
h=tone*.018-g(seam,1.2)*.11+g(riv,1.4)*.035-chip*.012-scr*.008+nb*.004+noise(.6,100,900,26)*.0012; grime=np.clip(g(seam,22)*2.2+.35*S(-.3,1.6,noise(1.7,3,300,27)),0,1)
alb=mix(C(.72,.72,.71),C(.86,.86,.85),tone); alb=mix(alb,C(.30,.27,.24),grime*.62); alb=mix(alb,C(.44,.42,.40),np.maximum(chip,scr)*.9); alb=mix(alb,C(.33,.17,.09),S(.9,1.5,noise(1.3,8,600,28)+chip*.7)*.55*chip); alb=mix(alb,C(.05,.05,.05),np.clip(g(seam,1)*1.3,0,1)); alb*=ao(h*4,10)[...,None]
save('hull',alb,h,np.clip(.46+.10*nb*.5+.32*grime-.2*scr-.08*chip,.18,1),46)
# scrap: rusted, dented plate
seam,tone,riv=plates(31,30); rust=S(-.5,1.2,noise(1.35,3,900,32)); dent=noise(2.1,3,60,33); h=dent*.05+tone*.02-g(seam,1.6)*.1+g(riv,1.6)*.03+rust*.016+noise(.7,60,1000,34)*.004*(.4+rust)
alb=mix(C(.33,.34,.35),C(.44,.22,.105),rust); alb=mix(alb,C(.17,.095,.06),S(.4,1.8,noise(1.1,12,900,35))*rust); alb=mix(alb,C(.04,.035,.03),np.clip(g(seam,1.4)*1.2,0,1)); alb*=ao(h*5)[...,None]
save('scrap',alb,h,np.clip(.40+.48*rust,.2,1),52)
# felt: matted plush fibres
f=sum(noise(.45,70,1000,40+k,ax=np.cos(a)*.25+1.1,ay=np.sin(a)*.8+.3) for k,a in enumerate((0,.8,1.6,2.4)))/2; cl=noise(1.2,20,200,46); h=f*.012+cl*.02
alb=flat((.8,.8,.8))*(1+.10*f[...,None]+.07*cl[...,None]); save('felt',alb,h,np.clip(.93+0*f,0,1),44)
