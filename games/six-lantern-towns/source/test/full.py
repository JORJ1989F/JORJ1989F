# Plays the real page from Start to the credits with a robot, 3D drawing switched off for speed. Also saves and reloads once in each place.
import sys,time; sys.path.insert(0,'/home/claude/six/test'); from shot import serve; from playwright.sync_api import sync_playwright
serve('/home/claude/six',8125); skill=sys.argv[1]; diff=sys.argv[2]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':640,'height':360});errs=[];bad=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:700]));pg.on('console',lambda m:errs.append(m.text[:300]) if m.type=='error' else None);pg.on('request',lambda r:bad.append(r.url) if not r.url.startswith(('http://127.0.0.1','data:','blob:')) else None)
    pg.add_init_script("if(!localStorage.getItem('six:settings'))localStorage.setItem('six:settings',JSON.stringify({quality:'low',auto:false,subs:true}));")
    boot="""async([skill])=>{const {Bot}=await import('/test/bot.mjs');G.S.comp.render=()=>{};window.log=[];let bot=null,bs=null,seen={},n=0; const press=a=>{const q=[...document.querySelectorAll('#screen button:not(:disabled)')].find(b=>a.includes(b.dataset.go));if(q){log.push(G.screen+'>'+q.dataset.go);q.click();return 1;}};
     window.drv=()=>{const s=G.sim; if(G.screen==='title'){return press(window.reloaded?['resume']:['quick'])} if(!s)return; if(bs!==s){bs=s;bot=new Bot(s,skill);} if(G.screen==='pick')return press(['choose:0']);if(G.screen==='zone')return press(['nextzone']);if(G.screen==='over')return press(['relight']); if(!G.screen&&!G.paused)for(let k=0;k<8;k++)if(s.state!=='pick'){bot.step(1/120);} };}"""
    def go(): pg.goto('http://127.0.0.1:8125/web/index.html');pg.wait_for_function('window.G&&G.ready',timeout=120000)
    go(); pg.evaluate("d=>{G.slot.last.diff=d}",diff); 
    # speed the page clock up so a 14 minute run takes a few minutes
    pg.evaluate("()=>{const r=window.requestAnimationFrame;let t=performance.now();window.requestAnimationFrame=f=>setTimeout(()=>{t+=66;f(t);window.drv&&window.drv()},0)}"); pg.evaluate(boot,[skill])
    zone=-1;t0=time.time();saves=0
    while time.time()-t0<560:
        pg.wait_for_timeout(700); s=pg.evaluate("()=>({z:G.sim?.zone,w:G.sim?.wave,st:G.sim?.state,sc:G.screen,lit:G.sim?.litCount,score:G.sim?.score,t:G.sim?.time|0,c:G.sim?.stats.continues,run:!!G.slot.run,rz:G.slot.run?.zone,rw:G.slot.run?.wave})")
        if s['sc']=='results': print('RESULTS',s,round(time.time()-t0)); break
        if s['z'] is not None and s['z']!=zone and (s['w'] or 0)>=1 and s['rz']==s['z']:
            zone=s['z']; before=(s['rz'],s['rw']); go(); pg.evaluate("()=>{window.reloaded=1;const r=window.requestAnimationFrame;let t=performance.now();window.requestAnimationFrame=f=>setTimeout(()=>{t+=66;f(t);window.drv&&window.drv()},0)}");pg.evaluate(boot,[skill]);pg.wait_for_function('G.sim',timeout=60000);a=pg.evaluate("()=>[G.sim.zone,G.sim.wave,G.sim.score,G.sim.litCount]");saves+=1;print('zone',zone+1,'saved',before,'reloaded',a,'lit',s['lit'],'t',s['t'])
    else: print('TIMEOUT',s)
    pg.wait_for_timeout(500);pg.evaluate("window.drv=null");print('badges',pg.evaluate("G.slot.badges"),'zones',pg.evaluate("G.slot.zones"),'wins',pg.evaluate("G.slot.stats.wins"),'one',pg.evaluate("G.slot.stats.oneCredit"),'secs',pg.evaluate("G.slot.stats.seconds|0")); pg.screenshot(path='/tmp/res.png',timeout=60000); print(pg.evaluate("log.slice(-14)")); print('saves',saves,'errors',errs[:6],'outside',bad)
