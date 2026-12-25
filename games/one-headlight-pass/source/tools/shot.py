import sys,asyncio
from playwright.sync_api import sync_playwright
url,out,w,h=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4])
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':w,'height':h})
    pg.on('console',lambda m:print('LOG',m.text[:600]) if m.type in('error','warning') else None);pg.on('pageerror',lambda e:print('ERR',str(e)[:900]))
    pg.goto(url);pg.wait_for_function("document.title=='ready'",timeout=120000);pg.screenshot(path=out);b.close()
