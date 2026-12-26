import sys,time,base64; from playwright.sync_api import sync_playwright
id,x,y,out,W,H=sys.argv[1],float(sys.argv[2]),sys.argv[3],sys.argv[4],int(sys.argv[5]),int(sys.argv[6])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':W,'height':H}); pg.set_default_timeout(150000); errs=[]
    pg.on('console',lambda m: errs.append(m.text[:300]) if m.type=='error' else None); pg.on('pageerror',lambda e: errs.append('PAGE '+str(e)[:400])); pg.add_init_script('window.HOLD=1'); pg.goto('http://localhost:4199/?q=low&play='+id); pg.wait_for_function("window.GN&&GN.state==='play'")
    d=pg.evaluate("([x,y])=>{const G=GN;if(x>0)G.tele(x,y);G.step(45,{x:1,y:0,j:false,k:false});G.view.frame(G.W,0,3);G.view.frame(G.W,.03,3.1);return document.querySelector('#c').toDataURL('image/jpeg',.88)}",[x,None if y=='-' else float(y)]); open(out,'wb').write(base64.b64decode(d.split(',')[1])); print(id,time.strftime('%X'),errs[:4]); b.close()
