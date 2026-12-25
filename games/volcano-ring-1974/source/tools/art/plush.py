# Volcano Ring 1974. Produced by Jack Orville Rose Jr. Sews the cast: soft stuffed shapes blended together, button eyes, stitches, overalls and helmets. All original.
import sys,os,math,numpy as np; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from geo import *; from pack import Pack; from skimage.measure import marching_cubes
def h(c): return np.array(hexc(c))
def E(c,r,col,rot=None,k=.12): return ('e',np.array(c,float),np.array(r if np.ndim(r) else (r,)*3,float),h(col),None if rot is None else rotm(*rot),k)
def C(a,b,ra,rb,col,k=.10): return ('c',np.array(a,float),np.array(b,float),h(col),(ra,rb),k)
def both(p): # the same piece on the other side
    q=list(p); 
    if p[0]=='e': q[1]=p[1]*[-1,1,1]; q[4]=None if p[4] is None else np.diag([-1,1,1])@p[4]@np.diag([-1,1,1])
    else: q[1]=p[1]*[-1,1,1]; q[2]=p[2]*[-1,1,1]
    return [p,tuple(q)]
def sdf(P,p):
    if p[0]=='e': q=P-p[1]; q=q if p[4] is None else q@p[4]; k0=np.linalg.norm(q/p[2],axis=-1); k1=np.linalg.norm(q/p[2]**2,axis=-1); return k0*(k0-1)/np.maximum(k1,1e-6)
    a,b=p[1],p[2]; ab=b-a; t=np.clip(((P-a)@ab)/(ab@ab),0,1); return np.linalg.norm(P-a-t[...,None]*ab,axis=-1)-(p[4][0]+(p[4][1]-p[4][0])*t)
def field(P,L): # smooth union, and who owns the colour
    d=np.full(P.shape[:-1],9.); col=np.zeros(P.shape)
    for p in L:
        e=sdf(P,p); k=p[5]; u=np.clip(.5+.5*(d-e)/k,0,1); d=d*(1-u)+e*u-k*u*(1-u); s=np.clip(.5+.5*(d*0+(sdfprev(d,e))/.035),0,1) if 0 else None; w=np.clip(.5+(u-.5)*6,0,1); col=col*(1-w[...,None])+p[3]*w[...,None]
    return d,col
def soft(L,res=.034,rough=.95,k=5,lump=.012):
    lo=np.min([ (p[1]-np.max(p[2]) if p[0]=='e' else np.minimum(p[1],p[2])-max(p[4])) for p in L],0)-.12; hi=np.max([(p[1]+np.max(p[2]) if p[0]=='e' else np.maximum(p[1],p[2])+max(p[4])) for p in L],0)+.12; n=np.ceil((hi-lo)/res).astype(int); G=np.stack(np.meshgrid(*[lo[i]+np.arange(n[i])*res for i in range(3)],indexing='ij'),-1); d,_=field(G,L); d+=lump*np.sin(G[...,0]*7.1+1)*np.sin(G[...,1]*6.3)*np.sin(G[...,2]*6.7+2)
    V,F,_,_=marching_cubes(d,0); V=V*res+lo; e=.004; g=np.stack([field(V+np.eye(3)[i]*e,L)[0]-field(V-np.eye(3)[i]*e,L)[0] for i in range(3)],1); N=g/np.linalg.norm(g,axis=1,keepdims=True); _,c=field(V,L); m=Mesh(); fn=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); F=F if (fn*N[F[:,0]]).sum()>0 else F[:,::-1]; m.add(V,F,Mat('#ffffff',rough,0,k),N=N); m.C=[np.concatenate([c,np.ones((len(c),1))],1)]; return m
GOLD=Mat('#c99b45',.3,1); CHROME=Mat('#e6e8ea',.12,1); RUB=Mat('#1a1a1b',.86); LEATH=Mat('#3a2a20',.7)
BTN=Mat('#0c0a0b',.08,0,7); THREAD=Mat('#2a1c16',.9); SHINE=Mat('#ffffff',.2,0,0,.6)
def stitch(m,pts,n,r=.011,mat=THREAD):
    P=np.array(pts,float); s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]; f=lambda t:np.array([np.interp(t*s[-1],s,P[:,i]) for i in range(3)])
    for i in range(n): m.tube([f((i+.15)/n),f((i+.75)/n)],r,mat,n=5)
def onhead(L,d,lift=0): # walk in from outside to the skin
    d=np.array(d,float); d/=np.linalg.norm(d); t=np.linspace(2.4,.2,700); P=d*t[:,None]; v,_=field(P,L); i=int(np.argmax(v<0)); return P[i]+d*lift
def surf(L,x,y,lift=0): z=np.linspace(2.2,-.6,900); P=np.stack([np.full(900,x),np.full(900,y),z],1); v,_=field(P,L); i=int(np.argmax(v<0)); return np.array([x,y,z[i]+lift])
S={}
def sp(n,**k): S[n]=k
def head(a,b,muz,ears,extra=(),eye=(.33,.14,.13),nose=('#2a1a18',.10,-.10),sz=(1.05,.96,.95),mouth=True,brow=None,cheek=None): 
    L=[E((0,0,0),sz,a)]; 
    for p in ears: L+=both(p)
    for p in muz: L+=both(p) if p[1][0]!=0 or (p[0]=='c' and p[2][0]!=0) else [p]
    if cheek: L+=both(E((.52,-.18,.52),(.26,.22,.22),cheek))
    for p in extra: L+=[p]
    return dict(L=L,eye=eye,nose=nose,mouth=mouth,brow=brow)
hare=head('#a9805a','#f1e3c8',[E((.17,-.24,.72),(.24,.19,.20),'#f1e3c8'),E((0,-.42,.62),(.17,.13,.16),'#f1e3c8')],[C((.30,.70,-.05),(.52,1.95,-.22),.17,.17,'#a9805a',.10),E((.45,1.40,-.03),(.10,.52,.06),'#e8b7a4',(.12,0,-.16),.03)],extra=[E((.44,.30,.68),(.24,.24,.18),'#e9d9bc',(0,.5,0),.05)],brow='#6d4c33')
lion=head('#d59a45','#f4e2bd',[E((.21,-.24,.70),(.29,.23,.24),'#f4e2bd'),E((0,-.46,.58),(.22,.18,.2),'#f4e2bd')],[E((.70,.66,.02),(.24,.24,.13),'#d59a45',None,.06),E((.70,.66,.12),(.14,.14,.06),'#f0cf9a',None,.03)],extra=[p for i in range(20) for p in [C((math.cos(i*.314)*.80,math.sin(i*.314)*.80+.02,-.05),(math.cos(i*.314)*1.32,math.sin(i*.314)*1.26-.03,-.22),.24,.15,'#7a3f1c' if i%2 else '#8f4d22',.10)]]+[C((math.cos(i*.45)*.6,math.sin(i*.45)*.6,-.5),(math.cos(i*.45)*1.12,math.sin(i*.45)*1.1,-.62),.3,.2,'#6b3517',.12) for i in range(14)],nose=('#5b2a20',.13,-.10),brow='#5a2c12')
raven=head('#262a38','#262a38',[C((0,-.12,.80),(0,-.26,1.55),.24,.05,'#3b3f4a',.07),C((0,-.30,.70),(0,-.36,1.28),.17,.04,'#30333d',.05)],[],extra=[C((0,.80,.1),(0,1.28,-.38),.13,.03,'#1c1f2b'),C((.18,.80,0),(.30,1.18,-.46),.11,.03,'#1c1f2b'),C((-.18,.80,0),(-.30,1.18,-.46),.11,.03,'#1c1f2b'),E((.36,.14,.72),(.24,.24,.16),'#515a78',(0,.4,0),.03),E((-.36,.14,.72),(.24,.24,.16),'#515a78',(0,-.4,0),.03)],nose=None,mouth=False,eye=(.36,.15,.135),brow='#0f1118')
bulldog=head('#c7a27a','#f3ebdd',[E((.30,-.34,.70),(.33,.30,.26),'#f3ebdd'),E((0,-.58,.52),(.36,.18,.24),'#f3ebdd'),E((0,.40,.80),(.10,.36,.10),'#f3ebdd',None,.05)],[E((.80,.62,-.02),(.28,.16,.12),'#8f6a48',(0,0,-.9),.05)],sz=(1.16,.92,.95),nose=('#1d1514',.15,.02),eye=(.42,.16,.12),brow='#7b573a')
goat=head('#e9e3d6','#b79f86',[E((.13,-.30,.80),(.21,.22,.24),'#d9c6ac'),E((0,-.48,.72),(.18,.15,.2),'#d9c6ac'),C((0,-.70,.66),(0,-1.28,.60),.15,.03,'#f6f2e8',.10)],[C((.72,.28,-.05),(1.28,.02,-.05),.16,.08,'#cdbba2',.07)],extra=[p for sg in(-1,1) for p in [C((sg*(.34+.10*i),.72+.20*i-.022*i*i,.05-.18*i),(sg*(.34+.10*(i+1)),.72+.20*(i+1)-.022*(i+1)**2,.05-.18*(i+1)),.15-.018*i,.15-.018*(i+1),'#6d5842' if i%2 else '#7f6a52',.03) for i in range(6)]],sz=(.96,1.0,.95),nose=('#5a4640',.10,-.16),eye=(.34,.16,.12),brow='#8d8171')
flamingo=head('#f093ad','#f093ad',[C((0,-.08,.78),(0,-.22,1.22),.23,.19,'#f7d9d3',.06),C((0,-.24,1.24),(0,-.68,1.44),.19,.05,'#26222a',.05)],[],extra=[C((0,.82,0),(.10,1.36,-.16),.12,.04,'#e2628a'),C((.16,.80,-.1),(.40,1.26,-.30),.11,.04,'#ea7599'),C((-.16,.80,-.1),(-.24,1.30,-.34),.11,.04,'#ea7599')],sz=(.94,.92,.92),nose=None,mouth=False,eye=(.36,.16,.135),brow='#c24a74')
mouse=head('#9aa3ad','#f2ddd6',[E((0,-.22,.80),(.24,.20,.26),'#eee6e2')],[E((.80,.74,-.06),(.52,.52,.13),'#9aa3ad',(0,-.2,0),.05),E((.80,.74,.06),(.38,.38,.06),'#efb3b0',(0,-.2,0),.03)],nose=('#ef8f98',.10,-.14),eye=(.30,.12,.15),brow='#6b737d')
tortoise=head('#8aa064','#c9cf9c',[E((0,-.22,.66),(.42,.32,.30),'#aebb7e'),E((0,-.40,.60),(.34,.20,.26),'#c9cf9c')],[],extra=[E((.52,.42,.42),(.18,.16,.14),'#6d8450',None,.05),E((-.52,.42,.42),(.18,.16,.14),'#6d8450',None,.05),E((0,.72,.2),(.26,.14,.24),'#76904f',None,.05)],sz=(.94,.92,.92),nose=('#4e5e36',.045,-.10),eye=(.36,.14,.115),brow='#e9e6da')
hedgehog=head('#e7cfa6','#e7cfa6',[C((0,-.14,.66),(0,-.16,1.14),.30,.12,'#e7cfa6',.12)],[E((.68,.48,.18),(.20,.20,.10),'#c49a72',None,.05)],extra=[C(d*.74+np.array([0,0,-.04]),d*1.34+np.array([0,.04,-.24]),.17,.02,'#5d4433' if i%2 else '#7c5f49',.05) for i,d in enumerate(dirs(64)) if d[2]<.28 and d[1]>-.5],nose=('#241614',.12,None),brow='#5d4433')
otter=head('#7d5638','#ecd9b8',[E((.18,-.22,.70),(.25,.20,.20),'#ecd9b8'),E((0,-.42,.60),(.24,.18,.18),'#ecd9b8')],[E((.72,.54,-.02),(.18,.18,.10),'#6b4930',None,.05)],nose=('#1f1512',.13,-.06),brow='#4d3422')
sheep=head('#efe9dc','#4a4242',[E((0,-.12,.52),(.52,.62,.44),'#574c4a',None,.05),E((0,-.40,.80),(.24,.20,.18),'#6b5e5a')],[E((.92,.12,.05),(.32,.15,.12),'#574c4a',(0,0,-.4),.05)],extra=[E(d*[.74,.74,.70]+np.array([0,.08,-.12]),.34,'#f3eee2',None,.06) for i,d in enumerate(dirs(46)) if d[2]<.42 and d[1]>-.55],nose=('#1f1917',.08,-.28),eye=(.27,.06,.115),brow='#f3eee2')
badger=head('#efece6','#efece6',[C((0,-.18,.66),(0,-.24,1.10),.30,.17,'#efece6',.12)],[E((.68,.62,-.02),(.19,.19,.10),'#3a3a40',None,.05)],extra=[E((.40,.12,.46),(.20,.76,.50),'#2e2e34',(0,.1,-.12),.04),E((-.40,.12,.46),(.20,.76,.50),'#2e2e34',(0,-.1,.12),.04),E((0,.0,-.35),(1.0,.92,.72),'#7e7e86',None,.05)],nose=('#1b1414',.13,None),brow='#c9c6be')
duck=head('#f2c945','#f2c945',[E((0,-.20,.92),(.40,.10,.34),'#ea8b2d',(.12,0,0),.05),E((0,-.31,.84),(.32,.07,.26),'#d97a22',(.12,0,0),.03)],[],extra=[C((0,.86,0),(.06,1.26,-.24),.11,.04,'#f7d964'),C((.10,.84,-.05),(.28,1.16,-.30),.09,.03,'#f7d964')],nose=None,mouth=False,brow='#b98a1c')
pig=head('#eeb0a6','#f6cdc4',[E((0,-.18,.84),(.34,.27,.20),'#e6968d',None,.05)],[C((.56,.70,.05),(.80,.98,.24),.22,.06,'#e39c92',.06)],nose=None,eye=(.38,.16,.12),brow='#c77f75')
HEADS=dict(hare=hare,lion=lion,raven=raven,bulldog=bulldog,goat=goat,flamingo=flamingo,mouse=mouse,tortoise=tortoise,hedgehog=hedgehog,otter=otter,sheep=sheep,badger=badger,duck=duck,pig=pig)
FUR=dict(hare='#a9805a',lion='#d59a45',raven='#262a38',bulldog='#c7a27a',goat='#e9e3d6',flamingo='#f093ad',mouse='#9aa3ad',tortoise='#8aa064',hedgehog='#e7cfa6',otter='#7d5638',sheep='#574c4a',badger='#3a3a40',duck='#f2c945',pig='#eeb0a6')
pk=Pack(); K=.19
def put(name,m,lods,dist=.5,scale=K,**ex):
    a=m.arr(); a[0][:]*=scale; a[3][:,3]=ao(a[0],a[1],(a[0],a[5]),30,dist*scale/K*.5); n=len(a[5])
    for l,t in enumerate(lods): b=a if t>=n else decimate(a,t/n); V,N,U,Cc,M,F=b; pk.add(f'{name}{l}',V,N,U*0,Cc,F,ex or None,M)
    print(name,[pk.idx[f'{name}{l}']['i']//3 for l in range(len(lods))],flush=True)
def eyes(H,m):
    L=H['L']
    for s in(-1,1): ex,ey,er=H['eye']; er2=er*1.14; p=surf(L,s*ex,ey,-er*.02); er=er2; m.ball(p,er,BTN,n=14,sc=(1,1.08,.62)); m.ball(p+np.array([-er*.30,er*.42,er*.50]),er*.24,SHINE,n=6); m.ball(p+np.array([er*.30,-er*.35,er*.50]),er*.11,SHINE,n=5)
for n,H in HEADS.items():
    if sys.argv[1:] and n not in sys.argv[1:]: continue
    L=H['L']; m=soft(L,k=5); ex,ey,er=H['eye']; v=m.V[0]; w=np.ones(len(v))
    for s in(-1,1): q=np.linalg.norm(v-surf(L,s*ex,ey),axis=1); w=np.minimum(w,np.clip((q-er*1.15)/(er*1.3),0,1))
    if H['nose']: q=np.linalg.norm(v-(surf(L,0,H['nose'][2]) if H['nose'][2] is not None else onhead(L,(0,-.16,1.1))),axis=1); w=np.minimum(w,np.clip(.25+(q-.12)/.5,.25,1))
    if n in('raven','duck','flamingo'): w=np.where((v[:,2]>.92)|((m.C[0][:,0]>.88)&(n=='duck')&(v[:,2]>.8)),0,w)
    if n=='pig': w=w*.35
    if n=='tortoise': w=w*.45
    m.M[0][:,3]=w
    if H['nose']:
        c,r,y=H['nose']
        if y is None: p=onhead(L,(0,-.16,1.1)); 
        else: p=surf(L,0,y)
        m.ball(p,r,Mat(c,.35,0,0),n=12,sc=(1.25,.88,.7))
        if H['mouth']: y0=p[1]-r*.9; pts=[surf(L,x,y0-.05-.09*math.sin(min(1,abs(x)/.2)*math.pi)*.8+.03*(abs(x)/.2)**2,.004) for x in np.linspace(-.21,.21,17)]; m.tube(pts,.013,THREAD,n=5); m.tube([p+[0,-r*.5,0],surf(L,0,y0-.05,.004)],.012,THREAD,n=5)
    if n=='pig': [m.ball(surf(L,s*.12,-.17,.004),.055,Mat('#9c5148',.7),n=8,sc=(.8,1.2,.4)) for s in(-1,1)]; m.tube([surf(L,x,-.50-.05*math.cos(x*8),.004) for x in np.linspace(-.18,.18,9)],.013,THREAD,n=5)
    if n in('hare','otter','mouse','lion'): [m.tube([surf(L,s*.26,-.22+j*.05,.0),surf(L,s*.30,-.21+j*.06,.10)+np.array([s*.18,j*.02,0]),np.array([s*.95,-.18+j*.14,.66])],.0055,Mat('#efe7da' if n!='mouse' else '#5b626a',.6),n=4) for s in(-1,1) for j in(-1,0,1)]
    if H['brow']:
        ex,ey,er=H['eye']; [m.tube([surf(L,s*(ex-.13),ey+er+.09,.012),surf(L,s*ex,ey+er+.14,.012),surf(L,s*(ex+.13),ey+er+.09,.012)],[.018,.028,.016],Mat(H['brow'],.95),n=6) for s in(-1,1)]
    if n!='lion' and n!='sheep' and n!='hedgehog': stitch(m,[onhead(L,(0,math.sin(a),math.cos(a)),.003) for a in np.linspace(.62,1.5,14)],7)
    if n=='hare': stitch(m,[surf(L,x,.30+.22*math.sin((x-.44)*5),.003) for x in np.linspace(.26,.62,8)],5,.010); m.box(tuple(surf(L,-.40,.52,.0)),(.20,.17,.02),Mat('#5f7fa6',.95,0,6*0),b=.01,rot=(-.55,-.35,.15))
    if n=='tortoise': # half-moon glasses
        for s in(-1,1): c=surf(L,s*.34,.02,.10); m.tube([c+np.array([math.cos(a)*.19,math.sin(a)*.17,0]) for a in np.linspace(0,6.283,20)],.014,GOLD,n=5,caps=False)
        m.tube([surf(L,-.16,.02,.10),surf(L,0,.06,.10),surf(L,.16,.02,.10)],.012,GOLD,n=5)
    if n=='flamingo': m.tube([np.array([math.cos(a)*.62,-.86+.06*math.sin(a*2),math.sin(a)*.5]) for a in np.linspace(0,6.283,24)],.09,Mat('#f4f0e6',.95),n=8,caps=False)
    if n=='lion': [m.ball(surf(L,s*x,y,.0),.018,THREAD,n=5) for s in(-1,1) for x,y in((.22,-.24),(.30,-.20),(.29,-.30))]
    put('head_'+n,m,(15000,2600,520)); e=Mesh(); eyes(H,e); put('eyes_'+n,e,(9999,160))
if not sys.argv[1:] or 'body' in sys.argv[1:]:
    W='#ffffff'; suit=lambda L,**k: soft(L,k=6,rough=.9,**k)
    # torso, in overalls the colour of the team (white here, dyed in the game)
    T=[E((0,-.10,0),(.82,.98,.66),W),E((0,.55,0),(.62,.40,.50),W),E((0,-.62,.06),(.86,.56,.68),W)]; m=suit(T); m.tube([np.array([math.cos(a)*.44,.92,math.sin(a)*.38]) for a in np.linspace(0,6.283,26)],.10,Mat('#f5f5f0',.95),n=9,caps=False)
    f=lambda x,y,l=.0: surf(T,x,y,l); m.tube([f(0,y,.006) for y in np.linspace(.80,-.72,16)],.016,CHROME,n=5); m.box(tuple(f(0,.70,.03)),(.05,.10,.02),GOLD,b=.01); 
    for s in(-1,1): stitch(m,[f(s*.40,y,.004) for y in np.linspace(.62,-.8,14)],12,.010,Mat('#d8d3c4',.9)); m.tube([f(s*.20,-.36,.006),f(s*.58,-.32,.0)],.014,THREAD,n=5)
    m.box(tuple(f(.42,.30,.012)),(.26,.18,.02),Mat('#f58a72',.9),b=.01,rot=(-.1,.55,0)); m.tube([np.array([math.cos(a)*.80,-.44,math.sin(a)*.66]) for a in np.linspace(0,6.283,30)],.055,Mat('#3a2a20',.7),n=7,caps=False); m.box((0,-.44,.70),(.16,.13,.04),GOLD,b=.02); put('torso',m,(9000,1500,300))
    A=[C((0,0,0),(0,-1.02,.06),.27,.22,W)]; m=suit(A); m.tube([np.array([math.cos(a)*.215,-1.05,math.sin(a)*.215+.06]) for a in np.linspace(0,6.283,18)],.055,Mat('#f5f5f0',.95),n=7,caps=False); put('arm',m,(3200,600,130))
    H=[E((0,-.12,.03),(.26,.27,.24),W),E((.17,-.04,.12),(.11,.14,.11),W,None,.06)]; m=soft(H,k=5); m.M[0][:,3]=.6; [stitch(m,[surf(H,x,-.26,.003),surf(H,x,-.14,.003)],2,.010) for x in(-.09,.02,.12)]; put('paw',m,(1800,360,90))
    G=[C((0,0,0),(0,-.86,.0),.34,.27,W),]; m=suit(G); put('leg',m,(2200,420,110)); G=[E((0,-.12,.18),(.31,.24,.46),W)]; m=soft(G,k=5); m.M[0][:,3]=.6; [m.ball((x,-.13+y,.63),.065 if y<0 else .045,Mat('#e0a99a',.95),n=7,sc=(1,1,.4)) for x,y in((0,-.03),(-.13,.09),(0,.12),(.13,.09))]; put('foot',m,(2000,360,90))
    # helmets: a bowl with an open face, ear gaps, goggles pushed up or worn
    V=[];n1,n2=26,56; 
    def shell(r): 
        P=[]
        for i in range(n1+1):
            row=[]
            for j in range(n2+1):
                q=j/n2*2*math.pi; fr=.5+.5*math.cos(q); low=2.02-1.02*fr**3.0; a=low*i/n1; row.append((math.sin(a)*math.sin(q)*r*1.06,math.cos(a)*r*1.0+.06,math.sin(a)*math.cos(q)*r-.05))
            P.append(row)
        return np.array(P)
    m=Mesh(); o=shell(1.10); i=shell(1.02); m.out(o,Mat('#ffffff',.18,0,8),ce=(0,.06,-.05)); m.out(i,LEATH,inside=True,ce=(0,.06,-.05)); m.tube(o[-1][:-1],.045,RUB,n=6,caps=False); m.grid([o[-1],i[-1]],RUB)
    # stripe and strap
    for w,c in((.17,'#f5f5f0'),(.09,'#2b2f36')): m.out(ce=(0,.06,-.05),P=[[(x,math.cos(a)*(1.108+.003*(w<.1))+.06,math.sin(a)*(1.108+.003*(w<.1))-.05) for x in np.linspace(w,-w,5)] for a in np.linspace(.98,-1.9,30)],mat=Mat(c,.25))
    put('helmet',m,(9000,1300,320)); m=Mesh()
    def gog(z,y,t,mm):
        for s in(-1,1):
            c=np.array([s*.33,y,z]); R=rotm(t,s*.30,0); ring=lambda r,d:[(R@np.array([math.cos(a)*r*1.12,math.sin(a)*r*.92,d]))+c for a in np.linspace(0,6.283,26)]; mm.out(ce=c-R@np.array([0,0,.3]),mat=RUB,P=[ring(.27,0),ring(.29,.05),ring(.245,.09),ring(.225,.05)]); mm.tube(ring(.262,.07),.022,CHROME,n=6,caps=False); mm.out(ce=c-R@np.array([0,0,.3]),mat=Mat('#3a4348',.05,.6,0),P=[ring(.24,.07),ring(.12,.085),ring(.001,.09)])
        mm.tube([(-.08,y,z+.06),(.08,y,z+.06)],.035,RUB,n=6); a=np.linspace(.62,5.66,24); mm.out(ce=(0,y,0),mat=LEATH,P=[[(math.sin(q)*1.16,y+.06*k-.02,math.cos(q)*1.10-.05) for q in a] for k in(-1,1)])
    gog(.93,.50,-.52,m); put('goggles',m,(9999,700,160)); m=Mesh(); gog(1.0,.14,0,m); put('goggleson',m,(9999,700,160))
    # Tobias's shell, a flat cap, a scarf
    SH=[E((0,.0,-.55),(.98,1.16,.52),'#6d5a34')]; m=soft(SH,k=5); m.M[0][:,3]=.1; [m.ball(np.array([d[0]*.96,d[1]*1.14,-.55+d[2]*.51]),.20,Mat('#8a7340' if i%2 else '#a08a52',.9),n=8,sc=(1,1,.35)) for i,d in enumerate(dirs(34)) if d[2]<-.25]; m.tube([np.array([math.cos(a)*1.0,math.sin(a)*1.18,-.50]) for a in np.linspace(0,6.283,30)],.10,Mat('#c9b27a',.95),n=8,caps=False); put('shell',m,(5000,800,200))
    CP=[E((0,.80,-.05),(1.02,.34,.98),'#7b6a55'),E((0,.66,.80),(.62,.10,.42),'#6b5a47',(.18,0,0),.06)]; m=soft(CP,k=6); m.ball((0,1.14,-.05),.07,Mat('#5b4c3c',.9),n=8); put('cap',m,(4000,600,160))
    SC=[C((math.cos(a)*.52,.86+.05*math.sin(a*2),math.sin(a)*.44),(math.cos(a+.42)*.52,.86+.05*math.sin(a*2+.84),math.sin(a+.42)*.44),.17,.17,'#f58a72',.05) for a in np.arange(0,6.283,.42)]+[C((.22,.78,.46),(.34,.10,.74),.16,.19,'#f58a72',.05),C((.30,.40,.68),(.335,.28,.71),.195,.195,'#f5f5f0',.02)]; m=soft(SC,k=6); put('scarf',m,(4200,700,160))
if not sys.argv[1:]: pk.save('/home/claude/vr74/public/assets/plush.bin')
