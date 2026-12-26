import sys,base64,json; from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':1500,'height':620}); pg.set_default_timeout(280000); errs=[]
    pg.on('console',lambda m: errs.append(m.text[:900]) if m.type=='error' else None); pg.on('pageerror',lambda e: errs.append('PAGE '+str(e)[:600])); pg.add_init_script('window.HOLD=1'); pg.goto('http://localhost:4199/?q=low&toys')
    try:
        pg.wait_for_function("window.READY",timeout=120000)
        for i,row in enumerate(json.loads(sys.argv[2])):
            d=pg.evaluate("async(r)=>{await GN.view.lineup(r);GN.view.g.render(.01);return document.querySelector('#c').toDataURL('image/jpeg',.9)}",row); open(f'{sys.argv[1]}{i}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
    except Exception as e: print(str(e)[:400])
    print(errs[:5]); b.close()
