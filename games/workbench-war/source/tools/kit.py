# Workbench War. Produced by Jack Orville Rose Jr. Everything on the bench, shelf, engine, rug and beams that was not photoscanned.
import sys, math, random; sys.path.insert(0,'/home/claude/ww/tools'); from forge import *; from machines import rr, bolts, lamp
K={}
def kit(fn): K[fn.__name__]=fn; return fn
def mk(n,mat='wood',dens=None): f=Forge(n); f.at('body',mat); f.dens=dens; return f
def can(f,paint=True,lid=True):
    f.at(mat='tin').lathe((0,0,0),[(2.7,.25),(2.95,0),(3.02,.12),(2.95,.3),(2.95,6.1),(3.05,6.2),(3.05,6.42),(2.92,6.5),(2.7,6.5),(2.66,6.3)],56,cap=False,smooth=40); f.lathe((0,0,0),[(0,.24),(2.7,.25)],56,cap=False); f.at(mat='label').lathe((0,0,0),[(2.975,.75),(2.975,5.6)],56,cap=False); f.at(mat='steel')
    for sx in(1,-1): f.cyl((sx*3.02,5.2,0),.34,.16,'x',18,.04)
    f.tube([(3.12*math.cos(R(a)),5.2-3.5*math.sin(R(a))*.86,3.12*math.sin(R(a))*.42+.0) for a in range(0,181,9)],.07,8)
@kit
def paintcan(): f=mk('paintcan'); can(f); f.at(mat='tin').lathe((0,0,0),[(2.72,6.36),(2.62,6.25),(2.3,6.22),(2.2,6.34),(0,6.36)],56,cap=False); f.at(mat='paint').lathe((0,0,0),[(0,6.375),(1.2,6.375),(1.25,6.36)],30,cap=False); return f
@kit
def paintopen():
    f=mk('paintopen'); can(f); f.at(mat='tin').lathe((0,0,0),[(2.66,6.3),(2.6,.4)],56,cap=False); f.at(mat='wet').lathe((0,0,0),[(0,5.5),(2.62,5.52),(2.66,5.6)],56,cap=False); rnd=random.Random(4)
    for a,l in((20,2.6),(38,4.1),(52,1.7),(200,3.2),(214,2.1)): f.at(mat='wet').tube([(3.03*math.cos(R(a)),6.5-l*t,3.03*math.sin(R(a))) for t in(0,.25,.5,.75,1)],[.22,.15,.12,.14,.2],8)
    return f
@kit
def paintlid(): f=mk('paintlid','tin'); f.lathe((0,0,0),[(0,.1),(2.2,.1),(2.4,.3),(2.65,.32),(2.85,.12),(2.9,0),(0,0)],52,cap=False,smooth=45); f.at(mat='wet').lathe((.3,.0,.2),[(0,.16),(1.5,.15),(1.7,.1)],30,cap=False); return f
@kit
def brush():
    f=mk('brush','paint'); f.prism([(-1.05,0),(-1.05,1.0),(-.5,2.0),(-.36,3.6),(-.52,5.2),(-.4,6.2),(0,6.5),(.4,6.2),(.52,5.2),(.36,3.6),(.5,2.0),(1.05,1.0),(1.05,0)],.42,(0,.42,0),(90,0,0),.14); f.at(mat='steel').box((0,.42,-.75),(2.5,.56,1.55),.06); f.rivets([(x,.71,z) for x in(-.9,.9) for z in(-.4,-1.1)],.08); f.at(mat='bristle')
    rnd=random.Random(2)
    for i in range(64): x=-1.12+2.24*rnd.random(); y=.22+.4*rnd.random(); f.tube([(x,y,-1.45),(x*1.05,y,-2.6),(x*1.1+rnd.uniform(-.1,.1),y+rnd.uniform(-.1,.05),-3.6-rnd.random()*.3)],[.075,.07,.03],5)
    f.at(mat='wet').box((0,.4,-3.45),(2.4,.42,.9),.15); return f
@kit
def taperoll(): f=mk('taperoll','masking'); f.ring((0,1.1,0),2.8,1.95,2.2,'y',56,.05); f.at(mat='card').ring((0,1.1,0),1.96,1.72,2.24,'y',50,.03); f.at(mat='masking').box((2.6,1.1,1.5),(.05,2.2,2.2),.0,(0,-14,0)); return f
@kit
def jar():
    f=mk('jar','glass'); f.lathe((0,0,0),[(0,.35),(4.0,.35),(4.3,.6),(4.4,1.2),(4.4,8.6),(3.9,9.6),(3.7,9.9),(3.7,10.9),(3.55,10.9),(3.55,9.8),(4.2,8.5),(4.2,1.2),(3.9,.7),(0,.6)],56,cap=False,smooth=60); f.lathe((0,0,0),[(3.0,0),(4.1,.1),(4.45,.5),(4.45,.9)],56,cap=False,smooth=60); f.at(mat='brass').lathe((0,0,0),[(3.85,9.95),(3.95,10.0),(3.95,11.2),(3.8,11.35),(0,11.35)],56,cap=False,smooth=35)
    for k in range(56): a=k*2*math.pi/56; f.box((3.97*math.cos(a),10.6,3.97*math.sin(a)),(.08,1.0,.16),.02,(0,-math.degrees(a),0),seg=1)
    return f
@kit
def bignut(): f=mk('bignut','steel'); f.at(mat='steel').hexa((0,.7,0),1.75,1.4,'y',.12); f.at(mat='iron').cyl((0,.7,0),.98,1.42,'y',30,.03); [f.ring((0,.2+.17*i,0),1.0,.9,.07,'y',30,.01) for i in range(7)]; return f
@kit
def bigbolt():
    f=mk('bigbolt','steel'); f.push((0,1.15,0),(90,0,0)); f.hexa((0,-3.1,0),1.3,1.0,'y',.1); f.cyl((0,-.2,0),.68,5,'y',26,.04); f.coil((0,.9,0),.67,2.9,15,.08,'y',seg=6); f.pop(); return f
@kit
def washer(): f=mk('washer','steel'); f.ring((0,.14,0),2.1,.95,.28,'y',44,.05); return f
@kit
def spool():
    f=mk('spool','wood'); f.lathe((0,0,0),[(0,0),(1.7,0),(1.7,.35),(1.1,.75),(1.05,3.1),(1.7,3.5),(1.7,3.85),(0,3.85)],40,bev=.03,cap=False); f.at(mat='thread'); f.coil((0,1.92,0),1.3,2.2,20,.075,'y',seg=5,per=26); f.lathe((0,0,0),[(1.28,.72),(1.32,1.9),(1.28,3.12)],36,cap=False); return f
@kit
def toyblock(): f=mk('toyblock','pine'); f.box((0,1.2,0),(2.4,2.4,2.4),.16,seg=3); f.at(mat='paint'); [f.push((0,1.2,0),r).prism([(-.8,-.8),(.8,-.8),(.8,.8),(-.8,.8)],.03,(0,0,1.2),bev=.01).pop() for r in((0,0,0),(0,90,0),(0,180,0),(0,270,0),(90,0,0),(-90,0,0))]; f.at(mat='pine'); [f.push((0,1.2,0),r).prism(p,.03,(0,0,1.222),bev=.01).pop() for r,p in(((0,0,0),[(-.45,-.5),(.45,-.5),(0,.55)]),((0,180,0),[(-.45,-.5),(.45,-.5),(0,.55)]),((0,90,0),[(-.5,-.17),(-.17,-.17),(-.17,-.5),(.17,-.5),(.17,-.17),(.5,-.17),(.5,.17),(.17,.17),(.17,.5),(-.17,.5),(-.17,.17),(-.5,.17)]),((0,270,0),[(-.5,0),(0,-.5),(.5,0),(0,.5)]),((-90,0,0),[(.5*math.cos(R(a)),.5*math.sin(R(a))) for a in range(0,360,24)]))]; return f
@kit
def plankblock(): f=mk('plankblock','pine'); f.box((0,.6,0),(4.8,1.2,2.4),.14,seg=3); return f
@kit
def archblock(): f=mk('archblock','paint'); f.prism([(-3.6,0),(-3.6,4.8),(3.6,4.8),(3.6,0),(2.2,0)]+[(2.2*math.cos(R(a)),2.2*math.sin(R(a))+1.2) for a in range(0,181,12)]+[(-2.2,0)],2.4,(0,0,0),bev=.1); return f
@kit
def sugar(): f=mk('sugar','sugar',.4); f.box((0,.75,0),(1.5,1.5,1.5),.13,seg=2); return f
@kit
def domino():
    f=mk('domino','bone'); f.box((0,2.2,0),(2.2,4.4,.72),.12,seg=3); f.at(mat='black').box((0,2.2,.36),(1.8,.07,.03),.01); 
    for x,y in((-.6,3.7),(.6,3.7),(0,3.25),(-.6,2.75),(.6,2.75),(-.6,1.5),(.6,.7),(0,1.1)): f.ball((x,y,.355),(.17,.17,.03),12)
    f.at(mat='black').ball((0,2.2,-.36),(.3,.3,.05),14); return f
@kit
def plank(): f=mk('plank','pine',1.2); f.box((0,-.25,0),(4.6,.5,16),.06); f.dens=None; f.at(mat='steel').rivets([(x,.01,z) for x in(-1.5,1.5) for z in(-7,7)],.16); return f
@kit
def ply(): f=mk('ply','ply',1.5); f.box((0,-.3,0),(9,.6,14),.04); return f
@kit
def ruler():
    f=mk('ruler','bone'); f.box((0,.12,0),(3.0,.24,24),.03); f.at(mat='black')
    for i in range(121): l=.9 if i%10==0 else .62 if i%5==0 else .38; f.box((1.5-l/2,.245,-11.9+i*.198),(l,.008,.035),0)
    f.at(mat='steel').ring((-.7,.13,11.2),.35,.25,.28,'y',20,.02); return f
@kit
def matchbox(): f=mk('matchbox','card'); f.box((0,.75,0),(5.4,1.5,3.5),.04); f.at(mat='paint').box((0,1.51,0),(4.9,.02,3.0),.0); f.at(mat='paint2').cyl((0,1.525,0),1.1,.012,'y',30,0); f.at(mat='grit').box((0,.75,1.755),(5.2,1.1,.02),0); f.box((0,.75,-1.755),(5.2,1.1,.02),0); return f
@kit
def crayon(): f=mk('crayon','paint'); f.push((0,.42,0),(90,0,0)); f.cyl((0,0,0),.42,5.4,'y',22,.03); f.at(mat='wax').cyl((0,3.1,0),.36,1.0,'y',20,.05,r2=.12); f.cyl((0,-2.8,0),.4,.3,'y',20,.04); f.at(mat='black'); [f.ring((0,y,0),.43,.4,.12,'y',22,0) for y in(-2.3,2.3)]; f.pop(); return f
@kit
def clothespin():
    f=mk('clothespin','wood'); 
    for s in(1,-1): f.prism([(-3,.06),(-3,.45),(-1.8,.5),(2.6,.95),(3,.9),(3,.55),(-.4,.1)],1.0,(0,1.0,0),(0,90,90) if 0 else (0,0,0) if s>0 else (180,0,0),.05)
    f.at(mat='steel').coil((-.4,1.0,0),.42,1.5,7,.07,'z'); return f
@kit
def battery(): f=mk('battery','paint'); f.push((0,.95,0),(90,0,0)); f.cyl((0,-.6,0),.95,4.4,'y',36,.06); f.at(mat='copper').cyl((0,2.3,0),.952,1.5,'y',36,.06); f.at(mat='steel').cyl((0,3.15,0),.36,.3,'y',20,.05); f.cyl((0,-2.84,0),.8,.08,'y',26,.02); f.pop(); return f
@kit
def cork(): f=mk('cork','cork',.5); f.cyl((0,1.6,0),1.15,3.2,'y',30,.1,r2=1.35); return f
@kit
def thimble(): f=mk('thimble','steel'); f.lathe((0,0,0),[(1.25,0),(1.32,.1),(1.25,.24),(1.0,2.0),(.8,2.45),(0,2.6)],40,cap=False,smooth=50); [f.at(mat='iron').ball((math.cos(a*.42+j*.2)*(1.15-.075*j),.75+.28*j,math.sin(a*.42+j*.2)*(1.15-.075*j)),.07,6) for a in range(15) for j in range(5)]; return f
@kit
def card(): f=mk('card','paper'); f.prism(rr(5.0,7.0,.35),.04,(0,.02,0),(90,0,0),0); f.at(mat='paint').prism(rr(4.3,6.3,.25),.01,(0,.045,0),(90,0,0),0); f.at(mat='paper').prism([(0,-1.6),(1.15,0),(0,1.6),(-1.15,0)],.01,(0,.052,0),(90,0,0),0); return f
@kit
def candle(): f=mk('candle','wax'); f.cyl((0,2.2,0),1.2,4.4,'y',30,.12); f.tube([(0,4.4,0),(.05,4.8,0),(.18,5.0,0)],.06,6); [f.tube([(1.22*math.cos(R(a)),4.3-l*t,1.22*math.sin(R(a))) for t in(0,.5,1)],[.2,.16,.22],8) for a,l in((30,1.8),(80,2.7),(190,1.3),(280,2.2))]; f.at(mat='brass').lathe((0,0,0),[(0,.05),(2.0,.1),(2.4,.45),(2.5,.42),(2.1,0),(0,0)],36,cap=False); return f
# --- engine ---
@kit
def sparkplug():
    f=mk('sparkplug','bone'); f.lathe((0,0,0),[(.62,2.6),(.66,3.0),(.56,3.2),(.62,3.4),(.52,3.6),(.58,3.8),(.46,4.0),(.5,4.6),(.36,5.1),(0,5.1)],28,cap=False,smooth=50); f.at(mat='steel').hexa((0,2.25,0),.98,.8,'y',.06); f.cyl((0,1.75,0),.72,.3,'y',26,.05); f.cyl((0,.95,0),.56,1.5,'y',24,.02); f.coil((0,.95,0),.55,1.35,9,.06,'y',seg=5); f.tube([(.45,.25,0),(.5,-.0,0),(.1,.0,0)],.1,8); f.cyl((0,5.3,0),.26,.5,'y',18,.05); f.at(mat='black').ring((0,4.35,0),.505,.46,.12,'y',28,0); return f
@kit
def piston(): 
    f=mk('piston','alloy',1.2); f.cyl((0,-1.6,0),4.9,3.2,'y',72,.12); f.dens=None; [f.at(mat='iron').ring((0,-.6-.5*i,0),4.95,4.85,.18,'y',72,0) for i in range(3)]; f.at(mat='alloy').ring((0,.02,0),3.2,2.9,.1,'y',60,.03); f.at(mat='soot').cyl((0,.02,0),2.8,.03,'y',50,0); return f
@kit
def bore(): f=mk('bore','steel'); f.ring((0,.1,0),5.9,5.05,.2,'y',80,.06); f.at(mat='black').lathe((0,0,0),[(5.06,.15),(5.06,-4),(0,-4)],64,cap=False); return f
@kit
def valvecover():
    f=mk('valvecover','paint',1.4); f.prism([(-5,0),(-5,.7),(-4.2,.9),(-3.7,3.6),(-3.0,4.2),(3.0,4.2),(3.7,3.6),(4.2,.9),(5,.7),(5,0)],34,(0,0,0),bev=.18,seg=3); f.dens=None; [f.box((x,4.28,0),(.5,.3,30),.1) for x in(-2.4,-1.5,1.5,2.4)]; f.at(mat='alloy').box((0,4.25,0),(1.7,.22,22),.08); bolts(f,[(sx*4.55,.95,z) for sx in(1,-1) for z in(-14,-7,0,7,14)],.42); f.at(mat='black').cyl((0,4.7,12.8),1.4,1.0,'y',30,.12); [f.box((1.4*math.cos(R(a)),4.75,12.8+1.4*math.sin(R(a))),(.25,.9,.35),.05,(0,-a,0)) for a in range(0,360,30)]; return f
@kit
def camshaft():
    f=mk('camshaft','steel'); f.push((0,1.7,0)); f.cyl((0,0,0),.75,36,'z',28,.05)
    for i in range(12): z=-16.5+i*3; a=i*75; f.push((0,0,z),(0,0,a)); f.prism([(1.15*math.cos(R(t)),1.15*math.sin(R(t))) for t in range(200,521,14)]+[(.55*math.cos(R(t)),1.35+.45*math.sin(R(t))) for t in range(20,161,20)][::1],1.1,(0,0,0),bev=.06); f.pop()
    [f.cyl((0,0,z),1.2,1.2,'z',30,.05) for z in(-18,-9,0,9,18)]; f.pop(); return f
@kit
def gear(): f=mk('gear','steel'); n=26; P=[]; 
@kit
def gear():
    f=mk('gear','steel'); n=28; P=[]
    for i in range(n):
        a=i*360/n
        for d,r in((0,5.6),(3.2,5.6),(4.8,6.5),(8,6.5),(9.6,5.6)): P.append((r*math.cos(R(a+d)),r*math.sin(R(a+d))))
    f.prism(P,1.1,(0,.55,0),(90,0,0),.05); f.at(mat='iron').ring((0,1.12,0),4.6,2.2,.12,'y',48,.04); f.at(mat='steel').cyl((0,1.0,0),1.7,1.0,'y',32,.08); f.hexa((0,1.75,0),.95,.6,'y',.06); bolts(f,[(3.4*math.cos(R(a)),1.2,3.4*math.sin(R(a))) for a in range(0,360,60)],.32); return f
@kit
def pulley(): f=mk('pulley','iron'); f.lathe((0,0,0),[(0,.2),(4.4,.2),(5.2,0),(5.3,.35),(4.5,1.1),(5.3,1.85),(5.2,2.2),(4.4,2.0),(0,2.0)],60,cap=False,smooth=35); f.at(mat='steel').cyl((0,2.2,0),1.3,.5,'y',30,.06); f.hexa((0,2.6,0),.8,.6,'y',.05); [f.at(mat='black').cyl((2.8*math.cos(R(a)),2.02,2.8*math.sin(R(a))),.75,.04,'y',24,0) for a in range(0,360,60)]; return f
@kit
def distributor():
    f=mk('distributor','black'); f.cyl((0,1.2,0),2.6,2.4,'y',40,.12); f.lathe((0,2.4,0),[(2.5,0),(2.3,.9),(1.4,1.4),(0,1.5)],40,cap=False); 
    for i in range(6): a=R(i*60); c=(1.75*math.cos(a),3.9,1.75*math.sin(a)); f.at(mat='rubber').cyl(c,.45,1.2,'y',16,.05); f.at(mat='cable').tube([(c[0],4.4,c[2]),(c[0]*1.25,5.4,c[2]*1.25),(c[0]*2.1,5.6,c[2]*2.1),(c[0]*3.0,3.5,c[2]*3.0),(c[0]*3.4,.4,c[2]*3.4)],.24,8)
    f.at(mat='steel'); [f.box((sx*2.62,1.6,0),(.16,1.6,.5),.04) for sx in(1,-1)]; return f
@kit
def carb():
    f=mk('carb','alloy'); f.box((0,1.4,0),(6,2.8,5),.25); f.cyl((-1.4,3.6,0),1.25,2.0,'y',32,.1); f.cyl((1.4,3.6,0),1.25,2.0,'y',32,.1); f.at(mat='black'); [f.cyl((x,4.62,0),1.0,.04,'y',28,0) for x in(-1.4,1.4)]; f.at(mat='brass'); [f.hexa((x,1.2,2.6),.42,.4,'z',.04) for x in(-2,0,2)]; f.at(mat='steel').cyl((3.3,2.2,0),.22,3.4,'z',12,.02); f.box((3.4,2.6,1.4),(.18,1.8,.6),.04); f.coil((3.4,1.6,-1.0),.4,1.6,7,.07,'z'); f.at(mat='alloy').ring((0,.12,0),3.6,2.2,.24,'y',6,.05); return f
@kit
def carbattery():
    f=mk('carbattery','black'); f.box((0,3.6,0),(13,7.2,8),.2); f.box((0,7.4,0),(13.3,.7,8.3),.15); f.at(mat='paint').box((0,3.6,4.02),(8,3.4,.04),.0); f.at(mat='paint2').box((0,3.6,4.05),(5.5,1.2,.02),0); [f.at(mat='paint2').cyl((-4+i*1.6,7.85,1.2),.55,.3,'y',18,.05) for i in range(6)]; f.at(mat='steel'); [f.cyl((sx*5,8.1,-2.4),.7,1.0,'y',22,.08,r2=.6) for sx in(1,-1)]; f.at(mat='red').ring((5,8.0,-2.4),1.1,.72,.5,'y',24,.06); return f
@kit
def hose(): f=mk('hose','rubber'); f.tube([(-9,1.2,-2),(-6,1.2,-2.4),(-3,1.25,-1.4),(0,1.3,1.2),(3,1.25,2.6),(6,1.2,2.2),(9,1.2,1.6)] and [(-9+18*t,1.15,2.6*math.sin(t*4.4-1.2)) for t in [i/28 for i in range(29)]],1.1,18); f.at(mat='steel'); [f.ring((x,1.15,z),1.28,1.1,.7,'x',28,.05) for x,z in((-8.3,2.6*math.sin(.039*4.4-1.2)),(8.3,2.6*math.sin(.961*4.4-1.2)))]; return f
@kit
def spring(): f=mk('spring','steel'); f.coil((0,2.6,0),1.7,5.0,6.5,.26,'y',seg=10,per=24); return f
@kit
def headbolt(): f=mk('headbolt','steel'); f.cyl((0,.12,0),1.15,.24,'y',30,.04); f.hexa((0,.6,0),.85,.8,'y',.08); return f
@kit
def gasket(): f=mk('gasket','copper'); f.box((0,.05,0),(12,.1,24),.02); f.at(mat='black'); [f.cyl((0,.105,z),4.2,.01,'y',48,0) for z in(-6,6)]; return f
# --- attic, rug ---
@kit
def beam(): f=mk('beam','oldwood',1.6); f.box((0,0,0),(6,5,40),.22,seg=2); f.dens=None; f.at(mat='rust'); [f.box((0,2.53,z),(6.1,.12,2.2),.03) for z in(-15,15)]; [f.rivets([(x,2.6,z+dz) for x in(-2.2,2.2) for dz in(-.6,.6)],.28) for z in(-15,15)]; return f
@kit
def beamlow(): f=mk('beamlow','oldwood',1.6); f.box((0,0,0),(4,3.6,40),.18,seg=2); return f
@kit
def loco():
    f=mk('loco','paint'); f.box((0,1.0,0),(2.3,.5,4.6),.06); f.at(mat='paint').cyl((0,1.95,.5),.82,2.9,'z',36,.06); f.at(mat='black').cyl((0,1.95,1.98),.74,.1,'z',30,.03); f.at(mat='brass'); [f.ring((0,1.95,z),.86,.8,.12,'z',36,.02) for z in(-.6,.4,1.5)]; f.lathe((0,2.65,1.3),[(.3,0),(.26,.5),(.42,.85),(.42,.95),(.3,.95)],24,cap=False); f.ball((0,2.75,.3),(.34,.34,.34),18,half=True); f.at(mat='paint').box((0,2.3,-1.4),(2.2,2.2,1.5),.08); f.at(mat='black').box((0,3.5,-1.4),(2.6,.16,2.0),.06); [f.box((sx*1.11,2.75,-1.4),(.02,.8,.8),0) for sx in(1,-1)]; f.at(mat='red').prism([(-1.2,-.5),(1.2,-.5),(.9,.35),(-.9,.35)],.4,(0,.6,2.4),(-25,0,0),.06)
    f.at(mat='iron'); [f.cyl((sx*1.12,.62,z),.6,.22,'x',28,.04) for sx in(1,-1) for z in(-1.4,-.1,1.2)]; f.at(mat='steel'); [f.box((sx*1.28,.6,-.1),(.08,.14,2.9),.02) for sx in(1,-1)]; lamp(f,(0,2.95,1.75),.24); return f
@kit
def wagon():
    f=mk('wagon','paint'); f.box((0,1.0,0),(2.3,.36,3.8),.05); [f.box((sx*1.1,1.6,0),(.14,.95,3.8),.04) for sx in(1,-1)]; [f.box((0,1.6,z),(2.3,.95,.14),.04) for z in(1.83,-1.83)]; f.at(mat='steel').cyl((0,.95,2.15),.1,.6,'z',10,.02); f.at(mat='iron'); [f.cyl((sx*1.1,.55,z),.5,.2,'x',26,.04) for sx in(1,-1) for z in(-1.1,1.1)]
    f.at('cargo','brass',(0,1.3,0)); rnd=random.Random(6)
    for i in range(16): f.push((rnd.uniform(-.75,.75),1.5+rnd.random()*.7,rnd.uniform(-1.4,1.4)),(rnd.uniform(-60,60),rnd.uniform(0,360),rnd.uniform(-60,60))); f.ring((0,0,0),.4,.2,.28,'y',6,.03); f.pop()
    return f
@kit
def beetle():
    f=mk('beetle','paint'); f.ball((0,.35,-.15),(.95,.95,1.3),26,half=True); f.at(mat='iron').cyl((0,.33,-.15),1.0,.12,'y',26,.03); f.at(mat='black').box((0,.8,-.15),(.06,1.05,2.4),.02); [f.ball((sx*x,.35+y,z),(.2,.2,.2),10) for sx in(1,-1) for x,y,z in((.5,.72,.2),(.62,.55,-.5),(.35,.8,-.85))]; f.at(mat='tin').ball((0,.45,1.15),(.5,.45,.42),18); f.at(mat='lamp'); [f.ball((sx*.24,.62,1.45),.12,10) for sx in(1,-1)]; f.at(mat='steel'); [f.tube([(sx*.2,.8,1.3),(sx*.35,1.2,1.6),(sx*.5,1.25,1.85)],.03,6) for sx in(1,-1)]; [f.tube([(sx*.8,.4,z),(sx*1.3,.45,z*1.1),(sx*1.45,.02,z*1.2)],.06,6) for sx in(1,-1) for z in(-.8,0,.7)]
    f.at('key','brass',(0,1.2,-.4)); f.cyl((0,1.4,-.4),.06,.5,'y',10,.01); [f.ring((sx*.24,1.8,-.4),.24,.13,.08,'z',20,.02) for sx in(1,-1)]; return f
@kit
def mouse():
    f=mk('mouse','felt'); f.lathe((0,.1,0),[(0,0),(.7,.02)],24,cap=False); f.push(s=(.72,.85,1.15)); f.ball((0,.15,-.1),(1,1,1),26,half=True); f.pop(); f.ball((0,.42,.95),(.36,.34,.5),18); f.at(mat='pink'); [f.cyl((sx*.42,.95,.55),.27,.07,'z',20,.03,rot=(0,sx*20,0)) for sx in(1,-1)]; f.ball((0,.42,1.46),.08,10); f.tube([(0,.2,-1.1),(.2,.15,-1.6),(-.1,.3,-2.1),(.15,.55,-2.5)],[.07,.06,.05,.03],7); f.at(mat='black'); [f.ball((sx*.2,.62,1.2),.075,10) for sx in(1,-1)]; f.at(mat='iron'); [f.cyl((sx*.6,.18,z),.2,.12,'x',16,.02) for sx in(1,-1) for z in(-.5,.5)]
    f.at('key','brass',(0,.85,-.5)); f.cyl((0,1.0,-.5),.05,.5,'y',10,.01); [f.ring((sx*.2,1.35,-.5),.2,.11,.07,'z',18,.02) for sx in(1,-1)]; return f
@kit
def papermoth():
    f=mk('papermoth','wood'); f.lathe((0,0,0),[(0,-1.2),(.16,-1.0),(.22,-.2),(.26,.5),(.14,.9),(0,1.0)],18,'z',cap=False,smooth=60); f.at(mat='steel'); [f.tube([(sx*.08,.1,.9),(sx*.4,.35,1.35),(sx*.75,.4,1.6)],.025,6) for sx in(1,-1)]
    P=[(0,.7),(1.1,1.3),(2.2,1.2),(2.5,.6),(1.9,.0),(1.6,-.2),(1.8,-.9),(1.2,-1.5),(.4,-1.1),(0,-.5)]
    for sx,S in((1,'wingL'),(-1,'wingR')): f.at(S,'paint',(0,.1,0)); f.prism([(sx*x,-z) for x,z in P][::sx],.05,(0,.1,0),(90,0,0) ,0); f.at(mat='paint2'); [f.cyl((sx*x,.13,z),r,.03,'y',20,0) for x,z,r in((1.75,.75,.3),(1.1,-.9,.22))]
    return f
@kit
def hometin(): f=mk('hometin','tin'); f.lathe((0,0,0),[(0,.06),(3.5,.06),(3.7,.5),(3.85,.52),(3.9,.4),(3.75,0)],56,cap=False,smooth=40); f.at(mat='paint').ring((0,.09,0),3.2,2.5,.05,'y',50,0); return f
@kit
def goal():
    f=mk('goal','tin'); f.box((0,.05,0),(2.6,.1,14),.02); f.box((1.3,2.4,0),(.14,4.8,14.2),.04); [f.box((0,2.4,sz*7.05),(2.7,4.8,.14),.04) for sz in(1,-1)]; f.at(mat='paint'); [f.tube([(-1.3,0,sz*7.05),(-1.3,4.9,sz*7.05)],.24,12) for sz in(1,-1)]; f.tube([(-1.3,4.9,-7.05),(-1.3,4.9,7.05)],.24,12); f.at(mat='steel'); [f.tube([(1.2,4.8,-7+i*2),(-1.3,4.9,-7+i*2)],.05,5) for i in range(8)]; return f
@kit
def pad(): f=mk('pad','tin'); f.lathe((0,0,0),[(0,.05),(2.3,.05),(2.45,.18),(2.6,.18),(2.65,0)],48,cap=False,smooth=35); f.at(mat='padgreen').cyl((0,.07,0),2.2,.02,'y',44,0); f.at(mat='paint2'); [f.box((0,.1,0),d,.02) for d in((.6,.05,2.4),(2.4,.05,.6))]; return f
@kit
def tape(): f=mk('tape','masking'); f.ring((0,.75,0),.75,.45,.6,'x',36,.04); f.at(mat='paint').ring((0,.75,0),.46,.36,.64,'x',28,.02); f.at(mat='red'); [f.box((sx*.31,.75,.0),(.02,.12,.32),0) for sx in()]; return f
@kit
def button(): f=mk('button','gold'); f.lathe((0,.8,0),[(.0,-.08),(.75,-.08),(.85,.0),(.75,.1),(.6,.06),(.3,.04)],36,'z',cap=False,smooth=40); f.lathe((0,.8,0),[(.85,0),(.75,.1),(.6,.06),(0,.05)],36,'z',cap=False); f.at(mat='black'); [f.cyl((sx*.18,.8+sy*.18,.05),.08,.06,'z',12,0) for sx in(1,-1) for sy in(1,-1)]; return f
@kit
def goldplug(): f=sparkplug(); f.name='goldplug'; f.parts={'body':{('gold' if m in('steel',) else m):L for m,L in f.parts['body'].items()}}; return f
@kit
def nut(): f=mk('nut','brass'); f.ring((0,.3,0),.72,.36,.5,'y',6,.05); return f
@kit
def trap(): f=mk('trap','iron'); f.ring((0,.08,0),1.4,1.2,.12,'y',30,.03); [f.cyl((1.3*math.cos(R(a)),.35,1.3*math.sin(R(a))),.09,.6,'y',8,.0,r2=.0) for a in range(0,360,30)]; f.at(mat='brass').cyl((0,.08,0),.4,.08,'y',18,.02); return f
@kit
def scrap(): f=mk('scrap','paint'); f.prism([(-.5,-.2),(.1,-.45),(.55,-.05),(.3,.4),(-.3,.35)],.06,(0,0,0),(12,30,0),.01); return f
@kit
def cogbit(): f=mk('cogbit','brass'); P=[]; [P.extend([((r)*math.cos(R(i*36+d)),r*math.sin(R(i*36+d))) for d,r in((0,.26),(10,.36),(22,.36),(30,.26))]) for i in range(10)]; f.prism(P,.08,(0,0,0),bev=.01); return f
@kit
def screwbit(): f=mk('screwbit','steel'); f.push(rot=(70,0,0)); f.cyl((0,0,0),.05,.6,'y',8,0,r2=.02); f.cyl((0,-.32,0),.13,.08,'y',12,.02); f.pop(); return f
# --- edges of each battlefield, 12 long ---
@kit
def edge_batten(): f=mk('edge_batten','pine',1.6); f.box((0,.4,0),(1.2,2.2,12),.1); f.dens=None; bolts(f,[(0,1.53,z) for z in(-4,4)],.26); return f
@kit
def edge_lip(): f=mk('edge_lip','steel'); f.prism([(-.6,-.6),(-.6,1.5),(-.42,1.7),(.1,1.7),(.1,1.5),(-.35,1.45),(-.35,-.6)],12,(0,0,0),bev=.03); f.at(mat='paint2').box((.3,.1,0),(.5,1.4,12),.05); return f
@kit
def edge_cast(): f=mk('edge_cast','green',1.5); f.prism([(-.7,-1),(-.7,1.35),(-.4,1.7),(.4,1.7),(.7,1.35),(.7,-1)],12,(0,0,0),bev=.08); f.dens=None; bolts(f,[(0,1.72,z) for z in(-4.5,-1.5,1.5,4.5)],.34); return f
@kit
def edge_fence():
    f=mk('edge_fence','pine'); [f.box((0,1.0,-5.4+i*1.2),(.36,2.3,.75),.08,top=(1,.6)) for i in range(10)]; f.at(mat='paint'); [f.box((.28,y,0),(.24,.36,12),.05) for y in(.5,1.4)]; return f
@kit
def tassel():
    f=mk('tassel','thread'); rnd=random.Random(1)
    for i in range(14): x=-5.6+i*.86; f.cyl((.4,.14,x),.16,.3,'x',8,.04); [f.tube([(.5,.13,x),(1.4,.1,x+rnd.uniform(-.25,.25)),(2.5+rnd.random()*.4,.05,x+rnd.uniform(-.45,.45))],.05,5) for _ in range(5)]
    return f
if __name__=='__main__':
    only=sys.argv[1:]; pack([v() for k,v in K.items() if not only or k in only],'public/models/kit.bin' if not only else '/tmp/k.bin',rays=18)
