# Aurora Hauler. Produced by Jack Orville Rose Jr. Five scenery kits. Built facing the camera (+z), standing on y=0.
import sys; sys.path.insert(0,'tools'); from kit import *
from models_core import lamp,DK,MD,WH,HZ,CO,EM,IC,BK
sin,cos,pi=np.sin,np.cos,np.pi; SO='#ffb469'; CY='#8fe8ff'
def rail(m,x0,x1,y,z,h=1.0,c=HZ):
    n=max(1,int((x1-x0)/1.6)); [m.bar((x0+(x1-x0)*i/n,y,z),(x0+(x1-x0)*i/n,y+h,z),.03,PAINT,c,6) for i in range(n+1)]; [m.bar((x0,y+h*k,z),(x1,y+h*k,z),.028,PAINT,c,6) for k in(.5,1)]
def ladder(m,x,y0,y1,z,c=MD): [m.bar((x+s*.22,y0,z),(x+s*.22,y1,z),.025,STEEL,c,6) for s in(-1,1)]; [m.bar((x-.22,y,z),(x+.22,y,z),.02,STEEL,c,6) for y in np.arange(y0+.2,y1,.33)]
def win(m,x,y,z,w,h,c='#ffcf8a',g=1.1): m.box(x,y,z,w+.16,h+.16,.10,PAINT,DK,.02); m.box(x,y,z+.045,w,h,.04,GLOW,c,.01,glow=g); m.box(x,y,z+.07,.05,h,.03,PAINT,DK,.005)
def pipe(m,pts,r,mat=PAINT,c='#9aa4aa',fl=True):
    m.tube(pts,r,mat,c,14)
    if fl:
        for a,b in zip(pts[:-1],pts[1:]):
            a,b=np.array(a,float),np.array(b,float); L=np.linalg.norm(b-a); d=(b-a)/max(L,1e-6); k=int(L/2.4)
            for i in range(k): q=a+d*(L*(i+.5)/k); ax=np.abs(d).argmax(); m.cyl(*q,r*1.35,.12,STEEL,DK,.02,[(0,0,90),(0,0,0),(90,0,0)][ax],16)
def drift(m,x,z,w,h,d,seed): m.rock(x,0,z,(w,h,d),seed,SNOW,'#ffffff',3,3,.08)
# ================================================================= LANDING BASE
def base():
    K=Pack()
    def hangar():
        m=M(); w,h,d=15,8.2,12; a=np.linspace(0,pi,19); prof=[(-w/2*cos(t),1.2+(h-1.2)*sin(t)**.8) for t in a]; prof=[(-w/2,0)]+prof+[(w/2,0)]; door=[(-5.2,0),(-5.2,4.8),(-3.8,6.0),(3.8,6.0),(5.2,4.8),(5.2,0)]
        m.cut(prof,-d/2-.5,d-.9,CORR,'#b9c6cd',.12,holes=()); 
        for z in(-d+.6,-d*.75,-d*.5,-d*.25,-.35): m.cut([(x*1.022,y*1.022) for x,y in prof]+[(x*.985,y*.985) for x,y in prof[::-1]],z,.34,PAINT,'#5b666e',.04)
        m.cut([(x*.99,y*.99) for x,y in prof],.02,.16,PANEL,'#aab6bd',.03,holes=[door]); m.box(0,2.9,-.7,10.2,5.9,.2,PAINT,'#1a1510',.02); m.box(0,3.0,-.55,9.6,5.2,.05,GLOW,'#8a4a1c',.02,glow=.5)
        for s in(-1,1): m.cut([(0,0),(2.2,0),(2.2,5.7),(1.1,5.7),(0,4.7)] if s<0 else [(0,0),(2.2,0),(2.2,4.7),(1.1,5.7),(0,5.7)],.18,.2,PLATE,'#c98a2e',.03,x=(-5.6 if s<0 else 3.4)); 
        for i in range(6): m.box(-4.6+i*1.84,6.35,.2,.9,.16,.12,GLOW,SO,.03,glow=1.7)
        for i in range(9): m.box(-5.6+i*1.4,.25,.35,.7,.5,.12,PAINT,HZ if i%2 else BK,.02,(0,0,0))
        m.box(0,7.35,.18,3.4,.9,.14,PAINT,'#2c353e',.04); m.cut([(-1.2,-.25),(-.6,.25),(0,-.25),(.6,.25),(1.2,-.25),(1.0,-.25),(.6,.05),(0,-.05),(-.6,.05),(-1.0,-.25)],.28,.06,GLOW,EM,.01,1.6,y=7.35)
        for x in(-6.6,6.6): m.cyl(x,1.4,.6,.5,2.8,PAINT,'#8b97a0',.08); pipe(m,[(x,2.8,.6),(x,4.6,.6),(x*.9,6,-1)],.16,PAINT,EM)
        m.cyl(-3,h+.2,-4,.5,1.2,STEEL,MD,.06); m.cyl(-3,h+1.0,-4,.75,.2,PAINT,DK,.05); m.cyl(3,h+.1,-7,.4,1.4,STEEL,MD,.06); drift(m,-7,.6,2.2,.8,1.3,1); drift(m,7,.4,1.8,.6,1.2,2); K.add('hangar',m,edge=1.5,aor=3)
    hangar()
    def tower():
        m=M(); m.box(0,.3,0,5,.6,5,CONC,'#ffffff',.1); 
        for s in(-1,1):
            for t in(-1,1): m.bar((s*1.7,.5,t*1.7),(s*1.15,10.5,t*1.15),.16,PAINT,'#8b97a0',10)
        for i in range(5):
            y=1.0+i*2; k=1.7-.55*y/10; k2=1.7-.55*(y+2)/10
            for s in(-1,1): m.bar((-k,y,s*k),(k2,y+2,s*k2),.06,STEEL,MD,6); m.bar((k,y,s*k),(-k2,y+2,s*k2),.06,STEEL,MD,6); m.bar((s*k,y,-k),(s*k2,y+2,k2),.06,STEEL,MD,6); m.bar((-k,y,s*k),(k,y,s*k),.07,STEEL,MD,6)
        m.cyl(0,5.5,0,.55,10,PANEL,'#aab6bd',.05); ladder(m,.0,.6,10.4,1.72); m.cyl(0,10.7,0,2.7,.4,PLATE,'#8f989e',.06,seg=8); m.cyl(0,12.1,0,2.1,2.4,PANEL,'#c4d0d6',.08,seg=8,r2=2.6); m.turn([(2.36,-.55),(2.52,.45)],0,12.25,0,8,GLOW,SO,None,1.2,crease=1)
        for i in range(8): t=2*pi*i/8; m.bar((2.4*cos(t),11.6,2.4*sin(t)),(2.6*cos(t),12.8,2.6*sin(t)),.07,PAINT,DK,6)
        m.cyl(0,13.5,0,2.8,.36,PAINT,EM,.1,seg=8); [m.bar((2.62*cos(t),10.9,2.62*sin(t)),(2.62*cos(t),11.7,2.62*sin(t)),.03,PAINT,HZ,6) for t in np.linspace(0,2*pi,17)]; m.turn([(2.6,11.68),(2.65,11.68),(2.65,11.74),(2.6,11.74)],seg=24,mat=PAINT,col=HZ)
        m.cyl(.8,14.6,0,.05,2.2,STEEL,DK,.01); m.ball(.8,15.75,0,.1,GLOW,'#ff3a2a',10,2.2); m.turn([(0,0),(.5,.08),(.95,.3),(1.2,.62),(1.16,.64),(.9,.36),(.45,.14),(0,.06)],-.8,14.2,0,22,PAINT,WH,(55,0,20)); m.cyl(-.8,13.9,0,.12,.6,STEEL,DK,.02); drift(m,2.4,2.0,1.6,.6,1.2,3); K.add('tower',m,edge=1.4,aor=2)
    tower()
    def flood(): 
        m=M(); m.box(0,.25,0,1.2,.5,1.2,CONC,'#ffffff',.06); m.cyl(0,3.9,0,.13,7,PAINT,'#7c868e',.02,r2=.09); m.box(0,7.4,.05,2.6,.16,.16,STEEL,DK,.02)
        for x in(-.95,-.32,.32,.95): m.box(x,7.62,.12,.46,.44,.30,PAINT,DK,.05,(-28,0,0)); m.box(x,7.555,.275,.38,.36,.04,GLOW,'#ffd9a0',.02,(-28,0,0),2.6)
        m.box(.15,1.6,.0,.3,.6,.24,PANEL,HZ,.03); m.tube([(.2,1.3,.1),(.4,.6,.2),(.7,.3,.3),(1.4,.05,.5)],.035,RUBBER,BK,8); ladder(m,0,1,7,-.16); K.add('flood',m,edge=1.4,aor=1)
    flood()
    def tanks():
        m=M(); 
        for i,x in enumerate((-2.6,0,2.6)):
            m.cyl(x,2.6,0,1.15,3.8,PAINT,(WH,'#d9e0e3',WH)[i],.3,seg=30); [m.turn([(1.15,-.05),(1.2,-.05),(1.2,.05),(1.15,.05)],x,y,0,30,STEEL,MD) for y in(1.2,2.2,3.2,4.1)]; [m.cyl(x+.8*cos(t),.35,.8*sin(t),.1,.8,STEEL,DK,.02) for t in(.8,2.4,3.9,5.5)]; m.box(x,3.2,1.17,.9,.55,.04,PAINT,EM,.02); m.box(x,1.75,1.17,1.0,.14,.04,PAINT,HZ,.01); m.cyl(x,4.6,0,.25,.3,STEEL,DK,.04); ladder(m,x+.6,.5,4.5,1.12)
        m.box(0,.1,0,8.4,.2,3.2,CONC,'#ffffff',.05); m.box(0,4.75,.0,7.4,.08,.9,PLATE,'#8f989e',.02); rail(m,-3.7,3.7,4.78,.45,.9); pipe(m,[(-3.9,.6,1.6),(3.9,.6,1.6)],.14,PAINT,EM); [pipe(m,[(x,.7,1.15),(x,.6,1.6)],.08,STEEL,MD,False) for x in(-2.6,0,2.6)]; [m.turn([(.16,-.02),(.2,-.02),(.2,.02),(.16,.02)],x+.5,.86,1.6,18,PAINT,'#d6453f') or m.cyl(x+.5,.74,1.6,.03,.24,STEEL,DK,.005) for x in(-2.6,0,2.6)]; K.add('tanks',m,edge=1.2,aor=1.5)
    tanks()
    def stack():
        m=M(); r=np.random.default_rng(4); C=['#b5502c','#3f6f86','#d3a13a','#8b97a0','#4f6a4a']
        def con(x,y,z,c,a=0,L=5.8):
            with m.at(x,y,z,(0,a,0)):
                m.box(0,1.25,0,L,2.4,2.3,CORR,c,.05); [m.box(sx*L/2,1.25,sz*1.15,.18,2.5,.18,PAINT,c,.03) for sx in(-1,1) for sz in(-1,1)]; [m.box(0,yy,sz*1.15,L,.16,.16,PAINT,c,.03) for yy in(.06,2.45) for sz in(-1,1)]; m.box(-L*.28,1.45,1.17,1.3,.7,.03,PAINT,WH,.01); m.box(L*.3,1.2,1.17,.1,1.9,.06,STEEL,MD,.01); m.box(L*.3+.4,1.2,1.17,.1,1.9,.06,STEEL,MD,.01)
        con(0,0,0,C[0]); con(6.1,0,-.2,C[1],3); con(.6,2.55,-.1,C[2],-2); con(6.4,2.55,-.2,C[3],1); con(3.2,5.1,-.2,C[4],4); drift(m,-3,1.4,1.5,.5,.8,5); drift(m,3,1.5,2,.5,.7,6); K.add('stack',m,edge=1.2,aor=1.6)
    stack()
    def shuttle():
        m=M(); m.turn([(0,-6),(.5,-5.7),(1.2,-4.6),(1.7,-2.6),(1.85,0),(1.85,3.6),(1.6,4.6),(1.2,4.8)],0,3.2,0,34,PAINT,WH,(0,0,90),wear=0); m.cut([(-2.5,0),(4.6,0),(4.9,.4),(4.6,.8),(-1.5,.8)],0,7.6,PAINT,'#c9d2d6',.1,y=1.9); m.cut([(2.6,0),(4.8,0),(5.2,3.3),(4.2,3.3)],0,.3,PAINT,EM,.06,y=4.7)
        for s in(-1,1): m.cut([(1.4,0),(4.6,0),(5.3,1.7),(4.0,1.7)],s*3.8,.22,PAINT,EM,.05,y=2.2); m.cyl(4.7,3.2,s*.95,.72,1.4,STEEL,DK,.1,(0,0,90),24); m.cyl(4.6,1.9,s*2.6,.55,2.2,PAINT,'#8b97a0',.1,(0,0,90),22); m.turn([(.4,0),(.3,.05)],3.5+2.25,1.9,s*2.6,16,GLOW,CY,(0,0,-90),1.1)
        m.box(-4.35,3.95,0,1.0,.5,1.5,PAINT,'#10151a',.2,(0,0,28)); [m.box(-2+i*1.1,3.7,1.72,.42,.42,.1,GLOW,SO,.08,glow=1.2) for i in range(5)]; m.box(0,2.55,1.78,6.5,.24,.06,PAINT,EM,.02); m.box(1.5,3.4,1.84,1.7,1.0,.08,PANEL,'#c9d2d6',.04)
        for x,z in((-3.4,0),(3,2),(3,-2)): m.cyl(x,.9,z,.14,1.6,STEEL,MD,.02); m.box(x,.12,z,1.1,.22,1.1,STEEL,DK,.05); m.bar((x+.7,1.7,z),(x,.7,z),.07,STEEL,MD)
        m.cut([(0,0),(3.2,0),(3.2,1.9)],2.6,1.0,PLATE,'#9aa4aa',.03,x=-1.6); K.add('shuttle',m,edge=1.4,aor=2)
    shuttle()
    def dish():
        m=M(); m.box(0,.6,0,3.2,1.2,3.0,PANEL,'#c4d0d6',.08); m.cyl(0,2.0,0,.5,1.8,PAINT,'#8b97a0',.06); m.box(0,3.0,-.3,1.4,.9,1.0,PAINT,DK,.08)
        with m.at(0,4.0,.3,(52,0,14)):
            pr=[(0,0),(1.2,.13),(2.3,.5),(3.2,1.02)]; m.turn(pr+[(3.26,1.06)]+[(r*.985,y+.07) for r,y in pr[::-1]],seg=40,mat=PAINT,col=WH,wear=0); [m.bar((3.0*cos(t),.95,3.0*sin(t)),(0,3.1,0),.045,STEEL,DK,6) for t in(.5,2.6,4.7)]; m.cyl(0,3.1,0,.22,.5,PAINT,EM,.05); [m.tube([(r*cos(t),y-.09,r*sin(t)) for r,y in pr],.05,STEEL,MD,6) for t in np.linspace(0,2*pi,9)[:-1]]
        win(m,-.7,.75,1.5,.7,.4); m.box(.8,.6,1.52,.8,1.0,.06,PAINT,EM,.02); drift(m,1.6,1.3,1.2,.4,.7,7); K.add('dish',m,edge=1.2,aor=1.6)
    dish()
    def hut():
        m=M(); m.box(0,1.5,0,5.2,2.8,3.4,PANEL,'#b9c6cd',.10); m.box(0,3.0,0,5.6,.24,3.8,PAINT,DK,.05); win(m,-1.4,1.8,1.7,1.2,.7); win(m,.4,1.8,1.7,1.2,.7); m.box(1.9,1.2,1.72,1.0,2.1,.08,PAINT,EM,.04); m.box(1.9,1.7,1.77,.5,.4,.03,GLOW,SO,.02,glow=.9); m.box(1.9,2.5,1.95,.5,.12,.4,PAINT,DK,.02); m.box(1.9,2.42,1.95,.36,.05,.26,GLOW,'#ffe2b0',.01,glow=2.2)
        m.cyl(-1.6,3.6,-.6,.45,1.0,STEEL,MD,.05); m.box(.6,3.45,-.4,1.8,.7,1.2,PANEL,'#8b97a0',.05); [m.cyl(.2+i*.8,3.84,-.4,.3,.1,STEEL,DK,.02) for i in range(2)]; m.bar((2.2,3.1,-1.2),(2.2,6,-1.2),.04,STEEL,DK); m.ball(2.2,6.05,-1.2,.07,GLOW,'#ff3a2a',8,2); [m.box(-2.2+i*.5,.12,1.95,.42,.24,.3,CONC,'#ffffff',.03) for i in range(4)]; m.box(-2.3,.55,2.0,.6,.7,.5,PAINT,'#5d6b3a',.05); m.cyl(-1.6,.5,2.1,.28,.9,PAINT,'#3f6f86',.04); drift(m,-2.6,1.0,1.0,.7,1.2,8); K.add('hut',m,edge=1.0,aor=1.4)
    hut()
    def pipes():
        m=M(); [pipe(m,[(-8,y,z),(8,y,z)],r,PAINT,c) for y,z,r,c in((1.5,0,.26,'#9aa4aa'),(1.45,.62,.17,EM),(2.05,.3,.2,'#c9d2d6'))]
        for x in(-6,-2,2,6): m.box(x,.12,.3,.7,.24,1.6,CONC,'#ffffff',.04); [m.box(x,.75,z,.12,1.3,.12,STEEL,DK,.02) for z in(-.4,1.0)]; m.box(x,1.2,.3,.16,.14,1.6,STEEL,DK,.02); m.box(x,1.78,.3,.12,.1,.9,STEEL,DK,.02)
        m.cyl(-3.4,1.5,0,.42,.5,PAINT,HZ,.06,(0,0,90)); m.turn([(.28,-.03),(.34,-.03),(.34,.03),(.28,.03)],-3.4,2.1,0,20,PAINT,'#d6453f'); m.cyl(-3.4,1.95,0,.04,.4,STEEL,DK,.01); pipe(m,[(4,1.45,.62),(4,.1,.9)],.12,PAINT,EM,False); [m.turn([(0,-.5*k),(.03,-.25),(.07,0)][::1],x,1.24,0,6,ICE,wear=0) for x,k in((-7,.8),(-5,1),(-4.6,.6),(0,1),(.5,.5),(3,.9),(7,.7))]; K.add('pipes',m,edge=1.6,aor=1)
    pipes()
    def fence():
        m=M(); [m.box(x,1.0,0,.10,2.0,.10,STEEL,MD,.02) for x in(-4,-2,0,2,4)]; [m.box(0,y,0,8,.06,.06,STEEL,MD,.01) for y in(.2,1.9)]
        for i in range(26): x=-3.9+i*.31; m.bar((x,.2,0),(x+.5 if x<3.4 else 4,1.9,0),.012,STEEL,MD,4); m.bar((x+.5 if x<3.4 else 4,.2,0),(x,1.9,0),.012,STEEL,MD,4)
        m.box(-1,1.2,.08,1.0,.7,.03,PAINT,HZ,.01); m.cut([(-.26,-.2),(.26,-.2),(0,.24)],.1,.02,PAINT,BK,.004,x=-1,y=1.2); drift(m,2,.2,2.4,.35,.6,9); K.add('fence',m,aor=.5)
    fence()
    def loader():
        m=M(); m.box(0,1.1,0,3.6,1.0,1.8,PAINT,HZ,.08); m.box(-1.1,2.2,0,1.3,1.4,1.6,PANEL,HZ,.08); m.box(-.42,2.35,0,.06,.9,1.3,PAINT,'#182026',.02); m.box(.9,1.8,0,1.4,.5,1.4,PANEL,'#46525c',.06)
        for x in(-1.2,1.2):
            for z in(-1.05,1.05): m.turn([(.45,-.24),(.7,-.24),(.78,-.16),(.78,.16),(.7,.24),(.45,.24)],x,.78,z,26,RUBBER,'#4a4d50',(90,0,0)); m.cyl(x,.78,z*1.02,.42,.5,PAINT,WH,.06,(90,0,0),18)
        for z in(-.8,.8): m.tube([(.2,2.0,z),(1.6,2.9,z),(3.0,1.5,z)],.13,PAINT,HZ,10); m.bar((.6,1.4,z),(1.9,2.4,z),.08,STEEL,'#c8ccd0')
        m.cut([(2.9,.5),(3.9,.35),(3.4,1.0),(3.1,1.9),(2.9,1.9)],0,2.4,PLATE,'#9aa4aa',.06); lamp(m,-.5,3.0,.6,.12); lamp(m,-.5,3.0,-.6,.12); m.cyl(-1.1,3.0,0,.12,.2,GLOW,EM,.03,glow=2); drift(m,3.4,0,1.5,.8,1.6,10); K.add('loader',m,edge=1,aor=1.2)
    loader()
    def beacon(): m=M(); m.box(0,.08,0,.9,.16,.9,PAINT,HZ,.04); m.cyl(0,.3,0,.2,.3,STEEL,DK,.03); m.ball(0,.5,0,.18,GLOW,'#7fd8ff',14,2.4,(1,.8,1)); K.add('beacon',m,aor=.4)
    beacon()
    def barrels(): m=M(); [m.cyl(x,.48+y,z,.3,.94,PAINT,c,.04,(0,0,rz)) or [m.turn([(.3,-.02),(.325,0),(.3,.02)],x,.48+y+d,z,20,PAINT,c) for d in(-.18,.18) if not rz] for x,y,z,c,rz in((-.7,0,0,EM,0),(0,0,.1,'#3f6f86',0),(.68,0,-.1,EM,0),(-.35,.95,0,WH,0),(1.5,-.18,.4,'#3f6f86',90))]; m.box(-2.0,.4,.1,1.1,.8,.9,PLATE,'#8f989e',.04); m.box(-2.0,1.05,0,.8,.5,.7,PAINT,'#5d6b3a',.04); drift(m,.3,.7,1.6,.24,.5,11); K.add('barrels',m,aor=.7)
    barrels()
    def crane():
        m=M(); [m.bar((s*1.6,0,t*1.6),(s*.7,16,t*.7),.2,PAINT,HZ,10) for s in(-1,1) for t in(-1,1)]
        for i in range(8):
            y=i*2; k=1.6-.9*y/16; k2=1.6-.9*(y+2)/16
            for s in(-1,1): f=1 if i%2 else -1; m.bar((-f*k,y,s*k),(f*k2,y+2,s*k2),.08,PAINT,HZ,6); m.bar((s*k,y,-f*k),(s*k2,y+2,f*k2),.08,PAINT,HZ,6)
        m.box(0,16.6,0,2.2,1.5,2.2,PANEL,'#c4d0d6',.1); win(m,0,16.7,1.1,1.4,.6); m.truss(-6,15,18.0,0,1.1,1.1,PAINT,HZ,.09,1.4); m.box(-5,17.2,0,2.4,1.6,1.6,CONC,'#ffffff',.08); m.bar((0,17.4,0),(0,21.5,0),.16,PAINT,HZ); m.bar((0,21.4,0),(14,18.6,0),.05,STEEL,DK,6); m.bar((0,21.4,0),(-5.5,18.6,0),.05,STEEL,DK,6); m.bar((10,17.4,0),(10,9.5,0),.04,STEEL,DK,6); m.box(10,9.2,0,.8,.7,.5,PAINT,EM,.06); m.ball(15,18.8,0,.14,GLOW,'#ff3a2a',10,2.2); m.ball(0,21.6,0,.14,GLOW,'#ff3a2a',10,2.2); K.add('crane',m,edge=2,aor=2)
    crane()
    K.save('public/mdl/z0')
# ================================================================= CRATER FIELD
def crater():
    K=Pack()
    for i in range(3): m=M(); r=np.random.default_rng(i+3); [m.rock(r.uniform(-3,3),r.uniform(.2,.8),r.uniform(-1.5,1.5),(r.uniform(1.2,2.6),r.uniform(1,2.6),r.uniform(1,2)),300+i*9+j,CLIFF if j%2 else ROCK,'#e8dccf',4,18,.10) for j in range(4)]; [m.rock(r.uniform(-4.5,4.5),.1,r.uniform(1,3),(.5,.4,.5),330+i*9+j,ROCK,'#e8dccf',2,12,.1) for j in range(6)]; K.add(f'crag{i}',m,aor=1.8)
    def meteor():
        m=M(); m.rock(0,1.6,0,(2.6,2.4,2.3),350,ROCK,'#8a7466',5,24,.13)
        for i in range(12): t=2*pi*i/12; m.rock(4.2*cos(t),.05,2.8*sin(t),(1.1,.6,.9),370+i,SNOW if i%3 else ROCK,'#ffffff',2,8,.1)
        K.add('meteor',m,aor=2)
    meteor()
    def rig():
        m=M(); m.box(0,.9,0,7,.5,5,PLATE,'#a08c62',.06); [m.cyl(x,.4,z,.35,.9,STEEL,DK,.05) for x in(-3,3) for z in(-2,2)]; [m.bar((s*1.5,1.1,t*1.5),(s*.4,11,t*.4),.15,PAINT,'#c9a24a',10) for s in(-1,1) for t in(-1,1)]
        for i in range(6):
            y=1.1+i*1.65;k=1.5-1.1*(y-1.1)/9.9;k2=1.5-1.1*(y+.55)/9.9;f=1 if i%2 else -1
            for s in(-1,1): m.bar((-f*k,y,s*k),(f*k2,y+1.65,s*k2),.06,PAINT,'#c9a24a',6); m.bar((-k,y,s*k),(k,y,s*k),.06,PAINT,'#c9a24a',6)
        m.box(0,11.2,0,1.4,.5,1.4,STEEL,DK,.05); m.cyl(0,5,0,.18,11,STEEL,'#aab2b8',.03); m.cyl(0,3.6,0,.55,1.0,PAINT,EM,.08); m.box(-2.3,2.1,.6,1.8,1.9,2.2,PANEL,'#c4b79a',.07); win(m,-2.3,2.4,1.72,1.0,.6,'#ffd98a'); m.box(2.3,1.9,-.4,1.7,1.4,2.6,PANEL,'#8b7a5a',.06); m.cyl(2.3,3.1,-.4,.22,1.4,RUST,'#ffffff',.04); rail(m,-3.4,3.4,1.15,2.45,.9); ladder(m,1.0,1.1,10.8,1.0); [m.cyl(3.0-.36*(i%4),1.45+.3*(i//4),1.6,.13,1.8,STEEL,MD,.02,(90,0,0)) for i in range(8)]; m.ball(0,11.6,0,.12,GLOW,'#ff3a2a',10,2.2); lamp(m,1.2,6,1.0,.2,'#ffd9a0',(90,0,0),2.4); drift(m,-3,2.6,2,.6,1,41); K.add('rig',m,edge=1.3,aor=1.6)
    rig()
    def wreck():
        m=M()
        with m.at(0,.55,0,(8,0,14)):
            m.cut([(-3,0),(2.6,0),(3.4,.8),(2.6,1.9),(.6,2.0),(.4,1.5),(-3,1.5)],0,2.2,RUST,'#d8c0a0',.08); m.box(-1.6,1.9,0,1.8,.7,1.8,CORR,'#8d6a48',.05); [m.turn([(.4,-.2),(.62,-.2),(.68,-.1),(.68,.1),(.62,.2),(.4,.2)],x,.1,1.25,22,RUBBER,'#4a4d50',(90,0,0)) for x in(-2,.2,2.2)]; m.box(1.4,1.55,1.12,.8,.5,.05,PAINT,'#101418',.02); [m.bar((-2.8+i*.7,2.2,.9),(-2.8+i*.7,3.1,.9),.05,RUST,'#ffffff',6) for i in range(5)]; m.bar((-2.8,3.1,.9),(0,3.1,.9),.05,RUST,'#ffffff',6); m.tube([(1.6,2,0),(1.9,3.2,.1),(1.5,4.0,.3)],.05,RUST,'#ffffff',8)
        m.turn([(.4,-.2),(.62,-.2),(.68,-.1),(.68,.1),(.62,.2),(.4,.2)],4.2,.25,1.4,22,RUBBER,'#4a4d50',(12,0,0)); drift(m,-2,1.0,3.0,.9,1.5,42); drift(m,2.8,-.6,2,1.1,1.6,43); K.add('wreck',m,edge=1,aor=1.3)
    wreck()
    def mast():
        m=M(); [m.bar((1.0*cos(t),0,1.0*sin(t)),(0,3.4,0),.06,PAINT,'#c9a24a',8) for t in(.5,2.6,4.7)]; m.bar((0,2,0),(0,8.4,0),.07,STEEL,MD); m.box(0,3.6,.1,.8,.9,.4,PANEL,'#c4b79a',.04); m.box(0,3.7,.32,.4,.3,.03,GLOW,'#7dffb0',.01,glow=1.2); m.cut([(-1.5,-.5),(1.5,-.5),(1.5,.5),(-1.5,.5)],0,.06,PAINT,'#16283a',.01,y=5.6,r=(-28,0,0)); [m.box(-1.2+i*.48,5.6,.05,.02,1.0,.06,STEEL,MD,.004,(-28,0,0)) for i in range(6)]; [m.bar((0,7.2+i*.4,0),(.8-i*.2,7.2+i*.4,0),.02,STEEL,DK,6) for i in range(3)]; m.ball(0,8.5,0,.08,GLOW,'#ff3a2a',8,2); drift(m,0,0,1.4,.3,1.2,44); K.add('mast',m,aor=.8)
    mast()
    def oldpipe():
        m=M(); 
        def big(a,b): a=np.array(a,float);b=np.array(b,float); m.tube([a,(a+b)/2,b],1.05,RUST,'#c8b090',28); m.tube([a,b],.96,PAINT,'#1a1613',24); [m.cyl(*(a+(b-a)*k),1.22,.22,STEEL,'#8a7a5a',.03,(0,0,90),28) for k in(.08,.5,.92)]
        big((-8,1.3,0),(-1.2,1.3,0)); big((.6,.95,.5),(7.6,1.5,-.3)); [m.box(x,.3,0,.7,.9,2.6,CONC,'#ffffff',.06) for x in(-6.6,-2.6)]; m.box(5.4,.3,0,.7,.9,2.6,CONC,'#ffffff',.06); drift(m,-.4,1.1,2,.6,1.2,45); drift(m,3,1.2,3,.4,.9,46); [m.rock(-.4+i*.4,.1,1.8+.2*i,(.3,.2,.3),47+i,ROCK,'#e8dccf',2,10,.1) for i in range(4)]; K.add('oldpipe',m,edge=1.6,aor=1.4)
    oldpipe()
    def steamer():
        m=M(); m.turn([(1.1,0),(1.0,.6),(.72,1.5),(.55,2.3),(.62,2.5),(.40,2.45),(.36,1.6)][::-1],seg=26,mat=ICE,col='#e8f4f0',wear=0); [m.turn([(.9-.12*i,-.05),(1.5-.2*i,-.12),(1.45-.2*i,.08),(.85-.12*i,.12)][::-1],0,.2+i*.6,0,22,ICE,'#ffffff',wear=0) for i in range(4)]; [m.rock(1.6*cos(t),.1,1.6*sin(t),(.5,.3,.5),380+i,ROCK if i%2 else ICE,'#e8dccf',2,10,.1) for i,t in enumerate(np.linspace(0,2*pi,9)[:-1])]; K.add('steamer',m,aor=1)
    steamer()
    def spire(): m=M(); [m.rock(x,h*.45,z,(w,h*.6,w*.9),390+i,CLIFF,'#d9c8b8',4,22,.10,r=(0,i*50,(-x)*3)) for i,(x,z,h,w) in enumerate(((0,0,11,2.2),(2.4,.6,6.5,1.5),(-2.2,.4,7.6,1.6),(1.0,1.6,4,1.3)))]; drift(m,0,1.6,4.5,.9,2,51); K.add('spire',m,aor=3)
    spire()
    K.save('public/mdl/z1')
# ================================================================= ICE BRIDGE
def bridge():
    K=Pack()
    def ctower():
        m=M(); 
        for s in(-1,1): m.cut([(-1.0,-22),(1.0,-22),(.55,16),(-.55,16)],s*4.2,1.1,PAINT,'#5f7c8c',.10); m.box(0,-3,s*4.2,2.6,3,1.8,CONC,'#ffffff',.12); [m.box(0,y,s*4.78,1.5,.24,.10,STEEL,DK,.02) for y in range(-1,16,2)]; m.box(0,8,s*4.79,.24,12,.06,GLOW,CY,.02,glow=1.0); m.turn([(.5,0),(.7,.1),(.7,.5),(.5,.6)],0,16.1,s*4.2,20,STEEL,DK)
        for y in(9.5,14.8): m.box(0,y,0,1.0,1.1,8.8,PAINT,'#5f7c8c',.10); m.box(0,y,0,1.1,.3,8.0,PANEL,'#a9c0cb',.05)
        m.truss(-.1,.1,12,0,3,7.4,PAINT,'#5f7c8c',.08); [m.turn([(0,-L),(.07,-L*.5),(.16,0)],dx,9.0,z,7,ICE,wear=0) for dx,z,L in((.3,-2,1.6),(-.2,-1,2.2),(.2,0,1.2),(-.3,1.4,1.9),(.1,2.6,1.4))]; m.ball(0,17,4.2,.2,GLOW,'#ff3a2a',10,2.2); m.ball(0,17,-4.2,.2,GLOW,'#ff3a2a',10,2.2); K.add('ctower',m,edge=2,aor=2,ground=False)
    ctower()
    def cable():   # main cable between two towers 48 m apart, with hangers
        m=M(); P=[(x,1.2+14.6*(x/24)**2,0) for x in np.linspace(-24,24,33)]; m.tube(P,.16,STEEL,'#8fa3ae',10); [m.bar((x,.2,0),(x,1.2+14.6*(x/24)**2,0),.035,STEEL,'#aebcc4',6) for x in np.arange(-22,23,2.75)]; [m.cyl(x,1.2+14.6*(x/24)**2,0,.24,.3,STEEL,DK,.03,(0,0,90)) for x in np.arange(-22,23,2.75)]; [m.turn([(0,-L),(.05,-L*.5),(.1,0)],x,1.1+14.6*(x/24)**2,0,6,ICE,wear=0) for x,L in zip(np.arange(-20,21,1.3),np.random.default_rng(1).uniform(.3,1.3,40))]; K.add('cable',m,ao=0)
    cable()
    for i in range(3):
        m=M(); r=np.random.default_rng(i+60); H=[34,26,42][i]; [m.rock(r.uniform(-3,3)*(j>0),-20+hh*.5,r.uniform(-2,2)*(j>0),(w,hh*.62,w*.9),400+i*7+j,ICE,'#e0f4ff',4,26,.10) for j,(w,hh) in enumerate(((4.6,H),(3.2,H*.72),(2.7,H*.6),(2.2,H*.45)))]; m.rock(0,-20+H*1.04,0,(3.0,1.3,2.8),420+i,SNOW,'#ffffff',4,6,.08); K.add(f'pillar{i}',m,ao=.8,aor=5,ground=False)
    def iarch():
        m=M(); a=np.linspace(-.25,pi+.25,16); 
        for i,t in enumerate(a): k=1+.5*abs(cos(t))**2; m.rock(9*cos(t),-3+13*sin(t),.6*sin(i*2.1),(2.0*k,1.9*k,2.2),430+i,ICE,'#dcf2ff',3,16,.10)
        [m.rock(9*cos(t),-3+13*sin(t)+1.7,.2,(1.9,.7,1.7),450+i,SNOW,'#ffffff',2,5,.08) for i,t in enumerate(np.linspace(.7,pi-.7,8))]; [m.turn([(0,-L),(.12,-L*.55),(.3,0)],9*cos(t)*.86,(-3+13*sin(t))*.86,.8,8,ICE,wear=0) for t,L in zip(np.linspace(.6,pi-.6,13),np.random.default_rng(5).uniform(1,3.6,13))]; K.add('iarch',m,ao=.8,aor=3,ground=False)
    iarch()
    def serac(): m=M(); r=np.random.default_rng(71); [m.rock(-5+i*1.9+r.uniform(-.4,.4),r.uniform(.5,1.6),r.uniform(-1,1),(r.uniform(.9,1.5),r.uniform(1.2,2.8),r.uniform(.8,1.4)),470+i,ICE,'#e6f6ff',4,22,.06,r=(r.uniform(-12,12),r.uniform(0,90),r.uniform(-16,16))) for i in range(7)]; drift(m,0,1.4,6,.5,1.2,72); K.add('serac',m,aor=1.6)
    serac()
    def railing(): m=M(); [m.box(x,.62,0,.14,1.3,.14,PAINT,'#5f7c8c',.02) for x in(-6,-3,0,3,6)]; [m.tube([(x0+u*3,1.18-.16*sin(u*pi) if k else .66-.13*sin(u*pi),0) for u in np.linspace(0,1,7)],.035,STEEL,'#aebcc4',6) for x0 in(-6,-3,0,3) for k in(0,1)]; [m.turn([(0,-.45),(.03,-.2),(.06,0)],x,1.05,0,6,ICE,wear=0) for x in(-5.2,-4.1,-1.6,.8,1.9,4.6)]; m.box(-3,1.42,0,.2,.2,.2,GLOW,CY,.04,glow=1.8); m.box(3,1.42,0,.2,.2,.2,GLOW,CY,.04,glow=1.8); K.add('railing',m,aor=.5)
    railing()
    def fringe(): m=M(); r=np.random.default_rng(77); [m.turn([(0,-L),(.05*k,-L*.7),(.14*k,-L*.3),(.26*k,.1),(.2*k,.5)],x,0,r.uniform(-.25,.25),7,ICE,'#f0fbff',wear=0) for x,L,k in((-4+.2*i+r.uniform(-.08,.08),r.uniform(.5,3.4),r.uniform(.6,1.3)) for i in range(41))]; m.rock(0,.35,-.2,(4.2,.5,.5),490,ICE,'#ffffff',4,10,.10); K.add('fringe',m,ao=0)
    fringe()
    def shelter(): m=M(); m.box(0,1.2,0,3.6,2.3,2.4,PANEL,'#a9c0cb',.10); m.box(0,2.45,0,3.9,.2,2.8,PAINT,'#3d5868',.05); win(m,-.6,1.5,1.2,1.3,.6,'#c8f2ff',1.1); m.box(1.1,1.05,1.22,.8,1.8,.06,PAINT,EM,.03); m.bar((-1.4,2.5,0),(-1.4,5,0),.04,STEEL,DK); m.ball(-1.4,5.05,0,.08,GLOW,'#ff3a2a',8,2); [m.cyl(1.0,2.8,-.4,.2,.7,RUST,'#ffffff',.03)]; drift(m,-1.8,.8,1.2,.6,1.0,73); [m.turn([(0,-L),(.03,-L*.4),(.08,0)],-1.7+i*.36,2.36,1.38,6,ICE,wear=0) for i,L in enumerate(np.random.default_rng(3).uniform(.2,.8,10))]; K.add('shelter',m,edge=1,aor=1.2)
    shelter()
    K.save('public/mdl/z2')
# ================================================================= DRONE RIDGE
def ridge():
    K=Pack(); BS='#6a6470'
    for i in range(3):
        m=M(); r=np.random.default_rng(80+i)   # basalt columns
        for j in range(26):
            a=r.uniform(0,2*pi); d=r.uniform(0,1)**.6*3.4; x,z=d*cos(a),d*sin(a)*.7; h=([9,6,13][i])*(1-d/4.6)*r.uniform(.75,1.15)+.6; rad=r.uniform(.5,.72); m.turn([(rad,0),(rad,h-.08),(rad-.08,h),(0,h+r.uniform(-.1,.12))],x,-.3,z,6,ROCK,BS,(r.uniform(-3,3),r.uniform(0,60),r.uniform(-4,4)),crease=5)
        [m.rock(r.uniform(-4.5,4.5),.1,r.uniform(1,3.2),(.6,.5,.6),500+i*9+j,ROCK,BS,2,14,.1) for j in range(6)]; K.add(f'basalt{i}',m,aor=1.8)
    def relay():
        m=M(); m.box(0,.3,0,3.4,.6,3.4,CONC,'#ffffff',.08); [m.bar((s*1.2,.5,t*1.2),(s*.25,15,t*.25),.12,PAINT,'#8f3a44',8) for s in(-1,1) for t in(-1,1)]
        for i in range(9):
            y=.6+i*1.6;k=1.2-.95*(y-.5)/14.5;k2=1.2-.95*(y+1.1)/14.5;f=1 if i%2 else -1
            for s in(-1,1): m.bar((-f*k,y,s*k),(f*k2,y+1.6,s*k2),.05,PAINT,'#8f3a44',6); m.bar((s*k,y,f*k),(s*k2,y+1.6,-f*k2),.05,PAINT,'#8f3a44',6)
        for y,t,R0 in((6,40,1.0),(8.4,-50,.8),(10.6,10,1.1),(12.6,120,.7)):
            with m.at(.5*cos(np.radians(t)),y,.6,(80,0,t*.5)): m.turn([(0,0),(R0*.5,.06),(R0,.3),(R0,.42),(R0*.96,.42),(R0*.9,.34),(R0*.45,.12),(0,.08)],seg=26,mat=PAINT,col=WH); m.cyl(0,.35,0,.06,.6,STEEL,DK,.01)
        [m.bar((x*.2,14.8,0),(x*.2,18-abs(x)*.6,0),.03,STEEL,DK,6) for x in(-1,0,1)]; m.ball(0,18.1,0,.14,GLOW,'#ff3a4a',10,2.4); m.box(1.4,1.2,1.1,1.0,1.3,.9,PANEL,'#c9b7bc',.05); ladder(m,0,.6,14,1.0); K.add('relay',m,edge=1.6,aor=1.4)
    relay()
    def rack():
        m=M(); m.box(0,.2,0,7.2,.4,2.6,CONC,'#ffffff',.06); [m.box(x,3.2,z,.24,6.2,.24,PAINT,'#5a4650',.03) for x in(-3.3,0,3.3) for z in(-1.1,1.1)]; [m.box(0,y,z,7,.2,.2,PAINT,'#5a4650',.03) for y in(1.2,3.2,5.2,6.2) for z in(-1.1,1.1)]; r=np.random.default_rng(9)
        for y in(1.3,3.3,5.3):
            for x in(-2.4,-.85,.85,2.4):
                if r.random()<.3: continue
                m.ball(x,y+.62,0,.48,PAINT,WH,18,sc=(1.05,.85,.95)); m.turn([(.49,-.05),(.53,-.05),(.53,.05),(.49,.05)],x,y+.62,0,20,STEEL,DK); m.ball(x,y+.66,.44,.10,GLOW,CO,10,1.7 if r.random()<.6 else .15)
        [m.tube([(x,6.2,1.1),(x+.3,5,1.4),(x-.2,3.4,1.35),(x+.2,1.4,1.4)],.05,RUBBER,BK,8) for x in(-2.9,-.3,2.8)]; [m.box(x,6.45,1.1,.5,.12,.12,GLOW,'#ff4a5a',.02,glow=2) for x in(-3.3,0,3.3)]; m.box(3.9,.9,.6,.7,1.4,1.2,PANEL,'#c9b7bc',.05); K.add('rack',m,edge=1.2,aor=1.2)
    rack()
    def hulk():
        m=M()
        with m.at(0,.9,0,(14,20,-13)):
            m.turn([(0,-5),(1.0,-4.4),(1.8,-2),(1.9,1),(1.4,3.2),(.9,3.6)],seg=26,mat=PANEL,col='#c9b7bc',r=(0,0,90),wear=0); m.cut([(-1,0),(2.6,0),(4.2,4.4),(2.6,4.4)],0,.35,PAINT,'#8f3a44',.06,y=.8); m.cut([(-1,-6.4),(1.6,-6.4),(2.4,0),(-.8,0)],0,.3,PAINT,'#c9b7bc',.05,y=0,r=(70,0,0)); [m.box(-2.4+i*1.3,.9,1.55,.6,.6,.2,PAINT,'#15100f',.04,(35,0,0)) for i in range(4)]
        m.box(4.2,.6,1.6,1.6,.2,1.1,PANEL,'#c9b7bc',.04,(20,30,14)); m.box(-4.6,.4,2.0,1.1,.16,.8,PAINT,'#8f3a44',.03,(-10,50,8)); drift(m,2,1.2,4,.8,1.4,81); drift(m,-3,.6,2.4,.9,1.5,82); K.add('hulk',m,edge=1.2,aor=1.6)
    hulk()
    def bunker(): m=M(); m.cut([(-4,0),(4,0),(3.2,2.4),(-3.2,2.4)],0,3.6,CONC,'#c8c0c4',.12); m.box(0,1.5,1.72,4.4,.36,.5,PAINT,'#100c0e',.03); m.box(0,1.5,1.55,4.2,.18,.2,GLOW,'#ff5a4a',.01,glow=.7); m.box(0,2.5,0,6.8,.26,4,PAINT,'#5a4650',.05); m.box(-3,1.0,1.95,1.0,2.0,.12,PLATE,'#8b8088',.03); m.cyl(1.6,3.1,0,.5,1.0,STEEL,DK,.05); m.cyl(1.6,3.7,0,.8,.16,PAINT,'#8f3a44',.04); [m.box(-2.4+i*1.2,.35,2.5,1.0,.6,.6,CONC,'#ffffff',.06) for i in range(5)]; m.bar((-2,2.6,-1),(-2,6.4,-1),.05,STEEL,DK); m.ball(-2,6.5,-1,.1,GLOW,'#ff3a4a',8,2.2); drift(m,3,2.0,1.6,.5,1,83); K.add('bunker',m,edge=1.2,aor=1.4)
    bunker()
    def coil(): m=M(); m.box(0,.25,0,2.4,.5,2.4,CONC,'#ffffff',.06); m.cyl(0,2.4,0,.42,4,PAINT,'#5a4650',.05); [m.turn([(.45,-.1),(.95-.05*i,-.06),(.95-.05*i,.06),(.45,.1)],0,1+i*.5,0,26,STEEL,'#c08a5a') for i in range(7)]; m.ball(0,4.9,0,.62,STEEL,'#d8c8cc',24); m.turn([(.62,-.04),(.68,0),(.62,.04)],0,4.9,0,26,GLOW,'#ff6ab0',glow=2); m.tube([(.4,.5,.4),(1.2,.2,1.1),(3,.08,1.6)],.10,RUBBER,BK,8); K.add('coil',m,aor=1)
    coil()
    def spool(): m=M(); m.cyl(0,1.0,0,.55,1.2,RUBBER,'#3a3438',.04,(90,0,0)); [m.cyl(0,1.0,z,1.0,.12,PAINT,'#8f3a44',.03,(90,0,0),28) for z in(-.65,.65)]; m.box(2,.5,0,1.4,1,1.2,PLATE,'#8b8088',.04); m.box(2.1,1.3,0,.9,.6,.8,PAINT,'#5a4650',.04); m.rock(-1.4,.1,.6,(.6,.5,.5),520,ROCK,BS,3,14,.1); K.add('spool',m,aor=.8)
    spool()
    K.save('public/mdl/z3')
# ================================================================= POLAR DOME
def dome():
    K=Pack(); GD='#d9b45a'; CR='#cfd6cf'
    def wall():
        m=M(); m.cut([(-7,0),(7,0),(7,6.5),(5.5,8),(-5.5,8),(-7,6.5)],0,1.6,CONC,'#ffffff',.18); [m.cut([(-1.8,1),(1.8,1),(1.8,5.4),(1.1,6.4),(-1.1,6.4),(-1.8,5.4)],.86,.14,PANEL,CR,.05,x=x) for x in(-4.4,0,4.4)]; [m.box(x,3.2,.98,.4,3.8,.08,GLOW,GD,.03,glow=1.1) for x in(-4.4,0,4.4)]; [m.cut([(-.5,0),(.5,0),(.3,9),(-.3,9)],.5,1.8,PAINT,'#66706a',.10,x=x) for x in(-7,-2.2,2.2,7)]; m.box(0,8.2,0,14.4,.6,2.2,PAINT,'#66706a',.10); [m.box(-6+i*2,8.9,.8,.18,.9,.18,STEEL,DK,.02) for i in range(7)]; m.box(0,9.3,.8,12.4,.1,.1,STEEL,DK,.02); drift(m,-4,1.4,3.4,1.0,1.2,91); drift(m,4,1.4,3,.8,1.1,92); K.add('wall',m,edge=1.5,aor=2)
    wall()
    def rib():
        m=M(); a=np.linspace(0,pi,25); R0,R1=19,20.6; pts=[(R1*cos(t),R1*sin(t)*.86) for t in a]+[(R0*cos(t),R0*sin(t)*.86) for t in a[::-1]]; m.cut(pts,0,1.4,PAINT,'#66706a',.12); [m.box(20.0*cos(t),20.0*sin(t)*.86,.72,.5,.5,.2,GLOW,GD,.05,(0,0,np.degrees(t)),1.8) for t in np.linspace(.12,pi-.12,14)]; [m.box(19.8*cos(t),19.8*sin(t)*.86,0,2.2,.7,1.8,STEEL,DK,.06,(0,0,np.degrees(t))) for t in a[2:-2:4]]; [m.box(s*19.8,.9,0,3.4,2,3,CONC,'#ffffff',.14) for s in(-1,1)]; K.add('drib',m,edge=2,aor=2)
    rib()
    def hexes():
        m=M(); r=np.random.default_rng(93)
        for i in range(-3,4):
            for j in range(4):
                if r.random()<.12: continue
                x=i*3.1; y=1.8+j*3.6+(i%2)*1.8; h=[(1.75*cos(k*pi/3),1.75*sin(k*pi/3)) for k in range(6)]; m.cut(h,0,.22,PAINT,'#7a857e',.04,x=x,y=y,holes=[[(a*.84,b*.84) for a,b in h]]); 
                if r.random()<.8: m.cut([(a*.84,b*.84) for a,b in h],-.02,.05,ICE,'#e8ffe8',.01,x=x,y=y)
                if r.random()<.25: m.cut([(a*.3,b*.3) for a,b in h],.06,.08,GLOW,GD,.01,1.2,x=x,y=y)
        K.add('hexes',m,edge=2.5,ao=.5,aor=1)
    hexes()
    def stackv():
        m=M(); m.turn([(2.2,0),(2.0,.8),(1.5,3),(1.25,6),(1.3,8.6),(1.55,9.6),(1.45,9.7),(1.1,9.0)][::-1],seg=30,mat=PANEL,col=CR); [m.turn([(k,-.12),(k+.18,-.12),(k+.18,.12),(k,.12)],0,y,0,30,STEEL,DK) for y,k in((1,1.95),(3.4,1.43),(6,1.25),(8.4,1.28))]; m.turn([(0,9.0),(1.1,9.0)][::-1],seg=20,mat=GLOW,col='#ff9a4a',glow=1.4); [pipe(m,[(1.9*cos(t),.4,1.9*sin(t)),(3.2*cos(t),.5,3.2*sin(t)),(3.2*cos(t),0,3.2*sin(t))],.2,PAINT,'#66706a',False) for t in(.4,1.2,2.0,2.8)]; ladder(m,0,.4,9,1.6); drift(m,1.5,1.8,1.8,.6,1,94); K.add('stackv',m,edge=1.4,aor=1.6)
    stackv()
    def heater():
        m=M(); m.box(0,.3,0,2.8,.6,2.8,CONC,'#ffffff',.08); m.cyl(0,2.6,0,.9,4.0,GLOW,'#ff8a3c',.08,seg=22,glow=.9); [m.box(1.02*cos(t),2.6,1.02*sin(t),.14,4.2,.34,PAINT,'#66706a',.03,(0,-np.degrees(t),0)) for t in np.linspace(0,2*pi,13)[:-1]]; [m.turn([(.95,-.12),(1.2,-.12),(1.2,.12),(.95,.12)],0,y,0,26,STEEL,DK) for y in(.8,2.6,4.4)]; m.turn([(0,5.6),(.4,5.4),(1.2,4.8),(1.2,4.6)][::-1],seg=26,mat=PAINT,col='#66706a'); m.ball(0,5.7,0,.16,GLOW,GD,10,2); K.add('heater',m,aor=1)
    heater()
    def snowgun(): m=M(); m.box(0,.7,0,2.2,.5,1.6,PAINT,'#66706a',.06); [m.turn([(.2,-.14),(.4,-.14),(.45,0),(.4,.14),(.2,.14)],x,.44,z,18,RUBBER,'#4a4d50',(90,0,0)) for x in(-.8,.8) for z in(-.8,.8)]; m.cyl(0,1.4,0,.2,1.0,STEEL,DK,.03); m.cyl(-.2,2.3,0,.75,2.2,PAINT,GD,.10,(0,0,72),28); m.cyl(-1.15,2.0,0,.62,.3,PAINT,BK,.03,(0,0,72),24); [m.box(-1.32,1.95,0,.05,1.1,.1,STEEL,MD,.01,(60*i,0,-18)) for i in range(3)]; drift(m,0,.9,1.8,.3,.7,95); K.add('snowgun',m,aor=.8)
    snowgun()
    def train():
        m=M(); 
        for s in(-1,1): m.box(0,.14,s*.9,18,.14,.12,RUST,'#ffffff',.02)
        [m.box(-8.6+i*.9,.05,0,.34,.14,2.8,ROCK,'#8a7a6a',.03) for i in range(20)]
        with m.at(-.5,0,0,(0,0,3)):
            m.box(0,1.2,0,7.4,.5,2.2,RUST,'#c8b8a8',.05); m.box(-1.4,2.6,0,4.2,2.4,2.1,CORR,'#8d7a5a',.06); [m.box(-2.8+i*1.3,2.8,1.07,.8,.8,.05,PAINT,'#12100e',.03) for i in range(3)]; m.cyl(2.2,2.3,0,.95,2.6,RUST,'#d8c8b8',.08,(0,0,90),26); m.cyl(2.8,3.6,0,.22,1.0,RUST,'#ffffff',.03); [m.turn([(.2,-.08),(.5,-.08),(.58,0),(.5,.08),(.2,.08)],x,.72,s*.95,20,RUST,'#c0b0a0',(90,0,0)) for x in(-2.8,-1.4,1.4,2.8) for s in(-1,1)]
        drift(m,-4,.6,3.4,1.8,1.9,96); drift(m,4.4,.8,2.6,1.2,1.7,97); K.add('train',m,edge=1.2,aor=1.4)
    train()
    def lamps(): m=M(); m.box(0,.12,0,.7,.24,.7,CONC,'#ffffff',.04); m.cut([(-.14,0),(.14,0),(.09,4.6),(-.09,4.6)],0,.24,PAINT,'#66706a',.03); m.tube([(0,4.5,0),(0,5.1,.2),(0,5.3,.9),(0,5.1,1.3)],.07,PAINT,'#66706a',10); m.turn([(0,.16),(.2,.14),(.42,-.1),(.38,-.1)][::-1],0,5.05,1.35,18,PAINT,DK); m.ball(0,4.95,1.35,.2,GLOW,GD,14,2.8); K.add('lampd',m,aor=.6)
    lamps()
    def statue(): m=M(); m.box(0,.6,0,3.2,1.2,2.6,CONC,'#ffffff',.10); m.box(0,1.35,0,2.6,.3,2.0,PAINT,'#66706a',.05); m.box(0,.7,1.32,1.8,.5,.05,PAINT,GD,.02); m.ball(0,3.0,0,.95,CONC,'#ffffff',26,sc=(1,1.3,.85)); m.ball(0,4.7,.1,.72,CONC,'#ffffff',26); [m.ball(s*.52,5.3,0,.24,CONC,'#ffffff',16,sc=(1,1,.6)) for s in(-1,1)]; m.ball(0,4.5,.7,.32,CONC,'#ffffff',18,sc=(1.1,.8,.9)); [m.tube([(s*.8,3.7,0),(s*1.3,3.0,.4),(s*.5,3.0,1.0)],.26,CONC,'#ffffff',12) for s in(-1,1)]; m.ball(0,3.05,1.1,.34,GLOW,GD,16,1.8); [m.ball(s*.5,1.75,.3,.42,CONC,'#ffffff',18,sc=(.9,.8,1.4)) for s in(-1,1)]; drift(m,1,1.4,1.6,.4,.7,98); K.add('statue',m,edge=.8,aor=1.2)
    statue()
    K.save('public/mdl/z4')
if __name__!='__main__': sys.argv=['','none']
W=sys.argv[1] if len(sys.argv)>1 else 'all'
for n,f in dict(z0=base,z1=crater,z2=bridge,z3=ridge,z4=dome).items():
    if W in('all',n): f()
