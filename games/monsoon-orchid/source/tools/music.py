# Monsoon Orchid. Produced by Jack Orville Rose Jr
# Original score: wooden drums, marimba, a reed flute and soft strings, all synthesised here.
import numpy as np, subprocess, os, sys
SR=44100; OUT='public/assets/audio'; os.makedirs(OUT,exist_ok=True); rng=np.random.default_rng(5)
f=lambda m:440*2**((m-69)/12)
def env(n,a,d): t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/d)
def marimba(m,v=1): n=int(SR*1.3); t=np.arange(n)/SR; F=f(m); return v*(np.sin(2*np.pi*F*t)*env(n,.002,.38*(60/m)**1.3)+.28*np.sin(2*np.pi*F*3.93*t)*env(n,.001,.09)+.08*np.sin(2*np.pi*F*9.6*t)*env(n,.001,.03)+.04*rng.standard_normal(n)*env(n,.0005,.006))
def log(F,v=1,d=.12): n=int(SR*.6); t=np.arange(n)/SR; ph=2*np.pi*np.cumsum(F*(1+.35*np.exp(-t/.018)))/SR; return v*(np.sin(ph)*env(n,.001,d)+.35*np.sin(ph*2.32)*env(n,.001,d*.45)+.18*rng.standard_normal(n)*env(n,.0005,.01))
def drum(v=1,F=62): n=int(SR*1.1); t=np.arange(n)/SR; ph=2*np.pi*np.cumsum(F*(1+1.1*np.exp(-t/.03)))/SR; k=np.sin(ph)*env(n,.002,.3); nz=np.convolve(rng.standard_normal(n),np.ones(24)/24,'same'); return v*(k+.9*nz*env(n,.001,.045))
def shaker(v=1): n=int(SR*.12); x=rng.standard_normal(n); x=np.diff(x,prepend=0); return v*.16*x*np.minimum(1,np.arange(n)/SR/.02)*np.exp(-np.arange(n)/SR/.03)
def flute(m,dur,v=1): n=int(SR*(dur+.25)); t=np.arange(n)/SR; vib=1+.006*np.sin(2*np.pi*5.1*t)*np.clip((t-.25)*3,0,1); ph=2*np.pi*np.cumsum(f(m)*vib)/SR; e=np.clip(t/.07,0,1)*np.clip((dur+.2-t)/.2,0,1); br=np.convolve(rng.standard_normal(n),np.ones(9)/9,'same'); return v*e*(np.sin(ph)+.22*np.sin(2*ph)+.07*np.sin(3*ph)+.10*br)
def pad(ms,dur,v=1):
    n=int(SR*(dur+1.2)); t=np.arange(n)/SR; e=np.clip(t/.9,0,1)*np.clip((dur+1.1-t)/1.1,0,1); o=np.zeros(n)
    for m in ms:
        for dt in (-.05,.0,.06):
            F=f(m+dt); 
            for h in range(1,7): o+=np.sin(2*np.pi*F*h*t+h*dt*40)/h**1.7*(.8+.2*np.sin(2*np.pi*.17*t+h))
    return v*e*o/len(ms)/3
class Song:
    def __init__(s,bpm,bars,beats=4): s.b=60/bpm; s.n=int(round(s.b*bars*beats*SR)); s.L={k:np.zeros((s.n,2)) for k in ('calm','tense','danger')}; s.bars=bars; s.bt=beats
    def put(s,l,beat,x,pan=0): i=int(round(beat*s.b*SR)); g=np.array([np.cos((pan+1)*np.pi/4),np.sin((pan+1)*np.pi/4)]); ix=(i+np.arange(len(x)))%s.n; np.add.at(s.L[l],ix,x[:,None]*g)
def reverb(x,secs=1.8,mix=.22,dark=9): # circular, so loops stay seamless
    n=len(x); m=min(n,int(SR*secs)); o=np.zeros_like(x)
    for c in (0,1):
        ir=np.zeros(n); q=rng.standard_normal(m)*np.exp(-np.arange(m)/SR/(secs/5)); q=np.convolve(q,np.ones(dark)/dark,'same'); ir[:m]=q; ir/=np.sqrt((ir**2).sum()); o[:,c]=np.fft.irfft(np.fft.rfft(x[:,c])*np.fft.rfft(ir),n)
    return x*(1-mix*.4)+o*mix
def save(name,x,loop=True,gain=1,br='96k'):
    x=x*gain
    if loop: p=int(SR*.12); x=np.concatenate([x[-p:],x,x[:p]]) # play head and tail, cut inside
    x=np.tanh(x*1.05)*.93; subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-b:a',br,f'{OUT}/{name}.mp3'],input=x.astype(np.float32).tobytes(),check=True)
import json; META={}
def finish(name,s,rv=1.8,mix=.22):
    pk=max(np.abs(sum(s.L.values())).max(),1e-6); g=.86/pk
    for l,x in s.L.items(): save(f'{name}_{l}',reverb(x,rv,mix),True,g)
    META[name]=dict(len=s.n/SR,bar=s.b*s.bt); print(name,'%.1fs'%(s.n/SR))
def groove(s,l,pat,F,v,pan=0,d=.12):
    for bar in range(s.bars):
        for i,c in enumerate(pat[bar%len(pat)]):
            if c!='.': s.put(l,bar*s.bt+i*s.bt/len(pat[0]),log(F*(1.12 if c=='x' else 1),v*(1 if c in 'xX' else .55),d),pan)
def theme(name,bpm,root,chords,mel,arp,lo,hi,tim=1.0,drF=62,seed=0,flt=True,rv=1.8,mix=.22,arpv=.34):
    global rng; rng=np.random.default_rng(seed); s=Song(bpm,16)
    for b in range(16):
        ch=[root+c for c in chords[(b//2)%len(chords)]]
        if b%2==0: s.put('calm',b*4,pad(ch,8*s.b,.30),-.1)
        for i,k in enumerate(arp[b%len(arp)]):
            if k is not None: s.put('calm',b*4+i*4/len(arp[0]),marimba(ch[k%len(ch)]+12*(k//len(ch))+12,arpv*(1.1 if i%4==0 else .8)),.35*np.sin(i*1.7))
        s.put('calm',b*4,marimba(ch[0]-12,.5)); s.put('tense',b*4,marimba(ch[0]-24+12,.55)); s.put('tense',b*4+2.5,marimba(ch[0]-12,.4))
    if flt:
        for bt,m,d in mel: s.put('calm',bt,flute(root+m,d*s.b,.17),.15)
    groove(s,'tense',lo,190*tim,.5,-.3); groove(s,'tense',hi,410*tim,.30,.4,.07)
    for b in range(16):
        s.put('tense',b*4,drum(.55,drF)); s.put('tense',b*4+2.5,drum(.35,drF))
        for i in range(8): s.put('tense',b*4+i*.5,shaker(.8 if i%2 else .45),.5)
        for i,v in ((0,.9),(.75,.6),(1.5,.8),(2,.55),(2.75,.7),(3.25,.6),(3.5,.75)): s.put('danger',b*4+i,drum(v,drF*.9),.0)
        for i in range(16): s.put('danger',b*4+i*.25,log(300*tim*(1+.25*(i%3==0)),.26+.12*(i%4==0),.05),-.5 if i%2 else .5)
        ch=[root+c for c in chords[(b//2)%len(chords)]]
        for i in (0,1.5,3): s.put('danger',b*4+i,pad([ch[0]-12,ch[0]-11 if i==3 else ch[0]-5],.35*s.b,.45))
    finish(name,s,rv,mix)
if __name__=='__main__':
    theme('fern',112,57,[(0,3,7,10),(5,8,12,15),(-2,2,5,9),(3,7,10,14)],[(0,19,1.5),(1.5,22,.5),(2,24,2),(8,22,1),(9,20,1),(10,17,3),(16,19,1.5),(17.5,17,.5),(18,15,2),(24,17,1),(25,19,1),(26,14,4),(36,24,1.5),(37.5,26,.5),(38,27,2),(44,24,1),(45,22,1),(46,19,3),(52,20,1.5),(53.5,19,.5),(54,17,2),(60,15,3)],[[0,2,4,2,1,3,5,3],[0,3,4,6,5,3,2,1]],['X..x..x.X..x.x..','X..x..x.X.x...x.'],['..o...o...o...o.','..o.o.o...o..oo.'],seed=1)
    theme('tar',84,50,[(0,3,7,10),(1,5,8,12),(-2,3,5,10),(0,3,6,10)],[(0,15,3),(4,13,1),(5,12,3),(16,10,2),(18,13,2),(20,12,4),(32,19,3),(36,18,1),(37,15,3),(48,13,2),(50,10,2),(52,12,5)],[[0,None,3,2,None,5,3,None],[1,None,4,3,None,6,4,2]],['X.....x...x.X...','X.....x..x..x..x'],['....o.......o.o.','....o..o....o...'],.7,52,seed=2,rv=2.4,mix=.3)
    theme('gorge',126,62,[(0,7,12,16),(-2,5,10,14),(-4,3,8,12),(-5,2,7,11)],[(0,19,3),(3,21,1),(4,23,4),(16,21,3),(19,19,1),(20,16,4),(32,24,3),(35,23,1),(36,19,4),(48,18,2),(50,21,2),(52,23,6)],[[0,1,2,3,4,3,2,1],[0,2,1,3,2,4,3,5]],['X...x...X...x.x.','X...x..xX...x.x.'],['o.o.o.o.o.o.o.o.','o.ooo.o.o.ooo.o.'],1.2,70,seed=3,rv=2.8,mix=.32)
    theme('caves',138,52,[(0,3,7,14),(-4,3,8,12),(-5,2,7,10),(1,4,8,11)],[(0,24,.5),(3,23,.5),(8,24,.5),(11,26,1),(16,19,2),(32,24,.5),(35,27,.5),(40,26,.5),(43,23,1),(48,19,3)],[[0,None,None,4,None,None,5,None],[None,3,None,None,6,None,None,2]],['X..x..X..x..x.x.','X..x..X..x..xx..'],['o...o..o..o.o...','o..o...o.o..o.oo'],.85,56,seed=4,rv=3.4,mix=.42)
    theme('ridge',120,55,[(0,3,7,12),(-4,0,3,8),(3,7,10,15),(-2,2,5,10)],[(0,12,1),(1,15,1),(2,19,2),(4,22,3),(8,20,1),(9,19,1),(10,15,4),(16,12,1),(17,15,1),(18,19,2),(20,24,4),(26,22,3),(32,27,2),(34,26,1),(35,24,1),(36,22,4),(42,19,3),(48,20,2),(50,22,2),(52,24,2),(54,26,2),(56,27,5)],[[0,2,3,4,3,2,4,5],[0,1,3,4,6,4,3,2]],['X.x.X.x.X.x.X.xx','X.x.X.xxX.x.X.x.'],['..o...o...o...o.','..o..oo...o..oo.'],1.05,58,seed=5,rv=2.4,mix=.3)
    rng=np.random.default_rng(9); s=Song(76,8)
    for b in range(8):
        ch=[57+c for c in [(0,3,7,10),(5,8,12,15),(-2,2,5,9),(3,7,10,14)][b//2%4]]
        if b%2==0: s.put('calm',b*4,pad(ch,8*s.b,.4))
        for i,k in enumerate((0,2,1,3)): s.put('calm',b*4+i,marimba(ch[k]+12,.42),.3*(-1)**i)
    for bt,m,d in ((0,19,2),(2,22,2),(4,24,4),(10,22,1),(11,20,1),(12,17,4),(16,19,2),(18,15,2),(20,17,4),(26,14,2),(28,12,4)): s.put('calm',bt,flute(57+m,d*s.b,.2))
    pk=np.abs(s.L['calm']).max(); save('menu',reverb(s.L['calm'],2.6,.34),True,.8/pk); META['menu']=dict(len=s.n/SR,bar=s.b*4)
    rng=np.random.default_rng(11); s=Song(148,8)
    for b in range(8):
        r0=50+(0,0,1,-2)[b//2%4]
        for i in range(16): s.put('calm',b*4+i*.25,log(170 if i%8 in(0,3,6) else 330,.6 if i%8 in(0,3,6) else .25,.07),.4*(-1)**i)
        for i in (0,.75,1.5,2.5,3): s.put('calm',b*4+i,drum(.85,54))
        for i in range(8): s.put('calm',b*4+i*.5,marimba(r0+(0,0,12,0,3,0,13,11)[i],.5))
        s.put('calm',b*4,pad([r0,r0+6,r0+12],3.2*s.b,.38)); s.put('calm',b*4+3.5,shaker(1.3))
    pk=np.abs(s.L['calm']).max(); save('boss',reverb(s.L['calm'],1.6,.2),True,.9/pk); META['boss']=dict(len=s.n/SR,bar=s.b*4)
    rng=np.random.default_rng(13); x=np.zeros((int(SR*5),2))
    def p(t,q,pan=0): i=int(t*SR); q=q[:len(x)-i]; x[i:i+len(q)]+=q[:,None]*np.array([1-pan*.4,1+pan*.4])
    for t,m in ((0,69),(.14,72),(.28,76),(.42,81),(.72,79),(.9,84)): p(t,marimba(m,.6)); p(t,marimba(m-12,.4),.5)
    p(.9,flute(84,1.7,.2)); p(.9,pad([57,60,64,69],1.8,.5)); [p(q,drum(.6)) for q in (0,.42,.9,1.2,1.35,1.5)]; save('victory',reverb(x,2,.3)[:int(SR*4.4)],False,.85/np.abs(x).max())
    x=np.zeros((int(SR*3),2)); [p(t,marimba(m,.6)) for t,m in ((0,64),(.22,63),(.44,60),(.8,52))]; p(.8,pad([45,48,51],1.2,.5)); p(.8,drum(.8,48)); save('fail',reverb(x,2,.3),False,.8/np.abs(x).max())
    x=np.zeros((int(SR*2.6),2)); [p(t,drum(1,F)) for t,F in ((0,70),(.18,62),(.36,50))]; p(.36,pad([38,39,44],1.1,.9)); p(0,log(140,.8,.2)); save('sting',reverb(x,2.2,.3),False,.9/np.abs(x).max())
    json.dump(META,open(OUT+'/meta.json','w'))
