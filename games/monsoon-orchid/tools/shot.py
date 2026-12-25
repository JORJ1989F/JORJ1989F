import asyncio,sys
from playwright.async_api import async_playwright
async def main(url,out,w=1600,h=900,wait='ready',to=180000):
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=await b.new_page(viewport=dict(width=int(w),height=int(h)))
        pg.on('console',lambda m:print('>',m.text[:600]) if m.type in('error','warning') and 'GPU stall' not in m.text else None); pg.on('pageerror',lambda e:print('ERR',str(e)[:600]))
        await pg.goto(url); await pg.wait_for_function(f"document.title=='{wait}'",timeout=float(to)); await pg.screenshot(path=out,timeout=120000); await b.close()
asyncio.run(main(*sys.argv[1:]))
