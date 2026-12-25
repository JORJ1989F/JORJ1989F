# finds ground that comes up through a road
import sys
from playwright.sync_api import sync_playwright
rs=sys.argv[1:] or 'millrace market bell ladder kettle owlwood ledge bore slate cairn saddle observatory thaw sanatorium delivery'.split()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for r in rs:
        g=b.new_page(viewport={'width':160,'height':90});g.on('pageerror',lambda e:print('ERR',e));g.goto(f'http://localhost:5173/play.html?r={r}&n=0&fr=0&t=0&q=low');g.wait_for_function('window.ready',timeout=250000)
        print(r,g.evaluate('''()=>{const W=st.world,t=st.race.track,res=t.def.open?3:2.25,C=54;const M={};for(const m of W.fine.children){const p=m.geometry.attributes.position;const N=Math.round(Math.sqrt(p.count))-1;M[Math.round(p.getX(0)/C)+','+Math.round(p.getZ(0)/C)]=[p,N]}
          const[fx,fz,FS,FB]=W.farG,fp=W.farMesh.geometry.attributes.position;const HF=(x,z)=>{const u=(x-fx)/FS,v=(z-fz)/FS,a=u|0,b=v|0,fu=u-a,fv=v-b;const y=(i,j)=>fp.getY(i*(FB+1)+j);return fu+fv<1?y(a,b)+(y(a+1,b)-y(a,b))*fu+(y(a,b+1)-y(a,b))*fv:y(a+1,b+1)+(y(a,b+1)-y(a+1,b+1))*(1-fu)+(y(a+1,b)-y(a+1,b+1))*(1-fv)};const H=(x,z)=>{const cx=Math.floor(x/C),cz=Math.floor(z/C);const e=M[cx+','+cz];if(!e)return HF(x,z);const[p,N]=e,W1=N+1;const u=(x-cx*C)/res,v=(z-cz*C)/res;const a=Math.min(N-1,u|0),b=Math.min(N-1,v|0),fu=u-a,fv=v-b;const y=(i,j)=>p.getY(i*W1+j);return Math.max(HF(x,z),fu+fv<1?y(a,b)+(y(a+1,b)-y(a,b))*fu+(y(a,b+1)-y(a,b))*fv:y(a+1,b+1)+(y(a,b+1)-y(a+1,b+1))*(1-fu)+(y(a+1,b)-y(a+1,b+1))*(1-fv))};
          let bad=[],mx=0,n=0;const q=(P,w1,w2,i,lab)=>{let w=0;for(let e=-w1;e<=w2;e+=.5){const o=P.point?P.point(i,e,{}):{x:P.x[i]+P.rx[i]*e,z:P.z[i]+P.rz[i]*e,y:P.y[i]};const d=H(o.x,o.z)-o.y;if(d>w)w=d}if(w>.06){n++;mx=Math.max(mx,w);bad.push(lab+i+(t.tunnel[i]&&!lab?'T':'')+':'+w.toFixed(1))}};
          for(let i=0;i<t.n;i++)q(t,t.wl[i]-.1,t.wr[i]-.1,i,'');if(t.cut)for(let i=0;i<t.cut.n;i++)q(t.cut,t.cut.lim-.2,t.cut.lim-.2,i,'c');return [t.n,n,mx.toFixed(2),JSON.stringify(t.tunnels),bad.slice(0,30).join(' ')]}'''));g.close()
    b.close()
