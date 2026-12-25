# Eight original themes, each in three layers that share one tempo. Produced by Jack Orville Rose Jr
import sys,json; from lib import *
O='/home/claude/gb/game/public/audio/'; os.makedirs(O,exist_ok=True)
CH={'':[0,4,7],'m':[0,3,7],'7':[0,4,7,10],'m7':[0,3,7,10],'M7':[0,4,7,11],'6':[0,4,7,9],'sus':[0,5,7],'dim':[0,3,6],'9':[0,4,7,14],'m9':[0,3,7,14]}
def chord(c): m=re.match(r'([A-G][#b]?)(.*)',c); return midi(m[1]+'3'),CH[m[2]]
# melody: list of (note or None, beats)
def mel(s):
    o=[]
    for w in s.split(): n,_,d=w.partition(':'); o.append((None if n=='-' else n,float(d or 1)))
    return o
THEMES={
 'bench':dict(bpm=116,bar=4,ch='C Am7 F G C Em F G Am Em F C F Dm7 G G7'.split(),pat=[0,2,1,2,3,2,1,2],lead='mar',mel=mel('G4 E4 C5:1.5 B4:.5 A4 G4 E4 - F4 A4 C5:1.5 D5:.5 B4:2 -:2 G4 E4 C5:1.5 D5:.5 E5 D5 B4 - C5:.5 A4:.5 F4 A4 C5 D5:3 - A4 C5 E5:2 G5:1 E5 B4:2 A4:.5 B4:.5 C5 F5 E5 E5:3 - F5 E5 D5 C5 A4:2 D5:2 G4:.5 A4:.5 B4 D5 F5 G5:3 -'),bass='bass',dr='light',col='glk'),
 'fern':dict(bpm=100,bar=4,ch='Dm9 G Dm9 G Bb C Am7 Dm Dm9 G Dm9 G F C Gm7 A7'.split(),pat=[0,3,2,1,0,2,3,1],lead='flu',mel=mel('A4:3 G4 B4:2 D5:2 A4:1.5 C5:.5 D5:2 G4:4 D5:2 F5 E5 E5:1.5 D5:.5 C5:2 C5 A4 G4 E4 D4:4 A4:3 C5 B4:1 D5:1 G5:2 F5:1.5 E5:.5 D5:2 B4:4 C5:2 A4 C5 G4:3 E4 G4 Bb4 D5 F5 E5:2 C#5:2'),bass='vcp',dr='hand',col='harp'),
 'orchidroom':dict(bpm=144,bar=3,ch='F#m F#m Bm C# F#m D Bm C# D A Bm F#m D Bm C# C#7'.split()*2,pat=[0,2,3,2,1,2],lead='cls',mel=mel('C#5:2 F#5 A5:1.5 G#5:.5 F#5 D5:2 B4 C#5:3 A4 C#5 F#5 F#5:1.5 E5:.5 D5 D5 C#5 B4 G#4:3 F#5:2 A5 E5:2 C#5 D5 F#5 B5 A5:2 F#5 A5 G#5 F#5 F#5 D5 B4 C#5 E#5 G#5 B5:3 C#5:2 F#5 A5 C#6 A5 B5:2 F#5 E#5:3 F#5 A5 C#6 D6:2 A5 B5 A5 F#5 G#5:3 A5 F#5 D5 E5 C#5 A4 B4 D5 F#5 A5:3 F#5 E5 D5 D5 C#5 B4 C#5 G#4 B4 C#5:3'),bass='bass',dr='waltz',col='harp'),
 'cellar':dict(bpm=104,bar=4,ch='Cm Cm Ab G Cm Fm Ab G Cm Eb Fm Cm Ab Fm G G7'.split(),pat=[0,0,2,1,0,3,2,1],lead='bsn',mel=mel('C3 -:.5 C3:.5 Eb3 G3 F3 Eb3 D3 C3 Ab2 -:.5 C3:.5 Eb3 Ab3 G3:2 B2:2 C3 -:.5 G3:.5 C4 Bb3 Ab3 F3 C3 F3 Eb3 C3 Ab2 Eb3 D3:3 - Eb3 G3 C4 G3 Bb3 G3 Eb3 G3 Ab3 F3 C4 Ab3 G3:2 Eb3:2 C4 Ab3 Eb3 C3 F3 Ab3 C4 F3 G3 B3 D4 G3 F3 D3 B2 G2'),bass='vcp',dr='log',col='mar'),
 'dome':dict(bpm=128,bar=4,ch='Em C G D Em C Am B7 G D Em C Am C B B7'.split(),pat=[0,2,3,1,2,3,1,2],lead='flu',mel=mel('B4:1.5 E5:.5 G5:2 F#5 E5 D5 C5 D5:3 G5 A5:2 F#5:2 B5:1.5 A5:.5 G5 E5 C5 E5 G5 C6 B5 A5 G5 E5 F#5:3 D#5 D5 G5 B5:2 A5 F#5 D5:2 G5:1.5 F#5:.5 E5 B4 C5 E5 G5:2 A5 C6 B5 A5 G5 E5 C5 E5 F#5:2 B4:2 D#5 F#5 A5 B5'),bass='bass',dr='drive',col='harp'),
 'menu':dict(bpm=88,bar=4,ch='G Em C D G Bm C D Em Bm C G Am7 C D D7'.split(),pat=[0,2,3,2,1,3,2,3],lead='mar',mel=mel('D5:1.5 B4:.5 G4:2 B4 D5 E5:2 E5:1.5 D5:.5 C5 E5 D5:4 G5:1.5 F#5:.5 D5:2 F#5 D5 B4:2 C5 E5 G5 E5 D5:3 - E5 G5 B5:2 A5 F#5 D5:2 E5 C5 G4 C5 B4:3 - C5 A4 E5 C5 G5 E5 C5 E5 F#5:2 A5:2 D5:4'),bass='bass',dr='none',col='harp'),
 'boss':dict(bpm=150,bar=4,ch='Dm Dm Bb A Dm Gm Bb A Dm F Gm Bb Gm Dm A A7'.split(),pat=[0,2,1,3,0,2,3,1],lead='bsn',mel=mel('D4 D4:.5 F4:.5 A4 G4 F4 D4 A3:2 Bb3 D4 F4 D4 E4 C#4 A3:2 D4 D4:.5 F4:.5 A4 D5 Bb4 G4 D4 G4 F4 D4 Bb3 D4 E4:2 C#4:2 A4 A4:.5 G4:.5 F4 D4 C5 A4 F4 A4 Bb4 G4 D4 G4 F4 D4 Bb3 F4 G4 Bb4 D5 Bb4 A4 F4 D4 F4 E4 G4 A4 C#5 E5 C#5 A4 G4'),bass='vcp',dr='boss',col='cls'),
 'victory':dict(bpm=120,bar=4,ch='C F G C Am F G C'.split(),pat=[0,1,2,3,2,1,2,3],lead='mar',mel=mel('G4:.5 C5:.5 E5 G5:2 A5 F5 C5 A4 B4 D5 G5 F5 E5:3 G5 A5 E5 C5 E5 F5 A5 C6 A5 B5 G5 D5 G5 C6:4'),bass='bass',dr='light',col='glk')}
def theme(k):
    q=THEMES[k]; bt=60/q['bpm']; bars=len(q['ch']); L=bars*q['bar']*bt; A,Bm,C=Mix(L),Mix(L),Mix(L); hv=lambda a=.012:rs.randn()*a
    for i,c in enumerate(q['ch']):
        r,iv=chord(c); t0=i*q['bar']*bt; tones=[r+x for x in iv]+[r+12]; tones=tones if len(tones)>3 else tones+[r+12+iv[1]]; steps=q['bar']*2
        for s in range(steps): # marimba bed in the calm layer
            n=tones[q['pat'][s%len(q['pat'])]%len(tones)]+12; v=.30 if s%2 else .42
            if (s*7+i*3)%11!=4: A.put(t0+s*bt/2+abs(hv(.004)),note('mar',n,1.2,v*(1+hv(.08))),1,-.25+.1*(s%3),.3)
        A.put(t0,note(q['bass'],r-12,bt*q['bar']*.9,.55),1,0,.12); 
        if q['bar']==4: A.put(t0+bt*2.5,note(q['bass'],r-12+(7 if i%2 else 0),bt,.35),1,0,.12)
        # tense: moving bass, hand percussion, off-beat colour
        for s in range(steps):
            if s%2 or q['bar']==4 and s in(0,6): Bm.put(t0+s*bt/2,note(q['bass'],tones[(s//2)%3]-12,bt*.45,.4),1,.05,.1)
        for s in range(steps):
            if s%2: Bm.put(t0+s*bt/2,note(q['col'] if q['col']!='mar' else 'vcp',tones[1+(s//2+i)%(len(tones)-1)]+(24 if q['col']=='glk' else 12),.5,.16 if q['col']!='glk' else .1),1,.35,.35)
        # danger: driving sixteenths low, stabs
        for s in range(steps*2):
            n=tones[[0,0,2,0,1,0,2,0][s%8]%len(tones)]; C.put(t0+s*bt/4,note('mar',n,.5,(.42 if s%4==0 else .24)),1,-.1,.15)
        for s in ([0,3] if q['bar']==4 else [0]): [C.put(t0+s*bt+(bt/2 if s else 0),note('vcp',x+12,.4,.24),1,.3,.25) for x in tones[:3]]
        d=q['dr']; N=q['bar']
        for b in range(N):
            t=t0+b*bt
            for e in range(2): Bm.put(t+e*bt/2,shaker(.5 if e else .32),.45,.4,.1)
            if d in('hand','light','drive'): Bm.put(t+bt/2,perc('conga',.22),1,-.3,.2); (b%2==0) and Bm.put(t,perc('tumba',.3),1,-.35,.2)
            if d in('log','boss'): Bm.put(t,perc('logl',.34),1,-.3,.25); Bm.put(t+bt*.75,perc('logh',.24),1,.3,.25); (b==2) and Bm.put(t+bt/2,perc('logh',.28),1,.2,.25)
            if d=='waltz': (b==0 and Bm.put(t,perc('tumba',.3),1,-.2,.2)); (b>0 and Bm.put(t,perc('tri',.05),1,.4,.3))
            if b==0 or (b==2 and N==4): C.put(t,perc('bd',.5),1,0,.2)
            if b%2==1 or N==3 and b==2: C.put(t,perc('tamb',.18),1,.25,.2); C.put(t,perc('quinto',.24),1,.1,.2)
            for e in (1,3): C.put(t+e*bt/4,perc('conga',.12),1,-.4,.15)
        if i%8==7: Bm.put(t0+bt*(N-1),perc('bell',.12),1,.2,.4)
        if i%8==0: C.put(t0,perc('cym',.12),1,0,.3)
    t=0
    for j,(n,d) in enumerate(q['mel']):
        if n:
            ld=q['lead']; v={'mar':.62,'flu':.32,'cls':.34,'bsn':.42}[ld]; m=midi(n)+(12 if ld=='mar' else 0); A.put(t*bt+abs(hv(.006)),note(ld,m,d*bt*.95 if ld=='flu' else max(.5,d*bt),v),1,.12,.4)
            if ld!='mar': A.put(t*bt,note('mar',midi(n)+(24 if ld=='bsn' else 12),1.,.2),1,.2,.4)
            C.put(t*bt,note('cls' if ld!='cls' else 'bsn',midi(n)+(12 if ld=='bsn' else -12),d*bt*.8,.2),1,-.2,.3)
        t+=d
    beats=bars*q['bar']; assert t<=beats+1e-6,(k,t,beats); print(k,'melody beats',t,'of',beats)
    r2=np.random.RandomState(8); sc=[midi(q['mel'][0][0] or 'C5')+x for x in(12,19,24,31)] # dripping water, tuned
    for i in range(int(L*1.1)): A.put(r2.rand()*L,drip(440*2**((r2.choice(sc)-69)/12),.16+.12*r2.rand(),1.25,.08),1,r2.rand()*1.6-.8,.8)
    ys=[A.out(1.8),Bm.out(1.4),C.out(1.2)]; g=.62/np.sqrt(np.mean((ys[0]+ys[1]+ys[2])**2))*.22; g=min(g,.9/np.abs(sum(ys)).max()*1.15)
    for n,y in zip('abc',ys): mp3(y*g,O+f'{k}_{n}.mp3')
    return dict(len=round(L,5),bpm=q['bpm'],bar=q['bar'])
if __name__=='__main__':
    J={k:theme(k) for k in THEMES}; json.dump(J,open(O+'music.json','w')); print(J)
