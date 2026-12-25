# Aurora Hauler. Produced by Jack Orville Rose Jr. The five great machines and the loose hook. They face -x, toward the rover.
import sys; sys.path.insert(0,'tools'); from kit import *
from models_core import lamp,DK,MD,WH,HZ,CO,EM,IC,BK
from models_sets import rail,ladder,win,pipe
sin,cos,pi=np.sin,np.cos,np.pi; K=Pack(); DG='#59646c'
def eye(m,x,y,z,r,rot=(0,0,90),c=CO,g=2.0): m.turn([(r*1.5,-.3*r),(r*1.5,.1*r),(r*1.2,.25*r),(r*1.05,.1*r)][::1],x,y,z,28,STEEL,DK,rot); m.turn([(r*1.05,.0),(r*.7,.16*r),(0,.22*r)],x,y,z,26,GLOW,c,rot,g); m.turn([(r*1.55,-.4*r),(r*1.7,-.3*r),(r*1.7,.0),(r*1.5,.12*r)],x,y,z,28,PAINT,HZ,rot)
# ---- THE GANTRY: legs, beam, travelling cab, hook, and the cab's front for the last phase
def gantry():
    m=M() # beam, 30 m, centre origin
    m.truss(-16,16,0,-1.5,1.9,1.1,PAINT,HZ,.13,1.9); m.truss(-16,16,0,1.5,1.9,1.1,PAINT,HZ,.13,1.9)
    for z in(-1.5,1.5): m.box(0,-1.15,z,32,.16,.5,STEEL,'#aab2b8',.03); m.box(0,1.3,z,32,.10,1.0,PLATE,'#9aa4aa',.02)
    for x in np.arange(-14,15,4): m.box(x,0,0,.5,.5,3.0,PAINT,DG,.05); m.box(x,1.65,2.05,.5,.2,.14,GLOW,'#ffb469',.03,glow=2)
    rail(m,-16,16,1.35,2.0,.9); m.box(0,.0,2.12,7,1.1,.08,PAINT,'#2c353e',.03); [m.cut([(-.35,-.45),(.05,-.45),(.45,.45),(.05,.45)],2.18,.05,PAINT,HZ,.008,x=-3+i*.75) for i in range(9)]; [m.box(s*16.1,0,0,.5,2.6,4.4,PAINT,DG,.08) for s in(-1,1)]; K.add('g_beam',m,edge=2,ground=False,aor=1.4)
    m=M() # leg, top at origin, 11 m down, bends at knee drawn as one
    m.box(0,-.4,0,1.6,1.4,1.6,PAINT,DG,.12); m.cyl(0,-.4,0,.62,1.9,STEEL,MD,.06,(90,0,0),24); m.cut([(-.6,-.8),(.6,-.8),(.45,-5.4),(-.45,-5.4)],0,.95,PAINT,HZ,.08); m.box(0,-3,.5,.5,3.6,.06,PANEL,WH,.02); m.cyl(0,-5.7,0,.62,1.5,STEEL,DK,.06,(90,0,0),24); m.cyl(0,-5.7,0,.40,1.7,PAINT,EM,.05,(90,0,0),20); m.cut([(-.5,-5.9),(.5,-5.9),(.7,-9.6),(-.7,-9.6)],0,1.0,PAINT,HZ,.08)
    for s in(-1,1): m.cyl(s*.62,-3.4,0,.12,3.4,STEEL,'#c8ccd0',.02); m.cyl(s*.62,-2.0,0,.19,1.6,PAINT,DK,.03); pipe(m,[(s*.4,-5.0,.6),(s*.75,-5.7,.75),(s*.5,-6.6,.62)],.07,RUBBER,BK,False)
    m.cut([(-1.5,-10.6),(1.5,-10.6),(1.2,-9.8),(.6,-9.4),(-.6,-9.4),(-1.2,-9.8)],0,2.2,PAINT,DG,.12); [m.box(-1.2+i*.6,-10.7,0,.3,.3,2.3,STEEL,DK,.04) for i in range(5)]; [m.box(0,-7+.0-i*.5,.52,.9,.22,.05,PAINT,BK,.01,(0,0,18)) for i in range(4)]; K.add('g_leg',m,edge=1.4,ground=False,aor=1.2)
    m=M() # cab, origin at its eye line
    m.cut([(-1.5,-.9),(-1.1,-1.3),(1.3,-1.3),(1.6,-.8),(1.6,.9),(1.2,1.25),(-.9,1.25),(-1.5,.5)],0,2.6,PANEL,HZ,.12); m.cut([(-1.62,-.55),(-1.5,-.7),(-1.36,.42),(-1.1,.85),(-1.2,.95),(-1.62,.42)],0,2.1,PAINT,'#10181e',.04); m.box(.3,1.5,0,2.2,.5,1.8,PAINT,DG,.06); [m.cyl(x,1.95,z,.26,.6,STEEL,DK,.03,(90,0,0),18) for x in(-.4,1.0) for z in(-1.4,1.4)]
    for z in(-1.32,1.32): win(m,.1,.15,z+(.0 if z>0 else 0),1.5,.8,'#ffcf8a',.9); m.box(.2,-.8,z,2.2,.3,.05,PAINT,BK,.01); [m.box(-.6+i*.5,-.8,z*1.01,.22,.31,.06,PAINT,HZ,.01,(0,0,20)) for i in range(4)]
    eye(m,-1.45,-.95,.0,.26); [lamp(m,-1.5,.9,z,.2,'#ffd9a0',(0,0,90),2.6) for z in(-.8,.8)]; m.cyl(.9,-1.5,0,.5,.5,STEEL,DK,.06); m.turn([(.35,-.03),(.2,.02)][::-1],.9,-1.77,0,18,GLOW,EM,(180,0,0),1.6); m.cyl(1.0,1.9,-.5,.1,.9,STEEL,DK,.02); K.add('g_cab',m,edge=1,ground=False,aor=1)
    m=M(); m.box(0,.4,0,1.0,.9,.9,PAINT,HZ,.08); m.cyl(0,.4,0,.4,1.0,STEEL,DK,.05,(90,0,0),22); m.box(0,-.25,0,2.6,.24,1.8,PLATE,'#46525c',.05); [m.box(s*1.2,-.5,t*.8,.16,.4,.16,PAINT,EM,.03) for s in(-1,1) for t in(-1,1)]; m.box(0,-.4,0,1.6,.08,1.0,GLOW,IC,.02,glow=1.2); K.add('g_mag',m,ground=False,aor=.7)
gantry()
def auger():
    m=M() # drill head pointing -x
    m.turn([(0,-2.1),(.25,-1.75),(.95,-.35),(1.15,.1),(1.15,.55),(.9,.75)],seg=36,mat=STEEL,col='#8a939a',r=(0,0,90))
    for k in range(3):
        P=[]; 
        for t in np.linspace(0,2.6*pi,46): u=t/(2.6*pi); r=.16+1.08*u; x=-2.0+2.1*u; P.append((x,r*cos(t+k*2.094),r*sin(t+k*2.094)))
        m.tube(P,[.05+.13*min(1,i/20) for i in range(46)],STEEL,HZ,7); [m.cut([(-.02,0),(.28,.0),(.1,.3)],0,.12,STEEL,'#dfe6ea',.02,x=p[0],y=0,r=None) if False else m.ball(*p,.10,STEEL,'#e8eef2',8) for p in P[8::5]]
    m.cyl(.85,0,0,1.0,.5,PAINT,DG,.08,(0,0,90),32); [eye(m,.35,1.02*cos(t),1.02*sin(t),.16,(np.degrees(t),0,0),CO,2.2) for t in(.5,-.5,2.4,-2.4)]; K.add('a_head',m,ground=False,aor=.8)
    for n,g in(('a_seg',0),('a_weak',1)):
        m=M(); m.cyl(0,0,0,.86,.72,PANEL,'#b7a888' if not g else '#d9c69a',.12,(0,0,90),32); [m.turn([(.84,-.07),(.98,-.05),(.98,.05),(.84,.07)],x,0,0,32,STEEL,DK,(0,0,90)) for x in(-.33,.33)]; m.cyl(0,0,0,.6,1.1,RUBBER,'#3a3d40',.08,(0,0,90),24)
        for i in range(8):
            t=2*pi*i/8
            with m.at(r=(np.degrees(t),0,0)): m.cut([(-.22,.84),(.22,.84),(.34,1.18),(.05,1.05)],0,.12,STEEL,HZ if i%2 else '#dfe6ea',.03)
            if g: m.ball(0,.86*cos(t+.39),.86*sin(t+.39),.17,GLOW,CO,12,2.2)
        K.add(n,m,ground=False,aor=.5)
auger()
def saw(name,R0,n,c):
    m=M(); P=[]; 
    for i in range(n): a=2*pi*i/n; b=2*pi*(i+.72)/n; P+=[(R0*.88*cos(a),R0*.88*sin(a)),(R0*cos(b),R0*sin(b))]
    h=[[(R0*.62*cos(2*pi*k/5)+R0*.12*cos(t),R0*.62*sin(2*pi*k/5)+R0*.12*sin(t)) for t in np.linspace(0,2*pi,13)[:-1]] for k in range(5)]
    m.cut(P,0,.12,STEEL,'#d5dde2',.03,holes=h); m.cyl(0,0,0,R0*.32,.42,PAINT,c,.05,(90,0,0),28); m.cyl(0,0,0,R0*.14,.6,STEEL,DK,.03,(90,0,0),18); [m.cyl(R0*.24*cos(t),R0*.24*sin(t),.21,.05,.08,STEEL,MD,.01,(90,0,0),8) for t in np.linspace(0,2*pi,7)[:-1]]; m.turn([(R0*.42,-.02),(R0*.46,-.02),(R0*.46,.02),(R0*.42,.02)],0,0,.07,32,PAINT,CO,(90,0,0)); K.add(name,m,ground=False,aor=.5)
saw('s_blade',1.75,22,HZ)
def shear():
    m=M(); m.cut([(-3.4,-.6),(-2.6,-1.4),(2.8,-1.4),(3.8,-.3),(3.6,1.2),(2.2,1.9),(-2.4,1.9),(-3.4,.8)],0,3.0,PANEL,'#a9c0cb',.16); m.cut([(-3.5,-.3),(-3.0,-.9),(-2.7,.4),(-3.1,.7),(-3.5,.5)],0,2.4,PAINT,'#0e171d',.05); [m.box(-1.6+i*1.2,.4,1.52,.8,.6,.06,PAINT,'#3d5868',.03) for i in range(4)]; [m.box(-1.6+i*1.2,.4,1.56,.6,.4,.05,GLOW,'#c8f2ff',.02,glow=.8) for i in range(4)]
    m.box(0,-1.0,1.55,5.4,.3,.08,PAINT,HZ,.02); [m.box(-2.4+i*.7,-1.0,1.57,.34,.31,.09,PAINT,BK,.01,(0,0,24)) for i in range(8)]
    for x in(-2,2): m.box(x,2.5,0,.7,1.4,1.0,PAINT,'#5f7c8c',.08); m.cyl(x,3.2,0,.62,.4,STEEL,MD,.05,(90,0,0),28); m.cyl(x,3.2,0,.2,.8,STEEL,DK,.03,(90,0,0))
    m.cyl(0,-1.4,0,1.0,.6,STEEL,DK,.08,seg=30); m.turn([(0,-.35),(.6,-.28),(.85,-.05),(.85,.05)][::1],0,-1.75,0,30,GLOW,CO,None,2.0); m.turn([(.86,-.18),(1.12,-.18),(1.12,.14),(.86,.14)],0,-1.75,0,32,PAINT,HZ); [m.cyl(3.0,1.6+.2*(i%2),-.8+i*.55,.16,1.1,RUST,'#ffffff',.03) for i in range(4)]; [m.turn([(0,-L),(.05,-L*.5),(.12,0)],-2.6+i*.55,-1.4,1.3,7,ICE,wear=0) for i,L in enumerate(np.random.default_rng(2).uniform(.3,1.1,10))]; [lamp(m,-3.3,-.8,z,.2,'#d8f4ff',(0,0,110),2.6) for z in(-.9,.9)]; K.add('s_body',m,edge=1.4,ground=False,aor=1.2)
    m=M(); m.box(0,0,0,1.0,.34,.5,PAINT,HZ,.05); m.box(0,0,.27,.8,.12,.04,PANEL,WH,.01); [m.cyl(s*.5,0,0,.22,.6,STEEL,DK,.03,(90,0,0),18) for s in(-1,1)]; K.add('s_arm',m,ground=False,aor=.4)
shear()
def rookery():
    m=M(); m.turn([(0,-7.4),(1.1,-6.6),(2.1,-4.2),(2.5,-1),(2.4,2.4),(1.8,5),(1.2,6.2),(0,6.4)],0,.8,0,40,PANEL,'#c9b7bc',(0,0,90),wear=0)
    for x in(-4.4,-1.6,1.4,4.0): r=2.5-abs(x+.4)*.10*abs(x+.4)*.55; m.turn([(r+.02,-.16),(r+.22,-.12),(r+.22,.12),(r+.02,.16)],x,.8,0,40,PAINT,'#8f3a44',(0,0,90))
    m.cut([(-3.4,-.4),(3.4,-.4),(2.6,-2.2),(-2.6,-2.2)],0,2.4,PANEL,'#8b7a84',.12)
    for i in range(3):
        for s in(-1,1): m.cyl(-1.9+i*1.9,-1.4,s*1.25,.66,.3,STEEL,DK,.05,(90,0,0),26); m.ball(-1.9+i*1.9,-1.4,s*1.32,.46,PAINT,WH,18); m.ball(-1.9+i*1.9,-1.4,s*1.74,.13,GLOW,CO,10,2)
    m.turn([(0,-.42),(.7,-.34),(1.1,-.1),(1.1,.06)],0,-2.2,0,32,GLOW,CO,None,1.9); m.turn([(1.1,-.16),(1.42,-.16),(1.42,.2),(1.1,.2)],0,-2.2,0,34,PAINT,HZ); m.turn([(0,-.3),(.5,-.24),(.8,0)],-2.9,-1.9,0,26,GLOW,CO,(0,0,-24),1.9); m.turn([(.8,-.12),(1.05,-.12),(1.05,.16),(.8,.16)],-2.9,-1.9,0,28,PAINT,HZ,(0,0,-24))
    for s in(-1,1):
        m.cut([(-1.5,0),(2.8,0),(4.6,3.9),(2.6,3.9)],s*1.6,.3,PAINT,'#8f3a44',.06,y=1.2,r=(s*40,0,0)); m.cyl(1.2,.6,s*4.3,.95,2.4,PAINT,DG,.12,(0,0,90),28); m.turn([(.7,0),(.4,.06)],2.45,.6,s*4.3,22,GLOW,'#ff9ab8',(0,0,-90),1.6); m.box(1.2,.7,s*3.2,1.2,.36,1.8,PAINT,DG,.08)
    m.cut([(-6.7,.5),(-5.4,.2),(-4.6,1.5),(-5.2,2.3),(-6.2,1.9)],0,2.3,PAINT,'#120d10',.10); [m.box(-3.2+i*1.1,1.5,2.42-.02*abs(i-3)*abs(i-3),.5,.34,.12,GLOW,'#ffb0a0',.03,(-22,0,0),1.2) for i in range(7)]; [m.bar((x,3.1,0),(x+.2,4.9,0),.05,STEEL,DK) for x in(-2,-.6,.8)]; m.ball(-1.8,4.95,0,.13,GLOW,'#ff3a4a',10,2.4); [lamp(m,-6.0,-.3,z,.26,'#ffd0c0',(0,0,105),2.6) for z in(-.8,.8)]; K.add('r_hull',m,edge=1.6,ground=False,aor=1.6)
rookery()
def warden():
    GD='#d9b45a'; G1='#717d76'
    m=M() # head: a lighthouse lamp under a hood. origin at lamp
    m.turn([(0,-1.0),(.95,-.9),(1.25,-.4),(1.3,.3),(1.05,.85),(0,1.0)],seg=34,mat=GLOW,col='#ffe9a8',glow=1.7,wear=0); [m.box(1.36*cos(t),0,1.36*sin(t),.16,2.1,.22,PAINT,DK,.03,(0,-np.degrees(t),0)) for t in np.linspace(0,2*pi,13)[:-1]]; m.turn([(1.7,.95),(2.2,1.1),(2.15,1.35),(1.5,1.9),(1.1,2.8),(0,3.1)],seg=36,mat=PANEL,col=G1); m.turn([(1.72,.8),(1.95,.85),(1.95,1.1),(1.72,1.1)],seg=36,mat=PAINT,col=GD); m.turn([(1.1,-1.7),(1.7,-1.5),(1.75,-1.0),(1.3,-.9)],seg=34,mat=PANEL,col=G1); m.cyl(0,-2.3,0,.9,1.5,RUBBER,'#3a3d40',.08,seg=26); [m.turn([(.9,-.08),(1.06,-.06),(1.06,.06),(.9,.08)],0,-1.9-i*.32,0,26,STEEL,DK) for i in range(4)]
    for s in(-1,1): m.cut([(-.2,1.6),(.9,1.7),(1.8,4.4),(1.2,4.3)],s*1.3,.4,PAINT,GD,.08); m.cyl(.4,1.0,s*1.95,.45,.6,STEEL,DK,.06,(90,0,0),22)
    m.cyl(0,3.3,0,.12,.8,STEEL,DK,.02); m.ball(0,3.8,0,.2,GLOW,'#ff3a2a',12,2.4); K.add('w_head',m,edge=1.4,ground=False,aor=1.2)
    m=M() # torso: furnace house, origin at heart
    m.cut([(-2.4,-3.4),(3.2,-3.4),(4.6,1.0),(4.0,4.6),(2.4,5.8),(-1.6,5.8),(-2.8,4.4),(-3.0,1.6),(-2.2,1.5),(-2.2,-1.5),(-2.8,-1.7)],0,6.4,PANEL,G1,.22); m.box(1,6.1,0,5.6,.7,5.4,PAINT,DG,.12); [m.cut([(-2.9,1.7),(-1.2,1.7),(-1.0,4.2),(-2.5,4.2)],s*3.25,.24,PAINT,GD,.05) for s in(-1,1)]
    for s in(-1,1):
        for i in range(5): m.box(1.2,-2.4+i*.55,s*3.24,2.8,.22,.12,PAINT,'#15120e',.02,(s*20,0,0))
        [m.box(-.2+i*1.1,3.2,s*3.26,.6,1.6,.08,GLOW,'#ffb860',.03,glow=.8) for i in range(4)]; m.cyl(3.4,6.6,s*1.8,.7,3.4,RUST,'#e0d4c4',.10,seg=26); m.turn([(.72,-.14),(.95,-.1),(.95,.1),(.72,.14)],3.4,8.1,s*1.8,26,STEEL,DK); m.turn([(0,0),(.6,0)][::-1],3.4,8.31,s*1.8,18,GLOW,'#ff8a3c',None,1.4); pipe(m,[(4.2,-2,s*2.4),(5.2,-1,s*2.4),(5.2,3,s*2.4),(4.0,4.4,s*2.4)],.34,PAINT,GD,False)
    m.turn([(1.35,-.5),(1.9,-.5),(2.0,-.1),(1.8,.2),(1.45,.2)],-2.2,0,0,36,STEEL,DK,(0,0,90)); [m.box(-2.5,1.6*cos(t),1.6*sin(t),.3,.34,.34,PAINT,GD,.05,(np.degrees(t),0,0)) for t in np.linspace(0,2*pi,9)[:-1]]; rail(m,-1.6,3.6,6.45,2.6,.9); ladder(m,3.4,-3.2,5.6,3.35); K.add('w_torso',m,edge=1.7,ground=False,aor=2)
    m=M(); m.ball(0,0,0,1.05,GLOW,'#ff9a3c',26,2.4); [m.turn([(1.06,-.05),(1.14,0),(1.06,.05)],0,0,0,30,STEEL,DK,(0,a,90)) for a in(0,45,90,135)]; K.add('w_heart',m,ao=0)
    m=M(); [m.cut([(0,0),(0,1.5),(-.5,1.3),(-.8,.6),(-.7,0)],0,.2,PLATE,G1,.04,r=(0,90,60*i),x=0) for i in range(6)]; K.add('w_door',m,ground=False,aor=.5)
    m=M() # arm: shoulder at origin, fist 9 m down
    m.ball(0,0,0,1.4,PANEL,G1,28); m.turn([(1.42,-.2),(1.6,-.12),(1.6,.12),(1.42,.2)],seg=34,mat=PAINT,col=GD,r=(90,0,0)); m.cut([(-.8,-1.0),(.8,-1.0),(.65,-4.4),(-.65,-4.4)],0,1.5,PANEL,G1,.12); m.cyl(0,-4.7,0,.85,1.9,STEEL,DK,.08,(90,0,0),28); m.cyl(0,-4.7,0,.5,2.1,PAINT,GD,.06,(90,0,0),22); m.cut([(-.7,-4.9),(.7,-4.9),(1.1,-7.6),(-1.1,-7.6)],0,1.8,PANEL,G1,.14); [m.cyl(s*.95,-3,0,.16,3.2,STEEL,'#c8ccd0',.03) for s in(-1,1)]
    m.box(0,-8.5,0,3.0,1.9,2.8,PAINT,DG,.22); [m.box(-1.1+i*.74,-9.5,.0,.6,.7,2.9,STEEL,DK,.12) for i in range(4)]; [m.box(0,-8.3,s*1.42,2.0,.5,.08,PAINT,GD,.03) for s in(-1,1)]; K.add('w_arm',m,edge=1.5,ground=False,aor=1.4)
    m=M(); m.cut([(-1.2,0),(1.4,0),(1.8,-5),(-1.4,-5)],0,1.9,PANEL,G1,.14); m.cyl(0,-.2,0,1.2,2.2,STEEL,DK,.1,(90,0,0),28); m.cut([(-2.4,-6.8),(2.4,-6.8),(2.0,-5.6),(1.0,-4.8),(-1.0,-4.8),(-2.0,-5.6)],0,3.0,PAINT,DG,.18); [m.box(-2+i*1.0,-6.9,0,.5,.4,3.1,STEEL,DK,.06) for i in range(5)]; m.box(0,-2.6,1.0,1.4,3,.1,PAINT,GD,.04); K.add('w_leg',m,edge=1.5,ground=False,aor=1.4)
warden()
def misc():
    m=M(); m.cut([(-1.6,-.9),(1.2,-.9),(1.7,-.2),(1.4,.9),(-.8,1.1),(-1.7,.3)],0,2.0,PANEL,'#c4b79a',.12); eye(m,-1.55,-.1,0,.34,(0,0,96)); [m.cyl(.5,1.4,z,.24,1.0,RUST,'#ffffff',.04) for z in(-.5,.5)]; [m.box(-.2,.1,s*1.03,1.6,.5,.06,PAINT,EM,.03) for s in(-1,1)]; [m.turn([(.3,-.06),(.44,-.06),(.44,.06),(.3,.06)],.9,.2,s*1.02,20,STEEL,DK,(90,0,0)) for s in(-1,1)]; K.add('c_body',m,edge=.9,ground=False,aor=.8)
    m=M(); m.cyl(0,0,0,.26,.5,STEEL,DK,.04,(90,0,0)); m.bar((0,0,0),(-1.3,.9,0),.14,PAINT,'#c4b79a',12); m.cyl(-1.3,.9,0,.24,.44,STEEL,DK,.04,(90,0,0)); m.cut([(-1.3,.9),(-2.4,1.0),(-3.0,.3),(-2.9,-.2),(-2.5,.2),(-1.9,.4),(-1.3,.5)],0,.5,PAINT,EM,.07); m.cut([(-1.3,.6),(-1.9,.2),(-2.5,-.1),(-2.8,-.5),(-2.1,-.5),(-1.2,.1)],0,.4,PAINT,'#c4b79a',.06); K.add('c_claw',m,ground=False,aor=.5)
    m=M(); m.bar((0,0,0),(.3,.7,0),.09,PAINT,'#c4b79a',10); m.cyl(.3,.7,0,.14,.24,STEEL,DK,.03,(90,0,0),14); m.tube([(.3,.7,0),(.6,.2,0),(.7,-.9,0)],[.09,.08,.03],STEEL,MD,10); K.add('c_leg',m,ground=False,aor=.4)
    m=M(); m.ball(0,0,0,.95,PANEL,'#a9c0cb',30); m.turn([(.96,-.12),(1.1,-.1),(1.1,.1),(.96,.12)],seg=34,mat=PAINT,col=HZ); eye(m,-.9,-.1,0,.3); m.box(0,1.15,0,.7,.6,.7,PAINT,HZ,.06); m.tube([(0,-.9,0),(0,-1.25,0),(.4,-1.45,0),(.55,-1.1,0)],[.14,.14,.12,.04],STEEL,DK,12); K.add('h_pod',m,ground=False,aor=.7)
    m=M(); [m.turn([(.10,-.03),(.16,-.03),(.16,.03),(.10,.03)],0,0,0,10,STEEL,MD,(90,0,0)) if False else m.tube([(.14*cos(t),.2*sin(t),0) for t in np.linspace(0,2*pi,13)],.045,STEEL,'#8fa3ae',6)]; K.add('link',m,ao=0)
misc()
K.save('public/mdl/boss')
