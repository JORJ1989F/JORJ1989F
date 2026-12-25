# Every sound effect, made for the game and packed in one file. Produced by Jack Orville Rose Jr
import json; from lib import *
from scipy.signal import butter,sosfilt
R=32000; O='/home/claude/gb/game/public/audio/'; T=lambda d:np.arange(int(SR*d))/SR
def bp(x,a,b): return sosfilt(butter(2,[max(20,a)/(SR/2),min(.98,b/(SR/2))],'band',output='sos'),x)
def ns(d,a,b): return bp(rs.randn(int(SR*d)),a,b)
class W(np.ndarray):
    def __add__(s,o):
        if not hasattr(o,'__len__'): return np.ndarray.__add__(s,o)
        n=max(len(s),len(o)); y=np.zeros(n); y[:len(s)]+=np.asarray(s); y[:len(o)]+=np.asarray(o); return y.view(W)
def env(x,a=.003,d=.1,p=1.): t=np.arange(len(x))/SR; return (np.asarray(x)*np.minimum(1,t/a)*np.exp(-np.maximum(0,t-a)/d*p)).view(W)
def sw(f0,f1,d,k=1.,sh='sin'): t=T(d); f=f0*(f1/f0)**((t/d)**k); ph=2*np.pi*np.cumsum(f)/SR; return np.sin(ph) if sh=='sin' else np.sign(np.sin(ph))*.5+np.sin(ph)*.5 if sh=='sq' else 2*((ph/2/np.pi)%1)-1
def add(*a):
    n=max(len(x)+int(o*SR) for x,o in a); y=np.zeros(n)
    for x,o in a: i=int(o*SR); y[i:i+len(x)]+=np.asarray(x)
    return y.view(W)
def nt(i,n,d=.6,v=.7): return note(i,n,d,v,.2)
def bub(n,f0,f1,d,v=.4): return add(*[(drip(rs.uniform(f0,f1),v*rs.uniform(.5,1),1.8,.05),rs.uniform(0,d)) for _ in range(n)])
S={}
def var(k,n,f): S[k]=[f(i) for i in range(n)]
crack=lambda d=.05,a=900,b=6000:env(ns(d*3,a,b),.001,d)
# water
var('spray',4,lambda i:env(ns(.16,900+i*90,5200),.004,.035)*.55+env(sw(720+i*30,300,.16),.003,.03)*.22)
var('geyser',1,lambda i:add((env(ns(1.3,200,3500),.25,.6)*.8,0),(env(sw(140,520,1.),.1,.6)*.4,0),(bub(12,500,1500,.8),0)))
var('gspray',3,lambda i:env(ns(.2,350,4200),.003,.05)*.7+env(sw(420,130,.2),.002,.05)*.4)
var('tick',4,lambda i:env(ns(.09,1400,7000),.001,.018)*.5+env(sw(500+i*40,260,.09),.001,.02)*.3)
var('dry',1,lambda i:env(ns(.12,2000,8000),.002,.02)*.3+crack(.01)*.3)
var('grow',3,lambda i:add((nt('mar',[72,76,79][i],.4,.5),0),(drip(700+i*150,.3),.02)))
var('sprout',2,lambda i:env(sw(200,620+i*60,.14,.6),.005,.05)*.4+env(ns(.1,1500,5000),.002,.03)*.2)
var('bloom',4,lambda i:add((env(sw(170,48,.5),.002,.16)*.95,0),(env(ns(.5,500,7000),.002,.09)*.5,0),(nt('mar',[72,74,76,79][i],.9,.55),.01),(nt('glk',[84,86,88,91][i],1.,.25),.03),(env(ns(.5,2500,9000),.12,.14)*.18,.05)))
# vine and pests
var('cut',4,lambda i:add((crack(.022,700+i*150,5200)*.9,0),(env(sw(330+i*40,110,.1),.001,.03)*.5,0),(env(ns(.12,300,1500),.002,.03)*.3,.01)))
var('behead',2,lambda i:add((crack(.05,300,4500)*1.,0),(env(sw(260,60,.28),.002,.09)*.7,0),(nt('vcp',45+i*3,.3,.4),0)))
var('split',2,lambda i:env(sw(180,420+60*i,.22,.7,'saw'),.02,.07)*.22)
var('pop',4,lambda i:add((env(sw(620+i*90,150,.16),.001,.04)*.7,0),(crack(.03,900,6000)*.5,0),(nt('mar',60+i*3,.3,.35),0)))
var('lid',3,lambda i:env(ns(.2,700+i*200,3200),.001,.05)*.4+env(np.sin(2*np.pi*(820+i*110)*T(.2))+.6*np.sin(2*np.pi*(2140+i*90)*T(.2)),.001,.045)*.35)
var('lidbreak',1,lambda i:add(*[(env(ns(.25,600+j*250,4500),.001,.05)*.5,j*.028) for j in range(7)],(env(sw(200,60,.3),.002,.09)*.8,0)))
var('shoot',3,lambda i:env(sw(520+i*50,190,.18,.7),.004,.06)*.45+env(ns(.1,1000,4000),.002,.025)*.22)
var('charge',1,lambda i:add((env(sw(260,900,.5,1.3),.3,.1)*.35,0),(env(sw(262,906,.5,1.3),.3,.1)*.3,0)))
var('plop',3,lambda i:drip(300+i*60,.6,1.9,.09)); var('spit',2,lambda i:env(ns(.12,700,3000),.003,.03)*.5+drip(400+i*80,.3))
var('snapwarn',1,lambda i:add(*[(perc('guiro',.5),j*.13) for j in range(3)])); var('snapgo',1,lambda i:env(ns(.4,300,2500),.05,.12)*.8); var('snapbite',1,lambda i:add((perc('clave',.8),0),(perc('logl',.9),.01),(crack(.04)*.7,0)))
var('rumble',1,lambda i:env(ns(.8,40,260),.15,.3)*1.4); var('erupt',1,lambda i:add((env(ns(.6,60,1800),.004,.16)*1.1,0),(perc('bd',.8),0)))
var('hiss',1,lambda i:env(ns(.7,3000,9000),.35,.15)*.4); var('puffburst',2,lambda i:add((env(ns(.6,250,3000),.003,.13)*.9,0),(env(sw(240,70,.25),.002,.07)*.6,0)))
var('lob',1,lambda i:env(sw(300,900,.35,.6),.01,.12)*.35); var('splash',2,lambda i:add((env(ns(.4,500,5000),.002,.09)*.7,0),(bub(6,500,1100,.2),0)))
var('bite',2,lambda i:add((crack(.05,500,3500),0),(crack(.04,700,4500)*.8,.09),(nt('bsn',46-i*2,.35,.4),0))); var('munch',2,lambda i:add((crack(.03,600,3000)*.6,0),(crack(.03,700,3500)*.5,.07)))
var('grab',1,lambda i:add((nt('bsn',52,.15,.5),0),(nt('bsn',57,.2,.5),.1))); var('stolen',1,lambda i:add(*[(nt('bsn',n,.3,.5),j*.14) for j,n in enumerate((57,53,50,45))])); var('freed',1,lambda i:add(*[(nt('mar',n,.4,.6),j*.07) for j,n in enumerate((72,76,79))])); var('homed',1,lambda i:add((nt('mar',79,.5,.6),0),(nt('mar',84,.6,.6),.08)))
# Otto
var('die',1,lambda i:add((env(sw(520,60,.8),.002,.3)*.7,0),(env(ns(.7,200,5000),.002,.16)*.9,0),(perc('anv',.35),.02),*[(nt('bsn',n,.3,.45),.12+j*.13) for j,n in enumerate((55,52,48,43))]))
var('respawn',1,lambda i:add(*[(nt('harp',n,.8,.5),j*.05) for j,n in enumerate((60,64,67,72,76))])); var('umbrella',1,lambda i:add((env(ns(.3,300,3000),.002,.08)*.8,0),(nt('harp',67,.8,.6),.02),(nt('harp',74,.8,.6),.07)))
var('pick',1,lambda i:add(*[(nt('mar',n,.5,.65),j*.06) for j,n in enumerate((67,72,76,79))],(nt('glk',91,.8,.3),.2))); var('perk',1,lambda i:add(*[(nt('harp',n,1.,.55),j*.06) for j,n in enumerate((60,64,67,71,74,79))],(nt('glk',86,1.,.3),.3)))
var('gift',1,lambda i:add((nt('glk',86,.8,.35),0),(nt('glk',93,.9,.35),.1))); var('extend',1,lambda i:add(*[(nt('mar',n,.6,.65),j*.09) for j,n in enumerate((72,76,79,84,79,84))],(nt('glk',96,1.2,.35),.5)))
var('geyserend',1,lambda i:env(sw(500,120,.5),.01,.2)*.35); var('chainend',1,lambda i:add((nt('mar',67,.4,.4),0),(nt('mar',62,.5,.4),.09))); var('allgone',1,lambda i:add(*[(nt('bsn',n,.4,.5),j*.17) for j,n in enumerate((55,51,48,43))]))
# places
var('ding',3,lambda i:env(np.sin(2*np.pi*(1800+i*260)*T(.9))+.5*np.sin(2*np.pi*(4870+i*300)*T(.9)),.001,.25)*.35)
var('thud',2,lambda i:env(ns(.15,150,900),.002,.04)*.7+env(sw(190,90,.12),.002,.04)*.5); var('leaf',3,lambda i:env(ns(.12,1800,7000),.004,.03)*.35)
var('valve',3,lambda i:add((perc('clave',.35,1.2+i*.1),0),(env(ns(.12,600,2500),.002,.03)*.3,0))); var('flood',1,lambda i:env(ns(2.4,60,2600),.35,.8)*1.5+env(ns(2.4,1500,7000),.5,.6)*.35)
var('gust',1,lambda i:env(ns(3.2,250,1100),1.1,.7)*1.1); var('unroll',2,lambda i:env(ns(.5,600,3500),.15,.15)*.4+env(sw(150,330,.5),.1,.15)*.25); var('sizzle',2,lambda i:env(ns(.28,3500,10000),.03,.08)*.22); var('steam',1,lambda i:env(ns(1.,1200,8000),.02,.4)*.8)
var('lwarn',1,lambda i:add((env(sw(130,210,.6),.25,.2)*.5,0),(env(ns(.6,80,500),.3,.2)*.7,0))); var('slam',2,lambda i:add((env(ns(.5,50,1500),.002,.11)*1.2,0),(perc('bd',.9),0),(crack(.05,400,3000)*.6,0))); var('snip',2,lambda i:add((env(ns(.12,2500,9000),.001,.03)*.6,0),(perc('tri',.18,1.3)[:int(.4*SR)],.03),(crack(.02,2000,8000)*.7,.06)))
# bosses
var('warn',1,lambda i:add(*[(nt('bsn',n,.9,.8)[:int(.9*SR)],j*.5) for j,n in enumerate((38,38,41))],*[(perc('bd',.8),j*.5) for j in range(3)],(nt('vcp',38,.6,.6),0),(nt('vcp',44,.8,.6),1.)))
var('bossin',1,lambda i:add((env(ns(1.6,40,700),.1,.5)*1.3,0),(perc('bd',1.),0),(nt('bsn',36,1.,.8),.05),(perc('cym',.4),0))); var('bosshit',4,lambda i:add((env(ns(.12,500,3500),.001,.03)*.6,0),(env(sw(230+i*30,120,.1),.001,.035)*.55,0))); var('tink',2,lambda i:env(np.sin(2*np.pi*(2300+i*300)*T(.12)),.001,.02)*.3+crack(.01,3000,9000)*.3)
var('partpop',1,lambda i:add((env(sw(300,50,.5),.002,.15)*.9,0),(env(ns(.5,300,5000),.002,.12)*.8,0),(nt('mar',72,.6,.5),.04),(nt('mar',79,.6,.5),.1))); var('bossphase',1,lambda i:add((env(ns(1.3,60,3000),.004,.3)*1.2,0),(perc('bd',1.),0),(perc('cym',.5),0),(nt('bsn',37,.8,.7),.1)))
var('tear',1,lambda i:add((env(ns(2.2,50,2600),.02,.6)*1.4,0),*[(crack(.06,300,4000)*.9,rs.uniform(0,.9)) for _ in range(14)],(perc('bd',1.),0),(perc('bd',.8),.25))); var('bossdie',1,lambda i:add(*[(env(ns(.6,60,2500),.002,.15)*.9,j*.2) for j in range(9)],(perc('cym',.7),1.8),(perc('bd',1.),1.8),(env(sw(300,40,2.4),.01,1.)*.6,0)))
var('inhale',1,lambda i:env(ns(1.8,200,1500),1.2,.25)*1.2); var('burp',1,lambda i:env(sw(110,60,.7,1,'saw'),.02,.25)*.7+env(ns(.7,100,700),.02,.2)*.8); var('beat',1,lambda i:add((perc('bd',.8),0),(perc('bd',.5),.2))); var('appear',1,lambda i:add((nt('harp',85,1.,.35),0),(nt('harp',79,1.,.35),.07),(env(ns(.8,1500,6000),.3,.2)*.2,0))); var('vanish',1,lambda i:add((nt('harp',79,.8,.3),0),(nt('harp',85,.8,.3),.07)))
var('heart',1,lambda i:add(*[(nt('harp',n,1.6,.5),j*.12) for j,n in enumerate((50,57,62,66,69,74))])); var('swap',1,lambda i:add((nt('cls',74,.2,.4),0),(nt('cls',81,.2,.4),.1))); var('graft',1,lambda i:add((env(ns(.3,900,5000),.05,.06)*.5,0),(perc('guiro',.5),0)))
# menus and moments
var('uimove',1,lambda i:nt('mar',72,.12,.35)[:int(.2*SR)]); var('uiok',1,lambda i:add((nt('mar',72,.3,.5),0),(nt('mar',79,.4,.5),.06),(drip(900,.25),0))); var('uiback',1,lambda i:add((nt('mar',74,.3,.45),0),(nt('mar',67,.4,.45),.06))); var('uino',1,lambda i:add((nt('mar',55,.2,.5),0),(nt('mar',54,.2,.5),.09)))
var('wave',1,lambda i:add((nt('mar',67,.4,.5),0),(nt('mar',72,.5,.5),.1))); var('wavedone',1,lambda i:add(*[(nt('mar',n,.5,.55),j*.08) for j,n in enumerate((72,76,79,84))])); var('rest',1,lambda i:add(*[(nt('harp',n,1.2,.45),j*.1) for j,n in enumerate((60,67,72,76))])); var('page',1,lambda i:env(ns(.25,1500,6000),.08,.05)*.35); var('join',1,lambda i:add(*[(nt('cls',n,.2,.45),j*.08) for j,n in enumerate((70,74,77,82))]))
var('win',1,lambda i:add(*[(nt('mar',n,.7,.6),j*.11) for j,n in enumerate((67,72,76,79,84,88))],(nt('glk',96,1.4,.35),.66))); var('lose',1,lambda i:add(*[(nt('mar',n,.8,.55),j*.2) for j,n in enumerate((72,67,63,60))])); var('medal',1,lambda i:add((nt('glk',91,1.,.5),0),(nt('glk',96,1.2,.5),.12),(perc('tri2',.2),.12))); var('thunder',2,lambda i:env(ns(3.4,30,320),.06,1.1)*2.2+env(ns(3.4,200,1500),.02,.2)*.4)
# plush voices: little wordless syllables
def syl(f,fm,d,buzz=.3): t=T(d); f0=f*(1+.05*np.sin(2*np.pi*rs.uniform(3,7)*t)+rs.uniform(-.06,.06)*t/d); ph=2*np.pi*np.cumsum(f0)/SR; x=sum(np.sin(ph*h)/h**1.1 for h in range(1,14)); y=sum(bp(x,q*.8,q*1.25)*g for q,g in fm); return env(y,.012,d*.45)*.5+y*0
VOW=[[(430,1.),(1100,.5)],[(600,1.),(1000,.6)],[(350,1.),(1900,.35)],[(500,1.),(1500,.45)],[(320,1.),(800,.6)],[(650,1.),(1250,.5)]]
var('vOtto',6,lambda i:syl(155+i*7,VOW[i],.13)); var('vDot',6,lambda i:syl(400+i*22,[(q*1.5,g) for q,g in VOW[i]],.1)); var('vQuill',6,lambda i:env(np.sign(syl(230+i*10,VOW[i],.15))*0+syl(230+i*10,[(900,1.),(1700,.7)],.15),.005,.09))
L={};buf=[];pos=0; lv={'uimove':.35,'tick':.4,'spray':.34,'gspray':.42,'cut':.55,'bloom':.85,'sizzle':.3,'leaf':.3,'bosshit':.4,'tink':.35,'water':.3,'grow':.45,'sprout':.35,'split':.35,'shoot':.45,'page':.4,'dry':.3,'valve':.5,'ding':.5,'charge':.45,'vDot':.4,'vOtto':.5,'vQuill':.45,'gust':.6,'hiss':.45,'lwarn':.6}
for k,a in S.items():
    L[k]=[]
    for x in a:
        x=np.asarray(x,float); x=x/(np.abs(x).max()+1e-9)*lv.get(k,.7); e=np.where(np.abs(x)>.004)[0]; x=x[:e[-1]+1]; x[-min(300,len(x)):]*=np.linspace(1,0,min(300,len(x))); y=np.interp(np.arange(int(len(x)*R/SR))*SR/R,np.arange(len(x)),x); L[k].append([round(pos/R,5),round(len(y)/R,5)]); buf+=[y,np.zeros(320)]; pos+=len(y)+320
y=np.clip(np.concatenate(buf),-1,1); w=wave.open(O+'sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((y*32000).astype('<i2').tobytes()); w.close(); json.dump(L,open(O+'sfx.json','w')); print(len(L),'sounds',sum(map(len,L.values())),'versions',round(pos/R,1),'s',os.path.getsize(O+'sfx.wav')//1024,'KB')
# places: quiet beds that loop
def bed(k,f,d=16):
    m=Mix(d); f(m,d); z=m.out(1.5); mp3(z/np.abs(z).max()*.5,O+f'amb_{k}.mp3',br='96k')
def noisebed(m,d,a,b,g,mod=.3): x=ns(d,a,b); t=np.arange(len(x))/SR; x*=1+mod*np.sin(2*np.pi*t/d*2); f=int(SR); x[:f]=x[:f]*np.linspace(0,1,f)+ns(1.2,a,b)[:f]*np.linspace(1,0,f); m.put(0,x*g,1,0,0)
def bird(f,n): return add(*[(env(sw(f*rs.uniform(.9,1.2),f*rs.uniform(1.1,1.5),.09),.01,.04)*.3,j*.11) for j in range(n)])
bed('bench',lambda m,d:(noisebed(m,d,200,900,.02),[m.put(rs.rand()*d,bird(rs.choice([2600,3200,3900]),rs.randint(2,6)),.35,rs.uniform(-1,1),.8) for _ in range(12)],[m.put(rs.rand()*d,drip(rs.uniform(600,1100)),.35,rs.uniform(-1,1),.9) for _ in range(9)]))
bed('fern',lambda m,d:(noisebed(m,d,1800,6000,.03),[m.put(rs.rand()*d,drip(rs.uniform(500,1300)),.5,rs.uniform(-1,1),1.) for _ in range(34)],[m.put(rs.rand()*d,bird(1500,3),.15,rs.uniform(-1,1),1.) for _ in range(4)]))
bed('orchidroom',lambda m,d:(noisebed(m,d,90,240,.04),[m.put(j*.5,env(ns(.1,4200,5200),.01,.03),.1,.6,.3) for j in range(32)],[m.put(rs.rand()*d,perc('tri',.03),.3,rs.uniform(-1,1),1.) for _ in range(5)]))
bed('cellar',lambda m,d:(noisebed(m,d,40,160,.22,.5),[m.put(rs.rand()*d,drip(rs.uniform(300,700)),.6,rs.uniform(-1,1),1.4) for _ in range(14)],[m.put(rs.rand()*d,crack(.03,200,1200),.2,rs.uniform(-1,1),1.2) for _ in range(6)]))
bed('dome',lambda m,d:(noisebed(m,d,180,700,.12,.6),[m.put(j*.8,add(*[(env(ns(.04,3800,4600),.005,.015),q*.05) for q in range(4)]),.16,-.5+(j%3)*.5,.4) for j in range(20)]))
bed('rain',lambda m,d:(noisebed(m,d,900,7000,.25,.12),noisebed(m,d,120,500,.1)))
