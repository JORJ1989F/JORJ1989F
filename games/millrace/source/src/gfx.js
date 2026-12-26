// Millrace. Produced by Jack Orville Rose Jr
// The camera and the light: baked light sheets and probes, sun and shadow, floor reflections, dusty air and the final grade.
import * as THREE from 'three';
export const BASE = import.meta.env.BASE_URL;
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const wrap = a => { a = (a + Math.PI) % (Math.PI * 2); return a < 0 ? a + Math.PI : a - Math.PI; };
export function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const blank3 = () => { const t = new THREE.Data3DTexture(new Float32Array(4 * 6).fill(.3), 1, 1, 6); t.type = THREE.FloatType; t.needsUpdate = true; return t; };
export const U = {
  uTime: { value: 0 }, uNoise: { value: null }, uPr: { value: blank3() }, uPO: { value: V() }, uPS: { value: V(1, 1, 1) }, uPN: { value: V(1, 1, 1) }, uIn: { value: 1 },
  uBMin: { value: V(-1e3, -1e3, -1e3) }, uBMax: { value: V(1e3, 1e3, 1e3) }, uBPos: { value: V() }, uEnvL: { value: 1 }, uSunD: { value: V(0, 1, 0) }, uSunC: { value: new THREE.Color(1, 1, 1) },
  uFog: { value: new THREE.Vector4(0, 0, 0, 0) }, uFogC: { value: new THREE.Color() }, uFogS: { value: new THREE.Color() }, uWind: { value: new THREE.Vector4(1, 0, .5, 0) },
  uMir: { value: null }, uMirI: { value: 0 }, uMirY: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, uWet: { value: 0 }, uSnow: { value: 0 }, uRim: { value: 0 }, uCloud: { value: new THREE.Vector4(0, 0, 0, 0) },
};
export const LIB = /* glsl */`
uniform float uTime,uIn,uEnvL,uMirI,uMirY,uWet,uSnow,uRim;uniform sampler2D uNoise,uMir;uniform highp sampler3D uPr;uniform vec3 uPO,uPS,uPN,uBMin,uBMax,uBPos,uSunD,uSunC,uFogC,uFogS;uniform vec4 uFog,uWind,uCloud;uniform vec2 uRes;
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float lum(vec3 c){return dot(c,vec3(.25,.6,.15));}
vec3 prF(vec3 g,float f){return textureLod(uPr,vec3(g.xy/uPN.xy,(f*uPN.z+g.z)/(6.*uPN.z)),0.).rgb;}
vec3 probe(vec3 p,vec3 n){vec3 g=clamp((p-uPO)/uPS+.5,vec3(.5),uPN-.5);vec3 q=n*n;return prF(g,n.x>0.?0.:1.)*q.x+prF(g,n.y>0.?2.:3.)*q.y+prF(g,n.z>0.?4.:5.)*q.z;}
vec3 probeAvg(vec3 p){vec3 g=clamp((p-uPO)/uPS+.5,vec3(.5),uPN-.5);return (prF(g,0.)+prF(g,1.)+prF(g,2.)+prF(g,3.)+prF(g,4.)+prF(g,5.))/6.;}
float cloudSh(vec3 p){if(uCloud.z<=0.)return 1.;vec2 q=(p.xz+uSunD.xz/max(uSunD.y,.2)*600.)/2600.+uCloud.xy;float n=textureLod(uNoise,q,0.).r*.65+textureLod(uNoise,q*2.7,0.).g*.35;return 1.-uCloud.z*smoothstep(.48,.62,n);}
vec3 fogIt(vec3 c,vec3 p){if(uFog.x<=0.)return c;vec3 d=p-cameraPosition;float L=length(d);d/=max(L,1e-4);float b=uFog.y,h=exp(-b*max(cameraPosition.y-uFog.z,-20.)),t=d.y*b*L;float I=h*L*(abs(t)>1e-3?(1.-exp(-t))/t:1.);float T=exp(-uFog.x*I-uFog.w*L);float s=max(dot(d,uSunD),0.);return c*T+(uFogC+uFogS*(.35*pow(s,4.)+.9*pow(s,24.)))*(1.-T);}
`;
const ENV = THREE.ShaderChunk.envmap_physical_pars_fragment.replace('reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );', `reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
 if(uIn>.5){vec3 a=(uBMax-vWP)/reflectVec,b=(uBMin-vWP)/reflectVec;vec3 f=max(a,b);float t=min(min(f.x,f.y),f.z);vec3 q=vWP+reflectVec*max(t,0.)-uBPos;reflectVec=normalize(mix(q,reflectVec,step(t,0.)));}`);
// Dress any standard material in the light of the place. o: vpars vmain vworld fpars fcolor(after map) frough fnormal light(final) key glow
export function lit(m, o = {}) {
  const old = m.onBeforeCompile, k0 = m.customProgramCacheKey?.bind(m); const key = (o.key || 'p') + (o.keep ? (k0 ? k0() : '') : '');
  m.customProgramCacheKey = () => key;
  m.onBeforeCompile = (s, r) => {
    if (o.keep && old) old.call(m, s, r); Object.assign(s.uniforms, U, o.uniforms || {}); let v = s.vertexShader, f = s.fragmentShader;
    v = v.replace('#include <common>', '#include <common>\n' + (o.vlib === false ? '' : LIB) + 'varying vec3 vWP;' + (o.vpars || '')); if (o.vnormal) v = v.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + o.vnormal); if (o.vmain) v = v.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + o.vmain);
    v = v.replace('#include <project_vertex>', `vec4 mvPosition=vec4(transformed,1.);
#ifdef USE_BATCHING
mvPosition=batchingMatrix*mvPosition;
#endif
#ifdef USE_INSTANCING
mvPosition=instanceMatrix*mvPosition;
#endif
mvPosition=modelMatrix*mvPosition;${o.vworld || ''}
vWP=mvPosition.xyz;mvPosition=viewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;`);
    if (o.vworld) v = v.replace('#include <worldpos_vertex>', 'vec4 worldPosition=vec4(vWP,1.);');
    f = f.replace('#include <common>', '#include <common>\n' + LIB + 'varying vec3 vWP;' + (o.fpars || '')).replace('#include <envmap_physical_pars_fragment>', ENV);
    if (o.fstart) f = f.replace('#include <map_fragment>', '#include <map_fragment>\n' + o.fstart); if (o.fcolor) f = f.replace('#include <alphatest_fragment>', o.fcolor + '\n#include <alphatest_fragment>'); if (o.frough) f = f.replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n' + o.frough); if (o.fnormal) f = f.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + o.fnormal);
    f = f.replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight );directLight.color*=sunK;').replace('getSunLightInfo( sunLight, directLight );', 'getSunLightInfo( sunLight, directLight );directLight.color*=sunK;'));
    f = f.replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nfloat sunK=1.;if(uIn<.5)sunK=cloudSh(vWP);');
    f = f.replace('#include <aomap_fragment>', `#include <aomap_fragment>
vec3 wN=inverseTransformDirection(normal,viewMatrix);float aoF=1.;${o.ao || ''}
if(uIn>.5){vec3 L=${o.lm ? 'lmLight(wN)' : /^(fur|cloth|eye)/.test(o.key || '') ? '(probe(vWP,wN)*.8+probeAvg(vWP)*.75)' : 'probe(vWP,wN)'};reflectedLight.indirectDiffuse=L*material.diffuseColor*aoF;float so=clamp(lum(${o.lm ? 'L' : 'probeAvg(vWP)'})/uEnvL,0.,1.6);reflectedLight.indirectSpecular*=mix(so,min(so,1.),.5)*aoF;}
else{reflectedLight.indirectDiffuse*=aoF;reflectedLight.indirectSpecular*=aoF*aoF;}
${o.light || ''}`);
    if (o.glow) f = f.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + o.glow);
    f = f.replace('#include <fog_fragment>', 'gl_FragColor.rgb=min(fogIt(gl_FragColor.rgb,vWP),vec3(40.));'); if (o.post) [v, f] = o.post(v, f);
    s.vertexShader = v; s.fragmentShader = f;
  }; return m;
}
export const lits = (root, o) => root.traverse(q => { if (q.isMesh && q.material.isMeshStandardMaterial && !q.material.userData.lit) { q.material.userData.lit = 1; lit(q.material, { keep: 1, key: 'L' + (o?.key || '') + q.material.type, ...o }); } });

// ------------------------------------------------------------------ full screen passes
const quad = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3))); quad.frustumCulled = false; const qs = new THREE.Scene(); qs.add(quad); const qc = new THREE.Camera(); qs.matrixWorldAutoUpdate = false;
export const pass = (frag, uniforms = {}, o = {}) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms, vertexShader: 'in vec3 position;out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'precision highp float;precision highp int;precision highp sampler3D;precision highp sampler2DShadow;in vec2 vUv;layout(location=0) out vec4 o;\n' + frag, ...o });
export function blit(r, m, t) { quad.material = m; r.setRenderTarget(t); r.render(qs, qc); }
export const RT = (w, h, o = {}) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, ...o });
const u = v => ({ value: v }), V2 = () => new THREE.Vector2();
export const TIERS = { low: { ms: 0, ao: 0, vol: 0, mir: 0, sh: 1024, dpr: .8, far: .6, props: 512 }, medium: { ms: 2, ao: 1, vol: 12, mir: 0, sh: 2048, dpr: 1, far: .8 }, high: { ms: 4, ao: 1, vol: 20, mir: .5, sh: 3072, dpr: 1.5, far: 1 }, ultra: { ms: 4, ao: 1, vol: 32, mir: .75, sh: 4096, dpr: 3, far: 1.25 } };
export class Gfx {
  constructor(canvas) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false }); r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.autoClear = true; r.info.autoReset = false;
    this.look = { exp: 1, bloom: .05, vol: 1, amb: .4, sat: 1, con: 1, warm: 0, vig: .35, tint: new THREE.Vector3(1, 1, 1), ao: 1, dens: .012 }; this.q = TIERS.high; this.tier = 'high'; this.scale = 1; this.blur = 0; this.fade = 0; this.hurt = 0; this.pm = new THREE.PMREMGenerator(r); this.dof = [0, 0];
    const D = { uD: u(null), uPI: u(new THREE.Matrix4()), uVI: u(new THREE.Matrix4()), uNF: u(V2()), uPx: u(V2()) }; this.D = D;
    const POS = 'uniform sampler2D uD;uniform mat4 uPI,uVI;uniform vec2 uNF,uPx;vec3 vp(vec2 u,float d){vec4 p=uPI*vec4(vec3(u,d)*2.-1.,1.);return p.xyz/p.w;}float ig(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}\n';
    this.aoM = pass(POS + `uniform float uR;uniform mat4 uP;void main(){float d=textureLod(uD,vUv,0.).r;if(d>=1.){o=vec4(1.);return;}vec3 p=vp(vUv,d);vec2 px=uPx;vec3 a=vp(vUv+vec2(px.x,0.),textureLod(uD,vUv+vec2(px.x,0.),0.).r)-p,b=p-vp(vUv-vec2(px.x,0.),textureLod(uD,vUv-vec2(px.x,0.),0.).r),c=vp(vUv+vec2(0.,px.y),textureLod(uD,vUv+vec2(0.,px.y),0.).r)-p,e=p-vp(vUv-vec2(0.,px.y),textureLod(uD,vUv-vec2(0.,px.y),0.).r);vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));
 float R=uR,k=clamp(uP[1][1]*R/max(-p.z,.1)*.5,.004,.16),s=0.,j=ig(gl_FragCoord.xy)*6.283;float w=0.;for(int i=0;i<12;i++){float t=(float(i)+.5)/12.,g=j+float(i)*2.39996;vec2 q=vUv+vec2(cos(g)*uP[0][0]/uP[1][1],sin(g))*k*sqrt(t);vec3 v=vp(q,textureLod(uD,q,0.).r)-p;float l=dot(v,v),h=max(dot(v,n)-.02*max(1.,-p.z*.08),0.)/(sqrt(l)+1e-4);s+=h*smoothstep(R*R*2.,0.,l);w+=1.;}float ao=clamp(1.-s/w*1.9,0.,1.);o=vec4(ao,-p.z,0.,1.);}`, { ...D, uR: u(.55), uP: u(new THREE.Matrix4()) });
    this.aoB = pass(`uniform sampler2D uT;uniform vec2 uS;void main(){vec2 c=textureLod(uT,vUv,0.).rg;float s=c.r*2.,w=2.;for(int i=-3;i<=3;i++){if(i==0)continue;vec2 t=textureLod(uT,vUv+uS*float(i),0.).rg;float k=exp(-abs(t.g-c.g)*6./max(c.g*.08,.05))*exp(-float(i*i)*.12);s+=t.r*k;w+=k;}o=vec4(s/w,c.g,0.,1.);}`, { uT: u(null), uS: u(V2()) });
    this.voM = pass(POS + `uniform sampler2DShadow uSh;uniform mat4 uSM;uniform vec3 uSC,uSD,uCP,uPO,uPS,uPN;uniform sampler3D uPr;uniform sampler2D uNoise;uniform vec4 uK;uniform float uN,uTime,uMax;
vec3 pf(vec3 g,float f){return textureLod(uPr,vec3(g.xy/uPN.xy,(f*uPN.z+g.z)/(6.*uPN.z)),0.).rgb;}
void main(){float d=textureLod(uD,vUv,0.).r;vec3 p=(uVI*vec4(vp(vUv,min(d,.99995)),1.)).xyz;vec3 r=p-uCP;float L=min(length(r),uMax);r=normalize(r);float mu=dot(r,uSD),g=.62;float ph=(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5)*.0796+.03;float dt=L/uN,j=ig(gl_FragCoord.xy+fract(uTime)*37.);vec3 s=vec3(0.);float T=1.;for(float i=0.;i<uN;i++){vec3 q=uCP+r*(i+j)*dt;vec4 c=uSM*vec4(q,1.);c.xyz/=c.w;float v=(c.x>0.&&c.x<1.&&c.y>0.&&c.y<1.&&c.z<1.)?texture(uSh,vec3(c.xy,c.z-.0015)):0.;float n=textureLod(uNoise,q.xz*.055+vec2(q.y*.09,uTime*.004),0.).r*.7+textureLod(uNoise,q.xy*.13-uTime*.007,0.).g*.5;float dn=uK.x*(.35+n*1.1)*(1.+uK.w*exp(-max(q.y,0.)*.9));vec3 gp=clamp((q-uPO)/uPS+.5,vec3(.5),uPN-.5);vec3 am=(pf(gp,2.)+pf(gp,3.)+pf(gp,0.)+pf(gp,1.))*.25;s+=T*dn*dt*(uSC*v*ph*uK.y+am*uK.z);T*=exp(-dn*dt*.8);}o=vec4(s,T);}`, { ...D, uSh: u(null), uSM: u(new THREE.Matrix4()), uSC: u(new THREE.Color()), uSD: U.uSunD, uCP: u(V()), uPO: U.uPO, uPS: U.uPS, uPN: U.uPN, uPr: U.uPr, uNoise: U.uNoise, uK: u(new THREE.Vector4(.02, 1, .5, 0)), uN: u(20), uTime: U.uTime, uMax: u(45) });
    this.voB = pass(`uniform sampler2D uT;uniform vec2 uS;void main(){vec4 s=vec4(0.);float w=0.;for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++){float k=exp(-float(x*x+y*y)*.35);s+=textureLod(uT,vUv+vec2(x,y)*uS,0.)*k;w+=k;}o=s/w;}`, { uT: u(null), uS: u(V2()) });
    this.dnM = pass(`uniform sampler2D uT;uniform vec2 uS;uniform float uF;void main(){vec3 c=vec3(0.);float W=0.;for(int i=0;i<5;i++){vec2 k=i==0?vec2(0.):vec2((i&1)==0?-1.:1.,i<3?-1.:1.);vec3 s=min(textureLod(uT,vUv+k*uS,0.).rgb,vec3(40.));float w=i==0?2.:1.;if(uF>0.)w/=1.+max(s.r,max(s.g,s.b));c+=s*w;W+=w;}o=vec4(c/W,1.);}`, { uT: u(null), uS: u(V2()), uF: u(0) });
    this.upM = pass(`uniform sampler2D uT,uB;uniform vec2 uS;void main(){vec3 c=textureLod(uT,vUv,0.).rgb*4.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){if(x==0&&y==0)continue;c+=textureLod(uT,vUv+vec2(x,y)*uS,0.).rgb*(x*y==0?2.:1.);}o=vec4(mix(textureLod(uB,vUv,0.).rgb,c/16.,.62),1.);}`, { uT: u(null), uB: u(null), uS: u(V2()) });
    this.fin = pass(`uniform sampler2D uT,uAO,uBl,uVo,uD,uNoise;uniform vec2 uPx,uNF,uDof;uniform float uTime,uAoI,uBlI,uVoI,uExp,uSat,uCon,uWarm,uVig,uFade,uBlur,uHurt,uLetter;uniform vec3 uTint;
vec3 agxC(vec3 x){vec3 a=x*x,b=a*a;return 15.5*b*a-40.14*b*x+31.96*b-6.868*a*x+.4298*a+.1191*x-.00232;}
vec3 agx(vec3 c){const mat3 I=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);const mat3 O=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);c=I*max(c,1e-10);c=clamp((log2(c)+12.47393)/16.5,0.,1.);c=agxC(c);c=O*c;return clamp(c,0.,1.);}
float lz(float d){return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}
vec3 S(vec2 u){vec3 c=min(textureLod(uT,u,0.).rgb,vec3(40.));return c/(1.+max(c.r,max(c.g,c.b)));}
void main(){vec2 u=vUv,q=u-.5;vec3 c=S(u);float zr=textureLod(uD,u,0.).r,z=lz(zr);
 if(uBlur>.001){vec2 d=q*uBlur*.09;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));for(int i=1;i<9;i++)c+=S(u-d*(float(i)+j-.5)/8.*smoothstep(.02,.35,length(q)));c/=9.;}
 else{vec3 a=S(u+vec2(uPx.x,0.)),b=S(u-vec2(uPx.x,0.)),d=S(u+vec2(0.,uPx.y)),e=S(u-vec2(0.,uPx.y));vec3 mn=min(c,min(min(a,b),min(d,e))),mx=max(c,max(max(a,b),max(d,e)));c=clamp(c+(c*4.-a-b-d-e)*.13,mn*.92,mx*1.06);}
 if(uDof.y>0.){float k0=clamp(abs(z-uDof.x)/max(z,.05)*uDof.y,0.,1.);vec3 a=c;float w=1.,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.28;for(int i=0;i<18;i++){float r=sqrt((float(i)+.5)/18.),t=j+float(i)*2.39996;vec2 d=vec2(cos(t),sin(t)*uPx.y/uPx.x)*r*.008;float zz=lz(textureLod(uD,u+d,0.).r);float k=min(clamp(abs(zz-uDof.x)/max(zz,.05)*uDof.y,0.,1.),max(k0,.0)+.15);float m=smoothstep(r-.15,r+.1,k);a+=S(u+d)*m;w+=m;}c=a/w;}
 c=c/max(1.-max(c.r,max(c.g,c.b)),2e-3);float ao=mix(1.,textureLod(uAO,u,0.).r,uAoI*exp(-z*.02));c*=mix(ao,1.,.25*clamp(dot(c,vec3(.33)),0.,1.));
 if(uVoI>0.){vec4 v=textureLod(uVo,u,0.);c=c*mix(1.,v.a,uVoI)+v.rgb*uVoI;}
 c=mix(c,textureLod(uBl,u,0.).rgb,uBlI);c*=uExp*uTint;c=agx(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.16*uSat);c=mix(vec3(.42),c,1.13*uCon);c=max(c,0.);c=mix(c,c*vec3(1.06,1.0,.92),uWarm);
 c*=1.-dot(q,q)*uVig;c.r+=uHurt*dot(q,q)*.7;c*=1.-uFade;float g=fract(sin(dot(gl_FragCoord.xy+fract(uTime)*91.,vec2(12.9898,78.233)))*43758.5453)-.5;c+=g*.016*(1.-l*.6);
 if(uLetter>0.&&abs(q.y)>.5-uLetter)c=vec3(0.);o=vec4(clamp(c,0.,1.),1.);}`, { uT: u(null), uAO: u(null), uBl: u(null), uVo: u(null), uD: D.uD, uNoise: U.uNoise, uPx: u(V2()), uNF: D.uNF, uDof: u(V2()), uTime: U.uTime, uAoI: u(1), uBlI: u(.05), uVoI: u(1), uExp: u(1), uSat: u(1), uCon: u(1), uWarm: u(0), uVig: u(.3), uFade: u(0), uBlur: u(0), uHurt: u(0), uLetter: u(0), uTint: u(new THREE.Vector3(1, 1, 1)) });
    this.white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); this.white.needsUpdate = true; this.mcam = new THREE.PerspectiveCamera(); this.views = null;
  }
  setTier(t) { this.tier = t; this.q = TIERS[t]; this.w = 0; }
  size(w, h, force) {
    const cap = this.q.dpr, dpr = (this.tier === 'ultra' ? clamp(2160 / Math.min(w, h), 1, 3) : Math.min(window.devicePixelRatio || 1, cap)) * this.scale, W = Math.max(2, Math.round(w * dpr)), H = Math.max(2, Math.round(h * dpr)); if (!force && W === this.w && H === this.h && w === this.cw) return; this.w = W; this.h = H; this.cw = w; this.ch = h; this.r.setPixelRatio(1); this.r.setSize(W, H, false);
    this.main?.dispose(); this.main?.depthTexture?.dispose(); const dt = new THREE.DepthTexture(W, H, THREE.UnsignedIntType); this.main = RT(W, H, { depthBuffer: true, samples: this.q.ms, depthTexture: dt }); const h2 = [W >> 1, H >> 1]; this.ao?.forEach(t => t.dispose()); this.ao = [RT(...h2), RT(...h2)]; const k = this.tier === 'ultra' ? 2 : 3; this.vo?.forEach(t => t.dispose()); this.vo = [RT(W / k | 0, H / k | 0), RT(W / k | 0, H / k | 0)];
    this.bl?.forEach(t => t.dispose()); this.bl = []; let a = W >> 1, b = H >> 1; for (let i = 0; i < 6 && b > 4; i++) { this.bl.push(RT(a, b)); a >>= 1; b >>= 1; } this.bu?.forEach(t => t.dispose()); this.bu = this.bl.slice(0, -1).map(t => RT(t.width, t.height)); this.mir?.dispose(); this.mir = null; if (this.q.mir) this.mir = RT(Math.round(W * this.q.mir), Math.round(H * this.q.mir), { depthBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); this.needSh = true;
  }
  mirror(scene, cam, y, hide) { // what the polished floor sees
    if (!this.mir || U.uMirI.value <= 0) return; const r = this.r, m = this.mcam; m.copy(cam); m.matrixAutoUpdate = false; const R = new THREE.Matrix4().set(1, 0, 0, 0, 0, -1, 0, 2 * y, 0, 0, 1, 0, 0, 0, 0, 1); m.matrixWorld.multiplyMatrices(R, cam.matrixWorld); m.matrixWorld.multiply(new THREE.Matrix4().makeScale(1, -1, 1)); m.matrixWorldInverse.copy(m.matrixWorld).invert(); const P = m.projectionMatrix.copy(cam.projectionMatrix);
    const pl = new THREE.Plane(V(0, 1, 0), -y + .015).applyMatrix4(m.matrixWorldInverse), cp = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), q = new THREE.Vector4((Math.sign(cp.x) + P.elements[8]) / P.elements[0], (Math.sign(cp.y) + P.elements[9]) / P.elements[5], -1, (1 + P.elements[10]) / P.elements[14]); cp.multiplyScalar(2 / cp.dot(q)); P.elements[2] = cp.x; P.elements[6] = cp.y; P.elements[10] = cp.z + 1; P.elements[14] = cp.w; m.projectionMatrixInverse.copy(P).invert();
    const vis = hide?.filter(o => o.visible) || []; vis.forEach(o => o.visible = false); const i = U.uMirI.value; U.uMirI.value = 0; U.uMir.value = this.white; const sh = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; const mw = scene.matrixWorldAutoUpdate; m.matrixWorldAutoUpdate = false; m.layers.mask = 1; r.setRenderTarget(this.mir); r.clear(); r.render(scene, m); r.shadowMap.autoUpdate = sh; U.uMirI.value = i; vis.forEach(o => o.visible = true); U.uMir.value = this.mir.texture;
  }
  render(scene, cam, o = {}) {
    const r = this.r, q = this.q, F = this.fin.uniforms, D = this.D, K = this.look; r.info.reset(); cam.updateMatrixWorld(); U.uRes.value.set(this.w, this.h); const ax = r.shadowMap.autoUpdate; this.frames = (this.frames || 0) + 1; if (this.mir && o.mirror !== undefined && this.frames > 2) { this.mirror(scene, cam, o.mirror, o.hide); }
    r.setRenderTarget(this.main); if (this.views) { r.setClearColor(0, 1); r.clear(); r.autoClear = false; for (const [c, x, y, w, h] of this.views) { this.main.viewport.set(x * this.w, y * this.h, w * this.w, h * this.h); this.main.scissor.copy(this.main.viewport); this.main.scissorTest = true; r.setRenderTarget(this.main); U.uRes.value.set(this.w, this.h); o.view?.(c); r.render(scene, c); } r.autoClear = true; this.main.scissorTest = false; this.main.viewport.set(0, 0, this.w, this.h); r.setRenderTarget(null); }
    else r.render(scene, cam);
    r.shadowMap.autoUpdate = ax; D.uD.value = this.main.depthTexture; D.uPI.value.copy(cam.projectionMatrixInverse); D.uVI.value.copy(cam.matrixWorld); D.uNF.value.set(cam.near, cam.far); D.uPx.value.set(1 / this.w, 1 / this.h);
    if (q.ao && !this.views) { this.aoM.uniforms.uP.value.copy(cam.projectionMatrix); D.uPx.value.set(2 / this.w, 2 / this.h); blit(r, this.aoM, this.ao[0]); for (let i = 0; i < 2; i++) { this.aoB.uniforms.uT.value = this.ao[i & 1].texture; this.aoB.uniforms.uS.value.set(i ? 0 : 2 / this.w, i ? 2 / this.h : 0); blit(r, this.aoB, this.ao[1 - (i & 1)]); } F.uAO.value = this.ao[0].texture; F.uAoI.value = K.ao; } else F.uAoI.value = 0, F.uAO.value = this.white;
    const L = o.sun; if (q.vol && L?.shadow?.map && K.vol > 0 && !L.isSunLight && !this.views) { const u2 = this.voM.uniforms; u2.uSh.value = L.shadow.map.depthTexture; u2.uSM.value.copy(L.shadow.matrix); u2.uSC.value.copy(L.color).multiplyScalar(L.intensity); u2.uCP.value.setFromMatrixPosition(cam.matrixWorld); u2.uK.value.set(K.dens, K.vol, K.amb, K.low || 0); u2.uN.value = q.vol; blit(r, this.voM, this.vo[0]); this.voB.uniforms.uT.value = this.vo[0].texture; this.voB.uniforms.uS.value.set(1 / this.vo[0].width, 1 / this.vo[0].height); blit(r, this.voB, this.vo[1]); F.uVo.value = this.vo[1].texture; F.uVoI.value = 1; } else F.uVoI.value = 0;
    let src = this.main.texture, sw = this.w, sh = this.h; this.bl.forEach((t, i) => { const d = this.dnM.uniforms; d.uT.value = src; d.uS.value.set(1 / sw, 1 / sh); d.uF.value = i ? 0 : 1; blit(r, this.dnM, t); src = t.texture; sw = t.width; sh = t.height; }); for (let i = this.bl.length - 2; i >= 0; i--) { const p = this.upM.uniforms; p.uT.value = i === this.bl.length - 2 ? this.bl[i + 1].texture : this.bu[i + 1].texture; p.uB.value = this.bl[i].texture; p.uS.value.set(1 / this.bl[i + 1].width, 1 / this.bl[i + 1].height); blit(r, this.upM, this.bu[i]); }
    F.uBl.value = this.bu[0].texture; F.uT.value = this.main.texture; F.uPx.value.set(1 / this.w, 1 / this.h); F.uBlI.value = K.bloom; F.uExp.value = K.exp; F.uSat.value = K.sat; F.uCon.value = K.con; F.uWarm.value = K.warm; F.uVig.value = K.vig; F.uFade.value = this.fade; F.uBlur.value = this.blur; F.uHurt.value = this.hurt; F.uTint.value.copy(K.tint); F.uDof.value.set(...this.dof); blit(r, this.fin, null);
  }
}
// ------------------------------------------------------------------ files
const imgL = new THREE.ImageBitmapLoader(); imgL.setOptions({ imageOrientation: 'none', premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
export const bitmap = f => imgL.loadAsync(BASE + f);
export async function tex(f, o = {}) { const t = new THREE.Texture(await bitmap(f)); t.flipY = false; t.wrapS = t.wrapT = o.clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; t.colorSpace = o.srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = o.an ?? 8; if (o.nomip) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; } t.needsUpdate = true; return t; }
export async function gz(f) { const r = await fetch(BASE + f); if (!r.ok) throw new Error(f + ' ' + r.status); const b = await r.arrayBuffer(), h = new Uint8Array(b, 0, 2); if (h[0] !== 31 || h[1] !== 139) return b; return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }
export async function layers(names, S, srgb) { // stack surfaces in one array texture
  const cv = document.createElement('canvas'); cv.width = cv.height = S; const cx = cv.getContext('2d', { willReadFrequently: true }), D = new Uint8Array(S * S * 4 * names.length); const B = await Promise.all(names.map(n => bitmap(n))); cx.setTransform(1, 0, 0, -1, 0, S); B.forEach((b, i) => { cx.drawImage(b, 0, 0, S, S); D.set(cx.getImageData(0, 0, S, S).data, i * S * S * 4); b.close?.(); });
  const t = new THREE.DataArrayTexture(D, S, S, names.length); t.format = THREE.RGBAFormat; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; t.onUpdate = () => { t.image.data = null; }; return t;
}
export async function pack(f) { // models from the kit
  const buf = await gz(f), n = new DataView(buf).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), B0 = 4 + n, out = { meta: H.meta, parts: {} };
  for (const p of H.parts) { let o = B0 + p.at; const N = p.v, q = new Uint16Array(buf, o, N * 4), P = new Float32Array(N * 3); for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) P[i * 3 + k] = p.lo[k] + q[i * 4 + k] / 65535 * p.sc[k]; o += N * 8; const nr = new Int8Array(buf, o, N * 4); o += N * 4; const uv = new Float32Array(buf, o, N * 2); o += N * 8; const t = new Uint8Array(buf, o, N * 4); o += N * 4; let L; if (p.lm) { L = new Uint16Array(buf, o, N * 2); o += N * 4; } const I = new Uint32Array(buf, o, p.i); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nr, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('aT', new THREE.BufferAttribute(t, 4, false)); if (L) g.setAttribute('aL', new THREE.BufferAttribute(L, 2, true)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeBoundingSphere(); g.computeBoundingBox(); out.parts[p.name] = { geo: g, pivot: p.pivot, info: p.info }; }
  return out;
}
