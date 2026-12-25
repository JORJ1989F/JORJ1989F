import {PLACES,ROADS} from '../src/data/places.js';import {makeRoad,WHY,ROAD_STEP} from '../src/game/roadgen.js';import fs from 'fs';
const only=process.argv[2];const F='src/data/roads.json';const out=fs.existsSync(F)?JSON.parse(fs.readFileSync(F)):{};
const r2=a=>a.map(v=>Math.round(v*100)/100);
ROADS.forEach((r,i)=>{ if(only&&!only.split(',').includes(r.id))return;
  const p=PLACES[r.place];const spec={...p.style,...r,closed:!r.open,rough:3,roughAmp:.5};if(r.open){spec.w=[4.7,5.8];spec.r=[22,100];spec.maxGrade=.1;spec.start=140;spec.end=120}
  const t0=Date.now();const g=makeRoad(spec,(r.seed||i+3),r.open?6000:9000);if(!g){console.log(r.id,'FAILED',WHY);return}
  const t=g.t;let mr=1e9;for(const k of t.k)if(Math.abs(k)>1e-4)mr=Math.min(mr,ROAD_STEP/Math.abs(k));let gr=0;for(let j=1;j<t.n;j++)gr=Math.max(gr,Math.abs(g.y[j]-g.y[j-1])/ROAD_STEP);
  const marks=g.marks.map((m,i)=>[(r.sig[i]||{}).name,m]);
  out[r.id]={closed:!r.open,x:r2(t.x),y:r2(g.y),z:r2(t.z),w:r2(t.w),marks,cut:g.cut?{a:g.cut.a,b:g.cut.b,w:g.cut.W,save:Math.round(g.cut.save),pts:g.cut.pts.map(r2)}:null};
  console.log(r.id.padEnd(12),'try',g.q,'len',t.n*ROAD_STEP,'minR',mr.toFixed(0),'grade',(gr*100).toFixed(1)+'%','y',Math.min(...g.y).toFixed(0),Math.max(...g.y).toFixed(0),'cut',g.cut?g.cut.len.toFixed(0)+' saves '+g.cut.save.toFixed(0):'-',(Date.now()-t0)+'ms');
});
fs.writeFileSync(F,JSON.stringify(out));
// contact sheet
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="900" style="background:#1A1512">';let c=0;for(const r of ROADS){const o=out[r.id];if(!o)continue;const X0=Math.min(...o.x),X1=Math.max(...o.x),Z0=Math.min(...o.z),Z1=Math.max(...o.z),s=240/Math.max(X1-X0,Z1-Z0);const gx=(c%5)*300+30,gy=(c/5|0)*300+30;const P=(x,z)=>(gx+(X1-x)*s).toFixed(1)+','+(gy+(Z1-z)*s).toFixed(1);svg+=`<polyline fill="none" stroke="#FFF4DC" stroke-width="3" points="${o.x.map((x,i)=>P(x,o.z[i])).join(' ')}"/>`;if(o.cut)svg+=`<polyline fill="none" stroke="#F2A33A" stroke-width="2" points="${o.cut.pts.map(p=>P(p[0],p[1])).join(' ')}"/>`;const q=P(o.x[0],o.z[0]).split(',');svg+=`<circle cx="${q[0]}" cy="${q[1]}" r="6" fill="#F0643C"/><text x="${gx}" y="${gy-10}" fill="#fff" font-size="16">${r.name}</text>`;for(const m of o.marks){const i=m[1];const a=P(o.x[i],o.z[i]).split(',');svg+=`<text x="${a[0]}" y="${a[1]}" fill="#7fd" font-size="11">${m[0]}</text>`}c++}
fs.writeFileSync('/tmp/roads.svg',svg+'</svg>');
