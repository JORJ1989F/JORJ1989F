# Aurora Hauler. Produced by Jack Orville Rose Jr. Sews the crew, the rival, Gran and the five boss drivers. All face +x.
import sys; sys.path.insert(0,'tools'); from plushlib import *
OUT='public/plush'; os.makedirs(OUT,exist_ok=True)
def BIP(hd=1.08,sh=.22,tail=(-.22,.60),ear=(.0,.38,.14)): return {'hips':(None,(0,.55,0)),'spine':('hips',(0,.72,0)),'chest':('spine',(0,.92,0)),'head':('chest',(0,hd,0)),'earL':('head',(ear[0],hd+ear[1],ear[2])),'armL':('chest',(.02,.96,sh)),'foreL':('armL',(.06,.79,sh+.13)),'legL':('hips',(0,.5,.14)),'footL':('legL',(.02,.2,.16)),'tail1':('hips',(tail[0],tail[1],0)),'cloth1':('chest',(-.16,1.02,.08)),'cloth2':('cloth1',(-.34,.96,.12))}
def limbs(t,arm,leg,hand=None,foot=None,ra=.092,rl=.115,sh=.22,res=.02,pad=None,fl=.17,fw=.115):
    t.add('armL foreL',U(.05,C((.0,.95,sh-.03),(.06,.79,sh+.13),ra,ra*.98),C((.06,.79,sh+.13),(.12,.64,sh+.18),ra*.98,ra*1.15)),arm,paint=[(E((.14,.60,sh+.19),.13),hand)] if hand else [],mirror=True,res=res)
    t.add('legL footL',U(.05,C((0,.52,.13),(.02,.2,.155),rl,rl*.95),E((.08,.09,.165),(fl,.09,fw))),leg,paint=[(E((.1,.03,.165),(fl,.12,fw+.02)),foot)] if foot else [],mirror=True,res=res)
    if pad: t.add('footL',E((.075+fl*.98,.10,.165),(.02,.045,.05)),pad,fur=.2,res=.012,mirror=True)
def smile(t,x,y,w=.07,d=.03,r=.007,col='#1c1210'): t.thread('head',[(x-abs(u)*.05,y-d*(1-u*u),u*w) for u in np.linspace(-1,1,9)],r,col)
def scarf(t,col,y=1.045,R=.2,r=.062,stripe=None,sc=1.08):
    p=[(SLAB((np.cos(a),0,np.sin(a)),0,.03),stripe) for a in np.linspace(0,np.pi,5)[:-1]] if stripe else []
    t.add('chest',TOR((0,y,0),R,r,rot(z=8),(1,1,sc)),col,paint=p,fur=.35,mat='cloth',res=.018)
    t.add('cloth1 cloth2',U(.04,B((-.24,y-.03,.09),(.12,.018,.055),.015,rot(z=14)),B((-.42,y-.09,.11),(.12,.016,.062),.015,rot(z=20))),col,paint=[(SLAB((1,0,0),-.47,.03),stripe),(SLAB((1,0,0),-.36,.02),stripe)] if stripe else [],fur=.35,mat='cloth',res=.014)
def goggles(t,x,y,z,r,strap,lens='#ffb35a',R=.33,hy=None,tilt=0):
    for s in(1,-1): t.add('head',TOR((x,y,s*z),r,r*.24,rot(z=-78)),'#30363c',fur=0,mat='metal',res=.009); t.add('head',E((x+.004,y,s*z),(.02,r*.95,r*.95)),lens,fur=0,mat='gloss',res=.012)
    t.add('head',C((x+.02,y,z*.45),(x+.02,y,-z*.45),.016),'#30363c',fur=0,mat='metal',res=.01)
def zipcoat(t,body,col,trim,y0=.60,top=None): 
    t.add('hips spine chest',LAYER(body,.022,HALF((0,-1,0),-y0)),col,paint=[(SLAB((0,0,1),0,.018),trim),(SLAB((0,1,0),y0+.02,.03),trim)],fur=.12,mat='cloth',res=.016)
def body(t,c,belly=None,a=(.25,.235,.265),b=(.205,.19,.225),bc=(.27,.72,0),br=(.20,.33,.20)):
    f=U(.08,E((0,.68,0),a),E((0,.89,0),b)); t.add('hips spine chest',f,c,paint=[(E(bc,br),belly,.02)] if belly else [],res=.021,seam='z'); return f
def hare(name,fur,inner,eye,old=False):
    t=Toy(name,BIP(ear=(-.03,.42,.10))); W='#ffffff'
    t.add('head',U(.07,E((.0,1.30,0),(.30,.285,.32)),E((.23,1.20,0),(.17,.125,.17))),fur,seam='z',res=.0175,paint=[(E((.36,1.19,0),(.17,.11,.15)),W),(E((.2,1.17,.24),(.10,.07,.07)),'#f1c9c4',.05),(E((.2,1.17,-.24),(.10,.07,.07)),'#f1c9c4',.05)])
    ea=(lambda s:U(.05,C((-.02,1.52,.115),(-.05,1.78,.17),.075,.085),C((-.05,1.78,.17),(-.10 if not old else -.12,2.02 if not old else 1.92,.21 if not old else .34),.085,.045)))
    t.add('earL',ea(1),fur,paint=[(OFF(C((.05,1.58,.12),(.0,1.94,.20),.045,.02),0),inner),(E((-.11,2.03,.21),(.09,.09,.08)),'#4a4f57' if not old else '#b9b6b2')],res=.0165,mirror=True,fur=1.1)
    t.eye('head',(.265,1.315,.150),.05,col=eye); t.add('head',E((.392,1.235,0),(.026,.022,.036)),'#e08f8c',fur=0,mat='leather',res=.008); smile(t,.385,1.185,.055); t.add('head',B((.392,1.150,0),(.012,.026,.030),.006),'#fffdf4',fur=0,mat='cloth',res=.007)
    for s in(1,-1):
        for k in(-1,0,1): t.thread('head',[(.35,1.215,s*.07),(.32,1.215+k*.03,s*.20),(.27,1.21+k*.06,s*.31)],.0035,'#d8dde2')
    f=body(t,fur,'#ffffff'); t.add('tail1',E((-.27,.60,0),(.10,.105,.105)),W,res=.016,fur=1.6); return t,f
def nell():
    t,f=hare('nell','#e6ebf0','#f0b9b4','#1a1310'); zipcoat(t,f,'#d8552a','#f4e6cf',.56); limbs(t,'#d8552a','#39424c',hand='#e6ebf0',foot='#222a31',res=.0185,pad='#8d979f'); scarf(t,'#c9322e',stripe='#f3e7d2'); goggles(t,.205,1.475,.115,.075,'#333')
    t.add('head',LAYER(U(.07,E((.0,1.30,0),(.30,.285,.32)),E((.0,1.2,0),(.1,.1,.1))),.034,SLAB((.42,.9,0),1.375,.024)),'#5a3a2c',fur=0,mat='leather',res=.011); return t
def gran():
    t,f=hare('gran','#d5d2cd','#e5b9ac','#1a1310',True); t.add('hips spine chest',LAYER(f,.018,HALF((0,-1,0),-.50)),'#5b6f8d',fur=.2,mat='cloth',res=.016); limbs(t,'#5b6f8d','#d5d2cd',hand='#d5d2cd',res=.0185)
    t.add('chest',INT(OFF(E((0,.88,0),(.25,.21,.28)),.02),SUB(.02,HALF((0,-1,0),-.80),E((.30,.86,0),(.14,.2,.07)))),'#b04a5a',paint=[(SLAB((0,1,0),.84,.014),'#f0d9b0'),(SLAB((0,1,0),.93,.014),'#f0d9b0')],fur=.5,mat='cloth',res=.016); t.add('chest',E((.24,.99,0),(.03,.035,.035)),'#d8b25a',fur=0,mat='metal',res=.008)
    for s in(1,-1): t.add('head',TOR((.325,1.29,s*.14),.075,.009,rot(z=-80)),'#c9a24a',fur=0,mat='metal',res=.007)
    t.add('head',C((.335,1.30,.066),(.335,1.30,-.066),.008),'#c9a24a',fur=0,mat='metal',res=.007); return t
def dov():
    t=Toy('dov',BIP(hd=1.02,sh=.24)); K='#27313d'; W='#f4f5f2'; O='#f2a03a'
    t.add('head',E((.0,1.27,0),(.285,.28,.30)),K,seam='z',res=.018,paint=[(E((.24,1.25,.13),(.17,.19,.13)),W),(E((.24,1.25,-.13),(.17,.19,.13)),W),(E((.25,1.12,0),(.16,.10,.16)),W)]); t.eye('head',(.262,1.31,.115),.044)
    t.add('head',U(.02,E((.32,1.215,0),(.13,.035,.07)),E((.30,1.18,0),(.09,.025,.055))),O,fur=0,mat='leather',res=.010,paint=[(SLAB((0,1,0),1.195,.006),'#9a5a1c')]); 
    t.add('hips spine chest',U(.09,E((0,.62,0),(.30,.32,.315)),E((0,.88,0),(.235,.2,.25))),K,paint=[(E((.24,.66,0),(.17,.36,.235)),W,.02),(E((.2,.99,0),(.12,.06,.16)),'#f2c35a',.05)],res=.021,seam='z')
    t.add('armL foreL',U(.04,E((.0,.86,.29),(.10,.19,.055),rot(x=-16)),E((.03,.67,.35),(.08,.12,.045),rot(x=-20))),K,mirror=True,res=.017); t.add('legL footL',U(.04,C((0,.42,.13),(.02,.12,.14),.09,.07),E((.10,.05,.15),(.17,.05,.11))),O,fur=.15,mat='velvet',mirror=True,res=.017)
    # leather flying cap with flaps and goggles
    hd=E((.0,1.27,0),(.285,.28,.30)); t.add('head',LAYER(hd,.022,U(.01,HALF((-.35,-1,0),-1.40),HALF((1,0,0),-.03))),'#7a4a2c',fur=0,mat='leather',res=.013,paint=[(SLAB((0,0,1),0,.012),'#4d2c1a')]); [t.add('head',E((-.02,1.17,s*.305),(.085,.14,.03)),'#7a4a2c',fur=0,mat='leather',res=.012) for s in(1,-1)]; [t.add('head',E((-.02,1.10,s*.325),(.06,.07,.022)),'#efe3cc',fur=1.1,res=.012) for s in(1,-1)]; goggles(t,.185,1.50,.10,.07,'#333','#7fe0d0'); scarf(t,'#e0a63a',y=1.0,R=.215); return t
def oona():
    t=Toy('oona',BIP(hd=1.06,sh=.27,ear=(-.05,.30,.27))); B0='#5a3b28'; L='#8a6040'; H='#e6d6b4'
    t.add('head',U(.09,E((-.02,1.27,0),(.28,.27,.29)),E((.25,1.16,0),(.18,.15,.18))),B0,seam='z',res=.02,paint=[(E((.36,1.13,0),(.14,.14,.17)),'#cdb292',.03)])
    t.add('head',U(.05,*[E((.16-.05*abs(k),1.47-.05*abs(k),k*.075),(.12,.13,.06),rot(z=-30,x=k*12)) for k in(-2,-1,0,1,2)]),L,res=.017,fur=1.9); t.eye('head',(.262,1.305,.155),.042); 
    for s in(1,-1): t.add('head',P([(-.03,1.42,s*.24),(-.02,1.47,s*.38),(.02,1.58,s*.45),(.05,1.70,s*.43)],[.055,.052,.04,.018]),H,fur=0,mat='velvet',res=.013); t.add('head',E((.425,1.175,s*.06),(.014,.02,.024)),'#3a2418',fur=0,mat='cloth',res=.008)
    t.add('earL',E((-.05,1.33,.33),(.05,.055,.12),rot(x=18)),B0,res=.014,mirror=True); smile(t,.425,1.10,.075,.028)
    f=U(.08,E((0,.66,0),(.32,.30,.33)),E((0,.90,0),(.27,.21,.29))); t.add('hips spine chest',f,B0,res=.022,seam='z',fur=1.5); t.add('hips spine chest',LAYER(f,.03,U(.01,INT(HALF((0,1,0),.80),HALF((-1,0,0),-.10)),INT(SLAB((0,0,1),.17,.035),HALF((0,-1,0),-.70)))),'#3d6f8c',fur=.1,mat='cloth',res=.016); t.add('chest',B((.255,.86,0),(.02,.07,.09),.01),'#e8c060',fur=0,mat='metal',res=.01)
    limbs(t,B0,B0,hand='#cdb292',foot='#2c1f18',ra=.105,rl=.13,sh=.27); scarf(t,'#4f8f6a',R=.24,y=1.03,stripe='#e9e0c0'); t.add('tail1',C((-.28,.62,0),(-.42,.42,0),.03,.07),L,res=.015,fur=1.8); return t
def moss():
    t=Toy('moss',BIP(hd=1.08,sh=.25,ear=(-.05,.32,.25))); B0='#7a5638'; L='#c0a07a'
    t.add('head',U(.10,E((-.05,1.33,0),(.24,.26,.245)),E((.20,1.19,0),(.24,.165,.185)),E((.35,1.14,0),(.12,.14,.18))),B0,seam='z',res=.02,paint=[(E((.42,1.12,0),(.15,.16,.21)),L,.04)]); t.eye('head',(.135,1.43,.165),.040)
    for s in(1,-1): t.add('head',E((.458,1.19,s*.075),(.016,.024,.03)),'#2f2018',fur=0,mat='cloth',res=.008); t.add('head',U(.045,C((-.07,1.55,s*.14),(-.07,1.63,s*.30),.035,.05),E((-.09,1.74,s*.47),(.04,.13,.18),rot(x=s*-28)),*[C((-.08,1.76,s*(.36+k*.09)),(-.05,1.95-.02*k*k,s*(.36+k*.115)),.045,.026) for k in(0,1,2,3)]),'#dcc59a',fur=.25,mat='velvet',res=.017)
    t.add('earL',E((-.06,1.44,.29),(.045,.06,.12),rot(x=-14)),B0,res=.014,mirror=True); smile(t,.465,1.065,.09,.03); t.add('chest',C((.30,1.03,0),(.27,.90,0),.05,.02),B0,res=.014,fur=1.7)
    f=body(t,B0,L,(.29,.27,.30),(.24,.2,.26)); t.add('hips spine chest',LAYER(f,.02,HALF((0,-1,0),-.55)),'#3f6b52',paint=[(SLAB((0,1,0),.60+.12*k,.018),'#e8dcc0') for k in range(4)],fur=.35,mat='cloth',res=.016); limbs(t,'#3f6b52',B0,hand=B0,foot='#33241a',sh=.25,ra=.10)
    # headset
    t.add('head',INT(TOR((-.05,1.33,0),.275,.017,rot(x=90)),HALF((0,-1,0),-1.33)),'#22282e',fur=0,mat='gloss',res=.011); [t.add('head',E((-.05,1.33,s*.265),(.085,.085,.04)),'#22282e',fur=0,mat='leather',res=.011) for s in(1,-1)]; t.thread('head',[(-.02,1.29,.29),(.18,1.14,.28),(.40,1.05,.19)],.011,'#22282e'); t.add('head',E((.41,1.045,.18),.026),'#ff7a3a',fur=0,mat='gloss',res=.008); return t
def cass():
    t=Toy('cass',BIP(hd=1.08,ear=(-.03,.30,.19))); G='#a89a88'; W='#f1ebe0'; D='#3a3230'
    sp=[(E((.02+.2*np.cos(a),1.36+.17*np.sin(b),.28*np.sin(a)),.022),D,.01) for a,b in((.9,1),(1.5,.4),(2.3,.8),(-.9,1),(-1.5,.4),(-2.3,.8),(3,1.2),(2.8,.1),(-2.8,.1))]
    t.add('head',U(.07,E((.0,1.30,0),(.285,.27,.31)),E((.24,1.20,0),(.14,.10,.135))),G,seam='z',res=.0175,paint=[(E((.33,1.18,0),(.16,.105,.16)),W),*[(E((.28,1.345,s*.15),(.08,.07,.075)),W) for s in(1,-1)],*[(E((.14,1.27,s*.31),(.16,.014,.05),rot(z=14)),D) for s in(1,-1)],*sp]); [t.add('head',E((.05,1.14,s*.25),(.10,.13,.07),rot(x=s*20)),W,paint=[(HALF((0,1,0),1.06),D,.03)],res=.017,fur=1.9) for s in(1,-1)]
    t.add('earL',E((-.03,1.56,.20),(.055,.14,.09),rot(x=14)),G,paint=[(E((.03,1.55,.20),(.035,.09,.055),rot(x=14)),'#d9b7a4')],res=.014,mirror=True); t.add('earL',C((-.03,1.68,.225),(-.04,1.83,.25),.022,.006),D,res=.008,mirror=True,fur=1.4)
    t.eye('head',(.268,1.32,.14),.05,col='#0b0908'); [t.add('head',E((.300,1.325,s*.146),(.010,.036,.036)),'#4fc4a8',fur=0,mat='gloss',res=.008) for s in(1,-1)]; [t.add('head',E((.309,1.325,s*.148),(.006,.030,.012)),'#0b0908',fur=0,mat='gloss',res=.005) for s in(1,-1)]; t.add('head',E((.375,1.235,0),(.026,.022,.034)),'#b5605a',fur=0,mat='leather',res=.008); smile(t,.368,1.18,.06,.022)
    f=body(t,G,W); t.add('hips spine chest',LAYER(f,.024,HALF((0,-1,0),-.56)),'#23282e',paint=[(SLAB((.12,0,1),0,.014),'#56d6c2'),(SLAB((0,1,0),.62,.02),'#56d6c2')],fur=0,mat='leather',res=.016); limbs(t,'#23282e','#23282e',hand=G,foot='#14181c'); t.add('chest',TOR((0,1.02,0),.20,.055,rot(z=8),(1,1,1.08)),'#efe6d4',fur=1.6,res=.018); t.add('tail1',E((-.27,.62,0),(.11,.07,.07)),G,paint=[(E((-.38,.62,0),.06),D)],res=.015); return t
def burl():
    t=Toy('burl',BIP(hd=1.02,sh=.28,ear=(-.06,.33,.19))); B0='#5b4a44'; P2='#c98f84'
    t.add('head',U(.09,E((-.04,1.26,0),(.27,.255,.28)),E((.22,1.17,0),(.18,.145,.16))),B0,seam='z',res=.02); t.add('head',CYL((.415,1.165,0),.03,.105,.10,.02,rot(z=-90)),P2,fur=.2,mat='velvet',res=.012); [t.add('head',E((.447,1.17,s*.04),(.010,.028,.018)),'#3a1f1c',fur=0,mat='cloth',res=.007) for s in(1,-1)]; [t.add('head',P([(.30,1.08,s*.13),(.36,1.12,s*.175),(.37,1.20,s*.18)],[.026,.022,.007]),'#f3ead2',fur=0,mat='gloss',res=.009) for s in(1,-1)]
    t.eye('head',(.200,1.335,.145),.036); [t.thread('head',[(.21,1.40,s*.09),(.215,1.385,s*.15),(.17,1.40,s*.205)],.014,'#2a1f1c') for s in(1,-1)]; t.add('earL',E((-.07,1.47,.20),(.05,.11,.07),rot(x=20)),B0,paint=[(E((-.02,1.46,.20),(.035,.07,.045),rot(x=20)),P2)],res=.014,mirror=True); t.add('head',C((-.18,1.45,0),(-.02,1.54,0),.03,.04),'#2e2523',res=.014,fur=2)
    f=U(.08,E((0,.66,0),(.35,.31,.35)),E((0,.90,0),(.28,.21,.30))); t.add('hips spine chest',f,B0,res=.022); t.add('hips spine chest',LAYER(f,.025,HALF((0,-1,0),-.55)),'#d9a21b',paint=[(SLAB((0,1,0),.74,.035),'#e8ecee'),(SLAB((0,0,1),0,.012),'#2a2f34')],fur=0,mat='cloth',res=.016); limbs(t,'#d9a21b','#3b4148',hand=B0,foot='#23282c',ra=.105,rl=.13,sh=.29)
    t.add('head',U(.01,INT(OFF(E((-.04,1.27,0),(.28,.265,.29)),.03),HALF((.1,-1,0),-1.42)),CYL((.0,1.405,0),.012,.34,.33,.01,rot(z=5))),'#e8572a',fur=0,mat='gloss',res=.014); return t
def madge():
    t=Toy('madge',BIP(hd=1.0,sh=.27,ear=(-.05,.30,.18))); B0='#84705e'; L='#b7a08a'
    t.add('head',U(.10,E((-.02,1.22,0),(.30,.255,.31)),E((.24,1.15,0),(.14,.13,.17))),B0,seam='z',res=.02,paint=[(E((.36,1.13,0),(.10,.12,.17)),L,.03)]); t.add('head',E((.385,1.185,0),(.03,.045,.07)),'#2c211c',fur=0,mat='leather',res=.010); t.eye('head',(.262,1.27,.17),.036); t.add('earL',E((-.06,1.44,.20),(.05,.075,.065)),B0,paint=[(E((-.01,1.44,.20),(.035,.05,.045)),'#c79a86')],res=.014,mirror=True); smile(t,.375,1.095,.07,.025); t.add('head',B((.375,1.075,0),(.012,.03,.032),.006),'#fffdf4',fur=0,mat='cloth',res=.008)
    f=U(.08,E((0,.64,0),(.36,.32,.36)),E((0,.88,0),(.28,.20,.30))); t.add('hips spine chest',f,B0,res=.022); t.add('hips spine chest',LAYER(f,.022,HALF((0,1,0),.78)),'#4a5a3a',fur=.05,mat='cloth',res=.017); [t.add('chest spine',LAYER(f,.03,INT(SLAB((0,0,1),s*.17,.035),HALF((0,-1,0),-.70))),'#8a5a34',fur=0,mat='leather',res=.013) for s in(1,-1)]; limbs(t,B0,'#4a5a3a',hand='#3a2c24',foot='#2a221c',ra=.105,rl=.13,sh=.28)
    t.add('head',U(.01,INT(OFF(E((-.02,1.23,0),(.30,.255,.31)),.028),HALF((.1,-1,0),-1.36)),CYL((.02,1.35,0),.012,.33,.32,.01,rot(z=6))),'#c9a24a',fur=0,mat='metal',res=.014); t.add('head',CYL((.27,1.44,0),.05,.06,.07,.01,rot(z=-90)),'#30363c',fur=0,mat='metal',res=.010); t.add('head',E((.325,1.44,0),(.012,.055,.055)),'#fff2c0',fur=0,mat='gloss',res=.010); return t
def lune():
    t=Toy('lune',BIP(ear=(-.02,.28,.18))); W='#f3f6f9'; S='#cfd9e2'
    t.add('head',U(.06,E((.0,1.30,0),(.28,.265,.305)),E((.25,1.195,0),(.18,.09,.10))),W,seam='z',res=.0175,paint=[(E((0,1.52,0),(.2,.1,.2)),S,.08)]); t.add('head',E((.425,1.22,0),(.03,.026,.036)),'#1d1a1c',fur=0,mat='leather',res=.008); t.eye('head',(.262,1.32,.135),.042); [t.thread('head',[(.285,1.37,s*.10),(.275,1.385,s*.16),(.22,1.36,s*.21)],.009,'#5c6a78') for s in(1,-1)]
    t.add('earL',E((-.02,1.54,.19),(.055,.13,.095),rot(x=16)),W,paint=[(E((.04,1.53,.19),(.035,.085,.06),rot(x=16)),'#d6b8c4')],res=.014,mirror=True); smile(t,.40,1.155,.05,.022); f=body(t,W,W); t.add('hips spine chest',LAYER(f,.024,U(.01,HALF((0,-1,0),-.50))),'#2f5a7c',paint=[(SLAB((0,0,1),.05,.012),'#d9e6ee'),(SLAB((0,1,0),.56,.02),'#d9e6ee')],fur=.1,mat='velvet',res=.016); [t.add('chest',E((.225,.80-.1*k,.10),(.014,.02,.02)),'#d8b25a',fur=0,mat='metal',res=.007) for k in(0,1)]
    limbs(t,'#2f5a7c',W,hand=W,foot='#27333e'); t.add('chest',TOR((0,1.03,0),.20,.05,rot(z=8),(1,1,1.08)),'#1f3a50',fur=.6,mat='velvet',res=.017); t.add('tail1',P([(-.2,.60,0),(-.42,.58,0),(-.62,.72,0),(-.70,.95,0)],[.08,.14,.17,.07]),W,res=.022,fur=1.7,paint=[(E((-.70,.98,0),.13),S,.05)]); return t
def quill():
    t=Toy('quill',BIP(hd=1.02,sh=.27,ear=(-.03,.38,.17))); B0='#8b6a4c'; C0='#e3cfae'; D='#4d382a'
    t.add('head',E((.0,1.27,0),(.31,.285,.34)),B0,seam='z',res=.019,paint=[(E((.24,1.28,.145),(.12,.155,.155)),C0),(E((.24,1.28,-.145),(.12,.155,.155)),C0),(E((.29,1.40,0),(.08,.10,.035)),D)]); [t.add('head',E((.262,1.29,s*.135),(.055,.088,.088)),'#f0a62a',fur=0,mat='gloss',res=.013) for s in(1,-1)]; [t.add('head',E((.300,1.29,s*.138),(.026,.050,.050)),'#0b0908',fur=0,mat='gloss',res=.010) for s in(1,-1)]
    t.add('head',U(.02,E((.335,1.20,0),(.05,.05,.035)),E((.36,1.165,0),(.028,.045,.022))),'#3b3330',fur=0,mat='gloss',res=.009); t.add('earL',C((-.02,1.48,.18),(-.05,1.66,.27),.06,.012),D,res=.013,mirror=True,fur=1.2); 
    f=U(.09,E((0,.64,0),(.31,.32,.33)),E((0,.89,0),(.25,.2,.28))); t.add('hips spine chest',f,B0,paint=[(E((.26,.66,0),(.17,.36,.25)),C0,.02),*[(E((.30,.50+.09*k,z),(.08,.018,.028)),D) for k in range(5) for z in((-.12,0,.12) if k%2 else(-.06,.06))]],res=.021); t.add('armL foreL',U(.04,E((-.02,.84,.31),(.13,.21,.055),rot(x=-14)),E((-.03,.62,.36),(.10,.14,.045),rot(x=-16))),D,mirror=True,res=.018); t.add('legL footL',U(.03,C((0,.40,.13),(.02,.12,.14),.08,.05),*[E((.12,.045,.14+k*.06),(.10,.035,.03)) for k in(-1,0,1)]),'#d8a23a',fur=.1,mat='velvet',mirror=True,res=.015)
    t.add('chest',LAYER(f,.03,INT(HALF((0,-1,0),-.86),HALF((0,1,0),1.02))),'#7d2a36',fur=.2,mat='velvet',res=.015); [t.add('chest',U(.02,E((.02,1.0,s*.30),(.12,.03,.07))),'#d8b25a',fur=0,mat='metal',res=.011) for s in(1,-1)]; t.add('head',U(.01,CYL((-.01,1.55,0),.045,.20,.235,.02,rot(z=6)),E((.19,1.51,0),(.12,.014,.15),rot(z=-10))),'#7d2a36',fur=.1,mat='velvet',res=.013); t.add('head',E((.215,1.575,0),(.016,.035,.035)),'#d8b25a',fur=0,mat='metal',res=.008); return t
def osk():
    t=Toy('osk',BIP(hd=1.10,sh=.31,ear=(-.05,.32,.22)),1.25); W='#eceadf'; S='#d5d0bf'
    t.add('head',U(.09,E((-.03,1.33,0),(.29,.265,.31)),E((.24,1.24,0),(.16,.12,.145))),W,seam='z',res=.02,paint=[(E((.36,1.22,0),(.1,.1,.13)),'#ffffff',.04)]); t.add('head',E((.392,1.285,0),(.036,.034,.052)),'#1b1818',fur=0,mat='leather',res=.010); t.eye('head',(.238,1.385,.135),.038); [t.thread('head',[(.255,1.445,s*.08),(.25,1.455,s*.14),(.20,1.435,s*.20)],.015,'#9a937f') for s in(1,-1)]; t.add('earL',E((-.06,1.55,.23),(.05,.075,.075)),W,paint=[(E((-.01,1.55,.23),(.03,.045,.045)),'#c9bfa8')],res=.014,mirror=True); t.thread('head',[(.385,1.165,-.07),(.40,1.18,0),(.385,1.165,.07)],.008)
    f=U(.08,E((0,.66,0),(.37,.33,.37)),E((0,.93,0),(.31,.23,.34))); t.add('hips spine chest',f,W,res=.022); t.add('hips spine chest',LAYER(f,.03,SUB(.01,HALF((0,-1,0),-.42),E((.40,.62,0),(.22,.50,.09)))),'#4d5a52',fur=.15,mat='velvet',res=.017); limbs(t,'#4d5a52',W,hand=W,foot='#a59c86',ra=.115,rl=.14,sh=.32,fl=.19); t.add('chest',TOR((0,1.09,0),.26,.085,rot(z=8),(1,1,1.1)),S,fur=1.9,res=.02)
    for k in(0,1): t.add('chest',E((.345-.02*k,.90-.13*k,.12),(.016,.03,.03)),'#d8b25a',fur=0,mat='metal',res=.009)
    t.add('chest',E((.33,1.0,0),(.03,.055,.055)),'#ffcf6a',fur=0,mat='gloss',res=.012); return t
import plushlib
idx={}
for f in(nell,gran,dov,oona,moss,cass,burl,madge,lune,quill,osk): t=f(); idx[t.name]=t.save(OUT); print(t.name,idx[t.name]['v'],flush=True)
plushlib.RS=1.85 # lighter copies for riding in the rover
for f in(nell,dov,oona,cass): t=f(); t.name+='_s'; idx[t.name]=t.save(OUT); print(t.name,idx[t.name]['v'],flush=True)
json.dump(idx,open(OUT+'/index.json','w'),separators=(',',':'))
