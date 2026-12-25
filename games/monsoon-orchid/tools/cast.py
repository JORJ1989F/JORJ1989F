import sys; sys.path.insert(0,'tools'); from plushlib import *
OUT='public/assets/plush'; os.makedirs(OUT,exist_ok=True)
BIP=lambda hd=1.08,sh=.22,tail=(-.22,.62): {'hips':(None,(0,.55,0)),'spine':('hips',(0,.72,0)),'chest':('spine',(0,.92,0)),'head':('chest',(0,hd,0)),'earL':('head',(-.02,hd+.38,.24)),
 'armL':('chest',(.02,.96,sh)),'foreL':('armL',(.06,.79,sh+.13)),'legL':('hips',(0,.5,.14)),'footL':('legL',(.02,.2,.16)),
 'tail1':('hips',(tail[0],tail[1],0)),'tail2':('tail1',(tail[0]-.17,tail[1]+.02,0)),'tail3':('tail2',(tail[0]-.35,tail[1]+.08,0)),'tail4':('tail3',(tail[0]-.52,tail[1]+.18,0)),'cloth1':('chest',(-.16,1.02,.08)),'cloth2':('cloth1',(-.34,.96,.12)),'prop':('foreL',(.12,.60,sh+.2))}
def limbs(t,arm,leg,hand=None,foot=None,ra=.092,rl=.115,sh=.22,res=.02,pad=None,fl=.17):
    t.add('armL foreL',U(.05,C((.0,.95,sh-.03),(.06,.79,sh+.13),ra,ra*.98),C((.06,.79,sh+.13),(.11,.64,sh+.18),ra*.98,ra*1.12)),arm,paint=[(E((.13,.60,sh+.19),.13),hand)] if hand else [],mirror=True,res=res)
    t.add('legL footL',U(.05,C((0,.52,.13),(.02,.2,.155),rl,rl*.95),E((.08,.09,.165),(fl,.09,.115))),leg,paint=[(E((.1,.03,.165),(fl,.12,.13)),foot)] if foot else [],mirror=True,res=res)
    if pad: t.add('footL',E((.255,.10,.165),(.02,.045,.05)),pad,fur=.2,res=.012,mirror=True)
def tailtube(t,pts,rs,col,rings=None,res=.022,fur=1.3): t.add('tail1 tail2 tail3 tail4',P(pts,rs),col,paint=rings or [],res=res,fur=fur,seam='z')
def ring_paint(pts,cols,w=.055):
    out=[]; pts=[V(*p) for p in pts]; L=[np.linalg.norm(pts[i+1]-pts[i]) for i in range(len(pts)-1)]; tot=sum(L); s=0; n=cols[1]
    for k in range(n):
        d=tot*(k+.7)/n; i=0
        while i<len(L)-1 and d>L[i]: d-=L[i]; i+=1
        c=pts[i]+(pts[i+1]-pts[i])*d/L[i]; nn=(pts[i+1]-pts[i])/L[i]; f=INT(SLAB(nn,c@nn,w*.5),E(c,.34)); out.append((f,cols[0],.012))
    return out
def smile(t,x,y,w=.07,d=.035,r=.007,col='#1c1210'): t.thread('head',[(x-abs(u)*.05-.0,y-d*(1-u*u),u*w) for u in np.linspace(-1,1,9)],r,col)
def scarf(t,col,y=1.045,R=.2,r=.062,tail=True,x=0):
    t.add('chest',TOR((x,y,0),R,r,rot(z=8),(1,1,1.08)),col,fur=.35,mat='cloth',res=.018,bump=1)
    if tail: t.add('cloth1 cloth2',U(.04,B((x-.24,y-.03,.09),(.12,.018,.055),.015,rot(z=14)),B((x-.42,y-.09,.11),(.12,.016,.062),.015,rot(z=20))),col,fur=.35,mat='cloth',res=.014)
def ilse():
    t=Toy('ilse',BIP()); R='#b4481c'; D='#2c1712'; W='#f1e2cb'
    t.add('head',U(.07,E((.02,1.31,0),(.335,.30,.375)),E((.30,1.20,0),(.16,.115,.15))),R,seam='z',res=.0175,paint=[(E((.36,1.19,0),(.20,.125,.17)),W),(E((.17,1.20,.33),(.15,.10,.13)),W),(E((.17,1.20,-.33),(.15,.10,.13)),W),(E((.27,1.455,.155),(.09,.045,.07)),W),(E((.27,1.455,-.155),(.09,.045,.07)),W),(E((.27,1.20,.215),(.10,.10,.035),rot(y=-20,x=-18)),'#8a3212'),(E((.27,1.20,-.215),(.10,.10,.035),rot(y=20,x=18)),'#8a3212')])
    t.add('earL',SUB(.02,E((-.03,1.56,.245),(.075,.15,.125),rot(x=22)),E((.055,1.56,.25),(.06,.10,.08),rot(x=22))),R,paint=[(E((.07,1.56,.25),(.085,.115,.093),rot(x=22)),W)],res=.015,mirror=True,fur=1.2)
    t.eye('head',(.318,1.335,.155),.056); t.add('head',E((.452,1.243,0),(.035,.032,.05)),'#120d0c',fur=0,mat='leather',res=.009); smile(t,.442,1.182)
    t.add('hips spine chest',U(.08,E((0,.68,0),(.25,.235,.265)),E((0,.89,0),(.205,.19,.225))),R,paint=[(E((.27,.72,0),(.20,.33,.20)),D,.02)],res=.02,seam='z')
    limbs(t,D,D,res=.0185,pad='#b98f78')
    tp=[(-.18,.60,0),(-.36,.60,0),(-.55,.66,0),(-.72,.78,0),(-.82,.95,0)]; tailtube(t,tp,[.085,.125,.155,.16,.10],R,ring_paint(tp,('#e9b98a',5)))
    scarf(t,'#5d8a45')
    t.add('hips',B((-.03,.60,.325),(.125,.10,.045),.03,rot(x=-8)),'#6b3f22',fur=0,mat='leather',res=.012); t.add('hips',B((-.02,.655,.355),(.13,.055,.03),.02,rot(x=-10)),'#7d4c2a',fur=0,mat='leather',res=.011); t.add('hips',E((-.01,.61,.392),(.02,.02,.01)),'#d8b25a',fur=0,mat='metal',res=.005)
    body=U(.08,E((0,.68,0),(.25,.235,.265)),E((0,.89,0),(.205,.19,.225))); t.add('spine chest',LAYER(body,.014,SLAB((0,.72,-.70),.545,.022)),'#6b3f22',fur=0,mat='leather',res=.011)
    return t
def vash():
    t=Toy('vash',BIP(hd=1.24,sh=.17,tail=(-.16,.58))); G='#aeb0b6'; W='#f3f1ec'
    t.add('head',U(.06,E((.0,1.42,0),(.23,.205,.235)),E((.22,1.36,0),(.17,.085,.105))),G,seam='z',res=.0165,paint=[(E((.27,1.325,0),(.23,.08,.15)),W),(E((.12,1.30,0),(.2,.09,.25)),W)])
    t.add('chest',C((0,1.02,0),(0,1.30,0),.125,.12),G,paint=[(E((.14,1.15,0),(.1,.3,.12)),W)])
    t.add('earL',E((-.03,1.62,.15),(.045,.07,.07)),G,paint=[(E((.03,1.62,.155),(.04,.05,.05)),'#d9a7a0')],res=.013,mirror=True); t.eye('head',(.195,1.455,.115),.036); t.add('head',E((.385,1.385,0),(.026,.022,.032)),'#c77f7f',fur=0,mat='leather',res=.007)
    for s in (1,-1):
        for k in (-1,0,1): t.thread('head',[(.33,1.35,s*.05),(.33-.02,1.35+k*.03,s*.17),(.30,1.345+k*.055,s*.25)],.0035,'#e9e9e9')
    t.add('hips spine chest',U(.08,E((0,.66,0),(.19,.22,.20)),E((0,.90,0),(.17,.19,.185))),G,paint=[(E((.2,.75,0),(.13,.4,.13)),W)],res=.02)
    body=U(.08,E((0,.66,0),(.19,.22,.20)),E((0,.90,0),(.17,.19,.185))); cut=SUB(.01,HALF((0,-1,0),-.60),E((.26,.72,0),(.12,.42,.06))); cut.box=body.box
    t.add('hips spine chest',LAYER(body,.028,cut),'#5a1f4a',fur=.15,mat='velvet',res=.014); 
    for y in (.68,.76,.84,.92): t.add('chest' if y>.8 else 'spine',E((.222 if y<.8 else .205,y,.055),(.012,.02,.02)),'#d8b25a',fur=0,mat='metal',res=.006)
    t.add('chest',U(.02,E((.185,1.05,.06),(.03,.045,.065)),E((.185,1.05,-.06),(.03,.045,.065)),E((.2,1.05,0),.028)),'#d64a2a',fur=.1,mat='velvet',res=.01)
    t.add('head',U(.01,CYL((-.04,1.60,0),.014,.235,.235,.01,rot(z=6)),CYL((-.055,1.75,0),.155,.135,.155,.02,rot(z=6))),'#191518',fur=.2,mat='velvet',res=.014); t.add('head',CYL((-.045,1.645,0),.03,.144,.146,.008,rot(z=6)),'#b5502d',fur=.1,mat='velvet',res=.012)
    t.add('head',TOR((.225,1.455,.118),.056,.008,rot(z=-72,x=0)@rot(y=0)),'#d8b25a',fur=0,mat='metal',res=.006); t.add('head',E((.225,1.455,.118),(.006,.05,.05)),'#dfeef2',fur=0,mat='glass',res=.006); t.thread('head',[(.22,1.40,.13),(.18,1.25,.15),(.17,1.08,.12)],.004,'#d8b25a')
    limbs(t,'#5a1f4a',G,hand=W,ra=.066,rl=.082,sh=.17,res=.017,fl=.15); smile(t,.36,1.325,.05,.012,.005)
    tp=[(-.14,.56,0),(-.32,.54,0),(-.50,.58,0),(-.66,.70,0),(-.74,.86,0)]; tailtube(t,tp,[.055,.075,.08,.08,.05],G,[(E((-.72,.84,0),.14),'#1c1a1f',.02)]); return t
def teo():
    t=Toy('teo',BIP(hd=1.06,sh=.27,tail=(-.3,.56))); B0='#a5733f'; L='#c99a63'
    t.add('head',U(.10,E((-.03,1.27,0),(.27,.25,.27)),B((.24,1.19,0),(.17,.135,.145),.10)),B0,seam='z',res=.02,paint=[(E((.40,1.14,0),(.13,.13,.17)),L,.03)])
    t.add('earL',E((-.10,1.50,.19),(.045,.075,.055),rot(x=20)),B0,paint=[(E((-.05,1.50,.195),(.04,.05,.035),rot(x=20)),'#7b4a30')],res=.013,mirror=True); t.eye('head',(.205,1.345,.158),.04)
    for s in (1,-1): t.add('head',E((.415,1.27,s*.05),(.012,.018,.022)),'#2a1712',fur=0,mat='cloth',res=.007); t.add('head',TOR((.245,1.345,s*.16),.088,.011,rot(z=-80)@rot(x=0)),'#2b2b2e',fur=0,mat='gloss',res=.008); t.add('head',E((.245,1.345,s*.16),(.005,.08,.08)),'#dfeef2',fur=0,mat='glass',res=.007); t.thread('head',[(.24,1.36,s*.245),(.08,1.40,s*.272),(-.06,1.42,s*.25)],.008,'#2b2b2e')
    t.add('head',C((.262,1.36,.072),(.262,1.36,-.072),.012),'#2b2b2e',fur=0,mat='gloss',res=.007); t.add('head',B((.27,1.362,0),(.016,.022,.034),.008),'#f1ead6',fur=0,mat='cloth',res=.007)
    t.thread('head',[(.41,1.17,0),(.42,1.12,0)],.007); t.thread('head',[(.40,1.10,-.07),(.418,1.125,0),(.40,1.10,.07)],.007)
    body=U(.08,E((0,.66,0),(.335,.30,.335)),E((0,.90,0),(.26,.20,.27))); t.add('hips spine chest',body,B0,res=.022)
    top=LAYER(body,.018,HALF((0,-1,0),-.62)); st=[(SLAB((0,1,0),.66+.105*k,.026),'#e9ddc0') for k in range(5)]; t.add('hips spine chest',top,'#4d7a8c',paint=st,fur=.25,mat='cloth',res=.016)
    limbs(t,B0,B0,ra=.10,rl=.125,sh=.27,res=.02,pad='#7b4a30'); t.add('tail1',E((-.33,.58,0),.05),B0,res=.016); return t
def tortoise():
    t=Toy('tortoise',BIP(hd=1.06,sh=.23,tail=(-.3,.42))); G='#7d9a5a'
    t.add('head',U(.07,E((.05,1.30,0),(.26,.225,.225)),E((.22,1.25,0),(.12,.13,.16))),G,seam='z',res=.019,paint=[(E((.26,1.18,0),(.16,.08,.2)),'#d9dca6',.02)]); t.eye('head',(.215,1.36,.13),.04); smile(t,.335,1.225,.09,.03); t.add('chest',C((0,.98,0),(.03,1.2,0),.10),G)
    t.add('hips spine chest',E((.03,.75,0),(.24,.30,.25)),'#d9c98c',res=.022,mat='cloth',fur=.3)
    sh=INT(E((-.10,.80,0),(.36,.40,.36)),HALF((1,0,0),.02)); q=[]
    for i,(y,z) in enumerate([(.80,0),(1.04,.12),(1.04,-.14),(.56,.13),(.56,-.12),(.80,.25),(.80,-.25)]): q.append((E((-.42,y,z),(.17,.115,.105)),['#8d6b3a','#6d7c3b','#9c5b3a','#5f7f6a','#a1813f','#6d7c3b','#9c5b3a'][i],.008))
    t.add('spine',sh,'#5a4326',paint=q,res=.018,mat='cloth',fur=.25); t.add('spine',TOR((-.03,.80,0),.335,.045,rot(z=90),(1,1,1.0)),'#c9b27a',res=.016,mat='cloth',fur=.25)
    limbs(t,G,G,ra=.085,rl=.115,sh=.23); t.add('chest',U(.03,TOR((.02,1.02,0),.17,.05,rot(z=10)),E((.18,.93,0),(.05,.10,.13))),'#b8553a',mat='cloth',fur=.3,res=.015); t.add('head',TOR((.03,1.47,0),.13,.045,rot(z=-10)),'#b8553a',mat='cloth',fur=.3,res=.015); t.add('head',E((.02,1.50,0),(.16,.09,.16)),'#b8553a',mat='cloth',fur=.3,res=.015); return t
def otter():
    t=Toy('otter',BIP(hd=1.08,sh=.2,tail=(-.18,.55))); B0='#5b3b26'; W='#d9c3a0'
    t.add('head',U(.07,E((.0,1.30,0),(.27,.225,.265)),E((.19,1.24,0),(.13,.115,.165))),B0,seam='z',res=.018,paint=[(E((.27,1.18,0),(.2,.14,.22)),W,.03)]); t.add('earL',E((-.05,1.44,.235),(.04,.06,.05)),B0,mirror=True,res=.013); t.eye('head',(.225,1.355,.115),.038); t.add('head',E((.325,1.275,0),(.03,.035,.055)),'#1b1210',fur=0,mat='leather',res=.009); smile(t,.318,1.21,.08,.03)
    for s in (1,-1):
        for k in (-1,0,1): t.thread('head',[(.27,1.225,s*.11),(.27,1.225+k*.02,s*.22),(.24,1.215+k*.045,s*.31)],.0035,'#efe6d2')
    body=U(.08,E((0,.66,0),(.23,.23,.235)),E((0,.89,0),(.2,.19,.215))); t.add('hips spine chest',body,B0,paint=[(E((.23,.78,0),(.15,.36,.15)),W,.03)]); t.add('hips spine chest',LAYER(body,.03,SUB(.01,HALF((0,-1,0),-.56),E((.26,.8,0),(.14,.42,.075)))),'#c8a63c',fur=.1,mat='cloth',res=.015)
    limbs(t,B0,B0,ra=.08,rl=.1,sh=.2); tp=[(-.15,.53,0),(-.35,.42,0),(-.55,.34,0),(-.75,.32,0),(-.92,.35,0)]; tailtube(t,tp,[.10,.10,.09,.075,.045],B0); t.add('head',U(.03,CYL((-.04,1.47,0),.015,.30,.28,.012,rot(z=5)),E((-.05,1.50,0),(.2,.13,.2))),'#c8a63c',mat='cloth',fur=.1,res=.015); return t
def monkey():
    t=Toy('monkey',BIP(hd=1.08,sh=.2,tail=(-.2,.60))); B0='#4a2d1e'; W='#e3b98c'
    t.add('head',U(.05,E((.0,1.31,0),(.265,.265,.275)),E((.2,1.21,0),(.12,.10,.15))),B0,seam='z',res=.018,paint=[(U(.05,E((.24,1.36,.095),(.13,.13,.11)),E((.24,1.36,-.095),(.13,.13,.11)),E((.25,1.21,0),(.17,.12,.18))),W,.02)]); t.add('earL',SUB(.015,E((.0,1.33,.33),(.05,.12,.10)),E((.05,1.33,.34),(.04,.08,.06))),B0,paint=[(E((.06,1.33,.34),(.05,.09,.075)),W)],mirror=True,res=.014); t.eye('head',(.25,1.37,.095),.042); smile(t,.32,1.20,.09,.04); 
    for s in (1,-1): t.add('head',E((.325,1.255,s*.025),(.008,.012,.012)),'#2a1712',fur=0,mat='cloth',res=.005)
    t.add('hips spine chest',U(.08,E((0,.66,0),(.215,.22,.23)),E((0,.89,0),(.185,.18,.2))),B0,paint=[(E((.22,.72,0),(.12,.28,.13)),W,.03)]); limbs(t,B0,B0,hand=W,foot=W,ra=.072,rl=.09,sh=.2)
    tp=[(-.16,.58,0),(-.34,.52,0),(-.52,.62,0),(-.60,.86,0),(-.46,1.02,0)]; tailtube(t,tp,[.05,.05,.05,.048,.045],B0)
    for k in range(4): t.add('chest',TOR((0,.80+.012*k,.0),.27+.012*k,.021,rot(x=38+2*k),(1,1,1.05)),'#c7a873',fur=.1,mat='cloth',res=.012)
    return t
def mole():
    t=Toy('mole',BIP(hd=1.0,sh=.22,tail=(-.24,.5))); K='#33303a'; N='#e09a94'
    t.add('head',U(.08,E((-.02,1.20,0),(.28,.25,.28)),C((.18,1.16,0),(.40,1.17,0),.12,.055)),K,seam='z',res=.018,fur=.8,mat='velvet'); t.add('head',U(.015,E((.455,1.175,0),.04),*[E((.47,1.175+.045*np.sin(a),.045*np.cos(a)),.02) for a in np.linspace(0,6.283,8)[:-1]]),N,fur=.1,mat='cloth',res=.009); t.eye('head',(.205,1.285,.115),.022); smile(t,.33,1.09,.05,.02)
    t.add('hips spine chest',U(.08,E((0,.62,0),(.26,.25,.27)),E((0,.84,0),(.22,.19,.235))),K,fur=.8,mat='velvet'); limbs(t,K,K,hand=N,foot=N,ra=.085,rl=.1,sh=.22); t.add('foreL',U(.02,*[C((.13,.60,.42+z),(.20,.55,.43+z*1.4),.026,.014) for z in (-.05,0,.05)]),N,fur=.1,mat='cloth',res=.011,mirror=True)
    t.add('head',U(.02,INT(E((-.04,1.35,0),(.255,.21,.255)),HALF((-.05,-1,0),-1.36)),CYL((-.02,1.375,0),.014,.29,.28,.01)),'#c9973a',fur=0,mat='metal',res=.015); t.add('head',CYL((.20,1.47,0),.03,.055,.055,.01,rot(z=-70)),'#8b8b8b',fur=0,mat='metal',res=.01); t.add('head',E((.232,1.482,0),(.02,.045,.045)),'#fff2c8',fur=0,mat='glass',res=.009); return t
def goat():
    t=Toy('goat',BIP(hd=1.1,sh=.22,tail=(-.24,.66))); W='#ece5d6'
    t.add('head',U(.07,E((.0,1.32,0),(.235,.225,.22)),C((.12,1.27,0),(.33,1.20,0),.14,.105)),W,seam='z',res=.018,fur=1.6); t.eye('head',(.19,1.385,.125),.036); t.add('head',E((.43,1.215,0),(.02,.03,.05)),'#c98f86',fur=.1,mat='cloth',res=.009); smile(t,.405,1.155,.05,.02)
    t.add('earL',E((-.04,1.36,.29),(.04,.05,.12),rot(x=-18)),W,paint=[(E((0,1.35,.30),(.03,.035,.09),rot(x=-18)),'#d9a7a0')],mirror=True,res=.013); t.add('head',P([(-.02,1.50,.10),(-.10,1.66,.14),(-.24,1.72,.18),(-.36,1.65,.21)],[.055,.05,.038,.018]),'#8a7a62',fur=.15,mat='cloth',mirror=True,res=.014); t.add('head',C((.30,1.10,0),(.27,.95,0),.05,.012),'#f6f1e6',fur=2,res=.014)
    t.add('hips spine chest',U(.08,E((0,.67,0),(.26,.245,.27)),E((0,.89,0),(.22,.19,.235))),W,fur=1.8); limbs(t,W,W,hand='#5a4a3e',foot='#5a4a3e',ra=.085,rl=.1,sh=.22); scarf(t,'#4a6f9a',y=1.03,R=.2); t.add('tail1',E((-.29,.70,0),(.09,.06,.05),rot(z=-30)),W,fur=1.6,res=.016); return t
def raccoon():
    t=Toy('raccoon',BIP(hd=1.08,sh=.24,tail=(-.2,.56))); G='#77736f'; K='#211d1f'; W='#e8e2d6'
    t.add('head',U(.06,E((.0,1.29,0),(.29,.25,.32)),E((.24,1.2,0),(.15,.10,.125))),G,seam='z',res=.019,paint=[(E((.2,1.27,0),(.24,.125,.36)),W,.02),(E((.24,1.30,.165),(.14,.07,.125),rot(x=22)),K),(E((.24,1.30,-.165),(.14,.07,.125),rot(x=-22)),K),(E((.3,1.4,0),(.12,.13,.03)),K)]); t.add('earL',E((-.03,1.51,.215),(.05,.10,.085),rot(x=20)),G,paint=[(E((.02,1.51,.22),(.045,.065,.05),rot(x=20)),W)],mirror=True,res=.014); t.eye('head',(.272,1.325,.13),.034); t.add('head',E((.385,1.235,0),(.03,.028,.042)),K,fur=0,mat='leather',res=.008); smile(t,.37,1.165,.06,-.015)
    body=U(.08,E((0,.67,0),(.27,.245,.28)),E((0,.89,0),(.225,.19,.25))); t.add('hips spine chest',body,G); t.add('hips spine chest',LAYER(body,.024,HALF((0,-1,0),-.56)),'#7a2f22',paint=[(SLAB((1,0,0),.2,.012),'#d8b25a')],fur=.15,mat='cloth',res=.017); limbs(t,'#7a2f22',G,hand=K,foot=K,ra=.088,rl=.108,sh=.24)
    tp=[(-.17,.55,0),(-.36,.52,0),(-.55,.56,0),(-.72,.68,0),(-.82,.84,0)]; tailtube(t,tp,[.09,.12,.13,.125,.07],G,ring_paint(tp,(K,4),.075)); t.add('head',U(.02,CYL((-.02,1.51,0),.014,.25,.25,.012,rot(z=-6)),E((-.02,1.54,0),(.175,.15,.175))),'#2b2622',fur=.2,mat='velvet',res=.015); return t
def pell():
    t=Toy('pell',{'body':(None,(0,.2,0)),'head':('body',(.09,.29,0)),'wingL':('body',(.01,.25,.07)),'tipL':('wingL',(-.05,.27,.24)),'tail1':('body',(-.13,.19,0))}); K='#1e7d7a'
    t.add('body',E((0,.2,0),(.145,.115,.11)),K,paint=[(E((.07,.14,0),(.13,.10,.12)),'#e8a23a',.02),(E((.10,.23,0),(.06,.03,.12)),'#c2372a')],res=.011,seam='z'); t.add('head',E((.11,.315,0),(.085,.08,.08)),K,paint=[(E((.16,.36,0),(.08,.04,.06)),'#5b2f86')],res=.009); t.add('head',P([(.18,.315,0),(.25,.305,0),(.31,.275,0)],[.018,.012,.005]),'#1b1512',fur=0,mat='leather',res=.005); t.eye('head',(.165,.335,.048),.018)
    t.add('wingL tipL',U(.02,E((-.03,.26,.17),(.075,.014,.12)),E((-.07,.27,.30),(.06,.012,.10))),'#2a5fa0',paint=[(E((-.1,.27,.36),(.08,.05,.07)),'#1b2c52')],mirror=True,res=.008,fur=.5); t.add('tail1',E((-.24,.18,0),(.13,.012,.045)),'#1b2c52',res=.008,fur=.4); return t
PEOPLE=[ilse,vash,teo,tortoise,otter,monkey,mole,goat,raccoon,pell]
if __name__=='__main__':
    import time; from concurrent.futures import ProcessPoolExecutor
    idx=json.load(open(OUT+'/index.json')) if os.path.exists(OUT+'/index.json') else {}
    want=sys.argv[1:]; todo=[f for f in PEOPLE if not want or f.__name__ in want]
    for f in todo:
        T=time.time(); toy=f(); idx[toy.name]=toy.save(OUT); print(toy.name,idx[toy.name]['v'],'verts',idx[toy.name]['t'],'tris %.1fs'%(time.time()-T),idx[toy.name]['box'])
    json.dump(idx,open(OUT+'/index.json','w'))
