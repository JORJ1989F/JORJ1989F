# Proof run: the robot starts a new game in the real page, plays every checkpoint to the credits, saves and reloads on the way. No test shortcuts.
import sys,json,time
from playwright.sync_api import sync_playwright
url,mode,diff=sys.argv[1:4]; shots=len(sys.argv)>4; players=int(sys.argv[5]) if len(sys.argv)>5 else 1
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); cx=b.new_context(viewport=dict(width=960,height=540)); pg=cx.new_page(); pg.set_default_timeout(280000); err=[]; out=set(); base=url.split('?')[0].rsplit('/',1)[0]
    pg.on('console',lambda m:err.append(m.text[:300]) if m.type=='error' else None); pg.on('pageerror',lambda e:err.append(str(e)[:500])); pg.on('request',lambda r:out.add(r.url) if not r.url.startswith((base,'blob:','data:')) else None)
    pg.goto(url+'?robot=fast'); pg.wait_for_function("window.__ah&&__ah.mode=='menu'",timeout=240000)
    if mode!='haul': pg.evaluate("()=>{const s=__ah.slot;s.done=1;s.far=25;s.bosses=['gantry'];s.hauls=1}")
    pg.evaluate("([m,d,pl])=>{const a=__ah;a.set.speed=1;a.pick.mode=m;a.pick.diff=d;a.pick.seg=0;a.pick.players=pl;a.log=[];a.launch();window.run=async n=>{let k=0;for(let i=0;i<n;i++){a.step(1/30);const S=a.sim;if(a.demo&&a.log.length)break;if(!a.demo&&S.players.length>1&&S.state==='play'){}if(a.mode==='broke'){if(S.conts>0){a.act.cont.call(a);a.log.push('continue')}else{a.log.push('out');break}}if(a.mode==='results'){a.log.push('results');break}if(i%10==0||a.mode!=='play')await new Promise(r=>setTimeout(r,a.mode==='play'?0:4))}const S=a.sim;return {mode:a.mode,seg:S.seg,z:S.zone,t:S.time|0,score:S.score,lives:S.lives,deaths:S.deaths,lvl:S.level,best:S.best,log:a.log.slice(-3),mem:performance.memory?.usedJSHeapSize/1e6|0}}}",[mode,diff,players])
    last=-1; t0=time.time(); reloaded=0
    for k in range(400):
        r=pg.evaluate('run(450)'); 
        if shots and r['mode']=='play' and r['seg']!=last: pg.evaluate('__ah.view.draw()'); pg.screenshot(path=f"/tmp/pf_{r['seg']:02d}.jpg",type='jpeg',quality=80)
        if r['seg']!=last or k%20==0: print(round(time.time()-t0),r,flush=True); last=r['seg']
        if r['mode'] in('results','menu') or 'out' in r['log']: break
        if mode=='haul' and r['seg']==11 and not reloaded and r['mode']=='play':   # quit in the middle, open the game again, carry on
            reloaded=1; pg.reload(); pg.wait_for_function("window.__ah&&__ah.mode=='menu'",timeout=240000); print('reloaded, saved at',pg.evaluate("__ah.slot.run&&[__ah.slot.run.seg,__ah.slot.run.score,__ah.slot.run.lives]")); pg.evaluate("()=>{const a=__ah;a.log=[];a.act.go.call(a);window.run=async n=>{for(let i=0;i<n;i++){a.step(1/30);const S=a.sim;if(a.mode==='broke'){if(S.conts>0){a.act.cont.call(a);a.log.push('continue')}else{a.log.push('out');break}}if(a.mode==='results'){a.log.push('results');break}if(i%10==0||a.mode!=='play')await new Promise(r=>setTimeout(r,a.mode==='play'?0:4))}const S=a.sim;return {mode:a.mode,seg:S.seg,z:S.zone,t:S.time|0,score:S.score,lives:S.lives,deaths:S.deaths,lvl:S.level,best:S.best,log:a.log.slice(-3),mem:performance.memory?.usedJSHeapSize/1e6|0}}}")
    print('END',r); pg.screenshot(path='/tmp/pf_end.jpg',type='jpeg'); 
    if r['mode']=='results': pg.evaluate("()=>{const a=__ah;a.ui.act('done','',a.ui.foc)}"); pg.wait_for_timeout(300); print('after results:',pg.evaluate("[__ah.ui.name,Object.keys(__ah.slot.goals).length,__ah.slot.done,__ah.slot.mittens.length]")); pg.screenshot(path='/tmp/pf_cred.jpg',type='jpeg')
    print('errors',len(err),err[:5]); print('outside requests',list(out)[:5]); b.close()
