# Ironbeam Rescue - original music, produced by Jack Orville Rose Jr. 1930s brass and hammers, three layers a theme.
import mido, subprocess, os, random
from concurrent.futures import ThreadPoolExecutor
os.makedirs('public/audio/music',exist_ok=True); os.makedirs('/tmp/mus',exist_ok=True)
SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'; T=480
# key root, minor?, chords (degree offsets), melody seeds, swing, lead program
TH=dict(menu=(58,0,[0,5,7,0,9,2,7,0],11,0.6,59),p1=(53,1,[0,0,5,0,8,5,7,0],3,0.62,56),p2=(55,0,[0,9,2,7,0,5,7,0],5,0.62,66),p3=(50,0,[0,7,9,5,0,5,2,7],8,0.5,60),p4=(57,1,[0,8,3,10,0,5,7,7],13,0.55,71),p5=(48,1,[0,3,8,10,5,8,7,0],21,0.5,57),p6=(52,1,[0,1,0,6,0,1,8,7],34,0.6,59),boss=(50,1,[0,0,1,0,6,5,1,7],55,0.5,57))
def notes(name):
    root,mi,ch,seed,sw,lead=TH[name]; R=random.Random(seed); bars=16; L=[[],[],[]]; sc=[0,2,3,5,7,8,10] if mi else [0,2,4,5,7,9,11]; bpb=4
    def at(b): i=int(b); f=b-i; return i+(f/.5*sw if f<=.5 else sw+(f-.5)/.5*(1-sw))
    def add(l,ch_,b,d,n,v): L[l].append((at(b),max(.08,d),ch_,n,v))
    motif=[(R.choice([0,.5,1]),R.choice([.5,1,1.5]),R.randrange(5)) for _ in range(3)]; motB=[(R.choice([0,.5,1.5]),R.choice([.5,1]),R.randrange(6)) for _ in range(3)]
    for bar in range(bars):
        c=ch[(bar//1)%8]; mn=mi if c in(0,5,7) else (0 if mi else c in(2,9)); b0=bar*4; tri=[0,3 if mn else 4,7,10 if c==7 or mi else 9]
        for k in range(4): # walking bass
            n=root-24+c+[0,tri[1],7,tri[3] if k else 12][k]; add(0,1,b0+k,.85,n if n>27 else n+12,88)
        for k in (1,3): [add(0,2,b0+k,.25,root+c+t,52) for t in tri[:3]]
        for k in (0,2): add(0,9,b0+k,.2,36,70)
        for k in range(8): add(0,9,b0+k*.5,.1,42 if k%4 else 51,38+14*(k%2==0))
        for k in (1,3): add(1,9,b0+k,.2,38,78)
        for k in ((.5,1.5,2.5,3) if name in('boss','p5','p6') else (1.5,3)): add(1,9,b0+k,.2,56 if R.random()<.5 else 76,60) # hammers
        M=motif if (bar//4)%2==0 else motB; p=0
        for (g,d,s) in M+M[:2]:
            p+=g
            if p<4: deg=(s+(bar%4)*(1 if bar%8<4 else -1))%7; n=root+12+c%12-(12 if c>6 else 0)+sc[deg]-0; n=min(sc and [root+12+q+o for o in(-12,0,12) for q in sc],key=lambda x:abs(x-n)); add(1 if bar>=0 else 0,3,b0+p,d*.9,n,92)
            p+=d
        for k in ((0,1.5,3) if bar%2 else (0,2.5)): [add(2,4,b0+k,.35,root+c+t,88) for t in (0,tri[1],7)]
        for k in range(8): add(2,9,b0+k*.5,.1,35 if k%2==0 else 40,72)
        for k in range(16): add(2,5,b0+k*.25,.2,root-12+c+(0 if k%4 else 12)+(1 if name=='boss' and k%8==7 else 0),66)
        if bar%4==3: [add(2,9,b0+2+k*.25,.1,47-k%3*2,80+k*4) for k in range(8)]
    return L,lead
def render(name,i,ev,lead,bpm=120,loop=True,beats=64):
    m=mido.MidiFile(ticks_per_beat=T); t=mido.MidiTrack(); m.tracks.append(t); t.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(bpm))); E=[]
    for ch,pr in ((1,32),(2,24 if name!='p4' else 0),(3,lead),(4,61),(5,58 if name=='boss' else 43)): t.append(mido.Message('program_change',channel=ch,program=pr))
    for rep in range(2 if loop else 1):
        for b,d,ch,n,v in ev: s=int((b+rep*beats)*T); E+=[(s,1,ch,n,v),(s+int(d*T),0,ch,n,0)]
    E.sort(key=lambda e:(e[0],e[1])); last=0
    for s,on,ch,n,v in E: t.append(mido.Message('note_on' if on else 'note_off',channel=ch,note=max(0,min(127,n)),velocity=v,time=s-last)); last=s
    f=f'/tmp/mus/{name}{i}'; m.save(f+'.mid'); subprocess.run(['fluidsynth','-ni','-g','0.55','-r','44100','-F',f+'.wav',SF,f+'.mid'],capture_output=True); sec=beats*60/bpm
    subprocess.run(['ffmpeg','-y','-loglevel','error']+(['-ss',str(sec),'-t',str(sec)] if loop else [])+['-i',f+'.wav','-c:a','libvorbis','-q:a','4',f'public/audio/music/{name}{i if loop else ""}.ogg'],check=True)
jobs=[]
for n in TH:
    L,lead=notes(n); jobs+=[(n,i,L[i],lead) for i in range(3)]
r=60; V=[(0,.4,3,r+7,100),(.5,.4,3,r+7,100),(1,.4,3,r+7,100),(1.5,1.4,3,r+12,112),(3,.4,3,r+9,100),(3.5,.4,3,r+11,104),(4,3,3,r+12,118)]+[(b,2.5 if b>3 else .5,4,r+t,95) for b in(1.5,4) for t in(0,4,7)]+[(4,3,1,36,100),(1.5,1,1,43,95),(4,.5,9,49,110)]+[(b,.1,9,38,80) for b in(0,.5,1,3,3.25,3.5,3.75)]
S=[(0,.9,4,38,115),(0,.9,4,44,110),(1,.9,4,37,115),(1,.9,4,43,110),(2,3,4,32,122),(2,3,4,38,122),(2,3,4,44,118)]+[(b*.25,.1,9,41,70+b*4) for b in range(9)]+[(2,1,9,49,115)]
O=[(0,.6,3,64,90),(.7,.6,3,63,85),(1.4,.6,3,62,80),(2.1,2,3,61,85),(2.1,2,1,37,90)]
with ThreadPoolExecutor(2) as ex: list(ex.map(lambda j:render(*j),jobs)); [render(n,'',e,56,132,False,12) for n,e in(('win',V),('sting',S),('lose',O))]
