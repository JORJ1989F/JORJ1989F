# Goose Gate. Produced by Jack Orville Rose Jr. Shape helpers for the car and prop builders: every part carries its own colour, roughness, metal and paint kind.
import numpy as np, math, bpy, bmesh
from mathutils import Vector
from mathutils.bvhtree import BVHTree
def hexc(h): h=h.lstrip('#'); return tuple((int(h[i:i+2],16)/255) for i in(0,2,4))
class Mat:
    def __init__(s,c,r=.5,m=0,k=0,e=0): s.c=hexc(c) if isinstance(c,str) else c; s.r=r; s.m=m; s.k=k; s.e=e
class Mesh:
    def __init__(s): s.V=[];s.N=[];s.U=[];s.C=[];s.M=[];s.F=[];s.n=0
    def add(s,V,F,mat,N=None,U=None,smooth=True):
        V=np.asarray(V,float); F=np.asarray(F,int).reshape(-1,3)
        if N is None:
            fn=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]])
            if smooth: N=np.zeros_like(V); [np.add.at(N,F[:,i],fn) for i in range(3)]
            else: V=V[F.ravel()]; N=np.repeat(fn,3,0); U=None if U is None else np.asarray(U)[F.ravel()]; F=np.arange(len(V)).reshape(-1,3)
            N=N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
        k=len(V); s.V.append(V); s.N.append(np.asarray(N,float)); s.U.append(np.zeros((k,2)) if U is None else np.asarray(U,float)); s.C.append(np.tile([*mat.c,1.],(k,1))); s.M.append(np.tile([mat.r,mat.m,mat.k/16,mat.e],(k,1))); s.F.append(F+s.n); s.n+=k; return s
    def grid(s,P,mat,closed=False,flip=False,smooth=True,U=None): # P[rows][cols]
        P=np.asarray(P,float); r,c=P.shape[:2]; V=P.reshape(-1,3); F=[]
        for i in range(r-1):
            for j in range(c if closed else c-1): a=i*c+j; b=i*c+(j+1)%c; d=a+c; e=b+c; F+=[(a,b,e),(a,e,d)] if not flip else [(a,e,b),(a,d,e)]
        F=np.array(F); A=np.linalg.norm(np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]),axis=1); return s.add(V,F[A>1e-9],mat,smooth=smooth,U=U)
    def out(s,P,mat,inside=False,ce=None,**k): # faces point away from the middle, or towards it
        P=np.asarray(P,float); a,b=P[:-1,:-1],P[1:,:-1]; c=P[:-1,1:]; n=np.cross(c-a,b-a); ce=(P.reshape(-1,3).max(0)+P.reshape(-1,3).min(0))/2 if ce is None else np.array(ce); return s.grid(P,mat,flip=((n*(a-ce)).sum()<0)!=bool(inside),**k)
    def cap(s,ring,mat,flip=False): ring=np.asarray(ring,float); c=ring.mean(0); n=len(ring); V=np.vstack([ring,c]); F=[(i,(i+1)%n,n) if not flip else ((i+1)%n,i,n) for i in range(n)]; return s.add(V,F,mat,smooth=True)
    def tube(s,pts,r,mat,n=8,caps=True):
        pts=np.asarray(pts,float); r=np.broadcast_to(np.asarray(r,float),len(pts)); R=[]; a=None
        for i,p in enumerate(pts):
            t=pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]; t/=np.linalg.norm(t)+1e-12
            if a is None: a=np.cross(t,[0,1,0] if abs(t[1])<.9 else [1,0,0])
            else: a=a-t*np.dot(a,t)
            a/=np.linalg.norm(a); b=np.cross(t,a); R.append([p+(a*math.cos(q)+b*math.sin(q))*r[i] for q in np.linspace(0,2*math.pi,n,endpoint=False)])
        s.grid(R,mat,closed=True,flip=False)
        if caps: s.cap(R[0],mat,True); s.cap(R[-1],mat)
        return s
    def lathe(s,prof,mat,axis='x',o=(0,0,0),n=32,flip=False): # prof: (along, radius)
        P=[]; 
        for t in np.linspace(0,2*math.pi,n+1):
            row=[]
            for a,r in prof: row.append({'x':(a,r*math.cos(t),r*math.sin(t)),'y':(r*math.cos(t),a,-r*math.sin(t)),'z':(r*math.sin(t),r*math.cos(t),a)}[axis])
            P.append(row)
        return s.out(np.array(P)+np.array(o),mat,inside=flip)
    def box(s,c,d,mat,b=.01,rot=None,seg=2): # box with rounded edges
        hx,hy,hz=[v/2 for v in d]; b=min(b,hx*.98,hy*.98,hz*.98); V=[];F=[];N=[]
        ks=[(-1,1,k) for k in range(1)]; g=np.linspace(-1,1,2+2*seg)
        def ax(h): return np.concatenate([[-h+b*(1-math.cos(q)) for q in np.linspace(0,math.pi/2,seg+1)][:-1]+[-h+b],[h-b]+[h-b*(1-math.cos(q)) for q in np.linspace(0,math.pi/2,seg+1)][::-1][1:]])
        for f in range(6):
            a=f//2; sg=1 if f%2 else -1; u,v=[(1,2),(2,0),(0,1)][a]; H=[hx,hy,hz]; uu=np.linspace(-1,1,2*seg+2); n=len(uu); base=len(V)
            def m(h,q): e=h-b; t=(abs(q)*(seg+.5)-.5)/seg; return math.copysign(e,q),math.copysign(max(0,t),q)
            for q in uu:
                for w in uu:
                    p=np.zeros(3); d3=np.zeros(3); eu,tu=m(H[u],q); ev,tv=m(H[v],w); d3[u]=math.tan(tu*math.pi/4); d3[v]=math.tan(tv*math.pi/4); d3[a]=sg; d3/=np.linalg.norm(d3); p[a]=sg*(H[a]-b); p[u]=eu; p[v]=ev; V.append(p+d3*b); N.append(d3)
            for i in range(n-1):
                for j in range(n-1): A=base+i*n+j; q=[(A,A+n,A+n+1),(A,A+n+1,A+1)]; F+=q if sg>0 else [(x,z,y) for x,y,z in q]
        V=np.array(V);N=np.array(N)
        if rot is not None: R=rotm(*rot); V=V@R.T; N=N@R.T
        return s.add(V+np.array(c),F,mat,N=N)
    def ball(s,c,r,mat,n=14,sc=(1,1,1)): t=np.linspace(0,math.pi,n); P=[[(math.sin(a)*math.sin(q)*r*sc[0]+c[0],math.cos(a)*r*sc[1]+c[1],math.sin(a)*math.cos(q)*r*sc[2]+c[2]) for q in np.linspace(0,2*math.pi,n*2+1)] for a in t]; return s.out(P,mat,ce=c)
    def merge(s,o,off=(0,0,0),sc=(1,1,1)):
        V,N,U,C,M,F=o.arr(); sc=np.array(sc,float); s.V.append(V*sc+np.array(off)); q=N/sc; s.N.append(q/np.linalg.norm(q,axis=1,keepdims=True)); U=np.where((np.round(M[:,2:3]*16)==8)&(U>0),(((U*8-[4,1])*sc[:2]+np.array(off)[:2])+[4,1])/8,U); s.U.append(U); s.C.append(C); s.M.append(M); s.F.append((F if np.prod(sc)>0 else F[:,::-1])+s.n); s.n+=len(V); return s
    def mirror(s): V,N,U,C,M,F=s.arr(); o=Mesh(); o.V=[V*[-1,1,1]]; o.N=[N*[-1,1,1]]; o.U=[U]; o.C=[C]; o.M=[M]; o.F=[F[:,::-1]]; o.n=len(V); return o
    def arr(s): return np.vstack(s.V),np.vstack(s.N),np.vstack(s.U),np.vstack(s.C),np.vstack(s.M),np.vstack(s.F)
def rotm(x,y,z): cx,sx,cy,sy,cz,sz=math.cos(x),math.sin(x),math.cos(y),math.sin(y),math.cos(z),math.sin(z); return np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])@np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]])@np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]])
def dirs(n): i=np.arange(n)+.5; p=np.arccos(1-2*i/n); t=math.pi*(1+5**.5)*i; return np.stack([np.cos(t)*np.sin(p),np.cos(p),np.sin(t)*np.sin(p)],1)
def ao(V,N,occ,rays=40,dist=.7,floor=None): # how much sky each point can see
    tree=BVHTree.FromPolygons([Vector(v) for v in occ[0]],[tuple(map(int,f)) for f in occ[1]]); D=dirs(rays); out=np.ones(len(V)); key={}
    for i,(v,n) in enumerate(zip(V,N)):
        k=(*np.round(v/.012).astype(int),*np.round(n*2).astype(int))
        if k in key: out[i]=key[k]; continue
        o=Vector(v+n*.006); h=w=0.
        for d in D:
            c=d@n
            if c<=.05: continue
            w+=c; hit=tree.ray_cast(o,Vector(d),dist); 
            if hit[0] is not None: h+=c*(1-(hit[3]/dist)**2)
            elif floor is not None and d[1]<0 and (v[1]-floor)/-d[1]<dist: h+=c*(1-((v[1]-floor)/-d[1]/dist)**2)*.8
        out[i]=key[k]=1-h/max(w,1e-6)
    return out
def decimate(arrs,ratio,keepuv=True):
    V,N,U,C,M,F=arrs; me=bpy.data.meshes.new('d'); q=np.round(V/.0004).astype(np.int64); _,ix,inv=np.unique(q,axis=0,return_index=True,return_inverse=True); inv=inv.ravel(); G=inv[F]; ok=(G[:,0]!=G[:,1])&(G[:,1]!=G[:,2])&(G[:,0]!=G[:,2]); G=G[ok]; F2=F[ok]
    me.from_pydata([tuple(v) for v in V[ix]],[],[tuple(map(int,g)) for g in G]); li=F2.ravel(); 
    a=me.color_attributes.new('C','FLOAT_COLOR','CORNER'); b=me.color_attributes.new('M','FLOAT_COLOR','CORNER'); uv=me.uv_layers.new(name='U'); nn=me.attributes.new('NN','FLOAT_VECTOR','CORNER')
    if len(me.loops)!=len(li): raise Exception('loops')
    a.data.foreach_set('color',C[li].ravel()); b.data.foreach_set('color',M[li].ravel()); uv.data.foreach_set('uv',U[li].ravel()); nn.data.foreach_set('vector',N[li].ravel())
    o=bpy.data.objects.new('d',me); bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.objects.active=o; md=o.modifiers.new('d','DECIMATE'); md.ratio=ratio; bpy.ops.object.modifier_apply(modifier='d'); me=o.data; me.calc_loop_triangles(); L=len(me.loops); g=lambda at,k,f: (lambda e:(at.data.foreach_get(f,e),e.reshape(-1,k))[1])(np.empty(L*k)); vi=np.empty(L,int); me.loops.foreach_get('vertex_index',vi); co=np.empty(len(me.vertices)*3); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)
    CC=g(me.color_attributes['C'],4,'color'); MM=g(me.color_attributes['M'],4,'color'); UU=g(me.uv_layers['U'],2,'uv'); NN=g(me.attributes['NN'],3,'vector'); NN/=np.maximum(np.linalg.norm(NN,axis=1,keepdims=True),1e-6); T=np.array([t.loops[:] for t in me.loop_triangles]); k=np.concatenate([vi[:,None],np.round(CC*32),np.round(MM*16),np.round(UU*512),np.round(NN*3)],1); _,ix,inv=np.unique(k,axis=0,return_index=True,return_inverse=True); bpy.data.objects.remove(o); return co[vi[ix]],NN[ix],UU[ix],CC[ix],MM[ix],inv.ravel()[T]
