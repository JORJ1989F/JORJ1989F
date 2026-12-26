# Walks the finished build from a new save to the credits: every level loads, opens in order, saves and survives a reload. Produced by Jack Orville Rose Jr
import asyncio,sys,json,time
from playwright.async_api import async_playwright
URL=sys.argv[1]
HELP="""window.run=async(n,stop)=>{const g=__vr;for(let i=0;i<n;i++){g.tick(1/60);if(stop&&stop(g))break;if(i%20===0)await new Promise(r=>setTimeout(r,0))}};window.waitm=async(...m)=>{for(let k=0;k<1800&&!m.includes(__vr.mode);k++)await new Promise(r=>setTimeout(r,100));return __vr.mode};window.draw=()=>{__vr.noDraw=false;__vr.tick(1/60);__vr.noDraw=true};window.pass=async()=>{const g=__vr;for(let k=0;k<4000&&g.mode==='scene';k++){g.input.held.jump=true;g.tick(1/60);if(k%10===0)await new Promise(r=>setTimeout(r,0))}g.input.held.jump=false;for(let k=0;k<50&&g.mode!=='play';k++)await new Promise(r=>setTimeout(r,50));return g.mode}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
        c=await b.new_context(viewport=dict(width=960,height=540)); pg=await c.new_page(); bad=[]; host=URL.split('/')[2]
        pg.on('console',lambda m:bad.append(m.text[:300]) if m.type=='error' else None); pg.on('pageerror',lambda e:bad.append('PAGE '+str(e)[:400])); pg.on('response',lambda r:bad.append(f'{r.status} {r.url}') if r.status>=400 else None); pg.on('request',lambda r:bad.append('OUTSIDE '+r.url) if r.url.startswith('http') and r.url.split('/')[2]!=host else None)
        async def boot():
            await pg.goto(URL); await pg.wait_for_function('window.__vr&&__vr.ready',timeout=300000); await pg.evaluate(HELP); await pg.evaluate("__vr.freeze=true;__vr.noDraw=true;__vr.set.quality='low';__vr.quality()")
        async def click(t): await pg.locator(f'.btn:visible,.lv:visible',has_text=t).first.click()
        await pg.add_init_script('window.__test=1;setInterval(()=>{if(window.__vr&&!window.__go)__vr.freeze=true},5)'); t0=time.time(); await boot(); print('title %.0fs'%(time.time()-t0)); await click('Start'); await click('Suitcase 1'); await click('Normal'); print('first', await pg.evaluate("waitm('scene','play')")); print(await pg.evaluate('pass()'))
        quick=len(sys.argv)>3; lim=int(sys.argv[2]) if len(sys.argv)>2 else 40; mem=[]
        for i in range(lim):
            if i: 
                r=await pg.evaluate("waitm('scene','play')"); r=await pg.evaluate('pass()'); assert r=='play',(i,r)
            assert await pg.evaluate('__vr.i')==i,(i,await pg.evaluate('__vr.i'))
            await pg.evaluate("(async()=>{const g=__vr;await run(30);draw();g.W.P.goals.slice(0,g.i%5<4?3:4).forEach(q=>q.got=1);g.W.P.secrets[0].got=1})()")
            m=await pg.evaluate("[__vr.gfx.r.info.memory.geometries,__vr.gfx.r.info.memory.textures,__vr.gfx.r.info.programs.length]"); mem.append(m)
            if i in(2,): # pause, settings, back, resume with real keys
                await pg.evaluate('__vr.pause()'); await pg.locator('[data-do="tab set"],[data-do^="tab"]').nth(2).click(); print('pages', await pg.evaluate('__vr.UI.top()?.id')); await pg.keyboard.press('Escape'); await pg.evaluate('run(3)'); print('after back',await pg.evaluate('[__vr.UI.top()?.id,__vr.mode]')); await click('Keep going'); assert await pg.evaluate('__vr.mode')=='play'
            if i==39: break
            await pg.evaluate("__vr.finish()"); await pg.evaluate("run(400,g=>g.mode==='menu')")
            txt=await pg.evaluate("document.querySelector('#s-clear')?.innerText||''")
            if i%5==4: print(i,txt.replace('\n',' | ')[:200],m,'%.0fs'%(time.time()-t0),flush=True)
            if i==7:
                await boot(); print('reload',await pg.evaluate("[Object.keys(__vr.SAVE.loadSlot(1).levels).length]")); await click('Continue'); await pg.evaluate('run(2)'); await pg.locator('[data-do="level 8"]').click()
            else: await pg.locator('[data-do="play %d"]'%(i+1)).first.click()
        if lim==40:
            await pg.evaluate("__vr.finish()"); print('end', await pg.evaluate("(async()=>{const g=__vr;for(let k=0;k<200000;k++){if(document.querySelector('[data-do^=\"pick \"]'))return 'choice';g.input.held.jump=g.mode==='scene';g.tick(1/60);if(k%10===0)await new Promise(r=>setTimeout(r,0))}})()"))
            await pg.locator('[data-do^="pick "]').first.click()
            print(await pg.evaluate("(async()=>{const g=__vr;for(let k=0;k<200000;k++){if(document.querySelector('#s-credits'))return document.querySelector('#s-credits').innerText.slice(0,160);g.input.held.jump=g.mode==='scene'&&k%300<100;g.tick(1/60);if(k%10===0)await new Promise(r=>setTimeout(r,0))}return g.mode})()"))
            await click('World map'); await pg.evaluate('run(2)')
            for w in range(8):
                await pg.evaluate(f'__vr.S.levels[{w*5}].tags=[1,1,1,1,1];__vr.S.levels[{w*5+1}].tags=[1,1,1,1,1]'); 
            for w in range(8):
                await pg.evaluate(f"__vr.play({40+w})"); r=await pg.evaluate("waitm('play')"); await pg.evaluate("run(20)"); await pg.evaluate('draw()'); mem.append(await pg.evaluate("[__vr.gfx.r.info.memory.geometries,__vr.gfx.r.info.memory.textures]"))
            print('bonus levels ok'); await pg.evaluate("__vr.play(0,'trial')"); await pg.evaluate("waitm('play')"); await pg.evaluate("run(200)"); print('ghost',await pg.evaluate("[!!__vr.V.ghost,__vr.gt?.g.visible]"))
            await pg.evaluate("__vr.collection()"); 
            for t in ['tags','staff','cards']: await pg.locator(f'[data-do="set col {t}"]').click()
            print('save size',await pg.evaluate("Object.keys(localStorage).map(k=>k+':'+localStorage[k].length)"))
        print('memory',mem[::5]); print('PROBLEMS',len(bad),*bad[:12],sep='\n'); await b.close()
asyncio.run(main())
