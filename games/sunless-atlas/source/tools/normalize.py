# Sunless Atlas. Produced by Jack Orville Rose Jr. Makes every chart row exactly the right width by adjusting its longest plain run.
import re,sys,glob
for f in sys.argv[1:]:
    s=open(f).read()
    def fix(m):
        w=int(m.group(2) or 64); rows=m.group(4).strip('\n').split('\n'); out=[]
        for i,r in enumerate(rows):
            d=len(r)-w
            if d:
                prev=out[-1] if out else None
                runs=[(len(x.group()),x.start(),x.group()[0]) for x in re.finditer(r'#{3,}|\.{3,}|X{3,}|\^{3,}|H{3,}',r)]
                if not runs: print(f,'bad row',r); out.append(r); continue
                if d>0:
                    c=[x for x in runs if x[0]>d+2] or runs; L,a,ch=max(c); r=r[:a]+r[a+d:]
                else: L,a,ch=max(runs); r=r[:a]+ch*(-d)+r[a:]
                if abs(d)>3: print(f,m.group(1)[:40],'row',i,'was off by',d)
            out.append(r)
        return m.group(1)+(m.group(3))+'\n'+'\n'.join(out)+'`'
    s=re.sub(r"(\{ id: \d+, name: (?:'[^']*'|\"[^\"]*\"), at: \[\d+, \d+\],(?: w: (\d+),)?)([^`]*?map: (?:M|String\.raw)`)([^`]*)`",fix,s)
    open(f,'w').write(s)
