# Every model in the game, built and baked. Produced by Jack Orville Rose Jr
import sys,os,time; sys.path.insert(0,'/home/claude/gb/bl')
from lib import *; import zones
from zones import flower
PI=math.pi; OUT='/home/claude/gb/glb/'; os.makedirs(OUT,exist_ok=True); B={}
def model(f): B[f.__name__]=f; return f
def new(): return set(bpy.context.scene.objects)
class Part:
    def __init__(s,name,res=512): s.name=name; s.res=res
    def __enter__(s): s.o=new(); return s
    def __exit__(s,*a): s.objs=[o for o in bpy.context.scene.objects if o not in s.o]; PARTS.append(s)
PARTS=[]
# shared stuff
def M():
    return dict(cop=mat('copper','#8a4526','#d98a55','metal',.3,2,.25,metal=1,dark=.25),brass=mat('brass','#8a5f1c','#e0b254','metal',.26,2,.2,metal=1,dark=.2),iron=mat('ironm','#4a4643','#8b8580','metal',.45,2,.3,metal=1,dark=.2),
    mole=mat('mole','#4a3f49','#6d5f6b','plush',.95,1.6,.7,sheen=.6),molep=mat('molep','#e8a09a','#f3bdb2','plush',.9,1.6,.5,sheen=.4),apron=mat('apron','#b8791c','#dda136','cloth',.9,2.2,.35),straw=mat('strawh','#b98f45','#e8c77d','wood',.75,2.2,.5),band=mat('band','#8f2f24','#b9483a','cloth',.85,2,.3),eye=mat('eye','#0a0808','#141010',rough=.08,bump=0,coat=1),shine=mat('shine','#ffffff','#ffffff',rough=.2,bump=0,emit='#ffffff',es=.8),thread=mat('thread','#f2e4c4','#fff4dc',rough=.9),
    bee=mat('beey','#e09a16','#f7c23c','plush',.95,1.8,.7,sheen=.5),beeb=mat('beeb','#2c211c','#4a3930','plush',.95,1.8,.7,sheen=.5),wing=mat('wing','#d7ecf0','#ffffff','leaf',.25,1,.1,trans=.5),goose=mat('goose','#e4ded0','#fffaf0','plush',.95,1.5,.7,sheen=.5),beak=mat('beak','#c9651a','#ee8f35','cloth',.8,2,.25),navy=mat('navy','#1d2c4d','#30456f','cloth',.85,2.2,.35),
    vine=mat('vine','#3f7a1e','#8fbf3c','leaf',.35,2.2,.4,trans=0,coat=.25),vine2=mat('vine2','#2d5c22','#5e9434',rough=.4,scale=3,bump=.35),leaf=mat('leafm','#2f6b1c','#74ab35','leaf',.42,1.6,.45),thorn=mat('thornm','#7a2338','#d8506a',rough=.35,scale=3),dry=mat('drybark','#4a3320','#8a6640','stone',.8,2.5,.7),glow=mat('glow','#ffcf5a','#fff1a8',rough=.4,bump=0,emit='#ffc24a',es=2.2),mouth=mat('mouthm','#6d0f2c','#c22e54','petal',.35,1,.2),pinkp=mat('pinkp','#c23a7a','#ff9ac4','petal',.45,1,.2))
def spline(pts,n=30):
    P=[Vector(p) for p in pts]; o=[]; k=len(P)-1
    for i in range(n):
        t=i/(n-1)*k; q=min(k-1,int(t)); u=t-q; a=[P[max(0,min(k,q+j))] for j in (-1,0,1,2)]; o.append(.5*((2*a[1])+(a[2]-a[0])*u+(2*a[0]-5*a[1]+4*a[2]-a[3])*u*u+(3*a[1]-a[0]-3*a[2]+a[3])*u**3))
    return o
def eyes(m,p,r,gap,fwd=(0,1,0)):
    f=Vector(fwd).normalized()
    for sx in (-1,1): c=Vector((p[0]+sx*gap,p[1],p[2])); ball('eye',m['eye'],r,loc=c,seg=16); ball('sh',m['shine'],r*.32,loc=c+f*r*.72+Vector((-r*.25,0,r*.42)),seg=8)
def stitches(m,pts,n,L=.05,r=.011):
    P=spline(pts,n*2+1)
    for i in range(n): tube('stitch',[P[2*i],P[2*i].lerp(P[2*i+1],.5)+Vector((0,0,.004)),P[2*i+1]],r,m['thread'],5)
# ---- cast. Characters face +Y; origin at seat
def mole_head(m,c=(0,.05,.95),s=1.,mood=0,hat=True):
    c=Vector(c); k=lambda x,y,z:c+Vector((x,y,z))*s
    lite=mat('molel','#77687a','#a394a4','plush',.95,1.6,.6,sheen=.6); ball('head',m['mole'],.47*s,(1.04,1.03,.98),c,36,bump=.03); ball('muz',lite,.2*s,(1.12,1.3,.86),k(0,.42,-.1),26); ball('nose',mat('nosep','#e0607a','#ff9fb0',rough=.25,bump=.05,coat=.6),.085*s,(1.2,.85,.9),k(0,.675,-.035),20)
    E_=[.09,.1,.09,.082][mood]*s
    for sx in(-1,1):
        p=k(sx*.205,.385,.13); ball('eye',m['eye'],E_,(1,.8,1.08),p,22); ball('sh',m['shine'],E_*.34,loc=p+Vector((-.03,.066,.042))*s,seg=10); ball('sh',m['shine'],E_*.16,loc=p+Vector((.032,.074,-.03))*s,seg=8)
        ball('chk',mat('blush2','#f0808a','#f8a6a8','plush',.95,2,.4),.066*s,(1,.35,.72),k(sx*.31,.355,-.055),14); ball('ear',m['mole'],.13*s,(1,.45,1),k(sx*.42,-.02,.17),18); ball('eari',m['molep'],.082*s,(1,.4,1),k(sx*.435,.035,.17),14)
        b=ball('brow',m['beeb'],.062*s,(1.25,.3,.24),k(sx*.205,.415,.285+[0,.02,.02,-.01][mood]),12); b.rotation_euler=(0,sx*[.0,-.45,.2,.5][mood],0)
        for q in(-1,1): tube('wh',[k(sx*.15,.58,-.1),k(sx*.33,.62,-.09+q*.04),k(sx*.48,.56,-.11+q*.08)],.0045*s,m['thread'],5)
    d=[.02,-.018,.035,-.005][mood]; tube('mouth',spline([k(-.085,.655,-.19+d),k(0,.69,-.205-d*.6),k(.085,.655,-.19+d)],9),.014*s,m['beeb'],6)
    stitches(m,[k(0,-.47,0),k(0,-.3,.4),k(0,.05,.45),k(0,.3,.38)],9)
    if hat:
        h=lathe('hat',[(.02,.42),(.2,.41),(.33,.34),(.37,.16),(.4,.03),(.62,-.02),(.82,.03),(.83,.0),(.62,-.06),(.38,-.03),(.3,-.05)],m['straw'],40,.03,cap=False); place(h,k(0,-.14,.36),(.26,.05,0),s*.7); r=lathe('rib',[(.385,.02),(.395,.05),(.385,.14),(.375,.15)],m['band'],36,cap=False); place(r,k(0,-.14,.36),(.26,.05,0),s*.7)
        f=flower('hf',[m['thread']],8,.12*s,.4,.35,1,m['glow'],.045*s); place(f,k(.2,.09,.53),(-1.0,.35,0))
def mole_body(m,arms=True):
    ball('body',m['mole'],.44,(1,.88,1.05),(0,0,.4),30,bump=.04); a=ball('apr',m['apron'],.45,(.92,.86,.92),(0,.035,.4),30); 
    for sx in(-1,1): tube('strap',spline([(sx*.2,.36,.6),(sx*.22,.22,.8),(sx*.2,-.1,.82),(sx*.08,-.36,.62)],14),.035,m['apron'],8); ball('btn',m['brass'],.045,(1,.5,1),(sx*.2,.38,.6),12)
    stitches(m,[(-.3,.3,.28),(0,.44,.24),(.3,.3,.28)],8); box('pocket',m['apron'],(.3,.05,.2),(0,.425,.36),(.05,0,0),bev=.02)
    if arms:
        for sx in(-1,1): tube('arm',spline([(sx*.36,.08,.62),(sx*.52,.26,.5),(sx*.4,.5,.46)],12),lambda t:.115-.02*t,m['mole'],14); ball('paw',m['molep'],.135,(1,1.1,.75),(sx*.38,.55,.46),18); [ball('claw',m['thread'],.035,(.8,1.6,.8),(sx*.38+(q-1)*.07,.68,.46),8) for q in range(3)]
def can(m):
    lathe('hull',[(.02,-.42),(.3,-.42),(.5,-.36),(.62,-.18),(.66,.06),(.63,.26),(.56,.34),(.58,.38),(.52,.38),(.5,.3),(.02,.2)],m['cop'],48,cap=False).scale=(1,1.12,1); [lathe('hoop',[(r,z-.03),(r+.035,z-.02),(r+.035,z+.02),(r,z+.03)],m['brass'],48).__setattr__('scale',(1,1.12,1)) for r,z in ((.645,.12),(.6,-.2))]
    tube('spout',spline([(0,.5,-.12),(0,.8,-.02),(0,1.02,.12)],12),lambda t:.15-.05*t,m['cop'],18); r=lathe('rose',[(.05,0),(.1,.05),(.22,.2),(.235,.23),(.2,.26),(.01,.275)],m['brass'],28); place(r,(0,.98,.08),(-1.15,0,0)); [ball('hole',m['eye'],.016,loc=Vector((0,.98,.08))+Matrix.Rotation(-1.15,3,'X')@Vector((math.cos(i*2.4)*.05*i**.5*1.05,math.sin(i*2.4)*.05*i**.5*1.05,.268)),seg=6) for i in range(12)]
    tube('handle',spline([(0,-.62,.2),(0,-.92,.3),(0,-.95,-.05),(0,-.64,-.2)],18),.05,m['brass'],12)
    for sx in(-1,1): tube('strut',spline([(sx*.6,-.05,.1),(sx*.85,-.08,.22),(sx*1.0,-.08,.34)],10),.045,m['brass'],10); lathe('hub',[(.01,.0),(.09,.0),(.1,.08),(.05,.14),(.01,.15)],m['brass'],18).location=(sx*1.0,-.08,.32)
    for i in range(14): a=i/14*6.28; ball('rivet',m['brass'],.022,loc=(math.cos(a)*.69,math.sin(a)*.69*1.12,.12),seg=8)
@model
def otto():
    m=M()
    with Part('hull',1024): can(m)
    with Part('body',1024): mole_body(m); mole_head(m)
    with Part('rotor',256):
        wm=mat('syc','#8f7a2c','#d8c766','leaf',.5,1.4,.5)
        for q in range(2): l=leaf('blade',wm,L=.72,W=.24,curl=.15,fold=.05,shape='petal'); place(l,(0,0,.12),(.12,0,q*PI)); ball('nut',m['dry'],.09,(1,1.2,.8),(0,(1-2*q)*.09,.12),12)
def bee_body(m,mood=0):
    ball('ab',m['bee'],.36,(1,1.2,.95),(0,-.2,.0),30,bump=.03); [lathe('bnd',[(r,-.05),(r+.022,-.03),(r+.022,.03),(r,.05)],m['beeb'],30,cap=False).__setattr__('rotation_euler',(PI/2,0,0)) or bpy.data.objects[-1] for r in ()]
    for y,r in ((-.12,.362),(-.36,.325)): b=lathe('bnd',[(r-.03,-.075),(r+.012,-.05),(r+.018,0),(r+.012,.05),(r-.03,.075)],m['beeb'],32,cap=False); place(b,(0,y,0),(PI/2,0,0),(1,.95,1))
    ball('th',m['beeb'],.27,(1,.8,.95),(0,.2,.05),24,bump=.05); ball('hd',m['bee'],.27,(1.05,.95,.95),(0,.5,.1),28,bump=.03); eyes(m,(0,.71,.15),.055,.12,(0,1,.2)); [ball('ck',mat('blush','#f08a6a','#f7a184','plush',.95,2,.4),.05,(1,.4,.8),(sx*.19,.68,.05),10) for sx in(-1,1)]
    tube('mo',spline([(-.05,.745,.05),(0,.755,.03+[0,.03,-.02][mood]),(.05,.745,.05)],8),.009,m['beeb'],5)
    for sx in(-1,1): tube('an',spline([(sx*.08,.6,.33),(sx*.13,.7,.5),(sx*.18,.82,.56)],10),.016,m['beeb'],7); ball('ant',m['beeb'],.045,loc=(sx*.18,.83,.57),seg=10)
    ball('st',m['beeb'],.06,(.7,1.6,.7),(0,-.66,0),10); lathe('scarf',[(.2,-.05),(.25,-.03),(.25,.03),(.2,.05)],m['band'],24,cap=False).rotation_euler=(PI/2,0,0); bpy.context.view_layer.update()
def wings(m,L=.75):
    for q in (0,1): l=leaf('w',m['wing'],L=L*(1-.25*q),W=.34,curl=.1,fold=.03,shape='petal'); place(l,(0,-.06*q,0),(.1,0,-PI/2-.25+q*.75))
@model
def dot():
    m=M()
    with Part('body',1024): bee_body(m); lathe('thim',[(.02,.0),(.09,.0),(.12,.2),(.13,.22),(.09,.24),(.01,.24)],m['brass'],20).__setattr__('rotation_euler',(-PI/2,0,0)); [tube('hose',spline([(0,.1,-.25),(0,.4,-.32),(0,.62,-.2)],12),.035,m['brass'],8)]; t=lathe('noz',[(.03,0),(.06,.02),(.1,.2),(.11,.22),(.01,.23)],m['brass'],18); place(t,(0,.62,-.2),(-PI/2,0,0))
    with Part('wing',256): wings(m)
def goose_body(m,mood=0):
    ball('b',m['goose'],.5,(.95,1.1,.95),(0,-.05,.45),30,bump=.04); tube('neck',spline([(0,.2,.7),(0,.34,1.05),(0,.24,1.3),(0,.28,1.46)],18),lambda t:.21-.05*t,m['goose'],20); ball('hd',m['goose'],.27,(1,1.05,.97),(0,.33,1.62),28); 
    bk=ball('bk',m['beak'],.13,(1,1.7,.55),(0,.66,1.58),20); ball('bk2',m['beak'],.1,(1,1.5,.4),(0,.62,1.515),16); eyes(m,(0,.545,1.7),.062,.135,(0,.9,.2)); [ball('ck',mat('blush','#f08a6a','#f7a184','plush',.95,2,.4),.05,(1,.4,.75),(sx*.2,.5,1.57),10) for sx in(-1,1)]
    for sx in(-1,1): w=ball('w',m['goose'],.34,(.35,1.15,.75),(sx*.45,-.1,.52),22,(0,0,sx*.15),bump=.05); br=ball('br',m['beeb'],.055,(1.3,.35,.3),(sx*.135,.555,1.8),10); br.rotation_euler=(0,sx*[.35,-.5,-.2][mood],0)
    v=ball('vest',m['navy'],.51,(.94,1.0,.82),(0,.0,.42),30); [ball('btn',m['brass'],.04,(1,.5,1),(0,.52-.03*i,.62-.15*i),10) for i in range(3)]; lathe('collar',[(.2,-.04),(.27,-.02),(.27,.04),(.2,.06)],m['navy'],26,cap=False).__setattr__('location',(0,.22,.86))
    h=lathe('hat',[(.02,.34),(.17,.33),(.18,.3),(.16,.04),(.27,.03),(.28,.0),(.16,-.01)],m['navy'],30,cap=False); place(h,(0,.25,1.86),(.1,.08,0),.88); r=flower('ros',[m['band']],10,.13,.5,.25,2,m['brass'],.05); place(r,(-.27,.43,.68),(-1.3,0,.4))
@model
def quill():
    m=M()
    with Part('body',1024): goose_body(m)
@model
def pruner():
    m=M()
    with Part('body',1024):
        h=lathe('hull',[(.02,-.6),(.9,-.55),(1.25,-.2),(1.3,.15),(1.15,.45),(1.0,.5),(.95,.35),(.02,.2)],m['brass'],48,cap=False); h.scale=(1.15,1.35,1); [tube('pipe',spline([(sx*1.1,-1.2,.1),(sx*1.7,-1.5,.5),(sx*1.7,-.4,.7),(sx*1.2,.6,.3)],24),.16,m['cop'],14) for sx in(-1,1)]; lathe('piv',[(.02,.3),(.4,.3),(.42,.2),(.42,-.2),(.4,-.3),(.02,-.3)],m['iron'],30).__setattr__('location',(0,-1.8,.05)); [ball('rv',m['iron'],.06,loc=(math.cos(a)*1.52,math.sin(a)*1.78,.12),seg=8) for a in np.linspace(0,6.28,22)]
        e=bpy.data.objects.new('e',None); before=new(); goose_body(m)
        for o in [o for o in bpy.context.scene.objects if o not in before and o.parent is None]: o.matrix_world=Matrix.Translation((0,0,.1))@Matrix.Rotation(PI,4,'Z')@Matrix.Scale(1.25,4)@o.matrix_world.copy() if False else Matrix.Translation((0,.1,.1))@Matrix.Rotation(PI,4,'Z')@Matrix.Scale(1.2,4)@Matrix.LocRotScale(o.location,o.rotation_euler,o.scale)
    with Part('blade',512):
        v=[];n=22
        for j in range(n):
            t=j/(n-1); y=-t*3.2; c=.55*math.sin(t*2.4); w=.55*(1-t)**.7+.02
            for zz in (-.09*(1-t*.6),.09*(1-t*.6)): v+= [(c-w,y,zz*.3),(c+w*.4,y,zz)]
        f=[]
        for j in range(n-1):
            a=j*4; b=a+4; f+=[(a,a+1,b+1,b),(a+2,b+2,b+3,a+3),(a,b,b+2,a+2),(a+1,a+3,b+3,b+1)]
        f+=[(0,2,3,1),((n-1)*4,(n-1)*4+1,(n-1)*4+3,(n-1)*4+2)]; obj('blade',v,f,mat('steelb','#8d9499','#dfe5e6','metal',.2,3,.3,metal=1),[(0,0)]*len(v),smooth=False)
# ---- vine
def nodebulb(m,r=.44,mt='vine'):
    v=lathe('bulb',[(.01,-.42),(.22,-.38),(.4,-.2),(.46,.0),(.4,.2),(.22,.38),(.01,.42)],m[mt],24,.12,cap=False); v.rotation_euler=(PI/2,0,0); v.scale=(r/.44,r/.44,1.1)
    for i in range(8): a=i/8*6.283; tube('rib',spline([(math.cos(a)*.18,-.42,math.sin(a)*.18),(math.cos(a)*.47,0,math.sin(a)*.47),(math.cos(a)*.18,.42,math.sin(a)*.18)],10),.026,m['vine2'],6)
@model
def node():
    m=M()
    with Part('node',512):
        nodebulb(m)
        for sx in(-1,1): l=leaf('l',m['leaf'],L=.85,W=.36,curl=.7,fold=.18,shape='heart',wave=.2); place(l,(sx*.28,0,.22),(.5,0,-sx*1.35-.0))
@model
def bramble():
    m=M(); bk=mat('bramb','#4a2436','#7d4a5c','stone',.55,2.4,.6)
    with Part('node',512):
        b=ball('b',bk,.48,(1,1.1,1),bump=.25,bs=3); r=random.Random(3)
        for i in range(26):
            z=r.uniform(-.3,1); a=r.random()*6.28; q=math.sqrt(1-z*z); d=Vector((q*math.cos(a),q*math.sin(a),z)); c=lathe('th',[(.1,0),(.05,.15),(.008,.36)],m['thorn'],8); place(c,d*.42,d.to_track_quat('Z','Y').to_euler())
@model
def runner():
    m=M(); rm=mat('runm','#a02c1c','#ee6a3c',rough=.3,scale=2.5,coat=.4)
    with Part('node',512):
        b=lathe('b',[(.01,-.5),(.16,-.4),(.3,-.1),(.32,.12),(.2,.4),(.01,.5)],rm,20); b.rotation_euler=(-PI/2,0,0); [ball('sd',m['glow'],.035,(.7,1,.5),(math.cos(i*2.4)*.3,-.3+i*.05,abs(math.sin(i*2.4))*.29),8) for i in range(12)]; [place(leaf('l',m['leaf'],L=.55,W=.2,curl=.5,shape='lance'),(sx*.2,-.1,.12),(.3,0,-sx*2.0)) for sx in(-1,1)]
@model
def head():
    m=M()
    with Part('head',1024):
        ball('c',m['vine'],.5,(1,1,.85),(0,.0,.05),28,bump=.12); 
        for i in range(6): a=i/6*6.283+.52; l=leaf('sep',m['leaf'],L=.62,W=.36,curl=1.1,fold=.2,shape='oval'); l.matrix_world=Matrix.Translation((0,-.18,.05))@Matrix.Rotation(PI/2,4,'X')@Matrix.Rotation(a,4,'Z')@Matrix.Translation((0,.3,0))@Matrix.Rotation(.9,4,'X')
        for sx in (-1,1): ball('ey',m['glow'],.14,(1,1,.9),(sx*.26,-.3,.33),18); ball('pu',m['eye'],.065,(.7,1,1.2),(sx*.265,-.41,.36),12)
        for sx in (-1,1): tube('horn',spline([(sx*.2,.1,.42),(sx*.34,.05,.72),(sx*.6,-.1,.84),(sx*.72,-.28,.74),(sx*.62,-.36,.62)],20),lambda t:.055*(1-t*.6),m['vine2'],8)
    with Part('jaw',512): # one of two toothed petals, hinge at origin, opens toward -Y
        l=leaf('j',m['mouth'],L=.85,W=.52,curl=-.5,fold=-.35,shape='heart'); l.rotation_euler=(0,0,PI); 
        for i in range(-4,5): t=lathe('tt',[(.045,0),(.01,.17)],m['thread'],7); place(t,(i*.095,-.74+abs(i)*.055,.1),(.5,0,0))
@model
def tail():
    m=M()
    with Part('tail',256): tube('t',spline([(0,-.1,0),(0,.4,.05),(.12,.75,.3),(.0,.9,.62),(-.22,.72,.7),(-.16,.55,.52)],36),lambda t:.24*(1-t)**.8+.025,m['vine'],12); [place(leaf('l',m['leaf'],L=.42,W=.3,curl=.8),(s*.1,.2,.1),(.5,0,-s*1.3)) for s in(-1,1)]
@model
def tape():
    m=M(); tp=mat('tapem','#b9b08d','#efe8cc','cloth',.7,2.5,.3)
    with Part('node',512): nodebulb(m,.4); [place(lathe('w',[(.46,-.07),(.5,-.06),(.5,.06),(.46,.07)],tp,28,.05,cap=False),(0,y,0),(PI/2+r1,r1*.6,0)) for y,r1 in ((-.18,.25),(0,-.2),(.17,.15))]; box('end',tp,(.13,.4,.03),(.42,.15,.32),(.3,.7,.3),bev=.01)
# ---- pests
@model
def beetle():
    m=M(); sh=mat('shell','#123c4a','#2f8b86',rough=.18,scale=2,bump=.1,coat=.9); bl=mat('chit','#17120f','#33271f',rough=.3,scale=3)
    with Part('body',512):
        ball('b',bl,.5,(.95,1.1,.55),(0,.05,.3),24); 
        for sx in(-1,1): e=ball('el',sh,.52,(.52,1.05,.6),(sx*.23,.1,.36),24,(0,0,-sx*.06)); ball('ey',m['glow'],.085,loc=(sx*.2,-.72,.36),seg=12); tube('an',spline([(sx*.12,-.75,.42),(sx*.3,-1.0,.6),(sx*.5,-1.05,.5)],10),.022,bl,6); [tube('lg',spline([(sx*.35,y,.25),(sx*.75,y-.06,.42),(sx*.9,y-.12,.0)],10),lambda t:.05*(1.2-t*.7),bl,7) for y in(-.35,.05,.45)]
        ball('hd',sh,.27,(1.1,.8,.75),(0,-.6,.3),20)
@model
def lid():
    m=M(); cl=mat('clay','#8f4523','#c4713f','clay',.8,1.3,.4,dark=.3); 
    with Part('lid',512): lathe('lid',[(.02,.0),(.8,.02),(.98,.1),(1.05,.26),(1.0,.28),(.92,.16),(.78,.1),(.3,.09),(.28,.2),(.2,.26),(.02,.27)][::-1],cl,44,cap=False); [tube('crk',spline([(0.3*math.cos(a),.3*math.sin(a),.1),(.55*math.cos(a+.2),.55*math.sin(a+.2),.115),(.85*math.cos(a+.05),.85*math.sin(a+.05),.15)],8),.014,m['eye'],4) for a in (.7,2.6,4.9)]
@model
def lantern():
    m=M(); ph=mat('physalis','#c23c0c','#ff9a2e','petal',.5,1,.3,emit='#ff7a1e',es=.55)
    with Part('body',512):
        v=[];uv=[];n=40;k=14
        for j in range(k):
            t=j/(k-1); rr=.62*math.sin(PI*min(1,t*.93+.04))**.7
            for i in range(n): a=i/n*6.283; w=1+.13*abs(math.cos(a*3)); v.append((rr*w*math.cos(a),rr*w*math.sin(a),1.25*t-.1)); uv.append((i/n*3,t))
        obj('ph',v,grid(n,k,True),ph,uv); [tube('r',[(math.cos(a)*.7*math.sin(PI*min(1,t*.93+.04))**.7*1.0,math.sin(a)*.7*math.sin(PI*min(1,t*.93+.04))**.7,1.25*t-.1) for t in np.linspace(0,1,16)],.022,m['thorn'],6) for a in np.arange(6)*PI/3]
        tube('st',spline([(0,0,1.1),(0,.05,1.4),(.15,.1,1.62)],8),.06,m['vine2'],8); [ball('ey',m['eye'],.09,(1,.5,1.3),(sx*.2,-.64,.62),12) for sx in(-1,1)]; tube('mo',spline([(-.12,-.68,.42),(0,-.7,.36),(.12,-.68,.42)],8),.025,m['eye'],6)
@model
def thistle():
    m=M(); fl=mat('fluff','#e9e4d8','#ffffff',rough=.9,scale=2,bump=0,emit='#fff8e8',es=.12)
    with Part('body',512):
        ball('seed',m['dry'],.13,(1,1,1.9),(0,0,0),14); tube('s',[(0,0,.2),(0,0,.75)],.018,m['dry'],6); r=random.Random(2)
        for i in range(34): a=i*2.4; e=.25+.75*(i%5)/5; d=Vector((math.cos(a)*math.cos(e),math.sin(a)*math.cos(e),math.sin(e))); o=Vector((0,0,.75)); tube('f',[o,o+d*.35,o+d*.62],.011,fl,4); [tube('ff',[o+d*.6,o+d*.6+Vector((math.cos(q)*.09,math.sin(q)*.09,.05))],.007,fl,3) for q in (a,a+2.1,a+4.2)]
        ball('eye',m['glow'],.055,loc=(0,-.12,.05),seg=8)
@model
def burr():
    m=M(); bm=mat('burrm','#5a3a5e','#9b6aa8',rough=.6,scale=3)
    with Part('body',512):
        ball('b',bm,.34,bump=.2,bs=4,seg=20)
        for i in range(44): z=1-2*(i+.5)/44; a=i*2.399; q=math.sqrt(1-z*z); d=Vector((q*math.cos(a),q*math.sin(a),z)); e=d.orthogonal().normalized(); tube('h',spline([d*.3,d*.5,d*.62+e*.03,d*.6+e*.1],7),lambda t:.028*(1.2-t),m['thorn'],5)
        eyes(dict(eye=m['eye'],shine=m['shine']),(0,-.33,.12),.06,.11,(0,-1,.2))
@model
def puff():
    m=M(); pm=mat('puffm','#a88a6a','#f0dfc0','stone',.6,1.6,.3)
    with Part('body',512):
        ball('b',pm,.5,(1,1,.92),(0,0,.45),28,bump=.06); r=random.Random(5)
        for i in range(30): z=r.uniform(-.1,1); a=r.random()*6.28; q=math.sqrt(1-z*z); ball('w',mat('wart','#7a4a8a','#b884c8',rough=.6),r.uniform(.035,.085),(1,1,.7),(q*math.cos(a)*.5,q*math.sin(a)*.5,.45+z*.46),8)
        lathe('pore',[(.06,.0),(.13,.03),(.1,.08),(.05,.06)],m['mouth'],16).location=(0,0,.88); [ball('ey',m['eye'],.06,(1,.6,1.2),(sx*.17,-.46,.5),10) for sx in(-1,1)]
@model
def drill():
    m=M()
    with Part('body',512):
        lathe('c',[(.01,1.7),(.09,1.4),(.2,1.0),(.34,.5),(.42,.0),(.4,-.3)],mat('rootm','#6a4a30','#b58c60','stone',.8,2.4,.6),24,.1); tube('sp',[(math.cos(t*22)*(.46-.42*t),math.sin(t*22)*(.46-.42*t),-.1+1.7*t) for t in np.linspace(0,.96,90)],lambda t:.075*(1.1-t),m['thorn'],7)
@model
def snap():
    m=M(); inn=mat('snapin','#9a1f3a','#f0607a','petal',.3,1,.2,coat=.5)
    with Part('jaw',512): # hinge along X at origin, half shell toward -Y and up
        l=ball('sh',m['vine'],.8,(1,.75,.28),(0,-.5,.1),26); i=ball('in',inn,.72,(1,.75,.2),(0,-.5,.2),24)
        for k in range(-6,7): a=k/6*1.35; t=tube('t',spline([(math.sin(a)*.78,-.5-math.cos(a)*.56,.14),(math.sin(a)*.88,-.5-math.cos(a)*.68,.32),(math.sin(a)*.88,-.5-math.cos(a)*.72,.55)],7),lambda t:.045*(1.15-t),m['thread'],6)
@model
def pitcher():
    m=M(); pm=mat('pitm','#7a8f2a','#d9c04a','petal',.35,1,.25,coat=.5)
    with Part('body',512):
        lathe('b',[(.05,0),(.2,.08),(.42,.35),(.5,.7),(.4,1.1),(.34,1.35),(.52,1.5),(.56,1.47),(.36,1.28),(.3,1.1),(.02,.9)],pm,30,cap=False); [tube('v',spline([(math.cos(a)*.2,math.sin(a)*.2,.08),(math.cos(a)*.51,math.sin(a)*.51,.7),(math.cos(a)*.36,math.sin(a)*.36,1.32)],10),.022,m['thorn'],5) for a in np.arange(9)*.698]; lathe('lip',[(.46,1.42),(.6,1.46),(.62,1.52),(.5,1.55)],m['mouth'],30,cap=False); l=leaf('lid',pm,L=.95,W=.45,curl=.9,fold=.1,shape='heart'); place(l,(0,.4,1.5),(1.9,0,PI)); [ball('ey',m['eye'],.085,(1,.5,1.2),(sx*.2,-.47,.85),12) for sx in(-1,1)]
@model
def moth():
    m=M(); w=mat('mothw','#7a5a86','#e9c9a0','petal',.7,1.2,.3)
    with Part('body',256): ball('b',m['bee'],.2,(1,1.9,.9),(0,.05,.2),18,bump=.1); ball('h',m['beeb'],.17,loc=(0,-.4,.24),seg=16); [ball('e',m['glow'],.07,loc=(sx*.11,-.5,.28),seg=10) for sx in(-1,1)]; [tube('a',spline([(sx*.06,-.5,.34),(sx*.25,-.72,.5),(sx*.42,-.75,.46)],8),.02,m['bee'],5) for sx in(-1,1)]
    with Part('wing',256): a=leaf('w1',w,L=1.05,W=.42,curl=.1,fold=.05,shape='petal'); place(a,(0,-.1,.2),(0,0,-PI/2-.35)); a=leaf('w2',w,L=.75,W=.42,curl=.1,fold=.05,shape='petal'); place(a,(0,.12,.18),(0,0,-PI/2+.45)); ball('sp',m['eye'],.09,(1,1,.2),(.75,-.3,.2),12); ball('sp2',m['glow'],.045,(1,1,.4),(.75,-.3,.215),10)
@model
def weevil():
    m=M(); g=mat('weev','#5a6a1a','#a9bf3a',rough=.35,scale=3,coat=.5)
    with Part('body',512): ball('b',g,.36,(1,1.25,.9),(0,.15,.34),24,bump=.04); ball('h',g,.2,(1,1.1,1),(0,-.35,.32),18); tube('sn',spline([(0,-.5,.34),(0,-.75,.36),(0,-.95,.16)],12),lambda t:.075*(1.1-.4*t),m['dry'],10); [ball('e',m['eye'],.06,loc=(sx*.15,-.44,.42),seg=10) for sx in(-1,1)]; [tube('l',spline([(sx*.28,y,.25),(sx*.58,y,.4),(sx*.66,y-.05,.0)],9),.04,m['dry'],6) for sx in(-1,1) for y in(-.15,.15,.42)]; [tube('gr',spline([(x,-.22,.62),(x*1.2,.15,.68),(x,.5,.52)],8),.012,m['eye'],4) for x in(-.14,0,.14)]
# ---- flowers and mushrooms
def sprout(m,s=1):
    tube('st',spline([(0,0,-.05),(.04,0,.3),(0,.0,.62*s)],10),lambda t:.085-.02*t,m['vine2'],10); [place(leaf('l',m['leaf'],L=.62*s,W=.36,curl=.8,fold=.15,shape='oval'),(0,0,.12+.1*(i%2)),(.55,0,i*PI/2+.4)) for i in range(4)]
    c=crumbs('mound',mat('soilm','#2a1c12','#5a4028','stone',.95,4,.6),90,(-.42,.42,-.42,.42),(.05,.14),0,lambda x,y:max(0,1-(x*x+y*y)*5.5)); 
@model
def pod():
    m=M(); pm=mat('podm','#6b8a3a','#c9d48a',rough=.45,scale=2.5)
    with Part('body',512): sprout(m,.85); b=ball('p',pm,.27,(1,1,1.25),(0,0,.78),20,bump=.1); [tube('s',spline([(math.cos(a)*.1,math.sin(a)*.1,.48),(math.cos(a)*.28,math.sin(a)*.28,.76),(math.cos(a)*.04,math.sin(a)*.04,1.12)],8),.02,m['vine2'],5) for a in np.arange(5)*1.2566]
FC=[('marigold','#d9480f','#ffc22e',14,3,.36,'petal'),('bell','#2b3fae','#8fb4ff',6,2,.42,'petal'),('orchidf','#8d1467','#ff9fd6',5,1,.5,'petal'),('ember','#8a1f0f','#ff7a3a',9,2,.3,'lance'),('moon','#b9c4ee','#ffffff',8,2,.36,'petal')]
def bloomer(i):
    nm,a,b,n,l,W,sh=FC[i]
    def f():
        m=M(); pt=mat('p_'+nm,a,b,'petal',.45,1,.15,emit=b if i==4 else None,es=.25)
        with Part('bud',512): sprout(m); k=flower('bud',[pt],6,.5,.42,1.15,1,None); place(k,(0,0,.62)); [place(leaf('c',m['leaf'],L=.34,W=.3,curl=-.4),(0,0,.6),(1.1,0,q*1.2566)) for q in range(5)]
        with Part('bloom',512): sprout(m); k=flower('bl',[pt],n,.72,W,.22,l,m['glow'],.17,sh,wave=.15 if i==2 else 0); place(k,(0,0,.72),(-.12,0,0)); 
    f.__name__='bloom%d'%i; B[f.__name__]=f
for i in range(5): bloomer(i)
@model
def shrooms():
    m=M(); stk=mat('stk','#d9c9a4','#fff6e0',rough=.6,scale=2.5); pt=mat('clay','#8f4523','#c4713f','clay',.8,1.3,.4,dark=.3); sl=mat('soilm','#2a1c12','#5a4028','stone',.95,4,.6)
    def base(): lathe('pot',[(.38,0),(.42,.03),(.52,.42),(.58,.43),(.6,.6),(.54,.61),(.5,.48),(.02,.47)],pt,30,cap=False)
    K=[('#a81b1b','#e8452e',[(.01,.5),(.3,.46),(.58,.26),(.66,.02),(.6,-.05),(.12,.06)]),('#c77a10','#ffc04a',[(.02,.05),(.2,.1),(.5,.34),(.62,.4),(.6,.3),(.3,.02),(.1,-.25)]),('#d8cfc0','#fffaf0',[(.01,.8),(.16,.75),(.3,.45),(.36,.05),(.38,-.14),(.3,-.1),(.1,.1)]),('#1f5a9a','#6fc0f0',[(.01,.34),(.3,.32),(.55,.18),(.62,.0),(.55,-.05),(.1,.06)]),('#7a4a86','#d9a4e4',[(.01,.62),(.22,.55),(.36,.3),(.52,.0),(.5,-.06),(.1,.04)])]
    for i,(a,b,pr) in enumerate(K):
        with Part('m%d'%i,512):
            base(); cm=mat('cap%d'%i,a,b,rough=.3,scale=2,bump=.1,coat=.4); tube('s',spline([(0,0,.4),(.03,0,.75),(0,0,1.12)],10),lambda t:.17-.05*t,stk,16); lathe('cap',pr,cm,36,.03,cap=False).location=(0,0,1.1); lathe('ring',[(.13,.85),(.24,.8),(.15,.9)],stk,20,cap=False)
            if i==0: [ball('d',stk,.07-.02*(k%3)*.5,(1,1,.5),(math.cos(k*2.4)*(.1+k*.042),math.sin(k*2.4)*(.1+k*.042),1.6-(.1+k*.042)**2*.95),10) for k in range(12)]
            for sx in(-1,1): ball('e',m['eye'],.045,(1,.6,1.3),(sx*.1,-.15,.78),10)
            tube('sm',spline([(-.05,-.17,.68),(0,-.18,.655),(.05,-.17,.68)],7),.012,m['eye'],5); crumbs('sl',sl,120,(-.46,.46,-.46,.46),(.04,.1),.46,lambda x,y:1. if x*x+y*y<.22 else 0)
# ---- things
@model
def lens():
    m=M()
    with Part('body',512): t=lathe('rim',[(2.0,-.14),(2.2,-.1),(2.25,0),(2.2,.1),(2.0,.14),(1.96,0)],m['brass'],64,cap=False); lathe('h',[(.16,0),(.22,.1),(.2,.5),(.3,.7),(.34,2.),(.28,3.2),(.02,3.3)],mat('ash','#5a2f16','#9a5f30','wood',.35,2,.3,coat=.5),24).__setattr__('location',(0,2.2,0)); bpy.context.view_layer.update(); [setattr(o,'rotation_euler',(-PI/2,0,0)) for o in bpy.context.scene.objects if o.name.startswith('h')]
@model
def basket():
    m=M(); wk=mat('wicker','#5a3a1c','#b8894a','wood',.8,2,.5)
    with Part('body',512):
        [tube('w',[(math.cos(a+k)*(.55+.42*z),math.sin(a+k)*(.55+.42*z),z*.8+.03*math.sin(a*12+k*3)) for a in np.linspace(0,6.283,50)],.055,wk,6) for k,z in enumerate(np.linspace(0,1,9))]; lathe('in',[(.02,.05),(.5,.05),(.88,.76),(.02,.8)],wk,28,cap=False); [tube('c',[(math.cos(a)*.95,math.sin(a)*.95,.8),(math.cos(a)*.4,math.sin(a)*.4,2.2),(0,0,3.4)],.022,m['brass'],5) for a in (.5,2.6,4.7)]; z=zones.greens(); b=bush('b',z['leaf'],None,16,.8,.36,1.1,.5,'oval',4); b.location=(0,0,.75); 
        for i in range(3): f=flower('o',[mat('om','#6d0f55','#d14ea5','petal',.45,1,.1)],5,.42,.55,.15,1,m['glow'],.1); place(f,(math.cos(i*2.1)*.6,math.sin(i*2.1)*.6,1.25),(math.sin(i*2.1)*-.6,math.cos(i*2.1)*.6,0))
@model
def valve():
    m=M(); rd=mat('redp','#8a1a12','#d23a22','metal',.35,2,.3,metal=.3,coat=.4,dark=.2)
    with Part('base',512): lathe('b',[(.75,0),(.8,.1),(.6,.2),(.42,.3),(.4,.9),(.55,1.0),(.55,1.1),(.12,1.15),(.12,1.5)],m['iron'],32); tube('p',spline([(-1.6,.6,.1),(-.7,.3,.35),(0,0,.5),(.7,.3,.35),(1.6,.6,.1)],24),.28,m['cop'],16)
    with Part('wheel',512): tube('r',[(math.cos(a)*.85,math.sin(a)*.85,0) for a in np.linspace(0,6.283,44)],.1,rd,12); [tube('s',[(0,0,.02),(math.cos(a)*.85,math.sin(a)*.85,0)],.065,rd,8) for a in np.arange(5)*1.2566]; ball('hub',m['brass'],.2,(1,1,.7),seg=18)
@model
def cloche():
    m=M()
    with Part('body',256): lathe('rim',[(1.0,0),(1.1,.02),(1.1,.12),(1.0,.14)],m['brass'],44); [lathe('kn',[(.06,1.5),(.1,1.55),(.2,1.7),(.14,1.86),(.01,1.9)],m['brass'],20)]
    with Part('glass',64): lathe('g',[(1.02,.1),(1.03,.6),(.9,1.1),(.6,1.4),(.15,1.53),(.01,1.54)],mat('clg','#dff2ee','#f4fffb',rough=.05,bump=0),40,cap=False)
@model
def weak():
    m=M()
    with Part('body',512): ball('b',mat('weakm','#ff9a1e','#ffe07a','petal',.35,1,.1,emit='#ffb02e',es=1.1),.46,(1,1,1.2),(0,0,.5),24,bump=.08); [place(leaf('s',m['leaf'],L=.85,W=.36,curl=.9,fold=.2),(math.cos(q*1.2566)*.3,math.sin(q*1.2566)*.3,.05),(.55,0,q*1.2566-PI/2)) for q in range(5)]
# ---- bosses, larger bakes
@model
def bindweed():
    m=M(); tr=mat('trump','#5a1e8a','#f7ecff','petal',.45,.7,.2); 
    with Part('body',2048):
        n=100;k=30;v=[];uv=[]
        for j in range(k):
            t=j/(k-1); r=.45+3.1*t**2.6; z=3.6*t**.85
            for i in range(n): a=i/n*6.283; w=1+.05*t*math.cos(a*5)+.02*t*t*math.sin(a*23); v.append((r*w*math.cos(a),r*w*math.sin(a),z-.35*t**6*(1+.6*math.cos(a*5)))); uv.append((i/n*5,t))
        t1=obj('tr',v,grid(n,k,True),tr,uv); s=t1.modifiers.new('s','SOLIDIFY'); s.thickness=.06
        [tube('star',spline([(math.cos(a)*.48,math.sin(a)*.48,.35),(math.cos(a)*.75,math.sin(a)*.75,1.9),(math.cos(a)*2.0,math.sin(a)*2.0,3.06),(math.cos(a)*3.2,math.sin(a)*3.2,3.38)],24),lambda t:.09*(1.1-t),mat('starm','#c78ae8','#f0c8ff',rough=.4),8) for a in np.arange(5)*1.2566]
        [place(leaf('cal',m['leaf'],L=2.3,W=.4,curl=.7,fold=.15,shape='heart'),(math.cos(q*1.2566+.6)*.3,math.sin(q*1.2566+.6)*.3,.1),(.75,0,q*1.2566+.6-PI/2)) for q in range(5)]
    with Part('core',512): ball('c',m['glow'],.62,(1,1,.9),(0,0,1.1),24,bump=.12); [tube('an',spline([(math.cos(a)*.2,math.sin(a)*.2,1.2),(math.cos(a)*.45,math.sin(a)*.45,2.),(math.cos(a)*.7,math.sin(a)*.7,2.6)],10),.06,m['thread'],8) or ball('at',m['thorn'],.15,(1,1,1.5),(math.cos(a)*.72,math.sin(a)*.72,2.7),12) for a in np.arange(5)*1.2566+.4]
@model
def fiddle():
    m=M()
    with Part('eye',1024): ball('c',m['vine'],1.15,(1,1,.7),(0,0,.7),36,bump=.12); ball('e',m['glow'],.62,(1,1,.6),(0,-.0,1.25),28); ball('p',m['eye'],.3,(.6,1.3,.5),(0,0,1.55),20); [place(leaf('sc',mat('scale','#5a3a1c','#a8763a','leaf',.7,1,.4),L=1.,W=.35,curl=.6,shape='lance'),(math.cos(a)*.85,math.sin(a)*.85,.7),(.45,0,a-PI/2)) for a in np.arange(14)*.4488]
    with Part('leaflet',512): b=frond(2.2,14,.55,m['leaf'],m['vine2'],seed=1,droop=.35); b.rotation_euler=(-1.0,0,0)
@model
def slipper():
    m=M(); pc=mat('slm','#7a8f1e','#f2e06a','petal',.35,1,.25,coat=.5); st=mat('sls','#5a1030','#d98aa0','petal',.45,1,.2)
    with Part('body',1024):
        ball('pouch',pc,.75,(.9,1.15,.8),(0,-.35,.6),32,bump=.05); lathe('lip',[(.38,0),(.52,.04),(.5,.12),(.36,.08)],st,30,cap=False).location=(0,-.15,1.12); ball('hol',m['mouth'],.38,(1,1,.25),(0,-.15,1.14),20); [ball('e',m['eye'],.12,(1,.6,1.2),(sx*.3,-1.12,.78),14) for sx in(-1,1)]; [ball('es',m['shine'],.035,loc=(sx*.3-.03,-1.2,.84),seg=8) for sx in(-1,1)]
        for a,L in ((.0,1.9),(1.5,2.0),(-1.5,2.0),(2.6,1.2),(-2.6,1.2)): place(leaf('pt',st,L=L,W=.24,curl=.35,fold=.1,shape='petal',wave=.6),(0,.1,.8),(.35,0,a))
@model
def ghost():
    m=M(); gm=mat('ghostm','#cfe0ee','#ffffff','petal',.35,1,.15,emit='#bfe0ff',es=.3); gn=mat('gn','#8fb7a0','#d6f0d8',rough=.4)
    with Part('body',2048):
        for a,L,W in ((0,3.3,.22),(1.15,3.5,.24),(-1.15,3.5,.24),(1.95,2.9,.16),(-1.95,2.9,.16)): place(leaf('p',gm,L=L,W=W,curl=.55,fold=.08,shape='petal',wave=.5,nu=13,nv=26),(0,0,.5),(.2,0,a))
        ball('col',gn,.62,(1,1,.75),(0,0,.75),26,bump=.05); 
        for sx in(-1,1): tube('leg',spline([(sx*.3,-.4,.6),(sx*.7,-1.8,.7),(sx*1.5,-3.3,.4),(sx*1.1,-4.2,.9),(sx*.7,-3.9,1.2)],40),lambda t:.24*(1.1-t),gm,12); ball('e',m['eye'],.17,(1,.8,1.4),(sx*.3,-.45,1.05),16); ball('es',m['shine'],.05,loc=(sx*.3-.05,-.58,1.2),seg=8)
        l=leaf('lip',gm,L=1.5,W=.5,curl=.8,fold=.1,shape='heart',wave=.8); place(l,(0,-.3,.6),(.1,0,PI))
@model
def rotking():
    m=M(); cp=mat('rotcap','#3a1622','#a03a3a','stone',.3,.7,.5,coat=.6); gl=mat('gills','#c9a06a','#f0d9a8','petal',.6,1,.2); wt=mat('wrt','#d9c98a','#fff0b8',rough=.5,emit='#c8ff6a',es=.25)
    with Part('body',2048):
        lathe('cap',[(.01,2.5),(1.,2.42),(2.2,2.05),(3.1,1.4),(3.55,.65),(3.5,.4),(3.2,.42),(1.2,.75),(.9,.7)],cp,72,.04,cap=False); lathe('stem',[(1.5,-.4),(1.25,.0),(1.05,.5),(1.0,.9)],gl,36,.1); r=random.Random(9)
        for i in range(60): a=r.random()*6.28; q=r.random()**.6*3.1; h=2.5-(q/3.55)**2*1.75; ball('w',wt,r.uniform(.07,.24),(1,1,.55),(math.cos(a)*q,math.sin(a)*q,h),10)
        for sx in(-1,1): ball('e',m['glow'],.42,(1.1,.6,.9),(sx*1.05,-2.72,1.35),20); ball('p',m['eye'],.18,(.8,.7,1.2),(sx*1.0,-3.0,1.4),14); b=ball('br',cp,.5,(1.3,.5,.4),(sx*1.1,-2.75,1.82),16); b.rotation_euler=(0,sx*.4,0)
        [tube('drip',[(math.cos(a)*3.4,math.sin(a)*3.4,.6),(math.cos(a)*3.45,math.sin(a)*3.45,.2),(math.cos(a)*3.45,math.sin(a)*3.45,-.1-.3*(i%3))],lambda t:.12*(1.2-t*.7),wt,8) for i,a in enumerate(np.arange(16)*.3927)]
    with Part('jaw',512): lathe('m',[(.02,.0),(.9,.03),(1.0,.2),(.7,.32),(.02,.25)],m['mouth'],32).scale=(1.25,.8,1); [place(lathe('t',[(.11,0),(.02,.42)],m['thread'],8),(i*.27,-.62+abs(i)*.06,.22),(.35,0,0)) for i in range(-4,5)]
@model
def tangle():
    m=M(); rt=mat('tangr','#2f3a1a','#7d8a45','stone',.6,1.1,.8,coat=.2)
    with Part('body',2048):
        ball('c',rt,1.7,(1.15,1,.85),(0,.2,1.1),40,bump=.3,bs=1.6); r=random.Random(21)
        for i in range(26):
            a=r.random()*6.28; P=[]; z0=r.uniform(.2,1.9)
            for q in range(6): t=q/5; aa=a+t*r.uniform(1.6,2.4); rr=1.75+.25*math.sin(q*2+i); P.append((math.cos(aa)*rr*1.15,math.sin(aa)*rr*1.0+.2,z0+math.sin(q+i)*.5+.2))
            tube('rt',spline(P,40),lambda t,k=r.uniform(.12,.3):k*(.4+math.sin(PI*t)),r.choice([rt,m['vine2'],m['vine']]),10)
        for sx in(-1,1): ball('sock',m['eye'],.5,(1,.6,.9),(sx*.8,-1.5,1.6),20); ball('e',m['glow'],.36,(1,.8,1),(sx*.8,-1.68,1.62),20); ball('p',m['eye'],.13,(.7,.8,1.6),(sx*.78,-1.98,1.66),12)
        [place(leaf('l',m['leaf'],L=r.uniform(1.2,2.2),W=.34,curl=.8,fold=.2,shape='heart',wave=.3),(math.cos(a)*1.5,math.sin(a)*1.3+.3,1.5+r.random()*.5),(r.uniform(.2,.9),0,a-PI/2)) for a in np.arange(14)*.4488 if not(4<a<5.4)]
        [tube('ant',spline([(sx*.5,.3,2.3),(sx*1.1,.3,3.3),(sx*2.2,.0,3.7),(sx*2.7,-.4,3.2),(sx*2.3,-.6,2.8)],30),lambda t:.2*(1.15-t),m['vine2'],10) for sx in(-1,1)]
    with Part('jaw',1024): l=leaf('j',m['mouth'],L=1.9,W=.5,curl=.6,fold=.3,shape='heart',nu=13,nv=20); l.rotation_euler=(0,0,PI); [place(lathe('t',[(.09,0),(.015,.42)],m['thread'],8),(math.sin(k*.33)*.8,-.95-math.cos(k*.33)*.62,.12),(.4,0,0)) for k in range(-4,5)]
    with Part('heart',1024): b=ball('h',mat('hrt','#c2284a','#ff8a9a','petal',.3,.8,.2,emit='#ff4a6a',es=.5,coat=.6),.95,(1,1,1.15),(0,0,1.),32,bump=.1); [tube('v',spline([(math.cos(a)*.3,math.sin(a)*.3,.05),(math.cos(a+.4)*.98,math.sin(a+.4)*.98,.9),(math.cos(a+.7)*.4,math.sin(a+.7)*.4,1.95)],16),lambda t:.1*(1.2-t),m['vine2'],8) for a in np.arange(7)*.8976]
    with Part('bloom',1024): f=flower('bb',[mat('bbm','#f7a8c4','#fff4ea','petal',.45,.8,.12,emit='#ffe0d0',es=.2)],12,3.6,.34,.35,3,m['glow'],.7,curl=.5); f.location=(0,0,.8)
@model
def boiler():
    m=M()
    with Part('body',1024): h=lathe('b',[(.02,-1.9),(.6,-1.85),(1.1,-1.55),(1.2,-1.3),(1.2,1.3),(1.1,1.55),(.6,1.85),(.02,1.9)],m['cop'],44); place(h,(0,0,1.2),(0,PI/2,0)); [place(lathe('h',[(1.2,-.1),(1.28,-.08),(1.28,.08),(1.2,.1)],m['brass'],44,cap=False),(x,0,1.2),(0,PI/2,0)) for x in(-1.1,0,1.1)]; [ball('r',m['brass'],.05,loc=(x+.17,math.cos(a)*1.21,1.2+math.sin(a)*1.21),seg=6) for x in(-1.1,0,1.1) for a in np.linspace(0,6.28,20)]; lathe('g',[(.02,.3),(.36,.3),(.4,.22),(.4,0)],m['brass'],26).__setattr__('location',(0,-.0,2.35)); lathe('door',[(.02,.12),(.5,.12),(.55,.0)],m['iron'],26).__setattr__('location',(0,0,2.38)) if False else None; tube('chim',spline([(1.2,.4,2.1),(1.5,.6,3.),(1.4,1.2,3.6)],12),.28,m['iron'],16)
# ---------------------------------------------------------------- bake and export
def finish(p,name):
    ob=[o for o in p.objs if o.type=='MESH']; bpy.context.view_layer.update(); mw={o:o.matrix_world.copy() for o in ob}
    for o in ob:
        if o.data.users>1: o.data=o.data.copy()
        o.parent=None; o.matrix_world=mw[o]
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in ob]; bpy.context.view_layer.objects.active=ob[0]
    for o in ob:
        if o.modifiers: bpy.context.view_layer.objects.active=o; [bpy.ops.object.modifier_apply(modifier=q.name) for q in list(o.modifiers)]
        if not o.data.uv_layers: o.data.uv_layers.new(name='UVMap')
    bpy.context.view_layer.objects.active=ob[0]; bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    if len(ob)>1: bpy.ops.object.join()
    o=bpy.context.view_layer.objects.active; o.name=p.name; o.data.name=p.name; return o
def bake(o,name,res):
    s=bpy.context.scene; uv=o.data.uv_layers.new(name='bake'); o.data.uv_layers.active=uv; uv.active_render=False
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(62),island_margin=.004); bpy.ops.object.mode_set(mode='OBJECT')
    mats=[x for x in dict.fromkeys(o.data.materials) if x]; img={}
    for k in ('c','rm','n','ao','e'): im=bpy.data.images.new(k,res,res,float_buffer=k!='x'); im.colorspace_settings.name='Non-Color'; img[k]=im
    tn=[]
    for m in mats: t=m.node_tree.nodes.new('ShaderNodeTexImage'); m.node_tree.nodes.active=t; tn.append(t)
    def run(kind,k,spp): 
        for t in tn: t.image=img[k]
        s.cycles.samples=spp; s.render.bake.margin=max(2,res//128); bpy.ops.object.bake(type=kind,margin=s.render.bake.margin,use_clear=True)
    s.render.engine='CYCLES'; s.cycles.use_denoising=False; s.cycles.use_adaptive_sampling=False
    run('NORMAL','n',1); run('AO','ao',24)
    sv=[]
    for m in mats: # swap to emission of a chosen channel
        nt=m.node_tree; out=[x for x in nt.nodes if x.type=='OUTPUT_MATERIAL'][0]; ps=[x for x in nt.nodes if x.type=='BSDF_PRINCIPLED']; old=out.inputs[0].links[0].from_socket; e=nt.nodes.new('ShaderNodeEmission'); cb=nt.nodes.new('ShaderNodeCombineColor'); nt.links.new(e.outputs[0],out.inputs[0]); sv.append((m,ps[0],out,old,e,cb))
    def src(nt,sock,dst):
        if sock.links: nt.links.new(sock.links[0].from_socket,dst)
        else:
            [nt.links.remove(l) for l in list(dst.links)]; v=sock.default_value; dst.default_value=v if hasattr(dst.default_value,'__len__') or not hasattr(v,'__len__') else v[0]
    for m,p,out,old,e,cb in sv: src(m.node_tree,p.inputs['Base Color'],e.inputs[0])
    run('EMIT','c',1)
    for m,p,out,old,e,cb in sv: nt=m.node_tree; src(nt,p.inputs['Roughness'],cb.inputs[1]); cb.inputs[2].default_value=m.get('metal',0); nt.links.new(cb.outputs[0],e.inputs[0])
    run('EMIT','rm',1); em=any(m.get('emit',0) for m in mats)
    if em:
        for m,p,out,old,e,cb in sv: nt=m.node_tree; [nt.links.remove(l) for l in list(e.inputs[0].links)]; c=m['emitc']; k=min(1,m.get('emit',0)); e.inputs[0].default_value=(c[0]*k,c[1]*k,c[2]*k,1)
        run('EMIT','e',1)
    for m,p,out,old,e,cb in sv: m.node_tree.links.new(old,out.inputs[0]); m.node_tree.nodes.remove(e); m.node_tree.nodes.remove(cb)
    for m,t in zip(mats,tn): m.node_tree.nodes.remove(t)
    A={k:np.array(img[k].pixels[:],np.float32).reshape(res,res,4) for k in img}; [bpy.data.images.remove(i) for i in img.values()]
    ao=A['ao'][...,:1]; srgb=lambda x:np.where(x<=.0031308,x*12.92,1.055*np.clip(x,0,1)**(1/2.4)-.055)
    col=srgb(np.clip(A['c'][...,:3]*(.55+.45*ao),0,1)); orm=np.dstack([ao[...,0],A['rm'][...,1],A['rm'][...,2]]); return dict(c=col,orm=orm,n=A['n'][...,:3],e=srgb(np.clip(A['e'][...,:3],0,1)) if em else None)
def outmat(name,T,res):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; p=[x for x in nt.nodes if x.type=='BSDF_PRINCIPLED'][0]
    def tex(k,cs):
        im=bpy.data.images.new(name+k,res,res); im.colorspace_settings.name=cs; a=np.ones((res,res,4),np.float32); a[...,:3]=T[k]; im.pixels.foreach_set(a.ravel()); im.filepath_raw=f'/tmp/bk_{name}{k}.png'; im.file_format='PNG'; im.save(); t=nt.nodes.new('ShaderNodeTexImage'); t.image=im; return t
    nt.links.new(tex('c','sRGB').outputs[0],p.inputs['Base Color']); t=tex('orm','Non-Color'); sp=nt.nodes.new('ShaderNodeSeparateColor'); nt.links.new(t.outputs[0],sp.inputs[0]); nt.links.new(sp.outputs[1],p.inputs['Roughness']); nt.links.new(sp.outputs[2],p.inputs['Metallic'])
    n=tex('n','Non-Color'); nm=nt.nodes.new('ShaderNodeNormalMap'); nt.links.new(n.outputs[0],nm.inputs[1]); nt.links.new(nm.outputs[0],p.inputs['Normal'])
    if T['e'] is not None: nt.links.new(tex('e','sRGB').outputs[0],p.inputs['Emission Color']); p.inputs['Emission Strength'].default_value=1
    m.use_backface_culling=False; return m
def build(name):
    t=time.time(); reset(); PARTS.clear(); B[name](); obs=[]
    for p in list(PARTS):
        o=finish(p,name); o['res']=p.res; obs.append(o)
    for o in obs:
        for q in obs: q.hide_render=q!=o
        T_=bake(o,name,o['res']); o.hide_render=False
        o.data.uv_layers.remove(o.data.uv_layers[0]); m=outmat(name+'_'+o.name,T_,o['res']); o.data.materials.clear(); o.data.materials.append(m); o.data.polygons.foreach_set('material_index',[0]*len(o.data.polygons)); del o['res']
        tris=sum(len(p.vertices)-2 for p in o.data.polygons); lim={'body':16000}.get(o.name,9000)
        if tris>lim: d=o.modifiers.new('d','DECIMATE'); d.ratio=lim/tris
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in obs]
    bpy.ops.export_scene.gltf(filepath=OUT+name+'.glb',use_selection=True,export_image_format='WEBP',export_image_quality=88,export_apply=True,export_yup=True,export_tangents=False,export_animations=False); print(name,round(time.time()-t,1),'s',os.path.getsize(OUT+name+'.glb')//1024,'KB')
def shot(name,path):
    """quick look at a model with its own materials"""
    reset(); PARTS.clear(); B[name](); setup(480,480,24); bpy.context.view_layer.update()
    lo=Vector((9e9,)*3);hi=-lo
    for o in bpy.context.scene.objects:
        if o.type=='MESH':
            for c in o.bound_box: w=o.matrix_world@Vector(c); lo=Vector(map(min,lo,w)); hi=Vector(map(max,hi,w))
    c=(lo+hi)/2; r=(hi-lo).length*.62; cam=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',cam); bpy.context.scene.collection.objects.link(o); back=name in('otto','dot','quill'); d=Vector((.45,1 if back else -1,.62)).normalized(); o.location=c+d*r*2.6; o.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler(); cam.angle=.75; bpy.context.scene.camera=o; world('#bcd0e6','#e8e2d4',.8); sun((40,-20,-30 if not back else 150),4,'#fff0d8'); render(path)
if __name__=='__main__':
    a=sys.argv[1:]
    if a[0]=='shot':
        for n in a[1:] or B: 
            try: shot(n,f'/home/claude/gb/out/m_{n}.png')
            except Exception as e: import traceback; print('FAIL',n); traceback.print_exc(limit=-2)
    else:
        for n in a if a[0]!='all' else B:
            if a[0]=='all' and os.path.exists(OUT+n+'.glb'): continue
            try: build(n)
            except Exception as e: import traceback; print('FAIL',n); traceback.print_exc(limit=-2)
