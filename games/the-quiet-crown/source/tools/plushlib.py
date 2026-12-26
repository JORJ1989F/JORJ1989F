# Sews plush toys: every part is a soft shape turned into a mesh, painted, creased at the seams and tied to bones.
import numpy as np, json, os
from skimage import measure
import colorsys
def hx(c): c=c.lstrip('#'); return np.array([int(c[i:i+2],16)/255 for i in (0,2,4)])
V=lambda *a:np.array(a,float)
def rot(x=0,y=0,z=0):
    x,y,z=np.radians([x,y,z]); cx,sx,cy,sy,cz,sz=np.cos(x),np.sin(x),np.cos(y),np.sin(y),np.cos(z),np.sin(z)
    return np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])@np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]])@np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]])
def E(c,r,R=None):
    c=V(*c); r=V(*(r if hasattr(r,'__len__') else (r,r,r)))
    def f(p):
        q=p-c; q=q@R if R is not None else q; k0=np.linalg.norm(q/r,axis=1); k1=np.linalg.norm(q/(r*r),axis=1); return k0*(k0-1)/np.maximum(k1,1e-6)
    f.box=(c-r.max()*1.05,c+r.max()*1.05); return f
def C(a,b,ra,rb=None):
    a,b=V(*a),V(*b); rb=ra if rb is None else rb; ab=b-a; L2=ab@ab
    def f(p): t=np.clip((p-a)@ab/L2,0,1); return np.linalg.norm(p-(a+t[:,None]*ab),axis=1)-(ra+(rb-ra)*t)
    m=max(ra,rb); f.box=(np.minimum(a,b)-m,np.maximum(a,b)+m); return f
def P(pts,rs,k=.03): return U(k,*[C(pts[i],pts[i+1],rs[i],rs[i+1]) for i in range(len(pts)-1)])
def B(c,s,r=.03,R=None):
    c=V(*c); s=V(*s)
    def f(p): q=p-c; q=q@R if R is not None else q; d=np.abs(q)-s+r; return np.linalg.norm(np.maximum(d,0),axis=1)+np.minimum(d.max(1),0)-r
    m=np.linalg.norm(s); f.box=(c-m,c+m); return f
def TOR(c,R0,r,R=None,sc=(1,1,1)):
    c=V(*c); sc=V(*sc)
    def f(p): q=p-c; q=q@R if R is not None else q; q=q/sc; return (np.hypot(np.hypot(q[:,0],q[:,2])-R0,q[:,1])-r)*sc.min()
    m=(R0+r)*sc.max()*1.05; f.box=(c-m,c+m); return f
def CYL(c,h,ra,rb,r=.02,R=None):
    c=V(*c)
    def f(p): q=p-c; q=q@R if R is not None else q; t=np.clip(q[:,1]/h*.5+.5,0,1); d=np.stack([np.hypot(q[:,0],q[:,2])-(ra+(rb-ra)*t)+r,np.abs(q[:,1])-h+r],1); return np.linalg.norm(np.maximum(d,0),axis=1)+np.minimum(d.max(1),0)-r
    m=np.hypot(h,max(ra,rb)); f.box=(c-m,c+m); return f
def U(k,*fs):
    def f(p):
        d=fs[0](p)
        for g in fs[1:]: e=g(p); h=np.clip(.5+.5*(e-d)/k,0,1); d=e*(1-h)+d*h-k*h*(1-h)
        return d
    f.box=(np.min([g.box[0] for g in fs],0),np.max([g.box[1] for g in fs],0)); return f
def SUB(k,a,b):
    def f(p): d=a(p); e=-b(p); h=np.clip(.5-.5*(d-e)/k,0,1); return d*(1-h)+e*h+k*h*(1-h)
    f.box=a.box; return f
def INT(a,b):
    f=lambda p:np.maximum(a(p),b(p)); f.box=a.box; return f
def OFF(a,o):
    f=lambda p:a(p)-o; f.box=(a.box[0]-o,a.box[1]+o); return f
def SLAB(n,d,w):
    n=V(*n); n/=np.linalg.norm(n); f=lambda p:np.abs(p@n-d)-w; f.box=(V(-9,-9,-9),V(9,9,9)); return f
def HALF(n,d):
    n=V(*n); n/=np.linalg.norm(n); f=lambda p:p@n-d; f.box=(V(-9,-9,-9),V(9,9,9)); return f
def LAYER(a,t,cut): return INT(OFF(a,t),cut)   # clothes: a skin just outside a body part
MAT=dict(plush=0,cloth=1,leather=2,gloss=3,metal=4,glass=5,velvet=6)
def flipz(f):
    if f is None: return None
    g=lambda p:f(p*V(1,1,-1)); g.box=(f.box[0]*V(1,1,-1),f.box[1]*V(1,1,-1)); g.box=(np.minimum(*g.box),np.maximum(*g.box)); return g
RK=1.0
class Toy:
    def __init__(s,name,bones,scale=1): # bones: name:(parent,(x,y,z)) ; a trailing 'L' is mirrored to 'R' at -z
        s.name=name; s.bn=[]; s.bp=[]; s.pa=[]; mir={k for k in bones if k.endswith("L")}
        for k,(p,h) in bones.items():
            s._b(k,p,h)
            if k.endswith('L'): s._b(k[:-1]+'R',(p[:-1]+'R') if p.endswith('L') else p,(h[0],h[1],-h[2]))
        s.parts=[]; s.scale=scale
    def _b(s,k,p,h): s.bn.append(k); s.bp.append(V(*h)); s.pa.append(s.bn.index(p) if p else -1)
    def add(s,bones,f,col,paint=(),fur=1,mat='plush',res=.02,seam=None,mirror=False,tips=None,bump=0):
        s._mesh(bones.split(),f,col,paint,fur,mat,res,seam,bump)
        if mirror: s._mesh([b[:-1]+'R' if b.endswith('L') else b for b in bones.split()],flipz(f),col,[(flipz(a),*r) for a,*r in paint],fur,mat,res,seam,bump)
    def _mesh(s,bones,f,col,paint,fur,mat,res,seam,bump):
        res=res*RK; lo,hi=f.box; lo=lo-res*3; hi=hi+res*3; n=np.maximum(4,np.ceil((hi-lo)/res).astype(int)); ax=[lo[i]+np.arange(n[i])*res for i in range(3)]
        g=np.stack(np.meshgrid(*ax,indexing='ij'),-1).reshape(-1,3); d=np.concatenate([f(g[i:i+200000]) for i in range(0,len(g),200000)]).reshape(n)
        if d.min()>=0 or d.max()<=0: print('empty part in',s.name,bones,d.min()); return
        v,t,_,_=measure.marching_cubes(d,0,spacing=(res,)*3); v=v+lo; e=res*.5
        G=lambda q:np.stack([f(q+V(*((np.arange(3)==i)*e)))-f(q-V(*((np.arange(3)==i)*e))) for i in range(3)],1)
        nr=G(v); nr/=np.maximum(np.linalg.norm(nr,axis=1,keepdims=True),1e-9); v=v-nr*f(v)[:,None]*.8
        if seam=='z': w=np.exp(-(v[:,2]/.013)**2); v=v-nr*(w*.010)[:,None]
        a,b,c=v[t[:,0]],v[t[:,1]],v[t[:,2]]; fn=np.cross(b-a,c-a); 
        if ((fn*(nr[t[:,0]])).sum(1)).mean()<0: t=t[:,::-1]
        C0=np.tile(hx(col) if isinstance(col,str) else col,(len(v),1))
        for r in paint:
            m,cc=r[0],hx(r[1]); soft=r[2] if len(r)>2 else .012; h=np.clip(.5-m(v)/soft*.5,0,1)[:,None]; C0=C0*(1-h)+cc*h
        rng=np.sin(v@V(37.1,51.3,29.7))*np.cos(v@V(23.3,-31.7,47.9)); C0=np.clip(C0*(1+.05*rng[:,None]),0,1)
        ids=[s.bn.index(x) for x in bones]
        if len(ids)==1: J=np.zeros((len(v),4),np.uint8); J[:,0]=ids[0]; W=np.zeros((len(v),4)); W[:,0]=1
        else:
            D=[]
            for k in ids:
                kids=[j for j in ids if s.pa[j]==k]; a=s.bp[k]; b=s.bp[kids[0]] if kids else a+(a-s.bp[s.pa[k]])*.6; ab=b-a; tt=np.clip((v-a)@ab/max(ab@ab,1e-9),0,1); D.append(np.linalg.norm(v-(a+tt[:,None]*ab),axis=1))
            D=np.stack(D,1); w=1/(D+.02)**5; w/=w.sum(1,keepdims=True); o=np.argsort(-w,1)[:,:4]; W=np.take_along_axis(w,o,1); J=np.array(ids,np.uint8)[o]
            if W.shape[1]<4: z=4-W.shape[1]; W=np.pad(W,((0,0),(0,z))); J=np.pad(J,((0,0),(0,z)))
            W/=W.sum(1,keepdims=True)
        s.parts.append((v,nr,C0,np.full(len(v),fur),np.full(len(v),MAT[mat]),np.full(len(v),1. if seam=='z' else 0.),J,W,t))
    def eye(s,bone,c,r,mirror=True,col='#0b0908',dirn=(1,.1,.35),lid=None,white=None):
        c=V(*c)
        if white: s.add(bone,E(c-V(.012,0,0),(r*1.0,r*1.5,r*1.45)),white,fur=.35,res=r*.28,mirror=mirror)
        s.add(bone,E(c,(r*.75,r,r)),col,fur=0,mat='gloss',res=r*.22,mirror=mirror)
    def thread(s,bone,pts,r=.008,col='#17110d',mirror=False,k=.03): s.add(bone,P([tuple(p) for p in pts],[r]*len(pts),k),col,fur=0,mat='cloth',res=r*.8,mirror=mirror)
    def save(s,out):
        off=0; A=[[] for _ in range(8)]; T=[]
        for p in s.parts:
            for i in range(8): A[i].append(p[i])
            T.append(p[8]+off); off+=len(p[0])
        v,n,c,fu,ma,se,J,W=[np.concatenate(a) for a in A]; T=np.concatenate(T); k=s.scale
        c=np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)**(1/2.2) # stored near sRGB, read back as gamma 2.2
        w8=np.round(W*255).astype(int); w8[np.arange(len(w8)),w8.argmax(1)]+=255-w8.sum(1)
        buf=[(v*k).astype(np.float32),np.concatenate([np.round(n*127),np.zeros((len(n),1))],1).astype(np.int8),np.round(np.concatenate([c,fu[:,None]],1)*255).clip(0,255).astype(np.uint8),np.stack([ma*36,se*255,ma*0,ma*0],1).astype(np.uint8),J.astype(np.uint8),w8.astype(np.uint8),T.astype(np.uint32 if len(v)>65535 else np.uint16)]
        b=b''; ofs=[]
        for a in buf: ofs.append(len(b)); b+=a.tobytes(); b+=b'\0'*((-len(b))%4)
        open(f'{out}/{s.name}.bin','wb').write(b)
        lo,hi=(v*k).min(0),(v*k).max(0)
        return dict(v=len(v),t=int(len(T)),w=4 if len(v)>65535 else 2,ofs=ofs,bones=[[n,p,*(q*k).round(4).tolist()] for n,p,q in zip(s.bn,s.pa,s.bp)],box=[*lo.round(3).tolist(),*hi.round(3).tolist()])
