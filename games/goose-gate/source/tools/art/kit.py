# Goose Gate. Produced by Jack Orville Rose Jr. Body-shop helpers: bevelled solids cut from a side view, wheels that know their own axle, lamps, seams, and the final bake.
import sys,os,math,numpy as np,bpy; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from geo import *
from pack import Pack
PAINT=lambda c='#ffffff':Mat(c,.28,0,1); BLACK=Mat('#17181a',.55); RUB=Mat('#1b1b1c',.85); DARK=Mat('#26282b',.6); CHROME=Mat('#dfe3e6',.16,1); STEEL=Mat('#8c9296',.42,1); IRON=Mat('#4b4f52',.6,.7); GLASS=Mat('#11171b',.05,0,2); HEAD=Mat('#fff3d6',.15,0,3); TAIL=Mat('#b01410',.25,0,4); BL=Mat('#d9780f',.25,0,9); BR=Mat('#d9780f',.25,0,10); BEACON=Mat('#ff9a1a',.2,0,11); WOOD=Mat('#a57c4d',.75,0,13); OLDW=Mat('#7d6248',.85,0,13); CREAM=Mat('#efe6cf',.6); LEATH=Mat('#4a3324',.7); HAY=Mat('#cda64e',.95,0,14); CONC=Mat('#a7a49b',.9,0,15); CLOTH=lambda c:Mat(c,.92,0,12)
_n=[0]
def mesh(): return Mesh()
def ext(m,prof,w,mat,b=.02,seg=2,z=0,f=None,ax='z',rot=None,off=(0,0,0),ang=25): # a side view given thickness, with every edge rounded
    P=[(float(a),float(c)) for a,c in prof]; A=sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P))); P=P if A>0 else P[::-1]; n=len(P); V=[(a,c,-w/2) for a,c in P]+[(a,c,w/2) for a,c in P]; F=[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
    _n[0]+=1; me=bpy.data.meshes.new('e'); me.from_pydata(V,[],F); me.update(); o=bpy.data.objects.new('e',me); bpy.context.scene.collection.objects.link(o)
    if b>0: q=o.modifiers.new('b','BEVEL'); q.width=b; q.segments=seg; q.limit_method='ANGLE'; q.angle_limit=math.radians(ang); q.harden_normals=True; q.use_clamp_overlap=True
    for p in me.polygons: p.use_smooth=True
    q=o.modifiers.new('s','EDGE_SPLIT'); q.split_angle=math.radians(44); dg=bpy.context.evaluated_depsgraph_get(); e=o.evaluated_get(dg).to_mesh(); e.calc_loop_triangles(); L=len(e.loops); vi=np.empty(L,int); e.loops.foreach_get('vertex_index',vi); co=np.empty(len(e.vertices)*3); e.vertices.foreach_get('co',co); co=co.reshape(-1,3); nn=np.array([v.vector[:] for v in e.corner_normals]) if hasattr(e,'corner_normals') else np.array([l.normal[:] for l in e.loops]); T=np.array([t.loops[:] for t in e.loop_triangles]); k=np.concatenate([vi[:,None],np.round(nn*40)],1); _,ix,inv=np.unique(k,axis=0,return_index=True,return_inverse=True); inv=inv.ravel(); VV=co[vi[ix]]; NN=nn[ix]; FF=inv[T]; bpy.data.objects.remove(o); bpy.data.meshes.remove(me)
    if f is not None: VV=np.array([f(*v) for v in VV]); fn=np.cross(VV[FF[:,1]]-VV[FF[:,0]],VV[FF[:,2]]-VV[FF[:,0]]); N2=np.zeros_like(VV); [np.add.at(N2,FF[:,i],fn) for i in range(3)]; N2/=np.maximum(np.linalg.norm(N2,axis=1,keepdims=True),1e-9); NN=N2
    if ax=='x': VV=VV[:,[2,1,0]]*[1,1,-1]; NN=NN[:,[2,1,0]]*[1,1,-1]
    if ax=='y': VV=VV[:,[0,2,1]]*[1,1,-1]; NN=NN[:,[0,2,1]]*[1,1,-1]
    if rot is not None: R=rotm(*rot); VV=VV@R.T; NN=NN@R.T
    return m.add(VV+np.array([0,0,z])+np.array(off),FF,mat,N=NN)
def arch(x,r,y=.12,n=9): return [(x+r*math.cos(a),y+max(0,r*math.sin(a))) for a in np.linspace(math.pi,0,n)]
def tum(w,y0,y1,k): return lambda x,y,z:(x,y,z*(1-k*min(1,max(0,(y-y0)/(y1-y0)))))
def wheel(m,x,z,r=.15,w=.11,hub='#c9ccd0',spokes=0,y=None,metal=1,chunky=0): # uv holds the axle so the game can turn it
    y=r if y is None else y; k=len(m.V); s=1 if z>0 else -1; tm=Mat('#1c1c1d',.88,0,8); n=22 if not chunky else 28; q=.025; prof=[(-w/2,r*.62),(-w/2,r*.9),(-w/2+q,r),(w/2-q,r),(w/2,r*.9),(w/2,r*.62)]; m.lathe(prof,tm,'z',(x,y,z),n)
    if chunky:
        for i in range(chunky): a=i/chunky*6.283; c=(x+math.cos(a)*r,y+math.sin(a)*r,z+(w*.2 if i%2 else -w*.2)); m.box(c,(.045,.055,w*.62),tm,b=.008,rot=(0,0,a),seg=1)
    hm=Mat(hub,.3,metal,8); [m.lathe([(s*w*.32,.001),(s*w*.36,r*.2),(s*w*.18,r*.34),(s*w*.2,r*.55),(s*w*.44,r*.66)],hm,'z',(x,y,z),n,flip=q) for q in(False,True)]; [m.lathe([(-s*w*.4,.001),(-s*w*.4,r*.64)],Mat('#111213',.9,0,8),'z',(x,y,z),14,flip=q) for q in(False,True)]
    for i in range(spokes): a=i/spokes*6.283; m.box((x+math.cos(a)*r*.44,y+math.sin(a)*r*.44,z+s*w*.30),(r*.10,r*.36,.012),Mat('#222325',.6,0,8),b=.004,rot=(0,0,a+1.57),seg=1)
    for j in range(k,len(m.V)): m.U[j]=np.tile([(x+4)/8,(y+1)/8],(len(m.V[j]),1))
def lamp(m,c,r,mat,ax='x',d=.03,ring=CHROME,n=14):
    s=1 if ax[0]!='-' else -1; a=ax[-1]; o=np.array(c,float); m.lathe([(0,r*1.18),(s*d,r*1.18),(s*d*1.1,r)],ring,a,o,n) if ring else 0; m.lathe([(s*d*.9,r),(s*d*1.35,r*.6),(s*d*1.5,.001)],mat,a,o,n)
def seam(m,pts,r=.004,mat=Mat('#0c0c0d',.9)): m.tube(pts,r,mat,n=4,caps=False)
def quad(m,P,mat,flip=0): P=np.array(P,float); return m.add(P,[(0,1,2),(0,2,3)] if not flip else [(0,2,1),(0,3,2)],mat,smooth=False)
def plate(m,x,y,s=1,c='#f2edd8'): m.box((x,y,0),(.012,.05,.20),Mat(c,.5),b=.003,seg=1); [m.box((x+s*.008,y,-.07+i*.028),(.004,.026,.013),BLACK,b=.001,seg=1) for i in range(6) if i!=2]
def bake(m,lods=(1,),rays=26,dist=.5,floor=0.0,scale=1,occ=None):
    a=[x.copy() for x in m.arr()]; a[0]*=scale; o=(a[0],a[5]) if occ is None else occ; a[3][:,3]=.30+.70*ao(a[0],a[1],o,rays,dist,floor); a[3]=np.clip(a[3],0,1); return a
def put(pk,name,m,ratio=(1,.28),**k):
    sc=k.pop('scale',1); low=k.pop('low',0)
    if low: m.V=[np.stack([v[:,0],np.where(v[:,1]>.42,.42+(v[:,1]-.42)*low,v[:,1]),v[:,2]],1) for v in m.V]
    a=bake(m,scale=sc,**k); out=[]
    for i,r in enumerate(ratio):
        b=a if r>=1 else decimate(a,r); V,N,U,C,M,F=b; pk.add(name+(str(i) if len(ratio)>1 else ''),V,N,U,C,F,None,M); out.append(len(F))
    lo=a[0].min(0).round(2); hi=a[0].max(0).round(2); print(name,out,lo,hi,flush=True); return a
