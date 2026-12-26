# Millrace. Produced by Jack Orville Rose Jr. Raises, rains on and paves the Otter valley, and lays the five race routes through it.
import numpy as np, ctypes, json, math, os, gzip, struct, sys
from scipy.ndimage import gaussian_filter as gf, map_coordinates, distance_transform_edt
N=1024; M=2.0; W=N*M; LAKE=60.0; rg=np.random.default_rng(5)
ax=(np.arange(N)+.5)*M-W/2; X,Z=np.meshgrid(ax,ax) # rows are z
def pn(x,y,seed): # gradient noise
    p=np.random.default_rng(seed); G=p.random((257,257))*2*np.pi; gx,gy=np.cos(G),np.sin(G); xi=np.floor(x).astype(int); yi=np.floor(y).astype(int); u=x-xi; v=y-yi; a=xi&255; b=yi&255; f=lambda t:t*t*t*(t*(t*6-15)+10); g=lambda i,j,dx,dy:gx[j,i]*dx+gy[j,i]*dy
    n0=g(a,b,u,v); n1=g((a+1)&255,b,u-1,v); n2=g(a,(b+1)&255,u,v-1); n3=g((a+1)&255,(b+1)&255,u-1,v-1); U,V=f(u),f(v); return (n0+U*(n1-n0)+V*(n2+U*(n3-n2)-n0-U*(n1-n0)))*1.5
def fbm(x,y,o,s,g=.5): 
    r=0;a=1;t=0
    for i in range(o): r=r+a*pn(x,y,s+i); t+=a; a*=g; x,y=x*1.6+y*1.2+3.7,-x*1.2+y*1.6
    return r/t
def ridge(x,y,o,s):
    r=0;a=1;t=0;w=1
    for i in range(o): v=1-np.abs(pn(x,y,s+i)); v=v*v; r=r+v*a*w; t+=a; w=np.clip(v*1.6,0,1); a*=.5; x,y=x*1.6+y*1.2+1.9,-x*1.2+y*1.6
    return r/t
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)); mix=lambda a,b,t:a+(b-a)*t
def spline(P,step=2.,closed=False): # Catmull-Rom by arc length; P rows (x,z) or (x,z,y)
    P=np.asarray(P,float); n=len(P); idx=(lambda i:P[i%n]) if closed else (lambda i:P[min(max(i,0),n-1)]); O=[]
    for i in range(n if closed else n-1):
        a,b,c,d=idx(i-1),idx(i),idx(i+1),idx(i+2)
        for t in np.linspace(0,1,60,endpoint=False):
            O.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    O.append(P[0] if closed else P[-1]); O=np.array(O); l=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(O[:,:2],axis=0),axis=1))]); m=max(2,int(round(l[-1]/step))); s=np.linspace(0,l[-1],m+1); return np.stack([np.interp(s,l,O[:,k]) for k in range(O.shape[1])],1),l[-1]
def smp(H,x,z): return map_coordinates(H,[(np.asarray(z)+W/2)/M-.5,(np.asarray(x)+W/2)/M-.5],order=1,mode='nearest')
# ---- the lie of the land: a broad valley with a lake held behind a dam
axis=lambda z:70*np.sin(z/520+.4)+34*np.sin(z/210); cx=axis(Z); d=X-cx; ad=np.abs(d)+26*fbm(X/210,Z/210,3,11)
floor=20+ .012*np.maximum(-Z-120,0)*0+ (-.010)*np.maximum(Z,0); wide=mix(165,235,ss(-200,300,Z)); wide=np.where(Z<-250,mix(165,260,ss(-250,-420,Z)),wide)
side=ss(wide*.72,wide+430,ad); R=ridge(X/520+9,Z/520,6,31); H=floor+side*(150+190*R)+side**2*60*fbm(X/300,Z/300,4,51)+5*fbm(X/120,Z/120,4,61)*(.35+side)+ss(.0,.2,side)*18*R
north=ss(-250,-262,Z); H=np.where(True,H+ss(-820,-1040,Z)*140*(.4+R),H); H+=ss(820,1040,Z)*(60*R+30)*ss(60,220,np.abs(d))
# lake basin behind the dam at z=-256
lc=(axis(-560)+8,-560.); e=np.hypot((X-lc[0])/255,(Z-lc[1])/305)+.13*fbm(X/130,Z/130,4,71); basin=1-ss(.72,1.10,e); bed=LAKE-9.5*ss(1.02,.45,e)+1.5*fbm(X/42,Z/42,3,81)-1.4*np.exp(-((X-axis(Z)-24*np.sin(Z/60))/9)**2)*basin
isl=sum(np.exp(-(((X-(lc[0]+a))**2+(Z-(lc[1]+b))**2)/(r*r)))*h for a,b,r,h in((-70,-60,34,14),(88,40,28,13),(20,-170,30,13),(-110,110,24,12),(120,-120,22,11))); H=np.where(Z<-256,np.maximum(H,LAKE+2.5+10*side),H); up=ss(-256,-300,Z); H=mix(H,np.where(Z<-256,mix(H,bed+isl,basin),H),1)
rock=ss(.55,.8,R)*.55
E=ctypes.CDLL('build/erode.so').erode; h=H.astype(np.float32).copy(); hd=np.ascontiguousarray((rock+.92*(basin>.02)*(Z<-256)+.6*(side<.02)).clip(0,.97).astype(np.float32)); P=ctypes.POINTER(ctypes.c_float); E(h.ctypes.data_as(P),hd.ctypes.data_as(P),N,ctypes.c_long(520000),ctypes.c_float(2.4),ctypes.c_float(.32),ctypes.c_float(.22)); H=mix(gf(h,.6),h,.5); H=np.where(basin>.5,mix(H,bed+isl,.9),H)
# river from the foot of the dam to the south
RV=[(axis(-236)+4,-240),(axis(-190)+2,-190),(axis(-120)-30,-120),(axis(-40)-46,-40),(axis(40)-16,40),(axis(130)+22,130),(axis(230)+6,230),(axis(330)-30,330),(axis(440)-8,440),(axis(560)+26,560),(axis(690)+4,690),(axis(820)-18,820),(axis(1040),1040)]; RP,_=spline(RV,3.)
def dist(P): # distance to a polyline and the nearest index
    from scipy.spatial import cKDTree; t=cKDTree(P[:,:2]); a,b=t.query(np.stack([X.ravel(),Z.ravel()],1),workers=2); return a.reshape(N,N),b.reshape(N,N)
rd,ri=dist(RP); ry=np.minimum.accumulate(gf(smp(gf(H,6),RP[:,0],RP[:,1]),20))-1.6; ry=np.minimum(ry,np.linspace(ry[0],ry[-1]-4,len(ry))); RY=ry[ri]; rw=7.5+1.5*np.sin(ri/14.); H=np.where(rd<60,np.minimum(H,mix(RY-1.5,np.maximum(H,RY+1.2),ss(rw*.55,rw+7,rd))) if False else mix(mix(RY-1.6,RY+1.1,ss(rw*.5,rw+3,rd)),H,ss(rw+2,rw+46,rd)),H)
# dam: a curved concrete wall, its crest carries the road
DZ=-256.; 
# ---- routes
T={}
T[0]=dict(name='Meadow Run',closed=True,w=7.0,kind='dirt',P=[(108,-128),(118,-60),(104,20),(120,96),(158,160),(150,238),(96,286),(40,292),(-34,268),(-92,284),(-150,330),(-168,404),(-120,452),(-52,448),(6,414),(58,400),(112,424),(172,410),(214,344),(232,262),(226,170),(196,96),(196,20),(204,-60),(178,-134),(136,-158)])
T[1]=dict(name='Dam Road',closed=False,w=7.4,kind='road',P=[(120,120),(134,40),(150,-40),(176,-104),(226,-128),(252,-92),(268,-50),(310,-52),(322,-104),(300,-158),(256,-196),(214,-226),(176,-248),(130,-256),(60,-256),(-10,-256),(-80,-256),(-128,-262),(-172,-296),(-204,-362),(-226,-440),(-236,-520),(-228,-600),(-206,-680),(-160,-750),(-96,-800),(-20,-822),(60,-812),(130,-778),(186,-720),(214,-650)])
c0=lc
T[2]=dict(name='Drydown',closed=True,w=15.,kind='mud',P=[(c0[0]+a,c0[1]+b) for a,b in((-20,205),(-96,180),(-160,110),(-172,30),(-140,-30),(-150,-110),(-96,-176),(-30,-120),(10,-90),(74,-70),(66,-150),(110,-196),(172,-130),(176,-40),(130,-2),(146,70),(120,140),(60,120),(22,60),(-30,70),(-36,120),(10,160),(20,200))])
T[3]=dict(name='Hard Water',closed=True,w=13.,kind='ice',P=[(c0[0]+a,c0[1]+b) for a,b in((30,210),(110,170),(166,90),(150,10),(176,-70),(168,-160),(100,-214),(56,-196),(58,-130),(20,-110),(-20,-140),(-60,-206),(-124,-168),(-150,-90),(-112,-30),(-60,-10),(-20,30),(-70,70),(-150,60),(-172,120),(-110,176),(-40,190))])
T[4]=dict(name='Over the Top',closed=True,w=26.,kind='air',P=[(130,60,46),(90,-60,54),(30,-180,74),(-10,-300,92),(-30,-440,96),(-120,-560,120),(-150,-690,170),(-60,-800,210),(80,-800,205),(190,-700,175),(230,-560,150),(170,-430,118),(200,-300,140),(320,-200,190),(390,-40,230),(360,120,215),(250,230,150),(130,300,86),(20,360,58),(-90,330,60),(-150,220,84),(-120,110,84),(-20,60,58),(60,130,44),(130,150,40)])
C=np.zeros((N,N,4)); OUT={}; road=np.zeros((N,N)); kind=np.zeros((N,N)); allp=[]
for i in range(5):
    t=T[i]; P0=np.array(t['P'],float); S,L=spline(P0,2.5,t['closed']); n=len(S)
    if t['kind'] in('dirt','road'):
        y=smp(gf(H,2.),S[:,0],S[:,1]); g=18 if t['kind']=='road' else 9; pad='wrap' if t['closed'] else 'nearest'; from scipy.ndimage import gaussian_filter1d as g1; y=g1(y,g,mode=pad)
        if i==1: 
            on=(S[:,1]<-250)&(S[:,1]>-262)&(np.abs(S[:,0]-20)<130); y=np.where(on,LAKE+4.2,y); y=g1(np.where((S[:,1]<-262)&(y<LAKE+3.0),LAKE+3.2,y),7,mode=pad); y=np.where(on,LAKE+4.2,y)
        if i==0: # keep clear of the river except at two bridges
            r=np.hypot(S[:,None,0]-RP[None,:,0],S[:,None,1]-RP[None,:,1]); q=r.min(1); k=r.argmin(1); y=np.where(q<34,np.maximum(y,ry[k]+3.0),y); y=g1(y,6,mode=pad)
        gmax=(.115 if i==1 else .16)*2.5; fix=on if i==1 else np.zeros(n+0 if len(S)==n else len(S),bool)
        for _ in range(4000): # no slope steeper than the machines can climb
            dy=np.diff(y); over=np.sign(dy)*np.maximum(np.abs(dy)-gmax,0); 
            if np.abs(over).max()<.002: break
            y[:-1]+=over*.5*(~fix[:-1]); y[1:]-=over*.5*(~fix[1:])
            if t['closed']: y[0]=y[-1]=(y[0]+y[-1])/2
        y=g1(y,4,mode=pad); y=np.where(fix,LAKE+4.2,y)
        d2,ix=dist(S); Y=y[np.minimum(ix,n-1)]; w=t['w']/2; ondam=(np.abs(Z-DZ)<9)&(np.abs(X-20)<118) if i==1 else np.zeros((N,N),bool); water=rd<11; f=ss(w+15,w+1.2,d2); f=np.where(ondam,0,f); f=np.where(water,0,f); H=mix(H,Y-.10,f); C[...,2]=np.maximum(C[...,2],ss(w+2.6,w+.2,d2)*(~ondam)); road=np.maximum(road,ss(w+9,w+2,d2)); S=np.concatenate([S,y[:,None]],1); br=(smp(np.minimum(rd,99.),S[:,0],S[:,1])<13)
        t['bridge']=[int(v) for v in np.where(br)[0]]
    elif t['kind'] in('mud','ice'):
        d2,ix=dist(S); w=t['w']/2; f=ss(w+16,w,d2)*basin; 
        if i==2: tgt=gf(H,5); H=mix(H,np.minimum(tgt,LAKE-1.2),f*.85)
        S=np.concatenate([S,(smp(H,S[:,0],S[:,1]) if i==2 else np.full(n,LAKE))[:,None]],1)
    else: S=S[:,[0,1,2]]; g=smp(H,S[:,0],S[:,1]); S[:,2]=np.maximum(S[:,2],g+17)
    OUT[i]=dict(name=t['name'],closed=t['closed'],w=t['w'],kind=t['kind'],len=round(L,1),p=np.round(S,2).tolist(),bridge=t.get('bridge',[])); print(i,t['name'],round(L),'m','height',S[:,2].min().round(1),S[:,2].max().round(1),'max grade %.2f'%np.abs(np.diff(S[:,2])/2.5).max())
for i in(2,): S=np.array(OUT[i]['p']); S[:,2]=smp(H,S[:,0],S[:,1]); OUT[i]['p']=np.round(S,2).tolist()
# the works yard beside the river
wy=(X>50)&(X<176)&(Z>-238)&(Z<-166); fy=ss(26,0,distance_transform_edt(~wy)*M); yl=float(np.median(H[wy])); yl=max(yl,float(ry.max())+2.4); H=np.where(rd>16,mix(H,yl,fy*(1-road*.0)),H); C[...,2]=np.maximum(C[...,2],ss(8,0,distance_transform_edt(~wy)*M)*(rd>12))
for (px0,px1,pz0,pz1) in((18,84,-114,-74),): # level ground for the hangar
    pd=distance_transform_edt(~((X>px0)&(X<px1)&(Z>pz0)&(Z<pz1)))*M; py=max(float(np.median(H[pd==0])),float(ry.max()*0+ry[(RP[:,1]>pz0-20)&(RP[:,1]<pz1+20)].max()+2.2)); H=np.where((rd>15)&(road<.5),mix(H,py,ss(20,0,pd)),H); C[...,2]=np.maximum(C[...,2],ss(5,0,pd)*.0); PADY=py
# smooth the ribbons once more so the wheels run true
gx,gz=np.gradient(H,M); sl=np.hypot(gx,gz)
# ---- what grows where: R trees, G stones and scree, B bare ground, A grass
inlake=(e<1.08)&(Z<-252)&(H<LAKE+.6); wood=ss(-.12,.22,fbm(X/170,Z/170,4,91)+.55*ss(.05,.5,side)-.35*ss(.75,1,side)-.18*(side<.03)); wood*=ss(1.05,.75,sl)*(H>LAKE*0+2)*ss(300,215,H)*(~inlake)*ss(14,24,rd)*(1-ss(.02,.6,road))*(1-ss(60,0,distance_transform_edt(~wy)*M)*.96)
damz=((np.abs(Z-DZ)<30)&(np.abs(X-20)<160))|(distance_transform_edt(~wy)*M<14); wood*=(~damz)*(1-ss(40,0,pd)); stone=ss(.62,1.0,sl)+ss(250,320,H)*.5; C[...,0]=np.clip(wood,0,1); C[...,1]=np.clip(stone,0,1); C[...,3]=np.clip((1-stone*1.2)*(1-C[...,2])*(~inlake)*ss(3,9,rd-rw*.6),0,1)
r=np.random.default_rng(12); tr=[]; S_=5.2; m=int(W/S_)
for j in range(m):
    for i in range(m):
        x=(i+.1+.8*r.random())*S_-W/2; z=(j+.1+.8*r.random())*S_-W/2; q=r.random(); a,b,c,d_=r.random(4); I=min(N-1,max(0,int((x+W/2)/M))); J=min(N-1,max(0,int((z+W/2)/M))); p=wood[J,I]
        if q>p*.62 or max(abs(x),abs(z))>1015: 
            if not(q<.010 and C[J,I,3]>.8 and road[J,I]<.02 and side[J,I]<.35 and rd[J,I]>16 and not wy[J,I] and not damz[J,I]): continue
        hgt=H[J,I]; con=ss(70,170,hgt)+.35*fbm(np.array([x/140.]),np.array([z/140.]),2,101)[0]; k=(0 if b<.5 else 1) if a<con+.12 else (2 if a<con+.30 and hgt>60 else (3 if b<.5 else 4)); tr.append((x,z,smp(H,[x],[z])[0]-.08,c*6.283,.72+d_*.55,k))
tr=np.array(tr); print('trees',len(tr),np.bincount(tr[:,5].astype(int)))
from scipy.spatial import cKDTree
can=np.zeros((N,N)); 
for x,z,y,_,s,k in tr: 
    I=int((x+W/2)/M); J=int((z+W/2)/M); can[max(0,J-1):J+2,max(0,I-1):I+2]=np.maximum(can[max(0,J-1):J+2,max(0,I-1):I+2],.8)
can=gf(can,1.3); C[...,0]=np.clip(can*1.25,0,1)
os.makedirs('public/map',exist_ok=True); h16=np.clip((H+20)/560*65535,0,65535).astype(np.uint16); dx=np.diff(h16.astype(np.int32),axis=1,prepend=0).astype(np.int16)
open('public/map/h.bin','wb').write(gzip.compress(((h16&255).astype(np.uint8).tobytes()+(h16>>8).astype(np.uint8).tobytes()),9,mtime=0)); from PIL import Image; Image.fromarray((C*255).astype(np.uint8),'RGBA').save('public/map/ctl.png',optimize=True)
q=np.zeros(len(tr),dtype=[('x','<i2'),('z','<i2'),('y','<u2'),('r','u1'),('s','u1'),('k','u1'),('p','u1')]); q['x']=np.round(tr[:,0]*30); q['z']=np.round(tr[:,1]*30); q['y']=np.round((tr[:,2]+20)*100); q['r']=tr[:,3]/6.2832*255; q['s']=tr[:,4]*128; q['k']=tr[:,5]; open('public/map/trees.bin','wb').write(gzip.compress(q.tobytes(),9,mtime=0))
json.dump(dict(size=W,lake=LAKE,dam=dict(z=DZ,x0=-100,x1=140,top=LAKE+4.2),pad=[18,-114,84,-74,round(PADY,2)],yard=[50,-238,176,-166,round(yl,2)],lakec=[round(lc[0],1),lc[1]],river=dict(p=np.round(np.concatenate([RP,ry[:,None]],1),2).tolist(),w=8.2),routes=[OUT[i] for i in range(5)]),open('public/map/map.json','w'),separators=(',',':')); np.save('build/H.npy',H); print({f:os.path.getsize('public/map/'+f)//1024 for f in os.listdir('public/map')},'yard',yl,'H',H.min(),H.max())
L_=np.array([-.6,.6,.5]); n=np.stack([-gz,np.ones_like(H),-gx],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True); sh=np.clip((n*L_/np.linalg.norm(L_)).sum(-1),0,1); im=np.stack([sh*(.45+.3*C[...,1]+.3*C[...,2]-.15*can),sh*(.55+.2*C[...,1]-.1*can),sh*(.35+.3*C[...,1])],-1); im=np.where((inlake|(rd<7))[...,None],im*A if False else np.stack([sh*.2,sh*.35,sh*.6],-1),im)
for i,c in enumerate(((1,.8,.2),(1,.2,.2),(.9,.5,.1),(.6,.9,1),(1,.4,1))):
    for x,z,y in OUT[i]['p']: J=int((z+W/2)/M); I=int((x+W/2)/M); im[max(0,J-1):J+1,max(0,I-1):I+1]=c
Image.fromarray((np.clip(im,0,1)*255).astype(np.uint8)).save('/tmp/map.png')
