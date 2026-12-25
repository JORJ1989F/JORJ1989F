# Set dressing for all five places: every barrel, bench and boulder. Produced by Jack Orville Rose Jr
import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from sdf import *
import os
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../public/models/')
g=Glb();rng=np.random.default_rng(4)
class M: # list of solids with colour and gloss, meshed one by one and merged
    def __init__(s): s.m=[]
    def add(s,f,lo,hi,col,gl=.1,t=300,h=.02,mirror=False):
        G=Grid(lo,hi,h);m=mesh(f((G.x,G.y,G.z)),G,t)
        if m is None: print('empty');return s
        c=col(m[0]) if callable(col) else np.tile(np.append(hexc(col),gl),(len(m[0]),1));m=m[:3]+(c.astype(f32),);s.m.append(m)
        if mirror: s.m.append(flipx(m))
        return s
    def done(s,name): g.mesh(name,merge(s.m))
def shade(col,gl,f=None,amp=.25):
    b=hexc(col)
    def k(p):
        v=1+amp*np.sin(p[:,0]*31+p[:,1]*17)*np.sin(p[:,2]*27+p[:,1]*9) if f is None else f(p)
        return np.concatenate([np.clip(b*v[:,None],0,1),np.full((len(p),1),gl)],1)
    return k
def top(col,cap,gl=.1,lim=.55,n=9): # moss or snow settles on whatever faces up; needs a normal so uses height noise
    a,b=hexc(col),hexc(cap)
    return lambda p:np.concatenate([a*(.8+.35*np.abs(np.sin(p[:,0]*n+p[:,2]*n*1.3+p[:,1]*5)))[:,None],np.full((len(p),1),gl)],1)
S=lambda P:(np.abs(P[0]),P[1],P[2])
Q=lambda P:(np.abs(P[0]),P[1],np.abs(P[2]))
IR='#1b1c1f';WD='#6a4a2f';WL='#8d6a45';BR='#b98a3a'
# barrel, crates, churns
m=M();staves=lambda p:1+.28*np.sign(np.sin(np.arctan2(p[:,0],p[:,2])*9))*.5+.1*np.sin(p[:,1]*40)
m.add(lambda P:smax(np.sqrt(P[0]**2+P[2]**2)-(.34-.42*(P[1]-.48)**2)+.006*np.cos(np.arctan2(P[0],P[2])*18),np.abs(P[1]-.48)-.47,.02),(-.4,-.02,-.4),(.4,1.,.4),shade(WD,.15,staves),t=1500)
for y in(.12,.32,.64,.84): m.add(lambda P:smax(np.abs(np.sqrt(P[0]**2+P[2]**2)-(.345-.42*(P[1]-.48)**2))-.010,np.abs(P[1]-y)-.028,.004),(-.4,y-.06,-.4),(.4,y+.06,.4),'#3a3532',.6,500,.016)
m.done('barrel')
m=M()
for(x,y,z,s,a) in((0,.3,0,.3,8),(.08,.82,.03,.22,-14),(.62,.22,.1,.22,20)):
    m.add(lambda P:smax(box(P,(x,y,z),(s,s,s),.012,(0,a,0)),-smax(box(P,(x,y,z),(s*.80,s*.80,s*1.2),.0,(0,a,0)),-box(P,(x,y,z),(s*.9,s*.9,s*.93),0,(0,a,0)),0),.01),(x-s*1.5,y-s*1.1,z-s*1.5),(x+s*1.5,y+s*1.1,z+s*1.5),shade(WL,.08,lambda p:1+.18*np.sign(np.sin(p[:,1]*42))+.08*np.sin(p[:,0]*60)),t=900)
m.done('crates')
m=M()
for x,z,k in((0,0,1.),(.42,.10,.96)): m.add(lambda P:smin(smax(np.sqrt((P[0]-x)**2+(P[2]-z)**2)-np.interp(P[1],[0,.06,.42*k,.56*k,.70*k,.74*k],[.165,.175,.175,.10,.105,.12]),np.abs(P[1]-.37*k)-.37*k,.015),tor((np.abs(P[0]-x),P[1],P[2]-z),(.16,.50*k,0),.055,.012,'z'),.01),(x-.27,-.02,z-.2),(x+.27,.8,z+.2),shade('#a8adb2',.75,amp=.12),t=900,h=.017)
m.done('churns')
# bench, well, post box, lantern post
m=M()
for y,z,a in((.46,-.12,0),(.46,.02,0),(.46,.16,0),(.68,-.27,-14),(.84,-.31,-14)): m.add(lambda P:box(P,(0,y,z),(.80,.018 if a==0 else .055,.055 if a==0 else .018),.012,(a,0,0)),(-.86,y-.1,z-.1),(.86,y+.1,z+.1),shade(WL,.2,lambda p:1+.14*np.sin(p[:,0]*21+p[:,1]*90)),t=160,h=.022)
m.add(lambda P:smin(smin(cap(S(P),(.66,0,.20),(.66,.44,.14),.022),cap(S(P),(.66,0,-.26),(.66,.96,-.34),.022),.02),smin(cap(S(P),(.66,.44,.16),(.66,.44,-.28),.02),tor(S(P),(.66,.22,-.02),.12,.012,'x'),.01),.02),(-.72,-.02,-.42),(.72,1.02,.28),IR,.5,1300,.017)
m.done('bench')
m=M().add(lambda P:smax(np.abs(np.sqrt(P[0]**2+P[2]**2)-.72)-.13+.02*np.sin(np.arctan2(P[0],P[2])*14+np.floor(P[1]*5)*2.)-.0,np.abs(P[1]-.4)-.42,.04),(-1.,-.05,-1.),(1.,.9,1.),shade('#77706a',.12,lambda p:.8+.45*np.abs(np.sin(np.arctan2(p[:,0],p[:,2])*7+np.floor(p[:,1]*5)*1.7))),t=2200,h=.032)
m.add(lambda P:smin(cap(S(P),(.80,.6,0),(.80,2.1,0),.055),cap(P,(-.80,1.75,0),(.80,1.75,0),.05),.02),(-.95,.6,-.15),(.95,2.2,.15),WD,.1,500,.03).add(lambda P:smax(np.abs(P[1]-2.55+S(P)[2]*0+np.abs(P[2])*.75)-.045,np.maximum(np.abs(P[0])-1.1,np.abs(P[2])-.8),.01),(-1.2,1.8,-.9),(1.2,2.7,.9),shade('#6b3a2c',.25,lambda p:1+.25*np.sign(np.sin(p[:,0]*22))),t=900,h=.035).add(lambda P:smax(np.sqrt(P[0]**2+P[2]**2)-.13-.05*(P[1]-1.1),np.abs(P[1]-1.12)-.13,.01),(-.2,.95,-.2),(.2,1.3,.2),WL,.2,300,.02).add(lambda P:cap(P,(0,1.25,0),(0,1.75,0),.012),(-.05,1.2,-.05),(.05,1.8,.05),'#b5a581',0,60,.014);m.done('well')
m=M().add(lambda P:smin(smax(np.sqrt(P[0]**2+P[2]**2)-.20,np.abs(P[1]-.72)-.62,.03),smin(ell(P,(0,1.36,0),(.24,.13,.24)),smax(np.sqrt(P[0]**2+P[2]**2)-.24,np.abs(P[1]-.09)-.09,.02),.02),.02),(-.3,-.02,-.3),(.3,1.55,.3),shade('#a3261a',.6,amp=.08),t=1600).add(lambda P:box(P,(0,1.14,.19),(.12,.018,.03),.006),(-.16,1.08,.1),(.16,1.2,.26),'#0c0a09',.1,120,.012).add(lambda P:box(P,(0,.92,.195),(.09,.12,.014),.006),(-.13,.76,.14),(.13,1.08,.24),'#efe2c4',.2,120,.012);m.done('postbox')
m=M().add(lambda P:smin(smin(smax(np.sqrt(P[0]**2+P[2]**2)-np.interp(P[1],[0,.10,.16,.55,.62,.70,3.9],[.20,.20,.13,.115,.15,.075,.045]),np.abs(P[1]-1.95)-1.95,.02),smin(cap(P,(0,3.72,0),(0,3.98,.35),.028),cap(P,(0,3.98,.35),(0,4.02,.74),.026),.05),.03),smin(tor(P,(0,3.62,.17),.13,.016,'x'),cap(P,(0,4.02,.74),(0,3.92,.80),.022),.01),.02),(-.25,-.02,-.25),(.25,4.15,.95),IR,.55,2600,.026)
m.add(lambda P:smin(smax(np.sqrt(P[0]**2+(P[2]-.80)**2)-(.21-.55*(P[1]-3.80)),np.abs(P[1]-3.92)-.10,.012),ell(P,(0,4.02,.80),(.05,.05,.05)),.02),(-.3,3.75,.5),(.3,4.12,1.1),IR,.55,700,.018);[m.add(lambda P:cap(P,(sx*.15,3.42,.80+sz*.15),(sx*.20,3.82,.80+sz*.20),.012),(sx*.17-.06,3.38,.80+sz*.17-.06),(sx*.17+.06,3.86,.80+sz*.17+.06),IR,.5,60,.012) for sx in(-1,1) for sz in(-1,1)];m.add(lambda P:box(P,(0,3.41,.80),(.17,.018,.17),.008),(-.2,3.36,.6),(.2,3.46,1.),IR,.5,120,.014);m.done('lamp')
g.mesh('lampglass',M().add(lambda P:smax(np.maximum(np.abs(P[0]),np.abs(P[2]-.80))-(.142+.11*(P[1]-3.43)),np.abs(P[1]-3.62)-.18,.01),(-.24,3.4,.56),(.24,3.84,1.04),'#fff3d6',1,200,.017).m[0][:3])
# telegraph pole with insulators, snow marker pole, milestone, signpost
m=M().add(lambda P:cap(P,(0,-.4,0),(.03,7.6,0),.125,.085),(-.2,-.4,-.2),(.2,7.75,.2),shade('#4a382a',.05,lambda p:1+.2*np.sin(p[:,1]*3+np.arctan2(p[:,0],p[:,2])*5)),t=420,h=.045)
for y in(7.1,6.55): m.add(lambda P:box(P,(0,y,.0),(.85,.05,.045),.01),(-.95,y-.1,-.1),(.95,y+.1,.1),'#4d3b2c',.05,120,.03)
for y in(7.1,6.55):
    for x in(-.72,-.38,.38,.72): m.add(lambda P:smin(cap(P,(x,y+.05,0),(x,y+.13,0),.012),smin(ell(P,(x,y+.18,0),(.05,.045,.05)),ell(P,(x,y+.13,0),(.036,.03,.036)),.01),.01),(x-.08,y+.03,-.08),(x+.08,y+.26,.08),'#cfd8d4',.85,130,.012)
m.done('pole')
m=M().add(lambda P:smin(smax(box(P,(0,.32,0),(.17,.34,.10),.03),-(P[1]+.05),.01),smax(cyl(P,(0,.62,0),.17,.10,'z',.03),0*P[1]-9,0),.02),(-.25,-.06,-.16),(.25,.85,.16),shade('#a9a59a',.1,amp=.12),t=700).add(lambda P:box(P,(0,.50,.10),(.10,.10,.012),.004),(-.13,.36,.06),(.13,.64,.14),'#23201d',.2,80,.014);m.done('milestone')
m=M().add(lambda P:cap(P,(0,-.2,0),(0,2.5,0),.055),(-.1,-.2,-.1),(.1,2.6,.1),'#d8d0bc',.2,200,.028)
for y,a,w in((2.25,20,.55),(1.98,-35,.48),(1.72,160,.5)): m.add(lambda P:smax(box(P,(w*.62*np.cos(np.radians(a)),y,-w*.62*np.sin(np.radians(a))),(w,.095,.02),.01,(0,a,0)),0*P[1]-9,0),(-1.2,y-.14,-1.2),(1.2,y+.14,1.2),shade('#e8dfc6',.3,amp=.08),t=220,h=.022)
m.done('signpost')
# boulders, stumps, logs, mushrooms
for k in range(4):
    r=np.random.default_rng(40+k);d=[(V(*r.normal(0,1,3)),r.uniform(.42,.86)) for _ in range(17)]
    def f(P):
        F=ell(P,(0,.42,0),(1.02,.72,.86))
        for a,b in d: a=a/np.linalg.norm(a);F=smax(F,(P[0]*a[0]+(P[1]-.42)*a[1]*1.25+P[2]*a[2])-b*.86,.05)
        return F+.018*np.sin(P[0]*9+P[1]*7)*np.sin(P[2]*8-P[1]*5)+.006*np.sin(P[0]*31)*np.sin(P[2]*29+P[1]*23)
    M().add(f,(-1.1,-.35,-1.),(1.1,1.2,1.),shade('#7a756d',.08,lambda p:.72+.5*np.clip(p[:,1],0,1)+.12*np.sin(p[:,0]*13)*np.sin(p[:,2]*11)),t=1300,h=.042).done('rock%d'%k)
m=M().add(lambda P:smin(smax(np.sqrt(P[0]**2+P[2]**2)-(.33+.10*np.exp(-P[1]*6)*(1+np.sin(np.arctan2(P[0],P[2])*5)))+.014*np.sin(np.arctan2(P[0],P[2])*19+P[1]*6),np.abs(P[1]-.2)-.32,.02),cap(P,(.25,.05,.2),(.75,-.1,.5),.09,.04),.1),(-.6,-.15,-.6),(.9,.6,.7),(lambda p:np.where((p[:,1]>.49)[:,None],np.append(hexc('#b58c58'),.1)*(.8+.22*np.sin(np.hypot(p[:,0],p[:,2])*95))[:,None],np.append(hexc('#4a3526'),.05)*(.8+.3*np.sin(np.arctan2(p[:,0],p[:,2])*17))[:,None])),t=1500,h=.026)
def mush(m,x,y,z,s,c='#b3331f'):
    m.add(lambda P:cap(P,(x,y,z),(x,y+.10*s,z),.020*s,.015*s),(x-.05*s,y-.02,z-.05*s),(x+.05*s,y+.14*s,z+.05*s),'#e6dcc6',.2,80,.010*s**.5);m.add(lambda P:smax(ell(P,(x,y+.10*s,z),(.075*s,.055*s,.075*s)),-(P[1]-y-.092*s),.006),(x-.1*s,y+.06*s,z-.1*s),(x+.1*s,y+.18*s,z+.1*s),lambda p:np.where((np.sin((p[:,0]-x)*130/s)*np.sin((p[:,2]-z)*120/s)>.62)[:,None],np.append(hexc('#efe6d4'),.3),np.append(hexc(c),.6)),t=260,h=.010*s**.5)
mush(m,-.30,.0,.36,1.6);mush(m,-.12,.0,.45,1.1);mush(m,.42,.02,.36,1.3,'#b07a3a');m.done('stump')
m=M().add(lambda P:smin(cap(P,(-1.7,.30,0),(1.6,.26,.15),.30,.24),cap(P,(-.4,.35,0),(-.1,.85,.25),.07,.03),.08)+.016*np.sin(np.arctan2(P[1]-.28,P[2])*15+P[0]*2.4),(-2.1,-.1,-.5),(2.,1.,.6),(lambda p:np.where((p[:,1]+.06*np.sin(p[:,0]*8)>.40)[:,None],np.append(hexc('#4b6a26'),0.)*(.8+.35*np.sin(p[:,0]*37)*np.sin(p[:,2]*41))[:,None],np.append(hexc('#4a3728'),.05)*(.85+.25*np.sin(p[:,0]*9))[:,None])),t=1700,h=.036);mush(m,.3,.50,.08,1.5,'#c98a3a');mush(m,.48,.49,.02,1.1,'#c98a3a');m.done('deadlog')
# village cart, fence panel, flower box, woodpile
m=M()
for sx in(-1,1):
    m.add(lambda P:smin(tor(P,(sx*.62,.52,-.2),.47,.035,'x'),np.minimum.reduce([smax(np.abs((P[1]-.52)*np.cos(a)-(P[2]+.2)*np.sin(a))-.022,np.sqrt((P[1]-.52)**2+(P[2]+.2)**2)-.46,0) for a in np.arange(5)*np.pi/5])*1.+np.maximum(0,np.abs(P[0]-sx*.62)-.025),.01),(sx*.62-.08,-.02,-.74),(sx*.62+.08,1.06,.34),WD,.15,1100,.02)
m.add(lambda P:smax(box(P,(0,.80,.05),(.52,.22,.95),.02),-box(P,(0,.92,.05),(.46,.26,.89),.01),.01),(-.6,.5,-1.),(.6,1.1,1.1),shade(WL,.08,lambda p:1+.2*np.sign(np.sin(p[:,1]*38))),t=700,h=.028).add(lambda P:cap(S(P),(.42,.66,.9),(.42,.60,2.0),.035),(-.5,.5,.8),(.5,.75,2.1),WD,.1,240,.03).add(lambda P:ell(P,(0,1.02,.05),(.47,.24,.86))+.03*np.sin(P[0]*23)*np.sin(P[2]*19),(-.55,.75,-.9),(.55,1.35,1.),shade('#b59a4a',0,lambda p:.75+.45*np.abs(np.sin(p[:,0]*47+p[:,2]*31))),t=900,h=.034);m.done('cart')
m=M()
for i in range(8): x=-.98+i*.28;m.add(lambda P:smax(box(P,(x,.52,0),(.055,.50,.014),.006),(np.abs(P[0]-x)*1.1+P[1])-1.04,.004),(x-.08,-.02,-.04),(x+.08,1.08,.04),shade('#dcd3bd',.12,amp=.12),t=90,h=.018)
for y in(.30,.78): m.add(lambda P:box(P,(0,y,-.03),(1.13,.035,.018),.004),(-1.16,y-.06,-.07),(1.16,y+.06,.02),'#cfc5ad',.12,60,.022)
m.done('fence')
m=M()
for j in range(5):
    for i in range(9-(j%2)):
        x=-.96+i*.24+(j%2)*.12+rng.normal(0,.01);y=.11+j*.20;r=rng.uniform(.095,.118);m.add(lambda P:smax(np.sqrt((P[0]-x)**2+(P[1]-y)**2)-r,np.abs(P[2])-.24,.012),(x-.14,y-.14,-.27),(x+.14,y+.14,.27),lambda p:np.where((np.abs(p[:,2])>.215)[:,None],np.append(hexc('#c39a62'),.1)*(.85+.2*np.sin(np.hypot(p[:,0]-x,p[:,1]-y)*160))[:,None],np.append(hexc('#53402f'),.05)),t=110,h=.026)
m.done('woodpile')
# cliff: minecart, stalactites, pipe bracket, warning lamp; summit: ice, pylon, chair, pennant pole, hut stove; hospital: urn, statue, topiary, trolley
m=M().add(lambda P:smax(smax(np.maximum(np.abs(P[0])-(.46+.18*(P[1]-.7)),np.abs(P[2])-(.72+.18*(P[1]-.7))),np.abs(P[1]-.74)-.34,.03),-smax(np.maximum(np.abs(P[0])-(.42+.18*(P[1]-.7)),np.abs(P[2])-(.68+.18*(P[1]-.7))),.46-P[1],.02),.01),(-.65,.3,-.95),(.65,1.15,.95),shade('#6b3a22',.35,lambda p:.75+.5*np.abs(np.sin(p[:,1]*9+p[:,2]*7))),t=1300,h=.03).add(lambda P:cyl(Q(P),(.40,.20,.45),.20,.05,'x',.02),(-.5,-.02,-.7),(.5,.42,.7),'#2a2725',.5,900,.024).add(lambda P:ell(P,(0,.98,0),(.42,.22,.66))+.05*np.sin(P[0]*15+1)*np.sin(P[2]*13),(-.5,.7,-.75),(.5,1.3,.75),'#3a3c42',.2,800,.034);m.done('minecart')
m=M()
for i in range(9): x,z=rng.uniform(-.8,.8),rng.uniform(-.5,.5);l=rng.uniform(.35,1.3);r=rng.uniform(.07,.16);m.add(lambda P:cap(P,(x,0.05,z),(x+.03,-l,z),r,.012)+.012*np.sin(P[1]*26),(x-.2,-l-.05,z-.2),(x+.2,.2,z+.2),shade('#7d776c',.45,amp=.2),t=220,h=.032)
m.done('stalactites')
m=M()
for i in range(8): x,z=rng.uniform(-.55,.55),rng.uniform(-.4,.4);l=rng.uniform(.5,1.7);t=rng.normal(0,.18,2);r=rng.uniform(.08,.17);m.add(lambda P:smax(cap(P,(x,-.1,z),(x+t[0]*l,l,z+t[1]*l),r,.02),np.abs((P[0]-x)*.8+(P[2]-z)*.6-t[0]*P[1])-r*.72,.01),(x-.6,-.15,z-.6),(x+.6,l+.08,z+.6),'#a9cfe0',.95,240,.034)
m.done('ice')
m=M().add(lambda P:cap(P,(0,-.5,0),(0,8.2,0),.20,.14),(-.3,-.5,-.3),(.3,8.4,.3),shade('#4b6a72',.35,amp=.1),t=300,h=.055).add(lambda P:box(P,(0,8.1,0),(2.1,.11,.11),.02),(-2.2,7.9,-.2),(2.2,8.3,.2),'#4b6a72',.35,160,.05)
for x in(-1.95,1.95):
    for z in(-.35,0,.35): m.add(lambda P:cyl(P,(x,8.30,z),.15,.035,'x',.01),(x-.08,8.1,z-.2),(x+.08,8.5,z+.2),'#22201f',.4,150,.024)
for y in np.arange(.6,7.6,.45): m.add(lambda P:cap(P,(-.20,y,.17),(.20,y,.17),.014),(-.24,y-.04,.12),(.24,y+.04,.22),'#2a2a2c',.4,30,.022)
m.done('pylon')
m=M().add(lambda P:smin(cap(P,(0,0,0),(0,-1.5,-.18),.022),smin(box(P,(0,-1.75,-.10),(.52,.02,.20),.02),box(P,(0,-1.45,-.30),(.52,.26,.02),.02,(-10,0,0)),.02),.02),(-.6,-2.,-.45),(.6,.1,.2),shade('#a3261a',.4,amp=.1),t=900,h=.026).add(lambda P:cap(P,(-.54,-1.45,.12),(.54,-1.45,.12),.018),(-.6,-1.5,.06),(.6,-1.4,.18),IR,.5,80,.02);m.done('chair')
m=M().add(lambda P:smax(np.sqrt(P[0]**2+P[2]**2)-np.interp(P[1],[0,.12,.16,.24,.34,.62,.80,.86],[.26,.26,.12,.10,.24,.36,.40,.44]),np.abs(P[1]-.43)-.43,.02),(-.5,-.02,-.5),(.5,.9,.5),shade('#b3ada0',.15,amp=.12),t=1300,h=.024);m.done('urn')
m=M().add(lambda P:smin(box(P,(0,.45,0),(.55,.45,.55),.05),smin(box(P,(0,.08,0),(.68,.10,.68),.03),box(P,(0,.94,0),(.62,.06,.62),.03),.01),.01),(-.75,-.05,-.75),(.75,1.05,.75),shade('#a9a498',.15,amp=.1),t=700,h=.034)
m.add(lambda P:smin(smin(smin(ell(P,(0,1.42,0),(.30,.42,.27)),ell(P,(0,2.02,.02),(.25,.23,.23)),.06),smin(ell(S(P),(.10,2.40,-.02),(.055,.25,.04),(0,0,-6)),ell(P,(0,1.97,.20),(.09,.075,.09)),.04),.04),smin(smin(cap(P,(.26,1.60,.05),(.42,2.05,.30),.075,.07),cap(P,(-.26,1.60,.05),(-.18,1.35,.30),.075,.07),.04),cap(S(P),(.13,1.10,.05),(.15,1.02,.32),.11,.09),.04),.05),(-.6,.9,-.4),(.65,2.75,.55),shade('#8f9a90',.35,lambda p:.75+.4*np.clip((p[:,1]-1.)/1.6,0,1)+.06*np.sin(p[:,1]*30)),t=3200,h=.028).add(lambda P:smin(box(P,(.43,2.22,.33),(.08,.11,.08),.02),tor(P,(.43,2.38,.33),.05,.012,'z'),.01),(.3,2.05,.2),(.56,2.48,.46),'#e0b04a',.7,260,.016);m.done('statue')
m=M().add(lambda P:smin(ell(P,(0,.55,0),(.62,.60,.62)),smin(ell(P,(0,1.42,0),(.42,.42,.42)),ell(P,(0,2.05,0),(.25,.25,.25)),.02),.02)+.03*np.sin(P[0]*17)*np.sin(P[1]*19)*np.sin(P[2]*18),(-.7,-.05,-.7),(.7,2.35,.7),shade('#3f5e2a',.05,lambda p:.65+.6*np.abs(np.sin(p[:,0]*41)*np.sin(p[:,1]*37)*np.sin(p[:,2]*43))**.5),t=2200,h=.036);m.done('topiary')
# rowing boat, haystack, birdhouse, scarecrow (plush, naturally)
m=M().add(lambda P:smax(smax(ell(P,(0,.42,0),(.62,.48,1.7)),P[1]-.45,.02),-smax(ell(P,(0,.44,0),(.55,.42,1.62)),.08-P[1],.02),.01),(-.75,-.1,-1.8),(.75,.6,1.8),shade('#3f6a72',.3,lambda p:1+.2*np.sign(np.sin(p[:,1]*50))),t=1600,h=.035);[m.add(lambda P:box(P,(0,.36,z),(.50,.02,.12),.01),(-.6,.3,z-.16),(.6,.42,z+.16),WL,.1,90,.03) for z in(-.6,.4)];m.done('boat')
m=M().add(lambda P:cap(P,(0,-.2,0),(0,1.75,0),.035),(-.08,-.2,-.08),(.08,1.8,.08),WD,.05,100,.024).add(lambda P:cap(P,(-.72,1.32,0),(.72,1.32,0),.03),(-.8,1.25,-.07),(.8,1.4,.07),WD,.05,80,.022).add(lambda P:smin(ell(P,(0,1.12,0),(.24,.36,.18)),cap(S(P),(.15,1.32,0),(.62,1.30,0),.085,.075),.06),(-.75,.7,-.25),(.75,1.5,.25),lambda p:np.where((np.sin(p[:,0]*42)*np.sin(p[:,1]*42)>0)[:,None],np.append(hexc('#a33a2a'),0),np.append(hexc('#d8c48a'),0)),t=1300,h=.024).add(lambda P:smin(ell(P,(0,1.72,0),(.20,.19,.18)),ell(S(P),(.15,1.87,0),(.07,.07,.035)),.02),(-.3,1.5,-.25),(.3,2.0,.25),shade('#c9a86a',0,amp=.1),t=900,h=.022).add(lambda P:smin(smax(ell(P,(0,1.90,0),(.18,.20,.18)),1.88-P[1],.01),ell(P,(0,1.885,0),(.34,.022,.34)),.03),(-.38,1.8,-.38),(.38,2.15,.38),'#6b4a2c',.05,600,.022).add(lambda P:smin(ell(S(P),(.075,1.745,.165),(.022,.022,.012)),ell(P,(0,1.68,.18),(.024,.018,.014)),0),(-.12,1.62,.12),(.12,1.8,.22),'#0d0b0b',.9,160,.009);m.done('scarecrow')
m=M().add(lambda P:smax(box(P,(0,.18,0),(.13,.17,.12),.01),-cyl(P,(0,.20,.12),.035,.03,'z'),.004),(-.18,-.02,-.16),(.18,.38,.18),shade('#8a5a3a',.05),t=350,h=.014).add(lambda P:smax(np.abs(P[1]-.47+np.abs(P[0])*.8)-.014,np.maximum(np.abs(P[0])-.20,np.abs(P[2])-.17),.004),(-.24,.28,-.2),(.24,.52,.2),'#7a2f22',.2,160,.014);m.done('birdhouse')
g.save(OUT+'props.glb')
