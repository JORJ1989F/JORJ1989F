# Foundry Nine sound bake: every tune and sound is synthesised here. Produced by Jack Orville Rose Jr.
import numpy as np, subprocess, json, os, sys, ctypes, wave, struct
from scipy.signal import lfilter, butter, sosfilt, resample_poly
SR=44100; OUT='public/assets/audio'; rng=np.random.default_rng(4)
def T(d): return np.arange(int(d*SR))/SR
def env(n,a,d): t=np.arange(n)/SR; return np.minimum(1,t/max(a,1e-4))*np.exp(-t/d)
def bp(x,lo,hi,o=2): return sosfilt(butter(o,[lo/(SR/2),min(.99,hi/(SR/2))],'band',output='sos'),x)
def lp(x,f,o=2): return sosfilt(butter(o,min(.99,f/(SR/2)),'low',output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f/(SR/2),'high',output='sos'),x)
def noise(n): return rng.standard_normal(n)
def modal(f,rat,dec,amp,d,strike=.002): # struck metal
    t=T(d); y=np.zeros(len(t))
    for r,de,a in zip(rat,dec,amp): y+=a*np.sin(2*np.pi*f*r*t+rng.random()*6.28)*np.exp(-t/de)
    y+=bp(noise(len(t)),1500,9000)*np.exp(-t/strike)*.5; return y
def anvil(f=900,d=.9): return modal(f,[1,1.51,2.32,3.17,4.41,5.93],[.35,.28,.2,.15,.1,.06],[1,.7,.55,.4,.3,.2],d)*.3
def pipe(f=300,d=1.2): return modal(f,[1,2.76,5.4,8.93],[.6,.3,.15,.07],[1,.55,.3,.15],d)*.4
def plate(f=120,d=1.4): return modal(f,[1,1.34,1.79,2.11,2.68,3.3,4.7,6.1],[.6,.5,.45,.4,.3,.25,.15,.1],[1,.8,.7,.6,.5,.4,.3,.2],d,.01)*.22
def kick(f=52,d=.32): t=T(d); return np.sin(2*np.pi*(f*t+90*.035*(1-np.exp(-t/.035))))*np.exp(-t/.13)+bp(noise(len(t)),800,4000)*np.exp(-t/.004)*.25
def tom(f=90,d=.5): t=T(d); return (np.sin(2*np.pi*(f*t+30*.05*(1-np.exp(-t/.05))))*np.exp(-t/.18)+modal(f*2.3,[1,1.6],[.1,.07],[.3,.2],d)*.6)*.8
def hat(d=.07,f=7500): n=int(d*4*SR); return hp(noise(n),f)*env(n,.0005,d)*.35
def shake(d=.05): n=int(d*4*SR); return bp(noise(n),4000,9000)*env(n,.012,d)*.3
def chain(): 
    y=np.zeros(int(.35*SR))
    for i in range(9): a=anvil(2400+rng.random()*2600,.12)*.35*rng.random(); k=int(rng.random()*.2*SR); y[k:k+len(a)]+=a[:len(y)-k]
    return y
def tine(f,d=1.1): t=T(d); return (np.sin(2*np.pi*f*t)*np.exp(-t/.45)+.35*np.sin(2*np.pi*f*3.01*t)*np.exp(-t/.12)+.22*np.sin(2*np.pi*f*6.2*t)*np.exp(-t/.05)+.12*np.sin(2*np.pi*f*2*t)*np.exp(-t/.3))*np.minimum(1,t/.002)*.5
def saw(f,t,k=14): 
    y=np.zeros(len(t)); 
    for i in range(1,k+1):
        if f*i<SR/2.2: y+=np.sin(2*np.pi*f*i*t+i*.7)/i
    return y*.6
def bass(f,d=.3): t=T(d+.05); y=saw(f,t,18)+.6*np.sin(2*np.pi*f/1*t); e=np.minimum(1,t/.004)*np.where(t<d,np.exp(-t/.5),np.exp(-d/.5)*np.maximum(0,1-(t-d)/.05)); return lp(y*e,520+f*2)*.55
def pad(fs,d): 
    t=T(d); y=sum(saw(f*(1+q),t,7) for f in fs for q in(-.004,.0035)); return lp(y,900)*np.minimum(1,t/(d*.25))*np.minimum(1,(d-t)/(d*.25))*.13
def whistle(f,d): t=T(d); v=1+.006*np.sin(2*np.pi*5.3*t)*np.minimum(1,t/.25); ph=2*np.pi*np.cumsum(f*v)/SR; return (np.sin(ph)+.18*np.sin(2*ph)+.05*np.sin(3*ph)+.05*bp(noise(len(t)),f*.8,f*1.6))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.06)*.34
def mid(n): return 440*2**((n-69)/12)
MODES=dict(dor=[0,2,3,5,7,9,10],aeo=[0,2,3,5,7,8,10],phr=[0,1,3,5,7,8,10],lyd=[0,2,4,6,7,9,11],mix=[0,2,4,5,7,9,10],ion=[0,2,4,5,7,9,11])
class Loop:
    def __init__(s,bpm,bars): s.b=60/bpm; s.n=int(round(bars*4*s.b*SR)); s.y=np.zeros((s.n,2)); s.bars=bars
    def add(s,beat,x,g=1,pan=0): 
        k=int(beat*s.b*SR)%s.n; x=x*g; L=np.cos((pan+1)*np.pi/4)*1.2; R=np.sin((pan+1)*np.pi/4)*1.2; i=0
        while i<len(x): m=min(len(x)-i,s.n-k); s.y[k:k+m,0]+=x[i:i+m]*L; s.y[k:k+m,1]+=x[i:i+m]*R; i+=m; k=0
    def verb(s,d=1.6,wet=.25,dark=5000):
        n=int(d*3*SR); n=min(n,s.n)
        for c in(0,1): ir=np.zeros(s.n); q=lp(noise(n),dark)*np.exp(-np.arange(n)/SR/(d*.4)); q[:int(.012*SR)]=0; ir[:n]=q/np.sqrt((q**2).sum()); s.y[:,c]+=np.fft.irfft(np.fft.rfft(s.y[:,c])*np.fft.rfft(ir),s.n)*wet
        return s
def write(name,y,lufs=-16,loop=True,br='160k'):
    y=np.asarray(y); y=y if y.ndim==2 else np.stack([y,y],1); 
    if loop: p=int(.2*SR); y=np.concatenate([y[-p:],y,y[:p]])
    y=np.tanh(y*.9); pk=np.abs(y).max(); y=y/pk*.8; 
    raw=(np.clip(y,-1,1)*32767).astype('<i2').tobytes(); 
    m=subprocess.run(['ffmpeg','-hide_banner','-f','s16le','-ar',str(SR),'-ac','2','-i','-','-af','loudnorm=print_format=json','-f','null','-'],input=raw,capture_output=True).stderr.decode(); I=float(json.loads(m[m.rindex('{'):])['input_i']); g=min(lufs-I,0.9691+1.0)
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','s16le','-ar',str(SR),'-ac','2','-i','-','-af',f'volume={g}dB','-b:a',br,f'{OUT}/{name}.mp3'],input=raw,check=True); return I+g
# ---- themes: motif = scale degrees (None is a rest), each step an eighth
TH={
 'loading':dict(bpm=100,root=50,mode='mix',ch=[0,3,4,0, 0,5,3,4],mot=[0,None,2,4,None,2,1,None, 0,None,2,None,4,5,4,None],mot2=[7,None,6,4,None,5,4,2,None,4,2,1,0,None,None,None],k=[0,2.5],s=[1,3],an=[1.5,3.5],voice='tine'),
 'press':dict(bpm=112,root=45,mode='dor',ch=[0,0,3,3, 0,0,6,4],mot=[0,0,None,3,None,4,3,None, 2,None,0,None,-1,0,None,None],mot2=[4,None,4,6,7,None,6,4,None,3,None,2,3,4,None,None],k=[0,1,2,3],s=[2],an=[0,1.5,3],voice='pipe'),
 'smelter':dict(bpm=92,root=43,mode='phr',ch=[0,1,0,1, 0,5,1,0],mot=[0,None,None,1,None,None,0,None, 3,None,None,2,1,None,0,None],mot2=[4,None,5,4,None,3,1,None,None,0,None,1,3,None,1,None],k=[0,1.5,2.5],s=[3],an=[2,3.75],voice='low'),
 'control':dict(bpm=124,root=48,mode='aeo',ch=[0,5,3,4, 0,5,6,4],mot=[0,2,4,2,0,2,4,7, 5,4,2,None,4,2,1,None],mot2=[7,None,7,6,4,None,2,4,5,None,4,2,1,2,None,None],k=[0,1.75,2],s=[1,3],an=[.5,2.5],voice='tine'),
 'shaft':dict(bpm=104,root=41,mode='aeo',ch=[0,0,5,5, 3,3,4,4],mot=[0,None,4,None,None,3,2,None, 0,None,None,None,2,None,1,None],mot2=[7,None,None,6,None,4,5,None,4,None,2,None,3,2,0,None],k=[0,.75,2],s=[2.75],an=[1,2.5,3.25],voice='low')}
def deg(th,d,o=0): m=MODES[th['mode']]; return th['root']+12*o+m[d%7]+12*(d//7)
def theme(name,th):
    B=16; calm,tense,dang=[Loop(th['bpm'],B) for _ in range(3)]; global rng; rng=np.random.default_rng(sum(map(ord,name)))
    for bar in range(B):
        c=th['ch'][bar//2%8]; b0=bar*4; fs=[mid(deg(th,c+i,1)) for i in(0,2,4)]
        if bar%2==0: calm.add(b0,pad(fs,8*calm.b*1.12),.95,0)
        # calm: soft metal and the toy tune
        for q in range(4): calm.add(b0+q+.5,shake(),.5,.3)
        calm.add(b0,pipe(mid(deg(th,c,0))*2,1.6),.42,-.3)
        if bar%4==3: calm.add(b0+3,chain(),.35,.5)
        mot=th['mot'] if (bar//4)%2==0 else th['mot2']; half=mot[:8] if bar%2==0 else mot[8:]
        play= name!='smelter' or bar%4<3
        for i,d in enumerate(half):
            if d is None or not play: continue
            dd=d+(c if bar%8>5 else 0); f=mid(deg(th,dd,2 if th['voice']!='low' else 1)); x={'tine':lambda:tine(f),'pipe':lambda:pipe(f,1.0)*.8,'low':lambda:mixs(tine(f,1.6)*.8,pipe(f,1.4)*.25)}[th['voice']](); calm.add(b0+i*.5,x,.5 if i%2==0 else .4,.25*np.sin(i*1.7+bar))
        # tense: drums, bass, anvils
        for k in th['k']: tense.add(b0+k,kick(),.85)
        for k in th['s']: tense.add(b0+k,plate(170,.6),.75,.1); tense.add(b0+k,hat(.09,2500),.8)
        for i in range(8): tense.add(b0+i*.5,hat(.03 if i%2==0 else .05),.42 if i%2==0 else .6,-.35)
        for k in th['an']: tense.add(b0+k,anvil(mid(deg(th,c,3)),.7),.4,.4 if k%1 else -.2)
        bp_={'loading':[0,.75,1.5,2,2.75,3.5],'press':[0,.5,1,1.5,2,2.5,3,3.5],'smelter':[0,1.5,2,3.5],'control':[0,.25,.75,1.5,2,2.25,2.75,3.5],'shaft':[0,.75,1.5,2,3]}[name]
        for j,k in enumerate(bp_): tense.add(b0+k,bass(mid(deg(th,c+(4 if j%5==4 else 0),0)-(12 if th['root']>46 else 0)),.2 if name!='smelter' else .4),.8)
        if bar%8==7: [tense.add(b0+2+i*.25,tom(140-i*9),.6,-.5+i*.14) for i in range(8)]
        # danger: running sixteenths, big metal, siren line
        for i in range(16): 
            dang.add(b0+i*.25,hat(.02,9000),.45 if i%4 else .7,.45); 
            if name in('control','press') or i%2==0: dang.add(b0+i*.25,tine(mid(deg(th,c+[0,2,4,7][i%4],2)),.3),.26,.5*np.sin(i))
        for k in(0,.75,1.5,2.25,3): dang.add(b0+k,tom(74),.7,.15)
        dang.add(b0,plate(70,1.6),.8,0); dang.add(b0+2,plate(96,1.2),.55,.2)
        if bar%2==0: dang.add(b0,whistle(mid(deg(th,c+4,2)),3.4*dang.b),.5,-.15); dang.add(b0+4,whistle(mid(deg(th,c+(3 if bar%4 else 5),2)),3.2*dang.b),.5,.15)
    for l,w in((calm,.38),(tense,.2),(dang,.24)): l.verb({'loading':1.1,'press':1.5,'smelter':2.0,'control':1.2,'shaft':3.0}[name],w)
    r=[write(f'{name}_{i}',l.y,q) for i,(l,q) in enumerate(((calm,-18),(tense,-18.5),(dang,-19)))]; print(name,[round(x,1) for x in r],round(calm.n/SR,3)); return calm.n/SR
meta={'music':{},'sfx':{}}
def extra():
    global rng; rng=np.random.default_rng(77)
    # menu: the shift-clock lullaby
    l=Loop(84,16); th=dict(root=50,mode='ion'); ch=[0,5,3,4,0,2,3,4]; tune=[4,None,2,None,0,2,4,None, 5,None,4,2,None,1,2,None, 0,None,2,None,5,4,2,None, 1,None,None,2,1,None,None,None]
    for bar in range(16):
        c=ch[bar//2]; b=bar*4
        if bar%2==0: l.add(b,pad([mid(deg(th,c+i,1)) for i in(0,2,4)],8*l.b*1.1),.9)
        for i in range(4): l.add(b+i,anvil(3200,.12) if i%2==0 else anvil(2500,.12),.16,.5)
        l.add(b,pipe(mid(deg(th,c,1)),1.8),.4,-.2); l.add(b+2.5,pipe(mid(deg(th,c+4,1)),1.4),.25,.2)
        for i in range(8):
            d=tune[(bar%4)*8+i]
            if d is not None: l.add(b+i*.5,tine(mid(deg(th,d+(2 if bar>=8 and bar%4==1 else 0),2)),1.5),.5,.2*np.sin(i+bar))
        if bar>=8 and bar%2==0: l.add(b,whistle(mid(deg(th,c+2,2)),3.5*l.b),.25)
    l.verb(2.0,.35); write('menu_0',l.y,-19); meta['music']['menu']=[l.n/SR,1]
    # boss
    l=Loop(136,16); th=dict(root=40,mode='phr'); ch=[0,0,1,0,5,1,3,4]
    for bar in range(16):
        c=ch[bar//2]; b=bar*4
        for k in(0,.5,1.5,2,2.5,3.5): l.add(b+k,kick(),.8)
        for k in(1,3): l.add(b+k,plate(190,.5),.8); l.add(b+k,hat(.1,2200),.9)
        for i in range(16): l.add(b+i*.25,hat(.02,8500),.5 if i%4 else .75,-.4); 
        for i in range(8): l.add(b+i*.5,bass(mid(deg(th,c+[0,0,7,0,4,0,1,0][i],0)),.17),.85)
        for k in(0,.75,1.5,2.5,3.25): l.add(b+k,anvil(mid(deg(th,c+[0,4,2,1,4][int(k*1.4)],3)),.8),.42,.4*np.sin(k*3))
        if bar%2==0: l.add(b,plate(58,2.2),.9); l.add(b,whistle(mid(deg(th,[7,8,10,8][bar//2%4],1)),5*l.b),.5); l.add(b+5.5,whistle(mid(deg(th,[8,7,9,11][bar//2%4],1)),2.2*l.b),.45,.3)
        if bar%4==3: [l.add(b+2+i*.25,tom(150-i*10),.7,-.6+i*.17) for i in range(8)]
    l.verb(1.3,.2); write('boss_0',l.y,-16); meta['music']['boss']=[l.n/SR,1]
    # victory: once through, then a soft bed
    l=Loop(108,8); th=dict(root=50,mode='ion'); ch=[0,3,4,0,5,3,4,0]
    for bar in range(8):
        c=ch[bar]; b=bar*4; l.add(b,pad([mid(deg(th,c+i,1)) for i in(0,2,4)],4*l.b*1.2),1); [l.add(b+k,kick(),.6) for k in(0,2)]; [l.add(b+k,plate(200,.4),.45) for k in(1,3)]
        for i,d in enumerate([[0,2,4,7,None,4,7,9],[5,None,7,9,7,5,4,None],[4,6,8,None,6,8,11,None],[9,7,None,4,7,None,None,None],[9,None,11,9,7,None,4,7],[5,7,9,None,12,11,9,None],[8,9,11,None,8,6,4,6],[7,None,None,None,7,9,11,14]][bar]):
            if d is not None: l.add(b+i*.5,tine(mid(deg(th,d,2)),1.4),.55,.3*np.sin(i)); l.add(b+i*.5,pipe(mid(deg(th,d,1)),.8),.2)
        l.add(b,bass(mid(deg(th,c,-1)),.5),.8); l.add(b+2,bass(mid(deg(th,c+4,-1)),.4),.6)
    l.verb(1.8,.3); write('victory_0',l.y,-17); meta['music']['victory']=[l.n/SR,1]
    # rest and quiet scenes
    l=Loop(76,8); th=dict(root=48,mode='lyd'); ch=[0,4,1,0,5,4,1,4]
    for bar in range(8):
        c=ch[bar]; b=bar*4; l.add(b,pad([mid(deg(th,c+i,1)) for i in(0,2,4,6)],4*l.b*1.3),1)
        for i,d in enumerate([[4,None,None,2,None,4,None,None],[6,None,4,None,None,None,1,None],[2,None,None,3,None,5,None,4],[2,None,None,None,None,None,None,None]][bar%4]):
            if d is not None: l.add(b+i*.5,tine(mid(deg(th,d,2)),2),.5,.2)
        l.add(b,pipe(mid(deg(th,c,0)),2),.3)
    l.verb(2.6,.45); write('rest_0',l.y,-20); meta['music']['rest']=[l.n/SR,1]
# ---- sounds, four versions of anything heard often
def sweep(f0,f1,d,k=1): t=T(d); f=f0*(f1/f0)**((t/d)**k); return np.sin(2*np.pi*np.cumsum(f)/SR)
def pad0(x,d): n=int(d*SR); y=np.zeros(max(n,len(x))); y[:len(x)]=x; return y
def mixs(*a): n=max(len(x) for x in a); y=np.zeros(n); [y.__setitem__(slice(0,len(x)),y[:len(x)]+x) for x in a]; return y
def at(x,d): return np.concatenate([np.zeros(int(d*SR)),x])
def nz(d,lo,hi,dec,a=.001): n=int(d*SR); return bp(noise(n),lo,hi)*env(n,a,dec)
def boom(d,f,dec): t=T(d); return np.sin(2*np.pi*(f*t+f*.06*(1-np.exp(-t/.06))))*np.exp(-t/dec)
def room(x,d=.5,w=.25,dark=4500): n=int(d*SR); ir=lp(noise(n),dark)*np.exp(-np.arange(n)/SR/(d*.25)); ir/=np.sqrt((ir**2).sum()); m=len(x)+n; return np.concatenate([x,np.zeros(n)])+np.fft.irfft(np.fft.rfft(x,m)*np.fft.rfft(ir,m),m)*w
r=lambda a,b:a+(b-a)*rng.random()
def babble(f,d,sy): # squeaky plush talk
    out=[]; 
    for _ in range(sy): L=r(.07,.12); t=T(L); f0=f*r(.88,1.18); ph=2*np.pi*np.cumsum(f0*(1+r(-.12,.16)*t/L))/SR; s=sum(np.sin(ph*k)/k**.9 for k in range(1,9)); F1=r(380,900); F2=r(1100,2500); y=bp(s,F1*.75,F1*1.3,1)+.7*bp(s,F2*.85,F2*1.18,1); out.append(y*np.minimum(1,t/.012)*np.minimum(1,(L-t)/.03)); out.append(np.zeros(int(r(.0,.03)*SR)))
    return np.concatenate(out)
S={
 'shot_rivet':(4,lambda:mixs(nz(.16,900,6000,.02),boom(.16,170,.035)*.9,anvil(r(1500,1900),.16)*.5),.5),
 'shot_fan':(4,lambda:mixs(nz(.2,600,4500,.035),boom(.2,140,.045),nz(.2,3000,9000,.015)*.5),.5),
 'shot_slug':(4,lambda:room(mixs(boom(.4,78,.11)*1.4,nz(.4,300,3000,.05),plate(150,.35)*.6),.35),.8),
 'shot_seeker':(4,lambda:mixs(sweep(r(700,800),1500,.14)*env(int(.14*SR),.004,.05)*.6,nz(.14,2500,8000,.02)*.5,tine(r(900,1000),.2)*.3),.42),
 'eshot':(4,lambda:mixs(sweep(r(520,580),190,.18)*env(int(.18*SR),.002,.06),nz(.18,500,2500,.03)*.6),.42),
 'arcshot':(3,lambda:mixs(nz(.4,1500,7000,.12)*(.6+.4*np.sign(np.sin(2*np.pi*55*T(.4)))),sweep(900,300,.4)*env(int(.4*SR),.005,.12)*.4),.4),
 'hit':(4,lambda:mixs(anvil(r(1000,1400),.2)*.8,nz(.1,1200,7000,.012)),.36),
 'tink':(4,lambda:anvil(r(2400,3000),.35),.4),
 'spark':(3,lambda:nz(.12,3000,10000,.02),.16),
 'boom':(4,lambda:room(mixs(boom(.8,r(58,70),.2)*1.5,nz(.8,120,2600,.14),plate(r(120,170),.8)*.7,at(chain(),.08)*.7),.7,.3),.8),
 'bigboom':(2,lambda:room(mixs(boom(2.2,40,.6)*1.6,nz(2.2,60,1800,.45),plate(66,2.2)*1.0,at(plate(110,1.4),.18),at(chain(),.3),at(chain(),.55)),1.6,.45),1),
 'crate':(3,lambda:mixs(nz(.4,300,3000,.05),*[at(modal(r(300,700),[1,2.1,3.7],[.03,.02,.01],[1,.5,.3],.12)*.5,r(0,.16)) for _ in range(6)]),.6),
 'press':(2,lambda:room(mixs(boom(.9,50,.2)*1.5,plate(84,.9)*1.1,nz(.5,200,3500,.05)),.9,.35),.9),
 'presswarn':(2,lambda:nz(.6,900,5000,.35,.2)*np.linspace(.3,1,int(.6*SR)),.3),
 'slam':(2,lambda:room(mixs(boom(1.,46,.24)*1.5,nz(.8,90,1500,.13),plate(96,.9)*.6),.9,.3),.9),
 'warn':(2,lambda:mixs(sweep(660,880,.13)*env(int(.13*SR),.004,.09),at(sweep(660,990,.16)*env(int(.16*SR),.004,.1),.14))*.6,.42),
 'bosswarn':(2,lambda:room(sum(np.sin(2*np.pi*f*T(.5)) for f in(220,233,440))*env(int(.5*SR),.02,.3)*.35,.6),.6),
 'bigwarn':(1,lambda:room(np.concatenate([sweep(300,620,.5),sweep(300,620,.5),sweep(300,620,.5)])*.5,.7),.6),
 'laserwarn':(2,lambda:sweep(400,1900,.7,1.6)*np.linspace(.1,.8,int(.7*SR))*.5,.3),
 'laser':(2,lambda:lp(np.sign(np.sin(2*np.pi*92*T(1.1)))*.5+saw(184,T(1.1),16)*.6+noise(int(1.1*SR))*.2,3800)*np.minimum(1,(1.1-T(1.1))/.2)*np.minimum(1,T(1.1)/.01),.38),
 'gate':(2,lambda:nz(.3,900,6000,.09)*(.5+.5*np.sign(np.sin(2*np.pi*70*T(.3)))),.25),
 'lob':(2,lambda:mixs(boom(.35,120,.08),sweep(260,520,.35)*env(int(.35*SR),.01,.12)*.5),.5),
 'slag':(3,lambda:mixs(nz(.9,400,5000,.25)*(.6+.4*noise(int(.9*SR)).clip(0,1)),boom(.4,90,.09)),.5),
 'puff':(3,lambda:mixs(nz(.45,300,2200,.12,.02),pipe(r(190,230),.5)*.5),.55),
 'hop':(3,lambda:sweep(r(230,270),620,.2)*env(int(.2*SR),.004,.09)*.8,.3),
 'hopland':(3,lambda:mixs(boom(.2,120,.05),chain()*.4),.4),
 'bash':(2,lambda:mixs(nz(.3,200,1800,.09,.02),plate(130,.4)*.5),.5),
 'enter':(3,lambda:mixs(at(plate(r(190,230),.4)*.6,.0),nz(.6,500,2500,.3,.25)*.35,at(anvil(700,.3)*.5,.55)),.32),
 'step_0':(4,lambda:mixs(nz(.09,200,1400,.018),boom(.07,110,.02)*.5),.17),'step_1':(4,lambda:mixs(nz(.09,500,2500,.012),plate(r(300,360),.12)*.6),.16),'step_2':(4,lambda:mixs(nz(.09,250,1700,.02)),.16),'step_3':(4,lambda:mixs(anvil(r(700,850),.09)*.4,nz(.08,600,3000,.01)),.14),'step_4':(4,lambda:mixs(nz(.12,900,5000,.03),boom(.06,140,.02)*.4),.17),
 'dodge':(3,lambda:nz(.28,500,3500,.09,.03),.42),
 'phit':(3,lambda:mixs(babble(620,.2,1)*1.2,nz(.3,200,1200,.08),nz(.4,2500,7000,.05)*.4),.8),
 'pdown':(2,lambda:mixs(sweep(760,190,.7)*env(int(.7*SR),.01,.4)*.5,at(nz(.5,200,1400,.15),.1),at(boom(.3,90,.08),.45)),.75),
 'respawn':(1,lambda:mixs(*[at(tine(mid(n),.8),i*.09) for i,n in enumerate((62,66,69,74))]),.55),
 'washer':(4,lambda:tine(mid(86+int(r(0,3))*2),.35)*.8+pad0(anvil(3600,.2),.35)[:int(.35*SR)]*.25,.26),
 'take':(1,lambda:mixs(*[at(tine(mid(n),.7),i*.07) for i,n in enumerate((69,74,78,81))]),.6),
 'tool':(1,lambda:mixs(at(anvil(900,.4),0),at(anvil(1200,.5),.12),*[at(tine(mid(n),.8),.16+i*.07) for i,n in enumerate((66,69,74,78))]),.6),
 'life':(1,lambda:mixs(*[at(tine(mid(n),1.),i*.1) for i,n in enumerate((62,66,69,74,78,81,86))]),.65),
 'drop':(1,lambda:mixs(tine(mid(81),.6),at(tine(mid(86),.8),.1)),.5),
 'clear':(1,lambda:room(mixs(anvil(660,1.2)*1.1,at(anvil(990,1.2),.11),at(boom(.3,70,.08),.0)),.8,.35),.7),
 'stamp':(2,lambda:mixs(boom(.2,85,.05)*1.3,plate(260,.25)*.6,nz(.12,600,4000,.02)),.7),
 'bank':(1,lambda:room(mixs(*[at(anvil(1500+i*160,.3)*.5,i*.045) for i in range(8)],at(anvil(1980,1.2),.4),at(anvil(2640,1.2),.4)),.6),.65),
 'potlost':(1,lambda:mixs(sweep(500,160,.5)*env(int(.5*SR),.01,.3)*.5,at(chain(),.05)),.5),
 'door':(2,lambda:mixs(nz(.6,200,1800,.3,.05)*.6,at(plate(110,.6),.4)),.45),
 'bellsoon':(1,lambda:room(mixs(anvil(880,1.4)*.8),1,.4),.55),
 'bell':(1,lambda:room(mixs(*[at(modal(440,[1,2.0,2.4,3.0,4.2,5.4],[1.2,.9,.7,.5,.3,.2],[1,.6,.6,.4,.3,.2],1.8)*.35,i*.28) for i in range(4)]),1.5,.4),.85),
 'sphere':(1,lambda:room(mixs(boom(1.4,38,.45)*1.6,plate(60,1.6),nz(1.2,80,900,.3)),1.2,.4),.95),
 'sphstep':(3,lambda:mixs(boom(.4,r(44,52),.12)*1.2,plate(r(88,100),.4)*.5),.55),
 'override':(1,lambda:room(mixs(sweep(140,1200,.5,2)*env(int(.5*SR),.02,.5)*.4,*[at(tine(mid(n),.9),.35+i*.05) for i,n in enumerate((60,67,72,79))],at(boom(.8,55,.25),.4)),.9),.75),
 'shieldup':(1,lambda:sweep(900,240,.5)*env(int(.5*SR),.02,.3)*.5,.45),
 'charge':(2,lambda:mixs(nz(.9,150,1600,.4,.1),saw(70,T(.9),12)*np.linspace(.2,.8,int(.9*SR))*.5),.6),
 'lift':(2,lambda:nz(.5,500,3500,.2,.03),.4),'smash':(3,lambda:room(mixs(boom(.6,64,.14)*1.2,nz(.6,150,2500,.12),plate(r(130,190),.6)*.6),.5),.7),
 'secrethit':(3,lambda:mixs(nz(.16,300,2400,.03),boom(.12,130,.03)),.5),'secret':(1,lambda:room(mixs(*[at(tine(mid(n),1.2),i*.11) for i,n in enumerate((74,78,81,80,86))]),1.2,.4),.7),
 'ui_move':(3,lambda:mixs(nz(.05,1500,6000,.006),boom(.05,300,.01)*.6),.3),'ui_ok':(1,lambda:mixs(boom(.16,100,.04)*1.2,plate(300,.2)*.6,at(tine(mid(81),.4)*.5,.03)),.5),'ui_back':(1,lambda:mixs(nz(.09,500,2500,.02),tine(mid(69),.25)*.5),.4),'ui_slide':(2,lambda:anvil(2200,.05)*.7,.25),'ui_open':(1,lambda:mixs(nz(.25,500,3500,.08,.05)),.32),
 'goal':(1,lambda:room(mixs(*[at(tine(mid(n),1.),i*.08) for i,n in enumerate((69,73,76,81,85))],at(anvil(1760,1.),.4)),.8),.6),
 'gameover':(1,lambda:room(mixs(*[at(pipe(mid(n),1.6),i*.34) for i,n in enumerate((62,58,55,50))]),1.4,.4),.7),
 'powerdown':(1,lambda:room(mixs(sweep(180,24,4.5,.7)*np.linspace(1,.2,int(4.5*SR))*.8,saw(90,T(4.5),8)[:int(4.5*SR)]*0,at(plate(60,2.4),3.4),at(boom(1,40,.4),3.4)),2,.4),.95),
 'hum':(1,None,.3),'belt':(1,None,.2),'melt':(1,None,.25),'drip':(3,lambda:room(sweep(r(900,1300),r(1700,2200),.06)*env(int(.06*SR),.002,.02),1.4,.6),.25),
 'foreman':(1,lambda:room(mixs(*[at(tine(mid(n),.9),i*.12) for i,n in enumerate((74,71,74,78))]),.8),.6)}
VO={'mina':(560,1),'otto':(400,1),'vesper':(470,1),'barnaby':(270,1),'prickle':(700,1),'delver':(330,1),'hoot':(520,1)}
def loopnoise(d,lo,hi): n=int(d*SR); F=np.fft.rfft(noise(n)); f=np.fft.rfftfreq(n,1/SR); F*=np.exp(-((np.log(np.maximum(f,1)/np.sqrt(lo*hi)))/(np.log(hi/lo)/2))**2); y=np.fft.irfft(F,n); return y/np.abs(y).max()
def sfx():
    global rng; rng=np.random.default_rng(12); blob=b''; idx={}
    def put(name,y,g,loop=0):
        nonlocal blob; y=np.asarray(y); y=y/np.abs(y).max()*.89; 
        if not loop: n=min(len(y),int(.006*SR)); y[-n:]*=np.linspace(1,0,n); k=np.nonzero(np.abs(y)>.002)[0]; y=y[:k[-1]+int(.02*SR)]
        else: p=int(.2*SR); y=np.concatenate([y[-p:],y,y[:p]])
        raw=(y*32767).astype('<i2').tobytes(); q=subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-b:a','80k','-f','mp3','-'],input=raw,capture_output=True,check=True).stdout; idx.setdefault(name,{'g':g,'v':[],**({'loop':loop} if loop else {})})['v'].append([len(blob),len(q)]); blob+=q
    for k,(n,f,g) in S.items():
        if f: [put(k,f(),g) for _ in range(n)]
    t=T(4.0); put('hum',np.sin(2*np.pi*50*t)+.6*np.sin(2*np.pi*100*t+.3)+.4*np.sin(2*np.pi*150.25*t)*(1+.4*np.sin(2*np.pi*2*t))+loopnoise(4,60,300)*.6,.5,4.0); put('belt',loopnoise(4,150,900)*(1+.35*np.sin(2*np.pi*6*t)),.3,4.0); put('melt',loopnoise(4,60,500)*(1+.3*np.sin(2*np.pi*.5*t)),.4,4.0)
    for k,(f,_) in VO.items(): [put('v_'+k,babble(f,1,3),.42) for _ in range(5)]
    # machine speech: eSpeak NG words through a ring modulator and a tin-can filter
    import espeakng_loader as E; lib=ctypes.CDLL(E.get_library_path()); buf=[]; CB=ctypes.CFUNCTYPE(ctypes.c_int,ctypes.POINTER(ctypes.c_short),ctypes.c_int,ctypes.c_void_p); cb=CB(lambda w,n,e:(buf.append(np.ctypeslib.as_array(w,(n,)).copy()) if n>0 and w else None) and 0 or 0); sr=lib.espeak_Initialize(2,0,str(E.get_data_path()).encode() if os.path.basename(str(E.get_data_path()))!='espeak-ng-data' else os.path.dirname(str(E.get_data_path())).encode(),0); lib.espeak_SetSynthCallback(cb); lib.espeak_SetVoiceByName(b'en-us'); 
    st=json.load(open('src/data/story.json')); lines=[(k,x) for k,v in st['robot'].items() for x in v]; say=[x[1] for sc in st['scenes'].values() for x in sc['lines'] if x[0]=='auditor']; 
    def speak(text,rate,pitch): buf.clear(); lib.espeak_SetParameter(1,rate,0); lib.espeak_SetParameter(3,pitch,0); lib.espeak_SetParameter(4,8,0); b=text.lower().encode()+b'\0'; lib.espeak_Synth(b,len(b),0,0,0,1,None,None); lib.espeak_Synchronize(); return np.concatenate(buf).astype(float)/32768
    def robot(y,f): y=resample_poly(y,SR,sr); t=np.arange(len(y))/SR; q=y*(.45+.75*np.sin(2*np.pi*f*t)); d=int(.011*SR); q[d:]+=.55*q[:-d]; q=np.round(q*40)/40; q=bp(q,260,4200); return room(np.tanh(q*4)*.5,.45,.22)
    for i,(k,x) in enumerate(lines): put('say_'+k,robot(speak(x,128,[22,34,16,28][i%4]),[52,64,44,58][i%4]),.62 if k!='sphere' else .8)
    for i,x in enumerate(say): put('aud_'+str(i),robot(speak(x.replace('...',', '),108,8),38),.8)
    open(f'{OUT}/sfx.mp3','wb').write(blob); meta['sfx']=idx; print('sfx',len(idx),sum(len(v['v']) for v in idx.values()),len(blob)//1024,'KB','voice rate',sr)
if len(sys.argv)<2 or 'm' in sys.argv[1]:
    for k,v in TH.items(): meta['music'][k]=[theme(k,v),3]
    extra()
elif os.path.exists(f'{OUT}/audio.json'): meta['music']=json.load(open(f'{OUT}/audio.json'))['music']
sfx(); json.dump(meta,open(f'{OUT}/audio.json','w')); 
