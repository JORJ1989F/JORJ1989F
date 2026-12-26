# Crumpet Squadron. Produced by Jack Orville Rose Jr. Sculpts the cast: blended shapes, one mesh per material, packed small.
# gcc -O3 -ffast-math -shared -fPIC -o /tmp/sdf.so sdf.c -lm && python3 sculpt.py ../models [name ...]
import numpy as np, ctypes as C, sys, json, struct, pyfqmr # pip install pyfqmr
L=C.CDLL('/tmp/sdf.so'); fp=C.POINTER(C.c_float); ip=C.POINTER(C.c_int)
def F(a): return a.ctypes.data_as(fp)
def I(a): return a.ctypes.data_as(ip)
def rot(x=0,y=0,z=0):
    cx,sx,cy,sy,cz,sz=np.cos(x),np.sin(x),np.cos(y),np.sin(y),np.cos(z),np.sin(z)
    return np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])@np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]])@np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]])
class Part:
    def __init__(s,col,rough=.6,metal=0,h=.05): s.p=[];s.c=[col];s.rough=rough;s.metal=metal;s.h=h;s.keep=None;s.soft=False
    def add(s,t,a,b,r,k=.08,op=0,R=None,col=None,bias=0):
        ci=0
        if col is not None:
            if col not in s.c: s.c.append(col)
            ci=s.c.index(col)
        m=(np.eye(3) if R is None else np.array(R).T).ravel(); s.p.append([t,op,k,ci,ci,bias,*a,*b,*r,*m]); return s
    def ell(s,c,r,**k): return s.add(0,c,(0,0,0),(r,r,r) if np.isscalar(r) else r,**k)
    def cone(s,a,b,r0,r1,**k): return s.add(1,a,b,(r0,r1,0),**k)
    def box(s,c,r,rd=.05,**k): return s.add(2,c,(rd,0,0),r,**k)
    def tor(s,c,R0,r1,**k): return s.add(3,c,(0,0,0),(R0,r1,0),**k)
    def both(s,f): f(1); f(-1); return s
    def path(s,P,R,**k):
        for i in range(len(P)-1): s.cone(P[i],P[i+1],R[i] if not np.isscalar(R) else R,R[i+1] if not np.isscalar(R) else R,**k)
        return s
class Model:
    def __init__(s): s.parts=[];s.meta={}
    def part(s,col,rough=.6,metal=0,h=.05): p=Part(col,rough,metal,h); s.parts.append(p); return p
    def bake(s,scale=1):
        V=[];N_=[];COL=[];IX=[];off=0; s.parts=[p for p in s.parts if any(q[1]==0 for q in p.p)]
        allp=np.array([q for p in s.parts for q in p.p if q[1]!=2],np.float32)
        for p in s.parts:
            A=np.array(p.p,np.float32); u=A[A[:,1]==0]
            ex=[]
            for q in u:
                t=int(q[0]); a=q[6:9]; b=q[9:12]; r=q[12:15]
                if t==1: ex+= [a-r[0],a+r[0],b-r[1],b+r[1]]
                elif t==3: R=q[15:24].reshape(3,3); e=np.abs(R.T)@np.array([r[0]+r[1],r[1],r[0]+r[1]]); ex+=[a-e,a+e]
                else: R=q[15:24].reshape(3,3); e=np.abs(R.T)@r; ex+=[a-e,a+e]
            ex=np.array(ex); lo=(ex.min(0)-p.h*2.5).astype(np.float32); hi=ex.max(0)+p.h*2.5; n=np.ceil((hi-lo)/p.h).astype(np.int32)+1
            mv=400000; vo=np.zeros((mv,3),np.float32); no=np.zeros((mv,3),np.float32); co=np.zeros(mv,np.int32); bi=np.zeros((mv,4),np.int32); bw=np.zeros((mv,4),np.float32); ao=np.zeros(mv,np.float32); ix=np.zeros(mv*6,np.int32); ni=C.c_int(0)
            nv=L.mesh(F(A),len(A),F(lo),I(n),C.c_float(p.h),C.c_float(.1),F(vo),F(no),I(co),I(bi),F(bw),F(ao),mv,I(ix),mv*6,C.byref(ni))
            assert nv>0,(nv,n)
            tri=ix[:ni.value].reshape(-1,3)[:,::-1]; many=len(p.c)>1; sm=pyfqmr.Simplify(); sm.setMesh(vo[:nv].astype(np.float64),tri); sm.simplify_mesh(target_count=int(len(tri)*(p.keep or (.6 if many else .3))),aggressiveness=3,preserve_border=True,verbose=False); v2,f2,_=sm.getMesh()
            nv=len(v2); vo[:nv]=v2; ix=f2.astype(np.int32).ravel(); ni=C.c_int(len(ix)); cc=np.zeros(1,np.int32); b4=np.zeros(4,np.int32); w4=np.zeros(4,np.float32); a1=np.zeros(1,np.float32); qv=np.zeros(3,np.float32); qn=np.zeros(3,np.float32)
            for i in range(nv):
                qv[:]=vo[i]; L.snap(F(A),len(A),F(qv),F(qn)); 
                if np.abs(qv-vo[i]).max()<p.h*.6: vo[i]=qv
                no[i]=qn; L.attrs(F(A),len(A),F(vo[i]),F(no[i]),C.c_float(.07),I(cc),I(b4),F(w4),F(a1)); co[i]=cc[0]; ao[i]=a1[0]; bi[i]=b4; bw[i]=w4
            q=np.zeros(3,np.float32); cc=np.zeros(1,np.int32); a1=np.zeros(1,np.float32); b4=np.zeros(4,np.int32); w4=np.zeros(4,np.float32)
            for i in range(nv):
                L.attrs(F(allp),len(allp),F(vo[i]),F(no[i]),C.c_float(.1),I(cc),I(b4),F(w4),F(a1)); ao[i]=min(ao[i],a1[0])
            pal=np.array([[(c>>16)&255,(c>>8)&255,c&255] for c in p.c],np.float32); cv=pal[co[:nv]] if not p.soft else (pal[np.minimum(bi[:nv],len(pal)-1)]*bw[:nv,:,None]).sum(1)
            COL.append(np.concatenate([cv,np.full((nv,1),p.rough*255),np.full((nv,1),p.metal*255),(ao[:nv,None]*.75+.25)*255],1)); V.append(vo[:nv].copy()); N_.append(no[:nv].copy()); IX.append(ix[:ni.value]+off); off+=nv
        V=np.concatenate(V)*scale;N_=np.concatenate(N_);COL=np.clip(np.concatenate(COL),0,255).astype(np.uint8);IX=np.concatenate(IX).astype(np.uint32)
        c=(V.max(0)+V.min(0))/2; e=np.abs(V-c).max()
        small=len(V)<65536; head=json.dumps(dict(small=small,nv=len(V),ni=len(IX),c=[round(float(x),4) for x in c],e=round(float(e),5),meta=s.meta)).encode(); head+=b' '*((4-(len(head)+4)%4)%4)
        pos=np.zeros((len(V),4),np.int16); pos[:,:3]=np.round((V-c)/e*32767); nr=np.zeros((len(V),4),np.int8); nr[:,:3]=np.round(N_*127); c2=np.zeros((len(V),8),np.uint8); c2[:,:6]=COL
        return struct.pack('<I',len(head))+head+pos.tobytes()+nr.tobytes()+c2.tobytes()+(IX.astype(np.uint16) if small else IX).tobytes()
P=np.pi
# ---- faces look along +x. Eyes are listed in meta and drawn as separate glossy balls by the game.
def face(o):
    g=o.get; M=Model(); sk=g('skin',0xe8b48e); red=g('red',0xd98468); s=M.part(sk,.52,0,g('h',.042)); s.soft=True; s.keep=.42
    hw=g('w',1.); jw=g('jaw',(.72,.6,.66)); jy=g('jy',-.55); jx=g('jx',.16)
    s.ell((-.06,.28,0),(.98,1.0,.9*hw),k=.2); s.ell((jx,jy,0),jw,k=.35)
    ck=g('cheek',.3); cx,cy,cz=g('cp',(.62,-.2,.46)); s.both(lambda z:s.ell((cx,cy,z*cz*hw),ck,k=.22,col=g('cheekc',red),bias=-.12))
    s.ell((.72,.42,0),(.24,.13,.52*hw),k=.18) # brow ridge
    s.both(lambda z:s.ell((.86,.16,z*.34*hw),(.2,.2,.21),k=.08,op=1)) # sockets
    n=g('nose',dict(l=.45,r=.2,y=0,w=.13)); ny=n['y']
    s.cone((.78,.3+ny,0),(.86+n['l'],-.02+ny+n.get('up',0),0),n['w'],n['r'],k=.12,col=n.get('c',red),bias=-.05)
    s.both(lambda z:s.ell((.84+n['l']*.62,-.06+ny+n.get('up',0)*.7,z*n['r']*.85),n['r']*.62,k=.07,col=n.get('c',red),bias=-.03))
    er=g('ear',.24); s.both(lambda z:(s.ell((-.1,.12,z*(.9*hw+er*.25)),(er*.75,er*1.2,er*.42),k=.08,R=rot(0,z*-.5,0),col=red,bias=-.02),s.ell((-.02,.12,z*(.9*hw+er*.48)),(er*.4,er*.8,er*.3),k=.05,op=1)))
    my=g('my',-.5); mw=g('mw',.36); mo=g('mouth','smile'); mx=g('mx',.84)
    if mo=='smile': 
        pts=[(mx-.12*(t*t),my+.16*t*t,t*mw) for t in np.linspace(-1,1,9)]; s2=pts
        for a,b in zip(s2[:-1],s2[1:]): s.cone(a,b,.045,.045,k=.03,op=1)
        s.ell((mx-.02,my-.14,0),(.12,.08,mw*.62),k=.1,col=g('lip',red),bias=.02)
    elif mo=='grin':
        s.ell((mx,my,0),(.3,.17,mw),k=.05,op=1); te=M.part(0xf4efe2,.25,0,.035); te.box((mx-.16,my+.04,0),(.09,.09,mw*.8),.05); gk=g('gap'); 
        if gk: te.box((mx-.05,my+.04,0),(.12,.14,gk),.01,op=1,k=.01)
        ton=M.part(0x7a2a28,.4,0,.04); ton.ell((mx-.2,my-.06,0),(.13,.09,mw*.7))
    elif mo=='frown':
        pts=[(mx-.1*(t*t),my-.16*t*t,t*mw) for t in np.linspace(-1,1,9)]
        for a,b in zip(pts[:-1],pts[1:]): s.cone(a,b,.045,.045,k=.03,op=1)
        s.ell((mx-.02,my-.15,0),(.13,.09,mw*.7),k=.1,col=g('lip',red),bias=.02)
    elif mo=='lips':
        s.ell((mx-.1,my,0),(.16,.16,.26),k=.1); q=M.part(g('lip',0xb5243a),.28,0,.03); q.both(lambda z:q.ell((mx+.03,my+.05,z*.09),(.1,.055,.14),k=.05)); q.both(lambda z:q.cone((mx+.02,my+.03,z*.1),(mx-.08,my+.015,z*.29),.045,.012,k=.04)); q.ell((mx+.03,my-.06,0),(.11,.06,.15),k=.03)
    s.cone((-.1,-.7,0),(-.18,-1.55,0),g('neck',.42),g('neck',.42)*1.1,k=.15)
    if g('chin'): s.ell((jx+jw[0]*.75,jy-jw[1]*.45,0),g('chin'),k=.15)
    if g('chins'): 
        for i in range(g('chins')): s.tor((jx-.05,jy-jw[1]*.55-i*.2,0),jw[2]*.72+i*.08,.17,k=.12,R=rot(0,0,.12))
    ey=g('eye',.185); M.meta=dict(eyes=[[.80+g('ex',0),.17,.34*hw,ey],[.80+g('ex',0),.17,-.34*hw,ey]],iris=g('iris',0x4a6a8a),lid=g('lid',.25),skin=sk,angry=g('angry',0))
    # coat
    ct=M.part(g('coat',0x5a3a24),.7,0,.07); sw=g('sh',1.); ct.ell((-.2,-2.1,0),(.95*sw,.75,1.5*sw),k=.2); ct.both(lambda z:ct.cone((-.2,-1.95,z*1.15*sw),(-.12,-2.7,z*1.55*sw),.5,.45,k=.2)); ct.box((-.2,-3.1,0),(2,.45,3),.02,op=1,k=.02); ct.cone((-.12,-1.3,0),(-.1,-2,0),.45,.5,op=1,k=.1)
    fl=M.part(g('fleece',0xe9dcc0),.95,0,.06)
    for i in range(16):
        a=i/16*2*P; fl.ell((-.14+.62*np.cos(a),-1.52-.16*np.cos(a),.72*np.sin(a)),(.24,.25,.24),k=.12)
    M.o=o; return M
def scarf(M,c,c2=None,knot=True):
    p=M.part(c,.85,0,.05)
    p.tor((-.1,-1.22,0),.55,.2,k=.08,R=rot(0,0,-.14)); p.tor((-.12,-1.42,0),.6,.17,k=.08,R=rot(.05,0,-.1))
    if knot: p.ell((.5,-1.42,.12),(.18,.2,.2),k=.08); p.box((.62,-1.9,.24),(.06,.45,.17),.05,R=rot(.1,0,.12),k=.08)
def helmet(M,c=0x5b3820,flap=True,strap=True,ear=True,w=1.,goggles=0x2a2220,lens=0x9fd0d8,up=True,rim=0xb98a3a):
    p=M.part(c,.55,0,.048); p.ell((-.12,.36,0),(1.04,1.05,.99*w),k=.05); p.ell((1.02,.02,0),(.86,.62 if up else .5,1.3),op=1,k=.06); p.box((.2,-.95,0),(2,.55,2),.05,op=1,k=.1)
    if flap: p.both(lambda z:p.ell((-.05,-.12,z*.93*w),(.3,.52,.14),k=.1))
    if ear: p.both(lambda z:p.tor((-.05,.08,z*1.03*w),.17,.05,k=.05,R=rot(P/2,0,0)))
    s=M.part(0x3a2415,.6,0,.05)
    if strap: s.both(lambda z:s.path([(.0,-.42,z*.86*w),(.12,-.86,z*.62*w),(.26,-1.12,z*.2*w),(.27,-1.13,0)],.05,k=.03))
    if goggles is not None: gog(M,goggles,lens,(.79,.86) if up else (.93,.17),w,rim,tilt=.75 if up else 0)
def gog(M,c,lens,at,w,rim,tilt):
    x,y=at; b=M.part(c,.6,0,.045); r=M.part(rim,.3,.9,.034); l=M.part(lens,.06,0,.045)
    for z in(1,-1):
        R=rot(0,0,tilt)@rot(0,z*-.22,0)@rot(0,0,P/2); b.tor((x-.03,y,z*.36*w),.235,.075,R=R,k=.04); r.tor((x+.02,y+.01,z*.36*w),.225,.04,R=R,k=.02); l.ell((x-.02,y,z*.36*w),(.21,.07,.21),R=R,k=.02)
    b.cone((x+.02,y,-.12),(x+.02,y,.12),.05,.05,k=.03); b.path([(x-.02,y,.58*w),(.3,y*.9+.04,.98*w),(-.4,y*.75,1.02*w),(-1.02,y*.55,.55*w),(-1.14,y*.5,0),(-1.02,y*.55,-.55*w),(-.4,y*.75,-1.02*w),(.3,y*.9+.04,-.98*w),(x-.02,y,-.58*w)],.06,k=.04)
def brows(M,c,t=.07,a=0,y=.5,w=.2,x=.92,z=.35,bush=1):
    p=M.part(c,.9,0,.04)
    for s in(1,-1): p.path([(x-.04,y+a*.5,s*(z+w)),(x+.03,y+.04,s*z),(x+.05,y-a*.5,s*(z-w))],[t*.6,t,t*.9],k=.05)
    return p
def hair(M,c,L_,r=.16,rough=.75,h=.05):
    p=M.part(c,rough,0,h)
    for q in L_: p.ell(q[:3],q[3] if len(q)>3 else r,k=.12)
    return p
def tache(M,c,style,y=-.24,x=.98,s=1.):
    p=M.part(c,.8,0,.042)
    if style=='walrus':
        for z in(1,-1):
            for i in range(5): u=i/4; p.cone((x-.02-u*.1,y+.03,z*(.03+u*.42)*s),(x-.05-u*.16,y-.36*s-.1*u,z*(.08+u*.52)*s),.13*s,.045,k=.07)
    if style=='curl':
        for z in(1,-1): p.path([(x,y,z*.03),(x+.02,y-.08*s,z*.3*s),(x-.08,y-.05*s,z*.62*s),(x-.14,y+.14*s,z*.86*s),(x-.12,y+.36*s,z*.84*s),(x-.08,y+.40*s,z*.68*s)],[.12*s,.14*s,.11*s,.075*s,.05*s,.03*s],k=.05)
    if style=='spike':
        for z in(1,-1): p.path([(x,y,z*.03),(x,y-.02,z*.4*s),(x-.1,y+.18*s,z*1.0*s),(x-.2,y+.62*s,z*1.42*s)],[.09*s,.1*s,.06*s,.02],k=.04)
    if style=='pencil':
        for z in(1,-1): p.path([(x+.02,y-.03,z*.05),(x-.02,y-.02,z*.3*s),(x-.12,y+.08*s,z*.5*s)],[.03,.04,.012],k=.02)
    return p
def rnd(seed): return np.random.RandomState(seed)
# ---- the cast: plush toys, all of them. Rough 1.0 marks cloth that grows fuzz in the game.
FUZZ=1.0; DARK=0x241814
def stitch(M,P,c=0x3a2a22,r=.02,gap=.55):
    q=M.part(c,.7,0,.024); P=[np.array(v,float) for v in P]; D=[0]
    for i in range(1,len(P)): D.append(D[-1]+np.linalg.norm(P[i]-P[i-1]))
    n=max(2,int(D[-1]/.13)); at=lambda d:(lambda i:P[i]+(P[i+1]-P[i])*((d-D[i])/(D[i+1]-D[i]+1e-9)))(min(len(P)-2,int(np.searchsorted(D,d,'right')-1)))
    for i in range(n): u=D[-1]*i/n; q.cone(tuple(at(u)),tuple(at(min(D[-1],u+D[-1]/n*gap))),r,r,k=.012)
    return q
def beast(o):
    g=o.get; M=Model(); fur=g('fur',0xc08a50); lite=g('lite',0xf0dcb8); inner=g('inner',0xe8a898); s=M.part(fur,FUZZ,0,g('h',.044)); s.soft=True; s.keep=.45; hw=g('w',1.)
    H=g('head',(.98,1.0,.94)); s.ell((-.06,.28,0),(H[0],H[1],H[2]*hw),k=.2); ch=g('cheek',.42); s.both(lambda z:s.ell((.34,-.28,z*.5*hw),(ch*1.05,ch,ch),k=.3,col=g('cheekc',fur)))
    s.ell((.70,.46,0),(.22,.14,.5*hw),k=.2,col=g('brow',fur))
    mz=g('muz','bear'); mc=g('mc',(.72,-.24,0)); mr=g('mr',(.44,.34,.42)); nose=g('nose',DARK); np_=g('np',None); my=g('my',None)
    if mz in('bear','cat','pig'):
        if mz=='cat': s.both(lambda z:s.ell((mc[0],mc[1],z*.2),(mr[0],mr[1],mr[2]*.72),k=.07,col=lite)); s.ell((mc[0]-.12,mc[1]-.3,0),(.3,.2,.24),k=.12,col=lite)
        else: s.ell(mc,mr,k=.12,col=lite)
    if mz=='long': s.cone((.25,mc[1]+.14,0),(mc[0],mc[1],0),mr[1]*1.35,mr[1],k=.25,col=g('bridge',fur)); s.ell((mc[0]+.03,mc[1]-.03,0),(mr[0]*.62,mr[1]*1.03,mr[2]),k=.12,col=lite)
    if mz=='cone': s.cone((.3,-.12,0),(mc[0],mc[1],0),.5,mr[1],k=.25,col=lite)
    tip=np.array(g('tip',(mc[0]+mr[0]*.93,mc[1]+mr[1]*.42,0)),float)
    if nose is not None and mz!='beak':
        n=M.part(nose,.22,0,.03); nr=g('nr',(.12,.11,.17))
        if g('ntype','ball')=='ball': n.ell(tuple(tip),nr,k=.03)
        else: n.both(lambda z:n.ell(tuple(tip+np.array([0,.03,z*.07])),(nr[0],nr[1]*.8,nr[2]*.62),k=.06)); n.ell(tuple(tip-np.array([.01,.06,0])),(nr[0]*.8,nr[1]*.7,nr[2]*.4),k=.06)
    if g('mouth',True) and mz in('bear','cat','long','cone'):
        def on(y,z): # where the muzzle's front is
            c=np.array(mc,float)+(np.array([.03,-.03,0]) if mz=='long' else 0); r=np.array([mr[0]*.62 if mz=='long' else mr[0],mr[1],mr[2]*(1.12 if mz=='cat' else 1.)]); q=1-((y-c[1])/r[1])**2-((z)/r[2])**2; return (c[0]+r[0]*np.sqrt(max(.02,q))+.012,y,z)
        y0=tip[1]-.06; y1=mc[1]-mr[1]*.36; mw=mr[2]*g('smile',.62); up=g('up',.16); m=M.part(g('thread',DARK),.7,0,.026)
        if mz!='cone': m.path([on(y,0) for y in np.linspace(y0,y1,5)],.026,k=.012); m.both(lambda z:m.path([on(y1-.05*np.sin(t*P)+up*t*t,z*mw*t) for t in np.linspace(0,1,8)],.026,k=.012))
        if g('tongue'): t=M.part(0xe0687a,.8,0,.03); q=on(y1-.1,0); t.ell((q[0]-.02,y1-.16,.05),(.06,.13,.1),k=.04)
        if g('teeth'): t=M.part(0xfaf6ea,.4,0,.026); q=on(y1-.06,0); [t.box((q[0]-.02,y1-.13,z*.055),(.035,.09,.048),.015) for z in(1,-1)]
        if g('fangs'): t=M.part(0xfaf6ea,.4,0,.026); t.both(lambda z:t.cone((on(y1,z*mw*.7)[0]-.03,y1+.02,z*mw*.7),(on(y1,z*mw*.7)[0]-.03,y1-.15,z*mw*.7),.05,.01))
    s.both(lambda z:s.ell((.86+g('ex',0),.17+g('ey',0),z*g('ez',.34)*hw),(.17,.2,.21),k=.07,op=1))
    er=g('ear','round'); e=M.part(fur,FUZZ,0,.045); e.soft=True; ec=g('earc',fur); 
    if er=='round': R0=g('er',.36); ex,ey,ez=g('ep',(-.18,1.08,.68)); e.both(lambda z:(e.ell((ex,ey,z*ez*hw),(R0*.55,R0,R0),R=rot(z*-.3,0,0),k=.04,col=ec),e.ell((ex+R0*.42,ey+.02,z*ez*hw),(R0*.34,R0*.66,R0*.66),R=rot(z*-.3,0,0),k=.03,col=inner)))
    if er=='point': L_=g('el',.72); e.both(lambda z:(e.cone((-.1,.86,z*.56*hw),(-.12,.98+L_,z*(.62+g('es',.1))*hw),.33,.06,k=.08,col=ec),e.cone((.08,.94,z*.57*hw),(.04,.86+L_*.9,z*(.62+g('es',.1))*hw),.2,.04,k=.03,col=inner)))
    if er=='flop': L_=g('el',1.05); e.both(lambda z:(e.path([(-.1,.96,z*.6*hw),(-.02,.92,z*1.0*hw),(.06,.45,z*1.18*hw),(.1,.98-L_,z*1.16*hw)],[.16,.22,.26,.24],k=.1,col=ec)))
    if er=='mule': L_=g('el',1.0); e.both(lambda z:(e.path([(-.2,.9,z*.5*hw),(-.26,1.3,z*.78*hw),(-.3,1.0+L_,z*(.86+g('es',.0))*hw)],[.17,.25,.07],k=.08,col=ec),e.path([(-.04,1.1,z*.6*hw),(-.06,1.35,z*.79*hw),(-.16,.86+L_,z*(.85+g('es',.0))*hw)],[.07,.14,.04],k=.05,col=inner)))
    if g('seam',True): c=g('seamc',0x000000) or ((fur>>1)&0x7f7f7f); stitch(M,[(-.06+(H[0]+.012)*np.cos(a),.28+(H[1]+.012)*np.sin(a),0) for a in np.linspace(g('s0',.62),2.6,18)],c,.018)
    s.cone((-.1,-.6,0),(-.16,-1.5,0),g('neck',.5),g('neck',.5)*1.1,k=.2)
    ey_=g('eye',.18); M.meta=dict(eyes=[[.83+g('ex',0),.17+g('ey',0),g('ez',.34)*hw,ey_],[.83+g('ex',0),.17+g('ey',0),-g('ez',.34)*hw,ey_]],iris=g('iris',0x8a5a2a),lid=g('lid',.2),skin=g('lidc',g('brow',fur)),angry=g('angry',0),toy=1)
    ct=M.part(g('coat',0x5a3a24),.8,0,.07); sw=g('sh',1.); ct.ell((-.2,-2.1,0),(.95*sw,.75,1.5*sw),k=.2); ct.both(lambda z:ct.cone((-.2,-1.95,z*1.15*sw),(-.12,-2.7,z*1.55*sw),.5,.45,k=.2)); ct.box((-.2,-3.1,0),(2,.45,3),.02,op=1,k=.02); ct.cone((-.12,-1.3,0),(-.1,-2,0),.45,.5,op=1,k=.1)
    if g('collar',True):
        fl=M.part(g('fleece',0xe9dcc0),FUZZ,0,.06)
        for i in range(16): a=i/16*2*P; fl.ell((-.14+.62*np.cos(a),-1.52-.16*np.cos(a),.72*np.sin(a)),(.24,.25,.24),k=.12)
    return M
def tag(M,z=1,at=(-.3,.86,.86)): # the washing label
    t=M.part(0xfaf6ee,.8,0,.03); t.box((at[0],at[1],z*at[2]),(.13,.02,.2),.01,R=rot(z*-.5,.3,0)); r=M.part(0xd8302a,.8,0,.025); r.box((at[0]+.04,at[1]+.022,z*at[2]),(.05,.012,.08),.01,R=rot(z*-.5,.3,0))
def patch(M,at,R,c,sz=(.05,.17,.2)): # a mended bit
    p=M.part(c,.95,0,.03); p.box(at,sz,.04,R=R,k=.02); q=M.part(0x2a1c16,.7,0,.022); A=np.array(R)
    for u,v,du,dv in [(-1,0,0,1),(1,0,0,1),(0,-1,1,0),(0,1,1,0)]:
        for t in(-.6,0,.6): y=(u*1.0+du*t)*sz[1]; w=(v*1.0+dv*t)*sz[2]; a=np.array([sz[0]*.9,y-(abs(u))*.045*np.sign(u) if u else y,w-(abs(v))*.045*np.sign(v) if v else w]); b=np.array([sz[0]*.5,y+(abs(u))*.05*np.sign(u) if u else y,w+(abs(v))*.05*np.sign(v) if v else w]); q.cone(tuple(np.array(at)+A@a),tuple(np.array(at)+A@b),.016,.016)
def tuft(M,c,L_,h=.045):
    p=M.part(c,FUZZ,0,h)
    for a,b,r0,r1 in L_: p.cone(a,b,r0,r1,k=.08)
    return p
def whisk(M,c=0xf6f0e4,x=.98,y=-.24): 
    p=M.part(c,.6,0,.022); p.both(lambda z:[p.cone((x-.06,y+.05*i,z*.3),(x-.02-.1*abs(i),y+.17*i-.04,z*1.12),.016,.006) for i in(-1,0,1)])
def barnaby(): # a teddy bear
    M=beast(dict(fur=0xd09a52,lite=0xf4dfb4,inner=0xeec48a,ear='round',er=.37,muz='bear',iris=0x7a4a1c,cheek=.44,coat=0x6b4428,tongue=1,smile=.7,up=.2)); helmet(M,0x6d4426); scarf(M,0xc9302c); brows(M,0x8a5a26,.05,-.06,y=.56); patch(M,(.42,-.36,.86),rot(0,-1.15,0),0x5a86b0,(.05,.15,.17)); tag(M,1,(-.2,1.44,.74)); return M
def dot(): # a spotty dog
    sp=0x2a2422; M=beast(dict(fur=0xf6f1e6,lite=0xfdf9f0,ear='flop',earc=sp,el=1.15,muz='bear',mr=(.5,.34,.4),mc=(.76,-.22,0),nr=(.14,.12,.2),iris=0x4a86a8,cheek=.36,lid=.25,coat=0x31465e,sh=.88,neck=.42,tongue=1,seamc=0xb8a890)); s=M.parts[0]
    for c,r in [((.62,.42,-.42),(.4,.36,.34)),((.45,-.42,.7),(.2,.22,.2)),((-.2,.1,.95),(.3,.3,.2)),((.1,.95,.2),(.3,.25,.28)),((.5,.72,.5),(.14,.14,.14)),((.35,-.5,-.72),(.16,.15,.15)),((-.4,.4,-.95),(.3,.3,.2))]: s.ell(c,r,op=2,col=sp)
    helmet(M,0x3a4a5a,w=.96); scarf(M,0xf0c23a); brows(M,0x4a3a34,.04,.05,y=.56); return M
def pemberton(): # an owl with tenure
    M=beast(dict(fur=0x8a6e54,lite=0xeadcc0,muz='beak',ear=None,mouth=False,cheek=.4,iris=0xe8a020,eye=.235,ex=.0,ez=.36,lid=.42,brow=0x8a6e54,coat=0x4e5a3c,fleece=0xd8c8a8)); s=M.parts[0]
    s.both(lambda z:s.ell((.62,.1,z*.38),(.36,.46,.42),k=.1,col=0xf0e4cc)); b=M.part(0xe0a030,.35,0,.035); b.path([(.92,.08,0),(1.18,-.02,0),(1.24,-.26,0)],[.13,.12,.03],k=.05); f=tuft(M,0xf4f0e8,[((.7+.05*i,.4+.12*i,z*(.24+.18*i)),(.62-.02*i,.62+.18*i,z*(.42+.24*i)),.13,.04) for i in range(4) for z in(1,-1)])
    helmet(M,0x7a5a38,goggles=0x4a3a2c); scarf(M,0x3d6b4a); w=tuft(M,0xf4f0e8,[((1.0,-.2,z*.08),(.96-.05*i,-.5-.05*i,z*(.12+.14*i)),.11,.03) for i in range(4) for z in(1,-1)]); 
    return M
def sparks(): # a hedgehog, permanently surprised
    M=beast(dict(fur=0xf0d2a4,lite=0xfbeccc,ear='round',er=.24,ep=(-.02,.72,.86),inner=0xd89a7a,muz='cone',mc=(1.12,-.2,0),mr=(.3,.17,.17),tip=(1.3,-.15,0),nr=(.13,.12,.14),iris=0x3a2414,eye=.19,cheek=.4,lid=.12,coat=0x86532a,seam=False)); r=rnd(5); p=M.part(0x7a5436,FUZZ,0,.05); p.ell((-.34,.42,0),(.98,.98,1.0))
    for i in range(120):
        a=r.uniform(-1.9,1.9); e=r.uniform(-.7,1.45); d=np.array([-np.cos(a)*np.cos(e),np.sin(e),np.sin(a)*np.cos(e)]); 
        if d[0]>.5: continue
        q=np.array([-.3,.4,0])+d*.95; p.cone(tuple(q),tuple(q+d*r.uniform(.34,.55)+np.array([-.14,.05,0])),.12,.015,k=.03)
    t=M.part(0xe8c890,FUZZ,0,.05)
    m=M.part(DARK,.7,0,.026); m.both(lambda z:m.path([(1.1,-.38,0),(1.02,-.44,z*.1),(.9,-.42,z*.22),(.8,-.34,z*.32)],.026)); gog(M,0x2d2a2a,0xf0b84a,(.72,.86),.92,0xb98a3a,.75); scarf(M,0x2f7fb0); brows(M,0x5a3a22,.055,-.08,y=.55); return M
def capit(M,c,band,badge,big=1.,w=1.):
    p=M.part(c,.75,0,.055); p.ell((-.12,1.02,0),(1.15*big,.34,1.1*big*w),k=.1,R=rot(0,0,.12)); p.cone((-.06,.72,0),(-.06,.9,0),.95*w,1.0*w,k=.1); p.box((0,.1,0),(3,.52,3),.02,op=1,k=.03)
    b=M.part(band,.7,0,.05); b.tor((-.05,.74,0),.93*w,.1,k=.05,R=rot(0,0,.03))
    v=M.part(0x17130f,.2,0,.045); v.ell((.86,.66,0),(.42,.05,.66*w),R=rot(0,0,-.38),k=.03); g=M.part(badge,.3,.9,.035); g.ell((1.04,1.0,0),(.06,.17,.17)); g.both(lambda z:g.ell((1.0,.98,z*.24),(.04,.08,.16),R=rot(z*.3,0,0),k=.05)); return p
def marmalade(): # a ginger cat in charge of everything
    st=0xb8581c; M=beast(dict(fur=0xe8923a,lite=0xfbecd0,ear='point',el=.56,es=.24,muz='cat',mc=(.74,-.28,0),mr=(.4,.3,.36),nose=0xe07a7a,nr=(.09,.08,.12),iris=0x6aa83a,cheek=.5,lid=.42,w=1.08,h=.048,coat=0x5a5636,fleece=0x5a5636,sh=1.12,angry=.15,up=-.02,seam=False)); s=M.parts[0]
    for z in(1,-1):
        for i in range(3): s.cone((.5-.1*i,-.12-.16*i,z*(.78+.05*i)),(-.2,-.05-.2*i,z*1.05),.05,.07,op=2,col=st)
    capit(M,0x5f5a38,0x7a2a22,0xe0b04a,1.05,1.08); tache(M,0xfbf0dc,'curl',y=-.3,x=1.12,s=1.0); brows(M,0xb8581c,.1,.12,y=.55); e=M.part(0xe8923a,FUZZ,0,.045); e.soft=True; e.both(lambda z:(e.cone((-.35,1.0,z*.86),(-.42,1.72,z*1.12),.3,.05,k=.06),e.cone((-.2,1.05,z*.88),(-.3,1.6,z*1.1),.17,.03,k=.03,col=0xf0b0a0)))
    t=M.part(0xf0e8d6,.8,0,.05); t.tor((-.1,-1.18,0),.6,.16,R=rot(0,0,-.12)); t2=M.part(0x7a2a22,.7,0,.05); t2.box((.62,-1.62,0),(.07,.36,.14),.05,R=rot(0,0,.1)); return M
def pip(): # a mouse who would rather not
    M=beast(dict(fur=0xa8a4a0,lite=0xe4dcd4,inner=0xf0b0b0,ear='round',er=.62,ep=(-.2,1.12,.92),muz='cone',mc=(1.2,-.18,0),mr=(.3,.15,.15),tip=(1.36,-.12,0),nose=0xe87a8a,nr=(.12,.11,.13),w=.86,cheek=.32,iris=0x2a1a14,eye=.225,lid=.0,neck=.3,sh=.66,coat=0x6a2f3c)); helmet(M,0x8a2f34,w=.86,goggles=0x30262a,lens=0xb0e0a0,ear=False); scarf(M,0x7ac070); brows(M,0x5a5450,.04,-.28,y=.64); whisk(M,0xf6f0e4,1.12,-.2); t=M.part(0xfaf6ea,.4,0,.026); [t.box((1.06,-.42,z*.05),(.03,.1,.045),.012) for z in(1,-1)]; e=M.part(0xa8a4a0,FUZZ,0,.045); e.soft=True; e.both(lambda z:(e.ell((-.3,1.28,z*.92),(.26,.62,.62),R=rot(z*-.35,0,0)),e.ell((-.12,1.3,z*.94),(.17,.44,.44),R=rot(z*-.35,0,0),col=0xf0b0b0))); return M
def hilda(): # a sheep with weather in it
    M=beast(dict(fur=0x4a4048,lite=0x5a4e56,ear=None,muz='bear',mr=(.42,.36,.36),mc=(.72,-.26,0),nose=0xd8a0a8,nr=(.1,.08,.16),iris=0x9a50e0,lid=.25,cheek=.34,w=.92,angry=.25,thread=0xe0d0d8,seam=False,coat=0xe8e4da,fleece=0xf4f2f6)); r=rnd(5); p=M.part(0xf4f2f6,FUZZ,0,.055)
    for i in range(110):
        a=r.uniform(-2.3,2.3); e=r.uniform(-.5,1.45); d=np.array([-np.cos(a)*np.cos(e)*.9,np.sin(e),np.sin(a)*np.cos(e)])
        if d[0]>.5 and d[1]<.72: continue
        p.ell(tuple(np.array([-.14,.34,0])+d*r.uniform(1.0,1.26)),r.uniform(.2,.3),k=.04)
    e=M.part(0x4a4048,FUZZ,0,.045); e.soft=True; e.both(lambda z:(e.cone((.05,.42,z*1.0),(.1,.12,z*1.62),.2,.13,k=.05),e.cone((.18,.4,z*1.05),(.22,.16,z*1.55),.1,.06,k=.03,col=0xd8a0a8)))
    w=M.part(0x7a50c8,FUZZ,0,.05); [w.ell((.62-.24*i,1.12+.17*i-.03*i*i,.28+.05*i),.24,k=.05) for i in range(5)]; gog(M,0x3a3a44,0xb060ff,(.93,.17),1.,0xc08a3a,0); M.meta['eyes']=[]; brows(M,0xf4f2f6,.09,.24,y=.56); z_=M.part(0xf6d030,.3,.4,.035); z_.path([(.86,1.1,-.5),(.92,.92,-.42),(.9,.92,-.56),(.98,.7,-.46)],[.05,.05,.05,.01],k=.01); return M
def ditto(): # a ferret, or possibly the other ferret
    M=beast(dict(fur=0xc8a070,lite=0xf8ecd4,ear='round',er=.27,ep=(-.1,.98,.74),muz='bear',mr=(.44,.28,.32),mc=(.8,-.26,0),nose=0x7a4a44,nr=(.12,.1,.13),w=.88,head=(.98,.98,.94),cheek=.3,iris=0x2a4a2a,lid=.42,brow=0x4a3224,coat=0x2f4a3a,neck=.42)); s=M.parts[0]; s.both(lambda z:s.ell((.78,.2,z*.32),(.34,.26,.3),op=2,col=0x4a3224)); helmet(M,0x2f4a3a,w=.92,goggles=0x1e2420,lens=0xf0d060); scarf(M,0xe07a2a); brows(M,0xf8ecd4,.05,.06,y=.52,w=.24); tache(M,0x2e1c14,'pencil',y=-.22,x=1.2,s=.9); whisk(M,0xf6f0e4,1.1,-.24); return M
def bruno(): # a pig who cooks
    M=beast(dict(fur=0xf0a8a0,lite=0xf6bcb2,inner=0xd87a7c,ear=None,muz='pig',mr=(.34,.28,.36),mc=(.86,-.12,0),nose=None,mouth=False,w=1.14,cheek=.56,iris=0x3a6a9a,lid=.28,neck=.62,sh=1.2,ex=-.02,coat=0xf0ece2,fleece=0xf0ece2,seam=False)); s=M.parts[0]; n_=M.part(0xf4b4ac,.8,0,.035); n_.cone((.9,-.12,0),(1.3,-.1,0),.3,.29,k=.05); n_.box((1.55,-.1,0),(.2,.5,.5),.02,op=1,k=.05); n_.both(lambda z:n_.ell((1.36,-.09,z*.12),(.1,.1,.055),k=.03,op=1)); s.tor((-.02,-.86,0),.72,.2,k=.12,R=rot(0,0,.14))
    e=M.part(0xf0a8a0,FUZZ,0,.045); e.soft=True; e.both(lambda z:(e.path([(-.05,.95,z*.72),(.22,1.02,z*1.02),(.46,.66,z*1.16)],[.24,.26,.07],k=.08)))
    m=M.part(0x7a2a30,.7,0,.028); m.both(lambda z:m.path([(1.06,-.56,0),(1.02,-.6,z*.14),(.9,-.54,z*.32),(.78,-.4,z*.5)],.03,k=.012)); h=M.part(0xfbf8f0,.85,0,.06); h.cone((-.1,.82,0),(-.14,1.4,0),.92,.9,k=.1); 
    for i in range(9): a=i/9*2*P; h.ell((-.16+.68*np.cos(a),1.76+.1*np.sin(a*3),.74*np.sin(a)),(.5,.46,.5),k=.14)
    h.ell((-.16,1.98,0),(.78,.5,.78),k=.15); h.box((0,.0,0),(3,.72,3),.02,op=1,k=.03); tache(M,0x2a1a12,'curl',y=-.42,x=1.12,s=.7); brows(M,0x8a3a34,.08,-.08,y=.56); s=M.part(0xd8302c,.8,0,.05); s.tor((-.08,-1.3,0),.68,.16,R=rot(0,0,-.14)); s.ell((.66,-1.45,0),(.16,.18,.18),k=.08); return M
def loopita(): # a poodle who has seen Paris
    pk=0xf4c4d4; M=beast(dict(fur=0xf8e4ea,lite=0xfff4f4,ear=None,muz='long',mc=(1.14,-.24,0),mr=(.36,.2,.2),tip=(1.36,-.12,0),nose=0x3a1c26,nr=(.11,.1,.13),w=.9,cheek=.28,iris=0x2a9a8a,lid=.42,neck=.34,sh=.84,seam=False,coat=0x7a1f4a,fleece=pk,angry=.12)); r=rnd(7); p=M.part(pk,FUZZ,0,.055)
    for i in range(70): 
        d=r.normal(size=3); d/=np.linalg.norm(d); p.ell(tuple(np.array([-.3,1.35,0])+d*np.array([.5,.42,.52])),r.uniform(.2,.3),k=.04)
    for z in(1,-1):
        for i in range(34): d=r.normal(size=3); d/=np.linalg.norm(d); p.ell(tuple(np.array([-.14,-.18,z*1.2])+d*np.array([.24,.5,.2])),r.uniform(.17,.25),k=.04)
    for i in range(16): d=r.normal(size=3); d/=np.linalg.norm(d); p.ell(tuple(np.array([.95,-.56,0])+d*np.array([.1,.1,.12])),.13,k=.05)
    t=M.part(0xf2c23a,.3,.9,.035); t.tor((-.1,.92,0),.66,.06,R=rot(0,0,.3)); j=M.part(0xe03a5a,.2,0,.035); j.ell((.52,1.12,0),(.09,.15,.11)); f=M.part(0xc02a5c,.85,0,.045)
    for i in range(3): f.path([(-.7,1.6,.1*(i-1)),(-.95-.1*i,2.1,.2*(i-1)),(-1.4-.1*i,2.45-.1*i,.4*(i-1))],[.05,.17,.05],k=.06)
    l=M.part(0x2a1218,.7,0,.022); l.both(lambda z:[l.cone((.98,.28,z*(.36+.07*i)),(1.12,.44+.02*i,z*(.4+.1*i)),.018,.006) for i in range(3)]); brows(M,0xe89ab4,.045,.14,y=.56,w=.24); scarf(M,0xc02a5c,knot=False); return M
def otto(): # the big grey wolf
    M=beast(dict(fur=0x6e6c78,lite=0xc8c4c4,inner=0x3a2e38,ear=None,muz='long',mc=(1.12,-.3,0),mr=(.42,.24,.27),tip=(1.4,-.13,0),nose=0x141014,nr=(.13,.11,.16),fangs=1,up=.06,w=1.0,cheek=.4,iris=0xd89a20,lid=.5,angry=.4,neck=.56,sh=1.18,coat=0x2a2430,fleece=0x8a1f26,seam=False)); f=tuft(M,0xc8c4c4,[((.1,-.2-.18*i,z*.86),(-.2-.05*i,-.42-.24*i,z*(1.28-.06*i)),.2,.03) for i in range(4) for z in(1,-1)]); capit(M,0x2a2430,0x8a1f26,0xe6b648,1.12,.98); e=M.part(0x6e6c78,FUZZ,0,.045); e.soft=True; e.both(lambda z:(e.cone((-.4,.95,z*.86),(-.5,1.95,z*1.06),.3,.04,k=.06),e.cone((-.24,1.05,z*.88),(-.4,1.8,z*1.05),.16,.02,k=.03,col=0x3a2e38)))
    tache(M,0x34303c,'spike',y=-.3,x=1.3,s=.95); brows(M,0x34303c,.09,.3,y=.52); m=M.part(0xe6b648,.25,.95,.035); m.tor((1.0,.17,.34),.24,.035,R=rot(0,0,P/2)); x=M.part(0x3a6a9a,.4,.5,.04); x.ell((.8,-1.95,.25),(.08,.2,.2)); g=M.part(0xe6b648,.3,.9,.045); g.both(lambda z:g.ell((-.2,-1.66,z*1.35),(.42,.1,.36),R=rot(z*-.35,0,0))); return M
def hat(M,c,band,brim=1.7,h=.9,r=.95,w=1.,curl=.35,crease=True,tilt=.08):
    p=M.part(c,.85,0,.055); R=rot(0,0,tilt); p.cone((-.1,.8,0),(-.16,.8+h,0),r*w,r*.82*w,k=.12); p.ell((-.12,.78,0),(brim*1.02,.09,brim*w),k=.12,R=R)
    if curl: p.both(lambda z:p.ell((-.12,.80+curl*.42,z*brim*w*.86),(brim*.8,.09,brim*.36),R=rot(z*-.85,0,tilt),k=.16))
    if crease: p.both(lambda z:p.ell((.42,.72+h,z*.52*w),(.34,.3,.16),op=1,k=.2))
    p.box((0,.12,0),(3,.52,3),.02,op=1,k=.03); b=M.part(band,.6,0,.05); b.tor((-.1,.98,0),r*.95*w,.1,k=.05,R=rot(0,0,tilt*.5)); return p
def mallow(): # a frog of some standing, or squatting
    gn=0x7aa844; M=beast(dict(fur=gn,lite=0xdce8a0,ear=None,muz='none',mouth=False,nose=None,w=1.2,head=(.98,.78,1.0),cheek=.6,cheekc=gn,iris=0xe8c020,eye=.25,ex=-.12,ey=.62,ez=.5,lid=.4,lidc=gn,neck=.7,sh=1.24,coat=0x5a6a3a,fleece=0x8a9a52,seam=False)); s=M.parts[0]; s.both(lambda z:s.ell((.42,.78,z*.6),(.42,.42,.4),k=.12)); s.ell((.32,-.5,0),(.78,.36,.98),k=.14,col=0xdce8a0); s.both(lambda z:s.ell((.74,.79,z*.6),(.2,.25,.26),k=.06,op=1)); s.both(lambda z:s.ell((.98,.02,z*.1),(.05,.04,.035),k=.03,op=1))
    m=M.part(0x2e3a18,.7,0,.03); P_=[(.32+.86*np.cos(a)*.9+.06,-.2+.2*abs(np.sin(a))**2.2,1.12*np.sin(a)) for a in np.linspace(-1.25,1.25,19)]; m.path(P_,.035,k=.012); t=M.part(0xe0687a,.8,0,.035); t.ell((1.08,-.32,.3),(.1,.16,.17),k=.05)
    for c,r in [((-.1,.95,.2),(.25,.2,.25)),((.1,.2,1.1),(.2,.2,.15)),((-.3,.3,-1.15),(.25,.25,.15)),((.5,.62,0),(.12,.1,.14))]: s.ell(c,r,op=2,col=0x5a8a30)
    H=M.part(0x4c5a34,.85,0,.05); H.cone((-.45,1.12,0),(-.55,1.72,0),.62,.52,k=.1); H.ell((-.45,1.1,0),(.98,.08,1.0),R=rot(0,0,.16),k=.08); b=M.part(0xc8a23a,.6,0,.045); b.tor((-.46,1.25,0),.62,.08,R=rot(0,0,.12)); f=M.part(0xfaf0f6,.8,0,.035)
    for i in range(9): a=i/9*2*P; f.ell((.16,1.36+.2*np.cos(a),.34+.2*np.sin(a)),(.05,.16,.08),R=rot(a,0,0),k=.03)
    g=M.part(0xf0c03a,.8,0,.035); g.ell((.2,1.36,.34),.1); c=M.part(0x6a4a2a,.8,0,.04)
    for z,h in((-.55,.95),(-.72,.75),(-.38,.7)): c.cone((-.5,1.2,z),(-.62,1.2+h,z*1.25),.03,.03); c.cone((-.6,1.05+h,z*1.2),(-.64,1.35+h,z*1.27),.1,.1)
    w=M.part(0xf6ecd0,FUZZ,0,.04); w.both(lambda z:w.cone((1.16,-.12,z*.12),(1.0,-.28,z*.52),.09,.03,k=.05)); return M
def coco(): # a parrot with a grievance
    rd=0xd83a30; M=beast(dict(fur=rd,lite=0xf6ecd8,ear=None,muz='beak',nose=None,mouth=False,w=.96,cheek=.36,cheekc=rd,iris=0xf0c030,eye=.19,lid=.22,ez=.44,ex=-.06,neck=.46,sh=.96,coat=0x1f4f5a,fleece=0xe8c050,angry=.1,seam=False)); s=M.parts[0]; s.both(lambda z:s.ell((.6,.1,z*.56),(.34,.4,.34),op=2,col=0xf6ecd8)); s.ell((-.4,-.6,0),(.7,.6,1.1),op=2,col=0x2a7ab8); b=M.part(0x3a3438,.35,0,.04); b.path([(.86,.22,0),(1.22,.14,0),(1.42,-.14,0),(1.36,-.44,0)],[.27,.25,.17,.03],k=.08); b.ell((.95,-.32,0),(.3,.13,.2),k=.04); c=M.part(0xf0e4c0,.4,0,.035); c.path([(.92,.36,0),(1.2,.3,0),(1.38,.1,0)],[.12,.1,.05],k=.05)
    tuft(M,0xf0c030,[((-.7,.3-.2*i,z*.7),(-1.15-.05*i,.0-.3*i,z*(.95+.05*i)),.17,.04) for i in range(4) for z in(1,-1)]); tuft(M,0x2a7ab8,[((-.8,.2-.2*i,z*.4),(-1.35,-.2-.3*i,z*.5),.17,.04) for i in range(4) for z in(1,-1)])
    h=M.part(0x2c2230,.85,0,.05); h.ell((-.14,.92,0),(1.02,.8,1.0),k=.1); h.box((0,.16,0),(3,.55,3),.02,op=1,k=.04); t=M.part(0xf0c03a,.35,.9,.036)
    for a in(P/3,P,5*P/3):
        n0=np.array([np.cos(a),0,np.sin(a)]); u=np.array([-np.sin(a),0,np.cos(a)]); c0=np.array([-.05,1.12,0])+n0*.86
        for j in np.linspace(-1,1,25): h.ell(tuple(c0+u*j*1.3+np.array([0,.1*abs(j),0])+n0*.1*(1-abs(j))),(.24,.4-.12*abs(j),.24),k=.12)
        t.path([tuple(c0+u*j*1.42+np.array([0,.40-.02*abs(j),0])+n0*.13*(1-abs(j))) for j in np.linspace(-1,1,9)],.055,k=.03)
    n=M.part(0x7a5230,.9,0,.035); n.ell((.56,1.16,1.0),(.12,.23,.23),R=rot(0,-P/3,0)); n2=M.part(0x2a1810,.5,0,.03); [n2.ell((.64-z*.87,1.16+y,1.1+z*.5),.045) for y,z in((.08,.07),(.08,-.07),(-.05,0))]
    k_=M.part(0x1c1618,.6,0,.035); k_.ell((.86,.2,-.44),(.08,.24,.24)); k_.path([(.84,.36,-.3),(.7,.62,.1),(.3,.82,.55)],.035); k_.path([(.74,.2,-.66),(.2,.26,-.98)],.035); M.meta['eyes']=M.meta['eyes'][:1]; j=M.part(0xf0c03a,.25,.95,.035); j.tor((.0,-.3,1.0),.16,.04,R=rot(P/2,0,0)); return M
def dusty(): # a mule in no hurry
    M=beast(dict(fur=0xb08a62,lite=0xf0e0c8,inner=0xe0b8a0,ear=None,muz='long',mc=(1.2,-.44,0),mr=(.4,.32,.36),tip=(1.44,-.3,0),nose=None,mouth=True,bridge=0xb08a62,smile=.7,up=-.06,w=.88,cheek=.34,iris=0x3a6a8a,lid=.55,neck=.42,coat=0x7a4a2c,fleece=0xc8a070,angry=.05,seam=False)); s=M.parts[0]; s.both(lambda z:s.ell((1.44,-.3,z*.17),(.07,.09,.06),k=.04,op=1)); e=M.part(0xb08a62,FUZZ,0,.045); e.soft=True; e.both(lambda z:(e.path([(-.2,.72,z*.72),(-.2,.98,z*1.2),(-.28,1.5,z*1.6)],[.15,.24,.05],k=.08),e.path([(-.04,.86,z*.95),(-.04,1.04,z*1.22),(-.16,1.4,z*1.52)],[.06,.13,.03],k=.05,col=0xe0b8a0)))
    hat(M,0xc09a62,0x5a2a1c,1.6,1.05,.86,.95,.45,True,.06); tuft(M,0x4a3020,[((.55+.06*i,.78,-.3+.15*i),(.9,.5-.04*(i%2),-.34+.17*i),.12,.03) for i in range(5)]); brows(M,0x5a4030,.08,.06,y=.5); s=M.part(0xc8322a,.85,0,.05); s.tor((-.08,-1.3,0),.6,.18,R=rot(0,0,-.16)); s.cone((.55,-1.4,0),(.72,-2.0,0),.34,.05,k=.12)
    g=M.part(0xe8bc50,.25,.95,.03); g.ell((.78,-1.75,.78),(.05,.13,.13)); [g.cone((.78,-1.75,.78),(.78,-1.75+.27*np.cos(a),.78+.27*np.sin(a)),.1,.03,k=.04) for a in np.linspace(0,2*P,6)[:5]]; w=M.part(0xd8c060,.8,0,.03); w.cone((1.4,-.72,.2),(1.85,-.56,.62),.03,.022); return M
def frost(): # a polar bear with a medical degree
    M=beast(dict(fur=0xf2f6fa,lite=0xe0ecf6,ear='round',er=.3,ep=(-.05,1.0,.62),inner=0xa8c8e4,muz='bear',mr=(.52,.34,.38),mc=(.78,-.22,0),nose=0x3a78c0,nr=(.14,.12,.19),iris=0x48b8e8,lid=.2,cheek=.38,neck=.4,sh=1.05,seamc=0xa8c0d4,thread=0x3a5a80,coat=0x3a5a80,fleece=0xf4f6fa,angry=.14)); h=M.part(0x3a5a80,.85,0,.055); h.ell((-.34,.24,0),(1.16,1.3,1.2)); h.ell((.95,.0,0),(1.1,1.14,1.1),op=1,k=.08); f=M.part(0xfbfdff,FUZZ,0,.055); r=rnd(6)
    for i in range(28): a=i/28*2*P; f.ell((.12+.1*np.cos(a),.12+1.12*np.sin(a),1.06*np.cos(a)),(r.uniform(.2,.28),)*3,k=.1)
    i_=M.part(0xbfe4ff,.08,0,.03); i_.cone((1.26,-.2,.05),(1.27,-.52,.05),.06,.008); gog(M,0x24384e,0x70d8ff,(.72,.98),.88,0xc8d4e0,.75); brows(M,0xbcd4ea,.07,.16,y=.5,w=.22); s=M.part(0x70c0e0,.85,0,.05); s.tor((-.05,-1.28,0),.64,.22,R=rot(0,0,-.12)); s.box((.66,-1.9,-.3),(.07,.5,.18),.05,R=rot(-.1,0,.1)); return M
def mabel(): # a red squirrel with a spanner
    M=beast(dict(fur=0xd0602a,lite=0xfbe8cc,inner=0xf0b890,ear=None,muz='bear',mr=(.4,.3,.36),mc=(.7,-.26,0),nose=0x5a2a20,nr=(.1,.08,.13),teeth=1,iris=0x3a9a5a,eye=.21,lid=.05,w=.94,cheek=.42,neck=.36,sh=.9,coat=0x4a3a52,fleece=0xc87a3a,seam=False)); s=M.parts[0]; e=M.part(0xd0602a,FUZZ,0,.045); e.soft=True; e.both(lambda z:(e.cone((-.2,.8,z*.72),(-.26,1.4,z*1.1),.26,.1,k=.06),[e.cone((-.24,1.25,z*1.04),(-.3+.12*i,1.95+.1*(i%2),z*(1.2+.12*i)),.1,.015,k=.04,col=0xa83e18) for i in(-1,0,1)][0])); r=rnd(12)
    tuft(M,0xd0602a,[((-.5,.6,z*.7),(-.9+r.uniform(-.1,.1),.9-.35*i,z*(1.15+r.uniform(-.1,.2))),.2,.03) for i in range(5) for z in(1,-1)]); T_=M.part(0xd0602a,FUZZ,0,.06); T_.path([(-.9,-1.6,-.5),(-1.5,-.6,-.7),(-1.5,.6,-.8),(-1.15,1.5,-.95),(-1.5,2.0,-1.1)],[.3,.5,.62,.5,.2],k=.2)
    t=M.part(0x2e2a34,.5,0,.05); t.cone((-.02,1.06,.12),(-.1,1.86,.2),.56,.62,k=.03); t.ell((-.02,1.06,.12),(.96,.07,.94),R=rot(.08,0,.1)); b=M.part(0x9a5ac0,.6,0,.045); b.cone((-.03,1.16,.13),(-.05,1.34,.14),.585,.59,k=.02)
    g=M.part(0xe0a840,.25,.95,.03); g.tor((.55,1.4,.2),.19,.05,R=rot(0,0,P/2)); [g.box((.55,1.4+.26*np.cos(a),.2+.26*np.sin(a)),(.04,.05,.05),.01) for a in np.linspace(0,2*P,9)[:8]]; g.ell((.55,1.4,.2),(.05,.09,.09)); g.tor((1.0,.17,.33),.27,.055,R=rot(0,0,P/2)); g.tor((1.16,.17,.33),.23,.04,R=rot(0,0,P/2)); g.cone((1.0,.17,.6),(-.1,.3,.98),.04,.04); g.both(lambda z:g.ell((.7,-1.5,z*.3),(.07,.1,.1)))
    brows(M,0x8a3414,.055,-.2,y=.62); s=M.part(0x4a9a8a,.8,0,.045); s.both(lambda z:s.ell((.6,-1.36,z*.3),(.14,.2,.3),k=.05)); s.ell((.7,-1.36,0),(.12,.12,.12)); return M
def granny(): # Grandmother. The big teeth are her own
    M=beast(dict(fur=0xa8a4b0,lite=0xeae6e6,inner=0xd8a0b0,ear=None,muz='long',mc=(1.14,-.32,0),mr=(.42,.24,.27),tip=(1.42,-.15,0),nose=0x241a22,nr=(.13,.11,.16),fangs=1,up=.02,w=.96,cheek=.38,iris=0xc84a5a,lid=.45,angry=.36,neck=.46,sh=1.02,coat=0x3a1a34,fleece=0xf2ead8,seam=False)); hr=0xe8e6ee
    tuft(M,0xeae6e6,[((.1,-.2-.18*i,z*.84),(-.2-.05*i,-.42-.24*i,z*(1.22-.06*i)),.19,.03) for i in range(4) for z in(1,-1)]); p=M.part(hr,FUZZ,0,.055); r=rnd(4)
    for a in np.linspace(.85,3.5,10):
        for z in(-.5,-.17,.17,.5): p.ell((-.2+.92*np.cos(a)*.95,.42+.94*np.sin(a),z),.3,k=.1)
    p.ell((-.35,1.62,0),(.56,.46,.54)); p.tor((-.35,1.36,0),.46,.12); e=M.part(0xa8a4b0,FUZZ,0,.045); e.soft=True; e.both(lambda z:(e.cone((-.3,.86,z*.84),(-.42,1.7,z*1.12),.28,.04,k=.06),e.cone((-.14,.95,z*.87),(-.3,1.56,z*1.1),.15,.02,k=.03,col=0xd8a0b0)))
    g=M.part(0xe6b648,.25,.95,.032); g.tor((-.35,1.36,0),.56,.06); [g.cone((-.35+.58*np.cos(a),1.38,.58*np.sin(a)),(-.35+.64*np.cos(a),1.70+.14*(i%2),.64*np.sin(a)),.07,.02,k=.05) for i,a in enumerate(np.linspace(0,2*P,9)[:8])]; [g.ell((-.35+.64*np.cos(a),1.74+.14*(i%2),.64*np.sin(a)),.06) for i,a in enumerate(np.linspace(0,2*P,9)[:8])]
    g.both(lambda z:g.tor((1.04,.12,z*.34),.23,.03,R=rot(0,0,P/2))); g.cone((1.06,.16,-.12),(1.06,.16,.12),.03,.03); g.both(lambda z:g.cone((1.0,.18,z*.57),(-.05,.24,z*.98),.025,.025)); n=M.part(0xf6f0ea,.2,.1,.035)
    for k,(rr,y) in enumerate(((.74,-1.34),(.9,-1.52))):
        for i in range(20): a=i/20*2*P; n.ell((-.06+rr*np.cos(a),y-.12*np.cos(a),rr*np.sin(a)),.085)
    r=M.part(0xc8202c,.15,.2,.035); r.ell((1.0,-1.74,0),(.1,.18,.15)); r.ell((.22,1.5,0),(.08,.12,.1)); brows(M,0x6a6674,.09,.32,y=.52); return M
# ---- creatures
def goose():
    M=Model(); b=M.part(0xf1eee6,FUZZ,0,.045); b.ell((0,0,0),(.95,.5,.48)); b.ell((.5,.05,0),(.5,.42,.4),k=.2); b.path([(.75,.2,0),(1.25,.42,0),(1.75,.5,0)],[.27,.16,.14],k=.15); b.ell((1.86,.54,0),(.24,.18,.16),k=.08); b.cone((-.8,.05,0),(-1.35,.22,0),.3,.1,k=.15); b.ell((0,.24,0),(.9,.4,.6),col=0x9a9a98,op=2); k=M.part(0xf08a2a,.45,0,.03); k.cone((2.02,.52,0),(2.36,.46,0),.1,.05); k.both(lambda z:k.path([(-.3,-.42,z*.18),(-.9,-.42,z*.18)],[.06,.09],k=.03)); e=M.part(0x15110f,.15,0,.02); e.both(lambda z:e.ell((1.95,.6,z*.13),.04)); return M
def goosewing():
    M=Model(); b=M.part(0xf1eee6,FUZZ,0,.05); b.cone((.1,0,0),(.0,.0,1.0),.13,.1,k=.05); b.cone((0,0,1.0),(-.35,0,2.0),.1,.03,k=.05)
    for i in range(12): u=i/11; b.ell((-.35-.12*np.sin(u*3),0,.1+u*1.75),(.55-.16*u,.03,.16),k=.05,R=rot(0,-.5*u,0),col=0xf1eee6 if u<.55 else 0x3a3a3c)
    return M
def cow():
    M=Model(); b=M.part(0xf2ece0,FUZZ,0,.06); b.ell((0,1.35,0),(1.15,.62,.55)); b.ell((.8,1.45,0),(.55,.55,.5),k=.2); b.ell((-.8,1.4,0),(.5,.55,.52),k=.2); b.cone((1.1,1.6,0),(1.6,1.95,0),.36,.28,k=.2); b.ell((1.85,1.95,0),(.4,.28,.26),k=.12)
    for x in(-.8,.8):
        for z in(-.3,.3): b.cone((x,1.0,z),(x,.1,z),.19,.12,k=.12); b.ell((x+.03,.07,z),(.15,.1,.13),k=.03,col=0x2a201a)
    for c,r in [((-.3,1.7,.4),(.5,.4,.4)),((.6,1.3,.5),(.3,.35,.3)),((-.9,1.2,-.4),(.45,.4,.4)),((.3,1.8,-.35),(.42,.3,.35)),((1.75,2.1,.2),(.22,.2,.2))]: b.ell(c,r,op=2,col=0x3a2a22)
    m=M.part(0xe6a898,.6,0,.05); m.ell((2.16,1.86,0),(.18,.2,.22)); m.ell((-.35,.78,0),(.26,.18,.22)); h=M.part(0xe8dcc0,.5,0,.04); h.both(lambda z:h.path([(1.68,2.18,z*.16),(1.72,2.32,z*.34),(1.84,2.46,z*.36)],[.06,.045,.02],k=.03)); h2=M.part(0xf2ece0,FUZZ,0,.045); h2.both(lambda z:h2.ell((1.62,2.05,z*.38),(.09,.12,.2),R=rot(z*.3,0,0))); t=M.part(0xd8a040,.3,.9,.04); t.ell((1.35,1.42,0),(.12,.15,.12)); return M
def sheep():
    M=Model(); b=M.part(0xf3efe4,FUZZ,0,.06); r=rnd(2)
    for i in range(46): d=r.normal(size=3); d/=np.linalg.norm(d); b.ell((d[0]*.72,.98+d[1]*.42,d[2]*.42),r.uniform(.2,.28),k=.05)
    f=M.part(0x2b2624,FUZZ,0,.045); f.ell((1.05,1.16,0),(.3,.21,.18),R=rot(0,0,-.35)); f.both(lambda z:f.ell((.88,1.26,z*.24),(.07,.08,.16))); 
    for x in(-.45,.45):
        for z in(-.22,.22): f.cone((x,.7,z),(x,.06,z),.09,.07)
    b.ell((.86,1.36,0),(.2,.16,.17),k=.05); return M
def _legs(b,xs,zs,y,r0=.12,r1=.08,foot=None):
    for x in xs:
        for z in zs:
            b.cone((x,y,z),(x,.06,z),r0,r1,k=.1)
            if foot: b.ell((x+.04,.07,z),(r1*1.5,.08,r1*1.4),col=foot,k=.03)
def pig():
    M=Model(); b=M.part(0xe8a8a0,FUZZ,0,.06); b.ell((0,.78,0),(.85,.48,.46)); b.ell((.72,.86,0),(.42,.38,.36),k=.2); b.cone((.95,.82,0),(1.24,.78,0),.2,.17,k=.08,col=0xd88a84); _legs(b,(-.5,.5),(-.24,.24),.5,.15,.11,0x7a4a44); b.both(lambda z:b.ell((.72,1.2,z*.22),(.13,.16,.07),R=rot(z*.3,0,-.5),col=0xd88a84)); b.tor((-.92,.95,0),.1,.035,R=rot(P/2,0,0)); e=M.part(0x15110f,.2,0,.03); e.both(lambda z:e.ell((1.02,.98,z*.2),.045)); return M
def chicken():
    M=Model(); b=M.part(0xf4ead8,FUZZ,0,.05); b.ell((0,.5,0),(.38,.3,.26)); b.cone((.22,.6,0),(.38,.95,0),.18,.12,k=.12); b.path([(-.25,.6,0),(-.48,.9,0),(-.6,.92,0)],[.2,.14,.05],k=.12); b.both(lambda z:b.ell((-.04,.52,z*.24),(.28,.18,.07),col=0xc88a4a)); r=M.part(0xd0302a,.6,0,.03); [r.ell((.3+.09*i,1.1-.02*i,0),(.06,.1,.03)) for i in range(3)]; r.ell((.5,.82,0),(.05,.09,.03)); y=M.part(0xe8a030,.5,0,.03); y.cone((.48,.94,0),(.64,.9,0),.06,.02); y.both(lambda z:y.cone((.02,.3,z*.1),(.04,.0,z*.12),.03,.03)); return M
def camel():
    M=Model(); b=M.part(0xd2a468,FUZZ,0,.07); b.ell((0,1.7,0),(1.1,.55,.46)); b.ell((-.35,2.2,0),(.36,.42,.3),k=.25); b.ell((.45,2.2,0),(.34,.4,.3),k=.25); b.path([(1.0,1.7,0),(1.5,1.7,0),(1.75,2.4,0),(1.9,2.85,0)],[.36,.26,.2,.2],k=.2); b.ell((2.12,2.95,0),(.36,.2,.18),k=.12); _legs(b,(-.75,.75),(-.24,.24),1.4,.2,.1,0x8a6238); b.both(lambda z:b.ell((1.84,3.08,z*.16),(.05,.1,.05))); s=M.part(0xc0342c,FUZZ,0,.06); s.ell((.05,2.12,0),(.3,.2,.5)); s.both(lambda z:s.box((.05,1.75,z*.5),(.3,.35,.05),.04)); t=M.part(0xe8b83a,FUZZ,0,.05); t.both(lambda z:t.box((.05,1.46,z*.53),(.32,.06,.05),.03)); e=M.part(0x15110f,.2,0,.03); e.both(lambda z:e.ell((2.12,3.05,z*.16),.045)); return M
def goat():
    M=Model(); b=M.part(0xf0ebe0,FUZZ,0,.055); b.ell((0,.95,0),(.7,.36,.32)); b.cone((.5,1.05,0),(.82,1.42,0),.25,.17,k=.15); b.ell((.98,1.45,0),(.26,.15,.14),R=rot(0,0,-.3),k=.08); _legs(b,(-.45,.42),(-.17,.17),.75,.11,.06,0x3a302a); b.cone((1.05,1.3,0),(1.02,1.05,0),.08,.02,k=.05); b.both(lambda z:b.ell((.84,1.5,z*.2),(.05,.06,.14))); b.cone((-.65,1.1,0),(-.8,1.3,0),.08,.03,k=.05); h=M.part(0x6a5a48,.6,0,.035); h.both(lambda z:h.path([(.86,1.56,z*.07),(.74,1.82,z*.11),(.52,1.88,z*.15)],[.055,.045,.02],k=.03)); return M
def seal():
    M=Model(); b=M.part(0x74808a,.35,0,.06); b.path([(-1.1,.18,0),(-.5,.3,0),(.2,.42,0),(.62,.85,0)],[.12,.32,.4,.24],k=.2); b.ell((.8,.98,0),(.28,.22,.21),k=.1); b.both(lambda z:b.ell((-1.25,.14,z*.16),(.26,.05,.12),R=rot(0,z*-.5,0),k=.06)); b.both(lambda z:b.ell((.25,.12,z*.42),(.18,.05,.22),k=.06)); e=M.part(0x14100e,.1,0,.03); e.ell((1.07,1.0,0),.05); e.both(lambda z:e.ell((.98,1.08,z*.12),.045)); return M
def penguin():
    M=Model(); b=M.part(0x23262e,.6,0,.05); b.ell((0,.72,0),(.34,.6,.36)); b.ell((.04,1.34,0),(.25,.25,.24),k=.12); b.ell((.2,.68,0),(.24,.5,.27),op=2,col=0xf6f4ee); b.ell((.2,1.32,0),(.14,.14,.2),op=2,col=0xf6f4ee); b.both(lambda z:b.ell((-.02,.75,z*.38),(.12,.38,.05),R=rot(z*-.3,0,0),k=.05)); y=M.part(0xf0a030,.5,0,.035); y.cone((.25,1.33,0),(.45,1.29,0),.06,.02); y.both(lambda z:y.ell((.12,.07,z*.16),(.2,.06,.12))); e=M.part(0x0c0a0a,.1,0,.025); e.both(lambda z:e.ell((.2,1.41,z*.12),.035)); return M
def flamingo():
    M=Model(); b=M.part(0xf08a9a,FUZZ,0,.05); b.ell((0,1.45,0),(.48,.28,.24)); b.path([(.35,1.5,0),(.62,1.75,0),(.5,2.1,0),(.66,2.42,0),(.82,2.36,0)],[.17,.09,.075,.09,.1],k=.08); b.cone((-.35,1.48,0),(-.68,1.36,0),.17,.05,k=.1); k=M.part(0x2a2222,.5,0,.03); k.cone((.88,2.32,0),(.96,2.14,0),.06,.03); l=M.part(0xe07080,FUZZ,0,.035); l.cone((.02,1.25,.08),(.02,.02,.08),.035,.03); l.path([(.02,1.25,-.08),(.12,.8,-.08),(-.12,.95,-.08)],[.035,.03,.03]); return M
def whale():
    M=Model(); b=M.part(0x3e566a,.3,0,.12); b.path([(-6,.6,0),(-3,.3,0),(0,.2,0),(3,.2,0),(4.6,.1,0)],[.5,1.2,1.9,1.8,1.1],k=.5); b.both(lambda z:b.ell((-6.9,.9,z*.9),(.6,.14,1.0),R=rot(0,z*-.5,0),k=.2)); b.both(lambda z:b.ell((1.6,-1.0,z*2.0),(.6,.16,1.1),R=rot(z*.5,0,0),k=.2)); b.ell((.8,-1.4,0),(5,1.3,1.75),op=2,col=0xd8dcd8); e=M.part(0x100e0e,.1,0,.06); e.both(lambda z:e.ell((3.7,.1,z*1.45),.14)); return M
def gull():
    M=Model(); b=M.part(0xf6f6f2,FUZZ,0,.05); b.ell((0,0,0),(.55,.2,.2)); b.ell((.5,.08,0),(.18,.15,.14),k=.1); b.cone((-.4,0,0),(-.8,.02,0),.14,.05,k=.1); b.both(lambda z:b.path([(.1,.08,z*.12),(.08,.3,z*.7),(-.15,.2,z*1.5)],[.11,.08,.02],k=.06)); y=M.part(0xe8a030,.5,0,.03); y.cone((.64,.06,0),(.84,.02,0),.05,.015); return M
def pigeon():
    M=Model(); b=M.part(0x8c98a8,FUZZ,0,.045); b.ell((0,0,0),(.62,.3,.28)); b.cone((.36,.1,0),(.62,.36,0),.22,.16,k=.12,col=0x4a8a7a); b.ell((.7,.42,0),(.19,.17,.15),k=.08); b.cone((-.45,.0,0),(-1.0,-.02,0),.2,.12,k=.12,col=0x5a6474); k=M.part(0x3a3430,.5,0,.025); k.cone((.86,.4,0),(1.0,.36,0),.05,.02); e=M.part(0xe86a20,.2,0,.025); e.both(lambda z:e.ell((.76,.47,z*.13),.04)); c=M.part(0xe8bc50,.3,.9,.03); c.cone((-.05,-.34,.1),(-.05,-.34,-.1),.09,.09); w=M.part(0xf6f0e0,FUZZ,0,.03); w.cone((-.3,-.34,0),(.2,-.34,0),.07,.07); return M
ALL=dict(barnaby=barnaby,dot=dot,pemberton=pemberton,sparks=sparks,marmalade=marmalade,pip=pip,hilda=hilda,ditto=ditto,bruno=bruno,loopita=loopita,otto=otto,goose=goose,goosewing=goosewing,cow=cow,sheep=sheep,mallow=mallow,coco=coco,dusty=dusty,frost=frost,mabel=mabel,granny=granny,pig=pig,chicken=chicken,camel=camel,goat=goat,seal=seal,penguin=penguin,flamingo=flamingo,whale=whale,gull=gull,pigeon=pigeon)
if __name__=='__main__':
    out=sys.argv[1]
    for n in sys.argv[2:] or ALL:
        d=ALL[n]().bake(); open(f'{out}/{n}.bin','wb').write(d); print(n,len(d)//1024,'KB')
