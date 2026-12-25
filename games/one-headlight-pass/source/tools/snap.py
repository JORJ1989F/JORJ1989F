# many pictures from one browser: name=query ...
import sys,time
from playwright.sync_api import sync_playwright
w,h=int(sys.argv[1]),int(sys.argv[2])
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for a in sys.argv[3:]:
        name,q=a.split('=',1);pg=b.new_page(viewport={'width':w,'height':h});seen=set()
        def lg(m):
            t=m.text[:1500]
            if m.type in('error','warning') and 'ReadPixels' not in t and t not in seen: seen.add(t);print(name,'LOG',t)
        pg.on('console',lg);pg.on('pageerror',lambda e:print(name,'ERR',str(e)[:1200],(e.stack or '')[:600]))
        t0=time.time();pg.goto('http://localhost:5173/play.html?'+q)
        try: pg.wait_for_function("window.ready==1",timeout=170000)
        except Exception as e: print(name,'timeout')
        pg.screenshot(path='/tmp/s_'+name+'.png',timeout=120000);print(name,round(time.time()-t0,1),'s');pg.close()
    b.close()
