# pictures of single screens for the read-me: pic.py out.jpg query [...]
import asyncio,sys,base64
from playwright.async_api import async_playwright
async def main(a):
    async with async_playwright() as p:
        for out,q in zip(a[::2],a[1::2]):
            b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=await b.new_page(viewport=dict(width=1600,height=900)); pg.set_default_timeout(400000); pg.on('console',lambda m:print('>',m.text[:300]) if 'Error' in m.text else None)
            await pg.goto('http://localhost:5173/dev/scene.html?'+q); await pg.wait_for_function("document.title==='ready'",timeout=400000); u=await pg.evaluate("()=>{__g.render(.016);return document.querySelector('canvas').toDataURL('image/jpeg',.9)}"); open(out,'wb').write(base64.b64decode(u.split(',')[1])); print(out,flush=True); await b.close()
asyncio.run(main(sys.argv[1:]))
