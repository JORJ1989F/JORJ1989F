import asyncio,sys,json,time
from playwright.async_api import async_playwright
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']
async def main(url,out,w,h,js):
    async with async_playwright() as p:
        b=await p.chromium.launch(args=ARGS); pg=await b.new_page(viewport=dict(width=int(w),height=int(h)))
        pg.on('console',lambda m:print('>',m.text[:500]) if m.type in('error','warning') and 'GPU stall' not in m.text and 'GL Driver' not in m.text else None); pg.on('pageerror',lambda e:print('ERR',str(e)[:900])); pg.on('requestfailed',lambda r:print('FAILED',r.url)); pg.on('response',lambda r:print(r.status,r.url) if r.status>=400 else None)
        await pg.goto(url); t=time.time(); await pg.wait_for_function('window.__mo&&__mo.ready',timeout=200000); print('ready in %.0fs'%(time.time()-t))
        for i,line in enumerate(json.loads(js)):
            print(line[:2],'%.0f'%(time.time()-t),flush=True)
            if line[0]=='shot': await pg.evaluate('__mo.freeze=true'); await asyncio.sleep(.5); await pg.screenshot(path=f'{out}{line[1]}.png',timeout=100000); await pg.evaluate('__mo.freeze=false')
            elif line[0]=='js': print(await pg.evaluate(line[1]))
            elif line[0]=='key': await pg.keyboard.press(line[1])
            elif line[0]=='wait': await pg.wait_for_function(line[1],timeout=200000)
            elif line[0]=='sleep': await asyncio.sleep(line[1])
        await b.close()
asyncio.run(main(*sys.argv[1:]))
