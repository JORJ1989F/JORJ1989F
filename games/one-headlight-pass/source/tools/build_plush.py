# The plush cast, sewn from soft solids. Every shape here is original. Produced by Jack Orville Rose Jr
import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from sdf import *
OUT=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'../public/models/')
# a part is a list of (field, colour, blend, fur length 0..1); colour may be a function of the points
class Part:
    def __init__(s,lo,hi,h,mirror=False): s.G=Grid(lo,hi,h);s.P=(s.G.x,s.G.y,s.G.z);s.L=[]
    def add(s,d,c,k=.02,fur=1.0,sub=False): s.L.append((d,c,k,fur,sub));return s
    def build(s,tris):
        F=None
        for d,c,k,fur,sub in s.L:
            F=d if F is None else (smax(F,-d,k) if sub else smin(F,d,k))
        m=mesh(F,s.G,tris);p=m[0];ix=((p-s.G.lo)/s.G.h).T
        W=np.zeros(len(p));C=np.zeros((len(p),4))
        for d,c,k,fur,sub in s.L:
            if sub: continue
            v=map_coordinates(np.broadcast_to(d,s.G.n).astype(f32),ix,order=1,mode='nearest');w=np.exp(-np.maximum(v,-.004)/.0028);col=c(p) if callable(c) else np.tile(np.append(hexc(c),fur),(len(p),1))
            W+=w;C+=col*w[:,None]
        C/=W[:,None]+1e-12;return m+(C.astype(f32),)
def mark(base,fur,*rules): # rules: (test(p)->0..1 , colour, fur)
    def f(p):
        o=np.tile(np.append(hexc(base),fur),(len(p),1))
        for t,c,fu in rules:
            w=np.clip(t(p),0,1)[:,None];o=o*(1-w)+np.append(hexc(c),fu)*w
        return o
    return f
sst=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
H=.0062
def stitches(pt,pts,col='#2a1d18',r=.0045):
    for a,b in zip(pts[:-1],pts[1:]): pt.append((a,b,r,col))
def head(kind):
    """returns fur mesh, hard parts (buttons, beaks, horns, cloth) as list"""
    p=Part((-.30,-.24,-.27),(.30,.52,.34),H);P=p.P;S=(np.abs(P[0]),P[1],P[2]);hard=[];thread=[]
    eye=lambda x,y,z,r=.026,c='#0d0b0b':hard.append(('eye',(x,y,z),r,c))
    if kind=='badger':
        face=mark('#e9e4d8',.8,(lambda q:sst(.034,.05,np.abs(q[:,0])-.012*np.sin(q[:,2]*9))*sst(.145,.125,np.abs(q[:,0])+np.maximum(0,-q[:,1])*.45)*sst(-.13,-.07,q[:,1]),'#1d1a1b',.8),(lambda q:sst(-.02,-.12,q[:,2]),'#6d6a68',1),(lambda q:sst(-.09,-.13,q[:,1])*.8,'#2a2627',.8))
        p.add(ell(P,(0,0,0),(.198,.172,.185)),face,.02,.8).add(ell(S,(.075,-.055,.09),(.085,.07,.085)),face,.05,.8)
        p.add(ell(P,(0,-.045,.165),(.068,.058,.105)),mark('#efeae0',.45),.05,.45)
        p.add(ell(S,(.145,.145,-.03),(.056,.058,.03),),mark('#1d1a1b',.7,(lambda q:sst(.165,.19,q[:,1]),'#efeae0',.7),(lambda q:sst(-.01,.005,q[:,2])*sst(.05,.03,np.hypot(np.abs(q[:,0])-.145,q[:,1]-.14)),'#8d6f69',.1)),.02,.7)
        eye(.083,.022,.166,.024);hard.append(('nose',(0,-.022,.266),(.034,.026,.022),'#141112'));thread=[[(0,-.05,.268),(0,-.078,.258)],[(0,-.078,.258),(.03,-.09,.243),(.05,-.084,.222)],[(0,-.078,.258),(-.03,-.09,.243),(-.05,-.084,.222)]]
    if kind=='hedgehog':
        cream='#dcc39d';br='#5a3b27'
        p.add(ell(P,(0,-.02,.03),(.17,.155,.17)),cream,.02,.6).add(ell(S,(.07,-.06,.10),(.07,.058,.07)),cream,.05,.6).add(ell(P,(0,-.04,.18),(.05,.045,.085)),cream,.05,.4)
        p.add(ell(P,(0,.035,-.045),(.205,.19,.175)),br,.012,.5)
        rng=np.random.default_rng(3);gold=np.pi*(3-5**.5)
        for i in range(150):
            y=1-2*(i+.5)/150;r=np.sqrt(1-y*y);t=i*gold;d=np.array([np.cos(t)*r,y,np.sin(t)*r])
            if d[2]>.30-.30*max(0,d[1]) or d[1]<-.72: continue
            c=np.array([0,.035,-.045]);a=c+d*V(.19,.176,.162);b=c+d*V(.285,.272,.245)+rng.normal(0,.006,3);tip=mark(br,.12,(lambda q,c=c:sst(.225,.262,np.linalg.norm((q-c)/V(1,.95,.86),axis=1)),'#d9b98a',.1))
            p.add(cap(P,a,b,.019,.0045),tip,.010,.12)
        p.add(ell(S,(.135,.085,.055),(.04,.042,.022)),'#b98a68',.012,.35)
        eye(.07,.018,.172,.022);hard.append(('nose',(0,-.028,.264),(.026,.022,.02),'#141112'));thread=[[(0,-.05,.258),(.028,-.08,.226),(.045,-.078,.205)],[(0,-.05,.258),(-.028,-.08,.226),(-.045,-.078,.205)]];hard.append(('goggles',))
    if kind=='mouse':
        g='#a89c8e'
        p.add(ell(P,(0,-.01,.0),(.155,.145,.155)),g,.02,.75).add(ell(P,(0,-.04,.12),(.075,.065,.10)),mark('#cfc4b4',.5),.06,.5).add(ell(S,(.065,-.055,.08),(.065,.055,.065)),'#bdb1a2',.04,.7)
        p.add(ell(S,(.175,.165,-.03),(.118,.122,.026)),mark(g,.5,(lambda q:sst(-.022,-.012,q[:,2])*sst(.098,.082,np.hypot(np.abs(q[:,0])-.175,q[:,1]-.165)),'#c98a83',.08)),.018,.5)
        eye(.062,.03,.138,.026);hard.append(('nose',(0,-.03,.222),(.022,.019,.018),'#a4504f'));thread=[[(0,-.048,.216),(.022,-.076,.195),(.036,-.072,.18)],[(0,-.048,.216),(-.022,-.076,.195),(-.036,-.072,.18)]]
        hard.append(('whisk',));hard.append(('scarfcap','#b13c2c'))
    if kind=='hare':
        g='#b98f5e'
        p.add(ell(P,(0,0,0),(.158,.165,.17)),g,.02,.8).add(ell(S,(.055,-.058,.115),(.06,.052,.07)),'#eadcc4',.05,.6).add(ell(P,(0,-.02,.13),(.055,.06,.08)),'#d8bd93',.05,.5)
        inn=(lambda q:sst(-.02,.0,q[:,2]+.02+(q[:,1]-.2)*.12)*sst(.034,.022,np.abs(np.abs(q[:,0])-.075-(q[:,1]-.16)*.12)),'#d29a88',.1)
        p.add(ell(P,(.09,.29,-.045),(.05,.18,.024),(-7,0,-7)),mark(g,.55,inn,(lambda q:sst(.42,.46,q[:,1]),'#3a2a20',.5)),.02,.55)
        p.add(ell(P,(-.088,.235,-.04),(.048,.12,.026),(-7,0,8)),mark(g,.55,inn),.02,.55).add(ell(P,(-.135,.345,.015),(.045,.095,.024),(52,0,22)),mark(g,.55,(lambda q:sst(.05,.08,q[:,2]),'#3a2a20',.5)),.03,.55)
        eye(.078,.035,.142,.027);hard.append(('nose',(0,-.018,.206),(.026,.019,.016),'#5a2f2a'));thread=[[(0,-.034,.205),(0,-.056,.197)],[(0,-.056,.197),(.025,-.075,.183),(.045,-.07,.168)],[(0,-.056,.197),(-.025,-.075,.183),(-.045,-.07,.168)]];hard.append(('whisk',))
    if kind=='tortoise':
        g='#7d8a55'
        p.add(ell(P,(0,0,.0),(.145,.135,.16)),mark(g,.08,(lambda q:.55*sst(.4,.6,np.sin(q[:,0]*46)*np.sin(q[:,1]*46+q[:,2]*30)),'#66733f',.08)),.02,.08).add(ell(P,(0,-.045,.10),(.105,.07,.09)),'#8d9a63',.05,.08).add(ell(S,(.07,.065,.105),(.045,.04,.045)),'#88955f',.03,.08)
        eye(.072,.045,.146,.024);thread=[[(-.075,-.05,.166),(-.04,-.064,.184),(0,-.066,.19),(.04,-.064,.184),(.075,-.05,.166)]];hard.append(('dot',(.018,.0,.187)));hard.append(('dot',(-.018,.0,.187)));hard.append(('flatcap','#5b4a33'));hard.append(('specs',))
    if kind=='swan':
        w='#eeeae0'
        p.add(ell(P,(0,.05,.0),(.128,.13,.15)),w,.02,.55).add(cap(P,(0,-.02,-.03),(0,-.22,-.05),.075,.085),w,.07,.5)
        p.add(ell(P,(0,.045,.115),(.062,.05,.05)),'#17151a',.02,.15).add(ell(P,(0,.012,.19),(.045,.026,.085)),'#d9772a',.02,.03).add(ell(P,(0,-.012,.165),(.036,.014,.06)),'#b85c1c',.008,.03)
        eye(.072,.085,.112,.02);thread=[[(-.03,-.002,.235),(0,-.004,.262),(.03,-.002,.235)]];hard.append(('pearls',));hard.append(('tuft','#eeeae0'))
    if kind=='goat':
        w='#d8cfbd'
        p.add(ell(P,(0,.02,-.01),(.145,.15,.155)),w,.02,.9).add(ell(P,(0,-.045,.12),(.082,.075,.12)),mark('#e8e0d0',.4),.06,.4)
        p.add(ell(S,(.185,.035,-.03),(.085,.032,.022),(0,0,-14)),mark(w,.5,(lambda q:sst(-.02,-.01,q[:,2])*sst(.02,.01,np.abs(q[:,1]-.035)),'#c79a88',.1)),.02,.5).add(ell(P,(0,.13,.03),(.075,.05,.06)),w,.03,1.0)
        p.add(cap(P,(0,-.11,.13),(0,-.205,.105),.034,.008),'#efe9dc',.03,1.0)
        hard.append(('horns',));eye(.085,.045,.128,.024);hard.append(('nose',(0,-.022,.236),(.036,.02,.016),'#4a3531'));thread=[[(0,-.04,.238),(0,-.066,.232)],[(-.045,-.078,.212),(0,-.068,.232),(.045,-.078,.212)]]
    if kind in('owl','owlet'):
        n='#2b3358' if kind=='owl' else '#b9bccb';d='#c9c3b4' if kind=='owl' else '#f0ede4'
        disc=(lambda q:sst(-.0,.05,q[:,2])*sst(.105,.09,np.hypot(np.abs(q[:,0])-.072,(q[:,1]-.005)*.95)),d,.45)
        spk=(lambda q:.8*sst(.62,.78,np.sin(q[:,0]*70+np.floor(q[:,1]*22)*1.7)*np.sin(q[:,1]*69))*sst(.03,-.05,q[:,2]),'#8f98bd',.8)
        p.add(ell(P,(0,0,0),(.19,.172,.168)),mark(n,.8,spk,disc),.02,.8).add(ell(S,(.072,.002,.10),(.088,.088,.062)),mark(d,.45),.03,.45)
        if kind=='owl': p.add(cap(S,(.115,.115,.02),(.175,.245,-.01),.038,.006),n,.03,.8)
        else: p.add(cap(S,(.03,.15,.02),(.045,.215,.0),.03,.006),n,.03,1.0)
        hard.append(('bigeye',(.072,.008,.158),.05,'#d98f22' if kind=='owl' else '#e8b04a'));hard.append(('beak',(0,-.03,.172)));
    if kind=='lamb':
        p.add(ell(P,(0,-.01,.05),(.125,.135,.135)),'#4a4038',.02,.2).add(ell(P,(0,-.05,.13),(.065,.055,.075)),'#5a4e44',.05,.2)
        rng=np.random.default_rng(5);gold=np.pi*(3-5**.5)
        for i in range(70):
            y=1-2*(i+.5)/70;r=np.sqrt(1-y*y);t=i*gold;q=np.array([np.cos(t)*r,y,np.sin(t)*r])
            if q[2]>.35-.5*max(0,q[1]): continue
            p.add(ell(P,q*V(.15,.15,.14)+V(0,.02,-.02),(.058,.058,.058)),'#efe8d8',.02,.6)
        p.add(ell(S,(.17,-.0,.0),(.075,.034,.022),(0,0,-22)),'#5a4e44',.02,.2)
        eye(.058,.02,.158,.022);hard.append(('nose',(0,-.035,.202),(.022,.016,.012),'#1a1413'));thread=[[(0,-.048,.2),(.02,-.07,.187),(.034,-.066,.175)],[(0,-.048,.2),(-.02,-.07,.187),(-.034,-.066,.175)]];hard.append(('nursecap',))
    return p,hard,thread
def hardmesh(hard,thread,kind):
    ms=[];h=.0036
    def one(f,col,lo,hi,t,gl=1.0,hh=h):
        G=Grid(lo,hi,hh);P=(G.x,G.y,G.z);m=mesh(f(P),G,t)
        if m is None: return
        c=col(m[0]) if callable(col) else np.tile(np.append(hexc(col),gl),(len(m[0]),1));ms.append(m+(c.astype(f32),))
    def cube(c,r): return tuple(np.array(c)-r),tuple(np.array(c)+r)
    for q in hard:
        if q[0]=='eye':
            for s in(1,-1):
                n0=np.array((q[1][0],q[1][1]*.6,q[1][2]));n0=n0/np.linalg.norm(n0)*.013;c=((q[1][0]+n0[0])*s,q[1][1]+n0[1],q[1][2]+n0[2]);r=q[2]*1.22;col=q[3]
                if kind=='badger' and s<0: col='#b8751c' # his odd button
                a=np.degrees(np.arctan2(c[0],c[2]));lo,hi=cube(c,r*1.6)
                def f(P,c=c,r=r,a=a):
                    d=cyl(P,c,r,.0135,'z',.007,(0,a,0));x,y,z=rot(P,c,(0,a,0))
                    d=smin(d,tor(rot(P,(0,0,0),None) if 0 else P,c,r*.80,.0125,'z',(0,a,0)),.004)
                    for ox,oy in((.3,.3),(-.3,.3),(.3,-.3),(-.3,-.3)): d=smax(d,-(np.sqrt((x-ox*r)**2+(y-oy*r)**2)-r*.13),.002)
                    return d
                one(f,col,lo,hi,900,1.0,.0026)
        elif q[0]=='bigeye':
            for s in(1,-1):
                c=(q[1][0]*s,q[1][1],q[1][2]);r=q[2];lo,hi=cube(c,r*1.5);a=np.degrees(np.arctan2(c[0]*.6,c[2]))
                one(lambda P,c=c,r=r,a=a:ell(P,c,(r,r,r*.42),(0,a,0)),(lambda p,c=c,r=r,col=q[3]:(lambda w:np.append(hexc(col),1)*(1-w)+np.append(hexc('#0c0a0c'),1)*w)(np.clip((r*.62-np.linalg.norm((p-np.array(c))[:,:2],axis=1))/.0035,0,1)[:,None])),lo,hi,9000,1,.0021)
        elif q[0]=='nose': one(lambda P:ell(P,q[1],q[2]),q[3],*cube(q[1],.05),500)
        elif q[0]=='dot': one(lambda P:ell(P,q[1],(.006,.006,.006)),'#2a2a1a',*cube(q[1],.012),60,1,.002)
        elif q[0]=='beak': one(lambda P:smin(cap(P,q[1],(0,-.072,.205),.021,.004),ell(P,(0,-.025,.172),(.02,.03,.024)),.01),'#c98a3a',(-.05,-.11,.12),(.05,.03,.25),500)
        elif q[0]=='goggles':
            one(lambda P:smin(tor((np.abs(P[0]),P[1],P[2]),(.062,.125,.105),.047,.011,'z',(-42,0,0)),box(P,(0,.125,.115),(.02,.008,.008),.006),.008),'#8a6a2c',(-.14,.05,.03),(.14,.2,.19),2200)
            one(lambda P:cyl((np.abs(P[0]),P[1],P[2]),(.062,.125,.105),.045,.006,'z',.004,(-42,0,0)),'#3a7f8a',(-.14,.05,.03),(.14,.2,.19),900)
        elif q[0]=='whisk':
            for s in(1,-1):
                for i,(y,dy) in enumerate(((-.045,.01),(-.055,-.012),(-.065,-.035))): thread.append([(s*.05,y,.15 if kind=='mouse' else .165),(s*.15,y+dy,.15)])
        elif q[0]=='scarfcap': # knitted beanie
            one(lambda P:smax(ell(P,(0,.03,-.015),(.166,.152,.165)),-(P[1]-.085-.12*P[2]),.01)-.004*np.sin(np.arctan2(P[0],P[2])*34),q[1],(-.2,.03,-.2),(.2,.22,.2),3000,.0,.005);one(lambda P:ell(P,(0,.195,-.02),(.032,.03,.032)),'#efe2c4',*cube((0,.195,-.02),.04),400,.0)
        elif q[0]=='flatcap': one(lambda P:smin(ell(P,(0,.105,-.015),(.165,.058,.17),(8,0,0)),ell(P,(0,.088,.125),(.095,.014,.07),(10,0,0)),.02),q[1],(-.2,.02,-.22),(.2,.2,.22),2600,0,.005)
        elif q[0]=='specs': one(lambda P:smin(tor((np.abs(P[0]),P[1],P[2]),(.072,.045,.172),.036,.0045,'z',(0,12,0)),cap(P,(-.036,.05,.176),(.036,.05,.176),.004),.003),'#b08a3a',(-.13,0,.13),(.13,.1,.2),1600,1,.0028)
        elif q[0]=='pearls':
            for i in range(16):
                a=i/16*2*np.pi;c=(np.sin(a)*.098,-.125+.02*np.cos(a),-.04+np.cos(a)*.1);one(lambda P,c=c:ell(P,c,(.015,.015,.015)),'#e8e0d8',*cube(c,.02),110,1,.004)
        elif q[0]=='tuft': pass
        elif q[0]=='horns':
            for s in(1,-1):
                pts=[(s*.055,.13,-.0),(s*.085,.21,-.045),(s*.115,.255,-.115),(s*.14,.245,-.18)];
                def f(P):
                    d=None
                    for i in range(3):
                        r=[.036,.029,.02,.008];e=cap(P,pts[i],pts[i+1],r[i],r[i+1]);d=e if d is None else smin(d,e,.012)
                    return d+.0022*np.sin(P[2]*210+P[1]*120)
                one(f,'#a08a66',(-.2 if s<0 else .0,.08,-.22),(0 if s<0 else .2,.31,.06),1500,.3)
        elif q[0]=='nursecap': one(lambda P:smax(box(P,(0,.165,.03),(.085,.04,.05),.02,(-12,0,0)),-(P[1]-.13),.01),'#f3efe6',(-.12,.1,-.05),(.12,.23,.12),1200,0);one(lambda P:smin(box(P,(0,.172,.082),(.026,.008,.006),.002,(-12,0,0)),box(P,(0,.172,.082),(.008,.026,.006),.002,(-12,0,0)),.001),'#c0392b',(-.04,.13,.05),(.04,.21,.11),500,0,.0026)
    for line in thread:
        a=np.array(line);lo,hi=a.min(0)-.012,a.max(0)+.012
        def f(P):
            d=None
            for i in range(len(line)-1):
                e=cap(P,line[i],line[i+1],.0040 if len(line)>2 or kind not in('mouse','hare') else .0016);d=e if d is None else np.minimum(d,e)
            return d
        one(f,'#2a1d18',tuple(lo),tuple(hi),260,.0,.0022)
    return merge(ms)
COL={'badger':('#5c5856','#efeae0','#3a3636'),'hedgehog':('#8a6242','#dcc39d','#5a3b27'),'mouse':('#a89c8e','#d8cdbd','#c98a83'),'hare':('#b98f5e','#eadcc4','#8a6a42'),'tortoise':('#8d9a63','#d8cc92','#6f7c48'),'swan':('#eeeae0','#f7f4ec','#d9772a'),'goat':('#d8cfbd','#efe9dc','#5a4a3c'),'owl':('#2b3358','#a7a9b8','#c98a3a'),'owlet':('#b9bccb','#f0ede4','#c98a3a'),'lamb':('#efe8d8','#efe8d8','#4a4038')}
CLOTH={'badger':('scarf','#c08a24','#e6c46a'),'hedgehog':('bib','#2f6f74',None),'mouse':('scarf','#b13c2c','#e8d9b0'),'hare':('scarf','#2f6f8f','#dfe8ea'),'tortoise':('vest','#6b4a2c',None),'swan':('bow','#23282e',None),'goat':('vest','#7a3b1c',None),'owl':('coat','#151a30',None),'owlet':('bow','#8a2f22',None),'lamb':('apron','#f3efe6',None)}
def body(kind):
    a,b,c=COL[kind];fur=.08 if kind=='tortoise' else .8
    p=Part((-.26,-.30,-.32),(.26,.26,.26),H);P=p.P;S=(np.abs(P[0]),P[1],P[2])
    seam=lambda q:sst(.006,.002,np.abs(q[:,0]))*sst(0,.05,q[:,2])*.6
    belly=(lambda q:sst(.03,.10,q[:,2])*sst(.125,.10,np.hypot(q[:,0],(q[:,1]+.04)*.8)),b,fur*.7)
    p.add(ell(P,(0,-.07,0),(.182,.20,.162)),mark(a,fur,belly,(seam,c,.0)),.02,fur).add(ell(P,(0,.10,-.005),(.115,.12,.105)),mark(a,fur,belly),.09,fur)
    if kind=='badger': p.add(ell(P,(0,-.2,-.19),(.05,.045,.09)),'#e9e4d8',.03,1)
    if kind in('hare','lamb'): p.add(ell(P,(0,-.17,-.18),(.065,.065,.06)),'#f3ece0',.02,1)
    if kind=='mouse': p.add(cap(P,(0,-.22,-.14),(.05,-.24,-.29),.016,.009),'#c98a83',.02,.05)
    if kind=='swan': p.add(ell(P,(0,-.10,-.20),(.09,.05,.10),(28,0,0)),a,.05,.7)
    hard=[]
    G2=Grid((-.27,-.31,-.33),(.27,.26,.27),.0062);Q=(G2.x,G2.y,G2.z);Sq=(np.abs(Q[0]),Q[1],Q[2])
    base=smin(ell(Q,(0,-.07,0),(.182,.20,.162)),ell(Q,(0,.10,-.005),(.115,.12,.105)),.09)
    k,c1,c2=CLOTH[kind];ang=lambda q:np.arctan2(q[:,0],q[:,2]);ms=[]
    if k=='scarf':
        F=smin(tor(Q,(0,.165,.0),.115,.036,'y',(8,0,0)),smin(cap(Q,(.05,.14,.125),(.075,-.05,.165),.034,.03),cap(Q,(.02,.14,.13),(.0,.0,.168),.028,.026),.012),.02)
        m=mesh(F,G2,5000);p0=m[0];w=(np.sin(np.where(p0[:,1]>.115,ang(p0)*11,p0[:,1]*95))>.35)[:,None];ms.append(m+((np.where(w,np.append(hexc(c2),.35),np.append(hexc(c1),.35))).astype(f32),))
    elif k in('vest','coat','bib','apron'):
        sh=np.abs(base-.012)-.007
        if k=='vest': F=smax(sh,-(Q[2]-.02-0*Q[1])*1.0*np.where(Sq[0]<.055+.25*np.maximum(0,Q[1]+.02),1,-1),.004);F=smax(F,Q[1]-.16,.01);F=smax(F,-(Q[1]+.21),.01)
        elif k=='coat': F=smax(sh,Q[1]-.17,.01);F=smax(F,-(Q[1]+.25),.01)
        elif k=='bib': F=smin(smax(sh,Q[1]+.05,.01),smax(smax(sh,Sq[0]-.09,.008),-Q[2]+.02,.008),.004);F=smin(F,smax(smax(sh,np.abs(Sq[0]-.075)-.018,.004),Q[1]-.21,.004),.004);F=smax(F,Q[1]-.2,.004)
        else: F=smax(smax(sh,Sq[0]-.13,.01),-Q[2]+.0,.01);F=smax(F,Q[1]-.13,.01)
        ms.append(mesh(F,G2,5000)+(None,));m=ms[-1];ms[-1]=m[:3]+(np.tile(np.append(hexc(c1),.12),(len(m[0]),1)).astype(f32),)
        for y in ((.03,-.05,-.13) if k!='bib' else (.03,)):
            for s in ((0,) if k in('coat',) else (.062,)) if k!='apron' else ():
                for sg in((1,-1) if s else (1,)):
                    z=float(np.sqrt(max(0,1-(s/.18)**2-((y+.07)/.2)**2)))*.162+.022 if y<0 else .148;Gb=Grid((sg*s-.02,y-.02,z-.03),(sg*s+.02,y+.02,z+.03),.003);mb=mesh(cyl((Gb.x,Gb.y,Gb.z),(sg*s,y,z),.0125,.005,'z',.003),Gb,240);ms.append(mb+(np.tile(np.append(hexc('#c9a25a'),1),(len(mb[0]),1)).astype(f32),))
    elif k=='bow':
        F=smin(smin(ell(Sq,(.055,.165,.125),(.055,.034,.02),(0,0,14)),ell(Q,(0,.165,.135),(.017,.02,.018)),.006),tor(Q,(0,.16,.0),.108,.012,'y',(6,0,0)),.006);m=mesh(F,G2,2400);ms.append(m+(np.tile(np.append(hexc(c1),.1),(len(m[0]),1)).astype(f32),))
    if kind=='badger': # satchel strap
        x,y,z=Q;strap=smax(np.abs(base-.016)-.005,np.abs((x*.72+y*.69)+.01)-.018,.004);m=mesh(strap,G2,2600);ms.append(m+(np.tile(np.append(hexc('#6b3f22'),.0),(len(m[0]),1)).astype(f32),))
    if kind=='tortoise':
        sh=ell(Q,(0,-.05,-.125),(.21,.215,.12));m=mesh(sh,G2,6000);q=m[0];u,v=q[:,0]*13,q[:,1]*13;cell=np.minimum(np.abs(u+.5*np.round(v/.87)%1-.5),1)
        hx=np.stack([np.cos(t)*u+np.sin(t)*v for t in(0,np.pi/3,2*np.pi/3)],1);e=np.abs(((hx+.5)%1)-.5).min(1);w=np.clip((.09-e)/.05,0,1)[:,None];ms.append(m+((np.append(hexc('#8a5a2c'),.12)*(1-w)+np.append(hexc('#e0c98a'),.12)*w).astype(f32),))
    return p.build(9000),merge(ms) if ms else None
def limb(kind,leg):
    a,b,c=COL[kind];fur=.08 if kind=='tortoise' else .75
    p=Part((-.12,-.34,-.13),(.12,.10,.24),H);P=p.P
    if leg:
        tip=c if kind not in('hedgehog','tortoise') else a
        p.add(cap(P,(0,0,0),(0,-.14,.02),.075,.062),a,.02,fur).add(ell(P,(0,-.185,.055),(.062,.05,.105)),mark(tip,fur*.7,(lambda q:sst(.128,.142,q[:,2])*sst(.045,.035,np.hypot(q[:,0],q[:,1]+.185)),b,.06)),.05,fur*.7)
    else:
        if kind in('swan','owl','owlet'): p.add(ell(P,(0,-.12,.0),(.045,.17,.085)),a,.02,fur).add(ell(P,(0,-.22,.03),(.036,.07,.055)),c if kind=='owl' and 0 else a,.03,fur)
        else:
            sl=a if CLOTH[kind][0]!='coat' else CLOTH[kind][1]
            p.add(cap(P,(0,0,0),(0,-.17,.01),.056,.050),sl,.02,fur).add(ell(P,(0,-.225,.02),(.057,.06,.06)),mark(c if kind in('badger','goat','hedgehog') else a,fur*.7,(lambda q:sst(-.262,-.274,q[:,1])*sst(.04,.03,np.hypot(q[:,0],q[:,2]-.02)),b,.06)),.03,fur*.7)
    return p.build(2600)
def crowd(kind):
    p=Part((-.22,-.02,-.22),(.22,.82,.24),.011);P=p.P;S=(np.abs(P[0]),P[1],P[2]);w='#ffffff';lt='#ffffff'
    dk=lambda c:c
    p.add(ell(P,(0,.23,0),(.165,.2,.145)),w,.03,.5).add(ell(P,(0,.52,0),(.155,.145,.145)),w,.03,.5).add(cap(S,(.13,.33,.02),(.17,.2,.09),.045,.045),w,.03,.5).add(cap(S,(.075,.08,.02),(.08,.04,.10),.06,.05),w,.03,.5)
    if kind==0:p.add(ell(S,(.11,.655,-.01),(.05,.05,.026)),w,.02,.5)
    if kind==1:p.add(ell(S,(.055,.73,-.02),(.034,.10,.022)),w,.02,.5)
    if kind==2:p.add(cap(S,(.095,.62,.0),(.125,.71,-.01),.045,.008),w,.02,.5)
    p.add(ell(P,(0,.49,.125),(.055,.045,.045)),'#d8d0c4',.02,.3)
    m=p.build(1500);ms=[m]
    for c,r in(((.055,.535,.137),.017),((-.055,.535,.137),.017),((0,.5,.172),.016)):
        G=Grid(tuple(np.array(c)-.03),tuple(np.array(c)+.03),.008);k=mesh(ell((G.x,G.y,G.z),c,(r,r,r)),G,60);ms.append(k+(np.tile(np.append(hexc('#0d0b0b'),0),(len(k[0]),1)).astype(f32),))
    return merge(ms)
if __name__=='__main__':
    only=sys.argv[1:] 
    for kind in COL:
        if only and kind not in only: continue
        g=Glb();p,h,t=head(kind);g.mesh('head',p.build(15000 if kind!='hedgehog' else 22000));g.mesh('face',hardmesh(h,t,kind));b,cl=body(kind);g.mesh('body',b)
        if cl is not None: g.mesh('cloth',cl)
        g.mesh('arm',limb(kind,False));g.mesh('leg',limb(kind,True));g.save(OUT+kind+'.glb')
    if not only or 'crowd' in only:
        g=Glb();[g.mesh('c%d'%i,crowd(i)) for i in range(3)];g.save(OUT+'crowd.glb')
