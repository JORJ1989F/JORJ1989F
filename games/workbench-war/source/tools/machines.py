# Workbench War. Produced by Jack Orville Rose Jr. The eight machines, built from things found on a workbench.
import sys, math; sys.path.insert(0,'/home/claude/ww/tools'); from forge import *
def wheels(f,x,zs,r,y,kind,w=.34):
    for sx,S in ((1,'L'),(-1,'R')):
        for i,z in enumerate(zs):
            q=r[i] if hasattr(r,'__len__') else r; yy=y[i] if hasattr(y,'__len__') else y; c=(sx*x,yy,z); f.at(f'W{S}{i}','iron',c)
            if kind=='reel': # cotton reel
                f.at(mat='wood'); f.lathe(c,[(0,-w/2),(q,-w/2),(q,-w/2+.07),(q*.62,-w/2+.13),(q*.55,0),(q*.62,w/2-.13),(q,w/2-.07),(q,w/2),(0,w/2)],30,'x',bev=.012,cap=False); f.at(mat='paint2').cyl(c,q*.68,w*.5,'x',28,.02); f.at(mat='steel').cyl((c[0]+sx*(w/2+.02),yy,z),.09,.1,'x',12,.02); f.at(mat='iron').box((c[0]+sx*(w/2+.075),yy,z),(.02,.13,.03),.004)
            elif kind=='nut':
                f.ring(c,q,q*.55,w,'x',30,.03); f.at(mat='steel').hexa(c,q*.58,w*1.12,'x',.04); f.at(mat='iron').cyl((c[0]+sx*w*.6,yy,z),q*.26,.06,'x',14,.015)
                for k in range(6): a=k*math.pi/3; f.at(mat='steel').ball((c[0]+sx*w*.5,yy+math.sin(a)*q*.78,z+math.cos(a)*q*.78),.035,8)
            elif kind=='boiler':
                f.ring(c,q,q*.8,w,'x',36,.03); f.at(mat='paint'); f.cyl(c,q*.82,w*.55,'x',32,.03); f.at(mat='brass').cyl((c[0]+sx*w*.3,yy,z),q*.3,.18,'x',20,.03)
                for k in range(8): a=k*math.pi/4; f.at(mat='brass').ball((c[0]+sx*w*.28,yy+math.sin(a)*q*.62,z+math.cos(a)*q*.62),.04,8)
            else: # button wheels
                f.at(mat='rubber').ring(c,q,q*.72,w,'x',30,.05); f.at(mat='paint2').cyl(c,q*.74,w*.7,'x',28,.03); f.at(mat='steel').cyl((c[0]+sx*w*.4,yy,z),q*.2,.08,'x',12,.02)
def key(f,c,k=1,axis='z'): # wind-up key
    f.at('key','brass',c); f.push(c,s=k); f.cyl((0,0,-.18),.05,.4,'z',12,.01); f.ring((.17,0,-.45),.17,.09,.06,'z',22,.015); f.ring((-.17,0,-.45),.17,.09,.06,'z',22,.015); f.box((0,0,-.42),(.1,.12,.06),.015); f.pop()
def hatch(f,c,r=.3,m='iron'): f.at(mat=m).cyl(c,r,.07,'y',26,.025); f.at(mat='steel').ring((c[0],c[1]+.05,c[2]),r*.42,r*.3,.04,'y',18,.012); f.box((c[0],c[1],c[2]-r*1.02),(r*.7,.08,.1),.02)
def lamp(f,c,r=.12): f.at(mat='steel').lathe(c,[(r*.45,-.16),(r*.95,-.05),(r*1.08,.02),(r,.03)],20,'z',bev=0); f.at(mat='lamp').cyl((c[0],c[1],c[2]+.02),r*.93,.02,'z',18,.004)
def bolts(f,L,r=.06,m='steel',ax='y'): 
    f.at(mat=m)
    for c in L: f.hexa(c,r,r*.9,ax,.012)
def rr(w,d,r,n=6): # rounded rectangle outline
    P=[]
    for cx,cy,a in ((w/2-r,d/2-r,0),(-w/2+r,d/2-r,90),(-w/2+r,-d/2+r,180),(w/2-r,-d/2+r,270)):
        for i in range(n+1): t=R(a+90*i/n); P.append((cx+r*math.cos(t),cy+r*math.sin(t)))
    return P
def sprat():
    f=Forge('sprat'); f.dens=.3; f.at('body','paint'); L,W=2.9,1.62
    f.prism(rr(W,L,.42,7),.62,(0,.86,0),(90,0,0),.05); f.at(mat='tin'); f.dens=None
    for y in (1.18,.54): # rolled rims
        f.tube([(x,y,z) for x,z in rr(W+.06,L+.06,.45,8)],.05,8,closed=True)
    f.prism(rr(W-.1,L-.1,.4,6),.03,(0,1.16,0),(90,0,0),.0)
    # peeled lid curled at the back on its key
    import numpy as np
    n=26; poly=[]; sp=[(0.32+.018*i)*1 for i in range(n)]
    P=[(-.78+.0,1.2)]; 
    pts=[]; 
    for i in range(34): t=i/33; a=-90+620*t; q=.30-.17*t; pts.append((q*math.cos(R(a)),q*math.sin(R(a))))
    out=[(p[0],p[1]) for p in pts]; inn=[(p[0]*(1-.022/max(.1,math.hypot(*p))),p[1]*(1-.022/max(.1,math.hypot(*p)))) for p in pts][::-1]
    f.at(mat='tin').prism(out+inn,W-.34,(0,1.5,-1.12),(0,90,0),0); f.at(mat='steel').cyl((0,1.5,-1.12),.05,W+.3,'x',10,.01); f.ring((W/2+.26,1.5,-1.12),.17,.1,.05,'x',18,.012)
    f.at(mat='paint2').prism(rr(W*.62,.5,.1),.02,(0,1.185,.98),(90,0,0),.004); bolts(f,[(sx*.55,1.2,z) for sx in(1,-1) for z in(-.5,.3)],.055)
    f.at(mat='iron').box((0,.62,0),(1.25,.3,2.5),.05); f.at(mat='steel').cyl((0,.72,1.5),.05,1.5,'x',10,.01); lamp(f,(.52,1.02,1.47),.13); lamp(f,(-.52,1.02,1.47),.13)
    f.at(mat='rubber').box((0,.52,1.52),(1.3,.16,.14),.05); wheels(f,.93,(-1.12,0,1.12),(.46,.42,.46),(.5,.46,.5),'reel',.4); key(f,(0,.92,-1.5),1.05)
    f.at('turret','brass',(0,1.2,.12)); f.cyl((0,1.24,.12),.5,.08,'y',30,.02); f.at(mat='steel').lathe((0,1.28,.12),[(.48,0),(.44,.34),(.4,.44),(.3,.52),(0,.54)],34,bev=0,smooth=50)
    for k in range(18): # thimble dimples
        a=k*2*math.pi/18
        for j in range(3): f.at(mat='iron').ball((math.cos(a+j*.17)*(.468-.022*j),1.35+.09*j,.12+math.sin(a+j*.17)*(.468-.022*j)),.024,6)
    f.at(mat='paint').ring((0,1.3,.12),.5,.45,.07,'y',34,.015); f.at(mat='tin'); 
    for k in range(21): a=k*2*math.pi/21; f.box((math.cos(a)*.36,1.8,.12+math.sin(a)*.36),(.06,.05,.09),.014,(0,-math.degrees(a),0))
    f.at(mat='paint2').cyl((0,1.81,.12),.33,.06,'y',28,.02)
    f.at('gun','brass',(0,1.52,.5)); f.cyl((0,1.52,.62),.15,.34,'z',18,.03); f.at(mat='steel').cyl((0,1.52,1.15),.085,1.0,'z',18,.012); f.ring((0,1.52,1.64),.125,.06,.16,'z',18,.02); f.at(mat='paint').ring((0,1.52,1.0),.1,.08,.1,'z',18,.012)
    f.meta=dict(track=dict(x=.93,w=.38,kind='band',wheels=[[-1.12,.5,.46],[0,.46,.42],[1.12,.5,.46]]),aerial=[.35,1.7,-.12]); return f
def mallet():
    f=Forge('mallet'); f.dens=.34; f.at('body','paint'); f.prism([(-1.75,.62),(-1.5,1.12),(1.05,1.18),(1.78,.86),(1.72,.55),(1.3,.38),(-1.4,.38)],1.62,(0,0,0),(0,-90,0),.06); f.box((0,1.16,-.55),(1.36,.18,1.7),.05,top=(.92,.95)); f.dens=.4
    for sx in(1,-1): f.box((sx*1.0,1.06,0),(.72,.09,3.35),.03); f.box((sx*1.0,.98,1.72),(.72,.09,.32),.03,(28,0,0)); f.at(mat='paint2').box((sx*1.33,1.0,0),(.05,.16,2.9),.015); f.at(mat='paint')
    f.dens=None; f.at(mat='steel').box((0,.82,1.8),(1.3,.34,.3),.07); f.cyl((0,.82,1.98),.2,.12,'z',26,.03) # hammer-head nose
    bolts(f,[(sx*x,1.13,z) for sx in(1,-1) for x,z in((1.0,-1.4),(1.0,-.5),(1.0,.5),(1.0,1.3))],.07); bolts(f,[(sx*.62,1.27,z) for sx in(1,-1) for z in(-1.25,.1)],.055)
    f.at(mat='iron')
    for i in range(5): f.box((0,1.27,-1.28+i*.13),(.86,.05,.06),.012)
    for sx in(1,-1): f.at(mat='rust').cyl((sx*.5,1.0,-1.78),.1,.5,'z',16,.02); f.ring((sx*.5,1.0,-2.02),.12,.075,.08,'z',16,.012); lamp(f,(sx*.98,1.22,1.6),.13); f.at(mat='steel').box((sx*.98,1.12,1.5),(.06,.12,.06),.01)
    f.at(mat='wood').cyl((1.02,1.2,-.35),.055,1.6,'z',12,.01); f.at(mat='steel').box((1.02,1.2,.55),(.2,.12,.14),.02); f.at(mat='leather').box((1.02,1.2,-.6),(.18,.14,.09),.02); f.box((1.02,1.2,.1),(.18,.14,.09),.02)
    f.at(mat='brass').box((-1.02,1.22,-.8),(.44,.24,.6),.04); f.at(mat='leather').box((-1.02,1.23,-.8),(.47,.26,.07),.01)
    wheels(f,1.0,(-1.36,-.74,-.18,.38,.94,1.46),(.36,.33,.33,.33,.33,.36),(.6,.4,.4,.4,.4,.6),'nut',.36); key(f,(0,.95,-1.82),1.0)
    f.at('turret','iron',(0,1.26,.1)); f.cyl((0,1.28,.1),.72,.08,'y',36,.02); f.dens=.3; f.at(mat='paint').hexa((0,1.53,.1),.78,.44,'y',.07); f.dens=None; f.at(mat='steel').hexa((0,1.79,.1),.5,.1,'y',.03); hatch(f,(.0,1.87,.02),.28,'paint2'); f.at(mat='paint2').box((0,1.52,-.66),(.7,.3,.26),.05)
    f.at(mat='steel').cyl((.42,1.9,.3),.05,.2,'y',10,.01); f.at(mat='lamp').ball((.42,2.02,.3),.055,10); bolts(f,[(math.cos(k*math.pi/3+.52)*.62,1.79,.1+math.sin(k*math.pi/3+.52)*.62) for k in range(6)],.05)
    f.at('gun','iron',(0,1.55,.72)); f.box((0,1.55,.84),(.46,.32,.26),.07); f.at(mat='steel').cyl((0,1.55,1.5),.12,1.35,'z',22,.015); f.ring((0,1.55,2.16),.19,.08,.3,'z',22,.035); f.at(mat='paint').ring((0,1.55,1.3),.15,.11,.14,'z',22,.015)
    f.meta=dict(track=dict(x=1.0,w=.5,kind='chain',wheels=[[-1.36,.6,.36],[-.74,.4,.33],[.94,.4,.33],[1.46,.6,.36]]),aerial=[-.5,1.75,-.35]); return f
def kettle():
    f=Forge('kettle'); f.dens=.36; f.at('body','paint'); f.prism([(-2.0,.7),(-1.85,1.3),(1.35,1.38),(2.02,1.0),(1.95,.6),(1.5,.42),(-1.6,.42)],1.86,(0,0,0),(0,-90,0),.07); f.at(mat='paint')
    for sx in(1,-1): f.box((sx*1.2,1.28,0),(.9,.1,3.9),.03); f.dens=None; f.at(mat='wood'); [f.box((sx*1.64,.98,z),(.08,.5,.86),.025,(0,0,sx*-3)) for z in(-1.4,-.47,.47,1.4)]; bolts(f,[(sx*1.7,y,z) for z in(-1.7,-1.1,-.77,-.17,.17,.77,1.1,1.7) for y in(.84,1.12)],.045,'brass','x'); f.at(mat='paint'); f.dens=.36
    f.dens=None; f.at(mat='copper'); f.lathe((0,1.4,-1.45),[(.34,0),(.34,.36),(.22,.46),(.2,.86),(.26,.92),(.26,1.0),(.17,1.0)],26,smooth=30); f.at(mat='iron').cyl((0,2.36,-1.45),.16,.04,'y',18,.01)
    f.at(mat='brass').rivets([(sx*.98,1.37,z*.3) for sx in(1,-1) for z in range(-6,7)],.05); f.rivets([(x*.25,1.12,1.93) for x in range(-3,4)],.055)
    f.at(mat='iron').prism([(-.95,-.3),(.95,-.3),(1.05,.05),(.7,.3),(-.7,.3),(-1.05,.05)],.12,(0,.82,2.1),(-12,0,0),.05); lamp(f,(.8,1.28,1.86),.17); lamp(f,(-.8,1.28,1.86),.17); 
    f.at(mat='copper').tube([(.98,1.45,-1.6),(1.1,1.56,-1.0),(1.12,1.56,.4),(1.0,1.5,.9),(.7,1.42,1.05)],.05,8); f.at(mat='brass').ring((-1.15,1.44,-.9),.26,.17,.1,'y',26,.03); f.at(mat='glass').cyl((-1.15,1.45,-.9),.17,.05,'y',20,.01)
    wheels(f,1.2,(-1.62,-.8,0,.8,1.62),(.5,.5,.5,.5,.5),(.68,.53,.53,.53,.68),'boiler',.42); key(f,(0,1.05,-2.02),1.25)
    f.at('turret','iron',(0,1.42,.1)); f.cyl((0,1.45,.1),.98,.1,'y',40,.025); f.dens=.28; f.at(mat='copper').lathe((0,1.5,.1),[(.9,0),(1.02,.16),(1.04,.36),(.94,.58),(.72,.74),(.5,.8)],44,bev=0,cap=True,smooth=50); f.dens=None
    f.at(mat='paint').ring((0,1.72,.1),1.075,1.0,.16,'y',44,.03); f.at(mat='brass').lathe((0,2.3,.1),[(.5,0),(.52,.05),(.42,.1),(.2,.15),(.09,.2),(.08,.28),(.14,.34),(.12,.42),(0,.46)],30,smooth=50); f.rivets([(math.cos(k*.3927)*1.0,2.0-.02,.1+math.sin(k*.3927)*1.0) for k in range(16)],.045)
    f.at(mat='iron').tube([(x,1.95+1.02*math.sin(R(a)),.1) for a,x in [(a,1.04*math.cos(R(a))) for a in range(0,181,12)]],.045,8); f.at(mat='wood').tube([(1.04*math.cos(R(a)),1.95+1.02*math.sin(R(a)),.1) for a in range(66,115,8)],.1,12)
    f.at('gun','copper',(0,1.86,.95)); f.lathe((0,1.86,1.0),[(.4,-.15),(.32,.15),(.24,.6),(.2,1.1),(.21,1.35),(.27,1.5)],26,'z',cap=False,smooth=60); f.lathe((0,1.86,1.0),[(.27,1.5),(.2,1.5),(.15,1.2)],26,'z',cap=False); f.at(mat='brass').ring((0,1.86,1.62),.25,.2,.1,'z',26,.02); f.ring((0,1.86,2.42),.3,.24,.1,'z',26,.025); f.at(mat='black').cyl((0,1.86,2.3),.16,.02,'z',18,0)
    f.meta=dict(track=dict(x=1.2,w=.62,kind='strap',wheels=[[-1.62,.68,.5],[-.8,.53,.5],[.8,.53,.5],[1.62,.68,.5]]),smoke=[0,2.4,-1.45],aerial=None); return f
def snapper():
    f=Forge('snapper'); f.dens=.4; f.at('body','paint'); f.prism([(-1.7,.6),(-1.6,.98),(.7,1.0),(.95,1.25),(1.65,1.05),(1.75,.6),(1.4,.42),(-1.4,.42)],1.36,(0,0,0),(0,-90,0),.06); f.dens=None
    f.at(mat='iron'); [f.box((0,.92-.09*i,1.76-.0*i),(.9,.04,.05),.01) for i in range(5)]; f.at(mat='steel').cyl((0,1.2,1.2),.11,.1,'y',18,.02); lamp(f,(.62,1.16,1.6),.14); lamp(f,(-.62,1.16,1.6),.14)
    f.at(mat='paint2'); [f.box((sx*.95,1.02,1.2),(.52,.07,1.1),.03) for sx in(1,-1)]; [f.box((sx*.95,.9,1.78),(.52,.07,.3),.03,(40,0,0)) for sx in(1,-1)]
    wheels(f,.98,(-1.3,-.72,-.12),(.42,.4,.42),(.48,.46,.48),'nut',.36); f.at('body'); 
    for S,sx in(('L',1),('R',-1)): c=(sx*.98,.46,1.2); f.at(f'W{S}9','wood',c); f.lathe(c,[(0,-.2),(.46,-.2),(.46,-.12),(.28,-.06),(.28,.06),(.46,.12),(.46,.2),(0,.2)],30,'x',bev=.012,cap=False); f.at(mat='rubber').ring(c,.48,.43,.12,'x',28,.02); f.at(mat='steel').cyl((c[0]+sx*.21,.46,1.2),.1,.06,'x',12,.015)
    key(f,(0,.8,-1.72),1.0); bolts(f,[(sx*.6,1.02,z) for sx in(1,-1) for z in(-1.4,.5)],.06)
    f.at('turret','iron',(0,1.0,-.45)); f.cyl((0,1.04,-.45),.62,.1,'y',34,.02); f.at(mat='wood').box((0,1.17,-.45),(1.3,.16,2.3),.03); f.at(mat='paint').box((0,1.255,-1.2),(.8,.015,.5),.004); f.at(mat='steel').coil((0,1.4,-.35),.14,1.0,9,.03,'x'); f.cyl((0,1.4,-.35),.05,1.35,'x',10,.01); [f.box((sx*.6,1.32,-.35),(.05,.24,.2),.015) for sx in(1,-1)]; f.tube([(.12,1.27,-1.5),(.12,1.33,-1.0),(.1,1.3,-.6)],.025,6); f.at(mat='brass').box((0,1.28,.35),(.42,.03,.4),.01)
    f.at('gun','steel',(0,1.4,-.35)); f.tube([(.42,1.4,-.35),(.44,1.44,.2),(.44,1.46,.62),(.3,1.47,.74),(-.3,1.47,.74),(-.44,1.46,.62),(-.44,1.44,.2),(-.42,1.4,-.35)],.045,8); f.at(mat='wood').box((0,1.44,.5),(.8,.06,.42),.02); f.at(mat='card').box((0,1.6,.52),(.62,.24,.38),.02); f.at(mat='paint2').box((0,1.725,.52),(.5,.012,.28),.003)
    f.meta=dict(track=dict(x=.98,w=.46,kind='chain',wheels=[[-1.3,.48,.42],[-.72,.46,.4],[-.12,.48,.42]]),aerial=[.5,1.05,.6],arm=1); return f
def wing(f,c,span,ch,ribs,mat='tissue',tips=.3,dih=0):
    f.push(c); f.at(mat=mat); n=8
    prof=[(-ch/2,0),(-ch*.38,.07),(-ch*.15,.1),(ch*.15,.085),(ch*.38,.04),(ch/2,0),(ch*.2,-.012),(-ch*.2,-.012)]
    for sx in(1,-1):
        f.push(rot=(0,0,sx*dih)); f.dens=.4; f.prism([(-z,y) for z,y in prof],span/2-tips,(sx*(span/2-tips)/2,0,0),(0,90,0),0); f.dens=None; pts=[(sx*(span/2-tips+tips*math.sin(R(a))),0,ch/2*math.cos(R(a))) for a in range(0,181,15)]; f.at(mat='balsa').tube(pts,.035,6); 
        f.at(mat=mat); f.push((sx*(span/2-tips),.02,0),s=(tips/(ch/2),1,1)); f.cyl((0,0,0),ch/2*.97,.05,'y',24,.01); f.pop(); f.at(mat='balsa')
        for i in range(ribs+1): x=(span/2-tips)*i/ribs; f.box((sx*x,.045,0),(.045,.125,ch*.98),.012)
        f.box((sx*(span/2-tips)/2,.08,ch*.2),(span/2-tips,.05,.05),.01); f.box((sx*(span/2-tips)/2,.01,ch*.49),(span/2-tips,.06,.05),.015); f.pop()
    f.pop()
def moth():
    f=Forge('moth'); f.at('body','wood'); f.dens=.35; f.lathe((0,.3,-.2),[(.0,-1.75),(.1,-1.7),(.2,-.9),(.33,.2),(.37,.9),(.36,1.3)],22,'z',smooth=60); f.dens=None; f.at(mat='paint').lathe((0,.3,-.2),[(.375,.95),(.39,1.0),(.39,1.35),(.3,1.5),(.12,1.55)],26,'z',smooth=40); f.at(mat='steel').ring((0,.3,1.1),.41,.36,.08,'z',26,.02)
    for k in range(5): a=k*2*math.pi/5+.3; f.at(mat='iron').cyl((math.cos(a)*.42,.3+math.sin(a)*.42,.95),.075,.2,'z',12,.02,rot=(0,0,0)); 
    f.at(mat='leather').ring((0,.62,-.25),.24,.16,.08,'y',22,.03); f.at(mat='glass').box((0,.75,.05),(.34,.18,.02),.005,(-28,0,0)); f.at(mat='paint2').cyl((0,.66,-.25),.13,.12,'y',14,.04)
    f.at(mat='balsa')
    for sx in(1,-1):
        for z in(.42,-.12): f.tube([(sx*.25,.45,z),(sx*.45,1.1,z)],.03,6); f.tube([(sx*1.55,.18,z),(sx*1.55,1.12,z)],.032,6)
        f.at(mat='steel').tube([(sx*.35,.2,.4),(sx*1.55,1.1,.42)],.01,5); f.tube([(sx*.45,1.1,.4),(sx*1.55,.2,.42)],.01,5); f.at(mat='balsa').tube([(sx*.18,.05,.5),(sx*.5,-.3,.6)],.03,6); f.at(mat='rubber').ring((sx*.55,-.32,.6),.2,.12,.09,'x',22,.03); f.at(mat='paint2').cyl((sx*.55,-.32,.6),.13,.07,'x',18,.015); f.at(mat='brass').cyl((sx*.3,.55,1.0),.04,.9,'z',10,.008); f.at(mat='balsa')
    f.at('tail','tissue',(0,.35,-1.75)); f.prism([(-.8,-.28),(.8,-.28),(.62,.25),(-.62,.25)],.04,(0,.42,-1.72),(90,0,0),.01); f.prism([(-.3,0),(.38,0),(.2,.62),(-.12,.66),(-.36,.3)],.04,(0,.4,-1.75),(0,-90,0),.01); f.at(mat='balsa').box((0,.42,-1.5),(1.55,.05,.05),.012); f.tube([(0,.42,-1.4),(0,1.04,-1.6),(0,1.0,-1.9),(0,.4,-2.05)],.025,6)
    f.at('wingL','tissue',(.35,.7,.15)); f.at('wingR','tissue',(-.35,.7,.15)); 
    f.at('wings','tissue',(0,.7,.15)); wing(f,(0,1.12,.15),4.6,.95,5,tips=.34,dih=2); wing(f,(0,.16,.15),4.0,.85,4,tips=.3,dih=3)
    f.at('prop','wood',(0,.3,1.42)); f.at(mat='brass').lathe((0,.3,1.36),[(.13,0),(.11,.1),(0,.2)],18,'z',smooth=60); f.at(mat='wood'); [f.box((0,.3+s*.38,1.42),(.13,.72,.04),.018,(0,s*24,0),top=(.55,1)) if s>0 else f.box((0,.3-.38,1.42),(.13,.72,.04),.018,(0,24,180),top=(.55,1)) for s in(1,-1)]
    f.parts={k:v for k,v in f.parts.items() if v}; f.meta=dict(plane=1,guns=[.3,.55,1.5]); return f
def bodkin():
    f=Forge('bodkin'); f.dens=.4; f.at('body','card'); f.box((0,.35,.1),(.8,.72,2.5),.05); f.at(mat='paint').box((0,.35,.1),(.82,.4,2.2),.04); f.dens=None; f.at(mat='paint2').box((0,.73,-.2),(.6,.03,1.1),.01); f.at(mat='cork').lathe((0,.35,1.35),[(.36,0),(.36,.25),(.26,.55),(0,.62)],22,'z',smooth=50); f.at(mat='wood').box((0,.42,-1.6),(.26,.24,1.5),.05,top=(.7,1)); f.at(mat='glass').ball((0,.76,.7),(.24,.22,.34),18,half=True); f.at(mat='brass').ring((0,.76,.7),.27,.22,.05,'y',22,.015)
    f.at('tail','tissue',(0,.5,-2.1)); f.prism([(-1.15,-.3),(1.15,-.3),(.95,.28),(-.95,.28)],.05,(0,.55,-2.1),(90,0,0),.012); f.at(mat='balsa').box((0,.55,-1.83),(2.2,.06,.06),.012); f.at(mat='tissue'); [f.prism([(-.28,-.1),(.34,-.1),(.2,.6),(-.22,.55)],.05,(sx*1.0,.6,-2.1),(0,-90,0),.012) for sx in(1,-1)]
    f.at('wings','tissue',(0,.6,.2)); wing(f,(0,1.28,.2),6.2,1.15,6,tips=.42,dih=1.5); wing(f,(0,.12,.2),5.6,1.05,6,tips=.4,dih=2.5); f.at(mat='balsa')
    for sx in(1,-1):
        for x in(1.35,2.45):
            for z in(.5,-.15): f.tube([(sx*x,.2,z),(sx*x,1.3,z)],.036,6)
        f.at(mat='steel').tube([(sx*1.35,.2,.5),(sx*2.45,1.3,.5)],.012,5); f.tube([(sx*1.35,1.3,.5),(sx*2.45,.2,.5)],.012,5)
        f.at(mat='cork').cyl((sx*1.35,.66,.3),.27,1.0,'z',22,.05); f.at(mat='steel').ring((sx*1.35,.66,.78),.3,.26,.1,'z',22,.02); f.at(mat='paint').ring((sx*1.35,.66,.1),.285,.26,.24,'z',22,.02)
        for k in range(3): f.at(mat='wood').box((sx*(.62+.2*k),-.02,.45),(.07,.07,1.1),.008); f.at(mat='match').ball((sx*(.62+.2*k),-.02,1.05),(.075,.075,.13),10)
        f.at(mat='steel').tube([(sx*1.35,.4,.35),(sx*1.35,-.3,.45)],.035,6); f.at(mat='rubber').ring((sx*1.35,-.34,.45),.24,.14,.12,'x',22,.035); f.at(mat='paint2').cyl((sx*1.35,-.34,.45),.15,.09,'x',18,.02); f.at(mat='balsa')
    for sx,S in((1,'prop'),(-1,'prop2')):
        c=(sx*1.35,.66,.9); f.at(S,'brass',c).lathe((c[0],.66,.84),[(.11,0),(.09,.09),(0,.17)],16,'z',smooth=60); f.at(mat='wood')
        for k in range(3): f.push(c,(0,0,120*k)); f.box((0,.34,0),(.13,.62,.04),.016,(0,24,0),top=(.55,1)); f.pop()
    f.meta=dict(plane=1,guns=[.8,0,1.1]); return f
def greaser():
    f=Forge('greaser'); f.dens=.5; f.at('body','grime'); f.lathe((0,1.35,-.2),[(.0,-2.4),(1.0,-2.35),(1.12,-2.1),(1.12,1.5),(.95,1.9),(.55,2.3),(.5,2.5)],40,'z',smooth=40); f.dens=None; f.at(mat='iron')
    for z in(-2.2,-.9,.5,1.35): f.ring((0,1.35,z),1.19,1.1,.12,'z',40,.03)
    f.box((0,.7,0),(2.2,.55,4.7),.08); [f.box((sx*1.55,1.3,0),(.95,.12,5.1),.04) for sx in(1,-1)]; f.at(mat='rust'); [f.box((sx*2.02,.98,z),(.08,.55,1.1),.03) for sx in(1,-1) for z in(-1.9,-.65,.65,1.9)]; bolts(f,[(sx*2.08,y,z) for sx in(1,-1) for z in(-2.3,-1.5,-1.05,-.25,.25,1.05,1.5,2.3) for y in(.82,1.14)],.06,'steel','x')
    f.at(mat='steel').prism([(-1.8,-.4),(1.8,-.4),(2.0,.1),(1.2,.42),(-1.2,.42),(-2.0,.1)],.16,(0,.8,2.72),(-14,0,0),.06); [f.cyl((x,.66,2.95),.09,.5,'z',12,.02,r2=.01) for x in(-1.4,-.7,0,.7,1.4)]
    for sx in(1,-1): lamp(f,(sx*1.3,1.62,2.35),.26); f.at(mat='rust').tube([(sx*.8,2.2,-2.2),(sx*.95,2.7,-2.35),(sx*.95,3.1,-2.4)],.14,12)
    f.at(mat='rubber').tube([(1.1,1.9,-1.4),(1.6,2.2,-.8),(1.5,2.3,0),(.9,2.5,.2)],.09,10); f.at(mat='paint2').box((0,2.42,-1.5),(.9,.1,.8),.03)
    wheels(f,1.55,(-2.0,-1.0,0,1.0,2.0),(.62,.62,.62,.62,.62),(.82,.66,.66,.66,.82),'nut',.56); key(f,(0,1.5,-2.65),1.7)
    f.at('turret','iron',(0,2.4,.1)); f.cyl((0,2.46,.1),1.05,.14,'y',40,.03); f.at(mat='grime').hexa((0,2.8,.1),1.05,.6,'y',.1); hatch(f,(0,3.14,-.1),.42,'rust'); bolts(f,[(math.cos(k*math.pi/3+.52)*.86,3.12,.1+math.sin(k*math.pi/3+.52)*.86) for k in range(6)],.08); f.at(mat='lamp').ball((.6,3.25,.5),.12,12); f.at(mat='steel').ring((.6,3.18,.5),.15,.1,.08,'y',16,.015)
    f.at('gun','steel',(0,2.8,.9)); f.box((0,2.8,1.1),(1.0,.46,.5),.08); 
    for sx in(1,-1): f.at(mat='steel').cyl((sx*.28,2.8,2.1),.15,1.8,'z',20,.02); f.at(mat='brass').ring((sx*.28,2.8,2.95),.2,.1,.22,'z',20,.03); f.at(mat='rust').ring((sx*.28,2.8,1.8),.19,.14,.2,'z',20,.02)
    f.meta=dict(track=dict(x=1.55,w=.85,kind='chain',wheels=[[-2.0,.82,.62],[-1.0,.66,.62],[1.0,.66,.62],[2.0,.82,.62]]),smoke=[.95,3.1,-2.4],aerial=None); return f
def sweeper():
    f=Forge('sweeper'); f.dens=.7; f.at('body','grime'); f.prism([(-3.6,.7),(-3.7,2.0),(-2.9,2.7),(1.6,2.75),(3.1,2.1),(3.5,1.2),(3.4,.7)],6.0,(0,0,0),(0,-90,0),.14); f.at(mat='paint2').box((0,2.78,-.6),(4.6,.1,3.6),.04); f.dens=None
    f.at(mat='iron'); [f.box((sx*3.05,1.55,0),(.18,1.7,6.9),.07) for sx in(1,-1)]; f.box((0,.95,3.6),(6.4,.3,.3),.08); f.at(mat='steel'); f.rivets([(sx*3.16,y,-3.1+z*.62) for sx in(1,-1) for z in range(11) for y in(.95,2.2)],.08)
    f.at(mat='rust').prism([(-3.3,-.45),(3.3,-.45),(3.5,.1),(3.2,.5),(-3.2,.5),(-3.5,.1)],.2,(0,.85,4.35),(-24,0,0),.07); [f.box((x,.5,4.7),(.1,.3,.5),.03) for x in(-3,-2,-1,0,1,2,3)]
    f.at(mat='leather').lathe((0,2.9,-2.2),[(1.0,0),(1.5,.5),(1.65,1.1),(1.4,1.8),(.8,2.2),(.45,2.35)],30,smooth=60); f.at(mat='brass').ring((0,5.2,-2.2),.55,.42,.24,'y',28,.05); f.at(mat='patch'); f.box((1.2,3.95,-1.25),(.7,.7,.06),.02,(8,48,4)); 
    for sx in(1,-1): lamp(f,(sx*2.0,2.55,2.75),.42); f.at(mat='rust').tube([(sx*2.4,2.8,-3.0),(sx*2.55,3.6,-3.2),(sx*2.5,4.4,-3.4)],.2,12); f.at(mat='steel').ring((sx*2.5,4.4,-3.4),.27,.18,.2,'y',18,.03)
    f.at(mat='wood').tube([(0,2.6,-3.3),(0,4.6,-4.1),(0,7.4,-5.2)],.17,12); f.at(mat='rubber').tube([(0,7.2,-5.12),(0,8.3,-5.55)],.24,12)
    wheels(f,2.75,(-2.6,-1.3,0,1.3,2.6),(.8,.8,.8,.8,.8),(.95,.86,.86,.86,.95),'nut',.8); key(f,(0,2.0,-3.7),2.4)
    for S,z in(('brush',3.0),('brush2',-3.2)): # spinning brushes
        c=(0,.95,z); f.at(S,'wood',c).cyl(c,.4,5.4,'x',20,.05); f.at(mat='bristle')
        for i in range(22):
            for k in range(9): a=k*2*math.pi/9+i*.33; f.push((-2.55+i*.243,.95,z),(math.degrees(a),0,0)); f.box((0,.62,0),(.13,.62,.13),.03,top=(1.6,1.6),seg=1); f.pop()
    f.at('turret','iron',(0,2.85,.6)); f.cyl((0,2.92,.6),1.35,.18,'y',44,.04); f.at(mat='grime').lathe((0,3.0,.6),[(1.25,0),(1.3,.6),(1.0,1.15),(.5,1.35),(0,1.4)],36,smooth=45); hatch(f,(0,4.42,.5),.5,'rust'); f.at(mat='steel').rivets([(math.cos(k*.3927)*1.3,3.55,.6+math.sin(k*.3927)*1.3) for k in range(16)],.09)
    f.at('gun','iron',(0,3.6,1.6)); f.box((0,3.6,1.8),(1.5,.7,.7),.1)
    for k in range(3): x=(k-1)*.46; f.at(mat='steel').cyl((x,3.6,2.9),.18,2.0,'z',20,.025); f.at(mat='bristle').ring((x,3.6,3.75),.27,.12,.4,'z',14,.03)
    f.meta=dict(track=dict(x=2.75,w=1.1,kind='chain',wheels=[[-2.6,.95,.8],[-1.3,.86,.8],[1.3,.86,.8],[2.6,.95,.8]]),smoke=[2.5,4.5,-3.4],aerial=None); return f
if __name__=='__main__':
    L=dict(sprat=sprat,mallet=mallet,kettle=kettle,snapper=snapper,moth=moth,bodkin=bodkin,greaser=greaser,sweeper=sweeper); import os; os.makedirs('public/models',exist_ok=True); o=sys.argv[1:] or L; pack([L[k]() for k in o],'public/models/machines.bin' if len(o)==8 else '/tmp/m.bin')
