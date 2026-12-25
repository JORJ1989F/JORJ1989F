// What a car looks like: paint, glass, lamps, livery and the plush at the wheel.
// Produced by Jack Orville Rose Jr
import * as T from 'three';
import {CARS} from '../data/cars.js';import {loadGlb,Plush} from './plush.js';import {clamp,lerp} from '../core/util.js';
const NUM={postling:'1',thistle:'60',harrier:'27',drayman:'8',cygnet:'44',ibex:'13',nocturne:'9',nightmail:'0'};
const WORD={postling:'REKE POST',thistle:'SORREL',harrier:'VELL',drayman:'OKKER HAULAGE',cygnet:'MARROW',ibex:'TUFT',nocturne:'NOLL',nightmail:'NIGHT MAIL'};
function livery(id,spec,col2){const W=2048,H=1024,c=document.createElement('canvas');c.width=W;c.height=H*3;const x=c.getContext('2d');const px=W/(spec.len+.4),X=z=>W/2+z*px,Y=y=>H-20-y*px;const hw=spec.wb/2,fr=(spec.r+.055);
  for(const flip of[0,1]){x.save();x.translate(0,H*flip);const X=z=>W/2+(flip?-z:z)*px;x.textAlign='center';
  x.fillStyle=col2;x.globalAlpha=1;const s=x;const belt={postling:.62,thistle:.55,harrier:.40,drayman:.70,cygnet:.52,ibex:.74,nocturne:.46,nightmail:.50}[id];
  if(id==='postling'){x.beginPath();x.moveTo(X(-2.2),Y(.70));x.lineTo(X(.7),Y(.70));x.quadraticCurveTo(X(1.5),Y(.72),X(2.2),Y(.40));x.lineTo(X(2.2),Y(.0));x.lineTo(X(-2.2),Y(0));x.fill()}
  else if(id==='cygnet'){x.fillRect(0,Y(.42),W,px*.035)}
  else if(id==='nocturne'){x.globalAlpha=.85;x.fillRect(0,Y(.60),W,px*.022);x.fillRect(0,Y(.555),W,px*.010)}
  else if(id==='drayman'){x.fillRect(0,Y(.62),W,px*.09)}
  else if(id==='ibex'){x.fillRect(0,Y(.56),W,px*.5)}
  else if(id==='harrier'){x.beginPath();x.moveTo(X(-2.2),Y(.50));x.lineTo(X(2.2),Y(.66));x.lineTo(X(2.2),Y(.56));x.lineTo(X(-2.2),Y(.30));x.fill()}
  else if(id==='nightmail'){x.fillRect(0,Y(.40),W,px*.36)}else x.fillRect(0,Y(.50),W,px*.045);
  x.globalAlpha=1;
  // panel lines
  x.strokeStyle='rgba(8,6,5,.9)';x.lineWidth=5;x.lineJoin='round';const line=(...p)=>{x.beginPath();x.moveTo(X(p[0]),Y(p[1]));for(let i=2;i<p.length;i+=2)x.lineTo(X(p[i]),Y(p[i+1]));x.stroke()};
  line(hw+fr+.02,.52,hw+.05,.9);line(-hw-fr*.2,.95,-hw-fr*.2,1.5);line(-hw+fr,.25,hw-fr,.25);
  // number in a circle
  const rx=X(-.02),ry=Y(id==='drayman'?.64:id==='ibex'?.78:id==='cygnet'?.62:.52),r=px*.155;x.fillStyle='#FFF4DC';x.beginPath();x.arc(rx,ry,r,0,7);x.fill();x.lineWidth=5;x.strokeStyle='#1A1512';x.beginPath();x.arc(rx,ry,r*.9,0,7);x.stroke();x.fillStyle='#1A1512';x.font=`${r*1.25|0}px "Racing Sans One"`;x.textAlign='center';x.textBaseline='middle';
  const both=(t,X0,Y0)=>{x.fillText(t,X0,Y0)};both(NUM[id],rx,ry+r*.07);
  x.fillStyle=id==='postling'||id==='cygnet'?'#1A1512':'#FFF4DC';x.font=`${px*.085|0}px "Racing Sans One"`;
  if(id==='postling'){x.fillStyle='#FFF4DC';x.font=`${px*.12|0}px "Racing Sans One"`;x.fillText('REKE POST',X(-1.18),Y(1.15));x.font=`600 ${px*.055|0}px "Barlow Semi Condensed"`;x.fillText('LETTERS · PARCELS · MEDICINE',X(-1.18),Y(1.04))}else x.fillText(WORD[id],X(id==='drayman'?-1.5:-.72),Y(id==='drayman'?.80:id==='ibex'?.93:.70));
  x.restore()}
  // top view in the last third: x across, z along
  x.save();x.translate(0,H*2);const TX=v=>W/2+v*px,TY=v=>H/2+v*px;x.strokeStyle='rgba(8,6,5,.85)';x.lineWidth=5;
  if(id==='harrier'||id==='nightmail'){x.fillStyle=col2;x.fillRect(0,TY(-.13),W,px*.07);x.fillRect(0,TY(.06),W,px*.07)}if(id==='nocturne'){x.fillStyle=col2;x.fillRect(0,TY(-.02),W,px*.04)}
  x.strokeRect(TX(hw*.55),TY(-spec.wid*.36),px*(spec.len/2-hw*.55-.16),px*spec.wid*.72);
  if(id!=='drayman'&&id!=='ibex')x.strokeRect(TX(-spec.len/2+.12),TY(-spec.wid*.33),px*.5,px*spec.wid*.66);
  x.restore();
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.generateMipmaps=true;return{t,px:px/W,py:px/H}}
export function paintMaterial(id,spec,color,col2){const L=livery(id,spec,col2);const m=new T.MeshPhysicalMaterial({color,roughness:.42,metalness:.12,clearcoat:.85,clearcoatRoughness:.12,envMapIntensity:1.25});
  m.userData.u={uLiv:{value:L.t},uS:{value:new T.Vector2(L.px,L.py)},uDirt:{value:.35},uClip:{value:-99},uBelt:{value:9}};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,m.userData.u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vO;varying vec3 vON;').replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;vON=normal;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform sampler2D uLiv;uniform vec2 uS;uniform float uDirt,uClip,uBelt;varying vec3 vO;varying vec3 vON;float gDirt;
float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+1.),f.x),f.y);}`).replace('#include <color_fragment>',`
if(vO.z<uClip&&vO.y>uBelt)discard;
{vec3 n=normalize(vON);float sx=vO.x>0.?1.:-1.;float v=1.-clamp(20./1024.+vO.y*uS.y,0.,1.);vec2 a=vec2(.5-sx*vO.z*uS.x,1.-(v+(sx>0.?1.:0.))/3.);vec2 b=vec2(.5+vO.z*uS.x,1.-(2.+clamp(.5+vO.x*uS.y,0.,1.))/3.);
vec4 q=texture2D(uLiv,a),p=texture2D(uLiv,b);float side=smoothstep(.45,.6,abs(n.x));float up=smoothstep(.55,.7,n.y);
if(side>.0)diffuseColor.rgb=mix(diffuseColor.rgb,q.rgb,q.a*side);diffuseColor.rgb=mix(diffuseColor.rgb,p.rgb,p.a*up*(1.-side));
gDirt=uDirt*(smoothstep(.75,.18,vO.y+.18*vn(vO.zy*5.)-.1)*(.55+.6*vn(vO.zy*23.))+.25*vn(vO.xz*3.+vO.y));gDirt=clamp(gDirt,0.,.85);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.046,.036),gDirt);}`).replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(roughness,.95,gDirt);').replace('#include <clearcoat_normal_fragment_begin>','#include <clearcoat_normal_fragment_begin>').replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.clearcoat*=1.-gDirt;')};m.customProgramCacheKey=()=>'paint';return m}
const shared={};
function mats(){if(shared.glass)return shared;shared.glass=new T.MeshPhysicalMaterial({color:'#0a0f12',roughness:.06,metalness:0,transparent:true,opacity:.34,envMapIntensity:1.6,side:T.DoubleSide,depthWrite:false});
  shared.metal=new T.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:0,envMapIntensity:1.4});shared.metal.defines={USE_COLOR_ALPHA:''};shared.metal.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb*=vColor.rgb;').replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.92,.12,vColor.a);').replace('#include <metalnessmap_fragment>','float metalnessFactor=smoothstep(.8,.95,vColor.a);')};shared.metal.customProgramCacheKey=()=>'metal';
  shared.off=new T.MeshPhysicalMaterial({color:'#b9b4a6',roughness:.12,envMapIntensity:1.8,clearcoat:1});return shared}
const PLATE={postling:['NP 01',.58],thistle:['THI 7',.50],harrier:['HAR 27',.50],drayman:['DRAY 8',.52],cygnet:['CYG 1',.56],ibex:['IBEX 4',.66],nocturne:['NOC 13',.48],nightmail:['MAIL 1',.50]};const plates={};
// the number plate, lettered
function plate(id,parts){if(plates[id])return plates[id];const[t,y]=PLATE[id];const a=parts.dark.geo.attributes.position;let z=9;for(let i=0;i<a.count;i++)if(Math.abs(a.getX(i))<.2&&Math.abs(a.getY(i)-y)<.05&&a.getZ(i)<z)z=a.getZ(i);const c=document.createElement('canvas');c.width=512;c.height=116;const x=c.getContext('2d');x.fillStyle='#ece4cc';x.fillRect(0,0,512,116);x.strokeStyle='#1A1512';x.lineWidth=5;x.strokeRect(7,7,498,102);x.fillStyle='#1A1512';x.textAlign='center';x.textBaseline='middle';x.font='78px "Racing Sans One"';x.fillText(t,256,62);for(const q of[26,486]){x.beginPath();x.arc(q,58,7,0,7);x.fill()}const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;const g=new T.PlaneGeometry(.47,.104).rotateY(Math.PI).translate(0,y,z-.003);return plates[id]=[g,new T.MeshStandardMaterial({map:tx,roughness:.45,emissive:'#fff',emissiveMap:tx,emissiveIntensity:.05})]}
export class CarView{
  constructor(parts,id,o={}){this.id=id;const s=this.spec=CARS[id];const M=mats();const g=this.group=new T.Group();const b=this.body=new T.Group();g.add(b);this.parts=parts;
    const add=(n,m,sh=true)=>{if(!parts[n])return null;const e=new T.Mesh(parts[n].geo,m);e.castShadow=sh;e.receiveShadow=true;b.add(e);return e};
    this.paint=paintMaterial(id,s,o.color||s.col[0],s.col[1]);this.shell=add('paint',this.paint);this.glass=add('glass',M.glass,false);if(this.glass)this.glass.renderOrder=5;this.chrome=add('chrome',M.metal);this.dark=add('dark',M.metal);
    this.lampM=new T.MeshStandardMaterial({color:'#fff1cf',emissive:'#ffdfa0',emissiveIntensity:0,roughness:.2});this.lampL=add('lampL',this.lampM,false);add('lampR',M.off,false);add('tape',new T.MeshStandardMaterial({color:'#16130f',roughness:.8}),false);
    this.tailM=new T.MeshStandardMaterial({color:'#4a0705',emissive:'#ff2a12',emissiveIntensity:.8,roughness:.25});add('tail',this.tailM,false);{const a=parts.tail.geo.attributes.position;let x=0,y=0,z=0,n=0;for(let i=0;i<a.count;i++)if(a.getX(i)>0){x+=a.getX(i);y+=a.getY(i);z=Math.min(z,a.getZ(i));n++}this.tailPos=[x/n,y/n,z]}
    {const[pg,pm]=plate(id,parts);b.add(new T.Mesh(pg,pm))}const p=parts.eye.geo.attributes.position;this.eye=new T.Vector3().fromBufferAttribute(p,0);this.wheelPos=new T.Vector3().fromBufferAttribute(p,1);this.lampPos=new T.Vector3().fromBufferAttribute(p,2);
    this.wheels=[0,1,2,3].map(i=>{const h=new T.Group(),t=new T.Group();h.add(t);for(const n of['tyre','rim']){const e=new T.Mesh(parts[n].geo,M.metal);e.castShadow=n==='tyre';e.receiveShadow=true;t.add(e)}const sd=i%2===0?1:-1;if(sd<0)t.scale.x=-1;h.position.set(sd*s.tw/2,s.r,(i<2?1:-1)*s.wb/2);g.add(h);return{h,t}});
    this.h0=s.r+.297;this.dent=0}
  seat(plush){this.driver=plush;const s=this.spec;const roof={postling:1.44,thistle:1.35,harrier:1.21,drayman:1.57,cygnet:1.37,ibex:1.59,nocturne:1.16,nightmail:1.27}[this.id];const sy=.30+.17+.09;const k=Math.min(1.12,(roof-sy)/.735);plush.group.scale.setScalar(k);plush.group.position.set(this.eye.x,sy+.20*k,this.eye.z-.10);plush.pose('drive');this.body.add(plush.group)}
  // follow the physics
  sync(c,al=0,dt=.016){const s=this.spec,g=this.group;g.position.copy(c.p).addScaledVector(c.v,al);g.quaternion.copy(c.q);g.translateY(-this.h0);
    for(let i=0;i<4;i++){const W=c.wheels[i],v=this.wheels[i];const y=clamp((W.comp-.085),-.11,.13);v.h.position.y+=((s.r+y)-v.h.position.y)*.5;v.h.rotation.y=W.front?-c.steer:0;v.t.rotation.x=(i%2?1:1)*W.rot}
    const brk=c.bra>.05&&c.fwdSpeed>-.5;this.tailM.emissiveIntensity=(this.dim?.0:.9)+(brk?5.5:0);if(this.driver){this.driver.update(dt,-c.in.steer)}}
  lamp(v){this.lampM.emissiveIntensity=v}
  dispose(){this.paint.userData.u.uLiv.value.dispose();this.paint.dispose();this.lampM.dispose();this.tailM.dispose();if(this.driver)this.driver.dispose();if(this.cab)this.cab.traverse(e=>{if(e.isMesh){e.geometry.dispose();const m=e.material;for(const k of['map','emissiveMap'])if(m[k])m[k].dispose();m.dispose()}})}
}
export const getCar=async(id,o)=>new CarView(await loadGlb('./models/car_'+id+'.glb'),id,o);
export async function seatDriver(cv,kind,shells=8,shadow=false){const p=new Plush(await loadGlb('./models/'+kind+'.glb'),kind,{shells,pose:'drive',shadow});cv.seat(p);return p}
