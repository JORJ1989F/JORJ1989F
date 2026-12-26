# Millrace. Produced by Jack Orville Rose Jr. Sews the cast: Juno the beaver, Barnaby Pike the stoat and old Mr Fenn the tortoise.
import sys,os,json,struct,numpy as np; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import plushlib as L; from plushlib import *
def mk(n,b,l,d,**o): t=base(n,dict(body=b,light=l,dark=d,**{k:o[k] for k in('paw',) if k in o}),o); t.vox=.0145; return t
def goggles(t,y=1.385,z=.205,x=.085,r=.062,strap='#4a2f1c'):
    cloth(t,'leather',strap,.012,('head',),lambda P:np.abs(P[...,1]-(y-.25*(P[...,2]-z)*-.35))-.02,vox=.011)
    for s in(1,-1): a=np.linspace(0,2*np.pi,21); t.marks.append(('brass','#d0a24c',np.stack([s*x+r*np.cos(a),y+r*np.sin(a)*.95,z+.045+np.zeros(21)],-1),.011,'head')); t.extra.append(('lens','#20323a','gloss',lambda P,s=s:ell(P,(s*x,y,z+.03),(r*.93,r*.9,.03)),'head'))
T=[]
t=mk('juno','#7a4a28','#c99a68','#4a2a17',paw='#4a2a17',fat=1.12,head=(.272,.238,.232),fur=.014); t.seamc='#4d2d18'; ear_round(t,'#6b3f21','#c99a68',.175,1.40,.066); muzzle(t,'#c99a68',(0,1.13,.262),.112,.072,.12,1.14,.03)
for s in(1,-1): t.add(lambda P,s=s:ell(P,(s*.075,1.115,.235),(.082,.066,.075)),'#d3a878',['head'],.011,k=.02,grp='head')
t.extra.append(('teeth','#f6efdc','gloss',lambda P:np.maximum(ell(P,(0,1.035,.275),(.040,.048,.016)),-(np.abs(P[...,0])-.0025)),'head')); eyes(t,.105,1.235,.30,.036); nose(t,'#2a1a14',(.040,.027,.026),(0,1.185,.4))
pts=[(0,.50,-.15),(0,.36,-.30),(0,.26,-.46)]; t.add(lambda P:cap(P,(0,.52,-.12),(0,.36,-.27),.075,.055),'#5a3520',['hips','tail0','tail1'],.012,k=.03,grp='tail'); t.extra.append(('knot','#3a251a','leather',lambda P:ell((P-A(0,.24,-.44))@A((1,0,0),(0,np.cos(.75),-np.sin(.75)),(0,np.sin(.75),np.cos(.75))).T,(0,0,0),(.125,.028,.215)),'tail1'))
overalls(t,'#2f6b55',mat='canvas'); neckerchief(t,'#d8492f'); belt(t,'#6a4424',.655,.036); goggles(t,1.395,.19); patch(t,(.10,.40,.30),0,(1,0,0),(0,1,0),'#e0b05a',.04); boots(t,'#5a3a20'); T.append(t)
t=mk('pike','#b5672f','#f4ead6','#7a3f1c',paw='#4a2616',fat=.86,head=(.215,.205,.225),fur=.012); t.seamc='#7a4420'; ear_round(t,'#a85c28','#f0d9bd',.135,1.385,.058); muzzle(t,'#f4ead6',(0,1.135,.315),.088,.042,.12,1.15,.03); t.paint(lambda P:ell(P,(0,1.07,.18),(.15,.09,.17)),'#f4ead6'); t.paint(lambda P:ell(P,(0,.90,.14),(.10,.22,.13)),'#f4ead6'); eyes(t,.086,1.235,.30,.029); nose(t,'#2a1a18',(.027,.02,.018),(0,1.155,.5)); smile(t,.40,1.085,.05)
tail_curl(t,'#b5672f','#231a18',(.045,.062,.062),.026); vest(t,'#4a2348','wool',.035,.54,.93,tails=1); cloth(t,'wool','#33323c',.016,('body','leg'),lambda P:yb(P,.14,.60)); boots(t,'#1f1a1c'); t.extra.append(('tie','#d9a63a','cotton',lambda P:smin(ell(P,(.05,.93,.165),(.052,.034,.022)),ell(P,(-.05,.93,.165),(.052,.034,.022)),.01),'chest')); lathe_hat(t,'#33203a',lambda R,Y:np.minimum(np.maximum(np.maximum(R-(.125-.012*np.clip(Y/.24,0,1)),Y-.25),-Y-.01),np.sqrt(np.maximum(np.abs(R-.10)-.095,0)**2+(Y-.012*(R/.2)**2)**2)-.010),1.385,-.10,-.01,'felt','#d9a63a')
for s in(1,-1): curve(t,[(s*.02,1.10,.40),(s*.09,1.115,.36),(s*.15,1.16,.28)],'#7a3f1c',.007,.012)
T.append(t)
t=mk('fenn','#8a9a6a','#c9c79a','#6d7c50',fat=1.05,head=(.215,.205,.21),fur=.007); t.seamc='#5c6a42'; muzzle(t,'#a8b083',(0,1.12,.235),.115,.08,.10,1.135,.04); eyes(t,.095,1.225,.30,.028,lid=1); smile(t,.38,1.075,.075,'#4a5236')
t.extra.append(('hat','#6a4a2c','leather',lambda P:np.maximum(ell(P,(0,.74,-.10),(.265,.31,.215)),P[...,2]-.01),'chest')); t.extra.append(('band','#a37a48','leather',lambda P:np.maximum(np.abs(ell(P,(0,.74,-.03),(.29,.335,.11)))-.014,np.abs(P[...,2]+.02)-.032),'chest'))
for a in np.arange(6)*np.pi/3: t.marks.append(('thread','#3e2a18',np.array([(.10*np.cos(a),.76+.115*np.sin(a),-.315),(.165*np.cos(a),.75+.19*np.sin(a),-.265),(.225*np.cos(a),.745+.26*np.sin(a),-.17)]),.006,'chest'))
b=np.linspace(0,2*np.pi,7); t.marks.append(('thread','#3e2a18',np.stack([.10*np.cos(b),.76+.115*np.sin(b),np.full(7,-.317)],-1),.006,'chest')); tail_stub(t,'#8a9a6a',.04,.52); neckerchief(t,'#3c5a86'); lathe_hat(t,'#5b5f66',flatcap,1.385,-.08,-.01,'wool')
for s in(1,-1): a=np.linspace(0,2*np.pi,21); t.marks.append(('brass','#d0a24c',np.stack([s*.092+.056*np.cos(a),1.215+.052*np.sin(a),np.full(21,.262)-.04*np.abs(np.cos(a))*(np.cos(a)*s>0)],-1),.006,'head')); t.marks.append(('brass','#d0a24c',np.array([(s*.147,1.215,.225),(s*.19,1.23,.11),(s*.20,1.22,.03)]),.005,'head'))
t.marks.append(('brass','#d0a24c',np.array([(-.036,1.215,.262),(0,1.226,.27),(.036,1.215,.262)]),.0055,'head')); T.append(t)
H=dict(toys=[]); B=b''
for t in T:
    h,b=finish(t); h['at']=len(B); h['joints']={k:L.J[k] for k in BN}; h['parents']=L.PAR; B+=b; H['toys'].append(h); print(t.name,{m['mat']:m['t'] for m in h['mats']},len(b)//1024,'KB',flush=True)
j=json.dumps(H).encode(); j+=b' '*((-len(j)-4)%8); import gzip; open('public/plush.bin','wb').write(gzip.compress(struct.pack('<I',len(j))+j+B,9,mtime=0)); print(os.path.getsize('public/plush.bin')//1024,'KB')
