# Glasshouse Bloom asset kit. Produced by Jack Orville Rose Jr
import bpy, math, numpy as np, os, random
from mathutils import Vector, Matrix, Euler, noise
R=random.Random(5)
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); MATS.clear()
MATS={}; WEAR=[True]
def hexc(h,a=1):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)+(a,)
# ---------- materials
class N:
    def __init__(s,m): s.t=m.node_tree; s.n=s.t.nodes; s.l=s.t.links
    def add(s,k,**kw):
        n=s.n.new('ShaderNode'+k)
        for a,v in kw.items():
            if a.startswith('_'): setattr(n,a[1:],v)
        return n
    def link(s,a,b): s.l.new(a,b)
    def ramp(s,src,stops):
        r=s.add('ValToRGB'); e=r.color_ramp.elements
        while len(e)<len(stops): e.new(.5)
        for x,(p,c) in zip(e,stops): x.position=p; x.color=c if len(c)==4 else (*c,1)
        s.link(src,r.inputs[0]); return r.outputs[0]
    def noise(s,vec,scale,detail=6,rough=.6,dist=0):
        n=s.add('TexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=detail; n.inputs['Roughness'].default_value=rough; n.inputs['Distortion'].default_value=dist
        if vec: s.link(vec,n.inputs['Vector'])
        return n.outputs['Fac'] if 'Fac' in n.outputs else n.outputs[0]
    def mapv(s,vec,scale):
        m=s.add('Mapping'); m.inputs['Scale'].default_value=scale; s.link(vec,m.inputs['Vector']); return m.outputs[0]
    def mix(s,f,a,b,mode='MIX'):
        m=s.add('Mix',_data_type='RGBA',_blend_type=mode)
        for sock,v in ((m.inputs[0],f),(m.inputs[6],a),(m.inputs[7],b)):
            if hasattr(v,'is_output'): s.link(v,sock)
            else: sock.default_value=v
        return m.outputs[2]
    def math(s,op,a,b=0.,c=None):
        m=s.add('Math',_operation=op)
        for i,v in enumerate((a,b) if c is None else (a,b,c)):
            if hasattr(v,'is_output'): s.link(v,m.inputs[i])
            else: m.inputs[i].default_value=v
        return m.outputs[0]
def mat(name,a,b=None,kind='plain',rough=.6,scale=4,bump=.2,metal=0,emit=None,es=0,trans=0,sheen=0,coat=0,sss=0,wet=0,var=.0,coords='Object',dark=None,alpha=None):
    if name in MATS: return MATS[name]
    m=bpy.data.materials.new(name); m.use_nodes=True; n=N(m); MATS[name]=m
    p=[x for x in n.n if x.type=='BSDF_PRINCIPLED'][0]; out=[x for x in n.n if x.type=='OUTPUT_MATERIAL'][0]
    A=hexc(a) if isinstance(a,str) else a; B=hexc(b) if isinstance(b,str) else (b or A)
    tc=n.add('TexCoord'); V=tc.outputs[coords]; UV=tc.outputs['UV']
    hgt=None
    if kind=='wood':
        v=n.mapv(V,(.35,6,6)); g=n.noise(v,scale,8,.62,1.2); g2=n.noise(n.mapv(V,(.2,1.2,1.2)),scale*.6,4); fine=n.noise(n.mapv(V,(1.2,60,60)),scale,3)
        c=n.ramp(g,[(.32,A),(.52,tuple(np.array(A)*.55+np.array(B)*.45)),(.7,B)]); c=n.mix(.45,c,n.ramp(g2,[(.35,(.35,.33,.3,1)),(.7,(1,1,1,1))]),'MULTIPLY'); c=n.mix(.35,c,n.ramp(fine,[(.3,(.4,.38,.35,1)),(.6,(1,1,1,1))]),'MULTIPLY')
        hgt=n.math('ADD',n.math('MULTIPLY',g,.6),n.math('MULTIPLY',fine,.5))
    elif kind=='leaf':
        # veins from UV: u across -1..1 stored 0..1, v along
        s=n.add('SeparateXYZ'); n.link(UV,s.inputs[0]); u=n.math('ABSOLUTE',n.math('SUBTRACT',s.outputs[0],.5)); vv=s.outputs[1]
        side=n.math('SINE',n.math('MULTIPLY',n.math('SUBTRACT',vv,n.math('MULTIPLY',u,.55)),scale*18)); side=n.math('POWER',n.math('MAXIMUM',side,0.),10.)
        mid=n.math('SMOOTH_MIN',n.math('MULTIPLY',u,40.),1.,.1); vein=n.math('MAXIMUM',n.math('SUBTRACT',1.,mid),n.math('MULTIPLY',side,.55))
        ns=n.noise(V,scale*1.5,6); c=n.ramp(ns,[(.3,A),(.7,B)]); c=n.mix(n.math('MULTIPLY',vein,.55),c,tuple(min(1,x*1.9+.03) for x in B[:3])+(1,))
        c=n.mix(n.math('MULTIPLY',n.math('GREATER_THAN',n.noise(V,scale*7,3),.67),.6),c,(.16,.1,.03,1)) if var else c
        hgt=n.math('SUBTRACT',n.math('MULTIPLY',ns,.4),n.math('MULTIPLY',vein,.8))
    elif kind=='stone':
        g=n.noise(V,scale,10,.7,.3); g2=n.noise(V,scale*6,6,.7); c=n.ramp(g,[(.3,A),(.7,B)]); c=n.mix(.5,c,n.ramp(g2,[(.35,(.45,.45,.45,1)),(.62,(1,1,1,1))]),'MULTIPLY'); hgt=n.math('ADD',g,n.math('MULTIPLY',g2,.6))
    elif kind=='clay':
        g=n.noise(V,scale,8,.65); lines=n.noise(n.mapv(V,(.3,.3,14)),scale,3); c=n.ramp(g,[(.3,A),(.62,B),(.8,tuple(min(1,x*1.25+.12) for x in B[:3])+(1,))]); c=n.mix(.3,c,n.ramp(n.noise(V,scale*9,4),[(.4,(.5,.45,.4,1)),(.6,(1,1,1,1))]),'MULTIPLY'); hgt=n.math('ADD',n.math('MULTIPLY',g,.5),n.math('MULTIPLY',lines,.6))
    elif kind=='metal':
        g=n.noise(V,scale,8,.7,.5); scr=n.noise(n.mapv(V,(1,30,2)),scale*2,4); c=n.ramp(g,[(.35,A),(.65,B)]); hgt=n.math('MULTIPLY',scr,.5)
    elif kind=='petal':
        s=n.add('SeparateXYZ'); n.link(UV,s.inputs[0]); vv=s.outputs[1]; st=n.noise(n.mapv(UV,(40,2,1)),scale,3); c=n.ramp(vv,[(.05,A),(.8,B)]); c=n.mix(.4,c,n.ramp(st,[(.35,(.6,.55,.6,1)),(.6,(1,1,1,1))]),'MULTIPLY'); hgt=st
    elif kind=='cloth':
        w=n.add('TexWave'); w.inputs['Scale'].default_value=scale*8; n.link(V,w.inputs['Vector']); g=n.noise(V,scale*2,5); w2=n.add('TexWave',_bands_direction='Z'); w2.inputs['Scale'].default_value=scale*8; n.link(V,w2.inputs['Vector'])
        c=n.ramp(g,[(.3,A),(.7,B)]); hgt=n.math('ADD',w.outputs[1],w2.outputs[1])
    elif kind=='plush':
        g=n.noise(V,scale*3,5,.7); f=n.noise(V,scale*30,3); c=n.ramp(g,[(.3,A),(.7,B)]); c=n.mix(.35,c,n.ramp(f,[(.35,(.55,.5,.5,1)),(.6,(1,1,1,1))]),'MULTIPLY'); hgt=f
    else:
        g=n.noise(V,scale,7,.6); c=n.ramp(g,[(.3,A),(.7,B)]); hgt=g
    if kind in('wood','stone','clay','metal') and scale<20:
        st=n.noise(V,scale*.45,7,.72,.8); c=n.mix(.55,c,n.ramp(st,[(.36,(.5,.45,.38,1)),(.5,(1,1,1,1)),(.72,(1.12,1.08,1.02,1))]),'MULTIPLY'); sp=n.noise(V,scale*22,4,.75); c=n.mix(.4,c,n.ramp(sp,[(.36,(.45,.42,.38,1)),(.5,(1,1,1,1)),(.68,(1.18,1.16,1.1,1))]),'MULTIPLY'); hgt=n.math('ADD',hgt,n.math('MULTIPLY',sp,.35))
        be=n.add('Bevel',_samples=2); be.inputs['Radius'].default_value=.09; ge=n.add('NewGeometry'); dt=n.add('VectorMath',_operation='DOT_PRODUCT'); n.link(be.outputs[0],dt.inputs[0]); n.link(ge.outputs['Normal'],dt.inputs[1]); wear=n.math('MULTIPLY',n.math('SUBTRACT',1.,dt.outputs['Value']),n.math('MULTIPLY',n.noise(V,scale*3,5),9.)); wear=n.math('MINIMUM',wear,.6); hi=tuple(min(1,x*1.5+.1) for x in B[:3])+(1,); c=n.mix(wear,c,hi) if WEAR[0] else c
    if dark:   # grime gathered in corners
        ao=n.add('AmbientOcclusion',_samples=4); ao.inputs['Distance'].default_value=dark; c=n.mix(1.,c,n.ramp(ao.outputs[1],[(.25,(.28,.22,.17,1)),(.85,(1,1,1,1))]),'MULTIPLY')
    n.link(c,p.inputs['Base Color'])
    rr=n.noise(V,scale*1.3,5); lo,hi=max(.03,rough-.14),min(1,rough+.14)
    if wet: r=n.ramp(n.noise(V,wet,4,.5),[(.44,(lo*.25,)*3+(1,)),(.56,(hi,)*3+(1,))])
    else: r=n.ramp(rr,[(.3,(lo,)*3+(1,)),(.7,(hi,)*3+(1,))])
    n.link(r,p.inputs['Roughness'])
    if hgt and bump:
        b=n.add('Bump'); b.inputs['Strength'].default_value=min(1,bump); b.inputs['Distance'].default_value=.06; n.link(hgt,b.inputs['Height']); n.link(b.outputs[0],p.inputs['Normal'])
    p.inputs['Metallic'].default_value=metal; p.inputs['Sheen Weight'].default_value=sheen; p.inputs['Coat Weight'].default_value=coat; m['metal']=metal
    if sheen: p.inputs['Sheen Roughness'].default_value=.5
    if sss: p.inputs['Subsurface Weight'].default_value=sss; p.inputs['Subsurface Radius'].default_value=(.5,.25,.12)
    if emit: p.inputs['Emission Color'].default_value=hexc(emit); p.inputs['Emission Strength'].default_value=es
    m['emit']=es if emit else 0; m['emitc']=list(hexc(emit)) if emit else [0,0,0,1]
    m.node_tree.nodes.active=p
    if trans:
        t=n.add('BsdfTranslucent'); n.link(c,t.inputs[0]); mx=n.add('MixShader'); mx.inputs[0].default_value=trans; n.link(p.outputs[0],mx.inputs[1]); n.link(t.outputs[0],mx.inputs[2]); n.link(mx.outputs[0],out.inputs[0])
    return m
def glass(name='glass',tint='#dcefe6',rough=.02,arch=True):
    if name in MATS: return MATS[name]
    m=bpy.data.materials.new(name); m.use_nodes=True; n=N(m); MATS[name]=m; out=[x for x in n.n if x.type=='OUTPUT_MATERIAL'][0]
    g=n.add('BsdfGlass') if not arch else n.add('BsdfAnisotropic'); 
    if arch:
        g.inputs['Roughness'].default_value=rough; t=n.add('BsdfTransparent'); t.inputs[0].default_value=hexc(tint); f=n.add('Fresnel'); f.inputs[0].default_value=1.45; mx=n.add('MixShader'); n.link(f.outputs[0],mx.inputs[0]); n.link(t.outputs[0],mx.inputs[1]); n.link(g.outputs[0],mx.inputs[2]); n.link(mx.outputs[0],out.inputs[0])
    else: g.inputs['Color'].default_value=hexc(tint); g.inputs['Roughness'].default_value=rough; n.link(g.outputs[0],out.inputs[0])
    m['metal']=0; m['emit']=0; return m
def emis(name,col,s):
    if name in MATS: return MATS[name]
    m=bpy.data.materials.new(name); m.use_nodes=True; n=N(m); MATS[name]=m; out=[x for x in n.n if x.type=='OUTPUT_MATERIAL'][0]; e=n.add('Emission'); e.inputs[0].default_value=hexc(col); e.inputs[1].default_value=s; n.link(e.outputs[0],out.inputs[0]); return m
# ---------- geometry
def obj(name,v,f,m=None,uv=None,smooth=True,coll=None):
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(map(float,x)) for x in v],[],[tuple(map(int,x)) for x in f])
    if uv is not None:
        l=me.uv_layers.new(name='UVMap'); idx=np.empty(len(me.loops),int); me.loops.foreach_get('vertex_index',idx); l.data.foreach_set('uv',np.asarray(uv,dtype=float)[idx].ravel())
    if m:
        for x in (m if isinstance(m,(list,tuple)) else [m]): me.materials.append(x)
    me.update(); o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o)
    if smooth: me.shade_smooth()
    return o
def place(o,loc=(0,0,0),rot=(0,0,0),s=1):
    o.location=loc; o.rotation_euler=rot; o.scale=(s,)*3 if isinstance(s,(int,float)) else s; return o
def inst(o,loc,rot=(0,0,0),s=1):
    q=bpy.data.objects.new(o.name,o.data); bpy.context.scene.collection.objects.link(q); return place(q,loc,rot,s)
def grid(nu,nv,wrap=False):
    f=[]
    for j in range(nv-1):
        for i in range(nu if wrap else nu-1):
            a=j*nu+i; b=j*nu+(i+1)%nu; f.append((a,b,b+nu,a+nu))
    return f
def lathe(name,prof,m,seg=40,wob=0,cap=True):
    v=[];uv=[]
    for j,(r,z) in enumerate(prof):
        for i in range(seg):
            a=i/seg*math.tau; w=1+wob*math.sin(a*3+j)*.5; v.append((r*w*math.cos(a),r*w*math.sin(a),z)); uv.append((i/seg,j/len(prof)))
    f=grid(seg,len(prof),True)
    if cap:
        if prof[0][0]>1e-4: f.append(tuple(range(seg))[::-1])
        if prof[-1][0]>1e-4: k=(len(prof)-1)*seg; f.append(tuple(range(k,k+seg)))
    return obj(name,v,f,m,uv)
def tube(name,pts,rad,m,seg=10,capend=True):
    P=[Vector(p) for p in pts]; n=len(P); v=[];uv=[]; up=Vector((0,0,1)); 
    t0=(P[1]-P[0]).normalized(); nrm=t0.orthogonal().normalized(); L=0
    for i,p in enumerate(P):
        t=(P[min(i+1,n-1)]-P[max(i-1,0)]).normalized(); nrm=(nrm-t*nrm.dot(t)).normalized(); b=t.cross(nrm); r=rad(i/(n-1)) if callable(rad) else rad
        if i: L+=(p-P[i-1]).length
        for k in range(seg):
            a=k/seg*math.tau; q=p+(nrm*math.cos(a)+b*math.sin(a))*r; v.append(q); uv.append((k/seg,L))
    f=grid(seg,n,True)
    if capend: f+= [tuple(range(seg))[::-1],tuple(range((n-1)*seg,n*seg))]
    return obj(name,v,f,m,uv)
def ball(name,m,r=1,s=(1,1,1),loc=(0,0,0),seg=28,rot=(0,0,0),bump=0,bs=2.,seed=0):
    rings=seg*2//3; v=[];uv=[]
    for j in range(rings+1):
        th=j/rings*math.pi
        for i in range(seg):
            a=i/seg*math.tau; d=Vector((math.sin(th)*math.cos(a),math.sin(th)*math.sin(a),math.cos(th))); k=r*(1+bump*noise.noise(d*bs+Vector((seed*7.3,seed,0)))) ; v.append((d.x*k*s[0],d.y*k*s[1],d.z*k*s[2])); uv.append((i/seg,1-j/rings))
    o=obj(name,v,[q[::-1] for q in grid(seg,rings+1,True)],m,uv); weld(o); return place(o,loc,rot)
def weld(o,d=1e-4):
    import bmesh; b=bmesh.new(); b.from_mesh(o.data); bmesh.ops.remove_doubles(b,verts=b.verts,dist=d); b.to_mesh(o.data); b.free(); o.data.shade_smooth(); return o
def box(name,m,s,loc=(0,0,0),rot=(0,0,0),bev=.03,seg=2):
    x,y,z=[k/2 for k in s]; v=[(a*x,b*y,c*z) for c in(-1,1) for b in(-1,1) for a in(-1,1)]; f=[(0,2,3,1),(4,5,7,6),(0,1,5,4),(2,6,7,3),(0,4,6,2),(1,3,7,5)]
    o=obj(name,v,f,m,[(a[0]+.5,a[1]+.5) for a in v],smooth=False)
    if bev:
        import bmesh; b=bmesh.new(); b.from_mesh(o.data); bmesh.ops.bevel(b,geom=b.edges[:]+b.verts[:],offset=bev,segments=seg,affect='EDGES',profile=.6); b.to_mesh(o.data); b.free()
    return place(o,loc,rot)
def leafv(L=1,W=.4,curl=.35,fold=.25,shape='oval',nu=9,nv=14,wave=0,tip=1.,seed=0):
    """leaf grows along +Y from origin, face +Z"""
    v=[];uv=[]
    for j in range(nv):
        t=j/(nv-1)
        if shape=='oval': w=math.sin(math.pi*t**.75)**.8
        elif shape=='heart': w=max(0,math.sin(math.pi*min(1,t**.55)))**.7*(1.15-.3*t)
        elif shape=='strap': w=min(1,t*6)**.6*(1-t**4)**.7
        elif shape=='petal': w=math.sin(math.pi*min(1,t**1.7*.86+.03))**.75
        elif shape=='lance': w=(math.sin(math.pi*t**.6))**1.1
        w=max(w,.02 if 0<j<nv-1 else .0); th=curl*t*1.6; dv=th if abs(th)>1e-3 else 1e-3; 
        yy=L*(math.sin(dv)/dv)*t; zz=-L*t*(1-math.cos(dv))/dv
        for i in range(nu):
            u=i/(nu-1)*2-1; x=u*w*W*L; z=zz+abs(u)*w*W*L*fold*2+wave*math.sin(t*17+u*3+seed)*abs(u)**2*L*.12
            v.append((x,yy,z)); uv.append(((u+1)/2,t))
    return v,grid(nu,nv),uv
def leaf(name,m,**k):
    v,f,uv=leafv(**k); return obj(name,v,f,m,uv)
class Bag:
    """collect many transformed pieces into one mesh"""
    def __init__(s): s.v=[];s.f=[];s.uv=[];s.mi=[];s.n=0
    def add(s,v,f,uv,M=None,mi=0):
        a=np.asarray(v,float)
        if M is not None: M=np.array(M); a=a@M[:3,:3].T+M[:3,3]
        s.v.append(a); s.f+= [tuple(i+s.n for i in q) for q in f]; s.uv.append(np.asarray(uv,float)); s.mi+=[mi]*len(f); s.n+=len(a)
    def make(s,name,mats):
        o=obj(name,np.vstack(s.v),s.f,mats,np.vstack(s.uv)); o.data.polygons.foreach_set('material_index',s.mi); return o
def T(loc,rot=(0,0,0),s=1): return Matrix.LocRotScale(Vector(loc),Euler(rot),Vector((s,)*3 if isinstance(s,(int,float)) else s))
def crumbs(name,m,n,area,size=(.03,.12),z=0,dens=None,seed=1,flat=.7):
    r=random.Random(seed); b=Bag(); base=[]
    for k in range(6):
        v=[];
        for j in range(5):
            for i in range(7):
                th=j/4*math.pi;a=i/7*math.tau; d=Vector((math.sin(th)*math.cos(a),math.sin(th)*math.sin(a),math.cos(th))); v.append(d*(1+.45*noise.noise(d*1.7+Vector((k*9,0,0)))))
        base.append((v,grid(7,5,True),[(0,0)]*35))
    c=0
    while c<n:
        x=r.uniform(area[0],area[1]); y=r.uniform(area[2],area[3])
        if dens and r.random()>dens(x,y): 
            if r.random()<.002:c+=1
            continue
        s=size[0]+(size[1]-size[0])*r.random()**3; v,f,uv=base[c%6]; b.add(v,f,uv,T((x,y,z+s*flat*.6),(r.random()*6,r.random()*6,r.random()*6),(s,s*r.uniform(.7,1.2),s*flat))); c+=1
    return b.make(name,[m])
def frond(L=6,n=26,W=1.4,m=None,stem=None,curl=1.0,name='frond',droop=1.,seed=0,uncoil=1.):
    """fern frond along +Y rising then drooping"""
    r=random.Random(seed); b=Bag(); pts=[]; p=Vector((0,0,0)); ang=1.15
    for i in range(40):
        t=i/39; pts.append(p.copy()); ang-= (droop*1.9/40)*(.4+t*1.3); p=p+Vector((0,math.cos(ang),math.sin(ang)))*(L/39)
    lv=leafv(L=1,W=.17,curl=.4,fold=.1,shape='lance',nu=5,nv=8)
    for i in range(n):
        t=.12+.86*i/n; k=t*39; q=pts[int(k)].lerp(pts[min(39,int(k)+1)],k%1); d=(pts[min(39,int(k)+1)]-pts[max(0,int(k)-1)]).normalized(); w=W*math.sin(math.pi*min(1,(t*.93+.05))**.75)**.9+.05; pitch=math.asin(max(-1,min(1,d.z)))
        for sd in(-1,1):
            M=Matrix.Translation(q)@Matrix.Rotation(pitch,4,'X')@Matrix.Rotation(-sd*(1.2-.35*t+r.uniform(-.05,.05)),4,'Z')@Matrix.Rotation(sd*r.uniform(-.1,.25),4,'Y')@Matrix.Scale(w,4); b.add(*lv,M)
    v=[];uv=[]
    st=tube('t',pts,lambda t:.05*L/6*(1-t*.8),m,6); me=st.data; v=[x.co[:] for x in me.vertices]; f=[tuple(p.vertices) for p in me.polygons]; bpy.data.objects.remove(st); b.add(v,f,[(0.5,.5)]*len(v),None,1)
    return b.make(name,[m,stem or m])
def pot(m,r=1.5,h=2.4,name='pot',soil=None,rim=.28):
    o=lathe(name,[(r*.62,0),(r*.68,.03),(r*.9,h-rim*2.2),(r*.9,h-rim*2.0),(r*1.06,h-rim*1.95),(r*1.08,h-rim*1.8),(r*1.1,h-.08),(r*1.06,h),(r*.96,h),(r*.93,h-.1),(r*.86,h-rim*2),(r*.8,h-rim*2.2)],m,48,cap=False)
    if soil: s=lathe('soil',[(0.001,h-rim*1.1),(r*.4,h-rim*1.05),(r*.92,h-rim*1.25)],soil,24,cap=False); s.parent=o
    return o
def bush(name,m,stem,n=26,L=1.4,W=.4,spread=1.,h=1.5,shape='oval',seed=1,curl=.9,wave=0):
    r=random.Random(seed); b=Bag()
    for i in range(n):
        a=i*2.399+r.random()*.4; t=(i+.5)/n; el=1.35-t*1.15*spread; s=L*(.6+.6*r.random())*(.65+.5*t); base=(0,0,h*(1-t)*.8); v=leafv(1,W,curl*(.6+.8*r.random()),.2,shape,7,10,wave,seed=i)
        rr=.25+.35*t; b.add(*v,Matrix.Translation((math.cos(a)*rr*spread*.6,math.sin(a)*rr*spread*.6,base[2]))@Matrix.Rotation(a-math.pi/2,4,'Z')@Matrix.Rotation(el,4,'X')@Matrix.Scale(s,4))
        if stem:
            v2=[(x*.03,y*.03,z*s*0) for x,y,z in ((1,0,0),(0,1,0),(-1,0,0))]
    return b.make(name,[m])
# ---------- render
def setup(w,h,spp,sky=None,view='AgX',look='AgX - Medium High Contrast',exposure=0,bounces=6):
    s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.samples=spp; c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=min(bounces,4); c.diffuse_bounces=2; c.glossy_bounces=2; c.transmission_bounces=4; c.transparent_max_bounces=8; c.caustics_reflective=False; c.caustics_refractive=False; c.sample_clamp_indirect=6; c.use_light_tree=True
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=100; s.render.threads_mode='AUTO'; s.view_settings.view_transform=view
    try: s.view_settings.look=look
    except Exception as e: print(e)
    s.view_settings.exposure=exposure; s.render.use_persistent_data=False
CAM=dict(pitch=41,fov=32,D=31.5,ty=7.9)
def campos():
    p=math.radians(CAM['pitch']); return Vector((0,CAM['ty']-CAM['D']*math.cos(p),CAM['D']*math.sin(p)))
def playcam(over=1.05,fstop=1.0,focus=(0,7,0),aspect=None):
    s=bpy.context.scene; c=bpy.data.cameras.new('cam'); o=bpy.data.objects.new('cam',c); s.collection.objects.link(o); o.location=campos(); o.rotation_euler=(math.radians(90-CAM['pitch']),0,0); c.sensor_fit='VERTICAL'; c.angle_y=2*math.atan(math.tan(math.radians(CAM['fov']/2))*over); c.clip_end=600
    if fstop:
        c.dof.use_dof=True; c.dof.focus_distance=(Vector(focus)-o.location).dot(o.matrix_basis.to_3x3()@Vector((0,0,-1))); c.dof.aperture_fstop=fstop
    s.camera=o; return o
def sun(rot,strength,col,ang=1.5):
    l=bpy.data.lights.new('sun','SUN'); l.energy=strength; l.color=hexc(col)[:3]; l.angle=math.radians(ang); o=bpy.data.objects.new('sun',l); bpy.context.scene.collection.objects.link(o); o.rotation_euler=[math.radians(a) for a in rot]; return o
def area(loc,look,size,power,col,sy=None):
    l=bpy.data.lights.new('area','AREA'); l.energy=power; l.color=hexc(col)[:3]; l.size=size; 
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('area',l); bpy.context.scene.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def point(loc,power,col,r=.3):
    l=bpy.data.lights.new('pt','POINT'); l.energy=power; l.color=hexc(col)[:3]; l.shadow_soft_size=r; o=bpy.data.objects.new('pt',l); bpy.context.scene.collection.objects.link(o); o.location=loc; return o
def world(top,hor,strength=1,ground=None):
    s=bpy.context.scene; w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; t=w.node_tree; bg=[x for x in t.nodes if x.type=='BACKGROUND'][0]; tc=t.nodes.new('ShaderNodeTexCoord'); sp=t.nodes.new('ShaderNodeSeparateXYZ'); r=t.nodes.new('ShaderNodeValToRGB'); t.links.new(tc.outputs['Generated'],sp.inputs[0]); mp=t.nodes.new('ShaderNodeMath'); mp.operation='MULTIPLY_ADD'; mp.inputs[1].default_value=.5; mp.inputs[2].default_value=.5; t.links.new(sp.outputs[2],mp.inputs[0]); t.links.new(mp.outputs[0],r.inputs[0]); e=r.color_ramp.elements; e[0].position=.42; e[0].color=hexc(ground or hor); e[1].position=.5; e[1].color=hexc(hor); q=e.new(.9); q.color=hexc(top); t.links.new(r.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=strength
def render(path,fmt='PNG'):
    s=bpy.context.scene; i=s.render.image_settings; i.file_format=fmt
    if fmt=='PNG': i.color_mode='RGB'; i.compression=30
    s.render.filepath=path; bpy.ops.render.render(write_still=True)
def envmap(path,loc=(0,7,2.5),w=1024,spp=48):
    s=bpy.context.scene; c=bpy.data.cameras.new('env'); c.type='PANO'
    try: c.panorama_type='EQUIRECTANGULAR'
    except Exception: c.cycles.panorama_type='EQUIRECTANGULAR'
    o=bpy.data.objects.new('env',c); s.collection.objects.link(o); o.location=loc; o.rotation_euler=(math.pi/2,0,0); old=(s.camera,s.render.resolution_x,s.render.resolution_y,s.cycles.samples); s.camera=o; s.render.resolution_x=w; s.render.resolution_y=w//2; s.cycles.samples=spp; i=s.render.image_settings; i.file_format='HDR'; s.render.filepath=path; bpy.ops.render.render(write_still=True); s.camera,s.render.resolution_x,s.render.resolution_y,s.cycles.samples=old

def drops(name,n,area,z=0,size=(.03,.16),dens=None,seed=1,fn=None,flat=.62):
    """beads of water sitting on a surface"""
    m=glass('dew','#f4fffb',.0)
    b=Bag(); r=random.Random(seed); v=[];K=9
    for j in range(5):
        for i in range(K): th=j/4*math.pi/2; a=i/K*math.tau; v.append((math.sin(th)*math.cos(a),math.sin(th)*math.sin(a),math.cos(th)))
    f=grid(K,5,True); uv=[(0,0)]*len(v); c=t=0
    while c<n and t<n*60:
        t+=1; x=r.uniform(*area[:2]); y=r.uniform(*area[2:])
        if dens and r.random()>dens(x,y): continue
        s=size[0]+(size[1]-size[0])*r.random()**4; zz=fn(x,y) if fn else z; b.add(v,f,uv,T((x,y,zz),(0,0,r.random()*6),(s*r.uniform(.85,1.25),s,s*flat))); c+=1
    o=b.make(name,[m]); o.visible_shadow=False; return o
def wetmat():
    if 'pud' in MATS: return MATS['pud']
    m=bpy.data.materials.new('pud'); m.use_nodes=True; n=N(m); MATS['pud']=m; out=[x for x in n.n if x.type=='OUTPUT_MATERIAL'][0]; g=n.add('BsdfAnisotropic'); g.inputs['Roughness'].default_value=.02; t=n.add('BsdfTransparent'); t.inputs[0].default_value=(.80,.78,.74,1); f=n.add('Fresnel'); f.inputs[0].default_value=1.5; mx=n.add('MixShader'); n.link(f.outputs[0],mx.inputs[0]); n.link(t.outputs[0],mx.inputs[1]); n.link(g.outputs[0],mx.inputs[2]); n.link(mx.outputs[0],out.inputs[0]); m['metal']=0; m['emit']=0; return m
def puddle(loc,r,seed=0,z=.012):
    m=wetmat(); v=[(0,0,.02)];K=64
    for i in range(K): a=i/K*math.tau; q=r*(1+.32*noise.noise(Vector((math.cos(a)*1.3+seed*5,math.sin(a)*1.3,seed)))); v.append((math.cos(a)*q*1.35,math.sin(a)*q,0))
    o=obj('pud',v,[(0,i+1,(i+1)%K+1) for i in range(K)],m,[(0,0)]*len(v)); o.visible_shadow=False; return place(o,(loc[0],loc[1],z))
def scatter(make,n,area,seed=1,dens=None,z=0,s=(.7,1.3),tilt=.25):
    """instances of a few made pieces"""
    r=random.Random(seed); B_=make if isinstance(make,list) else [make]; c=t=0
    while c<n and t<n*80:
        t+=1; x=r.uniform(*area[:2]); y=r.uniform(*area[2:])
        if dens and r.random()>dens(x,y): continue
        inst(r.choice(B_),(x,y,z(x,y) if callable(z) else z),(r.uniform(-tilt,tilt),r.uniform(-tilt,tilt),r.random()*6.3),r.uniform(*s)); c+=1
    for o in B_: o.location=(0,-400,-50)
def strand(p0,p1,m,r=.035,sag=1.2,seed=0,n=26):
    q=random.Random(seed); return tube('strand',[(p0[0]+(p1[0]-p0[0])*t+math.sin(t*9+seed)*.25,p0[1]+(p1[1]-p0[1])*t+math.cos(t*7+seed)*.25,p0[2]+(p1[2]-p0[2])*t-sag*math.sin(t*math.pi)) for t in [i/(n-1) for i in range(n)]],r,m,6)
