import asyncio,sys,time
from playwright.async_api import async_playwright
# shot.py w h timeout url out [url out ...]
async def main(w,h,to,*pairs):
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for url,out in zip(pairs[::2],pairs[1::2]):
            pg=await b.new_page(viewport=dict(width=int(w),height=int(h))); bad=[]
            pg.on('console',lambda m:(print('>',m.text[:700]),bad.append(1) if 'Shader Error' in m.text else 0) if m.type in('error','warning') and 'GPU stall' not in m.text and 'GL Driver' not in m.text else None); pg.on('pageerror',lambda e:(print('ERR',str(e)[:700]),bad.append(1)))
            t=time.time(); await pg.goto('http://localhost:5173'+url)
            while time.time()-t<float(to):
                if await pg.title()=='ready' or bad: break
                await asyncio.sleep(1)
            if not bad: await pg.screenshot(path=out,timeout=120000)
            print(out,'ok' if not bad else 'BAD','%.0fs'%(time.time()-t)); await pg.close()
        await b.close()
asyncio.run(main(*sys.argv[1:]))
