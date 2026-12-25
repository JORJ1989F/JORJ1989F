# Remastered 2K surfaces and plant cards, all made from noise and drawn shapes. Produced by Jack Orville Rose Jr
import numpy as np,cv2,os,sys
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter as gf
HERE=os.path.dirname(os.path.abspath(__file__));O2=HERE+'/../public/tex2k/';O1=HERE+'/../public/tex/'
n=2048
def noise(beta,lo=1,hi=1e9,seed=0,ani=(1,1),m=n):
    r=np.random.default_rng(seed);f=np.fft.fftfreq(m)*m;fx=(f*ani[0])[None,:m//2+1];fy=(f*ani[1])[:,None];k=np.hypot(fx,fy);k[0,0]=1;a=k**(-beta/2)*(k>=lo)*(k<=hi);a[0,0]=0;z=np.fft.irfft2(np.fft.rfft2(r.standard_normal((m,m)))*a,s=(m,m));return ((z-z.mean())/z.std()).astype(np.float32)
g=(np.arange(n)+.5)/n;X,Y=np.meshgrid(g.astype(np.float32),g.astype(np.float32));PQ=np.stack([X.ravel(),Y.ravel()],1)
def vor(cnt,seed,sx=1.,warp=None):
    r=np.random.default_rng(seed);p=r.random((cnt,2));q=np.concatenate([p+np.array([i,j]) for i in(-1,0,1) for j in(-1,0,1)]);ids=np.tile(np.arange(cnt),9);k=(q>-.12).all(1)&(q<1.12).all(1);q,ids=q[k],ids[k];S=np.array([sx,1]);P=PQ if warp is None else PQ+np.stack([warp[0].ravel(),warp[1].ravel()],1);d,i=cKDTree(q*S).query(P*S,k=2,workers=-1);return d[:,0].reshape(n,n).astype(np.float32),d[:,1].reshape(n,n).astype(np.float32),ids[i[:,0]].reshape(n,n)
N01=lambda a:np.clip((a-a.min())/(np.ptp(a)+1e-9),0,1);sst=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1));W=lambda a,s:gf(a,s,mode='wrap')
mix=lambda a,b,w:a*(1-w[...,None])+b*w[...,None];C=lambda *a:np.array(a,np.float32)
def tint(c,v): return C(*c)*v[...,None]
def save(name,col,h,s,rough,q=84): # s is relief in the old 1K units
    h=h.astype(np.float32);gx=(np.roll(h,-1,1)-np.roll(h,1,1))*s;gy=(np.roll(h,-1,0)-np.roll(h,1,0))*s;l=1/np.sqrt(gx*gx+gy*gy+1);cav=np.clip((h-W(h,7))*.045*s,-.35,.25);col=col*(1+cav)[...,None]
    c8=(np.clip(col,0,1)*255+np.random.default_rng(1).random((n,n,1))).clip(0,255).astype(np.uint8)[:,:,::-1];N=(np.clip(np.stack([-gx*l*.5+.5,-gy*l*.5+.5,np.broadcast_to(rough,h.shape)],2),0,1)*255).astype(np.uint8)[:,:,::-1]
    for o,z,qq in((O2,n,q),(O1,n//2,q+3)):
        a,b=(c8,N) if z==n else (cv2.resize(c8,(z,z),interpolation=cv2.INTER_AREA),cv2.resize(N,(z,z),interpolation=cv2.INTER_AREA));cv2.imwrite(o+name+'_c.webp',a,[cv2.IMWRITE_WEBP_QUALITY,qq]);cv2.imwrite(o+name+'_n.webp',b,[cv2.IMWRITE_WEBP_QUALITY,qq+2])
    print(name,flush=True)
def card(name,im,al,size,q=88):
    for o,z in((O2,size),(O1,size//2)): a=cv2.resize(np.dstack([im,al]),(z*im.shape[1]//im.shape[0],z),interpolation=cv2.INTER_AREA);cv2.imwrite(o+name+'.webp',a,[cv2.IMWRITE_WEBP_QUALITY,q])
    print(name,flush=True)
rg=np.random.default_rng(31)
def strokes(cnt,L,pal,curve,wid,bl,HH,bias=.45):
    for k in range(cnt):
        x,y=rg.random(2)*n;an=rg.random()*6.28;l=rg.uniform(*L);cu=rg.uniform(-curve,curve);cc=np.array(pal[rg.integers(len(pal))])*rg.uniform(.65,1.4)*(bias+(1.15-bias)*k/cnt);ts=np.linspace(0,1,4);P=np.stack([x+np.cos(an+cu*ts)*l*ts,y+np.sin(an+cu*ts)*l*ts],1)
        for ox in((0,) if l<x<n-l else (-n,0,n)):
            for oy in((0,) if l<y<n-l else (-n,0,n)):
                Q=((P+(ox,oy))*8).astype(np.int32).reshape(-1,1,2);w=int(rg.integers(wid[0],wid[1]+1));cv2.polylines(bl,[Q],False,tuple(float(v*255) for v in cc),w,cv2.LINE_AA,3);cv2.polylines(HH,[Q],False,int(50+200*k/cnt),w,cv2.LINE_AA,3)
def leaves(cnt,S,pal,bl,HH):
    for k in range(cnt):
        x,y=rg.random(2)*n;an=rg.random()*360;s=rg.uniform(*S);cc=np.array(pal[rg.integers(len(pal))])*rg.uniform(.7,1.3);t=np.linspace(0,2*np.pi,22);r=s*(.62+.38*np.abs(np.cos(t*2.5)));P=np.stack([x+r*np.cos(t)*np.cos(np.radians(an))-r*.7*np.sin(t)*np.sin(np.radians(an)),y+r*np.cos(t)*np.sin(np.radians(an))+r*.7*np.sin(t)*np.cos(np.radians(an))],1)
        for ox in(-n,0,n):
            for oy in(-n,0,n):
                Q=P+(ox,oy)
                if Q.max(0).min()<0 or Q.min(0).max()>n: continue
                Q=(Q*8).astype(np.int32);cv2.fillPoly(bl,[Q],tuple(float(v*255) for v in cc),cv2.LINE_AA,3);cv2.fillPoly(HH,[Q],int(rg.integers(150,250)),cv2.LINE_AA,3);a=np.radians(an);p=np.array([[x+ox-np.cos(a)*s*.8,y+oy-np.sin(a)*s*.8],[x+ox+np.cos(a)*s*.8,y+oy+np.sin(a)*s*.8]]);cv2.polylines(bl,[(p*8).astype(np.int32).reshape(-1,1,2)],False,tuple(float(v*160) for v in cc),1,cv2.LINE_AA,3)
def asphalt():
    a1,a2,ai=vor(42000,1);b1,b2,bi=vor(7000,2);st=np.random.default_rng(1).random(42000)[ai];big=np.random.default_rng(2).random(7000)[bi];w=noise(2,3,80,5)*.010
    stone=sst(0,.0022,a2-a1);h=stone*(.4+.6*st)*1.3+sst(0,.005,b2-b1)*(big>.70)*1.2+noise(2.2,2,40,3)*.5
    c1,c2,ci=vor(22,4,warp=(w,noise(2,3,80,6)*.010));cr=1-sst(0,.0022,np.abs(c2-c1)+sst(-.1,.6,noise(2.4,1,8,6))*.02);d1,d2,_=vor(420,14,warp=(w*.5,w*.4));cro=(1-sst(0,.0016,d2-d1))*sst(1.0,1.7,noise(2.2,1,5,16));cr=np.maximum(cr,cro);h-=cr*4
    v=.165+.085*(st-.5)*stone+.022*noise(1.8,1,30,7)+.075*(big>.82)*sst(0,.005,b2-b1);col=np.stack([v*1.03,v,v*.965],2);warmst=(np.random.default_rng(3).random(42000)[ai]>.86)*stone;col=mix(col,np.broadcast_to(C(.25,.20,.155),col.shape),warmst*.6)
    pt=(np.random.default_rng(9).random(22)[ci]>.74).astype(np.float32);pt=W(pt,2);col*=(1-.24*pt)[...,None];h+=pt*1.6;seal=(1-sst(.004,.0065,np.abs(c2-c1)))*sst(.2,.6,W((np.random.default_rng(10).random(22)[ci]>.5).astype(np.float32),30));col=mix(col,np.broadcast_to(C(.028,.027,.027),col.shape),np.maximum(cr*.9,seal*.85));h=h*(1-seal*.8)
    save('asphalt',col,h,1.35,np.clip(.80-.14*stone*st+.1*cr-.45*seal,0,1))
def cobble():
    rows=15;yy=Y*rows;off=.018*noise(2,1,9,3);j=np.floor(yy+off*rows).astype(int);fy=yy+off*rows-j;cn=13;sh=(j%2)*.5+.17*np.sin(j*2.1);xx=X*cn+sh+.10*noise(2,2,20,4)*.4;i=np.floor(xx).astype(int);fx=xx-i;R=np.random.default_rng(5);rt=R.random((rows+4,cn+4,3))[j%rows,i%cn];e=np.minimum(np.minimum(fx,1-fx),np.minimum(fy,1-fy)*.87);rnd=np.hypot(np.maximum(0,.30-np.minimum(fx,1-fx)),np.maximum(0,.30-np.minimum(fy,1-fy)*.87));dome=sst(.30,.10,rnd)*sst(.02,.16,e)
    h=dome**.6*17*(.8+.3*rt[...,0])+(fx-.5)*(rt[...,1]-.5)*7*dome+noise(1.9,6,260,7)*.9*dome+noise(2,20,300,8)*.5;tone=.62+.62*rt[...,2];col=mix(np.broadcast_to(C(.20,.195,.20),(n,n,3)),np.broadcast_to(C(.29,.245,.20),(n,n,3)),rt[...,0])*tone[...,None]*(.80+.12*noise(1.6,4,200,9))[...,None];col=mix(np.broadcast_to(C(.055,.048,.038),(n,n,3)),col,sst(.12,.55,dome));col=mix(col,np.broadcast_to(C(.075,.11,.04),(n,n,3)),(1-dome)*.6*sst(.0,1.2,noise(2.2,1,14,10)));save('cobble',col,h,.85,.80-.32*dome)
def gravel():
    g1,g2,gi=vor(4200,8);q1,q2,qi=vor(26000,9);rs=np.random.default_rng(9);gr=rs.random(4200)[gi];dome=sst(0,.011,g2-g1)*(.35+.65*gr);small=sst(0,.004,q2-q1)*rs.random(26000)[qi]*.4;h=np.maximum(dome,small)*11+noise(2,2,30,10)*1.4;t=.55*gr+.45*N01(noise(1.4,8,300,12));col=mix(np.broadcast_to(C(.17,.145,.115),(n,n,3)),np.broadcast_to(C(.42,.385,.34),(n,n,3)),t)*(.40+.65*np.maximum(dome,small))[...,None];save('gravel',col,h,1.0,.86)
def rock():
    u=noise(2.6,1,60,20);wp=(noise(2.2,2,40,26)*.012,noise(2.2,2,40,27)*.009);r1,r2,ri=vor(120,21,.5,wp);r3,r4,rj=vor(900,22,.55,wp);r5,r6,rk=vor(6500,28,.7,wp);rr=np.random.default_rng(22)
    pl=rr.random(120)[ri]+(rr.random(120)[ri]-.5)*r1*15;p2=rr.random(900)[rj]*.36+(rr.random(900)[rj]-.5)*r3*13;p3=rr.random(6500)[rk]*.12
    h=(pl*1.6+p2*1.3+p3)*36+noise(2.0,2,500,23)*4.2-(1-sst(0,.010,r2-r1))*20-(1-sst(0,.004,r4-r3))*8-(1-sst(0,.0018,r6-r5))*2.5+3*np.sin((Y*11+.35*u)*2*np.pi)
    t=N01(W(h,3));col=mix(np.broadcast_to(C(.135,.13,.132),(n,n,3)),np.broadcast_to(C(.46,.43,.395),(n,n,3)),t**1.15);col=mix(col,np.broadcast_to(C(.33,.225,.135),(n,n,3)),.5*sst(.4,1.6,noise(2.4,1,24,24)));li=sst(.9,1.5,noise(1.7,6,90,29))*sst(.2,1.2,noise(2.3,1,9,30));col=mix(col,np.broadcast_to(C(.50,.52,.44),(n,n,3)),.5*li);col=mix(col,np.broadcast_to(C(.10,.145,.06),(n,n,3)),.72*sst(.75,1.6,noise(2.1,2,60,25)));col*=(1+.10*noise(1.3,20,600,31))[...,None];save('rock',col,h,.60,.70+.14*t)
def grass():
    bl=np.full((n,n,3),0,np.uint8);b=mix(np.broadcast_to(C(.040,.036,.022),(n,n,3)),np.broadcast_to(C(.085,.075,.040),(n,n,3)),N01(noise(1.8,2,120,33)));bl=(b*255).astype(np.uint8).copy();HH=np.zeros((n,n),np.uint8)
    strokes(62000,(16,52),[(.145,.185,.06),(.19,.225,.08),(.11,.15,.05),(.27,.245,.115),(.34,.29,.15),(.10,.125,.05),(.16,.21,.09)],.7,(1,3),bl,HH);leaves(240,(9,17),[(.36,.19,.06),(.42,.27,.09),(.25,.13,.06),(.18,.20,.07)],bl,HH);save('grass',bl.astype(np.float32)/255,HH.astype(np.float32)/255*11+noise(2,2,60,34)*4,.75,.9,80)
def needles():
    b=mix(np.broadcast_to(C(.055,.040,.027),(n,n,3)),np.broadcast_to(C(.13,.092,.056),(n,n,3)),N01(noise(1.8,2,120,43)));bl=(b*255).astype(np.uint8).copy();HH=np.zeros((n,n),np.uint8)
    strokes(52000,(14,38),[(.29,.165,.075),(.21,.12,.06),(.36,.225,.11),(.13,.15,.055),(.17,.10,.055)],.25,(1,2),bl,HH);strokes(260,(60,190),[(.15,.115,.085),(.21,.17,.13)],.5,(4,9),bl,HH,.9);leaves(330,(8,20),[(.40,.21,.06),(.30,.15,.055),(.46,.31,.10),(.14,.17,.06)],bl,HH);mo=sst(.7,1.5,noise(2.2,1,30,44));c=bl.astype(np.float32)/255;c=mix(c,np.broadcast_to(C(.085,.13,.035),(n,n,3))*(.8+.35*noise(1.2,30,500,45))[...,None],mo*.85);save('needles',c,HH.astype(np.float32)/255*7+noise(2.2,1,40,46)*5+mo*5,.75,.88,80)
def snow():
    rip=np.sin((Y*17+.55*noise(2.4,1,9,47)+.12*noise(2,4,40,48))*2*np.pi);h=noise(2.7,1,80,40)*13+rip*1.7*sst(-.5,.8,noise(2.4,1,6,49))+noise(1.1,60,900,41)*.8;t=N01(W(h,4));col=mix(np.broadcast_to(C(.60,.665,.76),(n,n,3)),np.broadcast_to(C(.88,.905,.94),(n,n,3)),t);sp=noise(0,1,1e9,42)>3.25;save('snow',col,h,.42,np.where(sp,.06,.60))
def blocks(rows,avg,seed,gap):
    r=np.random.default_rng(seed);h=np.zeros((n,n),np.float32);idm=np.zeros((n,n),np.int32);ed=np.zeros((n,n),np.float32);ys=np.cumsum(r.uniform(.7,1.3,rows));ys=(np.concatenate([[0],ys])/ys[-1]*n).astype(int);k=0;wx=noise(2.1,2,60,seed+1)*9;wy=noise(2.1,2,60,seed+2)*9;yy,xx=np.mgrid[0:n,0:n].astype(np.float32)
    for j in range(rows):
        cnt=max(2,int(avg*r.uniform(.7,1.3)));xs=np.cumsum(r.uniform(.55,1.5,cnt));xs=xs/xs[-1]*n;o=r.uniform(0,n)
        for i in range(cnt):
            x0=(xs[i-1] if i else 0)+o;wd=xs[i]+o-x0;cx=(xx-x0+wx)%n;cy=(yy-ys[j]+wy+n/2)%n-n/2;hd=ys[j+1]-ys[j];m=(cx<wd)&(cy>=0)&(cy<hd);e=np.minimum(np.minimum(cx,wd-cx),np.minimum(cy,hd-cy));cr=np.hypot(np.maximum(0,gap*2-np.minimum(cx,wd-cx)),np.maximum(0,gap*2-np.minimum(cy,hd-cy)));v=sst(gap*2,gap*.7,cr)*sst(gap*.2,gap*1.2,e);k+=1;h=np.where(m,v*(14+9*r.random())+((cx/wd-.5)*r.uniform(-9,9)+(cy/hd-.5)*r.uniform(-7,7))*v,h);idm=np.where(m,k,idm);ed=np.where(m,v,ed)
    return h,idm,k,ed
def stone():
    h,idm,k,ed=blocks(9,7,50,17);rc=np.random.default_rng(51).random((k+1,3));T=rc[idm];h=h+noise(1.9,4,500,52)*2.6*ed;col=mix(np.broadcast_to(C(.27,.265,.26),(n,n,3)),np.broadcast_to(C(.38,.315,.24),(n,n,3)),T[...,1])*(.6+.65*T[...,0])[...,None]*(1+.10*noise(1.3,12,500,54))[...,None];col=mix(np.broadcast_to(C(.035,.03,.026),(n,n,3)),col,sst(.05,.7,ed));col=mix(col,np.broadcast_to(C(.48,.49,.42),(n,n,3)),.45*sst(1.1,1.7,noise(1.8,6,90,55))*ed);col=mix(col,np.broadcast_to(C(.11,.165,.055),(n,n,3)),.78*sst(.55,1.4,noise(2.2,2,50,53)));save('stone',col,h,.75,.86)
def block():
    h,idm,k,ed=blocks(6,4.6,60,10);rc=np.random.default_rng(61).random((k+1,2));T=rc[idm];chis=np.sin((X*1.0+Y*.35)*2*np.pi*70+noise(2,2,30,66)*2)*.7;h=h*.85+(noise(1.8,6,500,62)*1.7+chis)*ed;col=mix(np.broadcast_to(C(.25,.245,.24),(n,n,3)),np.broadcast_to(C(.38,.355,.315),(n,n,3)),T[...,0])*(1+.09*noise(1.3,12,500,67))[...,None]*(.78+.4*T[...,1])[...,None];col=mix(np.broadcast_to(C(.05,.045,.04),(n,n,3)),col,sst(.05,.8,ed));col=mix(col,np.broadcast_to(C(.52,.50,.46),(n,n,3)),.42*sst(.9,2.0,noise(2.3,3,60,63,(.22,1))));col=mix(col,np.broadcast_to(C(.055,.06,.045),(n,n,3)),.65*sst(.5,1.8,noise(2.3,2,50,64,(.18,1))));save('block',col,h,.7,.70)
def bark():
    r1,r2,ri=vor(700,71,3.2,(noise(2,2,60,72)*.01,noise(2,2,60,73)*.004));rd=sst(0,.02,r2-r1);h=rd*17+noise(1.9,3,500,70,(.3,2.))*3;col=mix(np.broadcast_to(C(.06,.045,.034),(n,n,3)),np.broadcast_to(C(.28,.215,.155),(n,n,3)),N01(W(h,2)));col=mix(col,np.broadcast_to(C(.13,.17,.07),(n,n,3)),.6*sst(.7,1.6,noise(2.2,2,40,74))*rd);save('bark',col,h,.8,.9)
def birch():
    h=noise(2,2,300,120,(.3,2.5))*1.2;col=np.broadcast_to(C(.66,.63,.57),(n,n,3))*(1+.06*noise(1.8,2,200,121,(.3,2.)))[...,None];d=np.zeros((n,n),np.uint8);r=np.random.default_rng(122)
    for k in range(260): x,y=r.random(2)*n;l=r.uniform(20,190);cv2.ellipse(d,(int(x),int(y)),(int(l),int(r.uniform(2,8))),0,0,360,int(r.integers(130,255)),-1,cv2.LINE_AA)
    d=W(d.astype(np.float32)/255,1.2);col=mix(col,np.broadcast_to(C(.07,.055,.045),(n,n,3)),np.clip(d*1.2,0,1));save('birch',col,h-d*6,.7,.75)
def plank():
    cn=9;xx=X*cn;i=xx.astype(int);fx=xx-i;r=np.random.default_rng(75);sh=r.integers(0,n,cn);G=noise(1.9,2,700,76,(.045,1.7));gr=np.zeros((n,n),np.float32)
    for k in range(cn): m=i==k;gr[m]=np.roll(G,sh[k],0)[m]
    kn=np.zeros((n,n),np.float32)
    for k in range(16):
        cx=(r.integers(cn)+r.uniform(.3,.7))/cn;cy=r.random();d=np.hypot((X-cx)*2.4,((Y-cy+.5)%1-.5));kn+=np.exp(-(d/.013)**2);gr+=1.2*np.sin(d*700)*np.exp(-(d/.035)**2)*.6
    e=np.minimum(fx,1-fx);tone=r.uniform(.7,1.25,cn)[i];h=sst(0,.05,e)*13+gr*1.5;col=mix(np.broadcast_to(C(.115,.08,.055),(n,n,3)),np.broadcast_to(C(.36,.27,.19),(n,n,3)),N01(gr))*tone[...,None]*(.25+.75*sst(0,.05,e))[...,None];col=mix(col,np.broadcast_to(C(.05,.032,.02),(n,n,3)),np.clip(kn,0,1)*.8)
    for yy in(.07,.57):
        for s in(.25,.75): d=np.hypot((fx-s)/cn,Y-yy);col=mix(col,np.broadcast_to(C(.10,.095,.09),(n,n,3)),sst(.0042,.0030,d));h+=sst(.0042,.0030,d)*4
    save('plank',col,h,.75,.74)
def slate():
    row=13;yy=Y*row;j=yy.astype(int);cn=10;rn=np.random.default_rng(80);xx=(X*cn+.5*(j%2)+.08*rn.random(row)[j]);i=xx.astype(int);fx=xx-i;fy=yy-j;rt=rn.random((row,cn+2,3))[j,i%cn];chip=.06*rt[...,1]+.035*noise(1.6,10,90,83);e=np.minimum(np.minimum(fx,1-fx)*1.3,(1-fy)-np.maximum(0,chip));h=fy*15+sst(0,.045,e)*7+rt[...,0]*5+noise(1.8,4,400,81,(1,.6))*1.2;col=mix(np.broadcast_to(C(.115,.10,.105),(n,n,3)),np.broadcast_to(C(.27,.175,.14),(n,n,3)),rt[...,0])*(.75+.5*rt[...,2])[...,None]*(.30+.70*sst(0,.05,e))[...,None]*(1+.07*noise(1.4,10,400,84))[...,None];col=mix(col,np.broadcast_to(C(.115,.155,.06),(n,n,3)),.65*sst(.7,1.6,noise(2.2,2,50,82))*sst(.35,1.,fy+.3));save('slate',col,h,.65,.58)
def plaster():
    h=noise(2.1,2,600,85)*2.6+noise(1.2,30,400,88)*.8;col=np.broadcast_to(C(.66,.605,.515),(n,n,3))*(1+.045*noise(2,1,40,86))[...,None];run=N01(noise(2.2,2,60,87,(.12,1.6)));col=mix(col,np.broadcast_to(C(.42,.37,.30),(n,n,3)),.34*sst(.62,.95,run));br=sst(1.55,1.75,noise(2.3,1.5,34,89));rw=26;yy=Y*rw;j=yy.astype(int);xx=X*11+.5*(j%2);fx=xx-xx.astype(int);fy=yy-j;be=np.minimum(np.minimum(fx,1-fx)*2.2,np.minimum(fy,1-fy));bt=np.random.default_rng(90).random((rw,13))[j,xx.astype(int)%11];bc=mix(np.broadcast_to(C(.34,.31,.27),(n,n,3)),np.broadcast_to(C(.42,.20,.135),(n,n,3))*(.7+.6*bt)[...,None],sst(.05,.16,be));col=mix(col,bc,br);h=h*(1-br)+br*(sst(.05,.2,be)*8-14);c1,c2,_=vor(14,91,warp=(noise(2,3,80,92)*.012,noise(2,3,80,93)*.012));ck=(1-sst(0,.0016,c2-c1))*sst(.2,1.,noise(2.2,1,7,94))*(1-br);col=mix(col,np.broadcast_to(C(.16,.13,.10),(n,n,3)),ck*.8);save('plaster',col,h-ck*4,.6,.88)
def hedge():
    bl=np.full((n,n,3),(9,12,5),np.uint8);HH=np.zeros((n,n),np.uint8);pal=[(.075,.145,.045),(.11,.19,.06),(.055,.11,.04),(.15,.20,.07),(.20,.21,.08)]
    for k in range(21000):
        x,y=rg.random(2)*n;an=rg.random()*180;L=rg.uniform(15,30);cc=np.array(pal[rg.integers(5)])*(.32+1.05*k/21000)*rg.uniform(.8,1.3)
        for ox in((0,) if 40<x<n-40 else(-n,0,n)):
            for oy in((0,) if 40<y<n-40 else(-n,0,n)):
                c=(int(x+ox),int(y+oy));cv2.ellipse(bl,c,(int(L),int(L*.46)),an,0,360,tuple(float(v*255) for v in cc),-1,cv2.LINE_AA);cv2.ellipse(HH,c,(int(L),int(L*.46)),an,0,360,int(50+200*k/21000),-1,cv2.LINE_AA);a=np.radians(an);cv2.line(bl,(int(c[0]-np.cos(a)*L*.8),int(c[1]-np.sin(a)*L*.8)),(int(c[0]+np.cos(a)*L*.8),int(c[1]+np.sin(a)*L*.8)),tuple(float(v*380) for v in cc),1,cv2.LINE_AA)
    save('hedge',bl.astype(np.float32)/255,W(HH.astype(np.float32),1)/255*20,.8,.55,80)
# ------- plant cards (blue, green, red order for OpenCV)
def fillalpha(im,a,base):
    k=im.astype(np.float32);w=(a>40).astype(np.float32);b=cv2.blur(k*w[...,None],(31,31));bw=cv2.blur(w,(31,31))[...,None];f=np.where(bw>1e-3,b/np.maximum(bw,1e-3),np.array(base,np.float32));return np.where(a[...,None]>40,k,f).clip(0,255).astype(np.uint8)
def L_(im,al,p0,p1,c,w): 
    a=(int(p0[0]*8),int(p0[1]*8));b=(int(p1[0]*8),int(p1[1]*8));cv2.line(im,a,b,tuple(float(v) for v in c),w,cv2.LINE_AA,3);cv2.line(al,a,b,255,w,cv2.LINE_AA,3)
def pine():
    S=2048;im=np.zeros((S,S,3),np.uint8);al=np.zeros((S,S),np.uint8)
    def br(x,y,L,a,dep,r):
        N=int(L/9)
        for s in range(N):
            t=s/N;x1,y1=x+np.cos(a)*9,y+np.sin(a)*9;L_(im,al,(x,y),(x1,y1),(34,48,62) if dep==0 else (30,44,50),max(2,int((13 if dep==0 else 6)*(1-t))))
            if dep==0 and s>4 and s%8==0:
                for sg in(-1,1): br(x1,y1,L*.44*(1-t*.80)*r.uniform(.6,1.2),a+sg*r.uniform(.55,.85),1,r)
            if dep==1 and s>2 and s%6==0 and L>130:
                for sg in(-1,1): br(x1,y1,L*.34*(1-t*.6),a+sg*r.uniform(.5,.8),2,r)
            for q in range(5):
                for sg in(-1,1):
                    b=a+sg*r.uniform(.4,1.05);l=r.uniform(17,30)*(1-.3*t);c=np.array([(30,62,34),(40,80,44),(26,52,34),(52,92,50),(60,104,66)][r.integers(5)])*r.uniform(.7,1.45)*(.75+.35*(sg<0));L_(im,al,(x,y),(x+np.cos(b)*l,y+np.sin(b)*l),c,2)
            x,y=x1,y1;a+=r.normal(0,.022)
    for v in range(2): br(30,512+v*1024,S*.93,0,0,np.random.default_rng(190+v))
    card('pine',fillalpha(im,al,(30,60,36)),al,2048)
def tuft():
    S=1024;im=np.zeros((S,S,3),np.uint8);al=np.zeros((S,S),np.uint8);r=np.random.default_rng(12)
    for k in range(330):
        x=S/2+r.normal(0,190);l=r.uniform(300,960)*np.exp(-((x-S/2)/430)**2);cu=r.normal(0,190);c=np.array([(38,84,66),(58,112,100),(46,90,58),(84,136,146),(96,150,172)][r.integers(5)])*r.uniform(.65,1.3);P=[(x+cu*t*t,S-2-l*(t-.12*t*t)) for t in np.linspace(0,1,12)]
        for i in range(11): L_(im,al,P[i],P[i+1],c*(.38+.75*i/11),max(1,int(9*(1-i/11.5))))
        if r.random()<.10:
            for q in range(16): t=r.uniform(-1,1);p=P[-1];L_(im,al,(p[0],p[1]+abs(t)*50),(p[0]+t*14,p[1]+abs(t)*50-16),(120,170,196),3)
    card('tuft',fillalpha(im,al,(45,80,72)),al,1024)
def fern():
    S=1024;im=np.zeros((S,S,3),np.uint8);al=np.zeros((S,S),np.uint8);r=np.random.default_rng(13)
    for f in range(9):
        a=-np.pi/2+(f-4)*.30+r.normal(0,.05);L=r.uniform(560,860);x,y=S/2+(f-4)*8,S-6;N=34;dr=(f-4)*.012
        for s in range(N):
            t=s/N;x1,y1=x+np.cos(a)*L/N,y+np.sin(a)*L/N;L_(im,al,(x,y),(x1,y1),(40,74,58),max(2,int(7*(1-t))));w=L*.24*np.sin(np.pi*min(1,t*.9+.10))**.8*(1-t*.35)
            for sg in(-1,1):
                b=a+sg*1.15;c=np.array([(40,98,54),(52,122,66),(36,84,48)][r.integers(3)])*r.uniform(.75,1.25)*(.7+.5*t);px,py=x1,y1;M=8
                for q in range(M): u=q/M;qx,qy=px+np.cos(b)*w/M,py+np.sin(b)*w/M;L_(im,al,(px,py),(qx,qy),c,max(2,int(15*(1-u))));px,py=qx,qy;b+=-sg*.05
            x,y=x1,y1;a+=dr+(.02 if f>4 else -.02 if f<4 else 0)
    card('fern',fillalpha(im,al,(42,92,54)),al,1024)
def foliage(name,pal,seed,shape,S=1024,cnt=520,tw=(38,52,66),fl=None):
    im=np.zeros((S,S,3),np.uint8);al=np.zeros((S,S),np.uint8);r=np.random.default_rng(seed)
    def tree(x,y,a,L,w,d):
        x1,y1=x+np.cos(a)*L,y+np.sin(a)*L;L_(im,al,(x,y),(x1,y1),tw,max(2,int(w)))
        if d: [tree(x+(x1-x)*q,y+(y1-y)*q,a+r.normal(0,.55)+s*.5,L*.68,w*.62,d-1) for q,s in((.55,-1),(.8,1),(1,r.choice((-1,1))*.3))]
        else: tips.append((x1,y1))
        tips.append(((x+x1)/2,(y+y1)/2))
    tips=[];tree(S/2,S-2,-np.pi/2,S*.27,16,4);T=np.array(tips)
    for k in range(cnt):
        p=T[r.integers(len(T))]+r.normal(0,30,2);s=r.uniform(16,34);an=r.uniform(0,6.28);c=np.array(pal[r.integers(len(pal))])*r.uniform(.6,1.3)*(.55+.6*k/cnt);t=np.linspace(0,2*np.pi,16);rad=s*(np.abs(np.cos(t/2))**.6*.9+.1) if shape=='leaf' else s*(.62+.38*np.abs(np.cos(t*2.5)));P=np.stack([p[0]+rad*np.cos(t)*np.cos(an)-rad*.62*np.sin(t)*np.sin(an),p[1]+rad*np.cos(t)*np.sin(an)+rad*.62*np.sin(t)*np.cos(an)],1);Q=(P*8).astype(np.int32);cv2.fillPoly(im,[Q],tuple(float(v) for v in c),cv2.LINE_AA,3);cv2.fillPoly(al,[Q],255,cv2.LINE_AA,3);L_(im,al,p-(np.cos(an)*s*.6,np.sin(an)*s*.6),p+(np.cos(an)*s*.6,np.sin(an)*s*.6),c*.62,2)
    if fl:
        for k in range(46):
            p=T[r.integers(len(T))]+r.normal(0,34,2);c=np.array(fl[r.integers(len(fl))])*r.uniform(.85,1.1)
            for q in range(6): a=q*1.047;cv2.circle(im,(int(p[0]+np.cos(a)*12),int(p[1]+np.sin(a)*12)),10,tuple(float(v) for v in c),-1,cv2.LINE_AA);cv2.circle(al,(int(p[0]+np.cos(a)*12),int(p[1]+np.sin(a)*12)),10,255,-1,cv2.LINE_AA)
            cv2.circle(im,(int(p[0]),int(p[1])),7,(60,190,235),-1,cv2.LINE_AA)
    a=al.copy();a[-6:]=0;card(name,fillalpha(im,al,pal[0]),a,S)
def cards():
    pine();tuft();fern();foliage('leafA',[(34,96,150),(30,74,130),(44,120,170),(38,86,96),(50,130,196)],21,'maple',cnt=900);foliage('leafB',[(44,98,60),(56,120,74),(36,80,50),(60,130,110)],22,'leaf',cnt=1000);foliage('bush',[(40,86,52),(52,104,64),(34,70,44),(56,98,92)],23,'leaf',cnt=1300);foliage('flower',[(44,98,56),(56,118,70),(38,82,48)],24,'leaf',cnt=520,fl=[(205,205,240),(90,70,200),(60,150,235),(215,150,190)])
    ivy()
def ivy():
    S=1024;im=np.zeros((S,S,3),np.uint8);al=np.zeros((S,S),np.uint8);r=np.random.default_rng(33)
    for v in range(11):
        x=S*(.12+.076*v);y=S-2;a=-np.pi/2+r.normal(0,.1);L=int(r.uniform(35,95)*(1-abs(v-5)*.06))
        for s in range(L):
            x1,y1=x+np.cos(a)*10,y+np.sin(a)*10;L_(im,al,(x,y),(x1,y1),(40,54,66),4);x,y=x1,y1;a+=r.normal(0,.16);a+=(-np.pi/2-a)*.10
            for q in range(3):
                p=np.array((x,y))+r.normal(0,19,2);k=r.uniform(12,23);an=r.uniform(0,6.28);t=np.linspace(0,2*np.pi,18);rad=k*(.55+.45*np.abs(np.cos(t*1.5+.2)));P=np.stack([p[0]+rad*np.cos(t+an),p[1]+rad*np.sin(t+an)],1);c=np.array([(38,84,46),(50,104,58),(32,66,40),(48,72,104)][r.integers(4)])*r.uniform(.6,1.35);cv2.fillPoly(im,[(P*8).astype(np.int32)],tuple(float(z) for z in c),cv2.LINE_AA,3);cv2.fillPoly(al,[(P*8).astype(np.int32)],255,cv2.LINE_AA,3)
    card('ivy',fillalpha(im,al,(40,84,48)),al,S)
def windows(): # six lit rooms, seen through old glass
    S=512;out=np.zeros((S*2,S*3,3),np.float32);r=np.random.default_rng(7);xx,yy=np.meshgrid((np.arange(S)+.5)/S,(np.arange(S)+.5)/S)
    for k in range(6):
        w=np.array([(.10,.32,.62),(.12,.30,.70),(.16,.36,.66),(.08,.26,.60),(.20,.36,.58),(.10,.34,.74)][k]);lx,ly=[(.5,.22),(.26,.40),(.72,.30),(.5,.55),(.35,.25),(.62,.45)][k];gl=np.exp(-(((xx-lx)**2+(yy-ly)**2)/.16));im=w*(.30+1.0*gl)[...,None];im*=(1+.05*np.sign(np.sin(xx*60)))[...,None] if k%2 else 1
        im=np.clip(im,0,1).astype(np.float32);d=lambda c,f=1:tuple(float(v) for v in np.array(c)*f)
        cv2.rectangle(im,(0,int(S*.80)),(S,S),d((.05,.10,.17)),-1)
        if k in(0,3): cv2.rectangle(im,(60,250),(190,410),d((.05,.12,.24)),-1);[cv2.rectangle(im,(66+q*24,262),(84+q*24,320),d([(.10,.12,.40),(.30,.20,.10),(.12,.34,.40),(.10,.25,.12),(.3,.3,.35)][q]),-1) for q in range(5)];[cv2.rectangle(im,(66+q*24,338),(82+q*24,398),d([(.30,.20,.10),(.10,.30,.5),(.08,.12,.32),(.3,.3,.35),(.12,.3,.14)][q]),-1) for q in range(5)]
        if k in(1,4): cv2.line(im,(int(lx*S),0),(int(lx*S),int(ly*S)-20),d((.03,.05,.08)),4);cv2.ellipse(im,(int(lx*S),int(ly*S)-6),(58,34),0,180,360,d((.20,.55,.95)),-1,cv2.LINE_AA)
        if k in(0,2,5): # someone plush at the window
            cx,cy=(330,330) if k!=2 else (190,320);c=d((.05,.10,.17));cv2.ellipse(im,(cx,cy+120),(78,110),0,0,360,c,-1,cv2.LINE_AA);cv2.circle(im,(cx,cy),62,c,-1,cv2.LINE_AA)
            if k==0: [cv2.ellipse(im,(cx+s*28,cy-86),(16,50),s*8,0,360,c,-1,cv2.LINE_AA) for s in(-1,1)]
            elif k==2: [cv2.circle(im,(cx+s*46,cy-48),23,c,-1,cv2.LINE_AA) for s in(-1,1)]
            else: [cv2.fillPoly(im,[np.array([(cx+s*52,cy-20),(cx+s*46,cy-96),(cx+s*8,cy-50)])],c,cv2.LINE_AA) for s in(-1,1)]
        if k==4: cv2.rectangle(im,(300,300),(430,410),d((.04,.09,.16)),-1);cv2.circle(im,(365,270),42,d((.10,.24,.14)),-1,cv2.LINE_AA)
        cur=.17+.03*np.sin(yy*9)+.05*yy;f=sst(cur+.02,cur-.02,xx)+sst(1-cur-.02,1-cur+.02,xx);fold=.75+.25*np.sin(xx*150+2*np.sin(yy*5));cc=np.array([(.18,.22,.72),(.55,.70,.88),(.22,.42,.62),(.62,.60,.72),(.25,.30,.66),(.40,.55,.34)][k]);im=im*(1-f)[...,None]+(cc*(.35+.55*gl)[...,None]*fold[...,None])*f[...,None]
        out[(k//3)*S:(k//3+1)*S,(k%3)*S:(k%3+1)*S]=im
    o=(np.clip(cv2.GaussianBlur(out,(0,0),1.4),0,1)*255).astype(np.uint8);cv2.imwrite(O2+'rooms.webp',o,[cv2.IMWRITE_WEBP_QUALITY,88]);cv2.imwrite(O1+'rooms.webp',cv2.resize(o,(768,512),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,88]);print('rooms')
if __name__=='__main__':
    L=sys.argv[1:] or ['asphalt','cobble','gravel','rock','grass','needles','snow','stone','block','bark','birch','plank','slate','plaster','hedge','cards','windows']
    for k in L: globals()[k]()
