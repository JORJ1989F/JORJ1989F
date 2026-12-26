# Volcano Resort. Produced by Jack Orville Rose Jr
# Original score, "lounge jungle beat": upright bass, brushes, bongos, vibes and a different lead for every place. All of it is synthesised here.
import numpy as np, subprocess, os, sys, json, re
SR=44100; OUT='public/assets/audio'; os.makedirs(OUT,exist_ok=True); rng=np.random.default_rng(5); TAU=2*np.pi
f=lambda m:440*2**((m-69)/12); tt=lambda s:np.arange(int(SR*s))/SR
def en(t,a,d): return np.minimum(1,t/a)*np.exp(-t/d)
def smooth(x,k): return np.convolve(x,np.ones(k)/k,'same')
def vibes(m,v=1,d=1.6): t=tt(2.2); F=f(m); tr=1+.22*np.sin(TAU*5.4*t)*np.clip(t*3,0,1); return v*tr*(np.sin(TAU*F*t)*en(t,.003,d*.6)+.22*np.sin(TAU*F*4*t)*en(t,.001,.12)+.05*np.sin(TAU*F*10*t)*en(t,.001,.03))
def marimba(m,v=1): t=tt(1.2); F=f(m); return v*(np.sin(TAU*F*t)*en(t,.002,.32*(60/m)**1.3)+.28*np.sin(TAU*F*3.93*t)*en(t,.001,.08)+.04*rng.standard_normal(len(t))*en(t,.0005,.006))
def pluck(m,v=1,br=.5,d=1.2): # a plucked string
    F=f(m); n=int(SR*d); N=max(2,int(SR/F)); b=rng.uniform(-1,1,N); b=smooth(b,max(1,int(6-5*br))); o=np.empty(n); o[:N]=b[:n] if N<=n else b[:n]
    k=.4985; i=N
    while i<n: j=min(n,i+N); p=o[i-N:j-N]; q=np.concatenate([[o[i-N-1] if i>N else 0],p[:-1]]); o[i:j]=k*(p+q); i=j
    return v*o*np.minimum(1,np.arange(n)/60)*np.exp(-np.arange(n)/SR/(d*.45))
def bass(m,v=1,d=.5): t=tt(d+.15); F=f(m); return v*np.clip((d+.12-t)/.08,0,1)*(np.sin(TAU*F*t+1.1*np.sin(TAU*F*t)*np.exp(-t/.12))*en(t,.006,.55)+.3*np.sin(TAU*2*F*t)*en(t,.004,.16)+.05*rng.standard_normal(len(t))*en(t,.001,.012))
def horn(m,dur,v=1,mute=.5): t=tt(dur+.2); vib=1+.005*np.sin(TAU*5*t)*np.clip((t-.2)*3,0,1); ph=TAU*np.cumsum(f(m)*vib)/SR; e=np.clip(t/.05,0,1)*np.clip((dur+.15-t)/.15,0,1); o=sum(np.sin(h*ph)/h**(1.1+mute) for h in range(1,9)); return v*e*o*.55
def clar(m,dur,v=1): t=tt(dur+.2); vib=1+.004*np.sin(TAU*4.7*t)*np.clip((t-.25)*3,0,1); ph=TAU*np.cumsum(f(m)*vib)/SR; e=np.clip(t/.05,0,1)*np.clip((dur+.15-t)/.15,0,1); return v*e*(np.sin(ph)+.38*np.sin(3*ph)+.16*np.sin(5*ph)+.05*np.sin(7*ph)+.03*smooth(rng.standard_normal(len(t)),5))
def flute(m,dur,v=1): t=tt(dur+.25); vib=1+.006*np.sin(TAU*5.1*t)*np.clip((t-.25)*3,0,1); ph=TAU*np.cumsum(f(m)*vib)/SR; e=np.clip(t/.07,0,1)*np.clip((dur+.2-t)/.2,0,1); return v*e*(np.sin(ph)+.2*np.sin(2*ph)+.06*np.sin(3*ph)+.09*smooth(rng.standard_normal(len(t)),9))
def pan(m,v=1): t=tt(1.4); F=f(m); return v*(np.sin(TAU*F*t+.9*np.sin(TAU*F*2.01*t)*np.exp(-t/.08))*en(t,.002,.36)+.3*np.sin(TAU*F*2*t)*en(t,.004,.5)+.12*np.sin(TAU*F*3.01*t)*en(t,.002,.2))
def bell(m,v=1): t=tt(2.6); F=f(m); return v*sum(a*np.sin(TAU*F*r*t)*en(t,.001,d) for r,a,d in ((1,.6,1.1),(2.76,.35,.6),(5.4,.18,.25),(8.9,.08,.1)))
def organ(ms,dur,v=1): t=tt(dur+.2); e=np.clip(t/.04,0,1)*np.clip((dur+.12-t)/.12,0,1); w=1+.12*np.sin(TAU*6.2*t); return v*e*w*sum(np.sin(TAU*f(m)*h*t)*a for m in ms for h,a in ((1,.5),(2,.35),(3,.18),(4,.1)))/len(ms)
def pad(ms,dur,v=1): t=tt(dur+1.1); e=np.clip(t/.8,0,1)*np.clip((dur+1-t)/1,0,1); return v*e*sum(np.sin(TAU*f(m+dt)*h*t+h*dt*40)/h**1.8 for m in ms for dt in (-.05,0,.06) for h in range(1,6))/len(ms)/3
def bongo(F,v=1,d=.12): t=tt(.45); ph=TAU*np.cumsum(F*(1+.3*np.exp(-t/.015)))/SR; return v*(np.sin(ph)*en(t,.001,d)+.3*np.sin(ph*2.3)*en(t,.001,d*.4)+.14*rng.standard_normal(len(t))*en(t,.0005,.008))
def kick(v=1,F=58): t=tt(.5); ph=TAU*np.cumsum(F*(1+1.4*np.exp(-t/.025)))/SR; return v*(np.sin(ph)*en(t,.002,.17)+.2*smooth(rng.standard_normal(len(t)),20)*en(t,.001,.03))
def brush(v=1,d=.09): t=tt(.3); x=np.diff(rng.standard_normal(len(t)),prepend=0); return v*.17*smooth(x,2)*np.minimum(1,t/.018)*np.exp(-t/d)
def snare(v=1): t=tt(.3); return v*(.5*np.sin(TAU*185*t)*en(t,.001,.05)+.3*rng.standard_normal(len(t))*en(t,.001,.07))
def shaker(v=1): t=tt(.12); return v*.14*np.diff(rng.standard_normal(len(t)),prepend=0)*np.minimum(1,t/.02)*np.exp(-t/.03)
def clave(v=1): t=tt(.12); return v*np.sin(TAU*2450*t)*en(t,.0005,.016)
def ride(v=1): t=tt(.9); return v*.05*sum(np.sin(TAU*F*t+i) for i,F in enumerate((3150,4270,5230,6810,8120)))*en(t,.001,.22)+v*.02*np.diff(rng.standard_normal(len(t)),prepend=0)*en(t,.001,.12)
class Song:
    def __init__(s,bpm,bars,swing=.0,beats=4): s.b=60/bpm; s.bt=beats; s.bars=bars; s.n=int(round(s.b*bars*beats*SR)); s.L={k:np.zeros((s.n,2)) for k in ('calm','tense','danger')}; s.sw=swing
    def put(s,l,beat,x,p=0):
        fr=beat%1; beat=beat+(s.sw if abs(fr-.5)<.01 else s.sw*.5 if abs(fr-.25)<.01 or abs(fr-.75)<.01 else 0); i=int(round(beat*s.b*SR)); g=np.array([np.cos((p+1)*np.pi/4),np.sin((p+1)*np.pi/4)]); np.add.at(s.L[l],(i+np.arange(len(x)))%s.n,x[:,None]*g)
def reverb(x,secs=1.6,mix=.2,dark=9):
    n=len(x); m=min(n,int(SR*secs)); o=np.zeros_like(x)
    for c in (0,1): ir=np.zeros(n); q=smooth(rng.standard_normal(m)*np.exp(-np.arange(m)/SR/(secs/5)),dark); ir[:m]=q/np.sqrt((q**2).sum()); o[:,c]=np.fft.irfft(np.fft.rfft(x[:,c])*np.fft.rfft(ir),n)
    return x*(1-mix*.4)+o*mix
def lufs(x): r=subprocess.run(['ffmpeg','-hide_banner','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','ebur128','-f','null','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stderr.decode(); return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1])
def lim(x,c=.85): a=np.abs(x); return np.where(a>c*.8,np.sign(x)*(c*.8+c*.2*np.tanh((a-c*.8)/(c*.2))),x)
def save(name,x,loop=True,gain=1,br='112k'):
    x=lim(x*gain)
    if loop: p=int(SR*.12); x=np.concatenate([x[-p:],x,x[:p]])
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-b:a',br,f'{OUT}/{name}.mp3'],input=x.astype(np.float32).tobytes(),check=True)
META={}
def finish(name,s,rv=1.6,mix=.2,target=-16):
    R={l:reverb(x,rv,mix) for l,x in s.L.items() if np.abs(x).max()>0}; g=10**((target-lufs(sum(R.values())))/20)
    if len(R)==1: save(name,R['calm'],True,g)
    else:
        for l,x in R.items(): save(f'{name}_{l}',x,True,g)
    META[name]=dict(len=s.n/SR,bar=s.b*s.bt); print(name,'%.1fs'%(s.n/SR),flush=True)
# chords: root offset + shape. Shapes are lounge chords: major 7, minor 9, dominant 13, half-diminished
CH={'M':(0,4,7,11,14),'m':(0,3,7,10,14),'7':(0,4,10,14,21),'h':(0,3,6,10,15),'6':(0,4,7,9,14),'s':(0,5,7,10,14),'d':(0,3,6,9,12)}
def theme(name,bpm,key,prog,mel,lead,comp,bassline,perc,seed,swing=.1,bars=16,leadv=.2,rv=1.6,mix=.2,extra=None,kickF=58):
    global rng; rng=np.random.default_rng(seed); s=Song(bpm,bars,swing); n=len(prog); per=bars/n
    ch=lambda b:(lambda r,q:(key+r,[key+r+c for c in CH[q]]))(*prog[int(b//per)%n])
    for b in range(bars):
        r,c=ch(b); nx,_=ch((b+1)%bars)
        for (bt,k,d) in bassline[b%len(bassline)]: s.put('calm',b*4+bt,bass({'r':r-24,'5':r-17,'o':r-12,'a':nx-25,'b':nx-23,'3':c[1]-24,'6':r-15}[k],.62,d*s.b))
        comp(s,b,r,c)
        for i in range(4): s.put('calm',b*4+i,brush(.9 if i%2 else .5,.13 if i%2 else .06),.2); s.put('calm',b*4+i+.5,brush(.35,.05),.3)
        for ly,pat,F,v,p in perc:
            row=pat[b%len(pat)]
            for i,q in enumerate(row):
                if q!='.': s.put(ly,b*4+i*4/len(row),clave(v) if F==0 else bongo(F*(1.08 if q=='x' else 1),v*(1 if q in 'xX' else .5),.1 if F>250 else .16),p)
        s.put('tense',b*4,kick(.7,kickF)); s.put('tense',b*4+1.5,kick(.42,kickF)); s.put('tense',b*4+2.5,kick(.6,kickF)); [s.put('tense',b*4+i*.5,ride(1 if i%2==0 else .6),-.3) for i in range(8)]
        if b%2==0: s.put('tense',b*4,pad([c[1],c[3],c[0]+12],7.4*s.b,.2),.1)
        for i in (0,.5,1,1.5,2,2.5,3,3.5): s.put('danger',b*4+i,kick(.75 if i in(0,2) else .4,kickF*.92)); s.put('danger',b*4+i,horn((r-12) if i%1==0 else (r-11 if i==3.5 else r-5),.22*s.b,.18,.2),-.2)
        for i in (1,3): s.put('danger',b*4+i,snare(.55),.1)
        for i in range(16): s.put('danger',b*4+i*.25,bongo(330 if i%3 else 250,.3+.18*(i%4==0)),.5*(-1)**i)
        if b%4==3: [s.put('danger',b*4+2+i*.25,snare(.25+.05*i),0) for i in range(8)]
    for bt,m,d in mel: lead(s,bt,key+m,d*s.b,leadv)
    if extra: extra(s)
    finish(name,s,rv,mix)
def LD(fn,p=.15,oct=0,ly='calm'): return lambda s,bt,m,d,v:s.put(ly,bt,fn(m+oct,d,v) if fn in(horn,clar,flute) else fn(m+oct,v*1.7),p)
def chop(fn,beats,v,p=-.3,idx=(1,2,3)): # short chords on the off-beats
    def c(s,b,r,ch):
        for i,bt in enumerate(beats[b%len(beats)]):
            for k in idx: s.put('calm',b*4+bt,fn(ch[k],v*(1 if i%2==0 else .75)),p+.12*k)
    return c
def arp(fn,pat,v,oc=0,p=.4):
    def c(s,b,r,ch):
        row=pat[b%len(pat)]
        for i,k in enumerate(row):
            if k is not None: s.put('calm',b*4+i*4/len(row),fn(ch[k%5]+12*(k//5)+oc,v*(1.15 if i%4==0 else .8)),p*np.sin(i*1.7+b))
    return c
def both(*a): return lambda s,b,r,c:[q(s,b,r,c) for q in a]
uke=lambda m,v:pluck(m+12,v,.8,.7); gtr=lambda m,v:pluck(m,v,.45,1.3)
W1=[[(0,'r',.9),(1.5,'5',.4),(2,'o',.8),(3.5,'a',.4)],[(0,'r',.9),(1.5,'6',.4),(2,'5',.8),(3,'3',.4),(3.5,'b',.4)]]
WALK=[[(0,'r',.8),(1,'3',.8),(2,'5',.8),(3,'a',.8)],[(0,'r',.8),(1,'5',.8),(2,'6',.8),(3,'b',.8)]]
SLOW=[[(0,'r',1.8),(2.5,'5',.5),(3,'o',.9)],[(0,'r',1.8),(3,'a',.8)]]
DRV=[[(0,'r',.4),(.5,'r',.4),(1.5,'o',.4),(2,'r',.4),(3,'5',.4),(3.5,'a',.4)]]
def main():
    # 1 Beach Club: steel pan over ukulele, easy bossa
    theme('beach',116,60,[(0,'M'),(9,'m'),(2,'m'),(7,'7'),(0,'M'),(5,'M'),(2,'m'),(7,'7')],
      [(0,16,1),(1.5,19,.5),(2,21,1.5),(4,23,.5),(4.5,21,.5),(5.5,19,1.5),(8,16,.5),(8.5,14,.5),(9.5,16,.5),(10,19,2),(14,14,.5),(14.5,16,.5),(15,18,1),(16,19,3),(20,24,1),(21.5,23,.5),(22,21,1),(23.5,19,.5),(24,21,2),(28,17,.5),(28.5,19,.5),(29,21,1),(30,23,2),(32,28,1),(33.5,26,.5),(34,24,1.5),(36,21,.5),(36.5,24,.5),(37.5,19,2),(41,17,.5),(41.5,19,.5),(42,21,1.5),(44,20,1),(45,17,1),(46,16,2),(49,14,.5),(49.5,16,.5),(50,17,1),(51,21,1),(52,19,2),(56,16,1),(57,14,1),(58,12,3)],
      LD(pan,.2),chop(uke,[[.5,1.5,2,3],[0,1.5,2.5,3.5]],.17),W1,[('calm',['x..x..x...x.x...'],0,.05,.5),('tense',['x.ox..x.o.x.x.ox'],330,.3,-.4),('tense',['..x...o...x...oo'],220,.32,.4)],1,.04)
    # 2 Laundry Works: clarinet and xylophone, a mechanical two-step
    def spin(s):
        for b in range(16):
            for i in range(8): s.put('calm',b*4+i*.5,brush(.5 if i%2 else .9,.03),-.6+.17*i)
            s.put('tense',b*4+3.5,bell(91,.05),.5)
    theme('laundry',126,58,[(0,'m'),(5,'7'),(10,'M'),(3,'M'),(8,'M'),(1,'7'),(0,'m'),(7,'7')],
      [(0,15,.5),(.5,14,.5),(1,15,.5),(2,19,1),(3.5,17,.5),(4,15,1),(6,12,1.5),(8,14,.5),(8.5,15,.5),(9,17,.5),(10,22,1.5),(12,19,2),(16,20,.5),(16.5,19,.5),(17,20,.5),(18,24,1),(19.5,22,.5),(20,20,1),(21,17,1),(22,18,2),(24,19,.5),(25,15,.5),(26,12,1),(28,11,1),(29,14,1),(30,17,2),(34,27,.5),(34.5,26,.5),(35,24,1),(36,22,2),(40,26,.5),(40.5,24,.5),(41,22,1),(42,19,2),(48,20,1),(49,24,1),(50,27,1.5),(52,25,1),(53,22,1),(54,20,1),(56,19,3),(60,17,1),(61,14,1),(62,11,1.5)],
      LD(clar,-.1,0),both(arp(marimba,[[0,2,1,2,3,2,1,2],[0,3,2,3,4,3,2,1]],.2,12),chop(lambda m,v:pluck(m,v,.7,.3),[[1,3],[1,2.5,3]],.16)),WALK,[('tense',['x.x.xox.x.x.xoxo'],420,.24,.4),('tense',['x...x..ox...x.o.'],190,.34,-.4)],2,.0,extra=spin)
    # 3 Toy Hangar: muted trumpet and celesta, a wind-up march
    theme('hangar',108,55,[(0,'6'),(0,'6'),(5,'7'),(0,'6'),(10,'M'),(5,'M'),(2,'7'),(7,'7')],
      [(0,12,.5),(1,16,.5),(1.5,19,1),(3,16,.5),(3.5,19,.5),(4,21,1.5),(6,19,1.5),(8,16,.5),(9,12,.5),(9.5,14,1),(11,16,.5),(12,19,3),(16,21,.5),(17,24,.5),(17.5,21,1),(19,19,.5),(19.5,17,.5),(20,15,1.5),(22,17,1),(24,16,.5),(25,19,.5),(25.5,16,1),(28,12,3),(32,22,1.5),(34,26,1.5),(36,24,1),(37,22,1),(38,21,2),(40,17,1.5),(42,21,1.5),(44,24,3),(48,18,.5),(49,21,.5),(49.5,24,1),(51,26,1),(52,24,2),(56,23,1),(57,19,1),(58,17,1),(60,14,2)],
      LD(horn,-.15,12),both(arp(lambda m,v:bell(m,v),[[0,None,2,None,1,None,3,None],[4,None,2,None,3,None,1,None]],.075,24),chop(gtr,[[1,3],[1,3,3.5]],.2)),[[(0,'r',.5),(1,'5',.5),(2,'r',.5),(3,'5',.5)],[(0,'r',.5),(1,'5',.5),(2,'3',.5),(3,'a',.5)]],[('calm',['x...o...x.o.o...'],0,.035,-.5),('tense',['x.xxx.x.x.xxx.xx'],260,.22,.3),('tense',['x.......x...x...'],140,.4,-.2)],3,.16,leadv=.17)
    # 4 Hot Springs: bamboo flute and plucked strings over water
    theme('springs',92,57,[(0,'m'),(8,'M'),(5,'m'),(7,'s'),(0,'m'),(3,'M'),(10,'6'),(7,'7')],
      [(0,12,1.5),(1.5,15,.5),(2,19,2),(5,17,.5),(5.5,15,.5),(6,14,2),(8,15,1.5),(9.5,19,.5),(10,24,3),(14,22,1),(15,20,1),(16,20,1.5),(17.5,17,.5),(18,15,2),(21,12,1),(22,17,2),(24,19,4),(29,14,.5),(29.5,15,.5),(30,17,1.5),(32,24,2),(34,26,.5),(34.5,27,1.5),(36,24,2),(38,19,2),(40,22,1.5),(41.5,19,.5),(42,15,3),(46,14,1),(47,15,1),(48,17,2),(50,21,1),(51,22,1),(52,24,2),(54,17,2),(56,19,1),(57,17,1),(58,14,1),(59,11,1),(60,12,3)],
      LD(flute,.2,12),both(arp(lambda m,v:pluck(m,v,.95,1.0),[[0,None,2,4,None,3,None,2],[None,1,3,None,5,None,4,2]],.24,12),arp(vibes,[[None,None,3,None],[None,4,None,None]],.12,12,-.5)),SLOW,[('calm',['x.....o...x.....'],180,.16,-.4),('tense',['x..x..x..x..x.x.'],360,.26,.4),('tense',['o...x...o...x.oo'],230,.3,-.3)],4,.08,rv=2.8,mix=.32)
    # 5 Cable Heights: whistling clarinet duet over guitar, open and windy, in three-feel over four
    theme('heights',124,62,[(0,'M'),(7,'6'),(2,'m'),(5,'M'),(9,'m'),(5,'M'),(0,'M'),(7,'s')],
      [(0,19,2),(2,16,1),(3,19,1),(4,23,3),(8,24,1.5),(9.5,23,.5),(10,21,2),(12,19,3),(16,21,2),(18,17,1),(19,21,1),(20,26,3),(24,24,1),(25,21,1),(26,17,2),(28,19,4),(34,24,1),(35,26,1),(36,28,3),(40,26,1.5),(41.5,24,.5),(42,21,2),(44,17,3),(48,16,1),(49,19,1),(50,24,2),(52,23,2),(54,19,2),(56,17,1),(57,19,1),(58,21,1),(59,24,1),(60,26,3)],
      LD(flute,-.1,12),both(arp(gtr,[[0,2,3,4,3,2,3,2],[0,3,4,5,4,3,2,3]],.24,0),arp(vibes,[[4,None,None,3],[None,None,4,None]],.12,12,-.5)),W1,[('tense',['x..x..x.x..x..x.'],400,.24,.4),('tense',['x.o.x.o.x.o.x.oo'],250,.24,-.4)],5,.0,rv=2.6,mix=.3)
    # 6 Night Garden: vibes and low clarinet, a slow sly prowl
    theme('garden',96,54,[(0,'m'),(1,'7'),(0,'m'),(8,'7'),(5,'m'),(3,'d'),(2,'h'),(7,'7')],
      [(0,19,1),(1.5,18,.5),(2,17,.5),(2.5,15,1.5),(5,12,.5),(5.5,15,.5),(6,17,2),(9,19,.5),(9.5,22,.5),(10,24,1.5),(12,23,2),(14,20,1.5),(17.5,24,.5),(18,27,1),(19,26,1),(20,24,2),(24,20,1),(25.5,19,.5),(26,18,2),(29,15,.5),(29.5,14,.5),(30,12,2),(33,17,.5),(33.5,20,.5),(34,24,2),(37,22,1),(38,20,2),(41,21,.5),(41.5,24,.5),(42,27,2),(45,24,1),(46,21,2),(49,14,.5),(49.5,17,.5),(50,20,1),(51,24,1),(52,23,3),(57,19,.5),(57.5,17,.5),(58,14,1),(59,11,1),(60,12,3)],
      LD(vibes,.15,12),both(chop(lambda m,v:vibes(m,v,.5),[[1.5],[1.5,3.5]],.1,-.4),arp(lambda m,v:pluck(m,v,.3,.5),[[None,None,3,None,None,2,None,None]],.2,0)),WALK,[('calm',['x..x..x...x.x...'],0,.04,.5),('tense',['x.o.x.xox.o.x.xo'],300,.25,-.4),('tense',['x.....x...x.....'],160,.36,.3)],6,.17,rv=2.4,mix=.28)
    # 7 Magma Kitchen: tuba, frying pans and trumpet, a hot fast mambo
    def pans(s):
        for b in range(16):
            for i in (0,.75,1.5,2.5,3): s.put('calm',b*4+i,bell(84 if i in(0,1.5) else 79,.045),.5)
    theme('kitchen',138,52,[(0,'m'),(0,'m'),(5,'m'),(0,'m'),(8,'7'),(7,'7'),(0,'m'),(7,'7')],
      [(0,12,.5),(.5,15,.5),(1.5,19,.5),(2,18,.5),(2.5,19,1),(4,24,1),(5.5,22,.5),(6,19,1.5),(8,15,.5),(8.5,17,.5),(9.5,18,.5),(10,17,.5),(10.5,15,1),(12,12,2.5),(16,17,.5),(16.5,20,.5),(17.5,24,.5),(18,23,.5),(18.5,24,1),(20,27,1),(21.5,26,.5),(22,24,1.5),(24,19,.5),(24.5,22,.5),(25.5,24,.5),(26,22,.5),(26.5,19,1),(28,12,3),(32,20,.5),(33,24,.5),(34,26,.5),(34.5,27,1.5),(36,30,1),(37.5,27,.5),(38,24,1.5),(40,23,.5),(41,26,.5),(42,29,.5),(42.5,31,1.5),(46,29,.5),(46.5,27,.5),(47,26,1),(48,24,2),(51,22,1),(52,19,3),(56,17,.5),(56.5,18,.5),(57,19,1),(58,23,1),(59,26,1),(60,24,3)],
      LD(horn,.1,12),both(chop(marimba,[[0,.75,1.5,2.5,3.25],[.5,1.25,2,3,3.5]],.2,-.2)),DRV,[('calm',['x..x..x...x.x...'],0,.05,-.5),('tense',['x.xxo.x.x.xxo.xx'],380,.26,.4),('tense',['x..x..x.x..x.xx.'],210,.34,-.4)],7,.0,extra=pans,kickF=54,leadv=.17)
    # 8 Owner's Suite: organ and strings, a grand tango that will not sit still
    theme('suite',112,57,[(0,'m'),(7,'7'),(0,'m'),(5,'m'),(8,'M'),(3,'M'),(2,'h'),(7,'7')],
      [(0,12,1),(1,15,1),(2,19,1.5),(3.5,18,.5),(4,20,1.5),(5.5,19,.5),(6,14,2),(8,15,1),(9,19,1),(10,24,1.5),(11.5,23,.5),(12,26,1.5),(13.5,24,.5),(14,20,2),(16,24,1),(17,27,1),(18,31,2),(20,29,1),(21,27,1),(22,26,1),(23,24,1),(24,20,1.5),(25.5,17,.5),(26,24,2),(28,23,2),(32,27,1.5),(33.5,24,.5),(34,20,2),(36,22,1),(37,24,1),(38,19,2),(40,22,1.5),(41.5,19,.5),(42,15,2),(44,17,2),(46,14,2),(48,17,1),(49,20,1),(50,24,1),(51,26,1),(52,23,3),(56,19,.5),(56.5,20,.5),(57,23,1),(58,26,1),(59,29,1),(60,24,3)],
      LD(clar,.15,12),both(lambda s,b,r,c:[s.put('calm',b*4+i,organ([c[1],c[2],c[3]],(.35 if i!=2.5 else .7)*s.b,.13),-.35) for i in (0,1.5,2.5)],arp(lambda m,v:pluck(m,v,.6,.9),[[0,None,None,3,None,None,2,None],[None,1,None,None,4,None,3,None]],.2,12)),[[(0,'r',.8),(1.5,'r',.4),(2,'5',.8),(3,'a',.8)]],[('tense',['x..x..x.x..x.x.x'],280,.26,.4),('tense',['x...x...x..xx.x.'],170,.34,-.3)],8,.0,rv=2.2,mix=.26)
    global rng
    # menu: the five-tag tune, slow and warm
    rng=np.random.default_rng(20); s=Song(84,8,.12); P=[(0,'M'),(9,'m'),(5,'M'),(7,'7')]
    for b in range(8):
        r,q=P[b//2%4]; r+=60; c=[r+k for k in CH[q]]
        for bt,k in ((0,r-24),(2,r-17),(3.5,r-12)): s.put('calm',b*4+bt,bass(k,.55,.8))
        for i,k in enumerate((0,2,3,4,3,2)): s.put('calm',b*4+i*.5+.5,gtr(c[k],.2),.35*(-1)**i)
        for i in range(4): s.put('calm',b*4+i,brush(.8 if i%2 else .4,.14),.2)
        if b%2==0: s.put('calm',b*4,pad(c[1:4],7.5*s.b,.16))
    for bt,m,d in ((0,16,.5),(.5,19,.5),(1,21,.5),(1.5,24,.5),(2,23,2),(6,21,1),(7,19,1),(8,16,.5),(8.5,19,.5),(9,21,.5),(9.5,24,.5),(10,26,2.5),(14,24,2),(16,16,.5),(16.5,19,.5),(17,21,.5),(17.5,24,.5),(18,28,2),(21,26,1),(22,24,2),(24,23,1),(25,21,1),(26,19,1.5),(28,17,1),(29,14,1),(30,12,2)): s.put('calm',bt,vibes(60+m,.24),.1)
    finish('menu',s,2.2,.28,-18)
    # boss: brass stabs and rolling drums
    for nm,bpm,k0,sd in (('boss',152,50,21),('boss2',160,48,22)):
        rng=np.random.default_rng(sd); s=Song(bpm,8); R=(0,0,3,1) if nm=='boss' else (0,-2,1,-1)
        for b in range(8):
            r=k0+R[b//2%4]
            for i in range(8): s.put('calm',b*4+i*.5,bass(r-12+(0,0,12,0,6,0,10,11)[i],.6,.3))
            for i in range(16): s.put('calm',b*4+i*.25,bongo((240 if i%8 in(0,3,6) else 390),.5 if i%8 in(0,3,6) else .22),.45*(-1)**i)
            for i in (0,.75,1.5,2,2.75,3.5): s.put('calm',b*4+i,kick(.8,54))
            for i in (1,3): s.put('calm',b*4+i,snare(.6))
            for i,d in ((0,.3),(1.5,.3),(3,.7) if b%2 else (2.5,.3)): [s.put('calm',b*4+i,horn(r+12+k,d*s.b,.12,.15),.2*j-.2) for j,k in enumerate((0,3,6,10))]
            for i,m in enumerate((12,15,18,15,19,18,15,13) if b%2 else (12,13,15,18,None,18,15,None)):
                if m is not None: s.put('calm',b*4+i*.5,marimba(r+m+12,.32),.3)
        if nm=='boss2':
            for bt,m,d in ((0,24,1),(1,27,1),(2,31,1.5),(3.5,30,.5),(4,32,2),(8,24,1),(9,27,1),(10,34,2),(12,32,1),(13,31,1),(16,25,1),(17,28,1),(18,32,1.5),(20,31,3),(24,23,1),(25,26,1),(26,29,1),(27,32,1),(28,35,3)): s.put('calm',bt,clar(k0+m,d*s.b,.17),.15)
        finish(nm,s,1.4,.18)
    def stinger(name,d,ev,g=.8):
        x=np.zeros((int(SR*d),2)); 
        for t,q,p in ev: i=int(t*SR); q=q[:len(x)-i]; x[i:i+len(q)]+=q[:,None]*np.array([1-p*.4,1+p*.4])
        x=reverb(np.concatenate([x,np.zeros((SR,2))]),2,.28)[:int(SR*d)]; x[-SR//3:]*=np.linspace(1,0,SR//3)[:,None]; save(name,x,False,g/np.abs(x).max())
    rng=np.random.default_rng(13)
    stinger('victory',5,[(t,vibes(m,.5),0) for t,m in ((0,76),(.13,79),(.26,81),(.39,84),(.7,83),(.95,88))]+[(t,pan(m,.45),.4) for t,m in ((0,64),(.26,69),(.39,72),(.95,76))]+[(.95,horn(m,1.6,.13,.4),-.3) for m in (64,67,71,76)]+[(t,kick(.7),0) for t in (0,.39,.95,1.35,1.55,1.75)]+[(1.75,snare(.5),.1),(.95,bass(36,.8,1.4),0)])
    stinger('fail',3,[(t,clar(m,d,.3),0) for t,m,d in ((0,67,.2),(.24,66,.2),(.48,65,.2),(.72,58,.9))]+[(.72,bass(34,.8,.9),0),(.72,kick(.8),0)])
    stinger('sting',2.6,[(t,kick(1,F),0) for t,F in ((0,72),(.16,64),(.32,52))]+[(.32,horn(m,1.0,.2,.1),p) for m,p in ((50,-.4),(56,0),(59,.4))]+[(0,snare(.6),.2)])
    stinger('chase',2.2,[(0,horn(m,.9,.2,.1),p) for m,p in ((52,-.4),(58,0),(64,.4))]+[(i*.09,bongo(200+14*i,.5),(-1)**i*.4) for i in range(18)]+[(0,kick(1.1,46),0)])
    stinger('ending',9,[(t,vibes(m,.45),0) for t,m in ((0,76),(.36,79),(.72,81),(1.08,84),(1.8,83),(2.9,81),(3.6,79),(4.3,76),(4.66,79),(5.0,81),(5.4,84),(6.2,88))]+[(t,pad(c,2.6,.4),0) for t,c in ((0,(60,64,67,71)),(1.8,(57,60,64,67)),(3.6,(53,57,60,64)),(5.4,(60,64,67,74)))]+[(t,bass(m,.6,1.2),0) for t,m in ((0,36),(1.8,33),(3.6,29),(5.4,36))])
    json.dump(META,open(f'{OUT}/meta.json','w')); print('done')
if __name__=='__main__': main()
