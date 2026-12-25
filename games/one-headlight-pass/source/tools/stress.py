# Tries to break it: mirrored roads, ghosts, night shift, random button mashing, driving backward, pause hammering, no brakes, repeated loading.
import sys,time
from playwright.sync_api import sync_playwright
JS="""async()=>{const log=[];const w=ms=>new Promise(r=>setTimeout(r,ms));const until=async(f,t=90000,n='')=>{const a=performance.now();while(!f()){if(performance.now()-a>t)throw new Error('stuck: '+n+' '+app.state+' '+app.ui.id);await w(30)}};const st=app.stage,D=app.testDriver;const draw=st.draw;let real=0;st.draw=function(...a){if(real)return draw.apply(this,a);for(const v of this.views)v.sync(v.c,0,.03);this.event(0,.033);this.lights(.033)};
 await until(()=>app.state==='title',90000,'title');const m=await import('/src/core/save.js');app.set.quality='low';app.apply();app.slot=2;app.d=m.fresh();app.d.open=5;app.home();await until(()=>app.mode==='garage');app.gar.draw=()=>{};
 const robot=(sk=1)=>{const R=st.race,me=R.players[0];const d=new D(me,{skill:sk,brake:.95,line:0,miss:0,agg:0,voice:3},{skill:1,foot:1},3);app.inp.read=(i,two,dt,sp,o)=>{d.step(dt,R.cars,R.obst.concat(R.traffic.map(l=>l.b)),R.time);return o}};
 const drive=async(max=20000)=>{let n=0;while(app.state==='race'&&n<max){app.updateRace(1/30);if(++n%500===0)await w(0)}return n};
 const go=async o=>{app.race(o);await until(()=>app.state==='race',90000,'race '+o.def.id)};
 // time trial, mirrored, twice, with a ghost
 for(const sk of[.8,1.05]){await go({def:app.testRoad(1),road:app.testRoad(1,1),mode:'trial',mirror:true,level:'normal',rivals:[],laps:3,seed:1});robot(sk);await drive();await until(()=>app.ui.id==='trial');log.push('trial mirrored best '+app.d.best['market~']+' medal '+app.d.medal['market~']+' ghost '+app.d.ghost['market~'].p.length/4+' beat '+!!app.d.book.ghost);app.ui.items[1].f();await until(()=>app.mode==='garage')}
 // open road trial
 await go({def:app.testRoad(14),road:app.testRoad(14,1),mode:'trial',level:'normal',rivals:[],laps:3,seed:1});robot(1);await drive();await until(()=>app.ui.id==='trial');log.push('open trial '+app.d.best.delivery+' medal '+app.d.medal.delivery);app.ui.items[1].f();await until(()=>app.mode==='garage');
 // night shift
 app.so={place:1};app.shiftGo();await until(()=>app.state==='race',90000,'shift');let legs=0;for(let k=0;k<6;k++){robot(1.05);const a=app.shift.leg;await drive();if(app.ui.id==='shiftend')break;await until(()=>app.state==='race'||app.ui.id==='shiftend',90000,'leg');legs++}
 log.push('night shift '+(app.d.stat.shift/1000).toFixed(2)+' km, legs '+legs+' ui '+app.ui.id+' stamps5 '+!!app.d.book.shift5);app.ui.items[1].f();await until(()=>app.mode==='garage');
 // chaos
 let seed=9;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 for(const[i,kind]of[[0,'mash'],[4,'backward'],[8,'nobrake'],[11,'wall'],[14,'mash']]){await go({def:app.testRoad(i),road:app.testRoad(i,1),mode:'quick',level:'brutal',rivals:i===14?[]:['pim','dunya','ilse','gorran'],laps:2,seed:5});const R=st.race,me=R.players[0];let t=0,hold={};let pauses=0,out=0,mx=0;app.inp.read=(_,two,dt,sp,o)=>{t-=dt;if(kind==='mash'){if(t<0){t=rnd()*.7;hold={steer:rnd()*2-1,thr:rnd()<.7?1:0,brk:rnd()<.25?1:0,hand:rnd()<.15?1:0}}}else if(kind==='backward')hold={steer:0,thr:0,brk:1,hand:0};else if(kind==='nobrake')hold={steer:Math.sin(R.time*.9)*.5,thr:1,brk:0,hand:0};else hold={steer:1,thr:1,brk:0,hand:0};Object.assign(o,hold);return o};
   let n=0;while(app.state==='race'&&n<9000){app.updateRace(1/30);n++;if(n%977===0){app.pause();app.ui.back();pauses++}if(n%2500===0)R.reset(me);const p=me.p;if(!(Number.isFinite(p.x)&&Number.isFinite(p.y)))throw new Error('bad position '+kind);const q=st.race.track.wall(p.x,p.z,me.hint,{});if(q.pen>1.2)out++;mx=Math.max(mx,me.speed);if(n%500===0)await w(0)}
   log.push(kind+' on '+R.def.id+': '+(n/30).toFixed(0)+'s, laps '+(me.prog/R.track.n).toFixed(2)+', outside walls '+out+' frames, top '+(mx*3.6).toFixed(0)+' km/h, rivals done '+R.cars.filter(c=>!c.player&&c.done).length+', pauses '+pauses);if(app.state==='race'){app.pause();app.leave()}app.home();await until(()=>app.mode==='garage')}
 // memory across loads
 real=1;const mem=[];for(let k=0;k<6;k++){const i=[0,7][k%2];await go({def:app.testRoad(i),road:app.testRoad(i,1),mode:'quick',level:'normal',rivals:['pim'],laps:1,seed:5});st.draw(.016);const q=app.r.gl.info.memory;mem.push(q.geometries+'/'+q.textures);app.pause();app.leave();app.home();await until(()=>app.mode==='garage')}log.push('geometries/textures over six loads: '+mem.join(' '));return log}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']);pg=b.new_page(viewport={'width':480,'height':270});seen=set()
    def lg(m):
        t=m.text[:600]
        if m.type=='error' and t not in seen: seen.add(t);print('LOG',t)
    pg.on('console',lg);pg.on('pageerror',lambda e:print('ERR',str(e)[:700],(e.stack or '')[:700]));pg.goto('http://localhost:5173/index.html');pg.set_default_timeout(1500000)
    try:
        for l in pg.evaluate(JS): print(l)
    except Exception as e: print('FAIL',str(e)[:900])
    b.close()
