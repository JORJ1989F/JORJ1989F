# Sunless Atlas. Produced by Jack Orville Rose Jr. Takes a picture of any page address: shot.py out.png "query" [w h]
import sys, asyncio
from playwright.async_api import async_playwright
async def main():
    out,url=sys.argv[1],sys.argv[2]; w=int(sys.argv[3]) if len(sys.argv)>3 else 1280; h=int(sys.argv[4]) if len(sys.argv)>4 else 720
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox'])
        pg=await b.new_page(viewport={'width':w,'height':h}); pg.on('console',lambda m: print('LOG',m.text[:1500]) if m.type in('error','warning','log') else None); pg.on('pageerror',lambda e: print('ERR',e))
        await pg.goto('http://localhost:5199/'+url); await pg.wait_for_function('window.done',timeout=180000); await pg.screenshot(path=out); await b.close()
asyncio.run(main())
