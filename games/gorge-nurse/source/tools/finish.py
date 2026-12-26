# plays a whole level inside the real build with the robot's moves, then checks the result screen and the save
import json,sys,time; from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':480,'height':270}); pg.set_default_timeout(150000); errs=[]
    pg.on('pageerror',lambda e: errs.append(str(e)[:400])); pg.add_init_script('window.HOLD=1'); pg.goto('http://localhost:4199/?q=low&play='+sys.argv[1]); pg.wait_for_function("window.GN&&GN.state==='play'")
    mv=json.load(open(f'/tmp/runs/{sys.argv[1]}.json'))
    r=pg.evaluate("""(mv)=>{const W=GN.W;let vine=false,pj=0;for(const m of mv){if(m[2]&&!(pj&&!vine))W.h.pj=false;if(m[3])W.h.pk=false;vine=W.h.st==='vine';const was=vine;for(let i=0;i<m[4];i++)W.step({x:m[0],y:m[1],j:!!m[2],k:!!m[3]});pj=m[2]&&!was;}return [W.done,W.t,W.hits,W.score]}""",mv); print(sys.argv[1],'done,time,hits,score',r)
    pg.evaluate("window.HOLD=0"); pg.wait_for_selector('.stat',timeout=60000); print('result:',pg.inner_text('.scr')[:160].replace('\n',' | ')); print('saved:',pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('gorge-nurse.slot1')).levels)")); print('errors',errs); b.close()
