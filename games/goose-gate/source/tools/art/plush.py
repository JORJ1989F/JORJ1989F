# Goose Gate. Produced by Jack Orville Rose Jr. Writes plush.bin: Gerald, Maud, the duck family, market folk and everything a goose can wear.
from plushlib import *
pk=Pack(); K=.2
for q in(0,1):
    P=goose_parts(q)
    for n,m in P.items(): put(pk,f'g{q}_{n}',m,(.42 if n!='leg' else .5,.10),scale=K,rays=26,dist=.3,floor=None)
D=dict(duckling=fowl('#f6cf4a','#f9dc72','#f8d558','#ea8b2d','#f0c33c'),mother=fowl('#a07a55','#cfae84','#a9825c','#d9862f','#86623f',hat='bonnet'),father=fowl('#b9b2a4','#ded8ca','#2f6b4a','#e0a63a','#8a8478',hat='cap'))
for n,m in D.items(): put(pk,n,m,(.30,.07),scale=K*(.62 if n=='duckling' else 1.05),rays=24,dist=.25,floor=None)
for k in('pig','bear','rabbit','hedgehog','cat','sheep'): put(pk,'folk_'+k,driver(k,5200,1),(1,.3),scale=.155,rays=22,dist=.3,floor=None)
# things to wear. hats sit in the space of the neck part, collars too. white cloth takes the goose's own colour
def T(c='#ffffff'): return Mat(c,.92,0,6)
def tsoft(L,k=6,**q): return soft(L,.05,k=k,fur=0,**q)
W={}
ring=lambda r,y,z,rr,mat,n=26,ph=0:(lambda m:m.tube([(math.cos(a)*r,y+.05*math.sin(a*2+ph),z+math.sin(a)*r*.96) for a in np.linspace(0,6.283,n)],rr,mat,n=9,caps=False))
m=Mesh(); ring(.50,.10,.02,.17,T())(m); ring(.47,.30,.05,.14,T('#e9e6dc'),ph=1)(m); s=[C((.24,.02,.46),(.36,-.62,.86),.16,.20,'#ffffff'),C((.36,-.62,.86),(.40,-.86,.96),.20,.20,'#d8d4c8')]; m.merge(tsoft(s)); W['scarf']=m
HD=(0,1.72,.42)
S=[E((0,1.86,.32),(.56,.44,.60),'#ffffff'),E((0,1.98,.74),(.50,.24,.20),'#f1eee4',(.5,0,0),.05)]; m=tsoft(S); m.tube([(-.44,1.60,.46),(-.26,1.32,.60),(0,1.26,.64),(.26,1.32,.60),(.44,1.60,.46)],.07,T(),n=7); [m.ball((x,1.22,.66),.12,T('#e4e0d4'),n=7,sc=(1.2,.8,.7)) for x in(-.12,.12)]; R=np.random.default_rng(3); [m.ball(ray(S,(0,1.8,.35),(math.sin(a)*math.cos(b),math.cos(a),math.sin(a)*math.sin(b)),2,-.02),.05,Mat('#f5f5f0',.9),n=5,sc=(1,1,1)) for a,b in zip(R.random(26)*1.3,R.random(26)*6.28)]; W['kerchief']=m
m=Mesh(); st=Mat('#dcb866',.9,0,14); P=[[(math.cos(a)*r*1.02,1.98+y+.05*math.sin(a*3)*(r>.6),.34+math.sin(a)*r) for a in np.linspace(0,6.283,33)] for r,y in((.001,.44),(.30,.43),(.42,.34),(.46,.06),(.70,.02),(.98,.06),(.99,.03),(.70,-.02),(.44,.0))]; m.out(P,st,ce=(0,1.9,.34)); m.tube([(math.cos(a)*.475,2.08,.34+math.sin(a)*.475) for a in np.linspace(0,6.283,24)],.06,T(),n=6,caps=False); [m.ball((-.46,2.12,.52+i*.0),.10,Mat('#e98aa0',.8),n=6) for i in(0,)]; W['straw']=m
S=[E((0,1.98,.32),(.60,.50,.62),'#ffffff'),E((0,1.84,-.10),(.70,.10,.62),'#ffffff',(.55,0,0),.08),E((0,1.92,.78),(.52,.07,.34),'#ffffff',(-.10,0,0),.08)]; m=soft(S,.05,k=6,rough=.35,fur=0); W['souwester']=m
S=[E((0,2.02,.30),(.56,.44,.58),'#ffffff'),C((0,2.42,.26),(0,2.62,.18),.20,.10,'#ffffff')]; m=tsoft(S,lump=.03); ring(.53,1.90,.34,.13,T('#f2efe6'))(m); [m.ball((0,2.74,.16)+d*.12,.13,Mat('#f5f5f0',.95),n=6) for d in dirs(16)]; W['bobble']=m
m=Mesh(); [m.merge(tsoft([C((s*.10,.24,.52),(s*.56,.26,.50),.10,.27,'#ffffff')])) for s in(-1,1)]; m.ball((0,.24,.58),.14,T('#e4e0d4'),n=8); ring(.48,.22,.04,.05,T())(m); W['bowtie']=m
S=[E((0,2.06,.30),(.62,.26,.64),'#ffffff'),E((0,1.98,.86),(.42,.07,.26),'#e8e5dc',(.12,0,0),.06)]; m=tsoft(S); m.ball((0,2.32,.30),.06,T(),n=6); W['cap']=m
m=Mesh(); [ring(.50+.02*i,.36-.16*i,.02+.02*i,.10,Mat('#ff7a1a',.7,0,12) if i!=1 else Mat('#e9f2f4',.25,.3,0,.25))(m) for i in range(4)]; W['hivis']=m
m=Mesh(); q=Mesh(); loaf(q,(0,0,0),.74); m.merge(turn(q),off=(0,2.30,.30)); m.tube([(-.46,2.1,.36),(-.38,1.44,.52),(0,1.30,.60),(.38,1.44,.52),(.46,2.1,.36)],.035,T(),n=5); W['loafhat']=m
m=Mesh(); P=[[(math.cos(a)*r,2.02+y,.34+math.sin(a)*r) for a in np.linspace(0,6.283,25)] for r,y in((.44,0),(.02,1.05))]; m.out(P,T(),ce=(0,2.3,.34)); [m.tube([(math.cos(a+t*2.6)*(.45-.42*t),2.03+1.02*t,.34+math.sin(a+t*2.6)*(.45-.42*t)) for t in np.linspace(0,1,12)],.035,Mat('#ffe14d',.8),n=5) for a in(0,2.1,4.2)]; [m.ball((0,3.08,.34)+d*.08,.09,Mat('#ffe14d',.9),n=5) for d in dirs(9)]; W['party']=m
m=Mesh(); ring(.52,1.94,.34,.08,Mat('#2a2b2d',.7))(m); m.lathe([(0,.20),(.10,.22),(.16,.20)],CHROME,'z',(0,2.0,.86),16); m.lathe([(.12,.18),(.18,.10),(.20,.001)],Mat('#fff3d6',.2,0,3),'z',(0,2.0,.86),16); W['headlamp']=m
S=[E((0,2.06,.32),(.50,.22,.52),'#ffffff')]+[E((math.cos(a)*.30,2.50,.32+math.sin(a)*.30),(.36,.30,.36),'#ffffff',None,.10) for a in np.linspace(0,6.283,7)[:-1]]+[E((0,2.62,.32),(.40,.26,.40),'#ffffff')]; W['chef']=soft(S,.05,k=12,fur=0)
m=Mesh(); P=[(math.cos(a)*.48,2.02,.34+math.sin(a)*.48) for a in np.linspace(0,6.283,31)]; gold=Mat('#f0b93a',.25,1); m.tube(P,.055,gold,n=7,caps=False); m.out([P,[(x,y+.20,z) for x,y,z in P]],gold,ce=(0,2.1,.34)); m.out([P,[(x,y+.20,z) for x,y,z in P]],gold,inside=True,ce=(0,2.1,.34)); [(m.tube([(math.cos(a)*.48,2.2,.34+math.sin(a)*.48),(math.cos(a)*.52,2.52,.34+math.sin(a)*.52)],[.13,.02],gold,n=5),m.ball((math.cos(a)*.52,2.55,.34+math.sin(a)*.52),.06,Mat('#d8332a',.1),n=6)) for a in np.linspace(0,6.283,8)[:-1]]; W['crown']=m
for n,m in W.items(): put(pk,'w_'+n,turn(m) if n!='loafhat' else turn(m),(1 if m.n<5000 else 5200/max(1,sum(len(f) for f in m.F)),.18),scale=K,rays=20,dist=.2,floor=None)
pk.save(os.environ.get('OUT','/home/claude/gg/game/public/models/')+'plush.bin')
