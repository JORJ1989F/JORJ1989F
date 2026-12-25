import asyncio, sys, json
from playwright.async_api import async_playwright
# usage: shot.py out.jpg "query" WxH js_steps
async def main():
    jobs=json.loads(sys.argv[1])
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
        for j in jobs:
            pg=await b.new_page(viewport={'width':j.get('w',1280),'height':j.get('h',720)}); errs=[]
            pg.on('console',lambda m:errs.append(m.text) if m.type in('error','warning') else None); pg.on('pageerror',lambda e:errs.append('PAGE '+str(e)+' '+(e.stack or '')[:600]))
            await pg.goto('http://localhost:4173/'+j['q']); 
            try: await pg.wait_for_function('window.__ib',timeout=25000)
            except Exception as e: print('NO BOOT',errs[:6]); continue
            for s in j.get('do',[]):
                r=await pg.evaluate(s)
                if r is not None: print(j['q'],r)
            if j.get('out'): await pg.screenshot(path=j['out'],type='jpeg',quality=88)
            seen=[]; [seen.append(e[:900]) for e in errs if e[:80] not in [x[:80] for x in seen]]; print(j['q'],'errors:',seen[:5]); await pg.close()
        await b.close()
asyncio.run(main())
