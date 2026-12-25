import asyncio,sys,json,time
from playwright.async_api import async_playwright
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']
JS='''async([i,path])=>{const g=__mo;g.freeze=true;const R=g.gfx.render;g.gfx.render=()=>{};const H=1/120*1.0000001,nap=()=>new Promise(r=>setTimeout(r,0));const pr=g.play(i);let n=0,guard=0;
 while(g.mode!=='play'&&guard++<4000){if(g.mode==='scene'){g.tick(.1);}await nap();if(g.mode==='load')await new Promise(r=>setTimeout(r,20));}await pr.catch(e=>{throw e});
 const T=g.input.touch,seq=[];for(const a of path)for(let k=0;k<a[4];k++)seq.push(a);const W=g.W;let c=0;const said=[];const o=g.UI.root.querySelector('#toast');while(g.mode==='play'&&c++<60000){const k=Math.round(W.t*120),a=seq[Math.min(k,seq.length-1)];T.x=a[0];T.y=a[1];T.jump=!!a[2];T.grab=!!a[3];g.tick(H);if(c%400===0)await nap();if(g.mode==='pause')return 'PAUSED'}
 T.x=T.y=0;T.jump=T.grab=false;const res={i,mode:g.mode,t:+W.t.toFixed(2),hits:W.hits,state:W.state,x:+W.p.x.toFixed(1)};if(!g.noend||i!==29){let q=0;while(g.mode==='cheer'&&q++<200){g.tick(.05);await nap()}}res.after=g.mode;res.done=Object.keys(g.S.levels).length;const m=g.gfx.r.info.memory;res.geo=m.geometries;res.tex=m.textures;g.gfx.render=R;return res}'''
async def main(url,a,b):
    paths=json.load(open('dev/paths.json')); order=['fern','tar','gorge','caves','ridge']; ids=[f'{p}{k}' for p in order for k in (1,2,3,4,5,'B')]; errs=[]
    async with async_playwright() as p:
        br=await p.chromium.launch(args=ARGS); pg=await br.new_page(viewport=dict(width=480,height=270))
        pg.on('console',lambda m:(errs.append(m.text),print('>',m.text[:400])) if m.type=='error' else None); pg.on('pageerror',lambda e:(errs.append(str(e)),print('ERR',str(e)[:900])))
        await pg.goto(url); await pg.wait_for_function('window.__mo&&__mo.ready',timeout=200000); await pg.evaluate("()=>{const g=__mo;g.freeze=true;g.S=g.SAVE.fresh();g.S.diff='normal'}")
        ok=0
        for i in range(int(a),int(b)):
            t=time.time(); r=await pg.evaluate(JS,[i,paths[ids[i]]]); good=isinstance(r,dict) and r['state']=='clear' and r['hits']==0; ok+=good; print(ids[i],'OK' if good else 'BAD',r,'%.0fs'%(time.time()-t),flush=True)
        if int(b)==30:
            r=await pg.evaluate('''async()=>{const g=__mo;let q=0;const R=g.gfx.render;g.gfx.render=()=>{};while(!document.querySelector('#s-credits.on')&&q++<9000){g.tick(.1);await new Promise(r=>setTimeout(r,8))}g.gfx.render=R;return [g.mode,!!g.bloom,document.querySelector('#s-credits.on')?.innerText.slice(0,90)]}'''); print('ending',r)
        print('passed',ok,'errors',len(errs)); await br.close()
asyncio.run(main(*sys.argv[1:]))
