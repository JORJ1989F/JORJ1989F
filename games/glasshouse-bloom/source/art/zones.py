# The five places. Produced by Jack Orville Rose Jr
import sys; sys.path.insert(0,'/home/claude/gb/bl')
from lib import *
def side(x,y): # density: thick outside the field, thin inside
    d=max(abs(x)-12.2,y-15.8,-1.6-y); return min(1,max(.012,.03+d*.5))
def greens():
    return dict(leaf=mat('leafA','#2c5a22','#5f9a35','leaf',.42,1.2,.35,trans=.35,var=1),dark=mat('leafB','#143d24','#2f6b3a','leaf',.38,1.2,.35,trans=.25),lime=mat('leafC','#5f8f26','#a7c94a','leaf',.45,1.4,.3,trans=.45),blue=mat('leafD','#2b5a52','#6b9b86','leaf',.5,1.2,.3,trans=.25),stem=mat('stem','#4b6b2a','#7b8f43',rough=.5,scale=3))
def frame(col='#e9e6da',y=34,w=90,h=40,gap=9,m=None,rust=False,z0=-14):
    m=m or mat('frame',col,'#b9b19c','stone',.55,1.2,.3,dark=1.2)
    for i in range(int(w/gap)+1): box('bar',m,(.7,.9,h),(-w/2+i*gap,y,z0+h/2),bev=.12)
    for k in range(5): box('bar',m,(w,.8,.6),(0,y,z0+k*h/4.5),bev=.1)
    g=obj('pane',[(-w/2,y+.2,z0),(w/2,y+.2,z0),(w/2,y+.2,z0+h),(-w/2,y+.2,z0+h)],[(0,1,2,3)],glass('pane','#e6f2e8'))
def garden(cols,y=70,n=70,seed=3,em=1.):
    r=random.Random(seed)
    for i in range(n):
        c=r.choice(cols); ball('blob',mat('g'+c,c,c,rough=1,scale=.4,bump=0),r.uniform(4,10),loc=(r.uniform(-75,75),y+r.uniform(-8,25),r.uniform(-24,14)),seg=14,bump=.4,seed=i)
def seedtray(x,y,rot,g,soil,wood,seed=1,n=(4,3),L=.8):
    r=random.Random(seed); e=bpy.data.objects.new('tray',None); bpy.context.scene.collection.objects.link(e); W,H=n[0]*1.5,n[1]*1.5
    for a in ((0,-H/2,W+.3,.22),(0,H/2,W+.3,.22),(-W/2,0,.22,H),(W/2,0,.22,H)): box('trayside',wood,(a[2],a[3],1.1),(a[0],a[1],.55),bev=.05).parent=e
    s=crumbs('traysoil',soil,900,(-W/2,W/2,-H/2,H/2),(.06,.2),.78,seed=seed); s.parent=e; box('fill',soil,(W-.1,H-.1,.8),(0,0,.42),bev=0).parent=e
    for i in range(n[0]):
        for j in range(n[1]):
            b=bush('seedling',r.choice([g['leaf'],g['lime']]),None,r.choice([2,4,5,6]),L*r.uniform(.7,1.3),.42,1.,.9,'oval',seed*50+i*9+j,.7); b.parent=e; place(b,(-W/2+.75+i*1.5+r.uniform(-.1,.1),-H/2+.75+j*1.5,.8),(0,0,r.random()*6)); t=tube('st',[(0,0,.0),(.03,0,.5),(0,.02,.95)],.045,g['stem'],6); t.parent=e; place(t,b.location)
    place(e,(x,y,0),(0,0,rot)); return e
def label(m,x,y,z,rot,s=1): # a wooden plant label stuck in
    v=[(-.35,0,0),(0,0,-.9),(.35,0,0),(.35,0,2.4),(.2,0,2.65),(-.2,0,2.65),(-.35,0,2.4)]; v2=[(a,b+.1,c) for a,b,c in v]; n=7; f=[tuple(range(n)),tuple(range(n,2*n))[::-1]]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)]
    return place(obj('label',v+v2,f,m,smooth=False),(x,y,z),rot,s)
def twine(m,loc,r=1.4):
    pts=[]
    for i in range(1500):
        t=i/1500; a=t*math.tau*58; tilt=t*math.tau*5; p=Vector((math.cos(a),math.sin(a),0)); p.rotate(Euler((tilt*.9+math.sin(a*.02),tilt*.7,tilt*.3))); pts.append(p*r*(.94+.06*math.sin(a*.37)))
    return place(tube('twine',pts,.075*r/1.4,m,5),loc)
def trowel(loc,rot,metal,wood):
    e=bpy.data.objects.new('trowel',None); bpy.context.scene.collection.objects.link(e); v=[];uv=[]
    for j in range(16):
        t=j/15; w=1.05*math.sin(math.pi*min(1,.22+t*.78))**.6
        for i in range(9): u=i/8*2-1; v.append((u*w,-t*4,u*u*.55*w-.2*math.sin(t*3))); uv.append((i/8,t))
    b=obj('blade',v,grid(9,16),metal,uv); s=b.modifiers.new('s','SOLIDIFY'); s.thickness=.07; b.parent=e; tube('neck',[(0,0,.1),(0,.6,.5),(0,1.3,.75),(0,1.9,.75)],.16,metal,10).parent=e; h=lathe('handle',[(.01,0),(.26,.05),(.3,.5),(.24,1.2),(.33,2.2),(.3,2.8),(.12,3.05),(.01,3.08)],wood,20); h.parent=e; place(h,(0,1.7,.75),(-math.pi/2,0,0)); place(e,loc,rot); return e
def jar(loc,r=1.5,h=3.2,fill=None):
    lathe('jar',[(r*.9,0),(r,.15),(r,h*.75),(r*.75,h*.88),(r*.75,h)],glass('jarglass','#e9f5ef'),40,cap=False).__setattr__('location',loc); bpy.context.scene.objects[-1].visible_shadow=False
    if fill: lathe('fill',[(.01,.2),(r*.9,.2),(r*.9,h*.5),(.01,h*.53)],fill,30,cap=False).location=loc
def packet(loc,rot,c1,c2,s=1):
    o=box('packet',mat('pk'+c1,c1,c1,'cloth',.7,3,.1),(1.9,.16,2.7),bev=.05); b=box('pband',mat('pk'+c2,c2,c2,rough=.7),(1.92,.18,.55),(0,0,.55),bev=.05); b.parent=o; d=ball('pdot',mat('pk'+c2,c2),.42,(1,.25,1),(0,-.05,-.5),16); d.parent=o; return place(o,loc,rot,s)
def debris(m,n,seed,area,s=(.3,1.3),z=0):
    r=random.Random(seed)
    for i in range(n): # broken clay shards
        k=r.uniform(*s); a0=r.random()*6; w=r.uniform(.4,1.1); v=[];uv=[]
        for j in range(5):
            for q in range(7): a=a0+w*(q/6-.5)*(1+.25*math.sin(j*2+i)); v.append((math.cos(a)*1.5,math.sin(a)*1.5,(j/4-.5)*1.2+.2*math.sin(q*2+i))); uv.append((q/6,j/4))
        v=np.array(v); v-=v.mean(0); o=obj('shard',v,grid(7,5),m,uv); o.modifiers.new('s','SOLIDIFY').thickness=.16; place(o,(r.uniform(*area[:2]),r.uniform(*area[2:4]),z+k*.35),(r.random()*6,r.random()*6,r.random()*6),k)
def under(g,cols,seed,z=-9,m=None):
    # what lies below and behind the bench, far out of focus
    r=random.Random(seed); m=m or mat('floor','#5a5a4e','#8d8a78','stone',.7,.4,.3,wet=.2); obj('floor',[(-90,18,z),(90,18,z),(90,120,z),(-90,120,z)],[(0,1,2,3)],m,[(0,0)]*4)
    for i in range(46):
        x=r.uniform(-46,46); y=r.uniform(26,62); b=bush('ub',[g['leaf'],g['lime'],g['dark'],g['blue']][i%4],None,26,r.uniform(3,6),r.choice([.35,.5]),1.1,4,r.choice(['oval','heart','lance','strap']),seed+i,1.); b.location=(x,y,z+r.uniform(0,3))
    for i in range(12): p=pot(mat('clay','#8f4523','#c4713f','clay',.8,1.3,.4,dark=.8),2.6,4); p.location=(r.uniform(-40,40),r.uniform(25,40),z)
def keep(ok,o):
    o.hide_render=not ok # glass shards stay off the playing field
EDGE=lambda x,y:max(0,min(1,(max(abs(x)-12.1,y-15.7,-1.8-y))*.35))
def tuft(m,seed,n=26,L=.8,W=.05): 
    r=random.Random(seed); b=Bag(); lv=leafv(1,W,.9,.2,'lance',3,6)
    for i in range(n): b.add(*lv,T((r.gauss(0,.12),r.gauss(0,.12),0),(r.uniform(.5,1.35),0,r.random()*6.3),L*r.uniform(.5,1.1)))
    return b.make('tuft',[m])
def clover(m,seed):
    r=random.Random(seed); b=Bag(); lv=leafv(1,.5,.3,.15,'heart',5,6)
    for i in range(9):
        x,y,h=r.gauss(0,.35),r.gauss(0,.35),r.uniform(.2,.55)
        for q in range(3): b.add(*lv,T((x,y,h),(r.uniform(-.1,.3),0,q*2.094+i),.24))
    return b.make('clover',[m])
def snail(loc,yaw,s=1):
    e=bpy.data.objects.new('snail',None); bpy.context.scene.collection.objects.link(e); sh=mat('shellm','#6a3a1c','#d9a566','clay',.25,2,.3,coat=.7); bd=mat('snbody','#7a6a52','#b8a684',rough=.3,scale=5,sss=.2,coat=.6)
    pts=[(math.cos(a)*(.62-a*.04),0,.62+math.sin(a)*(.62-a*.04)) for a in np.linspace(-1.2,12.5,70)]; o=tube('sh',pts,lambda t:.34*(1-t)**.8+.04,sh,14); o.parent=e; o=tube('bd',[(-1.2,0,.03),(-.6,0,.12),(.2,0,.16),(.9,0,.2),(1.35,0,.5)],lambda t:.06+.2*math.sin(math.pi*min(1,t*.85+.1)),bd,12); o.parent=e
    for sy in(-1,1): o=tube('ey',[(1.35,sy*.06,.6),(1.5,sy*.16,.95)],.03,bd,6); o.parent=e; o=ball('eb',bd,.055,loc=(1.5,sy*.16,.97),seg=8); o.parent=e
    return place(e,loc,(0,0,yaw),s)
def lady(loc,yaw,s=.28):
    e=bpy.data.objects.new('lady',None); bpy.context.scene.collection.objects.link(e); [setattr(o,'parent',e) for o in (ball('l',mat('ladyr','#a01208','#e0301a',rough=.12,coat=1,bump=0),1,(1,1.15,.7),seg=20),ball('h',mat('ladyb','#080606','#1a1512',rough=.2,bump=0),.5,(1,.7,.7),(0,1.05,0),14),*[ball('d',mat('ladyb','#080606'),.2,(1,1,.4),(math.cos(a)*.6,math.sin(a)*.65,.5),8) for a in (.6,1.9,3.4,4.7,5.7)])]; return place(e,loc,(0,0,yaw),s)
def leaflitter(ms,n,area,seed,dens,z=0): 
    P=[leaf('ll',ms[i%len(ms)],L=1,W=.34+.05*(i%3),curl=[-.6,.8,.4,1.1][i%4],fold=.2,wave=.5,seed=i) for i in range(6)]; scatter(P,n,area,seed,dens,z,(.5,1.3),.35)
# ---------------------------------------------------------------- 1 seed bench
def bench(night=False,wreck=False):
    g=greens(); soil=mat('soil','#1e130b','#4a3320','stone',.95,3,.8); r=random.Random(2)
    W=[mat(f'plank{i}',a,b,'wood',.62,1.1+i*.13,.55,dark=.5,wet=.35 if i%2 else 0) for i,(a,b) in enumerate([('#4a3524','#a5845c'),('#54402c','#b39468'),('#3f2e20','#947550'),('#5a4430','#ad8a5e')])]
    clay=mat('clay','#8f4523','#c4713f','clay',.8,1.3,.4,dark=.8); clay2=mat('clay2','#a65a35','#d79068','clay',.85,1.1,.4,dark=.8); lw=mat('lw','#b99b6a','#e0c896','wood',.7,1.4,.3)
    y=-9
    i=0
    while y<20:
        w=r.uniform(2.6,3.4); x=-46+r.uniform(-8,0)
        while x<46: L=r.uniform(24,40); o=box('plank',W[r.randrange(4)],(L,w-.09,1),(x+L/2,y+w/2,-.5+r.uniform(-.035,.0)),(r.uniform(-.004,.004),0,0),bev=.07); [lathe('nail',[(.001,.05),(.12,.04),(.15,0)],mat('iron','#3a332d','#6b5a4a','metal',.55,3,.2,metal=1),12).__setattr__('location',(q,y+w*k,.0)) for q in (x+.6,x+L-.6) for k in (.25,.75)]; x+=L+.07
        y+=w; i+=1
    crumbs('soilin',soil,7000,(-34,34,-7,20),(.03,.17),0,side,3)
    crumbs('soilfine',soil,9000,(-20,20,-4,17),(.02,.05),0,lambda x,y:.03+.35*max(0,noise.noise(Vector((x*.18,y*.18,3))))+(side(x,y)>.3)*.4,5)
    # sides
    seedtray(-18.6,12.5,.12,g,soil,lw,1,(5,4)); seedtray(19.4,5.2,-.1,g,soil,lw,2,(4,5)); trowel((-17.2,4.6,.35),(0,.1,.35),mat('steel','#7c8184','#b9bcba','metal',.32,3,.3,metal=1,dark=.6),mat('ash','#8a5a2e','#c08a4d','wood',.45,2,.3))
    twine(mat('jute','#9c7a47','#d3b27a',rough=.95,scale=6),(16.6,12.6,1.4)); [packet((x,15.9+dy,1.35),(-.25,0,rz),a,b) for x,dy,rz,a,b in ((14.2,1.4,.2,'#d9c79a','#c5512f'),(-.6,2.2,-.12,'#cfd8b0','#6a8f2e'))] if not wreck else None
    for i,(x,yy,rr,h,L) in enumerate([(-24,18.5,2.6,4,3.4),(-16.2,18.3,1.9,3,2.8),(-10.2,18.6,1.4,2.2,2.),(-4.4,18.4,1.6,2.6,2.3),(3.2,18.5,1.4,2.3,2.),(9.2,18.3,1.7,2.7,2.5),(18.5,18.4,2,3.2,2.8),(26,18.5,2.7,4.2,3.6),(-27,9,2.5,3.9,3),(28,-1,2.4,3.6,3)]):
        if wreck and i in (2,3,4,5): continue
        p=pot([clay,clay2][i%2],rr,h,soil=soil); place(p,(x,yy,0)); b=bush('bush',[g['leaf'],g['lime'],g['dark'],g['blue']][i%4],None,24+i%3*8,L,[.42,.34,.5][i%3],1.05,2.4,['oval','heart','lance'][i%3],i,1.); b.location=(x,yy,h-.2)
    if wreck: debris(clay,34,4,(-11,13,16.6,19.5)); [bush('fallen',g['leaf'],None,14,2.6,.4,1.3,.6,'oval',50+i).__setattr__('location',(q,17.8+i%2,.5)) for i,q in enumerate((-7,-1,6,12))]; [box('broken',W[i%4],(r.uniform(4,9),1.4,.35),(r.uniform(-9,13),r.uniform(16.8,20),r.uniform(.5,2.6)),(r.uniform(-.5,.5),r.uniform(-.5,.5),r.random()*3),bev=.05) for i in range(9)]
    for q in ((-13.6,9.2,.5,(-.2,0,.4)),(14.2,8.8,.5,(-.15,0,-.5)),(-20,17,1,(-.1,0,.2))): label(lw,*q)
    pebble=mat('pebble','#7d776c','#b8b1a2','stone',.6,2,.2)
    for i in range(26): a=r.choice((-1,1)); ball('peb',pebble,r.uniform(.2,.6),(1,1.2,.6),(a*r.uniform(13.2,26),r.uniform(-4,19),.2),12,bump=.25,seed=i)
    under(g,['#4c7a2a','#6f9a3a','#2f5a26'],41); box('edge',W[0],(92,.5,1.6),(0,20.6,-.9),bev=.06)
    # blurred leaves up close at the lower corners
    for x,yy,z,rz in ((-19,-5.5,5,-.5),(19.5,-5.0,5.5,.6),(-24,-1,4,-.9)): b=bush('fg',g['leaf'],None,10,4.5,.4,1.2,1,'oval',int(x*3+90)); place(b,(x,yy,z),(.3,0,rz))
    drops('dew1',900,(-26,26,-6,20),0,(.03,.15),lambda x,y:.12+EDGE(x,y)*.6,4); [drops('dewp%d'%i,70,(x-1.6,x+1.6,y-1.3,y+1.3),0,(.04,.17),None,9+i) for i,(x,y) in enumerate([(-9.6,13.6),(10.4,3.4),(-12.6,1.2)])]; puddle((-14.2,-.6),1.1,3); puddle((13.4,14.4),.9,5)
    gr=mat('mossb','#33521a','#86a63c','leaf',.9,1,.1,trans=.3); moss(gr,2600,lambda x,y:EDGE(x,y)*(noise.noise(Vector((x*.4,y*.4,9)))>.05),(-28,28,-6,20),7)
    pm=[mat('mg%d'%i,a,b,'petal',.45,1,.15,trans=.35) for i,(a,b) in enumerate((('#d9480f','#ffb52e'),('#c22a4a','#ff8aa0'),('#e8d8a0','#fffbe8'),('#5a3aa8','#b59aff')))]; [flowers_on(x,y,h,pm[i%4],MATS.get('soil') and mat('fctr','#7a4a10','#e0a020',rough=.8,scale=8),g,n,i*7,1.5,.62,[13,9,8,6][i%4],2,1.2) for i,(x,y,h,n) in enumerate([(-24,18.5,4,5),(-16.2,18.3,3.1,4),(18.5,18.4,3.2,5),(26,18.5,4.2,5),(28,-1,3.6,4),(-27,9,3.9,5)])]; 
    if not wreck: [flowers_on(x,18.4,h,pm[i],mat('fctr','#7a4a10','#e0a020',rough=.8,scale=8),g,3,80+i,1.2,.5,[13,9,8,6][i],2,.8) for i,(x,h) in enumerate(((-10.2,2.3),(-4.4,2.7),(3.2,2.4),(9.2,2.8)))]
    pt=[leaf('fp',pm[i],L=.42,W=.4,curl=.6,fold=.1,shape='petal') for i in range(4)]; scatter(pt,90,(-24,24,-5,20),3,lambda x,y:.06+EDGE(x,y),.03,(.7,1.3),.3); leaflitter([mat('dlb1','#5a3a16','#a8743a','leaf',.7,1,.4),g['leaf']],46,(-26,26,-5,20),5,EDGE,.05)
    sd=[ball('seed',mat('seedm%d'%i,a,b,rough=.35,scale=6),.13,(.7,1.2,.55),seg=10) for i,(a,b) in enumerate((('#1c1410','#4a3a2a'),('#c9b070','#f0dca0'),('#6a3018','#a8562c')))]; scatter(sd,150,(-22,22,-4,19),8,lambda x,y:.03+EDGE(x,y),.06,(.6,1.3),.5)
    jt=mat('jute','#9c7a47','#d3b27a',rough=.95,scale=6); strand((16.4,11.4,.1),(12.9,16.4,.1),jt,.05,0,2); strand((15.2,13.2,.1),(21,16.8,.1),jt,.05,0,5); snail((-13.3,15.9,0),2.6,.8); lady((14.9,-.8,.18),.8); lady((-14.9,14.6,1.25),2.1); jar((21.6,14.2,0),1.5,3.3,mat('jarseed','#c9b070','#f0dca0',rough=.6,scale=14)); jar((-21.5,16.6,0),1.2,2.6,mat('jarsoil','#3a2616','#6b4a2c',rough=.9,scale=14))
    [place(pot([clay,clay2][i%2],1.5-.0*i,2.0),(22.8+.1*i,10.2+.05*i,i*.62),(0,0,i)) for i in range(4)]; place(pot(clay2,1.3,1.9),(-15.4,-3.2,1.2),(1.45,0,.7))
    if night: world('#0b1a33','#2a4468',.55,'#0a120f'); sun((48,18,-40),1.5,'#9fc0ff',2); area((-14,26,16),(0,8,0),5,2600,'#ffb465'); 
    else: world('#9cc4e6','#ffe9c4',.75,'#56663a'); sun((50,-26,-52),6.2,'#ffe2b0',1.1); area((20,30,30),(0,8,0),24,2600,'#fff0d8')
    return dict(focus=(0,7,0),fstop=.07,exp=0 if not night else .45)
def flower(name,mats,n=5,L=1,W=.42,cup=.5,layers=1,center=None,cr=.18,shape='petal',curl=.5,seed=0,wave=0):
    """faces +Z. mats[0]=petals"""
    b=Bag(); r=random.Random(seed)
    for k in range(layers):
        for i in range(n):
            a=(i+.5*k)/n*math.tau+r.uniform(-.06,.06); s=L*(1-k*.75/layers)*r.uniform(.93,1.07); v=leafv(1,W,curl,.12,shape,7,9,wave,seed=i)
            b.add(*v,Matrix.Rotation(a,4,'Z')@Matrix.Translation((0,cr*.4,.02*k))@Matrix.Rotation(cup+k*.9/layers,4,'X')@Matrix.Scale(s,4))
    o=b.make(name,[mats[0]])
    if center: c=ball('ctr',center,cr,(1,1,.6),(0,0,.05),12,bump=.2,bs=6); c.parent=o
    return o
def flowers_on(x,y,z,m,ctr,g,n,seed,h=2.2,L=.5,np_=12,layers=2,spread=1.):
    r=random.Random(seed)
    for i in range(n):
        dx,dy,dh=r.uniform(-1,1)*spread,r.uniform(-1,1)*spread*.7,h*r.uniform(.7,1.15); f=flower('fl',[m],np_,L*r.uniform(.8,1.15),.3,.35,layers,ctr,.16,seed=seed+i); place(f,(x+dx,y+dy,z+dh),(r.uniform(.3,1.),r.uniform(-.4,.4),0)); tube('fs',[(x+dx*.3,y+dy*.3,z),(x+dx*.7,y+dy*.6,z+dh*.6),(x+dx,y+dy+.05,z+dh)],.05,g['stem'],6)
def orchid(x,y,z,m,ctr,g,seed,h=5,n=6,L=.6,dirx=1):
    r=random.Random(seed); pts=[(x,y,z),(x+.2*dirx,y,z+h*.5),(x+.9*dirx,y-.2,z+h*.85),(x+2.5*dirx,y-.4,z+h),(x+4.4*dirx,y-.6,z+h*.8)]; P=[]
    for i in range(30): # catmull
        t=i/29*4; k=min(3,int(t)); u=t-k; a=[Vector(pts[max(0,min(4,k+q))]) for q in(-1,0,1,2)]; P.append(.5*((2*a[1])+(a[2]-a[0])*u+(2*a[0]-5*a[1]+4*a[2]-a[3])*u*u+(3*a[1]-a[0]-3*a[2]+a[3])*u**3))
    tube('ostem',P,.07,g['stem'],7)
    for i in range(n):
        p=P[14+int(i*15/n)]; f=flower('orc',[m],5,L*r.uniform(.85,1.1),.55,.1,1,ctr,.17,'petal',.25,seed+i,.15); place(f,(p.x,p.y-.25,p.z-.35),(math.pi/2-.35+r.uniform(-.2,.2),r.uniform(-.3,.3),r.uniform(-.5,.5)))
    for i in range(6): a=i*1.05+r.random(); l=leaf('ol',g['dark'],L=2.4,W=.24,curl=.9,fold=.3,shape='strap'); place(l,(x,y,z),(.75,0,a))
def slabs(mats,seed,area,n,gap=.07,h=.5,base=None):
    from scipy.spatial import Voronoi
    r=np.random.RandomState(seed); P=r.uniform([area[0],area[2]],[area[1],area[3]],(n,2))
    for _ in range(4):
        V=Voronoi(np.vstack([P,P*[-1,1]+[2*area[0],0],P*[-1,1]+[2*area[1],0],P*[1,-1]+[0,2*area[2]],P*[1,-1]+[0,2*area[3]]])); C=[V.vertices[V.regions[V.point_region[i]]] for i in range(n)]; P=np.array([c.mean(0) for c in C])
    for i,c in enumerate(C):
        m=c.mean(0); k=len(c); dz=r.uniform(-.05,.05); rings=[]; 
        for sc,z in ((1-gap*1.1,-h),(1-gap,-.1),(1-gap*1.5,-.015),(1-gap*2.4,0)): rings+= [(m[0]+(q[0]-m[0])*sc,m[1]+(q[1]-m[1])*sc,z+dz) for q in c]
        f=[(a*k+q,a*k+(q+1)%k,(a+1)*k+(q+1)%k,(a+1)*k+q) for a in range(3) for q in range(k)]+[tuple(range(3*k,4*k))]; o=obj('slab',rings,f,mats[r.randint(len(mats))],[(0,0)]*len(rings),smooth=False)
        if o.data.polygons[-1].normal.z<0: o.data.flip_normals()
def moss(m,n,dens,area,seed,L=(.1,.32),z=0):
    r=random.Random(seed); b=Bag(); lv=leafv(1,.16,.5,.1,'lance',3,4); c=0
    while c<n:
        x=r.uniform(*area[:2]);y=r.uniform(*area[2:]); 
        if r.random()>dens(x,y): continue
        for q in range(4): b.add(*lv,T((x,y,z),(r.uniform(.5,1.4),0,r.random()*6.3),r.uniform(*L)))
        c+=1
    return b.make('moss',[m])
def boulder(m,loc,r,seed,s=(1.2,1,.7)): return ball('rock',m,r,s,loc,36,bump=.45,bs=1.4,seed=seed)
# ---------------------------------------------------------------- 2 fern house
def fern(night=False,wreck=False):
    g=greens(); r=random.Random(4); S=[mat(f'slate{i}',a,b,'stone',.55,.9+i*.2,.6,dark=.5,wet=.3) for i,(a,b) in enumerate([('#2c3836','#5d6c66'),('#33403a','#6b7a6c'),('#283433','#50605c')])]
    mos=mat('moss','#2f4d17','#7f9a34','leaf',.9,1,.1,trans=.3); soil=mat('soil','#120d08','#33261a','stone',.95,3,.8); fr=mat('fr','#1f5a22','#5c9c37','leaf',.42,1,.2,trans=.4); fr2=mat('fr2','#16452a','#3f7f45','leaf',.42,1,.2,trans=.35); st=mat('fst','#3a2a16','#6b5230',rough=.8); rock=mat('rock','#3a413b','#767d70','stone',.8,.7,.8,dark=.8)
    slabs(S,3,(-32,32,-9,20.6),96,gap=.045); obj('under',[(-40,-12,-.35),(40,-12,-.35),(40,20.6,-.35),(-40,20.6,-.35)],[(0,1,2,3)],soil,[(0,0)]*4)
    edge=lambda x,y:max(0,min(1,(max(abs(x)-12.4,y-15.8,-2-y))*.4))+.09*max(0,noise.noise(Vector((x*.2,y*.2,0)))+.05)
    moss(mos,9000,edge,(-28,28,-7,20),1); crumbs('c',soil,2500,(-28,28,-6,20),(.04,.16),0,edge,2)
    for i,(x,y,q) in enumerate([(-19,13,3.4),(-24,6,4),(20,11.5,3.6),(25,4,4.2),(-20.5,-1,2.6),(20,-3.4,2.4),(-13,18.6,2.0),(14,18.8,2.3)]): 
        if wreck and i>5: continue
        boulder(rock,(x,y,.2),q,i)
    for i in range(30):
        a=[(-19,14),(20,13),(-23,6.5),(24,5),(-20,0),(21,-1.5)][i%6]; f=frond(r.uniform(4,6.5),22,r.uniform(1.1,1.6),[fr,fr2][i%2],st,seed=i,droop=r.uniform(.8,1.2)); place(f,(a[0]+r.uniform(-1,1),a[1]+r.uniform(-1,1),1.),(0,0,r.random()*6.3))
    if not wreck:
        for k,(x,h) in enumerate([(-8.5,2.),(-2,1.6),(4.6,2.1),(10.6,1.7)]):
            lathe('trunk',[(1.0,0),(.8,.5),(.75,h),(.5,h+.3)],mat('trunk','#2a1a10','#5e432b','stone',.95,2,1.,dark=.6),24,.12).location=(x,18.9,0)
            for i in range(11): place(frond(r.uniform(3.6,5),20,1.2,[fr,fr2][i%2],st,seed=60+i+k*12,droop=1.25),(x,18.9,h+.1),(r.uniform(-.15,.15),0,i/11*6.28+k))
    else:
        for k,x in enumerate((-9,-1.5,5,11)): tr=lathe('trunk',[(1.0,0),(.8,.5),(.75,4),(.5,4.3)],mat('trunk','#2a1a10','#5e432b','stone',.95,2,1.,dark=.6),24,.12); place(tr,(x,18.4,.8),(0,1.35,r.uniform(-.6,.6))); [place(frond(3.6,18,1.1,mat('frd','#6b5a22','#a08a3e','leaf',.7,1,.2),st,seed=90+i+k*5),(x+r.uniform(-2,3),18.4+r.uniform(-1,1),.8),(r.uniform(-.6,.2),0,r.random()*6.3)) for i in range(5)]
        for i in range(12): boulder(rock,(r.uniform(-13,13),r.uniform(16.8,20),.1),r.uniform(.3,.9),20+i)
    for i in range(24): place(frond(r.uniform(9,14),24,r.uniform(2.4,3.6),[fr,fr2][i%2],st,seed=200+i),(r.uniform(-42,42),r.uniform(24,40),-8+r.uniform(0,4)),(0,0,r.random()*6.3))
    under(g,[],5); T3=[tuft(mos,i,34,.55,.045) for i in range(4)]; gap=lambda x,y:.12+EDGE(x,y)*.9
    scatter(T3,900,(-27,27,-6,20),4,EDGE,-.02,(.5,1.4),.2); scatter([clover(mat('clv','#2c6b2a','#79b84a','leaf',.5,1,.2,trans=.3),i) for i in range(3)],150,(-26,26,-6,20),6,EDGE,.0,(.7,1.4),.1)
    from scipy.spatial import Voronoi as _V; r5=random.Random(8); [inst(T3[i%4],(o.data.vertices[v].co.x,o.data.vertices[v].co.y,-.12),(0,0,r5.random()*6),r5.uniform(.35,.75)) for i,o in enumerate([o for o in bpy.context.scene.objects if o.name.startswith('slab')]) for v in range(0,len(o.data.vertices)//4) if r5.random()<.85]
    drops('dewf',2400,(-25,25,-5,20),.02,(.03,.2),lambda x,y:.22+EDGE(x,y)*.5,4); [puddle(p,q,i) for i,(p,q) in enumerate((((-13.4,4.4),1.5),((13.2,8.6),1.2),((-6.2,16.2),1.0),((12.9,-.4),1.3)))]
    tcap=[mat('tf%d'%i,a,b,rough=.3,scale=2,coat=.4) for i,(a,b) in enumerate((('#c2501a','#f0a04a'),('#d8cba8','#fff4dc')))]; stk=mat('stalk','#b9a783','#efe4c8',rough=.6)
    for i in range(46): a=r.choice((-1,1)); x=a*r.uniform(12.6,19); y=r.uniform(-3,17); q=r.uniform(.25,.7); tube('sk',[(x,y,0),(x+.05,y,q*.7),(x,y+.05,q*1.2)],.07*q*1.4,stk,8); cp=lathe('cp',[(.01,.5),(.3,.42),(.55,.15),(.6,.0),(.5,.0),(.1,.08)],tcap[i%2],20,.03,cap=False); place(cp,(x,y,q*1.1),(r.uniform(-.2,.2),r.uniform(-.2,.2),0),q)
    leaflitter([mat('dlf1','#5a4a1a','#a0883a','leaf',.7,1,.4),mat('dlf2','#4a2a14','#8a5a30','leaf',.7,1,.4)],60,(-26,26,-5,20),5,lambda x,y:.03+EDGE(x,y),.06); snail((13.6,3.6,.05),.6,.9); snail((-20.6,13.2,3.2),2.4,.7); lady((-12.9,12.2,.2),1.)
    lich=[ball('li',mat('lichen','#9aa88a','#d0d8b0','stone',.95,6,.6),.4,(1,1,.08),seg=12,bump=.5,bs=4,seed=i) for i in range(3)]; scatter(lich,70,(-20,20,-3,18),12,lambda x,y:.12+EDGE(x,y),.01,(.4,1.3),.02)
    for x,y,rz in ((-20,-7,-.5),(20,-7,.5)): place(frond(8,24,2.2,fr,st,seed=int(x+99)),(x,y,3.4),(0,0,rz-1.57*np.sign(-x)*.4))
    if night: world('#081a26','#1d4a52',.6,'#06100f'); sun((46,22,-30),1.7,'#8fd8ff',1.5); area((16,22,12),(2,8,0),4,1500,'#9dffcf')
    else: world('#a9d3d0','#dff0dc',.55,'#33472c'); sun((44,-30,-48),8,'#fff0c4',.6)
    # slats above throw the bars of light
    d=Euler([math.radians(a) for a in ((46,22,-30) if night else (44,-30,-48))]).to_matrix()@Vector((0,0,1)); sl=mat('slat','#222222','#222222',rough=1)
    for i in range(16): b=box('slat',sl,(3.1,110,.1),bev=0); place(b,Vector((-52+i*7.2,8,0))+d*60,(0,0,.55)); b.visible_camera=False; b.visible_glossy=False
    return dict(focus=(0,7,0),fstop=.07,exp=.25 if not night else .6)
# ---------------------------------------------------------------- 3 orchid room
def orchidroom(night=False,wreck=False):
    g=greens(); r=random.Random(7); grout=mat('grout','#1a1614','#3b332c','stone',.9,3,.4); Tm=[mat(f'tile{i}',a,b,'stone',.17,.8,.05,coat=.6,dark=.25) for i,(a,b) in enumerate([('#0f3a40','#1f5f63'),('#123f42','#2a6c6a'),('#0c3038','#1a5258'),('#184a47','#347a70')])]; cream=mat('tilec','#a99a78','#d9ccaa','stone',.2,.8,.05,coat=.5,dark=.25)
    obj('gr',[(-40,-12,-.09),(40,-12,-.09),(40,20.6,-.09),(-40,20.6,-.09)],[(0,1,2,3)],grout,[(0,0)]*4)
    for i in range(-15,16):
        for j in range(-5,10):
            c=(i%6==0 and j%4==0); o=box('tile',cream if c else Tm[r.randrange(4)],(1.94,1.94,.3),(i*2,j*2+1,-.15+r.uniform(-.02,.02)),(r.uniform(-.008,.008),r.uniform(-.008,.008),0),bev=.07)
    pet=[mat('ow','#fff6ea','#f6e4ee','petal',.45,1,.1,trans=.35),mat('om','#6d0f55','#d14ea5','petal',.45,1,.1,trans=.35),mat('oy','#c06a12','#f5c04a','petal',.45,1,.1,trans=.35),mat('ov','#3c1c6d','#9b6bd8','petal',.45,1,.1,trans=.35)]; ctr=mat('octr','#7a1030','#e0a020',rough=.5)
    glaze=[mat('gl1','#1d3b57','#33648c','clay',.18,1,.1,coat=.8),mat('gl2','#c9bda0','#efe6cf','clay',.2,1,.1,coat=.8),mat('gl3','#5a1f2e','#8c3a48','clay',.18,1,.1,coat=.8)]; bark=mat('barkc','#2b1a10','#6e4a2c','stone',.9,2.5,.8)
    k=0
    for sx in (-1,1):
        for (x,y,q) in ((14.6,15,1.5),(14.2,10.6,1.35),(14.4,6.4,1.45),(14.2,2.2,1.3),(18.6,12.5,1.8),(18.8,7.5,1.7),(18.4,2.6,1.8),(22.6,9.6,2)):
            p=pot(glaze[k%3],q,q*1.35,soil=bark); p.location=(sx*x,y,0); orchid(sx*x,y,q*1.1,pet[(k*7+k//3)%4],ctr,g,k,3.2+k%3*.8,5+k%2,.62,sx if x>16 else sx*.55); k+=1
    if not wreck:
        for i,x in enumerate((-10.5,-6.4,-2.2,2.4,6.4,10.6)): p=pot(glaze[(i+1)%3],1.2,1.7,soil=bark); p.location=(x,18.7,0); orchid(x,18.7,1.4,pet[i%4],ctr,g,40+i,2.7+i%2*.5,4,.56,1 if i%2 else -1)
    else:
        debris(glaze[0],14,2,(-12,12,16.6,19.8)); debris(glaze[1],14,3,(-12,12,16.6,19.8)); crumbs('spill',bark,1200,(-13,13,16.4,20),(.08,.34),0,None,3)
        for i in range(16): f=flower('orc',[pet[i%4]],5,.8,.55,.1,1,ctr,.17,'petal',.25,i,.15); place(f,(r.uniform(-12,12),r.uniform(16.6,20),.3),(r.uniform(-.5,.5),r.uniform(-.5,.5),0))
    brass=mat('brass','#7a4f16','#d3a044','metal',.28,2,.2,metal=1); gl=emis('bulb','#ffc070',38 if not night else 0.6)
    for x,y in ((-13.4,18.2),(13.4,18.2)): lathe('post',[(.55,0),(.6,.15),(.2,.3),(.14,2.6),(.35,2.75),(.4,2.9)],brass,20).location=(x,y,0); ball('b',gl,.62,loc=(x,y,3.5),seg=20); tube('cage',[(x+math.cos(a)*.75,y+math.sin(a)*.75,3.5) for a in np.linspace(0,6.28,24)],.05,brass,6)
    [ball('bb',emis('bok'+c,c,14 if not night else 2),r.uniform(.4,.8),loc=(r.uniform(-34,34),r.uniform(34,60),r.uniform(-8,-3)),seg=10) for c in ('#ffb85c','#ff9a4a','#ffd9a0') for _ in range(9)]
    ing=mat('inlay','#7a4f16','#d3a044','metal',.25,2,.15,metal=1)
    for i in range(-3,4):
        for j in range(-1,5): # brass stars set into the cream tiles
            x,y=i*6,j*4*2+1
            if j*4 in range(-5,10): y=(j*4)*2+1; st=obj('star',[(math.cos(a*math.pi/8)*(.72 if a%2==0 else .27),math.sin(a*math.pi/8)*(.72 if a%2==0 else .27),0) for a in range(16)],[tuple(range(16))],ing,[(0,0)]*16,smooth=False); place(st,(x,y,.024))
    [box('brd',ing,(.08,42,.03),(x,5,.012),bev=0) for x in (-12,12)]; drops('dewo',1500,(-24,24,-5,20),.0,(.025,.15),lambda x,y:.16+EDGE(x*1.3,y)*.6,4); OE=lambda x,y:max(0,min(1,(max(abs(x)-9.6,y-15.7,-1.8-y))*.35))
    ptl=[leaf('pp',pet[i],L=.62,W=.42,curl=.7,fold=.1,shape='petal',wave=.3) for i in range(4)]; scatter(ptl,130,(-22,22,-5,20),3,lambda x,y:.05+OE(x,y),.03,(.6,1.2),.25); bk=[box('bk',bark,(.5,.3,.16),bev=.04) for _ in range(2)]; scatter(bk,170,(-23,23,-5,20),4,OE,.08,(.4,1.2),.4)
    mm=mat('mosso','#33521a','#86a63c','leaf',.9,1,.1,trans=.3); scatter([tuft(mm,i,30,.5,.05) for i in range(3)],240,(-24,24,-5,20),5,lambda x,y:OE(x,y)*(abs(x)>11.5),.0,(.6,1.2),.2)
    for i,(x,y,c) in enumerate(((-11.6,17.2,'#7fa86a'),(-10.7,16.9,'#e0a05a'),(11.9,16.7,'#7ac0e0'),(-12.4,-.6,'#b87a8a'),(12.2,4.1,'#86a870'))): b=lathe('bot',[(.02,0),(.42,.02),(.46,.1),(.46,1.),(.16,1.3),(.16,1.6),(.21,1.62),(.21,1.72),(.01,1.72)],glass('bot%d'%i,c,.02),28); place(b,(x,y,0),(0,0,0),1.05); lathe('lq',[(.02,.05),(.41,.07),(.41,.6),(.02,.61)],mat('lq%d'%i,c,None,rough=.1,bump=0,emit=c,es=.05),20).location=(x,y,0)
    lady((-9.9,8.8,.18),.4); snail((10.8,13.9,0),2.7,.65); cd=mat('candle','#f0dcb0','#fff4d8',rough=.4,sss=.4,scale=2)
    for x,y in ((-11.4,12.6),(11.6,10.9),(-11.2,3.6),(11.4,1.3)): lathe('cn',[(.32,0),(.33,.9),(.26,1.),(.1,.94),(.01,.93)],cd,20,.04).location=(x,y,0); ball('fl',emis('flame','#ffb04a',60 if not night else 8),.13,(.7,.7,1.7),(x,y,1.22),12); point((x,y,1.5),(60 if not night else 16),'#ff9a3c',.15)
    under(g,[],9,m=mat('floor3','#1c2430','#38414f','stone',.4,.4,.2))
    for i in range(14): orchid(r.uniform(-36,36),r.uniform(25,38),-7,pet[i%4],ctr,g,300+i,6,6,1.2,r.choice((-1,1)))
    if night: world('#0a1430','#25336b',.8,'#0a0c18'); sun((46,20,-36),2.1,'#a9b8ff',1.2)
    else: world('#1b2140','#5a4560',.5,'#1a1418'); area((-13,17,9),(-2,7,0),2.5,3400,'#ffae5c'); area((14,17,9),(2,7,0),2.5,3000,'#ffb765'); area((0,-6,20),(0,8,0),8,1300,'#ff9f70'); area((0,40,24),(0,8,0),20,2600,'#7f86d8').visible_glossy=False
    return dict(focus=(0,7,0),fstop=.07,exp=.35 if not night else .45)
# ---------------------------------------------------------------- 4 compost cellar
def cellar(night=False,wreck=False):
    g=greens(); r=random.Random(11); soil=mat('soil4','#2a1d13','#5f4833','stone',.95,1.3,.8,wet=.3); soil2=mat('soil4b','#33241a','#6d533a','stone',.95,3,.6); brick=[mat(f'brick{i}',a,b,'clay',.85,1.6,.5,dark=.4) for i,(a,b) in enumerate([('#4b2418','#8a4630'),('#3a1d15','#6f3a29'),('#5a3020','#9a5a3e')])]; mort=mat('mort','#3a352e','#6a6256','stone',.95,3,.6)
    nu,nv=150,90; v=[];uv=[]
    for j in range(nv):
        for i in range(nu):
            x=-34+68*i/(nu-1); y=-9+29.6*j/(nv-1); d=max(0,abs(x)-13,y-16.6); z=.35*noise.noise(Vector((x*.5,y*.5,0)))*min(1,.25+d*.4)+.12*noise.noise(Vector((x*1.6,y*1.6,3)))+min(3.4,max(0,abs(x)-13.5)*.42)*(.6+.5*noise.noise(Vector((x*.2,y*.3,8)))); v.append((x,y,z-.06)); uv.append((i/nu,j/nv))
    obj('ground',v,grid(nu,nv),soil,uv); hz=lambda x,y:min(3.4,max(0,abs(x)-13.5)*.42)*.6
    crumbs('cl',soil2,9000,(-26,26,-6,20),(.04,.24),.02,lambda x,y:.05+max(0,abs(x)-12)*.3,2)
    straw=mat('straw','#8a6a2c','#d9b765',rough=.6); b=Bag(); lv=leafv(1,.025,.15,0,'strap',2,4)
    for i in range(900):
        x=r.gauss(0,1)*4+r.choice((-1,1))*17 if r.random()<.75 else r.uniform(-14,14); y=r.uniform(-5,20); b.add(*lv,T((x,y,.1+hz(x,y)+r.random()*.2),(r.uniform(-.25,.25),r.random()*6,r.random()*6.3),r.uniform(.7,2)))
    b.make('straw',[straw])
    dl=[mat('dl1','#4a2a12','#94582a','leaf',.8,1,.4,trans=.1),mat('dl2','#5a4a1a','#a98c34','leaf',.8,1,.4,trans=.1)]
    for i in range(90): x=r.choice((-1,1))*r.uniform(12.5,25); y=r.uniform(-5,20); l=leaf('dl',dl[i%2],L=r.uniform(.9,1.9),W=.36,curl=r.uniform(-.8,1.2),fold=.2,wave=.6); place(l,(x,y,.2+hz(x,y)),(r.uniform(-.3,.3),r.uniform(-.4,.4),r.random()*6.3))
    cap=[mat('tc1','#6b3a22','#b5774a',rough=.4,scale=2,coat=.3),mat('tc2','#c9b48a','#efe2c0',rough=.5,scale=2),mat('tc3','#1c5a66','#53b0b0',rough=.35,scale=2,coat=.3,emit='#2fb0b0',es=.35)]; stalk=mat('stalk','#b9a783','#efe4c8',rough=.6)
    def toad(x,y,z,s,m): tube('stk',[(x,y,z-.2),(x+.05*s,y,z+.6*s),(x,y+.05*s,z+1.1*s)],lambda t:.16*s*(1.25-t*.5),stalk,10); cp=lathe('cap',[(.01,.62),(.35,.55),(.7,.3),(.85,.02),(.8,-.05),(.5,.05),(.14,.1)],m,26,.03,cap=False); place(cp,(x,y,z+1.0*s),(0,0,0),s)
    for i in range(34): x=r.choice((-1,1))*r.uniform(13.4,22); y=r.uniform(-3,19); toad(x,y,hz(x,y)+.1,r.uniform(.5,1.6),cap[i%3])
    iron=mat('iron4','#2a2320','#6a5040','metal',.5,1.5,.5,metal=.85,dark=.5); cop=mat('cop4','#5a2f1a','#b8703f','metal',.38,1.5,.3,metal=1)
    # brick wall at the back
    for j in range(9):
        for i in range(-12,13):
            if wreck and abs(i*2.6+(j%2)*1.3)<9.5+r.uniform(-1.5,1.5) and j>0: continue
            box('brick',brick[r.randrange(3)],(2.46,1.2,.92),(i*2.6+(j%2)*1.3,20.4+r.uniform(-.06,.06),.4+j*1.05),(0,0,r.uniform(-.01,.01)),bev=.08)
    if not wreck:
        box('mortar',mort,(70,.7,10),(0,20.6,4.6),bev=0)
        for z,q in ((2.2,.42),(3.4,.3)): tube('pipe',[(-30,19.2,z),(-4,19.2,z),(-3,19.2,z),(30,19.2,z)],q,cop if q<.4 else iron,16); [lathe('fl',[(q,0),(q*1.5,.02),(q*1.5,.3),(q,.32)],iron,18).__setattr__('location',(0,0,0)) for _ in ()]
        for x in (-11,-4.5,2.2,9): tr=lathe('flange',[(.44,-.2),(.68,-.18),(.68,.18),(.44,.2)],iron,20); place(tr,(x,19.2,2.2),(0,math.pi/2,0))
        ga=lathe('gauge',[(.01,0),(.9,0),(1,.1),(1,.35),(.85,.42),(.01,.4)],mat('brass','#7a4f16','#d3a044','metal',.28,2,.2,metal=1),32); place(ga,(6,18.7,3.1),(math.pi/2-.3,0,0))
    else:
        for i in range(60): box('rub',brick[i%3],(2.4*r.uniform(.4,1),1.2,.9),(r.uniform(-12,12),r.uniform(17,21),r.uniform(.3,1.2)),(r.random()*3,r.random()*3,r.random()*3),bev=.1)
        root=mat('root4','#2a1c12','#6a4c30','stone',.9,2,.8)
        for i in range(14): x=r.uniform(-10,10); tube('rt',[(x,24,6),(x+r.uniform(-1,1),21,3.5),(x+r.uniform(-2,2),18.8,1.2),(x+r.uniform(-3,3),17.2,.1)],lambda t:.5*(1.1-t),root,10)
        obj('hole',[(-30,30,-4),(30,30,-4),(30,30,16),(-30,30,16)],[(0,1,2,3)],mat('hole','#0a0604','#0a0604',rough=1),[(0,0)]*4)
    root5=mat('root5','#3a2818','#8a6844','stone',.85,2.4,.8); [tube('rr',[(sx*(24-i*1.1),y0,2.2),(sx*(19-i*.6),y0+1.2,1.3),(sx*(15.4-i*.3),y0+.3,.35),(sx*(13.4-r.random()),y0+r.uniform(-1.4,1.4),.02)],lambda t:.42*(1.12-t),root5,10) for sx in(-1,1) for i,y0 in enumerate((-2,2.5,6.4,10.4,14.2))]
    [puddle(p,q,i) for i,(p,q) in enumerate((((-6.6,11.8),1.3),((7.8,5.2),1.6),((-11.4,2.2),1.5),((2.6,15.2),1.1),((12.8,13.2),1.4),((-1.8,-1.4),1.2)))]; CE=lambda x,y:max(0,min(1,(max(abs(x)-12.2,y-15.8,-1.8-y))*.35))
    leaflitter(dl,150,(-25,25,-5,20),5,lambda x,y:.05+CE(x,y),lambda x,y:.08+hz(x,y)); egg=mat('eggs','#e8d8c0','#fff6ea',rough=.5,scale=3)
    for i in range(16): x=r.choice((-1,1))*r.uniform(12.6,20); y=r.uniform(-3,18); e=ball('eg',egg,.55,(1,1,1.2),seg=18); me=e.data; me.vertices.foreach_set('co',[c for v in me.vertices for c in (v.co if v.co.z<.15+.12*math.sin(math.atan2(v.co.y,v.co.x)*5) else Vector((v.co.x,v.co.y,min(v.co.z,.15+.12*math.sin(math.atan2(v.co.y,v.co.x)*5)))))]); place(e,(x,y,.3+hz(x,y)),(r.uniform(-1,1),r.uniform(-1,1),r.random()*6),r.uniform(.6,1.1))
    wm=mat('wormm','#a8584a','#e09a88',rough=.25,scale=6,sss=.2,coat=.6); [tube('wr',[(x+math.sin(q*.6+i)*.5+q*.09,y+math.cos(q*.5+i)*.35,.1+hz(x,y)) for q in range(18)],lambda t:.1*(.55+math.sin(math.pi*t)*.5),wm,9) for i,(x,y) in enumerate(((-13.4,7.6),(13,2.2),(-12.8,15.2),(14.6,16)))]
    stn=[boulder(mat('cstone','#4a443c','#8a8072','stone',.7,2,.6),(0,0,0),.3,i) for i in range(4)]; scatter(stn,130,(-24,24,-5,19),6,lambda x,y:.05+CE(x,y),lambda x,y:hz(x,y)+.04,(.5,1.8),.6); mg=mat('moss4','#2a4a1a','#6a8f34','leaf',.9,1,.1,trans=.3); scatter([tuft(mg,i,30,.5,.05) for i in range(3)],260,(-24,24,-5,20),7,CE,lambda x,y:hz(x,y)-.02,(.6,1.3),.2); snail((-12.7,12.6,.1),.4,.8)
    crt=mat('crate','#5a4024','#a07a48','wood',.8,1.3,.6,dark=.4); [box('cr',crt,(4.4,.35,.8),(18.5,15.6+q*2.4,1.5+k*.95),(0,0,.12),bev=.05) for q in(0,1) for k in range(3)]; web=mat('web','#d8d8d0',None,rough=.4,bump=0)
    if night: world('#04120f','#0c332c',.5,'#030605'); area((12,17,9),(0,7,0),2,2600,'#7dffc0').visible_glossy=False; area((-20,-4,14),(0,6,0),6,1300,'#4060ff')
    else: world('#120c0a','#2a1c14',.5,'#070403'); area((-12,17.4,9.5),(-1,6.5,0),2.2,5600,'#ffb878'); area((8,-10,22),(0,7,0),14,4200,'#ffcfa8'); area((22,10,10),(8,8,0),6,1500,'#5fd0c0')
    return dict(focus=(0,7,0),fstop=.07,exp=.5 if not night else 1.05)
# ---------------------------------------------------------------- 5 palm dome
def palm(x,y,z,h,g,seed,L=6,m=None,bend=0,n=11):
    r=random.Random(seed); bark=mat('pbark','#3a2c20','#8a7456','stone',.9,1.4,.9,dark=.4); tk=lathe('ptr',[(.95+.09*(j%2)-j*.018,j*h/22) for j in range(23)],bark,20,cap=False); place(tk,(x,y,z)); b=Bag(); lv=leafv(1,.026,.6,.3,'lance',3,6)
    for i in range(n):
        a=i/n*6.283+r.random()*.3; el=r.uniform(.15,.9); p=Vector((0,0,0)); an=el; pts=[]
        for q in range(16): pts.append(p.copy()); p=p+Vector((0,math.cos(an),math.sin(an)))*(L/15); an-=.11
        M0=Matrix.Rotation(a,4,'Z')
        for q in range(1,15):
            for k in range(3):
                pp=pts[q].lerp(pts[q+1],k/3); t=(q+k/3)/15; w=L*.34*math.sin(math.pi*min(1,t*.8+.18))**.6; d=pts[q+1]-pts[q]; pit=math.atan2(d.z,d.y)
                for sd in (-1,1): b.add(*lv,M0@Matrix.Translation(pp)@Matrix.Rotation(pit,4,'X')@Matrix.Rotation(-sd*1.0,4,'Z')@Matrix.Rotation(-.35,4,'X')@Matrix.Scale(w,4))
    o=b.make('pfr',[m or g['dark']]); o.location=(x,y,z+h); return o
def dome(night=False,wreck=False):
    g=greens(); r=random.Random(13); cols=[('#1b3444','#2f5566'),('#203c4c','#386273'),('#4d5a58','#6f7d76'),('#55625e','#7a877e'),('#5a3a2c','#8a5f45')]; M=[mat(f'mos{i}',a,b,'stone',.28,1.2,.12,coat=.35,dark=.2) for i,(a,b) in enumerate(cols)]; grout=mat('grout5','#2a2620','#4d4638','stone',.95,3,.4)
    obj('gr',[(-44,-12,-.07),(44,-12,-.07),(44,20.6,-.07),(-44,20.6,-.07)],[(0,1,2,3)],grout,[(0,0)]*4); b=Bag(); cy=7.5
    ring=.5
    while ring<34:
        n=max(6,int(ring*math.tau/1.05)); 
        for i in range(n):
            a0,a1=(i+.05)/n*math.tau,(i+.95)/n*math.tau; r0,r1=ring+.045,ring+.93
            am=(a0+a1)/2; rm=ring+.5; x,y=math.cos(am)*rm,cy+math.sin(am)*rm
            if y>20.4 or y<-9 or abs(x)>32: continue
            star=abs(((am*8/math.tau+.5)%1)-.5)*2; petal=rm<12.2 and star<(1-rm/12.2)*.9+.05; k=4 if 12<rm<13.2 else (r.choice((2,3)) if petal else r.choice((0,1))) if rm<13 else r.choice((0,1,2,3) if int(rm)%3 else (2,3)); z=r.uniform(-.03,.02)
            q=[(math.cos(t)*rr,cy+math.sin(t)*rr) for t,rr in ((a0,r0),(a1,r0),(a1,r1),(a0,r1))]; c=np.mean(q,0); v=[(*p,-.1) for p in q]+[(*p,z-.03) for p in q]+[(*(c+(np.array(p)-c)*.9),z) for p in q]; b.add(v,[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,9,8),(5,6,10,9),(6,7,11,10),(7,4,8,11),(8,9,10,11)],[(0,0)]*12,None,k)
        ring+=1
    o=b.make('mosaic',M); o.data.polygons.foreach_set('use_smooth',[False]*len(o.data.polygons)); sand=mat('sand','#7a6a4c','#b8a67e','stone',.95,4,.4); crumbs('sand',sand,6000,(-26,26,-5,20),(.03,.12),0,lambda x,y:.02+max(0,abs(x)-12,y-15.6)*.2,2)
    pl=mat('palml','#17442e','#4a8a52','leaf',.4,1,.2,trans=.3); terr=mat('terr5','#6f4a35','#a97a58','clay',.8,1,.4,dark=.8); soil=mat('soil','#120d08','#33261a','stone',.95,3,.8)
    for i,(x,y,h) in enumerate([(-18.5,15,3.2),(-21,5,3.8),(19,14,3.4),(21.5,4.5,3.6)]): p=pot(terr,2.2,2.6,soil=soil); p.location=(x,y,0); palm(x,y,1.8,h,g,i,6.6,pl)
    if not wreck:
        for i,x in enumerate((-9.5,-3.2,3.4,9.8)): p=pot(terr,1.35,1.8,soil=soil); p.location=(x,18.7,0); palm(x,18.7,1.3,.9,g,20+i,3.8,pl,n=10)
    else: 
        debris(terr,26,2,(-12,12,16.6,20)); [palm(x,18.6,.4,.2,g,30+i,3.6,mat('pdead','#5c5526','#9a8d4a','leaf',.6,1,.2),n=5) for i,x in enumerate((-9,-2,5,11))]; sh=glass('shglass','#cfe8ee',arch=False)
        for i in range(40): k=r.uniform(.4,1.3); q=obj('sh',[(0,0,0),(k,0,0),(k*.4,k*1.2,0)],[(0,1,2)],sh,[(0,0)]*3,smooth=False); q.modifiers.new('s','SOLIDIFY').thickness=.06; place(q,(r.uniform(-13,13),r.uniform(16.4,20),.2),(r.uniform(-.7,.7),r.uniform(-.7,.7),r.random()*6))
    for i in range(12): palm(r.uniform(-40,40),r.uniform(28,50),-9,r.uniform(3,7),g,50+i,11,pl,n=10)
    under(g,[],15,m=mat('floor5','#2b3440','#4b5866','stone',.4,.4,.2))
    drops('dewd',1700,(-25,25,-5,20),.01,(.03,.18),lambda x,y:.16+EDGE(x,y)*.5,4); [puddle(p,q,i) for i,(p,q) in enumerate((((-8.4,13.2),1.4),((9.2,2.6),1.7),((12.6,11.6),1.3),((-12.4,1.),1.4)))]; bi=mat('brassd','#7a5a20','#d8ae58','metal',.25,2,.15,metal=1)
    for R_ in (12.02,13.05): tube('ri',[(math.cos(a)*R_,7.5+math.sin(a)*R_,.0) for a in np.linspace(0,math.tau,120)],.05,bi,6)
    lf=[leaf('plf',pl,L=1.7,W=.07,curl=.5,fold=.2,shape='lance'),leaf('plf',mat('pdry','#6a5a2a','#b09a54','leaf',.6,1,.2),L=1.5,W=.08,curl=.8,fold=.2,shape='lance')]; scatter(lf,130,(-25,25,-5,20),3,lambda x,y:.05+EDGE(x,y),.05,(.6,1.2),.1); shg=glass('shg','#d8f0f6',.0)
    for i in range(46): k=r.uniform(.25,.9); x,y=r.uniform(-22,22),r.uniform(-4,19); (EDGE(x,y)>r.random()*.8 or i%9==0) and keep(EDGE(x,y)>.3,place(obj('gs',[(0,0,0),(k,.1,0),(k*.5,k*1.1,0),(0,0,.05),(k,.1,.05),(k*.5,k*1.1,.05)],[(2,1,0),(3,4,5),(0,1,4,3),(1,2,5,4),(2,0,3,5)],shg,[(0,0)]*6,smooth=False),(x,y,.04),(0,r.uniform(-.1,.1),r.random()*6)))
    md=mat('mossd','#2a4a2a','#6a9a54','leaf',.9,1,.1,trans=.3); scatter([tuft(md,i,30,.55,.05) for i in range(3)],420,(-26,26,-5,20),7,EDGE,.0,(.6,1.3),.2); mf=mat('moonf','#c8d4f4','#ffffff','petal',.4,1,.1,trans=.4,emit='#cfe0ff',es=.12); [flowers_on(sx*x,y,0,mf,mat('fctr','#7a4a10','#e0a020',rough=.8,scale=8),g,5,i*9+(sx>0)*5,1.6,.6,8,2,1.5) for i,(x,y) in enumerate(((14.6,9.4),(14.2,.4),(15.2,17.2))) for sx in(-1,1)]; [place(frond(3.4,18,.95,mat('fd','#1f5a3a','#4f9a5a','leaf',.42,1,.2,trans=.3),None,seed=400+i),(r.choice((-1,1))*r.uniform(14,17),r.uniform(-2,17),0),(0,0,r.random()*6.3)) for i in range(20)]
    cv=mat('creep','#3a5a2a','#7a9a4a',rough=.5,scale=3); [strand((sx*22,y,.4),(sx*12.8,y+q,.1),cv,.13,-.8,i) for i,(y,q) in enumerate(((2,2),(8.4,-1.4),(13.4,1.6))) for sx in(-1,1)]; snail((-13.6,6.2,0),.3,.8)
    iron=mat('iron5','#d8dcd4','#9aa8a4','stone',.6,1,.3,dark=1)
    [tube('rib',[(x,44,-10),(x*1.02,43,2),(x*.9,38,14)],.5,iron,8) for x in range(-48,49,8)]
    d=(44,-26,-40); cu=pl
    for i,(x,y) in enumerate(((-12,12),(10,3),(2,17))): # unseen palms overhead throw leaf shadows
        dv=Euler([math.radians(a) for a in d]).to_matrix()@Vector((0,0,1)); o=palm(x+dv.x*26,y+dv.y*26,dv.z*26,.1,g,70+i,8,pl,n=9); o.visible_camera=False; o.visible_glossy=False
    if night: world('#3a2a5a','#d98a6a',.6,'#1a1420'); sun((66,20,-60),4.2,'#ffa070',1.5); area((0,40,24),(0,8,0),24,2400,'#c58aff')
    else: world('#0c1a3a','#3a5f8c',.75,'#0a121c'); sun(d,4.2,'#bcd4ff',.8); area((-14,20,10),(-4,8,0),3,900,'#ffc27a')
    return dict(focus=(0,7,0),fstop=.07,exp=.45 if not night else .2)
