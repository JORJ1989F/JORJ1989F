# drives the real game page: play.py script.txt ; each line is js (run) or 'shot name'
import sys,json
from playwright.sync_api import sync_playwright
base=sys.argv[1]; w,h=int(sys.argv[2]),int(sys.argv[3]); steps=sys.argv[4:]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); cx=b.new_context(viewport=dict(width=w,height=h),has_touch=w<1000,is_mobile=w<1000); pg=cx.new_page(); bad=[]
    pg.on('console',lambda m:print('C',m.text[:900]) if m.type in('error','warning') and 'GPU stall' not in m.text and 'AudioContext' not in m.text else None); pg.on('pageerror',lambda e:print('E',str(e)[:900])); pg.on('request',lambda r:bad.append(r.url) if not r.url.startswith((base.split('?')[0].rsplit('/',1)[0],'blob:','data:')) else None); pg.goto(base); pg.wait_for_function("window.__ah&&__ah.mode=='menu'",timeout=240000); pg.wait_for_timeout(400)
    for s in steps:
        if s.startswith('shot '): pg.screenshot(path='/tmp/'+s[5:]+'.jpg',type='jpeg',quality=88)
        elif s.startswith('key '): pg.keyboard.press(s[4:]); pg.wait_for_timeout(250)
        elif s.startswith('wait '): pg.wait_for_timeout(int(s[5:]))
        else: print(s[:60],'=>',json.dumps(pg.evaluate(s))[:400])
    if bad: print('outside requests',bad[:5])
    b.close()
