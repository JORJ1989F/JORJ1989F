# Heron Knights. Produced by Jack Orville Rose Jr. Takes test pictures. shot.py '[{"q":"view.html?i=fennel","out":"/tmp/a.jpg","w":1280,"h":720,"do":["js"]}]'
import asyncio, sys, json, time
from playwright.async_api import async_playwright
async def main():
    jobs=json.loads(sys.argv[1]); base=sys.argv[2] if len(sys.argv)>2 else 'http://localhost:5199/'
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
        for j in jobs:
            t=time.time(); cx=await b.new_context(viewport={'width':j.get('w',1280),'height':j.get('h',720)},has_touch=j.get('touch',False),device_scale_factor=j.get('dpr',1)); pg=await cx.new_page(); errs=[]
            pg.on('console',lambda m:errs.append(m.text) if m.type in('error','warning') else None); pg.on('pageerror',lambda e:errs.append('PAGE '+str(e)+' '+(e.stack or '')[:500]))
            await pg.goto(base+j['q'])
            try: await pg.wait_for_function(j.get('wait','window.__ok'),timeout=j.get('to',120)*1000)
            except Exception as e: print('NOT READY',errs[:6]); await cx.close(); continue
            for k,s in enumerate(j.get('do',[])):
                if isinstance(s,dict):
                    if 'shot' in s: await pg.screenshot(path=s['shot'],type='jpeg',quality=90,timeout=120000)
                    if 'key' in s: await pg.keyboard.press(s['key'])
                    if 'wait' in s: await pg.wait_for_timeout(s['wait'])
                    continue
                r=await pg.evaluate(s)
                if r is not None: print(json.dumps(r)[:1500])
            if j.get('out'): await pg.screenshot(path=j['out'],type='jpeg',quality=90,timeout=120000)
            seen=[]; [seen.append(e[:700]) for e in errs if e[:80] not in [x[:80] for x in seen]]; print(j['q'][:70],f'{time.time()-t:.1f}s','errors:' if seen else 'clean',seen[:5]); await cx.close()
        await b.close()
asyncio.run(main())
