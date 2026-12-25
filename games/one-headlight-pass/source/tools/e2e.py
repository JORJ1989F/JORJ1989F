import sys,time,json
from playwright.sync_api import sync_playwright
W,H=960,540
def main(steps):
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']);pg=b.new_page(viewport={'width':W,'height':H});seen=set()
        def lg(m):
            t=m.text[:700]
            if m.type in('error','warning') and 'ReadPixels' not in t and t not in seen: seen.add(t);print('LOG',t)
        pg.on('console',lg);pg.on('pageerror',lambda e:print('ERR',str(e)[:900],(e.stack or '')[:700]));pg.on('requestfailed',lambda r:print('REQFAIL',r.url));pg.on('response',lambda r:print('HTTP',r.status,r.url) if r.status>=400 else None)
        pg.goto('http://localhost:5173/index.html');n=[0]
        def shot(name): pg.screenshot(path=f'/tmp/e_{name}.png',timeout=120000);n[0]+=1
        def key(k,w=.5): pg.keyboard.press(k);time.sleep(w)
        def st(s,t=120): pg.wait_for_function(s,timeout=t*1000)
        ev=pg.evaluate
        steps(pg,shot,key,st,ev);b.close()
def first(pg,shot,key,st,ev):
    ev("localStorage.clear()");st("window.app&&app.state==='title'");time.sleep(3);shot('title');ev("app.set.quality='low';app.apply()");key('Enter',2);st("app.sk");time.sleep(5);shot('scene1');key('Enter',4);shot('scene2');
    for i in range(12):
        if not ev("!!app.sk"):break
        key('Enter',.5)
    st("app.ui.id==='home'");time.sleep(4);shot('home');key('Enter',2);shot('cups');key('Enter',3);shot('grid');key('Enter',1);shot('load');st("app.state==='race'");time.sleep(6);shot('race0');pg.keyboard.down('w');time.sleep(10);shot('race1');pg.keyboard.up('w');key('Escape',2);shot('pause');print(ev("JSON.stringify([app.stage.race.time,app.stage.race.players[0].speed,app.r.avg,app.q])"))
def menus(pg,shot,key,st,ev):
    st("window.app&&app.state==='title'");ev("app.slot=1;app.d=SVf(app)") if 0 else None
    ev("""(async()=>{const m=await import('/src/core/save.js');app.slot=1;app.d=m.fresh();app.d.stamps=33;app.d.open=3;app.d.cars=['postling','thistle','drayman'];app.d.medal={millrace:3,market:2,bell:1};app.d.best={millrace:71.2};app.home()})()""");st("app.mode==='garage'");time.sleep(5)
    for f,n in(("app.garage()",'garage'),("app.picker('trial')",'picker'),("app.book()",'book'),("app.settings(()=>app.home(),'driving')",'set'),("app.settings(()=>app.home(),'controls')",'ctl'),("app.settings(()=>app.home(),'help')",'help'),("app.shiftIntro()",'shift'),("app.setup('trial',0)",'setup')): ev(f);time.sleep(2.5);shot(n)
def ending(pg,shot,key,st,ev):
    st("window.app&&app.state==='title'");ev("""(async()=>{const m=await import('/src/core/save.js');app.slot=1;app.d=m.fresh();app.d.open=5;app.d.seen.final=1;app.set.quality='medium';app.set.autoRes=0;app.apply();app.d.run={cup:4,round:2,pts:{},level:'normal',pos:[1,1]};app.d.cup=4;app.leaveTitle=()=>{};app.home()})()""");st("app.mode==='garage'");ev("app.grid(4)");time.sleep(3);shot('fgrid');ev("app.cupRace()");st("app.state==='race'",200)
    ev("(()=>{const R=app.stage.race,c=R.players[0];for(let i=0;i<500;i++)R.step(1/120);c.place(3300,0,18);c.prog=3300;R.time=250;app.stage.camMode[0]=0;app.stage.cut=[1,1]})()");time.sleep(9);shot('lane');ev("(()=>{const R=app.stage.race,c=R.players[0];c.place(3760,0,18);c.prog=3760;app.stage.camMode[0]=1;app.stage.cut=[1,1]})()");time.sleep(9);shot('lane2');ev("(()=>{const R=app.stage.race,c=R.players[0];c.place(R.track.n-14,0,12);c.prog=R.track.n-14;app.finT=.05})()")
    st("app.sk",200);time.sleep(9);shot('end1');key('Enter',7);shot('end2');key('Enter',1);key('Enter',7);shot('end3');key('Enter',1);key('Enter',1);key('Enter',8);shot('end4')
    for i in range(6):
        if ev("!!app.sk"):key('Enter',.6)
    st("app.ui.id==='award'",200);time.sleep(6);shot('award')
def split(pg,shot,key,st,ev):
    st("window.app&&app.state==='title'");ev("""(async()=>{const m=await import('/src/core/save.js');app.slot=1;app.d=m.fresh();app.d.open=5;app.set.quality='medium';app.set.autoRes=0;app.apply();app.home()})()""");st("app.mode==='garage'");time.sleep(5);shot('home2');ev("app.pk={mirror:0,rivals:3,level:'normal',car2:'thistle'};app.race({def:{...app.testRoad(3)},road:app.testRoad(3,1),mode:'split',level:'normal',rivals:['pim','dunya'],laps:2,car2:'thistle',seed:3})");st("app.state==='race'",200);ev("(()=>{const R=app.stage.race;for(let i=0;i<480;i++)R.step(1/120)})()");pg.keyboard.down('w');pg.keyboard.down('ArrowUp');time.sleep(14);shot('split');pg.keyboard.up('w');pg.keyboard.up('ArrowUp');ev("app.set.splitV=1;app.apply()");time.sleep(5);shot('split2')
def phone(pg,shot,key,st,ev):
    pg.set_viewport_size({'width':844,'height':390});st("window.app&&app.state==='title'");time.sleep(2);shot('p_title');ev("""(async()=>{const m=await import('/src/core/save.js');app.slot=1;app.d=m.fresh();app.d.open=5;app.set.quality='low';app.apply();app.inp.dv('touch');app.home()})()""");st("app.mode==='garage'");time.sleep(4);shot('p_home');ev("app.picker('quick')");time.sleep(2);shot('p_pick');ev("app.startCup(1)");time.sleep(2);shot('p_grid');ev("app.cupRace()");st("app.state==='race'",200);ev("(()=>{const R=app.stage.race;for(let i=0;i<900;i++)R.step(1/120)})()");time.sleep(6);ev("app.hud.radio('hedgehog','Mags Oriel','Three hairpins. Brake straight, then turn.',9000)");time.sleep(4);shot('p_race');pg.set_viewport_size({'width':390,'height':844});time.sleep(4);shot('p_port');ev("app.pause()");time.sleep(2);shot('p_pause')
if __name__=='__main__': main(globals()[sys.argv[1]])
