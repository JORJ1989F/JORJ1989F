# Workbench War. Produced by Jack Orville Rose Jr. Sews the cast: Olive, Rafe, Nana Spindle, Commander Wick, three moles and Gasket the cat.
import sys, os, json, struct, numpy as np; sys.path.insert(0,'/home/claude/ww/tools'); import plushlib as L; from plushlib import *
def mk(n,b,l,d,**o): t=base(n,dict(body=b,light=l,dark=d,**{k:o[k] for k in('paw',) if k in o}),o); t.vox=.0155; return t
def goggles(t,y=1.385,z=.205,x=.085,r=.062,strap='#4a2f1c'):
    cloth(t,'leather',strap,.012,('head',),lambda P:np.abs(P[...,1]-(y-.25*(P[...,2]-z)*-.35))-.02,vox=.011)
    for s in(1,-1): a=np.linspace(0,2*np.pi,21); t.marks.append(('brass','#d0a24c',np.stack([s*x+r*np.cos(a),y+r*np.sin(a)*.95,z+.045-.28*(r*np.sin(a))*0+np.full(21,.0)],-1),.011,'head')); t.extra.append(('lens','#20323a','gloss',lambda P,s=s:ell(P,(s*x,y,z+.03),(r*.93,r*.9,.03)),'head'))
def cast():
    T=[]
    t=mk('olive','#8f959d','#ece9e4','#5d626b',head=(.29,.245,.24)); t.seamc='#666b74'
    for s in(1,-1): t.add(lambda P,s=s:ell(P,(s*.275,1.355,-.02),(.135,.135,.06)),'#8f959d',['head',E1(s)],.042,k=.03,grp='ear',w=.03); t.add(lambda P,s=s:ell(P,(s*.275,1.345,.035),(.088,.09,.03)),'#f3efe9',['head',E1(s)],.05,k=.01,grp='ear',w=.03)
    t.add(lambda P:ell(P,(0,1.10,.17),(.13,.085,.08)),'#ece9e4',['head'],.012,k=.03,grp='head'); t.extra.append(('nose','#221d1e','gloss',lambda P:ell(P,(0,1.185,.247),(.058,.085,.045)),'head')); eyes(t,.128,1.225,.30,.038); smile(t,.36,1.07,.05); tail_stub(t,'#8f959d',.05); overalls(t,'#c9531f',mat='canvas'); neckerchief(t,'#f0e0b8'); belt(t,'#5a3a20',.655,.036); goggles(t); patch(t,(.10,.40,.30),0,(1,0,0),(0,1,0),'#f0e0b8',.035); T.append(t)
    t=mk('rafe','#8496ab','#b9c4d0','#62738a',fat=1.14,head=(.27,.245,.23)); t.seamc='#5a6a80'
    for s in(1,-1): t.add(lambda P,s=s:ell(P,(s*.37,1.21,-.05),(.21,.235,.038)),'#8496ab',['head',E1(s)],.012,k=.035,grp='ear',w=.06); t.add(lambda P,s=s:ell(P,(s*.385,1.20,-.015),(.155,.18,.022)),'#dba79c',['head',E1(s)],.007,k=.008,grp='ear',w=.06)
    tr=[(0,1.14,.20),(0,1.06,.30),(0,.95,.345),(0,.85,.345),(0,.785,.39),(0,.79,.45)]; rr=[.088,.072,.06,.05,.044,.042]
    for i in range(5): t.add(lambda P,i=i:cap(P,tr[i],tr[i+1],rr[i],rr[i+1]),'#8496ab',['head'],.010,k=.02,grp='trunk')
    t.extra.append(('tip','#dba79c','felt',lambda P:ell(P,(0,.792,.488),(.03,.028,.012)),'head')); [t.extra.append(('tusk','#f3ead6','gloss',lambda P,s=s:cap(P,(s*.098,1.075,.20),(s*.115,.985,.265),.021,.009),'head')) for s in(1,-1)]
    eyes(t,.125,1.245,.30,.036); tail_thin(t,'#8496ab',.02); vest(t,'#1f7f79','wool',.03,.50,.93); cloth(t,'wool','#3a3f4b',.016,('body','leg'),lambda P:yb(P,.14,.60)); boots(t,'#33261c'); t.extra.append(('tie','#e6b04a','cotton',lambda P:smin(ell(P,(.05,.925,.19),(.05,.032,.022)),ell(P,(-.05,.925,.19),(.05,.032,.022)),.01),'chest')); lathe_hat(t,'#1f7f79',flatcap,1.425,-.10,-.01,'wool'); T.append(t)
    t=mk('nana','#efe6d2','#f8f2e4','#4a3c34',fur=.036,fat=1.12,head=(.255,.225,.215)); t.seamc='#b0a386'; t.add(lambda P:ell(P,(0,1.17,.12),(.14,.155,.14)),'#d3bfa2',['head'],.006,k=.015,grp='head'); muzzle(t,'#dccbb0',(0,1.10,.255),.085,.058,.12,1.13,.02)
    for s in(1,-1): t.add(lambda P,s=s:cap(P,(s*.19,1.21,.04),(s*.315,1.13,.05),.04,.026,sq=((0,.3,1),.5)),'#d3bfa2',['head',E1(s)],.006,k=.015,grp='ear')
    t.add(lambda P:ell(P,(0,1.41,.03),(.15,.09,.13)),'#f8f2e4',['head'],.045,k=.03,grp='head'); eyes(t,.088,1.21,.30,.032); nose(t,'#3b2a26',(.028,.018,.016),(0,1.135,.4)); smile(t,.38,1.065); tail_stub(t,'#efe6d2',.06); vest(t,'#8a3f52','cotton',.0,.58,.93,btn=False); cloth(t,'cotton','#8a3f52',.05,('body','leg'),lambda P:np.maximum(yb(P,.26,.74),-1)); cloth(t,'denim','#4c6a8c',.066,('body','leg'),lambda P:np.maximum(np.maximum(yb(P,.33,.86),np.abs(P[...,0])-.14),.02-P[...,2])); belt(t,'#5a3a20',.62,.07)
    for s in(1,-1): a=np.linspace(0,2*np.pi,21); t.marks.append(('brass','#d0a24c',np.stack([s*.088+.058*np.cos(a),1.205+.052*np.sin(a),np.full(21,.292)-.05*np.abs(np.cos(a))*(np.cos(a)*s>0)],-1),.0065,'head')); t.marks.append(('brass','#d0a24c',np.array([(s*.145,1.21,.25),(s*.2,1.225,.13),(s*.22,1.22,.05)]),.005,'head'))
    t.marks.append(('brass','#d0a24c',np.array([(-.03,1.21,.296),(0,1.222,.303),(.03,1.21,.296)]),.006,'head')); T.append(t)
    t=mk('wick','#26282f','#f4f1ea','#e08a2c',paw='#26282f',fat=1.2,head=(.255,.235,.225)); t.seamc='#4a4d58'; [t.add(lambda P,s=s:ell(P,(s*.075,1.19,.10),(.115,.125,.13)),'#f4f1ea',['head'],.010,k=.02,grp='head') for s in(1,-1)]; t.extra.append(('beak','#e8912c','felt',lambda P:cap(P,(0,1.165,.215),(0,1.135,.345),.045,.014),'head')); t.paint(lambda P:ell(P,(0,.72,.16),(.18,.27,.16)),'#f4f1ea'); t.paint(lambda P:np.maximum(P[...,1]-.105,-1),'#e08a2c'); eyes(t,.092,1.235,.30,.032); tail_stub(t,'#26282f',.05); vest(t,'#7a2430','wool',.075,.55,.93)
    t.marks.append(('leather','#2a1c12',np.array([(.10,.94,.15),(.06,.84,.20),(0,.775,.215)]),.007,'chest')); t.extra.append(('whistle','#d8d8dc','brass',lambda P:smin(ell(P,(0,.755,.232),(.028,.028,.02)),cap(P,(0,.77,.232),(.055,.775,.24),.012,.011),.01),'chest'))
    lathe_hat(t,'#7a2430',lambda R,Y:np.minimum(np.sqrt((R/.235)**2+((Y-.075)/.05)**2)*.05-.05,np.maximum(R-.19,np.abs(Y-.02)-.045)),1.40,-.06,-.01,'wool','#1d1a1e'); t.extra.append(('visor','#17161a','gloss',lambda P:np.maximum(ell(P,(0,1.385,.16),(.17,.016,.12)),.10-P[...,2]),'head')); t.extra.append(('badge','#e2b04a','brass',lambda P:ell(P,(0,1.455,.215),(.03,.034,.014)),'head')); T.append(t)
    for n,c,vc,fat in(('hob','#4a3b36','#6d6a35',1.22),('midge','#5b4a50','#7b3345',.98),('pock','#38343a','#31506f',1.08)):
        t=mk(n,c,'#8a7468','#e2a79c',paw='#e2a79c',fat=fat,head=(.265,.225,.235)); t.seamc='#2b2220'; muzzle(t,c,(0,1.13,.32),.095,.045,.12,1.15,.03); t.extra.append(('nose','#e8968c','felt',lambda P:ell(P,(0,1.135,.365),(.046,.04,.036)),'head')); eyes(t,.10,1.225,.30,.021); smile(t,.36,1.075,.06); tail_stub(t,c,.045); [t.add(lambda P,s=s:ell(P,q3(s,.445,.63,.05),(.085,.05,.075)),'#e2a79c',['fore'+S,'hand'+S],.005,k=.02,grp='arm',w=.05) for s,S in((1,'L'),(-1,'R'))]; vest(t,vc,'canvas',.04,.50,.92); cloth(t,'canvas','#3b342c',.016,('body','leg'),lambda P:yb(P,.14,.58)); belt(t,'#2c1d13',.58,.03); cloth(t,'leather','#2c1d13',.012,('head',),lambda P:np.abs(P[...,1]-1.375)-.02,vox=.011); t.extra.append(('lampc','#c9a24a','brass',lambda P:np.maximum(ell(P,(0,1.385,.20),(.062,.062,.05)),-ell(P,(0,1.385,.262),(.045,.045,.03))),'head')); t.extra.append(('lampg','#fff2c0','glow',lambda P:ell(P,(0,1.385,.225),(.046,.046,.02)),'head')); patch(t,(.11,.66,-.30),0,(1,0,0),(0,1,0),'#c9b28a',.04); T.append(t)
    return T
q3=lambda s,x,y,z:(s*x,y,z)
def cat():
    J2=dict(hips=(0,.62,-.42),spine=(0,.65,-.05),chest=(0,.64,.35),head=(0,.84,.60),armL=(.17,.56,.47),foreL=(.20,.34,.45),handL=(.21,.10,.47),armR=(-.17,.56,.47),foreR=(-.20,.34,.45),handR=(-.21,.10,.47),legL=(.17,.54,-.45),shinL=(.20,.32,-.50),footL=(.21,.09,-.47),legR=(-.17,.54,-.45),shinR=(-.20,.32,-.50),footR=(-.21,.09,-.47),earL=(.14,1.12,.62),earR=(-.14,1.12,.62),tail0=(0,.70,-.60),tail1=(0,.82,-.80),tail2=(0,1.0,-.92),tail3=(0,1.2,-.93))
    P2=dict(L.PAR); P2['earL']=P2['earR']='head'; L.J=J2; L.PAR=P2; b,l,d='#d08a45','#f6ead6','#8f4f1e'; t=Toy('gasket'); t.vox=.0165; t.mesh=lambda f,vox,lo=(-.5,-.03,-1.0),hi=(.5,1.55,1.1):Toy.mesh(t,f,vox,lo,hi); t.seamc='#7c451c'
    t.add(lambda P:ell(P,(0,.64,-.36),(.25,.235,.30)),b,['hips','spine'],.03); t.add(lambda P:ell(P,(0,.63,.02),(.235,.215,.36)),b,['hips','spine','chest'],.03,k=.08); t.add(lambda P:ell(P,(0,.63,.36),(.235,.24,.24)),b,['spine','chest'],.03,k=.08); t.add(lambda P:cap(P,(0,.70,.46),(0,.86,.58),.155,.14),b,['chest','head'],.028,k=.06,grp='neck')
    for s,S in((1,'L'),(-1,'R')):
        q=lambda p,s=s:(p[0]*s,p[1],p[2]); t.add(lambda P,q=q:cap(P,q((.17,.56,.46)),q((.21,.14,.45)),.105,.082),b,['arm'+S,'fore'+S,'hand'+S],.022,k=.05,grp='arm',w=.07); t.add(lambda P,q=q:ell(P,q((.21,.075,.50)),(.092,.075,.12)),l,['fore'+S,'hand'+S],.015,k=.02,grp='arm',w=.05)
        t.add(lambda P,q=q:ell(P,q((.17,.48,-.43)),(.12,.19,.17)),b,['hips','leg'+S],.026,k=.05,grp='leg'); t.add(lambda P,q=q:cap(P,q((.19,.36,-.48)),q((.21,.13,-.48)),.095,.078),b,['leg'+S,'shin'+S,'foot'+S],.022,k=.05,grp='leg',w=.07); t.add(lambda P,q=q:ell(P,q((.21,.07,-.43)),(.09,.07,.12)),l,['shin'+S,'foot'+S],.015,k=.02,grp='leg',w=.05)
        t.add(lambda P,s=s:cap(P,(s*.135,1.06,.61),(s*.185,1.235,.60),.085,.018,sq=((0,.05,1),.42)),b,['head',E1(s)],.014,k=.025,grp='ear',w=.03); t.add(lambda P,s=s:cap(P,(s*.137,1.075,.635),(s*.178,1.19,.62),.048,.012,sq=((0,.05,1),.35)),'#dd9d92',['head',E1(s)],.006,k=.008,grp='ear',w=.03); t.add(lambda P,s=s:ell(P,(s*.048,.875,.845),(.068,.055,.06)),l,['head'],.011,k=.015,grp='head')
    t.add(lambda P:ell(P,(0,.945,.66),(.235,.20,.20)),b,['head'],.022,k=.035,grp='head'); t.add(lambda P:ell(P,(0,.50,.36),(.15,.12,.18)),l,['chest'],.03,k=.03)
    pts=[J2['tail0'],J2['tail1'],J2['tail2'],J2['tail3'],(0,1.36,-.86)]
    for i in range(4): t.add(lambda P,i=i:cap(P,pts[i],pts[i+1],.062,.06),b if i<3 else d,['tail0','tail1','tail2','tail3'],.034,k=.03,grp='tail',w=.09)
    for z in(-.56,-.38,-.20,-.02,.16): t.paint(lambda P,z=z:np.maximum(np.abs(P[...,2]-z+.12*(.85-P[...,1]))-.034-.03*np.clip(P[...,1]-.62,0,1),.50-P[...,1]),d,.012)
    for x in(-.075,0,.075): t.paint(lambda P,x=x:np.maximum(np.maximum(np.abs(P[...,0]-x*1.1)-.017,1.03-P[...,1]),.62-P[...,2]),d,.008)
    for s in(1,-1):
        for y in(.30,.42): t.paint(lambda P,s=s,y=y:np.maximum(np.abs(P[...,1]-y)-.017,np.maximum(.10-P[...,0]*s,-1)),d,.010)
    t.paint(lambda P:np.maximum(ell(P,(0,.86,.86),(.13,.09,.12)),-1),l,.012); eyes(t,.098,.972,.95,.044); t.extra.append(('nose','#c9685f','gloss',lambda P:ell(P,(0,.905,.905),(.024,.018,.016)),'head')); curve(t,[(a,.862-.014*(1-(a/.05)**2)*-1,.99) for a in np.linspace(-.05,.05,9)],'#4a2420')
    for s in(1,-1):
        for k in range(3): t.marks.append(('thread','#f7f2e8',np.array([(s*.075,.875-.018*k,.885),(s*.19,.885-.03*k,.885),(s*.31,.90-.055*k,.83)]),.003,'head'))
    cloth(t,'leather','#8a2a22',.022,('neck','body'),lambda P:np.abs((P[...,1]-.755)*.80+(P[...,2]-.52)*.55)-.024); q,_=t.onto([(0,.66,.75)],lambda P:t.sd(P,('neck','body'))-.03); t.extra.append(('tag','#d9a74a','brass',lambda P,q=q[0]:np.abs(np.sqrt((np.sqrt((P[...,0]-q[0])**2+(P[...,1]-q[1]+.03)**2)-.045)**2+(P[...,2]-q[2])**2))-.013,'chest')); return t
if __name__=='__main__':
    os.makedirs('public/models',exist_ok=True); H=dict(toys=[]); B=b''; only=sys.argv[1:]
    def fin(t,J,P):
        global B
        h,b=finish(t); h['at']=len(B); h['joints']={k:J[k] for k in BN}; h['parents']=P; B+=b; H['toys'].append(h); print(t.name,{m['mat']:m['t'] for m in h['mats']},len(b)//1024,'KB',flush=True)
    for t in cast():
        if not only or t.name in only: fin(t,L.J,L.PAR)
    if not only or 'gasket' in only: t=cat(); fin(t,L.J,L.PAR)
    j=json.dumps(H).encode(); j+=b' '*((-len(j)-4)%8); open('public/models/plush.bin' if not only else '/tmp/plush.bin','wb').write(struct.pack('<I',len(j))+j+B); print(len(B)//1024,'KB')
