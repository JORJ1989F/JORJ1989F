# what each road costs to draw: worst of several spots
import sys,json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    mk=lambda:p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for r in sys.argv[1:]:
        b=mk();g=b.new_page(viewport={'width':320,'height':180});g.goto(f'http://localhost:5173/play.html?r={r}&f=100&n=5&fr=1&t=.1&c=1'+('' if len(r)<0 else ''));g.wait_for_function('window.ready',timeout=200000)
        o=g.evaluate('''()=>{const c=st.race.players[0],t=st.race.track;const I=R.gl.info;let w=[0,0,0],o=[];for(let k=0;k<12;k++){const i=(k+.5)/12*t.n|0;c.place(i,t.line.o[i],20);c.prog=i;st.cut=[1,1];st.draw(1/60);I.autoReset=false;I.reset();st.draw(1/60);const a=[I.render.calls,I.render.triangles/1e6];o.push(a.map(x=>+x.toFixed(2)).join('/'));if(a[1]>w[1])w=[a[0],a[1],i]}
         // what is heavy at the worst place
         const i=w[2];c.place(i,t.line.o[i],20);c.prog=i;st.cut=[1,1];st.draw(1/60);const m={};const old=R.gl.renderBufferDirect;R.gl.renderBufferDirect=function(cam,s,g,mat,ob,gr){const n=((g.index?g.index.count:g.attributes.position?g.attributes.position.count:0)/3)*(ob.isInstancedMesh?ob.count:1);const k=(cam.isOrthographicCamera?'moon ':ob.material===mat||!mat.isMeshDepthMaterial?'':'spot ')+(ob.name||(ob.material.userData&&ob.material.userData.u&&ob.material.userData.u.uC&&(ob.material.userData.u.uC.value.name||''))||(ob.material.map&&ob.material.map.name)||ob.material.type)+(ob.isInstancedMesh?' x'+(((g.index?g.index.count:g.attributes.position.count)/3)|0):'');const q=m[k]=m[k]||[0,0];q[0]++;q[1]+=n;return old.apply(this,arguments)};st.draw(1/60);R.gl.renderBufferDirect=old;
         return [o.join('  '),Object.entries(m).sort((a,b)=>b[1][1]-a[1][1]).slice(0,14).map(([k,v])=>k+':'+v[0]+'c '+(v[1]/1000|0)+'k').join(' | '),I.memory.geometries,I.memory.textures]}''');print(r,*o,sep='\n  ');b.close()
