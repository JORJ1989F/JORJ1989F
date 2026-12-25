# Eight original vehicles and a timber lorry, shaped from smooth solids. Produced by Jack Orville Rose Jr
import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from sdf import *
OUT=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'../public/models/');H=.0165
pi=lambda z,pts:np.interp(z,[p[0] for p in pts],[p[1] for p in pts]).astype(f32)
def smoothpts(pts,r=.16,n=160): # rounded polyline
    zs=np.linspace(pts[0][0],pts[-1][0],n);ys=np.interp(zs,[p[0] for p in pts],[p[1] for p in pts]);k=max(1,int(r/(zs[1]-zs[0])));w=np.hanning(2*k+3)[1:-1];w/=w.sum();y=np.convolve(np.pad(ys,k,mode='edge'),w,'valid');return list(zip(zs,y))
def color(m,c,g=0.): return m[:3]+(np.tile(np.append(hexc(c),g),(len(m[0]),1)).astype(f32),)
def lathe(prof,n=40): # profile (x along axle, radius) closed
    P=[];N=[];I=[];m=len(prof);pr=np.array(prof,f32);t=np.roll(pr,-1,0)-np.roll(pr,1,0);nn=np.stack([-t[:,1],t[:,0]],1);nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-9
    for i in range(n+1):
        a=i/n*2*np.pi;c,s=np.cos(a),np.sin(a)
        for j in range(m): P.append((pr[j,0],pr[j,1]*c,pr[j,1]*s));N.append((nn[j,0],nn[j,1]*c,nn[j,1]*s))
    for i in range(n):
        for j in range(m):
            k=(j+1)%m;a,b,c,d=i*m+j,i*m+k,(i+1)*m+j,(i+1)*m+k;I+=[(a,c,b),(b,c,d)]
    P=np.array(P,f32);N=np.array(N,f32);I=np.array(I,np.uint32);fn=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]);
    if ((fn*N[I].sum(1)).sum(1)<0).mean()>.5: I=I[:,::-1]
    return P,N,I
def wheel(g,r,w,style):
    ri=r*.64;hw=w/2
    ty=[(-hw*.86,ri),(-hw*1.0,ri+.03),(-hw*1.04,r*.86),(-hw*.88,r*.965),(-hw*.6,r),(hw*.6,r),(hw*.88,r*.965),(hw*1.04,r*.86),(hw,ri+.03),(hw*.86,ri)]
    d=[]
    for a,b in zip(ty,ty[1:]+ty[:1]): d+=[a,((a[0]*2+b[0])/3,(a[1]*2+b[1])/3),((a[0]+b[0]*2)/3,(a[1]+b[1]*2)/3)]
    g.mesh('tyre',color(lathe(d,44),'#141313',.1))
    ms=[]
    rim=[(-hw*.8,ri+.004),(hw*.84,ri+.006),(hw*.9,ri-.008),(hw*.62,ri-.03),(hw*.45,ri*.80),(hw*.62,ri*.60),(hw*.55,ri*.36),(hw*.55,.002),(hw*.3,.002),(-hw*.8,.05)]
    G=Grid((-hw*1.05,-ri*1.06,-ri*1.06),(hw*1.05,ri*1.06,ri*1.06),.0085);P=(G.x,G.y,G.z);R=np.sqrt(P[1]**2+P[2]**2)
    face=pi(R,[(0,hw*.62),(ri*.34,hw*.62),(ri*.42,hw*.44),(ri*.62,hw*.56),(ri*.8,hw*.42),(ri*.88,hw*.72),(ri*1.0,hw*.92),(ri*1.05,hw*.9)])
    F=smax(np.abs(P[0]-face+.02)-.02,R-ri*1.01,.004);barrel=smax(np.abs(R-ri*.985)-.008,np.abs(P[0])-hw*.88,.004);F=smin(F,barrel,.006);a=np.arctan2(P[1],P[2])
    n={'steel':8,'wire':10,'five':5,'slot':12}[style];k=np.abs(((a/(2*np.pi)*n)%1)-.5)/n*2*np.pi*R
    if style=='five': F=smax(F,-smax(.045*(1.1-R/ri)+.02-(np.pi*R/n-k),np.abs(R-ri*.62)-ri*.21,.01),.008)
    else: F=smax(F,-smax(k-(.02 if style!='slot' else .012),np.abs(R-ri*.72)-ri*(.055 if style=='steel' else .12),.004),.005)
    m=mesh(F,G,5200);p=m[0];rr=np.hypot(p[:,1],p[:,2]);hub=(rr<ri*.36)|(rr>ri*.93);c=np.where(hub[:,None],np.append(hexc('#cfd2d4'),1),np.append(hexc({'steel':'#d9cdb2','wire':'#b9bdc2','five':'#8d929b','slot':'#2c2c30'}[style]),.55));g.mesh('rim',m+(c.astype(f32),))
def car(name,q):
    print(name);L,W=q['L'],q['W']/2;zc=0;zf=L/2;r=q['r'];ax=q['wb']/2;off=q.get('off',0)
    G=Grid((-.034,.08,-L/2-.16),(W+.16,q['roof']+.10,L/2+.16),H);x,y,z=G.x,G.y,G.z;P=(x,y,z);ax_x=np.abs(x)
    top=pi(z,smoothpts(q['top'],q.get('rtop',.16)));wz=pi(z,smoothpts(q['wid'],.3))
    bot=pi(z,smoothpts([(-L/2,q['bot']+.13),(-ax-r,q['bot']+.04),(-ax,q['bot']),(ax,q['bot']),(ax+r,q['bot']+.04),(L/2,q['bot']+.11)],.1))
    belly=q.get('belly',.05);yb=q['bot']+(q['belt']-q['bot'])*.52
    side=ax_x-(W*wz-belly*((y-yb)/(q['belt']-q['bot']))**2*1.6)
    kr=q.get('kr',.16)
    B=smax(smax(side,y-top,kr),bot-y,.09);B=smax(B,np.abs(z)-(L/2-.02)+q.get('nosecurve',.22)*(ax_x/W)**2*.5+q.get('nosetip',.10)*((y-q.get('nosey',.5))/.4)**2*.35,q.get('kn',.2))
    # fenders
    fr=r+.055
    for za,s in((ax,1),(-ax,-1)):
        fd=smax(smax(np.sqrt((z-za)**2*q.get('fz',.55)+(y-r*.95)**2)-(fr+.075+q.get('fup',0)),np.abs(ax_x-(W-.13))-(.13+q.get('fout',.02)),.09),q['bot']+.03+.10*np.clip(np.abs(z)/(L/2),0,1)-y,.05);B=smin(B,fd,.10)
    # greenhouse
    gt=pi(z,smoothpts(q['roofline'],q.get('rroof',.2)));t=np.clip((y-q['belt'])/(q['roof']-q['belt']),-.5,1.2)
    gw=(q['gw']/2)*(1-q.get('tumble',.20)*np.clip(t,0,1.2)**1.35)
    gz0,gz1=q['roofline'][0][0],q['roofline'][-1][0];taper=1-.10*np.clip((np.abs(z-(gz0+gz1)/2)/((gz1-gz0)/2)),0,1.1)**3
    GH=smax(smax(ax_x-gw*taper,y-gt,q.get('kg',.12)),q['belt']-.16-y,.02);GH=smax(GH,np.abs(z-(gz0+gz1)/2)-(gz1-gz0)/2,.05)
    S=smin(B,GH,.035)
    if 'extra' in q: S=q['extra'](S,P,ax_x)
    zA,zB,zC,zD=q['pil'];belt,roof=q['belt'],q['roof']
    lineA=lambda y_:zA+(zB-zA)*np.clip((y_-belt)/(roof-belt),-.3,1.2);lineD=lambda y_:zD+(zC-zD)*np.clip((y_-belt)/(roof-belt),-.3,1.2)
    yl,yh=belt+.035,roof-.075
    vert=np.maximum(yl-y,y-yh);sidecut=smax(smax(vert,z-(lineA(y)-.085),.05),(lineD(y)+q.get('cp',.12))-z,.05);sidecut=smax(sidecut,.3-ax_x,.0)
    if q.get('bp') is not None: sidecut=smax(sidecut,-(np.abs(z-q['bp']-(y-belt)*q.get('bps',0))-.028),.025)
    if q.get('panel'): sidecut=smax(sidecut,q['panel']-z,.04)
    zm=(zB+zC)/2;fcut=smax(smax(vert,ax_x-(gw*taper-.075),.05),zm-z,0);rcut=smax(smax(np.maximum(yl+q.get('rwl',.02)-y,y-yh),ax_x-(gw*taper-.10),.05),z-zm,0)
    if q.get('noback'): rcut=rcut+9
    cut=np.minimum(np.minimum(sidecut,fcut),rcut);cutG=smax(cut,GH-.05,0)
    inner=smax(GH+.045,q['belt']-.1-y,.02);cab=smax(smax(ax_x-(W-.13),.30-y,.03),np.maximum(y-q['belt'],np.maximum(z-(zA+.02),zD+.05-z)),.05);cab=smax(cab,top*0+y-(top+.0) if 0 else cab*0-9,0)
    inner=smin(inner,cab,.03)
    body=smax(smax(S,-cutG,.012),-inner,.012)
    for za in(ax,-ax): body=smax(body,-smax(np.sqrt((z-za)**2+(y-r)**2)-(fr),(W-.30)-ax_x,.02),.02)
    # door gap as a real groove
    for zz in q['doors']:
        body=smax(body,-smax(smax(np.abs(z-zz-(y-.6)*.02)-.006,np.maximum(q['bot']+.09-y,y-(belt+.02)),0),-(S+.022),0),.004)
    g=Glb()
    m=mesh(smax(body,-x-.0,0) if 0 else body,G,q.get('tris',15000));g_half(g,'paint',m,None)
    m=mesh(GH+.022,G,5000);cp=map_coordinates(np.broadcast_to(cut,G.n).astype(f32),((m[0]-G.lo)/G.h).T,order=1,mode='nearest');f=m[2];f=f[(cp[f]<.016).all(1)];u,ix=np.unique(f,return_inverse=True);g_half(g,'glass',(m[0][u],m[1][u],ix.reshape(-1,3).astype(np.uint32)),None)
    def surf(x0,y0,d): # find skin along z from front (d=1) or back
        i=int(round((x0-G.lo[0])/H));j=int(round((y0-G.lo[1])/H));l=np.broadcast_to(S,G.n)[i,j,:];zs=G.z.ravel();ok=np.where(l<0)[0];return float(zs[ok[-1]] if d>0 else zs[ok[0]])
    chrome=[];dark=[];tail=[]
    def part(lst,f,lo,hi,c,gl,t,h=.010,mir=True):
        GG=Grid(lo,hi,h);mm=mesh(f((GG.x,GG.y,GG.z)),GG,t)
        if mm is None: return
        mm=color(mm,c,gl);lst.append(mm)
        if mir: lst.append(flipx(mm))
    hx,hy,hr=q['lamp'];hz=surf(hx,hy,1);tilt=q.get('ltilt',-8)
    part(chrome,lambda P:smin(tor(P,(hx,hy,hz+.004),hr,.013,'z',(tilt,14,0)),smax(cyl(P,(hx,hy,hz-.045),hr+.012,.05,'z',.01,(tilt,14,0)),-cyl(P,(hx,hy,hz+.02),hr-.012,.05,'z',.0,(tilt,14,0)),.004),.01),(hx-hr-.04,hy-hr-.04,hz-.13),(hx+hr+.04,hy+hr+.04,hz+.06),'#cfd2d6',1,900,.0075)
    lens=[];part(lens,lambda P:smax(ell(P,(hx,hy,hz-.035),(hr,hr,.05),(tilt,14,0)),-(P[2]-hz+.045),.004),(hx-hr-.02,hy-hr-.02,hz-.08),(hx+hr+.02,hy+hr+.02,hz+.05),'#fff3d6',1,500,.008,False)
    g.mesh('lampL',lens[0]);g.mesh('lampR',flipx(lens[0]))
    tape=[];part(tape,lambda P:smax(np.abs(ell(P,(hx,hy,hz-.035),(hr+.018,hr+.018,.07),(tilt,14,0)))-.004,np.minimum(np.abs((P[0]-hx)*.7+(P[1]-hy)*.72)-.017,np.abs((P[0]-hx)*.7-(P[1]-hy)*.72)-.017),.003),(hx-hr-.03,hy-hr-.03,hz-.02),(hx+hr+.03,hy+hr+.03,hz+.05),'#1a1816',.2,700,.006,False);g.mesh('tape',flipx(tape[0]))
    # bumpers
    for d in(1,-1):
        by=q['bump'][0 if d>0 else 1];zz=d*(L/2+.055);bw=W*q.get('bw',.93)
        if q.get('bumper','bar')=='bar':
            f=lambda P:smin(cap((np.abs(P[0]),P[1],P[2]),(0,by,zz),(bw-.12,by,zz-d*.03),.040),cap((np.abs(P[0]),P[1],P[2]),(bw-.12,by,zz-d*.03),(bw+.01,by,zz-d*.20),.036),.05)
            f2=(lambda P:smin(f(P),ell((np.abs(P[0]),P[1],P[2]),(.30,by+.01,zz+d*.018),(.028,.085,.045)),.015)) if q.get('over',1) else f
            part(chrome,f2,(-W-.08,by-.12,zz-.27),(W+.08,by+.12,zz+.27),'#c8cbd0',1,2600,.0125,False)
        else: part(dark,lambda P:box(P,(0,by,zz-d*.02),(bw,.075,.07),.03),(-W-.1,by-.14,zz-.2),(W+.1,by+.14,zz+.2),'#26241f',.25,1500,.0135,False)
    # tail lamps
    for tx,ty,rx,ry in q['tail']:
        tz=surf(min(tx,W-.06),ty,-1);part(tail,lambda P:ell(P,(tx,ty,tz+.012),(rx,ry,.045)) if rx!=ry else cyl(P,(tx,ty,tz),rx,.03,'z',.02),(tx-rx-.03,ty-ry-.03,tz-.08),(tx+rx+.03,ty+ry+.03,tz+.08),'#b3140c',1,500,.008);
        part(chrome,lambda P:smax(np.abs(np.sqrt(((P[0]-tx)/rx)**2+((P[1]-ty)/ry)**2)-1.08)*min(rx,ry)-.008,np.abs(P[2]-tz)-.03,.004),(tx-rx-.04,ty-ry-.04,tz-.06),(tx+rx+.04,ty+ry+.04,tz+.06),'#c8cbd0',1,500,.008)
    g.mesh('tail',merge(tail))
    # face of the car
    for gl in q.get('grille',[]):
        kind,cx,cy,bx,by,n=gl;gz=surf(max(.02,cx),cy,1)
        part(dark,lambda P:box(P,(cx,cy,gz-.012),(bx,by,.03),.02),(cx-bx-.03,cy-by-.03,gz-.08),(cx+bx+.03,cy+by+.03,gz+.05),'#0c0b0b',.1,300,.010,cx>0)
        for i in range(n):
            u=(i+.5)/n*2-1
            if kind=='h': part(chrome,lambda P:cap(P,(cx-bx+.02,cy+u*by,gz+.012),(cx+bx-.02,cy+u*by,gz+.012),.009),(cx-bx-.02,cy+u*by-.02,gz-.02),(cx+bx+.02,cy+u*by+.02,gz+.04),'#d5d8dc',1,240,.007,cx>0)
            else: part(chrome,lambda P:cap(P,(cx+u*bx,cy-by+.02,gz+.012),(cx+u*bx,cy+by-.02,gz+.012),.008),(cx+u*bx-.02,cy-by-.02,gz-.02),(cx+u*bx+.02,cy+by+.02,gz+.04),'#d5d8dc',1,200,.007,cx>0)
    # plates, handles, mirrors, wipers, exhaust
    pz=surf(.02,q['plate'],-1);part(dark,lambda P:box(P,(0,q['plate'],pz-.012),(.24,.055,.008),.004),(-.27,q['plate']-.08,pz-.04),(.27,q['plate']+.08,pz+.02),'#ddd6c0',.2,200,.008,False)
    i=int(round((q['doors'][0]+.16-G.lo[2])/H));j=int(round((belt-.10-G.lo[1])/H));l=np.broadcast_to(S,G.n)[:,j,i];hxw=float(G.x.ravel()[np.where(l<0)[0][-1]]);part(chrome,lambda P:cap(P,(hxw+.022,belt-.10,q['doors'][0]+.09),(hxw+.022,belt-.10,q['doors'][0]+.22),.011),(hxw-.02,belt-.14,q['doors'][0]+.04),(hxw+.05,belt-.06,q['doors'][0]+.27),'#d5d8dc',1,200,.008)
    mz=zA-.16;part(chrome,lambda P:smin(ell(P,(W+.02,belt+.10,mz),(.075,.052,.030)),cap(P,(W-.12,belt+.02,mz+.02),(W+.0,belt+.085,mz+.006),.009),.02),(W-.2,belt-.03,mz-.07),(W+.12,belt+.18,mz+.08),'#c8cbd0',1,500,.009)
    part(dark,lambda P:cap(P,(W*.45,q['bot']-.01,-L/2-.02),(W*.45,q['bot']-.0,-L/2+.3),.03),(W*.45-.05,q['bot']-.06,-L/2-.07),(W*.45+.05,q['bot']+.06,-L/2+.36),'#5a5552',.6,300,.011,False)
    # cabin
    C='#2b211b';fl=.30;sx=W*.42
    part(dark,lambda P:box(P,(0,fl,(zA+zD)/2),(W-.14,.02,(zA-zD)/2),.01),(-W,fl-.05,zD-.1),(W,fl+.05,zA+.1),'#171310',.05,200,.03,False)
    sz=q.get('seat',-.12)
    part(dark,lambda P:smin(box(P,(sx,fl+.17,sz+.05),(.22,.09,.25),.07),box(P,(sx,fl+.44,sz-.24),(.21,.29,.075),.07,(-12,0,0)),.06),(sx-.28,fl,sz-.42),(sx+.28,fl+.82,sz+.36),q.get('trim',C),.15,1400,.016)
    part(dark,lambda P:box(P,(0,belt-.05,zA-.10),(W-.15,.075,.13),.05),(-W,belt-.18,zA-.3),(W,belt+.08,zA+.08),'#1c1612',.2,900,.018,False)
    part(dark,lambda P:tor(P,(sx,belt-.02,zA-.36),.165,.014,'z',(-28,0,0)),(sx-.2,belt-.22,zA-.52),(sx+.2,belt+.2,zA-.2),'#120e0c',.4,900,.012,False)
    # underside so light never leaks
    part(dark,lambda P:box(P,(0,q['bot']+.09,0),(W-.24,.06,L/2-.25),.03),(-W,q['bot'],-L/2),(W,q['bot']+.2,L/2),'#0d0c0b',0,300,.045,False)
    for ex in q.get('bits',[]): part(chrome if ex[4]>.8 else dark,ex[0],ex[1],ex[2],ex[3],ex[4],ex[5],ex[6] if len(ex)>6 else .012,ex[7] if len(ex)>7 else False)
    g.mesh('chrome',merge(chrome));g.mesh('dark',merge(dark));wheel(g,r,q.get('tw',.175),q['wheel'])
    g.mesh('eye',(V((q.get('eyex',sx),q.get('eyey',belt+.30),q.get('eyez',sz+.10)),(sx,belt-.02,zA-.36),(hx,hy,hz)),V((0,1,0),(0,1,0),(0,1,0)),np.array([[0,1,2]],np.uint32)))
    g.save(OUT+'car_'+name+'.glb')
def g_half(g,name,m,c):
    p,n,f=m[:3];keep=(p[f][:,:,0]>-.0005).any(1);f=f[keep];u,ix=np.unique(f,return_inverse=True);p,n=p[u].copy(),n[u].copy();f=ix.reshape(-1,3).astype(np.uint32);s=p[:,0]<.008;p[s,0]=0;n[s,0]=0;n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
    a=(p,n,f);g.mesh(name,merge([a,flipx(a)])[:3])
def pts(*a): return list(a)
CARS={}
# Reke Postling: round-nosed mail estate
CARS['postling']=dict(L=3.86,W=1.66,wb=2.36,r=.30,bot=.20,belt=.90,roof=1.47,gw=1.44,top=pts((-1.93,.86),(-1.5,.93),(.55,.95),(1.1,.90),(1.55,.76),(1.93,.52)),wid=pts((-1.93,.90),(-1.2,1.0),(.6,1.0),(1.3,.93),(1.93,.74)),
 roofline=pts((-1.78,1.36),(-1.45,1.47),(.10,1.47),(.36,1.40),(.98,.78)),pil=(.86,.30,-1.45,-1.72),doors=(-.34,.66),bp=-.38,lamp=(.60,.66,.092),tail=[(.68,.62,.045,.075)],bump=(.36,.38),plate=.58,wheel='steel',tumble=.15,fup=.02,fout=.035,grille=[('h',0,.46,.30,.05,3)],nosecurve=.40,kn=.24,kr=.2,panel=-.95,
 bits=[(lambda P:box(P,(0,1.545,.02),(.25,.062,.055),.03),(-.3,1.45,-.06),(.3,1.65,.12),'#f2dfae',.3,500,.011),
  (lambda P:np.minimum(np.minimum(cap((np.abs(P[0]),P[1],P[2]),(.50,1.53,-1.35),(.50,1.53,-.25),.013),np.minimum(cap(P,(-.5,1.53,-1.35),(.5,1.53,-1.35),.013),cap(P,(-.5,1.53,-.25),(.5,1.53,-.25),.013))),np.minimum(cap(P,(-.5,1.53,-.8),(.5,1.53,-.8),.011),cap((np.abs(P[0]),P[1],np.abs(P[2]+.8)),(.5,1.44,.45),(.5,1.53,.45),.011))),(-.56,1.42,-1.42),(.56,1.58,-.18),'#c8cbd0',1,1600,.0105),
  (lambda P:smin(box(P,(-.12,1.62,-.9),(.24,.085,.3),.03),box(P,(.28,1.585,-.72),(.11,.055,.16),.02),0),(-.4,1.5,-1.25),(.44,1.74,-.5),'#8a5f36',.05,700,.014)])
CARS['thistle']=dict(L=3.20,W=1.48,wb=2.05,r=.27,bot=.19,belt=.82,roof=1.38,gw=1.28,top=pts((-1.6,.74),(-1.2,.86),(.5,.87),(.95,.82),(1.3,.68),(1.6,.46)),wid=pts((-1.6,.84),(-.9,1.),(.5,1.),(1.1,.93),(1.6,.74)),
 roofline=pts((-1.36,.98),(-.95,1.36),(-.1,1.38),(.16,1.32),(.72,.72)),pil=(.62,.12,-.88,-1.28),doors=(-.42,.52),lamp=(.54,.62,.095),tail=[(.56,.60,.05,.05)],bump=(.33,.35),plate=.50,wheel='steel',tumble=.18,fout=.03,fup=.015,nosecurve=.38,kn=.24,kr=.2,cp=.17,over=0,grille=[('h',0,.40,.22,.03,2)],bits=[(lambda P:cap((np.abs(P[0]),P[1],P[2]),(0,.60,1.60),(.17,.64,1.57),.012),(-.22,.55,1.5),(.22,.7,1.66),'#d5d8dc',1,300,.009)])
CARS['harrier']=dict(L=4.05,W=1.64,wb=2.40,r=.31,bot=.17,belt=.82,roof=1.24,gw=1.36,top=pts((-2.02,.70),(-1.5,.80),(-.6,.82),(.35,.85),(1.2,.80),(1.75,.68),(2.02,.50)),wid=pts((-2.02,.82),(-1.2,1.),(.4,.97),(1.2,.97),(2.02,.72)),
 roofline=pts((-1.72,.80),(-.75,1.22),(-.36,1.24),(-.10,1.18),(.62,.70)),pil=(.46,-.14,-.74,-1.55),doors=(-.62,.38),lamp=(.60,.62,.092),tail=[(.60,.62,.075,.04)],bump=(.34,.38),plate=.50,wheel='wire',tumble=.22,fup=.045,fout=.03,nosecurve=.36,cp=.24,seat=-.46,over=0,grille=[('v',0,.44,.24,.055,9)],eyey=1.09,bits=[(lambda P:smax(ell(P,(0,.83,1.0),(.17,.06,.42)),.8-P[1],.02),(-.22,.76,.5),(.22,.92,1.5),'#2F6F8F',.6,500,.014)])
def dray(S,P,ax):
    x,y,z=P;return smax(S,-smax(smax(ax-.72,np.abs(z+1.32)-.80,.03),.62-y,.02),.02)
CARS['drayman']=dict(L=4.55,W=1.78,wb=2.70,r=.34,bot=.26,belt=1.0,roof=1.60,gw=1.50,top=pts((-2.27,.98),(-.4,.98),(.7,1.02),(1.3,1.02),(1.9,.98),(2.27,.74)),wid=pts((-2.27,.93),(-1.,.96),(.6,1.),(1.5,.95),(2.27,.78)),
 roofline=pts((-.52,1.50),(-.36,1.60),(.55,1.60),(.76,1.53),(1.14,.90)),pil=(1.02,.68,-.35,-.42),doors=(-.36,.84),lamp=(.66,.80,.098),tail=[(.76,.78,.04,.09)],bump=(.46,.50),plate=.52,wheel='steel',tumble=.11,fup=.05,fout=.045,nosecurve=.30,cp=.10,extra=dray,seat=.16,kr=.18,kn=.2,rroof=.12,grille=[('v',0,.74,.32,.13,9)],trim='#5a3a22',eyey=1.30,
 bits=[(lambda P:np.minimum(cyl(P,(-.3,.78,-1.6),.20,.33,'z',.03),np.minimum(cyl(P,(.18,.78,-1.45),.20,.33,'z',.03),box(P,(.1,.86,-.86),(.3,.22,.18),.03))),(-.6,.5,-2.1),(.6,1.2,-.6),'#7a5a34',.1,1400,.017)])
CARS['cygnet']=dict(L=4.62,W=1.74,wb=2.66,r=.32,bot=.18,belt=.89,roof=1.40,gw=1.46,top=pts((-2.31,.80),(-1.7,.90),(-.7,.91),(.7,.93),(1.6,.87),(2.1,.76),(2.31,.62)),wid=pts((-2.31,.80),(-1.4,.97),(.4,1.),(1.5,.96),(2.31,.80)),
 roofline=pts((-1.50,.86),(-1.0,1.36),(-.6,1.40),(.10,1.40),(.36,1.33),(1.04,.76)),pil=(.90,.32,-.92,-1.38),doors=(-.36,.70),bp=-.36,lamp=(.64,.66,.088),tail=[(.68,.70,.04,.10)],bump=(.37,.40),plate=.56,wheel='wire',tumble=.19,fup=.015,fout=.01,nosecurve=.26,kr=.13,trim='#7b2d26',grille=[('h',0,.64,.34,.09,5)],
 bits=[(lambda P:cap((np.abs(P[0]),P[1],P[2]),(.88,.60,-1.0),(.875,.60,1.0),.008),(-.93,.57,-1.05),(.93,.63,1.05),'#d5d8dc',1,400,.009),(lambda P:smin(cap(P,(0,.90,1.86),(0,.965,1.80),.012,.008),cap(P,(0,.965,1.80),(0,.945,1.90),.009,.005),.01),(-.04,.84,1.72),(.04,1.02,1.96),'#e6e8ea',1,300,.006)])
CARS['ibex']=dict(L=3.72,W=1.68,wb=2.30,r=.36,bot=.34,belt=1.06,roof=1.62,gw=1.52,top=pts((-1.86,1.04),(.6,1.05),(1.5,1.02),(1.86,.94)),wid=pts((-1.86,.95),(-1.,.98),(.6,.98),(1.3,.96),(1.86,.90)),
 roofline=pts((-1.74,1.56),(-1.6,1.62),(.36,1.62),(.52,1.57),(.80,.96)),pil=(.74,.50,-1.60,-1.68),doors=(-.36,.62),bp=-.38,panel=-1.2,lamp=(.56,.80,.095),tail=[(.72,.82,.05,.05)],bump=(.52,.56),plate=.66,wheel='slot',tumble=.07,kg=.08,kr=.07,kn=.10,fup=.075,fout=.06,nosecurve=.12,nosetip=.03,bumper='blade',tw=.21,rtop=.06,rroof=.07,grille=[('v',0,.80,.30,.10,7)],belly=.02,eyey=1.36,
 bits=[(lambda P:cyl(P,(0,1.02,-1.96),.34,.09,'z',.05),(-.4,.6,-2.1),(.4,1.42,-1.82),'#1a1918',.15,900,.016),(lambda P:cyl(P,(0,1.02,-2.06),.17,.012,'z',.008),(-.2,.8,-2.1),(.2,1.24,-2.03),'#c9a25a',.5,300,.011),(lambda P:np.minimum(cap((np.abs(P[0]),P[1],P[2]),(.25,.66,1.94),(.25,1.0,1.98),.022),cap(P,(-.25,1.0,1.98),(.25,1.0,1.98),.022)),(-.3,.6,1.88),(.3,1.06,2.03),'#26241f',.4,700,.012)])
CARS['nocturne']=dict(L=4.18,W=1.70,wb=2.44,r=.32,bot=.15,belt=.80,roof=1.19,gw=1.40,top=pts((-2.09,.78),(-1.7,.82),(-.6,.80),(.4,.82),(1.2,.75),(1.75,.60),(2.09,.42)),wid=pts((-2.09,.86),(-1.2,1.),(.2,.95),(1.2,.99),(2.09,.76)),
 roofline=pts((-2.02,.76),(-.95,1.12),(-.38,1.19),(-.08,1.14),(.74,.66)),pil=(.56,-.12,-.86,-1.86),doors=(-.60,.40),lamp=(.62,.58,.085),tail=[(.46,.66,.05,.05),(.64,.66,.05,.05)],bump=(.29,.36),plate=.48,wheel='five',tumble=.24,fup=.055,fout=.035,nosecurve=.40,cp=.34,seat=-.46,over=0,ltilt=-20,grille=[('h',0,.36,.30,.035,2)],kr=.18,rwl=.10,eyey=1.03,tw=.20,bits=[(lambda P:box(P,(0,.845,-2.06),(.66,.012,.07),.01,(16,0,0)),(-.7,.78,-2.18),(.7,.91,-1.94),'#1E2440',.6,300,.012)])
CARS['nightmail']=dict(L=3.90,W=1.74,wb=2.36,r=.32,bot=.17,belt=.84,roof=1.30,gw=1.42,top=pts((-1.95,.80),(-1.5,.88),(.5,.88),(1.1,.82),(1.6,.68),(1.95,.46)),wid=pts((-1.95,.88),(-1.1,1.),(.4,.95),(1.2,.98),(1.95,.76)),
 roofline=pts((-1.80,1.10),(-1.35,1.27),(-.1,1.30),(.14,1.24),(.78,.70)),pil=(.64,.08,-1.35,-1.74),doors=(-.44,.50),panel=-.9,lamp=(.60,.62,.10),tail=[(.68,.62,.045,.045)],bump=(.32,.36),plate=.50,wheel='five',tumble=.19,fup=.06,fout=.06,nosecurve=.38,kn=.22,cp=.14,seat=-.26,bumper='blade',tw=.215,grille=[('h',0,.42,.28,.05,3)],eyey=1.13,
 bits=[(lambda P:box(P,(0,1.375,-.22),(.24,.055,.05),.03),(-.3,1.3,-.3),(.3,1.46,-.14),'#f2dfae',.3,500,.011),(lambda P:smin(box(P,(0,1.36,-1.62),(.62,.012,.11),.01,(10,0,0)),box((np.abs(P[0]),P[1],P[2]),(.5,1.25,-1.62),(.012,.11,.07),.01),.01),(-.68,1.1,-1.78),(.68,1.42,-1.46),'#1a1512',.5,600,.012)])
def lorry():
    g=Glb();print('lorry');G=Grid((-1.2,.3,1.4),(1.2,2.75,3.75),.028);x,y,z=G.x,G.y,G.z;P=(x,y,z);a=np.abs(x)
    c=smax(smax(a-1.04+.10*np.clip((y-1.55)/1.1,0,1)**2,np.abs(z-2.55)-1.02+.05*(a**2),.16),np.maximum(y-2.62,.55-y),.16);cut=np.maximum(np.maximum(1.62-y,y-2.36),np.minimum(np.maximum(a-.86,2.9-z),np.maximum(np.abs(z-2.65)-.42,.8-a)))
    m=mesh(smax(smax(c,-smax(cut,-(c+.07),0),.02),-smax(np.sqrt((z-2.55)**2+(y-.5)**2)-.6,.72-a,.02),.02),G,7000);g.mesh('paint',m[:3])
    m=mesh(smax(np.abs(c+.04)-.012,cut-.03,0),G,900);g.mesh('glass',m[:3])
    ch=[];dk=[];tl=[]
    def pt(l,f,lo,hi,c,gl,t,h=.03): GG=Grid(lo,hi,h);l.append(color(mesh(f((GG.x,GG.y,GG.z)),GG,t),c,gl))
    pt(dk,lambda P:box(P,(0,.80,-.6),(.42,.13,3.2),.02),(-.5,.6,-3.9),(.5,1.,2.7),'#1c1a18',.1,300,.04);pt(dk,lambda P:box(P,(0,1.02,-1.2),(1.1,.06,2.45),.02),(-1.2,.9,-3.75),(1.2,1.15,1.35),'#4a3a28',.05,300,.04)
    for zz in(-3.2,-1.2,.9): pt(dk,lambda P:cap((np.abs(P[0]),P[1],P[2]),(1.02,1.0,zz),(1.02,2.35,zz),.045),(-1.12,.95,zz-.1),(1.12,2.45,zz+.1),'#2a2623',.2,500,.03)
    for i,(lx,ly) in enumerate(((-.68,1.38),(-.02,1.38),(.65,1.38),(-.36,1.93),(.30,1.93),(-.04,2.45))):
        r=.31-.01*(i%3);z0,z1=-3.5-.12*(i%2),1.15+.08*(i%3);GG=Grid((lx-.4,ly-.4,z0-.05),(lx+.4,ly+.4,z1+.05),.035);Q=(GG.x,GG.y,GG.z);m=mesh(cyl(Q,(lx,ly,(z0+z1)/2),r,(z1-z0)/2,'z',.02)+.012*np.sin(np.arctan2(Q[1]-ly,Q[0]-lx)*9+Q[2]*1.3),GG,900);p=m[0];end=(p[:,2]<z0+.04)|(p[:,2]>z1-.04);rr=np.hypot(p[:,0]-lx,p[:,1]-ly);col=np.where(end[:,None],hexc('#b98d58')*(.8+.25*np.sin(rr*110))[:,None],hexc('#4a3526')*(.8+.3*np.sin(np.arctan2(p[:,1]-ly,p[:,0]-lx)*17+p[:,2]*3))[:,None]);dk.append(m+(np.concatenate([col,np.zeros((len(p),1))],1).astype(f32),))
    for zz in(2.55,-1.9,-3.0): 
        pr=[(-.14,.28),(-.15,.42),(-.1,.5),(.1,.5),(.15,.42),(.14,.28),(.05,.2),(.05,.01),(-.05,.01)]
        for s in(1,-1): w=lathe(pr,28);w=(w[0]+V(s*.92,.5,zz),w[1],w[2]);c=np.tile(np.append(hexc('#151413'),.1),(len(w[0]),1));rr=np.hypot(w[0][:,1]-.5,w[0][:,2]-zz);c[rr<.27]=np.append(hexc('#7a2f22'),.4);dk.append(w+(c.astype(f32),))
    pt(ch,lambda P:box(P,(0,.72,3.62),(1.02,.1,.06),.04),(-1.1,.55,3.5),(1.1,.9,3.75),'#c8cbd0',.9,400);pt(ch,lambda P:box(P,(0,1.22,3.55),(.5,.22,.06),.04),(-.6,.95,3.4),(.6,1.5,3.7),'#b0b3b8',.8,300)
    for s in(1,-1): pt(tl,lambda P:cyl(P,(s*.85,.92,-3.72),.09,.03,'z',.01),(s*.85-.12,.8,-3.8),(s*.85+.12,1.04,-3.65),'#b3140c',1,200,.02)
    g.mesh('tail',merge(tl));l=Grid((.58,1.0,3.45),(.92,1.34,3.72),.016);lm=mesh(ell((l.x,l.y,l.z),(.75,1.17,3.56),(.13,.13,.06)),l,300);g.mesh('lampL',lm[:3]);g.mesh('lampR',flipx(lm[:3]));g.mesh('chrome',merge(ch));g.mesh('dark',merge(dk));g.save(OUT+'lorry.glb')
if __name__=='__main__':
    o=sys.argv[1:]
    for k,q in CARS.items():
        if not o or k in o: car(k,q)
    if not o or 'lorry' in o: lorry()
