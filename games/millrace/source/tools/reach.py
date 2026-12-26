# Millrace. Produced by Jack Orville Rose Jr. Walks each workshop on a grid to prove every part can be reached, door by door.
import sys; sys.path.insert(0,'tools'); import numpy as np, math; from collections import deque; import levels
G=.25; R=.30; H=1.1
def test(id):
    L=levels.LEVELS[id](); col=L.k.col; fl=L.floors; rp=L.ramps; k=L.k.finish(); lo=k.P.min(0); 
    def ground(x,y,z):
        h=-99
        for f in fl:
            if f[0]<=x<=f[1] and f[2]<=z<=f[3] and f[4]<=y+.45: h=max(h,f[4])
        for r in rp:
            c,s=math.cos(r[3]),math.sin(r[3]); dx,dz=x-r[0],z-r[2]; lx=dx*c-dz*s; lz=-(dx*s+dz*c)
            if abs(lx)<r[4]/2+.05 and -.12<lz<r[5]+.02:
                e=r[1]+min(max(lz/r[5],0),1)*r[6]
                if e<=y+.6: h=max(h,e)
        return h
    def blocked(x,y,z,doors):
        for b in col+doors:
            if y+.32>b[1]+b[4] or y+H<b[1]-b[4]: continue
            c,s=math.cos(b[6]),math.sin(b[6]); dx,dz=x-b[0],z-b[2]; lx=dx*c-dz*s; lz=dx*s+dz*c; ex=lx-min(max(lx,-b[3]),b[3]); ez=lz-min(max(lz,-b[5]),b[5])
            if ex*ex+ez*ez<R*R: return True
        return False
    D=[[d['p'][0],d['p'][1]+d['h']/2,d['p'][2],d['w']/2,d['h']/2,.12,d['yaw']] for d in L.doors]
    def flood(open_):
        doors=[d for i,d in enumerate(D) if i not in open_]; s=L.spawn; q=deque([(round(s[0]/G),round(s[2]/G),0)]); y0=ground(s[0],.1,s[2]); seen={(q[0][0],q[0][1],0):y0}
        if blocked(s[0],y0,s[2],doors): print(id,'SPAWN BLOCKED')
        while q:
            a=q.popleft(); y=seen[a]
            for dx,dz in((1,0),(-1,0),(0,1),(0,-1)):
                i,j=a[0]+dx,a[1]+dz; x,z=i*G,j*G; h=ground(x,y,z)
                if h<-1 or h<y-.7: continue
                key=(i,j,round(h/1.8))
                if key in seen or blocked(x,h,z,doors): continue
                seen[key]=h; q.append(key)
        return seen
    near=lambda S,p,r: any(abs(i*G-p[0])<r and abs(j*G-p[2])<r and abs(h-(p[1]))<1.5 for (i,j,_),h in S.items())
    op=set(); log=[]
    for step in range(7):
        S=flood(op); got=[i for i,p in enumerate(L.parts) if near(S,[p[0],p[1]-.95,p[2]],.75)]; pan=[i for i,d in enumerate(L.doors) if near(S,[d['panel'][0],d['panel'][1]-1.2,d['panel'][2]],1.45)]; log.append((sorted(op),len(got),[i for i in range(12) if i not in got])); n=[i for i in pan if i not in op]
        if not n: break
        op|=set(n)
    S=flood(op); print(id,'colliders',len(col),'final parts',log[-1][1],'missing',log[-1][2],'start parts',log[0][1],'doors',len(op),'/',len(L.doors)); 
    for nm,l in(('cap',L.caps),('note',L.notes)): bad=[p for p in l if not near(S,p,.35)]; print('  bad',nm,bad) if bad else None
    for b in L.birds: bad=[w for w in b if not near(S,[w[0],w[2] if len(w)>2 else 0,w[1]],.4)]; print('  bad bird',bad) if bad else None
    a=L.bay; print('  bay reach',near(S,[a[0],0,a[2]+0],3.0), 'area',len(S)*G*G)
for i in (sys.argv[1:] or levels.LEVELS): test(i)
