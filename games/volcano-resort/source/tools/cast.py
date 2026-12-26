# Volcano Resort. Produced by Jack Orville Rose Jr. The whole cast, sewn from soft shapes: five heroes, friends, thirteen foes, eight bosses.
import sys; sys.path.insert(0,'tools'); from castbase import *; import time
def body(t,col,belly=None,h=.68,r=(.25,.235,.265),r2=(.205,.19,.225),k=.08,**o): t.add('hips spine chest',U(k,E((0,h,0),r),E((0,h+.21,0),r2)),col,paint=[(E((.27,h+.05,0),(.19,.33,.2)),belly,.02)] if belly else [],res=.02,seam='z',**o)
def band(t,col,y=1.045,R=.2,r=.055): t.add('chest',TOR((0,y,0),R,r,rot(z=8),(1,1,1.08)),col,fur=.3,mat='cloth',res=.018)
# ---------- the five
def rolo():
    t=Toy('rolo',BIP()); S='#a9743f'; F='#e9c79c'; D='#6d4424'
    t.add('head',U(.07,E((0,1.27,0),(.27,.25,.28)),C((.15,1.22,0),(.46,1.12,0),.15,.075)),F,seam='z',res=.0175); t.add('head',E((.515,1.12,0),(.035,.03,.04)),'#2a1712',fur=0,mat='leather',res=.009)
    t.eye('head',(.232,1.33,.135),.05); smile(t,.40,1.06,.05,.02)
    for i in range(5): # plates over the crown
        a=i*24-6; q=rot(z=a); c=V(0,1.27,0)+q@V(-.06,.225,0); t.add('head',U(.03,*[E(c+V(0,0,z)*1.,(.105,.05,.085),rot(z=a+16,x=z*160)) for z in(-.14,0,.14)]),S if i%2 else D,fur=.12,mat='velvet',res=.017)
    t.add('earL',E((-.03,1.33,.27),(.05,.07,.03)),F,res=.012,mirror=True); body(t,F,'#f6e3c4')
    for j in range(5):
        y=1.02-j*.105; r=.235+.05*np.sin(j*.75); t.add('hips spine chest',U(.03,*[E((-np.cos(b)*r,y,np.sin(b)*r*1.06),(.075,.105,.095),rot(y=-np.degrees(b),z=-18)) for b in(-1.15,-.58,0,.58,1.15)]),S if j%2 else D,fur=.12,mat='velvet',res=.0185)
    limbs(t,F,F,foot=D,res=.0185)
    t.add('armL foreL',U(.02,E((.0,.86,.32),(.085,.075,.05),rot(x=-30)),E((.02,.74,.40),(.08,.07,.045),rot(x=-30))),S,fur=.12,mat='velvet',res=.017,mirror=True)
    tp=[(-.18,.60,0),(-.38,.52,0),(-.58,.46,0),(-.78,.44,0),(-.95,.47,0)]; tailtube(t,tp,[.15,.14,.115,.085,.045],S,ring_paint(tp,(D,7),.06),fur=.12); band(t,'#d8472f'); return t
def pico():
    t=Toy('pico',BIP(tail=(-.2,.6))); K='#1c1d22'; W='#fbf3e0'; O='#f08a1c'
    t.add('head',E((0,1.29,0),(.27,.265,.275)),K,seam='z',res=.0175,paint=[(E((.17,1.22,0),(.18,.22,.24)),W),(E((.2,1.36,.17),(.08,.09,.09)),'#3aa6d8'),(E((.2,1.36,-.17),(.08,.09,.09)),'#3aa6d8')])
    t.add('head',U(.05,E((.38,1.27,0),(.27,.115,.10)),E((.58,1.21,0),(.11,.095,.075))),O,fur=0,mat='velvet',res=.0155,paint=[(HALF((1,-.35,0),.18),'#1b1412',.03),(HALF((-1,0,0),-.205),'#f7cf3c',.02)]); t.thread('head',[(.17,1.215,.105),(.4,1.21,.115),(.62,1.165,.06)],.006,'#7a3a10',mirror=True)
    t.eye('head',(.235,1.375,.17),.048); t.add('head',U(.03,C((-.05,1.53,0),(-.13,1.68,0),.04,.02),C((0,1.54,0),(-.02,1.71,0),.04,.02)),K,res=.013)
    body(t,K,None); t.add('chest',E((.13,1.0,0),(.14,.12,.17)),W,res=.017); t.add('hips',E((-.14,.6,0),(.1,.07,.14)),'#d8332a',res=.018)
    t.add('armL foreL',U(.05,E((.0,.84,.31),(.13,.17,.06),rot(x=-28)),E((-.03,.68,.42),(.12,.17,.045),rot(x=-28,z=10)),E((-.08,.58,.46),(.07,.12,.03),rot(x=-24,z=20))),K,paint=[(HALF((0,-1,.0),-.6),'#2d5f9c',.05)],mirror=True,res=.018)
    t.add('legL footL',U(.02,C((0,.5,.13),(.03,.1,.15),.05,.035),C((.03,.05,.15),(.2,.035,.10),.035,.025),C((.03,.05,.15),(.22,.035,.16),.035,.025),C((.03,.05,.15),(.17,.035,.23),.035,.025),C((.03,.05,.15),(-.09,.035,.15),.035,.022)),'#5b8fb8',fur=0,mat='leather',res=.013,mirror=True)
    t.add('tail1 tail2 tail3 tail4',U(.03,*[P([(-.17,.62,z*.4),(-.4,.58,z*.8),(-.66,.6,z*1.3)],[.06,.06,.035]) for z in(-.09,0,.09)]),K,res=.02,fur=.8); band(t,'#ffd23c'); return t
def tembo():
    b=BIP(); b['tr1']=('head',(.28,1.2,0)); b['tr2']=('tr1',(.42,1.02,0)); b['tr3']=('tr2',(.5,.84,0)); t=Toy('tembo',b); G='#8f98a8'; P2='#e6b3ae'
    t.add('head',U(.06,E((0,1.3,0),(.32,.30,.34)),E((.16,1.22,0),(.2,.18,.22))),G,seam='z',res=.019); t.add('tr1 tr2 tr3',P([(.26,1.22,0),(.42,1.06,0),(.5,.88,0),(.6,.77,0)],[.115,.09,.07,.062]),G,paint=[(E((.62,.75,0),(.05,.05,.05)),P2)],res=.0175)
    t.add('earL',INT(U(.04,E((-.06,1.32,.46),(.06,.27,.25),rot(y=22)),E((-.06,1.18,.42),(.055,.2,.17),rot(y=22))),HALF((0,-1,0),-.8)),G,paint=[(E((.02,1.3,.47),(.075,.2,.19),rot(y=22)),P2,.03)],res=.0175,mirror=True)
    t.eye('head',(.285,1.37,.17),.05); t.add('head',C((.26,1.13,.13),(.38,1.09,.15),.032,.018),'#f7f0dc',fur=0,mat='gloss',res=.011,mirror=True); t.add('head',U(.03,*[C((-.02,1.58,z),(.05,1.68,z*1.5),.03,.012) for z in(-.06,0,.06)]),'#5a4a44',res=.012)
    body(t,G,'#b6bdc8',r=(.31,.27,.32),r2=(.25,.22,.27)); limbs(t,G,G,ra=.115,rl=.145,res=.0195); t.add('footL',U(.01,*[E((.265,.055,.165+z),(.03,.035,.03)) for z in(-.07,0,.07)]),'#f3e6d4',fur=0,mat='gloss',res=.011,mirror=True)
    tailtube(t,[(-.26,.62,0),(-.4,.6,0),(-.5,.52,0),(-.56,.42,0)],[.035,.028,.022,.05],G,fur=.6); band(t,'#3f9a58',R=.24,r=.06); return t
def kit():
    t=Toy('kit',BIP(hd=1.12)); S='#d9a866'; D='#4a2e1e'; W='#f8ead2'
    t.add('head',U(.06,E((0,1.36,0),(.215,.22,.225)),C((.12,1.31,0),(.33,1.27,0),.12,.065)),S,seam='z',res=.0165,paint=[(E((.3,1.24,0),(.15,.08,.13)),W),(E((.15,1.41,.13),(.1,.075,.085)),D),(E((.15,1.41,-.13),(.1,.075,.085)),D)])
    t.add('head',E((.395,1.285,0),(.03,.027,.036)),'#1b100d',fur=0,mat='leather',res=.008); t.eye('head',(.195,1.415,.115),.045); smile(t,.355,1.225,.045,.02); t.add('earL',E((-.05,1.44,.2),(.035,.065,.05)),D,res=.012,mirror=True)
    t.add('hips spine chest',U(.09,E((0,.62,0),(.19,.2,.2)),E((0,.85,0),(.165,.22,.175)),E((0,1.05,0),(.13,.13,.14))),S,paint=[(E((.22,.8,0),(.16,.4,.15)),W,.02),*[(INT(SLAB((.25,1,0),y,.016),HALF((1,0,0),.02)),'#a8743c',.02) for y in(.62,.72,.82)]],res=.0185,seam='z')
    limbs(t,S,S,hand=D,foot=D,ra=.068,rl=.09,sh=.19,res=.0165); tp=[(-.14,.55,0),(-.33,.42,0),(-.5,.36,0),(-.7,.4,0),(-.86,.5,0)]; tailtube(t,tp,[.05,.045,.038,.034,.03],S,[(HALF((-1,0,0),.74),D,.03)],res=.0165,fur=.7); band(t,'#e8852c',y=1.13,R=.15,r=.05); return t
def wade():
    t=Toy('wade',BIP()); S='#6b4630'; W='#ead6b8'
    t.add('head',U(.07,E((0,1.28,0),(.28,.25,.29)),E((.2,1.2,0),(.15,.12,.17))),S,seam='z',res=.0175,paint=[(E((.27,1.15,0),(.2,.15,.22)),W)]); t.add('head',E((.352,1.255,0),(.035,.032,.055)),'#17100e',fur=0,mat='leather',res=.009); t.eye('head',(.255,1.345,.135),.046); smile(t,.352,1.165,.06,.028)
    for z in(.09,.12): t.thread('head',[(.3,1.2,z),(.36,1.205-z*.2,z+.12)],.0045,'#efe6d8',mirror=True)
    t.add('earL',E((-.03,1.45,.215),(.04,.05,.05)),S,res=.012,mirror=True); body(t,S,W,r=(.24,.25,.25),r2=(.2,.21,.215)); limbs(t,S,S,foot='#3b2519',res=.0185,fl=.2)
    tp=[(-.18,.58,0),(-.4,.48,0),(-.62,.42,0),(-.84,.42,0),(-1.0,.46,0)]; tailtube(t,tp,[.13,.115,.09,.06,.035],S); band(t,'#2f8fd0'); return t
# ---------- friends and the owner
def grinley():
    b=BIP(hd=1.25); b['fan1']=('hips',(-.2,.7,0)); t=Toy('grinley',b); B0='#1767a8'; W='#f6f0e2'
    t.add('head',U(.07,E((0,1.62,0),(.17,.175,.17)),C((0,1.5,0),(-.02,1.12,0),.1,.13)),B0,seam='z',res=.017,paint=[(E((.1,1.66,.1),(.09,.06,.07)),W),(E((.1,1.66,-.1),(.09,.06,.07)),W)]); t.add('head',U(.02,C((.14,1.6,0),(.31,1.55,0),.055,.018)),'#d8a83c',fur=0,mat='velvet',res=.011); t.eye('head',(.148,1.68,.08),.032)
    t.thread('head',[(.17+.02*np.cos(u),1.565+.035*abs(u),.085*u) for u in np.linspace(-1.2,1.2,9)],.011,'#ffffff')
    t.add('head',U(.01,*[U(.01,C((-.02,1.78,z),(-.06,1.93,z*2.2),.008,.008),E((-.065,1.95,z*2.3),.028)) for z in(-.05,0,.05)]),'#2fb39a',fur=0,mat='velvet',res=.009)
    t.add('hips spine chest',U(.08,E((0,.68,0),(.22,.26,.24)),E((0,.93,0),(.19,.2,.21))),W,paint=[(E((.24,.86,0),(.12,.26,.07)),B0,.01)],fur=.25,mat='cloth',res=.019,seam='z'); t.add('chest',U(.01,E((.215,1.03,.05),(.03,.035,.05)),E((.215,1.03,-.05),(.03,.035,.05))),'#e0403a',fur=.2,mat='cloth',res=.01)
    limbs(t,W,W,hand=B0,ra=.075,rl=.085,res=.0175); 
    Q=[]; 
    for i,a in enumerate(np.linspace(-72,72,11)):
        r=np.radians(a); d=V(0,np.cos(r),np.sin(r)); e=V(-.32,.72,0)+d*1.02; Q.append((d,e))
    t.add('fan1',U(.03,*[C(V(-.22,.7,0)+d*.1,e,.03,.07) for d,e in Q]),'#2f8f6a',fur=.6,res=.026); 
    for d,e in Q: t.add('fan1',E(e+V(.04,0,0),(.03,.13,.105),rot(x=np.degrees(np.arctan2(d[2],d[1])))),'#c8a23a',fur=.3,res=.017,paint=[(E(e+V(.05,0,0),(.06,.075,.07)),'#1d5fb0'),(E(e+V(.05,.01,0),(.06,.04,.036)),'#0d1f4a')])
    return t
def dot():
    t=Toy('dot',BIP()); S='#7cc24e'; W='#f2f3cf'; t.add('head',U(.06,E((0,1.24,0),(.28,.2,.27)),E((.14,1.2,0),(.2,.13,.21))),S,seam='z',res=.018,fur=.2,paint=[(E((.2,1.1,0),(.25,.08,.25)),W),*[(E((-.1+i*.07,1.42,(i%2-.5)*.16),.04),'#e8842c') for i in range(4)]])
    t.add('head',E((.12,1.41,.16),(.1,.1,.09)),S,res=.015,fur=.2,mirror=True); t.eye('head',(.2,1.43,.185),.062); smile(t,.33,1.13,.15,.05); body(t,S,W,fur=.2); t.add('chest spine',LAYER(E((0,.89,0),(.205,.19,.225)),.018,HALF((0,-1,0),-.76)),'#a8302a',fur=.25,mat='cloth',res=.017)
    t.add('head',U(.015,CYL((-.03,1.5,0),.06,.13,.13),CYL((-.03,1.44,0),.012,.135,.135)),'#a8302a',fur=.2,mat='cloth',res=.014); limbs(t,S,S,ra=.07,rl=.085); tailtube(t,[(-.18,.58,0),(-.4,.5,0),(-.6,.52,0),(-.78,.64,0)],[.1,.09,.07,.03],S,fur=.2); return t
def baxter():
    t=Toy('baxter',BIP(tail=(-.2,.6))); W='#f7f5ee'; G='#8d98a6'; t.add('head',E((0,1.3,0),(.25,.24,.25)),W,seam='z',res=.0175); t.add('head',U(.03,C((.2,1.27,0),(.44,1.24,0),.07,.05),E((.46,1.21,0),(.05,.06,.045))),'#f2b52c',fur=0,mat='velvet',res=.012,paint=[(E((.45,1.19,0),.045),'#d8412c')])
    t.eye('head',(.2,1.36,.12),.042); t.add('head',C((.16,1.45,.05),(.24,1.41,.17),.02),'#5a5048',res=.01,mirror=True); body(t,W); t.add('armL foreL',U(.05,E((0,.84,.31),(.12,.17,.06),rot(x=-28)),E((-.04,.66,.43),(.11,.18,.04),rot(x=-28,z=12))),G,paint=[(HALF((0,-1,0),-.58),'#26262a',.03)],mirror=True,res=.018)
    t.add('legL footL',U(.02,C((0,.5,.12),(.03,.08,.14),.04,.032),E((.1,.035,.14),(.13,.025,.1))),'#f29a2c',fur=0,mat='leather',res=.013,mirror=True); t.add('tail1 tail2',E((-.3,.62,0),(.2,.05,.13)),W,res=.018); band(t,'#1c1c22'); t.add('head',U(.01,E((.215,1.37,.12),(.03,.05,.075)),E((.215,1.37,-.12),(.03,.05,.075)),C((.24,1.39,-.08),(.24,1.39,.08),.012)),'#101014',fur=0,mat='glass',res=.01); return t
def keeper():
    t=Toy('keeper',BIP()); S='#8a8078'; W='#f3efe6'; K='#b99a5c'; t.add('head',U(.06,E((0,1.27,0),(.29,.25,.29)),E((.2,1.2,0),(.16,.115,.14))),W,seam='z',res=.0175,paint=[(INT(SLAB((0,0,1),.13,.055),HALF((0,1,0),1.18)),'#2a2522'),(INT(SLAB((0,0,1),-.13,.055),HALF((0,1,0),1.18)),'#2a2522')]); t.add('head',E((.36,1.23,0),(.035,.03,.045)),'#17100e',fur=0,mat='leather',res=.009); t.eye('head',(.262,1.32,.13),.042); smile(t,.345,1.15,.06,.028); t.add('earL',E((-.03,1.45,.23),(.05,.07,.06)),'#2a2522',res=.013,mirror=True)
    body(t,K,None,fur=.2,mat='cloth'); limbs(t,K,'#6d5a34',hand='#2a2522',res=.0185); t.add('head',U(.02,CYL((0,1.47,0),.012,.36,.36),E((0,1.5,0),(.21,.12,.21))),K,fur=.15,mat='cloth',res=.017); return t
def turtle():
    t=Toy('turtle',BIP(hd=1.0)); S='#6fa05a'; t.add('head',E((.08,1.2,0),(.23,.2,.2)),S,seam='z',fur=.3,res=.017); t.eye('head',(.24,1.25,.11),.042); smile(t,.292,1.13,.08,.03); body(t,'#ead9a0',h=.6,fur=.3); t.add('spine chest',E((-.13,.72,0),(.24,.34,.36)),'#8a5a34',fur=.15,mat='velvet',res=.02,paint=[(E((-.36,.72+y,z),(.08,.1,.1)),'#b98a4c',.01) for y,z in((0,0),(.18,.13),(.18,-.13),(-.18,.13),(-.18,-.13))]); limbs(t,S,S,res=.0185); return t
# ---------- foes: simple rigs, each one readable from across a room
R0=lambda **k:{'body':(None,(0,.3,0)),'head':('body',k.get('head',(.2,.45,0))),'armL':('body',k.get('arm',(.05,.35,.25))),'legL':('body',k.get('leg',(0,.18,.14))),'wingL':('body',k.get('wing',(0,.45,.2))),'tail1':('body',k.get('tail',(-.25,.35,0)))}
def feet(t,col,x=.02,z=.14,r=.07): t.add('legL',U(.03,C((x,.2,z),(x,.08,z),r*.7),E((x+.05,.05,z),(r*1.5,r*.75,r))),col,fur=.3,res=.016,mirror=True)
def snapcase():
    t=Toy('snapcase',R0(head=(-.22,.42,0))); L='#8a4a2a'; t.add('body',B((0,.27,0),(.26,.13,.34),.05),L,fur=0,mat='leather',res=.018,paint=[(SLAB((0,0,1),.2,.03),'#e2b04a'),(SLAB((0,0,1),-.2,.03),'#e2b04a')]); t.add('head',B((0,.5,0),(.26,.09,.34),.05),L,fur=0,mat='leather',res=.018,paint=[(SLAB((0,0,1),.2,.03),'#e2b04a'),(SLAB((0,0,1),-.2,.03),'#e2b04a')])
    t.add('body',E((.02,.4,0),(.23,.04,.3)),'#b8323a',fur=.4,res=.016); t.add('head',U(.005,*[C((.25,.44,z),(.27,.36,z),.03,.008) for z in np.linspace(-.27,.27,7)]),'#fbf4e2',fur=0,mat='gloss',res=.011); t.eye('head',(.2,.62,.14),.055,white='#fff7e4'); t.add('head',TOR((0,.61,0),.1,.02,rot(x=90)),'#5a2c16',fur=0,mat='leather',res=.012); feet(t,'#d8a04a'); return t
def pinch():
    t=Toy('pinch',R0(arm=(.12,.32,.3))); S='#e2603a'; t.add('body',U(.05,E((0,.32,0),(.26,.17,.36)),E((0,.4,0),(.2,.13,.28))),S,seam='z',res=.018,paint=[(HALF((0,-1,0),-.24),'#f4d0a0',.03)]); t.eye('body',(.2,.58,.1),.05,white='#fff'); t.add('body',C((.12,.42,.1),(.17,.55,.1),.028),S,res=.013,mirror=True)
    t.add('armL',U(.02,C((.1,.32,.3),(.3,.36,.4),.05),E((.4,.42,.3),(.17,.14,.12)),E((.52,.36,.2),(.07,.09,.05))),S,res=.016,mirror=True,paint=[(E((.52,.42,.24),(.09,.1,.1)),'#fff0dc')]); 
    for i in(-1,0,1): t.add('legL',P([(i*.12,.26,.28),(i*.16,.22,.46),(i*.18,.02,.52)],[.035,.03,.015]),S,res=.014,mirror=True)
    return t
def flutter():
    t=Toy('flutter',R0(wing=(0,.62,.05))); 
    for i in range(8): a0=i*45; t.add('body',INT(INT(E((0,.55,0),(.46,.26,.46)),HALF((0,-1,0),-.55)),INT(HALF((np.sin(np.radians(a0)),0,-np.cos(np.radians(a0))),0),HALF((-np.sin(np.radians(a0+45)),0,np.cos(np.radians(a0+45))),0))),'#e94b4b' if i%2 else '#fff3da',fur=.2,mat='cloth',res=.02)
    t.add('body',C((0,.8,0),(0,.86,0),.03),'#e2b04a',fur=0,mat='metal',res=.01); t.add('body',P([(0,.56,0),(0,.12,0),(.04,.06,0),(.1,.1,0)],[.022]*4),'#8a5a30',fur=0,mat='leather',res=.012); t.add('head',E((0,.42,0),(.15,.14,.15)),'#fff3da',res=.016); t.eye('head',(.125,.45,.06),.042); smile(t,.148,.38,.045,-.02); return t
def sockhop():
    t=Toy('sockhop',R0()); t.add('body',P([(-.04,.72,0),(-.03,.4,0),(0,.16,0),(.22,.13,0)],[.15,.14,.15,.13]),'#e9e4d6',fur=.7,seam='z',res=.018,paint=[(SLAB((0,1,0),.62,.035),'#d8412c'),(SLAB((0,1,0),.5,.035),'#2f6fb0'),(E((.34,.13,0),(.1,.13,.15)),'#2f6fb0'),(E((-.14,.13,0),(.1,.12,.14)),'#d8412c')]); t.add('body',TOR((-.04,.8,0),.13,.045),'#d8412c',fur=.5,res=.016); t.eye('body',(.1,.48,.075),.05,white='#fff'); return t
def iron():
    t=Toy('iron',R0()); t.add('body',INT(E((-.1,.1,0),(.52,.34,.3)),HALF((0,-1,0),-.05)),'#3f7fc0',fur=0,mat='gloss',res=.018); t.add('body',INT(E((-.1,.08,0),(.56,.12,.33)),SLAB((0,1,0),.06,.03)),'#cfd6dc',fur=0,mat='metal',res=.016); t.add('body',P([(-.35,.36,0),(-.3,.56,0),(.0,.58,0),(.1,.42,0)],[.05]*4),'#22262c',fur=0,mat='leather',res=.016); t.eye('body',(.24,.27,.11),.055,white='#fff'); return t
def squirt():
    t=Toy('squirt',R0(head=(0,.7,0),arm=(0,.45,.2))); t.add('body',U(.04,CYL((0,.36,0),.24,.21,.17,.06),E((0,.6,0),(.12,.08,.12))),'#48b8c8',fur=0,mat='gloss',res=.017,paint=[(E((.2,.36,0),(.08,.14,.14)),'#fff6e0',.01)]); t.add('head',U(.02,CYL((0,.7,0),.05,.07,.07),B((.1,.77,0),(.12,.03,.04),.02)),'#f2f2f2',fur=0,mat='gloss',res=.012); t.eye('body',(.2,.42,.065),.045); smile(t,.21,.33,.05,.02); t.add('armL',C((0,.45,.18),(.12,.34,.3),.04),'#48b8c8',res=.014,mirror=True); feet(t,'#f2f2f2',z=.1); return t
def tinbot():
    t=Toy('tinbot',R0(head=(0,.62,0),arm=(0,.5,.22))); t.add('body',B((0,.4,0),(.18,.2,.22),.04),'#d8362c',fur=0,mat='gloss',res=.016,paint=[(E((.18,.42,0),(.05,.1,.1)),'#ffd23c',.008)]); t.add('head',U(.01,B((0,.75,0),(.15,.12,.17),.04),C((0,.86,0),(0,.97,0),.012),E((0,.98,0),.032)),'#cfd6dc',fur=0,mat='metal',res=.014); t.eye('head',(.15,.78,.075),.045,white='#fff'); t.add('head',B((.15,.68,0),(.015,.018,.08),.008),'#22262c',fur=0,mat='metal',res=.007)
    t.add('armL',U(.01,C((0,.5,.24),(.05,.32,.3),.035),TOR((.07,.26,.3),.05,.022,rot(z=90))),'#cfd6dc',fur=0,mat='metal',res=.012,mirror=True); t.add('legL',U(.01,C((0,.22,.1),(0,.08,.1),.04),B((.04,.04,.1),(.11,.04,.07),.02)),'#2f6fb0',fur=0,mat='gloss',res=.014,mirror=True); t.add('tail1',U(.01,C((-.18,.42,0),(-.32,.42,0),.02),TOR((-.38,.42,.06),.05,.018,rot(z=90)),TOR((-.38,.42,-.06),.05,.018,rot(z=90))),'#e2b04a',fur=0,mat='metal',res=.011); return t
def dart():
    t=Toy('dart',R0(wing=(0,.3,.02))); W='#f8f2e2'; t.add('body',INT(E((0,.27,0),(.5,.1,.035)),HALF((0,1,0),.18)),W,fur=0,mat='cloth',res=.014); t.add('wingL',INT(INT(B((-.08,.3,.2),(.42,.014,.22),.01,rot(x=-6)),HALF((.55,0,1),.22)),HALF((0,0,-1),0)),W,fur=0,mat='cloth',res=.0125,mirror=True,paint=[(SLAB((.5,0,1),.13,.02),'#e2503a'),(SLAB((.5,0,1),.06,.012),'#2f6fb0')]); t.eye('body',(.26,.32,.035),.035,white='#fff'); return t
def newt():
    t=Toy('newt',R0(head=(.24,.36,0),arm=(.12,.22,.18),leg=(-.14,.2,.18))); S='#e8743a'; t.add('body',P([(.16,.28,0),(-.12,.27,0),(-.3,.24,0)],[.16,.17,.12]),S,seam='z',fur=.3,res=.017,paint=[(HALF((0,-1,0),-.2),'#ffe0a0',.03)]); t.add('head',U(.04,E((.34,.4,0),(.2,.15,.19)),E((.44,.36,0),(.13,.09,.15))),S,fur=.3,res=.016,paint=[(HALF((0,-1,0),-.34),'#ffe0a0',.03)]); t.eye('head',(.42,.5,.11),.045); smile(t,.54,.34,.1,.03); t.add('head',U(.02,*[C((.2,.42+i*.05,.17),(.08,.5+i*.09,.32),.022,.012) for i in(-1,0,1)]),'#ff4a6a',fur=.3,res=.012,mirror=True)
    for b,x in(('armL',.12),('legL',-.16)): t.add(b,U(.02,C((x,.22,.14),(x+.03,.08,.26),.045,.035),E((x+.08,.04,.27),(.07,.03,.06))),S,fur=.3,res=.013,mirror=True)
    t.add('tail1',P([(-.28,.25,0),(-.5,.2,0),(-.74,.2,0)],[.1,.075,.025]),S,fur=.3,res=.016); return t
def thornball():
    t=Toy('thornball',R0()); t.add('body',E((0,.34,0),.24),'#3f7a3c',fur=1,res=.018); rng=np.random.default_rng(3); g=[]
    for i in range(26):
        y=1-2*(i+.5)/26; r=np.sqrt(1-y*y); a=i*2.39996; d=V(np.cos(a)*r,y,np.sin(a)*r)
        if d[0]>.72: continue
        g.append(C(V(0,.34,0)+d*.2,V(0,.34,0)+d*.42,.035,.006))
    t.add('body',U(.005,*g),'#f0e0b0',fur=0,mat='velvet',res=.0135); t.eye('body',(.215,.39,.075),.045,white='#fff'); t.thread('body',[(.2,.47,.03),(.225,.45,.12)],.012,'#1d2a14',mirror=True); return t
def moth():
    t=Toy('moth',R0(wing=(0,.45,.1))); S='#d8c8ea'; t.add('body',P([(.12,.42,0),(-.05,.4,0),(-.25,.34,0)],[.13,.13,.07]),S,seam='z',res=.017,fur=1.4); t.add('head',E((.2,.5,0),(.13,.13,.14)),S,res=.015,fur=1.2); t.eye('head',(.3,.52,.07),.05); t.add('head',C((.24,.6,.05),(.36,.78,.14),.014,.02),'#7a5a9a',res=.01,mirror=True); t.add('wingL',U(.03,E((.08,.47,.38),(.22,.025,.3)),E((-.2,.45,.32),(.17,.025,.2))),'#9a6ad0',fur=.5,res=.016,mirror=True,paint=[(E((.1,.48,.45),(.08,.08,.1)),'#ffe27a'),(E((.1,.48,.45),(.04,.08,.05)),'#3a1f5a')]); return t
def ember():
    t=Toy('ember',R0()); t.add('body',U(.06,E((0,.28,0),(.27,.25,.27)),E((0,.5,0),(.13,.18,.13)),E((-.05,.68,0),(.05,.1,.05))),'#ff6a1c',fur=.5,seam='z',res=.018,paint=[(HALF((0,1,0),.45),'#ffc93c',.12),(HALF((0,-1,0),-.12),'#8a1f10',.08)]); t.eye('body',(.225,.36,.085),.055,white='#fff2c0'); smile(t,.262,.24,.08,-.03); feet(t,'#3a1c14',z=.12); return t
def butler():
    t=Toy('butler',R0(head=(0,.78,0),arm=(.05,.62,.18))); K='#1f2026'; t.add('body',U(.05,E((0,.4,0),(.2,.28,.2)),E((0,.62,0),(.14,.14,.15))),K,fur=.3,mat='cloth',seam='z',res=.017,paint=[(E((.2,.52,0),(.1,.22,.09)),'#fbf6ea',.01)]); t.add('head',E((0,.9,0),(.15,.16,.15)),'#e8dcc8',res=.015); t.add('head',C((.12,.88,0),(.26,.84,0),.04,.012),'#e2a03c',fur=0,mat='velvet',res=.01); t.eye('head',(.12,.94,.07),.035); t.add('chest' if 0 else 'body',U(.01,E((.15,.72,.04),(.03,.03,.045)),E((.15,.72,-.04),(.03,.03,.045))),'#c0302c',fur=0,mat='cloth',res=.009)
    t.add('armL',C((.03,.6,.16),(.28,.52,.12),.045),K,fur=.3,mat='cloth',res=.014,mirror=True); t.add('armL',INT(E((.42,.5,0),(.05,.36,.36)),SLAB((1,0,0),.42,.05)),'#dfe4ea',fur=0,mat='metal',res=.015,paint=[(TOR((.42,.5,0),.27,.03,rot(z=90)),'#e2b04a',.01)]); feet(t,K,z=.09,r=.06); return t
# ---------- bosses, two to three metres before they are scaled up
RB=lambda **k:{'body':(None,(0,.6,0)),'head':('body',k.get('head',(.4,1.2,0))),'jaw':('head',k.get('jaw',(.5,1.0,0))),'armL':('body',k.get('arm',(.2,1.0,.55))),'handL':('armL',k.get('hand',(.6,.8,.85))),'legL':('body',k.get('leg',(0,.4,.35))),'tail1':('body',k.get('tail',(-.5,.7,0)))}
def bigtip():
    t=Toy('bigtip',RB(hand=(.75,.75,.8))); S='#e8573a'; t.add('body',U(.12,E((.25,.75,0),(.5,.42,.55)),E((.1,.5,0),(.55,.3,.6))),S,seam='z',res=.036,paint=[(HALF((0,-1,0),-.42),'#ffd9a8',.05)])
    t.add('tail1',U(.08,E((-.45,1.0,0),(.62,.62,.7)),*[E((-.55-.02*i,1.45+i*.22,0),(.55-i*.12,.2,.58-i*.13)) for i in range(4)]),'#d9b071',fur=.2,mat='velvet',res=.045,paint=[(SLAB((.15,1,0),y,.05),'#8a5a30',.02) for y in(.7,1.0,1.3,1.6,1.9)]); t.add('head',C((.5,1.0,.16),(.6,1.38,.2),.06),S,res=.028,mirror=True); t.eye('head',(.66,1.44,.2),.13,white='#fff8ea'); smile(t,.755,.78,.22,.09,.02)
    t.add('armL handL',U(.06,C((.25,.8,.5),(.75,.75,.8),.14),E((1.0,.85,.7),(.36,.3,.22)),E((1.22,.7,.52),(.14,.2,.1))),S,res=.036,mirror=True,paint=[(E((1.2,.85,.6),(.2,.25,.25)),'#ffe9cc',.03)])
    for i in(-1,0,1): t.add('legL',P([(i*.28,.5,.45),(i*.4,.42,.85),(i*.46,.02,.98)],[.085,.07,.03]),S,res=.032,mirror=True)
    t.add('head',U(.02,CYL((.35,1.35,0),.03,.42,.42),CYL((.35,1.5,0),.14,.24,.22)),'#f2d98a',fur=.2,mat='cloth',res=.032); return t
def wringer():
    t=Toy('wringer',RB(head=(.55,.9,0),jaw=(.6,.6,0))); W='#eef0ee'; t.add('body',B((0,.95,0),(.62,.75,.68),.12),W,fur=0,mat='gloss',res=.04,paint=[(INT(HALF((0,1,0),1.45),HALF((1,0,0),.5)),'#4a6a86',.01)]); t.add('head',TOR((.64,.85,0),.4,.08,rot(z=90)),'#c8d0d6',fur=0,mat='metal',res=.028); t.add('jaw',E((.6,.85,0),(.12,.36,.36)),'#58b8dc',fur=0,mat='glass',res=.03); t.eye('body',(.64,1.52,.2),.12,white='#fff'); t.add('jaw',U(.01,*[C((.68,1.12-abs(z)*.35,z),(.76,.95-abs(z)*.35,z),.07,.015) for z in(-.24,-.12,0,.12,.24)]),'#fbf4e2',fur=0,mat='gloss',res=.022)
    t.add('armL handL',U(.05,P([(.1,1.0,.68),(.4,.75,.98),(.75,.75,.9)],[.1,.09,.1]),E((.88,.78,.88),(.2,.2,.2))),'#8f9aa4',fur=0,mat='metal',res=.034,mirror=True); t.add('body',U(.05,E((-.1,1.78,0),(.5,.2,.5)),E((.25,1.85,.25),.2),E((.2,1.88,-.25),.22),E((-.3,1.9,0),.24)),'#ffffff',fur=1.2,res=.04); t.add('legL',U(.02,CYL((0,.12,.4),.12,.12,.14)),'#3a4048',fur=0,mat='leather',res=.03,mirror=True); return t
def kapow():
    t=Toy('kapow',RB(head=(0,1.62,0),arm=(0,1.3,.55),hand=(.1,.9,.75))); t.add('body',U(.05,B((0,1.05,0),(.42,.45,.52),.12),CYL((0,.55,0),.1,.3,.34)),'#c9382c',fur=0,mat='gloss',res=.036,paint=[(E((.42,1.1,0),(.1,.24,.24)),'#ffd23c',.01),(SLAB((0,1,0),.72,.04),'#ffd23c',.01)]); t.add('head',U(.03,E((0,1.88,0),(.34,.32,.34)),CYL((0,1.6,0),.05,.22,.22)),'#cfd6dc',fur=0,mat='metal',res=.03); t.eye('head',(.29,1.93,.13),.09,white='#fff'); t.add('head',B((.31,1.74,0),(.03,.03,.16),.02),'#22262c',fur=0,mat='metal',res=.016); t.add('head',U(.03,E((0,2.12,0),(.36,.12,.36)),B((.3,2.07,0),(.18,.02,.24),.02)),'#2f5f9c',fur=.2,mat='cloth',res=.03)
    t.add('armL handL',U(.04,C((0,1.3,.52),(.08,.95,.76),.12),E((.12,.78,.78),(.24,.24,.22))),'#2f6fb0',fur=0,mat='gloss',res=.034,mirror=True); t.add('legL',U(.03,C((0,.5,.22),(0,.2,.26),.13),B((.08,.1,.27),(.26,.1,.17),.05)),'#2f6fb0',fur=0,mat='gloss',res=.034,mirror=True); t.add('tail1',U(.02,C((-.42,1.1,0),(-.7,1.1,0),.05),TOR((-.84,1.1,.16),.13,.045,rot(z=90)),TOR((-.84,1.1,-.16),.13,.045,rot(z=90))),'#e2b04a',fur=0,mat='metal',res=.026); return t
def simmer():
    t=Toy('simmer',RB(head=(.45,1.35,0),jaw=(.55,1.15,0),arm=(.25,1.0,.4),hand=(.5,.7,.7))); S='#e87a8a'; W='#ffe9d8'; t.add('body',P([(.1,1.15,0),(0,.75,0),(-.15,.4,0)],[.42,.52,.5]),S,seam='z',fur=.4,res=.04,paint=[(E((.45,.7,0),(.35,.6,.4)),W,.05)]); t.add('head',U(.08,E((.45,1.55,0),(.5,.38,.52)),E((.75,1.45,0),(.3,.22,.38))),S,seam='z',fur=.4,res=.036); t.add('jaw',E((.7,1.24,0),(.36,.12,.4)),W,fur=.4,res=.03); t.eye('head',(.72,1.8,.3),.1,white='#fff'); t.add('head',U(.03,*[P([(.2,1.5+i*.16,.45),(0,1.6+i*.26,.8),(-.15,1.6+i*.34,1.0)],[.07,.055,.03]) for i in(-1,0,1)]),'#ff4a78',fur=.7,res=.032,mirror=True)
    t.add('head',U(.05,E((.2,1.98,0),(.36,.2,.4)),E((.15,2.2,0),(.2,.2,.22))),'#fff6e8',fur=.5,mat='cloth',res=.036); t.add('armL handL',U(.05,C((.25,1.0,.4),(.55,.7,.72),.12,.1),E((.66,.66,.74),(.17,.08,.17))),S,fur=.4,res=.032,mirror=True); t.add('tail1',P([(-.3,.45,0),(-.75,.25,0),(-1.3,.22,0),(-1.7,.35,0)],[.38,.28,.18,.05]),S,fur=.4,res=.04); t.add('legL',U(.04,C((.05,.4,.38),(.2,.12,.55),.13),E((.3,.06,.56),(.2,.06,.16))),S,fur=.4,res=.032,mirror=True); return t
def conductor():
    t=Toy('conductor',RB(head=(.35,1.5,0),jaw=(.6,1.3,0),arm=(.1,1.15,.4),hand=(.3,.8,.55))); W='#efeae0'; N='#27385c'; t.add('body',U(.1,E((0,.75,0),(.46,.45,.48)),E((.05,1.15,0),(.38,.34,.42))),N,fur=.25,mat='cloth',seam='z',res=.036,paint=[(E((.44,.95+i*.17,0),(.06,.045,.045)),'#ffd23c',.008) for i in(-1,0,1)]); t.add('head',U(.08,E((.3,1.7,0),(.34,.32,.32)),E((.58,1.55,0),(.24,.17,.19))),W,seam='z',res=.03); t.eye('head',(.52,1.8,.18),.08,white='#fff2b8'); t.add('jaw',P([(.6,1.4,0),(.62,1.2,0),(.56,1.02,0)],[.1,.09,.03]),W,res=.028,fur=1.5)
    t.add('head',P([(.12,1.92,.18),(-.05,2.2,.34),(-.35,2.25,.48),(-.5,2.02,.55)],[.12,.1,.075,.02]),'#8a6a44',fur=0,mat='velvet',res=.03,mirror=True); t.add('head',U(.02,CYL((.25,2.0,0),.1,.26,.24),B((.5,1.94,0),(.16,.02,.2),.02)),N,fur=.2,mat='cloth',res=.026,paint=[(SLAB((0,1,0),1.94,.03),'#ffd23c',.008)]); t.add('armL handL',U(.05,C((.08,1.2,.38),(.32,.82,.56),.13,.11),E((.38,.72,.58),.13)),N,fur=.25,mat='cloth',res=.03,mirror=True); t.add('legL',U(.03,C((0,.5,.22),(.03,.15,.24),.14,.12),B((.06,.07,.24),(.15,.07,.12),.03)),'#3a2a20',fur=.2,res=.03,mirror=True); return t
def sundew():
    t=Toy('sundew',RB(head=(.1,1.5,0),jaw=(.3,1.35,0),arm=(0,.9,.35),hand=(.4,1.1,.95))); G='#3f8a48'; P2='#e0387a'; t.add('body',U(.1,P([(0,.1,0),(-.1,.6,0),(.05,1.1,0),(.1,1.45,0)],[.4,.26,.2,.2]),*[E((np.cos(a)*.6,.12,np.sin(a)*.6),(.36,.07,.18),rot(y=-np.degrees(a),z=14)) for a in np.arange(6)*1.047]),G,fur=.6,res=.04)
    t.add('head',INT(E((.25,1.75,0),(.55,.5,.62)),HALF((-.3,1,0),1.5)),P2,fur=.6,res=.034); t.add('jaw',INT(E((.28,1.55,0),(.55,.42,.6)),HALF((.3,-1,0),-1.44)),G,fur=.6,res=.034); t.add('head',U(.01,*[C((.25+np.cos(a)*.5,1.62+np.cos(a)*.13,np.sin(a)*.56),(.28+np.cos(a)*.52,1.44+np.cos(a)*.13,np.sin(a)*.58),.045,.01) for a in np.linspace(-1.5,1.5,9)]),'#fff2d8',fur=0,mat='gloss',res=.02)
    t.eye('head',(.56,2.02,.22),.1,white='#fff'); t.add('head',U(.02,*[U(.02,C((.1,2.1,z),(-.05,2.4,z*1.6),.025),E((-.06,2.44,z*1.65),.07)) for z in(-.3,-.1,.1,.3)]),'#ffd84a',fur=0,mat='gloss',res=.022); t.add('armL handL',U(.04,P([(0,.85,.2),(.1,1.05,.6),(.4,1.1,.95)],[.09,.075,.07]),E((.56,1.15,1.05),(.26,.07,.2),rot(y=30))),G,fur=.6,res=.03,mirror=True,paint=[(E((.62,1.2,1.08),(.18,.08,.13)),P2,.03)]); return t
def cinder():
    t=Toy('cinder',RB(head=(.3,1.45,0),jaw=(.6,1.25,0),arm=(.1,1.15,.5),hand=(.35,.75,.75))); S='#8a3a24'; W='#fbf6ec'; t.add('body',U(.12,E((0,.72,0),(.6,.5,.6)),E((.02,1.12,0),(.46,.34,.5))),W,fur=.25,mat='cloth',seam='z',res=.04,paint=[(E((.5,.75,z),(.12,.04,.04)),'#222',.006) for z in(-.15,.15)]); t.add('head',U(.08,E((.25,1.62,0),(.4,.34,.4)),E((.6,1.5,0),(.24,.18,.22))),S,seam='z',res=.032,paint=[(E((.78,1.52,0),(.08,.12,.15)),'#e8a08a',.02)]); t.add('head',U(.005,E((.835,1.53,.06),(.02,.045,.03)),E((.835,1.53,-.06),(.02,.045,.03))),'#2a100a',fur=0,mat='leather',res=.012); t.eye('head',(.52,1.78,.2),.08,white='#ffe08a')
    t.add('jaw',P([(.62,1.36,.2),(.78,1.42,.26),(.8,1.6,.28)],[.055,.045,.012]),'#fff4dc',fur=0,mat='gloss',res=.018,mirror=True); t.add('head',U(.05,CYL((.12,1.98,0),.16,.27,.27),E((.1,2.2,0),(.34,.2,.36)),E((.25,2.22,.2),.17),E((.1,2.24,-.25),.17)),W,fur=.3,mat='cloth',res=.034); t.add('armL handL',U(.05,C((.08,1.2,.45),(.38,.76,.74),.16,.13),E((.46,.66,.78),.16)),S,res=.034,mirror=True); t.add('handL',U(.02,C((.46,.66,.78),(.95,.8,.85),.04),E((1.15,.85,.88),(.24,.05,.2))),'#c08a5a',fur=0,mat='metal',res=.022); t.add('legL',U(.03,C((0,.4,.28),(0,.14,.3),.16),B((.08,.08,.3),(.22,.08,.15),.04)),'#3a2a20',fur=.3,res=.034,mirror=True); t.add('tail1',P([(-.55,.7,0),(-.75,.85,0),(-.7,1.05,0)],[.06,.04,.05]),S,res=.026); return t
ALL=[rolo,pico,tembo,kit,wade,grinley,dot,baxter,keeper,turtle,snapcase,pinch,flutter,sockhop,iron,squirt,tinbot,dart,newt,thornball,moth,ember,butler,bigtip,wringer,kapow,simmer,conductor,sundew,cinder]
if __name__=='__main__':
    p=OUT+'/index.json'; idx=json.load(open(p)) if os.path.exists(p) else {}; only=sys.argv[1:]
    for f in ALL:
        if only and f.__name__ not in only: continue
        T=time.time(); toy=f(); idx[toy.name]=toy.save(OUT); print(toy.name,idx[toy.name]['v'],'v',idx[toy.name]['t'],'t %.1fs'%(time.time()-T),idx[toy.name]['box'],flush=True)
    json.dump(idx,open(p,'w'))
