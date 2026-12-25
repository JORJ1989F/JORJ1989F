// Robots drive every road with every rival. Reports lap times, wall hits and anyone who gets stuck.
import {Race} from '../src/game/race.js';import {ROADS} from '../src/data/places.js';import {RIVALS} from '../src/data/cast.js';import fs from 'fs';
const R=JSON.parse(fs.readFileSync(new URL('../src/data/roads.json',import.meta.url)));const lvl=process.argv[2]||'normal';const only=process.argv[3];
for(const def of ROADS){if(only&&!only.split(',').includes(def.id))continue;const t0=Date.now();
  const r=new Race({def,road:R[def.id],mode:'cup',level:lvl,players:[],rivals:RIVALS,seed:3});const dt=1/120;let hits={},sat={};r.finished=false;let T=0;const st={};
  while(T<900&&!r.cars.every(c=>c.done)){r.step(dt);T+=dt;r.ev.length=0;for(const c of r.cars){for(const h of c.hits)if(h.f>2)hits[c.id+(h.kind==='wall'?'':':'+h.kind)]=(hits[c.id+(h.kind==='wall'?'':':'+h.kind)]||0)+1;c.hits.length=0}for(const d of r.drivers){(st[d.c.id]=st[d.c.id]||{})[d.state]=1}}
  console.log(def.id.padEnd(12),r.order.map(c=>c.id+' '+(c.done?c.done.toFixed(1):'DNF@'+(c.prog/r.track.n).toFixed(2))+(r.laps>1?'/'+(c.best||0).toFixed(1):'')+(c.falls?' R'+c.falls:'')).join('  '),'| hits',JSON.stringify(hits),((Date.now()-t0)/1000).toFixed(1)+'s');
}
