# Aurora Hauler. Produced by Jack Orville Rose Jr. Writes all music and sound effects from maths: no samples and no outside tunes.
import numpy as np, subprocess, json, os, sys, soundfile as sf, pyloudnorm as pyln
from scipy.signal import butter, sosfilt
SR=44100; out='public/audio'; os.makedirs(out,exist_ok=True); rng=np.random.default_rng(26); T2=2*np.pi
F=lambda x,k,f,o=2: sosfilt(butter(o,np.array(f)/(SR/2),k,output='sos'),x)
hz=lambda m:440*2**((m-69)/12); tm=lambda n:np.arange(n)/SR
def adsr(n,a,d,s,r): t=tm(n);L=n/SR; return np.minimum(1,t/max(a,1e-4))*(s+(1-s)*np.exp(-np.maximum(0,t-a)/max(d,1e-4)))*np.clip((L-t)/max(r,1e-4),0,1)
def saw(f,n,ph=0,k=40): t=tm(n); return sum(np.sin(T2*f*h*t+ph*h)/h for h in range(1,max(2,min(k,int(10000/f)))))*.55
def sq(f,n,k=30): t=tm(n); return sum(np.sin(T2*f*h*t)/h for h in range(1,max(2,min(k,int(9000/f))),2))*.7
def sweep(x,f0,f1,tau,q=1): # a filter that closes: three fixed bands crossfaded
    n=len(x); e=np.exp(-tm(n)/tau); lo=F(x,'low',f1); hi=F(x,'low',f0); return lo*(1-e)+hi*e
def bass(m,d,bite=1): n=int(d*SR); x=saw(hz(m),n)*.7+saw(hz(m)*1.006,n,1.)*.5+np.sin(T2*hz(m-12)*tm(n))*.7; return np.tanh(sweep(x,900+1500*bite,240,.09)*1.4)*adsr(n,.004,.22,.45,.03)
def pad(m,d,br=1100): n=int(d*SR); x=sum(saw(hz(m)*(1+k),n,rng.random()*6,24) for k in(-.007,-.003,.002,.006))/4; return F(x,'low',br)*adsr(n,d*.18,99,1,d*.22)
def lead(m,d,br=2600,vib=5.2): n=int(d*SR); t=tm(n); p=T2*hz(m)*(t+.0009*np.minimum(1,t/.25)*np.sin(T2*vib*t)/vib*1.2); x=sum(np.sin(p*h)/h**1.15 for h in range(1,12))*.5+.25*np.sin(p*2.005); return F(x,'low',br)*adsr(n,.018,.5,.72,.08)
def glass(m,d=1.8): n=int(d*SR); t=tm(n); f=hz(m); return sum(a*np.sin(T2*f*r*t)*np.exp(-t*k) for r,a,k in((1,.6,2.4),(2.76,.22,4.5),(5.4,.12,8),(.5,.2,2)))*adsr(n,.002,99,1,.1)
def pluck(m,d=.35,br=2400): n=int(d*SR); return sweep(sq(hz(m),n)*.6+saw(hz(m)*1.004,n)*.4,br,500,.07)*adsr(n,.003,.12,.12,.04)
def kick(p=46): n=int(.4*SR); t=tm(n); return np.tanh(np.sin(T2*(p*t+105*(1-np.exp(-t*38))/38))*np.exp(-t*8)*1.8)*.9+F(rng.standard_normal(n),'high',3000)*np.exp(-t*260)*.15
def snare(): n=int(.3*SR); t=tm(n); return F(rng.standard_normal(n),'band',[700,7000])*np.exp(-t*17)*.6+np.sin(T2*(185*t+40*(1-np.exp(-t*40))/40))*np.exp(-t*20)*.5
def hat(d=.035): n=int(d*5*SR); return F(rng.standard_normal(n),'high',7600)*np.exp(-tm(n)/d)*.35
def tom(f): n=int(.45*SR); t=tm(n); return np.sin(T2*(f*t+f*.8*(1-np.exp(-t*24))/24))*np.exp(-t*8)*.9
def metal(): n=int(.6*SR); t=tm(n); return sum(np.sin(T2*f*t+i)*np.exp(-t*k) for i,(f,k) in enumerate(((317,9),(743,13),(1261,18),(2137,26))))*.25+F(rng.standard_normal(n),'band',[1500,6000])*np.exp(-t*30)*.35
def IR(sec,seed): r=np.random.default_rng(seed); n=int(sec*SR); t=tm(n); return np.stack([F(r.standard_normal(n)*np.exp(-t*6.5/sec),'band',[220,6000]) for _ in(0,1)])/np.sqrt(n)*3
class Loop:
    def __init__(s,bpm,bars): s.b=60/bpm; s.n=int(round(s.b*4*bars*SR)); s.d=np.zeros((2,s.n)); s.w=np.zeros((2,s.n)); s.bars=bars
    def put(s,x,beat,g=1,pan=0,w=.25):
        i=int(round(beat*s.b*SR))%s.n; x=x[:s.n]; ix=(np.arange(len(x))+i)%s.n
        for c,k in((0,np.cos((pan+1)*np.pi/4)*g),(1,np.sin((pan+1)*np.pi/4)*g)): s.d[c,ix]+=x*k; s.w[c,ix]+=x*k*w
    def out(s,I): return s.d+np.fft.irfft(np.fft.rfft(s.w,s.n)*np.fft.rfft(np.pad(I[:,:s.n],((0,0),(0,max(0,s.n-I.shape[1])))),s.n),s.n)
meter=pyln.Meter(SR); meta={}
def save(name,x,lufs,loop=True):
    x=x*10**((lufs-meter.integrated_loudness(x.T))/20); x=np.tanh(x/.9)*.88; n=x.shape[1]
    if loop: p=int(.5*SR); x=np.concatenate([x[:,-p:],x,x[:,:p]],1)
    sf.write(f'/tmp/a_{name}.wav',x.T.astype(np.float32),SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'/tmp/a_{name}.wav','-c:a','libmp3lame','-b:a','104k',f'{out}/{name}.mp3'],check=True); meta[name]=round(n/SR,5); print(name,round(n/SR,1),flush=True)
# tune = (bar.beat position, scale step, beats) over 8 bars, played twice with a changed ending. scale steps are offsets from the root
MIN=[0,2,3,5,7,8,10]; DOR=[0,2,3,5,7,9,10]; LYD=[0,2,4,6,7,9,11]; PHR=[0,1,3,5,7,8,10]; MIX=[0,2,4,5,7,9,10]
deg=lambda sc,d:sc[d%7]+12*(d//7)
Z={ # bpm, root, scale, chord roots per bar (steps), bass pattern (16ths: step or None), melody, groove, reverb
 'z0':(116,38,DOR,[0,0,5,3,0,0,6,4],[0,None,0,0,None,0,7,None,0,None,0,4,None,4,3,None],[(0,4,1.5),(1.5,5,.5),(2,4,1),(3,2,1),(4,0,3),(8,2,1.5),(9.5,3,.5),(10,4,1),(11,6,1),(12,5,3),(16,7,1.5),(17.5,6,.5),(18,5,1),(19,4,1),(20,2,2),(22,3,2),(24,4,2),(26,1,2),(28,0,4)],'road',2.4),
 'z1':(108,36,MIN,[0,5,2,6,0,5,3,4],[0,None,None,0,None,None,0,None,2,None,None,2,None,4,None,None],[(0,0,1),(1,2,1),(2,4,1.5),(3.5,3,.5),(4,2,3),(8,4,1),(9,6,1),(10,7,1.5),(11.5,6,.5),(12,4,3),(16,7,1),(17,8,1),(18,9,1.5),(19.5,8,.5),(20,7,2),(22,5,2),(24,3,2),(26,4,2),(28,2,4)],'limp',2.8),
 'z2':(124,40,LYD,[0,1,0,4,5,1,3,4],[0,0,7,0,4,0,7,0,0,0,7,0,4,7,8,7],[(0,7,2),(2,8,1),(3,6,1),(4,4,4),(8,5,2),(10,6,1),(11,4,1),(12,2,4),(16,7,1),(17,9,1),(18,11,2),(20,8,3),(24,6,2),(26,7,2),(28,4,4)],'float',4.6),
 'z3':(132,33,PHR,[0,0,1,0,5,5,1,6],[0,0,None,0,0,None,1,None,0,0,None,0,3,None,1,None],[(0,0,.5),(.5,1,.5),(1,4,2),(4,3,1),(5,1,1),(6,0,2),(8,0,.5),(8.5,1,.5),(9,5,2),(12,4,1),(13,3,1),(14,1,2),(16,7,1.5),(17.5,8,.5),(18,7,1),(19,5,1),(20,4,4),(24,5,1),(25,4,1),(26,3,1),(27,1,1),(28,0,4)],'drive',2.0),
 'z4':(112,35,MIN,[0,6,5,4,0,2,5,4],[0,None,0,None,4,None,0,None,7,None,4,None,3,None,2,None],[(0,4,3),(3,5,1),(4,4,2),(6,3,2),(8,2,3),(11,3,1),(12,2,4),(16,7,3),(19,8,1),(20,7,2),(22,6,2),(24,5,2),(26,6,2),(28,7,4)],'march',4.0)}
def track(z,cfg,hard=0):
    bpm,root,sc,ch,bp,mel,gr,rv=cfg; I=IR(rv,len(gr)*7); A,B,C=[Loop(bpm,16) for _ in range(3)]
    for bar in range(16):
        r=ch[bar%8]; b0=bar*4; tri=[deg(sc,r+k) for k in(0,2,4,6)]
        for i,m in enumerate(tri[:4 if z in('z2','z4') else 3]): A.put(pad(root+24+m,4.4*A.b,900 if gr!='float' else 1500),b0,.085,(i-1)*.45,.5)
        for i,s in enumerate(bp):   # the steady bass
            if s is None: continue
            m=root+deg(sc,r+s) if s<9 else root+12; m=m-12 if m>root+14 else m; A.put(bass(m,A.b*.25*(1.6 if i+1<16 and bp[i+1] is None else .95),.6),b0+i/4,.30 if i%4==0 else .24,0,.05); 
            if i%2==0: B.put(bass(m+12,A.b*.2,1.4),b0+i/4,.10,.25,.1)
        for i in range(8 if gr!='drive' else 16):   # arpeggio
            st=.5 if gr!='drive' else .25; m=root+24+tri[[0,2,1,3,2,1,3,2][i%8]]+(12 if i%8 in(3,6) else 0); B.put(pluck(m,.30,2000 if bar<8 else 3000),b0+i*st,.085,np.sin(i*1.7+bar)*.6,.35)
        for q in range(4):          # drums
            if gr in('road','drive','float') or q%2==0: B.put(kick(),b0+q,.42,0,.04)
            if gr=='limp' and q==2: B.put(kick(),b0+q+.75,.30,0,.04)
            if q%2==1: B.put(snare(),b0+q,.26 if gr!='float' else .16,.05,.22)
            for h in range(4): B.put(hat(.03 if h!=2 else .07),b0+q+h/4,.10 if h%2==0 else .06,.35,.08)
            if gr=='march': B.put(tom(92 if q%2 else 70),b0+q+.5,.26,-.3,.3); B.put(tom(70),b0+q+.75,.16,-.3,.3)
            C.put(kick(52),b0+q+.5,.16,0,.04); C.put(hat(.02),b0+q+.125,.09,-.4,.1); C.put(hat(.02),b0+q+.375,.07,-.4,.1)
        if bar%4==3: [C.put(tom(f),b0+3+i*.25,.36,(i-1.5)*.4,.25) for i,f in enumerate((150,130,105,82))]
        if bar%2==0: C.put(metal(),b0+(2.5 if gr!='march' else 0),.16,.5,.5)
        for i in range(16): C.put(bass(root+12+deg(sc,r)+(12 if i%4==3 else 0),A.b*.18,1.8),b0+i/4,.09,-.2,.08)
    for rep in(0,1):
        for p,d,l in mel:
            if rep and p>=24: d+=(2 if p<28 else 0)
            m=root+36+deg(sc,d); B.put(lead(m,l*B.b*.96),rep*32+p,.13,-.12,.45); C.put(lead(m+(12 if rep else -12),l*C.b*.96,3400),rep*32+p,.09,.2,.4)
            if rep: A.put(glass(m+12),rep*32+p,.05,.3,.6)
    [A.put(glass(root+48+deg(sc,ch[(k//4)%8]+[4,2,6][k%3]),2.4),k+.5,.035,np.sin(k)*.7,.8) for k in range(0,64,3)]
    save(z+'_1',A.out(I),-20); save(z+'_2',B.out(I),-18.5); save(z+'_3',C.out(I),-20)
def menu():
    L=Loop(88,16); I=IR(4.5,3); root=38; sc=DOR; ch=[0,5,3,4]*4
    for bar in range(16):
        r=ch[bar]; [L.put(pad(root+24+deg(sc,r+k),4.5*L.b,800),bar*4,.10,(i-1)*.5,.6) for i,k in enumerate((0,2,4,6))]; L.put(bass(root+deg(sc,r)-(12 if deg(sc,r)>7 else 0),L.b*3.4,.2),bar*4,.26,0,.1)
        for i in range(8): L.put(glass(root+36+deg(sc,r+[0,4,2,6,4,7,6,2][i]),1.6),bar*4+i*.5,.06,np.sin(i*2.1)*.6,.6)
        if bar>=4: L.put(kick(),bar*4,.24,0,.1); L.put(hat(.05),bar*4+2,.10,.3,.3); L.put(tom(80),bar*4+2.5,.16,-.3,.4)
    for rep in(0,1): [L.put(lead(root+36+deg(sc,d),l*L.b*.96,1900),8+rep*32+p,.12,-.1,.6) for p,d,l in((0,4,3),(3,5,1),(4,4,2),(6,2,2),(8,3,3),(11,4,1),(12,1,4),(16,0,3),(19,2,1),(20,4,4))]
    save('menu',L.out(I),-19)
def boss(name,bpm,root,sc,ch,mel,sd):
    L=Loop(bpm,16); I=IR(2.2,sd)
    for bar in range(16):
        r=ch[bar%8]; b0=bar*4
        for i in range(16): s=[0,0,7,0,0,1,0,0,7,0,0,0,3,0,1,0][i]; L.put(bass(root+deg(sc,r+s)-(12 if s==7 else 0),L.b*.24,1.8),b0+i/4,.27 if i%4==0 else .20,0,.05)
        for q in range(4): L.put(kick(50),b0+q,.42,0,.04); L.put(kick(50),b0+q+.75,.20,0,.04) if q%2 else None; L.put(snare(),b0+q,.30,.05,.2) if q%2 else None; [L.put(hat(.025),b0+q+h/4,.09,.35,.08) for h in range(4)]
        [L.put(sweep(saw(hz(root+24+deg(sc,r+k)),int(.32*SR)),3000,700,.08)*adsr(int(.32*SR),.004,.2,.3,.05),b0+p,.11,(i-1)*.5,.4) for p in(0,1.5,2.75) for i,k in enumerate((0,2,4))]; L.put(metal(),b0+3.5,.20,-.5,.4)
        if bar%4==3: [L.put(tom(f),b0+2+i*.25,.34,(i-3)*.2,.25) for i,f in enumerate((170,150,135,120,105,92,80,66))]
    for rep in(0,1): [L.put(lead(root+36+deg(sc,d)+12*rep,l*L.b*.95,3600),rep*32+p,.14,-.1,.4) for p,d,l in mel]
    save(name,L.out(I),-17)
def victory():
    L=Loop(116,8); I=IR(3.5,9); root=38; sc=MIX
    for bar,r in enumerate((0,3,4,0,5,3,4,0)):
        [L.put(pad(root+24+deg(sc,r+k),4.3*L.b,1700),bar*4,.11,(i-1)*.5,.5) for i,k in enumerate((0,2,4,7))]; [L.put(bass(root+deg(sc,r)-(12 if deg(sc,r)>7 else 0),L.b*.45,1),bar*4+i*.5,.25,0,.05) for i in range(8)]; [L.put(kick(),bar*4+q,.34,0,.05) or (L.put(snare(),bar*4+q,.24,0,.3) if q%2 else None) for q in range(4)]
    [L.put(lead(root+36+deg(sc,d),l*L.b*.96,3600),p,.16,0,.5) for p,d,l in((0,4,1),(1,4,.5),(1.5,5,.5),(2,7,2),(4,5,1.5),(5.5,4,.5),(6,3,2),(8,4,1),(9,6,1),(10,8,2),(12,7,4),(16,9,1.5),(17.5,8,.5),(18,7,2),(20,5,1),(21,6,1),(22,7,2),(24,8,1.5),(25.5,6,.5),(26,4,2),(28,7,4))]; save('victory',L.out(I),-17)
# ---- sounds, all in one strip
def sfx():
    S={}; N=lambda d:int(d*SR); ns=lambda n:rng.standard_normal(n)
    def ch(f0,f1,d,tau): t=tm(N(d)); return np.sin(T2*np.cumsum(f1+(f0-f1)*np.exp(-t/tau))/SR)
    def put(n,x,g=1): x=np.asarray(x); x=x*np.clip((len(x)-np.arange(len(x)))/(.008*SR),0,1); S[n]=x/max(1e-6,np.abs(x).max())*g
    for v in range(4):
        k=1+(v-1.5)*.03; n=N(.20);t=tm(n); put(f'shot{v}',ch(1500*k,240,.20,.028)*np.exp(-t*26)+F(ns(n),'band',[500,5200])*np.exp(-t*70)*.8+np.sin(T2*92*t)*np.exp(-t*30)*.7,.42)
        n=N(.26);t=tm(n); put(f'gold{v}',ch(2300*k,420,.26,.035)*np.exp(-t*18)*.8+np.sin(T2*1244*k*t)*np.exp(-t*16)*.35+F(ns(n),'band',[700,7000])*np.exp(-t*60)*.7+np.sin(T2*80*t)*np.exp(-t*24)*.8,.5)
        n=N(.13);t=tm(n); put(f'hit{v}',F(ns(n),'band',[900,6500])*np.exp(-t*55)+np.sin(T2*(620+v*60)*t)*np.exp(-t*45)*.6,.4)
        n=N(.75);t=tm(n); b=F(np.cumsum(ns(n))/40,'high',40); put(f'boom{v}',np.tanh((F(ns(n),'low',1500-v*150)*np.exp(-t*7)*1.6+np.sin(T2*(62*t+90*(1-np.exp(-t*20))/20))*np.exp(-t*6)*1.5+F(ns(n),'high',2600)*np.exp(-t*22)*.5)*1.6),.72)
        n=N(.4);t=tm(n); cr=np.zeros(n); [cr.__setitem__(slice(i,i+300),cr[i:i+300]+ns(300)*np.exp(-np.arange(300)/60)*rng.uniform(.3,1)) for i in (rng.random(26)**1.8*(n-400)).astype(int)]; put(f'ice{v}',F(cr,'band',[1400,9000])*np.exp(-t*6)+sum(np.sin(T2*f*(1+v*.03)*t)*np.exp(-t*24) for f in(2100,3170,4430))*.18,.5)
        n=N(.32);t=tm(n); put(f'rock{v}',F(ns(n),'band',[180,1700])*np.exp(-t*15)+np.sin(T2*(120+v*8)*t)*np.exp(-t*20)*.9,.6)
        n=N(.2);t=tm(n); put(f'land{v}',F(ns(n),'low',700)*np.exp(-t*20)+np.sin(T2*(70+v*5)*t)*np.exp(-t*24)*1.2+F(ns(n),'high',3500)*np.exp(-t*40)*.18,.5)
        put(f'spark{v}',glass([86,88,91,93][v],.35)*np.exp(-tm(N(.35))*7),.26)
        n=N(.22);t=tm(n); put(f'efire{v}',ch(420*k,900,.22,.05)*np.exp(-t*16)*.8+F(ns(n),'band',[1500,4000])*np.exp(-t*40)*.4,.30)
    n=N(.34);t=tm(n); put('jump',ch(170,430,.34,.12)*np.exp(-t*9)*.7+F(ns(n),'band',[400,3000])*np.exp(-t*13)*.8,.5); n=N(1.3);t=tm(n); put('geyser',F(ns(n),'band',[250,5200])*np.minimum(1,t/.03)*np.exp(-t*2.6),.75); n=N(.7);t=tm(n); put('vent',F(ns(n),'band',[300,2400])*np.minimum(1,t/.05)*np.exp(-t*4)*(1+.4*np.sin(T2*31*t)),.4)
    n=N(1.7);t=tm(n); put('crash',np.tanh((F(ns(n),'low',1100)*np.exp(-t*3.2)*2+np.sin(T2*(46*t+110*(1-np.exp(-t*12))/12))*np.exp(-t*3)*1.6+sum(np.sin(T2*f*t)*np.exp(-t*k) for f,k in((231,6),(577,9),(1130,12)))*.35)*1.7),.9); n=N(.5);t=tm(n); put('hurt',np.tanh((F(ns(n),'band',[200,2600])*np.exp(-t*10)*1.6+ch(500,110,.5,.09)*np.exp(-t*7))*1.6),.75)
    n=N(.3);t=tm(n); put('ping',sum(np.sin(T2*f*t)*np.exp(-t*k) for f,k in((1870,20),(2960,28),(4400,36))),.32); n=N(.9);t=tm(n); put('shieldup',ch(300,900,.9,.3)*np.exp(-t*3)*.6+np.sin(T2*1200*t)*np.exp(-t*4)*.2,.4); put('shieldbreak',F(ns(n),'high',2500)*np.exp(-t*9)*.6+ch(1400,200,.9,.12)*np.exp(-t*6),.6)
    def seq(ms,st,d,f=pluck,g=1): x=np.zeros(N(st*len(ms)+d)); [x.__setitem__(slice(N(i*st),N(i*st)+len(y)),x[N(i*st):N(i*st)+len(y)]+y) for i,m in enumerate(ms) for y in [f(m,d)]]; return x*g
    put('power',seq([62,69,74,78,81],.07,.5,lambda m,d:pluck(m,d,4200)),.55); put('life',seq([74,78,81,86,90,93],.09,.6,glass),.55); put('mitten',seq([81,84,88,93],.10,.9,glass),.55); put('checkpoint',seq([62,69,74],.11,.9,lambda m,d:lead(m,d,3200)),.55); put('chain',seq([79,86],.05,.3,glass),.4); put('squad',seq([74,79,83],.05,.4,glass),.4); put('secret',seq([69,72,76,80,84,88],.10,1.0,glass),.55); put('unlock',seq([62,66,69,74,78],.09,.9,lambda m,d:lead(m,d,3000)),.5)
    n=N(.09);t=tm(n); put('move',np.sin(T2*880*t)*np.exp(-t*60)+np.sin(T2*1760*t)*np.exp(-t*80)*.3,.25); put('ok',seq([74,81],.05,.22,glass),.38); put('back',seq([74,67],.05,.2,glass),.32); put('start',seq([50,57,62,69,74],.06,.8,lambda m,d:lead(m,d,3400)),.6); put('denied',seq([50,49],.09,.2,lambda m,d:bass(m,d,1)),.4)
    n=N(.5);t=tm(n); put('beamwarn',np.sin(T2*np.cumsum(700+900*t/.5)/SR)*(.5+.5*np.sign(np.sin(T2*18*t)))*np.minimum(1,t/.02),.28); n=N(.55);t=tm(n); put('beam',np.tanh((saw(110,n)*.8+F(ns(n),'band',[800,7000])*.7+np.sin(T2*1400*t)*.3)*np.exp(-t*5)*1.8),.6); n=N(.5);t=tm(n); put('dropwarn',np.sin(T2*(980-t*500)*t)*(.5+.5*np.sign(np.sin(T2*12*t)))*np.exp(-t*2),.28); n=N(.6);t=tm(n); put('thud',np.tanh((np.sin(T2*(48*t+70*(1-np.exp(-t*18))/18))*np.exp(-t*7)*1.8+F(ns(n),'low',900)*np.exp(-t*12)+metal()[:n]*.5)*1.5),.75)
    n=N(1.3);t=tm(n); put('rumble',F(ns(n),'low',160)*np.minimum(1,t/.3)*np.clip((1.3-t)/.4,0,1)*(1+.4*np.sin(T2*9*t)),.7); put('quake',np.tanh((F(ns(n),'low',420)*np.exp(-t*3)*2+S['ice1'][:n].tolist().__len__()*0+F(ns(n),'high',2500)*np.exp(-t*12)*.4)*1.8),.8); n=N(1.2);t=tm(n); put('burst',np.tanh((F(ns(n),'band',[80,1800])*np.exp(-t*4)*2+ch(160,45,1.2,.2)*np.exp(-t*3)*1.2)*1.5),.8)
    n=N(1.5);t=tm(n); put('flare',ch(200,1500,1.5,.35)*np.exp(-t*2.4)*.6+sum(np.sin(T2*f*t)*np.exp(-t*2.6) for f in(587,880,1175,1760))*.25+F(ns(n),'high',3000)*np.exp(-t*4)*.3,.7); n=N(2.2);t=tm(n); put('phase',np.tanh((F(ns(n),'low',900)*np.exp(-t*2)*1.8+ch(300,40,2.2,.3)*np.exp(-t*2)+metal().tolist().__len__()*0)*1.6),.85); n=N(3.2);t=tm(n); put('bossdead',np.tanh((F(ns(n),'low',1000)*np.exp(-t*1.3)*2+ch(260,28,3.2,.5)*np.exp(-t*1.2)*1.3+F(ns(n),'high',2000)*np.exp(-t*3)*.4)*1.7),.95)
    n=N(1.1);t=tm(n); put('warning',(sq(311,n)*.5+sq(415,n)*.5)*(.5+.5*np.sign(np.sin(T2*3.6*t)))*np.clip((1.1-t)/.2,0,1),.34); n=N(.35);t=tm(n); put('dartin',ch(2600,500,.35,.14)*np.exp(-t*5),.25); put('lid',metal()[:N(.3)]*np.exp(-tm(N(.3))*10),.25); put('hop',ch(180,520,.3,.09)*np.exp(-tm(N(.3))*9),.28); put('fold',F(ns(N(.22)),'band',[500,3500])*np.exp(-tm(N(.22))*18),.3); put('enter',seq([84,79],.07,.25,glass),.2); put('creak',F(ns(N(.4)),'band',[1800,5200])*(.5+.5*np.sign(np.sin(T2*34*tm(N(.4)))))*np.exp(-tm(N(.4))*5),.3); put('sawwarn',saw(196,N(.8),0,30)*(.6+.4*np.sin(T2*37*tm(N(.8))))*np.minimum(1,tm(N(.8))/.2)*np.clip((.8-tm(N(.8)))/.1,0,1)+F(ns(N(.8)),'high',4000)*.25,.35); put('lob',ch(300,140,.3,.1)*np.exp(-tm(N(.3))*10)+F(ns(N(.3)),'low',800)*np.exp(-tm(N(.3))*24),.4); put('gust',F(ns(N(1.8)),'band',[250,1400])*np.sin(np.pi*np.clip(tm(N(1.8))/1.8,0,1))**1.5,.45); put('type',np.sin(T2*620*tm(N(.03)))*np.exp(-tm(N(.03))*120),.12); put('thaw',S['ice2'][:N(.35)]*.6+seq([86,91],.06,.25,glass)[:N(.35)] if len(seq([86,91],.06,.25,glass))>=N(.35) else S['ice2'],.4)
    # engine and wind loops
    n=N(2); t=tm(n); f=52; e=sum(np.sin(T2*f*h*t+h*h*.7)*a for h,a in((1,.8),(2,.7),(3,.35),(4,.3),(6,.2),(8,.12)))*(1+.25*np.sin(T2*13*t)); nz=F(np.concatenate([ns(n)]*2),'band',[200,1400])[n:]; k=N(.2); fd=np.linspace(0,1,k); nn=nz.copy(); nn[:k]=nz[:k]*fd+nz[-k:]*(1-fd); put('engine',e+nn*.35,.5); S['engine']=(lambda x:x/np.abs(x).max()*.5)(e+nn*.35)
    n=N(4); w=F(np.concatenate([ns(n)]*2),'band',[180,1100])[n:]*(1+.5*np.sin(T2*tm(n)/4*2)+.3*np.sin(T2*tm(n)/4*5)); k=N(.5); fd=np.linspace(0,1,k); w2=w.copy(); w2[:k]=w[:k]*fd+w[-k:]*(1-fd); S['wind']=w2/np.abs(w2).max()*.5
    strip=[];ix={};a=0
    for n0,x in S.items(): ix[n0]=[round(a/SR,4),round(len(x)/SR,4)]; g=np.zeros(N(.06)); strip+=[x,g]; a+=len(x)+len(g)
    x=np.concatenate(strip); sf.write('/tmp/sfx.wav',x.astype(np.float32),SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/sfx.wav','-ac','1','-c:a','libmp3lame','-b:a','128k',f'{out}/sfx.mp3'],check=True); json.dump(ix,open(f'{out}/sfx.json','w'),separators=(',',':')); print('sfx',len(ix),round(a/SR,1),'s')
sfx(); [track(z,c) for z,c in Z.items()]; menu()
boss('boss',140,33,PHR,[0,0,1,1,5,5,6,1],[(0,0,1),(1,1,.5),(1.5,3,.5),(2,4,2),(4,5,1),(5,4,1),(6,3,2),(8,0,1),(9,1,.5),(9.5,4,.5),(10,5,2),(12,7,2),(14,5,2),(16,8,2),(18,7,1),(19,5,1),(20,4,3),(24,3,1),(25,4,1),(26,5,1),(27,3,1),(28,1,4)],5)
boss('warden',126,30,MIN,[0,5,3,4,0,5,6,4],[(0,4,2),(2,7,2),(4,6,1),(5,4,1),(6,2,2),(8,3,2),(10,5,2),(12,4,4),(16,7,2),(18,9,2),(20,8,1),(21,7,1),(22,5,2),(24,6,2),(26,4,2),(28,7,4)],8); victory(); json.dump(meta,open(f'{out}/music.json','w'),separators=(',',':'))
