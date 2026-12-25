# opens a page in the headless browser and saves a picture
import sys,asyncio,time
from playwright.sync_api import sync_playwright
def run(url,out,w=1600,h=900,js=None,wait='ok',t=120000):
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport=dict(width=w,height=h)); pg.on('console',lambda m:print('C',m.text[:600]) if m.type in('error','warning') and 'GPU stall' not in m.text else None); pg.on('pageerror',lambda e:print('E',str(e)[:600])); pg.goto(url)
        pg.wait_for_function(f"document.title=='{wait}'",timeout=t); pg.screenshot(path=out,type='jpeg',quality=88); b.close()
if __name__=='__main__': run(*sys.argv[1:3])
