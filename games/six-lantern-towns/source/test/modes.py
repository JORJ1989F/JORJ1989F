# Plays the real page from Start to the credits with a robot, 3D drawing switched off for speed. Also saves and reloads once in each place.
import sys,time; sys.path.insert(0,'/home/claude/six/test'); from shot import serve; from playwright.sync_api import sync_playwright
serve('/home/claude/six',8126); skill=sys.argv[1]; diff=sys.argv[2]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':640,'height':360});errs=[];bad=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:700]));pg.on('console',lambda m:errs.append(m.text[:300]) if m.type=='error' else None);pg.on('request',lambda r:bad.append(r.url) if not r.url.startswith(('http://127.0.0.1','data:','blob:')) else None)
    pg.add_init_script("if(!localStorage.getItem('six:settings'))localStorage.setItem('six:settings',JSON.stringify({quality:'low',auto:false,subs:true}));")
    boot="""async([skill])=>{const {Bot}=await import('/test/bot.mjs');G.S.comp.render=()=>{};window.log=[];let bot=null,bs=null,seen={},n=0; const press=a=>{const q=[...document.querySelectorAll('#screen button:not(:disabled)')].find(b=>a.includes(b.dataset.go));if(q){log.push(G.screen+'>'+q.dataset.go);q.click();return 1;}};
     window.drv=()=>{const s=G.sim; if(G.screen==='title'){return press(['loadout'])} if(G.screen==='loadout'){G.slot.run=null;return press(['begin']);} if(!s)return; if(bs!==s){bs=s;bot=new Bot(s,skill);} if(G.screen==='pick')return press(['choose:0']);if(G.screen==='zone')return press(['nextzone']);if(G.screen==='over')return press(['relight']); if(!G.screen&&!G.paused)for(let k=0;k<8;k++)if(s.state!=='pick'){bot.step(1/120);} };}"""
    def go(): pg.goto('http://127.0.0.1:8126/web/index.html');pg.wait_for_function('window.G&&G.ready',timeout=120000)
    go(); pg.evaluate("([d,m])=>{G.slot.last.diff=d;G.slot.last.mode=m.split('+')[0];if(m.includes('2p'))G.slot.last.players=2}",[diff,sys.argv[3]]); 
    # speed the page clock up so a 14 minute run takes a few minutes
    pg.evaluate("()=>{const r=window.requestAnimationFrame;let t=performance.now();window.requestAnimationFrame=f=>setTimeout(()=>{t+=66;f(t);window.drv&&window.drv()},0)}"); pg.evaluate(boot,[skill])
    t0=time.time();lim=int(sys.argv[4]);last=None
    while time.time()-t0<lim:
        pg.wait_for_timeout(800);s=pg.evaluate("()=>({z:G.sim?.zone,l:G.sim?.loop,n:G.sim?.endlessN,st:G.sim?.state,sc:G.screen,score:G.sim?.score,t:G.sim?.time|0,c:G.sim?.stats.continues})")
        if s['sc']=='results':
            if '+loop' in sys.argv[3] and s['l'] is not None and s['l']<2: print('won',s);pg.evaluate("()=>{const q=[...document.querySelectorAll('#screen button')].find(b=>b.dataset.go==='loop');q.click()}");pg.wait_for_timeout(1500);continue
            break
    print(sys.argv[3],s,round(time.time()-t0));pg.evaluate("window.drv=null");print('scores',pg.evaluate("JSON.stringify(G.slot.scores)")[:300]);print('errors',errs[:5],'outside',bad)
