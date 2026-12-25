# Aurora Hauler. Produced by Jack Orville Rose Jr. Rover, enemies and everything that stands on the road.
import sys; sys.path.insert(0,'tools'); from kit import *
K=Pack(); PC='#ff00ff'; DK='#3b4148'; MD='#7c868e'; WH='#e9ecec'; HZ='#d9a21b'; CO='#e8604f'; EM='#ff7a3a'; IC='#9fe6ff'; BK='#22262b'
sin,cos,pi=np.sin,np.cos,np.pi
def bolts(m,pts,z,r=.025,c=MD,ax=(90,0,0)):
    for x,y in pts: m.cyl(x,y,z,r,.03,STEEL,c,.006,ax,8)
def lamp(m,x,y,z,r=.09,col='#ffe2b0',rot=(0,0,-90),g=1.6): m.turn([(0,-r*.9),(r*.7,-r*.9),(r*1.12,-r*.1),(r*1.12,r*.25),(r*.95,r*.25),(r*.95,r*.1)],x,y,z,16,PAINT,DK,rot); m.turn([(0,r*.18),(r*.94,r*.12)][::-1],x,y,z,16,GLOW,col,rot,g)
# ---------------------------------------------------------------- wheels
def wheel(name,R0=.42,w=.36,lug=16,hub=PC):
    m=M(); a=(90,0,0); m.turn([(R0*.62,-w*.5),(R0*.86,-w*.5),(R0*.97,-w*.36),(R0*.97,w*.36),(R0*.86,w*.5),(R0*.62,w*.5)],0,0,0,40,RUBBER,'#4a4d50',a,crease=60)
    for i in range(lug):
        t=360*i/lug
        for s in(-1,1):
            with m.at(r=(0,0,t+(180/lug if s>0 else 0))): m.box(0,R0*.975,s*w*.23,R0*.17,.07,w*.44,RUBBER,'#3a3d40',.014,(0,s*24,0))
    for s in(-1,1):
        m.turn([(0,.02),(R0*.16,.02),(R0*.2,-.01),(R0*.52,-.05),(R0*.58,.03),(R0*.64,.03),(R0*.64,-.03)][::-1],0,0,s*(w*.46),32,PAINT,hub,(90*s,0,0)); m.cyl(0,0,s*(w*.46+.02),R0*.15,.07,STEEL,MD,.01,a,14)
        for i in range(6):
            t=2*pi*i/6; m.cyl(cos(t)*R0*.32,sin(t)*R0*.32,s*w*.46,.022,.05,STEEL,'#c8ccd0',.005,a,8); u=t+pi/6
            with m.at(z=s*(w*.44),r=(0,0,np.degrees(u))): m.box(R0*.42,0,0,R0*.22,.06,.05,PAINT,hub,.01)
    K.add(name,m,ground=False,aor=.35)
wheel('wheel'); wheel('wheel9',.40,.30,22,'#c9cdd2'); wheel('wheel4',.47,.42,12,'#8a6d3c')
def susp():
    m=M(); m.tube([(0,0,0),(-.1,.16,0),(-.34,.24,0)],.05,STEEL,MD,10); m.cyl(0,0,0,.08,.16,STEEL,DK,.01,(90,0,0),14); m.bar((-.02,.03,0),(-.05,.42,0),.035,STEEL,'#c8ccd0')
    m.tube([(-.035+.055*cos(t),.08+t*.0125,.055*sin(t)) for t in np.linspace(0,8*pi,64)],.013,PAINT,CO,5); K.add('susp',m,ground=False,aor=.3)
susp()
# ---------------------------------------------------------------- Rover Six
def rover6():
    m=M(); hz=.52
    m.cut([(-1.62,.56),(1.35,.56),(1.72,.74),(1.72,.86),(1.30,1.10),(.98,1.14),(.98,.98),(.36,.98),(.36,1.16),(-.62,1.16),(-.62,.92),(-1.62,.92)],0,hz*2,PAINT,PC,.035)
    m.box(-.1,.5,0,2.9,.16,.7,STEEL,DK,.03); 
    for s in(-1,1):
        m.box(-.12,.84,s*(hz+.05),.92,.36,.09,PAINT,PC,.03); m.box(-.12,.84,s*(hz+.10),.74,.22,.03,PANEL,WH,.012); bolts(m,[(-.52,.98),(.28,.98),(-.52,.70),(.28,.70)],s*(hz+.1))
        m.cut([(.45,.60),(1.32,.60),(1.55,.74),(1.25,.98),(.45,.90)],s*(hz+.03),.07,PAINT,WH,.02); m.box(.92,.76,s*(hz+.075),.55,.07,.02,PAINT,PC,.008)
        for x in(-1.15,0,1.15):   # mudguards
            m.turn([(.50,-.20),(.53,-.21),(.53,.21),(.50,.20)],x,.42,s*.74,12,PAINT,DK,(-90,0,24),arc=132)
        for i in range(4): m.box(-1.32+i*.12,.74,s*(hz+.012),.055,.22,.03,PAINT,HZ if i%2 else BK,.006,(0,0,-24))
        m.bar((-1.55,.62,s*.60),(1.2,.62,s*.60),.026,STEEL,MD); m.box(.62,1.02,s*(hz-.02),.5,.05,.05,STEEL,'#c8ccd0',.01)
        m.tube([(.4,1.02,s*.55),(.1,1.10,s*.60),(-.4,1.08,s*.60),(-.6,.95,s*.56)],.022,RUBBER,BK,8); m.tube([(.35,.92,s*.57),(.0,1.03,s*.62),(-.5,1.0,s*.61),(-.64,.86,s*.56)],.018,RUBBER,CO,8)
    # plough and front gun
    m.cut([(1.60,.36),(1.86,.30),(1.90,.36),(1.82,.70),(1.70,.80),(1.62,.74)],0,1.26,PLATE,'#d6dadd',.03); 
    for z in(-.45,0,.45): m.box(1.86,.5,z,.04,.38,.05,PAINT,HZ,.01,(0,0,10))
    m.cyl(1.42,1.0,0,.085,.55,STEEL,DK,.015,(0,0,-90),18); m.cyl(1.74,1.0,0,.06,.30,STEEL,'#aab2b8',.012,(0,0,-90),16); m.cyl(1.90,1.0,0,.082,.09,STEEL,DK,.015,(0,0,-90),16); m.turn([(.045,0),(.03,.02)],1.945,1.0,0,12,GLOW,EM,(0,0,-90),1.2)
    for a in range(4): m.box(1.52,1.0+.1*sin(a*pi/2),.1*cos(a*pi/2),.3,.03,.03,STEEL,MD,.006)
    # cockpit tub, seat, dash
    m.box(.67,.93,0,.6,.06,.78,PAINT,BK,.01); m.box(.44,1.12,0,.08,.34,.5,PAINT,'#5a3a2c',.03,(0,0,10)); m.box(1.0,1.10,0,.12,.14,.72,PAINT,BK,.02); 
    for i,c in enumerate((EM,'#7dffb0',IC,'#ffd36b')): m.box(.955,1.13,-.24+i*.16,.03,.05,.10,GLOW,c,.004,glow=1.1)
    m.turn([(.13,0),(.13,.015),(.115,.015),(.115,0)],.9,1.16,0,16,RUBBER,BK,(0,0,55))
    m.tube([(.36,1.16,.44),(.98,1.12,.44),(1.22,1.02,.3),(1.26,1.0,0),(1.22,1.02,-.3),(.98,1.12,-.44),(.36,1.16,-.44)],.03,STEEL,'#aab2b8',8)
    # turret ring
    m.cyl(-.12,1.19,0,.36,.09,STEEL,MD,.02,seg=32); m.cyl(-.12,1.24,0,.30,.06,PAINT,BK,.015,seg=28)
    for i in range(12): t=2*pi*i/12; m.cyl(-.12+.33*cos(t),1.24,.33*sin(t),.018,.03,STEEL,'#d0d4d8',.004,None,6)
    # reactor cradle
    m.cyl(-1.12,.98,0,.36,.14,STEEL,MD,.025,seg=32); m.cyl(-1.12,1.66,0,.34,.10,PAINT,PC,.03,seg=32); m.cyl(-1.12,1.74,0,.2,.08,STEEL,DK,.02,seg=24); m.turn([(.12,0),(.10,.03)],-1.12,1.78,0,16,GLOW,EM,None,1.2)
    for i in range(6): t=2*pi*i/6+.26; m.bar((-1.12+.33*cos(t),1.0,.33*sin(t)),(-1.12+.33*cos(t),1.64,.33*sin(t)),.022,STEEL,'#c8ccd0')
    for y in(1.18,1.48): m.turn([(.335,-.02),(.36,-.02),(.36,.02),(.335,.02)],-1.12,y,0,32,PAINT,PC)
    m.tube([(-1.4,1.04,.3),(-1.62,1.0,.36),(-1.66,.8,.34),(-1.5,.66,.4)],.04,RUBBER,BK,8); m.tube([(-1.4,1.04,-.3),(-1.62,1.0,-.36),(-1.66,.8,-.34),(-1.5,.66,-.4)],.04,RUBBER,BK,8)
    m.box(-1.66,.74,0,.10,.26,.84,PLATE,DK,.02); 
    for z in(-.32,.32): m.box(-1.715,.78,z,.03,.07,.13,GLOW,'#ff3a2a',.008,glow=1.6)
    # luggage: jerrycans, bedroll, toolbox, spare ladder, stack
    m.box(-.50,1.27,.33,.24,.22,.14,PAINT,'#a33b2a',.03); m.box(-.50,1.40,.33,.10,.04,.04,STEEL,DK,.01); m.box(-.50,1.27,-.33,.26,.22,.16,PAINT,'#5d6b3a',.03); m.cyl(-.72,1.02,0,.09,.8,RUBBER,'#c9b48a',.03,(90,0,0),14)
    for z in(-.25,.25): m.turn([(.092,-.015),(.10,-.015),(.10,.015),(.092,.015)],-.72,1.02,z,14,RUBBER,'#5a3a2c',(90,0,0))
    m.cyl(-.78,1.35,-.36,.05,.62,STEEL,DK,.01,seg=14); m.cyl(-.78,1.62,-.36,.07,.18,RUST,'#ffffff',.01,seg=14); m.bar((.34,1.12,-.42),(.30,2.2,-.46),.011,STEEL,BK,6); m.ball(.30,2.22,-.46,.03,GLOW,'#ff3a2a',10,1.6)
    lamp(m,1.36,1.17,.34,.085); lamp(m,1.36,1.17,-.34,.085); lamp(m,1.60,.90,.40,.06); lamp(m,1.60,.90,-.40,.06); m.box(1.3,1.1,.34,.05,.1,.05,STEEL,DK,.01); m.box(1.3,1.1,-.34,.05,.1,.05,STEEL,DK,.01)
    K.add('six',m,edge=.35,aor=.7)
rover6()
def turret():
    m=M(); m.cyl(0,.06,0,.24,.12,PAINT,PC,.03,seg=24); m.box(.13,.16,0,.16,.16,.34,PAINT,DK,.03)
    for z in(-.09,.09):
        m.cyl(.13,.44,z,.045,.52,STEEL,'#aab2b8',.01,seg=14); m.cyl(.13,.30,z,.062,.2,STEEL,DK,.012,seg=14); m.cyl(.13,.70,z,.06,.08,STEEL,DK,.012,seg=14); m.turn([(.035,0),(.02,.015)],.13,.742,z,10,GLOW,EM,None,1.2)
        for y in(.42,.48,.54): m.turn([(.046,-.008),(.058,-.008),(.058,.008),(.046,.008)],.13,y,z,14,STEEL,MD)
    m.box(-.02,.24,.2,.2,.14,.10,PAINT,'#5d6b3a',.02); m.tube([(-.02,.30,.2),(.05,.36,.16),(.12,.32,.1)],.025,RUBBER,'#c9a24a',8); m.tube([(-.22,.1,.12),(-.28,.24,0),(-.22,.1,-.12)],.016,STEEL,MD,8); K.add('turret',m,ground=False,aor=.3)
turret()
def canopy(name,x,y,rx,ry,rz):
    m=M(); a=np.linspace(8,90,10); m.at; 
    with m.at(x,y,0,k=(rx,ry,rz)): m.turn([(cos(np.radians(t)),sin(np.radians(t))) for t in a],seg=36,mat=GLASS,wear=0)
    K.add(name,m,ao=0)
canopy('canopy',.68,1.06,.42,.62,.44)
def core():
    m=M(); m.cyl(0,0,0,.21,.58,GLOW,'#ff8a3c',.03,seg=24,glow=2.0); 
    for y in(-.18,0,.18): m.turn([(.215,-.03),(.235,-.03),(.235,.03),(.215,.03)],0,y,0,24,STEEL,DK)
    K.add('core',m,ao=0); g=M(); g.cyl(0,0,0,.29,.62,GLASS,'#ffffff',.02,seg=28); K.add('coreglass',g,ao=0)
core()
def rover9():
    m=M(); m.cut([(-1.55,.52),(1.25,.52),(1.85,.62),(1.88,.72),(1.10,1.02),(.80,1.05),(.80,.92),(.2,.92),(.2,1.08),(-.5,1.22),(-1.55,1.28),(-1.70,1.02),(-1.70,.70)],0,.92,PAINT,PC,.04); m.box(-.1,.47,0,2.7,.14,.7,STEEL,DK,.03)
    for s in(-1,1):
        m.cut([(-1.5,.60),(.9,.58),(1.5,.68),(.85,.84),(-1.2,.98)],s*.49,.07,PAINT,'#1c2126',.02); m.cut([(-1.05,.70),(.95,.64),(1.3,.69),(.8,.76),(-1.0,.86)],s*.53,.03,PAINT,'#56d6c2',.01); m.box(-1.25,1.1,s*.5,.7,.24,.16,PANEL,'#2b3238',.04); m.cyl(-1.68,1.1,s*.5,.10,.12,STEEL,DK,.02,(0,0,90),16); m.turn([(.08,0),(.05,.02)],-1.75,1.1,s*.5,14,GLOW,'#56d6c2',(0,0,90),1.6); m.bar((-1.5,.6,s*.58),(1.1,.58,s*.58),.024,STEEL,MD)
        for x in(-1.12,0,1.12): m.turn([(.47,-.17),(.50,-.18),(.50,.18),(.47,.17)],x,.40,s*.72,12,PAINT,'#1c2126',(-90,0,24),arc=132)
    m.cut([(-1.62,1.42),(-1.05,1.46),(-1.02,1.52),(-1.70,1.50)],0,1.4,PAINT,PC,.02); m.bar((-1.4,1.2,.4),(-1.4,1.46,.45),.03,STEEL,DK); m.bar((-1.4,1.2,-.4),(-1.4,1.46,-.45),.03,STEEL,DK)
    m.cyl(1.5,.88,0,.07,.6,STEEL,DK,.015,(0,0,-90),16); m.cyl(1.84,.88,0,.055,.2,STEEL,MD,.012,(0,0,-90),14); m.box(.5,.88,0,.58,.05,.7,PAINT,BK,.01); m.box(.28,1.06,0,.08,.32,.46,PAINT,'#2c4a46',.03,(0,0,12)); m.box(.84,1.04,0,.1,.12,.6,PAINT,BK,.02); m.box(.80,1.08,0,.03,.05,.4,GLOW,'#56d6c2',.004,glow=1.1)
    m.cyl(-.2,1.14,0,.32,.08,STEEL,DK,.02,seg=28); lamp(m,1.45,.86,.32,.07,'#bff7ee'); lamp(m,1.45,.86,-.32,.07,'#bff7ee'); m.cut([(1.62,.34),(1.88,.30),(1.98,.40),(1.90,.62),(1.70,.68)],0,1.1,PLATE,'#4a525a',.03)
    m.cyl(-.95,1.36,0,.16,.42,PAINT,PC,.03,(0,0,90),20); m.turn([(.12,0),(.08,.03)],-1.17,1.36,0,16,GLOW,'#ff8a3c',(0,0,90),1.4)
    for z in(-.3,.3): m.box(-1.72,.84,z,.03,.05,.2,GLOW,'#ff3a2a',.008,glow=1.6)
    K.add('nine',m,edge=.4,aor=.7)
rover9(); canopy('canopy9',.5,.98,.42,.55,.38)
def rover4():
    m=M(); m.cut([(-1.7,.6),(1.4,.6),(1.62,.78),(1.62,1.12),(1.06,1.16),(1.06,1.04),(.30,1.04),(.30,1.30),(-1.7,1.30)],0,1.12,PAINT,PC,.05); m.box(-.1,.54,0,3,.18,.76,STEEL,DK,.03)
    for s in(-1,1):
        m.box(-.75,.98,s*.6,1.6,.46,.10,PLATE,'#a08c62',.02); bolts(m,[(-1.45+i*.35,yy) for i in range(5) for yy in(.82,1.14)],s*.655,.03,'#d8c69a'); m.box(.85,.84,s*.58,.9,.3,.08,RUST,'#ffffff',.02)
        for x in(-1.18,0,1.18): m.turn([(.55,-.22),(.58,-.23),(.58,.23),(.55,.22)],x,.47,s*.78,12,RUST,'#c0a890',(-90,0,24),arc=132)
    m.cyl(-1.05,1.52,0,.30,1.0,RUST,'#d8c0a0',.05,(0,0,90),26); 
    for x in(-1.4,-1.05,-.7): m.turn([(.30,-.03),(.33,-.03),(.33,.03),(.30,.03)],x,1.52,0,26,STEEL,'#b08d57',(0,0,90))
    m.cyl(-1.5,1.9,.2,.07,.7,STEEL,DK,.015,seg=14); m.cyl(-1.5,1.9,-.2,.07,.7,STEEL,DK,.015,seg=14); m.cyl(1.55,1.0,0,.10,.6,STEEL,'#8a7a5a',.02,(0,0,-90),18); m.cyl(1.88,1.0,0,.12,.12,STEEL,DK,.02,(0,0,-90),18); m.box(.66,1.0,0,.72,.05,.8,PAINT,BK,.01); m.box(.40,1.2,0,.1,.36,.56,PAINT,'#5a3a2c',.03,(0,0,8)); m.box(1.04,1.16,0,.12,.14,.7,PAINT,BK,.02)
    m.cyl(-.14,1.33,0,.36,.09,STEEL,'#8a7a5a',.02,seg=28); m.cut([(1.52,.34),(1.86,.28),(1.92,.36),(1.80,.92),(1.62,.98)],0,1.34,PLATE,'#b09a6a',.04); lamp(m,1.42,1.24,.36,.11,'#ffd9a0'); lamp(m,1.42,1.24,-.36,.11,'#ffd9a0')
    for z in(-.36,.36): m.box(-1.74,.9,z,.03,.1,.14,GLOW,'#ff3a2a',.008,glow=1.6)
    K.add('four',m,edge=.4,aor=.7)
rover4(); canopy('canopy4',.72,1.1,.42,.60,.46)
# ---------------------------------------------------------------- enemies: pale ceramic, black joints, coral eyes. Snow, lamps, kettles, umbrellas.
def flake():
    m=M(); m.cyl(0,0,0,.20,.20,PAINT,WH,.05,(90,0,0),24); m.turn([(.12,0),(.10,.03),(0,.05)],0,0,.10,20,GLOW,CO,(90,0,0),1.8); m.turn([(.12,0),(.15,0),(.15,.04),(.12,.04)],0,0,.09,20,STEEL,DK,(90,0,0))
    for i in range(6):
        with m.at(r=(0,0,60*i)):
            m.cut([(-.045,.16),(.045,.16),(.03,.60),(0,.66),(-.03,.60)],0,.07,PAINT,'#cfe3ec',.015); m.box(0,.4,.0,.03,.3,.10,STEEL,DK,.008)
            for y,l in((.32,.16),(.46,.12)):
                for s in(-1,1):
                    with m.at(0,y,0,(0,0,-s*55)): m.cut([(-.026,0),(.026,0),(.012,l),(-.012,l)],0,.05,PAINT,'#cfe3ec',.01)
            m.ball(0,.62,0,.035,GLOW,IC,10,1.5)
    K.add('flake',m,ground=False,aor=.25)
flake()
def dart():
    m=M(); m.turn([(0,-.75),(.03,-.7),(.11,-.35),(.15,.05),(.12,.38),(.07,.5),(0,.5)],seg=20,mat=PAINT,col=WH,r=(0,0,90)); m.turn([(.152,-.06),(.165,-.06),(.165,.06),(.152,.06)],0,0,0,20,STEEL,DK,(0,0,90))
    for i in range(3):
        with m.at(r=(120*i,0,0)): m.cut([(.05,.1),(.35,.1),(.62,.42),(.42,.42)],0,.035,PAINT,CO,.01); m.cut([(-.3,.09),(-.1,.13),(0,.24),(-.12,.2)],0,.025,PAINT,DK,.008)
    m.ball(-.52,.02,0,.06,GLOW,CO,12,1.8); m.turn([(.06,0),(.03,.05)],.52,0,0,14,GLOW,'#ffb27a',(0,0,-90),2); K.add('dart',m,ground=False,aor=.25)
dart()
def kettle():
    m=M(); m.turn([(0,-.62),(.42,-.60),(.66,-.42),(.76,-.1),(.70,.2),(.48,.42),(.30,.48)],seg=36,mat=PAINT,col=WH); m.turn([(.72,-.14),(.80,-.14),(.80,-.04),(.72,-.04)],seg=36,mat=STEEL,col=DK); m.turn([(0,.66),(.05,.64),(.06,.58),(.2,.54),(.36,.46),(.36,.42)][::-1],seg=28,mat=PAINT,col=CO); m.ball(0,.70,0,.07,STEEL,DK,12)
    m.tube([(.62,.0,0),(.86,.08,0),(1.0,.3,0),(1.12,.42,0)],[.14,.11,.08,.07],PAINT,WH,14); m.tube([(-.55,.25,0),(-.8,.55,0),(-.5,.9,0),(0,1.0,0),(.4,.85,0),(.5,.5,0)],.05,STEEL,DK,10)
    for i in range(10): t=2*pi*i/10; m.cyl(.56*cos(t),-.5,.56*sin(t),.035,.03,STEEL,MD,.006,None,8)
    m.turn([(.22,-.62),(.22,-.74),(.30,-.78),(.30,-.62)][::-1],seg=20,mat=STEEL,col=DK); m.turn([(0,-.70),(.2,-.70)][::-1],seg=16,mat=GLOW,col=IC,glow=1.6)
    for z in(-.45,.45): m.turn([(.12,0),(.09,.03),(0,.04)],-.5*.6,.0,z*1.55,16,GLOW,CO,(90 if z>0 else -90,0,0),1.8)
    K.add('kettle',m,ground=False,aor=.5)
kettle()
def parasol():
    m=M(); m.cyl(0,.0,0,.16,.5,PAINT,WH,.04,seg=20); m.ball(0,-.34,0,.24,PAINT,WH,20,sc=(1,.8,1)); m.turn([(.13,0),(.10,.03),(0,.05)],0,-.52,0,18,GLOW,CO,(180,0,0),2); m.cyl(0,.55,0,.05,.7,STEEL,DK,.01,seg=14); m.cyl(0,.92,0,.09,.12,STEEL,MD,.02,seg=16)
    for i in range(3):
        with m.at(r=(0,120*i,0)): m.tube([(.14,-.1,0),(.34,-.06,0),(.42,-.3,0),(.30,-.55,0)],.03,STEEL,DK,8)
    K.add('parasol',m,ground=False,aor=.4); p=M()   # one of eight ribs; hinge at origin, reaching along +x and down
    A=[];N=8;hw=np.tan(pi/8)
    prof=[(0,0),(.4,-.05),(.85,-.18),(1.3,-.42),(1.72,-.78)]; P=[];Nn=[];T=[]
    for i,(x,y) in enumerate(prof):
        for j,k in enumerate(np.linspace(-1,1,5)): P.append([x,y-(1-k*k)*-.05*x,x*hw*k*.98]); 
    for i in range(4):
        for j in range(4): a=i*5+j; T+=[[a,a+1,a+5],[a+1,a+6,a+5]]
    P=np.array(P);T=np.array(T);fn=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]);Nn=np.zeros_like(P); [np.add.at(Nn,T[:,k],fn) for k in range(3)]; Nn/=np.maximum(np.linalg.norm(Nn,axis=1,keepdims=True),1e-9);
    if Nn[:,1].mean()<0: Nn=-Nn;T=T[:,::-1]
    p.raw(P,Nn,T,PAINT,'#d8e6ea'); p.raw(P-Nn*.025,-Nn,T[:,::-1],PAINT,CO); p.tube([(x,y-.05,0) for x,y in prof],.022,STEEL,DK,8); p.ball(1.72,-.80,0,.04,GLOW,IC,8,1.6); K.add('rib',p,ao=0)
parasol()
def spitter():
    m=M(); m.cut([(-.75,.22),(.72,.22),(.80,.5),(.45,.78),(-.35,.82),(-.82,.52)],0,.9,PAINT,WH,.05); m.box(0,.3,0,1.3,.2,1.1,STEEL,DK,.04)
    for s in(-1,1):
        m.cut([(-.8,.06),(.75,.06),(.92,.24),(.75,.46),(-.8,.46),(-.95,.24)],s*.52,.24,RUBBER,'#3a3d40',.05)
        for i in range(4): m.cyl(-.58+i*.39,.25,s*.65,.15,.05,STEEL,MD,.015,(90,0,0),16)
        for i in range(9): m.box(-.8+i*.2,.04,s*.52,.09,.05,.28,RUBBER,'#2a2d30',.01); m.box(-.8+i*.2,.48,s*.52,.09,.05,.28,RUBBER,'#2a2d30',.01)
    m.ball(-.1,.86,0,.34,PAINT,WH,24,sc=(1,.8,1)); m.cyl(-.42,1.12,0,.13,.62,STEEL,DK,.03,(0,0,48),18); m.cyl(-.66,1.33,0,.17,.16,PAINT,CO,.03,(0,0,48),18); m.turn([(.12,0),(.06,.02)],-.725,1.39,0,16,GLOW,CO,(0,0,48),1.8)
    for z in(-.2,.2): m.ball(-.42,.80,z,.07,GLOW,CO,12,1.8)
    m.box(.5,.86,0,.3,.24,.5,PANEL,'#c4d0d6',.03); m.bar((.5,.9,.2),(.55,1.5,.2),.012,STEEL,DK); K.add('spitter',m,edge=.4,aor=.5)
spitter()
def roller(): 
    m=M(); m.rock(0,0,0,(.86,.86,.86),3,SNOW,'#ffffff',4,5,.05); 
    for i in range(5): t=i*1.257; m.box(.8*cos(t),.8*sin(t),0,.24,.34,.55,STEEL,DK,.04,(0,0,np.degrees(t))); m.box(.9*cos(t),.9*sin(t),0,.06,.14,.3,GLOW,CO,.02,(0,0,np.degrees(t)),1.5)
    for i in range(12): r=np.random.default_rng(i);d=r.normal(size=3);d/=np.linalg.norm(d);m.rock(*(d*.8),(.16,.16,.16),i,ICE,'#ffffff',2,8,.05)
    K.add('roller',m,ground=False,aor=.4)
roller()
def hopper():
    m=M(); m.ball(0,.12,0,.42,PAINT,WH,26,sc=(1.05,.85,.95)); m.turn([(.425,-.04),(.46,-.04),(.46,.05),(.425,.05)],0,.12,0,30,STEEL,DK); m.cyl(0,.50,0,.16,.12,PAINT,CO,.03,seg=20)
    for z in(-.17,.17): m.turn([(.11,0),(.14,0),(.14,.05),(.11,.05)],-.36,.22,z,16,STEEL,DK,(0,0,75)); m.ball(-.38,.225,z,.10,GLOW,CO,14,1.8)
    m.tube([(.2,.5,0),(.3,.75,0),(.42,.85,0)],.02,STEEL,DK); m.ball(.42,.86,0,.04,GLOW,IC,8,1.5); K.add('hopper',m,ground=False,aor=.35)
    s=M(); s.tube([(.2*cos(t),-t*.0255,.2*sin(t)) for t in np.linspace(0,8*pi,90)],.032,STEEL,'#aeb6bc',7); s.cyl(0,-.68,0,.30,.08,RUBBER,DK,.03,seg=20); K.add('spring',s,ao=0)
hopper()
def tpod():
    m=M(); m.cyl(0,0,0,.24,.42,PAINT,WH,.06,seg=22); m.turn([(.245,-.06),(.275,-.06),(.275,.06),(.245,.06)],seg=22,mat=PAINT,col=CO)
    for s in(-1,1): m.cyl(0,s*.27,0,.14,.14,STEEL,DK,.03,seg=18); m.turn([(.09,0),(.05,.02)],0,s*.34,0,14,GLOW,'#ffd36b',(0 if s>0 else 180,0,0),2.2)
    for i in range(3):
        with m.at(r=(0,120*i+30,0)): m.cut([(.22,-.05),(.5,.06),(.52,.12),(.22,.08)],0,.04,PAINT,WH,.012)
    K.add('tpod',m,ground=False,aor=.3)
tpod()
def lancer():
    m=M(); m.cut([(-.35,-.26),(.62,-.34),(1.05,-.1),(1.05,.14),(.55,.42),(-.3,.30)],0,.62,PAINT,WH,.06); m.cyl(-.95,0,0,.09,1.3,STEEL,DK,.02,(0,0,90),18); m.cyl(-1.62,0,0,.14,.22,PAINT,CO,.03,(0,0,90),20); m.turn([(.10,0),(.05,.03)],-1.73,0,0,16,GLOW,CO,(0,0,90),2.2)
    for i in range(5): m.turn([(.095,-.03),(.15,-.03),(.15,.03),(.095,.03)],-.5-i*.17,0,0,18,STEEL,MD,(0,0,90))
    for s in(-1,1): m.cut([(.1,.1),(.7,.12),(1.25,.62),(.85,.62)],s*.42,.05,PAINT,'#cfe3ec',.015); m.cyl(.75,-.12,s*.46,.18,.5,PAINT,DK,.04,(0,0,90),20); m.turn([(.13,0),(.08,.03)],1.01,-.12,s*.46,16,GLOW,IC,(0,0,-90),1.8); m.box(.2,.02,s*.33,.5,.24,.03,PANEL,'#c4d0d6',.01)
    m.ball(-.28,.18,.22,.09,GLOW,CO,12,1.8); m.ball(-.28,.18,-.22,.09,GLOW,CO,12,1.8); K.add('lancer',m,ground=False,edge=.4,aor=.4)
lancer()
def moth():
    m=M(); m.ball(0,0,0,.16,PAINT,WH,18,sc=(1.5,1,1)); m.ball(-.2,.03,.07,.05,GLOW,CO,10,2); m.ball(-.2,.03,-.07,.05,GLOW,CO,10,2); m.turn([(.1,0),(.05,.03)],.23,0,0,12,GLOW,'#ffb27a',(0,0,-90),1.8)
    for s in(-1,1): m.tube([(-.2,.1,s*.04),(-.32,.24,s*.08),(-.42,.26,s*.13)],.012,STEEL,DK,6)
    K.add('moth',m,ground=False,aor=.2); w=M(); w.cut([(0,-.05),(.06,.12),(.02,.42),(-.18,.62),(-.30,.52),(-.24,.2)],0,.02,PAINT,'#dfeaf0',.006); w.cut([(.02,0),(.2,.1),(.34,.34),(.2,.38),(.06,.2)],0,.018,PAINT,CO,.005); w.tube([(0,0,0),(-.08,.3,0),(-.2,.58,0)],.012,STEEL,DK,6); K.add('wing',w,ao=0)
moth()
def pod():
    m=M(); m.box(0,-.45,0,.78,.62,.7,PAINT,'#e8a23a',.05); 
    for z in(-.36,.36): m.box(0,-.45,z,.5,.34,.03,PANEL,WH,.01); m.box(0,-.45,z*1.03,.12,.26,.03,PAINT,CO,.01); m.box(0,-.45,z*1.03,.26,.12,.03,PAINT,CO,.01)
    for x in(-.34,.34):
        for z in(-.3,.3): m.bar((x,-.14,z),(x*.6,.35,z*.6),.014,STEEL,DK)
    m.turn([(0,.28),(.34,.36),(.62,.6),(.72,.95),(.62,1.32),(.34,1.55),(0,1.62)],seg=32,mat=PAINT,col=EM); 
    for i in range(8): t=2*pi*i/8; m.tube([(.64*cos(t)*k,y,.64*sin(t)*k) for k,y in((.5,.34),(.98,.62),(1.135,.95),(.98,1.3),(.5,1.55))],.016,PAINT,WH,6)
    m.turn([(.1,0),(.06,.03)],0,-.78,0,14,GLOW,'#ffd36b',(180,0,0),2); K.add('pod',m,ground=False,aor=.6)
    for n,c in(('wide','#ffb13d'),('lance','#b79bff'),('seek','#6fe0ff'),('shield','#8dffb0')):
        g=M(); g.box(0,0,0,.72,.72,.72,PAINT,'#46525c',.10)
        for a in((0,0,0),(0,90,0),(0,180,0),(0,270,0),(90,0,0),(-90,0,0)):
            with g.at(r=a):
                g.box(0,0,.36,.5,.5,.03,GLOW,c,.05,glow=.8)
                if n=='wide': [g.box(.0+k*.1,.02,.385,.05,.3,.02,PAINT,BK,.01,(0,0,-k*22)) for k in(-1,0,1)]
                if n=='lance': g.cut([(-.03,-.18),(.03,-.18),(.03,.06),(.09,.06),(0,.2),(-.09,.06),(-.03,.06)],.385,.02,PAINT,BK,.004)
                if n=='seek': g.turn([(.10,-.01),(.14,-.01),(.14,.01),(.10,.01)],0,0,.385,20,PAINT,BK,(90,0,0)); g.box(0,0,.385,.36,.03,.02,PAINT,BK,.004); g.box(0,0,.385,.03,.36,.02,PAINT,BK,.004)
                if n=='shield': g.cut([(-.14,.15),(0,.19),(.14,.15),(.13,-.04),(0,-.19),(-.13,-.04)],.385,.02,PAINT,BK,.006)
        K.add('box_'+n,g,ground=False,aor=.2)
pod()
# ---------------------------------------------------------------- on the road
for i in range(4): m=M(); m.rock(0,.32,0,(.66,.60,.62),20+i,ROCK,'#ffffff',3,16,.10,.55); m.rock(.5,.1,.3,(.24,.2,.24),40+i,ROCK,'#ffffff',3,10,.1); K.add(f'rock{i}',m,aor=.6)
for i in range(3): m=M(); m.rock(0,.55,0,(.92,.92,.90),60+i,CLIFF,'#ffffff',4,20,.09,.62); m.rock(-.7,.16,.4,(.34,.3,.32),70+i,ROCK,'#ffffff',3,12,.1); m.rock(.66,.12,.5,(.28,.24,.26),80+i,ROCK,'#ffffff',3,12,.1); K.add(f'boulder{i}',m,aor=.9)
def secret(): m=M(); m.rock(0,.55,0,(.92,.92,.90),66,CLIFF,'#ffffff',4,20,.09,.62); [m.rock(.62*cos(t),.55+.55*sin(t),.62,(.10,.20,.08),90+i,ICE,'#b8ffe0',2,10,.05,r=(0,0,np.degrees(t)-90)) or m.ball(.6*cos(t),.55+.5*sin(t),.66,.05,GLOW,'#7dffc8',8,1.6) for i,t in enumerate(np.linspace(.3,2.8,5))]; K.add('secret',m,aor=.9)
secret()
def spikes(): m=M(); [m.rock(x,h*.42,z,(.13,h*.58,.13),100+i,ICE,'#ffffff',3,12,.05,r=(z*20,0,-x*32)) for i,(x,z,h) in enumerate(((0,0,1.05),(-.28,.12,.75),(.28,-.08,.8),(-.12,-.26,.7),(.14,.3,.62),(.48,.2,.42),(-.5,-.1,.45)))]; m.rock(0,.02,0,(.7,.12,.55),110,SNOW,'#ffffff',3,8,.1); K.add('spikes',m,aor=.6)
spikes()
def icicle(): m=M(); m.turn([(0,-1.1),(.05,-.85),(.12,-.5),(.18,-.1),(.26,.3),(.36,.62),(.42,.9),(0,1.0)],seg=14,mat=ICE,wear=0); [m.turn([(0,-.6*k),(.06,-.3*k),(.12,.1),(.18,.5),(0,.6)],x,.35,z,10,ICE,wear=0) for x,z,k in((.3,.1,1),(-.28,.12,.8),(.05,-.3,1.1),(-.12,.3,.6))]; K.add('icicle',m,ground=False,aor=.5)
icicle()
def crate():
    m=M(); m.box(0,.72,0,1.5,1.44,1.5,CORR,'#c2502c',.05)
    for x in(-.72,.72):
        for z in(-.72,.72): m.box(x,.72,z,.14,1.48,.14,PAINT,'#8f3a20',.02)
        for y in(.05,1.40): m.box(0,y,x,1.5,.12,.12,PAINT,'#8f3a20',.02); m.box(x,y,0,.12,.12,1.5,PAINT,'#8f3a20',.02)
    m.box(0,.72,.76,.5,.5,.03,PAINT,WH,.01); m.cut([(-.12,.58),(.12,.58),(0,.86)],.785,.02,PAINT,BK,.004); K.add('crate',m,edge=.5,aor=.7)
    m=M(); m.rock(0,.7,0,(.86,.86,.84),120,ICE,'#ffffff',4,18,.05,.8); m.rock(.3,.5,.4,(.5,.5,.5),121,ICE,'#dff6ff',3,16,.05); K.add('iceblock',m,aor=.8)
crate()
def geyser(): m=M(); m.turn([(.52,-.3),(.55,.02),(.75,.16),(1.05,.10),(1.5,-.04)][::-1],seg=30,mat=ICE,wear=0); [m.rock(.95*cos(t),.06,.95*sin(t),(.26,.2,.24),130+i,ICE if i%2 else ROCK,'#ffffff',3,12,.1) for i,t in enumerate(np.linspace(0,2*pi,9)[:-1])]; m.turn([(0,-.2),(.5,-.2)][::-1],seg=20,mat=GLOW,col='#7fe8ff',glow=1.2); K.add('geyser',m,ao=0)
geyser()
def vent():
    m=M(); m.box(0,.04,0,1.1,.10,1.5,PLATE,'#8f989e',.03); m.turn([(.20,0),(.34,0),(.34,.12),(.27,.16),(.20,.12)][::-1],0,.06,0,24,STEEL,DK); m.turn([(0,.04),(.2,.04)][::-1],0,.06,0,18,GLOW,'#ff8a3c',None,1.4)
    for i in range(4): m.box(-.19+i*.13,.19,0,.03,.03,.5,STEEL,MD,.006)
    for z in(-.62,.62): m.cyl(0,.12,z,.09,.10,STEEL,HZ,.02,seg=14)
    m.tube([(.0,.06,-.7),(0,.1,-1.4),(0,.1,-3)],.12,PAINT,'#c2502c',12); K.add('vent',m,aor=.4)
vent()
def bar():   # low gantry; the beam slides, so it is its own part
    m=M(); 
    for z in(-1.75,1.75):
        m.box(0,1.9,z,.34,3.8,.30,PAINT,HZ,.03); m.box(0,.1,z,.7,.2,.6,CONC,'#ffffff',.03); m.box(0,3.85,z,.44,.16,.4,STEEL,DK,.02); m.box(-.18,1.9,z,.03,3.4,.12,STEEL,MD,.008)
        for i in range(4): m.box(0,.55+i*.42,z,.36,.14,.32,PAINT,BK,.01)
    m.box(0,3.7,0,.3,.26,3.4,PAINT,HZ,.03); m.cyl(0,3.55,-1,.16,.3,STEEL,DK,.02,(90,0,0),18); m.cyl(0,3.55,1,.16,.3,STEEL,DK,.02,(90,0,0),18); K.add('barframe',m,edge=.6,aor=.6)
    b=M(); b.box(0,.22,0,.5,.44,3.3,PAINT,HZ,.04); [b.box(0,.22,-1.45+i*.58,.52,.46,.22,PAINT,BK,.03,(12,0,0)) for i in range(6)]; b.box(0,.62,0,.30,.36,2.9,PANEL,'#c4ccd2',.03); b.box(0,1.0,0,.18,.5,.18,STEEL,DK,.02); b.box(0,-.01,0,.30,.05,3.1,RUBBER,DK,.015)
    for z in(-1.3,-.45,.45,1.3): b.box(-.262,.22,z,.03,.10,.18,GLOW,'#ff4a3a',.01,glow=2)
    K.add('bar',b,ground=False,edge=.6,aor=.5)
bar()
def pylon():
    m=M(); m.box(0,.14,0,1.3,.28,1.3,CONC,'#ffffff',.05); m.turn([(.42,.28),(.36,.9),(.22,2.2),(.17,3.3),(.26,3.5),(.26,3.62)][::-1],seg=8,mat=PANEL,col='#8b97a0',crease=10); 
    for y in(.9,1.6,2.3,3.0): k=.38-.07*y; m.turn([(k,-.06),(k+.09,-.06),(k+.09,.06),(k,.06)],0,y,0,24,STEEL,DK); m.turn([(k+.092,-.03),(k+.10,-.03),(k+.10,.03),(k+.092,.03)],0,y,0,24,GLOW,'#7dffc0',None,1.6)
    for i in range(3):
        with m.at(0,3.6,0,(0,120*i,0)): m.tube([(.2,0,0),(.62,.2,0),(.66,.75,0),(.34,1.12,0)],.045,STEEL,MD,8); m.ball(.34,1.12,0,.07,GLOW,'#7dffc0',10,2)
    K.add('pylon',m,edge=.5,aor=.6); g=M(); g.rock(0,0,0,(.34,.52,.34),140,ICE,'#9fffd8',2,18,.02); g.ball(0,0,0,.26,GLOW,'#7dffc0',14,2.4,(1,1.5,1)); K.add('crystal',g,ao=0)
pylon()
def arch():
    m=M(); 
    for z in(-2.5,2.5):
        m.box(0,.2,z,1.3,.4,1.0,CONC,'#ffffff',.06); m.cut([(-.32,.4),(.32,.4),(.22,4.9),(-.22,4.9)],z,.5,PAINT,'#46525c',.05); m.box(0,2.4,z,.5,3.4,.54,PANEL,'#b7c2c9',.03); m.box(-.27,2.4,z,.04,3.0,.12,GLOW,EM,.01,glow=1.6); m.box(.27,2.4,z,.04,3.0,.12,GLOW,EM,.01,glow=1.6)
    m.box(0,5.1,0,.7,.7,5.9,PAINT,'#46525c',.08); m.box(0,5.1,2.97,.5,.5,.06,PAINT,EM,.02); m.box(0,4.72,0,.4,.12,4.4,STEEL,DK,.02); m.box(0,6.1,0,.16,1.5,1.7,PAINT,'#2c353e',.04); 
    for z in(-.85,.85): m.box(0,6.1,z,.24,1.6,.10,STEEL,MD,.02)
    m.box(0,6.9,0,.24,.12,1.8,STEEL,MD,.02); m.bar((0,6.9,.6),(0,7.9,.6),.02,STEEL,DK); m.ball(0,7.92,.6,.06,GLOW,'#ff3a2a',10,2); K.add('arch',m,edge=.7,aor=.8)
arch()
def marker(): m=M(); m.cyl(0,.5,0,.045,1.0,PAINT,WH,.01,seg=12); m.cyl(0,.62,0,.05,.18,PAINT,EM,.01,seg=12); m.cyl(0,1.05,0,.075,.12,STEEL,DK,.02,seg=14); m.ball(0,1.15,0,.065,GLOW,EM,12,2.2); m.rock(0,.02,0,(.24,.12,.24),150,SNOW,'#ffffff',2,6,.1); K.add('marker',m,ao=.6,aor=.3)
marker()
def mitten(): m=M(); m.ball(0,0,0,.24,PAINT,'#d6453f',22,sc=(.9,1.15,.55)); m.ball(.2,-.06,0,.1,PAINT,'#d6453f',14,sc=(1,1.4,.9),r=(0,0,-35)); m.turn([(.15,-.40),(.20,-.38),(.20,-.24),(.15,-.22)],seg=20,mat=PAINT,col=WH); m.cut([(-.02,.08),(.05,.15),(.10,.08),(.02,-.06),(-.08,.08),(-.04,.15)],.13,.03,PAINT,WH,.008); K.add('mitten',m,ao=0)
mitten()
def slabs():
    for k,w in((5,5),(6,6),(7,7),(8,8)):   # floating ice table and steel lift in the same lengths
        m=M(); r=np.random.default_rng(k); x=np.linspace(-w/2,w/2,int(w*3)+1); Z=[-2.6,-2.3,-1.2,0,1.2,2.3,2.6]
        m.cut([(-w/2,-.02),(w/2,-.02),(w/2-.05,-.35),(w/2-.5,-.9),(w*.2,-1.5),(-.05*w,-1.9),(-w*.28,-1.3),(-w/2+.4,-.8),(-w/2+.05,-.3)],0,4.9,ICE,'#ffffff',.06); m.box(0,-.05,0,w-.06,.12,4.95,SNOW,'#ffffff',.05)
        for i in range(int(w*2.2)): 
            for z in(2.35,-2.35): xx=r.uniform(-w/2+.3,w/2-.3); L=r.uniform(.4,1.5); m.turn([(0,-L),(.04,-L*.6),(.11,0),(0,.05)],xx,-.35-abs(1-abs(xx)/w*2)*.5,z+r.uniform(-.1,.1),7,ICE,wear=0)
        for z in(-1.6,1.7): m.rock(r.uniform(-w/3,w/3),-1.0,z,(w*.26,.7,.8),160+k,ICE,'#e8f8ff',3,16,.08)
        K.add(f'slab{k}',m,edge=1.1,aor=1.2,ground=False)
        m=M(); m.box(0,-.09,0,w-.04,.18,4.6,PLATE,'#9aa4aa',.03); m.box(0,-.34,0,w-.3,.34,4.2,PAINT,'#46525c',.05)
        for z in(-2.32,2.32):
            m.box(0,-.16,z,w,.30,.12,PAINT,HZ,.02); [m.box(-w/2+.4+i*.8,-.16,z,.34,.31,.13,PAINT,BK,.01,(0,0,0)) for i in range(int((w-.4)/.8))]
        for xx in(-w/2+.6,w/2-.6): m.cyl(xx,-2.0,0,.24,3.2,STEEL,'#c8ccd0',.03,seg=18); m.cyl(xx,-3.6,0,.34,3.0,PAINT,DK,.03,seg=18)
        for s in(-1,1): m.bar((-w/2+.6,-.6,s*1.4),(w/2-.6,-3,s*1.4),.09,STEEL,MD); m.bar((w/2-.6,-.6,s*1.4),(-w/2+.6,-3,s*1.4),.09,STEEL,MD)
        for xx in(-w/2+.08,w/2-.08): m.box(xx,.0,2.3,.1,.1,.1,GLOW,EM,.02,glow=2)
        K.add(f'lift{k}',m,edge=1.1,aor=1.0,ground=False)
slabs()
def seed(): m=M(); m.ball(0,0,0,.24,STEEL,DK,16); [m.turn([(0,.34),(.05,.22),(.08,.1)][::-1],0,0,0,8,ICE,r=(0,0,45*i)) for i in range(8)]; m.turn([(.245,-.03),(.26,-.03),(.26,.03),(.245,.03)],seg=16,mat=GLOW,col=IC,glow=2); K.add('seed',m,ao=0)
seed()
def chunks():
    for i,(mt,c) in enumerate(((ROCK,'#ffffff'),(ICE,'#ffffff'),(SNOW,'#ffffff'))): m=M(); m.rock(0,0,0,(.5,.42,.46),170+i,mt,c,2,14,.1); K.add(f'chunk{i}',m,ao=0)
    m=M(); m.cut([(-.5,-.3),(.35,-.4),(.5,.1),(.1,.4),(-.4,.3)],0,.1,PAINT,WH,.03); m.bar((-.2,0,0),(.3,.3,.3),.05,STEEL,DK); K.add('scrap',m,ao=0)
chunks()
if __name__=='__main__': K.save('public/mdl/core')
