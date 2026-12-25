# Sunless Atlas. Produced by Jack Orville Rose Jr. Sews every plush animal: soft shapes blended together, then cut, coloured, seamed and jointed.
import numpy as np, sys, json, os
from skimage.measure import marching_cubes
import fast_simplification
def hx(s): return [int(s[i:i+2],16) for i in (1,3,5)]
class Toy:
    def __init__(s,name,res=120,fur=.4,center=True,tris=16000): s.n=name;s.P=[];s.B=[];s.patch=[];s.res=res;s.fur=fur;s.center=center;s.tris=tris;s.K={}
    def key(s,k,col,fur=None,mat=0,glow=0): s.K[k]=dict(c=hx(col),fur=s.fur if fur is None else fur,mat=mat,glow=glow); return s   # mat 0 felt, 1 button/glass, 2 metal, 3 leather, 4 yarn, 5 crystal
    def bone(s,n,par,p): s.B.append((n,par,p)); return n
    def bi(s,n): return next(i for i,b in enumerate(s.B) if b[0]==n)
    def E(s,b,k,c,r,bl=.05,rot=None,pat=False): (s.patch if pat else s.P).append(('e',b,k,np.array(c,float),np.array([r]*3 if np.isscalar(r) else r,float),bl,rot))
    def C(s,b,k,a,c,ra,rb,bl=.05): s.P.append(('c',b,k,np.array(a,float),np.array(c,float),bl,(ra,rb)))
    def T(s,b,k,c,R,r,bl=.01,rot=None,sy=1): s.P.append(('t',b,k,np.array(c,float),(R,r,sy),bl,rot))   # ring
    def Y(s,b,k,c,R,h,ax='x',bl=.008,rd=.012): s.P.append(('y',b,k,np.array(c,float),(R,h,ax,rd),bl,None))   # drum
    def X(s,b,k,c,r,rd=.03,bl=.02,rot=None): s.P.append(('x',b,k,np.array(c,float),(np.array(r,float),rd),bl,rot))   # soft box
    def two(s,f):
        for m,x in (('L',1),('R',-1)): f(m,x)
def rotm(r):
    if r is None: return None
    a,b,c=r; ca,sa,cb,sb,cc,sc=np.cos(a),np.sin(a),np.cos(b),np.sin(b),np.cos(c),np.sin(c)
    return np.array([[1,0,0],[0,ca,-sa],[0,sa,ca]])@np.array([[cb,0,sb],[0,1,0],[-sb,0,cb]])@np.array([[cc,-sc,0],[sc,cc,0],[0,0,1]])
def sd(P,p):
    t=P[0]
    if t=='e':
        q=p-P[3]; m=rotm(P[6]); q=q if m is None else q@m; r=P[4]; k0=np.linalg.norm(q/r,axis=-1); k1=np.linalg.norm(q/(r*r),axis=-1)+1e-9; return np.where(k0<.05,-r.min(),k0*(k0-1)/k1).astype(np.float32)
    if t=='c':
        a,c=P[3],P[4]; ra,rb=P[6]; pa=p-a; ba=c-a; h=np.clip((pa@ba)/(ba@ba),0,1); return (np.linalg.norm(pa-h[...,None]*ba,axis=-1)-(ra+(rb-ra)*h)).astype(np.float32)
    q=p-P[3]; m=rotm(P[6]); q=q if m is None else q@m
    if t=='t': R,r,sy=P[4]; return (np.hypot(np.hypot(q[...,0],q[...,2])-R,q[...,1]/sy)-r).astype(np.float32)
    if t=='y':
        R,h,ax,rd=P[4]; i={'x':0,'y':1,'z':2}[ax]; o=[j for j in range(3) if j!=i]; d1=np.hypot(q[...,o[0]],q[...,o[1]])-R+rd; d2=np.abs(q[...,i])-h+rd; return (np.minimum(np.maximum(d1,d2),0)+np.hypot(np.maximum(d1,0),np.maximum(d2,0))-rd).astype(np.float32)
    r,rd=P[4]; d=np.abs(q)-r+rd; return (np.linalg.norm(np.maximum(d,0),axis=-1)+np.minimum(d.max(-1),0)-rd).astype(np.float32)
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def field(T,p):
    d=None
    for P in T.P: v=sd(P,p); d=v if d is None else smin(d,v,P[5])
    return d
def build(T):
    lo=np.min([ (P[3]-np.max(P[4][0]+P[4][1] if P[0]=='t' else (P[4][0] if P[0] in 'yx' else P[4]))) if P[0]!='c' else np.minimum(P[3]-P[6][0],P[4]-P[6][1]) for P in T.P],axis=0)-.05
    hi=np.max([ (P[3]+np.max(P[4][0]+P[4][1] if P[0]=='t' else (P[4][0] if P[0] in 'yx' else P[4]))) if P[0]!='c' else np.maximum(P[3]+P[6][0],P[4]+P[6][1]) for P in T.P],axis=0)+.05
    h=(hi-lo).max()/T.res; n=np.ceil((hi-lo)/h).astype(int)+1; ax=[lo[i]+np.arange(n[i])*h for i in range(3)]; D=np.empty(n,np.float32)
    for i in range(0,n[0],16): g=np.stack(np.meshgrid(ax[0][i:i+16],ax[1],ax[2],indexing='ij'),-1).astype(np.float32); D[i:i+16]=field(T,g)
    v,f,_,_=marching_cubes(D,0,spacing=(h,)*3); v=v+lo; f=f[:,::-1] if False else f
    out=[]
    for target in (T.tris,max(1400,T.tris//7)):
        r=max(0.,1-target/len(f)); vv,ff=fast_simplification.simplify(v.astype(np.float32),f.astype(np.int32),target_reduction=min(.985,r),agg=4); out.append(attrs(T,vv,ff,h))
    return out
def attrs(T,v,f,h):
    e=h*.7; g=np.stack([field(T,v+np.eye(3)[i]*e)-field(T,v-np.eye(3)[i]*e) for i in range(3)],-1); nn=g/(np.linalg.norm(g,axis=-1,keepdims=True)+1e-9)
    a,b,c=v[f[:,0]],v[f[:,1]],v[f[:,2]]; fn=np.cross(b-a,c-a); flip=(fn*nn[f[:,0]]).sum()<0; f=f[:,[0,2,1]] if flip else f
    ds=np.stack([sd(P,v) for P in T.P],1); keys=[P[2] for P in T.P]; ks=sorted(set(keys)|{P[2] for P in T.patch}); kd=np.stack([np.min(ds[:,[i for i,k in enumerate(keys) if k==q]],1) if q in keys else np.full(len(v),9.) for q in ks],1)
    for P in T.patch: # a sewn-on patch wins over what is under it
        d=sd(P,v); j=ks.index(P[2]); ins=d<0; kd[:,j]=np.where(ins,kd.min(1)-np.minimum(-d,.05),np.minimum(kd[:,j],kd.min(1)+np.maximum(d,0)))
    o=np.sort(kd,1); best=kd.argmin(1); seam=(o[:,1]-o[:,0]) if kd.shape[1]>1 else np.full(len(v),1.)
    K=[T.K[k] for k in ks]; col=np.array([k['c'] for k in K])[best]; fur=np.array([k['fur'] for k in K])[best]; mat=np.array([k['mat'] for k in K])[best]; glow=np.array([k['glow'] for k in K])[best]
    if T.center: seam=np.where((mat==0),np.minimum(seam,np.abs(v[:,0])*1.0+.002),seam)
    ao=np.ones(len(v)); sc=h*T.res
    for s in (.02,.05,.10): ao*=np.clip(.35+.65*field(T,v+nn*s*sc)/(s*sc),.25,1)
    bn=len(T.B); W=np.zeros((len(v),bn)); tau=sc*.022
    for i,P in enumerate(T.P): W[:,T.bi(P[1])]+=np.exp(-np.clip(ds[:,i],-.02*sc,None)/tau)
    W/=W.sum(1,keepdims=True)+1e-12; ix=np.argsort(-W,1)[:,:4]; w=np.take_along_axis(W,ix,1); 
    if ix.shape[1]<4: p=4-ix.shape[1]; ix=np.pad(ix,((0,0),(0,p))); w=np.pad(w,((0,0),(0,p)))
    w/=w.sum(1,keepdims=True)
    return dict(v=v,n=nn,f=f,col=col,seam=seam/sc,fur=fur,mat=mat,glow=glow,ao=ao,ix=ix,w=w)
def save(T):
    L=build(T); m=max(np.abs(L[0]['v']).max(),.01); head=dict(name=T.n,scale=float(m),bones=[[b[0],T.bi(b[1]) if b[1] else -1,*map(float,b[2])] for b in T.B],lods=[]); blob=b''
    for l in L:
        n=len(l['v']); r=np.zeros(n,dtype=[('p','<i2',3),('ao','u1'),('fur','u1'),('n','i1',3),('mat','u1'),('c','u1',3),('seam','u1'),('ix','u1',4),('w','u1',4),('glow','u1'),('pad','u1',3)])
        r['p']=np.round(l['v']/m*32767); r['n']=np.round(l['n']*127); r['ao']=np.clip(l['ao']*255,0,255); r['fur']=np.clip(l['fur']*255,0,255); r['mat']=l['mat']*40; r['c']=l['col']; r['seam']=np.clip(l['seam']*4000,0,255); r['ix']=l['ix']; w=np.round(l['w']*255).astype(int); w[:,0]+=255-w.sum(1); r['w']=np.clip(w,0,255); r['glow']=l['glow']*255
        a,b=r.tobytes(),l['f'].astype('<u4').tobytes(); head['lods'].append([n,len(l['f'])*3,len(blob),len(a),len(b)]); blob+=a+b
    h=json.dumps(head).encode(); h+=b' '*((4-len(h)%4)%4); open(f'bake/plush/{T.n}.raw','wb').write(len(h).to_bytes(4,'little')+h+blob); print(T.n,[len(l['f']) for l in L],'bones',len(T.B),round(m,2),flush=True)
sys.path.insert(0,os.path.dirname(__file__))
if __name__=='__main__':
    from toys import TOYS
    want=sys.argv[1:]
    for n,f in TOYS.items():
        if want and n not in want: continue
        save(f())
