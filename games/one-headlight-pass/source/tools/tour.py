# tour.py out road "jsExprReturning [i,o,h,yaw,pit,fov]" ... : several free camera views from one load
import sys,json
from playwright.sync_api import sync_playwright
out,road,*ex=sys.argv[1:]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':1600,'height':900})
    g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:print(m.type,m.text[:300]) if m.type in('error',) else None)
    g.goto(f'http://localhost:5173/play.html?{road}&fr=1&t=.1');g.wait_for_function('window.ready',timeout=200000)
    for k,e in enumerate(ex):
        r=g.evaluate('''e=>{const W=st.world,t=st.race.track,c=st.race.players[0];const v=new Function('W','t','st','return '+e)(W,t,st);if(!v)return 'none';if(v.length==6||v.length==5){const i=t.I(v[0]|0);c.place(i,t.line.o[i],0);c.prog=i;free(...v)}else{const q=st.cams[0];st.photo=1;const i=t.near?0:0;const pr=t.project(v[0],v[2],null,{});c.place(pr.i,t.line.o[pr.i],0);c.prog=pr.i;q.position.set(v[0],v[1],v[2]);q.up.set(0,1,0);q.lookAt(v[3],v[4],v[5]);q.fov=v[6]||60;q.near=.1}st.cut=[1,1];st.draw(1/60);st.draw(1/60);const n=R.gl.info.render;return [v.map(x=>+x.toFixed(1)),n.calls,n.triangles]}''',e);print(k,r)
        g.screenshot(path=f'/tmp/u_{k}.png')
    b.close()
import subprocess
n=len(ex);subprocess.run(['montage']+[f'/tmp/u_{k}.png' for k in range(n)]+['-resize','960x','-tile','2x','-geometry','+0+0',out])
