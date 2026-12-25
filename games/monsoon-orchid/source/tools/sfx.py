# Monsoon Orchid. Produced by Jack Orville Rose Jr
# Every sound effect, made from noise, wood and air. One file holds them all.
import numpy as np, sys, json, subprocess; sys.path.insert(0,'tools'); import music as M
from scipy.signal import butter,sosfilt
SR=44100; r=np.random.default_rng(3); S={}
N=lambda d:r.standard_normal(int(SR*d)); T=lambda d:np.arange(int(SR*d))/SR
def bp(x,a,b): return sosfilt(butter(2,[a,min(b,20000)],'band',fs=SR,output='sos'),x)
def lp(x,a): return sosfilt(butter(2,a,'low',fs=SR,output='sos'),x)
def e(d,a=.003,k=.1): t=T(d); return np.minimum(1,t/a)*np.exp(-t/k)
def sw(d,f0,f1,k=1): t=T(d)/d; return np.sin(2*np.pi*np.cumsum(f0+(f1-f0)*t**k)/SR)
def mix(*a): n=max(len(x) for x in a); o=np.zeros(n); [o.__setitem__(slice(0,len(x)),o[:len(x)]+x) for x in a]; return o
def at(t,x): return np.concatenate([np.zeros(int(SR*t)),x])
def add(n,x,v=.8): x=np.asarray(x,float); k=int(SR*.012); x[-k:]*=np.linspace(1,0,k); S[n]=x/max(np.abs(x).max(),1e-6)*v
for i in range(4):
    p=1+.07*(i-1.5)
    add(f'step_moss{i}',bp(N(.12),180*p,1400*p)*e(.12,.006,.025)+.5*lp(N(.12),160)*e(.12,.003,.03),.28); add(f'step_wood{i}',M.log(210*p,.7,.05)[:6000]+bp(N(.14),600,2600)[:6000]*e(.14,.002,.012)[:6000]*.4,.32); add(f'step_stone{i}',bp(N(.09),900*p,4200)*e(.09,.001,.016)+.4*lp(N(.09),260)*e(.09,.001,.02),.26)
    add(f'land_moss{i}',lp(N(.25),300*p)*e(.25,.002,.05)*3+bp(N(.25),300,2200)*e(.25,.006,.05)*.6,.5); add(f'land_wood{i}',mix(M.log(120*p,1,.1),M.log(260*p,.5,.06),bp(N(.2),700,3000)*e(.2,.001,.02)*.4),.55); add(f'land_stone{i}',lp(N(.2),420)*e(.2,.001,.04)*2+bp(N(.2),1200,5000)*e(.2,.001,.02)*.4,.5)
    add(f'jump{i}',bp(N(.2),500,2600)*e(.2,.03,.05)*.7+sw(.2,240*p,520*p)*e(.2,.01,.06)*.45,.34)
    sq=sw(.24,520*p,1180*p,.5)*np.where(T(.24)<.09,1,np.maximum(0,1-(T(.24)-.09)/.12)); add(f'stomp{i}',mix(lp(N(.3),520)*e(.3,.002,.07)*3,.5*sq*e(.24,.008,.13),bp(N(.3),1200,4200)*e(.3,.02,.06)*.5),.62)
    add(f'dew{i}',mix(M.marimba(84+[0,3,7,10][i],.5)[:18000],.35*sw(.16,1500*p,2600*p)*e(.16,.002,.04)),.4)
    add(f'leaf{i}',bp(N(.25),1500*p,6500)*e(.25,.03,.05),.3)
seq=lambda ns,g,v=.6:mix(*[at(i*g,M.marimba(n,v)) for i,n in enumerate(ns)])
add('orchid',mix(seq((69,76,81,88),.085),at(.25,M.flute(81,.8,.16)),at(.0,M.pad([57,64,69],.8,.5))),.75); add('life',seq((72,76,79,84,88),.07),.7); add('quest',mix(seq((67,71,74,79,74,79),.09),at(.4,M.flute(79,.6,.14))),.7); add('check',mix(seq((64,71,76),.1),bp(N(.5),2000,7000)*e(.5,.05,.12)*.12),.6)
add('spring',mix(sw(.42,130,620,.6)*e(.42,.004,.16),bp(N(.4),900,3800)*e(.4,.02,.08)*.35,M.log(150,.6,.1)),.65); add('grab',mix(bp(N(.2),700,3200)*e(.2,.012,.045),M.log(180,.4,.05)),.45); add('leap',bp(N(.28),400,2500)*e(.28,.05,.07)+.3*sw(.28,300,640)*e(.28,.02,.07),.42); add('drop',bp(N(.18),400,1700)*e(.18,.02,.05),.35); add('duck',bp(N(.3),250,1600)*e(.3,.03,.09),.35); add('bonk',M.log(230,1,.05),.4)
add('clang',mix(M.log(430,1,.09),M.log(760,.6,.06),.4*sw(.1,900,700)*e(.1,.001,.03)),.6); add('hurt',mix(sw(.35,760,260,.7)*e(.35,.004,.12)*.6,lp(N(.3),600)*e(.3,.002,.06)*2),.6); add('down',mix(sw(.7,560,120)*e(.7,.01,.3)*.6,M.log(90,1,.2)),.6)
def crackle(d,n,a,b,k=.012): o=np.zeros(int(SR*d)); [o.__setitem__(slice(i,i+len(q)),o[i:i+len(q)]+q*r.uniform(.3,1)) for i in r.integers(0,int(SR*d*.75),n) for q in [bp(N(.05),a,b)*e(.05,.0005,k)]]; return o
add('crack',crackle(.4,16,500,3200),.5); add('break',mix(crackle(.6,30,300,2600,.02),M.log(110,.9,.12),at(.06,M.log(150,.6,.1))),.65); add('pop',mix(sw(.16,180,760,.4)*e(.16,.004,.05),lp(N(.2),500)*e(.2,.002,.03)*1.5),.5); add('bubble',mix(*[at(i*.09,sw(.14,150+30*i,420+60*i,.5)*e(.14,.01,.05)) for i in range(5)]),.5)
add('creak',np.sign(sw(.5,70,110))*bp(N(.5),300,1200)*e(.5,.1,.2)+crackle(.5,10,800,4000)*.7,.45); add('shatter',mix(crackle(.6,40,1500,9000,.01),lp(N(.3),350)*e(.3,.001,.06)*2.4),.6); add('bolt',mix(bp(N(.14),1500,15000)*e(.14,.0005,.03)*1.4,lp(N(1.9),190)*e(1.9,.02,.55)*5),.9); add('thunder',lp(lp(N(4),150),240)*np.abs(np.interp(T(4),[0,.3,.8,1.2,2,4],[0,1,.4,.8,.4,0])),.7)
add('glow',mix(seq((76,83),.07,.4),M.flute(88,.3,.05)),.35); add('spit',mix(sw(.16,420,140)*e(.16,.003,.05),bp(N(.18),500,2200)*e(.18,.01,.04)),.45); add('hop',sw(.18,300,700,.7)*e(.18,.005,.06),.3); add('dash',bp(N(.45),300,1900)*e(.45,.06,.13),.45); add('buzz',np.sign(sw(.5,190,260))*.4*e(.5,.05,.2)+0,.25); add('roll',lp(N(.7),420)*(1+.8*np.sin(2*np.pi*13*T(.7)))*e(.7,.05,.3),.5); add('thud',mix(M.drum(.8,55)[:20000],lp(N(.2),400)*e(.2,.001,.04)),.6)
add('screech',sum(sw(.4,2900*k,1900*k)*e(.4,.02,.12) for k in (1,1.31,1.07))+bp(N(.4),2500,8000)*e(.4,.01,.08)*.5,.3); add('fan',bp(N(.5),200,1300)*np.abs(np.sin(2*np.pi*7*T(.5)))*e(.5,.03,.3),.45); add('throw',bp(N(.3),600,3200)*np.interp(T(.3),[0,.1,.3],[0,1,0]),.42); add('net',mix(bp(N(.35),900,5000)*e(.35,.01,.1),M.log(160,.5,.08)),.5)
add('slam',mix(M.drum(1.3,42),lp(N(.6),300)*e(.6,.001,.13)*4,crackle(.5,18,400,3000)*.6),.95); add('metal',mix(*[sw(.9,F,F*.99)*e(.9,.001,.25/(i+1)**.4)*.4 for i,F in enumerate((211,389,633,1021,1630))],M.drum(1,48)),.85); add('saw',(np.sign(sw(1.2,90,220,.6))*.3+bp(N(1.2),1800,7000)*.7)*np.interp(T(1.2),[0,.2,1,1.2],[0,1,.9,0]),.4); add('steam',bp(N(1.1),2200,11000)*np.interp(T(1.1),[0,.05,.4,1.1],[0,1,.7,0]),.4); add('scream',sum(sw(.6,1500*k,1100*k)*e(.6,.03,.25) for k in (1,1.5,2.02))*(1+.6*np.sin(2*np.pi*31*T(.6))),.4)
gr=lambda F,d:lp(np.sign(sw(d,F,F*.72))*.6+N(d)*.5,900)*(1+.5*np.sin(2*np.pi*23*T(d)))*np.interp(T(d),[0,.12,d*.6,d],[0,1,.7,0]); add('roar',gr(74,1.1),.75); add('bossHit',mix(S['stomp1'],at(.03,gr(120,.5)),M.drum(1,60)),.9); add('surge',mix(lp(N(2.4),420)*np.interp(T(2.4),[0,1.2,2.4],[0,1,0])*3,M.drum(1,40)),.8); add('collapse',mix(lp(N(1),240)*e(1,.01,.3)*4,crackle(.9,30,300,2500)),.7); add('splash',mix(bp(N(.6),400,5000)*e(.6,.01,.13),at(.08,S['bubble'])),.6)
add('ui_move',M.log(620,1,.025)[:4000],.25); add('ui_ok',mix(M.log(420,.8,.05),at(.05,M.log(630,.8,.05))),.4); add('ui_back',mix(M.log(520,.8,.04),at(.05,M.log(340,.8,.05))),.35); add('ui_page',bp(N(.34),1800,8000)*np.interp(T(.34),[0,.06,.14,.2,.34],[0,.5,.25,1,0]),.3); add('chirp',mix(*[at(i*.09,sw(.07,2800+300*i,3900,.5)*e(.07,.006,.03)) for i in range(3)]),.22)
off=.1; parts=[np.zeros(int(SR*.1))]; idx={}
for k,x in S.items(): idx[k]=[round(off,4),round(len(x)/SR,4)]; parts+= [x,np.zeros(int(SR*.09))]; off+=len(x)/SR+.09; off=sum(len(q) for q in parts)/SR
def out(n,x,ch=1,br='80k'): subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac',str(ch),'-i','-','-b:a',br,f'public/assets/audio/{n}.mp3'],input=x.astype(np.float32).tobytes(),check=True)
out('sfx',np.concatenate(parts)*.95); json.dump(idx,open('public/assets/audio/sfx.json','w'))
def loop(x): k=int(SR*1); y=x[:-k].copy(); w=np.linspace(0,1,k); y[:k]=x[:k]*np.sqrt(w)+x[-k:]*np.sqrt(1-w); p=int(SR*.12); return np.concatenate([y[-p:],y,y[:p]])
D=13; drops=np.zeros(int(SR*D)); 
for i in r.integers(0,int(SR*(D-.2)),900): q=bp(N(.03),1500,9000)*e(.03,.0005,.004)*r.uniform(.1,1); drops[i:i+len(q)]+=q
A={'rain':bp(N(D),500,9000)*.18+drops*.5+lp(N(D),300)*.25,'wind':bp(N(D),150,700)*(.6+.4*np.sin(2*np.pi*T(D)/6.5)),'cave':lp(N(D),140)*1.2,'forest':bp(N(D),3800,6200)*.05*(1+np.sin(2*np.pi*9*T(D)))+lp(N(D),400)*.08}
for i in r.integers(0,int(SR*(D-1)),11): q=sw(.12,r.uniform(700,1500),r.uniform(1500,2300),.5)*e(.12,.002,.03)*.5; A['cave'][i:i+len(q)]+=q
for i in r.integers(0,int(SR*(D-1)),10):
    F=r.uniform(2000,3600)
    for j in range(r.integers(2,6)): q=sw(.08,F,F*r.uniform(.8,1.3))*e(.08,.01,.03)*.25; o=i+int(j*SR*.11); A['forest'][o:o+len(q)]+=q
for k,x in A.items(): x=loop(x); out('amb_'+k,x/np.abs(x).max()*.6,1,'64k')
print(len(S),'sounds'); 
