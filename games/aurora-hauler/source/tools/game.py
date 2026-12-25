# plays with the robot in the headless browser and saves pictures: game.py out "query" t1,t2,.. [w h]
import sys
from playwright.sync_api import sync_playwright
out,q,ts=sys.argv[1:4]; w,h=(int(a) for a in sys.argv[4:6]) if len(sys.argv)>5 else (1280,720)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport=dict(width=w,height=h)); pg.on('console',lambda m:print('C',m.text[:900]) if m.type in('error','warning') and 'GPU stall' not in m.text else None); pg.on('pageerror',lambda e:print('E',str(e)[:900])); pg.goto('http://localhost:5199/game_test.html?'+q)
    pg.wait_for_function("document.title=='ok'",timeout=240000)
    for i,t in enumerate(ts.split(',')): print(pg.evaluate(f'go({t})')); pg.screenshot(path=f'{out}{i}.jpg',type='jpeg',quality=90)
    b.close()
