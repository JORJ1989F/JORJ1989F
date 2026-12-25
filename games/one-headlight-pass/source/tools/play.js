import {Renderer} from '../src/core/render.js';import {Stage} from '../src/game/stage.js';import {ROADS} from '../src/data/places.js';import {RIVALS,CAST} from '../src/data/cast.js';import roads from '../src/data/roads.json';
const q=new URLSearchParams(location.search);const cv=document.querySelector('canvas');const r=new Renderer(cv);r.gl.debug.checkShaderErrors=true;r.quality(q.get('q')||'high');r.auto=false;r.resize(innerWidth,innerHeight,1);
await Promise.all([document.fonts.load('20px "Racing Sans One"'),document.fonts.load('600 20px "Barlow Semi Condensed"')]);
const def=ROADS.find(x=>x.id===(q.get('r')||'millrace'));const st=window.st=new Stage(r);window.R=r;const n=+(q.get('n')??3);
await st.load({def,road:roads[def.id],mode:'cup',level:q.get('l')||'normal',noCount:1,rivals:RIVALS.slice(0,n),players:[{car:q.get('car')||'postling'}],autopilot:'dunya',seed:2,fastLoad:1});
st.camMode[0]=+(q.get('c')||0);
const race=st.race;const at=+(q.get('at')||0);const ff=(sec)=>{for(let i=0;i<sec*120;i++){race.step(1/120)}};
window.go=(sec,frames=2)=>{ff(sec);st.cut=[1,1];st.left=0;for(let i=0;i<3;i++)st.draw(.4);for(let i=0;i<frames;i++){for(let k=0;k<2;k++)race.step(1/120);st.draw(1/60)}};
const f=q.get('f');if(f){const c=race.players[0];const i=race.track.I(+f);race.cars.forEach((k,j)=>{if(k!==c){k.place(i+9+j*7,race.track.line.o[race.track.I(i+9+j*7)],16);k.prog=i+9+j*7}});c.place(i,race.track.line.o[i],20);c.prog=i;if(q.get('ev')){race.trigger();}}
window.free=(i,o,h,yaw,pit=0,fov=60)=>{const t=race.track;const e=t.point(t.I(i),o,{});const c=st.cams[0];st.photo=1;c.position.set(e.x,e.y+h,e.z);c.rotation.set(pit*Math.PI/180,Math.PI+e.h+yaw*Math.PI/180,0,'YXZ');c.fov=fov;c.near=.1;c.up.set(0,1,0)};
go(+(q.get('t')||1.2),+(q.get('fr')||2));if(q.get('cam')){free(...q.get('cam').split(',').map(Number));st.cut=[1,1];st.draw(1/60);st.draw(1/60)}document.title='ready';window.ready=1;
