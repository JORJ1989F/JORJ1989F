# Goose Gate. Produced by Jack Orville Rose Jr. Rafts, pickups, roadside furniture and the five kits of pieces the places are built from.
from kit import *; import plushlib as PL
B={}
def reg(f): B[f.__name__.strip('_')]=f; return f
def tb(m,pts,r,mat,n=8): m.tube(pts,r,mat,n=n); return m
RED=Mat('#c23b2c',.5); WHT=Mat('#f5f5f0',.55); YEL=Mat('#ffd21f',.5); GRN=Mat('#3f6b45',.6); ROPE=Mat('#c9b27a',.9)
def slats(m,c,L,W,n,mat,h=.03,gap=.02,along='x'):
    for i in range(n):
        q=-W/2+(i+.5)*W/n; m.box((c[0]+(0 if along=='x' else q),c[1],c[2]+(q if along=='x' else 0)),(L if along=='x' else W/n-gap,h,W/n-gap if along=='x' else L),mat[i%len(mat)],b=.006,seg=1)
def crate(m,c,d,mat=WOOD):
    x,y,z=c; w,h,l=d; m.box((x,y+.02,z),(w,.03,l),mat,b=.005,seg=1)
    for s in(-1,1): [m.box((x,y+(i+.5)*h/3,z+s*(l/2)),(w,h/3-.012,.018),mat,b=.004,seg=1) or m.box((x+s*(w/2),y+(i+.5)*h/3,z),(.018,h/3-.012,l),mat,b=.004,seg=1) for i in range(3)]; [m.box((x+s*(w/2-.02),y+h/2,z+t*(l/2-.02)),(.03,h,.03),OLDW,b=.004,seg=1) for t in(-1,1)]
# ---------------- rafts: the top is what a goose stands on
@reg
def pallet(m):
    slats(m,(0,.05,0),2.06,.86,6,[WOOD,OLDW,WOOD],.035); [m.box((x,.0,0),(.09,.07,.86),OLDW,b=.008,seg=1) for x in(-.95,-.32,.32,.95)]; [m.lathe([(-.40,.10),(-.38,.115),(.38,.115),(.40,.10),(.40,.001)],Mat(c,.5,.3),'z',(x,-.10,0),16) for x,c in((-.65,'#3f6f8a'),(.65,'#b0402a'))]; [tb(m,[(x,.075,-.45),(x,.075,.45)],.012,ROPE,5) for x in(-.65,.65)]
@reg
def bale(m): 
    m.lathe([(-.42,.001),(-.42,.52),(-.38,.60),(.38,.60),(.42,.52),(.42,.001)],HAY,'z',(0,-.30,0),26); [m.lathe([(z-.012,.605),(z+.012,.605)],Mat('#8a5a2a',.9),'z',(0,-.30,0),26) for z in(-.24,0,.24)]
    m.V=[v*[1.18,.62,1.0]+[0,.02,0] for v in m.V]
@reg
def barrel(m): m.lathe([(-.90,.001),(-.90,.24),(-.86,.27),(-.3,.315),(.3,.315),(.86,.27),(.90,.24),(.90,.001)],Mat('#8b5a2e',.7,0,13),'x',(0,-.10,0),22); [m.lathe([(x-.03,r),(x+.03,r)],IRON,'x',(0,-.10,0),22) for x,r in((-.72,.298),(-.28,.324),(.28,.324),(.72,.298))]; [tb(m,[(-.86,-.10+math.sin(a)*.27,math.cos(a)*.27),(-.3,-.10+math.sin(a)*.317,math.cos(a)*.317),(.3,-.10+math.sin(a)*.317,math.cos(a)*.317),(.86,-.10+math.sin(a)*.27,math.cos(a)*.27)],.004,DARK,4) for a in np.linspace(0,6.283,17)[:-1]]
@reg
def rowboat(m):
    P=[]
    for t in np.linspace(-1,1,21): w=.44*(1-abs(t)**3.2)**.6*(1 if t<0 else 1-.12*t)+.012; P.append([(t*1.36,.13+.05*t*t+ (0 if k in(0,8) else 0)-(.30*(1-abs(k-4)/4)**.55)*(1-.35*t*t) ,w*(k-4)/4*(1 if k in(0,8) else (1-.12*(1-abs(k-4)/4)))) for k in range(9)])
    P=np.array(P); m.grid(P,PAINT(),flip=True); m.grid(P*[.97,1,.93]+[0,.015,0],WOOD); [m.tube([P[i][k]+[0,.01,0] for i in range(21)],.024,WOOD,n=6) for k in(0,8)]; [m.box((x,.06,0),(.15,.03,.76 if abs(x)<.5 else .56),WOOD,b=.006) for x in(-.75,0,.75)]; [tb(m,[(-.25,.15,s*.30),(.35,.17,s*.40)],.016,OLDW,6) for s in(-1,1)]; PL.eye if 0 else 0; m.box((.0,.10,0),(1.3,.02,.52),WOOD,b=.004,seg=1)
@reg
def roof(m): # the top of a drowned van
    ext(m,[(-1.22,-.25),(-1.20,.02),(-1.08,.09),(1.02,.09),(1.12,.04),(1.24,-.25)],.86,PAINT(),b=.05,seg=3); [ext(m,[(x-.25,-.22),(x+.25,-.22),(x+.23,.0),(x-.23,.0)],.012,GLASS,b=.006,z=s*.432) for x in(-.75,-.1,.6) for s in(-1,1)]; [tb(m,[(-1.0,.13,s*.34),(.95,.13,s*.34)],.014,CHROME,6) for s in(-1,1)]; [tb(m,[(x,.13,-.34),(x,.13,.34)],.012,CHROME,6) for x in(-.9,-.3,.3,.85)]
@reg
def door(m): m.box((0,.03,0),(1.86,.07,.80),Mat('#3f7f6a',.55),b=.012); [m.box((x,.068,z),(.62,.014,.26),Mat('#37705d',.55),b=.01) for x in(-.44,.44) for z in(-.18,.18)]; m.ball((.78,.09,.28),.035,CHROME,n=7); m.box((-.05,.075,0),(.20,.012,.05),CHROME,b=.004,seg=1); [m.box((-.80,.05,z),(.10,.05,.10),IRON,b=.006,seg=1) for z in(-.3,.3)]
# ---------------- pickups
@reg
def turnip(m): m.ball((0,.24,0),.20,Mat('#efe4ea',.45),n=12,sc=(1,.92,1)); m.ball((0,.30,0),.195,Mat('#9a4a86',.45),n=12,sc=(1.02,.72,1.02)); tb(m,[(0,.08,0),(.02,.0,.01),(.05,-.05,0)],.03,Mat('#efe4ea',.5),6); [tb(m,[(0,.42,0),(math.cos(a)*.08,.56,math.sin(a)*.08),(math.cos(a)*.20,.62,math.sin(a)*.20)],[.016,.05,.012],Mat('#5f9a3f',.6),6) for a in np.linspace(0,6.283,7)[:-1]]
@reg
def loaf(m): PL.loaf(m,(0,.18,0),.34)
@reg
def bell(m): m.lathe([(0,.21),(.02,.22),(.06,.17),(.20,.125),(.30,.09),(.34,.04),(.345,.001)],Mat('#f0b93a',.2,1),'y',(0,.10,0),22); m.ball((0,.10,0),.05,Mat('#8a6a2a',.3,1),n=7); tb(m,[(-.05,.44,0),(-.05,.50,0),(0,.54,0),(.05,.50,0),(.05,.44,0)],.018,RED,6)
@reg
def milk(m): m.lathe([(0,.001),(0,.10),(.02,.11),(.26,.11),(.34,.05),(.42,.05),(.43,.055),(.44,.001)],Mat('#f7f4ea',.15),'y',(0,.02,0),18); m.lathe([(0,.058),(.05,.058),(.055,.001)],Mat('#3f6f9a',.3,.6),'y',(0,.43,0),14); m.lathe([(0,.114),(.12,.114)],Mat('#3f6f9a',.5),'y',(0,.08,0),18)
@reg
def bread(m): PL.loaf(m,(0,.17,0),.32); 
@reg
def cheese(m): P=[(0,0)]+[(math.cos(a)*.38,math.sin(a)*.38) for a in np.linspace(-.42,.42,8)]; ext(m,P,.20,Mat('#f3c447',.5),b=.012,ax='y',off=(-.2,.13,0)); [m.ball((x,y,z),.035,Mat('#d9a72e',.6),n=6,sc=(1,1,.4)) for x,y,z in((.0,.14,.085),(.10,.10,.13),(-.06,.18,.055))]; ext(m,[(math.cos(a)*.385,math.sin(a)*.385) for a in np.linspace(-.42,.42,8)]+[(math.cos(a)*.36,math.sin(a)*.36) for a in np.linspace(.42,-.42,8)],.205,RED,b=.002,seg=1,ax='y',off=(-.2,.13,0))
@reg
def jam(m): m.lathe([(0,.001),(0,.12),(.02,.14),(.20,.14),(.24,.115),(.28,.115)],Mat('#a3182c',.08),'y',(0,.02,0),18); m.lathe([(0,.17),(-.01,.18),(.03,.128),(.06,.12),(.062,.001)],CLOTH('#ffe14d'),'y',(0,.28,0),18); m.box((.0,.13,.137),(.15,.10,.012),CREAM,b=.003,seg=1); m.box((0,.13,-.137),(.15,.10,.012),CREAM,b=.003,seg=1)
@reg
def carrot(m): 
    for k in range(3): a=(k-1)*.35; d=np.array([math.sin(a),0,math.cos(a)]); m.tube([d*-.18+[0,.10+.04*k,0],d*.0+[0,.10+.04*k,0],d*.32+[0,.08+.02*k,0]],[.07,.062,.008],Mat('#e87a22',.55),n=9); [tb(m,[d*-.18+[0,.10+.04*k,0],d*-.30+[.03*j,.16+.04*k,0],d*-.42+[.07*j,.14+.04*k,0]],[.02,.028,.006],Mat('#4f8a3a',.7),5) for j in(-1,0,1)]
@reg
def eggs(m): m.box((0,.06,0),(.44,.10,.30),Mat('#9aa0a6',.95),b=.02); [m.ball((-.14+i*.14,.14,-.07+k*.14),.062,Mat('#e8c9a0' if (i+k)%2 else '#f3e9d8',.5),n=8,sc=(1,1.25,1)) for i in range(3) for k in range(2)]
@reg
def basket(m): 
    for i in range(7): r=.30+.012*i; m.tube([(math.cos(a)*r,.04+i*.042+.012*math.sin(a*9+i*3.14),math.sin(a)*r*.8) for a in np.linspace(0,6.283,40)],.026,Mat('#b98544' if i%2 else '#a57537',.8),n=5,caps=False)
    m.lathe([(0,.001),(0,.29)],WOOD,'y',(0,.03,0),18,flip=True); tb(m,[(-.36,.30,0),(-.30,.56,0),(0,.68,0),(.30,.56,0),(.36,.30,0)],.028,Mat('#a57537',.8),7); m.ball((0,.24,0),.27,CLOTH('#c23b2c'),n=10,sc=(1,.35,.8))
# ---------------- road furniture
def goosemark(m,c,s,flip=1): # the crossing sign's walking goose, cut from one sheet
    P=[(-.92,.12),(-.62,.30),(-.18,.36),(.18,.30),(.30,.52),(.34,.86),(.46,1.0),(.62,.98),(.72,.90),(.96,.84),(.72,.78),(.60,.70),(.60,.42),(.56,.06),(.38,-.20),(.10,-.32),(.16,-.62),(.34,-.66),(.04,-.68),(-.02,-.33),(-.14,-.33),(-.24,-.58),(-.08,-.66),(-.36,-.62),(-.26,-.31),(-.58,-.16)]
    ext(m,[(x*s*flip,y*s) for x,y in P],.012,Mat('#1a1512',.6),b=.001,seg=1,z=c[2],off=(c[0],c[1],0))
@reg
def crossing(m): # the goose crossing sign: everything in the game's look grows from this
    tb(m,[(0,0,0),(0,1.9,0)],.045,WOOD,8); D=[(0,.62),(.62,0),(0,-.62),(-.62,0)]; ext(m,D,.05,Mat('#1a1512',.5),b=.05,off=(0,1.72,.05),ang=20); ext(m,[(x*.93,y*.93) for x,y in D],.05,Mat('#ffe14d',.45),b=.045,off=(0,1.72,.058),ang=20); goosemark(m,(0,1.68,.092),.36); m.box((0,1.0,.05),(.86,.26,.04),Mat('#1a1512',.6),b=.008); [m.box((x,1.0,.076),(.022,.17,.008),WHT if x<0 else YEL,b=.002,seg=1,rot=(0,0,.06)) for x in(-.33,-.27,-.21,.15,.21,.27,.33)]; m.box((-.27,1.0,.08),(.24,.022,.008),WHT,b=.002,seg=1,rot=(0,0,.5))
@reg
def post(m): m.box((0,.30,0),(.10,.60,.08),WHT,b=.02); m.box((0,.50,.042),(.06,.10,.01),Mat('#ff8a1a',.2,0,0,.5),b=.002,seg=1); m.box((0,.40,0),(.104,.06,.084),DARK,b=.01)
@reg
def cone(m): m.box((0,.02,0),(.34,.04,.34),Mat('#e8651a',.6),b=.02); m.lathe([(0,.13),(.16,.095)],Mat('#e8651a',.55),'y',(0,.03,0),16); m.lathe([(0,.096),(.10,.071)],WHT,'y',(0,.19,0),16); m.lathe([(0,.071),(.14,.04),(.15,.001)],Mat('#e8651a',.55),'y',(0,.29,0),16)
@reg
def lamp(m): m.lathe([(0,.14),(.06,.13),(.10,.07),(.5,.055),(3.4,.035)],IRON,'y',(0,0,0),12); tb(m,[(0,3.35,0),(0,3.62,.12),(0,3.72,.5),(0,3.70,.95)],.032,IRON); ext(m,[(-.09,0),(.09,0),(.06,.07),(-.06,.07)],.42,IRON,b=.02,off=(0,3.66,1.0)); m.box((0,3.655,1.0),(.12,.02,.34),Mat('#ffe2a8',.2,0,5+0),b=.005,seg=1); m.M[-1][:,2]=0; m.M[-1][:,3]=1
@reg
def armco(m): [m.box((x,.22,0),(.07,.44,.09),IRON,b=.008) for x in(-.9,.0,.9)]; P=[(.10,.44),(.06,.40),(.06,.36),(.12,.31),(.06,.26),(.06,.22),(.10,.18)]; m.out([[(x,y,z) for z,y in P] for x in(-1.0,1.0)],STEEL,ce=(0,.3,-.5)); m.out([[(x,y,z-.012) for z,y in P] for x in(-1.0,1.0)],STEEL,inside=True,ce=(0,.3,-.5))
@reg
def jersey(m): ext(m,[(-.24,0),(.24,0),(.24,.07),(.10,.22),(.075,.52),(-.075,.52),(-.10,.22),(-.24,.07)],.98,CONC,b=.02,ax='x'); [m.box((x,.36,s*.09),(.16,.09,.02),Mat('#e8b91f',.5),b=.003,seg=1,rot=(s*-.12,0,.5)) for x in(-.3,0,.3) for s in(-1,1)]
@reg
def barrier(m): m.box((-.46,.34,0),(.16,.68,.26),Mat('#e8b91f',.45),b=.03); m.lathe([(0,.05),(.03,.05),(.09,.035),(.10,.001)],BEACON,'y',(-.46,.68,0),12)
@reg
def arm(m): [m.box((.10+i*.10,0,0),(.10,.075,.04),RED if i%2 else WHT,b=.006,seg=1) for i in range(9)]; m.ball((0,0,0),.07,IRON,n=8)
@reg
def hedge(m): # the clipped core, leaves are added by the game
    m.box((0,.28,0),(1.0,.56,.66),Mat('#2f4a22',.95),b=.10)
@reg
def fence(m): [m.box((x,.30,0),(.08,.62,.08),OLDW,b=.012) for x in(-.95,.0,.95)]; [m.box((0,y,.045),(2.0,.085,.03),WOOD if y>.3 else OLDW,b=.008,rot=(0,0,.01*(1 if y>.3 else -1))) for y in(.20,.42)]
@reg
def gate(m): # the farm's five-bar gate standing open
    [m.box((0,.18+i*.13,0),(1.6,.055,.03),WOOD,b=.006) for i in range(5)]; [m.box((x,.44,0),(.06,.62,.05),OLDW,b=.008) for x in(-.77,.77)]; tb(m,[(-.75,.18,.02),(.75,.70,.02)],.03,WOOD,5); m.box((-.95,.45,0),(.16,.95,.16),OLDW,b=.02)
@reg
def churn(m): m.lathe([(0,.001),(0,.15),(.02,.16),(.34,.16),(.42,.10),(.50,.10),(.51,.12),(.55,.12),(.56,.001)],Mat('#b9bec2',.32,1),'y',(0,0,0),18); [tb(m,[(s*.10,.46,0),(s*.19,.44,0),(s*.17,.34,0)],.012,STEEL,6) for s in(-1,1)]
@reg
def cratec(m): crate(m,(0,0,0),(.62,.30,.44)); [PL.cabbage(m,(-.18+i*.18,.27,-.10+k*.20),.115) for i in range(3) for k in range(2)]
@reg
def cratea(m): crate(m,(0,0,0),(.56,.24,.40)); R=np.random.default_rng(5); [m.ball((-.20+i*.10,.22+.03*R.random(),-.12+k*.12),.062,Mat(['#c23b2c','#d8542e','#b9c04a'][int(R.random()*3)],.4),n=6) for i in range(5) for k in range(3)]
@reg
def barrow(m): wheel(m,.46,.0001,.15,.07,'#c23b2c',6,metal=0); ext(m,[(-.30,.42),(.30,.42),(.20,.20),(-.18,.20)],.46,GRN,b=.02,f=lambda x,y,z:(x,y,z*(.7+.3*(y-.2)/.22))); [tb(m,[(-.75,.36,s*.22),(-.2,.20,s*.18),(.46,.15,s*.05)],.018,WOOD,6) for s in(-1,1)]; [m.ball((-.16+i*.11,.46,-.12+k*.12),.075,Mat('#e0762a',.6),n=6) for i in range(4) for k in range(3)]
@reg
def scarecrow(m): tb(m,[(0,0,0),(0,1.5,0)],.035,OLDW); tb(m,[(0,1.05,-.55),(0,1.05,.55)],.03,OLDW); d=PL.soft([PL.E((0,1.0,0),(.17,.26,.20),'#5a88a8'),PL.C((0,1.05,.1),(0,1.03,.42),.09,.10,'#5a88a8',.05),PL.C((0,1.05,-.1),(0,1.03,-.42),.09,.10,'#5a88a8',.05),PL.E((0,1.42,0),(.16,.17,.16),'#d9c08a',None,.03)],.025,k=12,fur=0,lump=.004); m.merge(d); [m.ball((.145,1.45,s*.06),.022,PL.BTN,n=6) for s in(-1,1)]; m.lathe([(0,.30),(.02,.28),(.03,.14),(.16,.11),(.17,.001)],Mat('#b98d3f',.9,0,14),'y',(0,1.52,0),18); [tb(m,[(0,1.03,s*.50),(.02+i*.02,1.0-.03*abs(i),s*.66)],.010,HAY,4) for s in(-1,1) for i in(-2,-1,0,1,2)]
@reg
def trough(m): ext(m,[(-.62,0),(.62,0),(.66,.30),(-.66,.30)],.42,Mat('#8c9296',.5,.6),b=.02); m.box((0,.285,0),(1.18,.02,.34),Mat('#26424a',.04,0,2),b=.004,seg=1)
# ---------------- ring road
@reg
def gauge(m): m.box((0,.6,0),(.12,1.2,.05),WHT,b=.008); [m.box((0,.1+i*.2,.028),(.12,.10,.006),RED,b=.001,seg=1) for i in range(6)]; m.box((0,1.24,0),(.34,.14,.05),YEL,b=.01)
@reg
def sandbags(m): [m.ball((-.6+i*.3+(.15 if r else 0),.08+r*.13,(k-.5)*.22),.17,Mat('#b59f78' if (i+r)%2 else '#a8916a',.95,0,12),n=8,sc=(1.0,.5,.72)) for r in range(2) for i in range(5-r) for k in range(2 if r==0 else 1)]
@reg
def shelter(m): [tb(m,[(x,0,z),(x,1.35,z)],.028,GRN,6) for x in(-.85,.85) for z in(-.28,.28)]; m.box((0,.75,-.30),(1.7,.95,.015),Mat('#9fb7bd',.06,0,2),b=.002,seg=1); ext(m,[(-.42,1.35),(.42,1.42),(.42,1.47),(-.42,1.40)],1.95,GRN,b=.012,ax='x'); m.box((0,.32,-.12),(1.4,.04,.24),WOOD,b=.008); [m.box((x,.16,-.12),(.05,.32,.2),IRON,b=.006) for x in(-.55,.55)]; tb(m,[(1.15,0,.2),(1.15,1.5,.2)],.025,IRON,6); m.box((1.15,1.42,.2),(.34,.24,.03),RED,b=.01); m.box((1.15,1.42,.218),(.22,.09,.008),WHT,b=.002,seg=1)
@reg
def buoy(m): tb(m,[(0,0,0),(0,.85,0)],.03,WHT,6); m.tube([(math.cos(a)*.17,.72+math.sin(a)*.17,.05) for a in np.linspace(0,6.283,26)],.05,Mat('#e8651a',.5),n=8,caps=False); [m.tube([(math.cos(a+t)*.17,.72+math.sin(a+t)*.17,.05) for t in(-.2,0,.2)],.054,WHT,n=8) for a in(.78,2.35,3.93,5.5)]
@reg
def siren(m): tb(m,[(0,0,0),(0,1.5,0)],.04,IRON); m.lathe([(0,.001),(0,.08),(.10,.09),(.30,.22),(.31,.20),(.10,.06)],Mat('#e8b91f',.4),'x',(.02,1.5,0),18); m.lathe([(0,.07),(.04,.07),(.12,.05),(.13,.001)],BEACON,'y',(0,1.62,0),12)
# ---------------- toll plaza
@reg
def booth(m): m.box((0,.06,0),(.80,.12,.80),CONC,b=.03); m.box((0,.42,0),(.60,.62,.62),PAINT('#ffffff'),b=.03); [m.box((0,.98,s*.30),(.54,.46,.02),GLASS,b=.01) for s in(-1,1)]; [m.box((s*.29,.98,0),(.02,.46,.56),GLASS,b=.01) for s in(-1,1)]; [m.box((x*.29,.98,z*.30),(.04,.50,.04),WHT,b=.006) for x in(-1,1) for z in(-1,1)]; m.box((0,1.26,0),(.94,.09,.94),Mat('#e8b91f',.45),b=.03); [m.box((0,1.26,s*.475),(.8,.05,.01),Mat('#ffd98a',.2,0,0,.8),b=.002,seg=1) for s in(-1,1)]; m.box((0,1.42,0),(.16,.22,.60),DARK,b=.02); [m.box((s*.085,1.42,z),(.006,.10,.12),Mat('#ffb52e',.2,0,0,1),b=.002,seg=1) for s in(-1,1) for z in(-.18,0,.18)]; m.merge(PL.driver('hedgehog'),off=(0,.98,0),sc=(.12,.12,.12))
@reg
def lights(m): tb(m,[(0,0,0),(0,1.9,0)],.04,IRON); m.box((0,1.65,.02),(.20,.56,.16),DARK,b=.03); [m.lathe([(0,.062),(.02,.055),(.03,.001)],Mat(c,.2,0,0,e),'z',(0,1.65+y,.10),14) for y,c,e in((.17,'#ff3020',1),(0,'#5a4310',0),(-.17,'#0f4a22',0))]
@reg
def arrows(m): [tb(m,[(x,0,0),(x,1.0,0)],.03,IRON,6) for x in(-.35,.35)]; m.box((0,1.05,0),(1.0,.46,.08),DARK,b=.02); [m.box((-.26+k*.26+(.07 if j else -.0),1.05+(j-.5)*.13,.045),(.05,.19,.012),Mat('#ffb52e',.2,0,0,1),b=.004,seg=1,rot=(0,0,(-.8 if not j else .8))) for k in range(3) for j in(0,1)]
@reg
def bollard(m): m.lathe([(0,.10),(.40,.085),(.46,.06),(.48,.001)],Mat('#2c2e31',.45,.4),'y',(0,0,0),16); m.lathe([(0,.092),(.05,.091)],YEL,'y',(0,.33,0),16)
@reg
def bin(m): m.lathe([(0,.001),(0,.14),(.42,.17),(.43,.185),(.47,.185),(.56,.10),(.57,.001)],GRN,'y',(0,0,0),18); [m.box((math.cos(a)*.162,.22,math.sin(a)*.162),(.014,.36,.02),Mat('#2f5236',.6),b=.003,seg=1,rot=(0,-a,0)) for a in np.linspace(0,6.283,13)[:-1]]
# ---------------- night highway
@reg
def bank(m): R=np.random.default_rng(3); m.merge(PL.soft([PL.E((x,.02,.08*math.sin(x*3)),(.55,.26+.10*R.random(),.36),'#eef3fa',None,.20) for x in np.linspace(-1.6,1.6,7)],.06,k=0,fur=0,lump=.03,rough=.75))
@reg
def snowgoose(m): W=Mat('#f2f6fb',.75); m.ball((0,.24,0),.30,W,n=14,sc=(1.2,.82,1)); m.ball((.14,.60,0),.17,W,n=12); m.tube([(.12,.36,0),(.16,.55,0)],.13,W); m.tube([(.28,.60,0),(.46,.57,0)],[.05,.012],Mat('#e87a22',.6),n=8); [m.ball((.25,.66,s*.09),.022,DARK,n=6) for s in(-1,1)]; m.tube([(math.cos(a)*.16+.13,.47,math.sin(a)*.16) for a in np.linspace(0,6.283,20)],.045,CLOTH('#c23b2c'),n=7,caps=False); m.box((.24,.36,.12),(.05,.22,.07),CLOTH('#c23b2c'),b=.01); [tb(m,[(-.05,.34,s*.24),(-.15,.46,s*.52)],.013,OLDW,5) for s in(-1,1)]
@reg
def saltbin(m): m.box((0,.20,0),(.62,.40,.44),Mat('#e8b91f',.45),b=.03); m.box((0,.43,0),(.66,.08,.48),Mat('#d8a814',.45),b=.03,rot=(.08,0,0)); m.ball((0,.50,0),.30,Mat('#f2f6fb',.75),n=9,sc=(1.05,.25,.7)); m.box((0,.22,.225),(.30,.14,.01),DARK,b=.003,seg=1)
@reg
def lantern(m): m.lathe([(0,.10),(.03,.10),(.04,.07)],IRON,'y',(0,0,0),12); m.lathe([(0,.06),(.10,.075),(.20,.06)],Mat('#ffc46a',.15,0,0,1),'y',(0,.04,0),12); [tb(m,[(math.cos(a)*.08,.04,math.sin(a)*.08),(math.cos(a)*.08,.25,math.sin(a)*.08)],.008,IRON,4) for a in np.linspace(0,6.283,5)[:-1]]; m.lathe([(0,.10),(.06,.04),(.07,.001)],IRON,'y',(0,.24,0),12); tb(m,[(-.06,.28,0),(-.05,.36,0),(.05,.36,0),(.06,.28,0)],.008,IRON,4)
@reg
def snowpole(m): [m.lathe([(0,.035),(.25,.035)],RED if i%2 else WHT,'y',(0,i*.25,0),10) for i in range(6)]; m.ball((0,1.5,0),.045,Mat('#f2f6fb',.7),n=6)
# ---------------- the market
def stall(m,c1,c2,goods):
    [tb(m,[(x,0,z),(x,1.30+(0 if z>0 else .28),z)],.028,WOOD,6) for x in(-.95,.95) for z in(-.42,.42)]
    for i in range(10): x=-1.0+(i+.5)*.21; c=CLOTH(c1 if i%2 else c2); m.out([[(x+dx,1.60-.30*t-.05*math.sin(t*3.14),-.50+1.12*t) for dx in(-.105,.105)] for t in np.linspace(0,1,7)],c,ce=(x,0,0)); m.out([[(x+dx,1.29-.15*t-(.045 if t==1 and abs(dx)<.05 else 0),.622) for dx in(-.105,-.05,0,.05,.105)] for t in(0,1)],c,ce=(x,1.2,0)); m.out([[(x+dx,1.59-.30*t-.05*math.sin(t*3.14),-.50+1.12*t) for dx in(-.105,.105)] for t in np.linspace(0,1,7)],c,inside=True,ce=(x,0,0))
    m.box((0,.55,.05),(1.96,.05,.86),WOOD,b=.008); [m.box((-.98+(i+.5)*.196,.28,.46),(.185,.52,.02),[WOOD,OLDW][i%2],b=.004,seg=1) for i in range(10)]; goods(m)
def gbread(m): [PL.loaf(m,(-.72+i*.36,.66,.32-(k)*.30),.17) for i in range(5) for k in range(2)]; [m.ball((-.75+i*.25,.62,-.24),.09,Mat('#c98440',.6),n=7,sc=(1,.7,1)) for i in range(7)]
def gveg(m):
    cols=['#d8542e','#e8b93a','#79a043','#9a4a86','#e0762a','#c23b2c']
    for i in range(6): x=-.80+i*.32; m.box((x,.61,.12),(.29,.08,.62),OLDW,b=.006,seg=1); [m.ball((x-.07+a*.14,.68,-.10+b*.13),.066,Mat(cols[i],.5),n=6) for a in range(2) for b in range(4)] if i!=2 else [PL.cabbage(m,(x,.70,-.06+b*.2),.10) for b in range(3)]
def gfish(m): m.box((0,.60,.08),(1.8,.06,.74),Mat('#dfe9ee',.25),b=.02); [m.ball((-.75+i*.25,.655,-.12+k*.22),.12,Mat(['#8fa8b5','#c98a7a','#7f98a8'][(i+k)%3],.22,.3),n=8,sc=(.75,.28,.30)) for i in range(7) for k in range(3)]; [m.ball((-.8+i*.2,.645,.36),.05,Mat('#eef6fa',.1),n=4) for i in range(9)]
@reg
def stall1(m): stall(m,'#c23b2c','#f5f5f0',gbread)
@reg
def stall2(m): stall(m,'#ffe14d','#f5f5f0',gveg)
@reg
def stall3(m): stall(m,'#3f7f86','#f5f5f0',gfish)
@reg
def flowers(m): [m.lathe([(0,.10),(.26,.14),(.27,.12)],Mat('#8c9296',.4,.9),'y',(x,0,z),14) for x,z in((-.2,0),(.12,.10),(.1,-.2))]; R=np.random.default_rng(6); [(lambda a,r,h:(tb(m,[(cx,.2,cz),(cx+math.cos(a)*r,h,cz+math.sin(a)*r)],.007,GRN,4),m.ball((cx+math.cos(a)*r,h+.02,cz+math.sin(a)*r),.05,Mat(c,.8),n=5)))(R.random()*6.28,.04+.12*R.random(),.40+.18*R.random()) for (cx,cz),c in(((-.2,0),'#e98aa0'),((.12,.1),'#ffe14d'),((.1,-.2),'#f5f5f0')) for _ in range(12)]
@reg
def wheel1(m): [m.lathe([(0,.001),(0,.24),(.02,.25),(.12,.25),(.14,.24),(.14,.001)],Mat(c,.55),'y',(x,y,z),20) for c,x,y,z in(('#f3c447',0,0,0),('#e0a63a',.03,.145,.02),('#d8542e',-.02,.29,0))]
@reg
def bigloaf(m): m.box((0,.35,0),(1.5,.70,.9),WOOD,b=.03); m.box((0,.72,0),(1.6,.06,1.0),CREAM,b=.015); PL.loaf(m,(0,1.10,0),.72); [m.box((-.6+i*.24,.35,.456),(.18,.50,.01),CREAM if i%2 else YEL,b=.004,seg=1) for i in range(6)]
@reg
def arch_(m): # the market gate
    for s in(-1,1): m.box((s*2.3,1.1,0),(.44,2.2,.44),Mat('#b0644a',.9,0,15),b=.02); m.box((s*2.3,.10,0),(.56,.2,.56),CONC,b=.02); m.box((s*2.3,2.26,0),(.58,.14,.58),CONC,b=.03); m.ball((s*2.3,2.50,0),.20,CONC,n=12)
    P=[(math.cos(a)*2.12,2.0+math.sin(a)*.75,0) for a in np.linspace(3.14,0,23)]; tb(m,P,.05,IRON,8); tb(m,[(x*.92,y-.24,z) for x,y,z in P],.04,IRON,8); m.box((0,2.52,.06),(2.3,.50,.06),Mat('#1a1512',.6),b=.02); m.box((0,2.52,.095),(2.18,.40,.01),YEL,b=.004); goosemark(m,(-.75,2.50,.11),.17); goosemark(m,(.75,2.50,.11),.17,-1); PL.loaf(m,(0,2.52,.11),.26,flat=1)
@reg
def tumbrel(m): m.box((0,0,0),(.01,.01,.01),IRON,b=.001)
if __name__=='__main__':
    w=sys.argv[1:] or [k for k in B if k!='tumbrel']; pk=Pack()
    for n in w: m=Mesh(); B[n](m); f=sum(len(q) for q in m.F); put(pk,n,m,(1 if f<16000 else 16000/f,),rays=22,dist=.4,floor=None if n in('pallet','bale','barrel','rowboat','roof','door','arm') else 0.)
    pk.save(os.environ.get('OUT','/home/claude/gg/game/public/models/')+('props.bin' if not sys.argv[1:] else 'test.bin'))
