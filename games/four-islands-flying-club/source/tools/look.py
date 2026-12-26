import asyncio, sys, json
from playwright.async_api import async_playwright
# jobs: [{do:[js],out}] on one page; argv[2]=url path, argv[3]=WxH
async def main():
    jobs=json.loads(sys.argv[1]); url=sys.argv[2] if len(sys.argv)>2 else 'view.html'; w,h=map(int,(sys.argv[3] if len(sys.argv)>3 else '1280x720').split('x'))
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
        pg=await b.new_page(viewport={'width':w,'height':h}); pg.set_default_timeout(240000); errs=[]
        pg.on('console',lambda m:errs.append(m.text) if m.type in('error','warning') else None); pg.on('pageerror',lambda e:errs.append('PAGE '+str(e)+' '+(e.stack or '')[:700])); pg.on('requestfailed',lambda r:errs.append('FAIL '+r.url))
        await pg.goto('http://localhost:5199/'+url)
        try: await pg.wait_for_function('window.__ib',timeout=200000)
        except Exception as e: print('NO BOOT')
        else:
            for j in jobs:
                for s in j.get('do',[]):
                    try:
                        r=await pg.evaluate(s)
                        if r is not None: print(r)
                    except Exception as e: print('EV',str(e)[:900])
                if j.get('out'):
                    try: await pg.screenshot(path=j['out'],type='jpeg',quality=88,timeout=240000)
                    except Exception as e: print('SHOT',str(e)[:200])
        seen=[]
        for e in errs:
            if e[:80] not in [x[:80] for x in seen]: seen.append(e[:1500])
        print('errors:',*seen[:8],sep='\n'); await b.close()
asyncio.run(main())
