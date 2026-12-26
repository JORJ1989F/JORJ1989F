# Millrace. Produced by Jack Orville Rose Jr. Walls, windows, roofs, stairs and the works' machinery.
from kit import *
CREAM=(.82,.76,.62); WHITE=(.9,.9,.86); GREEN=(.13,.25,.17); DGREEN=(.07,.14,.10); RED=(.42,.08,.05); BLUE=(.09,.17,.30); BLACK=(.05,.05,.055); GREY=(.34,.35,.35); OCHRE=(.62,.40,.10); COPPER=(1.0,.50,.30); IRON=(.55,.56,.58); TEAL=(.10,.28,.28)
class Level:
    def __init__(s,id,sun,world,lamps=(1,.72,.42)): s.id=id; s.k=Kit(id); s.g=Kit('glass'); s.dyn={}; s.doors=[]; s.parts=[]; s.props=[]; s.lights=[]; s.ramps=[]; s.floors=[]; s.birds=[]; s.notes=[]; s.caps=[]; s.spin=[]; s.spawn=[0,0,0,0]; s.bay=None; s.sun=sun; s.world=world; s.lampc=lamps; s.anim=[]; s.zones=[]; s.steam=[]; s.fires=[]; s.water=[]
    def prop(s,n,x,z,y=0,yaw=0,k=.033,solid=None,pitch=0,roll=0):
        o=s.k.w(A(x,y,z)); f=s.k.R[-1]@A(0,0,1); Y=math.atan2(f[0],f[2])+yaw; s.props.append([n,*np.round(o,3).tolist(),round(Y,3),k,round(pitch,3),round(roll,3)])
        if solid: s.k.solid((x,y+solid[1]/2,z),solid,yaw)
    def lamp(s,x,y,z,ceil,power=60,r=.24,col=None,shade=GREEN,kind='pend'): # enamel pendant
        k=s.k; c=col or s.lampc
        k.cyl((x,y+.30,z),(x,ceil,z),.012,'iron',BLACK,seg=6,caps=''); k.lathe([(.045,.32),(.055,.22),(.07,.18),(r*.55,.12),(r*.9,.03),(r,0)],'paint',shade,28,(x,y,z)); k.lathe([(r-.004,0.),(r*.88,.026),(r*.52,.112),(.03,.165)],'paint',WHITE,28,(x,y,z)); k.lathe([(.001,-.01),(.035,.01),(.05,.05),(.035,.10),(.02,.15)],'glow',c,16,(x,y,z)); s.lights.append(dict(p=np.round(k.w(A(x,y-.03,z)),3).tolist(),c=list(c),e=power,r=.07,t='spot'))
    def bulk(s,p,n,power=22,col=None): # caged bulkhead light on a wall
        k=s.k; p,n=A(*p),A(*n); c=col or s.lampc; k.cyl(p,p+n*.05,.13,'iron',BLACK,seg=20); k.lathe([(.10,.05),(.095,.10),(.06,.145),(.001,.16)],'glow',c,20,p,n); 
        for a in(0,1): B=basis(n); u=B[:,0] if a else B[:,2]; k.tube([p+u*.12*math.cos(t)+n*(.05+.13*math.sin(t)) for t in np.linspace(0,np.pi,9)],.007,'iron',BLACK)
        s.lights.append(dict(p=np.round(k.w(p+n*.24),3).tolist(),c=list(c),e=power,r=.08,t='point'))
    def door(s,x,z,yaw,puzzle,diff,name,w=2.2,h=2.5,y=0,kind='steel'):
        with s.k.at(x,y,z,yaw) as k: # steel portal frame and the control panel beside it
            for sx in(-1,1): k.box((sx*(w/2+.08),h/2,0),(.16,h,.42),'paint',OCHRE); k.rivets((sx*(w/2+.08),.2,.212),(sx*(w/2+.08),h-.1,.212),(0,0,1),9)
            k.box((0,h+.11,0),(w+.36,.22,.44),'paint',OCHRE); k.box((0,.005,0),(w,.02,.5),'chequer',b=.004)
            px=w/2+.72; k.box((px,1.18,.20),(.62,.86,.16),'paint',DGREEN,b=.02); k.box((px,1.18,.285),(.52,.76,.02),'slate',(.4,.4,.42),b=.006); [k.bolt((px+a*.28,1.18+b*.40,.28),(0,0,1),.014,'brass') for a in(-1,1) for b in(-1,1)]; k.tube([(px,1.6,.2),(px,h+.3,.2),(px-.5,h+.32,.2)],.02,'steel'); k.cyl((px,1.72,.2),(px,1.76,.2),.05,'brass')
            o=k.w(A(0,0,0)); q=k.w(A(px,1.18,.31)); s.lights.append(dict(p=np.round(k.w(A(px,1.78,.42)),3).tolist(),c=[1,.75,.45],e=9,r=.05,t='point'))
        s.doors.append(dict(p=np.round(o,3).tolist(),yaw=yaw,w=w,h=h,puzzle=puzzle,diff=diff,name=name,panel=np.round(q,3).tolist(),kind=kind))
    def part(s,x,y,z,zone): s.parts.append([round(x,3),round(y,3),round(z,3),zone])
def wall(L,x0,z0,x1,z1,y0,y1,th,mat,op=(),tint=(1,1,1),dado=None,mat2=None,den=1.,solid=True): # op: (centre along, width, bottom, top, kind)
    k=L.k; d=math.hypot(x1-x0,z1-z0); yaw=math.atan2(-(z1-z0),x1-x0); op=sorted(op)
    with k.at(x0,0,z0,yaw):
        seg=[]; x=0
        for c,w,b,t,kind in op: seg.append((x,c-w/2,y0,y1)); 
        cuts=[0]; 
        for c,w,b,t,kind in op: cuts+= [c-w/2,c+w/2]
        cuts.append(d)
        def slab(a,b,lo,hi):
            if b-a<.01 or hi-lo<.01: return
            if dado and lo<dado[0]<hi: k.box(((a+b)/2,(lo+dado[0])/2,0),(b-a,dado[0]-lo,th),dado[1],dado[2],b=0,den=den); k.box(((a+b)/2,(dado[0]+hi)/2,0),(b-a,hi-dado[0],th),mat,tint,b=0,den=den)
            elif dado and hi<=dado[0]: k.box(((a+b)/2,(lo+hi)/2,0),(b-a,hi-lo,th),dado[1],dado[2],b=0,den=den)
            else: k.box(((a+b)/2,(lo+hi)/2,0),(b-a,hi-lo,th),mat,tint,b=0,den=den)
            if solid: k.solid(((a+b)/2,(lo+hi)/2,0),(b-a,hi-lo,th))
        for i in range(0,len(cuts),2): slab(cuts[i],cuts[i+1],y0,y1)
        for c,w,b,t,kind in op:
            slab(c-w/2,c+w/2,y0,b); slab(c-w/2,c+w/2,t,y1)
            if kind.startswith('win'): window(L,c,b,w,t-b,th,arch='arch' in kind,bars=(max(2,round(w/.48)),max(2,round((t-b)/.52))),frame=(BLACK if 'white' not in kind else CREAM),wood='wood' in kind)
def window(L,x,y,w,h,th,arch=False,bars=(4,6),frame=BLACK,wood=False):
    k=L.k; m='oak' if wood else 'paint'; f=.07 if wood else .045; z=0
    k.box((x,y-.05,0),(w+.24,.10,th+.18),'conc',b=.015); k.box((x,y+h+.12,0),(w+.36,.24,th+.05),'conc',b=.012) if not arch else None
    for s in(-1,1): k.box((x+s*(w/2-f/2),y+h/2,z),(f,h,.09),m,frame,b=.006)
    for yy in(y+f/2,y+h-f/2): k.box((x,yy,z),(w,f,.09),m,frame,b=.006)
    nx,ny=bars; g=.024 if not wood else .035
    for i in range(1,nx): k.box((x-w/2+w*i/nx,y+h/2,z),(g,h-f*2,.05),m,frame,b=.004)
    for j in range(1,ny): k.box((x,y+h*j/ny,z),(w-f*2,g,.05),m,frame,b=.004)
    if h>3: k.box((x,y+h*.62,z),(w,.07,.10),m,frame,b=.006)
    L.g.O.append(k.O[-1]); L.g.R.append(k.R[-1]); L.g.quad((x-w/2,y,0),(w,0,0),(0,h,0),'plaster',uvo=(x,y)); L.g.O.pop(); L.g.R.pop()
def rail(L,pts,h=1.0,mat='steel',tint=(1,1,1),toe=True,solid=True,yy=0):
    k=L.k; P=[A(*p) for p in pts]
    for i in range(len(P)-1):
        a,b=P[i],P[i+1]; d=b-a; n=np.linalg.norm(d); u=d/n; up=A(0,1,0)
        for q,r in((h,.024),(h*.52,.016)): k.tube([a+up*q,b+up*q],r,mat,tint)
        m=max(1,round(n/1.3))
        for j in range(m+1): p=a+d*j/m; k.cyl(p,p+up*h,.021,mat,tint); k.cyl(p,p+up*.03,.05,mat,tint,seg=12)
        if toe and abs(d[1])<.01: k.rod(a+up*.07,b+up*.07,.012,'hazard',d=.14) if False else k.rod(a+up*.06,b+up*.06,.11,'paint',OCHRE,d=.012)
        if solid and abs(d[1])<.01: m2=(a+b)/2; k.solid((m2[0],m2[1]+h/2,m2[2]),(n,h,.08),yaw=math.atan2(-u[2],u[0]))
def stairs(L,x,z,yaw,w,rise,run,y=0,rails=(1,1)): # climbs along local -z from (x,z)
    k=L.k; n=round(rise/.19); 
    with k.at(x,y,z,yaw):
        for i in range(n):
            yy=rise*(i+1)/n; zz=-run*(i+.5)/n; k.box((0,yy-.02,zz),(w,.04,run/n+.05),'chequer',b=.006); k.box((0,yy-.035,zz+run/n/2+.02),(w,.05,.02),'paint',OCHRE,b=.004)
        for s in(-1,1):
            a,b=A(s*(w/2+.03),.02,.06),A(s*(w/2+.03),rise-.02,-run); k.rod(a,b,.22,'paint',DGREEN,d=.045)
            if rails[0 if s<0 else 1]:
                up=A(0,1,0); [k.tube([a+up*q,b+up*q],r,'steel') for q,r in((1.02,.024),(.55,.016))]; [k.cyl(a+(b-a)*t,a+(b-a)*t+up*1.02,.02,'steel') for t in np.linspace(.03,.97,max(3,round(run/1.1)))]; k.solid((s*(w/2+.06),rise/2+.6,-run/2),(.06,rise+1.2,run))
        o=k.w(A(0,0,0)); f=k.R[-1]@A(0,0,1); L.ramps.append([*np.round(o,3).tolist(),round(math.atan2(f[0],f[2]),4),w,run,rise])
def deck(L,x0,x1,z0,z1,y,mat='plank',tint=(1,1,1),th=.12,edge=True,under='beams',joist=1.3,axis='z',solid=True): # a raised floor on steel joists
    k=L.k; k.box(((x0+x1)/2,y-th/2,(z0+z1)/2),(x1-x0,th,z1-z0),mat,tint,b=.0 if mat!='chequer' else .004)
    if solid: L.floors.append([x0,x1,z0,z1,y]); k.solid(((x0+x1)/2,y-.16,(z0+z1)/2),(x1-x0,.30,z1-z0),tag='deck')
    if under=='beams':
        n=max(1,round(((x1-x0) if axis=='z' else (z1-z0))/joist))
        for i in range(n+1):
            t=i/n
            if axis=='z': xx=x0+.08+(x1-x0-.16)*t; k.ibeam((xx,y-th-.12,z0),(xx,y-th-.12,z1),.12,.24,.014,'paint',DGREEN)
            else: zz=z0+.08+(z1-z0-.16)*t; k.ibeam((x0,y-th-.12,zz),(x1,y-th-.12,zz),.12,.24,.014,'paint',DGREEN)
def column(L,x,z,h,y=0,r=.13,tint=DGREEN,solid=True): # cast iron column with a moulded base and brackets
    k=L.k; k.box((x,y+.06,z),(.52,.12,.52),'conc',b=.02); k.lathe([(.24,.12),(.25,.17),(.21,.22),(.17,.26),(.18,.32),(r,.40),(r*.92,h-.55),(r*1.3,h-.52),(r*1.05,h-.46),(r*1.15,h-.36),(r*1.75,h-.22),(r*1.8,h-.12)],'paint',tint,24,(x,y,z)); k.box((x,y+h-.06,z),(.44,.12,.44),'paint',tint)
    for a in range(4):
        d=A(math.cos(a*np.pi/2),0,math.sin(a*np.pi/2)); o=A(x,y,z); k.tube([o+d*.12+A(0,h-1.1,0),o+d*.22+A(0,h-.75,0),o+d*.42+A(0,h-.42,0),o+d*.78+A(0,h-.14,0)],.03,'paint',tint)
    if solid: k.solid((x,y+h/2,z),(.42,h,.42))
def truss(k,a,b,h,n,w=.09,mat='paint',tint=DGREEN,rise=0): # flat or pitched roof truss from a to b, both at the bottom chord
    a,b=A(*a),A(*b); up=A(0,1,0); B=[a+(b-a)*i/n for i in range(n+1)]; T=[p+up*(h+rise*(1-abs(2*i/n-1))) for i,p in enumerate(B)]
    k.rod(a,b,w,mat,tint); 
    for i in range(n): k.rod(T[i],T[i+1],w,mat,tint)
    for i in range(n+1):
        k.rod(B[i],T[i],w*.7,mat,tint) if np.linalg.norm(T[i]-B[i])>.15 else None
        if i<n: k.rod(*((B[i],T[i+1]) if i<n/2 else (T[i],B[i+1])),w*.6,mat,tint)
    u=(b-a)/np.linalg.norm(b-a); s=np.cross(u,up)
    for i in range(n+1):
        for p in(B[i],T[i]): k.box((0,0,0),(0,0,0)) if False else [k.bolt(p+s*(w/2)*sg+u*.05*q,s*sg,.018,mat,tint) for sg in(-1,1) for q in(-1,1)]
def bench(L,x,z,yaw,w=2.4,d=.8,h=.86,vise=True,stuff=0,top='oak',seed=0):
    k=L.k; r=np.random.default_rng(int(abs(x*7+z*13)*10)+seed)
    with k.at(x,0,z,yaw):
        k.box((0,h-.04,0),(w,.08,d),top,(.8,.7,.6),b=.01); k.box((0,h-.16,d/2-.06),(w-.12,.16,.04),'beam',(.75,.65,.55)); k.box((0,.24,0),(w-.2,.035,d-.14),'oldplank',(.8,.75,.7),b=.006)
        for sx in(-1,1):
            for sz in(-1,1): k.box((sx*(w/2-.09),h/2-.04,sz*(d/2-.09)),(.10,h-.08,.10),'beam',(.75,.65,.55))
            k.box((sx*(w/2-.09),.24,0),(.06,.10,d-.2),'beam',(.75,.65,.55))
        k.box((-w*.22,h-.18,d/2-.02),(.5,.14,.03),'oak',(.7,.55,.4)); k.cyl((-w*.22,h-.18,d/2),(-w*.22,h-.18,d/2+.03),.02,'brass'); k.solid((0,h/2,0),(w,h,d))
        if vise: L.prop('vise',w*.36,.12,h,0,.033)
        P=['hammer','spanner','wrench','pliers','oilcan','oiltin','drill','ratchet','clipboard','rustcan','plane','saw','pipewrench','meter','lube','torch','tapemeasure','blowtorch','bookb']
        for i in range(stuff): L.prop(P[int(r.integers(len(P)))],(-.42+.74*(i+.5)/stuff)*w,(r.random()-.5)*d*.55,h,r.random()*6.28)
        for i in range(2): L.prop(['toolbox','cardbox','jerrycan','rim','oiltin','crateb'][int(r.integers(6))],(-.3+.5*i)*w,0,.26,r.random()*.4-.2,.030)
def pulley(k,c,n,r,w=.12,mat='iron',tint=IRON,spokes=6):
    c,n=A(*c),A(*n); n=n/np.linalg.norm(n); B=basis(n); k.lathe([(r-.025,-w/2),(r,-w/2),(r+.006,0),(r,w/2),(r-.025,w/2),(r-.03,0),(r-.025,-w/2)],mat,tint,36,c,n); k.cyl(c-n*w*.55,c+n*w*.55,.055,mat,tint)
    for i in range(spokes): a=2*np.pi*i/spokes; d=B[:,0]*math.cos(a)+B[:,2]*math.sin(a); k.tube([c+d*.04,c+d*(r*.5),c+d*(r-.02)],.016 if r<.4 else .024,mat,tint)
def belt(k,a,b,ra,rb,n,w=.10): # flat leather belt round two pulleys
    a,b,n=A(*a),A(*b),A(*n); d=b-a; D=np.linalg.norm(d); u=d/D; v=np.cross(n,u); al=math.acos(np.clip((ra-rb)/D,-1,1)); P=[]
    for t in np.linspace(al,2*np.pi-al,14): P.append((a+(u*math.cos(t)+v*math.sin(t))*(ra+.008),u*math.cos(t)+v*math.sin(t)))
    for t in np.linspace(-al,al,14): P.append((b+(u*math.cos(t)+v*math.sin(t))*(rb+.008),u*math.cos(t)+v*math.sin(t)))
    P.append(P[0]); l=np.concatenate([[0],np.cumsum([np.linalg.norm(P[i+1][0]-P[i][0]) for i in range(len(P)-1)])])
    for sg,off in((1,.006),(-1,0)): g=np.stack([np.stack([p+o*off-n*w/2,p+o*off+n*w/2]) for p,o in P]); N=np.stack([np.stack([o*sg]*2) for p,o in P]); uv=np.stack([np.stack([np.array([0,x]),np.array([w,x])]) for x in l]); k.grid(g,N,uv,'rubber',(1.5,1.0,.68),flip=sg<0)
def lathe_m(L,x,z,yaw,tint=GREEN): # a belt driven engine lathe
    k=L.k
    with k.at(x,0,z,yaw):
        for sx in(-.95,.85): k.extrude([(-.30,0),(.30,0),(.22,.12),(.17,.62),(.20,.70),(-.20,.70),(-.17,.62),(-.22,.12)],(sx-.14,0,0),(0,0,-1),(0,1,0),.28,'paint',tint)
        k.box((0,.76,0),(2.5,.14,.36),'paint',tint,b=.02); [k.extrude([(-.03,0),(.03,0),(0,.035)],(-1.2,.83,zz),(0,0,-1),(0,1,0),2.4,'steel') for zz in(-.11,.11)]
        k.box((-.95,1.05,0),(.52,.44,.40),'paint',tint,b=.05); k.cyl((-.70,1.10,0),(-.60,1.10,0),.15,'steel'); k.cyl((-.60,1.10,0),(-.52,1.10,0),.17,'iron',IRON); [k.box((-.55+.02,1.10+.10*math.sin(a),.10*math.cos(a)),(.08,.05,.05),'steel') for a in(0,2.09,4.19)]; k.cyl((-.52,1.10,0),(.42,1.10,0),.035,'steel'); k.cyl((-.3,1.10,0),(.1,1.10,0),.055,'steel')
        for i,r in enumerate((.17,.14,.11)): k.cyl((-1.22-.075*i,1.10,0),(-1.29-.075*i,1.10,0),r,'iron',IRON)
        k.box((.62,.97,0),(.30,.26,.24),'paint',tint,b=.04); k.cyl((.42,1.10,0),(.84,1.10,0),.06,'steel'); k.cyl((.84,1.10,0),(.88,1.10,0),.12,'steel'); [k.cyl((.86,1.10,0),(.86+.0,1.10+.16*math.sin(a),.16*math.cos(a)),.01,'steel') for a in(0,2.09,4.19)]
        k.box((-.05,.88,.02),(.36,.10,.46),'paint',tint,b=.02); k.box((-.05,.70,.24),(.42,.26,.06),'paint',tint,b=.015); k.box((-.05,.98,.10),(.16,.08,.22),'steel'); k.cyl((-.05,.98,.22),(-.05,.98,.34),.014,'steel'); k.cyl((.04,.72,.27),(.04,.72,.32),.10,'steel',seg=20); k.cyl((.10,.72,.33),(.10,.72,.40),.013,'brass')
        k.cyl((-1.15,.66,.20),(1.15,.66,.20),.016,'steel'); k.box((0,.40,0),(1.5,.03,.50),'rust',b=.004); k.solid((-.1,.6,0),(2.6,1.2,.6))
        return k.w(A(-1.30,1.10,0))
def drillpress(L,x,z,yaw,tint=BLUE):
    k=L.k
    with k.at(x,0,z,yaw):
        k.box((0,.06,.05),(.62,.12,.86),'paint',tint,b=.02); k.cyl((0,.1,-.22),(0,2.05,-.22),.075,'steel'); k.cyl((0,.92,-.22),(0,1.08,-.22),.12,'paint',tint); k.box((0,1.0,-.02),(.14,.08,.30),'paint',tint); k.cyl((0,1.0,.16),(0,1.05,.16),.24,'iron',IRON,seg=32); k.box((0,1.78,-.02),(.26,.36,.62),'paint',tint,b=.05); k.cyl((0,1.60,.20),(0,1.34,.20),.05,'steel'); k.cyl((0,1.34,.20),(0,1.26,.20),.032,'iron',IRON); k.cyl((0,1.26,.20),(0,1.12,.20),.012,'steel')
        for i,r in enumerate((.16,.13,.10)): k.cyl((0,1.97+.06*i,.18),(0,2.03+.06*i,.18),r,'iron',IRON); k.cyl((0,1.97+.06*i,-.30),(0,2.03+.06*i,-.30),.26-r,'iron',IRON)
        for a in(0,2.09,4.19): d=A(0,math.cos(a),math.sin(a)); p=A(.17,1.70,.05); k.cyl(p,p+d*.26,.011,'steel'); k.lathe([(.001,-.03),(.024,-.015),(.024,.015),(.001,.03)],'rubber',(.3,.3,.3),12,p+d*.27,d)
        k.cyl((.13,1.70,.05),(.19,1.70,.05),.045,'steel'); k.solid((0,1,0),(.6,2,.9))
def flywheel(L,x,z,yaw,r=1.55): # horizontal mill engine
    k=L.k
    with k.at(x,0,z,yaw):
        k.box((0,.16,0),(6.4,.32,2.4),'tile',(.55,.5,.42),b=.02); k.box((-.2,.44,.62),(5.4,.26,.62),'paint',DGREEN,b=.03); k.box((1.9,.48,-.55),(.8,.34,.42),'paint',DGREEN,b=.03)
        k.cyl((-2.5,.95,.62),(-1.15,.95,.62),.36,'paint',RED,seg=36); [k.cyl((q,.95,.62),(q+.09,.95,.62),.42,'iron',IRON,seg=36) for q in(-2.55,-1.18)]; [k.cyl((q,.95,.62),(q+.03,.95,.62),.365,'brass',seg=36) for q in(-2.2,-1.83,-1.45)]
        for q,s in((-2.56,-1),(-1.08,1)): [k.bolt(A(q,.95,.62)+o*1.0,(s,0,0),.02) for o in k.ring((1,0,0),.36,10)]
        k.box((-1.83,1.42,.62),(.7,.24,.34),'paint',RED,b=.03); k.pipe([(-1.83,1.5,.62),(-1.83,2.6,.62),(-1.83,2.6,-1.0),(-1.83,.1,-1.0)],.09,'brass',COPPER); k.cyl((-1.08,.95,.62),(.1,.95,.62),.035,'steel'); [k.box((-.35,.95+q,.62),(1.1,.05,.14),'steel') for q in(-.13,.13)]
        L.spin.append(dict(id='fly',p=np.round(k.w(A(1.9,1.55,.0)),3).tolist(),yaw=0)) 
        for zz in(.40,-.55): k.box((1.9,.98,zz),(.34,.80,.26),'paint',DGREEN,b=.05); k.cyl((1.9,1.55,zz-.14),(1.9,1.55,zz+.14),.17,'brass')
        k.cyl((-.55,.6,-.45),(-.55,1.5,-.45),.04,'paint',DGREEN); k.lathe([(.12,0),(.14,.05),(.05,.09),(.03,.3)],'brass',(1,1,1),20,(-.55,1.45,-.45))
        rail(L,[(-3.1,.32,1.15),(3.1,.32,1.15)],.9,'brass',toe=False,solid=False); rail(L,[(-3.1,.32,-1.15),(3.1,.32,-1.15)],.9,'brass',toe=False,solid=False); k.solid((0,1,0),(6.5,2.4,2.5))
        c=k.w(A(1.9,1.55,0)); f=Kit('fly'); f.R=[k.R[-1].copy()]; f.O=[np.zeros(3)]; f.lathe([(r-.16,-.16),(r-.02,-.17),(r,-.15),(r,.15),(r-.02,.17),(r-.16,.16),(r-.18,0),(r-.16,-.16)],'paint',RED,64,(0,0,-.08),(0,0,1)); f.cyl((0,0,-.32),(0,0,.16),.24,'paint',RED,seg=28); f.cyl((0,0,-.85),(0,0,.60),.10,'steel')
        for i in range(6): a=i*np.pi/3; d=A(math.cos(a),math.sin(a),0); f.extrude([(-.09,-.05),(.09,-.05),(.09,.05),(-.09,.05)],d*.15+A(0,0,-.08),(-d[1],d[0],0),(0,0,1),r-.28,'paint',RED,caps=False) if False else f.tube([d*.18+A(0,0,-.08),d*(r*.6)+A(0,0,-.08),d*(r-.15)+A(0,0,-.08)],[.085,.06,.075],'paint',RED,seg=14)
        f.box((.0,.0,.55),(.22,.62,.12),'steel'); L.dyn['fly']=f; L.anim.append(dict(part='fly',p=np.round(c,3).tolist(),axis=np.round(k.R[-1]@A(0,0,1),3).tolist(),speed=1.6))
def shelfrack(L,x,z,yaw,w=2.2,h=2.2,d=.5,n=4,stuff=True,tint=GREY):
    k=L.k; r=np.random.default_rng(int(abs(x*31+z*17)*10))
    with k.at(x,0,z,yaw):
        for sx in(-1,1):
            for sz in(-1,1): k.rod((sx*(w/2-.02),0,sz*(d/2-.02)),(sx*(w/2-.02),h,sz*(d/2-.02)),.04,'paint',tint)
            k.rod((sx*(w/2-.02),.2,-d/2+.02),(sx*(w/2-.02),h-.2,d/2-.02),.02,'paint',tint)
        P=[('cardbox',.030),('toolbox',.028),('oiltin',.036),('jerrycan',.030),('rustcan',.04),('bucket',.030),('crateb',.022),('booka',.03),('lantern',.028),('rim',.032),('cratea',.030),('tomatoes',.04),('leathercan',.04),('oldcrate',.028),('polish',.04),('suitcase',.028),('thermos',.03)]
        for i in range(n):
            y=.12+(h-.2)*i/(n-1 if n>1 else 1); k.box((0,y,0),(w,.03,d),'paint',tint,b=.005)
            if stuff and i<n-1:
                t=-w/2+.22
                while t<w/2-.2: q=P[int(r.integers(len(P)))]; L.prop(q[0],t,(r.random()-.5)*.08,y+.016,r.random()*.7-.35+(1.57 if q[0]=='crateb' else 0),q[1]); t+=.34+r.random()*.32
        k.solid((0,h/2,0),(w,h,d))
def gauge(k,p,n,r=.12): # brass pressure gauge
    p,n=A(*p),A(*n); k.lathe([(r*.9,0),(r,.02),(r,.05),(r*.92,.065),(r*.88,.05)],'brass',(1,1,1),28,p,n); k.disc(p+n*.045,n,r*.89,'paint',(.95,.93,.86),28); B=basis(n); u,v=B[:,0],B[:,2]
    for i in range(9): a=-.75*np.pi+i*1.5*np.pi/8; d=u*math.sin(a)+v*math.cos(a)*(-1); k.rod(p+n*.049+d*r*.66,p+n*.049+d*r*.82,.007,'paint',BLACK,d=.003)
    d=u*.5-v*.86; k.rod(p+n*.053-d*r*.15,p+n*.053+d*r*.62,.010,'paint',RED,d=.003); k.cyl(p+n*.048,p+n*.062,r*.09,'brass',seg=10)
def valve(k,p,n,r=.16,tint=RED):
    p,n=A(*p),A(*n); B=basis(n); k.cyl(p,p+n*.22,.016,'steel'); c=p+n*.2; k.tube([c+(B[:,0]*math.cos(t)+B[:,2]*math.sin(t))*r for t in np.linspace(0,2*np.pi,25)],.017,'paint',tint,closed=True); [k.cyl(c,c+(B[:,0]*math.cos(t)+B[:,2]*math.sin(t))*r,.011,'paint',tint,caps='') for t in np.arange(5)*2*np.pi/5]; k.cyl(c-n*.03,c+n*.03,.035,'paint',tint)
def board(L,x,z,yaw,w,h,y=.3,n=4): # slate and brass switchboard
    k=L.k; r=np.random.default_rng(3+int(abs(x)*10))
    with k.at(x,0,z,yaw):
        k.box((0,y+h/2,0),(w+.12,h+.12,.10),'paint',BLACK,b=.01); k.box((0,y/2,0),(w,y,.3),'conc'); k.solid((0,(y+h)/2,.05),(w,y+h,.36))
        for i in range(n):
            X=-w/2+w*(i+.5)/n; W=w/n-.03; k.box((X,y+h/2,.06),(W,h-.03,.04),'slate',(.55,.57,.6),b=.006); [k.bolt((X+a*(W/2-.05),y+h/2+b*(h/2-.07),.08),(0,0,1),.018,'brass') for a in(-1,1) for b in(-1,1)]
            gauge(k,(X-W*.22,y+h*.84,.08),(0,0,1),min(.13,W*.18)); gauge(k,(X+W*.22,y+h*.84,.08),(0,0,1),min(.13,W*.18))
            for j in range(2): # knife switches
                q=X+(j-.5)*W*.45; up=r.random()<.6; [k.box((q,y+h*(.46+.09*e),.10),(.07,.045,.05),'brass',b=.004) for e in(-1,1)]; a=A(q,y+h*.37,.12); b=a+(A(0,h*.20,.02) if up else A(0,h*.10,.17)); k.rod(a,b,.03,'brass',(1,.55,.35),d=.012); k.cyl(b,b+(b-a)/np.linalg.norm(b-a)*.12,.02,'rubber',(.25,.25,.25))
            k.cyl((X,y+h*.16,.08),(X,y+h*.16,.11),.06,'rubber',(.3,.3,.3)); valve(k,(X,y+h*.16,.0),(0,0,1),.07,BLACK); [k.lathe([(.022,0),(.022,.012),(.012,.025),(.001,.028)],'glow',[(1,.25,.1),(.3,1,.35),(1,.75,.3)][int(r.integers(3))],12,(X+e*.09,y+h*.66,.08),(0,0,1)) for e in(-1,0,1)]
def generator(L,x,z,yaw=0,tint=TEAL,s=1.): # a vertical water turbine generator
    k=L.k
    with k.at(x,0,z,yaw):
        k.cyl((0,0,0),(0,.16,0),2.05*s,'quarry',seg=48); k.lathe([(1.75*s,.16),(1.80*s,.22),(1.80*s,.36),(1.55*s,.42),(1.55*s,1.30),(1.62*s,1.34),(1.62*s,1.44),(1.45*s,1.52),(1.15*s,1.62),(1.12*s,1.70)],'paint',tint,56); k.lathe([(1.16*s,1.70),(1.18*s,1.74),(1.16*s,1.80),(.62*s,1.92),(.60*s,2.35),(.64*s,2.40),(.60*s,2.48),(.42*s,2.60),(.40*s,2.86),(.22*s,2.96),(.001,2.98)],'paint',tint,48)
        for i in range(16): # louvres
            a=2*np.pi*i/16
            with k.at(math.sin(a)*1.55*s,.86,math.cos(a)*1.55*s,a): k.box((0,0,.01),(.40*s,.62,.05),'paint',BLACK,b=.01); [k.box((0,-.25+.083*j,.045),(.36*s,.022,.03),'paint',tint,b=.004) for j in range(7)]
        [k.bolt((math.sin(a)*1.68*s,.36,math.cos(a)*1.68*s),(0,1,0),.03) for a in np.arange(24)*2*np.pi/24]; [k.bolt((math.sin(a)*1.05*s,1.80+.01,math.cos(a)*1.05*s),(0,1,0),.022,'brass') for a in np.arange(16)*2*np.pi/16]; k.lathe([(1.555*s,1.30),(1.56*s,1.315),(1.555*s,1.33)],'brass',(1,1,1),56)
        k.box((0,.9,1.62*s),(.62,.42,.06),'brass',b=.01); gauge(k,(.0,1.0,1.65*s),(0,0,1),.10); k.pipe([(1.5*s,.7,.3),(2.3*s,.7,.3),(2.3*s,0,.3)],.07,'brass',COPPER)
        f=Kit('gen'); f.lathe([(.30,0),(.34,.02),(.34,.06),(.12,.10),(.10,.24),(.001,.26)],'brass',(1,1,1),32); [f.box((math.sin(a)*.24,.08,math.cos(a)*.24),(.05,.03,.12),'steel') for a in(0,1.57,3.14,4.71)]; L.dyn.setdefault('gen',f); L.anim.append(dict(part='gen',p=np.round(k.w(A(0,2.97,0)),3).tolist(),axis=[0,1,0],speed=9)); k.solid((0,1.2,0),(3.0*s,2.4,3.0*s)); k.solid((0,1.2,0),(3.0*s,2.4,3.0*s),yaw=.785)
def coil(L,x,z,h=2.6,r=.42,y=0,col=COPPER,base=True): # tall copper coil on porcelain
    k=L.k
    if base: k.cyl((x,y,z),(x,y+.18,z),r*1.7,'paint',BLACK,seg=32); k.lathe([(r*.9,.18),(r*1.1,.24),(r*.7,.32),(r*1.05,.40),(r*.7,.48),(r*.95,.55)],'paint',(.55,.25,.14),32,(x,y,z))
    k.cyl((x,y+.55,z),(x,y+h,z),r*.92,'paint',(.18,.12,.08),seg=32); n=int((h-.7)/.06); P=[(x+r*math.cos(t),y+.62+(h-.75)*t/(2*np.pi*n),z+r*math.sin(t)) for t in np.linspace(0,2*np.pi*n,n*20)]; k.tube(P,.024,'brass',col,seg=7); k.lathe([(r*.5,h),(r*1.15,h+.03),(r*1.15,h+.07),(r*.4,h+.12),(.08,h+.2)],'brass',(1,1,1),32,(x,y,z)); k.lathe([(.001,h+.62),(.14,h+.58),(.21,h+.42),(.14,h+.26),(.06,h+.2)],'brass',(1,1,1),24,(x,y,z)); k.solid((x,y+h/2,z),(r*2.6,h,r*2.6)) if base else None
def boiler(L,x,z,yaw=0,ln=4.6,r=1.25,fire=True): # Lancashire boiler with a riveted front
    k=L.k; y=r+.45
    with k.at(x,0,z,yaw):
        k.box((0,.55,-ln/2),(r*2+.7,1.1,ln),'soot',b=.0); k.cyl((0,y,0),(0,y,-ln),r,'paint',(.12,.12,.13),seg=56,den=1.2); k.lathe([(r+.05,-.06),(r+.06,0),(r+.05,.05),(r-.02,.09),(r*.5,.13),(.001,.14)],'paint',(.13,.13,.14),56,(0,y,0),(0,0,1),den=1.3)
        for rr,n in((r-.07,44),(r*.62,30)): [k.rivets(A(0,y,.10 if rr<r*.8 else .06)+o,A(0,y,.1)+o,(0,0,1),1,.024) for o in k.ring((0,0,1),rr,n)]
        for q in np.arange(-.9,-ln,-1.2): k.lathe([(r+.012,-.05),(r+.014,.05)],'iron',(.4,.4,.42),56,(0,y,q),(0,0,1)); [k.rivets(A(0,y,q)+o*(1),A(0,y,q)+o,o/np.linalg.norm(o),1,.02) for o in k.ring((0,0,1),r+.012,36) if o[1]>-.6]
        for sx in(-.55,.55): # furnace doors
            c=A(sx,y-.28,.13); k.lathe([(.40,0),(.42,.03),(.42,.07),(.36,.09)],'iron',(.5,.5,.52),36,c,(0,0,1)); k.disc(c+A(0,0,.05),(0,0,1),.37,'glow',(1,.17,.022) if fire else (.05,.04,.04),32)
            for q in(-.24,-.12,0,.12,.24): w=math.sqrt(.36**2-q*q); k.box((sx+q,y-.28,.20),(.05,w*2,.05),'iron',(.4,.4,.42),b=.008)
            k.box((sx,y-.28,.235),(.70,.05,.03),'iron',(.4,.4,.42)); k.cyl((sx+.34,y-.28,.2),(sx+.34,y-.28,.38),.02,'steel')
            if fire: L.lights.append(dict(p=np.round(k.w(c+A(0,0,.34)),3).tolist(),c=[1,.36,.10],e=70,r=.3,t='point')); L.fires.append(np.round(k.w(c+A(0,0,.12)),3).tolist())
        gauge(k,(0,y+.62,.12),(0,0,1),.17); gauge(k,(-.42,y+.55,.11),(0,0,1),.10); gauge(k,(.42,y+.55,.11),(0,0,1),.10)
        for sx in(-.16,.16): k.cyl((sx,y+.10,.2),(sx,y+.44,.2),.016,'glass' if False else 'brass'); 
        k.box((0,y+1.02*r,-.05),(1.0,.26,.05),'brass',b=.01); k.cyl((0,y+r*.95,-ln*.35),(0,y+r+.45,-ln*.35),.32,'paint',(.13,.13,.14),seg=28); k.cyl((0,y+r+.45,-ln*.35),(0,y+r+.52,-ln*.35),.38,'iron',(.4,.4,.42),seg=28); k.pipe([(0,y+r+.5,-ln*.35),(0,y+r+1.7,-ln*.35)],.13,'paint',CREAM); k.solid((0,(y+r)/2,-ln/2),(r*2+.7,y+r,ln)); valve(k,(.62,y+r*.93,-.5),(.4,.9,0),.17); k.pipe([(.75,y+r*.8,-1.0),(.75,y+r+.6,-1.0),(r+.2,y+r+.6,-1.0),(r+.2,.1,-1.0)],.06,'brass',COPPER)
def crate_stack(L,x,z,n=3,seed=0,k0=.05):
    r=np.random.default_rng(seed+int(abs(x*3+z*5)*10)); y=0; 
    for i in range(n): m=['cratea','oldcrate','cratea'][int(r.integers(3))]; kk=k0*(1-.06*i); L.prop(m,x+(r.random()-.5)*.08,z+(r.random()-.5)*.08,y,(r.random()-.5)*.3,kk); y+={'cratea':6.56,'oldcrate':6.02}[m]*kk
    L.k.solid((x,y/2,z),(.8,y,.5))
def drum(L,x,z,tint=BLUE,y=0,lay=False):
    k=L.k; a=(x,y,z); k.lathe([(.001,.86),(.27,.86),(.285,.88),(.29,.87),(.285,.60),(.297,.585),(.285,.57),(.285,.31),(.297,.295),(.285,.28),(.285,.01),(.29,0)],'blue' if tint==BLUE else 'paint',(1,1,1) if tint==BLUE else tint,28,a); k.cyl((x+.16,y+.86,z),(x+.16,y+.885,z),.035,'steel'); k.solid((x,y+.44,z),(.52,.88,.52))
def cable(k,a,b,sag=.4,r=.014,mat='rubber',tint=(.2,.2,.2),n=14): a,b=A(*a),A(*b); k.tube([a+(b-a)*t-A(0,sag*4*t*(1-t),0) for t in np.linspace(0,1,n)],r,mat,tint,seg=6)
def sign(k,p,n,w,h,tint=GREEN): # blank enamel plate, lettered in the game
    p,n=A(*p),A(*n); yaw=math.atan2(n[0],n[2])
    with k.at(*p,yaw): k.box((0,0,.015),(w,h,.03),'paint',tint,b=.01); [k.bolt((a*(w/2-.05),b*(h/2-.05),.03),(0,0,1),.012,'brass') for a in(-1,1) for b in(-1,1)]
def plinth(L,x,z,h=.8,w=.5,tint=OCHRE): L.k.box((x,h/2,z),(w,h,w),'paint',tint,b=.02); L.k.box((x,h+.02,z),(w+.1,.04,w+.1),'chequer',b=.006); L.k.solid((x,h/2,z),(w,h,w))
