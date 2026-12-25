// Plush animals: loads the sewn parts, grows real fur strands on them, and moves them.
// Produced by Jack Orville Rose Jr
import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {lerp,clamp} from '../core/util.js';
const loader=new GLTFLoader(),cache=new Map();
export const loadGlb=url=>{if(!cache.has(url))cache.set(url,loader.loadAsync(url).then(g=>{const o={};g.scene.updateMatrixWorld(true);g.scene.traverse(m=>{if(m.isMesh){const q=m.geometry.clone();o[m.name]={geo:bake(q,m.matrixWorld)}}});return o}));return cache.get(url)};
function bake(g,m){ // float positions, compact the rest
  const p=g.attributes.position,a=new Float32Array(p.count*3),v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);a[i*3]=v.x;a[i*3+1]=v.y;a[i*3+2]=v.z}g.setAttribute('position',new T.BufferAttribute(a,3));g.computeBoundingSphere();g.computeBoundingBox();return g}
export function furMaterial(shells,len=.016,density=230){
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.95,metalness:0});m.defines={USE_COLOR_ALPHA:''};
  m.userData.u={uLen:{value:len},uDen:{value:density},uWind:{value:new T.Vector3()}};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,m.userData.u);
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
attribute float shell;uniform float uLen;uniform vec3 uWind;varying float vSh;varying vec3 vBase;varying float vFur;`).replace('#include <begin_vertex>',`vec3 transformed=position;vSh=shell;vBase=position;vFur=color.a;
{vec3 bend=vec3(0.,-.55,0.)+uWind;float q=uLen*max(.08,color.a);vec3 dir=normalize(normal+bend*shell*shell*.75+.22*shell*vec3(sin(position.y*61.+position.z*23.),sin(position.z*57.),sin(position.x*53.+position.y*31.)));transformed+=dir*shell*q;}`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform float uDen;varying float vSh;varying vec3 vBase;varying float vFur;
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec3 h33(vec3 p){return vec3(h31(p),h31(p+17.3),h31(p+41.7));}`).replace('#include <color_fragment>',`
vec3 q=vBase*uDen;vec3 c=floor(q);float best=1.;float tip=0.;
vec3 f=q-c;vec3 r=h33(c);float d=length((f-.5-(r-.5)*.45));tip=.35+.65*h31(c+3.1);
if(vSh>.001){float rad=.56*(1.-vSh/tip*.78);if(d>rad||vSh>tip)discard;}
float clump=.86+.28*h31(floor(vBase*uDen*.23));
diffuseColor.rgb*=vColor.rgb*mix(.42,1.12,mix(1.,vSh,step(.15,vFur)*.9))*clump*(.9+.2*r.x);`).replace('#include <opaque_fragment>',`
{float rim=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.5);outgoingLight+=outgoingLight*rim*.9;}
#include <opaque_fragment>`)};
  m.customProgramCacheKey=()=>'fur';return m}
export function shells(geo,n){const g=new T.InstancedBufferGeometry();g.index=geo.index;for(const k in geo.attributes)g.setAttribute(k,geo.attributes[k]);const a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=n>1?i/(n-1):0;g.setAttribute('shell',new T.InstancedBufferAttribute(a,1));g.instanceCount=n;g.boundingSphere=geo.boundingSphere;return g}
let hardM;export function hardMaterial(){if(hardM)return hardM;hardM=new T.MeshStandardMaterial({vertexColors:true,roughness:.6,envMapIntensity:1.6});hardM.defines={USE_COLOR_ALPHA:''};hardM.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb*=vColor.rgb;').replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.85,.16,vColor.a);')};hardM.customProgramCacheKey=()=>'hard';return hardM}
export class Plush{
  constructor(parts,kind,o={}){this.kind=kind;const n=o.shells??12;const g=this.group=new T.Group();const mat=furMaterial(n,kind==='tortoise'?.006:o.len??.0165,o.den??250);this.mat=mat;
    const mk=(p,m)=>{const e=new T.Mesh(m||shells(parts[p].geo,p==='cloth'?Math.min(n,6):n),mat);e.castShadow=!!o.shadow;e.receiveShadow=true;e.frustumCulled=false;return e};
    this.body=new T.Group();g.add(this.body);this.body.add(mk('body'));if(parts.cloth){const c=mk('cloth');this.body.add(c)}
    this.head=new T.Group();this.head.position.set(0,.33,.01);this.body.add(this.head);this.head.add(mk('head'));const f=new T.Mesh(parts.face.geo,hardMaterial());f.frustumCulled=false;f.castShadow=!!o.shadow;this.head.add(f);
    this.arms=[1,-1].map(s=>{const a=new T.Group();a.position.set(s*.155,.115,.0);a.scale.x=1;const e=mk('arm');a.add(e);this.body.add(a);return a});
    this.legs=[1,-1].map(s=>{const a=new T.Group();a.position.set(s*.092,-.19,.03);const e=mk('leg');a.add(e);this.body.add(a);return a});
    this.t=Math.random()*9;this.talk=0;this.mood='calm';this.look=new T.Vector2();this.pose(o.pose||'stand')}
  pose(p){this.p=p;const[a,b]=this.arms,[l,r]=this.legs;
    if(p==='sit'){l.rotation.set(-1.35,.18,0);r.rotation.set(-1.35,-.18,0);a.rotation.set(-.35,0,.28);b.rotation.set(-.35,0,-.28)}
    if(p==='drive'){l.rotation.set(-1.3,.12,0);r.rotation.set(-1.3,-.12,0);a.rotation.set(-1.25,0,-.12);b.rotation.set(-1.25,0,.12)}
    if(p==='stand'){l.rotation.set(0,.12,.04);r.rotation.set(0,-.12,-.04);a.rotation.set(-.1,0,.22);b.rotation.set(-.1,0,-.22)}}
  update(dt,steer=0){this.t+=dt;const t=this.t,b=Math.sin(t*1.7);this.body.scale.set(1-.004*b,1+.009*b,1-.004*b);
    this.talk=Math.max(0,this.talk-dt);const k=this.talk>0?1:0;const mood=this.mood;
    const nod=k*Math.sin(t*13)*.055,tilt=mood==='sad'?.22:mood==='proud'?-.14:mood==='worried'?.10:0;
    this.head.rotation.x+=((tilt+nod+this.look.y)-this.head.rotation.x)*Math.min(1,dt*9);this.head.rotation.y+=((this.look.x+Math.sin(t*.6)*.07)-this.head.rotation.y)*Math.min(1,dt*7);this.head.rotation.z+=((k*Math.sin(t*6.1)*.05+(mood==='worried'?.09:0)+steer*.18)-this.head.rotation.z)*Math.min(1,dt*7);
    const[a,c]=this.arms;
    if(this.p==='drive'){a.rotation.x=-1.25+steer*.25;c.rotation.x=-1.25-steer*.25}
    else if(this.p==='stand'||this.p==='sit'){const up=mood==='happy'?-2.4:mood==='angry'?-.7:-.1-(this.p==='sit'?.3:0);const s=mood==='happy'?.35*Math.sin(t*9):k*.22*Math.sin(t*5);a.rotation.x+=((up+s)-a.rotation.x)*Math.min(1,dt*6);c.rotation.x+=((up*(mood==='happy'?1:.6)-s)-c.rotation.x)*Math.min(1,dt*6)}
    this.mat.userData.u.uWind.value.set(Math.sin(t*2.1)*.12,0,this.wind||0)}
  lod(n){if(this.ln===n)return;this.ln=n;const max=this.max||(this.max=this.group.children[0]&&0||12);this.group.traverse(e=>{if(e.isMesh&&e.geometry.isInstancedBufferGeometry){const f=e.geometry.userData.full||(e.geometry.userData.full=e.geometry.instanceCount);e.geometry.instanceCount=Math.min(f,n)}})}
  dispose(){this.mat.dispose();this.group.traverse(e=>{if(e.isMesh&&e.geometry.isInstancedBufferGeometry)e.geometry.dispose()})}
}
export const getPlush=async(kind,o)=>new Plush(await loadGlb('./models/'+kind+'.glb'),kind,o);
