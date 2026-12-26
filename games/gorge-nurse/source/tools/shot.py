import sys,json,time; from playwright.sync_api import sync_playwright
# shot.py out_prefix id:x[:storm] ...
out=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':960,'height':540}); errs=[]
    pg.on('console',lambda m: errs.append(m.text[:400]) if m.type in('error',) else None); pg.on('pageerror',lambda e: errs.append('PAGE '+str(e)[:500]))
    pg.add_init_script('window.HOLD=1');
    pg.goto('http://localhost:4199/?q=low'); 
    try: pg.wait_for_function('window.READY',timeout=90000)
    except Exception as e: print('no ready',errs[:6]); pg.screenshot(path=out+'_fail.png'); sys.exit(1)
    for a in sys.argv[2:]:
        if a=='title': pg.wait_for_timeout(200); pg.screenshot(path=out+'_title.jpg',type='jpeg',quality=88); continue
        id,x,*r=a.split(':'); pg.evaluate("([i,s])=>GN.play(i,s)",[id,bool(r)]); pg.wait_for_function("GN.state==='play'",timeout=90000); 
        if float(x)>0: pg.evaluate("([x,y])=>{GN.tele(x,y)}",[float(x),float(r[1]) if len(r)>1 else None])
        pg.evaluate("()=>{const G=GN;G.step(50,{x:1,y:0,j:false,k:false});for(let i=0;i<4;i++)G.view.frame(G.W,i<3?.0:.03,3+i*.03);document.querySelectorAll('.fade').forEach(f=>f.remove())}"); d=pg.evaluate("()=>{const c=document.querySelector('#c');GN.view.frame(GN.W,.03,3.2);return c.toDataURL('image/jpeg',.88)}"); import base64; open(f'{out}_{id}.jpg','wb').write(base64.b64decode(d.split(',')[1])); print(id,time.strftime('%X'),flush=True)
    print('errors',len(errs)); [print(e) for e in errs[:8]]; b.close()
