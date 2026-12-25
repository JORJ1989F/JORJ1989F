# Workbench War. Produced by Jack Orville Rose Jr
# A small modelling bench on top of Blender: beveled parts, wear and dirt baked into every vertex, one compact file out.
import bpy, bmesh, numpy as np, json, struct, math
from mathutils import Matrix, Vector, Euler
from mathutils.bvhtree import BVHTree
R=math.radians
def M(c=(0,0,0),rot=(0,0,0),s=(1,1,1)): return Matrix.Translation(Vector(c))@Euler([R(a) for a in rot],'XYZ').to_matrix().to_4x4()@Matrix.Diagonal(Vector((*s,1)) if not np.isscalar(s) else Vector((s,s,s,1)))
class Forge:
    def __init__(s,name): s.name=name; s.parts={}; s.piv={}; s.stack=[Matrix.Identity(4)]; s.part='body'; s.mat='steel'; s.dens=None; s.meta={}
    def at(s,part=None,mat=None,piv=None):
        if part: s.part=part
        if mat: s.mat=mat
        if piv is not None: s.piv[s.part]=piv
        return s
    def push(self,*a,**k): self.stack.append(self.stack[-1]@M(*a,**k)); return self
    def pop(s): s.stack.pop(); return s
    def add(s,bm,X,bev=0,seg=2,sub=None,angle=30,smooth=38):
        bm.transform(X); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
        if bev>0:
            E=[e for e in bm.edges if len(e.link_faces)==2 and e.calc_face_angle(0)>R(angle)]
            if E: bmesh.ops.bevel(bm,geom=E,offset=bev,segments=seg,profile=.6,affect='EDGES',clamp_overlap=True)
        L=sub or s.dens
        if L:
            for _ in range(5):
                E=[e for e in bm.edges if e.calc_length()>L]
                if not E: break
                bmesh.ops.subdivide_edges(bm,edges=E,cuts=1,use_grid_fill=True)
        bm.transform(s.stack[-1]); bmesh.ops.triangulate(bm,faces=bm.faces); bm.normal_update(); me=bpy.data.meshes.new('t'); bm.to_mesh(me); bm.free(); me.polygons.foreach_set('use_smooth',[True]*len(me.polygons)); me.set_sharp_from_angle(angle=R(smooth))
        n=len(me.loops); co=np.empty(len(me.vertices)*3,np.float32); me.vertices.foreach_get('co',co); co=co.reshape(-1,3); vi=np.empty(n,np.int32); me.loops.foreach_get('vertex_index',vi); nn=np.empty(n*3,np.float32); me.corner_normals.foreach_get('vector',nn); nn=nn.reshape(-1,3)
        s.parts.setdefault(s.part,{}).setdefault(s.mat,[]).append((co[vi],nn)); bpy.data.meshes.remove(me); return s
    def box(s,c,d,bev=.05,rot=(0,0,0),top=(1,1),seg=2,sub=None,shift=0):
        bm=bmesh.new(); x,y,z=[v/2 for v in d]; V=[bm.verts.new(p) for p in [(-x,-y,-z),(x,-y,-z),(x,-y,z),(-x,-y,z),(-x*top[0],y,-z*top[1]+shift),(x*top[0],y,-z*top[1]+shift),(x*top[0],y,z*top[1]+shift),(-x*top[0],y,z*top[1]+shift)]]
        for f in [(0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)]: bm.faces.new([V[i] for i in f])
        return s.add(bm,M(c,rot),bev,seg,sub)
    def lathe(s,c,prof,seg=36,axis='y',rot=(0,0,0),bev=0,sub=None,cap=True,arc=360,smooth=38):
        bm=bmesh.new(); rings=[]; full=arc>=360; n=seg if full else seg+1
        for r,y in prof: rings.append([bm.verts.new((r*math.cos(R(arc)*i/seg),y,r*math.sin(R(arc)*i/seg))) for i in range(n)] if r>1e-5 else [bm.verts.new((0,y,0))])
        for a,b in zip(rings,rings[1:]):
            for i in range(seg):
                j=(i+1)%n
                if len(a)==1 and len(b)==1: continue
                if len(a)==1: bm.faces.new((a[0],b[i],b[j]))
                elif len(b)==1: bm.faces.new((a[i],a[j],b[0]))
                else: bm.faces.new((a[i],a[j],b[j],b[i]))
        if cap:
            for q in (rings[0],rings[-1]):
                if len(q)>2: bm.faces.new(q)
        ax={'y':(0,0,0),'x':(0,0,-90),'z':(90,0,0)}[axis]; return s.add(bm,M(c,rot)@M(rot=ax),bev,2,sub,smooth=smooth)
    def cyl(s,c,r,h,axis='y',seg=32,bev=.04,r2=None,rot=(0,0,0),sub=None): return s.lathe(c,[(r,-h/2),(r if r2 is None else r2,h/2)],seg,axis,rot,bev,sub)
    def ring(s,c,ro,ri,h,axis='y',seg=36,bev=.03,rot=(0,0,0)): return s.lathe(c,[(ri,-h/2),(ro,-h/2),(ro,h/2),(ri,h/2),(ri,-h/2)],seg,axis,rot,bev,cap=False)
    def ball(s,c,r,seg=24,rot=(0,0,0),half=False):
        rr=(r,r,r) if np.isscalar(r) else r; n=seg//2; a0=0 if half else -90; P=[(max(0,math.cos(R(a0+(90-a0)*i/n))),math.sin(R(a0+(90-a0)*i/n))) for i in range(n+1)]; P[-1]=(0,1); 
        if not half: P[0]=(0,-1)
        s.push(c,rot,rr); s.lathe((0,0,0),P,seg); s.pop(); return s
    def tube(s,pts,r,seg=10,closed=False,cap=True):
        P=[Vector(p) for p in pts]; n=len(P); bm=bmesh.new(); rings=[]; up=None
        for i in range(n):
            t=(P[(i+1)%n]-P[i-1]) if closed else (P[min(n-1,i+1)]-P[max(0,i-1)]); t.normalize()
            if up is None: up=t.orthogonal()
            up=(up-t*up.dot(t)).normalized(); b=t.cross(up); q=r if np.isscalar(r) else r[i]; rings.append([bm.verts.new(P[i]+(up*math.cos(2*math.pi*k/seg)+b*math.sin(2*math.pi*k/seg))*q) for k in range(seg)])
        for i in range(n if closed else n-1):
            a,b=rings[i],rings[(i+1)%n]
            for k in range(seg): bm.faces.new((a[k],a[(k+1)%seg],b[(k+1)%seg],b[k]))
        if cap and not closed: bm.faces.new(rings[0]); bm.faces.new(rings[-1])
        return s.add(bm,Matrix.Identity(4),smooth=60)
    def coil(s,c,r,h,turns,w,axis='y',rot=(0,0,0),seg=8,per=16):
        s.push(c,rot); s.push(rot={'y':(0,0,0),'x':(0,0,-90),'z':(90,0,0)}[axis]); n=int(turns*per); s.tube([(r*math.cos(2*math.pi*i/per),-h/2+h*i/n,r*math.sin(2*math.pi*i/per)) for i in range(n+1)],w,seg); s.pop(); s.pop(); return s
    def prism(s,poly,h,c=(0,0,0),rot=(0,0,0),bev=.04,sub=None,seg=2,holes=None): # polygon in x,y pushed along z
        bm=bmesh.new(); a=[bm.verts.new((x,y,-h/2)) for x,y in poly]; b=[bm.verts.new((x,y,h/2)) for x,y in poly]; bm.faces.new(a[::-1]); bm.faces.new(b); n=len(poly)
        for i in range(n): bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
        return s.add(bm,M(c,rot),bev,seg,sub)
    def hexa(s,c,r,h,axis='y',bev=.05,rot=(0,0,0)): return s.cyl(c,r,h,axis,6,bev,rot=rot)
    def rivets(s,pts,r=.055,n=None,seg=8):
        for p in pts: s.ball(p,(r,r*.6,r) if n is None else r,seg,half=False)
        return s
    def bake(s,rays=26,far=2.2,lod=None):
        rng=np.random.default_rng(3); out=dict(name=s.name,parts=[],meta=s.meta); blob=b''; allV=[]; off=0; F=[]
        for p,ms in s.parts.items():
            for m,L in ms.items(): v=np.concatenate([a for a,_ in L]); allV.append(v); F.append(np.arange(len(v)).reshape(-1,3)+off); off+=len(v)
        V=np.concatenate(allV); T=np.concatenate(F); tree=BVHTree.FromPolygons([Vector(v) for v in V.tolist()],T.tolist()); d=rng.normal(size=(rays*3,3)); d/=np.linalg.norm(d,axis=1,keepdims=True)
        for p,ms in s.parts.items():
            pv=np.array(s.piv.get(p,(0,0,0)),np.float32); po=dict(name=p,piv=pv.tolist(),mats=[])
            for m,L in ms.items():
                v=np.concatenate([a for a,_ in L]); n=np.concatenate([b for _,b in L]); key=np.concatenate([np.round(v*2000),np.round(n*60)],1).astype(np.int64); _,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); inv=inv.ravel(); idx=inv.astype(np.uint32); v=v[ix]; n=n[ix]
                pk=np.round(v*2000).astype(np.int64); _,pi=np.unique(pk,axis=0,return_inverse=True); pi=pi.ravel(); np_=pi.max()+1; pc=np.zeros((np_,3)); cnt=np.bincount(pi,minlength=np_); [np.add.at(pc[:,k],pi,v[:,k]) for k in range(3)]; pc/=cnt[:,None]; pn=np.zeros((np_,3)); np.add.at(pn,pi,n); pn/=np.maximum(np.linalg.norm(pn,axis=1,keepdims=True),1e-6)
                tri=pi[idx.reshape(-1,3)]; e=np.concatenate([tri[:,[0,1]],tri[:,[1,2]],tri[:,[2,0]]]); e=np.concatenate([e,e[:,::-1]]); w=pc[e[:,1]]-pc[e[:,0]]; l=np.linalg.norm(w,axis=1); k=-(w*pn[e[:,0]]).sum(1)/np.maximum(l,1e-6); cur=np.zeros(np_); wt=np.zeros(np_); ww=1/np.maximum(l,.02); np.add.at(cur,e[:,0],k*ww); np.add.at(wt,e[:,0],ww); cur=cur/np.maximum(wt,1e-6); edge=np.clip(cur*3.2,0,1)[pi]
                ao=np.empty(np_); 
                for i in range(np_):
                    q=Vector(pc[i]+pn[i]*.02); D=d[(d@pn[i])>.05][:rays]; h=0
                    for a in D:
                        r=tree.ray_cast(q,Vector(a),far)
                        if r[0] is not None: h+=1-.6*(r[3]/far)
                    ao[i]=1-h/max(1,len(D))
                ao=ao[pi]; v=v-pv; c=np.stack([edge,ao,np.zeros_like(ao),np.ones_like(ao)],1); po['mats'].append(dict(mat=m,v=len(v),i=len(idx),at=len(blob))); blob+=v.astype(np.float32).tobytes()+np.concatenate([np.round(n*127),np.zeros((len(n),1))],1).astype(np.int8).tobytes()+np.round(np.clip(c,0,1)*255).astype(np.uint8).tobytes()+idx.tobytes()
            out['parts'].append(po)
        out['tris']=len(T); lo,hi=V.min(0),V.max(0); out['min']=lo.round(3).tolist(); out['max']=hi.round(3).tolist(); print(s.name,'tris',len(T),'size',(hi-lo).round(2).tolist(),flush=True); return out,blob
def pack(forges,path,**k):
    H=[]; B=b''
    for f in forges: h,b=f.bake(**k); h['at']=len(B); B+=b; H.append(h)
    j=json.dumps(dict(models=H)).encode(); j+=b' '*((-len(j)-4)%8); open(path,'wb').write(struct.pack('<I',len(j))+j+B); print(path,(len(j)+len(B))//1024,'KB')
