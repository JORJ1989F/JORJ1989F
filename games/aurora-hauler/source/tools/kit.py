# Aurora Hauler. Produced by Jack Orville Rose Jr. A small machine shop: bevelled boxes, turned parts, cut plates, tubes, rocks. Every edge is softened and can wear.
import numpy as np, json, os, struct
import mapbox_earcut as earcut
PAINT,STEEL,PLATE,CORR,RUST,CONC,ROCK,ICE,SNOW,RUBBER,CLIFF,PANEL,GLOW,GLASS=range(14)
hx=lambda c:np.array([int(c[1+i:3+i],16)/255 for i in(0,2,4)]) if isinstance(c,str) else np.array(c,float)
def R(x=0,y=0,z=0):
    x,y,z=np.radians([x,y,z]); cx,sx,cy,sy,cz,sz=np.cos(x),np.sin(x),np.cos(y),np.sin(y),np.cos(z),np.sin(z)
    return np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])@np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]])@np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]])
class M:
    def __init__(s): s.p=[];s.n=[];s.c=[];s.e=[];s.t=[];s.k=0;s.st=[(np.eye(3),np.zeros(3))]
    # --- raw
    def raw(s,p,n,t,mat,col='#ffffff',wear=0,glow=0,axis=None):
        p=np.asarray(p,float);n=np.asarray(n,float);t=np.asarray(t,int).reshape(-1,3);wear=np.broadcast_to(np.asarray(wear,float),(len(p),))
        if axis is None:
            g=np.abs(n); axis=g.argmax(1)
        axis=np.broadcast_to(np.asarray(axis),(len(p),)); A,b=s.st[-1]; q=p@A.T+b; m=n@np.linalg.inv(A); m/=np.maximum(np.linalg.norm(m,axis=1,keepdims=True),1e-9)
        if np.linalg.det(A)<0: t=t[:,::-1]
        s.p.append(q);s.n.append(m);s.c.append(np.tile(hx(col),(len(p),1)));L=mat; gl=glow
        if mat==GLOW: L=PAINT; gl=glow or 1
        # texture axis is found again after turning, so patterns stay upright
        ax=np.abs(m).argmax(1) if s.reaxis else axis
        s.e.append(np.stack([np.full(len(p),float(L)),wear,np.full(len(p),float(gl)),ax.astype(float)],1)); s.t.append(t+s.k); s.k+=len(p); return s
    reaxis=True
    def at(s,x=0,y=0,z=0,r=None,k=1): return _T(s,np.array([x,y,z],float),r,k)
    # --- box with soft edges
    def box(s,x,y,z,w,h,d,mat=PAINT,col='#ffffff',b=.03,r=None,glow=0,taper=(1,1)):
        b=min(b,w*.45,h*.45,d*.45); H=np.array([w,h,d])/2; P=[];N=[];Wr=[];T=[];idx={}
        for ax in range(3):
            u,v=(ax+1)%3,(ax+2)%3
            for sg in(1,-1):
                for su in(-1,1):
                    for sv in(-1,1):
                        q=np.zeros(3);q[ax]=sg*H[ax];q[u]=su*(H[u]-b);q[v]=sv*(H[v]-b);n=np.zeros(3);n[ax]=sg;idx[(ax,sg,su,sv)]=len(P);P.append(q);N.append(n);Wr.append(0)
                f=[idx[(ax,sg,a,c)] for a,c in((-1,-1),(1,-1),(1,1),(-1,1))]; f=f if sg>0 else f[::-1]; T+=[[f[0],f[1],f[2]],[f[0],f[2],f[3]]]
        core=len(P); P=np.array(P);N=np.array(N)
        def key(ax,s3): u,v=(ax+1)%3,(ax+2)%3; return idx[(ax,s3[ax],s3[u],s3[v])]
        E=[]
        for a in range(3):
            c,d2=[i for i in range(3) if i!=a]
            for sc in(-1,1):
                for sd in(-1,1):
                    s0=[0]*3;s0[a]=-1;s0[c]=sc;s0[d2]=sd;s1=list(s0);s1[a]=1; E.append([key(c,s0),key(c,s1),key(d2,s1),key(d2,s0)])
        BP=[];BN=[];BT=[]
        def orient(ids):
            q=P[ids];k=np.cross(q[1]-q[0],q[2]-q[0]); return ids if k@q.mean(0)>0 else ids[::-1]
        for q in E: q=orient(q);o=len(BP);BP+=list(P[q]);BN+=list(N[q]);BT+=[[o,o+1,o+2],[o,o+2,o+3]]
        for sx in(-1,1):
            for sy in(-1,1):
                for sz in(-1,1): q=orient([key(a,[sx,sy,sz]) for a in range(3)]);o=len(BP);BP+=list(P[q]);BN+=list(N[q]);BT+=[[o,o+1,o+2]]
        A=np.concatenate([P,np.array(BP)]);NN=np.concatenate([N,np.array(BN)]);TT=T+[[a+core for a in t] for t in BT]; we=np.concatenate([np.zeros(core),np.ones(len(BP))])
        if taper!=(1,1): f=(A[:,1]/h+.5)[:,None]; A[:,[0,2]]*=1+(np.array(taper)-1)*f
        with s.at(x,y,z,r): s.raw(A,NN,TT,mat,col,we,glow)
        return s
    # --- flat shape cut from plate: poly in x,y; thickness in z
    def cut(s,poly,z,d,mat=PAINT,col='#ffffff',b=.03,glow=0,x=0,y=0,r=None,holes=()):
        Q=np.array(poly,float); area=lambda q:.5*np.sum(q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1])
        if area(Q)<0: Q=Q[::-1]
        loops=[Q]+[np.array(h,float) if area(np.array(h,float))<0 else np.array(h,float)[::-1] for h in holes]
        P=[];N=[];T=[];W=[];ins=[]
        for q in loops:
            e=np.roll(q,-1,0)-q; e/=np.maximum(np.linalg.norm(e,axis=1,keepdims=True),1e-9); on=np.stack([e[:,1],-e[:,0]],1); pn=np.roll(on,1,0); m=on+pn; m/=np.maximum((m*on).sum(1,keepdims=True),.35); ins.append(q-m*b)
            for i in range(len(q)):
                j=(i+1)%len(q); n3=[on[i][0],on[i][1],0]; o=len(P); smooth=[(on[i]+on[k]) if on[i]@on[k]>.8 else on[i]*2 for k in((i-1)%len(q),(i+1)%len(q))]; na=[*(smooth[0]/np.linalg.norm(smooth[0])),0]; nb=[*(smooth[1]/np.linalg.norm(smooth[1])),0]
                P+=[[*q[i],-d/2+b],[*q[j],-d/2+b],[*q[j],d/2-b],[*q[i],d/2-b]];N+=[na,nb,nb,na];W+=[0]*4;T+=[[o,o+1,o+2],[o,o+2,o+3]]
                for sg in(1,-1):
                    o=len(P); I=ins[-1]; P+=[[*q[i],sg*(d/2-b)],[*q[j],sg*(d/2-b)],[*I[j],sg*d/2],[*I[i],sg*d/2]];N+=[na,nb,[0,0,sg],[0,0,sg]];W+=[1]*4; f=[[o,o+1,o+2],[o,o+2,o+3]]; T+=f if sg>0 else [t[::-1] for t in f]
        v=np.concatenate(ins); t=earcut.triangulate_float64(v,np.cumsum([len(i) for i in ins]).astype(np.uint32)).reshape(-1,3).astype(int); a=v[t]; cr=(a[:,1,0]-a[:,0,0])*(a[:,2,1]-a[:,0,1])-(a[:,1,1]-a[:,0,1])*(a[:,2,0]-a[:,0,0]); t=np.where((cr<0)[:,None],t[:,::-1],t)
        for sg in(1,-1): o=len(P);P+=[[*q,sg*d/2] for q in v];N+=[[0,0,sg]]*len(v);W+=[0]*len(v);T+=[[o+k for k in(q if sg>0 else q[::-1])] for q in t.tolist()]
        with s.at(x,y,z,r): s.raw(P,N,T,mat,col,W,glow)
        return s
    # --- turned on a lathe: profile [(radius, height)], axis y
    def turn(s,prof,x=0,y=0,z=0,seg=24,mat=PAINT,col='#ffffff',r=None,glow=0,crease=35,wear=1,arc=360):
        q=np.array(prof,float); n=len(q); d=q[1:]-q[:-1]; L=np.maximum(np.linalg.norm(d,axis=1,keepdims=True),1e-9); fn=np.stack([d[:,1],-d[:,0]],1)/L; P=[];N=[];T=[];W=[]; th=np.linspace(0,np.radians(arc),seg+1); cs,sn=np.cos(th),np.sin(th)
        for i in range(n-1):
            na=fn[i]+fn[i-1] if i>0 and fn[i]@fn[i-1]>np.cos(np.radians(crease)) else fn[i]; nb=fn[i]+fn[i+1] if i<n-2 and fn[i]@fn[i+1]>np.cos(np.radians(crease)) else fn[i]; na=na/np.linalg.norm(na);nb=nb/np.linalg.norm(nb);o=len(P); w=wear if L[i,0]<.05 else 0
            for (rr,yy),nn in((q[i],na),(q[i+1],nb)):
                for c,sv in zip(cs,sn): P.append([rr*c,yy,rr*sv]);N.append([nn[0]*c,nn[1],nn[0]*sv]);W.append(w)
            m=seg+1
            for k in range(seg): a,b2,c2,d2=o+k,o+k+1,o+m+k+1,o+m+k; T+=([[a,c2,b2]] if q[i][0]>1e-6 else [])+([[a,d2,c2]] if q[i+1][0]>1e-6 else [])
        with s.at(x,y,z,r): s.raw(P,N,T,mat,col,W,glow)
        return s
    def cyl(s,x,y,z,rad,h,mat=PAINT,col='#ffffff',b=.02,r=None,seg=20,glow=0,r2=None):
        r2=rad if r2 is None else r2; b=min(b,rad*.4,h*.4); return s.turn([(0,-h/2),(rad-b,-h/2),(rad,-h/2+b),(r2,h/2-b),(r2-b,h/2),(0,h/2)],x,y,z,seg,mat,col,r,glow)
    def ball(s,x,y,z,rad,mat=PAINT,col='#ffffff',seg=20,glow=0,sc=(1,1,1),r=None):
        a=np.linspace(-90,90,seg//2+1); pr=[(max(0,rad*np.cos(np.radians(t))),rad*np.sin(np.radians(t))) for t in a]
        with s.at(x,y,z,r,sc): s.turn(pr,seg=seg,mat=mat,col=col,glow=glow,wear=0)
        return s
    # --- tube along points
    def tube(s,pts,rad,mat=STEEL,col='#ffffff',seg=10,glow=0,close=False):
        p=np.array(pts,float); n=len(p); t=np.gradient(p,axis=0); t/=np.maximum(np.linalg.norm(t,axis=1,keepdims=True),1e-9); up=np.array([0,1,0]) if abs(t[0][1])<.9 else np.array([1,0,0]); u=np.cross(t[0],up);u/=np.linalg.norm(u);P=[];N=[];T=[]; rads=np.broadcast_to(rad,(n,))
        for i in range(n):
            u=u-t[i]*(u@t[i]);u/=np.linalg.norm(u);v=np.cross(t[i],u)
            for k in range(seg+1): a=2*np.pi*k/seg;d=u*np.cos(a)+v*np.sin(a);P.append(p[i]+d*rads[i]);N.append(d)
        for i in range(n-1):
            for k in range(seg): a=i*(seg+1)+k; T+=[[a,a+seg+1,a+1],[a+1,a+seg+1,a+seg+2]]
        P=np.array(P);T=np.array(T); q=P[T]; 
        if (np.cross(q[:,1]-q[:,0],q[:,2]-q[:,0])*np.array(N)[T[:,0]]).sum()<0: T=T[:,::-1]
        s.raw(P,N,T,mat,col,0,glow); return s
    def bar(s,a,b,rad,mat=STEEL,col='#ffffff',seg=8,glow=0): return s.tube([a,b],rad,mat,col,seg,glow)
    # --- lattice beam along x
    def truss(s,x0,x1,y,z,h,d,mat=PAINT,col='#ffffff',rad=.06,step=None):
        step=step or h; 
        for a in(-1,1):
            for c in(-1,1): s.box((x0+x1)/2,y+a*h/2,z+c*d/2,x1-x0,rad*2.4,rad*2.4,mat,col,rad*.4)
        n=max(1,int(round((x1-x0)/step))); w=(x1-x0)/n
        for i in range(n):
            xa=x0+i*w; xb=xa+w; f=1 if i%2 else -1
            for c in(-1,1): s.bar((xa,y-f*h/2,z+c*d/2),(xb,y+f*h/2,z+c*d/2),rad*.8,mat,col,6)
            for a in(-1,1): s.bar((xa,y+a*h/2,z-f*d/2),(xb,y+a*h/2,z+f*d/2),rad*.7,mat,col,6)
        return s
    # --- stone: a ball pushed in by planes, then roughened
    def rock(s,x,y,z,size,seed=1,mat=ROCK,col='#ffffff',sub=4,cuts=14,rough=.08,flat=0,r=None):
        import trimesh; rg=np.random.default_rng(seed); g=trimesh.creation.icosphere(subdivisions=sub); v=np.array(g.vertices)
        for k in range(cuts): n=rg.normal(size=3);n/=np.linalg.norm(n);h=rg.uniform(.55,.92);o=v@n-h;v-=np.where(o>0,o,0)[:,None]*n*.95
        for f,a in((2.1,rough),(5.3,rough*.45),(11.,rough*.22)):
            w=rg.normal(size=(5,3))*f;ph=rg.random(5)*7; v+=np.array(g.vertices)*(np.sin(np.array(g.vertices)@w.T+ph).sum(1)/5*a)[:,None]
        v=v*np.array(size); 
        if flat: v[:,1]=np.maximum(v[:,1],-size[1]*flat)
        m=trimesh.Trimesh(v,g.faces,process=False); fn=m.face_normals; vn=m.vertex_normals; F=np.array(g.faces); P=v[F].reshape(-1,3);kf=.45 if sub<=2 else 0; Nn=(vn[F]*(1-kf)+fn[:,None]*kf).reshape(-1,3);Nn/=np.linalg.norm(Nn,axis=1,keepdims=True)
        cu=np.zeros(len(v));ct=np.zeros(len(v)); np.add.at(cu,F.ravel(),np.clip((1-(vn[F]*fn[:,None]).sum(-1))*5,0,1).ravel()); np.add.at(ct,F.ravel(),1); cv=(cu/np.maximum(ct,1))[F].reshape(-1)
        with s.at(x,y,z,r): s.raw(P,Nn,np.arange(len(P)),mat,col,cv*.6)
        return s
    def copy(s,o):
        A,b=s.st[-1]
        for i in range(len(o.p)): m=o.n[i]@np.linalg.inv(A); s.p.append(o.p[i]@A.T+b); s.n.append(m/np.maximum(np.linalg.norm(m,axis=1,keepdims=True),1e-9)); s.c.append(o.c[i]); s.e.append(o.e[i])
        kk=s.k
        for t in o.t: s.t.append((t[:,::-1] if np.linalg.det(A)<0 else t)+kk)
        s.k+=o.k; return s
    # --- finish: weld, split long edges, shade corners, write
    def done(s,edge=None,ao=1,aor=1.6,ground=True,rays=40):
        p=np.concatenate(s.p);n=np.concatenate(s.n);c=np.concatenate(s.c);e=np.concatenate(s.e);t=np.concatenate(s.t)
        if edge:
            for _ in range(7):
                a=p[t]; L=np.stack([np.linalg.norm(a[:,(i+1)%3]-a[:,i],axis=1) for i in range(3)],1); k=L.argmax(1); big=L.max(1)>edge
                if not big.any(): break
                q=t[big];kk=k[big];i0=q[np.arange(len(q)),kk];i1=q[np.arange(len(q)),(kk+1)%3];i2=q[np.arange(len(q)),(kk+2)%3]; m=len(p)+np.arange(len(q)); f=lambda x:(x[i0]+x[i1])/2; p,n,c,e=[np.concatenate([x,f(x)]) for x in(p,n,c,e)]; e[-len(q):,3]=e[i0,3]; e[-len(q):,0]=e[i0,0]; t=np.concatenate([t[~big],np.stack([i0,m,i2],1),np.stack([m,i1,i2],1)])
        n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
        key=np.round(np.concatenate([p*2000,n*60,c*255,e*50],1)).astype(np.int64); _,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); p,n,c,e=p[ix],n[ix],c[ix],e[ix]; t=inv.reshape(-1)[t]; t=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])]
        A=np.ones(len(p))
        if ao:
            from trimesh.ray.ray_pyembree import RayMeshIntersector; import trimesh
            P2=p;T2=t
            if ground: lo=p.min(0);hi=p.max(0);y=lo[1]-.01;g=np.array([[lo[0]-9,y,lo[2]-9],[hi[0]+9,y,lo[2]-9],[hi[0]+9,y,hi[2]+9],[lo[0]-9,y,hi[2]+9]]);P2=np.concatenate([p,g]);T2=np.concatenate([t,[[len(p),len(p)+2,len(p)+1],[len(p),len(p)+3,len(p)+2]]])
            I=RayMeshIntersector(trimesh.Trimesh(P2,T2,process=False)); rg=np.random.default_rng(5); d=rg.normal(size=(rays,3)); d/=np.linalg.norm(d,axis=1,keepdims=True); occ=np.zeros(len(p))
            for q in d:
                w=n+q*.98; w/=np.linalg.norm(w,axis=1,keepdims=True); loc,ir,_=I.intersects_location(p+n*.012,w,multiple_hits=False); dist=np.full(len(p),1e9); dist[ir]=np.linalg.norm(loc-p[ir],axis=1); occ+=np.exp(-dist/aor*1.4)*(dist<1e8)
            A=np.clip(1-occ/rays*1.05*ao,.06,1)
        s.P,s.N,s.C,s.E,s.T=p,n,np.concatenate([c,A[:,None]],1),e,t; return s
class _T:
    def __init__(s,m,b,r,k): s.m,s.b,s.r,s.k=m,b,r,k
    def __enter__(s):
        A,b=s.m.st[-1]; r=np.eye(3) if s.r is None else (R(*s.r) if isinstance(s.r,(tuple,list)) else s.r); k=np.diag(np.broadcast_to(np.asarray(s.k,float),(3,))); s.m.st.append((A@r@k,A@s.b+b)); return s.m
    def __exit__(s,*a): s.m.st.pop()
class Pack:
    def __init__(s): s.idx={}; s.buf=b''
    def add(s,name,m,**k):
        if not hasattr(m,'P'): m.done(**k)
        p,n,c,e,t=m.P,m.N,m.C,m.E,m.T; big=len(p)>65535; o=len(s.buf); ex=np.stack([e[:,0]*10,e[:,1]*255,np.clip(e[:,2],0,5)*51,e[:,3]*100],1)
        # keep the sRGB value; the shader turns it into light
        for a in(p.astype(np.float32),np.concatenate([np.round(n*127),np.zeros((len(n),1))],1).astype(np.int8),np.round(np.clip(c,0,1)*255).astype(np.uint8),np.round(ex).clip(0,255).astype(np.uint8),t.astype(np.uint32 if big else np.uint16)): s.buf+=a.tobytes(); s.buf+=b'\0'*((-len(s.buf))%4)
        s.idx[name]=dict(o=o,v=len(p),t=int(t.size),w=4 if big else 2,box=[*p.min(0).round(3).tolist(),*p.max(0).round(3).tolist()]); print(f'{name:12s} v{len(p):6d} t{len(t):6d}',flush=True)
    def save(s,path): open(path+'.bin','wb').write(s.buf); json.dump(s.idx,open(path+'.json','w'),separators=(',',':')); print(path,round(len(s.buf)/1e6,2),'MB')
