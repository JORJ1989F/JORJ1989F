# Lock and Barrel. Produced by Jack Orville Rose Jr. Paints the surfaces: glazed tile, quarry tile, stone, ice, iron, brass. 2048 pixels for each 2 m, so about 1000 a metre.
import numpy as np, cv2, os, sys
N=2048; os.makedirs('public/tex',exist_ok=True); fx=np.fft.fftfreq(N)[:,None]*N; fy=np.fft.rfftfreq(N)[None]*N; yy,xx=np.mgrid[0:N,0:N].astype(np.float32)/N
def fbm(seed,b=2.,lo=1,hi=1024,sx=1,sy=1):
    w=np.fft.rfft2(np.random.default_rng(seed).standard_normal((N,N)).astype(np.float32)); q=np.sqrt((fx*sy)**2+(fy*sx)**2); q[0,0]=1; a=q**(-b/2)*(q>=lo)*(q<=hi); a[0,0]=0; x=np.fft.irfft2(w*a,(N,N)); return ((x-x.mean())/x.std()).astype(np.float32)
ss=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)); H=lambda h:np.array([int(h[i:i+2],16) for i in(1,3,5)],np.float32)/255
def mix(a,b,t): return a+(b-a)*t[...,None]
def flat(h): return np.broadcast_to(H(h),(N,N,3)).astype(np.float32)
def blur(x,s): return cv2.GaussianBlur(np.pad(x,128,mode='wrap'),(0,0),s)[128:-128,128:-128]
def save(n,col,h,r,k=1.,ao=1.):
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))*k*N/4; gy=(np.roll(h,-1,0)-np.roll(h,1,0))*k*N/4; l=1/np.sqrt(gx*gx+gy*gy+1); cav=np.clip(1+(h-blur(h,14))*26*ao*k,.35,1.12); col=np.clip(col*cav[...,None],0,1)
    cv2.imwrite(f'public/tex/{n}_c.webp',(col[...,::-1]*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,84]); nm=np.stack([np.clip(r,.03,1),gy*l*.5+.5,-gx*l*.5+.5],-1); cv2.imwrite(f'public/tex/{n}_n.webp',(nm*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,88]); print(n,flush=True)
A=fbm(1,2.4); B=fbm(2,1.8,3); C=fbm(3,1.2,16); D=fbm(4,.6,120); Wv=fbm(5,2.6,2,24); drip=fbm(6,2.,2,500,1,16)
def grid(cols,rows,off=.5,g=.03,wob=.0,sd=0):  # brick layout: cell ids, distance to edge in metres
    ry=yy*rows; r=np.floor(ry).astype(int); cx=xx*cols+(r%2)*off; c=np.floor(cx).astype(int)%cols; u=(cx%1); v=ry%1; du=np.minimum(u,1-u)*2/cols; dv=np.minimum(v,1-v)*2/rows; R=np.random.default_rng(sd).random((rows,cols,6)).astype(np.float32)[r%rows,c]; return R,du+wob*Wv,dv+wob*Wv,u,v,r,c
def tiles(name,cols,rows,pal,grout,sd,bev=.006,off=.5,chip=.35,grime=.5,craze=True,dome=.0,pattern=None,gl=.09,special=None):
    R,du,dv,u,v,r,c=grid(cols,rows,off,sd=sd); g=.0035; e=np.minimum(du,dv)-g; m=ss(e,0,.0022); p=np.stack([H(x) for x in pal]); idx=(R[...,0]*len(pal)).astype(int)%len(pal); col=p[idx]*(.9+.17*R[...,1])[...,None]
    if pattern is not None: col=pattern(u,v,r,c,R,col)
    pool=blur(m,9); col=mix(col,col*.72,(1-ss(e,0,.016))*.55); col*=(1+.045*B+.03*A)[...,None]; tone=ss(fbm(sd+40,2,8,200),.4,2.4); col=mix(col,col*np.array([.82,.78,.66],np.float32),tone*.5)
    h=np.minimum(ss(e,-.0005,bev)*.0045+dome*np.sin(np.pi*np.clip(u,0,1))*np.sin(np.pi*np.clip(v,0,1)),.02)+(R[...,2]-.5)*.0011+ (u-.5)*(R[...,3]-.5)*.0022+(v-.5)*(R[...,4]-.5)*.002+.00016*Wv
    cz=np.zeros((N,N),np.float32)
    if craze:
        n1=np.abs(fbm(sd+7,1.6,14,160)); cz=ss(.035-n1,0,.03)*(R[...,5]>.55); col=mix(col,col*.62,cz*.55)
    ch=ss(fbm(sd+9,1.5,12,400)+1.1*(1-ss(e,0,.013)),3.05-chip*1.4,3.2-chip*1.4)*m; col=mix(col,mix(flat('#b59d80'),H('#7d6148'),ss(C,-1,1)),ch); h=h-ch*.0026*(1+.3*D)
    gr=flat(grout)*(1+.13*D+.08*C)[...,None]; col=mix(gr,col,m); h=h+(1-m)*.0004*D; dirt=ss(drip+.5*B,.7,2.6)*grime; col=mix(col,H('#3b2f1f'),dirt*.55); edge=ss(.02-e,0,.02)*ss(B+.6*C,.0,1.8)*grime; col=mix(col,H('#35291b'),edge*.6)
    rough=gl+.05*(R[...,1])+.035*np.abs(C)+dirt*.35+edge*.4+ch*.7+cz*.12; rough=rough*m+(1-m)*.86
    if special is not None: col,h,rough=special(col,h,rough,m,e)
    save(name,col,h,rough,1.,.9)
def quarter(u,v,r,c,R,col):  # geometric floor pattern of our own: a sluice-wheel star
    a=np.abs(u-.5); b=np.abs(v-.5); d=np.maximum(a,b); s=a+b; rr=np.hypot(u-.5,v-.5); th=np.arctan2(v-.5,u-.5); out=np.broadcast_to(H('#d9cba8'),col.shape).copy(); out=mix(out,H('#7d3324'),ss(s,.42,.43)); out=mix(out,H('#23323a'),ss(.30+.055*np.cos(th*8)-rr,0,.008)); out=mix(out,H('#d9cba8'),ss(.205-rr,0,.008)); out=mix(out,H('#7d3324'),ss(.13+.02*np.cos(th*4)-rr,0,.008)); return out*(.9+.16*R[...,1])[...,None]
def stone(name,cols,rows,pal,sd,moss=0.,frost=0.,wet=.0,rough0=.75,joint='#3c3a34'):
    R,du,dv,u,v,r,c=grid(cols,rows,.5,wob=.0025,sd=sd); e=np.minimum(du,dv)-.006; m=ss(e,0,.012); p=np.stack([H(x) for x in pal]); col=p[(R[...,0]*len(pal)).astype(int)%len(pal)]*(.82+.3*R[...,1])[...,None]; g1=fbm(sd+1,1.6,6); g2=fbm(sd+2,.9,60); col*=(1+.12*g1+.09*g2)[...,None]; spk=ss(fbm(sd+3,.2,200),1.7,2.3); col=mix(col,col*1.5,spk*.35); vein=ss(.05-np.abs(fbm(sd+4,2.1,3,90)),0,.05); col=mix(col,col*.6,vein*.5)
    h=ss(e,-.004,.028)*.018+(R[...,2]-.5)*.010+.0021*g1+.0007*g2-vein*.0012; pits=ss(fbm(sd+5,1.,30,300),1.8,2.6); h-=pits*.0022; col=mix(col,col*.55,pits*.6); col=mix(flat(joint)*(1+.15*D)[...,None],col,m); rgh=rough0+.07*g2-.0*m; dp=ss(drip+.4*B,.5,2.2); col=mix(col,col*.55,dp*.5); rgh=rgh-dp*wet*.5
    if moss: mm=ss(fbm(sd+6,1.7,3)+1.1*(1-m)+.35*D,1.25,2.1)*moss; mc=mix(flat('#3f5220'),H('#7f9438'),ss(D+C,-1,1.6)); col=mix(col,mc,mm); h+=mm*(.0035+.0022*D); rgh=rgh*(1-mm)+mm*.95
    if frost: ff=ss(fbm(sd+7,1.8,3)+.5*C+.8*ss(v,.75,1.),.35,1.5)*frost; col=mix(col,H('#e9f4fb')*(1+.04*D[...,None]),ff); h+=ff*(.004+.0008*D); rgh=rgh*(1-ff)+ff*(.5+.1*D)
    save(name,col,h,rgh,.8,.5)
def metal(name,base,paint,sd,plate=True,chip=1.1,rivet=True,rust='#7a3f1c',rg=.42):
    g1=fbm(sd,2.,2); g2=fbm(sd+1,1.2,20); col=flat(paint)*(1+.05*g1+.03*g2)[...,None]; h=.00012*g2+.0002*g1; ch=ss(g2*.6+fbm(sd+2,1.8,5)*.9,chip,chip+.25); rim=ss(g2*.6+fbm(sd+2,1.8,5)*.9,chip-.3,chip)*(1-ch); rc=mix(flat(rust),H('#3a2418'),ss(C,-.6,1.2)); col=mix(col,rc,ch); col=mix(col,col*.72,rim*.7); h-=ch*.0007*(1-.5*D); rough=rg+.05*g2+ch*.4
    if plate:
        P=2; u=(xx*P)%1; v=(yy*P)%1; e=np.minimum(np.minimum(u,1-u),np.minimum(v,1-v))/P*2; sm=ss(e,.004,.007); h+=sm*.002; col=mix(col*.35,col,ss(e,.0,.006))
        if rivet:
            for du,dv in((.055,None),(None,.055)):
                a=(u if du else v); b=(v if du else u); 
                for s0 in(.055,.945): q=np.hypot((a-s0)/P*2,(((b*8)%1-.5)/8)/P*2); k=np.clip(1-(q/.013)**2,0,1); h+=np.sqrt(k)*.0065; halo=ss(.024-q,0,.012)*(1-ss(.013-q,0,.002)); col=mix(col,H('#4a2c18'),halo*.6*ss(g1,-.6,.8)); 
        st=ss(drip+.35*g1,1.,2.4); col=mix(col,H('#5a3318'),st*.5); rough+=st*.2
    save(name,col,h,np.clip(rough,.05,1),1.,.8)
jobs=dict(
 pump=lambda:tiles('pump',13,26,['#efe6cd','#e9dfc3','#f3ecd8','#e4d8b8'],'#8d8168',11,dome=.0012,grime=.45),
 sea=lambda:tiles('sea',13,13,['#1d6a72','#226f74','#185f69','#2b7c7c'],'#4c5a52',12,off=0,dome=.0016,grime=.4),
 metro=lambda:tiles('metro',10,20,['#eceeea','#e4e8e4','#f1f2ee'],'#4a4a46',13,bev=.015,grime=.9,chip=.5),
 navy=lambda:tiles('navy',10,20,['#1c2f52','#203760','#172848'],'#3c3c3c',14,bev=.015,grime=.6),
 floor=lambda:tiles('floor',7,7,['#d9cba8'],'#4b4238',15,off=0,pattern=quarter,craze=False,gl=.22,grime=.7,chip=.45),
 quarry=lambda:tiles('quarry',10,10,['#8a3f2a','#944a30','#7c3624','#9b5236'],'#4a4036',16,craze=False,gl=.3,grime=.8,chip=.4),
 slate=lambda:tiles('slate',6,8,['#46545c','#3d4a52','#51606a','#475a5c'],'#23282a',17,craze=False,gl=.34,grime=.6,chip=.45),
 ashlar=lambda:stone('ashlar',4,6,['#8b8577','#7c7769','#979080','#837b6c'],21,moss=.75,wet=1),
 granite=lambda:stone('granite',3,5,['#6c7278','#5d646b','#787d80','#666a70'],22,moss=.35,wet=1,rough0=.68,joint='#2c2f31'),
 icestone=lambda:stone('icestone',4,6,['#6f8ea6','#7f9db3','#61819b','#8aa9bd'],23,frost=.95,rough0=.55,joint='#47627a'),
 soot=lambda:stone('soot',6,18,['#7b5142','#6d483c','#8b6150','#514039'],24,moss=.55,wet=.6,joint='#5b5348'),
 iron=lambda:metal('iron','','#2f5a55',31), steel=lambda:metal('steel','','#59636b',32,chip=1.0), rust=lambda:metal('rust','','#6e4a34',33,chip=.35,rg=.6), brass=lambda:metal('brass','','#c9973f',34,plate=False,chip=2.6,rust='#4c6b4e',rg=.26), red=lambda:metal('red','','#a5382a',35,chip=1.2))
def ice():
    n1=fbm(51,2.2,2); cr=np.abs(fbm(52,2.,3,220)); k=ss(.045-cr,0,.045); k2=ss(.02-np.abs(fbm(53,1.8,8,300)),0,.02); bub=ss(fbm(54,.3,90,400),2.2,2.8); col=mix(flat('#5fa3c6'),H('#c9e9f5'),ss(n1,-1.6,1.8)); col=mix(col,H('#f4fcff'),np.clip(k*.75+k2*.4+bub*.5,0,1)); sn=ss(fbm(55,1.9,3)+.4*C,.9,1.7); col=mix(col,H('#f5fafd'),sn*.85); save('ice',col,.0012*Wv-.0009*k-.0005*k2+sn*.004*(1+.1*D),.06+.03*np.abs(C)+k*.2+sn*.55,.8,.4)
def snow(): h=.010*fbm(61,2.6,2)+.0012*fbm(62,1.4,20)+.0004*D; col=mix(flat('#cfe0ee'),H('#ffffff'),ss(fbm(61,2.6,2),-1.6,1.4)); save('snow',col,h,.62+.08*D,.7,.25)
def rubber(): u=(xx*8)%1; v=yy; r=ss(np.minimum(u,1-u),.06,.12); col=mix(flat('#26282a'),H('#3a3b3a'),r)*(1+.1*C+.06*B)[...,None]; mk=((xx+np.abs(yy-.5)*.5)%.5<.09); col=mix(col,H('#d9a531')*(.8+.1*B[...,None]),mk*ss(B,-1.4,.4)*.85); save('rubber',col,r*.004+.0003*D,.62+.06*C,1.,.7)
def planks():
    nb=8; b=np.floor(xx*nb).astype(int); u=(xx*nb)%1; e=np.minimum(u,1-u)/nb*2; R=np.random.default_rng(71).random((nb,4)).astype(np.float32)[b]; g=fbm(72,1.7,2,700,10,.5); g2=fbm(73,1.,30,1000,14,.6); ring=np.sin((u*5+R[...,0]*20+g*1.1)*2.4); col=mix(flat('#6b5138'),H('#9a7a55'),R[...,1]); col*=(1+.13*ring+.12*g2)[...,None]; m=ss(e,.002,.008); col=mix(col*.18,col,m); ln=(yy*2+R[...,2])%1; bt=ss(np.minimum(ln,1-ln),0,.003); col=mix(col*.2,col,bt); q=np.hypot((np.abs(u-.5)-.3)/nb*2,(np.minimum(ln,1-ln)-.03)); nl=ss(.007-q,0,.002); col=mix(col,H('#33251c'),nl); wet=ss(fbm(74,2,3),.6,1.8); col=mix(col,col*.5,wet*.6); ms=ss(fbm(75,1.8,3)+.7*(1-m),1.5,2.3); col=mix(col,H('#55682a')*(1+.2*D[...,None]),ms*.8); save('planks',col,m*bt*.008+.0012*g2+.0009*ring+(R[...,3]-.5)*.006+ms*.003,.72+.08*g2-wet*.35+ms*.2,.9,.6)
jobs.update(ice=ice,snow=snow,rubber=rubber,planks=planks)
for k in(sys.argv[1:] or jobs): jobs[k]()
# little shared noise, four layers in one picture
if not sys.argv[1:]:
    M=512; r=np.random.default_rng(9); q=np.sqrt((np.fft.fftfreq(M)[:,None]*M)**2+(np.fft.rfftfreq(M)[None]*M)**2); q[0,0]=1; L=[]
    for b,lo in((2.2,1),(1.6,5),(2.,2),(.8,24)): w=np.fft.rfft2(r.standard_normal((M,M)))*(q**(-b/2)*(q>=lo)); w[0,0]=0; x=np.fft.irfft2(w,(M,M)); x=np.argsort(np.argsort(x.ravel())).reshape(M,M)/M/M; L.append((x*255).astype(np.uint8))
    cv2.imwrite('public/tex/noise.png',np.stack([L[2],L[1],L[0],L[3]],-1))
