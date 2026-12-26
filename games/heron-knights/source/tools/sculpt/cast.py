# Heron Knights. Produced by Jack Orville Rose Jr. The whole cast as sewn felt toys. python3 cast.py outdir [name ...]
import sys, os, json; from kit import *
P=np.pi; STEEL=(0x9aa3ab,0,.34,0,.95); BRASS=(0xd2a24c,0,.34,0,.95); DSTEEL=(0x59636e,0,.42,0,.9); WOOD=(0x9b6a3c,0,.62); DWOOD=(0x5e4230,0,.7); LEATH=(0x6b4128,0,.6); BLK=(0x141214,0,.5); ROPE=(0xc8ac78,.4,1)
def bird(o):
    t=Toy(); g=lambda k,d=None:o.get(k,d); L=g('len',.62); R=g('r',.33); by=g('by',.95); BC=g('body'); BE=g('belly',BC); t.bone('root',None,(0,0,0)); t.bone('body','root',(0,by,0)); W=g('w',.92)
    t.ell((-.04,by,0),(L,R,R*W),BC,'body',k=.1,R=rot(0,0,.1)).ell((L*.42,by+.03,0),(L*.48,R*.98,R*W*.94),BC,'body',k=.14); t.paint((L*.25,by-R*.72,0),(L*1.05,R*.74,R*1.1),BE)
    # tail
    t.bone('tail','body',(-L*.82,by+.02,0)); TL=g('tail',.42); tc=g('tailc',BC); n=g('tailn',7); fk=g('fork',0)
    for i in range(n):
        u=(i/(n-1)-.5)*2; ln=TL*(1+fk*abs(u)-(.12*abs(u) if not fk else 0)); t.feather((-L*.8,by+.05-abs(u)*.02,u*.07),(-1,-.04,u*g('tails',.42)),(0,1,u*.25),ln,g('tailw',.16),(tc,1,1),(g('tailt',tc),1,1),[('tail',1)],seg=5,curl=.05)
    # neck and head
    N=g('neck'); nr=g('neckr',.12); nb=[]; k=len(N)
    for i in range(k-1): nb.append(t.bone(f'neck{i+1}','body' if i==0 else f'neck{i}',(N[i][0],N[i][1],0)).bn)
    rr=[g('neck0',R*.72)*(1-u)**2+nr*(1-(1-u)**2) for u in np.linspace(0,1,k)]; t.path([(a,b,0) for a,b in N],rr,g('neckc',BC),nb,k=.07)
    hx,hy=N[-1]; hr=g('head',.2); hc=g('headc',g('neckc',BC)); t.bone('head',nb[-1],(hx-.02,hy,0)); hs=g('hs',(1.12,.94,.9)); t.ell((hx+.05,hy+.03,0),(hr*hs[0],hr*hs[1],hr*hs[2]),hc,'head',k=.08)
    for c,p,r in g('hp',[]): t.paint((hx+.05+p[0]*hr,hy+.03+p[1]*hr,p[2]*hr),tuple(x*hr for x in r),c)
    for c,p,r in g('np',[]): t.paint(p,r,c)
    bl=g('beak',.5); bt=g('beakt',.07); bc=g('beakc',0xd8a23c); bx=hx+.05+hr*hs[0]*.72; byy=hy+.0; M=dict(fur=.15,rough=.7); hk=g('hook',0); bh=g('beakh',1.)
    t.cone((bx,byy+bt*.45*bh,0),(bx+bl,byy-.03-hk*.3,0),bt*bh,bt*.26,bc,'head',k=.03,**M)
    if bh>1.3: t.ell((bx+bl*.3,byy+bt*.3,0),(bl*.62,bt*bh*1.25,bt*.75),bc,'head',k=.03,**M); t.paint((bx+bl*.72,byy,0),(bl*.42,.3,.2),g('beak2',bc),**M); t.paint((bx-.01,byy,0),(.05,.3,.2),g('beak3',bc),**M)
    if hk: t.cone((bx+bl*.93,byy-.02-hk*.26,0),(bx+bl*.97,byy-.06-hk,0),bt*.36,bt*.16,g('beaktip',bc),'head',k=.02,**M)
    t.bone('jaw','head',(bx-.03,byy-bt*.3,0)); t.cone((bx-.02,byy-bt*.75*bh,0),(bx+bl*.9,byy-.055,0),bt*.62*bh,bt*.2,g('jawc',bc),'jaw',k=.01,**M)
    if g('pouch'): t.ell((bx+bl*.36,byy-bt*1.6,0),(bl*.5,g('pouch'),bt*1.35),g('pouchc',bc),'jaw',k=.08,fur=.5)
    if g('tube'): t.cone((bx+.02,byy+bt*1.1,0),(bx+bl*.4,byy+bt*.85,0),bt*.4,bt*.36,bc,'head',k=.02,**M)
    ex=hx+.05+hr*.5; ez=hr*hs[2]*.86; er=g('eye',.052)
    for s in(-1,1):
        q,nn,_=t.on(t.arr(),(ex,hy+.03+hr*.28,s*ez)); t.eye(q-nn*er*.12,er,'head',g('iris'),nn+V(.25,.1,0))
        if g('brow'): t.rod(q+nn*er*.4+V(-.05,er*1.35,0),q+nn*er*.4+V(.07,er*.75,0),.014,.009,(0x2a2430,1,1),'head',6)
    if g('crest'):
        cc,cl,cn=g('crest'); 
        for i in range(cn): t.feather((hx-.04-i*.02,hy+hr*.72,(i-(cn-1)/2)*.035),(-1,.12+i*.1,(i-(cn-1)/2)*.14),(0,1,0),cl*(1-.15*i),.055,(cc,1,1),(cc,1,1),[('head',1)],seg=5,curl=.25)
    if g('plume'): # breast plumes
        for i in range(7): a=(i-3)*.22; t.feather((N[0][0]+.06,N[0][1]-.06-abs(a)*.05,a*.3),(.25,-1,a*.5),(1,.2,a),.3-.03*abs(i-3),.06,(g('plume'),1,1),(g('plume'),1,1),[('neck1',.5),('body',.5)],seg=4,curl=-.1)
    if g('capk'): t.tor((hx+.03,hy+hr*.35,0),hr*.86,.022,g('capk'),'head',k=.01,R=rot(0,0,-.2))
    # legs
    ll=g('leg',.62); lc=g('legc',0xb8924a); lr=g('legr',.035); hy0=by-R*.72; LM=dict(fur=.3,rough=.8)
    for s,nm in((1,'R'),(-1,'L')):
        z=s*R*.44; x=-.08; ky=hy0*.5+.0; t.bone('hip'+nm,'body',(x,hy0+.08,z)); t.cone((x,hy0+.08,z),(x-.05,ky+.05,z),R*.36,lr*1.3,g('thigh',BC),'hip'+nm,k=.06); t.bone('shin'+nm,'hip'+nm,(x-.06,ky,z)); t.cone((x-.06,ky,z),(x+.02,.06,z),lr*1.15,lr,lc,'shin'+nm,k=.02,**LM); t.bone('foot'+nm,'shin'+nm,(x+.02,.045,z))
        for a in(-.45,0,.45): t.cone((x+.02,.045,z),(x+.02+.2*np.cos(a)*g('toe',1),.03,z+.2*np.sin(a)*g('toe',1)),lr*.95,lr*.72,lc,'foot'+nm,k=.02,**LM)
        t.cone((x+.02,.045,z),(x-.1,.03,z),lr*.9,lr*.6,lc,'foot'+nm,k=.02,**LM)
        if g('web'): t.box((x+.1,.028,z),(.09,.012,.075),.01,lc,'foot'+nm,k=.02,**LM)
    # wings: padded arm, then rows of felt feathers that fold with it
    sp=g('span',1.); ch=g('chord',1.); wc=g('wing',BC); sc=g('sec',wc); pc=g('prim',sc); pt=g('primt',pc); cv=g('cov',wc); pn=g('pn',8); sn=g('sn',8); pw=g('pw',.17); st=g('sect',sc)
    for s,nm in((1,'R'),(-1,'L')):
        S=V(L*.24,by+R*.5,s*R*.72); E=S+V(-.17*sp,.06,s*.40*sp); Wr=S+V(-.02*sp,.08,s*.92*sp); T=S+V(-.12*sp,.06,s*1.30*sp); a,b,c='wa'+nm,'wb'+nm,'wc'+nm; t.bone(a,'body',S).bone(b,a,E).bone(c,b,Wr); ar=g('armr',.075)
        t.cone(S-V(0,.02,s*.05),E,ar*1.25,ar,wc,a,k=.06).cone(E,Wr,ar,ar*.8,wc,b,k=.04).cone(Wr,T,ar*.8,ar*.45,wc,c,k=.04)
        up=V(0,1,0)
        for i in range(pn):
            u=i/(pn-1); p=Wr*(1-u)+T*u; ang=(1-u)*1.32+u*.42; d=V(-np.sin(ang),-.02,s*np.cos(ang)); Lp=ch*sp*(.70+.34*np.sin(u*2.2))*g('pl',1.); t.feather(p+V(0,-.012*(1-u),0),d,up,Lp,pw*ch,(pc,1,1),(pt,1,1),[(c,1)] if u>.12 else [(c,.6),(b,.4)],seg=7,curl=.07,tipk=g('ptk',.62))
        for i in range(sn): u=(i+.5)/sn; p=E*(1-u)+Wr*u; t.feather(p,(-1,-.03,s*(.02+.16*u)),up,ch*(.62+.05*u),pw*1.1*ch,(sc,1,1),(st,1,1),[(b,1)] if .15<u<.85 else ([(b,.65),(c,.35)] if u>=.85 else [(b,.65),(a,.35)]),seg=6,curl=.1,tipk=.7)
        for i in range(4): u=(i+.4)/4; p=S*(1-u)+E*u; t.feather(p,(-1,-.05,s*(-.12+.14*u)),up,ch*.52,pw*1.15*ch,(sc,1,1),(st,1,1),[(a,1)] if u<.8 else [(a,.7),(b,.3)],seg=5,curl=.12)
        for row,(ln,yo,cn,xo) in enumerate(((.36,.035,13,-.03),(.2,.06,15,.02))):
            for i in range(cn):
                u=(i+.5)/cn; q=u*3; j=min(2,int(q)); f=q-j; A=[S,E,Wr,T]; p=A[j]*(1-f)+A[j+1]*f+V(xo,yo,0); w3=[a,b,c]; d=V(-1,-.06,s*(.0+.5*max(0,u-.62)/.38)); bw=[(w3[j],1)]
                if f>.75 and j<2: bw=[(w3[j],.65),(w3[j+1],.35)]
                if f<.25 and j>0: bw=[(w3[j],.65),(w3[j-1],.35)]
                t.feather(p,d,up,ln*ch,.15*ch,(cv,1,1),(g('covt',cv),1,1),bw,seg=4,curl=.12,tipk=.75)
    if g('saddle',1):
        sy=by+R; t.box((.1,sy-.02,0),(.24,.05,R*.62),.04,g('sadc',0x7a3428),'body',k=.02,fur=.6); t.tor((.1,by,0),R*1.02,.022,0x5a3a26,'body',k=.01,R=rot(0,0,P/2),fur=.2,rough=.6)
    t.stitch([(L*.8,by-.05,0),(L*.4,by-R,0),(0,by-R,0),(-L*.6,by-R*.6,0)],16,cross=True); t.stitch([(hx+.05+hr*.6,hy+hr*.8,0),(hx,hy+hr,0),(hx-hr,hy+hr*.4,0),(N[-2][0]-nr,N[-2][1]+.03,0)],10)
    t.meta=dict(seat=[.08,round(by+R*1.0+.03,3),0],beak=[round(bx+bl,3),round(byy-.02,3)],kind='bird'); return t
HN=[(.36,1.02),(.62,1.12),(.72,1.38),(.86,1.62),(1.06,1.78)]
def heron(**k): return dict(dict(len=.6,r=.31,neck=HN,neckr=.075,neck0=.22,head=.155,hs=(1.25,.88,.86),beak=.62,beakt=.055,leg=.6,legr=.032,legc=0x8a7a4e,eye=.042,iris=0xf2c230,tail=.36,span=1.08,chord=1.06),**k)
SN=[(.4,1.06),(.56,1.2),(.70,1.34)]
BIRDS={
 'fennel':heron(body=0x8d9aa8,belly=0xe9e6dc,neckc=0xc9cdd0,headc=0xeceae2,hp=[(0x2b323d,(-.35,.55,0),(1.0,.55,1.4))],crest=(0x2b323d,.42,3),plume=0xe9e6dc,wing=0x8d9aa8,sec=0x6c7a8a,prim=0x3a4350,cov=0x9fabb8,covt=0xb9c2ca,beakc=0xe0a340,np=[(0x2f3743,(.66,1.2,0),(.05,.3,.04))],thigh=0xd8d6cc),
 'wisp':heron(body=0xf4f1e6,neckc=0xf6f3ea,wing=0xf1ede0,sec=0xeae5d6,prim=0xe2dccb,cov=0xf8f5ec,crest=(0xffffff,.5,4),plume=0xffffff,beakc=0x2b2a2c,legc=0x2a2a2c,iris=0xf0d860,sadc=0x2f6b7a,neckr=.068),
 'boulder':heron(body=0x5f7691,belly=0xb9c2c9,neckc=0x9a8a94,headc=0xf0ece2,hp=[(0x1d2632,(-.3,.6,0),(1.1,.5,1.4))],crest=(0x1d2632,.5,3),plume=0xcfd3d4,wing=0x5b7390,sec=0x41566e,prim=0x242f3d,cov=0x6e88a4,beakc=0xd9b04a,sadc=0x3a4a35,r=.35,thigh=0x9a5a3a,neckr=.085),
 'saffron':heron(body=0x6a5668,belly=0x8e4530,neckc=0xb8683a,headc=0xb8683a,hp=[(0x241c22,(-.2,.75,0),(1.2,.4,1.2))],crest=(0x241c22,.38,3),plume=0xe0b080,wing=0x74606e,sec=0x54444f,prim=0x2f2530,cov=0x8a6f78,covt=0xb8784a,beakc=0xe8b24a,sadc=0x2d5a54,neckr=.064),
 'inkwell':heron(body=0x2c3644,belly=0xd9dbdc,neck=[(.36,1.04),(.56,1.14),(.70,1.34),(.86,1.50)],neckr=.11,neckc=0xdadcdc,headc=0xe6e6e2,hp=[(0x1b2430,(-.2,.6,0),(1.25,.62,1.4))],head=.18,crest=(0xffffff,.5,2),wing=0x8793a0,sec=0x6a7683,prim=0x4c5661,cov=0x96a2ae,beak=.42,beakt=.065,beakc=0x26262a,legc=0xd8b050,iris=0xd8342a,sadc=0x2a6a66),
 'petrel':dict(len=.46,r=.29,body=0x3e4650,belly=0x4c555f,neck=SN,neckr=.15,head=.2,beak=.2,beakt=.055,beakc=0x1c1e22,hook=.05,tube=1,tail=.3,fork=.25,leg=.5,legc=0x25262a,web=1,wing=0x3a424c,sec=0x323a44,prim=0x232930,cov=0x4b545f,covt=0x7d8894,eye=.05,span=.98,chord=.82,sadc=0x3b4e66),
 'tern':dict(len=.44,r=.235,body=0xdfe5ea,belly=0xf7f8f8,neck=SN,neckr=.125,head=.175,hp=[(0x16181c,(-.15,.62,0),(1.3,.55,1.3))],beak=.34,beakt=.045,beakc=0xe8502a,beaktip=0x201a1a,tail=.6,fork=.9,tailn=6,tailw=.1,leg=.44,legc=0xe0502c,web=1,wing=0xc8d1d9,sec=0xd6dde3,prim=0x8d99a5,primt=0x3a434d,cov=0xd2dae1,eye=.042,span=1.12,chord=.66,pw=.14,sadc=0x2f7f86),
 'gannet':dict(len=.62,r=.31,body=0xf3f1ea,neck=[(.42,1.04),(.66,1.16),(.86,1.3)],neckr=.15,neckc=0xf0dca8,headc=0xecc77a,head=.19,hs=(1.2,.9,.88),beak=.5,beakt=.075,beakc=0x9db2c0,brow=1,tail=.5,tailn=5,leg=.5,legc=0x2c3436,web=1,wing=0xf4f2ea,sec=0xf0ede3,prim=0x1f2226,cov=0xf7f5ee,iris=0xbfd8e4,eye=.044,span=1.14,chord=.8,sadc=0x4a4f86),
 'cormorant':dict(len=.56,r=.29,body=0x232a2e,belly=0x2b3336,neck=[(.38,1.04),(.56,1.24),(.62,1.5),(.78,1.66)],neckr=.095,head=.16,beak=.42,beakt=.05,beakc=0xcfc08a,hook=.08,pouch=.06,pouchc=0xe8a23a,tail=.5,leg=.44,legc=0x1b1d20,web=1,wing=0x2c3a3a,sec=0x26302f,prim=0x171c1e,cov=0x3a4c49,covt=0x5a7a70,iris=0x2fc2a4,eye=.045,sadc=0x51612f),
 'skua':dict(len=.58,r=.38,body=0x6d5641,belly=0x8f7355,neck=[(.4,1.08),(.6,1.22),(.76,1.34)],neckr=.21,head=.235,hp=[(0x44342a,(-.1,.55,0),(1.2,.5,1.2))],beak=.28,beakt=.08,beakc=0x2b2827,hook=.09,brow=1,tail=.38,leg=.46,legr=.045,legc=0x23211f,web=1,wing=0x624d3a,sec=0x544130,prim=0x33281f,cov=0x7d6550,covt=0xa58a68,eye=.05,span=1.12,chord=1.02,pw=.2,sadc=0x39424e),
 'shrike':dict(len=.44,r=.27,body=0xa9adb0,belly=0xefe6da,neck=SN,neckr=.17,head=.235,hp=[(0x17181b,(.25,.12,0),(1.1,.34,1.3))],beak=.22,beakt=.07,beakc=0x1d1c1e,hook=.09,brow=1,tail=.56,tailc=0x1e2024,tailt=0xf0eee8,tailn=6,tails=.2,leg=.46,legc=0x232022,wing=0x24262a,sec=0x1f2125,prim=0x18191c,primt=0xe8e6e0,ptk=.86,cov=0x3a3d43,covt=0xe8e4da,eye=.05,span=.94,chord=.86,sadc=0x7a2430),
 'puffin':dict(len=.46,r=.36,body=0x1f2226,belly=0xf4f2ec,neck=[(.34,1.08),(.46,1.24),(.58,1.38)],neckr=.21,head=.245,headc=0xf2f0ea,hp=[(0x1f2226,(-.25,.72,0),(1.2,.6,1.1))],beak=.24,beakt=.075,beakh=2.0,beakc=0xe8562a,beak2=0xf0862e,beak3=0x4c6684,jawc=0xe8762c,tail=.24,leg=.4,legc=0xf0702a,legr=.045,web=1,wing=0x24272c,sec=0x1d2024,prim=0x17191c,cov=0x33373d,eye=.052,span=.84,chord=.8,sadc=0x8a5a2c),
 'magpie':dict(len=.42,r=.24,body=0x15171c,belly=0xf2f1ec,neck=SN,neckr=.14,head=.185,beak=.22,beakt=.05,beakc=0x17171a,tail=.85,tailc=0x1b4a4c,tailt=0x3a2f66,tailn=7,tails=.22,leg=.44,legc=0x1a1a1c,wing=0x1a2a4a,sec=0x1d3c6c,prim=0xeceae4,primt=0x17191e,ptk=.78,cov=0xf0eee8,covt=0x20304a,eye=.044,span=.92,chord=.8,saddle=0),
 'albatross':dict(len=.68,r=.35,body=0xf1eee6,neck=[(.46,1.06),(.7,1.2),(.88,1.34)],neckr=.17,head=.215,beak=.44,beakt=.075,beakc=0xe9b48e,hook=.09,brow=1,tail=.32,tailc=0x3a3f47,leg=.48,legc=0x9a9aa8,web=1,wing=0x3b424c,sec=0x343a43,prim=0x1c2026,cov=0x4a525d,covt=0x8d97a3,eye=.046,span=1.42,chord=.86,sn=10,pn=8,sadc=0x2a2f52),
 'pelican':dict(len=.68,r=.42,body=0xe9e2d2,belly=0xf2ecdf,neck=[(.44,1.1),(.62,1.34),(.62,1.62),(.78,1.8)],neckr=.12,neckc=0xf0e8d6,head=.19,hs=(1.2,.95,.9),beak=.86,beakt=.075,beakc=0xe0a850,hook=.06,pouch=.17,pouchc=0xe07a3a,crest=(0xf6f0e2,.26,4),tail=.3,leg=.46,legr=.05,legc=0x7a7480,web=1,wing=0xe4dcca,sec=0xb9b2a4,prim=0x2a2b30,cov=0xeee7d8,span=1.16,chord=1.04,iris=0xd8c05a,eye=.045,sadc=0x5a4a78),
 'frigate':dict(len=.6,r=.29,body=0x17181d,belly=0x202229,neck=[(.4,1.04),(.6,1.18),(.76,1.32)],neckr=.14,head=.19,beak=.56,beakt=.055,beakc=0xb9bcc4,hook=.14,pouch=.0,brow=1,tail=1.15,fork=.75,tailn=8,tailw=.13,tails=.2,tailc=0x1d2028,tailt=0xc9ced8,leg=.32,legc=0x5a2a2a,wing=0x1b1d24,sec=0x20232b,prim=0x121317,primt=0x8f97a6,ptk=.8,cov=0x2a2e39,covt=0x4d3a66,iris=0xe8482e,eye=.044,span=1.5,chord=.84,pn=9,sadc=0x5a1f2c),
 'gull':dict(len=.5,r=.29,body=0xf2f2ee,neck=SN,neckr=.15,head=.19,beak=.27,beakt=.05,beakc=0xe8b43a,hook=.04,tail=.3,leg=.42,legc=0xe0a060,web=1,wing=0xa9b4be,sec=0xb5bfc8,prim=0x5f6a75,primt=0x1c1f24,cov=0xb8c2cb,eye=.042,iris=0xe8d060,span=1.08,chord=.78,saddle=0),
}
def rider(o):
    t=Toy(); g=lambda k,d=None:o.get(k,d); A=g('a'); B=g('b'); t.bone('hip',None,(0,.14,0)); f=g('fat',1.)
    t.ell((0,.17,0),(.21*f,.21,.2*f),A,'hip',k=.08); t.bone('chest','hip',(.01,.28,0)); t.ell((.02,.37,0),(.18*f,.19,.175*f),A,'chest',k=.1); t.paint((.17,.3,0),(.12,.24,.13),B); co=g('coat')
    if co: t.ell((.0,.27,0),(.215*f,.2,.215*f),co,'chest',k=.04,bias=.03); t.paint((.02,.12,0),(.4,.05,.4),g('trim',0xd9b45a))
    t.bone('head','chest',(.03,.54,0)); hx,hy=.07,.80; hr=g('hr',.31); hw=g('hw',1.); t.ell((hx,hy,0),(hr*1.02,hr*.93,hr*hw),A,'head',k=.07); t.ell((hx+.04,hy-.07,0),(hr*.92,hr*.72,hr*1.06*hw),A,'head',k=.08)
    mz=g('muz','mid'); mx=hx+hr*.86; my=hy-.1; mc=g('mc',B)
    if mz=='mid': t.ell((mx,my,.055),(.12,.085,.085),mc,'head',k=.05).ell((mx,my,-.055),(.12,.085,.085),mc,'head',k=.05); nx=mx+.115; ny=my+.045
    if mz=='long': t.cone((hx+hr*.55,my+.02,0),(mx+.17,my-.01,0),.17,.07,mc,'head',k=.08); nx=mx+.24; ny=my+.02
    if mz=='flat': t.ell((mx-.02,my,.06),(.09,.075,.09),mc,'head',k=.04).ell((mx-.02,my,-.06),(.09,.075,.09),mc,'head',k=.04); nx=mx+.075; ny=my+.055
    t.ell((mx-.05,my-.09,0),(.1,.055,.08),mc,'head',k=.04)
    for c,p,r in g('hp',[]):
        for s in((1,-1) if p[2] else (1,)): t.paint((hx+p[0]*hr,hy+p[1]*hr,s*p[2]*hr),tuple(x*hr for x in r),c)
    e=g('ear','round'); ec=g('earc',A); ei=g('eari',B); eb={}
    for s,nm in((1,'R'),(-1,'L')):
        t.bone('ear'+nm,'head',(hx-.05,hy+hr*.62,s*hr*.6)); q=V(hx-.04,hy+hr*.8,s*hr*.66)
        if e=='round': t.ell(q,(.05,.095,.095),ec,'ear'+nm,k=.03); t.paint(q+V(.045,0,0),(.035,.06,.06),ei)
        if e=='tuft': t.cone(q-V(0,.05,0),q+V(-.03,.17,s*.05),.085,.03,ec,'ear'+nm,k=.04); t.cone(q+V(-.03,.15,s*.045),q+V(-.07,.29,s*.075),.034,.006,g('tuftc',ec),'ear'+nm,k=.02); t.paint(q+V(.05,.05,s*.01),(.045,.09,.045),ei)
        if e=='cat': t.cone(q-V(0,.05,-s*.0),q+V(-.01,.17,s*.05),.11,.018,ec,'ear'+nm,k=.03); t.paint(q+V(.075,.03,s*.01),(.055,.09,.055),ei)
        if e=='small': t.ell(q-V(0,.03,0),(.04,.06,.065),ec,'ear'+nm,k=.03)
        if e=='hare': t.path([q-V(0,.05,0),q+V(-.02,.2,s*.05),q+V(-.1,.42,s*.09)],[.05,.07,.03],ec,['ear'+nm],k=.03); t.paint(q+V(.05,.18,s*.04),(.05,.17,.035),ei)
    ex=hx+hr*.72; ey=hy+.045; ez=hr*.52*hw; er=g('eye',.058); arr=t.arr()
    for s in(1,-1):
        q,nn,_=t.on(arr,(ex,ey,s*ez)); t.eye(q-nn*er*.1,er,'head',g('iris'),nn+V(.35,0,0)); bw=g('brow',0)
        if bw: t.rod(q+nn*er*.55+V(0,er*1.25,s*er*.9),q+nn*er*.55+V(.02,er*(1.25-.7*bw),-s*er*.9),.013,.011,(g('browc',0x2a2026),1,1),'head',6)
        for i in range(3): w0=t.on(arr,(mx+.03,my+.01-i*.02,s*.1))[0]; t.rod(w0,w0+V(.05-.03*i,.03-.035*i,s*.2),.0035,.002,(g('whc',0xe8e2d6),0,.6),'head',4)
        q,nn,_=t.on(arr,(mx-.03,my-.0,s*.19)); t.ball(q-nn*.012,(.016,.032,.036),(g('blush',0xe88f7c),1,1),'head',to(nn)@rot(0,0,P/2),7)
    t.ball((nx,ny,0),(.03,.026,.038),(g('nose',0x2c1c1c),0,.35),'head'); q=[t.on(arr,p)[0]+V(.006,0,0) for p in((mx+.06,my-.055,.09),(mx+.09,my-.075,.045),(mx+.1,my-.045,0),(mx+.09,my-.075,-.045),(mx+.06,my-.055,-.09))]; t.tube(q,.007,(0x2c1c1c,0,.9),'head',5,12)
    if g('fang'): 
        for s in(1,-1): t.rod((mx+.085,my-.065,s*.05),(mx+.09,my-.115,s*.05),.013,.002,(0xf6f0e0,0,.4),'head',6)
    # limbs, astride
    LG=g('legc',A); BT=g('boot',0x4a3024)
    for s,nm in((1,'R'),(-1,'L')):
        t.bone('leg'+nm,'hip',(.05,.12,s*.14)); t.path([V(.04,.12,s*.14),V(.17,.06,s*.27),V(.15,-.12,s*.33)],[.095,.085,.07],LG,['leg'+nm],k=.05); t.ell((.19,-.18,s*.335),(.105,.06,.065),BT,'leg'+nm,k=.03,fur=.4,rough=.8)
        h=V(.30,.335,.30) if s>0 else V(.31,.33,-.10); sh=V(.05,.45,s*.155); el=V(.1,.31,s*.29); t.bone('arm'+nm,'chest',sh); t.cone(sh,el,.07,.062,g('slv',A),'arm'+nm,k=.05); t.bone('fore'+nm,'arm'+nm,el); t.cone(el,h,.062,.055,A,'fore'+nm,k=.03); t.ell(h,(.065,.058,.06),g('paw',A),'fore'+nm,k=.03)
    # tail
    T=g('tail'); tc=g('tailc',A); t.bone('tail1','hip',(-.17,.12,0))
    if T:
        pts,rad=T; nm=['tail1']; 
        for i in range(1,len(pts)-1): t.bone(f'tail{i+1}',f'tail{i}',(*pts[i],0)); nm.append(f'tail{i+1}')
        t.path([V(*p,0) for p in pts],rad,g('tailcs',tc),nm,k=.06)
    # lance
    t.bone('lance','foreR',(.30,.335,.30)); LC=g('lance',(0x8a5a34,0xd9b45a,0xb9c2cc)); lz=.30; ly=.335; LL=g('ll',1.75); lw=g('lw',1.)
    if LC:
        t.rod((-.55,ly,lz),(LL,ly,lz),.03*lw,.02*lw,(LC[0],0,.6),'lance',10); t.lathe([(.022,0),(.085*lw,.02),(.03,.17)],(.36,ly,lz),(LC[1],0,.35,0,.9),'lance',to((1,0,0)),16); t.rod((LL-.02,ly,lz),(LL+.24,ly,lz),.036*lw,.001,(LC[2],0,.28,0,.95),'lance',10); t.ring((LL-.02,ly,lz),.028*lw,.012,(LC[1],0,.35,0,.9),'lance',to((1,0,0)),12,6)
        for i in range(5): x=-.3+i*.055; t.ring((x,ly,lz),.028*lw,.007,(LC[1],.5,1),'lance',to((1,0,0)),10,5)
        pc=g('pen'); 
        if pc:
            for a in range(2): t.feather((LL-.1,ly-.02,lz),(-1,-.25-.45*a,0),(0,0,1),.5-.12*a,.17,(pc,1,1),(g('pen2',pc),1,1),[('lance',1)],seg=7,curl=.08,tipk=.55)
    if g('cape'):
        t.bone('cape1','chest',(-.12,.5,0)); t.bone('cape2','cape1',(-.26,.3,0)); cc=g('cape'); ct=g('capet',cc)
        for i in range(7): u=(i-3)/3; t.feather((-.1+.03*abs(u),.51,u*.13),(-.62,-1,u*.42),(-1,.62,0),.62-.05*abs(u),.2,(cc,.8,1),(ct,.8,1),[('cape1',.55),('cape2',.45)],seg=7,curl=-.22,tipk=.84)
        t.tor((.0,.52,0),.15,.045,cc,'chest',k=.03,R=rot(0,0,-.12)); t.ball((.15,.5,0),(.02,.03,.03),BRASS,'chest')
    HT=g('hat')
    if HT=='knight': # open steel helm, ears through the top
        t.lathe([(hr*1.13,-.03),(hr*1.16,.0),(hr*1.13,.02),(hr*1.09,.1),(hr*.92,.2),(hr*.62,.285),(hr*.25,.325),(0,.33)],(hx-.035,hy+.06,0),STEEL,'head',rot(0,0,.2),32); t.ring((hx-.035,hy+.06,0),hr*1.15,.016,BRASS,'head',rot(0,0,.2),36,6); t.tube([(hx+.27,hy+.17,0),(hx+.17,hy+.31,0),(hx-.03,hy+.41,0),(hx-.24,hy+.34,0),(hx-.35,hy+.16,0)],.018,BRASS,'head',6,16)
        for i in range(5): t.feather((hx-.02-i*.03,hy+.38-i*.01,0),(-1,.55-i*.24,(i%2-.5)*.1),(0,.6,1),.44-.02*i,.12,(g('plm',0xe2562c),1,1),(0xf6c65a,1,1),[('head',1)],seg=6,curl=.3)
    if HT=='half': t.lathe([(hr*1.1,-.01),(hr*1.13,.02),(hr*1.05,.12),(hr*.78,.22),(hr*.4,.285),(0,.3)],(hx-.05,hy+.09,0),(0xd6dae0,0,.24,0,.95),'head',rot(0,0,.26),32); t.ring((hx-.05,hy+.09,0),hr*1.12,.014,(0x3fa7a0,0,.3,0,.8),'head',rot(0,0,.26),36,6); [t.feather((hx-.1,hy+.36,0),(-1,.7-i*.3,0),(0,.6,1),.36,.1,(0x2f9c94,1,1),(0xd8efe8,1,1),[('head',1)],seg=6,curl=.35) for i in range(3)]
    if HT in('hood','horn','crown','capt'):
        hc=g('hatc',0x46586e); t.ell((hx-.055,hy+.05,0),(hr*1.06,hr*1.03,hr*1.09*hw),hc,'head',k=.012,fur=.7); 
        t.paint((hx+hr*1.12,hy-.07,0),(hr*1.12,hr*1.06,hr*1.06*hw),A); t.paint((hx+hr*.9,hy-.16,0),(hr*.62,hr*.6,hr*.8),mc)
        for c,p,r in g('hp',[]):
            for s in((1,-1) if p[2] else (1,)): t.paint((hx+p[0]*hr,hy+p[1]*hr,s*p[2]*hr),tuple(min(x*hr,.2) for x in r),c)
        for s in(1,-1): t.ring((hx+hr*.72,hy+.19,s*.105),.074,.02,BRASS if HT!='horn' else DSTEEL,'head',to(V(1,.5,s*.35)),20,7); t.ball((hx+hr*.72,hy+.19,s*.105),(.066,.022,.066),(g('gog',0x7fd0e8),0,.06,.12,.0),'head',to(V(1,.5,s*.35)),9)
        t.ring((hx-.05,hy+.13,0),hr*1.08,.013,(0x2a2420,0,.7),'head',rot(0,0,-.16),30,6)
    if HT=='horn': [t.tube([(hx-.08,hy+.2,s*.24),(hx-.1,hy+.34,s*.36),(hx+.02,hy+.46,s*.38),(hx+.12,hy+.5,s*.33)],.032,(0xe8dcc0,0,.5),'head',8,10) for s in(1,-1)]
    if HT=='crown':
        t.lathe([(.27,0),(.29,.02),(.3,.12),(.27,.12),(.25,0)],(hx-.06,hy+.27,0),(0xc9d2dc,0,.25,0,.95),'head',rot(0,0,.16),24)
        for i in range(7): a=i/7*2*P; q=V(hx-.06,hy+.27,0)+rot(0,0,.16)@V(np.cos(a)*.29,.11,np.sin(a)*.29); t.rod(q,q+rot(0,0,.16)@V(np.cos(a)*.03,.14,np.sin(a)*.03),.03,.004,(0xc9d2dc,0,.25,0,.95),'head',7); t.ball(q+V(0,.0,0),.022,(0x7fe0ff,0,.1,.9),'head',None,7)
    if HT=='capt': t.lathe([(.0,.16),(.31,.17),(.33,.11),(.25,.02),(.25,-.03)],(hx-.05,hy+.27,0),(0x26344e,.5,1),'head',rot(0,0,.12),26); t.lathe([(.255,-.03),(.262,0),(.255,.03)],(hx-.05,hy+.27,0),BRASS,'head',rot(0,0,.12),26); t.ball((hx+.22,hy+.36,0),(.03,.045,.045),BRASS,'head')
    if g('mush'): t.tube([(mx+.09,my+.0,.1),(mx+.1,my-.0,.03),(mx+.1,my,-.03),(mx+.09,my,-.1)],.02,(g('mush'),1,1),'head',6,8)
    if g('scarf'): t.tor((.03,.535,0),.165,.058,g('scarf'),'chest',k=.02,R=rot(0,0,-.14)); t.box((.15,.4,.09),(.03,.13,.055),.025,g('scarf'),'chest',k=.02,R=rot(0,.2,.12)); t.paint((.16,.3,.1),(.06,.03,.08),0xf4e6c8)
    if g('emb'): q,nn,_=t.on(t.arr(),(.2,.3,0)); [t.feather(q+nn*.012,(0,1,.55*u),(1,0,0),.12,.05,(g('emb'),1,1),(g('emb'),1,1),[('chest',1)],seg=4,curl=0) for u in(-1,0,1)]
    if g('spike'):
        rg=np.random.default_rng(4)
        for i in range(150): a=i*2.399; z=1-2*(i+.5)/150; r=np.sqrt(1-z*z); d=V(-abs(r*np.cos(a))*1.0-.12,z,r*np.sin(a)); c=(hx-.04,hy,0) if i%2 else (-.02,.3,0); rr=.3 if i%2 else .2; q=V(*c)+d*rr; 
        for i in range(190):
            a=i*2.399; yy=1-2*(i+.5)/190; r=np.sqrt(1-yy*yy); d=V(np.cos(a)*r,yy,np.sin(a)*r)
            if d[0]>-.05: continue
            hd=i%5<3; c=V(hx-.03,hy+.02,0) if hd else V(-.02,.3,0); rr=.27 if hd else .17; t.rod(c+d*rr,c+d*(rr+.17)+V(-.04,.02,0),.026,.003,(0x5a4334 if i%3 else 0xb89a72,.6,1),'head' if hd else 'chest',5)
    t.stitch([(hx+hr*.98,hy+.07,0),(hx+hr*.75,hy+hr*.66,0),(hx+.02,hy+hr*.95,0)] if not HT else [(hx+hr*.98,hy+.06,0),(hx+hr*.88,hy+.16,0)],7 if not HT else 3); t.stitch([(.2,.44,0),(.23,.3,0),(.2,.1,0)],7,cross=True)
    if g('patch'): q=t.arr(); t.stitch([(hx-.02,hy+.05,hr),(hx-.08,hy+.12,hr),(hx-.12,hy+.05,hr),(hx-.07,hy-.02,hr),(hx-.02,hy+.05,hr)],9,col=0x3a4a6a)
    if g('pack'): t.box((-.27,.32,0),(.11,.16,.17),.04,g('pack'),'chest',k=.02,fur=.3); [t.ring((-.27+.0,.32,0),.0+.17,.012,BRASS,'chest',rot(0,0,0)@rot(0,0,0),16,5)]; t.lathe([(.05,0),(.04,.2),(.12,.42),(.125,.44)],(-.16,.5,.2),BRASS,'chest',to((1,.1,.1)),16)
    if g('shield'): t.lathe([(0,.08),(.12,.075),(.3,.03),(.36,0),(.36,-.025),(0,-.0)],(.2,1.5,0),(g('shield'),0,.42,0,.8),'head',None,28); t.ring((.2,1.49,0),.355,.022,BRASS,'head',None,32,7); t.ball((.2,1.58,0),(.07,.045,.07),BRASS,'head'); t.rod((.1,.95,-.2),(.17,1.5,0),.02,.02,DWOOD,'head')
    t.meta=dict(kind='rider',tip=[LL+.24,ly,lz]); return t
S1=0x44566c; ST=dict(lance=(0x4a4038,0x8fa2b4,0xc4d2de),capet=0x9fd8e8)
TL=lambda *a:(list(a[0]),list(a[1]))
BUSH=TL([(-.17,.12),(-.40,.10),(-.52,.32),(-.46,.60),(-.52,.88),(-.70,1.02)],[.07,.13,.185,.19,.165,.06])
SLIM=TL([(-.17,.12),(-.34,.04),(-.50,.0),(-.66,.05)],[.055,.06,.06,.03]); STUB=TL([(-.17,.12),(-.28,.12),(-.34,.13)],[.08,.09,.05]); CATT=TL([(-.17,.12),(-.36,.05),(-.52,.18),(-.52,.42),(-.62,.58)],[.05,.052,.052,.05,.04])
def st(**k): return dict(ST,hat='hood',hatc=S1,cape=S1,coat=0x39485c,trim=0x9fd8e8,boot=0x23262c,brow=.8,**k)
RIDERS={
 'corin':dict(a=0xb4532a,b=0xf3dfbf,ear='tuft',tuftc=0x6e2c16,hat='knight',tail=BUSH,tailcs=[0xb4532a,0xb4532a,0xa8481f,0xbd5a2c,0xdf9a5e],coat=0xd8482a,trim=0xe8c060,cape=0xd8482a,capet=0xf0c25a,emb=0xf4e4c2,lance=(0xa97243,0xe0b04c,0xdfe5ea),pen=0xe2562c,pen2=0xf4c65a,boot=0x5a3822,eye=.064,paw=0x5a2a18),
 'pippa':dict(a=0xc56a3a,b=0xf7e6ca,ear='tuft',tuftc=0x8a3c1c,tail=BUSH,tailcs=[0xc56a3a,0xc56a3a,0xbd6032,0xcb7040,0xeab07a],coat=0x4f86a8,trim=0xf4e4c2,scarf=0xf0c25a,lance=None,eye=.068,hr=.32),
 'maud':dict(a=0x24222a,b=0x3a3742,mc=0x34313b,ear='cat',eari=0xb87a86,iris=0x5fd08a,hat='half',tail=CATT,coat=0x23706c,trim=0xd8efe8,cape=0x1f5f5e,capet=0xd8efe8,emb=0xd8efe8,lance=(0x33302f,0xcfd6dc,0xeef4f8),pen=0x2f9c94,pen2=0xd8efe8,nose=0xd88a90,brow=.5,whc=0xf4f4f4,boot=0x3a3038),
 'stoat':st(a=0xa8764a,b=0xf4ecdc,muz='mid',ear='round',tail=SLIM,tailcs=[0xa8764a,0xa8764a,0x1f1a1a],fat=.88,hr=.28),
 'ferret':st(a=0xd9c4a0,b=0xf6eedd,muz='mid',ear='round',hp=[(0x5a4232,(.75,.18,.45),(.45,.3,.42))],tail=SLIM,tailcs=[0x6a4c38,0x5a4030,0x4a3428],fat=.84,hr=.275)|dict(hatc=0x1f6f78,cape=0x1f6f78,coat=0x22555c),
 'polecat':st(a=0x4a3a30,b=0xe9dcc4,muz='mid',ear='round',hp=[(0x2a2120,(.7,.2,.5),(.5,.28,.5))],tail=TL([(-.17,.12),(-.36,.08),(-.54,.14),(-.7,.24)],[.07,.1,.1,.04]),fat=.95,hr=.29)|dict(hatc=0x3b4282,cape=0x3b4282,coat=0x30366a),
 'marten':st(a=0x5e3f2a,b=0xf0c878,muz='long',mc=0x7a5638,ear='round',tail=TL([(-.17,.12),(-.38,.08),(-.56,.18),(-.70,.36)],[.07,.115,.12,.05]),fat=.9,hr=.28)|dict(hatc=0x4c5e2c,cape=0x4c5e2c,coat=0x3e4c28),
 'badger':st(a=0x54565c,b=0x2a2a2e,mc=0xf0ede4,muz='long',ear='small',earc=0x24242a,tail=STUB,fat=1.22,hr=.33,hw=1.05,hp=[(0xf0ede4,(.5,.55,0),(1.0,.9,.26)),(0x1e1e22,(.55,.2,.48),(.8,.75,.2)),(0xf0ede4,(.5,-.3,.9),(.6,.55,.3))])|dict(hatc=0x3a4350,cape=0x343d49,coat=0x39424e),
 'weasel':st(a=0xb0683a,b=0xf6ead2,muz='mid',ear='round',tail=TL([(-.17,.12),(-.3,.06),(-.42,.05)],[.05,.05,.03]),fat=.78,hr=.26,fang=1)|dict(hatc=0x7c2636,cape=0x7c2636,coat=0x5e2030,brow=1),
 'mole':st(a=0x3c3a42,b=0x57545e,muz='long',mc=0x57545e,nose=0xf0929c,ear='small',eye=.036,tail=STUB,fat=1.1,hr=.3,paw=0xf0a4a4)|dict(hatc=0x8a5a2c,cape=0,coat=0x74491f,pack=0x6a4a2c,lance=None),
 'wolverine':st(a=0x3a2a22,b=0xb88a58,muz='mid',mc=0x6a4e38,ear='small',tail=TL([(-.17,.12),(-.36,.12),(-.5,.2)],[.1,.13,.06]),fat=1.16,hr=.325,fang=1,hp=[(0xc9a06c,(.3,.55,.55),(.8,.28,.35))],lw=1.35,ll=1.95)|dict(hat='horn',hatc=0x2a2f52,cape=0x2a2f52,coat=0x2c3150,brow=1),
 'hail':st(a=0x2e2320,b=0xcdb48c,muz='mid',mc=0x7a6656,ear='small',tail=TL([(-.17,.12),(-.38,.12),(-.56,.24)],[.11,.15,.07]),fat=1.2,hr=.34,fang=1,hp=[(0xd8c8a8,(.3,.55,.55),(.8,.28,.35))],lw=1.6,ll=2.1,iris=0x9fd8f8,mush=0xe8e0d0)|dict(hat='crown',hatc=0x1b2140,cape=0x1b2140,capet=0xbfeaff,coat=0x20284a,trim=0xd8efff,brow=1.1,pen=0x7fe0ff,pen2=0xffffff),
 'tuppence':st(a=0xf2ead8,b=0xfffaf0,muz='mid',ear='round',tail=SLIM,tailcs=[0xf2ead8,0xf2ead8,0x1f1a1a],fat=.95,hr=.29,mush=0x8a6a4a)|dict(hat='capt',hatc=0x26344e,cape=0x26344e,coat=0x30426a),
 'pudding':dict(a=0x8a6a4c,b=0xf0dcb8,muz='long',ear='round',hat='capt',spike=1,fat=1.18,hr=.31,coat=0x7a2434,trim=0xe8c060,mush=0xf4ead4,lance=None,tail=None,eye=.05),
}
def bee():
    t=Toy(); Y=0xf2b52c; K=0x2a2224; t.bone('root',None,(0,0,0)); t.ell((-.02,0,0),(.115,.095,.095),Y,'root',k=.02)
    for x in(-.075,-.005): t.paint((x,0,0),(.017,.2,.2),K)
    t.bone('head','root',(.08,.02,0)); t.ell((.115,.03,0),(.078,.075,.082),Y,'head',k=.03); t.ell((.17,.0,0),(.03,.025,.035),0xfbe6b0,'head',k=.03); A=t.arr()
    for s in(1,-1): q,n,_=t.on(A,(.17,.05,s*.045)); t.eye(q-n*.002,.021,'head',None,n+V(.3,0,0)); t.tube([(.12,.1,s*.03),(.14,.15,s*.05),(.18,.17,s*.06)],.005,(K,1,1),'head',5,6); t.ball((.18,.172,s*.06),.013,(K,1,1),'head',None,6); q,n,_=t.on(A,(.16,.0,s*.06)); t.ball(q,(.006,.014,.016),(0xe88f7c,1,1),'head',to(n)@rot(0,0,P/2),6)
    for s,nm in((1,'R'),(-1,'L')): t.bone('w'+nm,'root',(.01,.08,s*.035)); t.feather((.01,.08,s*.035),(-.35,.55,s*.8),(-.6,.5,0),.24,.15,(0xdfeef2,.2,.5),(0xf6fbfc,.2,.5),[('w'+nm,1)],seg=6,curl=0,th=.006); t.feather((-.02,.075,s*.03),(-.7,.3,s*.7),(-.6,.5,0),.17,.11,(0xdfeef2,.2,.5),(0xf6fbfc,.2,.5),[('w'+nm,1)],seg=5,curl=0,th=.006)
    t.rod((-.13,0,0),(-.17,-.005,0),.012,.002,(K,0,.5),'root'); t.lathe([(.05,0),(.055,.012),(.04,.045),(0,.055)],(.1,.09,0),STEEL,'head',rot(0,0,-.1),16); t.meta=dict(kind='bee'); return t
def moth():
    t=Toy(); B=0x5a4038; t.bone('root',None,(0,1,0)); t.ell((0,1,0),(.3,.19,.19),B,'root',k=.05); t.ell((-.22,.98,0),(.2,.15,.15),0x7a4a34,'root',k=.06)
    for x in(-.12,-.24,-.34): t.paint((x,1,0),(.02,.3,.3),0xf08a3c)
    t.bone('head','root',(.25,1.05,0)); t.ell((.32,1.06,0),(.17,.16,.18),0xe9d2b4,'head',k=.06); t.tor((.2,1.03,0),.16,.075,0xf4e6cc,'root',k=.03,R=rot(0,0,P/2-.1)); A=t.arr()
    for s in(1,-1): q,n,_=t.on(A,(.42,1.09,s*.12)); t.eye(q,.06,'head',None,n+V(.3,0,0)); [t.feather((.36,1.2,s*.07),(.4,.85,s*.5),(0,.2,1),.3,.1,(0xd8a878,1,1),(0xf0c89a,1,1),[('head',1)],seg=5,curl=.25)]
    for s,nm in((1,'R'),(-1,'L')):
        t.bone('wa'+nm,'root',(.05,1.1,s*.1))
        for (d,L,w) in(((.15,.05,1),.95,.62),((-.45,.03,.9),.85,.55),((-.85,-.02,.6),.6,.45)): t.feather((.05,1.1,s*.1),(d[0],d[1],s*d[2]),(0,1,0),L,w,(0xc06a34,1,1),(0x3a2624,1,1),[('wa'+nm,1)],seg=8,curl=.06,tipk=.8); t.ball(V(.05,1.105,s*.1)+V(d[0],d[1],s*d[2])/np.linalg.norm(d)*L*.62+V(0,.012,0),(w*.13,.008,w*.13),(0xffc860,.4,1,.5),'wa'+nm,None,8)
    t.meta=dict(kind='moth'); return t
def drake(): # head and neck of a very big, very hungry toy
    t=Toy(); O=0xc23a1c; D=0x7c2014; Y=0xf2b45a; H=0x3a2622; t.bone('root',None,(0,0,0)); pts=[V(-3.2,-13,0),V(-3.4,-10.4,0),V(-3.3,-8,0),V(-2.9,-5.8,0),V(-2.3,-3.9,0),V(-1.6,-2.3,0),V(-1.0,-1.0,0),V(-.5,-.1,0)]; rad=[1.75,1.62,1.48,1.32,1.16,1.02,.94,.95]; nm=[]
    for i in range(7): t.bone(f'n{i+1}','root' if i==0 else f'n{i}',pts[i]); nm.append(f'n{i+1}')
    t.path(pts,rad,O,nm,k=.35); t.bone('head','n7',(-.4,.1,0)); t.ell((0,.25,0),(1.35,1.02,1.12),O,'head',k=.4); t.ell((1.35,.18,0),(1.3,.52,.82),O,'head',k=.45); t.ell((2.3,.3,0),(.5,.38,.66),O,'head',k=.3)
    t.bone('jaw','head',(.2,-.42,0)); t.ell((1.2,-.55,0),(1.38,.3,.74),D,'jaw',k=.12); t.ell((.1,-.5,0),(.8,.45,.8),O,'jaw',k=.2); t.paint((1.3,-.18,0),(1.5,.24,.75),0x5e1420); t.paint((1.3,-.3,0),(1.35,.2,.6),0xe06a6a)
    for i in range(7): p=pts[i]*.5+pts[i+1]*.5; d=pts[i+1]-pts[i]; d/=np.linalg.norm(d); f=V(d[1],-d[0],0); t.paint(p+f*rad[i]*1.0,(.75,.95,.95),Y,R=to(d)) 
    A=t.arr()
    for s in(1,-1):
        q,n,_=t.on(A,(.75,.95,s*.72)); t.ball(q-n*.02,(.40,.22,.40),(0xf6d04a,0,.12,.25),'head',to(n+V(.5,.0,0)),18); o=(n+V(.7,0,0)); o/=np.linalg.norm(o); t.ball(q+o*.13,(.25,.13,.25),(0x120a08,0,.08),'head',to(o),14); t.ball(q+o*.24+V(0,.12,0),.07,(0xffffff,0,.1,.9),'head',None,8)
        t.path([q+V(-.45,.18,0),q+V(0,.46,s*.03),q+V(.5,.22,0)],[.16,.2,.1],D,['head'],k=.1); q,n,_=t.on(A,(2.62,.52,s*.28)); t.ball(q,(.12,.08,.09),(0x2a0e0a,0,.7),'head',to(n),10)
        for i in range(12): u=i/12; a=V(-.3-2.1*u,.95+.95*np.sin(u*2.2),s*(.55+.35*np.sin(u*2.6))); u2=(i+1)/12; b=V(-.3-2.1*u2,.95+.95*np.sin(u2*2.2),s*(.55+.35*np.sin(u2*2.6))); t.rod(a,b,.27*(1-u)+.03,.27*(1-u2)+.03,(0xe8d2a6 if i%2 else 0xcfae78,.5,1),'head',12)
        for i in range(5): t.feather((-.6-.12*i,.35-.22*i,s*.9),(-.75,.2-.16*i,s*.75),(0,.3,1),1.15-.1*i,.5,(Y,1,1),(0xe0702c,1,1),[('head',1)],seg=7,curl=.12,th=.04)
        for i in range(6): x=.95+i*.3; t.rod((x,-.05 if i<5 else 0,s*(.72-.03*i)),(x+.03,-.42+(.1 if i%2 else 0),s*(.7-.03*i)),.11,.015,(0xfaf2de,.3,.9),'head',9)
        for i in range(5): x=1.05+i*.3; t.rod((x,-.42,s*(.62-.03*i)),(x+.02,-.12,s*(.62-.03*i)),.085,.012,(0xfaf2de,.3,.9),'jaw',9)
    for i in range(16): # back plates
        j=i/16*6.9; k=int(j); f=j-k; p=pts[k]*(1-f)+pts[min(k+1,7)]*f; d=pts[k+1]-pts[k]; d/=np.linalg.norm(d); b=V(-d[1],d[0],0); r=rad[k]*(1-f)+rad[k+1]*f; t.feather(p+b*r*.86,b+d*.35,V(0,0,1),.95+.25*np.sin(i),.72,(0xe0702c,1,1),(Y,1,1),[(nm[min(k,6)],1)],seg=5,curl=0,th=.09,tipk=.6)
    for i in range(4): t.feather((-.9+.5*i,1.1-.03*i,0),(-.45,1,0),(0,0,1),.62-.06*i,.5,(0xe0702c,1,1),(Y,1,1),[('head',1)],seg=5,curl=0,th=.08)
    t.box((1.2,-.36,0),(.8,.07,.34),.06,0xe8606c,'jaw',k=.05); t.stitch([(2.6,.62,0),(1.6,.72,0),(.6,1.18,0),(-.4,1.25,0)],14,w=.035,cross=True,off=.01); [t.stitch([pts[i]+V(0,0,rad[i]),pts[i+1]+V(0,0,rad[i+1])],5,w=.03,off=.01) for i in range(2,7)]
    t.ring((-1.0,-1.0,0),1.02,.13,DSTEEL,'n7',to(pts[7]-pts[5]),36,8); [t.ring(V(-1.0,-1.0,0)+to(pts[7]-pts[5])@V(np.cos(a)*1.15,0,np.sin(a)*1.15),.2,.06,DSTEEL,'n7',rot(0,-a,P/2),14,6) for a in np.linspace(0,2*P,7)[:-1]]
    t.meta=dict(kind='drake'); return t
def howdah():
    t=Toy(); t.bone('root',None,(0,0,0)); W1=(0x8a5c36,0,.65); t.box((0,.1,0),(.95,.1,.8),.05,0x7a2f2a,'root',fur=.7)
    for i in range(9):
        for s in(1,-1): x=-.9+i*.225; t.rod((x,.18,s*.76),(x,.72,s*.8),.045,.045,W1,'root',7)
    for s in(1,-1): t.rod((-1,.72,s*.8),(1,.72,s*.8),.05,.05,WOOD,'root'); t.rod((-1,.2,s*.78),(1,.2,s*.78),.05,.05,DWOOD,'root')
    for x in(-.95,.95): t.rod((x,.72,-.8),(x,.72,.8),.05,.05,WOOD,'root'); [t.rod((x,.18,z),(x,.72,z),.045,.045,W1,'root',7) for z in(-.5,-.25,0,.25,.5)]
    t.rod((-.9,.2,0),(-.9,2.5,0),.05,.035,WOOD,'root'); t.feather((-.9,2.42,0),(-1,-.1,0),(0,0,1),1.3,.6,(0x46586e,1,1),(0x9fd8e8,1,1),[('root',1)],seg=9,curl=.06); t.lathe([(.0,.3),(.1,.28),(.13,.12),(.2,.0),(.21,-.02)],(.85,.95,.0),BRASS,'root',None,18); t.rod((.85,.72,0),(.85,1.3,0),.03,.03,DWOOD,'root'); [t.ball((x,-.25,s*.7),(.16,.2,.16),(0xb89a68,.8,1),'root') for x in(-.6,0,.6) for s in(1,-1)]; t.meta=dict(kind='prop'); return t
def kettle():
    t=Toy(); t.bone('root',None,(0,0,0)); C=(0xb8683a,0,.3,0,.95); t.lathe([(0,-.8),(.5,-.78),(.85,-.5),(1.0,-.1),(.92,.35),(.7,.62),(.62,.66),(.6,.72)],(0,0,0),C,'root',None,36); t.lathe([(.62,.7),(.55,.85),(.3,.98),(.1,1.02),(0,1.02)],(0,0,0),C,'root',None,30); t.ball((0,1.1,0),.11,BRASS,'root'); t.tube([(.85,-.1,0),(1.3,.05,0),(1.5,.5,0),(1.75,.72,0)],.14,C,'root',12,14); t.ring((0,-.1,0),1.0,.05,BRASS,'root'); t.ring((0,.95,0),.75,.05,DSTEEL,'root',rot(-P/2,0,0),24,8,.5)
    [t.ball((np.cos(a)*.93,.32,np.sin(a)*.93),.045,BRASS,'root',None,6) for a in np.linspace(0,2*P,17)[:-1]]; t.lathe([(0,-1.02),(.45,-1.0),(.55,-.86),(.5,-.78)],(0,0,0),(0x2a2422,0,.8),'root'); [t.ball((np.cos(a)*.3,-1.0,np.sin(a)*.3),.09,(0xff7a30,0,.8,2.2),'root',None,6) for a in np.linspace(0,2*P,7)[:-1]]; t.meta=dict(kind='prop'); return t
def barge():
    t=Toy(); t.bone('root',None,(0,0,0)); n=15; v=[];nn=[];ix=[]; PL=(0x7a5434,0,.68); 
    def hull(u,q): x=u*8; w=1.9*(1-abs(u)**3.2)+.12; d=1.75*(1-.55*abs(u)**2.5); a=(q-.5)*P*.96; return V(x,-np.cos(a)*d+.35+.75*abs(u)**2.4,np.sin(a)*w)
    for r in range(10): # planks
        for i in range(24):
            u0,u1=-1+i/12,-1+(i+1)/12; q0,q1=r/10+.004,(r+1)/10-.004; a,b,c,d=hull(u0,q0),hull(u1,q0),hull(u1,q1),hull(u0,q1); m=np.cross(b-a,d-a); m/=np.linalg.norm(m)+1e-9; o=V(0,-1,0)*.2+V(0,0,(q0+q1)/2-.5); m=m if m@o>0 else -m; k=len(t.X); t.tri([a,b,c,d],[m]*4,[0,1,2,0,2,3],(0x7a5434 if (r+i//6)%3 else 0x684528,0,.7),'root')
    t.box((0,.42,0),(6.9,.09,1.55),.04,0x9a7048,'root',fur=0,rough=.75)
    for x in np.arange(-6.6,6.7,.55):
        for s in(1,-1): w=1.9*(1-abs(x/8)**3.2)+.05; t.rod((x,.4,s*w),(x,1.02,s*w),.05,.045,WOOD,'root',6)
    for s in(1,-1): pts=[(x,1.05,s*(1.9*(1-abs(x/8)**3.2)+.05)) for x in np.linspace(-6.8,6.8,13)]; t.tube(pts,.07,DWOOD,'root',7,24)
    for x in(-5,-2.5,0,2.5,5): # cannon
        for s in(1,-1): t.lathe([(0,0),(.2,.0),(.22,.12),(.17,.2),(.15,.9),(.2,.95),(.2,1.05),(.11,1.05),(.1,.8)],(x,.72,s*1.0),(0x3a3f46,0,.4,0,.9),'root',to((0,.08,s)),16); t.box((x,.55,s*1.1),(.2,.12,.32),.03,0x5e4230,'root',fur=0,rough=.7)
    for x in(-7,-4.2,-1.4,1.4,4.2,7): t.rod((x,.9,0),(x,1.6,0),.09,.07,DWOOD,'root'); t.ring((x,1.62,0),.12,.035,DSTEEL,'root',rot(P/2,0,0),14,6)
    t.box((-5.8,1.15,0),(1.0,.7,1.0),.08,0x46586e,'root',fur=.2,rough=.7); t.box((-5.8,1.95,0),(1.15,.08,1.15),.05,0x2e3a48,'root',fur=.2); [t.lathe([(.18,0),(.2,.03),(.14,.05)],(-4.82,1.25,z),BRASS,'root',to((1,0,0)),14) for z in(-.45,.45)]; [t.ball((-4.8,1.25,z),(.03,.13,.13),(0xffc060,0,.2,1.8),'root',None,8) for z in(-.45,.45)]
    for i in range(12): x=-6+i*1.08; t.feather((x,.95,1.85*(1-abs(x/8)**3.2)+.12),(0,-1,.15),(0,0,1),.62,.5,(0x46586e if i%2 else 0x9fd8e8,1,1),(0x46586e if i%2 else 0x9fd8e8,1,1),[('root',1)],seg=5,curl=0)
    t.meta=dict(kind='prop'); return t
def barrel():
    t=Toy(); t.bone('root',None,(0,0,0)); t.lathe([(0,-.55),(.42,-.55),(.52,-.25),(.55,.0),(.52,.25),(.45,.5),(.38,.5),(.36,.1),(0,.1)],(0,0,0),(0x9b6a3c,0,.62),'root',None,30); [t.ring((0,y,0),r,.03,DSTEEL,'root') for y,r in((-.35,.5),(.0,.555),(.34,.51))]; t.bone('bal','root',(0,3,0)); t.ell((0,3.1,0),(1.15,1.3,1.15),0x7a2434,'bal'); [t.paint((np.cos(a)*1.1,3.1,np.sin(a)*1.1),(.42,1.5,.42),0xf0dcb8) for a in np.linspace(0,2*P,7)[:-1]]; t.cone((0,1.95,0),(0,1.75,0),.24,.14,0x7a2434,'bal',k=.1); [t.rod((np.cos(a)*.45,.48,np.sin(a)*.45),(np.cos(a)*.7,2.3,np.sin(a)*.7),.016,.016,ROPE,'bal',5) for a in np.linspace(0,2*P,7)[:-1]]; t.meta=dict(kind='prop'); return t
def seed(): # the dandelion a beaten rider floats down under
    t=Toy(); t.bone('root',None,(0,0,0)); t.rod((0,0,0),(0,1.0,0),.02,.014,(0x9a8a5a,.5,1),'root',6); rg=np.random.default_rng(3); t.ball((0,1.02,0),.06,(0xa88a58,1,1),'root')
    for i in range(46): a=i*2.399; y=.02+.98*(i+.5)/46; r=np.sqrt(1-y*y); d=V(np.cos(a)*r,y,np.sin(a)*r); q=V(0,1.02,0)+d*.55; t.rod(V(0,1.02,0)+d*.05,q,.005,.004,(0xf6f2e4,.5,1),'root',4); [t.rod(q,q+(d*.4+V(*rg.normal(0,1,3))*.55)*.13,.005,.002,(0xffffff,.8,1,.12),'root',3) for _ in range(6)]
    t.meta=dict(kind='prop'); return t
def lantern():
    t=Toy(); t.bone('root',None,(0,0,0)); t.rod((0,-.1,0),(.04,2.2,0),.07,.05,DWOOD,'root',9); t.tube([(.03,2.05,0),(.2,2.28,0),(.48,2.26,0)],.035,DWOOD,'root',7,8); t.rod((.46,2.24,0),(.46,2.05,0),.012,.012,DSTEEL,'root',5); t.lathe([(.0,.36),(.05,.33),(.15,.25),(.15,.22)],(.46,1.72,0),DSTEEL,'root',None,12); t.lathe([(.12,0),(.15,.02),(.13,.05)],(.46,1.7,0),DSTEEL,'root',None,12); t.ball((.46,1.84,0),(.085,.1,.085),(0xffa040,0,.3,2.4),'root',None,8); [t.rod((.46+np.cos(a)*.13,1.72,np.sin(a)*.13),(.46+np.cos(a)*.13,1.95,np.sin(a)*.13),.01,.01,DSTEEL,'root',5) for a in np.linspace(0,2*P,7)[:-1]]
    for y in(.5,.56,.62): t.ring((.012,y,0),.075,.016,ROPE,'root',None,12,5)
    t.meta=dict(kind='prop'); return t
def banner():
    t=Toy(); t.bone('root',None,(0,0,0)); t.rod((0,-.1,0),(0,3.4,0),.06,.035,WOOD,'root',9); t.ball((0,3.44,0),.07,BRASS,'root',None,8); t.rod((-.05,3.1,0),(1.0,3.12,0),.025,.02,DWOOD,'root',7)
    for i in range(6): t.feather((.1+i*.155,3.1,0),(0,-1,0),(0,0,1),1.35-.12*abs(i-2.5),.21,((0xd8482a if i%2 else 0xe9dcc0),1,1),((0xf0b84a if i%2 else 0xd8482a),1,1),[('root',1)],seg=7,curl=.0,th=.02,tipk=.82)
    t.meta=dict(kind='prop'); return t
def nest():
    t=Toy(); t.bone('root',None,(0,0,0)); rg=np.random.default_rng(5)
    for i in range(260): a=rg.uniform(0,2*P); r=rg.uniform(.8,1.25); y=rg.uniform(.02,.34)*(1-abs(r-1.02)); q=V(np.cos(a)*r,y,np.sin(a)*r*.9); d=V(-np.sin(a),rg.normal(0,.22),np.cos(a))+V(*rg.normal(0,.25,3)); d/=np.linalg.norm(d); l=rg.uniform(.25,.6); t.rod(q-d*l/2,q+d*l/2,.022,.012,((0x7a5a38,0x9a7a4c,0x5e4630)[i%3],.2,.9),'root',4)
    t.ell((0,.06,0),(.92,.1,.8),0xcbb68c,'root'); [t.feather((rg.uniform(-.6,.6),.16,rg.uniform(-.5,.5)),(rg.normal(),.1,rg.normal()),(0,1,0),.4,.12,(0xe9e6dc,1,1),(0x9aa6b2,1,1),[('root',1)],seg=5,curl=-.2) for _ in range(7)]; t.meta=dict(kind='prop'); return t
def crates():
    t=Toy(); t.bone('root',None,(0,0,0))
    for (x,y,z,h,a) in((0,.35,0,.35,.1),(.78,.3,.1,.3,-.2),(.3,.95,.02,.26,.35)):
        R=rot(0,a,0); t.box((x,y,z),(h,h,h),.03,0x9b7044,'root',R=R,fur=0,rough=.8,k=.001)
        for s in(1,-1):
            for u in(-1,1): t.rod(V(x,y,z)+R@V(-h,s*h*.86,u*h*1.01),V(x,y,z)+R@V(h,s*h*.86,u*h*1.01),.035,.035,DWOOD,'root',5)
    t.ell((-.62,.24,.1),(.3,.26,.27),0xb89a68,'root'); t.ring((-.62,.47,.1),.09,.03,ROPE,'root',None,12,5); t.meta=dict(kind='prop'); return t
def rodp():
    t=Toy(); t.bone('root',None,(0,0,0)); t.lathe([(.35,0),(.3,.2),(.14,.4),(.08,.5)],(0,-.05,0),DSTEEL,'root',None,14); t.rod((0,.3,0),(0,4.2,0),.06,.03,BRASS,'root',9); [t.ring((0,y,0),.12+.04*i,.025,BRASS,'root',None,16,6) for i,y in enumerate((3.4,3.0,2.6))]; t.ball((0,4.25,0),.13,(0xbfeaff,0,.1,1.6),'root',None,9); t.meta=dict(kind='prop'); return t
def pie():
    t=Toy(); t.bone('root',None,(0,0,0)); t.lathe([(0,-.16),(.34,-.16),(.46,.04),(.48,.06),(.44,.05)],(0,0,0),(0xb9c2cc,0,.3,0,.9),'root',None,26); t.ell((0,.05,0),(.44,.17,.44),0xd9964a,'root',fur=.5); [t.ball((np.cos(a)*.43,.06,np.sin(a)*.43),(.075,.055,.075),(0xe8b060,.6,.9),'root',None,7) for a in np.linspace(0,2*P,19)[:-1]]; [t.feather((np.cos(a)*.05,.225,np.sin(a)*.05),(np.cos(a),-.12,np.sin(a)),(0,1,0),.2,.1,(0x9a4a22,1,1),(0x9a4a22,1,1),[('root',1)],seg=4,curl=.1) for a in(0,2.1,4.2)]; t.meta=dict(kind='prop'); return t
def pepper():
    t=Toy(); t.bone('root',None,(0,0,0)); t.path([(0,.3,0),(.02,.05,0),(.1,-.2,0),(.26,-.42,0)],[.19,.2,.13,.03],0xe03a1c,['root'],k=.05); t.lathe([(.0,.12),(.05,.1),(.17,.03),(.2,-.03)],(0,.4,0),(0x3f7a34,1,1),'root',None,14); t.tube([(0,.48,0),(-.03,.62,0),(-.12,.7,0)],.035,(0x3f7a34,1,1),'root',7,6); t.meta=dict(kind='prop'); return t
def hornp():
    t=Toy(); t.bone('root',None,(0,0,0)); q=[(-.5,.22,0),(-.38,-.12,0),(-.05,-.3,0),(.3,-.2,0),(.52,.12,0)]; R0=[.035,.06,.1,.16,.26]
    for i in range(20):
        u=i/20*4;u2=(i+1)/20*4
        def at(v): k=int(min(v,3)); f=v-k; return V(*q[k])*(1-f)+V(*q[k+1])*f, R0[k]*(1-f)+R0[k+1]*f
        a,ra=at(u); b,rb=at(u2); t.rod(a,b,ra,rb,(0xe9d8b0 if i%4 else 0xc9a24c,0,.42,0,0 if i%4 else .9),'root',14)
    t.ring((.53,.13,0),.26,.03,BRASS,'root',to((.55,.8,0)),22,7); t.ball((-.5,.24,0),.05,BRASS,'root',None,7); t.tube([(-.36,-.05,0),(-.05,.42,.0),(.36,.05,0)],.018,(0xd8482a,1,1),'root',6,12); t.meta=dict(kind='prop'); return t
def thrift(): # sea pinks, the flower of sea cliffs
    t=Toy(); t.bone('root',None,(0,0,0)); rg=np.random.default_rng(8)
    for i in range(9): a=i*2.399; r=.05+.035*i; q=V(np.cos(a)*r,0,np.sin(a)*r); h=rg.uniform(.26,.46); e=q*1.5+V(0,h,0); t.rod(q,e,.008,.006,(0x6f8a3c,.5,1),'root',4); t.ball(e+V(0,.02,0),(.062,.05,.062),((0xf07fae,0xe8629a,0xf6a6c6)[i%3],.9,1),'root',None,4)
    for i in range(16): a=i*2.399; t.feather((np.cos(a)*.05,0,np.sin(a)*.05),(np.cos(a),.75,np.sin(a)),(0,1,0),.24,.035,(0x5f7d34,1,1),(0x8aa84a,1,1),[('root',1)],seg=3,curl=.4)
    t.meta=dict(kind='prop'); return t
OBJ=dict(thrift=thrift,lantern=lantern,banner=banner,nest=nest,crates=crates,rod=rodp,pie=pie,pepper=pepper,horn=hornp,bee=bee,moth=moth,drake=drake,howdah=howdah,kettle=kettle,barge=barge,barrel=barrel,seed=seed)
if __name__=='__main__':
    out=sys.argv[1]; os.makedirs(out,exist_ok=True); want=sys.argv[2:]; tot=0
    HI={'corin','maud','fennel','inkwell','pippa','hail','bee','stoat'}
    for n,o in [*BIRDS.items(),*RIDERS.items(),*OBJ.items()]:
        if want and n not in want: continue
        t=bird(o) if n in BIRDS else rider(o) if n in RIDERS else o()
        big=dict(drake=.075,barge=.05,barrel=.05,kettle=.05,howdah=.04,seed=.05,lantern=.04,banner=.04,nest=.05,crates=.03,rod=.05,pie=.022,pepper=.02,horn=.04,bee=.006,moth=.018).get(n)
        h=big or (.021 if n in BIRDS else .0175); a=t.save(n,h,out,t.meta); msg=f'{n}: {a}'
        if n in HI and not big: b=t.save(n+'_h',h*.55,out,t.meta); msg+=f' close-up {b}'
        print(msg,round(os.path.getsize(f'{out}/{n}.bin')/1e6,2),'MB',flush=True)
