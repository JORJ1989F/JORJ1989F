import * as THREE from 'three'; export {THREE};
const TL=new THREE.TextureLoader(), cache={};
export function tex(name,o={}){ const k=name+JSON.stringify(o); if(cache[k])return cache[k].t; let res; const p=new Promise(r=>res=r); const t=TL.load(new URL('../assets/'+name,import.meta.url).href,()=>res(),undefined,()=>{console.warn('missing',name);res();}); t.wrapS=t.wrapT=o.clamp?THREE.ClampToEdgeWrapping:THREE.RepeatWrapping; if(o.srgb)t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=o.aniso??8; if(o.repeat)t.repeat.set(...o.repeat); cache[k]={t,p}; return t; }
export const texturesReady=()=>Promise.all(Object.values(cache).map(c=>c.p));
// uniforms shared by every custom shader
export const U={ time:{value:0}, sunDir:{value:new THREE.Vector3(0,1,0)}, sunC:{value:new THREE.Vector3(1,1,1)}, amb:{value:new THREE.Vector3(.4,.5,.7)}, fogC:{value:new THREE.Vector3(.6,.7,.8)}, fogD:{value:.0003}, zen:{value:new THREE.Vector3()}, mid:{value:new THREE.Vector3()}, hor:{value:new THREE.Vector3()}, cloudT:{value:null}, cloud:{value:.5}, stars:{value:0}, aurora:{value:0}, storm:{value:0}, stormP:{value:new THREE.Vector3(0,.4,-1)}, bolt:{value:0},
  flashP:{value:Array.from({length:6},()=>new THREE.Vector4())}, flashC:{value:Array.from({length:6},()=>new THREE.Vector3())} };
export const GLSL=`
uniform float time,fogD,cloud,stars,aurora,storm,bolt; uniform vec3 sunDir,sunC,amb,fogC,zen,mid,hor,stormP; uniform sampler2D cloudT; uniform vec4 flashP[6]; uniform vec3 flashC[6];
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 skyBase(vec3 d){ float h=max(d.y,0.); vec3 c=mix(hor,mid,smoothstep(0.,.22,h)); c=mix(c,zen,smoothstep(.12,.75,h)); float s=max(dot(d,sunDir),0.); vec3 sn=sunC/max(max(sunC.r,sunC.g),sunC.b); float str=min(1.,length(sunC)*.4);
  c+=sn*str*(pow(s,6.)*.10+pow(s,32.)*.22+pow(s,240.)*.7)*(1.-.5*h); return c*.66*(1.-.45*storm)+vec3(.5,.6,.9)*bolt*(.25+h); }
vec3 fogIt(vec3 c,vec3 wp,vec3 cam){ vec3 v=wp-cam; float L=length(v); vec3 d=v/L; float hh=exp(-max(wp.y,0.)*.0022); float f=1.-exp(-L*fogD*(.55+.75*hh)); float s=max(dot(d,sunDir),0.); vec3 sn=sunC/max(max(sunC.r,sunC.g),sunC.b); vec3 fc=.70*mix(fogC,sn,pow(s,5.)*.34)*(1.-.4*storm)+vec3(.3,.4,.6)*bolt*.4; return mix(c,fc,clamp(f,0.,1.)); }
vec3 flashes(vec3 wp,vec3 n){ vec3 r=vec3(0.); for(int i=0;i<6;i++){ vec3 l=flashP[i].xyz-wp; float q=dot(l,l); r+=flashC[i]*(max(dot(n,normalize(l)),0.)*.8+.2)*flashP[i].w/(q+400.); } return r; }
`;
export const shader=o=>{ const m=new THREE.ShaderMaterial({...o,uniforms:{...U,...(o.uniforms||{})}}); return m; };
// object- or world-space triplanar PBR material built on the standard one, so it gets shadows and lights
export function triMat({map,nrm,scale=.1,color=0xffffff,metal=0,rough=1,rgh=false,world=true,snow=false,ember=null,strength=1,...rest}){
  const m=new THREE.MeshStandardMaterial({color,metalness:metal,roughness:rough,...rest}); m.userData.u={tM:{value:map},tN:{value:nrm},snowAmt:{value:0},heat:{value:1}};
  m.onBeforeCompile=s=>{ Object.assign(s.uniforms,m.userData.u); if(ember)s.uniforms.tE={value:ember};
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vTP,vTN;'+(ember?'attribute vec4 glow;varying vec4 vGlow;':'')).replace('#include <begin_vertex>',`#include <begin_vertex>
      ${world?`vec4 q_=vec4(position,1.);vec3 n_=normal;
      #ifdef USE_INSTANCING
      q_=instanceMatrix*q_;n_=mat3(instanceMatrix)*n_;
      #endif
      vTP=(modelMatrix*q_).xyz;vTN=normalize(mat3(modelMatrix)*n_);`:'vTP=position;vTN=normal;'}${ember?'vGlow=glow;':''}`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 vTP,vTN;uniform sampler2D tM,tN;uniform float snowAmt,heat;${ember?'uniform sampler2D tE;varying vec4 vGlow;':''} vec3 gTN; float gR;
      vec4 tri(sampler2D t,vec3 p,vec3 w){return texture2D(t,p.zy)*w.x+texture2D(t,p.xz)*w.y+texture2D(t,p.xy)*w.z;}`)
    .replace('#include <map_fragment>',`vec3 tw=pow(abs(normalize(vTN)),vec3(5.));tw/=tw.x+tw.y+tw.z;vec3 tp=vTP*${scale.toFixed(4)};
      vec3 al=tri(tM,tp,tw).rgb;al*=al;float mac=tri(tM,tp*.23,tw).g;al*=.55+mac*1.0;${ember?'al=vec3(al.r)*.42+.03;al*=vec3(.62,.52,.48);':''} diffuseColor.rgb*=al;
      vec3 nn=tri(tN,tp,tw).xyz*2.-1.;gR=nn.z*.5+.5;gTN=vec3(nn.xy,0.);
      #ifdef SNOWY
      float sn=smoothstep(.45,.75,normalize(vTN).y+nn.x*.2)*snowAmt;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.9,.96),sn);
      #endif`)
    .replace('#include <normal_fragment_maps>',`{vec3 t1=normalize(cross(normal,vec3(.3,1.,.2)));vec3 t2=cross(normal,t1);normal=normalize(normal+(t1*gTN.x+t2*gTN.y)*${(.9*strength).toFixed(2)});}`)
    .replace('#include <roughnessmap_fragment>',rgh?'float roughnessFactor=roughness*clamp(gR*1.1,.2,1.);':'float roughnessFactor=roughness;');
    if(ember) s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`float ck=tri(tE,tp*1.0,tw).g;float rim=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),2.4);totalEmissiveRadiance+=vGlow.rgb*(ck*ck*7.*vGlow.a+.10+rim*1.1)*heat;`);
    if(snow) s.fragmentShader='#define SNOWY\n'+s.fragmentShader; };
  m.customProgramCacheKey=()=>'tri'+scale+world+snow+!!ember+rgh+strength; return m; }
export const mulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
// smooth value noise used to shape rocks
const hs=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s);};
export function n3(x,y,z){const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z),f=t=>t*t*(3-2*t),u=f(x-xi),v=f(y-yi),w=f(z-zi),L=(a,b,t)=>a+(b-a)*t;return L(L(L(hs(xi,yi,zi),hs(xi+1,yi,zi),u),L(hs(xi,yi+1,zi),hs(xi+1,yi+1,zi),u),v),L(L(hs(xi,yi,zi+1),hs(xi+1,yi,zi+1),u),L(hs(xi,yi+1,zi+1),hs(xi+1,yi+1,zi+1),u),v),w)*2-1;}
export function rock(seed=1,detail=3,amp=.28,f=1.3,sq=[1,1,1]){ const g=new THREE.IcosahedronGeometry(1,detail*3),p=g.attributes.position,v=new THREE.Vector3(); const rnd=mulberry(seed*999),pl=Array.from({length:9},()=>new THREE.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).normalize().multiplyScalar(.78+rnd()*.2));
  for(let i=0;i<p.count;i++){ v.fromBufferAttribute(p,i).normalize(); let r=1+amp*(n3(v.x*f+seed*9,v.y*f,v.z*f)+.5*n3(v.x*f*2.3,v.y*f*2.3+seed*5,v.z*f*2.3)+.22*n3(v.x*f*5,v.y*f*5,v.z*f*5+seed)); for(const q of pl){const d=v.dot(q)/q.length(),L=q.length();if(d>0&&r*d>L)r=r*.25+L/d*.75;} v.multiplyScalar(r); p.setXYZ(i,v.x*sq[0],v.y*sq[1],v.z*sq[2]); }
  g.deleteAttribute('uv'); g.computeVertexNormals(); return smoothN(g); }
export function smoothN(g){ const p=g.attributes.position,n=g.attributes.normal,m=new Map(); for(let i=0;i<p.count;i++){const k=(p.getX(i)*500|0)+','+(p.getY(i)*500|0)+','+(p.getZ(i)*500|0);const a=m.get(k)||[0,0,0,[]];a[0]+=n.getX(i);a[1]+=n.getY(i);a[2]+=n.getZ(i);a[3].push(i);m.set(k,a);} for(const a of m.values()){const l=Math.hypot(a[0],a[1],a[2])||1;for(const i of a[3])n.setXYZ(i,a[0]/l,a[1]/l,a[2]/l);} return g; }
