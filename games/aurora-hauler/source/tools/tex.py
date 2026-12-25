# Aurora Hauler. Produced by Jack Orville Rose Jr. Builds the surface set: colour+roughness and normal+height for 12 materials, all tiling.
import numpy as np, cv2, os, sys
G='/home/claude/jorj1989f/games/'; OUT='public/tex'; os.makedirs(OUT,exist_ok=True); N=1024
rng=np.random.default_rng(7)
def fbm(n,beta=2.0,seed=0,lo=1,hi=9999,ax=(1,1)):
    r=np.random.default_rng(seed); f=np.fft.fftfreq(n)*n; k=np.hypot(f[:,None]*ax[1],f[None,:]*ax[0]); k[0,0]=1; a=k**(-beta/2)*((k>=lo)&(k<=hi)); s=np.fft.ifft2(np.fft.fft2(r.standard_normal((n,n)))*a).real; s-=s.mean(); return s/s.std()
def norm(h,s):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*s; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*s; v=np.stack([-dx,dy,np.ones_like(h)],-1); return v/np.linalg.norm(v,axis=-1,keepdims=True)
def load(p,flag=1): a=cv2.imread(G+p,flag); return a[:,:,::-1].astype(np.float32)/255
def gray(a): return a@np.array([.3,.59,.11],np.float32)
def flat(a,s=120): g=gray(a); b=cv2.GaussianBlur(np.tile(g,(3,3)),(0,0),s)[len(g):2*len(g),len(g):2*len(g)]; return a*(b.mean()/b)[...,None]
def save(i,name,c,rough,n,h):
    c=np.clip(c,0,1); C=np.dstack([c[:,:,::-1],np.clip(rough,.02,1)]); h=np.clip(h,0,1); n=n/np.linalg.norm(n,axis=-1,keepdims=True); M=np.dstack([h,n[:,:,1]*.5+.5,n[:,:,0]*.5+.5])
    A=(np.dstack([C[:,:,:3]])*255).astype(np.uint8); R=(C[:,:,3]*255).astype(np.uint8); M=(np.clip(M,0,1)*255).astype(np.uint8)
    for sz,s in((1024,''),(512,'_s')):
        f=(lambda q:q) if sz==1024 else (lambda q:cv2.resize(q,(512,512),interpolation=cv2.INTER_AREA))
        cv2.imwrite(f'{OUT}/{i:02d}c{s}.webp',f(A),[cv2.IMWRITE_WEBP_QUALITY,88]); cv2.imwrite(f'{OUT}/{i:02d}n{s}.webp',f(M),[cv2.IMWRITE_WEBP_QUALITY,90]); cv2.imwrite(f'{OUT}/{i:02d}r{s}.webp',f(R),[cv2.IMWRITE_WEBP_QUALITY,80])
def nm(p): a=load(p); return a*2-1
def voronoi(n,cells,seed):
    r=np.random.default_rng(seed); p=r.random((cells,2))*n; P=np.concatenate([p+np.array([i,j])*n for i in(-1,0,1) for j in(-1,0,1)]); from scipy.spatial import cKDTree
    wy=fbm(n,3,seed+1)*n/90; wx=fbm(n,3,seed+2)*n/90; Y,X=np.mgrid[0:n,0:n]; d,i=cKDTree(P).query(np.stack([Y+wy,X+wx],-1).reshape(-1,2),k=2); d=d.reshape(n,n,2); return d[...,0],d[...,1]-d[...,0],(i[:,0]%cells).reshape(n,n)
# 0 paint: near white, tinted per part. dust, runs, faint scratches; height carries the chip pattern
a=fbm(N,2.2,1); b=fbm(N,1.2,2,lo=20); run=fbm(N,2,3,ax=(1,.08)); scr=np.zeros((N,N),np.float32)
for k in range(260): x,y=rng.integers(0,N,2); L=rng.integers(20,160); t=rng.uniform(-.5,.5); cv2.line(scr,(int(x),int(y)),(int(x+L*np.cos(t)),int(y+L*np.sin(t))),float(rng.uniform(.15,.6)),1,cv2.LINE_AA)
v=.86+.035*a+.02*b-.05*np.clip(run,0,3)-.05*scr; chips=np.clip(.5+.22*fbm(N,1.6,5,lo=6)+.1*b,0,1); save(0,'paint',np.repeat(v[...,None],3,2),.42+.06*a+.05*b+.12*scr,norm(cv2.GaussianBlur(b*.12-scr*1.2,(0,0),.8),.35),chips)
def iron(i,n,rough,k=1.0,des=0):
    c=flat(load(f'ironbeam-rescue/tex/{n}_c.webp')); g=gray(c); m=nm(f'ironbeam-rescue/tex/{n}_n.webp'); m[...,2]=np.sqrt(np.clip(1-m[...,0]**2-m[...,1]**2,.05,1)); c=c*(1-des)+g[...,None]*des; save(i,n,c*k,rough+(g-g.mean())*-.5,m,np.clip(g/g.mean()*.5,0,1))
iron(1,'steel',.38,1.25,.4); iron(2,'plate',.45,1.2,.4); iron(3,'corr',.5,1.05,.2); iron(4,'rust',.85); iron(5,'concrete',.85,.95,.5)
def photo(i,p,rough,des,k,tint=(1,1,1)):
    c=flat(load(p+'_c.webp'),90); g=gray(c); m=nm(p+'_n.webp'); c=(c*(1-des)+g[...,None]*des)*k*np.array(tint); hp=g-cv2.GaussianBlur(g,(0,0),24); save(i,p,c,rough-hp*.6,m,np.clip(.5+hp*2.2,0,1)); print(p,c.mean((0,1)))
photo(6,'windhusk/t/dark_rock_02',.88,.75,1.9,(.95,1.,1.1)); photo(10,'windhusk/t/marble_cliff_03',.8,.85,.75,(.94,1.,1.1))
# 7 glacier ice: deep blue, milky veins, trapped bubbles, white fractures
d,e,cid=voronoi(N,60,11); d2,e2,_=voronoi(N,420,21); cl=fbm(N,2.8,31); fine=fbm(N,1.4,32,lo=30); frac=np.exp(-e/2.2)+.45*np.exp(-e2/1.3)*(fbm(N,2.5,33)>.1); bub=np.zeros((N,N),np.float32)
for k in range(900): x,y=rng.integers(0,N,2); cv2.circle(bub,(int(x),int(y)),int(rng.integers(1,4)),float(rng.uniform(.2,.8)),-1,cv2.LINE_AA)
t=np.clip(.42+.16*cl+.10*(np.random.default_rng(3).random(60)[cid]-.5)+.05*fine,0,1)[...,None]; deep=np.array([.10,.30,.42]); pale=np.array([.62,.82,.90]); c=deep*(1-t)+pale*t; w=np.clip(frac*.8+bub*.5,0,1)[...,None]; c=c*(1-w)+np.array([.90,.96,1.])*w
h=.5+.12*cl-.35*np.exp(-e/3)+.03*fine; save(7,'ice',c,.10+.35*np.clip(frac,0,1)+.05*np.abs(cl),norm(cv2.GaussianBlur(h,(0,0),1.2),9),h)
# 8 snow: photographed crust plus wind ridges
sc=load('windhusk/t/snow_02_c.webp'); g=gray(sc); g=g/np.median(g); sn=nm('windhusk/t/snow_02_n.webp'); sas=fbm(N,2.6,41,ax=(1,.35)); gr=fbm(N,.7,42,lo=60); hs=cv2.GaussianBlur(sas,(0,0),3)*.5; m=sn+np.dstack([norm(hs,3.2)[...,:2],np.zeros((N,N))])+np.dstack([norm(gr*.05,1.2)[...,:2],np.zeros((N,N))])
base=np.clip(.80+.10*(np.clip(g,.6,1.1)-1)+.025*sas+.012*gr,0,1); save(8,'snow',np.dstack([base*.965,base*.985,base*1.02]),.62+.1*gr*.3,m,np.clip(.5+.18*sas,0,1))
# 9 rubber and dark fittings
q=fbm(N,1.1,51,lo=8); Y,X=np.mgrid[0:N,0:N]; save(9,'rubber',np.repeat((.5+.03*q+.03*fbm(N,2.4,52))[...,None],3,2),.82+.05*q,norm(q*.2,.5),np.clip(.5+.2*q,0,1))
# 11 panels: machine skin with seams, rivets, hatches and vents
H=np.full((N,N),.6,np.float32); C=np.full((N,N),.84,np.float32); 
def split(x,y,w,h,d):
    if d==0 or (w<150 and h<150) or (d<4 and rng.random()<.12):
        g=float(rng.uniform(-.05,.05)); C[y+3:y+h-3,x+3:x+w-3]+=g; H[y:y+h,x:x+3]=.2; H[y:y+h,x+w-3:x+w]=.2; H[y:y+3,x:x+w]=.2; H[y+h-3:y+h,x:x+w]=.2
        r=rng.random()
        if r<.5 and w>70 and h>70:
            for i in range(x+14,x+w-10,34): 
                for yy in(y+13,y+h-13): cv2.circle(H,(i,yy),4,.85,-1,cv2.LINE_AA)
        if r>.62 and w>90 and h>90:
            for j in range(y+h//4,y+3*h//4,15): cv2.rectangle(H,(x+w//5,j),(x+4*w//5,j+7),.15,-1); cv2.rectangle(C,(x+w//5,j),(x+4*w//5,j+7),.6,-1)
        elif r>.5 and w>90 and h>90: cv2.rectangle(H,(x+w//5,y+h//5),(x+4*w//5,y+4*h//5),.8,-1); cv2.rectangle(H,(x+w//5+8,y+h//5+8),(x+4*w//5-8,y+4*h//5-8),.68,-1)
        return
    if w>h: s=int(w*rng.uniform(.35,.65)); split(x,y,s,h,d-1); split(x+s,y,w-s,h,d-1)
    else: s=int(h*rng.uniform(.35,.65)); split(x,y,w,s,d-1); split(x,y+s,w,h-s,d-1)
split(0,0,N,N,6); g=cv2.GaussianBlur(H,(0,0),1.1); grime=cv2.GaussianBlur((H<.4).astype(np.float32),(0,0),5); cc=C+.03*a-.05*np.clip(run,0,3)-.35*np.clip(grime,0,1); save(11,'panel',np.repeat(cc[...,None],3,2),.45+.06*a+.25*np.clip(grime,0,1),norm(g,2.6),chips)
# cloth for the plush crew
for n,s in(('felt_a','icebreaker-drift/tex/felt_a_s'),('felt_n','icebreaker-drift/tex/felt_n_s'),('cloth_n','ironbeam-rescue/tex/canvas_n')):
    im=cv2.imread(G+s+'.webp',1); cv2.imwrite(f'{OUT}/{n}.webp',cv2.resize(im,(1024,1024) if im.shape[0]>=1024 else im.shape[:2],interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,88])
im=[cv2.resize(cv2.imread(f'{OUT}/{i:02d}{k}.webp'),(220,220)) for k in 'cn' for i in(0,6,7,8,10,11)]; cv2.imwrite('/tmp/tex.jpg',np.vstack([np.hstack(im[:6]),np.hstack(im[6:])]))
