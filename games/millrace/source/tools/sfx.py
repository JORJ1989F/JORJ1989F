# Millrace. Produced by Jack Orville Rose Jr. Every short sound, packed end to end in one file: CC0 percussion (VSCO 2 CE) and hand-built synthesis.
import numpy as np, soundfile as sf, glob, os, subprocess, json
from scipy.signal import butter, sosfilt, resample_poly
SR=44100; V='/home/claude/vsco/Percussion/';  r=np.random.default_rng(11)
T=lambda d:np.arange(int(d*SR))/SR
def bp(x,a,b,o=2): return sosfilt(butter(o,[a,min(b,21000)],'band',fs=SR,output='sos'),x)
def lp(x,a,o=2): return sosfilt(butter(o,a,'low',fs=SR,output='sos'),x)
def hp(x,a,o=2): return sosfilt(butter(o,a,'high',fs=SR,output='sos'),x)
N=lambda d:r.normal(size=int(d*SR))
E=lambda d,k,a=.002:np.minimum(1,T(d)/a)*np.exp(-T(d)*k)
def modes(d,F,D,A): t=T(d); return sum(a*np.sin(2*np.pi*f*t+r.random()*6)*np.exp(-t*k) for f,k,a in zip(F,D,A))
def smp(p,rate=1.,d=None,i=0):
    x,q=sf.read(sorted(glob.glob(V+p))[i],dtype='float32',always_2d=True); x=x.mean(1); m=np.abs(x); x=x[max(0,np.argmax(m>.02*m.max())-40):]; k=np.arange(0,len(x)-1,rate*q/SR); x=np.interp(k,np.arange(len(x)),x)
    if d: x=x[:int(d*SR)]; f=min(len(x),int(.05*SR)); x[-f:]*=np.linspace(1,0,f)
    return x/np.abs(x).max()
def add(*L):
    n=max(len(x)+int(o*SR) for x,o,_ in L); y=np.zeros(n)
    for x,o,g in L: i=int(o*SR); y[i:i+len(x)]+=x*g
    return y
wood=lambda f,d=.25,k=26:modes(d,[f,f*2.42,f*4.1,f*6.3],[k,k*1.6,k*2.4,k*3.5],[1,.5,.28,.14])+bp(N(d),800,6000)*E(d,120)*.35
metal=lambda f,d=.7,k=6:modes(d,[f,f*1.51,f*2.31,f*3.17,f*4.41,f*5.6],[k,k*1.3,k*1.7,k*2.2,k*3,k*4],[1,.7,.55,.4,.3,.2])+hp(N(d),3000)*E(d,90)*.4
glass=lambda f,d=.5,k=9:modes(d,[f,f*2.6,f*4.9,f*7.7],[k,k*1.5,k*2.2,k*3],[1,.6,.35,.2])
boomy=lambda f,d,k:np.sin(2*np.pi*(f*T(d)+f*1.6*(1-np.exp(-T(d)*16))/16))*E(d,k)
Z={}
def put(n,x,g=.8): x=np.nan_to_num(np.asarray(x,float)); f=min(len(x),int(.012*SR)); x[-f:]*=np.linspace(1,0,f); x=x-np.mean(x); Z.setdefault(n,[]).append(np.tanh(x/np.abs(x).max()*1.15)*g)
sw=lambda d,a,b,p=1:np.sin(2*np.pi*np.cumsum(a+(b-a)*(T(d)/d)**p)/SR)
gl=lambda k=1,i=1,d=1.2:smp('Glock/*',k,d,i)
put('tap',add((wood(1250,.05,90),0,.7),(bp(N(.03),2000,8000)*E(.03,120),0,.4)),.35); put('ok',add((metal(880,.22,22),0,.6),(wood(700,.08,60),0,.8)),.5); put('clack',add((metal(1500,.10,45),0,.6),(wood(520,.07,60),0,.9)),.55); put('clack',add((metal(1320,.10,45),0,.6),(wood(470,.07,60),0,.9)),.55)
put('coil',add((np.sign(np.sin(2*np.pi*100*T(.22)))*E(.22,14)*.4,0,1),(metal(700,.12,30),0,.6),(bp(N(.1),1500,7000)*E(.1,40),0,.5)),.5); put('solve',add(*[(gl(k),i*.10,.8) for i,k in enumerate((1,1.26,1.5,2))],(metal(260,.5,8),.30,.35)),.62); put('bell',add((gl(1.5),0,1),(metal(1760,1.1,4),0,.35)),.5); put('part',add((smp('Ratchet1-Crank*',1.2,.5),0,.5),*[(gl(k),.05+i*.075,.8) for i,k in enumerate((1.5,1.89,2.25))]),.6); put('cap',add((metal(2400,.35,13),0,1),(metal(3150,.3,15),.05,.6)),.42)
put('door',add((lp(N(1.5),240)*np.interp(T(1.5),[0,.1,1.2,1.5],[0,1,.8,0]),0,1),(smp('Ratchet1-Crank*',.7,1.2),0,.55),(metal(190,.8,7),0,.6),(boomy(70,.4,12),1.18,1),(metal(240,.6,9),1.18,.6)),.72); put('fit',add((metal(620,.25,18),0,.8),(smp('Ratchet1-Crank*',1.5,.35),.03,.8),(wood(300,.08,40),0,.6)),.6); put('throw',bp(N(.22),500,3500)*np.interp(T(.22),[0,.06,.22],[0,1,0]),.35); put('tink',metal(3300,.22,20),.3); put('tink',metal(2900,.2,22),.3); put('paper',bp(N(.35),1500,9000)*np.interp(T(.35),[0,.05,.12,.2,.35],[0,1,.3,.8,0]),.35)
for i in range(4): f=r.uniform(.85,1.15); put('step',add((lp(N(.10),700*f)*E(.10,45),0,1),(bp(N(.05),900,3800)*E(.05,80),0,.22),(boomy(95*f,.07,50),0,.6)),.42)
put('hop',sw(.13,240,430)*E(.13,14),.28); put('land',add((boomy(80,.22,20),0,1),(lp(N(.18),900)*E(.18,24),0,.7)),.55); put('tick',metal(2100,.06,60),.25); put('tick',metal(2350,.06,60),.25)
def caw(d,f): t=T(d); p=2*np.pi*np.cumsum(f*(1+.25*np.sin(np.pi*t/d))*(1+.05*np.sin(2*np.pi*38*t)))/SR; x=np.sign(np.sin(p))*.5+np.sin(p*2.01)*.4+N(d)*.35; return bp(x,900,3600)*np.interp(t,[0,.02,d*.7,d],[0,1,.8,0])
put('caw',add((caw(.22,640),0,1),(caw(.30,560),.27,1),(smp('Ratchet1-Crank*',1.8,.5),0,.25)),.5)
def mum(f,seed,n,spd=.115): # plush voices: a hummed murmur, no words
    q=np.random.default_rng(seed); L=[]; t0=0
    for i in range(n): d=spd*q.uniform(.8,1.5); t=T(d); p=2*np.pi*np.cumsum(f*q.uniform(.86,1.2)*(1+.10*np.sin(np.pi*t/d)))/SR; x=sum(np.sin(p*k)/k**1.25 for k in range(1,12)); a=q.choice([520,680,820,430]); x=bp(x,a*.7,a*1.4,1)*1.4+bp(x,a*2.2,a*3.2,1)*.5+lp(x,300)*.4; L.append((x*np.interp(t,[0,.02,d*.75,d],[0,1,.9,0]),t0,q.uniform(.7,1))); t0+=d*q.uniform(.85,1.05)
    return add(*L)
for i in range(3): put('voice_juno',mum(285,11+i,6),.5); put('voice_pike',mum(218,31+i,7,.10),.5); put('voice_fenn',mum(128,51+i,5,.16),.55)
put('count',add((metal(660,.35,12),0,1),(sw(.3,660,660)*E(.3,9),0,.6)),.6); put('go',add((metal(990,.7,6),0,1),(sw(.7,990,990)*E(.7,5),0,.7),(metal(1320,.6,7),0,.5)),.65); put('lap',add((gl(1.5),0,.8),(gl(2),.11,.8)),.5); put('ring',add((gl(1.5,1,.7),0,.8),(gl(2.25,1,.7),.06,.8)),.5); put('miss',add((sw(.4,300,150)*E(.4,5),0,1),(wood(180,.2,20),0,.6)),.5)
put('crash',add((lp(N(.6),1700)*E(.6,8),0,1),(boomy(72,.4,11),0,1.1),(metal(330,.5,10),.02,.55),(wood(210,.2,24),.05,.6),(metal(870,.3,16),.12,.3)),.8); put('bump',add((metal(420,.25,18),0,.8),(boomy(110,.18,24),0,1),(wood(260,.12,30),0,.6)),.6); put('slide',add((bp(N(.8),700,2600)*np.interp(T(.8),[0,.1,.5,.8],[0,1,.7,0]),0,1),(sw(.8,520,380)*np.interp(T(.8),[0,.1,.5,.8],[0,.3,.2,0]),0,.5)),.5); put('oil',add(*[(sw(.09,r.uniform(200,420),r.uniform(500,800))*E(.09,20),i*.07,.8) for i in range(5)]),.45)
put('win',add(*[(gl(k,1,1.4),o,.8) for o,k in((0,1),(.14,1.26),(.28,1.5),(.42,2),(.70,1.68),(.84,2),(1.0,2.52))],(smp('Snare2-rollSN_v3*',1,1.0),0,.35),(smp('BDrumNewhit_v5*',1,.8),1.0,.8)),.7); put('lose',add((sw(.35,392,392)*E(.35,4),0,1),(sw(.35,370,370)*E(.35,4),.36,1),(sw(.35,349,349)*E(.35,4),.72,1),(sw(.9,330,311)*E(.9,2.6),1.08,1)),.45)
off=int(.05*SR); O=[np.zeros(off)]; J={}; p=off
for n,L in Z.items():
    J[n]=[]
    for x in L: J[n].append([round(p/SR,4),round(len(x)/SR,4)]); g=np.zeros(int(.06*SR)); O+=[x,g]; p+=len(x)+len(g)
sf.write('/tmp/sfx.wav',np.concatenate(O),SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/sfx.wav','-ac','1','-c:a','libmp3lame','-b:a','112k','public/audio/sfx.mp3'],check=True); json.dump(J,open('public/audio/sfx.json','w'),separators=(',',':')); print(len(J),'sounds','%.1fs'%(p/SR),os.path.getsize('public/audio/sfx.mp3')//1024,'KB')
