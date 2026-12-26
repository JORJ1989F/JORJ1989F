import sys; sys.path.insert(0,'tools'); from plushlib import *
OUT='public/assets/plush'; os.makedirs(OUT,exist_ok=True)
BIP=lambda hd=1.08,sh=.22,tail=(-.22,.62): {'hips':(None,(0,.55,0)),'spine':('hips',(0,.72,0)),'chest':('spine',(0,.92,0)),'head':('chest',(0,hd,0)),'earL':('head',(-.02,hd+.38,.24)),
 'armL':('chest',(.02,.96,sh)),'foreL':('armL',(.06,.79,sh+.13)),'legL':('hips',(0,.5,.14)),'footL':('legL',(.02,.2,.16)),
 'tail1':('hips',(tail[0],tail[1],0)),'tail2':('tail1',(tail[0]-.17,tail[1]+.02,0)),'tail3':('tail2',(tail[0]-.35,tail[1]+.08,0)),'tail4':('tail3',(tail[0]-.52,tail[1]+.18,0)),'cloth1':('chest',(-.16,1.02,.08)),'cloth2':('cloth1',(-.34,.96,.12)),'prop':('foreL',(.12,.60,sh+.2))}
def limbs(t,arm,leg,hand=None,foot=None,ra=.092,rl=.115,sh=.22,res=.02,pad=None,fl=.17):
    t.add('armL foreL',U(.05,C((.0,.95,sh-.03),(.06,.79,sh+.13),ra,ra*.98),C((.06,.79,sh+.13),(.11,.64,sh+.18),ra*.98,ra*1.12)),arm,paint=[(E((.13,.60,sh+.19),.13),hand)] if hand else [],mirror=True,res=res)
    t.add('legL footL',U(.05,C((0,.52,.13),(.02,.2,.155),rl,rl*.95),E((.08,.09,.165),(fl,.09,.115))),leg,paint=[(E((.1,.03,.165),(fl,.12,.13)),foot)] if foot else [],mirror=True,res=res)
    if pad: t.add('footL',E((.255,.10,.165),(.02,.045,.05)),pad,fur=.2,res=.012,mirror=True)
def tailtube(t,pts,rs,col,rings=None,res=.022,fur=1.3): t.add('tail1 tail2 tail3 tail4',P(pts,rs),col,paint=rings or [],res=res,fur=fur,seam='z')
def ring_paint(pts,cols,w=.055):
    out=[]; pts=[V(*p) for p in pts]; L=[np.linalg.norm(pts[i+1]-pts[i]) for i in range(len(pts)-1)]; tot=sum(L); s=0; n=cols[1]
    for k in range(n):
        d=tot*(k+.7)/n; i=0
        while i<len(L)-1 and d>L[i]: d-=L[i]; i+=1
        c=pts[i]+(pts[i+1]-pts[i])*d/L[i]; nn=(pts[i+1]-pts[i])/L[i]; f=INT(SLAB(nn,c@nn,w*.5),E(c,.34)); out.append((f,cols[0],.012))
    return out
def smile(t,x,y,w=.07,d=.035,r=.007,col='#1c1210'): t.thread('head',[(x-abs(u)*.05-.0,y-d*(1-u*u),u*w) for u in np.linspace(-1,1,9)],r,col)
def scarf(t,col,y=1.045,R=.2,r=.062,tail=True,x=0):
    t.add('chest',TOR((x,y,0),R,r,rot(z=8),(1,1,1.08)),col,fur=.35,mat='cloth',res=.018,bump=1)
    if tail: t.add('cloth1 cloth2',U(.04,B((x-.24,y-.03,.09),(.12,.018,.055),.015,rot(z=14)),B((x-.42,y-.09,.11),(.12,.016,.062),.015,rot(z=20))),col,fur=.35,mat='cloth',res=.014)
