# Original score and sounds for Six Lantern Towns. Everything is synthesised here. Produced by Jack Orville Rose Jr
import numpy as np, subprocess, os, sys
SR=44100; OUT='/home/claude/six/web/assets/'; R=np.random.default_rng(6)
def mp3(name,x,br='112k'):
    x=np.clip(x,-1,1); p='/tmp/a_%s.raw'%name.replace('/','_'); (x*32767).astype('<i2').tofile(p); ch=1 if x.ndim==1 else 2
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(SR),'-ac',str(ch),'-i',p,'-b:a',br,OUT+name+'.mp3'],check=True); os.remove(p)
def T(d): return np.arange(int(d*SR))/SR
def hz(m): return 440*2**((m-69)/12)
def bell(m,d=3.2,b=1.0):
    t=T(d);f=hz(m);x=np.zeros_like(t)
    for k,a,dc in [(1,1,1.0),(2.003,.45,1.7),(2.76,.32*b,2.6),(4.07,.2*b,3.6),(5.43,.12*b,5),(8.2,.05*b,8)]: x+=a*np.sin(6.2832*f*k*t)*np.exp(-t*dc*1.5)
    x*=np.minimum(1,t/.003); x[-2000:]*=np.linspace(1,0,2000); return x*.3
def pad(m,d):
    t=T(d);f=hz(m);x=sum(np.sin(6.2832*f*(1+dt)*t+p)+.35*np.sin(6.2832*2*f*(1+dt)*t+p)+.12*np.sin(6.2832*3*f*(1-dt)*t) for dt,p in [(-.0025,0),(0,1.3),(.0028,2.4)])
    e=np.minimum(1,t/(d*.3))*np.minimum(1,(d-t)/(d*.3)); return x*e*.07
def bass(m,d):
    t=T(d);f=hz(m);x=np.tanh(1.6*np.sin(6.2832*f*t)+.4*np.sin(12.566*f*t)); return x*np.minimum(1,t/.02)*np.exp(-t*1.1/d)*np.minimum(1,(d-t)/.05)*.32
def heart(soft=1):
    t=T(.55);f=46+34*np.exp(-t*28);return np.sin(6.2832*np.cumsum(f)/SR)*np.exp(-t*9)*.75*soft
def drum(d=.5,f0=120,f1=48,n=.25):
    t=T(d);f=f1+(f0-f1)*np.exp(-t*30);x=np.sin(6.2832*np.cumsum(f)/SR)*np.exp(-t*8);return (x+n*R.standard_normal(len(t))*np.exp(-t*45))*.6
def hat(d=.09):
    t=T(d);x=np.diff(R.standard_normal(len(t)+1));return x*np.exp(-t*60)*.09
def pluck(m,d=.7):
    t=T(d);f=hz(m);x=sum(np.sin(6.2832*f*k*t)/k*np.exp(-t*(3+k*2.2)) for k in range(1,7));return x*np.minimum(1,t/.002)*.17
def strings(m,d):
    t=T(d);f=hz(m)*(1+.003*np.sin(6.2832*5.1*t));ph=np.cumsum(f)/SR;x=sum(np.sin(6.2832*k*ph)/k**1.3 for k in range(1,9));return x*np.minimum(1,t/.25)*np.minimum(1,(d-t)/.3)*.09
IRs={}
def verb(x,sec=2.6,wet=.3):
    n=int(sec*SR)
    if sec not in IRs:
        t=np.arange(n)/SR;ir=R.standard_normal((n,2))*np.exp(-t*6.9/sec)[:,None];k=np.exp(-np.arange(60)/14);k/=k.sum()
        ir=np.stack([np.convolve(ir[:,c],k)[:n] for c in(0,1)],1);IRs[sec]=ir/np.sqrt((ir**2).sum(0))
    ir=IRs[sec];N=len(x);W=1<<int(np.ceil(np.log2(N+n)));y=np.stack([np.fft.irfft(np.fft.rfft(x[:,c],W)*np.fft.rfft(ir[:,c],W),W)[:N+n] for c in(0,1)],1)
    out=np.zeros((N,2));out+=x;out+=wet*y[:N];out[:n]+=wet*y[N:N+n];return out   # tail wraps so the loop is seamless
class Mix:
    def __init__(s,sec): s.n=int(sec*SR);s.b=np.zeros((s.n,2))
    def add(s,t,x,g=1,p=0):
        i=int(t*SR)%s.n;L=np.stack([x*np.cos((p+1)*.7854),x*np.sin((p+1)*.7854)],1)*g*1.2
        while len(L): k=min(len(L),s.n-i);s.b[i:i+k]+=L[:k];L=L[k:];i=0
# theme: bpm, 8 bar chords (root + quality), scale, melody seed, flavour
MIN=[0,3,7,10];MAJ=[0,4,7,11];SUS=[0,5,7,12]
THEMES={
 'south':  dict(bpm=72,ch=[(50,MAJ),(47,MIN),(43,MAJ),(45,SUS)]*2,mel=[74,78,81,None,79,78,74,None,71,74,76,78,None,76,74,None],v=2.4),
 'twin':   dict(bpm=80,ch=[(52,MIN),(48,MAJ),(55,MAJ),(50,SUS)]*2,mel=[76,None,79,83,None,81,79,76,None,74,76,79,78,None,74,71],v=2.2),
 'glacier':dict(bpm=66,ch=[(49,MIN),(45,MAJ),(52,MAJ),(47,SUS)]*2,mel=[85,None,None,83,80,None,76,None,78,None,80,None,None,73,None,76],v=3.6),
 'ring':   dict(bpm=92,ch=[(45,MIN),(53,MAJ),(50,MIN),(52,SUS)]*2,mel=[81,84,None,83,81,None,76,77,79,None,77,76,74,None,72,76],v=2.0),
 'dome':   dict(bpm=100,ch=[(47,MIN),(43,MAJ),(50,MAJ),(54,SUS)]*2,mel=[83,None,86,85,83,None,78,None,81,83,None,79,78,76,None,78],v=3.0),
 'menu':   dict(bpm=60,ch=[(50,MAJ),(45,SUS),(47,MIN),(43,MAJ)]*2,mel=[78,None,81,None,86,None,None,85,81,None,78,None,76,None,74,None],v=3.4),
 'boss':   dict(bpm=112,ch=[(38,MIN),(38,MIN),(46,MAJ),(45,SUS)]*2,mel=[74,77,None,81,80,None,77,74,73,None,74,77,None,82,81,None],v=2.0),
 'loom':   dict(bpm=120,ch=[(42,MIN),(50,MAJ),(47,MIN),(49,SUS)]*2,mel=[78,None,81,85,None,84,81,78,80,None,81,78,None,73,76,77],v=2.6),
}
def theme(name):
    d=THEMES[name];q=60/d['bpm'];L=32*q;rng=np.random.default_rng(len(name)*31+d['bpm']);calm,tense,dang=Mix(L),Mix(L),Mix(L);boss=name in('boss','loom')
    for b,(r,c) in enumerate(d['ch']):
        t=b*4*q
        for i,n in enumerate(c): calm.add(t,pad(r+n+(12 if r<48 else 0),4.6*q),.95,(i-1.5)*.4)
        for i in range(4):
            if i%2==0: calm.add(t+i*q,heart(.8),.9); calm.add(t+i*q+.3*q,heart(.5),.7)
        for i in range(8):   # running glass figure
            n=c[(i*3+b)%4]+(12 if i%3 else 24); tense.add(t+i*q/2,bell(r+n+12*(r<46),1.2,.6),.34,.6*(-1)**i)
        for i in range(4): tense.add(t+i*q,bass(r-12 if r>=48 else r,q*.95),.75)
        tense.add(t+1*q,hat(),1.1,.3);tense.add(t+3*q,hat(),1.1,-.3)
        for i in range(8): 
            if i in(0,3,6): dang.add(t+i*q/2,drum(),1.0)
            dang.add(t+i*q/2,hat(),1.2,.4*(-1)**i)
        for i in range(8): dang.add(t+i*q/2,strings(r+[0,0,c[1],0,c[2],0,c[1],0][i]+(12 if r<48 else 0),q*.46),1.0,-.3)
        dang.add(t,strings(r+c[2]+12,4*q),.6,.4)
    for rep in range(2):
        for i,m in enumerate(d['mel']):
            if m is None: continue
            t=(rep*16+i)*q; mm=m+(0 if rep==0 else [0,0,-12,0][i%4]); calm.add(t+rng.uniform(-.008,.008),bell(mm,3.4,.8),.62,.5*np.sin(i)); 
            if i%4==0: calm.add(t+q*.5,bell(mm+7 if name!='glacier' else mm+12,2.6,.5),.2,-.5)
            if boss: dang.add(t,strings(m-12,q*.95),.8,.2)
    pre=int(.12*SR)
    for ln,m,w in(('calm',calm,.42),('tense',tense,.24),('danger',dang,.14)):
        x=verb(m.b,d['v'],w); x=np.tanh(x*.9)*.62; x=np.concatenate([x[-pre:],x,x[:pre]]); mp3(f'music/{name}_{ln}',x,'104k')
    return L
def victory():
    q=.5;m=Mix(14)
    for i,(t,n) in enumerate([(0,62),(1,66),(2,69),(3,74),(4,73),(5,69),(6,71),(7,74),(8,78),(10,81),(12,86)]):
        m.add(t*q,bell(n+12,4),.8,(-1)**i*.3); m.add(t*q,bell(n,4),.45)
    for t,r in((0,50),(4,45),(6,43),(8,50)): 
        for n in MAJ if r!=45 else SUS: m.add(t*q,pad(r+n,5.5),1.4)
        m.add(t*q,bass(r-12,2),.8);m.add(t*q,heart(),.8)
    mp3('music/victory',np.tanh(verb(m.b,3.4,.4))*.75)
def dark():
    m=Mix(9)
    for i,n in enumerate([74,73,69,66,62,57]): m.add(i*.75,bell(n,4.5,.5),.7,.3*(-1)**i)
    for n in(38,45,50,53): m.add(0,pad(n,8),1.5)
    m.add(5.2,heart(),1);m.add(5.5,heart(.5),1);mp3('music/dark',np.tanh(verb(m.b,3.8,.45))*.7)
class V(np.ndarray): pass
def seq(l):
    l=list(l)
    n=max(len(a) for a in l);return sum(np.pad(a,(0,n-len(a))) for a in l)
# ---------------- sounds
def lp(x,fc):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(f/fc)**4)**.5,len(x))
def hp(x,fc):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*(f/fc)**2/(1+(f/fc)**4)**.5,len(x))
def nz(d): return R.standard_normal(int(d*SR))
def sweep(a,b,d,sh=1): t=T(d);f=a*(b/a)**((t/d)**sh);return np.sin(6.2832*np.cumsum(f)/SR)
def env(d,a,k): t=T(d);return np.minimum(1,t/a)*np.exp(-t*k)
def boom(d,fc,k,sub=60): return lp(nz(d),fc)*env(d,.003,k)*3+sweep(sub*2.4,sub*.55,d,.4)*env(d,.002,k*.8)*.9
def norm(x,p=.85): 
    x=x-x.mean();x=x*p/np.abs(x).max();n=min(600,len(x)//4);x[-n:]*=np.linspace(1,0,n);return x
def room(x,sec=1.2,wet=.25):
    n=int(sec*SR);ir=R.standard_normal(n)*np.exp(-np.arange(n)/SR*6.9/sec);ir=lp(ir,3500);ir/=np.sqrt((ir**2).sum());W=1<<int(np.ceil(np.log2(len(x)+n)))
    y=np.fft.irfft(np.fft.rfft(x,W)*np.fft.rfft(ir,W),W)[:len(x)+n//2];y*=wet;y[:len(x)]+=x;return y
def cr(d,n,fc=1800):  # crackle
    x=np.zeros(int(d*SR))
    for _ in range(n): i=R.integers(0,len(x)-900);x[i:i+900]+=R.uniform(.2,1)*R.standard_normal(900)*np.exp(-np.arange(900)/R.uniform(20,160))
    return hp(x,fc)
S={
 'fire':  lambda v:room(boom(.5,900+v*120,13,70)+hp(nz(.5),2500)*env(.5,.001,38)*.7+sweep(300,1500,.5)*env(.5,.02,14)*.06),
 'burst': lambda v:room(boom(1.3,700+v*140,5.2,52)+cr(1.3,60)*env(1.3,.05,3)*.5+bell(74+v*2,1.3)*.22,1.8,.35),
 'pop':   lambda v:room(boom(.6,1500+v*200,11,90)+cr(.6,26)*env(.6,.01,6)*.7+bell([81,83,86,88][v],.6)*.3),
 'town':  lambda v:room(boom(1.8,420+v*50,3.2,38)*1.2+cr(1.8,70,900)*env(1.8,.1,2)*.8,2,.4),
 'dark':  lambda v:room(sweep(520,70,1.9,.7)*env(1.9,.02,1.6)*.6+bell(57,1.9)*.8+boom(1.9,300,3,34),2.4,.5),
 'ruin':  lambda v:room(boom(.9,350+v*60,7,44)),
 'splash':lambda v:room(hp(lp(nz(.9),2600+v*300),300)*env(.9,.02,6)+lp(nz(.9),400)*env(.9,.01,9)),
 'skip':  lambda v:hp(lp(nz(.4),4200),500)*env(.4,.004,13)+sweep(500+v*60,900,.4)*env(.4,.004,16)*.35,
 'clink': lambda v:room(bell(98+v*2,.5,2)+hp(nz(.5),4000)*env(.5,.001,50)*.25,.7,.2),
 'crack': lambda v:room(cr(.7,40,700)*env(.7,.004,6)+boom(.7,1200,14,80)*.6,1.2,.35),
 'icefall':lambda v:room(cr(2.2,160,500)*env(2.2,.08,1.6)+boom(2.2,500,2.4,40),2.2,.45),
 'split': lambda v:cr(.45,30,900)*env(.45,.002,9)+sweep(900,300,.45)*env(.45,.003,12)*.4,
 'warn':  lambda v:seq(np.concatenate([np.zeros(int(i*.16*SR)),bell(93+v,.6,1.5),np.zeros(int((2-i)*.16*SR))]) for i in range(3)),
 'shard': lambda v:sweep(2600+v*200,500,.6,.7)*env(.6,.03,4)*.35+hp(nz(.6),1800)*env(.6,.15,5)*.5,
 'kite':  lambda v:sweep(300+v*20,620,.9)*np.sin(6.2832*9*T(.9))*env(.9,.15,2.2)*.6+hp(nz(.9),1200)*env(.9,.2,3)*.2,
 'hum':   lambda v:lp(np.sign(sweep(62+v*4,124,1.6)),700)*np.minimum(1,T(1.6)/.8)*np.minimum(1,(1.6-T(1.6))/.3),
 'snuff': lambda v:sweep(900,140,1.1)*np.sin(6.2832*14*T(1.1))**2*env(1.1,.2,1.4)+lp(nz(1.1),800)*env(1.1,.3,2),
 'hatch': lambda v:cr(.5,18,600)*env(.5,.01,6)+sweep(180+v*20,420,.5)*env(.5,.02,8)*.6,
 'dodge': lambda v:hp(lp(nz(.3),5000),900)*np.sin(3.1416*T(.3)/.3)**2,
 'empty': lambda v:hp(nz(.12),1500)*env(.12,.001,60)+np.pad(hp(nz(.05),900)*env(.05,.001,90),(0,int(.12*SR)-int(.05*SR))),
 'tick':  lambda v:hp(nz(.07),2600)*env(.07,.001,90)+bell(100+v,.07)*.4,
 'switch':lambda v:hp(nz(.12),1200)*env(.12,.001,55)*.7+bell(79+v*2,.12)*.9,
 'fling': lambda v:hp(lp(nz(.5),1500),200)*np.sin(3.1416*T(.5)/.5)**2+sweep(160,90,.5)*env(.5,.02,6)*.5,
 'lamp':  lambda v:room(sum(sweep(f,f*2,2.9,.4) for f in(82,123,165))*np.minimum(1,T(2.9)/.25)*np.minimum(1,(2.9-T(2.9))/.7)*.4+hp(nz(2.9),3000)*np.minimum(1,T(2.9))*np.minimum(1,(2.9-T(2.9)))*.12,2,.4),
 'grant': lambda v:room(seq(np.pad(bell(n,1.2),(int(i*.09*SR),int((.36-i*.09)*SR))) for i,n in enumerate((74,78,81,86))),1.6,.35),
 'pair':  lambda v:room(bell(86,1)+bell(93,1)*.8,1.4,.4),
 'chain': lambda v:bell([86,88,90,93][v],.9)+bell([93,95,97,100][v],.9)*.4,
 'relit': lambda v:room(seq(np.pad(bell(n,1.6),(int(i*.14*SR),int((.42-i*.14)*SR))) for i,n in enumerate((62,69,74,81))),2.2,.5),
 'shield':lambda v:room(bell(84,1.1,2)+sweep(1200,2400,1.1)*env(1.1,.01,6)*.2,1.4,.4),
 'secret':lambda v:room(seq(np.pad(bell(n,1),(int(i*.07*SR),int((.42-i*.07)*SR))) for i,n in enumerate((86,90,93,97,98,102,105))),1.6,.4),
 'bossin':lambda v:room(lp(np.tanh(3*sweep(48,31,3.2)),420)*np.minimum(1,T(3.2)/.9)*np.minimum(1,(3.2-T(3.2))/.8)+lp(nz(3.2),220)*np.minimum(1,T(3.2)/1.4)*np.exp(-T(3.2)*.5)*1.6,3,.5),
 'bosshit':lambda v:room(boom(.5,1100+v*150,10,64)+bell(50+v*3,.5,2)*.8,1.2,.3),
 'bossopen':lambda v:room(sweep(200,800,.7,1.5)*env(.7,.2,2)*.6+bell(88,.7),1.4,.3),
 'phase': lambda v:room(boom(2.4,600,1.9,30)*1.3+cr(2.4,120,600)*env(2.4,.1,1.5)*.6,2.8,.5),
 'bossdie':lambda v:room(seq(np.pad(boom(1.6,500+i*90,3,34),(int(i*.42*SR),int((2.52-i*.42)*SR))) for i in range(7)),3.4,.5),
 'nodedie':lambda v:room(boom(1,1000,6,50)+cr(1,70,700)*env(1,.01,3)+bell(62,1)*.6,1.6,.4),
 'ferry': lambda v:room((lp(np.sign(sweep(147,146,1.7)),900)+lp(np.sign(sweep(185,184,1.7)),900))*np.minimum(1,T(1.7)/.1)*np.minimum(1,(1.7-T(1.7))/.3)*.5,2.4,.5),
 'balloon':lambda v:room(bell(81,.8)+np.sin(6.2832*330*T(.8))*env(.8,.05,4)*.4,1.4,.3),
 'cut':   lambda v:pluck(62+v*3,.8)*3+hp(nz(.8),3000)*env(.8,.001,40)*.4,
 'thread':lambda v:pluck(45+v*2,1.2)*2+sweep(140,150,1.2)*env(1.2,.3,1.5)*.4,
 'hover': lambda v:hp(nz(.05),2500)*env(.05,.001,110)+bell(88,.05)*.5,
 'click': lambda v:hp(nz(.18),1800)*env(.18,.001,70)*.7+bell(74,.18)*1.1,
 'back':  lambda v:hp(nz(.18),1200)*env(.18,.001,70)*.6+bell(67,.18)*1.1,
 'start': lambda v:room(bell(62,2)+np.pad(bell(69,1.8),(int(.2*SR),0))[:int(2*SR)]+np.pad(bell(74,1.6),(int(.4*SR),0))[:int(2*SR)]+boom(2,300,2.5,40)*.6,2.6,.5),
 'bannerin':lambda v:room(hp(nz(.5),3500)*env(.5,.1,9)*.35+bell(69+v*5,.5)*.9,1.2,.3),
 'waveend':lambda v:room(seq(np.pad(bell(n,1.4),(int(i*.12*SR),int((.24-i*.12)*SR))) for i,n in enumerate((69,74,78))),1.8,.4),
 'radio': lambda v:hp(lp(nz(.16),3200),700)*np.minimum(1,T(.16)/.01)*np.minimum(1,(.16-T(.16))/.03)*.5,
}
MULTI={'fire','burst','pop','town','ruin','splash','skip','clink','crack','split','shard','tick','bosshit','chain','hatch','dodge','cut','fling'}
if __name__=='__main__':
    w=sys.argv[1]
    if w=='sfx':
        n=0
        for k,f in S.items():
            for v in range(4 if k in MULTI else 1): mp3(f'sfx/{k}{v}',norm(f(v)),'96k');n+=1
        # ambience: seamless 12 s beds
        def bed(name,x): 
            c=int(1.5*SR);y=x[:-c].copy();u=np.linspace(0,1,c);y[:c]=y[:c]*np.sqrt(u)+x[-c:]*np.sqrt(1-u);p=int(.12*SR);mp3('sfx/'+name,norm(np.concatenate([y[-p:],y,y[:p]]),.5),'80k')
        t=T(13.5);sw=lambda a,p:.6+.4*np.sin(6.2832*t/a+p)
        bed('amb_water',lp(nz(13.5),700)*sw(4.5,0)+hp(lp(nz(13.5),2600),700)*sw(3.1,2)*.35)
        bed('amb_wind',lp(nz(13.5),420)*sw(6.7,1)*1.4+hp(lp(nz(13.5),1100),500)*sw(4.1,0)*.5)
        bed('amb_storm',lp(nz(13.5),1500)*sw(5,0)+hp(nz(13.5),3000)*.5)
        print(n)
    elif w=='jingles': victory();dark()
    else:
        import json;print(json.dumps({w:theme(w)}))
