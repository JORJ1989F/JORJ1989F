import asyncio,sys,json,time
from playwright.async_api import async_playwright
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
RUN='''async([i,path,T0,q])=>{const g=__mo;g.freeze=true;if(q&&g.gfx.q!==q)g.gfx.setQuality(q);g.S.seen=Object.fromEntries(g.LEVELS.map(l=>[l.d.id,1]));const R=g.gfx.render;g.gfx.render=()=>{};await g.play(i);const T=g.input.touch,seq=[];for(const a of path)for(let k=0;k<a[4];k++)seq.push(a);const W=g.W;let c=0;while(g.mode==='play'&&W.t<T0&&c++<20000){const a=seq[Math.min(Math.round(W.t*120),seq.length-1)];T.x=a[0];T.y=a[1];T.jump=!!a[2];T.grab=!!a[3];g.tick(1/120*1.0000001);if(c%300===0)await new Promise(r=>setTimeout(r,0))}g.gfx.render=R;g.input.device='keys';document.querySelector('#touch').classList.remove('on');document.querySelector('#card').classList.remove('on');g.V.frame(W,1,0.004);g.gfx.render(0.004);g.gfx.render(0.004);const n=g.gfx.r.info;T.x=T.y=0;T.jump=T.grab=false;return [W.t.toFixed(1),W.state,W.boss&&W.boss.st,'geo',n.memory.geometries,'tex',n.memory.textures]}'''
async def main(url,out,w,h,q,*spec):
    paths=json.load(open('dev/paths.json')); order=['fern','tar','gorge','caves','ridge']; ids=[f'{p}{k}' for p in order for k in (1,2,3,4,5,'B')]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=ARGS); pg=await b.new_page(viewport=dict(width=int(w),height=int(h)))
        pg.on('console',lambda m:print('>',m.text[:300]) if m.type=='error' else None); pg.on('pageerror',lambda e:print('ERR',str(e)[:600])); await pg.goto(url); await pg.wait_for_function('window.__mo&&__mo.ready',timeout=200000); await pg.evaluate("()=>{const g=__mo;g.freeze=true;g.S=g.SAVE.fresh();}")
        for s in spec:
            n,t=s.split('@'); T=time.time(); r=await pg.evaluate(RUN,[ids.index(n),paths[n],float(t),q]); await asyncio.sleep(.4); await pg.screenshot(path=f'{out}{n}_{t}.png',timeout=200000); print(n,r,'%.0fs'%(time.time()-T),flush=True)
        await b.close()
asyncio.run(main(*sys.argv[1:]))
