# Foundry Nine texture bake. Produced by Jack Orville Rose Jr. All maps are generated here, so no outside licence applies.
import numpy as np, cv2, sys
from scipy.spatial import cKDTree
N=1024; OUT=sys.argv[1]; rng=np.random.default_rng(9)
fy=np.fft.fftfreq(N)[:,None]*N; fx=np.fft.rfftfreq(N)[None,:]*N; R=np.hypot(fx,fy); R[0,0]=1
def noise(beta=1.0,lo=1,hi=512,sx=1,sy=1):
    r=np.hypot(fx*sx,fy*sy); r[0,0]=1
    F=np.fft.rfft2(rng.standard_normal((N,N)))*r**(-beta)*((R>=lo)&(R<=hi))
    a=np.fft.irfft2(F,s=(N,N)); a=(a-a.mean())/a.std(); return np.clip(a*.22+.5,0,1)
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def blur(a,s): 
    p=int(s*3)+1; b=cv2.copyMakeBorder(a.astype(np.float32),p,p,p,p,cv2.BORDER_WRAP); return cv2.GaussianBlur(b,(0,0),s)[p:-p,p:-p]
def cells(n):
    p=rng.random((n,2))*N; q=np.concatenate([p+[i*N,j*N] for i in(-1,0,1) for j in(-1,0,1)])
    yy,xx=np.mgrid[0:N,0:N]; d,i=cKDTree(q).query(np.stack([yy,xx],-1).reshape(-1,2),k=2,workers=2)
    return d[:,0].reshape(N,N),d[:,1].reshape(N,N),(i[:,0]%n).reshape(N,N)
yy,xx=np.mgrid[0:N,0:N].astype(np.float32); U=xx/N; V=yy/N
def col(*c): return np.array(c,np.float32)/255
def mix(a,b,m): return a*(1-m[...,None])+b*m[...,None]
def scratches(n,w=1,L=200):
    a=np.zeros((N,N),np.float32)
    for _ in range(n):
        x,y=rng.random(2)*N; t=rng.random()*6.28; l=rng.random()**2*L+10; 
        for ox in(-N,0,N):
            for oy in(-N,0,N): cv2.line(a,(int(x+ox),int(y+oy)),(int(x+ox+np.cos(t)*l),int(y+oy+np.sin(t)*l)),float(.3+.7*rng.random()),w,cv2.LINE_AA)
    return a
def save(i,name,alb,h,rough,metal,strength=3.0,aoK=1.0):
    h=h.astype(np.float32); gx=(np.roll(h,-1,1)-np.roll(h,1,1))*strength*N/256; gy=(np.roll(h,-1,0)-np.roll(h,1,0))*strength*N/256
    n=np.stack([-gx,gy,np.ones_like(h)],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True)
    ao=np.clip(1-np.clip(blur(h,8)-h,0,1)*4*aoK-np.clip(blur(h,30)-h,0,1)*1.5*aoK,.15,1)
    alb=np.clip(alb,0,1)
    a=(np.clip(alb,0,1)*255+.5).astype(np.uint8)
    b=(np.stack([n[...,0]*.5+.5,n[...,1]*.5+.5,np.clip(rough,.04,1)],-1)*255+.5).astype(np.uint8)
    c=(np.stack([np.clip(metal,0,1),ao,np.zeros_like(ao)],-1)*255+.5).astype(np.uint8)
    for s,arr,q in(('a',a,90),('n',b,92),('m',c,86)): cv2.imwrite(f'{OUT}/{i:02d}{s}.jpg',arr[...,::-1],[cv2.IMWRITE_JPEG_QUALITY,q])
    print(i,name)
one=np.ones((N,N),np.float32)
# 0 polished concrete, stained
f=noise(1.5); g=noise(.6,20); st=ss(.55,.8,noise(1.8,1,40)); d1,d2,_=cells(26); crack=(1-ss(0,2.0,np.abs(d2-d1)+(noise(1.2)-.35)*12))*0; pit=ss(.79,.9,noise(.2,60))
al=mix(one[...,None]*col(142,136,127),col(104,99,93),f); al=mix(al,col(70,62,54),st*.55); al*=(1+(g-.5)*.22)[...,None]; al=mix(al,col(38,34,30),np.clip(crack,0,1)*.8); al=mix(al,col(60,55,50),pit*.7); s=scratches(120); al*=(1+s*.12)[...,None]
save(0,'concrete',al,f*.10+g*.05-crack*.22-pit*.2-s*.02,.62+g*.2-st*.28-f*.1+crack*.2,0*f,1.6)
# 1 painted steel, tintable
f=noise(1.6); g=noise(.4,60); chip=ss(.70,.74,noise(1.3,4)*.75+noise(.8,30)*.3); rust=np.clip(blur(chip,7)*1.6,0,1)*(1-chip); dirt=ss(.4,.85,noise(1.7,1,60)); s=scratches(160)
al=mix(one[...,None]*col(214,211,204),col(176,172,165),f); al=mix(al,col(92,70,52),rust*.55); al=mix(al,col(120,112,100),dirt*.35); al=mix(al,col(150,146,140),chip); al=mix(al,col(128,122,115),np.clip(s,0,1)*.5)
save(1,'paint',al,(1-chip)*.16+f*.03+g*.012-s*.05,.42+dirt*.3+g*.1+rust*.3-chip*.05,np.clip(chip+s*.4,0,1),1.8)
# 2 tread plate
def lens(cx,cy,a,L,w):
    dx=(U*8-cx+4)%8-4; dy=(V*8-cy+4)%8-4; u=dx*np.cos(a)+dy*np.sin(a); v=-dx*np.sin(a)+dy*np.cos(a); return ss(1.,.62,np.sqrt((u/L)**2+(v/w)**2+ (np.abs(u)/L)**4*.0))
h=np.zeros((N,N),np.float32)
for i in range(8):
    for j in range(8): h=np.maximum(h,lens(i+.5,j+.5,.785 if (i+j)%2 else -.785,.52,.15))
f=noise(1.4); g=noise(.4,60); w=ss(.45,.75,noise(1.8,1,30)); s=scratches(260)
al=mix(one[...,None]*col(118,116,113),col(84,80,76),f); al=mix(al,col(86,58,40),(1-h)*w*.7); al=mix(al,col(190,188,184),h*.55*(.5+f)); al*=(1+(g-.5)*.2+s*.15)[...,None]
save(2,'tread',al,h*.5+f*.05+g*.02-s*.03,.5+g*.15-h*.18+(1-h)*w*.25,.92-(1-h)*w*.6,1.5)
# 3 brushed steel
f=noise(1.6); b=noise(.5,8,512,.03,1.); s=scratches(300)
al=mix(one[...,None]*col(176,176,174),col(140,139,138),f*.6+b*.4); al*=(1+(b-.5)*.25+s*.1)[...,None]
save(3,'steel',al,b*.05+f*.04-s*.03,.3+b*.22+f*.15,one*.98,1.4)
# 4 rusty iron
f=noise(1.5); g=noise(.7,12); m=noise(1.1,3); fl=ss(.5,.58,m)
al=mix(one[...,None]*col(108,60,36),col(66,40,30),f); al=mix(al,col(158,92,48),ss(.55,.85,g)*.6); al=mix(al,col(74,68,64),(1-fl)*.75)
save(4,'rust',al,fl*.10+g*.12+f*.08,.72+g*.2-(1-fl)*.2,(1-fl)*.75,1.9)
# 5 corrugated sheet (ribs along V)
p=.5+.5*np.cos(U*2*np.pi*16); p=ss(.1,.9,p); f=noise(1.6); g=noise(.4,60); r=ss(.58,.78,noise(1.5,2,80)+ (1-p)*.12); streak=noise(1.0,2,200,1,.06)
al=mix(one[...,None]*col(186,186,180),col(150,150,146),f); al=mix(al,col(122,76,48),r*.7); al*=(.82+.3*p*.6+(streak-.5)*.3)[...,None]
save(5,'corrugated',al,p*.9+g*.01,.45+r*.35+g*.1,.75-r*.55,1.0,.5)
# 6 refractory brick
rows=16; ro=np.floor(V*rows); u=U*8+(ro%2)*.5; bx=np.abs(u%1-.5)*2; by=np.abs((V*rows)%1-.5)*2; wob=(noise(1.2,8)-.5)*.10; br=ss(.985,.90,bx+wob)*ss(.965,.82,by+wob); idx=((np.floor(u)%8)+ro*8).astype(int); rnd=rng.random(256)[idx%256]; rn2=rng.random(256)[idx%256]
f=noise(1.3); g=noise(.5,30); soot=ss(.4,.8,noise(1.9,1,20))
al=mix(one[...,None]*col(150,104,78),col(118,72,54),rnd); al=mix(al,col(172,140,108),(rn2>.82)*.6); al*=(1+(g-.5)*.4)[...,None]; al=mix(al,col(74,68,62),1-br); al=mix(al,col(38,32,29),soot*.16)
save(6,'brick',al,br*.5+g*.08+f*.05+rnd*.08*br,.8+g*.12-soot*.1,0*f,1.7)
# 7 rubber belt with cleats
t=np.abs((V*8)%1-.5)*2; cl=ss(.82,.92,t); g=noise(.3,80); f=noise(1.5); wv=.5+.5*np.sin(U*2*np.pi*128)*np.sin(V*2*np.pi*128)
al=mix(one[...,None]*col(44,43,43),col(66,62,57),f); al=mix(al,col(88,82,74),cl*.5); al*=(.9+wv*.2)[...,None]
save(7,'belt',al,cl*.45+wv*.03+g*.02,.78+g*.1-cl*.12,0*f,1.6)
# 8 bar grating
a=ss(.55,.72,np.abs((U*32)%1-.5)*2); b=ss(.80,.9,np.abs((V*8)%1-.5)*2); gr=np.maximum(a,b*.9); f=noise(1.4); g=noise(.4,60)
al=mix(one[...,None]*col(14,13,13),col(132,126,118),gr); al=mix(al,col(104,66,42),gr*ss(.5,.8,f)*.6); al*=(1+(g-.5)*.2)[...,None]
save(8,'grate',al,gr*.9+g*.02,.55+g*.15,gr*.85,1.3,.8)
# 9 wet rock
d1,d2,c=cells(70); f=noise(1.6); g=noise(.9,10); h=(1-np.clip(d1/90,0,1))*.4+rng.random(70)[c]*.35+f*.5+g*.18; e=1-ss(0,9,d2-d1); h=blur(h,1.5)-e*.18
wet=ss(.62,.35,h/h.max()); al=mix(one[...,None]*col(92,88,86),col(58,56,58),f); al=mix(al,col(112,98,82),ss(.5,.8,noise(1.4))*.35); al*=(1-wet*.45+(g-.5)*.35)[...,None]
save(9,'rock',al,h*.8,.78-wet*.62+g*.1,0*f,2.2)
# 10 crate planks
pl=8; pi=np.floor(U*pl); e=ss(.98,.9,np.abs((U*pl)%1-.5)*2); r=rng.random(pl)[pi.astype(int)]; gn=noise(.9,2,400,1,.05); f=noise(1.5); k=np.zeros((N,N),np.float32)
for _ in range(14): x,y=rng.random(2)*N; k=np.maximum(k,np.exp(-(((xx-x)/9)**2+((yy-y)/15)**2)))
al=mix(one[...,None]*col(176,136,92),col(132,96,62),np.clip(gn*1.0,0,1)); al*=(.82+.32*r)[...,None]; al=mix(al,col(70,46,30),k*.8); al=mix(al,col(36,26,20),1-e); al=mix(al,col(96,82,68),ss(.5,.8,f)*.35)
save(10,'planks',al,e*.35+gn*.10+r*.05*e-k*.04,.72+gn*.15,0*f,1.6)
# 11 hazard stripe paint, worn
sp=ss(.47,.53,np.abs(((U+V)*4)%1-.5)*2); f=noise(1.6); chip=ss(.60,.66,noise(1.2,4)*.8+noise(.6,40)*.25); g=noise(.4,60); d=ss(.4,.8,noise(1.7,1,60))
al=mix(one[...,None]*col(224,162,44),col(38,36,35),sp); al=mix(al,col(120,113,104),chip); al=mix(al,col(92,82,70),d*.35)
save(11,'hazard',al,(1-chip)*.10+g*.02,.5+d*.25+g*.1,chip*.35,1.5)
# 12 cast iron / slag crust
d1,d2,c=cells(120); f=noise(1.5); g=noise(.6,20); e=1-ss(0,7,d2-d1)
al=mix(one[...,None]*col(52,50,51),col(34,32,33),f); al=mix(al,col(84,72,64),ss(.6,.85,g)*.4); al*=(1-e*.4)[...,None]
save(12,'slag',al,f*.3+g*.22+rng.random(120)[c]*.15-e*.3,.66+g*.2,.45*one,2.0)
# 13 woven cloth
wx=.5+.5*np.sin(U*2*np.pi*96); wy=.5+.5*np.sin(V*2*np.pi*96); ck=((np.floor(U*96)+np.floor(V*96))%2); h=np.where(ck>0,wx,wy); g=noise(.5,30); f=noise(1.6)
al=one[...,None]*col(210,206,200); al=al*(.72+.34*h+(g-.5)*.2+(f-.5)*.15)[...,None]
save(13,'cloth',al,blur(h,1.2)*.35+g*.05,.88*one,0*f,1.0)
