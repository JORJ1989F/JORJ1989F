# Millrace. Produced by Jack Orville Rose Jr. Five machines, each with four places for a part and three parts for every place.
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from arch import *
O={}; META=[]; OR=(.72,.17,.05); PET=(.05,.24,.27); IV=(.86,.80,.66); OX=(.36,.05,.04); BLK=(.045,.045,.05); TAN=(1.3,.78,.42); AL=(.95,.96,.98)
def new(n): k=O[n]=Kit(n); return k
def wheel(k,r,w,kind='block',rim='wire',tint=IV,hub=.07): # axle along x, centred on the origin
    X=(1,0,0); t=w*.5; tr=min(w*.62,r*.34); prof=[(r-tr,-t*.72),(r-tr*.45,-t),(r-tr*.08,-t*.80),(r,-t*.35),(r,t*.35),(r-tr*.08,t*.80),(r-tr*.45,t),(r-tr,t*.72)]; k.lathe(prof,'rubber',(3.2,3.1,3.0),44,(0,0,0),X)
    n={'slick':0,'block':26,'knob':17}[kind]
    for i in range(n):
        a=2*np.pi*i/n; 
        for s in((-1,1) if kind=='block' else (-1,0,1)):
            aa=a+(.5*2*np.pi/n if s else 0); d=A(0,math.cos(aa),math.sin(aa)); h=.018 if kind=='block' else .04; q=d*(r+h*.35)+A(s*w*.29,0,0)
            with k.at(*q,0,aa): k.box((0,0,0),(w*(.30 if kind=='block' else .24),h*1.6,2*np.pi*r/n*(.62 if kind=='block' else .48)),'rubber',(2.6,2.5,2.4),b=.005)
    R=r-tr; k.lathe([(R-.03,-t*.62),(R+.005,-t*.74),(R+.012,-t*.68),(R-.012,-t*.5),(R-.016,0),(R-.012,t*.5),(R+.012,t*.68),(R+.005,t*.74),(R-.03,t*.62)],'paint',tint,40,(0,0,0),X); k.cyl((-t*1.05,0,0),(t*1.05,0,0),hub,'steel',seg=18); k.cyl((-t*1.2,0,0),(t*1.2,0,0),hub*.5,'brass',seg=12)
    if rim=='wire': [k.cyl(A(s*t*.8,math.cos(a)*hub*.9,math.sin(a)*hub*.9),A(0,math.cos(a+.35*q)*(R-.012),math.sin(a+.35*q)*(R-.012)),.0045,'steel',seg=5,caps='') for a in np.arange(14)*2*np.pi/14 for s,q in((-1,1),(1,-1))]
    elif rim=='disc': k.lathe([(hub,-t*.7),(R*.6,-t*.45),(R-.02,-t*.55)],'paint',tint,36,(0,0,0),X); k.lathe([(R-.02,t*.55),(R*.6,t*.45),(hub,t*.7)],'paint',tint,36,(0,0,0),X); [k.bolt((s*t*.62,math.cos(a)*R*.42,math.sin(a)*R*.42),(s,0,0),.014) for a in np.arange(6)*np.pi/3 for s in(-1,1)]
    else: [k.box((0,0,0),(.001,.001,.001)) if False else k.tube([(0,math.cos(a)*hub*.8,math.sin(a)*hub*.8),(0,math.cos(a)*R*.55,math.sin(a)*R*.55),(0,math.cos(a)*(R-.01),math.sin(a)*(R-.01))],[.026,.017,.024],'paint',tint,seg=8) for a in np.arange(6)*np.pi/3]
def seat(k,y,z,w=.46,tint=(.95,.42,.22)): k.box((0,y+.05,z+.05),(w,.11,.44),'canvas',tint,b=.04); 
def seatback(k,y,z,w=.46,tint=(.95,.42,.22)):
    with k.at(0,y+.30,z-.20,0,-.22): k.box((0,0,0),(w,.50,.10),'canvas',tint,b=.045); [k.box((0,q,.052),(w*.92,.008,.012),'canvas',(.4,.2,.1),b=0) for q in(-.12,.04)]
def swheel(k,p,tilt,r=.17): # steering wheel facing the driver
    p=A(*p); n=A(0,math.sin(tilt),-math.cos(tilt)); B=basis(n); k.tube([p+(B[:,0]*math.cos(t)+B[:,2]*math.sin(t))*r for t in np.linspace(0,2*np.pi,29)],.014,'rubber',(2.2,1.2,.8),closed=True); [k.cyl(p,p+(B[:,0]*math.cos(a)+B[:,2]*math.sin(a))*r,.009,'steel',seg=6,caps='') for a in(np.pi/2,np.pi/2+2.09,np.pi/2+4.19)]; k.cyl(p-n*.012,p+n*.012,.035,'brass',seg=14); k.cyl(p,p-n*.62,.016,'steel')
def plate(k,p,yaw,num,s=.30,tint=IV,pitch=0): # round number plate; bars make the figure
    with k.at(*p,yaw,pitch):
        k.cyl((0,0,-.006),(0,0,.006),s/2,'paint',tint,seg=32); k.lathe([(s/2-.012,-.008),(s/2,.0),(s/2-.012,.008)],'paint',BLK,32,(0,0,0),(0,0,1)); h=s*.26; w=s*.17; g=s*.075
        SEG=dict(a=((0,h),(w*2,g)),g=((0,0),(w*2,g)),d=((0,-h),(w*2,g)),f=((-w+g/2,h/2),(g,h)),b=((w-g/2,h/2),(g,h)),e=((-w+g/2,-h/2),(g,h)),c=((w-g/2,-h/2),(g,h))); D={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcfgd'}
        [k.box((c[0],c[1],z),(q[0],q[1],.004),'paint',BLK,b=0) for z in(.008,-.008) for sg in D[num] for c,q in(SEG[sg],)]
def cylfins(k,p,d,r,h,n=9,tint=AL,head=True):
    p,d=A(*p),A(*d); d=d/np.linalg.norm(d); k.cyl(p,p+d*h,r*.68,'iron',IRON,seg=20); [k.cyl(p+d*(h*(.12+.8*i/n)),p+d*(h*(.12+.8*i/n)+h*.035),r,'steel',tint,seg=24) for i in range(n)]
    if head: k.lathe([(r*.98,h*.93),(r*1.0,h*.99),(r*.6,h*1.08),(.02,h*1.1)],'steel',tint,24,p,d); k.cyl(p+d*h*1.08,p+d*h*1.22,.014,'brass',seg=8); k.cyl(p+d*h*1.12,p+d*h*1.20,.022,'paint',IV,seg=10)
def rodx(k,pts,r=.022,mat='paint',tint=IV): k.tube(pts,r,mat,tint,seg=9,caps=True)
# ============ 0 the Mudlark, a petrol kart ============
b=new('v0_base'); W=.52
for s in(-1,1): rodx(b,[(s*.36,.26,1.02),(s*.40,.25,.5),(s*.42,.25,-.4),(s*.40,.30,-.98)],.026); rodx(b,[(s*.41,.26,.30),(s*.44,.46,.05),(s*.43,.50,-.42),(s*.40,.32,-.82)],.018)
for z in(1.0,.45,-.1,-.62,-.96): rodx(b,[(-.40,.26,z),(.40,.26,z)],.020)
b.box((0,.245,.22),(.72,.018,1.42),'chequer',(1.25,1.25,1.25),b=.004); seat(b,.27,-.18); seatback(b,.30,-.16); swheel(b,(0,.76,.30),.95); rodx(b,[(-.62,.27,.80),(.62,.27,.80)],.024,'steel',(1,1,1)); rodx(b,[(-.60,.30,-.72),(.60,.30,-.72)],.022,'steel',(1,1,1)); [b.box((s*.16,.31,.66),(.09,.012,.14),'steel',b=.004) for s in(-1,1)]; b.cyl((-.32,.40,-.40),(-.32,.40,-.10),.075,'brass',(1,1,1)); b.cyl((-.32,.475,-.25),(-.32,.50,-.25),.025,'steel'); [rodx(b,[(s*.36,.27,.95),(s*.55,.27,.80)],.014,'steel',(1,1,1)) for s in(-1,1)]
k=new('v0_s3o0') # oak tub
for s in(-1,1): k.extrude([(-.86,.24),(.92,.24),(.98,.40),(.40,.54),(-.30,.62),(-.90,.52)] if True else [],(s*.45-(.0 if s<0 else -.0),0,0),(0,0,1),(0,1,0),.03 if s>0 else .03,'oak',(1.15,.72,.42)); [k.bolt((s*.45+(.0 if s<0 else -.0)+(s*.004 if s>0 else -.034),.30,z),(s,0,0),.012,'brass') for z in(-.7,-.2,.3,.8)]
k.box((0,.40,1.0),(.92,.30,.05),'oak',(1.15,.72,.42),b=.02); k.box((0,.47,-.90),(.90,.30,.04),'oak',(1.15,.72,.42),b=.015); [k.box((0,y,1.03),(.95,.035,.02),'brass',b=.006) for y in(.32,.49)]; plate(k,(0,.42,1.062),0,7,.24)
k=new('v0_s3o1'); rodx(k,[(-.36,.27,1.02),(-.30,.50,1.10),(.30,.50,1.10),(.36,.27,1.02)],.022,'paint',OR); plate(k,(0,.44,1.13),0,7,.28); rodx(k,[(-.40,.30,-.95),(-.34,.92,-.70),(.34,.92,-.70),(.40,.30,-.95)],.024,'paint',OR)
k=new('v0_s3o2') # tin nose
G=np.array([[(.44*math.cos(a)*(1-.62*u**1.8),.24+(.40*(1-.55*u**1.5))*max(0,math.sin(a))**.8,.42+.88*u) for a in np.linspace(0,np.pi,15)] for u in np.linspace(0,1,9)]); N=np.cross(np.gradient(G,axis=1),np.gradient(G,axis=0)); uv=G[...,[0,2]]; k.grid(G,N,uv,'paint',OR,flip=True); k.grid(G*A(.985,.985,1),-N,uv,'paint',(.3,.3,.3)); e=G[-1]; k.tube(e,.014,'steel'); k.lathe([(.001,.10),(.08,.07),(.13,0),(.14,-.05)],'paint',OR,20,(0,.32,1.29),(0,0,1)); plate(k,(0,.60,.80),0,7,.24,pitch=-1.05)
for s in(-1,1): G=np.array([[(s*(.45+.10*math.sin(math.pi*v)*math.sin(math.pi*u)),.26+.30*v,.40-1.28*u) for v in np.linspace(0,1,5)] for u in np.linspace(0,1,7)]); N=np.cross(np.gradient(G,axis=0),np.gradient(G,axis=1))*(1 if s<0 else 1); N=N*np.sign(N[...,:1]*s+1e-9); k.grid(G,N,G[...,[2,1]],'paint',OR,flip=(np.cross(G[1,0]-G[0,0],G[0,1]-G[0,0])[0]*s)<0); k.grid(G-A(s*.012,0,0),-N,G[...,[2,1]],'paint',(.3,.3,.3),flip=(np.cross(G[1,0]-G[0,0],G[0,1]-G[0,0])[0]*s)>0)
for o,(cyls,r,h) in enumerate(((1,.115,.30),(2,.095,.24),(1,.085,.17))):
    k=new('v0_s0o%d'%o); y=.36; z=-.60; k.box((.10,y+.05,z),(.30 if cyls==1 else .40,.22,.30),'steel',(.9,.92,.95),b=.05); k.cyl((-.10 if cyls==1 else -.14,y+.05,z),(-.17 if cyls==1 else -.2,y+.05,z),.13,'paint',PET,seg=28)
    for i in range(cyls): x=.10+(i-.5*(cyls-1))*.21; cylfins(k,(x,y+.15,z),(0,1,-.12),r,h,10 if o<2 else 7)
    if o==0: k.pipe([(.10,y+.30,z-.12),(.10,y+.28,z-.34),(.34,y+.20,z-.40),(.34,y+.16,z-.75)],.030,'brass',COPPER,flanges=False); k.cyl((.34,y+.16,z-.42),(.34,y+.16,z-.80),.055,'steel')
    elif o==1: [k.pipe([(x,y+.27,z-.1),(x,y+.25,z-.32),(x+.02,y+.12,z-.42),(x+.02,y+.10,z-.85)],.026,'brass',COPPER,flanges=False) for x in(-.0,.21)]; [k.lathe([(.03,0),(.05,.04),(.05,.16),(.035,.2)],'steel',(1,1,1),14,(x,y+.32,z+.12),(0,.6,1)) for x in(-.0,.21)]
    else: k.tube([(.10,y+.24,z-.08),(.22,y+.26,z-.26),(.36,y+.30,z-.36),(.40,y+.34,z-.20),(.41,y+.36,z+.10),(.42,y+.40,z+.35)],[.028,.034,.060,.078,.060,.022],'brass',COPPER,seg=16); k.cyl((.42,y+.40,z+.33),(.43,y+.42,z+.50),.024,'steel'); k.lathe([(.05,0),(.09,.05),(.09,.07)],'steel',(1,1,1),18,(-.06,y+.24,z+.10),(-.5,.5,.6))
for o,(ra,rb) in enumerate(((.10,.075),(.145,.06),(.20,.05))):
    k=new('v0_s2o%d'%o); X=-.30; k.gear((X,.30,-.72),(1,0,0),ra,int(ra*150),.014,'steel',spokes=4 if ra>.12 else 0); k.gear((X,.41,-.60) if False else (X,.41,-.38),(1,0,0),rb,int(rb*150),.014,'steel',spokes=0); belt(k,(X,.30,-.72),(X,.41,-.38),ra,rb,(1,0,0),.016); k.box((X-.02,.36,-.55),(.01,.02,.3),'steel') if False else None; k.lathe([(ra+.04,-.004),(ra+.045,.004)],'brass',(1,1,1),30,(X-.03,.30,-.72),(1,0,0))
WH=[]
for o,(r,w,kd,rm,t) in enumerate(((.27,.15,'slick','disc',IV),(.29,.17,'block','wire',IV),(.31,.21,'knob','spoke',OR))): wheel(new('v0_w%d'%o),r,w,kd,rm,t); WH.append(r)
META.append(dict(wheels=[[-.62,.80],[.62,.80],[-.60,-.72],[.60,-.72]],wslot=1,r=WH,seat=[0,.30,-.13],steer=[0,1],cam=[0,1.0,0],len=2.2))
# ============ 1 the Copperhead, an electric racer ============
def shell(k,prof,mat,tint,a0,a1,n=17,dz=1): # half round body along z: rows (z,halfwidth,top,bottom)
    a=np.linspace(a0,a1,n); G=np.array([[(w*math.cos(t),(top+bot)/2+(top-bot)/2*math.sin(t),z) for t in a] for z,w,top,bot in prof]); N=np.cross(np.gradient(G,axis=0),np.gradient(G,axis=1)); c=np.array([[(0,(t_+b_)/2,z)]*n for z,w,t_,b_ in prof]); sg=np.sign(((G-c)*N).sum(-1).mean()); N=N*sg; N/=np.maximum(np.linalg.norm(N,axis=-1,keepdims=True),1e-9); f=np.cross(G[1,1]-G[0,1],G[0,2]-G[0,1])@N[0,1]; l=np.stack([np.tile(a*.45,(len(prof),1)),G[...,2]],-1); k.grid(G,N,l,mat,tint,flip=f<0); k.grid(G-N*.012,-N,l,'paint',(.12,.12,.13),flip=f>=0); return G
b=new('v1_base')
for s in(-1,1): rodx(b,[(s*.30,.24,1.45),(s*.34,.22,.6),(s*.34,.22,-.7),(s*.28,.26,-1.25)],.026,'steel',(1,1,1))
for z in(1.4,.7,0,-.7,-1.2): rodx(b,[(-.33,.23,z),(.33,.23,z)],.02,'steel',(1,1,1))
b.box((0,.21,.1),(.66,.016,2.3),'steel',b=.004); seat(b,.24,-.36,.44,(.35,.18,.10)); seatback(b,.27,-.34,.44,(.35,.18,.10)); swheel(b,(0,.72,.13),.85,.15); [rodx(b,[(s*.30,.24,z),(s*.66,.29,z)],.020,'steel',(1,1,1)) for s in(-1,1) for z in(1.12,-.95)]; [rodx(b,[(s*.30,.34,z),(s*.62,.30,z)],.014,'steel',(1,1,1)) for s in(-1,1) for z in(1.12,-.95)]
def fairing(k,prof,tint,ck=(.42,-.62),tail=True): # full body with a cockpit left open
    P=np.array(prof); f=[p for p in prof if p[0]>=ck[0]]; m=[p for p in prof if ck[1]<=p[0]<=ck[0]]; r=[p for p in prof if p[0]<=ck[1]]; it=lambda z:tuple([z]+[float(np.interp(z,P[::-1,0],P[::-1,j])) for j in(1,2,3)]); f=f+[it(ck[0])]; r=[it(ck[1])]+r; m=[it(z) for z in np.linspace(ck[0],ck[1],7)]
    shell(k,f,'paint',tint,-.35,np.pi+.35,21); shell(k,r,'paint',tint,-.35,np.pi+.35,21); shell(k,m,'paint',tint,-.35,.62,7); shell(k,m,'paint',tint,np.pi-.62,np.pi+.35,7)
    for sgn in(1,-1): k.tube([(w*math.cos(.62)*sgn,(t+b_)/2+(t-b_)/2*math.sin(.62),z) for z,w,t,b_ in m],.016,'canvas',(.5,.26,.14))
k=new('v1_s3o0'); shell(k,[(1.52,.20,.52,.20),(1.50,.36,.62,.20),(.60,.42,.70,.20)],'paint',PET,-.3,np.pi+.3); k.box((0,.72,.50),(.74,.40,.02),'steel',(.5,.6,.66),b=.004); [k.box((s*.43,.40,-.35),(.02,.34,1.7),'paint',PET,b=.008) for s in(-1,1)]; plate(k,(.445,.42,-.30),np.pi/2,3,.26); plate(k,(-.445,.42,-.30),-np.pi/2,3,.26); [k.lathe([(.09,-.02),(.10,.03),(.085,.05)],'brass',(1,1,1),20,(s*.24,.60,1.50),(0,0,1)) or k.disc((s*.24,.60,1.54),(0,0,1),.082,'glow',(1,.9,.7),18) for s in(-1,1)]
k=new('v1_s3o1'); PR=[(1.86,.01,.35,.33),(1.80,.10,.42,.27),(1.60,.21,.50,.21),(1.2,.33,.60,.18),(.6,.41,.70,.17),(.0,.43,.76,.17),(-.6,.40,.80,.18),(-1.1,.30,.72,.21),(-1.7,.15,.56,.27),(-2.15,.02,.42,.36)]; fairing(k,PR,(.72,.18,.05)); k.extrude([(-.0,.0),(.50,.0),(.36,.34),(.18,.40),(.06,.30)],(-.012,.70,-.80),(0,0,-1),(0,1,0),.024,'paint',(.72,.18,.05),smooth=False); plate(k,(.40,.46,.55),np.pi/2-.12,3,.26); plate(k,(-.40,.46,.55),-np.pi/2+.12,3,.26); k.box((0,.80,.40),(.50,.14,.012),'steel',(.45,.55,.6),b=.004)
k=new('v1_s3o2'); PR=[(1.60,.05,.40,.28),(1.45,.20,.50,.22),(1.0,.30,.54,.20),(.5,.32,.56,.20)]; shell(k,PR,'paint',IV,-.3,np.pi+.3); plate(k,(0,.70,.62),0,3,.28,pitch=-.4); rodx(k,[(-.33,.26,-.62),(-.30,.96,-.52),(.30,.96,-.52),(.33,.26,-.62)],.022,'paint',PET); rodx(k,[(-.40,.42,.40),(-.42,.44,-.60)],.018,'paint',PET); rodx(k,[(.40,.42,.40),(.42,.44,-.60)],.018,'paint',PET)
for o,(n,wr,col) in enumerate(((26,.011,COPPER),(15,.019,COPPER),(8,.034,COPPER))): # motors: many thin turns to few thick ones
    k=new('v1_s0o%d'%o); y,z=.36,-.98; k.cyl((-.17,y,z),(.17,y,z),.10,'iron',IRON,seg=24); [k.cyl((s*.18,y,z),(s*.225,y,z),.16,'steel',AL,seg=28) for s in(-1,1)]; k.cyl((-.28,y,z),(.28,y,z),.03,'steel')
    m=n*16; t=np.linspace(0,2*np.pi*n,m); k.tube(np.stack([-.16+.32*t/t[-1],y+.128*np.cos(t),z+.128*np.sin(t)],1),wr,'brass',col,seg=6); k.lathe([(.05,.25),(.05,.31)],'brass',(1,1,1),16,(0,y,z),(1,0,0)); k.box((0,y+.20,z),(.16,.07,.12),'paint',BLK,b=.015); [cable(k,(q,y+.22,z+.05),(q*2.,.36,z+.42),.05,.011,'paint',c) for q,c in((-.05,(.5,.04,.03)),(.05,BLK))]
for o in range(3):
    k=new('v1_s1o%d'%o); 
    if o==0: [k.box((-.16+.32*i,.36,.90-.34*j),(.28,.24,.30),'paint',BLK,b=.015) or k.box((-.16+.32*i,.485,.90-.34*j),(.26,.012,.28),'paint',(.4,.38,.34),b=.003) or [k.cyl((-.16+.32*i+q,.49,.90-.34*j),(-.16+.32*i+q,.535,.90-.34*j),.018,'brass',c) for q,c in((-.08,(1,1,1)),(.08,COPPER))] for i in(0,1) for j in(0,1)]
    elif o==1: [k.cyl((-.24+.16*i,.24,.96-.16*j),(-.24+.16*i,.48,.96-.16*j),.07,'steel',(.75,.9,.8),seg=18) or k.cyl((-.24+.16*i,.48,.96-.16*j),(-.24+.16*i,.50,.96-.16*j),.022,'brass',seg=10) for i in range(4) for j in range(4)]; k.box((0,.30,.72),(.70,.03,.70),'paint',OCHRE,b=.006)
    else: k.box((0,.33,.74),(.62,.17,.62),'paint',IV,b=.03); [k.box((0,.33,.74+q),(.64,.10,.012),'paint',BLK,b=.002) for q in np.linspace(-.26,.26,9)]; [k.lathe([(.05,0),(.05,.03),(.02,.04)],'brass',(1,1,1),16,(s*.18,.415,.74)) for s in(-1,1)]; k.box((0,.425,.74),(.12,.01,.4),'brass',b=.002)
WH=[]
for o,(r,w,kd,rm,t) in enumerate(((.33,.09,'slick','wire',IV),(.32,.13,'block','disc',PET),(.31,.17,'slick','disc',(.72,.18,.05)))): wheel(new('v1_w%d'%o),r,w,kd,rm,t); WH.append(r)
META.append(dict(wheels=[[-.72,1.12],[.72,1.12],[-.72,-.95],[.72,-.95]],wslot=2,r=WH,seat=[0,.27,-.32],steer=[0,1],cam=[0,1.0,0],len=3.2))
# ============ 2 the Marsh Harrier, a sand yacht ============
b=new('v2_base'); shell(b,[(1.95,.03,.42,.34),(1.75,.14,.50,.27),(1.2,.26,.58,.22),(.45,.33,.62,.20)],'oak',(1.1,.66,.38),-.4,np.pi+.4); shell(b,[(.45,.33,.62,.20),(-.2,.35,.60,.20),(-.95,.30,.58,.24)],'oak',(1.1,.66,.38),-1.2,.35,9); shell(b,[(.45,.33,.62,.20),(-.2,.35,.60,.20),(-.95,.30,.58,.24)],'oak',(1.1,.66,.38),np.pi-.35,np.pi+1.2,9); b.box((0,.26,-.2),(.56,.02,1.5),'oak',(.9,.55,.34),b=.004); b.box((0,.42,-.96),(.56,.36,.03),'oak',(1.1,.66,.38),b=.01)
b.extrude([(-1.45,-.02),(-.6,.035),(0,.05),(.6,.035),(1.45,-.02),(1.45,-.055),(.6,-.03),(0,-.02),(-.6,-.03),(-1.45,-.055)],(0,.36,-.86),(1,0,0),(0,1,0),.20,'oak',(1.0,.58,.32)); seat(b,.27,-.50,.42,(.30,.36,.40)); seatback(b,.30,-.48,.42,(.30,.36,.40)); swheel(b,(0,.70,.02),.9,.15); rodx(b,[(0,.34,1.62),(0,.30,1.86)],.03,'steel',(1,1,1)); [b.box((s*.05,.30,1.86),(.012,.3,.06),'steel',b=.003) for s in(-1,1)]; [rodx(b,[(s*1.42,.33,-.96),(s*1.52,.33,-.96)],.028,'steel',(1,1,1)) for s in(-1,1)]
for o,(H_,r,mat,t) in enumerate(((3.9,.040,'steel',(1,1,1)),(4.2,.055,'oak',(1.15,.75,.45)),(4.6,.050,'canvas',(1.5,1.2,.55)))):
    k=new('v2_s1o%d'%o); k.cyl((0,.5,.62),(0,.5+H_,.50),r,mat,t,r2=r*.6); k.cyl((0,.48,.62),(0,.62,.62),r*1.9,'brass'); [k.cyl((s*1.30,.38,-.86),(0,.5+H_*.86,.52),.006,'steel',seg=5) for s in(-1,1)]; k.cyl((0,.52,1.70),(0,.5+H_*.86,.52),.006,'steel',seg=5); k.lathe([(.001,.06),(.035,.03),(.035,0),(.02,-.03)],'brass',(1,1,1),12,(0,.5+H_,.50))
    if o==2: [k.lathe([(r*1.02,-.012),(r*1.12,0),(r*1.02,.012)],'oak',(.7,.5,.25),14,(0,.5+H_*q,.62-.12*q)) for q in np.linspace(.08,.94,11)]
def sail(k,P,cols,bat=5): # corners: tack, clew, peak (and throat); belly comes from the wind in the game
    n,m=11,17; G=np.zeros((n,m,3)); 
    for i in range(n):
        for j in range(m): u=i/(n-1); v=j/(m-1); L_=np.array(P[0])*(1-v)+np.array(P[3])*v; R_=np.array(P[1])*(1-v)+np.array(P[2])*v; q=L_*(1-u)+R_*u; q=q+np.array([-.16*math.sin(math.pi*v)*u,0]); G[i,j]=(0,q[1],q[0])
    G[...,0]=[[.20*math.sin(math.pi*min(1,u*1.15))**.8*(1-.55*v)*math.sin(math.pi*min(1,v*.9+.1)) for v in np.linspace(0,1,m)] for u in np.linspace(0,1,n)]; N=np.cross(np.gradient(G,axis=0),np.gradient(G,axis=1)); N/=np.maximum(np.linalg.norm(N,axis=-1,keepdims=True),1e-9); step=(m-1)//4; f=np.cross(G[1,1]-G[0,1],G[0,2]-G[0,1])@N[0,1]
    for q in range(4): a=slice(q*step,(q+1)*step+1); k.grid(G[:,a]+N[:,a]*.004,N[:,a],G[:,a][...,[2,1]],'canvas',cols[q%len(cols)],flip=f<0); k.grid(G[:,a]-N[:,a]*.004,-N[:,a],G[:,a][...,[2,1]],'canvas',cols[q%len(cols)],flip=f>=0)
    for q in range(1,bat): j=q*(m-1)//bat; k.tube(G[:,j]+A(.008,0,0),.012,'oak',(1.1,.8,.5),seg=6)
    k.tube(G[-1],.010,'canvas',(1,.9,.7),seg=6)
for o,(P,c) in enumerate((([(.0,1.05),(-1.55,.95),(-.35,4.35),(-.02,4.45)],[(1.5,1.35,1.05),(1.5,1.35,1.05),(1.05,.26,.10),(1.5,1.35,1.05)]),([(.0,1.05),(-1.95,1.0),(-1.75,3.35),(-.02,3.1)],[(1.0,.24,.10),(1.0,.24,.10)]),([(.0,1.0),(-2.15,.95),(-.60,2.95),(-.02,3.0)],[(.24,.42,.50),(1.5,1.35,1.05)]))):
    k=new('v2_s0o%d'%o); sail(k,P,c); k.cyl((0,P[0][1]-.04,.02),(0,P[1][1]-.04,P[1][0]-.06),.030,'oak',(1.1,.72,.42)); k.pivot=[0,0,.58]
    if o==1: k.cyl((0,P[3][1]+.03,0),(0,P[2][1]+.05,P[2][0]-.05),.026,'oak',(1.1,.72,.42))
for o in range(3):
    k=new('v2_s3o%d'%o)
    if o==0: [k.lathe([(.001,-.24),(.11,-.20),(.13,0),(.11,.20),(.001,.24)],'canvas',(1.1,.85,.5),14,(x,.70 if x else .70,-.86),(1,0,0)) for x in(-.62,.62)]; [k.tube([(x+q,.70+.13*math.cos(t),-.86+.13*math.sin(t)) for t in np.linspace(0,2*np.pi,13)],.012,'canvas',(.6,.4,.2),closed=True) for x in(-.62,.62) for q in(-.1,.1)]; [k.box((x,.50,-.86),(.40,.16,.24),'oak',(1,.6,.35),b=.01) for x in(-.62,.62)]
    elif o==1: k.cyl((-1.0,.50,-.76),(1.0,.50,-.76),.055,'iron',IRON,seg=20); [k.box((x,.45,-.80),(.06,.12,.16),'steel',b=.008) for x in(-.7,0,.7) if x]
    else: k.box((0,.46,-.70),(.34,.10,.12),'oak',(1,.6,.35),b=.01); plate(k,(0,.62,-.99),np.pi,5,.24)
plate(b,(.345,.42,.9),np.pi/2-.12,5,.24); plate(b,(-.345,.42,.9),-np.pi/2+.12,5,.24)
WH=[]
for o,(r,w,kd,rm,t) in enumerate(((.38,.24,'slick','disc',IV),(.42,.07,'slick','wire',(1,1,1)),(.38,.12,'block','disc',(.10,.22,.28)))): wheel(new('v2_w%d'%o),r,w,kd,rm,t); WH.append(r)
META.append(dict(wheels=[[0,1.86],[-1.50,-.96],[1.50,-.96]],wslot=2,r=WH,seat=[0,.30,-.46],steer=[0],cam=[0,1.3,0],len=3.8))
# ============ 3 the Old Kettle, a steam sledge ============
b=new('v3_base')
for s in(-1,1): rodx(b,[(s*.42,.44,1.25),(s*.46,.44,.4),(s*.46,.44,-1.25)],.032,'paint',OX); [rodx(b,[(s*.46,.44,z),(s*.62,.14,z+.03)],.024,'steel',(1,1,1)) for z in(1.0,.2,-.7)]
for z in(1.2,.5,-.2,-.9,-1.2): rodx(b,[(-.46,.44,z),(.46,.44,z)],.024,'paint',OX)
b.box((0,.45,-.55),(.90,.03,1.40),'plank',(1,.75,.5),b=.006); seat(b,.47,-.70,.46,(.5,.12,.08)); seatback(b,.50,-.68,.46,(.5,.12,.08)); swheel(b,(0,.98,-.22),.85,.17); b.box((0,.62,-1.05),(.80,.32,.30),'paint',OX,b=.02); [b.lathe([(.001,-.05),(.05,-.03),(.06,.02),(.03,.05)],'slate',(.5,.5,.5),6,(x,.80,-1.05+z),smooth=False) for x,z in((-.25,0),(-.1,.06),(.05,-.04),(.2,.03),(.3,-.05),(-.02,.0))]
for o,(r,ln,t) in enumerate(((.25,.75,(.10,.12,.14)),(.32,.95,OX),(.21,.85,(1.0,.52,.30)))):
    k=new('v3_s0o%d'%o); y=.50+r; z0,z1=.98-.0,.98-ln; m='paint' if o<2 else 'brass'; k.cyl((0,y,z1),(0,y,z0),r,m,t,seg=36); k.lathe([(r+.012,-.05),(r+.016,0),(r*.9,.05),(r*.5,.075),(.001,.08)],'iron',(.45,.45,.48),36,(0,y,z0),(0,0,1)); [k.lathe([(r+.004,-.014),(r+.007,0),(r+.004,.014)],'brass',(1,1,1),36,(0,y,z),(0,0,1)) for z in np.linspace(z1+.06,z0-.10,4)]; [k.rivets(A(0,y,z0+.03)+q,A(0,y,z0+.03)+q,(0,0,1),1,.012) for q in k.ring((0,0,1),r*.86,18)]; k.lathe([(.07,0),(.066,.40+.1*o),(.10,.52+.1*o),(.115,.60+.1*o),(.09,.60+.1*o)],'iron',(.35,.35,.38),20,(0,y+r-.03,z0-.14)); k.lathe([(.09,0),(.10,.08),(.06,.16),(.02,.18)],'brass',(1,1,1),20,(0,y+r-.02,z1+.26)); k.cyl((0,y+r+.14,z1+.26),(0,y+r+.30,z1+.26),.012,'brass'); k.lathe([(.022,.30),(.035,.34),(.012,.40)],'brass',(1,1,1),10,(0,y+r,z1+.26)); gauge(k,(.0,y+r*.35,z1-.01),(0,0,-1),.07); k.cyl((0,y-r*.3,z0+.06),(0,y-r*.3,z0+.075),r*.42,'glow',(1,.17,.022),seg=20)
    if o==1: k.cyl((-r-.05,y-.05,z1+.1),(-r-.05,y-.05,z0-.15),.05,'brass',COPPER)
    if o==2: P=[( (r+.03)*math.cos(t),y+(r+.03)*math.sin(t),z1+.12+(ln-.3)*t/(2*np.pi*7)) for t in np.linspace(0,2*np.pi*7,150)]; k.tube(P,.016,'brass',(1,.62,.4),seg=6)
for s in(-1,1): b.cyl((s*.50,.52,.35),(s*.50,.52,-.05),.075,'brass',seg=20); b.cyl((s*.50,.52,-.05),(s*.50,.50,-.75),.014,'steel')
RUN=[(-1.35,.09),(-1.1,.04),(0,.03),(.9,.035),(1.25,.10),(1.48,.26),(1.52,.42)]
for o,(w,m,t) in enumerate(((.17,'oak',(1.1,.7,.4)),(.045,'steel',(1,1,1)),(.09,'iron',IRON))):
    k=new('v3_s1o%d'%o)
    for s in(-1,1):
        P=np.array(RUN); up=np.array([(z,y+.045) for z,y in RUN[::-1]]); k.extrude([(z,y) for z,y in RUN]+[tuple(q) for q in up],(s*.62-(w/2 if s>0 else -w/2),0,0) if False else (s*.62+w/2,0,0),(0,0,1),(0,1,0),w if False else -w if False else w,m,t) if False else k.grid(np.array([[(s*.62+x,y+dy,z) for x in(-w/2,w/2)] for z,y in RUN for dy in(0,)]),np.array([[(0,-1,.0)]*2]*len(RUN)),np.array([[(x,z) for x in(0,w)] for z,y in RUN]),m,t,flip=True)
        k.grid(np.array([[(s*.62+x,y+.05,z) for x in(-w/2,w/2)] for z,y in RUN]),np.array([[(0,1,0)]*2]*len(RUN)),np.array([[(x,z) for x in(0,w)] for z,y in RUN]),m,t); [k.grid(np.array([[(s*.62+e*w/2,y+q,z) for q in(0,.05)] for z,y in RUN]),np.array([[(e,0,0)]*2]*len(RUN)),np.array([[(q,z) for q in(0,.05)] for z,y in RUN]),m,t,flip=e<0) for e in(-1,1)]
        if o==0: [k.box((s*.62,.085,z),(w*1.02,.012,.05),'brass',b=.003) for z in(-1.0,-.3,.4,1.0)]
        if o==2: [k.extrude([(-.03,0),(.03,0),(0,-.05)],(s*.62-.02,.035,z),(0,0,1),(0,1,0),.04,'steel') if False else k.lathe([(.02,.0),(.001,-.05)],'steel',(1,1,1),6,(s*.62,.034,z)) for z in np.linspace(-1.1,.85,11)]
k=new('v3_s2o0'); k.pivot=[0,.40,-1.62]; [k.lathe([(.36,-.02),(.38,0),(.36,.02)],'iron',IRON,28,(x,.40,-1.62),(1,0,0)) for x in(-.30,.30)]; [k.box((0,.40+.37*math.cos(a),-1.62+.37*math.sin(a)),(.66,.02,.02),'steel') if False else (k.O.append(A(0,.40+.38*math.cos(a),-1.62+.38*math.sin(a))),k.R.append(rotm(0,a)),k.box((0,0,0),(.66,.09,.018),'oak',(1,.6,.35),b=.004),[k.lathe([(.016,0),(.001,.06)],'steel',(1,1,1),6,(x,.04,0)) for x in(-.25,-.08,.08,.25)],k.O.pop(),k.R.pop()) for a in np.arange(10)*np.pi/5]; [k.cyl((x,.40,-1.62),(x,.40+.36*math.cos(a),-1.62+.36*math.sin(a)),.012,'iron',IRON,seg=6,caps='') for x in(-.30,.30) for a in np.arange(5)*2*np.pi/5]; k.cyl((-.48,.40,-1.62),(.48,.40,-1.62),.03,'steel')
k=new('v3_s2o1'); [k.cyl((-.20,.24,z),(.20,.24,z),.17,'iron',IRON,seg=22) for z in(-1.15,-1.75)]; n=26; per=2*np.pi*.185+1.2; 
for i in range(n):
    q=per*i/n; 
    if q<.6: p=(-1.75+q,.425,0)
    elif q<.6+np.pi*.185: a=(q-.6)/.185; p=(-1.15+.185*math.sin(a),.24+.185*math.cos(a),a)
    elif q<1.2+np.pi*.185: p=(-1.15-(q-.6-np.pi*.185),.055,np.pi)
    else: a=(q-1.2-np.pi*.185)/.185; p=(-1.75-.185*math.sin(a),.24-.185*math.cos(a),np.pi+a)
    with k.at(0,p[1],p[0],0,p[2]): k.box((0,.012,0),(.46,.026,per/n*.82),'steel',(.8,.8,.82),b=.004); k.box((0,.04,0),(.44,.04,.014),'steel',(.8,.8,.82),b=.003)
rodx(k,[(-.24,.24,-1.15),(-.30,.44,-1.2)],.02,'steel',(1,1,1)); rodx(k,[(.24,.24,-1.15),(.30,.44,-1.2)],.02,'steel',(1,1,1))
def prop(k,c,R,n,tint=(1.1,.62,.34),w=.10,ax=1):
    k.cyl(A(*c)-A(0,0,.05),A(*c)+A(0,0,.05),.06,'brass',seg=18)
    for i in range(n):
        a=2*np.pi*i/n; G=np.zeros((9,5,3)); 
        for p in range(9):
            for q in range(5): u=p/8; r=.04+(R-.04)*u; ch=w*(.45+1.1*math.sin(math.pi*min(1,u*.86+.10))); tw=1.05-.85*u; v=(q/4-.5)*ch; G[p,q]=(r*math.cos(a)-v*math.cos(tw)*math.sin(a),r*math.sin(a)+v*math.cos(tw)*math.cos(a),v*math.sin(tw)*ax)
        N=np.cross(np.gradient(G,axis=0),np.gradient(G,axis=1)); N/=np.linalg.norm(N,axis=-1,keepdims=True); G=G+A(*c); uv=np.stack(np.meshgrid(np.linspace(0,R,9),np.linspace(0,w,5),indexing='ij'),-1)[...,::-1]; f=np.cross(G[1,0]-G[0,0],G[0,1]-G[0,0])@N[0,0]; k.grid(G+N*.008,N,uv,'oak',tint,flip=f<0); k.grid(G-N*.008,-N,uv,'oak',tint,flip=f>=0)
k=new('v3_s2o2'); k.pivot=[0,1.05,-1.55]; prop(k,(0,1.05,-1.55),.62,2,w=.15); 
kb=new('v3_s2o2b'); rodx(kb,[(-.36,.46,-1.15),(-.10,1.0,-1.44),(0,1.05,-1.46)],.024,'paint',OX); rodx(kb,[(.36,.46,-1.15),(.10,1.0,-1.44),(0,1.05,-1.46)],.024,'paint',OX); kb.cyl((0,1.05,-1.50),(0,1.05,-1.26),.05,'brass'); kb.tube([(.72*math.cos(t),1.05+.72*math.sin(t),-1.55) for t in np.linspace(0,2*np.pi,41)],.016,'steel',(1,1,1),closed=True); [kb.cyl((.72*math.cos(t),1.05+.72*math.sin(t),-1.55),(0,1.05,-1.42),.007,'steel',seg=5) for t in np.arange(6)*np.pi/3]
k=new('v3_s3o0'); plate(k,(0,.92,1.12),0,2,.26) if False else plate(k,(.50,.62,-.55),np.pi/2,2,.26); plate(k,(-.50,.62,-.55),-np.pi/2,2,.26)
k=new('v3_s3o1'); k.O.append(A(0,.98,.02)); k.R.append(rotm(0,-.45)); k.box((0,.12,0),(.78,.46,.012),'steel',(.42,.52,.58),b=.004); [k.box((s*.39,.12,0),(.03,.48,.03),'brass',b=.006) for s in(-1,1)]; k.box((0,.36,0),(.80,.03,.03),'brass',b=.006); k.O.pop(); k.R.pop(); plate(k,(.50,.62,-.55),np.pi/2,2,.26); plate(k,(-.50,.62,-.55),-np.pi/2,2,.26)
k=new('v3_s3o2'); [k.quad((0,.16,1.86) if s>0 else (-.80,.10,1.10),A(.80,-.06,-.76) if s>0 else A(.80,.06,.76),(0,.46,-.12),'paint',OX) for s in(-1,1)]; [k.quad((.80,.10,1.09) if s>0 else (0,.16,1.85),A(-.80,.06,.76) if s>0 else A(-.80,-.06,-.76),(0,.46,-.12),'steel') for s in(-1,1)]; k.rod((0,.14,1.88),(0,.66,1.74),.03,'steel'); [rodx(k,[(s*.42,.44,1.2),(s*.40,.40,1.50)],.022,'steel',(1,1,1)) for s in(-1,1)]; plate(k,(.50,.62,-.55),np.pi/2,2,.26); plate(k,(-.50,.62,-.55),-np.pi/2,2,.26)
META.append(dict(wheels=[],wslot=-1,r=[0,0,0],seat=[0,.50,-.66],steer=[],cam=[0,1.3,0],len=3.4))
# ============ 4 the Heron, an aeroplane ============
b=new('v4_base')
for s in(-1,1): rodx(b,[(s*.30,.62,1.25),(s*.32,.62,.2),(s*.22,.78,-1.6),(s*.05,.96,-2.75)],.022,'steel',(1,1,1)); rodx(b,[(s*.30,.62,.75),(s*.62,.30,.80)],.022,'steel',(1,1,1)); rodx(b,[(s*.30,.62,.15),(s*.62,.30,.80)],.018,'steel',(1,1,1))
rodx(b,[(-.70,.30,.80),(.70,.30,.80)],.02,'steel',(1,1,1)); b.box((0,.64,-.1),(.56,.016,1.3),'oak',(1,.6,.36),b=.004); seat(b,.66,-.36,.42,(.55,.28,.15)); seatback(b,.68,-.34,.42,(.55,.28,.15)); rodx(b,[(0,.66,.18),(0,1.02,.08)],.014,'steel',(1,1,1)); b.lathe([(.001,-.02),(.026,0),(.026,.05),(.001,.07)],'rubber',(2.5,1.2,.8),10,(0,1.02,.08)); rodx(b,[(0,.88,-2.55),(0,.62,-2.75)],.014,'steel',(1,1,1)); b.box((0,1.0,.42),(.50,.22,.03),'oak',(.8,.5,.3),b=.01); [gauge(b,(x,1.0,.40),(0,0,-1),.055) for x in(-.16,0,.16)]
def wing(k,y,z,span,ch,sweep=0,dih=.04,t=.10,cols=((1.5,1.3,.95),),tip=.75,cx=0): # ribbed fabric wing
    for s in(-1,1):
        n,m=15,13; pr=[(0,0),(.04,.40),(.15,.80),(.30,1.0),(.55,.80),(.80,.38),(1,.02),(.80,-.02),(.5,-.08),(.25,-.14),(.08,-.16),(.02,-.12),(0,0)]; G=np.zeros((n,m,3))
        for i in range(n): 
            u=i/(n-1); c=ch*(1-(1-tip)*u)*(1 if u<.93 else math.sqrt(max(.0,1-((u-.93)/.075)**2))*.5+.5); 
            for j in range(m): G[i,j]=(s*(cx+u*(span/2-cx)),y+dih*u*span/2+pr[j][1]*t*c+(.004 if i%2 else 0),z-sweep*u*span/2-pr[j][0]*c+(ch-c)*-.25)
        N=np.cross(np.gradient(G,axis=0),np.gradient(G,axis=1)); cc=G.mean(1,keepdims=True); N*=np.sign(((G-cc)*N).sum(-1).mean()); N/=np.maximum(np.linalg.norm(N,axis=-1,keepdims=True),1e-9); f=np.cross(G[2,3]-G[0,3],G[0,4]-G[0,3])@N[1,3]; uv=np.stack([G[...,0],G[...,2]],-1); c=len(cols); 
        for q in range(c): a=slice(q*(n-1)//c,(q+1)*(n-1)//c+1); k.grid(G[a],N[a],uv[a],'canvas',cols[q],flip=f<0)
WC=((1.5,1.3,.95),(1.5,1.3,.95),(.95,.22,.08))
k=new('v4_s0o0'); wing(k,1.62,.62,8.4,.92,0,.05,.12,WC,.62); [rodx(k,[(s*.30,.66,z),(s*1.5,1.68,z-.05)],.018,'steel',(1,1,1)) for s in(-1,1) for z in(.45,-.05)]; [rodx(k,[(s*.26,.66,z),(s*.16,1.62,z)],.016,'steel',(1,1,1)) for s in(-1,1) for z in(.40,.0)]
k=new('v4_s0o1'); wing(k,1.78,.66,5.8,.95,0,.03,.11,WC,.9); wing(k,.66,.50,5.4,.90,0,.03,.11,WC,.9,cx=.30); [rodx(k,[(s*x,.70+.03*x,z),(s*x,1.78+.03*x,z+.08)],.020,'oak',(1,.6,.35)) for s in(-1,1) for x in(1.2,2.35) for z in(.32,-.18)]; [k.cyl((s*x0,.72,z),(s*x1,1.80,z+.05),.005,'steel',seg=4) for s in(-1,1) for x0,x1 in((.32,1.2),(1.2,2.35),(1.2,.32),(2.35,1.2)) for z in(.32,-.18)]; [rodx(k,[(s*.26,.70,z),(s*.20,1.78,z+.05)],.016,'steel',(1,1,1)) for s in(-1,1) for z in(.36,-.1)]
k=new('v4_s0o2'); wing(k,1.02,.66,5.6,1.05,.28,.06,.09,((1.0,.24,.08),(1.0,.24,.08),(1.5,1.3,.95)),.5,cx=.28)
for o in range(3):
    k=new('v4_s1o%d'%o); y,z=.98 if o!=2 else .92,1.36
    if o==0:
        k.cyl((0,y,z-.26),(0,y,z+.10),.16,'steel',AL,seg=24); [cylfins(k,A(0,y,z-.04)+A(math.cos(a),math.sin(a),0)*.13,(math.cos(a),math.sin(a),0),.085,.24,8) for a in np.arange(5)*2*np.pi/5+np.pi/2]
    elif o==1: k.box((0,y-.10,z-.32),(.26,.22,.66),'steel',(.85,.87,.9),b=.05); [cylfins(k,(0,y,z-.10-.17*i),(0,1,0),.075,.22,8) for i in range(4)]; [k.pipe([(.05,y+.10,z-.10-.17*i),(.24,y+.06,z-.12-.17*i),(.24,y-.10,z-.24-.17*i)],.018,'brass',COPPER,flanges=False) for i in range(4)]; k.box((0,y+.02,z+.05),(.42,.36,.05),'brass',(.9,.8,.7),b=.01)
    else: k.box((0,y,z-.40),(.30,.24,.80),'steel',(.85,.87,.9),b=.05); [cylfins(k,A(s*.12,y+.06,z-.12-.20*i),(s*.75,.66,0),.082,.21,8) for i in range(3) for s in(-1,1)]; [k.tube([(s*.33,y+.05,z-.10),(s*.36,y-.02,z-.5),(s*.38,y-.06,z-1.1)],.026,'brass',COPPER,seg=10) for s in(-1,1)]; k.lathe([(.18,-.02),(.20,.06),(.10,.12)],'paint',OX,28,(0,y,z),(0,0,1))
    k.cyl((0,y,z),(0,y,z+.16),.03,'steel'); [rodx(k,[(s*.30,.62,1.1),(s*.12,y-.06,z-.3)],.020,'steel',(1,1,1)) for s in(-1,1)]
for o,(R_,n,w) in enumerate(((.88,2,.15),(.80,2,.11),(.74,3,.12))): k=new('v4_s2o%d'%o); k.pivot=[0,.98,1.55]; prop(k,(0,.98,1.55),R_,n,[(1.1,.62,.34),(1.2,.85,.5),(.85,.45,.25)][o],w); k.lathe([(.075,-.02),(.07,.05),(.03,.11),(.001,.12)],'brass',(1,1,1),20,(0,.98,1.60),(0,0,1))
PF=[(1.25,.30,1.10,.60),(.55,.33,1.14,.56),(.0,.34,1.06,.56),(-.62,.32,1.12,.60),(-1.4,.23,1.08,.72),(-2.2,.12,1.04,.84),(-2.75,.04,1.0,.90)]
for o,(m,t) in enumerate((('canvas',(1.5,1.3,.95)),('oak',(1.15,.72,.42)),('steel',(.92,.95,1.0)))):
    k=new('v4_s3o%d'%o); P_=np.array(PF); it=lambda z:tuple([z]+[float(np.interp(z,P_[::-1,0],P_[::-1,j])) for j in(1,2,3)]); full=dict(a0=0,a1=2*np.pi); shell(k,[p for p in PF if p[0]>.4]+[it(.36)],m,t,-np.pi/2,1.5*np.pi,29); shell(k,[it(-.62)]+[p for p in PF if p[0]<-.62],m,t,-np.pi/2,1.5*np.pi,29); shell(k,[it(z) for z in np.linspace(.36,-.62,6)],m,t,-np.pi/2,.45,13); shell(k,[it(z) for z in np.linspace(.36,-.62,6)],m,t,np.pi-.45,1.5*np.pi,13)
    [k.tube([(it(z)[1]*math.cos(.45)*s,(it(z)[2]+it(z)[3])/2+(it(z)[2]-it(z)[3])/2*math.sin(.45),z) for z in np.linspace(.36,-.62,7)],.02,'canvas',(.6,.3,.16)) for s in(-1,1)]; c2=t if m!='oak' else (1.5,1.3,.95); m2='canvas' if m!='steel' else 'steel'; wing(k,1.0,-2.10,2.3,.62,.10,.0,.06,(c2,),.7)
    for s in(-1,1): k.quad((s*.006,1.0,-2.15) if s>0 else (s*.006,1.0,-2.95),(0,0,-.80) if s>0 else (0,0,.80),(0,.001,0),m2,c2) if False else None
    k.extrude([(0,0),(.82,0),(.90,.40),(.78,.78),(.52,.86),(.30,.62)],(.012,.98,-2.05),(0,0,-1),(0,1,0),.024,m2,(1.0,.24,.08)) ; plate(k,(.325,.86,.72),np.pi/2,9,.26); plate(k,(-.325,.86,.72),-np.pi/2,9,.26)
    k.box((0,1.24,.36),(.42,.20,.012),'steel',(.45,.55,.6),b=.004)
wheel(new('v4_w0'),.30,.11,'slick','wire',IV); META.append(dict(wheels=[[-.70,.80],[.70,.80]],wslot=-1,r=[.30]*3,seat=[0,.69,-.32],steer=[],cam=[0,1.5,0],len=5.6))
for n,k in O.items(): k.info=None
bad={}
for n,k in O.items():
    k.finish(); a,b_,c=[k.P[k.I[:,i]] for i in range(3)]; f=np.cross(b_-a,c-a); d=(f*k.N[k.I].mean(1)).sum(1); q=(d<-1e-9).mean(); 
    if q>.02: bad[n]=round(float(q),2)
print('parts',len(O),'tris',sum(len(k.I) for k in O.values()),'flipped',bad); write('public/machines.bin',O,dict(machines=META)); print(os.path.getsize('public/machines.bin')//1024,'KB')
