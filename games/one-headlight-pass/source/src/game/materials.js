// Ground, road and wall surfaces. Textures come from tools/build_textures.py.
// Produced by Jack Orville Rose Jr
import * as T from 'three';
const L=new T.TextureLoader(),C={};let aniso=8;export const setAniso=a=>aniso=a;
export const pending=[];let tier=1;export const setTier=k=>{tier=k};
export function tex(n,srgb){const k=n+(srgb?1:0)+tier;if(C[k])return C[k];let ok;pending.push(new Promise(r=>ok=r));const t=C[k]=L.load((tier>1&&!/beam|noise/.test(n)?'./tex2k/':'./tex/')+n,()=>ok(),undefined,()=>ok());t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=aniso;if(srgb)t.colorSpace=T.SRGBColorSpace;return t}
const NOISE=`float hn(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hn(i),hn(i+vec2(1,0)),f.x),mix(hn(i+vec2(0,1)),hn(i+1.),f.x),f.y);}
vec3 upk(vec4 t,float k){vec2 n=(t.xy*2.-1.)*k;return vec3(n,sqrt(max(.05,1.-dot(n,n))));}`;
const wv=(s,extra='',pos='')=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying vec3 vWN;'+extra).replace('#include <fog_vertex>',`#include <fog_vertex>
{vec4 wp=vec4(transformed,1.);vec3 wn=objectNormal;
#ifdef USE_INSTANCING
wp=instanceMatrix*wp;wn=mat3(instanceMatrix)*wn;
#endif
vW=(modelMatrix*wp).xyz;vWN=normalize(mat3(modelMatrix)*wn);${pos}}`)};
// one flat-mapped or triplanar surface with packed normal+roughness
export function surface(name,scale,o={}){const m=new T.MeshStandardMaterial({color:o.color||'#fff',roughness:1,metalness:0,side:o.side||T.FrontSide,envMapIntensity:o.env??.7});if(o.lift)m.color.multiplyScalar(o.lift);const u={uC:{value:tex(name+'_c.webp',1)},uN:{value:tex(name+'_n.webp')},uK:{value:1/scale},uWet:{value:o.wet||0},uSnow:{value:o.snow||0}};m.userData.u=u;
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);wv(s);s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform sampler2D uC,uN;uniform float uK,uWet,uSnow;varying vec3 vW;varying vec3 vWN;float gR;vec3 gN;${NOISE}`).replace('#include <color_fragment>',`#include <color_fragment>
{vec3 n=normalize(vWN);vec3 a=pow(abs(n),vec3(6.));a/=a.x+a.y+a.z;vec2 ux=vec2(vW.z,vW.y)*uK,uz=vec2(vW.x,vW.y)*uK,uy=vW.xz*uK;
vec4 cx=texture2D(uC,ux),cz=texture2D(uC,uz),cy=texture2D(uC,uy);vec4 nx=texture2D(uN,ux),nz=texture2D(uN,uz),ny=texture2D(uN,uy);
vec3 c=cx.rgb*a.x+cz.rgb*a.z+cy.rgb*a.y;gR=nx.b*a.x+nz.b*a.z+ny.b*a.y;vec3 tx=upk(nx,1.),tz=upk(nz,1.),ty=upk(ny,1.);
gN=normalize(vec3(tx.xy+n.zy,abs(tx.z)*n.x).zyx*a.x+vec3(tz.xy+n.xy,abs(tz.z)*n.z)*a.z+vec3(ty.xy+n.xz,abs(ty.z)*n.y).xzy*a.y);
c*=.78+.44*vn(vW.xz*.23+vW.y*.31);float sn=uSnow*smoothstep(.45,.75,gN.y+.18*vn(vW.xz*1.3)-.1);c=mix(c,vec3(.72,.77,.84),sn);gR=mix(gR,.7,sn);float w=uWet*(1.-sn)*(.6+.4*vn(vW.xz*.7));c*=1.-.38*w;gR=mix(gR,.22,w*.75);diffuseColor.rgb*=c;}`).replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;').replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(gN,0.)).xyz)*(gl_FrontFacing?1.:1.);')};m.customProgramCacheKey=()=>'surf';return m}
// ground: grass, needles, gravel/rock and snow, blended by weights
export function ground(wet){const m=new T.MeshStandardMaterial({roughness:1,envMapIntensity:.6});const u={g0:{value:tex('grass_c.webp',1)},g1:{value:tex('needles_c.webp',1)},g2:{value:tex('rock_c.webp',1)},g3:{value:tex('snow_c.webp',1)},n0:{value:tex('grass_n.webp')},n2:{value:tex('rock_n.webp')},n3:{value:tex('snow_n.webp')},uWet:{value:wet}};m.userData.u=u;
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);wv(s,'attribute vec4 wt;varying vec4 vT;','vT=wt;');s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform sampler2D g0,g1,g2,g3,n0,n2,n3;uniform float uWet;varying vec3 vW;varying vec3 vWN;varying vec4 vT;float gR;vec3 gN;${NOISE}`).replace('#include <color_fragment>',`
{vec3 n=normalize(vWN);vec4 w=clamp(vT,0.,2.);float br=vn(vW.xz*.45)*.5+vn(vW.xz*1.7)*.5;float steep=smoothstep(.80,.62,n.y+(br-.5)*.16);w.z=max(w.z*smoothstep(.35,.65,br+w.z*.5-.2),steep);w.xyw*=1.-w.z;w/=max(.001,w.x+w.y+w.z+w.w);
vec2 a=vW.xz/3.1;vec2 a2=vec2(a.y,-a.x)*.37+.3;vec3 c=vec3(0.);gR=0.;vec3 t=vec3(0.,0.,1.);
if(w.x>.01){vec3 q=mix(texture2D(g0,a).rgb,texture2D(g0,a2).rgb,.36)*1.35;c+=q*w.x;gR+=.92*w.x;t.xy+=upk(texture2D(n0,a),1.35).xy*w.x;}
if(w.y>.01){vec3 q=mix(texture2D(g1,a).rgb,texture2D(g1,a2).rgb,.36)*1.3;c+=q*w.y;gR+=.9*w.y;t.xy+=upk(texture2D(n0,a*1.3),.6).xy*w.y;}
gN=normalize(vec3(n.x+t.x,n.y,n.z+t.y));
if(w.w>.01){vec2 b=vW.xz/4.7;vec3 q=texture2D(g3,b).rgb;vec4 k=texture2D(n3,b);c+=q*w.w;gR+=k.b*w.w;gN=normalize(gN+vec3(upk(k,.9).xy,0.).xzy*w.w);}
if(w.z>.01){vec3 p=pow(abs(n),vec3(5.));p/=p.x+p.y+p.z;vec3 v=vW/6.5;vec3 q=texture2D(g2,v.zy).rgb*p.x+texture2D(g2,v.xy).rgb*p.z+texture2D(g2,v.xz).rgb*p.y;vec3 nx=upk(texture2D(n2,v.zy),1.),nz=upk(texture2D(n2,v.xy),1.),ny=upk(texture2D(n2,v.xz),1.);vec3 k=vec3(0.,nx.y,nx.x)*p.x+vec3(nz.xy,0.)*p.z+vec3(ny.x,0.,ny.y)*p.y;c+=q*w.z;gR+=.8*w.z;gN=normalize(mix(gN,n+k,w.z));}
c*=.7+.6*vn(vW.xz*.09)*(.7+.6*vn(vW.xz*.6));float wet=uWet*(1.-w.w);c*=1.-.3*wet;gR=mix(gR,.42,wet*.6);diffuseColor.rgb*=c;}`).replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;').replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(gN,0.)).xyz);')};m.customProgramCacheKey=()=>'ground';return m}
// the road: tar, puddles, snow tracks, worn paint, and a mirror of the last frame
export function road(ssr,steps,rain,gravel){const m=new T.MeshStandardMaterial({roughness:1,envMapIntensity:.9});const u={rC:{value:tex((gravel?'gravel':'asphalt')+'_c.webp',1)},rN:{value:tex((gravel?'gravel':'asphalt')+'_n.webp')},g3:{value:tex('snow_c.webp',1)},n3:{value:tex('snow_n.webp')},kC:{value:tex('cobble_c.webp',1)},kN:{value:tex('cobble_n.webp')},uDrift:{value:0},...ssr};m.defines={SSR:steps|0,GRAVEL:gravel?1:0};m.userData.u=u;
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);wv(s,'attribute vec4 rd;attribute vec2 re;varying vec4 vR;varying vec2 vE;','vR=rd;vE=re;'); // rd: across, along, snow, wet; re: half width, paint
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform sampler2D rC,rN,g3,n3,uPrev,uNoise,kC,kN;uniform float uDrift;uniform mat4 uPVP;uniform float uSsr,uTime,uRain;uniform vec2 uRes;varying vec3 vW;varying vec3 vWN;varying vec4 vR;varying vec2 vE;float gR,gMir;vec3 gN;${NOISE}`).replace('#include <color_fragment>',`
{float d=vR.x,s=vR.y;vec2 a=vec2(d,s)/3.;vec4 k=texture2D(rN,a);vec4 k2=texture2D(rN,a.yx*.31+.2);vec3 c=mix(texture2D(rC,a).rgb,texture2D(rC,a.yx*.31+.2).rgb,.34)*1.42;
float e=vE.x-abs(d);float n1=vn(vec2(d,s)*.8),n2=vn(vec2(d*.5,s*.07)),n4=vn(vec2(d,s)*3.1);
#if GRAVEL==0
float tr=exp(-pow((abs(d)-1.45-.25*n2)/.62,2.));c*=1.-.20*tr+.10*(1.-tr);
float cob=clamp(-vE.y,0.,1.);float pnt=max(vE.y,0.);float dash=step(fract(s/7.),.42)*step(abs(d),.065);float edge=step(abs(e-.32),.055);float wear=smoothstep(.30,.62,n4*.6+n1*.5);c=mix(c,vec3(.52,.50,.44),(dash+edge)*wear*pnt*.8);
c=mix(c,vec3(.075,.062,.045),smoothstep(.55,-.1,e+(n4-.5)*.7)*.85);
#else
float tr=exp(-pow((abs(d)-.85)/.45,2.));c*=1.-.25*tr;c=mix(c,vec3(.06,.055,.03),smoothstep(.5,.0,abs(d)-.0+.2*n4)*.35);
#endif
gR=mix(k.b,k2.b,.4);vec3 t=upk(k,1.15);t.xy=mix(t.xy,upk(k2,1.).yx,.3);
#if GRAVEL==0
if(cob>.01){vec2 q=vec2(d,s)/2.35;float m=smoothstep(.35,.65,cob+(n4-.5)*.5);vec4 kn=texture2D(kN,q);c=mix(c,texture2D(kC,q).rgb*(1.35-.25*tr)*(.8+.4*n1),m);t.xy=mix(t.xy,upk(kn,1.25).xy,m);gR=mix(gR,kn.b,m);}
#endif
float wet=clamp(vR.w,0.,1.);float pud=smoothstep(.50,.66,n1*.55+n2*.55+.12*tr*(1.-float(GRAVEL))-.05)*wet;float film=wet*(.55+.45*n2);
c*=1.-.42*film;gR=mix(gR,.24,film*.8);gR=mix(gR,.045,pud);t.xy*=1.-.93*pud;t.xy*=1.-.35*film;
if(uRain>.01){vec2 q=vW.xz*5.;vec2 i=floor(q);float ph=hn(i)+uTime*1.7;vec2 o=fract(q)-.5-(vec2(hn(i+floor(ph)*7.),hn(i+floor(ph)*13.))-.5)*.5;float r=length(o),f=fract(ph);float w=sin((r-f*.45)*60.)*exp(-pow((r-f*.45)*14.,2.))*(1.-f);t.xy+=normalize(o+1e-4)*w*.42*uRain*(pud*.9+.1);}
float sn=clamp(vR.z,0.,1.);if(sn>.01){float cover=smoothstep(.15,.75,sn*1.25-.62*tr-.18*n4+.10*n1);vec2 b=vW.xz/4.7;vec4 j=texture2D(n3,b);c=mix(c,texture2D(g3,b).rgb*(.80+.2*n4),cover);t.xy=mix(t.xy,upk(j,1.).xy,cover);gR=mix(gR,.62,cover);pud*=1.-cover;film*=1.-cover;c=mix(c,c*.8+vec3(.05,.07,.09),sn*tr*(1.-cover));}
if(uDrift>.01){float dr=texture2D(uNoise,vec2(vW.x*.035-uTime*.16,vW.z*.012-uTime*.09)).r*texture2D(uNoise,vec2(vW.x*.10-uTime*.34,vW.z*.05-uTime*.18)).g;dr=smoothstep(.22,.42,dr)*uDrift;c=mix(c,vec3(.78,.83,.90),dr*.75);gR=mix(gR,.8,dr);pud*=1.-dr;film*=1.-dr;}
vec3 n=normalize(vWN);gN=normalize(vec3(n.x+t.x*.75,n.y,n.z+t.y*.75));gMir=max(pud,film*.42);diffuseColor.rgb*=c;}`).replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;').replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(gN,0.)).xyz);').replace('#include <opaque_fragment>',`
#if SSR>0
if(uSsr>.5&&gMir>.02){vec3 V=normalize(vW-cameraPosition);vec3 nn=normalize(mix(normalize(vWN),gN,.22));vec3 r=reflect(V,nn);r.y=max(r.y,.004);r=normalize(r);float F=.02+.98*pow(1.-max(0.,dot(-V,nn)),5.);float st=.35;float t=st*(.6+.8*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))+uTime*3.)));vec3 hit=vec3(0.);float ok=0.;vec2 last=vec2(-1.);
for(int i=0;i<SSR;i++){vec3 p=vW+r*t;vec4 q=uPVP*vec4(p,1.);if(q.w<.1)break;vec2 u=q.xy/q.w*.5+.5;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)break;last=u;float sd=texture2D(uPrev,u).a,pd=length(p-cameraPosition);if(sd<pd-.05&&sd>pd-max(1.2,st*2.2)){ok=1.;break;}st*=1.42;t+=st;}
if(last.x>=0.){vec3 c=min(texture2D(uPrev,last).rgb,vec3(8.));vec2 ed=smoothstep(vec2(0.),vec2(.08),last)*smoothstep(vec2(1.),vec2(.92),last);hit=c*ed.x*ed.y;outgoingLight=mix(outgoingLight,outgoingLight*.35+hit,clamp(F*1.35,0.,.9)*gMir);}}
#endif
#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'road'+(steps|0)+(gravel?'g':'');return m}
export function cutout(name,o={}){const m=new T.MeshStandardMaterial({map:tex(name,1),alphaTest:.42,side:T.DoubleSide,roughness:o.rough??.75,envMapIntensity:.5,color:o.color||'#fff'});m.alphaToCoverage=true;const u={uT:{value:0},uSw:{value:o.sway||0},uSnow:{value:o.snow||0}};m.userData.u=u;m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT,uSw;varying vec3 vNN;').replace('#include <begin_vertex>',`#include <begin_vertex>
vNN=normal;
#ifdef USE_INSTANCING
{float ph=instanceMatrix[3].x*.37+instanceMatrix[3].z*.23;float a=uSw*position.y*position.y*.004;transformed.x+=a*(sin(uT*1.1+ph)+.4*sin(uT*2.7+ph*2.+position.y));transformed.z+=a*.7*sin(uT*.9+ph*1.7);}
#endif`);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uSnow;varying vec3 vNN;').replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.68,.76),uSnow*smoothstep(-.2,.6,vNN.y+diffuseColor.g*2.-.3));').replace('#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};m.customProgramCacheKey=()=>'cut';return m}
export const plain=(c,r=.8,m=0,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,envMapIntensity:.8,...o});

export function propMat(o={}){const m=new T.MeshStandardMaterial({vertexColors:true,roughness:1,envMapIntensity:1,side:o.side||T.FrontSide});m.defines={USE_COLOR_ALPHA:''};const u={uWet:{value:o.wet||0},uSnow:{value:o.snow||0},uG:{value:tex('gravel_n.webp')}};m.userData.u=u;m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);wv(s,'varying vec3 vOb;','vOb=position;');s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform float uWet,uSnow;varying vec3 vW;varying vec3 vWN;varying vec3 vOb;float gR;vec3 gN;${NOISE}`).replace('#include <color_fragment>',`{vec3 n=normalize(vWN);float a=vn(vOb.xy*9.+vOb.z*7.),b=vn(vOb.zy*31.+vOb.x*23.),c=vn(vec2(vOb.x+vOb.z,vOb.y*.25)*70.);vec3 k=vColor.rgb*(.62+.40*a+.26*b+.12*c);float gr=smoothstep(.35,.0,vOb.y+.25*a)*.45;k=mix(k,vec3(.05,.042,.03),gr*(1.-vColor.a*.5));gR=mix(.94,.22,vColor.a)+.16*(b-.5);float w=uWet*(.5+.5*a);k*=1.-.3*w;gR=mix(gR,.26,w*.6);float sn=uSnow*smoothstep(.42,.70,n.y+.22*a-.12);k=mix(k,vec3(.74,.79,.86),sn);gR=mix(gR,.7,sn);gN=normalize(n+vec3(b-.5,a-.5,c-.5)*.16);diffuseColor.rgb*=k;}`).replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(gR,.05,1.);').replace('#include <metalnessmap_fragment>','float metalnessFactor=smoothstep(.70,.80,vColor.a)*.75;').replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(gN,0.)).xyz);')};m.customProgramCacheKey=()=>'prop';return m}
export function waterfall(){const m=new T.MeshStandardMaterial({color:'#cfe2ea',transparent:true,depthWrite:false,roughness:.25,side:T.DoubleSide,envMapIntensity:1.5});const u={uT:{value:0},uNz:{value:tex('noise.png')}};m.userData.u=u;m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=uv;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vQ;uniform float uT;uniform sampler2D uNz;').replace('#include <color_fragment>',`{float a=texture2D(uNz,vec2(vQ.x*.55,vQ.y*.16+uT*.62)).r,b=texture2D(uNz,vec2(vQ.x*1.7+.3,vQ.y*.35+uT*1.05)).g,c=texture2D(uNz,vec2(vQ.x*4.1,vQ.y*.5+uT*1.5)).b;float e=smoothstep(0.,.22,vQ.x)*smoothstep(1.,.78,vQ.x);diffuseColor.a=clamp((a*.7+b*.6+c*.5-.52)*1.9,0.,.92)*e;diffuseColor.rgb*=.55+.8*c;}`)};m.customProgramCacheKey=()=>'fall';return m}
