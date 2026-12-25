import sys; sys.path.insert(0,'tools'); from plushlib import *
OUT='public/assets/plush'
def legs(t,xs,y,z,col,r=.05,foot=None,out=.12,res=.014):
    for i,x in enumerate(xs): t.add(f'leg{i+1}L',P([(x,y,z),(x+.03,y*.62,z+out),(x+.05,.05,z+out*1.25)],[r,r*.9,r*1.05]),col,mirror=True,res=res,paint=[(E((x+.05,.03,z+out*1.25),r*1.7),foot)] if foot else [])
def beetle(name,body,rib,head,scale=1,horn=False):
    t=Toy(name,{'body':(None,(0,.32,0)),'head':('body',(.42,.30,0)),'leg1L':('body',(.25,.22,.24)),'leg2L':('body',(0,.22,.27)),'leg3L':('body',(-.25,.22,.24))},scale)
    dome=INT(E((0,.27,0),(.54,.40,.38)),HALF((0,-1,0),-.18)); ribs=[(SLAB((0,0,1),0,.011),rib)]+[(INT(SLAB((.72,0,s*.7),k*.16,.008),HALF((0,0,-s),0)),rib) for s in (1,-1) for k in (-2,-1,0,1,2)]
    t.add('body',dome,body,paint=ribs,res=.016,seam='z'); t.add('body',E((0,.21,0),(.47,.10,.33)),'#4b3222',res=.018); t.add('head',E((.50,.29,0),(.17,.16,.19)),head,res=.014,seam='z'); t.eye('head',(.61,.36,.10),.038)
    t.thread('head',[(.63,.22,-.05),(.655,.205,0),(.63,.22,.05)],.006)
    if horn:
        t.add('head',P([(.58,.40,0),(.74,.52,0),(.80,.72,0),(.74,.90,0)],[.075,.06,.05,.035]),'#3b2418',fur=.3,mat='velvet',res=.013); t.add('head',P([(.76,.80,0),(.86,.92,.09)],[.04,.025]),'#3b2418',fur=.3,mat='velvet',mirror=True,res=.012); t.add('head',U(.03,E((.56,.17,0),(.09,.10,.13)),E((.60,.09,0),(.05,.09,.07))),'#6d8c3c',fur=2.6,res=.014); t.add('body',B((-.12,.60,.17),(.10,.012,.08),.01,rot(x=24,z=10)),'#a8553a',mat='cloth',fur=.2,res=.01)
    else: t.thread('head',[(.56,.43,.06),(.66,.55,.10),(.76,.57,.14)],.012,'#4b3222',True); t.add('head',E((.77,.575,.145),.03),'#e9b04a',mirror=True,res=.01)
    legs(t,(.26,0,-.26),.20,.24,'#4b3222',.052); return t
def leafback(): return beetle('leafback','#6f9b3c','#4a7029','#5a3c28')
def hornfather(): return beetle('hornfather','#5a2f1c','#3a1d12','#6b3a22',2.95,True)
def mantis():
    t=Toy('mantis',{'body':(None,(0,.42,0)),'head':('body',(.12,.86,0)),'armL':('body',(.10,.70,.12)),'foreL':('armL',(.34,.62,.16)),'leg1L':('body',(.02,.36,.1)),'leg2L':('body',(-.22,.34,.1))}); G='#8dbb4a'
    t.add('body',U(.06,C((-.42,.42,0),(-.05,.44,0),.10,.12),C((0,.44,0),(.10,.76,0),.11,.075)),G,paint=[(E((-.35,.50,0),(.32,.08,.06)),'#5f8f38',.03)],res=.016,seam='z'); t.add('head',U(.05,E((.14,.94,0),(.12,.10,.17)),E((.20,.87,0),(.08,.08,.07))),G,res=.013,seam='z'); t.eye('head',(.20,.98,.135),.05); t.thread('head',[(.16,1.03,.05),(.24,1.13,.08),(.30,1.14,.11)],.009,'#5f8f38',True); t.thread('head',[(.255,.875,-.03),(.27,.862,0),(.255,.875,.03)],.005)
    t.add('armL',C((.10,.70,.12),(.34,.60,.16),.045,.05),G,mirror=True,res=.013); t.add('foreL',P([(.34,.60,.16),(.44,.76,.16),(.42,.60,.15)],[.05,.045,.03]),'#a9cf62',mirror=True,res=.013); legs(t,(.02,-.22),.38,.08,G,.034,'#5f8f38',.17); return t
def puffcap():
    t=Toy('puffcap',{'body':(None,(0,.15,0)),'cap':('body',(0,.62,0))}); W='#e6d9bf'
    t.add('body',U(.05,C((0,.12,0),(0,.36,0),.20,.17),E((0,.09,0),(.30,.09,.30))),W,res=.018); sp=[(E((.46*np.cos(a)*np.cos(b),.62+.36*np.sin(b),.46*np.cos(b)*np.sin(a)),.075),'#a9713f') for a,b in ((.6,.5),(1.7,.3),(2.8,.6),(-.6,.55),(-1.6,.25),(-2.7,.4),(1.1,1.0),(-1.2,1.0))]
    t.add('cap',SUB(.03,E((0,.64,0),(.46,.36,.46)),E((0,1.03,0),.13)),'#c98f5a',paint=sp,res=.018,seam='z'); t.add('cap',TOR((0,.95,0),.12,.035),'#7b4a2a',mat='cloth',fur=.3,res=.012); t.eye('cap',(.40,.64,.17),.04); t.add('cap',E((.455,.55,0),(.02,.03,.04)),'#4a2417',fur=0,mat='cloth',res=.008); return t
def newtbody(name,scale=1):
    t=Toy(name,{'body':(None,(0,.22,0)),'head':('body',(.42,.27,0)),'tail1':('body',(-.40,.2,0)),'tail2':('tail1',(-.62,.18,0)),'tail3':('tail2',(-.84,.18,0)),'leg1L':('body',(.24,.18,.17)),'leg2L':('body',(-.26,.18,.17))},scale); K='#26222b'; O='#e07a2c'
    sp=[(E((x,y,z),.045),O) for x,y,z in ((.25,.36,.14),(.05,.38,.12),(-.18,.37,.13),(.14,.39,-.12),(-.08,.38,-.13),(-.3,.34,-.1))]+[(E((0,.06,0),(.5,.11,.2)),O,.03)]
    t.add('body',C((-.38,.21,0),(.34,.23,0),.13,.17),K,paint=sp,mat='velvet',fur=.45,res=.017,seam='z'); t.add('head',U(.05,E((.50,.29,0),(.18,.13,.19)),E((.62,.26,0),(.11,.085,.14))),K,paint=[(E((.6,.17,0),(.22,.08,.2)),O,.03)],mat='velvet',fur=.45,res=.015,seam='z'); t.eye('head',(.52,.40,.115),.048); t.thread('head',[(.60,.225,.16),(.715,.235,.08),(.735,.24,0),(.715,.235,-.08),(.60,.225,-.16)],.007,'#0f0b0d')
    t.add('tail1 tail2 tail3',P([(-.36,.20,0),(-.62,.18,0),(-.86,.18,0),(-1.05,.21,0)],[.12,.09,.06,.025]),K,mat='velvet',fur=.45,res=.016); legs(t,(.24,-.26),.17,.13,K,.05,O,.11); return t
def newt(): return newtbody('newt')
def seepmother():
    t=Toy('seepmother',{'neck1':(None,(-.2,-1.5,0)),'neck2':('neck1',(-.35,-.9,0)),'neck3':('neck2',(-.4,-.3,0)),'head':('neck3',(-.1,.30,0)),'jaw':('head',(.0,.22,0))},1); K='#231f28'; O='#e07a2c'
    t.add('neck1 neck2 neck3 head',P([(-.2,-1.9,0),(-.38,-1.0,0),(-.42,-.3,0),(-.15,.34,0)],[.62,.52,.46,.44]),K,mat='velvet',fur=.5,res=.045,paint=[(E((.25,-.8,0),(.5,1.3,.42)),O,.06)]); sp=[(E(c,.11),O) for c in ((-.3,.98,.3),(.1,1.02,-.25),(.5,.86,.35),(-.45,.8,-.4),(.75,.74,-.2))]
    t.add('head',U(.16,E((.05,.62,0),(.72,.42,.66)),E((.65,.50,0),(.52,.27,.52))),K,mat='velvet',fur=.5,res=.04,paint=sp,seam='z'); t.add('jaw',E((.45,.20,0),(.72,.17,.54)),O,mat='velvet',fur=.5,res=.036); t.eye('head',(.30,1.0,.40),.15); t.add('head',E((.20,1.04,.41),(.17,.15,.17)),K,mat='velvet',fur=.5,mirror=True,res=.026)
    for s in (1,-1): t.add('head',E((1.10,.60,s*.14),(.03,.03,.045)),'#0f0b0d',fur=0,mat='cloth',res=.012)
    t.add('head',B((-.25,1.0,-.12),(.2,.02,.16),.015,rot(x=-10,z=14)),'#5f7f6a',mat='cloth',fur=.3,res=.018); return t
def wasp():
    t=Toy('wasp',{'body':(None,(0,.35,0)),'head':('body',(.24,.40,0)),'abd':('body',(-.16,.33,0)),'wingL':('body',(-.02,.47,.08))}); Y='#d9a02f'; K='#2b211c'
    t.add('body',E((.04,.37,0),(.17,.15,.15)),K,fur=1.8,res=.014); t.add('abd',U(.04,E((-.28,.30,0),(.24,.16,.16)),C((-.4,.25,0),(-.52,.18,0),.08,.03)),Y,paint=[(SLAB((.93,.37,0),d,.028),K) for d in (-.08,-.2,-.32)],res=.014,seam='z'); t.add('abd',P([(-.51,.185,0),(-.74,.07,0)],[.012,.004]),'#c9ccd2',fur=0,mat='metal',res=.005); t.add('head',E((.29,.42,0),(.13,.125,.135)),Y,res=.012,seam='z'); t.eye('head',(.36,.46,.085),.045); t.thread('head',[(.36,.52,.04),(.45,.60,.07),(.52,.58,.09)],.009,K,True)
    t.add('wingL',E((-.10,.52,.32),(.13,.012,.26),rot(y=18)),'#dfe6e2',mat='cloth',fur=.15,res=.012,mirror=True); t.add('wingL',E((-.24,.50,.25),(.09,.012,.17),rot(y=30)),'#dfe6e2',mat='cloth',fur=.15,res=.012,mirror=True); return t
def crab():
    t=Toy('crab',{'body':(None,(0,.35,0)),'claw1L':('body',(.36,.30,.26)),'leg1L':('body',(.15,.26,.34)),'leg2L':('body',(-.05,.26,.36)),'leg3L':('body',(-.25,.26,.34))}); O='#c4603a'
    t.add('body',E((0,.36,0),(.44,.20,.42)),O,res=.017); t.add('body',U(.05,E((-.03,.50,0),(.42,.26,.40)),E((.12,.68,.12),(.14,.12,.14)),E((-.18,.68,-.08),(.16,.13,.16))),'#5f8a3a',fur=2.8,res=.018); t.add('body',E((-.05,.80,.05),.035),'#f0e2ee',res=.012); t.eye('body',(.44,.52,.12),.045); t.add('body',C((.36,.40,.11),(.43,.48,.12),.03),O,mirror=True,res=.012); t.thread('body',[(.42,.33,-.05),(.435,.315,0),(.42,.33,.05)],.006)
    t.add('claw1L',U(.03,C((.34,.30,.26),(.52,.26,.36),.06),SUB(.01,E((.62,.30,.38),(.15,.11,.08)),B((.74,.33,.38),(.12,.022,.2),.005,rot(z=14)))),'#d9764a',mirror=True,res=.014); legs(t,(.15,-.05,-.25),.25,.30,O,.04,'#8a3a22',.18); return t
def birdbody(name,K,scale=1,big=False):
    t=Toy(name,{'body':(None,(0,.35,0)),'head':('body',(.36,.48,0)),'wingL':('body',(.04,.44,.14)),'tipL':('wingL',(-.02,.46,.52)),'tail1':('body',(-.38,.33,0))},scale); W='#efe6d2'
    t.add('body',E((0,.34,0),(.42,.21,.21)),K,paint=[(E((.02,.17,0),(.4,.15,.24)),W,.03)],res=.018,seam='z'); t.add('head',U(.05,C((.26,.42,0),(.42,.55,0),.12,.12),E((.46,.57,0),(.14,.13,.13))),K,paint=[(E((.56,.57,.0),(.08,.09,.2)),'#5a8fb0')],res=.015,seam='z'); t.eye('head',(.52,.61,.095),.033)
    t.add('head',P([(.55,.56,0),(.72,.56,0),(.88,.48,0),(.96,.40,0)],[.085,.075,.045,.015]),'#e6b04a',mat='cloth',fur=.2,res=.013); t.add('head',P([(.50,.68,0),(.64,.72,0),(.76,.66,0)],[.055,.06,.03]),'#c8482c',mat='cloth',fur=.2,res=.013); t.thread('head',[(.60,.535,.075),(.76,.53,.055),(.90,.46,.02)],.005,'#5a3214',True)
    q=[(SLAB((1,0,.12),-.28+k*.09,.008),'#0f0d12') for k in range(3)]; t.add('wingL tipL',U(.05,E((-.04,.46,.36),(.24,.022,.28)),E((-.12,.47,.70),(.19,.018,.26),rot(y=14))),K,paint=[(E((-.2,.47,.93),(.2,.1,.13)),W)]+q,mirror=True,res=.015,fur=.6); t.add('tail1',E((-.58,.33,0),(.27,.02,.14)),K,paint=[(E((-.80,.33,0),(.1,.1,.2)),W)],res=.014,fur=.6)
    if big: t.add('body',TOR((.24,.42,0),.15,.055,rot(z=-50)),'#8a2f3a',mat='cloth',fur=.3,res=.016); t.add('body',B((.10,.20,.16),(.10,.10,.012),.01,rot(x=12)),'#c7a55a',mat='cloth',fur=.3,res=.012)
    t.add('body',P([(.02,.18,.08),(.06,.08,.09),(.13,.05,.1)],[.028,.022,.018]),'#5a3a22',mat='cloth',fur=.1,mirror=True,res=.01); return t
def hornbill(): return birdbody('hornbill','#2a2730')
def gale(): return birdbody('gale','#3a3d52',2.6,True)
def scaleback():
    t=Toy('scaleback',{'body':(None,(0,.38,0)),'head':('body',(.40,.33,0)),'tail1':('body',(-.40,.28,0)),'tail2':('tail1',(-.68,.18,0)),'leg1L':('body',(.22,.24,.18)),'leg2L':('body',(-.24,.24,.18))}); S='#a8743c'; bits=[]
    t.add('body',E((0,.36,0),(.44,.27,.27)),'#d9b48a',res=.018)
    for i in range(7):
        x=.34-i*.12
        for j in range(5):
            a=(j-2)*.52+(i%2)*.26-.13; r=np.sqrt(max(.05,1-(x/.5)**2)); bits.append(E((x,.36+.30*r*np.cos(a),.30*r*np.sin(a)),(.13,.05,.10),rot(x=np.degrees(a),z=12)))
    t.add('body',U(.012,*bits),S,paint=[(SLAB((1,0,0),.28-i*.24,.03),'#c08f52',.03) for i in range(4)],fur=.35,mat='cloth',res=.015); t.add('head',U(.05,E((.46,.33,0),(.14,.12,.12)),C((.52,.31,0),(.70,.24,0),.08,.04)),'#d9b48a',res=.013,seam='z'); t.add('head',E((.43,.42,0),(.13,.07,.12)),S,fur=.35,mat='cloth',res=.013); t.eye('head',(.56,.36,.085),.028); t.add('head',E((.735,.235,0),.028),'#2a1712',fur=0,mat='leather',res=.008)
    t.add('tail1 tail2',P([(-.36,.30,0),(-.62,.18,0),(-.90,.12,0)],[.16,.11,.04]),S,paint=[(SLAB((1,.3,0),-.4-i*.12,.02),'#7d5226',.02) for i in range(4)],fur=.35,mat='cloth',res=.016); legs(t,(.22,-.24),.24,.14,'#d9b48a',.06,'#7d5226',.05); return t
def scaleball():
    t=Toy('scaleball',{'body':(None,(0,.42,0))}); bits=[]
    for i in range(10):
        a=i*.6283
        for z in (-.24,-.08,.08,.24): b=a+(.3 if abs(z)<.1 else 0); r=np.sqrt(1-(z/.42)**2)*.36; bits.append(E((r*np.cos(b),.42+r*np.sin(b),z),(.055,.13,.10),rot(z=np.degrees(b)+14)))
    t.add('body',U(.012,E((0,.42,0),.35),*bits),'#a8743c',paint=[(SLAB((0,0,1),0,.05),'#c08f52',.03)],fur=.35,mat='cloth',res=.017); return t
def bat(name,K,I,scale=1,ear=1,blind=False):
    t=Toy(name,{'body':(None,(0,.32,0)),'head':('body',(.16,.46,0)),'wingL':('body',(0,.40,.12)),'tipL':('wingL',(-.02,.44,.46))},scale)
    t.add('body',E((0,.31,0),(.19,.21,.18)),K,fur=1.5,res=.015); t.add('head',U(.04,E((.18,.50,0),(.16,.15,.165)),E((.30,.46,0),(.07,.06,.075))),K,fur=1.2,res=.013,seam='z'); e=.20*ear
    t.add('head',SUB(.015,E((.13,.60+e*.62,.11+.02*ear),(.05,e,.10*(.6+.4*ear)),rot(x=16)),E((.175,.60+e*.62,.115+.02*ear),(.035,e*.78,.068*(.6+.4*ear)),rot(x=16))),K,paint=[(E((.19,.60+e*.62,.115+.02*ear),(.052,e*.8,.072*(.6+.4*ear)),rot(x=16)),I)],mirror=True,res=.012); t.add('head',E((.365,.475,0),(.022,.02,.03)),I,fur=0,mat='leather',res=.007)
    if blind:
        for s in (1,-1): t.thread('head',[(.315,.575,s*.05),(.30,.535,s*.115)],.008); t.thread('head',[(.32,.535,s*.055),(.295,.58,s*.11)],.008)
    else: t.eye('head',(.30,.55,.075),.032)
    t.add('head',C((.345,.42,.03),(.35,.385,.032),.014,.004),'#f3ecdc',fur=0,mat='cloth',mirror=True,res=.006)
    t.add('wingL tipL',U(.03,E((-.05,.42,.33),(.21,.016,.25)),E((-.10,.43,.68),(.17,.014,.24),rot(y=16)),P([(.05,.42,.12),(.13,.46,.45),(-.02,.44,.90)],[.03,.026,.012])),I,paint=[(P([(.05,.43,.12),(.13,.47,.45),(-.02,.45,.92)],[.05,.042,.03]),K)]+[(P([(.12,.46,.45),(-.28,.43,z)],[.009,.006]),K) for z in (.30,.55,.8)],mirror=True,res=.013,fur=.4,mat='velvet'); return t
def ragbat(): return bat('ragbat','#5b4668','#a86f7f')
def listener(): return bat('listener','#d9d2cb','#c99a9a',2.75,1.75,True)
def cricket():
    t=Toy('cricket',{'body':(None,(0,.34,0)),'head':('body',(.32,.40,0)),'leg3L':('body',(-.12,.36,.15)),'shinL':('leg3L',(-.42,.66,.24)),'leg1L':('body',(.18,.26,.12)),'leg2L':('body',(.02,.26,.13))}); S='#c9a878'
    t.add('body',U(.05,E((-.12,.36,0),(.32,.17,.17)),E((.14,.38,0),(.18,.17,.17))),S,paint=[(SLAB((1,.2,0),-.3+.13*k,.018),'#8d6b45') for k in range(3)],res=.015,seam='z'); t.add('head',E((.37,.40,0),(.13,.14,.14)),S,res=.012,seam='z'); t.eye('head',(.44,.45,.09),.038); t.thread('head',[(.42,.52,.05),(.60,.74,.12),(.86,.80,.2),(1.05,.74,.24)],.008,'#8d6b45',True); t.thread('head',[(.485,.36,-.03),(.495,.35,0),(.485,.36,.03)],.005)
    t.add('leg3L',C((-.10,.36,.15),(-.42,.66,.24),.085,.045),S,mirror=True,res=.013); t.add('shinL',P([(-.42,.66,.24),(-.46,.10,.28),(-.36,.04,.29)],[.042,.03,.035]),'#8d6b45',mirror=True,res=.012); legs(t,(.18,.02),.26,.10,S,.032,None,.15); return t
def moth():
    t=Toy('moth',{'body':(None,(0,.35,0)),'head':('body',(.20,.42,0)),'wingL':('body',(0,.44,.09)),'tipL':('wingL',(-.04,.46,.44))}); W='#e9ddc8'
    t.add('body',E((-.06,.34,0),(.29,.14,.14)),W,fur=2.2,paint=[(SLAB((1,.2,0),-.2+.09*k,.02),'#b98a5a',.02) for k in range(2)],res=.015); t.add('head',E((.24,.43,0),(.12,.12,.13)),W,fur=1.6,res=.012); t.eye('head',(.31,.46,.075),.042)
    for k in range(6): u=k/5; t.thread('head',[(.28+u*.16,.53+u*.13,.05+u*.07),(.25+u*.15,.60+u*.12,.09+u*.09)],.008,'#b98a5a',True)
    t.thread('head',[(.27,.52,.05),(.46,.68,.12)],.010,'#b98a5a',True)
    t.add('wingL tipL',U(.04,E((.03,.46,.40),(.27,.018,.33),rot(y=-14)),E((-.24,.45,.33),(.22,.016,.25),rot(y=20))),'#cf9f66',paint=[(E((.05,.46,.52),(.11,.1,.11)),'#3a4f74'),(E((.05,.46,.52),(.055,.1,.055)),'#efe6d2'),(E((-.26,.45,.40),(.08,.1,.08)),'#7c3f3a'),(SLAB((.3,0,.95),.62,.014),'#efe6d2')],mirror=True,res=.014,fur=.7); return t
def heart():
    t=Toy('heart',{'body':(None,(0,.3,0))}); t.add('body',U(.03,E((0,.38,.10),(.10,.13,.13),rot(x=-30)),E((0,.38,-.10),(.10,.13,.13),rot(x=30)),C((0,.32,0),(0,.13,0),.12,.03)),'#c8403a',res=.014,seam=None); return t
ALL=[leafback,mantis,puffcap,newt,wasp,crab,hornbill,scaleback,scaleball,ragbat,cricket,moth,hornfather,seepmother,gale,listener,heart]
if __name__=='__main__':
    idx=json.load(open(OUT+'/index.json')); want=sys.argv[1:]
    for f in ALL:
        if want and f.__name__ not in want: continue
        toy=f(); idx[toy.name]=toy.save(OUT); print(toy.name,idx[toy.name]['t'],'tris',idx[toy.name]['box'])
    json.dump(idx,open(OUT+'/index.json','w'))
