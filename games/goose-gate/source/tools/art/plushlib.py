# Goose Gate. Produced by Jack Orville Rose Jr. Sews the plush cast: soft stuffed shapes blended together, button eyes, felt beaks, stitches and hats. All original.
from kit import *; from skimage.measure import marching_cubes
def h(c): return np.array(hexc(c))
def E(c,r,col,rot=None,k=.12): return ('e',np.array(c,float),np.array(r if np.ndim(r) else (r,)*3,float),h(col),None if rot is None else rotm(*rot),k)
def C(a,b,ra,rb,col,k=.10): return ('c',np.array(a,float),np.array(b,float),h(col),(ra,rb),k)
def both(p):
    q=list(p)
    if p[0]=='e': q[1]=p[1]*[-1,1,1]; q[4]=None if p[4] is None else np.diag([-1,1,1])@p[4]@np.diag([-1,1,1])
    else: q[1]=p[1]*[-1,1,1]; q[2]=p[2]*[-1,1,1]
    return [p,tuple(q)]
def sdf(P,p):
    if p[0]=='e': q=P-p[1]; q=q if p[4] is None else q@p[4]; k0=np.linalg.norm(q/p[2],axis=-1); k1=np.linalg.norm(q/p[2]**2,axis=-1); return k0*(k0-1)/np.maximum(k1,1e-6)
    a,b=p[1],p[2]; ab=b-a; t=np.clip(((P-a)@ab)/(ab@ab),0,1); return np.linalg.norm(P-a-t[...,None]*ab,axis=-1)-(p[4][0]+(p[4][1]-p[4][0])*t)
def field(P,L):
    d=np.full(P.shape[:-1],9.); col=np.zeros(P.shape)
    for p in L: e=sdf(P,p); k=p[5]; u=np.clip(.5+.5*(d-e)/k,0,1); d=d*(1-u)+e*u-k*u*(1-u); w=np.clip(.5+(u-.5)*6,0,1); col=col*(1-w[...,None])+p[3]*w[...,None]
    return d,col
def soft(L,res=.045,rough=.95,k=5,lump=.012,fur=1.):
    lo=np.min([(p[1]-np.max(p[2]) if p[0]=='e' else np.minimum(p[1],p[2])-max(p[4])) for p in L],0)-.14; hi=np.max([(p[1]+np.max(p[2]) if p[0]=='e' else np.maximum(p[1],p[2])+max(p[4])) for p in L],0)+.14; n=np.ceil((hi-lo)/res).astype(int); G=np.stack(np.meshgrid(*[lo[i]+np.arange(n[i])*res for i in range(3)],indexing='ij'),-1); d,_=field(G,L); d+=lump*np.sin(G[...,0]*7.1+1)*np.sin(G[...,1]*6.3)*np.sin(G[...,2]*6.7+2)
    V,F,_,_=marching_cubes(d,0); V=V*res+lo; e=.004; g=np.stack([field(V+np.eye(3)[i]*e,L)[0]-field(V-np.eye(3)[i]*e,L)[0] for i in range(3)],1); N=g/np.linalg.norm(g,axis=1,keepdims=True); _,c=field(V,L); m=Mesh(); fn=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); F=F if (fn*N[F[:,0]]).sum()>0 else F[:,::-1]; m.add(V,F,Mat('#ffffff',rough,0,k,fur),N=N); m.C=[np.concatenate([c,np.ones((len(c),1))],1)]; return m
BTN=Mat('#0c0a0b',.08,0,7); THREAD=Mat('#2a1c16',.9); SHINE=Mat('#ffffff',.2,0,0,.6); FELT=lambda c:Mat(c,.95,0,12)
def stitch(m,pts,n,r=.014,mat=THREAD):
    P=np.array(pts,float); s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]; f=lambda t:np.array([np.interp(t*s[-1],s,P[:,i]) for i in range(3)])
    for i in range(n): m.tube([f((i+.15)/n),f((i+.72)/n)],r,mat,n=5)
def ray(L,o,d,far=3.,lift=0): # from outside toward o
    o=np.array(o,float); d=np.array(d,float); d/=np.linalg.norm(d); t=np.linspace(far,0,900); P=o+d*t[:,None]; v,_=field(P,L); i=int(np.argmax(v<0)); return P[i]+d*lift
def turn(m): # z forward becomes x forward
    for i in range(len(m.V)): m.V[i]=m.V[i][:,[2,1,0]]*[1,1,-1]; m.N[i]=m.N[i][:,[2,1,0]]*[1,1,-1]
    return m
def eye(m,p,d,r): d=np.array(d,float); d/=np.linalg.norm(d); m.ball(p-d*r*.25,r,BTN,n=12); m.ball(p+d*r*.62+np.array([0,r*.42,0]),r*.24,SHINE,n=5)
def thin(m,n):
    a=m.arr(); o=Mesh()
    if len(a[5])>n: a=decimate(a,n/len(a[5]))
    V,N,U,Cc,M,F=a; o.V=[V];o.N=[N];o.U=[U];o.C=[Cc];o.M=[M];o.F=[F];o.n=len(V); return o
# ------------------------------------------------ the geese
LOOKS=[dict(top='#f4f1e9',low='#f7f4ec',wing='#efebe0',tip='#dcd6c8',beak='#ee8a2a'),dict(top='#8d939b',low='#e9e6de',wing='#7d838c',tip='#5f656e',beak='#d9762a')]
def goose_parts(q,res=.045):
    c=LOOKS[q]; R={}; B=[E((0,1.72,-.15),(1.12,1.0,1.50),c['top']),E((0,1.78,.72),(.92,.92,.92),c['top']),E((0,1.42,.12),(.98,.82,1.35),c['low'],None,.10),C((0,2.10,-1.25),(0,2.72,-2.05),.55,.16,c['top']),C((.28,2.05,-1.2),(.36,2.52,-1.95),.36,.10,c['tip'],.06),C((-.28,2.05,-1.2),(-.36,2.52,-1.95),.36,.10,c['tip'],.06),C((0,2.1,.85),(0,2.62,1.0),.62,.48,c['top'],.18)]
    m=soft(B,res); stitch(m,[ray(B,(0,1.7,0),(0,math.cos(a),math.sin(a)),lift=.004) for a in np.linspace(-.9,.55,16)],9); R['body']=turn(m)
    H=[C((0,-.15,-.05),(0,1.30,.22),.47,.35,c['top'],.12),E((0,1.72,.42),(.49,.45,.60),c['top'],None,.18)]; 
    if q: H+=[E((.30,1.60,.46),(.22,.24,.34),'#e9e6de',(0,.3,0),.05),E((-.30,1.60,.46),(.22,.24,.34),'#e9e6de',(0,-.3,0),.05)]
    m=soft(H,res*.9); bk=[C((0,1.70,.88),(0,1.60,1.42),.25,.185,c['beak'],.08),E((0,1.79,1.0),(.20,.16,.28),c['beak'],None,.08)]; b=soft(bk,.045,k=5,fur=.12); m.merge(b); 
    m.tube([ray(bk,(0,1.62,z),(s,-.12,0),1,.004) for s,zs in((1,np.linspace(.95,1.52,8)),) for z in zs]+[ray(bk,(0,1.62,z),(-1,-.12,0),1,.004) for z in np.linspace(1.52,.95,8)],.014,THREAD,n=5); [m.ball(ray(bk,(0,1.72,1.34),(s*.8,.7,.2),1,.0),.026,THREAD,n=5) for s in(-1,1)]
    for s in(-1,1): d=(s*.86,.22,.42); p=ray(H,(0,1.74,.46),d,2); eye(m,p,d,.105); m.tube([ray(H,(0,1.74,.46),(s*.86,.22+.32,.42+z),2,.012) for z in(-.34,-.1,.16)],[.02,.034,.02],Mat('#6d6a63' if not q else '#3c4148',.95),n=6)
    stitch(m,[ray(H,(0,1.6,.3),(0,math.cos(a),math.sin(a)),2,.004) for a in np.linspace(-1.2,.7,10)],6); R['neck']=turn(m)
    W=[E((.10,-.18,-.62),(.20,.64,1.20),c['wing'],None,.08)]+[C((.14,-.05-.20*i,-1.2),(.12,-.12-.24*i,-1.92+.16*i),.21,.12,c['tip'] if i%2 else c['wing'],.05) for i in range(4)]; m=soft(W,res); stitch(m,[ray(W,(.1,-.2,z),(1,0,0),1,.004) for z in np.linspace(.35,-1.4,8)],6); R['wing']=turn(m)
    L=[C((0,.05,0),(0,-.62,0),.17,.13,c['beak'],.06),E((0,-.76,.24),(.40,.11,.50),c['beak'],None,.10),C((0,-.76,.2),(.32,-.80,.74),.10,.09,c['beak'],.06),C((0,-.76,.2),(-.32,-.80,.74),.10,.09,c['beak'],.06),C((0,-.76,.2),(0,-.80,.82),.10,.09,c['beak'],.06)]; R['leg']=turn(soft(L,.045,k=5,fur=.12)); return R
def whole(q,sc=1): # one still goose, for signs and the float
    P=goose_parts(q,.075); m=Mesh(); m.merge(P['body']); m.merge(P['neck'],off=(.98,2.42,0)); m.merge(P['wing'],off=(.35,2.15,-.98)); m.merge(P['wing'],off=(.35,2.15,.98),sc=(1,1,-1)); return m
def biggoose():
    m=whole(0); R=Mesh(); a=m.arr(); a[4][:,3]=np.where(np.round(a[4][:,2]*16)==5,0,a[4][:,3]); a[4][:,2]=np.where(np.round(a[4][:,2]*16)==5,12/16,a[4][:,2]); R.V=[a[0]*.92];R.N=[a[1]];R.U=[a[2]];R.C=[a[3]];R.M=[a[4]];R.F=[a[5]];R.n=len(a[0]); R=thin(R,15000)
    R.tube([(.98+math.cos(t)*.50,2.42+.10*math.sin(t),math.sin(t)*.50) for t in np.linspace(0,6.283,26)],.15,FELT('#d8332a'),n=9,caps=False)
    for s in(-1,1): R.ball((1.52,2.36,s*.34),.32,FELT('#d8332a'),n=9,sc=(.45,.8,1.1))
    R.ball((1.60,2.36,0),.15,FELT('#ffe14d'),n=8); return R
def fowl(body,belly,head,beak,wing,sc=1,hat=None,res=.05): # ducks: the worried family
    B=[E((0,.95,-.05),(.78,.72,1.0),body),E((0,.80,.15),(.68,.60,.85),belly,None,.08),C((0,1.25,-.8),(0,1.62,-1.25),.34,.10,body),C((0,1.3,.52),(0,1.75,.62),.40,.34,body,.12),E((0,2.02,.66),(.45,.43,.47),head,None,.12)]; m=soft(B,res); bk=[E((0,1.92,1.14),(.24,.075,.26),beak,(.1,0,0),.05),E((0,1.86,1.09),(.20,.06,.2),beak,None,.04)]; m.merge(soft(bk,.04,k=5,fur=.1)); 
    for s in(-1,1): d=(s*.62,.22,.66); eye(m,ray(B,(0,2.04,.66),d,2),d,.095); W=[E((s*.72,1.02,-.18),(.15,.44,.72),wing,None,.05),C((s*.74,1.06,-.7),(s*.70,1.10,-1.05),.18,.07,wing,.06)]; m.merge(soft(W,res)); g=[C((s*.30,.4,.05),(s*.30,.14,.05),.10,.09,beak,.05),E((s*.30,.08,.24),(.22,.08,.32),beak,None,.08)]; m.merge(soft(g,.05,k=5,fur=.1))
    if hat=='bonnet': S=[E((0,2.16,.54),(.54,.46,.50),'#e98aa0'),E((0,2.06,.78),(.60,.52,.13),'#f5f5f0',(.12,0,0),.04)]; q=soft(S,.05,k=12,fur=0); m.merge(q); m.tube([(-.42,1.86,.72),(-.2,1.62,.92),(0,1.58,.98),(.2,1.62,.92),(.42,1.86,.72)],.045,FELT('#e98aa0'),n=6)
    if hat=='cap': S=[E((0,2.38,.56),(.50,.20,.50),'#6d5a45'),E((0,2.30,.98),(.34,.06,.24),'#5f4d3a',(.15,0,0),.05)]; m.merge(soft(S,.05,k=12,fur=0)); m.tube([(math.cos(a)*.44,1.52+.04*math.sin(a*2),.60+math.sin(a)*.42) for a in np.linspace(0,6.283,20)],.10,FELT('#3f7f86'),n=8,caps=False)
    if hat=='bow': [m.ball((s*.14,2.46,.60),.15,FELT('#ffe14d'),n=7,sc=(1.1,.8,.5)) for s in(-1,1)]
    return turn(m)
# ------------------------------------------------ drivers and market folk
def animal(k):
    F=dict(cat=('#e2a25c','#f6e6cc'),fox=('#d9702e','#f6ead8'),badger=('#efece6','#efece6'),pig=('#eeb0a6','#f6cdc4'),mole=('#5b5560','#8b8390'),rabbit=('#b99572','#f1e3c8'),bear=('#8a5a36','#d9b48a'),sheep=('#efe9dc','#574c4a'),hedgehog=('#e7cfa6','#e7cfa6'))[k]; a,b=F; L=[E((0,0,0),(1.02,.94,.94),a)]; nose=('#2a1a18',.12)
    ear=lambda x,y,z,r,rz=0,c=a,i=b: [q for p in(E((x,y,z),r,c,(0,0,rz),.06),E((x,y,z+r[2]*.7),(r[0]*.55,r[1]*.6,r[2]*.5),i,(0,0,rz),.03)) for q in both(p)]
    if k in('cat','fox'): L+=[q for q in both(C((.58,.55,0),(.80,1.18,-.05),.32,.05,a,.06))]+[q for q in both(C((.60,.62,.12),(.78,1.02,.06),.17,.03,b,.03))]
    if k=='cat': L+=[E((.18,-.24,.76),(.25,.20,.20),b),E((-.18,-.24,.76),(.25,.20,.20),b)]+[E((x,.62,.60),(.07,.24,.18),'#b9763a',None,.04) for x in(-.22,0,.22)]
    if k=='fox': L+=[E((s*.42,.40,.62),(.30,.34,.34),'#c85f22',None,.10) for s in(-1,1)]+[C((s*.66,.72,-.05),(s*1.02,1.42,-.18),.34,.10,'#3a2418',.05) for s in(-1,1)]+[C((0,-.2,.6),(0,-.26,1.25),.34,.11,b,.12),E((.5,-.2,.5),(.32,.3,.3),b),E((-.5,-.2,.5),(.32,.3,.3),b)]
    if k=='badger': L+=[C((0,-.18,.66),(0,-.24,1.10),.30,.17,b,.12)]+ear(.68,.62,0,(.19,.19,.10),0,'#3a3a40')+[E((s*.40,.12,.46),(.20,.76,.50),'#2e2e34',(0,s*.1,-s*.12),.04) for s in(-1,1)]
    if k=='pig': L+=[E((0,-.16,.88),(.34,.27,.20),'#e6968d',None,.05)]+both(C((.56,.70,.05),(.80,.98,.24),.22,.06,'#e39c92',.06)); nose=None
    if k=='mole': L+=[C((0,-.12,.7),(0,-.14,1.25),.30,.16,'#e8a79c',.10)]; nose=('#d98579',.13)
    if k=='rabbit': L+=both(C((.30,.70,-.05),(.44,1.85,-.2),.19,.17,a,.08))+[E((s*.17,-.24,.76),(.24,.19,.20),b) for s in(-1,1)]
    if k=='bear': L+=ear(.70,.70,0,(.28,.28,.14))+[E((0,-.22,.76),(.40,.32,.30),b)]
    if k=='sheep': L+=[E((0,-.12,.56),(.52,.62,.44),b,None,.05)]+both(E((.92,.12,.05),(.32,.15,.12),b,(0,0,-.4),.05))+[E(d*[.74,.74,.70]+np.array([0,.08,-.12]),.34,'#f3eee2',None,.06) for d in dirs(40) if d[2]<.42 and d[1]>-.55]
    if k=='hedgehog': L+=[C((0,-.14,.66),(0,-.16,1.14),.30,.12,a,.12)]+[C(d*.74+np.array([0,0,-.04]),d*1.30+np.array([0,.04,-.24]),.17,.02,'#5d4433' if i%2 else '#7c5f49',.05) for i,d in enumerate(dirs(56)) if d[2]<.28 and d[1]>-.5]
    return L,nose
COAT=dict(cat='#3f7f86',fox='#4b6b3a',badger='#4a5f86',pig='#f2efe4',mole='#e8791f',rabbit='#c23b2c',bear='#7a3f2a',sheep='#5a88a8',hedgehog='#8a3a55'); _c={}
def driver(k,n=2600,stand=0):
    if (k,stand) in _c: return _c[(k,stand)]
    L,nose=animal(k); m=soft(L,.085); e=.30 if k!='sheep' else .24
    for s in(-1,1): d=(s*e,.13,.95); eye(m,ray(L,(0,0,0),d,2.2),d,.135)
    if nose: p=ray(L,(0,-.16 if k!='bear' else -.10,0),(0,0,1),2.4); m.ball(p,nose[1],Mat(nose[0],.35),n=8,sc=(1.2,.9,.7))
    if k=='pig': [m.ball(ray(L,(s*.12,-.16,0),(0,0,1),2.4),.055,Mat('#9c5148',.7),n=6) for s in(-1,1)]
    c=COAT[k]; B=[E((0,-1.55,-.05),(.78,.85,.62),c),E((0,-2.05,.02),(.80,.55,.66),c)]+(both(C((.72,-1.15,.05),(.52,-1.55,.95),.25,.20,c)) if not stand else both(C((.74,-1.15,.05),(1.0,-1.95,.35),.25,.20,c))); b=soft(B,.09,k=12,fur=0); m.merge(b); fur=animal(k)[0][0][3]; fc='#%02x%02x%02x'%tuple(int(v*255) for v in fur); [m.ball((s*(.52 if not stand else 1.02),-1.58 if not stand else -2.1,1.05 if not stand else .42),.23,Mat(fc,.95,0,5,.5),n=7) for s in(-1,1)]; m.tube([(math.cos(a)*.46,-.86,math.sin(a)*.42) for a in np.linspace(0,6.283,16)],.13,FELT('#f5f5f0'),n=7,caps=False)
    if stand: [m.merge(soft([C((s*.36,-2.3,0),(s*.36,-2.95,0),.30,.26,'#4a4038'),E((s*.36,-3.05,.14),(.30,.18,.44),fc)],.10,k=5,fur=.4)) for s in(-1,1)]
    if k in('pig',) : m.merge(soft([E((0,.92,-.05),(.66,.20,.62),'#fbf8f0'),E((0,1.30,-.05),(.74,.42,.70),'#fbf8f0')],.10,k=12,fur=0))
    if k=='badger': m.merge(soft([E((0,.72,-.05),(1.02,.36,.98),'#7b6a55'),E((0,.62,.82),(.62,.10,.40),'#6b5a47',(.18,0,0),.06)],.10,k=12,fur=0))
    if k=='mole': o=np.array([[(math.sin(a)*math.sin(q)*1.12,math.cos(a)*1.05+.1,math.sin(a)*math.cos(q)*1.12) for q in np.linspace(0,6.283,20)] for a in np.linspace(0,1.25,7)]); m.out(o,Mat('#ffd21f',.35),ce=(0,0,0)); m.tube(o[-1],.06,Mat('#ffd21f',.35),n=5)
    r=thin(turn(m),n); _c[(k,stand)]=r; return r
# ------------------------------------------------ small things
def loaf(m,c,s,flat=0):
    c=np.array(c,float); cr=Mat('#b9722c',.6); 
    if flat: ext(m,[(math.cos(a)*s*.95,math.sin(a)*s*.58+ (.02*s)) for a in np.linspace(0,6.283,18)[:-1]],.008,cr,b=.002,z=c[2],off=(c[0],c[1],0)); [ext(m,[(x-.05*s,-.3*s),(x+.05*s,-.3*s),(x+.22*s,.36*s),(x+.12*s,.36*s)],.012,Mat('#f0d9a4',.8),b=.001,z=c[2],off=(c[0],c[1],0)) for x in(-.5*s,-.1*s,.3*s)]; return
    m.ball(c,s,cr,n=14,sc=(1,.52,.56)); [m.tube([(c[0]+x*s+.10*s*t,c[1]+s*.52*math.sqrt(max(0,1-(x+.1*t)**2-(t*.7)**2))+.005,c[2]+t*.36*s) for t in np.linspace(-1,1,7)],[.01*s,.05*s,.07*s,.08*s,.07*s,.05*s,.01*s],Mat('#f0d9a4',.85),n=6) for x in(-.5,-.17,.17,.5)]
def cabbage(m,c,r):
    c=np.array(c,float); m.ball(c,r*.86,Mat('#a9c67a',.6),n=8)
    for i in range(6): a=i*1.047; d=np.array([math.cos(a),.25,math.sin(a)]); m.ball(c+d*r*.32-np.array([0,r*.12,0]),r*.78,Mat('#6f9a45' if i%2 else '#7fab52',.6),n=6,sc=(1,.9,1))
def helmet(m,c,r): o=np.array([[(math.sin(a)*math.sin(q)*r*1.06,math.cos(a)*r,math.sin(a)*math.cos(q)*r) for q in np.linspace(0,6.283,20)] for a in np.linspace(0,1.45,8)])+np.array(c); m.out(o,PAINT(),ce=c); m.tube(o[-1],.012,RUB,n=5)
def fishmark(m,c,s,side): ext(m,[(math.cos(a)*s*.62,math.sin(a)*s*.34) for a in np.linspace(.45,5.83,18)]+[(s*.98,-s*.36),(s*.86,0),(s*.98,s*.36)],.01,Mat('#3f7f86',.5),b=.002,z=c[2],off=(c[0],c[1],0)); m.ball((c[0]-s*.36,c[1]+s*.06,c[2]+side*.008),s*.05,CREAM,n=5)
