# Ironbeam Rescue - Produced by Jack Orville Rose Jr
# Paints every surface from scratch: color, bumps and roughness, all tiling, 512 pixels a metre or better.
import numpy as np, cv2, os
N=1024; rng=np.random.default_rng(7); os.makedirs('public/tex',exist_ok=True)
fx=np.fft.fftfreq(N)[:,None]*N; fy=np.fft.rfftfreq(N)[None]*N; R=np.sqrt(fx**2+fy**2)
def fbm(b=2.0,lo=1,hi=512,sx=1,sy=1,seed=None):
    r=np.random.default_rng(seed) if seed is not None else rng; w=np.fft.rfft2(r.standard_normal((N,N))); q=np.sqrt((fx*sy)**2+(fy*sx)**2); q[0,0]=1; a=q**(-b/2)*(q>=lo)*(q<=hi); a[0,0]=0; x=np.fft.irfft2(w*a,(N,N)); x-=x.mean(); return (x/x.std()).astype(np.float32)
def n01(x,a=-2.2,b=2.2): return np.clip((x-a)/(b-a),0,1)
ss=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def hexc(h): return np.array([int(h[i:i+2],16) for i in (1,3,5)],np.float32)/255
def mix(a,b,t): return a+(b-a)*t[...,None] if np.ndim(a)>1 or np.ndim(b)>=1 else a+(b-a)*t
def blur(x,s): return cv2.GaussianBlur(np.pad(x,64,mode='wrap'),(0,0),s)[64:-64,64:-64]
def save(name,col,h,rough,k=4.0,ao=None):
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))*k; gy=(np.roll(h,-1,0)-np.roll(h,1,0))*k; l=1/np.sqrt(gx*gx+gy*gy+1); cav=np.clip(1+(h-blur(h,7))*1.1,.45,1.15); col=np.clip(col*cav[...,None],0,1)
    c=(col*255).astype(np.uint8); n=np.stack([(-gx*l*.5+.5),(gy*l*.5+.5),np.clip(rough,0.02,1)],-1); n=(n*255).astype(np.uint8)
    cv2.imwrite(f'public/tex/{name}_c.webp',c[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,86]); cv2.imwrite(f'public/tex/{name}_n.webp',n[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,90])
A=fbm(2.2,1); B=fbm(1.6,4); F=fbm(.6,30); D=fbm(2.0,2); E=fbm(1.2,12); yy,xx=np.mgrid[0:N,0:N].astype(np.float32)/N
flat=lambda h:np.broadcast_to(hexc(h),(N,N,3)).copy()
# red-lead paint over steel, chipped to rust
chip=ss(B+.5*E,1.35,1.6); rim=ss(B+.5*E,1.05,1.35)*(1-chip); drip=n01(fbm(2,2,300,1,14)); col=mix(flat('#8f3a28'),hexc('#a84a34'),n01(A)); col=mix(col,hexc('#6a2a1e'),drip*.45); col=mix(col,hexc('#4a2c1e'),rim*.8); col=mix(col,mix(flat('#3b2a22'),hexc('#7a4526'),n01(F)),chip); col*=(1+.05*F)[...,None]; h=.012*E+.004*F-chip*.10-rim*.02; save('redlead',col,h,.52+.05*F+chip*.3+rim*.15,6)
# dark mill steel
sc=fbm(1.4,3,512,.12,6); col=mix(flat('#4a5056'),hexc('#6e767c'),n01(A)); col=mix(col,hexc('#5c4030'),ss(B,1.3,2.0)*.8); col*=(1+.05*sc)[...,None]; save('steel',col,.008*F+.008*sc+.01*B,.42+.06*A+.05*sc+ss(B,1.3,2)*.3,4)
# deep rust
col=mix(flat('#5a3420'),hexc('#9a5a2c'),n01(B)); col=mix(col,hexc('#2e1c14'),ss(E,.6,2)*.7); col=mix(col,hexc('#c07a3c'),ss(F+B*.6,1.2,2.4)*.6); save('rust',col,.03*E+.02*F+.02*B,.86+.04*F,6)
# concrete with board marks
bd=(np.floor(yy*8)); seam=np.minimum((yy*8)%1,1-(yy*8)%1); ln=ss(seam,0,.03); col=mix(flat('#8b8b86'),hexc('#a9a7a0'),n01(A)); r8=rng.random(8); col*=(.94+.10*r8[bd.astype(int)%8])[...,None]; pit=ss(fbm(.8,60),2.3,2.9); col=mix(col,hexc('#4a4b49'),(1-ln)*.6+pit*.6); col=mix(col,hexc('#5f615a'),ss(D,.9,2.2)*.5); save('concrete',col,.02*E+.012*F-(1-ln)*.09-pit*.12+.01*B,.80+.05*A-.04*F,5)
# brick, 4 m square tile, running bond
rows,cols=16,8; ry=yy*rows; r=np.floor(ry).astype(int); cx=xx*cols+(r%2)*.5; c=np.floor(cx).astype(int)%cols; u=cx%1; v=ry%1; wob=.012*B; ex=np.minimum(u,1-u)*2.0+wob; ey=np.minimum(v,1-v)+wob; m=ss(np.minimum(ex,ey),.05,.12); t=rng.random((rows,cols))[r%rows,c]; t2=rng.random((rows,cols))[r%rows,c]; col=mix(flat('#7a3424'),hexc('#a8553a'),t); col=mix(col,hexc('#3f2520'),(t2>.86)*.75); col*=(1+.08*E+.05*F)[...,None]; col=mix(flat('#8e867a')*(1+.06*F)[...,None],col,m); col=mix(col,hexc('#2c2624'),ss(D,.8,2.4)*.5); save('brick',col,m*.16+.03*E*m+.012*F,.84+.05*F-.05*m,5)
# weathered planks: 8 boards along x
nb=8; bi=np.floor(yy*nb).astype(int); v=(yy*nb)%1; e=ss(np.minimum(v,1-v),0,.05); off=rng.random(nb)[bi]; g=fbm(1.6,2,512,.10,3.2); g2=fbm(1.0,20,512,.05,4); ring=np.sin((v*7+off*20+g*1.3+.6*A)*2.2); col=mix(flat('#8a6a48'),hexc('#b8956a'),rng.random(nb)[bi]); col=mix(col,hexc('#7d7a72'),n01(D)*.65); col*=(1+.10*ring+.07*g2)[...,None]; kn=np.zeros((N,N),np.float32)
for _ in range(14):
    a,b=rng.random(2); dx=np.minimum(abs(xx-a),1-abs(xx-a)); dy=abs(yy-(np.floor(b*nb)+.5)/nb); kn=np.maximum(kn,np.exp(-((dx/.012)**2+(dy/.018)**2)))
col=mix(col,hexc('#3a281a'),kn*.8+(1-e)*.85); nail=np.zeros((N,N),np.float32)
for b in range(nb):
    for a in (.03,.53): nail=np.maximum(nail,np.exp(-(((xx-a)/.004)**2+((yy-(b+.3)/nb)/.004)**2)**2)); nail=np.maximum(nail,np.exp(-(((xx-a)/.004)**2+((yy-(b+.7)/nb)/.004)**2)**2))
col=mix(col,hexc('#4a4644'),nail); save('planks',col,.05*e+.014*ring+.02*g2-.03*kn+.01*F-nail*.02,.78+.05*g2-.03*ring,6)
# cobbles
pts=[]; g=14
for i in range(g):
    for j in range(g): pts.append(((j+(i%2)*.5+rng.uniform(-.14,.14))/g%1,(i+rng.uniform(-.12,.12))/g%1))
pts=np.array(pts); d1=np.full((N,N),9,np.float32); d2=d1.copy(); id_=np.zeros((N,N),int)
for k,(a,b) in enumerate(pts):
    dx=np.abs(xx-a); dx=np.minimum(dx,1-dx); dy=np.abs(yy-b); dy=np.minimum(dy,1-dy); d=np.maximum(dx,dy)*.55+np.sqrt(dx*dx+dy*dy)*.45; c_=d<d1; d2=np.where(c_,d1,np.minimum(d2,d)); id_=np.where(c_,k,id_); d1=np.where(c_,d,d1)
eg=(d2-d1)*g; m=ss(eg,.05,.32); t=rng.random(len(pts))[id_]; col=mix(flat('#4b4d50'),hexc('#75736e'),t); col*=(1+.08*E+.06*F)[...,None]; col=mix(flat('#2a2724'),col,m); col=mix(col,hexc('#3d4a2a'),(1-m)*ss(D,.2,1.4)*.8); save('cobble',col,.22*m*(1-.25*(1-ss(eg,.2,.9)))+.02*E+.01*F,.62+.12*(1-m)+.04*F,5)
# limestone blocks 2 x 1
ry=yy*4; r=np.floor(ry).astype(int); cx=xx*2+(r%2)*.5; u=cx%1; v=ry%1; m=ss(np.minimum(np.minimum(u,1-u)*2,np.minimum(v,1-v)),.012,.05); t=rng.random((4,2))[r%4,np.floor(cx).astype(int)%2]; col=mix(flat('#b5a88e'),hexc('#cfc4aa'),t); col=mix(col,hexc('#7d7565'),n01(fbm(2,2,300,1,10))*.45+ss(D,1,2.4)*.4); col*=(1+.03*F+.04*E)[...,None]; col=mix(flat('#6d6658'),col,m); save('stone',col,m*.10+.02*E+.012*F,.80+.05*F,5)
# canvas cloth
wv=np.sin(xx*2*np.pi*160)*np.sin(yy*2*np.pi*160); fold=fbm(2.6,1,24); col=np.clip(flat('#e4dcc8')*(1+.05*wv+.05*fold+.03*F)[...,None],0,1); col=mix(col,hexc('#8a7c64'),ss(D,1.0,2.4)*.35); save('canvas',col,.012*wv+.05*fold+.006*F,.86+.04*wv,5)
# chequer plate
u=(xx*24)%1; v=(yy*24)%1; q=((np.floor(xx*24)+np.floor(yy*24))%2); a=np.where(q>0,(u-.5)+(v-.5),(u-.5)-(v-.5))*.7071; b=np.where(q>0,(u-.5)-(v-.5),(u-.5)+(v-.5))*.7071; bar=np.clip(1-((a/.42)**2+(b/.12)**2),0,1)**.5; col=mix(flat('#54595e'),hexc('#7a8288'),n01(A)); col=mix(col,hexc('#a7adb2'),bar*.35); col=mix(col,hexc('#5a3a26'),ss(B,1.0,1.9)*.75*(1-bar*.6)); save('plate',col,.10*bar+.008*F+.01*E,.48-.12*bar+ss(B,1,1.9)*.35+.04*F,5)
# corrugated iron
w=np.cos(xx*2*np.pi*14); col=mix(flat('#6f787c'),hexc('#97a0a2'),n01(A)); rs=ss(B+.7*n01(fbm(2,2,300,1,12))*2-.7,1.1,2.0); col=mix(col,mix(flat('#6a3a20'),hexc('#a0602e'),n01(E)),rs); save('corr',col,.28*w+.006*F,.46+rs*.38+.04*F,4)
# plaster
col=mix(flat('#c9bfa9'),hexc('#ddd4c0'),n01(A)); cr=np.abs(fbm(1.8,2,80)); cr=1-ss(cr,0,.03); col=mix(col,hexc('#6f6656'),cr*.7); col=mix(col,hexc('#9a8f78'),ss(D,.7,2)*.5); save('plaster',col,.02*E+.008*F-cr*.06+.015*B,.88+.03*F,5)
# rubber belt
st=((xx*4+np.abs(yy-.5)*2)%1); chv=ss(np.minimum(st,1-st),.36,.42); col=np.clip(flat('#1f2021')*(1+.10*E+.08*F)[...,None],0,1); col=mix(col,hexc('#3a3a38'),chv*.5); col=mix(col,hexc('#6a5a44'),ss(D,1.0,2.4)*.35); save('belt',col,.07*chv+.008*F,.72+.06*F,5)
import glob; print(sum(os.path.getsize(f) for f in glob.glob('public/tex/*'))//1024,'KB'); 
ims=[cv2.resize(cv2.imread(f),(256,256)) for f in sorted(glob.glob('public/tex/*_c.webp'))]; ims+=[np.zeros_like(ims[0])]*(-len(ims)%7); cv2.imwrite('/tmp/tex.png',np.vstack([np.hstack(ims[i:i+7]) for i in range(0,len(ims),7)]))
