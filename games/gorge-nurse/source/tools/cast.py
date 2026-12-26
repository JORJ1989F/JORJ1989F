# Gorge Nurse. Produced by Jack Orville Rose Jr. Sews Amara the bushbaby, Pim the weaver bird and Mother Flood the hippo. All face +x.
import sys; sys.path.insert(0,'tools'); from plushlib import *
import json
OUT='public/assets/plush'
B={'hips':(None,(0,.55,0)),'spine':('hips',(0,.72,0)),'chest':('spine',(0,.92,0)),'head':('chest',(0,1.08,0)),'earL':('head',(-.02,1.42,.24)),'armL':('chest',(.02,.96,.21)),'foreL':('armL',(.06,.79,.33)),'legL':('hips',(0,.5,.13)),'footL':('legL',(.02,.2,.15)),'tail1':('hips',(-.22,.56,0)),'tail2':('tail1',(-.46,.62,0)),'tail3':('tail2',(-.68,.80,0)),'tail4':('tail3',(-.80,1.04,0)),'cloth1':('chest',(-.16,1.0,.06)),'cloth2':('cloth1',(-.34,.92,.1))}
def amara():
    t=Toy('amara',B); F='#a98f78'; W='#f3e8d6'; TEAL='#2c8c86'; H='#e5ac3f'
    t.add('head',U(.07,E((0,1.31,0),(.29,.275,.32)),E((.2,1.21,0),(.15,.11,.15))),F,seam='z',res=.0165,paint=[(E((.30,1.20,0),(.2,.13,.17)),W),(E((.24,1.345,.15),(.12,.135,.125)),'#5d4a3e'),(E((.24,1.345,-.15),(.12,.135,.125)),'#5d4a3e'),(E((.28,1.42,0),(.12,.16,.05)),W)])
    t.add('earL',U(.03,E((-.03,1.60,.30),(.055,.25,.17),rot(x=22)),E((-.02,1.45,.22),(.06,.1,.09))),F,paint=[(E((.05,1.61,.305),(.07,.19,.115),rot(x=22)),'#eba9a0')],res=.0155,mirror=True)
    for s in (1,-1): t.add('head',E((.245,1.345,s*.148),(.06,.092,.092)),'#d98a2b',fur=0,mat='gloss',res=.011); t.add('head',E((.292,1.35,s*.155),(.028,.062,.058)),'#120c08',fur=0,mat='gloss',res=.009); t.add('head',E((.318,1.378,s*.142),(.012,.017,.017)),'#ffffff',fur=0,mat='gloss',res=.005)
    t.add('head',E((.352,1.245,0),(.03,.026,.038)),'#d97b78',fur=0,mat='leather',res=.008); t.thread('head',[(.345-abs(u)*.03,1.185-.022*(1-u*u),u*.05) for u in np.linspace(-1,1,9)],.006,'#3a2620')
    f=U(.08,E((0,.68,0),(.235,.225,.245)),E((0,.89,0),(.195,.185,.215))); t.add('hips spine chest',f,F,res=.021,seam='z')
    t.add('hips spine chest',LAYER(f,.024,HALF((0,-1,0),-.55)),TEAL,paint=[(SLAB((0,1,0),.57,.018),W),(E((.24,.93,.0),(.05,.07,.012)),W),(E((.24,.93,0),(.05,.012,.07)),W)],fur=.12,mat='cloth',res=.016)
    t.add('hips spine chest',INT(OFF(f,.04),SUB(.02,HALF((-1,0,0),-.02),HALF((0,-1,0),-.86))),W,paint=[(E((.24,.70,.0),(.08,.07,.075)),H)],fur=.12,mat='cloth',res=.015)
    t.add('armL foreL',U(.05,C((0,.95,.19),(.06,.79,.33),.082,.08),C((.06,.79,.33),(.13,.64,.38),.08,.092)),TEAL,paint=[(E((.14,.61,.39),.15),F)],mirror=True,res=.0175); t.add('legL footL',U(.05,C((0,.52,.12),(.02,.2,.15),.105,.095),E((.09,.085,.16),(.17,.085,.105))),F,mirror=True,res=.019); t.add('footL',E((.245,.10,.16),(.02,.04,.045)),'#e2a59b',fur=.2,res=.012,mirror=True)
    t.add('tail1 tail2 tail3 tail4',U(.06,C((-.2,.56,0),(-.46,.62,0),.07,.10),C((-.46,.62,0),(-.68,.80,0),.10,.13),C((-.68,.80,0),(-.80,1.06,0),.13,.12),E((-.80,1.12,0),(.12,.14,.12))),F,paint=[(E((-.82,1.16,0),(.2,.2,.2)),'#4d3d34',.05)],fur=1.5,res=.0185)
    t.add('chest',TOR((0,1.045,0),.185,.055,rot(z=8),(1,1,1.08)),H,fur=.35,mat='cloth',res=.016); t.add('cloth1 cloth2',U(.04,B_((-.24,.99,.08),(.12,.018,.06),14),B_((-.42,.92,.1),(.13,.016,.075),22)),H,fur=.35,mat='cloth',res=.014)
    t.add('hips',B_((.02,.62,.30),(.13,.11,.055),0),'#7a4b2a',fur=0,mat='leather',res=.013,paint=[(E((.02,.62,.36),(.05,.05,.03)),H)]); t.add('chest',C((-.05,1.02,-.17),(.04,.72,.29),.018),'#7a4b2a',fur=0,mat='leather',res=.012)
    t.add('head',LAYER(E((0,1.31,0),(.29,.275,.32)),.03,INT(HALF((0,-1,0),-1.50),HALF((0,0,0.0001),9))),W,paint=[(E((.16,1.56,0),(.09,.05,.05)),H)],fur=.1,mat='cloth',res=.013); return t
from plushlib import B as BX
def B_(c,s,z): return BX(c,s,.015,rot(z=z))
def pim():
    t=Toy('pim',{'body':(None,(0,.3,0)),'head':('body',(.08,.46,0)),'wingL':('body',(0,.36,.13)),'tipL':('wingL',(-.05,.36,.32)),'tail1':('body',(-.2,.28,0))}); Y='#f2c33a'
    t.add('body',E((0,.28,0),(.2,.18,.17)),Y,seam='z',res=.014); t.add('head',E((.12,.47,0),(.15,.145,.145)),Y,res=.013,paint=[(E((.2,.45,0),(.11,.12,.13)),'#2b2320')]); t.eye('head',(.215,.50,.085),.03); t.add('head',C((.25,.44,0),(.36,.42,0),.04,.012),'#39332f',fur=0,mat='leather',res=.009)
    t.add('wingL tipL',U(.03,E((-.03,.35,.2),(.13,.03,.1)),E((-.08,.35,.33),(.1,.022,.09))),'#6b5a2c',mirror=True,res=.012); t.add('tail1',E((-.27,.27,0),(.12,.03,.06)),'#6b5a2c',res=.012); return t
def hippo():
    t=Toy('hippo',{'body':(None,(0,1,0)),'head':('body',(.8,1.3,0)),'jaw':('head',(1.0,1.05,0)),'earL':('head',(.62,1.95,.4)),'armL':('body',(.5,.4,.6))},scale=1.25); G='#8d7f96'; P='#e2a9a6'
    t.add('body',E((-.3,.85,0),(1.25,.95,.95)),G,res=.05,paint=[(E((.4,.4,0),(.9,.5,.7)),'#cdb6bd')]); t.add('head',U(.2,E((.75,1.45,0),(.62,.55,.62)),E((1.35,1.22,0),(.55,.36,.62))),G,res=.036,paint=[(E((1.6,1.15,0),(.4,.25,.6)),P)]); t.add('jaw',E((1.3,.88,0),(.52,.2,.5)),P,res=.034)
    t.eye('head',(1.02,1.78,.36),.1); t.add('head',E((1.72,1.46,.24),(.07,.07,.09)),'#5b3f48',mirror=True,fur=0,res=.022); t.add('earL',E((.55,2.02,.44),(.09,.17,.13)),G,mirror=True,res=.025); t.add('jaw',C((1.62,1.0,.24),(1.64,1.2,.24),.07,.05),'#fff6e4',mirror=True,fur=0,mat='cloth',res=.02); t.add('body',TOR((.35,1.1,0),.98,.10,rot(z=70),(1,1,1)),'#7d7f86',fur=0,mat='metal',res=.034); return t
K=json.load(open(OUT+'/index.json')) if os.path.exists(OUT+'/index.json') else {}
for f in (amara,pim,hippo): q=f(); K[q.name]=q.save(OUT); print(q.name,K[q.name]['v'],flush=True)
json.dump(K,open(OUT+'/index.json','w'))
