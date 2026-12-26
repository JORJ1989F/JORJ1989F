# look.py out q WxH id:x[:y][:storm] ...   photographs the real build with its loop held
import sys,time,base64; from playwright.sync_api import sync_playwright
out,q,size=sys.argv[1:4]; W,H=map(int,size.split('x'))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':W,'height':H}); pg.set_default_timeout(280000); errs=[]
    pg.on('console',lambda m: errs.append(m.text[:600]) if m.type in('error','warning') and 'GPU stall' not in m.text else None); pg.on('pageerror',lambda e: errs.append('PAGE '+str(e)[:600])); pg.add_init_script('window.HOLD=1'); pg.goto('http://localhost:4199/?q='+q); pg.wait_for_function("window.READY")
    for a in [q for q in sys.argv[4:] if q!='--info']:
        r=a.split(':'); id,x=r[0],float(r[1]); y=float(r[2]) if len(r)>2 and r[2] else None; st=len(r)>3 and r[3]=='s'; n=int(r[4]) if len(r)>4 else 0; t=time.time()
        pg.evaluate("([i,s])=>{GN.play(i,s)}",[id,st]); pg.wait_for_function("GN.state==='play'")
        d=pg.evaluate("([x,y,n])=>{const G=GN;if(x>0)G.tele(x,y);if(n){G.W.A.tough=true;G.step(n);G.W.h.inv=0;if(G.W.L.chase){const h=G.W.h,u=G.W.L.chase.dir==='up';G.W.ch.on=true;G.W.ch.p=u?h.y-2.5:h.x-3.6;G.W.step=()=>{};}}else G.W.h.inv=0;G.step(30,{x:1,y:0,j:false,k:false});G.W.h.inv=0;G.view.g.scale=1;for(let i=0;i<14;i++)G.view.sim?.(G.W,.05,3+i*.05);G.view.frame(G.W,0,3);G.view.frame(G.W,.03,3.13);return document.querySelector('#c').toDataURL('image/jpeg',.9)}",[x,y,n]); fn=f'{out}_{id}_{int(x)}{("s" if st else "")+(r[4] if n else "")}.jpg'; open(fn,'wb').write(base64.b64decode(d.split(',')[1])); print(fn,round(time.time()-t,1),'s',pg.evaluate('GN.info()') if '--info' in sys.argv else '',flush=True)
    print('errors',len(errs)); [print(e) for e in dict.fromkeys(errs[:6])]; b.close()
