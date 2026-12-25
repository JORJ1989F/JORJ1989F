# Story pictures, portraits, guide pictures and the icon, with real strands of fur. Produced by Jack Orville Rose Jr
import sys; A=sys.argv[1:]; sys.argv=['x','none']; sys.path.insert(0,'/home/claude/gb/bl')
from models import *; import zones
from zones import *
O='/home/claude/gb/story/'; os.makedirs(O,exist_ok=True)
def fur(o,L=.03,dens=15000,seed=1):
    if o.name.split('.')[0] in('mouth','mo','brow','br','an','wh','ant','st'): return
    m=o.data.materials[0].name if o.data.materials else ''
    C={'mole':('#75616f',1.),'molel':('#9c8d9e',.8),'molep':('#eba9a2',.5),'beey':('#eda824',.9),'beeb':('#33261f',.9),'goose':('#f7f1e4',1.1)}.get(m)
    if not C: return
    me=o.data; me.calc_loop_triangles(); V=np.empty(len(me.vertices)*3); me.vertices.foreach_get('co',V); V=V.reshape(-1,3); N_=np.empty(len(me.vertices)*3); me.vertices.foreach_get('normal',N_); N_=N_.reshape(-1,3); F=np.array([t.vertices for t in me.loop_triangles]); s=np.array(o.scale); W=V*s; a=np.cross(W[F[:,1]]-W[F[:,0]],W[F[:,2]]-W[F[:,0]]); ar=np.linalg.norm(a,axis=1)/2; n=int(ar.sum()*dens); r=np.random.RandomState(seed); q=r.choice(len(F),n,p=ar/ar.sum()); u,v=r.rand(n),r.rand(n); f=u+v>1; u[f],v[f]=1-u[f],1-v[f]; w=1-u-v
    P=W[F[q,0]]*w[:,None]+W[F[q,1]]*u[:,None]+W[F[q,2]]*v[:,None]; D=(N_[F[q,0]]*w[:,None]+N_[F[q,1]]*u[:,None]+N_[F[q,2]]*v[:,None])/s; D/=np.linalg.norm(D,axis=1)[:,None]+1e-9; ln=L*C[1]*r.uniform(.6,1.25,n)[:,None]; bend=r.normal(size=(n,3))*.6+np.array([0,.0,-.3]); K=3; pts=np.stack([P+D*ln*t+bend*ln*t*t*.8 for t in np.linspace(0,1,K)],1)
    h=bpy.data.hair_curves.new('fur'); h.add_curves([K]*n); h.attributes['position'].data.foreach_set('vector',pts.astype(np.float32).ravel()); rd=h.attributes.get('radius') or h.attributes.new('radius','FLOAT','POINT'); rd.data.foreach_set('value',np.tile(np.array([.0024,.0019,.0006],np.float32),n)); hm=mat('fur_'+m,C[0],tuple(min(1,x*1.35) for x in hexc(C[0])[:3])+(1,),rough=.65,bump=0,scale=3,sheen=.3); h.materials.append(hm); x=bpy.data.objects.new('fur',h); bpy.context.scene.collection.objects.link(x); x.parent=o.parent; x.matrix_basis=Matrix.LocRotScale(o.location,o.rotation_euler,None)
def group(fn,loc=(0,0,0),yaw=0,s=1,tilt=(0,0),furry=True,skip=()):
    b=new(); fn(); obs=[o for o in bpy.context.scene.objects if o not in b]
    if furry: [fur(o,seed=i) for i,o in enumerate(obs) if o.type=='MESH' and o.parent is None]
    obs=[o for o in bpy.context.scene.objects if o not in b]; e=bpy.data.objects.new('g',None); bpy.context.scene.collection.objects.link(e)
    for o in obs:
        if o.parent is None: o.parent=e
    e.location=loc; e.rotation_euler=(tilt[0],tilt[1],yaw); e.scale=(s,)*3; return e
def G_otto(mood=0,can_=True):
    def f(): m=M(); mole_body(m); mole_head(m,mood=mood); (can(m) if can_ else None)
    return f
def G_rot():
    m=M(); wm=mat('syc','#8f7a2c','#d8c766','leaf',.5,1.4,.5)
    for sx in(-1,1):
        for q in range(2): place(leaf('blade',wm,L=.72,W=.24,curl=.15,fold=.05,shape='petal'),(sx*1.0,-.08,.48),(.12,0,q*PI+.6*sx))
def G_dot(mood=0): return lambda:(lambda m:(bee_body(m,mood),wings(m),[setattr(o,'x',0) for o in ()]))(M())
def G_dotw(mood=0):
    def f():
        m=M(); bee_body(m,mood); wings(m); 
        for q in(0,1): place(leaf('w',m['wing'],L=.75*(1-.25*q),W=.34,curl=.1,fold=.03,shape='petal'),(0,-.06*q,0),(.1,0,PI/2+.25-q*.75))
    return f
def G_quill(mood=0): return lambda:goose_body(M(),mood)
def cam(loc,look,fov=36,fstop=.2,focus=None):
    c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); bpy.context.scene.collection.objects.link(o); o.location=loc; d=Vector(look)-Vector(loc); o.rotation_euler=d.to_track_quat('-Z','Y').to_euler(); c.angle=math.radians(fov); c.clip_end=500; c.dof.use_dof=True; c.dof.focus_distance=(Vector(focus or look)-Vector(loc)).length; c.dof.aperture_fstop=fstop; bpy.context.scene.camera=o
def model_at(name,loc,yaw=0,s=1,tilt=(0,0)): return group(lambda:B[name](),loc,yaw,s,tilt,False)
def shroom(i,loc,s=1.,droop=0,glow=0,yaw=0):
    b=new(); PARTS.clear(); B['shrooms'](); keep=[p for p in PARTS if p.name=='m%d'%i][0].objs; [bpy.data.objects.remove(o) for p in PARTS if p.name!='m%d'%i for o in p.objs]; e=bpy.data.objects.new('g',None); bpy.context.scene.collection.objects.link(e)
    for o in keep:
        if o.parent is None: o.parent=e
    e.location=loc; e.scale=(s,)*3; e.rotation_euler=(0,droop,yaw)
    if glow: point((loc[0],loc[1]-.2*s,loc[2]+.6*s),glow,['#ff5a3a','#ffc04a','#fff0d0','#5ab4ff','#d58aff'][i],.3); mt=MATS['cap%d'%i]; p=[x for x in mt.node_tree.nodes if x.type=='BSDF_PRINCIPLED'][0]; p.inputs['Emission Color'].default_value=hexc(['#ff5a3a','#ffc04a','#fff0d0','#5ab4ff','#d58aff'][i]); p.inputs['Emission Strength'].default_value=1.3
def finish_pic(n,spp=26,exp=0): setup(1600,900,spp,exposure=exp); bpy.context.scene.render.threads=2; render(O+n+'.png')
def s_intro():
    zones.bench(); m=M(); group(G_otto(2),(-2.6,4.6,1.9),PI-.45,1.75,(.05,.1)); group(G_rot,(-2.6,4.6,1.9),PI-.45,1.75,furry=False); group(G_dotw(1),(1.7,4.0,3.5),PI+.5,1.35,(.1,-.1)); [shroom(i,(-7.2+i*2.9,1.2+(i%2)*.5,0),1.15,yaw=0) for i in range(5)]; model_at('head',(8.2,13,.6),-.5,2.); tube('v',spline([(8.2,13.4,.9),(11,14.5,1.),(13,13,.8),(16,15,.9),(20,14,.7)],50),.45,m['vine'],14); cam((1.2,-9.5,4.0),(-.2,5,1.9),40,.12,(-2.4,3.8,2)); finish_pic('s_intro')
def s_fern():
    zones.fern(); m=M(); group(G_otto(1),(-4.2,5,1.7),PI+.5,1.7,(.06,-.08)); group(G_rot,(-4.2,5,1.7),PI+.5,1.7,furry=False); group(G_dotw(1),(-.6,4.2,3.6),PI+.35,1.3); boulder(mat('rock','#3a413b','#767d70'),(5,7,.2),1.9,7); group(G_quill(0),(5,6.7,1.2),PI-.45,1.8); lw=mat('lw','#b99b6a','#e0c896','wood',.7,1.4,.3); [box('tr',lw,(.18,.18,random.Random(i).uniform(2,4.5)),(-1+i*.7,8.5+(i%3)*.6,.6),(1.2+i*.1,.5*(i%3),i)) for i in range(9)]; cam((.6,-9,4.6),(.2,5.5,2.2),40,.12,(-2,5,2.4)); finish_pic('s_fern')
def s_orchid():
    zones.orchidroom(); m=M(); group(G_quill(1),(2.6,5.6,0),PI-.35,2.1,(.06,0)); gl=glass('tonic','#8fe07a'); lathe('btl',[(.02,0),(.5,.02),(.55,.1),(.55,1.1),(.2,1.45),(.2,1.8),(.26,1.82),(.26,1.95),(.02,1.95)],gl,30).location=(.6,4.2,.02); lathe('liq',[(.02,.05),(.48,.07),(.48,.35),(.02,.36)],mat('liq','#7af05a','#b8ff8a',rough=.1,bump=0,emit='#6aff4a',es=.8),24).location=(.6,4.2,.02); box('lb',mat('pap','#f3e7c8','#fff4dc','cloth',.8,3,.1),(.7,.06,.5),(.6,3.66,.62),bev=.01); group(G_otto(1),(-3.4,5.2,1.6),PI+.55,1.7,(.05,-.05)); group(G_rot,(-3.4,5.2,1.6),PI+.55,1.7,furry=False); group(G_dotw(1),(-.6,6,4.2),PI,1.3); cam((-.2,-8.5,4.2),(-.1,5.5,2.2),40,.12,(1,5,2)); finish_pic('s_orchid',26,.4)
def s_cellar():
    zones.cellar(); m=M(); group(G_otto(1),(-3.2,5,1.05),PI+.4,1.8,(.16,-.16)); group(G_quill(2),(3.4,6,0),PI-.35,2.,(0,0)); group(G_dotw(1),(-.2,5.4,3.4),PI+.2,1.3,(.2,0)); [shroom(i,(-6.6+i*2.2+(i>2)*3.,2.2+(i%2)*.6,0),1.,.32*(1 if i%2 else -1)) for i in range(5)]; model_at('lantern',(1.2,4.6,1.6),PI,1.); point((1.2,4.2,2.2),420,'#ffb45a',.4); cam((.3,-8.5,3.9),(.1,5.6,1.9),40,.12,(-1,5,2)); finish_pic('s_cellar',26,.45)
def s_dome():
    zones.dome(); m=M(); PARTS.clear(); b=new(); B['tangle'](); [bpy.data.objects.remove(o) for p in PARTS if p.name in('bloom','heart') for o in p.objs]; obs=[o for o in bpy.context.scene.objects if o not in b]; e=bpy.data.objects.new('g',None); bpy.context.scene.collection.objects.link(e); [setattr(o,'parent',e) for o in obs if o.parent is None]; e.location=(1.5,15,2.2); e.scale=(2.1,)*3; r=random.Random(3); [tube('t',spline([(1.5,16,3),(1.5+math.sin(a)*5,16,7+r.random()*3),(1.5+math.sin(a)*11,14+r.uniform(-3,2),4+r.random()*4),(1.5+math.sin(a)*13,11+r.uniform(-3,3),.4)],44),lambda t:.8*(1.1-t),m['vine2'],14) for a in (-1.3,-.8,-.35,.4,.85,1.3)]; group(G_otto(0),(-3.6,2.6,1.7),.25,1.6,(-.05,.1)); group(G_rot,(-3.6,2.6,1.7),.25,1.6,furry=False); group(G_dotw(1),(-1.1,2.2,3.),-.2,1.2); group(G_quill(1),(3.6,3.2,0),.35,1.8); cam((-1.2,-9.5,3.2),(.6,8,4.2),46,.12,(-1,4,2.5)); finish_pic('s_dome',26,.5)
def s_end1():
    zones.dome(); m=M(); f=flower('bb',[mat('bbm','#f7a8c4','#fff4ea','petal',.45,.8,.12,emit='#ffe0d0',es=.35,trans=.3)],12,3.6,.34,.35,3,m['glow'],.7,curl=.5); place(f,(1.4,10.5,2.2),(1.0,0,.0),1.7); r=random.Random(3); [tube('t',spline([(1.4,11,2),(1.4+math.sin(a)*5,13,4+r.random()*2),(1.4+math.sin(a)*10,12,2),(1.4+math.sin(a)*12,9,.4)],44),lambda t:.7*(1.1-t),m['vine'],14) for a in (-1.3,-.8,.85,1.3)]; group(G_otto(2),(-4.4,3.6,1.6),PI-.9,1.6,(.04,0)); group(G_rot,(-4.4,3.6,1.6),PI-.9,1.6,furry=False); group(G_dotw(2),(-1.6,3.2,3.5),PI-.4,1.3); group(G_quill(2),(4.6,4,0),PI-.5+.9,1.9); point((1.4,7.5,4),900,'#ffb0a0',1); cam((-.4,-9.5,3.6),(.3,7,3.),44,.12,(-1,4,2.5)); finish_pic('s_end1',26,.5)
def s_end2():
    zones.orchidroom(); m=M(); wd=mat('shelfw','#4a2c18','#9a6a3c','wood',.4,1.2,.4,coat=.3); box('sh',wd,(26,5,.5),(0,6,.6),bev=.08); cl=mat('clothr','#8f2f24','#b9483a','cloth',.8,1.4,.3); box('cl',cl,(12,5.06,.52),(0,6,.62),bev=.05); [shroom(i,(-4.4+i*2.2,5.2,.86),1.25,glow=70) for i in range(5)]; ro=flower('ros',[mat('blue','#1f4fa8','#4a86e8','cloth',.6,3,.2)],16,.9,.4,.2,2,m['brass'],.35); place(ro,(0,3.45,1.5),(PI/2-.1,0,0),.9); [box('rb',mat('blue','#1f4fa8','#4a86e8','cloth',.6,3,.2),(.42,.05,1.5),(sx*.35,3.5,.5),(0,sx*-.2,0),bev=.01) for sx in(-1,1)]; group(G_otto(2,False),(-3.4,8.6,1.9),PI-.2,2.1); group(G_dotw(2),(0,8,5.),PI,1.5); group(G_quill(2),(3.6,8.8,1.2),PI+.2,1.9); [tube('bun',spline([(-13,12,8.5),(-6.5,12,7.2),(0,12,8.4),(6.5,12,7.2),(13,12,8.5)],40),.03,m['thread'],5)]; [place(obj('fl',[(-.5,0,0),(.5,0,0),(0,0,-1.1)],[(0,1,2)],mat('fl%d'%(i%4),['#b6e23c','#f0643c','#fff4dc','#4a86e8'][i%4],None,'cloth',.8,3,.1),[(0,0)]*3),(-12+i*1.6,12,7.75+.62*abs(math.sin((i*1.6-12)/6.5*PI/1.)) if 0 else 7.55+.65*math.cos((-12+i*1.6)/6.5*PI)),(0,0,0)) for i in range(16)]; cam((.0,-7.5,4.6),(0,7,2.9),42,.12,(0,5.5,2.4)); finish_pic('s_end2',26,.25)
def portraits():
    for who,f in (('otto',lambda k:G_otto(k,False)),('dot',G_dotw),('quill',G_quill)):
        for k in range(4):
            if os.path.exists(f'{O}p_{who}{k}.png'): continue
            reset(); g=group(f([0,1,2,3][k] if who=='otto' else min(k,2)),(0,0,0),0); c=dict(otto=((.55,3.2,1.25),(0,.1,.92)),dot=((.75,2.5,.55),(0,.25,.1)),quill=((.8,3.2,1.65),(0,.25,1.42)))[who]; cam(c[0],c[1],30,9); world('#bcd0e6','#e8dcc4',.7); s=sun((40,0,0),3.6,'#ffe9c4',8); s.rotation_euler=Vector((-.6,-1,-.8)).to_track_quat('-Z','Y').to_euler(); area((-2.5,1,2.5),(0,0,1),1.5,60,'#b6e23c'); setup(480,480,48); sc=bpy.context.scene; sc.render.film_transparent=True; i=sc.render.image_settings; i.file_format='PNG'; i.color_mode='RGBA'; sc.render.filepath=f'{O}p_{who}{k}.png'; bpy.ops.render.render(write_still=True)
def guide():
    names=['node','runner','bramble','head','thistle','burr','beetle','lantern','moth','snap','weevil','drill','puff','pitcher','tape','lid','slipper','boiler','pruner','bindweed','fiddle','ghost','rotking','tangle','bloom0','bloom1','bloom2','bloom3','bloom4']
    for n in names:
        if os.path.exists(f'{O}g_{n}.png'): continue
        reset(); PARTS.clear(); B[n]()
        for p in PARTS:
            if (n.startswith('bloom') and p.name=='bud') or (n=='tangle' and p.name in('bloom','heart','jaw')) or (n=='fiddle' and p.name=='leaflet') or(n=='rotking' and p.name=='jaw') or (n=='head' and p.name=='jaw' and 0): [setattr(o,'hide_render',True) for o in p.objs]; p.name='_'
        if n=='moth':
            for o in [o for p in PARTS if p.name=='wing' for o in p.objs]: q=o.copy(); bpy.context.scene.collection.objects.link(q); q.scale=(-1,1,1) if o.type=='MESH' else q.scale; q.location.x*=-1; q.rotation_euler.z*=-1
        if n=='snap':
            for o in list(PARTS[0].objs): q=o.copy(); bpy.context.scene.collection.objects.link(q); q.matrix_world=Matrix.Rotation(1.1,4,'X')@Matrix.Scale(-1,4,(0,0,1))@o.matrix_world
        bpy.context.view_layer.update(); lo=Vector((9e9,)*3);hi=-lo
        for o in bpy.context.scene.objects:
            if o.type=='MESH' and not o.hide_render:
                for c in o.bound_box: w=o.matrix_world@Vector(c); lo=Vector(map(min,lo,w)); hi=Vector(map(max,hi,w))
        c=(lo+hi)/2; r=(hi-lo).length*.5; d=Vector((.4,-1,.62)).normalized(); cam(c+d*r*3.3,c,38,60); world('#bcd0e6','#e8dcc4',.8); s=sun((40,0,0),4,'#fff0d8',4); s.rotation_euler=Vector((.5,1,-1.1)).to_track_quat('-Z','Y').to_euler(); setup(400,400,24); sc=bpy.context.scene; sc.render.film_transparent=True; i=sc.render.image_settings; i.file_format='PNG'; i.color_mode='RGBA'; sc.render.filepath=f'{O}g_{n}.png'; bpy.ops.render.render(write_still=True)
if __name__=='__main__':
    for a in A:
        if a.startswith('s_') and os.path.exists(O+a+'.png'): continue
        reset(); PARTS.clear(); t=time.time()
        try: globals()[a](); print('STORY',a,round(time.time()-t))
        except Exception: import traceback; print('FAIL',a); traceback.print_exc(limit=-3)
