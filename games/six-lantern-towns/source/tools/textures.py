import numpy as np, cv2
O='/home/claude/six/web/assets/tex/';P='/home/claude/probe/';R=np.random.default_rng(4)
def fz(n,b,seed=0,lo=0,hi=1e9,aniso=1.0):  # tileable spectral noise, slope b
    r=np.random.default_rng(seed);f=np.fft.fftfreq(n)*n;X,Y=np.meshgrid(f,f*aniso);k=np.hypot(X,Y);k[0,0]=1;S=np.fft.fft2(r.standard_normal((n,n)))*k**(-b/2)*(k>=lo)*(k<=hi);S[0,0]=0
    x=np.fft.ifft2(S).real.astype(np.float32);return x/x.std()
def u(x,s=2.4): return np.clip(x/s/2+.5,0,1)
def nrm(h,s):
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))*s;gy=(np.roll(h,-1,0)-np.roll(h,1,0))*s;l=np.sqrt(gx*gx+gy*gy+1);return np.dstack([-gx/l*.5+.5,gy/l*.5+.5,1/l*.5+.5])
def sv(name,x,q=92): cv2.imwrite(O+name,(np.clip(x,0,1)*255).astype(np.uint8)[...,::-1] if x.ndim==3 else (np.clip(x,0,1)*255).astype(np.uint8),[1,q])
def worley(n,k,seed):
    r=np.random.default_rng(seed);p=r.random((k,2))*n;m=np.full((n,n),255,np.uint8)
    big=np.full((n*2,n*2),255,np.uint8)
    for a in range(-1,2):
        for b in range(-1,2):
            for x,y in p: 
                X,Y=int(x+a*n+n/2),int(y+b*n+n/2)
                if 0<=X<2*n and 0<=Y<2*n: big[Y,X]=0
    d=cv2.distanceTransform(big,cv2.DIST_L2,5)[n//2:n//2+n,n//2:n//2+n];return np.roll(d/d.max(),(n//2,n//2),(0,1))
# CC0 scans from ambientCG
T=P+'t3d/project/demo/assets/textures/'
for a,b in (('rock023','cliff'),('ground037','moss')):
    c=cv2.imread(T+a+'_alb_ht.png',-1);m=cv2.imread(T+a+'_nrm_rgh.png',-1);cv2.imwrite(O+b+'.jpg',c[...,:3],[1,90])
    cv2.imwrite(O+b+'_n.jpg',np.dstack([m[...,3],m[...,1],m[...,2]]),[1,92])      # R=nx G=ny B=roughness
c=cv2.imread(P+'Rocks07_col.png');cv2.imwrite(O+'stone.jpg',cv2.resize(c,(1024,1024),interpolation=3),[1,90]);n=cv2.imread(P+'Rocks07_nrm.jpg');cv2.imwrite(O+'stone_n.jpg',cv2.resize(n,(1024,1024),interpolation=3),[1,92])
# water: wind waves as a normal map
w=fz(1024,3.1,1,4,300,1.7)*.75+fz(1024,2.3,2,18,400)*.35;w=w-np.abs(w)*.25;sv('water_n.jpg',nrm(w,2.6),93)
# clouds: R soft billow, G detail, B wisps, tileable
b1=1-worley(1024,60,3);b2=1-worley(1024,420,4);b3=1-worley(1024,2600,5);base=u(fz(1024,3.2,6))*.62+(b1*.5+b2*.32+b3*.18)*.5
base=(base-base.min())/(base.max()-base.min());det=b2*.5+b3*.5;wi=u(fz(1024,2.7,8,2,400,5.));sv('cloud.png',np.dstack([base,det/det.max(),wi]))
# smoke atlas 4x4: RG = normal, B = density
A=np.zeros((1024,1024,3),np.float32);yy,xx=np.mgrid[-1:1:256j,-1:1:256j];r=np.hypot(xx,yy)
for i in range(16):
    a=fz(256,2.9,40+i);bb=1-worley(256,22,60+i);q=np.clip((1-r*1.12)+.26*a*(1-r*.5)+.42*(bb-.55),0,None);d=np.clip(q*1.5,0,1)**1.35*np.clip((1-r)*5,0,1);h=np.sqrt(np.clip(q,0,None))*46
    nn=nrm(cv2.GaussianBlur(h.astype(np.float32),(0,0),2.2),1.1);A[(i//4)*256:(i//4+1)*256,(i%4)*256:(i%4+1)*256]=np.dstack([nn[...,0],nn[...,1],d])
sv('smoke.png',A)
# timber boards: grey-scale tint map, coloured per house
n=1024;brd=16;bw=n//brd;g=fz(n,2.2,9,1,500,.06).T*0+fz(n,2.4,9,1,500,14);g=g.T if False else g
img=np.zeros((n,n),np.float32);ht=np.zeros((n,n),np.float32);x=np.arange(n)%bw
for k in range(brd):
    s=slice(k*bw,(k+1)*bw);v=R.uniform(.72,1);off=R.integers(0,n);G=np.roll(fz(n,2.0,100+k,1,400,16)[:,s] if False else np.roll(g,off,0)[:,s],0,0);img[:,s]=v*(.8+.07*G);ht[:,s]=.02*G
e=np.minimum(x,bw-1-x)/bw;ed=np.clip(e*16,0,1);ht+=ed[None]*.9;img*=.45+.55*ed[None];wear=u(fz(n,2.4,11));img*=.82+.3*wear;sv('wood.jpg',img);sv('wood_n.jpg',nrm(ht,1.6))
# slates
img=np.zeros((n,n),np.float32);ht=np.zeros((n,n),np.float32);rh,cw=64,64
for r0 in range(n//rh):
    for c0 in range(-1,n//cw+1):
        x0=c0*cw+(r0%2)*cw//2;v=R.uniform(.55,1);yy=np.linspace(0,1,rh)[:,None];xs=np.arange(x0,x0+cw)%n;ex=np.clip(np.minimum(np.arange(cw),cw-1-np.arange(cw))/4,0,1)[None];img[r0*rh:(r0+1)*rh][:,xs]=v*(.55+.45*ex)*(.6+.4*np.clip((1-yy)*8,0,1));ht[r0*rh:(r0+1)*rh][:,xs]=(yy*1.0+R.uniform(0,.2))*ex
img*=.85+.1*fz(n,1.8,12);sv('slate.jpg',img);sv('slate_n.jpg',nrm(cv2.GaussianBlur(ht,(0,0),.8),2.2))
# storm rock: R ash height, G glowing cracks, B grain
c1=worley(1024,90,21);d=[]
def edges(k,seed):
    r=np.random.default_rng(seed);p=r.random((k,2))*1024;best=np.full((1024,1024),1e9,np.float32);sec=best.copy();Y,X=np.mgrid[0:1024,0:1024].astype(np.float32);wx=X+fz(1024,3,seed+1)*14;wy=Y+fz(1024,3,seed+2)*14
    for px,py in p:
        dx=np.abs(wx-px)%1024;dx=np.minimum(dx,1024-dx);dy=np.abs(wy-py)%1024;dy=np.minimum(dy,1024-dy);q=np.sqrt(dx*dx+dy*dy);m=q<best;sec=np.where(m,best,np.minimum(sec,q));best=np.where(m,q,best)
    return sec-best
e1=edges(46,31);e2=edges(230,35);cr=np.clip(1-e1/11,0,1)**1.6+.45*np.clip(1-e2/5,0,1)**1.6*(u(fz(1024,2.6,37))>.5);hh=np.clip(e1/60,0,1)**.5*.6+u(fz(1024,2.5,38))*.4
sv('ember.jpg',np.dstack([hh,np.clip(cr,0,1),u(fz(1024,1.4,39))]),93);sv('ember_n.jpg',nrm(cv2.GaussianBlur((hh*22).astype(np.float32),(0,0),1),.8),92)
