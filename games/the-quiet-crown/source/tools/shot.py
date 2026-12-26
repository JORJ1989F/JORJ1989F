import sys,base64; from playwright.sync_api import sync_playwright
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--mute-audio','--autoplay-policy=no-user-gesture-required']
def open_page(p,w=1600,h=900,touch=False,log=True):
    b=p.chromium.launch(args=ARGS); c=b.new_context(viewport={'width':w,'height':h},has_touch=touch); pg=c.new_page(); pg.set_default_timeout(400000)
    if log: pg.on('console',lambda m:(None if 'GL Driver' in m.text or 'vite' in m.text else print('LOG',m.text[:700],flush=True)))
    pg.on('pageerror',lambda e:print('ERR',str(e)[:900],flush=True)); return b,pg
def grab(pg,out,sel='canvas',q=.9):
    d=pg.evaluate(f"(window.QC&&QC.V.draw({{big:!!document.querySelector('#menu.on')}}),0)||document.querySelector('{sel}').toDataURL('image/jpeg',{q})"); open(out,'wb').write(base64.b64decode(d.split(',')[1]))
if __name__=='__main__':
    with sync_playwright() as p:
        b,pg=open_page(p,*(int(x) for x in sys.argv[3:5])); pg.goto(sys.argv[1]); pg.wait_for_function("document.title=='ready'"); grab(pg,sys.argv[2]); b.close()
