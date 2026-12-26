/* Remaster kit, part 1: light, air and picture. HDR rendering up to 3840 x 2160, soft sun shadows that sharpen where things touch,
   light shafts, contact shading, glow, depth of field and film colour. Produced by Jack Orville Rose Jr. */
import * as THREE from 'three';
export { THREE };
export const TAU = Math.PI * 2, PI = Math.PI, clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t,
  damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const angd = (a, b) => { let d = (b - a) % TAU; if (d > PI) d -= TAU; if (d < -PI) d += TAU; return d; };
export const rng = s => { let a = s >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
export const h2 = (x, y = 0, s = 0) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 2147483647) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export const vn = (x, y, s = 0) => { const X = Math.floor(x), Y = Math.floor(y), f = x - X, g = y - Y, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), a = h2(X, Y, s), b = h2(X + 1, Y, s), c = h2(X, Y + 1, s), d = h2(X + 1, Y + 1, s); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
export const fbm = (x, y, s = 0, o = 4) => { let v = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { v += a * vn(x, y, s + i * 17); n += a; a *= .5; x = x * 2.03 + 3.1; y = y * 2.03 + 1.7; } return v / n; };
export const vn3 = (x, y, z, s = 0) => { const Z = Math.floor(z), f = z - Z, w = f * f * (3 - 2 * f); return lerp(vn(x, y, s + Z * 131), vn(x, y, s + Z * 131 + 131), w); };
export const fbm3 = (x, y, z, s = 0, o = 3) => { let v = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { v += a * vn3(x, y, z, s + i * 7); n += a; a *= .5; x *= 2.03; y *= 2.03; z *= 2.03; } return v / n; };
export const col = h => new THREE.Color(h);
const S = v => ({ value: v }), V2 = THREE.Vector2, V3 = THREE.Vector3, V4 = THREE.Vector4, M4 = THREE.Matrix4;
export const NL = 24;
export const U = {
  uT: S(0), uFogA: S(new V4(.004, .05, 0, 0)), uFogC: S(col('#8899aa')), uFogS: S(col('#ffd9a0')), uFogP: S(6), uSunD: S(new V3(0, 1, 0)), uSunC: S(col('#fff')),
  uWet: S(0), uSnow: S(0), uNoise: S(null), uNL: S(0), uLP: S(Array.from({ length: NL }, () => new V4())), uLC: S(Array.from({ length: NL }, () => new V4())),
  uWind: S(new V4(1, .3, .35, 1)), uMir: S(null), uMirM: S(new M4()), uMirA: S(new V4(0, 0, .02, 6)), uPen: S(.9), uEnvK: S(1), uCut: S(new V4(0, 0, 0, 0)),
};
export const AIR = /* glsl */`
uniform float uT,uFogP,uWet,uSnow,uEnvK; uniform vec4 uFogA,uWind,uMirA,uCut; uniform vec3 uFogC,uFogS,uSunD,uSunC; uniform sampler2D uNoise; uniform int uNL; uniform vec4 uLP[${NL}],uLC[${NL}];
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec4 airAt(vec3 p){vec3 d=p-cameraPosition;float L=length(d);d/=max(L,1e-4);float b=uFogA.y,t=clamp(d.y*b*L,-40.,40.);float I=exp(clamp(-b*(cameraPosition.y-uFogA.z),-20.,6.))*L*(abs(t)>1e-3?(1.-exp(-t))/t:1.);
 float f=1.-exp(-uFogA.x*max(I-uFogA.w,0.));float s=pow(clamp(dot(d,uSunD)*.5+.5,0.,1.),uFogP);return vec4(mix(uFogC,uFogS,s),f);}
vec3 fogIt(vec3 c,vec3 p){vec4 a=airAt(p);return mix(c,a.rgb,a.a);}
`;
/* shadows: look for what blocks the light first, then blur more the further away it is */
THREE.ShaderChunk.shadowmap_pars_fragment = THREE.ShaderChunk.shadowmap_pars_fragment.replace(/float getShadow\([\s\S]*?\n\t}\n/, `
 uniform float uPen;
 float ignS(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
 vec2 vog(float i,float n,float a){float r=sqrt((i+.5)/n),t=i*2.39996323+a;return vec2(cos(t),sin(t))*r;}
 float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
  shadowCoord.xyz/=shadowCoord.w; shadowCoord.z+=shadowBias; vec2 uv=shadowCoord.xy; vec2 ed=min(uv,1.-uv); float edge=smoothstep(0.,.06,min(ed.x,ed.y)); if(edge<=0.||shadowCoord.z>1.) return 1.;
  float a=ignS(gl_FragCoord.xy)*6.2831853, R=shadowRadius/shadowMapSize.x, b=0., n=0.;
  for(int i=0;i<SHB;i++){float d=unpackRGBAToDepth(texture2D(shadowMap,uv+vog(float(i),float(SHB),a)*R));if(d<shadowCoord.z){b+=d;n+=1.;}}
  if(n<.5) return 1.; b/=n; float pen=clamp((shadowCoord.z-b)*uPen,1.1/shadowMapSize.x,R), s=0.;
  for(int i=0;i<SHT;i++) s+=step(shadowCoord.z,unpackRGBAToDepth(texture2D(shadowMap,uv+vog(float(i),float(SHT),a)*pen)));
  return mix(1.,s/float(SHT),shadowIntensity*edge); }
`);
export const Q = { SHB: 6, SHT: 14, scale: 1, msaa: 4, ao: 1, vol: 1, dof: 1, shadow: 4096, grass: 1, mirror: .5, bloom: 1 };
const RPF = THREE.ShaderChunk.lights_physical_pars_fragment
  .replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );', 'float ndl=dot(geometryNormal,directLight.direction);float dotNL=saturate(ndl);float dW=saturate((ndl+uFol.y)/(1.+uFol.y));float dT=uFol.x*(.35+1.6*pow(saturate(dot(-geometryViewDir,directLight.direction)),3.))*saturate(.7-ndl*.6);')
  .replace('reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}', '{vec3 al=material.diffuseColor;reflectedLight.directDiffuse+=directLight.color*(BRDF_Lambert(al)*dW+BRDF_Lambert(al)*uFolC*dT);}\n}');
let nid = 0;
/* o: vpars, vobj (moves 'transformed' in object space), vworld (moves 'wp'), fpars, fcolor (diffuseColor), frough, fnormal ('normal' in view space, 'wN' in world space), fao, fend (outgoingLight), foliage:[through,wrap], uniforms, key */
export function patch(m, o = {}) {
  if (m.userData.kit) return m; m.userData.kit = o; m.fog = false; const was = o.keep ? m.onBeforeCompile : null, key = (o.key || 'k' + ++nid) + '|' + Q.SHB + '|' + Q.SHT; m.customProgramCacheKey = () => key;
  m.onBeforeCompile = (s, r) => {
    if (was) was.call(m, s, r); for (const k in U) s.uniforms[k] = U[k]; if (o.uniforms) Object.assign(s.uniforms, o.uniforms); if (o.foliage) { s.uniforms.uFol = S(new V2(...o.foliage)); s.uniforms.uFolC = S(col(o.through || '#d8ff70')); }
    let v = s.vertexShader, f = s.fragmentShader; const hd = `#define SHB ${Q.SHB}\n#define SHT ${Q.SHT}\n`;
    v = v.replace('#include <common>', '#include <common>\n' + AIR + 'varying vec3 vWP,vWN,vOP,vON;' + (o.vpars || ''))
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP=position;vON=normal;\n#ifdef USE_INSTANCING\nvec3 iS=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vec3 iO=instanceMatrix[3].xyz;vOP*=iS;\n#else\nvec3 iO=vec3(0.);\n#endif\n' + (o.vobj || ''))
      .replace('#include <project_vertex>', `vec4 wp=vec4(transformed,1.);vec3 wn_=objectNormal;
#ifdef USE_INSTANCING
wp=instanceMatrix*wp;wn_=mat3(instanceMatrix)*(wn_/(iS*iS));
#endif
wp=modelMatrix*wp;vWN=normalize(mat3(modelMatrix)*wn_);${o.vworld || ''}
vWP=wp.xyz;vec4 mvPosition=viewMatrix*wp;gl_Position=projectionMatrix*mvPosition;`);
    f = f.replace('#include <common>', '#include <common>\n' + hd + AIR + 'varying vec3 vWP,vWN,vOP,vON;float aoF=1.,lampK=1.;vec3 glow=vec3(0.);' + (o.foliage ? 'uniform vec2 uFol;uniform vec3 uFolC;' : '') + (o.fpars || ''))
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(uCut.w>0.&&vWP.z>uCut.z&&distance(vWP.xy,uCut.xy)<uCut.w*(.75+.4*ign(gl_FragCoord.xy)))discard;aoF=1.;lampK=1.;glow=vec3(0.);' + (o.fstart || ''));
    if (o.fcolor) f = f.replace('#include <alphamap_fragment>', o.fcolor + '\n#include <alphamap_fragment>');
    if (o.frough) f = f.replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n' + o.frough);
    if (o.foliage) f = f.replace('#include <lights_physical_pars_fragment>', RPF).replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n' + (o.flat === false ? '' : 'normal=normalize(vNormal);nonPerturbedNormal=normal;'));
    f = f.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nvec3 wN=inverseTransformDirection(normal,viewMatrix);' + (o.fnormal || ''))
      .replace('#include <lights_fragment_begin>', `#include <lights_fragment_begin>
for(int i=0;i<${NL};i++){if(i>=uNL)break;vec3 lv=uLP[i].xyz-vWP;float d2=dot(lv,lv),lr=uLP[i].w;if(d2>lr*lr)continue;float ld=sqrt(d2),la=1.-ld/lr;directLight.direction=normalize((viewMatrix*vec4(lv,0.)).xyz);directLight.color=uLC[i].rgb*la*la/(1.+d2*abs(uLC[i].w))*lampK;directLight.visible=true;
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}`)
      .replace('#include <aomap_fragment>', '#include <aomap_fragment>\nreflectedLight.indirectDiffuse*=aoF*uEnvK;reflectedLight.indirectSpecular*=aoF*uEnvK;' + (o.fao || ''))
      .replace('#include <opaque_fragment>', (o.fend || '') + '\noutgoingLight+=glow;\n#include <opaque_fragment>').replace('#include <fog_fragment>', (o.nofog ? '' : 'gl_FragColor.rgb=fogIt(gl_FragColor.rgb,vWP);') + 'gl_FragColor.rgb=clamp(gl_FragColor.rgb,vec3(0.),vec3(60.));');
    if (o.post) [v, f] = o.post(v, f); s.vertexShader = v; s.fragmentShader = f;
  }; m.needsUpdate = true; return m;
}
/* give every material in a loaded model the same air, lamps and shadows */
export const enroll = (root, o = {}) => { root.traverse(n => { if (!n.isMesh) return; if (o.shadow !== false) n.castShadow = n.receiveShadow = true; for (const m of [n.material].flat()) if (m.isMeshStandardMaterial) patch(m, { key: 'plain' + (o.key || ''), ...o }); }); return root; };

/* ---------- pictures ---------- */
const TL = new THREE.TextureLoader(), TC = {}; let waiting = 0, done = 0; export const loading = { get left() { return waiting - done; }, get part() { return waiting ? done / waiting : 1; } };
export const base = { url: new URL('../', import.meta.url).href };
export function tex(n, { srgb = false, rep = true, aniso = 8 } = {}) { const k = n + srgb; if (TC[k]) return TC[k]; waiting++; const t = TC[k] = TL.load(base.url + 'tex/' + n, () => done++, undefined, () => { done++; console.warn('picture missing', n); }); if (srgb) t.colorSpace = THREE.SRGBColorSpace; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; return t; }
export const ready = async (f = () => { }) => { while (waiting > done) { f(done / waiting); await new Promise(r => setTimeout(r, 30)); } f(1); };
export const track = p => { waiting++; return p.finally(() => done++); };

/* ---------- photographed surfaces from three sides, no texture coordinates needed ---------- */
const TRI = `vec3 trW(vec3 n){vec3 w=pow(abs(n),vec3(5.));return w/(w.x+w.y+w.z);}
vec3 trC(sampler2D t,vec3 p,vec3 w,vec3 dx,vec3 dy){vec3 c=vec3(0.);if(w.x>.03)c+=textureGrad(t,p.zy,dx.zy,dy.zy).rgb*w.x;if(w.y>.03)c+=textureGrad(t,p.xz,dx.xz,dy.xz).rgb*w.y;if(w.z>.03)c+=textureGrad(t,p.xy,dx.xy,dy.xy).rgb*w.z;return c;}
vec3 trN(sampler2D t,vec3 p,vec3 w,vec3 dx,vec3 dy){vec3 d=vec3(0.);if(w.x>.03){vec2 a=textureGrad(t,p.zy,dx.zy,dy.zy).xy*2.-1.;d+=vec3(0.,a.y,a.x)*w.x;}if(w.y>.03){vec2 a=textureGrad(t,p.xz,dx.xz,dy.xz).xy*2.-1.;d+=vec3(a.x,0.,a.y)*w.y;}if(w.z>.03){vec2 a=textureGrad(t,p.xy,dx.xy,dy.xy).xy*2.-1.;d+=vec3(a.x,a.y,0.)*w.z;}return d;}`;
export function surf(name, o = {}) {
  o = { scale: .5, tint: '#ffffff', nor: 1, rough: .85, rv: .25, metal: 0, own: false, macro: .35, top: null, topS: .5, topTint: '#ffffff', topAt: .55, topSoft: .25, vcol: false, grime: 0, wet: 1, mirror: 0, snow: 1, mat: {}, env: 1, gain: 1, ...o };
  const m = new THREE.MeshStandardMaterial({ color: o.tint, roughness: o.rough, metalness: o.metal, vertexColors: o.vcol, ...o.mat });
  const un = { tC: S(tex(name + '_c.webp', { srgb: true })), tN: S(tex(name + '_n.webp')), uSu: S(new V4(o.scale, o.nor, o.rv, o.macro)), uGr: S(new V4(o.grime, o.wet, o.snow, o.gain)) }; if (o.top) Object.assign(un, { tC2: S(tex(o.top + '_c.webp', { srgb: true })), tN2: S(tex(o.top + '_n.webp')), uTo: S(new V4(o.topS, o.topAt, o.topSoft, o.topRough ?? .95)), uToC: S(col(o.topTint)) }); if (o.mirror) { un.uMir = U.uMir; un.uMirM = U.uMirM; } Object.assign(un, o.uniforms || {});
  m.userData.un = un; const P = o.own ? 'vOP' : 'vWP', N = o.own ? 'normalize(vON)' : 'normalize(vWN)';
  return patch(m, { key: ['surf', o.own, !!o.top, !!o.mirror, !!o.grime, o.id || ''].join(), uniforms: un, vpars: o.vpars, vobj: o.vobj, vworld: o.vworld, foliage: o.foliage, fpars: `uniform sampler2D tC,tN;uniform vec4 uSu,uGr;${o.top ? 'uniform sampler2D tC2,tN2;uniform vec4 uTo;uniform vec3 uToC;' : ''}${o.mirror ? 'uniform sampler2D uMir;uniform mat4 uMirM;' : ''}${TRI}\nvec3 tw,tp,tdx,tdy,trd;float tlum,topK=0.,pud=0.;${o.fpars || ''}`,
    fcolor: `tw=trW(${N});tp=${P}*uSu.x;tdx=dFdx(tp);tdy=dFdy(tp);{vec3 c=trC(tC,tp,tw,tdx,tdy);vec3 q=tp*.231+vec3(.37,.11,.73);vec3 c2=trC(tC,q,tw,tdx*.231,tdy*.231);vec4 n=texture2D(uNoise,(${P}.xz+${P}.y*vec2(.37,.61))*.021);c=mix(c,c2,smoothstep(.42,.62,n.r)*uSu.w*1.3);c*=1.+(n.g-.5)*uSu.w*1.6;tlum=dot(c,vec3(.33));diffuseColor.rgb*=c*uGr.w;trd=trN(tN,tp,tw,tdx,tdy);}
${o.top ? `{float n=texture2D(uNoise,(${P}.xz+${P}.y*.7)*.11).g;topK=smoothstep(uTo.y-uTo.z,uTo.y+uTo.z,normalize(vWN).y+(n-.5)*.9+(tlum-.3)*.25);vec3 r=${P}*uTo.x,rx=dFdx(r),ry=dFdy(r);vec3 t=trC(tC2,r,tw,rx,ry);vec4 k=texture2D(uNoise,${P}.xz*.027);t*=(.75+.6*k.b)*uToC;diffuseColor.rgb=mix(diffuseColor.rgb,t,topK);trd=mix(trd,trN(tN2,r,tw,rx,ry),topK);}` : ''}
${o.grime ? `{float n=texture2D(uNoise,vec2(vWP.x+vWP.z,vWP.y*.25)*.05).r;diffuseColor.rgb*=1.-uGr.x*(.55*smoothstep(1.6,0.,vWP.y)+.6*smoothstep(.5,.75,n));}` : ''}${o.fcolor || ''}`,
    frough: `roughnessFactor=clamp(roughnessFactor*(1.+(.4-tlum)*uSu.z*2.),.05,1.);${o.top ? 'roughnessFactor=mix(roughnessFactor,uTo.w,topK);metalnessFactor*=1.-topK;' : ''}${o.frough || ''}`,
    fnormal: `normal=normalize(normal+(viewMatrix*vec4(${o.own ? 'mat3(1.)*' : ''}trd,0.)).xyz*uSu.y);wN=inverseTransformDirection(normal,viewMatrix);
{float n=texture2D(uNoise,vWP.xz*.17+vWP.y*.09).r;float s=clamp(uSnow*uGr.z,0.,1.);float k=smoothstep(1.02-s,1.30-s,wN.y*.72+n*.42)*step(.001,s);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.85,.92),k);roughnessFactor=mix(roughnessFactor,.68,k);metalnessFactor*=1.-k;
float w=uWet*uGr.y*(1.-k);float up=clamp(wN.y,0.,1.);pud=w*smoothstep(.8,.97,normalize(vWN).y)*smoothstep(.50,.63,texture2D(uNoise,vWP.xz*.037).b*.65+texture2D(uNoise,vWP.xz*.13).r*.35);diffuseColor.rgb*=1.-.45*w*(.4+.6*up);roughnessFactor=mix(roughnessFactor,.28,w*(.25+.55*up));roughnessFactor=mix(roughnessFactor,.04,pud);normal=normalize(mix(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz,pud*.93));}${o.fnormal || ''}`,
    fend: (o.mirror ? `{vec4 mp=uMirM*vec4(vWP,1.);vec3 nn=inverseTransformDirection(normal,viewMatrix);vec2 mu=mp.xy/mp.w+nn.xz*uMirA.z;float gl=clamp(1.-roughnessFactor*1.35,0.,1.);vec3 V=normalize(cameraPosition-vWP);float fr=.04+.96*pow(1.-clamp(dot(V,vec3(0.,1.,0.)),0.,1.),4.);vec3 r=textureLod(uMir,mu,roughnessFactor*uMirA.w).rgb;outgoingLight=mix(outgoingLight,r,clamp(uMirA.y*fr*gl*2.2*clamp(nn.y,0.,1.),0.,.92));}` : '') + (o.fend || '') });
}
/* plain painted, metal or glass */
export const plain = (c, o = {}) => patch(new (o.coat ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial)({ color: c, roughness: o.rough ?? .6, metalness: o.metal ?? 0, vertexColors: !!o.vcol, side: o.side ?? THREE.FrontSide, transparent: !!o.trans, opacity: o.op ?? 1, ...(o.coat ? { clearcoat: o.coat, clearcoatRoughness: .06 } : {}), ...(o.em ? { emissive: col(o.em), emissiveIntensity: o.ei ?? 1 } : {}) }), { key: 'plain' + (o.id || ''), ...o.patch });

/* ---------- sky ---------- */
const SKYF = /* glsl */`varying vec3 vD; uniform sampler2D uNoise; uniform vec3 uTop,uMid,uHor,uLow,uGlow,uDir,uDisc,uCl,uCs; uniform vec4 uK,uCp; uniform float uT,uEnv; uniform vec4 uMo;
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);} vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float cn(vec2 p){float n=textureLod(uNoise,p,0.).r*.5+textureLod(uNoise,p*2.17+.3,0.).g*.27+textureLod(uNoise,p*4.7+.7,0.).b*.15+textureLod(uNoise,p*9.6+.1,0.).r*.08;return n;}
float cd(vec2 p){return smoothstep(1.-uCp.x,1.-uCp.x+uCp.y,cn(p));}
void main(){vec3 d=normalize(vD);float y=d.y;vec3 c=y>0.?mix(uHor,mix(uMid,uTop,smoothstep(.12,.85,y)),smoothstep(0.,.26,y)):mix(uHor,uLow,smoothstep(0.,-.25,y));
 float mu=dot(d,uDir);c+=uGlow*(pow(max(mu,0.),8.)*.35+pow(max(mu,0.),64.)*.6)*uK.z;
 float up=smoothstep(-.02,.12,y);float cov=0.;
 if(uK.x>0.&&y>-.02){vec3 s=vec3(0.);for(int i=0;i<2;i++){float K=i==0?95.:210.;vec3 g=floor(d*K),h=h33(g+K);if(h.x>.94){float r=length(normalize(g+h.yzx*.7+.15)-d)*K;float m=pow((h.x-.94)/.06,4.);float e=smoothstep(.30,.0,r)*(.18+2.6*m)*(.75+.25*sin(uT*(2.+4.*h.y)+h.z*40.));s+=e*mix(vec3(1.,.8,.6),vec3(.7,.84,1.2),h.z);}}
  float band=exp(-pow(dot(d,normalize(vec3(.5,.45,-.6))),2.)*14.);float mw=band*(cn(d.xz*.4+d.y*.2)-.28);s+=max(mw,0.)*vec3(.24,.26,.38);c+=s*uK.x*up;}
 if(uMo.w>0.){float a=acos(clamp(mu,-1.,1.))/uMo.w;vec3 X=normalize(cross(uDir,vec3(0.,1.,.001))),Y=cross(X,uDir);vec2 q=vec2(dot(d,X),dot(d,Y))/sin(uMo.w);float m=smoothstep(1.02,.965,length(q))*step(0.,mu);if(m>0.){float n=cn(q*.075+.31),n2=cn(q*.31+.5);float z=sqrt(max(0.,1.-dot(q,q)));vec3 mc=uDisc*(.62+.55*smoothstep(.36,.62,n)+(n2-.5)*.5)*(.55+.45*z);c=mix(c,mc,m*uMo.z);}if(uEnv<.5)c+=uDisc*(.055*exp(-a*.55)+.02*exp(-a*.16))*uMo.z;}
 else if(uEnv<.5){float a=acos(clamp(mu,-1.,1.));c+=uDisc*(smoothstep(.0125,.0085,a)+.25*exp(-a*60.)+.06*exp(-a*14.))*step(-.03,y);}
 if(uCp.x>0.&&y>.005){vec2 p=d.xz/(y+.13)*uCp.z+uT*uCp.w*vec2(1.,.35);float k=cd(p);if(k>0.){vec2 l=normalize(uDir.xz+1e-4)*.028*uCp.z/.06;float sh=0.;for(int i=1;i<=4;i++)sh+=cd(p+l*float(i)*.6);sh=exp(-sh*.75);float ed=pow(1.-k,2.);vec3 cc=mix(uCs,uCl,sh*.85+.15*ed);cc+=uDisc*.02*pow(max(mu,0.),12.)*(1.-k)*uK.w+uGlow*.5*pow(max(mu,0.),6.)*sh;float hz=smoothstep(.0,.22,y);c=mix(c,mix(c,cc,hz),k*uK.y);}}
 if(uEnv>.5)c=min(c,vec3(6.));gl_FragColor=vec4(max(c,vec3(0.)),1.);}`;
export class Sky {
  constructor(r) { this.r = r; const c = () => S(new THREE.Color()); this.u = { uNoise: U.uNoise, uT: U.uT, uTop: c(), uMid: c(), uHor: c(), uLow: c(), uGlow: c(), uDir: S(new V3(0, 1, 0)), uDisc: c(), uCl: c(), uCs: c(), uK: S(new V4(0, 1, 1, 1)), uCp: S(new V4(.45, .3, .06, .002)), uEnv: S(0), uMo: S(new V4(0, 0, 1, 0)) };
    const vs = 'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}', mk = e => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(8, 4), new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: SKYF, uniforms: { ...this.u, uEnv: S(e) }, side: THREE.BackSide, depthWrite: false, depthFunc: THREE.LessEqualDepth, fog: false, toneMapped: false })); m.frustumCulled = false; m.renderOrder = -50; return m; };
    this.dome = mk(0); this.es = new THREE.Scene(); this.es.add(mk(1)); this.pm = new THREE.PMREMGenerator(r); }
  set(s, dir, disc, moon) { const u = this.u; u.uTop.value.set(s.top); u.uMid.value.set(s.mid); u.uHor.value.set(s.hor); u.uLow.value.set(s.low || s.hor); for (const k of ['uTop', 'uMid', 'uHor', 'uLow']) u[k].value.multiplyScalar(s.gain ?? 1); u.uGlow.value.set(s.glow || '#000'); u.uDir.value.copy(dir); u.uDisc.value.set(s.disc || '#fff').multiplyScalar(disc); const c = s.clouds || {}; u.uCl.value.set(c.lit || '#fff').multiplyScalar(c.gain ?? 1); u.uCs.value.set(c.shade || '#8899aa').multiplyScalar(c.gain ?? 1); u.uCp.value.set(c.cover ?? 0, c.soft ?? .3, c.scale ?? .06, c.speed ?? .002); u.uK.value.set(s.stars || 0, c.op ?? 1, s.glowK ?? 1, c.rim ?? 1); u.uMo.value.set(0, 0, 1, moon || 0); }
  env(scene) { const ac = this.r.autoClear; this.r.autoClear = true; const e = this.pm.fromScene(this.es, 0, .1, 20); this.r.autoClear = ac; scene.environment = e.texture; if (this.e) this.e.dispose(); this.e = e; }
}

/* ---------- picture: contact shading, shafts, glow, focus, film ---------- */
const quad = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3))); quad.frustumCulled = false; const qs = new THREE.Scene(); qs.add(quad); const qc = new THREE.Camera();
export const pass = (f, u) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: u, vertexShader: 'in vec3 position;out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'precision highp float;precision highp int;precision highp sampler2D;in vec2 vUv;out vec4 o;\n' + f });
export function blit(r, m, t) { quad.material = m; r.setRenderTarget(t); r.render(qs, qc); }
const RT = (w, h, o = {}) => { const t = new THREE.WebGLRenderTarget(Math.max(2, w | 0), Math.max(2, h | 0), { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, ...o }); return t; };
const REC = `uniform sampler2D uD;uniform mat4 uPI;uniform vec2 uPx,uNF;float raw(vec2 u){return textureLod(uD,u,0.).r;}float lz(float d){return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}vec3 vp(vec2 u){float d=raw(u);vec4 p=uPI*vec4(vec3(u,d)*2.-1.,1.);return p.xyz/p.w;}float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`;
export class Post {
  constructor(r) {
    this.r = r; const m4 = () => S(new M4()), D = this.D = { uD: S(null), uPI: m4(), uPx: S(new V2()), uNF: S(new V2()) };
    this.ao = pass(REC + `uniform vec4 uA;void main(){float d0=raw(vUv);if(d0>=.99999){o=vec4(1.,1e3,0.,1.);return;}vec3 p=vp(vUv);vec2 e=uPx;vec3 r=vp(vUv+vec2(e.x,0.))-p,l=p-vp(vUv-vec2(e.x,0.)),u=vp(vUv+vec2(0.,e.y))-p,d=p-vp(vUv-vec2(0.,e.y));vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(d.z)?u:d));
 float j=ign(gl_FragCoord.xy),occ=0.;float R=uA.x,pr=min(R/max(-p.z,.01)*uA.z,.12);for(int s=0;s<3;s++){float a=(float(s)+j)*1.0471976;vec2 dir=vec2(cos(a),sin(a)*uPx.y/uPx.x);for(int k=0;k<2;k++){float hz=uA.w;vec2 dd=k==0?dir:-dir;for(int i=1;i<=4;i++){float t=(float(i)-.5+fract(j*7.+float(s)*.37))/4.;vec3 q=vp(vUv+dd*pr*t*t)-p;float L=length(q);float c=dot(q,n)/max(L,1e-4);hz=max(hz,c*clamp(1.-L*L/(R*R),0.,1.));}occ+=hz-uA.w;}}
 o=vec4(pow(clamp(1.-occ/6.*uA.y,0.,1.),1.4),-p.z,0.,1.);}`, { ...D, uA: S(new V4(1, 1.5, 1, .08)) });
    this.bl = pass(`uniform sampler2D uS;uniform vec2 uB;void main(){vec4 c=textureLod(uS,vUv,0.);float w=1.,a=c.r;for(int i=-3;i<=3;i++){if(i==0)continue;vec4 q=textureLod(uS,vUv+uB*float(i),0.);float k=exp(-float(i*i)*.12)*step(abs(q.g-c.g),c.g*.04+.05);a+=q.r*k;w+=k;}o=vec4(a/w,c.g,0.,1.);}`, { uS: S(null), uB: S(new V2()) });
    this.vol = pass(REC + `#include <packing>\nuniform sampler2D uSh;uniform mat4 uSM,uCW;uniform vec3 uSD,uSC,uCP;uniform vec4 uV,uW;uniform int uNL;uniform vec4 uLP[${NL}],uLC[${NL}];uniform sampler2D uNoise;uniform float uT;
 void main(){float d0=raw(vUv);vec3 p=vp(vUv);vec3 w=(uCW*vec4(p,1.)).xyz;vec3 rd=w-uCP;float L=length(rd);rd/=L;float S0=min(uV.w,L),D=max(min(L,uV.z)-S0,0.);vec3 c=vec3(0.);float j=ign(gl_FragCoord.xy);
 if(uV.x>0.){float mu=dot(rd,uSD),g=uV.y;float ph=(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5)*.25+.12;float s=0.;const int N=VSTEP;for(int i=0;i<N;i++){float t=(float(i)+j)/float(N);t=t*t*.6+t*.4;vec3 q=uCP+rd*(S0+t*D);float dw=(1.2*t+.4)/float(N);vec4 h=uSM*vec4(q,1.);vec3 k=h.xyz/h.w;float lit=1.;if(k.x>0.&&k.x<1.&&k.y>0.&&k.y<1.&&k.z<1.)lit=step(k.z-.0008,unpackRGBAToDepth(texture(uSh,k.xy)));else lit=uW.w;float n=.55+.9*textureLod(uNoise,q.xz*.03+q.y*.021+uT*.006,0.).r;s+=lit*n*exp(-max(q.y-uW.y,0.)*uW.x)*dw;}c+=uSC*s*ph*uV.x*D;}
 if(uW.z>0.)for(int i=0;i<${NL};i++){if(i>=uNL)break;if(uLC[i].w<0.)continue;vec3 q=uLP[i].xyz-uCP;float b=dot(q,rd),h=sqrt(max(dot(q,q)-b*b,.0009));h=max(h,.12);float a=(atan((L-b)/h)-atan((S0-b)/h))/h;float f=smoothstep(uLP[i].w*1.3,0.,h);c+=uLC[i].rgb*a*f*uW.z/(1.+uLC[i].w*2.);}
 o=vec4(c,lz(d0));}`.replace('#include <packing>', THREE.ShaderChunk.packing), { ...D, uSh: S(null), uSM: m4(), uCW: m4(), uSD: U.uSunD, uSC: S(new THREE.Color()), uCP: S(new V3()), uV: S(new V4(0, .6, 80, 0)), uW: S(new V4(.03, 0, 0, 1)), uNL: U.uNL, uLP: U.uLP, uLC: U.uLC, uNoise: U.uNoise, uT: U.uT }); this.vol.defines = { VSTEP: 20 };
    this.vb = pass(`uniform sampler2D uS;uniform vec2 uB;void main(){vec4 c=textureLod(uS,vUv,0.);vec3 a=c.rgb;float w=1.;for(int i=-4;i<=4;i++){if(i==0)continue;vec4 q=textureLod(uS,vUv+uB*float(i),0.);float k=exp(-float(i*i)*.09)*(1./(1.+abs(q.a-c.a)/(c.a*.1+.1)));a+=q.rgb*k;w+=k;}o=vec4(a/w,c.a);}`, { uS: S(null), uB: S(new V2()) });
    this.comp = pass(`uniform sampler2D uC,uAO,uVo;uniform vec3 uK;void main(){vec3 c=textureLod(uC,vUv,0.).rgb;if(any(isnan(c))||any(isinf(c)))c=vec3(0.);c=clamp(c,0.,60.);float a=textureLod(uAO,vUv,0.).r;float l=dot(c,vec3(.33));c*=mix(1.,mix(a,1.,clamp(l*uK.y,0.,.55)),uK.x);c+=textureLod(uVo,vUv,0.).rgb*uK.z;o=vec4(c,1.);}`, { uC: S(null), uAO: S(null), uVo: S(null), uK: S(new V3(1, .3, 1)) });
    this.dn = pass(`uniform sampler2D uS;uniform vec2 uB;uniform float uF;vec3 s(vec2 a){vec3 c=textureLod(uS,vUv+a*uB,0.).rgb;return uF>.5?c/(1.+max(c.r,max(c.g,c.b))*.08):c;}void main(){vec3 e=s(vec2(0)),j=s(vec2(-1,1))+s(vec2(1,1))+s(vec2(-1,-1))+s(vec2(1,-1)),k=s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,2))+s(vec2(0,-2)),l=s(vec2(-2,2))+s(vec2(2,2))+s(vec2(-2,-2))+s(vec2(2,-2));o=vec4(e*.125+j*.125+k*.0625+l*.03125,1.);}`, { uS: S(null), uB: S(new V2()), uF: S(0) });
    this.up = pass(`uniform sampler2D uS;uniform vec2 uB;uniform float uF;void main(){vec3 c=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){float w=(x==0?2.:1.)*(y==0?2.:1.);c+=textureLod(uS,vUv+vec2(x,y)*uB,0.).rgb*w;}o=vec4(c/16.*uF,1.);}`, { uS: S(null), uB: S(new V2()), uF: S(1) }); Object.assign(this.up, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation, transparent: true });
    this.fin = pass(REC + `uniform sampler2D uC,uB,uVo;uniform vec4 uG,uK,uF,uE;uniform vec3 uLift,uGain,uTintS;uniform float uTime,uFade,uAb;uniform vec3 uFadeC;uniform vec4 uHit;
vec3 agxC(vec3 x){vec3 a=x*x,b=a*a;return 15.5*b*a-40.14*b*x+31.96*b-6.868*a*x+.4298*a+.1191*x-.00232;}
vec3 agx(vec3 c){const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);const mat3 B=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);c=A*c;c=clamp((log2(max(c,1e-10))+12.47393)/(4.026069+12.47393),0.,1.);c=agxC(c);c=max(c+uLift*(1.-c),0.);c=pow(c*uGain,vec3(uK.y));float l=dot(c,vec3(.2126,.7152,.0722));c=l+(c-l)*uK.x;c=mix(c,c*uTintS,1.-l);return clamp(B*c,0.,1.);}
vec3 T(vec2 u){vec3 c=textureLod(uC,u,0.).rgb;return c/(1.+max(c.r,max(c.g,c.b))*.6);}
float coc(float z){return clamp((abs(z-uF.x)-uF.z)/max(z,.1)*uF.y,0.,1.);}
void main(){vec2 u=vUv,q=u-.5;float asp=uPx.y/uPx.x;if(uHit.w>0.)u+=vec2(sin(u.y*23.+uTime*3.),cos(u.x*19.+uTime*2.6))*.003*uHit.w;float z=lz(raw(u));vec3 c=T(u);
 if(uAb>0.){vec2 d=q*dot(q,q)*uAb*.1;c.r=T(u+d).r;c.b=T(u-d).b;}
 float cc=0.;if(uF.y>0.){cc=coc(z);float j=ign(gl_FragCoord.xy)*6.28;vec3 a=c;float w=1.;for(int i=0;i<DT;i++){float r=sqrt((float(i)+.5)/float(DT)),t=j+float(i)*2.39996;vec2 d=vec2(cos(t),sin(t)*asp)*r*uF.w;float zz=lz(raw(u+d));float k=coc(zz);k=zz<z-.1?k:min(k,cc);float m=smoothstep(r-.15,r+.08,k);a+=T(u+d)*m;w+=m;}c=a/w;}
 vec3 n1=T(u+vec2(uPx.x,0.)),n2=T(u-vec2(uPx.x,0.)),n3=T(u+vec2(0.,uPx.y)),n4=T(u-vec2(0.,uPx.y));vec3 mn=min(c,min(min(n1,n2),min(n3,n4))),mx=max(c,max(max(n1,n2),max(n3,n4)));c=mix(clamp(c+(c*4.-n1-n2-n3-n4)*uE.x,mn*.92,mx*1.06),c,smoothstep(0.,.15,cc));
 c=c/max(1.-max(c.r,max(c.g,c.b))*.6,1e-3);c+=textureLod(uB,u,0.).rgb*uG.y;c*=uG.x;float vg=smoothstep(.95,.2,length(q*vec2(1.05,.95)));c*=mix(1.,vg,uG.z);
 c=agx(c);
 float l=dot(c,vec3(.3,.6,.1));c=mix(c,uHit.rgb*(.35+l),clamp(length(uHit.rgb)>0.?uE.w*smoothstep(.1,.6,length(q)):0.,0.,1.));
 float g=fract(sin(dot(gl_FragCoord.xy+fract(uTime)*vec2(61.,37.),vec2(12.9898,78.233)))*43758.5453)-.5;c+=g*uG.w*(1.-.5*l);c+=(ign(gl_FragCoord.xy+3.)-.5)/255.;c=mix(c,uFadeC,uFade);o=vec4(c,1.);}`, { ...D, uC: S(null), uB: S(null), uVo: S(null), uG: S(new V4(1, .06, .5, .02)), uK: S(new V4(1.1, 1, 0, 0)), uF: S(new V4(20, 0, 0, .012)), uE: S(new V4(.25, 0, 0, 0)), uLift: S(new V3()), uGain: S(new V3(1, 1, 1)), uTintS: S(new V3(1, 1, 1)), uTime: U.uT, uFade: S(0), uAb: S(0), uFadeC: S(new THREE.Color(0)), uHit: S(new V4(0, 0, 0, 0)) }); this.fin.defines = { DT: 28 };
    this.g = { exposure: 1, bloom: .05, vig: .45, grain: .022, sat: 1.15, con: 1.06, lift: [0, 0, 0], gain: [1, 1, 1], shade: [1, 1, 1], ao: 1, aoR: 1.2, aoK: 1.5, vol: 0, volG: .6, volD: 70, volH: .03, volY: 0, volOut: 1, lampFog: 0, dof: 0, focus: 20, range: 3, blur: .012, ab: 0, sharp: .22 }; this.w = this.h = 0;
  }
  size(w, h) { if (this.w === w && this.h === h && this.ms === Q.msaa) return; this.w = w; this.h = h; this.ms = Q.msaa; for (const t of [this.main, this.a1, this.a2, this.v1, this.v2, this.mid, ...(this.m || [])]) if (t) { t.depthTexture && t.depthTexture.dispose(); t.dispose(); }
    const d = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); this.main = RT(w, h, { samples: Q.msaa, depthBuffer: true, depthTexture: d }); this.a1 = RT(w / 2, h / 2, { minFilter: THREE.LinearFilter }); this.a2 = RT(w / 2, h / 2); this.v1 = RT(w / 3, h / 3); this.v2 = RT(w / 3, h / 3); this.mid = RT(w, h); this.m = []; let a = w / 2, b = h / 2; for (let i = 0; i < 7 && Math.min(a, b) > 6; i++) { this.m.push(RT(a, b)); a /= 2; b /= 2; } }
  draw(scene, cam, sun, out = null) {
    const r = this.r, g = this.g, D = this.D; r.autoClear = false; r.setRenderTarget(this.main); r.setClearColor(0, 1); r.clear(); r.render(scene, cam); D.uD.value = this.main.depthTexture; D.uPI.value.copy(cam.projectionMatrixInverse); D.uPx.value.set(1 / this.w, 1 / this.h); D.uNF.value.set(cam.near, cam.far);
    const ao = Q.ao && g.ao > 0, vol = Q.vol && (g.vol > 0 || g.lampFog > 0); if (ao) { this.ao.uniforms.uA.value.set(g.aoR, g.aoK, cam.projectionMatrix.elements[5] * .5 * (this.h / this.w), .07); blit(r, this.ao, this.a1); const b = this.bl.uniforms; b.uS.value = this.a1.texture; b.uB.value.set(2 / this.w, 0); blit(r, this.bl, this.a2); b.uS.value = this.a2.texture; b.uB.value.set(0, 2 / this.h); blit(r, this.bl, this.a1); }
    if (vol) { const u = this.vol.uniforms, sh = sun && sun.shadow.map; u.uSh.value = sh ? sh.texture : null; if (sh) u.uSM.value.copy(sun.shadow.matrix); u.uCW.value.copy(cam.matrixWorld); u.uCP.value.setFromMatrixPosition(cam.matrixWorld); u.uSC.value.copy(U.uSunC.value); u.uV.value.set(sh ? g.vol * .0022 : 0, g.volG, g.volD, g.volFrom || 0); u.uW.value.set(g.volH, g.volY, g.lampFog * .01, g.volOut); blit(r, this.vol, this.v1); const b = this.vb.uniforms; b.uS.value = this.v1.texture; b.uB.value.set(1.5 / this.v1.width, 0); blit(r, this.vb, this.v2); b.uS.value = this.v2.texture; b.uB.value.set(0, 1.5 / this.v1.height); blit(r, this.vb, this.v1); }
    const c = this.comp.uniforms; c.uC.value = this.main.texture; c.uAO.value = this.a1.texture; c.uVo.value = this.v1.texture; c.uK.value.set(ao ? g.ao : 0, .25, vol ? 1 : 0); blit(r, this.comp, this.mid);
    let src = this.mid; this.m.forEach((t, i) => { const u = this.dn.uniforms; u.uS.value = src.texture; u.uB.value.set(1 / src.width, 1 / src.height); u.uF.value = i ? 0 : 1; blit(r, this.dn, t); src = t; }); for (let i = this.m.length - 1; i > 0; i--) { const u = this.up.uniforms, t = this.m[i]; u.uS.value = t.texture; u.uB.value.set(1 / t.width, 1 / t.height); u.uF.value = .85; blit(r, this.up, this.m[i - 1]); }
    const f = this.fin.uniforms; f.uC.value = this.mid.texture; f.uB.value = this.m[0].texture; f.uVo.value = this.v1.texture; f.uG.value.set(g.exposure, g.bloom * Q.bloom, g.vig, g.grain); f.uK.value.set(g.sat, g.con, 0, 0); f.uF.value.set(g.focus, Q.dof ? g.dof : 0, g.range, g.blur); f.uE.value.x = g.sharp; f.uLift.value.fromArray(g.lift); f.uGain.value.fromArray(g.gain); f.uTintS.value.fromArray(g.shade); f.uAb.value = g.ab; blit(r, this.fin, out); r.setRenderTarget(null); r.autoClear = true;
  }
}
/* what the wet street and still water show back */
export class Mirror {
  constructor(r) { this.r = r; this.t = null; this.cam = new THREE.PerspectiveCamera(); this.hide = []; }
  draw(scene, cam, y, w, h) {
    w = Math.max(64, w * Q.mirror | 0); h = Math.max(64, h * Q.mirror | 0); if (!this.t || this.t.width !== w || this.t.height !== h) { this.t && this.t.dispose(); this.t = RT(w, h, { depthBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); }
    const c = this.cam, R = new M4().set(1, 0, 0, 0, 0, -1, 0, 2 * y, 0, 0, 1, 0, 0, 0, 0, 1); cam.updateMatrixWorld(); c.matrixAutoUpdate = false; c.matrixWorldAutoUpdate = false; const F = new M4().makeScale(1, -1, 1); c.matrixWorld.copy(R).multiply(cam.matrixWorld).multiply(F); c.matrixWorldInverse.copy(c.matrixWorld).invert(); c.near = cam.near; c.far = cam.far; c.projectionMatrix.copy(cam.projectionMatrix);
    const pl = new THREE.Plane(new V3(0, 1, 0), -y + .02).applyMatrix4(c.matrixWorldInverse), q = new V4(), p = c.projectionMatrix.elements, cp = new V4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant); q.x = (Math.sign(cp.x) + p[8]) / p[0]; q.y = (Math.sign(cp.y) + p[9]) / p[5]; q.z = -1; q.w = (1 + p[10]) / p[14]; cp.multiplyScalar(2 / cp.dot(q)); p[2] = cp.x; p[6] = cp.y; p[10] = cp.z + 1; p[14] = cp.w; c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
    U.uMirM.value.copy(new M4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(cam.projectionMatrix).multiply(c.matrixWorldInverse));
    U.uMir.value = null; const vis = this.hide.map(o => o.visible); this.hide.forEach(o => o.visible = false); const r = this.r, sa = r.shadowMap.autoUpdate, a = r.autoClear; r.shadowMap.autoUpdate = false; r.autoClear = true; r.setRenderTarget(this.t); r.setClearColor(0, 1); r.render(scene, c); r.setRenderTarget(null); r.shadowMap.autoUpdate = sa; r.autoClear = a; this.hide.forEach((o, i) => o.visible = vis[i]); U.uMir.value = this.t.texture; U.uMirA.value.x = y;
  }
}

/* ---------- the stage: renderer, sun, sky, lamps, moods, size and quality ---------- */
export const LEVELS = [
  { id: 'low', name: 'Light', note: 'Older laptops and phones', set: { SHB: 4, SHT: 6, msaa: 0, ao: 0, vol: 0, dof: 0, shadow: 1024, grass: .3, mirror: .25 }, max: 1280 },
  { id: 'mid', name: 'Medium', note: 'Most computers', set: { SHB: 4, SHT: 8, msaa: 2, ao: 1, vol: 1, dof: 0, shadow: 2048, grass: .6, mirror: .35 }, max: 1920 },
  { id: 'high', name: 'High', note: 'A gaming graphics card', set: { SHB: 6, SHT: 12, msaa: 4, ao: 1, vol: 1, dof: 1, shadow: 4096, grass: 1, mirror: .5 }, max: 2560 },
  { id: 'ultra', name: '4K Ultra', note: '3840 by 2160, everything on', set: { SHB: 8, SHT: 20, msaa: 4, ao: 1, vol: 1, dof: 1, shadow: 4096, grass: 1, mirror: .6 }, max: 3840 }];
const mixv = (a, b, t) => { if (b === undefined) return a; if (a === undefined) return b; if (typeof a === 'number') return lerp(a, b, t); if (typeof a === 'string') return a[0] === '#' ? '#' + col(a).lerp(col(b), t).getHexString() : t < .5 ? a : b; if (Array.isArray(a)) return a.map((v, i) => mixv(v, b[i], t)); if (typeof a === 'object' && a) { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = mixv(a[k], b[k], t); return o; } return t < .5 ? a : b; };
export const mixMood = mixv;
export class Stage {
  constructor({ canvas, fov = 40, near = .2, far = 900, shadowSpan = 40, shadowFar = 160, store = 'remaster', level } = {}) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: false }); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.info.autoReset = false; this.canvas = r.domElement; this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(fov, 16 / 9, near, far); this.sky = new Sky(r); this.scene.add(this.sky.dome); this.post = new Post(r); this.mirror = new Mirror(r); this.mirrorY = null; this.store = store;
    U.uNoise.value = tex('noise.png'); this.lamps = []; this.focus = new V3(); this.span = shadowSpan; this.sfar = shadowFar; const s = this.sun = new THREE.DirectionalLight(0xffffff, 3); s.castShadow = true; s.shadow.bias = -.0006; s.shadow.normalBias = .035; s.shadow.radius = 26; this.scene.add(s, s.target); this.mood = null; this.dirty = 2; this.ft = 16; this.auto = 1; this.scale = 1;
    let q = level; try { q = q || new URLSearchParams(location.search).get('q') || localStorage.getItem(store + '-look'); } catch (e) { } const soft = /swiftshader|llvmpipe|software/i.test((() => { try { const g = r.getContext(), e = g.getExtension('WEBGL_debug_renderer_info'); return g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER); } catch (e) { return ''; } })()); this.soft = soft; this.setLevel(LEVELS.some(l => l.id === q) ? q : soft ? 'low' : matchMedia('(pointer:coarse)').matches ? 'low' : 'high', true); addEventListener('resize', () => this.resize()); }
  setLevel(id, first) { const l = LEVELS.find(x => x.id === id); this.level = id; Object.assign(Q, l.set); this.maxW = l.max; const s = this.sun.shadow; if (s.mapSize.x !== Q.shadow) { s.mapSize.set(Q.shadow, Q.shadow); if (s.map) { s.map.dispose(); s.map = null; } } if (!first) { try { localStorage.setItem(this.store + '-look', id); } catch (e) { } this.scene.traverse(o => { if (o.material) for (const m of [o.material].flat()) if (m.userData.kit) { const k = m.customProgramCacheKey().replace(/\|\d+\|\d+$/, '') + '|' + Q.SHB + '|' + Q.SHT; m.customProgramCacheKey = () => k; m.needsUpdate = true; } }); } this.auto = 1; this.resize(); this.onlevel && this.onlevel(id); }
  resize(w = innerWidth, h = innerHeight) { const p = Math.min(devicePixelRatio || 1, 4); let W = w * p, H = h * p; const want = this.level === 'ultra' ? Math.max(1, this.maxW / W) : 1, k = Math.min(want, this.maxW / W) * this.auto; this.W = Math.max(64, Math.round(W * k)); this.H = Math.max(36, Math.round(H * k)); this.r.setPixelRatio(1); this.r.setSize(this.W, this.H, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.post.size(this.W, this.H); }
  setMood(m) { this.mood = m; const d = this.dir = new V3(Math.cos(m.el) * Math.sin(m.az), Math.sin(m.el), Math.cos(m.el) * Math.cos(m.az)); U.uSunD.value.copy(d); U.uSunC.value.set(m.sun || '#fff').multiplyScalar(m.power ?? 3); this.sun.color.set(m.sun || '#fff'); this.sun.intensity = m.power ?? 3; const f = m.fog || {}; U.uFogA.value.set(f.d ?? .004, f.h ?? .05, f.y ?? 0, f.from ?? 0); U.uFogC.value.set(f.col || m.sky.hor).multiplyScalar(f.gain ?? 1); U.uFogS.value.set(f.sun || f.col || m.sky.hor).multiplyScalar(f.gain ?? 1); U.uFogP.value = f.p ?? 6; U.uWet.value = m.wet ?? 0; U.uSnow.value = m.snow ?? 0; this.sky.set(m.sky, d, m.disc ?? 30, m.moon || 0); Object.assign(this.post.g, m.film || {}); this.scene.environmentIntensity = m.env ?? 1; this.dirty = Math.max(this.dirty, 1); }
  lamp(x, y, z, c, power = 6, radius = 9, fall = .35, air = true) { const l = { p: new V3(x, y, z), c: col(c), k: power, r: radius, f: air ? fall : -fall, on: true }; this.lamps.push(l); return l; }
  unlamp(l) { const i = this.lamps.indexOf(l); if (i >= 0) this.lamps.splice(i, 1); }
  prep(dt) {
    U.uT.value += dt; const f = this.focus, d = this.dir, s = this.sun, sc = s.shadow.camera, sp = this.span; const tx = sp * 2 / Q.shadow, right = new V3().crossVectors(new V3(0, 1, 0), d).normalize(), up = new V3().crossVectors(d, right), a = Math.round(f.dot(right) / tx) * tx - f.dot(right), b = Math.round(f.dot(up) / tx) * tx - f.dot(up), t = f.clone().addScaledVector(right, a).addScaledVector(up, b); s.target.position.copy(t); s.position.copy(t).addScaledVector(d, this.sfar * .5); s.target.updateMatrixWorld(); if (sc.right !== sp || sc.far !== this.sfar) { sc.left = sc.bottom = -sp; sc.right = sc.top = sp; sc.near = .5; sc.far = this.sfar; sc.updateProjectionMatrix(); }
    const L = this.lamps.filter(l => l.on && l.k > .01).map(l => { l.d = l.p.distanceToSquared(f) - l.r * l.r * 2; return l; }).sort((a, b) => a.d - b.d).slice(0, NL); U.uNL.value = L.length; L.forEach((l, i) => { U.uLP.value[i].set(l.p.x, l.p.y, l.p.z, l.r); U.uLC.value[i].set(l.c.r * l.k, l.c.g * l.k, l.c.b * l.k, l.f); });
    if (this.dirty) { this.sky.env(this.scene); this.dirty--; }
  }
  draw(dt = 0, out = null) { this.r.info.reset(); this.prep(dt); if (this.mirrorY !== null && Q.mirror) this.mirror.draw(this.scene, this.cam, this.mirrorY, this.W, this.H); this.post.draw(this.scene, this.cam, this.sun, out); }
  /* keep it smooth: a little less sharp when the card is behind, back up when it is not */
  pace(ms) { if (this.soft || document.hidden) return; this.ft += (Math.min(ms, 80) - this.ft) * .04; this.pc = (this.pc || 0) + 1; if (this.pc < 90) return; if (this.ft > 21 && this.auto > .5) { this.auto = Math.max(.5, this.auto - .1); this.pc = 0; this.resize(); } else if (this.ft < 12.5 && this.auto < 1 && (this.up_ = (this.up_ || 0) + 1) > 4) { this.auto = Math.min(1, this.auto + .1); this.pc = 0; this.up_ = 0; this.resize(); } if (this.pc) this.pc = 45; }
}
