# Volcano Ring 1974. Produced by Jack Orville Rose Jr. Photographs scanned plants (Poly Haven, CC0) and modelled leaves from the front into colour, normal and cut-out cards.
import bpy, numpy as np, math, os, sys, cv2, random
CC='/home/claude/cc0/'; OUT='/tmp/cards/'; os.makedirs(OUT,exist_ok=True)
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.samples=12; s.cycles.use_denoising=False; s.render.film_transparent=True; s.view_settings.view_transform='Standard'; s.cycles.max_bounces=0; s.cycles.transparent_max_bounces=32; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'; s.render.threads_mode='AUTO'; s.world=bpy.data.worlds.new('w'); s.cycles.filter_width=1.0; return s
def load(repo,name): bpy.ops.import_scene.gltf(filepath=f'{CC}{repo}/{name}/1k/{name}_1k.gltf'); return [o for o in bpy.data.objects if o.type=='MESH']
def emit(normal): # swap every material for flat colour or for its normal
    for m in bpy.data.materials:
        if not m.use_nodes: continue
        N=m.node_tree.nodes; L=m.node_tree.links; out=next(n for n in N if n.type=='OUTPUT_MATERIAL'); b=next((n for n in N if n.type=='BSDF_PRINCIPLED'),None)
        if b is None: continue
        e=N.new('ShaderNodeEmission'); t=N.new('ShaderNodeBsdfTransparent'); mx=N.new('ShaderNodeMixShader'); a=b.inputs['Alpha']
        if a.is_linked: L.new(a.links[0].from_socket,mx.inputs[0])
        else: mx.inputs[0].default_value=a.default_value
        if normal:
            g=N.new('ShaderNodeNewGeometry'); v=N.new('ShaderNodeVectorTransform'); v.vector_type='NORMAL'; v.convert_from='WORLD'; v.convert_to='CAMERA'; L.new(g.outputs['Normal'],v.inputs[0]); ma=N.new('ShaderNodeVectorMath'); ma.operation='MULTIPLY_ADD'; ma.inputs[1].default_value=(.5,.5,-.5); ma.inputs[2].default_value=(.5,.5,.5); L.new(v.outputs[0],ma.inputs[0]); L.new(ma.outputs[0],e.inputs[0])
        else:
            c=b.inputs['Base Color']
            if c.is_linked: L.new(c.links[0].from_socket,e.inputs[0])
            else: e.inputs[0].default_value=c.default_value
        L.new(t.outputs[0],mx.inputs[1]); L.new(e.outputs[0],mx.inputs[2]); L.new(mx.outputs[0],out.inputs[0])
def shoot(name,centre,size,W,H,rot=(math.pi/2,0,0),dist=30,clip=None):
    s=bpy.context.scene; cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); s.collection.objects.link(co); s.camera=co; cam.type='ORTHO'; cam.ortho_scale=max(size); co.rotation_euler=rot; from mathutils import Euler,Vector; d=Euler(rot).to_matrix()@Vector((0,0,1)); co.location=Vector(centre)+d*(dist if clip is None else clip); cam.clip_end=dist*2 if clip is None else clip*2; cam.clip_start=.001
    s.render.resolution_x=W; s.render.resolution_y=H; res=[]
    for nm in (0,1):
        s.view_settings.view_transform='Standard' if not nm else 'Raw'; emit(nm); s.render.filepath=f'{OUT}{name}_{"n" if nm else "c"}.png'; bpy.ops.render.render(write_still=True)
    bpy.data.objects.remove(co)
def isolate(o,keep): # keep only faces chosen by a mask
    import bmesh; bm=bmesh.new(); bm.from_mesh(o.data); bm.faces.ensure_lookup_table(); bmesh.ops.delete(bm,geom=[f for f in bm.faces if not keep[f.index]],context='FACES'); bm.to_mesh(o.data); bm.free()
def fc(o): n=len(o.data.polygons); c=np.empty(n*3); o.data.polygons.foreach_get('center',c); m=np.empty(n,int); o.data.polygons.foreach_get('material_index',m); return c.reshape(-1,3),m
def mat(name,col,var=.0,rough=.6):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'); N=m.node_tree.nodes; L=m.node_tree.links; v=N.new('ShaderNodeVertexColor'); v.layer_name='Col'; L.new(v.outputs[0],b.inputs['Base Color']); return m
def mesh(name,V,F,C,m):
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in V],[],F); a=me.color_attributes.new('Col','FLOAT_COLOR','POINT'); a.data.foreach_set('color',np.concatenate([np.asarray(C,float),np.ones((len(C),1))],1).ravel()); o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o); me.materials.append(m); me.shade_smooth(); return o
what=sys.argv[1:] or ['olive','fir','bush','grass','frond','banana','leafy','cane','bamboo','ohia','agave']
rnd=random.Random(4)
if 'olive' in what:
    for t,nm in(('island_tree_01','olive'),('island_tree_02','scrub')):
        reset(); o=load('polyhaven-models-nature-2',t)[0]; c,m=fc(o); lf=[i for i,x in enumerate(o.data.materials) if 'leaves' in x.name][0]; br=[i for i,x in enumerate(o.data.materials) if 'branches' in x.name][0]; P=c[m==lf]; np.random.seed(3)
        cents=[]; # densest outer clumps
        cand=P[np.random.choice(len(P),400)]; dens=[(np.linalg.norm(P-q,axis=1)<.38).sum() for q in cand]
        for i in np.argsort(dens)[::-1]:
            if all(np.linalg.norm(cand[i]-q)>.8 for q in cents): cents.append(cand[i])
            if len(cents)==4: break
        me=o.data.copy()
        for k,q in enumerate(cents):
            o.data=me.copy(); d=np.linalg.norm((c-q)*[1,1,1],axis=1); wob=.5+.10*np.sin(c[:,0]*9+k)+.08*np.sin(c[:,2]*11); isolate(o,(d<wob)&((m==lf)|(m==br))); shoot(f'{nm}{k}',q,(1.15,1.15),512,512,rot=(math.pi/2,0,k*1.3))
if 'fir' in what:
    reset(); L=load('polyhaven-models-nature','fir_sapling_medium'); o=[x for x in L if '_a_' in x.name][0]
    for x in L:
        if x is not o: bpy.data.objects.remove(x)
    c,m=fc(o); r=np.hypot(c[:,0],c[:,1]); a=np.arctan2(c[:,1],c[:,0]); me=o.data.copy()
    for k,(z0,z1,a0) in enumerate([(2.6,3.5,.2),(3.6,4.5,2.0),(5.0,5.8,3.9),(1.7,2.6,5.2)]):
        o.data=me.copy(); da=np.abs((a-a0+math.pi)%(2*math.pi)-math.pi); isolate(o,(da<.32+.25/np.maximum(r,.3))&(c[:,2]>z0-r*.25)&(c[:,2]<z1-r*.12)&(r>.05)); cc,_=fc(o); lo,hi=cc.min(0),cc.max(0); L_=hi[:2]; ln=np.hypot(cc[:,0],cc[:,1]).max(); mid=(math.cos(a0)*ln/2,math.sin(a0)*ln/2,(lo[2]+hi[2])/2); shoot(f'fir{k}',mid,(ln*1.04,ln*1.04),768,512,rot=(math.radians(28),0,a0)); print('fir',k,ln,lo,hi)
if 'bush' in what:
    reset(); L=load('polyhaven-models-nature','didelta_spinosa'); 
    for k,x in enumerate(L):
        for y in L: y.hide_render=y is not x
        x.location=(0,0,0); d=x.dimensions; bpy.context.view_layer.update(); bb=np.array([x.matrix_world@__import__('mathutils').Vector(v) for v in x.bound_box]); c0=(bb.min(0)+bb.max(0))/2; s=max(d[0],d[2]); shoot(f'bush{k}',c0,(s*1.03,)*2,640,640)
if 'grass' in what:
    reset(); L=load('polyhaven-models-nature-2','grass_medium_01'); src=[x for x in L if '_mid_' in x.name or 'large' in x.name or 'small' in x.name]
    for x in L: x.hide_render=True
    for k in range(3):
        cp=[]
        for i in range(70):
            s=rnd.choice(src); y=bpy.data.objects.new('g',s.data); bpy.context.scene.collection.objects.link(y); y.location=(rnd.uniform(-.5,.5),rnd.uniform(-.12,.12),0); y.rotation_euler=(0,0,rnd.random()*6.28); q=rnd.uniform(1.1,2.4)*(1.25-abs(y.location[0])*.8); y.scale=(q,q,q*rnd.uniform(1,1.5)); cp.append(y)
        bpy.context.view_layer.update(); shoot(f'grass{k}',(0,0,.26),(1.2,1.2),1024,512); [bpy.data.objects.remove(y) for y in cp]
def frondmesh(n,Lr,wl,droop,col0,col1,leafw,z0=0,twist=.0,seed=1,sweep=.55):
    R=random.Random(seed); V=[];F=[];C=[]
    def leaf(p,d,L,w,c,sag):
        px=np.array([-d[2],0,d[0]]); k=6; b=len(V)
        for i in range(k+1):
            u=i/k; q=p+d*L*u+np.array([0,0,-1])*sag*L*u*u; hw=w*math.sin(math.pi*min(1,u*.93+.07))**.7; V.extend([q-px*hw,q+np.array([0,-.006*hw*20,0]),q+px*hw]); cc=np.array(c)*(1-.25*u+.1*R.random()); C.extend([cc*.92,cc*1.15,cc*.92])
        for i in range(k):
            a=b+i*3; F.extend([(a,a+1,a+4,a+3),(a+1,a+2,a+5,a+4)])
    # stem along x, leaflets up and down in z
    m=24; b=len(V)
    for i in range(m+1):
        u=i/m; hw=.022*(1-u*.85); V.extend([np.array([u*Lr,-.02,-hw]),np.array([u*Lr,-.02,hw])]); C.extend([np.array([.36,.40,.13])]*2)
    for i in range(m): a=b+i*2; F.append((a,a+1,a+3,a+2))
    for i in range(n):
        u=.08+.92*(i+R.random()*.5)/n; L=wl*(math.sin(math.pi*(.12+.80*u))**.75)*R.uniform(.88,1.08)
        for s in(-1,1):
            an=sweep+u*.55+R.uniform(-.07,.07); d=np.array([math.sin(an),0,s*math.cos(an)]); t=R.random(); col=np.array(col0)*(1-t)+np.array(col1)*t
            if R.random()<.05: col=np.array([.34,.27,.09])
            leaf(np.array([u*Lr,0,0]),d,L,leafw*R.uniform(.8,1.15),col,droop*.0)
    return V,F,C
if 'frond' in what:
    reset(); m=mat('leaf',0)
    for k in range(2):
        V,F,C=frondmesh(58,4.0,.62,0,(.055,.13,.025),(.13,.21,.045),.024,seed=k+3); o=mesh('f',V,F,C,m); shoot(f'frond{k}',(2,0,0),(4.05,1),1536,384); bpy.data.objects.remove(o)
if 'banana' in what:
    reset(); m=mat('leaf',0); R=random.Random(8); V=[];F=[];C=[]; n=60; k=14; L=2.6
    for i in range(n+1):
        u=i/n; w=.40*math.sin(math.pi*min(1,u*.97+.03))**.42*(1-.12*u)
        for j in range(-k,k+1):
            t=j/k; tear=.05*max(0,abs(t)-.55)*(1 if math.sin(i*2.1+(j>0)*3)>.55 else 0); V.append(np.array([u*L-abs(t)*.16+tear,-(1-abs(t))*.05,t*w])); rib=1-.35*math.exp(-abs(t)*14); vein=.88+.16*math.sin((u*L-abs(t)*.2)*130); g=np.array([.10,.20,.03])*(.85+.3*u)*vein; edge=max(0,abs(t)-.93)*9; C.append(g*(1-edge)+np.array([.28,.2,.06])*edge+np.array([.16,.18,.05])*math.exp(-abs(t)*30))
    for i in range(n):
        for j in range(2*k):
            if (i%7==3 and j in(0,1,2,2*k-1,2*k-2)) or (i%11==5 and j<5): continue
            a=i*(2*k+1)+j; F.append((a,a+1,a+2*k+2,a+2*k+1))
    mesh('b',V,F,C,m); shoot('banana0',(1.3,0,0),(2.64,1),1024,384)
def clump(name,pics,n,size,W,H,seed,spread,tint=(1,1,1),aspect=1):
    # leaf photographs scattered on twigs
    reset(); R=random.Random(seed); ob=[]
    for i in range(n):
        im,crop=pics[R.randrange(len(pics))]; a=R.random()*6.28; r=math.sqrt(R.random())*spread; x,z=math.cos(a)*r*aspect,math.sin(a)*r; s=R.uniform(.75,1.2)*size; me=bpy.data.meshes.new('l'); me.from_pydata([(-.5,0,0),(.5,0,0),(.5,0,1),(-.5,0,1)],[],[(0,1,2,3)]); uv=me.uv_layers.new(); u0,v0,u1,v1=crop
        for l,(q,w) in enumerate([(u0,v0),(u1,v0),(u1,v1),(u0,v1)]): uv.data[l].uv=(q,w)
        o=bpy.data.objects.new('l',me); bpy.context.scene.collection.objects.link(o); as_=(u1-u0)/(v1-v0); o.scale=(s*as_,1,s); o.location=(x,R.uniform(-.4,.4),z); o.rotation_euler=(R.uniform(-.9,.5),R.uniform(-.5,.5)+math.atan2(x,z+.35)*.9,R.uniform(-.8,.8)); mn='m_'+im
        m=bpy.data.materials.get(mn)
        if not m:
            m=bpy.data.materials.new(mn); m.use_nodes=True; N=m.node_tree.nodes; L=m.node_tree.links; b=next(q for q in N if q.type=='BSDF_PRINCIPLED'); base=f'{CC}ambientcg-atlases/{im}/1K-JPG/{im}_1K-JPG_'; t=N.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(base+'Color.jpg'); mu=N.new('ShaderNodeMix'); mu.data_type='RGBA'; mu.blend_type='MULTIPLY'; mu.inputs[0].default_value=1; L.new(t.outputs[0],mu.inputs[6]); mu.inputs[7].default_value=(*tint,1); L.new(mu.outputs[2],b.inputs['Base Color']); q=N.new('ShaderNodeTexImage'); q.image=bpy.data.images.load(base+'Opacity.jpg'); q.image.colorspace_settings.name='Non-Color'; L.new(q.outputs[0],b.inputs['Alpha'])
        me.materials.append(m)
    shoot(name,(0,0,.1),(2.3,2.3),W,H)
if 'leafy' in what:
    g=lambda im,nx,ny,l=None:[(im,(i/nx,j/ny,(i+1)/nx,(j+1)/ny)) for i in range(nx) for j in range(ny)]
    for k in range(3): clump(f'leafy{k}',g('LeafSet024',3,3),330,.31,512,512,k+1,.88,(.62,.72,.5))
    for k in range(2): clump(f'heart{k}',g('LeafSet023',2,3),200,.36,512,512,k+11,.86,(.55,.7,.5))
    for k in range(2): clump(f'fir{k}',[('LeafSet019',(0.02,.02,.98,.42)),('LeafSet019',(0.02,.42,.98,.72)),('LeafSet019',(.15,.74,.85,.98))],46,.62,512,512,k+31,.8,(.62,.7,.62))
    for k in range(2): clump(f'ohia{k}',g('LeafSet001',3,2),260,.28,512,512,k+21,.88,(.5,.6,.42))
if 'cane' in what:
    for nm,cnt,hh,col,stem in(('cane',26,3.4,((.10,.19,.03),(.26,.30,.07)),(.36,.33,.12)),('bamboo',16,3.4,((.09,.20,.03),(.19,.28,.06)),(.24,.30,.08)),('reed',40,2.6,((.20,.20,.07),(.34,.28,.12)),(.4,.32,.16))):
        reset(); m=mat('leaf',0); R=random.Random(5); V=[];F=[];C=[]
        def blade(p,d,L,w,c,sag):
            k=8; b=len(V); s=np.array([d[2],0,-d[0]]); s/=np.linalg.norm(s)
            for i in range(k+1):
                u=i/k; q=p+d*L*u+np.array([0,0,-1])*sag*L*u*u; hw=w*(1-u**2.2)*(.4+.6*min(1,u*5)); V.extend([q-s*hw,q+np.array([0,-.01,0]),q+s*hw]); cc=np.array(c)*R.uniform(.9,1.1); C.extend([cc,cc*1.25,cc])
            for i in range(k): a=b+i*3; F.extend([(a,a+1,a+4,a+3),(a+1,a+2,a+5,a+4)])
        for i in range(cnt):
            x=R.uniform(-.85,.85); y=R.uniform(-.3,.3); h=hh*R.uniform(.72,1.0); lean=R.uniform(-.08,.08); b=len(V); w=.018 if nm=='cane' else .026 if nm=='bamboo' else .006
            for j in range(13):
                u=j/12; V.extend([np.array([x+lean*h*u*u-w,y,h*u]),np.array([x+lean*h*u*u+w,y,h*u])]); cc=np.array(stem)*(.75 if j%2 else 1.1); C.extend([cc*.8,cc*1.2])
            for j in range(12): a=b+j*2; F.append((a,a+1,a+3,a+2))
            for j in range(16 if nm=='cane' else 34 if nm=='bamboo' else 5):
                u=R.uniform(.3 if nm=='cane' else .25,1); s=R.choice((-1,1)); an=R.uniform(.25,1.0) if nm!='bamboo' else R.uniform(.7,1.5); t=R.random(); c=np.array(col[0])*(1-t)+np.array(col[1])*t; blade(np.array([x+lean*h*u*u,y+R.uniform(-.1,.1),h*u]),np.array([s*math.sin(an),0,math.cos(an)]),R.uniform(.7,1.3) if nm=='cane' else R.uniform(.22,.42) if nm=='bamboo' else R.uniform(.6,1.1),.022 if nm=='cane' else .02 if nm=='bamboo' else .012,c,R.uniform(.4,1.1))
        mesh('c',V,F,C,m); shoot(nm+'0',(0,0,hh*.52),(hh*1.08,)*2,512,768)
