# Every surface in the game, made from noise and geometry. Produced by Jack Orville Rose Jr
import numpy as np, cv2, os
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter as gf
OUT=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'../public/tex/');R=np.random.default_rng(11)
def noise(n,beta,lo=1,hi=1e9,seed=0,ani=(1,1)):
    r=np.random.default_rng(seed);f=np.fft.fftfreq(n)*n;fx,fy=np.meshgrid(f*ani[0],f*ani[1]);k=np.hypot(fx,fy);k[0,0]=1;a=k**(-beta/2)*(k>=lo)*(k<=hi);a[0,0]=0
    z=np.fft.ifft2(np.fft.fft2(r.standard_normal((n,n)))*a).real;return ((z-z.mean())/z.std()).astype(np.float32)
def vor(n,cnt,seed,jit=1.0,sx=1.0): # tileable cells: distance1, distance2, id
    r=np.random.default_rng(seed);p=r.random((cnt,2));q=np.concatenate([p+np.array([i,j]) for i in(-1,0,1) for j in(-1,0,1)]);ids=np.tile(np.arange(cnt),9);g=(np.arange(n)+.5)/n;X,Y=np.meshgrid(g,g);S=np.array([sx,1]);d,i=cKDTree(q*S).query(np.stack([X.ravel(),Y.ravel()],1)*S,k=2,workers=-1);return d[:,0].reshape(n,n).astype(np.float32),d[:,1].reshape(n,n).astype(np.float32),ids[i[:,0]].reshape(n,n)
N01=lambda a:np.clip((a-a.min())/(np.ptp(a)+1e-9),0,1);sst=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def normal(h,s): # h in texels
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))*.5*s;gy=(np.roll(h,-1,0)-np.roll(h,1,0))*.5*s;l=1/np.sqrt(gx*gx+gy*gy+1);return -gx*l,gy*l
def save(name,col,h,s,rough,q=88):
    nx,ny=normal(h,s);cv2.imwrite(OUT+name+'_c.webp',(np.clip(col,0,1)*255).astype(np.uint8)[:,:,::-1],[cv2.IMWRITE_WEBP_QUALITY,q]);n=np.stack([nx*.5+.5,ny*.5+.5,np.broadcast_to(rough,h.shape)],2);cv2.imwrite(OUT+name+'_n.webp',(np.clip(n,0,1)*255).astype(np.uint8)[:,:,::-1],[cv2.IMWRITE_WEBP_QUALITY,q+3])
mix=lambda a,b,w:a*(1-w[...,None])+b*w[...,None]
C=lambda *a:np.array(a,np.float32)
def flat(c,n): return np.ones((n,n,3),np.float32)*C(*c)
n=1024
# asphalt, 3 m tile: stones in tar, worn tracks, cracks
a1,a2,ai=vor(n,26000,1);b1,b2,bi=vor(n,5200,2);st=np.random.default_rng(1).random(26000)[ai];big=np.random.default_rng(2).random(5200)[bi]
stone=sst(0.,.0028,a2-a1);h=stone*(.5+.5*st)*1.0+sst(0,.006,b2-b1)*(big>.72)*.9+noise(n,2.2,2,40,3)*.5
c1,c2,_=vor(n,26,4);w=noise(n,2,3,60,5)*.012;crack=1-sst(.0,.0035,np.abs(c2-c1+w*.4)+sst(-.2,.5,noise(n,2.4,1,8,6))*.02);h-=crack*3
v=.115+.05*(st-.5)*stone+.018*noise(n,1.8,1,30,7)+.035*(big>.8)*sst(0,.006,b2-b1);col=np.stack([v*1.03,v,v*.98],2);col=mix(col,flat((.035,.034,.034),n),crack);save('asphalt',col,h,1.5,.78-.12*stone*st+.1*crack)
# gravel, 2.4 m
g1,g2,gi=vor(n,3600,8);q1,q2,qi=vor(n,15000,9);rs=np.random.default_rng(9);gr=rs.random(3600)[gi];dome=sst(0,.012,g2-g1)*(.45+.55*gr);small=sst(0,.005,q2-q1)*rs.random(15000)[qi]*.35;h=np.maximum(dome,small)*5+noise(n,2,2,30,10)*.8;t=.5*gr+.5*N01(noise(n,1.5,8,200,12));col=mix(flat((.17,.145,.115),n),flat((.36,.33,.29),n),t)*(.45+.6*np.maximum(dome,small))[...,None];save('gravel',col,h,1.1,.86)
# rock face, 7 m: folded strata
u=noise(n,2.6,1,60,20);X,Y=np.meshgrid(np.arange(n)/n,np.arange(n)/n);r1,r2,ri=vor(n,130,21,sx=.55);r3,r4,rj=vor(n,900,22,sx=.6);rr=np.random.default_rng(22);warp=.03*u
plane=rr.random(130)[ri]*1.0+(rr.random(130)[ri]-.5)*r1*14;pl2=rr.random(900)[rj]*.35+(rr.random(900)[rj]-.5)*r3*12
h=(plane*1.6+pl2*1.2)*18+noise(n,2.2,2,200,23)*2.6-(1-sst(0,.012,r2-r1))*9-(1-sst(0,.005,r4-r3))*3.5+4*np.sin((Y*9+.35*u)*2*np.pi*1.)*.35
t=N01(gf(h,2,mode='wrap'));col=mix(flat((.145,.14,.14),n),flat((.40,.375,.345),n),t**1.2);col=mix(col,flat((.30,.21,.13),n),.45*sst(.5,1.6,noise(n,2.4,1,20,24)));col=mix(col,flat((.12,.15,.08),n),.5*sst(.7,1.7,noise(n,2.2,2,40,25)));cav=np.clip((h-gf(h,10,mode='wrap'))*.05,-.5,.4);col*=(1+cav)[...,None];save('rock',col,h,.62,.72+.1*t)
# meadow, 3 m: blades painted
h=noise(n,1.9,2,90,30)*3;im=np.zeros((n,n,3),np.float32)+C(.055,.052,.03);H=np.zeros((n,n),np.float32)
rg=np.random.default_rng(31)
pal=np.array([(.13,.16,.055),(.17,.19,.07),(.10,.13,.05),(.24,.21,.10),(.30,.25,.13),(.09,.11,.045)])
bl=(im*255).astype(np.uint8).copy();HH=np.zeros((n,n),np.uint8)
for k in range(30000):
    x,y=rg.random(2)*n;an=rg.random()*6.28;L=rg.uniform(10,34);cu=rg.uniform(-.5,.5);cc=pal[rg.integers(6)]*rg.uniform(.7,1.35)*(.55+.6*k/30000);pts=[(x+np.cos(an+cu*t)*L*t,y+np.sin(an+cu*t)*L*t) for t in(0,.5,1)]
    for ox in(-n,0,n):
        for oy in(-n,0,n):
            P=np.array([(p[0]+ox,p[1]+oy) for p in pts]);
            if P.max()<0 or P.min()>n and 0: continue
            if P[:,0].max()<0 or P[:,1].max()<0 or P[:,0].min()>n or P[:,1].min()>n: continue
            P=(P*8).astype(np.int32).reshape(-1,1,2);cv2.polylines(bl,[P],False,tuple(float(v*255) for v in cc),1 if L<22 else 2,cv2.LINE_AA,3);cv2.polylines(HH,[P],False,int(60+190*k/30000),2,cv2.LINE_AA,3)
save('grass',bl.astype(np.float32)/255,HH.astype(np.float32)/255*5+h,.8,.9)
# forest floor, 3 m: needles, bark, small stones
bl=np.full((n,n,3),0,np.uint8);base=mix(flat((.06,.045,.03),n),flat((.12,.085,.05),n),N01(noise(n,1.8,2,90,33)));bl=(base*255).astype(np.uint8);HH=np.zeros((n,n),np.uint8)
for k in range(26000):
    x,y=rg.random(2)*n;an=rg.random()*6.28;L=rg.uniform(8,22);cc=np.array([(.26,.15,.07),(.19,.11,.055),(.32,.20,.10),(.12,.14,.05)][rg.integers(4)])*rg.uniform(.6,1.25);P=(np.array([(x,y),(x+np.cos(an)*L,y+np.sin(an)*L)])*8).astype(np.int32).reshape(-1,1,2);cv2.polylines(bl,[P],False,tuple(float(v*255) for v in cc),1,cv2.LINE_AA,3);cv2.polylines(HH,[P],False,int(60+190*k/26000),1,cv2.LINE_AA,3)
save('needles',bl.astype(np.float32)/255,HH.astype(np.float32)/255*3+noise(n,2.2,1,40,34)*3,.8,.88)
# snow, 4 m
h=noise(n,2.8,1,60,40)*7+noise(n,1.2,40,500,41)*.35;t=N01(gf(h,3,mode='wrap'));col=mix(flat((.62,.68,.76),n),flat((.86,.89,.93),n),t);spark=(noise(n,0,1,1e9,42)>3.1);save('snow',col,h,.35,np.where(spark,.12,.62))
# dry stone wall, 2.4 m x 1.2 m repeated (square tex)
def blocks(rows,avg,seed,gap):
    r=np.random.default_rng(seed);h=np.zeros((n,n),np.float32);idm=np.zeros((n,n),np.int32);ys=np.cumsum(r.uniform(.7,1.3,rows));ys=(np.concatenate([[0],ys])/ys[-1]*n).astype(int);k=0;warp=noise(n,2.2,2,30,seed+1)*4;yy,xx=np.mgrid[0:n,0:n]
    for j in range(rows):
        cnt=max(2,int(avg*r.uniform(.7,1.3)));xs=np.cumsum(r.uniform(.55,1.5,cnt));xs=xs/xs[-1]*n;o=r.uniform(0,n)
        for i in range(cnt):
            x0=(xs[i-1] if i else 0)+o;x1=xs[i]+o;cx=((xx-x0+warp)%n);wd=x1-x0;cy=yy-ys[j]+np.roll(warp,300,0);hd=ys[j+1]-ys[j];m=(cx<wd)&(cy>=0)&(cy<hd)
            e=np.minimum(np.minimum(cx,wd-cx),np.minimum(cy,hd-cy));v=sst(gap*.4,gap*2.6,e);k+=1;h=np.where(m,v*(8+4*r.random())+(cx/wd-.5)*r.uniform(-5,5)+(cy/hd-.5)*r.uniform(-4,4)*v,h);idm=np.where(m,k,idm)
    return h,idm,k
h,idm,k=blocks(9,7,50,9);rc=np.random.default_rng(51).random((k+1,3));tone=(.6+.6*rc[idm][:,:,0]);wrm=rc[idm][:,:,1];h+=noise(n,2,4,200,52)*.9;col=mix(flat((.25,.245,.24),n),flat((.34,.29,.23),n),wrm)*tone[...,None]*(.25+.75*sst(0,8,h))[...,None];col=mix(col,flat((.12,.16,.07),n),.6*sst(.6,1.6,noise(n,2.3,2,30,53)));save('stone',col,h,.8,.85)
# cut blocks for tunnels and parapets
h,idm,k=blocks(6,4.6,60,6);rc=np.random.default_rng(61).random((k+1,2));h+=noise(n,1.8,6,250,62)*.8;col=mix(flat((.22,.215,.21),n),flat((.33,.31,.28),n),rc[idm][:,:,0])*(.35+.65*sst(0,7,h))[...,None];col=mix(col,flat((.50,.48,.44),n),.4*sst(.9,2.0,noise(n,2.4,2,40,63,(1,.3))));col=mix(col,flat((.06,.065,.05),n),.6*sst(.5,1.8,noise(n,2.4,2,30,64,(1,.25))));save('block',col,h,.7,.7)
# bark / logs
u=noise(n,2.0,3,200,70,(.25,2.2));r1,r2,ri=vor(n,520,71,sx=.35);h=sst(0,.022,r2-r1)*7+u*1.6;col=mix(flat((.07,.05,.036),n),flat((.23,.17,.12),n),N01(gf(h,1.5,mode='wrap')));save('bark',col,h,.9,.9)
# planks
h=np.zeros((n,n),np.float32);col=np.zeros((n,n,3),np.float32);r=np.random.default_rng(75);g=noise(n,1.9,2,300,76,(.06,1.));e=np.minimum(X*8%1,1-X*8%1)
idx=(X*8).astype(int);g=np.stack([np.roll(noise(n,1.9,2,300,76+0,(1.6,.05)),r.integers(n),0)[:,i] for i in range(n)],1);tone=r.uniform(.7,1.25,8)[idx];h=sst(0,.045,e)*6+g*.7;col=mix(flat((.12,.085,.06),n),flat((.30,.225,.16),n),N01(g))*tone[...,None]*(.3+.7*sst(0,.05,e))[...,None];save('plank',col,h,.8,.75)
# roof slates
row=12;yy=Y*row;j=yy.astype(int);xx=(X*9+.5*(j%2))%9;i=xx.astype(int);fx=xx-i;fy=yy-j;rt=np.random.default_rng(80).random((row,9))[j,i];e=np.minimum(np.minimum(fx,1-fx)*1.3,(1-fy));h=fy*7+sst(0,.05,e)*3+rt*2+noise(n,2,4,200,81)*.5;col=mix(flat((.10,.085,.085),n),flat((.22,.15,.125),n),rt)*(.4+.6*sst(0,.05,e))[...,None];col=mix(col,flat((.10,.13,.06),n),.4*sst(.8,1.8,noise(n,2.3,2,30,82)));save('slate',col,h,.8,.6)
# plaster
h=noise(n,2.3,2,300,85)*1.6;col=flat((.62,.57,.48),n)*(1+.05*noise(n,2,1,30,86))[...,None];col=mix(col,flat((.26,.22,.18),n),.55*sst(.7,2.0,noise(n,2.5,1,20,87,(1,.3))));save('plaster',col,h,.7,.88)
# hedge leaves
bl=np.full((n,n,3),(10,12,6),np.uint8);HH=np.zeros((n,n),np.uint8)
for k in range(15000):
    x,y=rg.random(2)*n;an=rg.random()*180;L=rg.uniform(9,17);cc=np.array([(.07,.13,.045),(.10,.17,.055),(.05,.10,.04),(.13,.17,.06)][rg.integers(4)])*(.35+1.0*k/15000)*rg.uniform(.8,1.3)
    for ox in(-n,0,n):
        for oy in(-n,0,n):
            if -20<x+ox<n+20 and -20<y+oy<n+20: cv2.ellipse(bl,(int(x+ox),int(y+oy)),(int(L),int(L*.5)),an,0,360,tuple(float(v*255) for v in cc),-1,cv2.LINE_AA);cv2.ellipse(HH,(int(x+ox),int(y+oy)),(int(L),int(L*.5)),an,0,360,int(50+200*k/15000),-1,cv2.LINE_AA)
save('hedge',bl.astype(np.float32)/255,gf(HH.astype(np.float32),1,mode='wrap')/255*10,.9,.6)
# pine branch card with alpha (three variants stacked in a square), plus bare twig
S=1024;im=np.zeros((S,S,4),np.float32)
def branch(cx,cy,L,ang,depth,lay,rg,snow=False):
    x0,y0=cx,cy;stepn=int(L/7);a=ang
    for s in range(stepn):
        x1=x0+np.cos(a)*7;y1=y0+np.sin(a)*7;t=s/stepn;cv2.line(lay[0],(int(x0*8),int(y0*8)),(int(x1*8),int(y1*8)),(28,38,50),max(1,int(6*(1-t)*(1 if depth==0 else .6))),cv2.LINE_AA,3);cv2.line(lay[1],(int(x0*8),int(y0*8)),(int(x1*8),int(y1*8)),255,max(1,int(6*(1-t)*(1 if depth==0 else .6))),cv2.LINE_AA,3)
        if depth==0 and s>3 and s%4==0:
            for sg in(-1,1): branch(x1,y1,L*.46*(1-t*.72)*rg.uniform(.8,1.15),a+sg*rg.uniform(.6,.95),1,lay,rg)
        for q in range(4 if depth else 3):
            for sg in(-1,1):
                b=a+sg*rg.uniform(.45,1.1);l=rg.uniform(13,24)*(1-.35*t);c=np.array([(26,52,30),(34,66,38),(22,44,30),(44,74,40)][rg.integers(4)])*rg.uniform(.8,1.5);p0=(int(x0*8),int(y0*8));p1=(int((x0+np.cos(b)*l)*8),int((y0+np.sin(b)*l)*8));cv2.line(lay[0],p0,p1,tuple(float(v) for v in c),1,cv2.LINE_AA,3);cv2.line(lay[1],p0,p1,255,1,cv2.LINE_AA,3)
        x0,y0=x1,y1;a+=rg.normal(0,.03)
lay=[np.zeros((S,S,3),np.uint8),np.zeros((S,S),np.uint8)]
for v in range(2): branch(24,256+v*512,S*.93,0,0,lay,np.random.default_rng(90+v))
a=lay[1].astype(np.float32)/255;a=np.clip(a*1.5,0,1);k=cv2.blur(lay[0].astype(np.float32),(9,9));ka=cv2.blur(a,(9,9))[...,None]+1e-3;fill=np.where(a[...,None]>.1,lay[0],np.clip(k/ka,0,90));cv2.imwrite(OUT+'pine.webp',np.dstack([fill,a*255]).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,92])
# grass tuft card
lay=[np.zeros((512,512,3),np.uint8),np.zeros((512,512),np.uint8)]
for k in range(170):
    x=256+rg.normal(0,95);l=rg.uniform(160,470)*np.exp(-((x-256)/210)**2);cu=rg.normal(0,90);c=np.array([(38,74,62),(60,104,96),(48,82,58),(80,124,130)][rg.integers(4)])*rg.uniform(.7,1.3);P=np.array([(x+cu*t*t,511-l*t) for t in np.linspace(0,1,9)]);
    for i in range(8): w=max(1,int(5*(1-i/8)));cv2.line(lay[0],tuple((P[i]*8).astype(int)),tuple((P[i+1]*8).astype(int)),tuple(float(v) for v in c*(.45+.7*i/8)),w,cv2.LINE_AA,3);cv2.line(lay[1],tuple((P[i]*8).astype(int)),tuple((P[i+1]*8).astype(int)),255,w,cv2.LINE_AA,3)
a=lay[1];fill=np.where(a[...,None]>20,lay[0],np.array([45,80,72]));cv2.imwrite(OUT+'tuft.webp',np.dstack([fill,a]).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,92])
# headlight pattern: hot centre, flat top cut, streaks from the glass
s=512;X,Y=np.meshgrid((np.arange(s)+.5)/s*2-1,(np.arange(s)+.5)/s*2-1);r=np.hypot(X,Y)
beam=1.0*np.exp(-((X/.20)**2+((Y-.02)/.075)**2))+.42*np.exp(-((X/.42)**2+((Y-.06)/.13)**2))+.12*np.exp(-((X/.62)**2+((Y-.16)/.34)**2));beam*=.10+.90*sst(-.12,.01,Y+.10*np.clip(X,0,.5));beam*=1/(1+np.clip(Y-.06,0,1)*5.5)**1.6;beam*=1+.06*np.sin(X*70+2*np.sin(Y*7));beam*=sst(1.0,.45,r);beam=gf(beam,3);beam/=beam.max();b=(beam**(1/2.2)*255).astype(np.uint8);cv2.imwrite(OUT+'beam.png',np.dstack([b,b,b]))
# noise volume slice for fog and dirt
z=np.stack([N01(noise(256,2.6,1,60,s)) for s in(100,101,102)],2);cv2.imwrite(OUT+'noise.png',(z*255).astype(np.uint8))
os.system('du -sh '+OUT)
