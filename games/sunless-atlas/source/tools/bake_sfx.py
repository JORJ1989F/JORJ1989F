# Sunless Atlas. Produced by Jack Orville Rose Jr. Makes every sound effect: some from public-domain recordings, most drawn from scratch.
import sys; sys.argv.append('sfx')
from bake_audio import *
import json
K='/home/claude/work/gse/package/public/sounds/'; A='/home/claude/work/lark/a/amb/'; S={}; rng=np.random.RandomState(9)
def T(d): return np.arange(int(d*SR))/SR
def st(x): return (x[:,None].repeat(2,1) if x.ndim==1 else x).astype(np.float32)
def env(t,a,d): return np.minimum(1,t/max(a,1e-4))*np.exp(-np.maximum(0,t-a)*d)
def tone(f,d,a=.003,k=8,h=((1,1),),b=None): t=T(d); f=f if np.isscalar(f) else f(t); ph=2*np.pi*(np.cumsum(np.full(len(t),f) if np.isscalar(f) else f)/SR); return sum(g*np.sin(ph*m)*np.exp(-t*k*(m**.6-1)) for m,g in h)*env(t,a,k)
def nz(d,lo,hi,a=.002,k=10): t=T(d); return bp(rng.randn(len(t)),lo,min(hi,20000))*env(t,a,k)
def sweep(d,f0_,f1,a,k,q=.5): t=T(d); n=rng.randn(len(t)); o=np.zeros(len(t)); m=12; 
def whoosh(d,lo,hi,g=1): t=T(d); n=rng.randn(len(t)); e=np.sin(np.pi*np.minimum(1,t/d))**1.6; u=t/d; a=bp(n,lo,lo*2.2); b=bp(n,hi*.6,hi); return (a*(1-u)+b*u)*e*g
def mix(*p):
    n=max(int(o*SR)+len(x) for o,x in p); y=np.zeros((n,2),np.float32)
    for o,x in p: i=int(o*SR); x=st(x); y[i:i+len(x)]+=x
    return y
def rec(p,g=1,d=None,r=1): x=load(p); a=np.abs(x).max(1); i=np.argmax(a>a.max()*.03); x=x[max(0,i-60):]; x=x[:int(d*SR)] if d else x; x=resample_poly(x,int(100),int(100*r),axis=0) if r!=1 else x; return x/(np.abs(x).max()+1e-6)*g
def put(n,x,v=.8,rev=0,ir=None):
    x=st(x); 
    if rev: x=np.concatenate([x,np.zeros((int(1.4*SR),2),np.float32)]); x=x+fftconvolve(x,ir if ir is not None else RV,axes=0)[:len(x)]*rev
    e=np.abs(x).max(1); j=len(e)-np.argmax(e[::-1]>e.max()*.004); x=x[:j]; f=min(400,len(x)//3); x[-f:]*=np.linspace(1,0,f)[:,None]; S.setdefault(n,[]).append(x/np.abs(x).max()*v)
RV=cave(1.6,5200,.012); BELL=((1,1),(2.0,.5),(2.76,.35),(4.07,.2),(5.4,.14),(8.2,.06))
im=K+'impact-sounds/'; rp=K+'rpg-audio/'
for s,p in (('rock','footstep_concrete'),('grass','footstep_grass'),('milk','footstep_snow')):
    for i in range(4): put('step_'+s,rec(im+f'{p}_00{i}.mp3'),.5)
g=load(A+'step-gravel.mp3'); q=np.abs(g).max(1); w=load(A+'step-water.mp3')
for i in range(4): put('step_sand',mix((0,rec(im+f'footstep_snow_00{i}.mp3',.5)),(0,nz(.12,1800,7000,.01,30)*.25)),.42); put('step_crys',mix((0,rec(im+f'footstep_concrete_00{i}.mp3',.7)),(0,rec(im+f'impactGlass_light_00{i}.mp3',.22,.18))),.5)
for i in range(4): put('jump',mix((0,whoosh(.20,350,1700+i*150,.8)),(0,rec(rp+f'cloth{i%4+1}.mp3',.35,.25)),(0,tone(lambda t:260+i*14+900*t,.12,.004,22)*.25)),.45)
for i in range(4): put('land',mix((0,rec(im+f'impactSoft_medium_00{i}.mp3',.9)),(0,tone(lambda t:120*np.exp(-t*14)+42,.16,.002,22)*.7)),.55)
for i in range(3): put('landhard',mix((0,rec(im+f'impactSoft_heavy_00{i}.mp3',1)),(0,tone(lambda t:150*np.exp(-t*12)+36,.3,.002,13)*.9),(.02,nz(.25,300,2400,.01,16)*.3)),.75)
for i in range(4): f=1318.5*2**([0,2,4,7][i]/12); put('glint',mix((0,tone(f,.5,.002,10,BELL)*.6),(.055,tone(f*1.5,.6,.002,9,BELL)*.5)),.36,.25)
put('fossil',mix(*[(i*.085,tone(587.3*2**(n/12),1.3,.003,4.5,BELL)*.5) for i,n in enumerate((0,4,7,11,14))]),.62,.5); put('item',mix(*[(i*.1,tone(784*2**(n/12),.8,.003,6,BELL)*.5) for i,n in enumerate((0,5,9))]),.55,.4); put('wish',mix(*[(i*.13,tone(523.25*2**(n/12),1.5,.004,3.6,BELL)*.5) for i,n in enumerate((0,4,7,12,16,12,19))]),.62,.5); put('loop',mix(*[(i*.05,tone(660*2**(n/12),.9,.003,5,BELL)*.5) for i,n in enumerate((0,3,7,10,12,15,19))]),.6,.4)
for i in range(2): put('knot',mix((0,rec(rp+f'handleSmallLeather{"" if i==0 else 2}.mp3',.6,.4)),(.08,tone(440*2**(i*2/12),1.6,.003,3,BELL)*.55),(.2,tone(659.3*2**(i*2/12),1.6,.003,3,BELL)*.5)),.6,.5)
for i in range(3): put('ring',mix((0,rec(im+f'impactMetal_light_00{i}.mp3',.7,.4)),(.01,rec(rp+'drawKnife1.mp3',.2,.3)),(0,tone(880+i*40,.5,.002,9,BELL)*.25)),.45,.2)
for i in range(3): put('letgo',whoosh(.28,500,2600+i*200),.36)
put('seed',mix((0,whoosh(.6,700,4200,.6)),(.05,tone(lambda t:500+260*t,.7,.08,4)*.18),(.1,tone(lambda t:752+390*t,.7,.08,4)*.12)),.42,.4); put('seedgo',whoosh(.35,900,3400),.34)
for i in range(3): put('splash',mix((0,nz(.5,500,7000,.006,8)*.9),(0,tone(lambda t:380*np.exp(-t*9)+90,.25,.003,14)*.6),*[(.08+rng.rand()*.35,tone(lambda t,f=rng.uniform(500,1500):f*(1+.6*t*8),.08,.004,45)*.3) for _ in range(9)]),.6,.25); put('stroke',mix((0,nz(.32,250,1800,.05,9)*.7),*[(rng.rand()*.2,tone(lambda t,f=rng.uniform(350,900):f*(1+t*7),.07,.005,45)*.3) for _ in range(5)]),.36)
for i in range(4): put('bop',mix((0,rec(im+f'impactPunch_medium_00{i}.mp3',.7)),(.0,tone(lambda t,b=620+i*70:b+700*np.sin(t*34)*np.exp(-t*9),.24,.004,13,((1,1),(2,.3)))*.5),(.05,rec(rp+f'cloth{i%4+1}.mp3',.3,.3))),.62)
for i in range(2): put('caught',mix((0,rec(im+f'impactSoft_heavy_00{i+2}.mp3',.8)),(.02,tone(lambda t:520*np.exp(-t*5)+120,.4,.004,7,((1,1),(3,.2)))*.4)),.6)
t=T(.75); put('reel',(np.sin(2*np.pi*np.cumsum(180+520*t/.75)/SR)*.18+bp(rng.randn(len(t)),1500,6000)*(.5+.5*np.sign(np.sin(2*np.pi*np.cumsum(22+50*t)/SR)))*.4)*np.minimum(1,(.75-t)*9)*np.minimum(1,t*40),.42)
put('slack',mix((0,rec(im+'impactSoft_heavy_001.mp3',.6)),(.02,tone(lambda t:330+500*t,.5,.01,6,((1,1),(2,.4)))*.4),(.1,tone(880,.8,.003,5,BELL)*.3)),.55,.3)
for i in range(3): put('crack',mix((0,rec(im+f'impactMining_00{i}.mp3',.6,.3)),(.05,nz(.3,900,6000,.005,18)*.4)),.42); put('crumble',mix((0,rec(im+f'impactMining_00{i+2}.mp3',.8,.5,1.0)),*[(rng.rand()*.4,rec(im+f'impactGeneric_light_00{j%5}.mp3',.35,.2)) for j in range(6)],(0,nz(.6,150,1400,.01,8)*.5)),.55,.2)
for i,f in enumerate((587.3,783.99)): put('swap'+'ab'[i],mix((0,tone(f*2,.28,.001,14,BELL)*.5),(.012,tone(f*3,.2,.001,20)*.2)),.15)
for i in range(3): put('milk',tone(lambda t,b=190+i*18:b*(1+1.7*np.exp(-((t-.06)/.05)**2))+130*np.sin(t*60)*np.exp(-t*12),.34,.006,8,((1,1),(2,.35))),.55,.12)
put('tide',mix((0,tone(174.6,4,.003,1.1,((1,1),(2.0,.8),(2.4,.5),(3,.4),(4.5,.3),(5.3,.2),(8.1,.08)))),(0,rec(im+'impactBell_heavy_002.mp3',.4,1.5)),(.2,nz(2.4,120,900,.8,1.6)*.35)),.72,.5); put('echo',mix(*[(i*.02,tone(523.25*2**(n/12),2.6,.004,1.7,((1,1),(2.01,.4),(3.02,.2),(5.1,.1)))*.4) for i,n in enumerate((0,7,12,19))]),.55,.9,cave(3.2,6000)); put('echoend',tone(lambda t:660*np.exp(-t*.9),.7,.05,5)*.4,.22,.5); put('gate',mix((0,rec(rp+'doorOpen_1.mp3',.7)),(0,nz(1.3,90,600,.1,2.2)*.6),(.9,rec(im+'impactWood_heavy_001.mp3',.7))),.6,.3)
for i in range(2): put('throw',whoosh(.24,400,2200+i*400),.36)
put('sting',mix((0,whoosh(.16,900,5200)),(.08,rec(im+'impactGeneric_light_002.mp3',.4,.15))),.42); put('rustle',nz(.4,1500,9000,.12,7),.36)
for i in range(3): put('slam',mix((0,rec(im+f'impactSoft_heavy_00{i}.mp3',.8,None,1.0)),(0,tone(lambda t:95*np.exp(-t*7)+30,.8,.002,5)*1.1),(0,nz(.7,80,1200,.004,7)*.6),(.05,rec(im+f'impactMining_00{i}.mp3',.4))),.9,.3)
for i in range(2): put('bosshit',mix((0,rec(im+f'impactPunch_heavy_00{i}.mp3',.9)),(0,tone(lambda t:760*np.exp(-t*3.2)+130+60*np.sin(t*50),.7,.004,5,((1,1),(2,.4),(3,.2)))*.6),(.05,rec(rp+'cloth2.mp3',.4))),.85,.25)
put('bossdown',mix((0,tone(lambda t:420*np.exp(-t*1.3)+60,1.8,.01,1.8,((1,1),(2,.4),(3,.25)))*.6),(1.2,rec(im+'impactSoft_heavy_004.mp3',1)),(1.2,tone(lambda t:80*np.exp(-t*5)+28,.9,.002,4)),*[(1.35+i*.07,tone(587.3*2**(n/12),1.4,.003,4,BELL)*.35) for i,n in enumerate((0,4,7,12,16))]),.85,.4)
def growl(f,d,k,w=5,h=((1,1),(2,.7),(3,.5),(4,.32),(5,.2))): t=T(d); m=1+.12*np.sin(2*np.pi*w*t); return tone(lambda q:f*(1+.35*np.sin(np.pi*np.minimum(1,q/d)))*m[:len(q)],d,.06,k,h)*(1+.5*np.sin(2*np.pi*23*t))
for n,f in (('burrow',150),('chandelier',420),('undertow',110),('choir',300),('umber',84)): put('cry_'+n,mix((0,growl(f,.95,2.4))),.55,.45); put('cry_'+n,mix((0,growl(f*1.18,.6,3.4,8))),.5,.45)
for i in range(3): put('sing',mix(*[(0,tone(293.66*2**((n+i*2)/12),.7,.05,3.6,((1,1),(2,.5),(3,.35),(4,.15)))*.35) for n in (0,3,7)]),.5,.7)
for i in range(2): put('spit',mix((0,tone(lambda t:260+900*t,.2,.01,14)*.6),(.02,nz(.2,300,2600,.01,16)*.4)),.5,.2)
put('erase',mix(*[(i*.16,nz(.17,1600,7000,.04,10)*(.8 if i%2 else .6)) for i in range(5)]),.5); put('bigsplash',mix((0,nz(1.1,200,6000,.01,4.4)),(0,tone(lambda t:150*np.exp(-t*4)+40,.7,.004,5)*.9),*[(.2+rng.rand()*.7,tone(lambda t,f=rng.uniform(400,1200):f*(1+5*t),.08,.004,40)*.25) for _ in range(16)]),.85,.35); put('shotend',mix((0,rec(im+'impactGeneric_light_001.mp3',.5,.25))),.32); put('fan',mix(*[(i*.03,rec(im+f'impactGlass_medium_00{i}.mp3',.5,.5)) for i in range(4)]),.55,.3)
put('clear',mix(*[(i*.09,tone(440*2**(n/12),2.2,.003,2.6,BELL)*.45) for i,n in enumerate((0,5,9,12,17,21))]),.62,.5); put('warn',mix((0,tone(110,1.6,.01,2,((1,1),(2,.6),(3,.4),(4,.3)))),(.3,tone(104,1.4,.01,2,((1,1),(2,.6),(3,.4))))),.6,.5); put('collapse',mix((0,nz(2.4,40,700,.05,1.5)),(0,tone(lambda t:60*np.exp(-t)+26,2,.01,1.6)),*[(rng.rand()*1.6,rec(im+f'impactMining_00{j%5}.mp3',.5)) for j in range(9)]),.85,.4)
for i in range(3): put('beat',mix((0,tone(lambda t:92*np.exp(-t*9)+34,.4,.002,8)),(0,rec(im+f'impactMining_00{i}.mp3',.35,.3))),.5,.15); put('woof',mix((0,tone(lambda t,b=430+i*50:b*(1.1-1.5*t)+90*np.sin(t*70),.17,.012,12,((1,1),(2,.7),(3,.5),(4,.35),(5,.2)))),(0,nz(.1,700,3200,.01,30)*.4)),.5,.12)
put('hover',tone(1244,.05,.001,60)*.5,.12); put('press',mix((0,rec(rp+'handleSmallLeather.mp3',.35,.2)),(.02,tone(587.3,.35,.002,12,BELL)*.5),(.06,tone(880,.35,.002,12,BELL)*.4)),.34); put('back',mix((0,tone(659,.25,.002,14,BELL)*.5),(.06,tone(494,.3,.002,12,BELL)*.45)),.28); put('page',rec(rp+'bookFlip2.mp3'),.4); put('ink',nz(.28,2400,9000,.06,11),.2); put('start',mix(*[(i*.07,tone(293.66*2**(n/12),2.4,.003,2.2,BELL)*.45) for i,n in enumerate((0,7,12,16,19,24))]),.6,.6)
def loop(n,p,d,v,lo=None):
    x=load(p); x=x[int(1.5*SR):]; x=x[:int((d+1.5)*SR)]; f=int(1.5*SR); y=x[:-f].copy(); w=np.linspace(0,1,f)[:,None]; y[:f]=x[:f]*np.sqrt(w)+x[-f:]*np.sqrt(1-w); y=lp(y,lo) if lo else y; y=y/np.abs(y).max()*v; pad=int(.25*SR); mp3('amb_'+n,np.concatenate([y[-pad:],y,y[:pad]]).astype(np.float32),'72k'); LOOP['amb_'+n]=[.125,len(y)/SR]
import subprocess as sp
for n,p,d,v,lo in (('drips','drips',14,.6,None),('stream','stream',12,.45,None),('wind','wind-open',14,.5,1800),('birds','birds-wood',14,.4,None),('fire','fire',12,.4,None)): loop(n,A+p+'.mp3',d,v,lo)
t=T(8+1.5); r=lp(rng.randn(len(t),2),120)*(1+.5*np.sin(t*2.1))[:,None]; f=int(1.5*SR); y=r[:-f].copy(); w=np.linspace(0,1,f)[:,None]; y[:f]=r[:f]*np.sqrt(w)+r[-f:]*np.sqrt(1-w); y=y/np.abs(y).max()*.8; pad=int(.25*SR); mp3('amb_rumble',np.concatenate([y[-pad:],y,y[:pad]]).astype(np.float32),'72k'); LOOP['amb_rumble']=[.125,len(y)/SR]
ix={}; parts=[]; at=.2; parts.append(np.zeros((int(.2*SR),2),np.float32))
for n,L in S.items():
    ix[n]=[]
    for x in L: ix[n].append([round(at,4),round(len(x)/SR,4)]); parts+= [x.astype(np.float32),np.zeros((int(.12*SR),2),np.float32)]; at+=len(x)/SR+int(.12*SR)/SR
mp3('sfx',np.concatenate(parts),'128k'); o=json.load(open(OUT+'loops.json')); o.update(LOOP); json.dump(o,open(OUT+'loops.json','w')); json.dump(ix,open(OUT+'sfx.json','w')); print(len(S),'sounds',sum(map(len,S.values())),'takes',round(at),'s')
