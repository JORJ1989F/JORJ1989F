# Plays the whole story inside the real game: every menu, scene, race, cup and the ending, with a robot at the wheel.
import sys,time
from playwright.sync_api import sync_playwright
URL=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:5173/index.html';LV=sys.argv[2] if len(sys.argv)>2 else 'normal'
JS="""async(LV)=>{const log=[];const w=ms=>new Promise(r=>setTimeout(r,ms));const until=async(f,t=90000,n='')=>{const a=performance.now();while(!f()){if(performance.now()-a>t)throw new Error('stuck waiting: '+n+' state '+app.state+' ui '+app.ui.id);await w(40)}};
 const D=app.testDriver;app.set.quality='low';app.apply();const st=app.stage;const draw=st.draw;let realDraw=0;st.draw=function(...a){if(realDraw)return draw.apply(this,a);for(const v of this.views)v.sync(v.c,0,.03);this.event(0,.033);this.lights(.033)};
 const gd=()=>{if(app.gar)app.gar.draw=()=>{}};
 const talk=async()=>{let n=0;while(app.sk){app.sk.go&&app.sk.go();n++;await w(15);if(n>200)throw new Error('talk never ends')}return n};
 await until(()=>app.state==='title',90000,'title');app.leaveTitle();await until(()=>app.sk||app.ui.id==='home'||app.ui.id==='slots',60000,'intro');gd();if(app.ui.id==='slots')app.pick(1,null);await until(()=>app.sk||app.ui.id==='home',60000,'intro2');log.push('intro lines '+await talk());await until(()=>app.ui.id==='home',9000,'home');gd();app.d.level=LV;
 for(let c=0;c<5;c++){let tries=0;do{app.startCup(c);app.d.run.level=LV;await until(()=>app.ui.id==='grid',9000,'grid');for(let k=0;k<3;k++){gd();app.ui.items[0].f();await until(()=>app.state==='race'||app.sk,90000,'race');if(app.sk){log.push('final lines '+await talk());await until(()=>app.state==='race',90000,'race2')}
   const R=st.race,me=R.players[0];const who={skill:1.03,brake:1,line:0,miss:.02,agg:.4,voice:5+tries};const dr=new D(me,who,{skill:1,foot:1},7+tries);app.inp.read=(i,two,dt,sp,out)=>{dr.step(dt,R.cars,R.obst.concat(R.traffic.map(l=>l.b)),R.time);return out};const orig=app.loop;let n=0;const t0=performance.now();app.last=performance.now();
   // save, quit and reload once in each place
   if(k===1&&!tries){const a=JSON.stringify(app.d.run);app.keep();const m=await app.testSave();const b=JSON.stringify(m.run);if(a!==b)throw new Error('save differs');log.push('save ok in cup '+(c+1))}
   while(app.state==='race'&&n<30000){app.updateRace(1/30);if(++n%600===0)await w(0)}
   if(app.state==='race')throw new Error('race never ended '+R.def.id);
   const fin=R.def.event==='finale';log.push(R.def.id+' P'+me.pos+' '+(me.done||0).toFixed(1)+'s falls '+me.falls+' event '+(R.event?R.event.on:'-')+' care '+me.care.toFixed(2)+' said '+app.said.size);
   if(fin){if(app.ui.id==='late'){log.push('LATE');return log}await until(()=>app.sk||app.ui.id==='late',90000,'ending');gd();log.push('ending lines '+await talk());await until(()=>app.ui.id==='award',30000,'award');gd();log.push('award: cars '+app.d.cars.length+' stamps '+app.d.stamps+' book '+Object.keys(app.d.book).length);app.ui.items[0].f();await w(300);log.push('credits '+!!app.credEl);app.endCred();await until(()=>app.ui.id==='home',20000,'home end');break}
   await until(()=>app.ui.id==='results',20000,'results');app.ui.items[0].f();await until(()=>app.ui.id==='grid'||app.ui.id==='stand',20000,'next');gd()}
   if(app.ui.id==='home')break;const passed=app.ui.items[0].t!=='Try the cup again';log.push('  cup '+(c+1)+(passed?' passed':' MISSED'));if(passed){app.ui.items[0].f();await until(()=>app.sk||app.ui.id==='grid',20000,'scene or grid');const l=app.sk?await talk():0;if(l)log.push('  scene lines '+l);await until(()=>app.ui.id==='grid',20000,'after cup');
     const P=['engine','tyres','brakes','springs','lamp'];const u=app.d.up.postling=app.d.up.postling||{};const cost={engine:[4,8,14],tyres:[4,8,14],brakes:[3,6,10],springs:[3,6,10],lamp:[3,6,10]};for(const p of P){const l=u[p]||0;if(l<3&&app.d.stamps>=cost[p][l]){app.d.stamps-=cost[p][l];u[p]=l+1}}break}tries++}while(tries<4)}
 return log}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']);pg=b.new_page(viewport={'width':480,'height':270});seen=set();net=[]
    def lg(m):
        t=m.text[:700]
        if m.type=='error' and t not in seen: seen.add(t);print('LOG',t)
    pg.on('console',lg);pg.on('pageerror',lambda e:print('ERR',str(e)[:900],(e.stack or '')[:900]));pg.on('request',lambda r:net.append(r.url) if not r.url.startswith(('http://localhost','blob:','data:')) else None);pg.on('response',lambda r:print('HTTP',r.status,r.url) if r.status>=400 else None)
    pg.goto(URL);pg.set_default_timeout(1500000);t=time.time()
    try:
        for l in pg.evaluate(JS,LV): print(l)
    except Exception as e: print('FAIL',str(e)[:1200])
    print('outside requests:',len(net),net[:3],'| seconds',round(time.time()-t));b.close()
