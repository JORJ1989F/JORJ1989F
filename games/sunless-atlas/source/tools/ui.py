# drives the real game in a browser: a list of steps from argv (JSON), one shot per "shot"
import sys,json,asyncio,time
from playwright.async_api import async_playwright
steps=json.loads(sys.argv[1]); W,H=[int(v) for v in (sys.argv[2] if len(sys.argv)>2 else '1280x720').split('x')]; touch=len(sys.argv)>3 and sys.argv[3]=='touch'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
        c=await b.new_context(viewport={'width':W,'height':H},has_touch=touch,is_mobile=touch); g=await c.new_page()
        g.on('console',lambda m: print('[%s] %s'%(m.type,m.text[:300])) if m.type in('error','warning') and 'GPU stall' not in m.text else None); g.on('pageerror',lambda e: print('PAGEERR',str(e)[:600]))
        g.on('requestfailed',lambda r: print('FAIL',r.url)); t=time.time()
        await g.goto('http://localhost:5199/'); await g.wait_for_function('window.ready',timeout=180000); print('ready %.1fs'%(time.time()-t))
        for s in steps:
            k,v=(s,None) if isinstance(s,str) else (s[0],s[1])
            if k=='wait': await asyncio.sleep(v)
            elif k=='key': await g.keyboard.press(v,delay=60); await asyncio.sleep(.25)
            elif k=='down': await g.keyboard.down(v)
            elif k=='up': await g.keyboard.up(v)
            elif k=='js': r=await g.evaluate(v); print('js',json.dumps(r)[:900]) if r is not None else None
            elif k=='tap': await g.touchscreen.tap(*v)
            elif k=='until': await g.wait_for_function(v,timeout=120000)
            elif k=='shot': await g.screenshot(path='/tmp/ui_%s.png'%v)
        await b.close()
asyncio.run(main())
