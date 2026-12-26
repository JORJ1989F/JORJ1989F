# opens every stage in the real build, plays the robot's run through it where there is one, and reports anything that goes wrong
import json,os,time; from playwright.sync_api import sync_playwright
ids=[f'{p}-{n}' for p in range(1,6) for n in (1,2,3,4,5,'B')]+[f'N-{n}' for n in range(1,6)]; jobs=[(i,False) for i in ids]+[(i,True) for i in ('1-2','2-3','3-3','4-3','5-4','1-B','5-B')]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':320,'height':180}); pg.set_default_timeout(120000); errs=[]
    pg.on('console',lambda m: errs.append(m.text[:300]) if m.type=='error' else None); pg.on('pageerror',lambda e: errs.append('PAGE '+str(e)[:400])); pg.add_init_script('window.HOLD=1'); pg.goto('http://localhost:4199/?q=low'); pg.wait_for_function('window.READY'); t=time.time(); n=0; done=[]
    for i,(id,st) in enumerate(jobs):
        e0=len(errs); pg.evaluate("([i,s])=>{GN.play(i,s)}",[id,st]); pg.wait_for_function("GN.state==='play'"); f=f'/tmp/runs/{id}.json'; mv=json.load(open(f)) if os.path.exists(f) and not st else []
        r=pg.evaluate("""(mv)=>{const G=GN,W=G.W;let pj=0,n=0;const V=G.view;V.g.render=()=>{};for(const m of mv){const vine=W.h.st==='vine';if(m[2]&&!(pj&&!vine))W.h.pj=false;if(m[3])W.h.pk=false;for(let i=0;i<m[4];i++){W.step({x:m[0],y:m[1],j:!!m[2],k:!!m[3]});if(++n%40===0){for(const e of W.ev)V.event(e);W.ev.length=0;V.frame(W,.03,n/120)}}pj=m[2]&&!vine}if(!mv.length)for(let i=0;i<900;i++){W.step({x:i%200<120?1:0,y:0,j:i%90<30,k:i%70===0});if(i%30===0){for(const e of W.ev)V.event(e);W.ev.length=0;V.frame(W,.03,i/120)}}W.ev.length=0;return [W.done,W.hits]}""",mv); n+=1
        if mv: done.append(id) if r[0] else print(id,'did not finish',r)
        if len(errs)>e0: print(id,'storm' if st else '',errs[e0:e0+2])
    print(n,'stages opened,',len(done),'played to the end,',len(errs),'errors,',round(time.time()-t),'s'); b.close()
