# Millrace. Produced by Jack Orville Rose Jr. Traces the light of each workshop in Blender's Cycles and stores it as light sheets and a grid of light probes.
import sys,os,json,math,time,numpy as np; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from kit import *; import levels, bpy
from mathutils.bvhtree import BVHTree; from mathutils import Vector
id=sys.argv[1]; RES=int(sys.argv[2]); SPP=int(sys.argv[3]); PSPP=int(sys.argv[4]) if len(sys.argv)>4 else SPP*2; OUT='public/lv/'; os.makedirs(OUT,exist_ok=True); TT=time.time()
AV=json.load(open('build/avg.json')); L=levels.LEVELS[id](); k=L.k.finish(); INFO=json.load(open('build/props/info.json'))
den=34.
while True:
    f=k.pack(RES,den)
    if f: break
    den*=.97
print(id,'verts',len(k.P),'tris',len(k.I),'charts',len(k.charts),'den %.1f fill %.2f'%(den,f),'props',len(L.props),'lights',len(L.lights),flush=True)
b2=lambda P:np.stack([P[:,0],-P[:,2],P[:,1]],1)
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.render.engine='CYCLES'; cy=sc.cycles; cy.device='CPU'; cy.samples=SPP; cy.use_adaptive_sampling=False; cy.max_bounces=7; cy.diffuse_bounces=6; cy.glossy_bounces=0; cy.caustics_reflective=False; cy.sample_clamp_indirect=6.; cy.use_denoising=False; sc.render.bake.margin=2; sc.render.bake.margin_type='EXTEND'; sc.render.threads_mode='AUTO'
def mesh(name,P,I,uv=None,col=None,em=None):
    me=bpy.data.meshes.new(name); me.vertices.add(len(P)); me.vertices.foreach_set('co',b2(P).astype(np.float32).ravel()); n=len(I); me.loops.add(n*3); me.loops.foreach_set('vertex_index',I.astype(np.int32).ravel()); me.polygons.add(n); me.polygons.foreach_set('loop_start',np.arange(n,dtype=np.int32)*3); me.update(calc_edges=True)
    if uv is not None: me.uv_layers.new(name='l').data.foreach_set('uv',uv[I.ravel()].astype(np.float32).ravel())
    if col is not None: a=me.attributes.new('alb','FLOAT_COLOR','POINT'); a.data.foreach_set('color',np.concatenate([col,np.ones((len(col),1))],1).astype(np.float32).ravel())
    o=bpy.data.objects.new(name,me); sc.collection.objects.link(o); return o
def mat(name,img=None,attr=True,c=(.5,.5,.5)):
    m=bpy.data.materials.new(name); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); o=t.nodes.new('ShaderNodeOutputMaterial'); d=t.nodes.new('ShaderNodeBsdfDiffuse'); t.links.new(d.outputs[0],o.inputs[0]); d.inputs[0].default_value=(*c,1)
    if attr: a=t.nodes.new('ShaderNodeAttribute'); a.attribute_name='alb'; t.links.new(a.outputs[0],d.inputs[0])
    if img: i=t.nodes.new('ShaderNodeTexImage'); i.image=img; t.nodes.active=i; i.select=True
    return m
img=bpy.data.images.new('lm',RES,RES,alpha=False,float_buffer=True); img.colorspace_settings.name='Non-Color'
av=np.array([AV[m] for m in MN]); alb=np.clip(av[k.M]*k.C,0.01,.88); met=np.array([MATS[m][1] for m in MN])[k.M]; alb=alb*(1-met[:,None]*.35); gl=k.M==MI['glow']
uv=np.where(k.L<0,-.5,k.L); uv[:,1]=np.where(k.L[:,1]<0,-.5,1-k.L[:,1]); keep=~gl[k.I[:,0]]
st=mesh('static',k.P,k.I[keep],uv,alb); st.data.materials.append(mat('m',img)); bad=(k.L[k.I][:,0,0]<0)
# scanned props only cast and bounce light
pm={}
for p in L.props:
    n=p[0]
    if n not in pm: z=np.load(f'build/props/{n}.npz'); o=mesh('p_'+n,z['P'],z['I']); o.data.materials.append(mat('p_'+n,None,False,tuple(AV['props'].get(n,(.3,.25,.2))))); pm[n]=o.data; bpy.data.objects.remove(o)
    o=bpy.data.objects.new(n,pm[n]); sc.collection.objects.link(o); from mathutils import Matrix
    R=rotm(p[4],p[6],p[7])*p[5]; C=np.array([[1,0,0],[0,0,-1],[0,1,0]]); M=np.eye(4); M[:3,:3]=C@R@C.T if False else C@R@np.linalg.inv(C); M[:3,3]=C@np.array(p[1:4]); o.matrix_world=Matrix(M.tolist())
for l in L.lights:
    d=bpy.data.lights.new('l','SPOT' if l['t']=='spot' else 'POINT'); d.energy=l['e']*(4.2 if l['t']=='spot' else 2.4); d.color=l['c']; d.shadow_soft_size=l['r']; 
    if l['t']=='spot': d.spot_size=math.radians(150); d.spot_blend=.55
    o=bpy.data.objects.new('l',d); sc.collection.objects.link(o); o.location=b2(np.array([l['p']]))[0]
s=np.array(L.sun['d'],float); s/=np.linalg.norm(s); d=bpy.data.lights.new('sun','SUN'); d.energy=L.sun['e']; d.color=L.sun['c']; d.angle=.012; so=bpy.data.objects.new('sun',d); sc.collection.objects.link(so); so.rotation_mode='QUATERNION'; so.rotation_quaternion=Vector(b2(s[None])[0]).to_track_quat('Z','Y')
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; t=w.node_tree; t.nodes.clear(); o=t.nodes.new('ShaderNodeOutputWorld'); bg=t.nodes.new('ShaderNodeBackground'); t.links.new(bg.outputs[0],o.inputs[0]); bg.inputs[1].default_value=L.world['e']*1.3; r=t.nodes.new('ShaderNodeValToRGB'); tc=t.nodes.new('ShaderNodeTexCoord'); sx=t.nodes.new('ShaderNodeSeparateXYZ'); t.links.new(tc.outputs['Generated'],sx.inputs[0]); t.links.new(sx.outputs[2],r.inputs[0]); t.links.new(r.outputs[0],bg.inputs[0]); e=r.color_ramp.elements; e[0].position=0; e[0].color=(*[v*.35 for v in L.world.get('g',L.world['h'])],1); e[1].position=1; e[1].color=(*L.world['z'],1); n=e.new(.02); n.color=(*L.world['h'],1); n=e.new(.35); n.color=(*[(a+b)/2 for a,b in zip(L.world['h'],L.world['z'])],1)
# probe cubes
lo,hi=k.P.min(0),k.P.max(0); lo=np.maximum(lo,[-60,-.1,-60]); STEP=np.array(L.__dict__.get('pstep',[1.35,1.25,1.35])); hi=np.minimum(hi,[60,L.__dict__.get('ptop',9.),60]); nn=np.ceil((hi-lo-.8)/STEP).astype(int)+1; org=lo+(hi-lo-(nn-1)*STEP)/2; org[1]=.45
G=np.stack(np.meshgrid(*[np.arange(v) for v in nn],indexing='ij'),-1).reshape(-1,3); C=org+G*STEP; N=len(C); q=.012; PR=1; 
while PR*PR<N*6: PR*=2
CELL=4; PW=int(math.ceil(math.sqrt(N*6)))*CELL; PW+=(-PW)%4; cols=PW//CELL
DIR=np.array([[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],float); cu=[];cv=[]
for d in DIR: b=basis(d); x,z=b[:,2],b[:,0]; cu.append(np.stack([d-x-z,d+x-z,d+x+z,d-x+z])*q)
cu=np.array(cu); PP=(C[:,None,None]+cu[None]).reshape(-1,3); ii=np.arange(N*6)*4; PI=np.stack([ii,ii+1,ii+2,ii,ii+2,ii+3],1).reshape(-1,3); cell=np.arange(N*6); cx,cyy=(cell%cols)*CELL,(cell//cols)*CELL; r0,r1=.4,CELL-1-.0+.4-.8+.2
UV=np.stack([np.stack([cx+a,cyy+b],1) for a,b in((.0,.0),(CELL-1,.0),(CELL-1,CELL-1),(.0,CELL-1))],1).reshape(-1,2)/PW
pimg=bpy.data.images.new('pm',PW,PW,alpha=False,float_buffer=True); pimg.colorspace_settings.name='Non-Color'
a,b,c=PP[PI[:,0]],PP[PI[:,1]],PP[PI[:,2]]; fl=(np.cross(b-a,c-a)*np.repeat(np.tile(DIR,(N,1)),2,0)).sum(1); print('probe grid',nn,'faces out',(fl>0).mean(),flush=True)
if (fl>0).mean()<.5: PI=PI[:,::-1]
po=mesh('probes',PP,PI,UV); po.data.materials.append(mat('pm',pimg,False,(.5,.5,.5))); po.visible_diffuse=False; po.visible_shadow=False; po.visible_camera=False
dg=bpy.context.evaluated_depsgraph_get(); bvh=BVHTree.FromPolygons([tuple(v) for v in b2(k.P)],[tuple(int(x) for x in f) for f in k.I[keep]]); rg=np.random.default_rng(1); dirs=rg.normal(size=(24,3)); dirs/=np.linalg.norm(dirs,axis=1,keepdims=True); valid=np.zeros(N,bool); near=np.zeros(N)
for i,pos in enumerate(b2(C)):
    bk=0; h=0; mn=9
    for d in dirs:
        loc,nr,ix,ds=bvh.ray_cast(Vector(pos),Vector(d),30)
        if ix is None: continue
        h+=1; bk+=nr.dot(Vector(d))>0; mn=min(mn,ds)
    valid[i]=bk<=max(2,h*.16); near[i]=mn
print('probes valid',valid.mean(),flush=True)
def bake(o,im,spp,flt,sun):
    so.hide_render=not sun; cy.samples=spp; bpy.ops.object.select_all(action='DESELECT') if bpy.context.view_layer.objects.active else None
    for x in sc.objects: x.select_set(False)
    o.select_set(True); bpy.context.view_layer.objects.active=o; t0=time.time(); bpy.ops.object.bake(type='DIFFUSE',pass_filter=flt,use_clear=True,margin=2); W=im.size[0]; A_=np.empty(W*W*4,np.float32); im.pixels.foreach_get(A_); print('  bake',o.name,flt,sun,'%.0fs'%(time.time()-t0),flush=True); return A_.reshape(W,W,4)[:,:,:3].copy()
LM=bake(st,img,SPP,{'INDIRECT'},True)+bake(st,img,max(8,SPP//2),{'DIRECT'},False)
np.save(f'build/{id}_raw.npy',LM.astype(np.float16)); im=LM[::-1].copy()
import pyoidn; 
def den_(im): # only the light, never the seams: each chart is packed with its own border
    dv=pyoidn.Device(); dv.commit(); f=pyoidn.Filter(dv,pyoidn.OIDN_FILTER_TYPE_RT_LIGHTMAP); a=np.ascontiguousarray(im.astype(np.float32)); o=np.zeros_like(a); f.set_image(pyoidn.OIDN_IMAGE_COLOR,a,pyoidn.OIDN_FORMAT_FLOAT3,a.shape[1],a.shape[0]); f.set_image(pyoidn.OIDN_IMAGE_OUTPUT,o,pyoidn.OIDN_FORMAT_FLOAT3,a.shape[1],a.shape[0]); f.commit(); f.execute(); e=dv.get_error() if hasattr(dv,'get_error') else None; print('  denoise',e,float(a.mean()),float(o.mean()),flush=True); return o
try: im=den_(im)
except Exception as e: print('oidn failed',e)
sel=im[im.max(2)>1e-5]; rng_=float(np.clip(np.percentile(sel.max(1),99.7),.5,24)); enc=np.clip(im/rng_,0,1)**(1/2.6); enc=np.clip(enc*255+np.random.default_rng(0).random(enc.shape)-.0,0,255).astype(np.uint8)
from PIL import Image; Image.fromarray(enc).save(OUT+id+'_lm.webp',quality=93,method=5)
pr=bake(po,pimg,PSPP,{'INDIRECT'},True)+bake(po,pimg,PSPP//2,{'DIRECT'},False); v=np.zeros((N*6,3)); 
for a in(1,2):
    for b in(1,2): v+=pr[cyy+b-0,cx+a]/4
v=v.reshape(N,6,3); V=v.reshape(*nn,6,3).copy(); ok=valid.reshape(*nn)
for it in range(12): # fill probes that sit inside walls from their neighbours
    if ok.all(): break
    nw=ok.copy(); Vn=V.copy(); acc=np.zeros_like(V); cnt=np.zeros(nn)
    for ax in range(3):
        for sg in(-1,1):
            a=np.roll(ok,sg,ax).copy(); b=np.roll(V,sg,ax); sl=[slice(None)]*3; sl[ax]=0 if sg>0 else -1; a[tuple(sl)]=False; acc+=b*a[...,None,None]; cnt+=a
    m=(~ok)&(cnt>0); V[m]=acc[m]/cnt[m][:,None,None]; ok=ok|m
F=np.zeros((6,nn[2],nn[1],nn[0],4),np.float16); F[...,:3]=V.transpose(3,2,1,0,4); F[...,3]=1; open(OUT+id+'_pr.bin','wb').write(gzip.compress(F.tobytes(),8,mtime=0))
g=L.g.finish() if L.g.p else None; kits=dict(static=k); 
if g is not None: kits['glass']=g
for n,d in L.dyn.items(): kits['dyn_'+n]=d
meta=dict(id=id,lmRange=rng_,probe=dict(n=nn.tolist(),o=org.round(4).tolist(),s=STEP.tolist()),sun=L.sun,world=L.world,doors=L.doors,parts=L.parts,props=L.props,lights=[dict(p=l['p'],c=l['c'],e=l['e'],t=l['t']) for l in L.lights],col=k.col,ramps=L.ramps,floors=L.floors,birds=L.birds,notes=L.notes,caps=L.caps,spawn=[float(x) for x in L.spawn],bay=[float(x) for x in L.bay],anim=L.anim,zones=L.zones,steam=L.steam,fires=L.fires,extra=L.__dict__.get('extra',{}),mats=sorted(set(k.M.tolist())|set(sum([d.M.tolist() if hasattr(d,'M') else [] for d in L.dyn.values()],[]))))
class J(json.JSONEncoder):
    def default(s,o): return o.item() if hasattr(o,'item') else o.tolist()
meta=json.loads(json.dumps(meta,cls=J)); n=write(OUT+id+'.bin',kits,meta); print(id,'done %.0fs'%(time.time()-TT),'range %.2f'%rng_,[f+' %dK'%(os.path.getsize(OUT+f)//1024) for f in sorted(os.listdir(OUT)) if f.startswith(id)],flush=True)
