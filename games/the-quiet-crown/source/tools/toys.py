# The Quiet Crown. Produced by Jack Orville Rose Jr
# Sews the whole plush cast: every animal is a set of soft shapes, stitched, painted and tied to joints.
import sys; sys.path.insert(0,'tools'); from plushlib import *
OUT='public/assets/plush'; os.makedirs(OUT,exist_ok=True)
def BIP(hd=1.08,sh=.22,tail=(-.22,.62),ear=.24): return {'hips':(None,(0,.55,0)),'spine':('hips',(0,.72,0)),'chest':('spine',(0,.92,0)),'head':('chest',(0,hd,0)),'earL':('head',(-.02,hd+.38,ear)),'ear2L':('earL',(-.06,hd+.20,ear+.16)),
 'armL':('chest',(.02,.96,sh)),'foreL':('armL',(.06,.79,sh+.13)),'legL':('hips',(0,.5,.14)),'footL':('legL',(.02,.2,.16)),
 'tail1':('hips',(tail[0],tail[1],0)),'tail2':('tail1',(tail[0]-.17,tail[1]+.02,0)),'tail3':('tail2',(tail[0]-.35,tail[1]+.08,0)),
 'cloth1':('chest',(-.16,1.0,0)),'cloth2':('cloth1',(-.30,.78,0)),'cloth3':('cloth2',(-.38,.55,0)),'prop':('foreL',(.12,.60,sh+.2))}
def limbs(t,arm,leg,hand=None,foot=None,ra=.092,rl=.115,sh=.22,res=.021,pad=None,fl=.17,sleeve=None):
    p=[(E((.13,.60,sh+.19),.13),hand)] if hand else []
    t.add('armL foreL',U(.05,C((.0,.95,sh-.03),(.06,.79,sh+.13),ra,ra*.98),C((.06,.79,sh+.13),(.11,.64,sh+.18),ra*.98,ra*1.12)),arm,paint=p,mirror=True,res=res)
    if sleeve: t.add('armL foreL',LAYER(U(.05,C((.0,.95,sh-.03),(.06,.79,sh+.13),ra,ra*.98),C((.06,.79,sh+.13),(.10,.68,sh+.17),ra*.98,ra*1.1)),.016,HALF((0,-1,0),-.70)),sleeve,fur=.2,mat='cloth',res=.016,mirror=True)
    t.add('legL footL',U(.05,C((0,.52,.13),(.02,.2,.155),rl,rl*.95),E((.08,.09,.165),(fl,.09,.115))),leg,paint=[(E((.1,.03,.165),(fl,.12,.13)),foot)] if foot else [],mirror=True,res=res)
    if pad: t.add('footL',E((.08+fl*.97,.10,.165),(.02,.045,.05)),pad,fur=.2,res=.013,mirror=True)
def smile(t,x,y,w=.07,d=.035,r=.007,col='#1c1210',b='head'): t.thread(b,[(x-abs(u)*.05,y-d*(1-u*u),u*w) for u in np.linspace(-1,1,9)],r,col)
def torso(a=(.25,.235,.265),b=(.205,.19,.225)): return U(.08,E((0,.67,0),a),E((0,.89,0),b))
def body(t,col,belly=None,a=(.25,.235,.265),b=(.205,.19,.225),fur=1): t.add('hips spine chest',torso(a,b),col,paint=[(E((.27,.74,0),(.17,.33,.17)),belly,.02)] if belly else [],res=.021,seam='z',fur=fur)
def coat(t,col,a,b,lo=.56,th=.026,open_=True,fur=.15,mat='cloth',trim=None,paint=()):
    base=torso(a,b); cut=HALF((0,-1,0),-lo)
    if open_: cut=SUB(.01,cut,E((.27,.78,0),(.15,.42,.06)))
    cut.box=base.box; t.add('hips spine chest',LAYER(base,th,cut),col,paint=[*( [(HALF((0,1,0),lo+.035),trim,.008)] if trim else []),*paint],fur=fur,mat=mat,res=.017)
def scarf(t,col,y=1.045,R=.2,r=.06): t.add('chest',TOR((0,y,0),R,r,rot(z=8),(1,1,1.08)),col,fur=.35,mat='cloth',res=.019)
def buttons(t,xs,col='#d8b25a',b='chest'):
    for x,y,z in xs: t.add(b,E((x,y,z),(.014,.022,.022)),col,fur=0,mat='metal',res=.007)
def whiskers(t,x,y,w=.1,l=.13,col='#efe6d2'):
    for s in (1,-1):
        for k in (-1,0,1): t.thread('head',[(x,y,s*w),(x-.01,y+k*.022,s*(w+l*.5)),(x-.04,y+k*.05,s*(w+l))],.0036,col)
def capehood(t,col,lin,back=.40,lo=.42,R=.30): # a shoulder cape that swings on its own joints
    def f(p):
        y=p[:,1]; k=np.clip((1.08-y)/(1.08-lo),0,1); cx=-.03-.12*k; rx=.17+(back-.17)*k**.8; rz=.20+(R-.0)*k**.7*.72; q=np.hypot((p[:,0]-cx)/rx,p[:,2]/rz); d=np.abs((q-1)*np.minimum(rx,rz))-.017; wave=.012*np.sin(np.arctan2(p[:,2],p[:,0]-cx)*9)*k
        d=d-wave*.5; return np.maximum(np.maximum(d,np.maximum(y-1.07,lo-y)),(p[:,0]-(.185-.17*k)))
    f.box=(V(-.62,lo-.02,-.55),V(.25,1.09,.55)); t.add('chest cloth1 cloth2 cloth3',f,col,paint=[(HALF((0,1,0),lo+.045),lin,.008)],fur=.25,mat='cloth',res=.0165)
    t.add('chest',U(.03,TOR((-.02,1.05,0),.19,.05,rot(z=10),(1,1,1.1)),E((-.20,1.06,0),(.10,.09,.17))),col,fur=.25,mat='cloth',res=.017)
# ---------------------------------------------------------------- the lead
def isolde():
    t=Toy('isolde',BIP(tail=(-.24,.58),ear=.20)); F='#c49a64'; W='#ecdcba'; P='#cf8478'; R='#a62a20'
    t.add('head',U(.07,E((.0,1.32,0),(.27,.265,.265)),E((.20,1.23,0),(.14,.115,.155))),F,seam='z',res=.0175,paint=[(E((.29,1.19,0),(.18,.12,.17)),W,.02),(E((.19,1.42,.15),(.09,.035,.06)),W),(E((.19,1.42,-.15),(.09,.035,.06)),W)])
    t.add('earL ear2L',SUB(.02,P2([(-.03,1.53,.14),(-.05,1.60,.26),(-.05,1.50,.38),(-.03,1.28,.42),(.0,1.06,.405)],[.055,.075,.085,.10,.075]),E((.06,1.24,.44),(.05,.20,.06))),F,paint=[(E((.075,1.24,.44),(.075,.23,.10)),P,.015)],mirror=True,res=.0165,fur=1.1)
    t.eye('head',(.232,1.345,.128),.05); t.add('head',U(.012,E((.332,1.262,.014),(.022,.02,.022)),E((.332,1.262,-.014),(.022,.02,.022))),P,fur=.1,mat='velvet',res=.0085); smile(t,.325,1.205,.05,.026); t.thread('head',[(.34,1.247,0),(.334,1.205,0)],.006); whiskers(t,.27,1.22,.12,.13)
    body(t,F,W); limbs(t,F,F,hand=W,foot=W,sh=.22,pad=P,fl=.225,res=.0195)
    capehood(t,R,'#e0a84a'); t.add('chest',E((.165,1.035,0),(.02,.035,.035)),'#d8b25a',fur=0,mat='metal',res=.008)
    t.add('hips',B((-.02,.60,-.335),(.135,.11,.05),.03,rot(x=8)),'#7a4a26',fur=0,mat='leather',res=.012); t.add('hips',B((-.01,.655,-.375),(.14,.06,.03),.02,rot(x=10)),'#8f5a30',fur=0,mat='leather',res=.012); t.add('hips',E((-.01,.61,-.412),(.022,.022,.01)),'#d8b25a',fur=0,mat='metal',res=.006)
    t.add('hips',B((.02,.70,-.335),(.09,.05,.018),.006,rot(x=8,z=6)),'#efe3c6',fur=0,mat='cloth',res=.009); t.add('spine chest',LAYER(torso(),.013,SLAB((0,.72,.70),.545,.021)),'#7a4a26',fur=0,mat='leather',res=.0115)
    t.add('tail1',E((-.28,.60,0),(.10,.10,.10)),W,fur=1.8,res=.018)
    t.add('head',U(.025,CYL((-.035,1.575,0),.05,.165,.175,.03,rot(z=7)),CYL((.0,1.535,0),.012,.19,.19,.01,rot(z=7)),B((.17,1.535,0),(.085,.011,.115),.01,rot(z=-9))),R,fur=.25,mat='velvet',res=.0145); t.add('head',B((.125,1.60,0),(.012,.032,.045),.008,rot(z=7)),'#e2b451',fur=0,mat='metal',res=.0075); t.add('head',TOR((-.02,1.548,0),.176,.011,rot(z=7)),'#e2b451',fur=0,mat='metal',res=.0085); return t
def paws(): # the big pair you look at all day: x is right, y up, z toward you
    t=Toy('paws',{'pl':(None,(-.5,-.4,0)),'pr':(None,(.5,-.4,0))}); F='#c49a64'; W='#ecdcba'; P='#cf8478'; R='#a62a20'
    for b,s in (('pl',-1),('pr',1)):
        X=lambda x,y,z:(s*x,y,z)
        t.add(b,U(.07,C(X(1.02,-1.30,.75),X(.60,-.62,.18),.27,.235),E(X(.47,-.40,.0),(.345,.245,.36)),E(X(.24,-.30,.20),(.13,.115,.15)),*[E(X(.60-.17*i,-.36,-.30),(.115,.13,.16)) for i in range(3)]),F,paint=[(U(.05,E(X(.44,-.20,-.02),(.26,.13,.30)),*[E(X(.60-.17*i,-.25,-.32),(.09,.10,.13)) for i in range(3)]),W,.03)],fur=1.15,res=.027)
        t.add(b,U(.02,E(X(.45,-.165,.03),(.135,.035,.12)),*[E(X(.60-.17*i,-.235,-.27),(.055,.03,.055)) for i in range(3)]),P,fur=.25,mat='velvet',res=.016)
        d=V(s*.42,-.68,.57); d/=np.linalg.norm(d); yy=-d; xx=np.cross(yy,V(0,0,1)); xx/=np.linalg.norm(xx); zz=np.cross(xx,yy); Rm=np.stack([xx,yy,zz],1)
        t.add(b,U(.03,C(X(.80,-.94,.45),X(1.06,-1.36,.80),.325,.36),TOR(X(.79,-.925,.435),.285,.062,Rm)),R,fur=.3,mat='cloth',res=.026); t.add(b,TOR(X(.835,-1.0,.495),.325,.016,Rm),'#e2b451',fur=0,mat='metal',res=.015)
    return t
def P2(pts,rs):
    f=U(.05,*[C(pts[i],pts[i+1],rs[i],rs[i+1]) for i in range(len(pts)-1)]); sc=V(.62,1,1); c=V(-.03,0,0)
    g=lambda p:f((p-c)/sc+c)*.62; g.box=(f.box[0],f.box[1]); return g
# ---------------------------------------------------------------- the people of the marsh
def tobit():
    t=Toy('tobit',BIP(hd=1.04,sh=.23,tail=(-.3,.42))); G='#8a9a5f'; L='#d5cf9d'
    t.add('chest',C((0,.95,0),(.05,1.18,0),.10),G); t.add('head',U(.07,E((.07,1.28,0),(.24,.215,.215)),E((.24,1.22,0),(.12,.115,.15))),G,seam='z',res=.0185,paint=[(E((.29,1.15,0),(.16,.08,.19)),L,.02)]); t.eye('head',(.245,1.335,.115),.034); smile(t,.355,1.19,.09,-.012)
    for s in (1,-1): t.add('head',E((.255,1.415,s*.115),(.03,.02,.06),rot(x=-s*14)),'#eceadf',fur=1.4,res=.012); t.add('head',TOR((.305,1.33,s*.105),.062,.008,rot(z=-80)),'#d8b25a',fur=0,mat='metal',res=.0065)
    t.add('head',C((.315,1.34,.045),(.315,1.34,-.045),.007),'#d8b25a',fur=0,mat='metal',res=.0055); t.add('hips spine chest',E((.03,.75,0),(.24,.30,.25)),L,res=.022,mat='cloth',fur=.3)
    sh=INT(E((-.10,.80,0),(.37,.41,.37)),HALF((1,0,0),.02)); q=[(E((-.43,y,z),(.17,.115,.105)),c,.008) for (y,z),c in zip([(.80,0),(1.04,.12),(1.04,-.14),(.56,.13),(.56,-.12),(.80,.25),(.80,-.25)],['#7a5a34','#5f6b3a','#7a5a34','#5f6b3a','#7a5a34','#5f6b3a','#7a5a34'])]
    t.add('spine',sh,'#4b3a24',paint=q,res=.019,mat='cloth',fur=.3); t.add('spine',TOR((-.03,.80,0),.34,.045,rot(z=90)),'#c2a970',res=.017,mat='cloth',fur=.25); limbs(t,G,G,ra=.085,rl=.115,sh=.23)
    t.add('head',U(.02,CYL((.05,1.49,0),.016,.24,.24,.012,rot(z=-6)),CYL((.03,1.56,0),.07,.165,.175,.03,rot(z=-6)),B((.24,1.475,0),(.09,.012,.13),.01,rot(z=-10))),'#2f4356',fur=.2,mat='velvet',res=.015); t.add('head',B((.205,1.555,0),(.012,.035,.045),.01),'#d8b25a',fur=0,mat='metal',res=.008); return t
def corin():
    t=Toy('corin',BIP(hd=1.2,sh=.17,tail=(-.16,.56),ear=.15)); F='#8a5a36'; W='#f4ecdc'
    t.add('chest',C((0,1.0,0),(0,1.28,0),.125,.12),F,paint=[(E((.14,1.13,0),(.1,.3,.12)),W)]); t.add('head',U(.06,E((.0,1.40,0),(.225,.20,.22)),E((.20,1.35,0),(.17,.09,.11))),F,seam='z',res=.017,paint=[(E((.25,1.31,0),(.24,.085,.16)),W,.015)]); t.add('earL',E((-.03,1.58,.14),(.04,.065,.065)),F,paint=[(E((.025,1.58,.145),(.04,.045,.045)),'#d9a7a0')],mirror=True,res=.013); t.eye('head',(.185,1.435,.11),.036); t.add('head',E((.368,1.372,0),(.026,.022,.032)),'#2a1a16',fur=0,mat='leather',res=.008); smile(t,.345,1.315,.05,.014); whiskers(t,.31,1.335,.05,.15)
    A,B_=(.185,.22,.195),(.165,.19,.18); body(t,F,W,A,B_); coat(t,'#1f5a57',A,B_,.52,.027,trim='#d8b25a'); buttons(t,[(.215,.92,.075),(.225,.82,.075),(.225,.72,.075)]); limbs(t,'#1f5a57',F,hand=W,ra=.066,rl=.082,sh=.17,res=.018,fl=.15)
    t.add('tail1 tail2 tail3',P([(-.14,.55,0),(-.32,.52,0),(-.50,.56,0),(-.66,.68,0)],[.05,.07,.075,.05]),F,paint=[(E((-.66,.68,0),.13),'#16110f',.02)],fur=1.4,res=.018)
    t.add('head',U(.015,CYL((-.02,1.575,0),.013,.21,.21,.01,rot(z=8)),CYL((-.035,1.65,0),.08,.12,.135,.03,rot(z=8))),'#1f5a57',fur=.2,mat='velvet',res=.0145); t.add('head',P([(-.05,1.66,.13),(-.16,1.78,.17),(-.32,1.80,.16)],[.018,.03,.012]),'#e9772e',fur=.8,res=.0125); return t
def marrow():
    t=Toy('marrow',BIP(hd=1.04,sh=.29,tail=(-.33,.66))); F='#e3a99b'; D='#c9827a'
    t.add('head',U(.08,E((-.02,1.28,0),(.28,.265,.29)),CYL((.27,1.23,0),.08,.115,.105,.03,rot(z=-90))),F,seam='z',res=.0195,fur=.6); t.add('head',E((.355,1.23,0),(.018,.085,.10)),D,fur=.1,mat='velvet',res=.012); [t.add('head',E((.375,1.235,s*.04),(.008,.024,.018)),'#5a2a2a',fur=0,mat='cloth',res=.007) for s in (1,-1)]
    t.add('earL',E((.02,1.52,.20),(.035,.10,.085),rot(x=28,z=-35)),F,paint=[(E((.06,1.51,.20),(.03,.075,.06),rot(x=28,z=-35)),D)],mirror=True,res=.014,fur=.6); t.eye('head',(.21,1.37,.135),.032); smile(t,.30,1.12,.09,.03)
    A,B_=(.34,.30,.35),(.27,.21,.29); body(t,F,None,A,B_,.6); base=torso(A,B_); cut=INT(HALF((-1,0,0),.02),HALF((0,-1,0),-.48)); cut.box=base.box; t.add('hips spine chest',LAYER(base,.022,cut),'#efe6d2',fur=.15,mat='cloth',res=.019); limbs(t,F,F,ra=.098,rl=.12,sh=.29,foot=D)
    t.add('head',U(.04,CYL((-.05,1.52,0),.05,.19,.19,.02),E((-.06,1.63,0),(.22,.11,.22))),'#f5efe2',fur=.2,mat='cloth',res=.018); t.add('tail1',TOR((-.38,.72,0),.045,.018,rot(x=60)),F,fur=.4,res=.011); return t
def pippa():
    t=Toy('pippa',BIP(hd=1.0,sh=.19,tail=(-.2,.5),ear=.24),scale=.74); F='#8d8078'; P='#e2a79f'
    t.add('head',U(.07,E((-.0,1.24,0),(.27,.255,.27)),C((.15,1.18,0),(.33,1.17,0),.11,.05)),F,seam='z',res=.018); t.add('earL',E((-.03,1.47,.24),(.04,.17,.165),rot(x=18)),F,paint=[(E((.02,1.47,.245),(.035,.13,.125),rot(x=18)),P)],mirror=True,res=.015); t.eye('head',(.212,1.29,.125),.042); t.add('head',E((.385,1.175,0),(.026,.026,.03)),P,fur=.1,mat='velvet',res=.008); smile(t,.30,1.10,.05,.02); whiskers(t,.32,1.155,.06,.15)
    A,B_=(.22,.22,.23),(.18,.18,.2); body(t,F,'#d8cfc4',A,B_); coat(t,'#d9a637',A,B_,.50,.028,False,trim='#f3e9cf'); limbs(t,F,F,hand=P,foot=P,ra=.07,rl=.09,sh=.19); scarf(t,'#5b7f8c',1.0,.17,.05); t.add('tail1 tail2 tail3',P_t([(-.18,.5,0),(-.35,.42,0),(-.52,.44,0),(-.70,.56,0)],[.024,.02,.016,.01]),P,fur=.1,mat='velvet',res=.01); return t
P_t=P
def nessel():
    t=Toy('nessel',BIP(hd=1.22,sh=.20,tail=(-.3,.68))); W='#e9e3d5'; O='#d98a34'
    t.add('chest head',P([(.0,.95,0),(.06,1.12,0),(.04,1.30,0),(.05,1.45,0)],[.14,.10,.09,.10]),W,res=.018); t.add('head',E((.07,1.50,0),(.17,.145,.145)),W,seam='z',res=.0165); t.add('head',U(.02,E((.27,1.475,0),(.13,.035,.075)),E((.24,1.45,0),(.10,.025,.06))),O,fur=.1,mat='velvet',res=.011); t.eye('head',(.165,1.545,.105),.026)
    t.add('hips spine chest',U(.1,E((-.03,.66,0),(.31,.26,.29)),E((-.24,.72,0),(.18,.11,.16))),W,res=.022,seam='z'); t.add('armL foreL',U(.04,E((-.02,.80,.27),(.19,.16,.055),rot(x=-14)),E((-.10,.68,.31),(.16,.10,.045),rot(x=-14))),'#d8d0bd',mirror=True,res=.018); t.add('legL footL',U(.02,C((0,.45,.13),(.02,.12,.14),.035,.03),E((.10,.035,.14),(.13,.03,.10))),O,fur=.1,mat='velvet',mirror=True,res=.015)
    sh=TOR((-.02,.98,0),.19,.085,rot(z=12),(1.1,1,1.2)); t.add('chest',sh,'#6d4a6e',fur=.6,mat='cloth',res=.02,paint=[(SLAB((0,1,0),.93,.012),'#cbb4d0')]); t.add('head',U(.02,CYL((.05,1.63,0),.014,.20,.19,.01,rot(z=6)),E((.03,1.655,0),(.125,.075,.125))),'#4c3550',fur=.3,mat='velvet',res=.014); return t
def alder():
    t=Toy('alder',BIP(hd=.98,sh=.25,tail=(-.3,.5))); G='#6f9a4a'; L='#dfe0a8'
    t.add('head',U(.07,E((.04,1.20,0),(.27,.19,.31)),E((.06,1.36,.15),(.095,.095,.095)),E((.06,1.36,-.15),(.095,.095,.095))),G,seam='z',res=.0195,fur=.5,paint=[(E((.24,1.09,0),(.24,.11,.30)),L,.02)]); t.eye('head',(.125,1.39,.165),.052); smile(t,.295,1.155,.22,.045,.009)
    A,B_=(.30,.27,.32),(.23,.19,.26); body(t,G,L,A,B_,.5); coat(t,'#4a2f5e',A,B_,.50,.026,trim='#d8b25a',mat='velvet'); limbs(t,'#4a2f5e',G,hand=G,ra=.075,rl=.10,sh=.25,fl=.24); t.add('chest',U(.02,E((.20,1.0,.06),(.03,.045,.06)),E((.20,1.0,-.06),(.03,.045,.06)),E((.21,.99,0),.026)),'#efe6d2',fur=.1,mat='velvet',res=.011); return t
def wilmot():
    t=Toy('wilmot',BIP(hd=1.08,sh=.2,tail=(-.18,.55),ear=.2)); F='#64452f'; W='#d9c3a0'
    t.add('head',U(.07,E((.0,1.30,0),(.27,.225,.265)),E((.19,1.24,0),(.13,.115,.165))),F,seam='z',res=.0185,paint=[(E((.27,1.18,0),(.2,.14,.22)),W,.03)]); t.add('earL',E((-.05,1.44,.235),(.04,.06,.05)),F,mirror=True,res=.013); t.eye('head',(.225,1.355,.115),.038); t.add('head',E((.325,1.275,0),(.03,.035,.055)),'#1b1210',fur=0,mat='leather',res=.009); smile(t,.318,1.21,.08,.03); whiskers(t,.27,1.225,.11,.18)
    A,B_=(.235,.235,.24),(.2,.19,.215); body(t,F,W,A,B_); st=[(SLAB((0,1,0),.60+.10*k,.024),'#efe6d2') for k in range(5)]; coat(t,'#3e5f7a',A,B_,.56,.024,False,paint=st); limbs(t,F,F,ra=.08,rl=.1,sh=.2); t.add('tail1 tail2 tail3',P([(-.15,.53,0),(-.35,.42,0),(-.55,.34,0),(-.75,.33,0)],[.10,.10,.09,.05]),F,res=.02)
    t.add('head',U(.03,CYL((-.02,1.485,0),.014,.34,.33,.012,rot(z=4)),E((-.03,1.52,0),(.16,.13,.16))),'#b9a15f',mat='cloth',fur=.3,res=.017); t.add('head',TOR((-.03,1.51,0),.155,.022,rot(z=4)),'#8a2f26',mat='cloth',fur=.2,res=.011); return t
def spikes(t,b,c,r,n,col,l=.10,x0=.05,rad=.022,seed=1,tip=None):
    rg=np.random.default_rng(seed); fs=[]; c=V(*c); r=V(*r)
    for i in range(n):
        y=1-2*(i+.5)/n; a=i*2.399963; d=V(np.sqrt(max(0,1-y*y))*np.cos(a),y,np.sqrt(max(0,1-y*y))*np.sin(a))
        if d[0]>x0 or d[1]<-.55: continue
        p=c+d*r; q=p+(d+V(-.35,.1,0))*l*rg.uniform(.85,1.15); fs.append(C(tuple(p),tuple(q),rad,rad*.3))
    for i in range(0,len(fs),16): t.add(b,U(.008,*fs[i:i+16]),col if (i//16)%2 else (tip or col),fur=.9,res=.0145)
def juniper():
    t=Toy('juniper',BIP(hd=1.0,sh=.23,tail=(-.3,.5),ear=.2)); F='#c9a57a'; S='#5b4030'
    t.add('head',U(.07,E((.02,1.22,0),(.25,.235,.25)),C((.18,1.17,0),(.36,1.16,0),.10,.05)),F,seam='z',res=.0185); t.eye('head',(.215,1.28,.12),.036); t.add('head',E((.405,1.165,0),.033),'#1b1210',fur=0,mat='leather',res=.009); smile(t,.30,1.09,.05,.02); t.add('earL',E((.03,1.42,.17),(.035,.06,.06)),F,mirror=True,res=.013)
    A,B_=(.27,.25,.28),(.22,.19,.24); body(t,F,None,A,B_); spikes(t,'chest',(-.04,.80,0),(.26,.36,.27),70,S,.12,-.02,tip='#8a6a4e'); spikes(t,'head',(-.03,1.25,0),(.23,.23,.24),46,S,.10,.0,seed=3,tip='#8a6a4e'); base=torso(A,B_); cut=INT(HALF((-1,0,0),-.02),HALF((0,-1,0),-.50)); cut.box=base.box; t.add('hips spine chest',LAYER(base,.022,cut),'#9a4a5c',fur=.2,mat='cloth',res=.018,paint=[(HALF((0,1,0),.56),'#e8c9a0',.008)])
    limbs(t,F,F,ra=.08,rl=.1,sh=.23); t.add('chest',TOR((.02,.95,0),.21,.012,rot(z=28)),'#e8dcc0',fur=0,mat='cloth',res=.01); return t
def quince():
    t=Toy('quince',BIP(hd=1.18,sh=.20,tail=(-.28,.80))); F='#c9742f'; W='#e8c98a'
    t.add('chest head',P([(.02,.92,0),(.06,1.15,0),(.05,1.36,0)],[.19,.145,.13]),F,paint=[(E((.10,1.0,0),(.2,.26,.2)),W,.03)],res=.0185); t.add('head',E((.06,1.42,0),(.165,.15,.145)),F,seam='z',res=.0165); t.add('head',C((.20,1.41,0),(.325,1.385,0),.05,.012),'#e3b04a',fur=0,mat='leather',res=.01); t.eye('head',(.15,1.465,.105),.028)
    t.add('head',U(.02,*[E((.10-.09*k,1.585+.02*np.sin(k*1.4+.4),0),(.05,.075-.008*k,.026)) for k in range(4)]),'#b3281e',fur=.4,mat='velvet',res=.0125); t.add('head',U(.01,E((.20,1.30,.03),(.03,.06,.025)),E((.20,1.30,-.03),(.03,.06,.025))),'#b3281e',fur=.3,mat='velvet',res=.0115)
    A,B_=(.28,.24,.27),(.22,.18,.23); body(t,F,None,A,B_); coat(t,'#e2c15a',A,B_,.56,.028,trim='#8a2f26',mat='velvet'); t.add('armL foreL',U(.04,E((-.02,.82,.25),(.17,.16,.05),rot(x=-14)),E((-.08,.69,.29),(.13,.10,.04),rot(x=-14))),'#a4551f',mirror=True,res=.017); t.add('legL footL',U(.02,C((0,.45,.12),(.02,.10,.13),.034,.028),*[C((.02,.04,.13),(.16*np.cos(a),.03,.13+.12*np.sin(a)),.024,.014) for a in (-.6,0,.6)]),'#e3b04a',fur=0,mat='leather',mirror=True,res=.012)
    for i,(a,c) in enumerate(((-.35,'#1f5a57'),(0,'#17403f'),(.35,'#1f5a57'))): t.add('tail1 tail2 tail3',P([(-.22,.78,a*.1),(-.42,1.0,a*.45),(-.62,1.02,a*.8),(-.74,.82,a)],[.05,.055,.05,.02]),c,fur=.9,res=.016)
    t.add('chest',TOR((.02,1.04,0),.17,.018,rot(z=14)),'#d8b25a',fur=0,mat='metal',res=.0095); return t
def ondine():
    t=Toy('ondine',BIP(hd=1.62,sh=.24,tail=(-.38,.80)),scale=1.12); W='#f7f4ee'
    t.add('chest head',P([(.06,.92,0),(.16,1.10,0),(.10,1.32,0),(.02,1.50,0),(.06,1.68,0)],[.17,.10,.078,.072,.08]),W,res=.0175); t.add('head',E((.09,1.73,0),(.145,.115,.11)),W,seam='z',res=.0145); t.add('head',C((.20,1.715,0),(.36,1.67,0),.045,.022),'#d97a3a',fur=0,mat='leather',res=.0095); t.add('head',U(.02,E((.19,1.755,0),(.05,.03,.04)),E((.16,1.755,.075),(.03,.018,.02)),E((.16,1.755,-.075),(.03,.018,.02))),'#1a1512',fur=.1,mat='velvet',res=.009); t.eye('head',(.165,1.775,.078),.02)
    t.add('hips spine chest',U(.12,E((-.04,.62,0),(.38,.30,.32)),E((-.32,.74,0),(.22,.13,.18)),E((.08,.86,0),(.22,.18,.22))),W,res=.023,seam='z'); t.add('armL foreL',U(.05,E((-.06,.80,.30),(.27,.19,.06),rot(x=-12)),E((-.26,.76,.32),(.22,.12,.05),rot(x=-12)),E((-.44,.80,.30),(.12,.06,.03),rot(x=-12))),W,mirror=True,res=.0185,fur=1.3)
    t.add('chest',TOR((.09,.99,0),.18,.05,rot(z=26)),'#3a4a7a',fur=.3,mat='velvet',res=.017); t.add('chest',E((.27,.93,0),(.02,.05,.05)),'#bfe0ee',fur=0,mat='glass',res=.009); t.add('hips spine',LAYER(E((-.04,.62,0),(.38,.30,.32)),.028,HALF((0,1,0),.62)),'#3a4a7a',paint=[(SLAB((0,1,0),.36,.02),'#d8b25a')],fur=.2,mat='velvet',res=.0195); return t
# ---------------------------------------------------------------- fifteen troublemakers
def QUAD(h=.42,L=.30,w=.20,nl=2): 
    d={'body':(None,(0,h,0)),'head':('body',(L,h+.08,0)),'tail1':('body',(-L,h,0)),'tail2':('tail1',(-L-.22,h,0)),'tail3':('tail2',(-L-.44,h,0))}
    for i in range(nl): x=L*.7-i*(1.4*L/max(1,nl-1)); d[f'leg{i+1}L']=('body',(x,h-.06,w))
    return d
def coot(): # pecks
    t=Toy('coot',{**QUAD(.44,.18,.10,1),'wingL':('body',(0,.52,.22))}); K='#24262b'; W='#efe9dc'
    t.add('body',U(.08,E((-.02,.42,0),(.29,.24,.23)),E((-.27,.50,0),(.12,.08,.10))),K,res=.019,seam='z'); t.add('head',U(.05,C((.14,.55,0),(.20,.72,0),.11,.10),E((.21,.76,0),(.135,.125,.12))),K,res=.0155); t.add('head',U(.02,E((.32,.80,0),(.045,.075,.05)),C((.32,.75,0),(.45,.71,0),.035,.012)),W,fur=.1,mat='velvet',res=.0095); t.eye('head',(.275,.80,.085),.026,col='#7a1a12')
    t.add('wingL',E((-.05,.46,.21),(.21,.14,.05),rot(x=-10)),'#33363d',mirror=True,res=.015); t.add('leg1L',U(.01,C((.02,.28,.10),(.03,.06,.10),.028,.022),*[C((.03,.035,.10),(.03+.17*np.cos(a),.025,.10+.13*np.sin(a)),.024,.018) for a in (-.7,0,.7)]),'#8a9a55',fur=0,mat='leather',mirror=True,res=.011); return t
def toadlet(): # leaps
    t=Toy('toadlet',QUAD(.28,.16,.20)); F='#8a7a42'; L='#d9cf9a'
    t.add('body head',U(.08,E((-.06,.30,0),(.30,.22,.27)),E((.17,.38,0),(.20,.155,.24)),E((.17,.52,.13),.075),E((.17,.52,-.13),.075)),F,seam='z',fur=.5,res=.0185,paint=[(E((.24,.24,0),(.24,.12,.26)),L,.02),*[(E((-.14+.12*i,.50,.14*(-1)**i),.055),'#5f5a2a') for i in range(4)]]); t.eye('head',(.225,.545,.145),.042); smile(t,.355,.355,.17,.03,.008)
    t.add('leg1L',U(.03,C((.10,.22,.22),(.16,.05,.26),.05,.04),E((.21,.03,.27),(.09,.028,.07))),F,fur=.4,mirror=True,res=.0145); t.add('leg2L',U(.04,E((-.18,.20,.26),(.17,.12,.08)),E((-.05,.035,.31),(.17,.03,.08))),F,fur=.4,mirror=True,res=.0155); return t
def newt(): # spits
    t=Toy('newt',QUAD(.20,.26,.16)); F='#3d5560'; O='#e08a3c'
    t.add('body',U(.06,E((0,.21,0),(.32,.13,.15)),E((-.2,.21,0),(.2,.10,.10))),F,seam='z',fur=.45,res=.0165,paint=[(HALF((0,1,0),.15),O,.03)]); t.add('head',U(.05,E((.36,.27,0),(.19,.115,.17)),E((.48,.245,0),(.09,.075,.12))),F,fur=.45,res=.0155,paint=[(HALF((0,1,0),.225),O,.02)]); t.eye('head',(.43,.345,.10),.034); smile(t,.555,.25,.09,.02)
    t.add('tail1 tail2 tail3',P([(-.26,.2,0),(-.48,.19,0),(-.70,.19,0),(-.92,.22,0)],[.09,.075,.06,.02]),F,fur=.45,res=.0155); t.add('body',U(.01,*[E((.18-.12*i,.33+.02*np.sin(i),0),(.05,.075,.018)) for i in range(5)]),O,fur=.3,mat='velvet',res=.012); [t.add(f'leg{i+1}L',U(.02,C((x,.17,.12),(x+.02,.06,.24),.04,.032),E((x+.06,.03,.26),(.075,.025,.055))),F,fur=.4,mirror=True,res=.0135) for i,x in enumerate((.2,-.18))]; return t
def moldwarp(): # digs
    t=Toy('moldwarp',{**QUAD(.34,.16,.22,1),'armL':('body',(.12,.36,.22))}); K='#3a3440'; N='#e09a94'
    t.add('body head',U(.08,E((-.06,.34,0),(.32,.27,.27)),C((.15,.40,0),(.38,.36,0),.16,.06)),K,seam='z',fur=.7,mat='velvet',res=.0185); t.add('head',U(.012,E((.45,.35,0),.038),*[E((.465,.35+.045*np.sin(a),.045*np.cos(a)),.018) for a in np.linspace(0,6.283,8)[:-1]]),N,fur=.1,mat='cloth',res=.0095); t.eye('head',(.27,.485,.10),.018)
    t.add('armL',U(.02,C((.10,.34,.22),(.20,.20,.32),.075,.06),E((.26,.16,.36),(.09,.035,.09)),*[C((.30,.16,.36+z),(.40,.13,.36+z*1.6),.024,.010) for z in (-.06,-.02,.02,.06)]),N,paint=[(E((.10,.33,.22),.14),K,.02)],fur=.2,mat='cloth',mirror=True,res=.0125); t.add('leg1L',E((-.10,.07,.20),(.13,.06,.075)),N,fur=.2,mat='cloth',mirror=True,res=.0145); return t
def urchin(): # rolls
    t=Toy('urchin',QUAD(.30,.18,.15)); F='#c6a27a'; S='#4a3328'
    t.add('body head',U(.07,E((-.04,.31,0),(.28,.24,.25)),C((.16,.30,0),(.38,.25,0),.14,.045)),F,seam='z',res=.0175); t.eye('head',(.245,.375,.095),.03); t.add('head',E((.425,.245,0),.032),'#1b1210',fur=0,mat='leather',res=.009); spikes(t,'body',(-.06,.33,0),(.27,.25,.26),110,S,.13,.25,seed=5,tip='#8a6a4e'); [t.add(f'leg{i+1}L',C((x,.12,.14),(x+.03,.04,.15),.05,.045),F,mirror=True,res=.0145) for i,x in enumerate((.14,-.16))]; return t
def weasel(): # duels
    t=Toy('weasel',BIP(hd=1.12,sh=.17,tail=(-.16,.56),ear=.13),scale=.86); F='#a8683a'; W='#efe2c8'
    t.add('chest',C((0,1.0,0),(0,1.2,0),.12,.115),F,paint=[(E((.13,1.05,0),(.09,.25,.11)),W)]); t.add('head',U(.06,E((.0,1.31,0),(.215,.185,.205)),E((.19,1.27,0),(.15,.085,.105))),F,seam='z',res=.017,paint=[(E((.24,1.23,0),(.22,.075,.15)),W,.015),(E((.15,1.36,0),(.10,.055,.23)),'#2a1a16',.012)]); t.add('earL',E((-.03,1.47,.13),(.035,.055,.055)),F,mirror=True,res=.0125); t.eye('head',(.182,1.355,.105),.032); t.add('head',E((.338,1.29,0),(.024,.02,.03)),'#1b1210',fur=0,mat='leather',res=.008)
    A,B_=(.18,.21,.19),(.16,.18,.175); body(t,F,W,A,B_); coat(t,'#5a3a26',A,B_,.52,.025,mat='leather',fur=0); limbs(t,F,F,hand='#2a1a16',ra=.064,rl=.08,sh=.17,res=.018,fl=.15); t.add('tail1 tail2 tail3',P([(-.14,.55,0),(-.32,.55,0),(-.50,.62,0),(-.64,.76,0)],[.05,.065,.07,.04]),F,paint=[(E((-.64,.76,0),.12),'#1a1310',.02)],fur=1.3,res=.018); t.add('foreL',U(.004,C((.10,.60,.38),(.62,.66,.40),.017,.007)),'#cfd6da',fur=0,mat='metal',res=.0085); t.add('foreL',E((.17,.61,.38),(.02,.06,.06)),'#d8b25a',fur=0,mat='metal',res=.0095); return t
def cray(): # hides behind a shell shield
    d={'body':(None,(0,.24,0)),'head':('body',(.26,.26,0)),'tail1':('body',(-.28,.22,0)),'tail2':('tail1',(-.46,.18,0)),'tail3':('tail2',(-.6,.12,0)),'armL':('body',(.20,.24,.20)),'foreL':('armL',(.38,.22,.34))}
    for i in range(3): d[f'leg{i+1}L']=('body',(.10-.15*i,.18,.18))
    t=Toy('cray',d); F='#a63c24'; L='#e2a06a'
    t.add('body',U(.04,E((.02,.26,0),(.33,.17,.20)),E((.22,.27,0),(.15,.12,.14))),F,seam='z',fur=.35,mat='velvet',res=.0165,paint=[(HALF((0,1,0),.17),L,.02)]); t.add('tail1 tail2 tail3',U(.015,*[E((-.30-.12*i,.22-.035*i,0),(.09,.10-.012*i,.15-.018*i)) for i in range(3)],E((-.66,.09,0),(.11,.03,.19))),F,fur=.35,mat='velvet',res=.015); t.eye('head',(.36,.40,.09),.034); t.thread('head',[(.36,.30,.05),(.58,.46,.14),(.80,.40,.22)],.010,'#7a2a18',mirror=True)
    t.add('armL foreL',U(.03,C((.18,.24,.18),(.38,.22,.34),.045,.04),E((.54,.24,.36),(.17,.09,.10)),C((.58,.27,.30),(.76,.25,.29),.05,.018)),F,fur=.3,mat='velvet',mirror=True,res=.0145); [t.add(f'leg{i+1}L',P([(.10-.15*i,.2,.16),(.10-.17*i,.24,.32),(.10-.20*i,.02,.44)],[.026,.024,.014]),L,fur=.2,mat='velvet',mirror=True,res=.0115) for i in range(3)]; return t
def moth(): # flutters down on lamps and heads
    t=Toy('moth',{'body':(None,(0,.0,0)),'head':('body',(.14,.03,0)),'wingL':('body',(.02,.05,.07)),'tipL':('wingL',(-.02,.06,.34))}); F='#cdbfa6'
    t.add('body',U(.05,E((0,0,0),(.13,.12,.11)),E((-.18,-.03,0),(.17,.085,.085))),F,fur=1.7,res=.0135,paint=[(SLAB((1,0,0),-.18-.0,.018),'#6b553c'),(SLAB((1,0,0),-.27,.016),'#6b553c')]); t.add('head',E((.15,.04,0),(.09,.09,.09)),'#efe6d2',fur=1.5,res=.0125); t.eye('head',(.205,.06,.055),.03); t.thread('head',[(.18,.11,.03),(.26,.22,.08),(.24,.32,.13)],.013,'#8a7350',mirror=True)
    t.add('wingL tipL',U(.03,E((.02,.06,.26),(.20,.014,.21)),E((-.17,.05,.22),(.16,.012,.16)),E((.04,.07,.44),(.13,.012,.10))),'#a8906a',fur=.5,mat='velvet',mirror=True,res=.0115,paint=[(E((.02,.06,.30),.062),'#2a2320',.008),(E((.02,.06,.30),.095),'#e0a84a',.008),(E((-.20,.05,.24),.05),'#5a4a36',.008)][::-1]); return t
def eel(): # waits in the shallows
    d={'body':(None,(0,.10,0)),'head':('body',(.18,.12,0))}; 
    for i in range(3): d[f'tail{i+1}']=('body' if i==0 else f'tail{i}',(-.18-.26*i,.10,0))
    t=Toy('eel',d); F='#4a5a3a'; L='#c9c27a'
    t.add('body tail1 tail2 tail3',P([(.18,.12,0),(-.08,.11,0),(-.34,.10,0),(-.62,.09,0),(-.95,.09,0)],[.105,.12,.105,.08,.02]),F,seam='z',fur=.35,mat='velvet',res=.0165,paint=[(HALF((0,1,0),.055),L,.02)]); t.add('head',U(.05,E((.28,.14,0),(.17,.105,.12)),E((.40,.12,0),(.10,.06,.09))),F,fur=.35,mat='velvet',res=.0145,paint=[(HALF((0,1,0),.10),L,.015)]); t.eye('head',(.345,.205,.075),.026,col='#d8a02a'); t.add('body tail1 tail2',U(.02,*[E((.0-.16*i,.23,0),(.10,.055,.012)) for i in range(5)]),'#2f3c28',fur=.3,mat='velvet',res=.0105); smile(t,.485,.115,.07,.012); return t
def rat(): # runs off with things
    t=Toy('rat',{**BIP(hd=.98,sh=.18,tail=(-.2,.5),ear=.2)},scale=.8); F='#6b5a4e'; P='#d99a8e'
    t.add('head',U(.07,E((.0,1.18,0),(.235,.21,.225)),C((.13,1.14,0),(.40,1.09,0),.115,.045)),F,seam='z',res=.0175); t.add('earL',E((-.05,1.36,.19),(.035,.095,.09),rot(x=20)),F,paint=[(E((-.01,1.36,.195),(.03,.07,.065),rot(x=20)),P)],mirror=True,res=.0135); t.eye('head',(.195,1.23,.105),.03); t.add('head',E((.45,1.09,0),(.026,.026,.03)),P,fur=.1,mat='velvet',res=.0085); whiskers(t,.36,1.08,.05,.15)
    A,B_=(.23,.22,.235),(.18,.18,.2); body(t,F,'#bfae9c',A,B_); limbs(t,F,F,hand=P,foot=P,ra=.066,rl=.085,sh=.18); scarf(t,'#8a2f26',.99,.165,.045); t.add('chest',U(.08,E((-.27,.78,0),(.19,.22,.21)),E((-.24,1.0,0),(.07,.07,.08))),'#8d7a54',fur=.3,mat='cloth',res=.018); t.add('chest',TOR((-.24,.965,0),.07,.016),'#4a3a22',fur=0,mat='cloth',res=.01); t.add('tail1 tail2 tail3',P_t([(-.18,.48,0),(-.36,.38,0),(-.55,.36,0),(-.74,.46,0)],[.03,.024,.018,.01]),P,fur=.1,mat='velvet',res=.0105); return t
def bat(): # comes in a crowd, in the dark
    t=Toy('bat',{'body':(None,(0,0,0)),'head':('body',(.08,.10,0)),'wingL':('body',(0,.05,.08)),'tipL':('wingL',(-.02,.08,.32))}); F='#4a3a4e'
    t.add('body',E((0,0,0),(.12,.145,.12)),F,fur=1.3,res=.0135); t.add('head',U(.02,E((.09,.14,0),(.11,.10,.105)),E((.06,.26,.075),(.03,.10,.05),rot(x=20)),E((.06,.26,-.075),(.03,.10,.05),rot(x=-20))),F,fur=1,res=.0125,paint=[(E((.09,.26,.08),(.025,.07,.035),rot(x=20)),'#d99a8e'),(E((.09,.26,-.08),(.025,.07,.035),rot(x=-20)),'#d99a8e')]); t.eye('head',(.175,.16,.05),.024); t.add('head',E((.20,.125,0),(.02,.018,.026)),'#d99a8e',fur=.1,mat='velvet',res=.0075)
    t.add('wingL tipL',U(.02,E((-.02,.05,.24),(.13,.012,.17)),E((-.04,.05,.42),(.11,.010,.13)),C((.07,.07,.10),(.08,.07,.52),.018,.010)),'#6b4a60',fur=.3,mat='velvet',mirror=True,res=.011); return t
def snapper(): # slow, armoured, charges
    t=Toy('snapper',QUAD(.36,.36,.30)); G='#5a6a48'; S='#6b5236'
    t.add('body',U(.04,INT(E((-.04,.34,0),(.46,.38,.42)),HALF((0,-1,0),-.24))),S,fur=.35,mat='cloth',res=.0205,paint=[(E((-.04+.30*np.cos(a),.62,.27*np.sin(a)),(.13,.14,.12)),c,.01) for a,c in zip(np.linspace(0,6.283,7)[:-1],['#8a6b45','#4f5a38']*3)]+[(E((-.04,.74,0),(.14,.1,.14)),'#a3834f',.01)]); t.add('body',TOR((-.04,.26,0),.40,.05,None,(1.08,1,1)),'#b79a62',fur=.3,mat='cloth',res=.0185); t.add('body',E((-.04,.20,0),(.36,.09,.32)),'#d5cf9d',fur=.3,mat='cloth',res=.0205)
    t.add('head',U(.06,C((.30,.30,0),(.48,.36,0),.10,.11),E((.56,.39,0),(.17,.135,.15)),C((.66,.36,0),(.75,.31,0),.06,.02)),G,seam='z',fur=.6,res=.0165); t.eye('head',(.645,.455,.095),.028,col='#3a1a08'); [t.add(f'leg{i+1}L',U(.04,C((x,.24,.30),(x+.05,.08,.42),.09,.08),E((x+.09,.045,.43),(.12,.045,.09))),G,fur=.6,mirror=True,res=.0165) for i,x in enumerate((.24,-.28))]; t.add('tail1 tail2',P([(-.44,.24,0),(-.60,.16,0),(-.76,.12,0)],[.06,.045,.02]),G,res=.0145,fur=.6); return t
def owl(): # sees you, then tells everyone
    t=Toy('owl',{'body':(None,(0,.30,0)),'head':('body',(0,.62,0)),'wingL':('body',(0,.52,.22)),'tipL':('wingL',(-.05,.40,.42)),'leg1L':('body',(.05,.16,.10))}); F='#8a6b4a'; W='#e8dcc0'
    t.add('body',U(.06,E((0,.36,0),(.24,.29,.24)),E((-.18,.16,0),(.14,.06,.12))),F,fur=1.2,res=.0185,paint=[(E((.20,.34,0),(.12,.25,.17)),W,.03)]); t.add('head',U(.05,E((.02,.74,0),(.23,.20,.25)),E((.02,.93,.17),(.03,.08,.04),rot(x=20)),E((.02,.93,-.17),(.03,.08,.04),rot(x=-20))),F,fur=1,seam='z',res=.0165,paint=[(U(.01,E((.20,.76,.10),(.12,.12,.115)),E((.20,.76,-.10),(.12,.12,.115))),W,.015)]); t.eye('head',(.232,.775,.10),.056,col='#d8902a'); t.eye('head',(.268,.775,.105),.030); t.add('head',C((.26,.71,0),(.31,.65,0),.03,.012),'#c98a3a',fur=0,mat='leather',res=.009)
    t.add('wingL tipL',U(.03,E((-.03,.42,.26),(.15,.24,.05)),E((-.08,.26,.27),(.10,.16,.04))),'#6b4f34',mirror=True,res=.0165); t.add('leg1L',U(.01,*[C((.06,.08,.10),(.06+.12*np.cos(a),.025,.10+.09*np.sin(a)),.026,.016) for a in (-.6,0,.6)]),'#c98a3a',fur=0,mat='leather',mirror=True,res=.011); return t
def knightly(t,F,W,K,metal,cape,scale=1,plume='#8a2f26'):
    A,B_=(.32,.28,.33),(.27,.20,.30); body(t,F,None,A,B_); limbs(t,F,F,hand=K,foot=K,ra=.105,rl=.125,sh=.28,res=.021)
    t.add('head',U(.08,E((.0,1.30,0),(.27,.25,.27)),E((.22,1.22,0),(.17,.11,.14))),W,seam='z',res=.0185,paint=[(E((.16,1.32,.145),(.30,.24,.062),rot(y=-10)),K,.012),(E((.16,1.32,-.145),(.30,.24,.062),rot(y=10)),K,.012)]); t.add('earL',E((-.03,1.50,.20),(.045,.065,.065)),K,paint=[(E((-.01,1.55,.20),(.06,.03,.07)),W)],mirror=True,res=.014); t.eye('head',(.225,1.35,.128),.03,col='#d8902a'); t.add('head',E((.40,1.245,0),(.03,.03,.045)),'#120d0c',fur=0,mat='leather',res=.009)
    base=torso(A,B_); cut=HALF((0,-1,0),-.70); cut.box=base.box; t.add('spine chest',LAYER(base,.035,cut),metal,fur=0,mat='metal',res=.018); t.add('armL',INT(E((.0,.99,.30),(.16,.14,.15)),HALF((0,-1,0),-.95)),metal,fur=0,mat='metal',mirror=True,res=.0155); t.add('hips',TOR((0,.70,0),.32,.03,None,(1,1,1.03)),'#5a3a22',fur=0,mat='leather',res=.0155); t.add('hips',B((.33,.70,0),(.02,.05,.06),.01),'#d8b25a',fur=0,mat='metal',res=.0095)
    t.add('head',U(.012,INT(OFF(E((-.03,1.34,0),(.275,.255,.275)),.012),HALF((-.35,-1,0),-1.44)),TOR((-.03,1.44,0),.255,.02,rot(z=18))),metal,fur=0,mat='metal',res=.0165)
    if plume: t.add('head',P([(-.05,1.60,0),(-.14,1.76,0),(-.32,1.78,0),(-.46,1.66,0)],[.03,.06,.065,.03]),plume,fur=1.4,res=.0165)
    if cape: capehood(t,cape,'#d8b25a',.46,.30,.36)
def halberd(t,z=.48,l=1):
    t.add('foreL',C((.12,.02,z),(.12,1.72*l,z),.020,.018),'#6b4a2e',fur=0,mat='leather',res=.0125); t.add('foreL',U(.01,INT(E((.20,1.50*l,z),(.17,.17,.02)),HALF((-1,0,0),-.13)),C((.12,1.68*l,z),(.12,1.95*l,z),.028,.006)),'#cfd6da',fur=0,mat='metal',res=.0095)
def guard(): t=Toy('guard',BIP(hd=1.06,sh=.28,tail=(-.32,.6),ear=.2)); knightly(t,'#6f6a68','#f0ebe0','#1c191b','#aab4bd','#33507a'); halberd(t); return t
def cuckoo(): # pretends to be a treasure
    t=Toy('cuckoo',{**QUAD(.34,.14,.08,1),'wingL':('body',(0,.40,.16))}); F='#7d8a94'; W='#e9e6df'
    t.add('body',U(.05,E((0,.34,0),(.21,.16,.155)),C((-.12,.36,0),(-.50,.46,0),.06,.03)),F,res=.0155,seam='z',paint=[(E((.08,.26,0),(.2,.12,.17)),W,.02),*[(SLAB((.3,1,0),.24+.05*i,.008),'#55606a') for i in range(3)]]); t.add('head',E((.17,.50,0),(.125,.115,.115)),F,res=.0135); t.add('head',C((.27,.49,0),(.37,.46,0),.032,.010),'#d8a02a',fur=0,mat='leather',res=.0085); t.eye('head',(.24,.535,.075),.026,col='#d8902a'); t.add('wingL',E((-.07,.38,.155),(.20,.10,.035)),'#5f6b75',mirror=True,res=.0125); t.add('leg1L',C((.02,.20,.07),(.04,.02,.08),.02,.02),'#d8a02a',fur=0,mat='leather',mirror=True,res=.0105)
    t.add('head',U(.01,TOR((.12,.615,0),.085,.018),*[C((.12+.085*np.cos(a),.62,.085*np.sin(a)),(.12+.10*np.cos(a),.70,.10*np.sin(a)),.018,.010) for a in np.linspace(0,6.283,7)[:-1]]),'#e0b040',fur=.3,mat='velvet',res=.0095); return t
# ---------------------------------------------------------------- bosses
NS=16; SL=.62
def serpent(name,F,L,D,crest,k=1,eye='#e0a030',fin=False):
    b={'s0':(None,(0,.0,0))}
    for i in range(1,NS): b[f's{i}']=(f's{i-1}',(-SL*i,0,0))
    b['jaw']=('s0',(.35,-.06,0)); t=Toy(name,b,scale=k); R=lambda x:.46*np.sin(np.pi*min(1,max(0,(x+.10)))**.6)**.35*(1 if x<.35 else 1-((x-.35)/.65)**1.6*.93); L0=SL*(NS-1)
    pts=[(-L0*i/30,0,0) for i in range(31)]; rs=[max(.05,.36+.13*np.sin(np.pi*min(1,i/22)))*(1 if i<20 else max(.08,1-((i-20)/10.5)**1.3)) for i in range(31)]
    f=U(.05,*[C(pts[i],pts[i+1],rs[i],rs[i+1]) for i in range(30)]); band=[(E((-1.1*i-.9,.42,0),(.24,.32,.52)),D,.04) for i in range(8)]; dots=[(E((-1.1*i-1.45,.30,s*.30),(.12,.13,.13)),crest,.02) for i in range(8) for s in (1,-1)]
    t.add(' '.join(f's{i}' for i in range(NS)),f,F,paint=[*band,*dots,(HALF((0,1,0),-.17),L,.05)],seam='z',fur=1.1,res=.045)
    t.add('s0',U(.12,E((.22,.10,0),(.56,.38,.50)),E((.66,.02,0),(.42,.22,.36))),F,paint=[(HALF((0,1,0),-.10),L,.03),(E((.1,.45,0),(.35,.14,.2)),D,.03)],seam='z',fur=1,res=.030); t.add('jaw',U(.05,E((.58,-.14,0),(.44,.10,.32))),L,paint=[(E((.62,-.03,0),(.40,.07,.26)),'#c25a5a',.02)],fur=.4,res=.027); t.eye('s0',(.50,.30,.27),.095,col=eye); t.eye('s0',(.575,.315,.29),.050); t.add('s0',E((1.05,.10,.09),(.03,.03,.04)),'#1b1210',fur=0,mat='cloth',res=.012,mirror=True); t.add('jaw',U(.01,C((.95,-.08,0),(1.35,-.10,0),.035,.03),C((1.35,-.10,0),(1.55,-.06,.10),.028,.012),C((1.35,-.10,0),(1.55,-.06,-.10),.028,.012)),'#c23a3a',fur=.2,mat='velvet',res=.0165)
    if fin: t.add('s0',U(.03,*[E((-.15,.35,.35+.16*i),(.18,.22-.03*i,.03),rot(x=-50,z=-20+15*i)) for i in range(3)]),crest,fur=.4,mat='velvet',mirror=True,res=.023)
    else: t.add('s0',U(.03,*[C((.05-.22*i,.46,.0),(-.12-.24*i,.80-.08*i,0),.075,.02) for i in range(3)]),crest,fur=.7,mat='velvet',res=.021)
    for i in range(1,9): t.add(f's{i}',C((-SL*i,.44,0),(-SL*i-.18,.66,0),.07,.02),crest,fur=.7,mat='velvet',res=.022)
    return t
def sallow(): return serpent('sallow','#c9a23a','#f0e0a8','#8a6a1f','#b5502d',.92)
def withy(): return serpent('withy','#5f8a3a','#dfe0a0','#33521f','#d9c24a',1.0)
def fathom(): return serpent('fathom','#2f4660','#b9cfd6','#16222f','#3fa0a0',1.22,'#7fe0e0',True)
def gullet():
    d={'hips':(None,(0,.6,0)),'chest':('hips',(.1,.9,0)),'head':('chest',(.35,1.15,0)),'jaw':('head',(.4,.95,0)),'sac':('chest',(.5,.7,0)),'armL':('chest',(.35,.6,.62)),'foreL':('armL',(.55,.25,.8)),'legL':('hips',(-.45,.5,.7)),'footL':('legL',(-.1,.12,.95))}
    t=Toy('gullet',d,scale=1.55); F='#5a5f3a'; L='#d8cf9a'; W='#7d7a45'
    t.add('hips chest',U(.18,E((-.18,.70,0),(.85,.62,.80)),E((.25,.86,0),(.62,.55,.72))),F,seam='z',fur=.6,res=.044,paint=[(E((.62,.50,0),(.5,.45,.66)),L,.05),*[(E((-.55+.28*(i%4),1.22-.1*(i%3),.62*np.sin(i*2.1)),.13),W,.03) for i in range(12)]]); t.add('head',U(.12,E((.45,1.22,0),(.58,.34,.68)),E((.42,1.58,.36),.20),E((.42,1.58,-.36),.20)),F,fur=.6,res=.036,paint=[(HALF((0,1,0),1.08),L,.04)]); t.add('jaw',E((.56,.98,0),(.52,.17,.62)),L,paint=[(E((.6,1.12,0),(.44,.08,.5)),'#a84a4a',.03)],fur=.4,res=.034); t.eye('head',(.555,1.64,.40),.125,col='#d8a02a'); t.eye('head',(.655,1.655,.42),.062); smile(t,1.0,1.10,.5,.03,.018)
    t.add('sac',E((.70,.62,0),(.34,.32,.42)),'#e8dca8',fur=.3,mat='velvet',res=.032); t.add('armL foreL',U(.08,C((.35,.62,.58),(.55,.25,.80),.18,.14),E((.72,.09,.86),(.24,.08,.18))),F,fur=.6,mirror=True,res=.032); t.add('legL footL',U(.1,E((-.42,.45,.72),(.48,.34,.24)),E((-.02,.08,.96),(.46,.08,.20))),F,fur=.6,mirror=True,res=.034); t.add('head',U(.02,CYL((.30,1.62,0),.03,.17,.17,.02),CYL((.30,1.74,0),.12,.07,.075,.02)),'#efe3c6',fur=0,mat='cloth',res=.02); t.add('head',E((.30,1.90,0),(.03,.06,.03)),'#ffb84a',fur=0,mat='glass',res=.012); return t
def pilfer():
    d={'body':(None,(0,1.15,0)),'neck1':('body',(.34,1.30,0)),'neck2':('neck1',(.52,1.62,0)),'neck3':('neck2',(.44,1.98,0)),'head':('neck3',(.52,2.26,0)),'jaw':('head',(.66,2.22,0)),'wingL':('body',(.05,1.32,.20)),'tipL':('wingL',(-.10,1.30,.95)),'legL':('body',(-.05,1.0,.12)),'shinL':('legL',(-.10,.55,.13)),'footL':('shinL',(-.02,.04,.13)),'tail1':('body',(-.45,1.10,0))}
    t=Toy('pilfer',d); W='#dcdde0'; K='#24262d'; R='#b3281e'
    t.add('body',U(.12,E((0,1.16,0),(.44,.25,.25)),E((.24,1.26,0),(.22,.17,.18)),E((-.38,1.12,0),(.26,.14,.17))),W,seam='z',res=.0255); t.add('tail1',U(.03,*[E((-.62,1.06,z),(.26,.07,.07),rot(y=-z*60,z=18)) for z in (-.12,0,.12)]),K,fur=1.4,res=.0215); t.add('neck1 neck2 neck3',P([(.30,1.28,0),(.50,1.58,0),(.45,1.95,0),(.52,2.24,0)],[.15,.09,.075,.075]),W,paint=[(E((.46,2.0,0),(.2,.28,.05)),K,.03),(E((.62,1.75,0),(.12,.4,.12)),K,.03)],res=.0195); t.add('head',E((.56,2.30,0),(.17,.125,.115)),W,res=.0165,paint=[(E((.54,2.42,0),(.16,.075,.10)),R,.012)]); t.add('head',C((.68,2.29,0),(1.16,2.22,0),.045,.012),'#4a4a3a',fur=0,mat='leather',res=.0105); t.add('jaw',C((.66,2.25,0),(1.10,2.195,0),.032,.010),'#5a5a46',fur=0,mat='leather',res=.0095); t.eye('head',(.645,2.335,.085),.030,col='#d8902a'); t.eye('head',(.668,2.338,.090),.017)
    t.add('wingL tipL',U(.05,E((-.02,1.30,.50),(.30,.035,.40)),E((-.16,1.30,1.0),(.26,.026,.38)),*[C((-.12-.03*i,1.30,1.05+.05*i),(-.42-.02*i,1.29,1.15+.14*i),.035,.012) for i in range(4)]),W,paint=[(HALF((0,0,-1),-.98),K,.05),(HALF((1,0,0),-.24),K,.04)],mirror=True,res=.0185,fur=.8); t.add('legL shinL',U(.02,C((-.05,1.05,.12),(-.10,.55,.13),.055,.028),C((-.10,.55,.13),(-.02,.05,.13),.028,.022)),'#3a3a34',fur=0,mat='leather',mirror=True,res=.0125); t.add('footL',U(.01,*[C((-.02,.03,.13),(-.02+.26*np.cos(a),.02,.13+.2*np.sin(a)),.024,.012) for a in (-.6,0,.6,3.14)]),'#3a3a34',fur=0,mat='leather',mirror=True,res=.0115)
    t.add('body',LAYER(U(.12,E((0,1.16,0),(.44,.25,.25)),E((.24,1.26,0),(.22,.17,.18))),.024,SLAB((.35,1,0),1.24,.045)),'#7a4a26',fur=0,mat='leather',res=.0165); [t.add('body',E((.10-.1*i,1.21-.03*i+.04,s*.262),(.035,.035,.014)),c,fur=0,mat='metal',res=.008) for i,c in enumerate(('#d8b25a','#cfd6da','#c97a4a','#d8b25a')) for s in (1,-1)]; return t
def warden():
    t=Toy('warden',BIP(hd=1.06,sh=.30,tail=(-.32,.6),ear=.2),scale=1.85); knightly(t,'#8a8684','#f7f3ea','#1c191b','#c3ccd4','#e6e9ee',plume='#e6e9ee'); t.add('foreL',C((.12,.05,.50),(.12,1.55,.50),.028,.026),'#3a2c22',fur=0,mat='leather',res=.0145); t.add('foreL',U(.03,B((.12,1.55,.50),(.22,.13,.12),.03),CYL((.12,1.72,.50),.03,.05,.03,.01)),'#9aa6b0',fur=0,mat='metal',res=.0155); t.add('chest',INT(E((.30,.92,0),(.06,.13,.13)),HALF((-1,0,0),-.26)),'#d8b25a',fur=0,mat='metal',res=.0125); return t
def frogling(): # sings at the end
    t=Toy('frogling',QUAD(.2,.1,.12)); G='#7fae4a'; t.add('body head',U(.05,E((-.02,.19,0),(.18,.14,.16)),E((.11,.26,0),(.13,.10,.145)),E((.11,.355,.08),.05),E((.11,.355,-.08),.05)),G,fur=.4,res=.0145,paint=[(E((.16,.15,0),(.15,.08,.16)),'#e4e4b0',.015)]); t.eye('head',(.148,.37,.09),.03); smile(t,.232,.24,.10,.02,.006); t.add('leg1L',U(.02,C((.06,.14,.13),(.10,.03,.16),.032,.026),E((.13,.018,.165),(.055,.016,.04))),G,fur=.3,mirror=True,res=.0115); t.add('leg2L',U(.03,E((-.11,.12,.16),(.11,.075,.05)),E((-.02,.02,.19),(.11,.018,.05))),G,fur=.3,mirror=True,res=.0125); return t
CAST=[isolde,paws,tobit,corin,marrow,pippa,nessel,alder,wilmot,juniper,quince,ondine,coot,toadlet,newt,moldwarp,urchin,weasel,cray,moth,eel,rat,bat,snapper,owl,guard,cuckoo,sallow,withy,fathom,gullet,pilfer,warden,frogling]
def go(f):
    import time; import plushlib; T=time.time(); lim={'isolde':32000,'paws':44000}[f.__name__] if f.__name__ in ('isolde','paws') else 44000 if f.__name__ in('sallow','withy','fathom','gullet','pilfer','warden') else 26000; plushlib.RK=1.0; toy=f(); n=sum(len(p[8]) for p in toy.parts)
    if n>lim: plushlib.RK=(n/lim)**.5*1.01; toy=f()
    r=toy.save(OUT); print(toy.name,r['v'],'verts',r['t'],'tris %.1fs'%(time.time()-T),r['box'],flush=True); return toy.name,r
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor
    ip=OUT+'/index.json'; idx=json.load(open(ip)) if os.path.exists(ip) else {}; want=sys.argv[1:]
    with ProcessPoolExecutor(2) as ex:
        for n,r in ex.map(go,[f for f in CAST if not want or f.__name__ in want]): idx[n]=r
    json.dump(idx,open(ip,'w'),separators=(',',':'))
