// Materials: one texture-array surface for the whole foundry, soft fur shells, molten metal and light effects.
// Produced by Jack Orville Rose Jr.
import * as THREE from 'three';
export const U = { time: { value: 0 }, tA: { value: null }, tN: { value: null }, wet: { value: 0 }, grime: { value: 1 }, dim: { value: 1 }, heat: { value: 0 } };
const NL = 14;
async function img(url) { const r = await fetch(url); if (!r.ok) throw Error(url); const b = await r.blob(); return createImageBitmap(b); }
export async function loadTextures(size, aniso, progress) {
  const A = new Uint8Array(size * size * 4 * NL), B = new Uint8Array(size * size * 4 * NL), cv = document.createElement('canvas'); cv.width = cv.height = size; const cx = cv.getContext('2d', { willReadFrequently: true }); let done = 0;
  const px = async f => { const i = await img(new URL(`./assets/tex/${f}.jpg`, location.href).href); cx.drawImage(i, 0, 0, size, size); i.close?.(); return cx.getImageData(0, 0, size, size).data; };
  for (let i = 0; i < NL; i++) { const n = String(i).padStart(2, '0'), a = await px(n + 'a'), c = await px(n + 'm'), b = await px(n + 'n'), o = i * size * size * 4; for (let k = 0; k < size * size * 4; k += 4) { A[o + k] = a[k]; A[o + k + 1] = a[k + 1]; A[o + k + 2] = a[k + 2]; A[o + k + 3] = c[k]; B[o + k] = b[k]; B[o + k + 1] = b[k + 1]; B[o + k + 2] = b[k + 2]; B[o + k + 3] = c[k + 1]; } progress?.(++done / NL); await new Promise(r => setTimeout(r)); }
  const mk = (d, srgb) => { const t = new THREE.DataArrayTexture(d, size, size, NL); t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; t.onUpdate = () => { t.image.data = null; t.onUpdate = null; }; return t; };
  U.tA.value?.dispose(); U.tN.value?.dispose(); U.tA.value = mk(A, true); U.tN.value = mk(B, false);
}
const VH = `attribute float aLayer; attribute vec3 aTint; attribute vec2 aScroll; varying float vLayer; varying vec3 vTint; varying vec2 vUvm; varying vec3 vW; uniform float uTime;\n`;
const FH = `precision highp sampler2DArray; uniform sampler2DArray tA; uniform sampler2DArray tN; uniform float uWet, uDim, uHeat; varying float vLayer; varying vec3 vTint; varying vec2 vUvm; varying vec3 vW; vec4 gA; vec4 gN; float gMac;
vec3 pertN(vec3 eye, vec3 N, vec2 uv, vec3 m, float fd){ vec3 q0=dFdx(eye), q1=dFdy(eye); vec2 s0=dFdx(uv), s1=dFdy(uv); vec3 q1p=cross(q1,N), q0p=cross(N,q0); vec3 T=q1p*s0.x+q0p*s1.x, B=q1p*s0.y+q0p*s1.y; float d=max(dot(T,T),dot(B,B)); float s=d==0.?0.:inversesqrt(d); return normalize(T*(m.x*s)+B*(m.y*s)+N*m.z); }\n`;
function patch(m, world) {
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { tA: U.tA, tN: U.tN, uTime: U.time, uWet: U.wet, uDim: U.dim, uHeat: U.heat });
    s.vertexShader = VH + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\nvLayer=aLayer; vTint=aTint; vUvm=uv+aScroll*uTime;\n#ifdef USE_INSTANCING\n vW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;\n#else\n vW=(modelMatrix*vec4(position,1.)).xyz;\n#endif\n`);
    s.fragmentShader = FH + s.fragmentShader
      .replace('#include <map_fragment>', `float ly=floor(vLayer+.5); gA=texture(tA,vec3(vUvm,ly)); gN=texture(tN,vec3(vUvm,ly)); gMac=${world ? `texture(tA,vec3(vW.xz*.083+vW.y*.05,0.)).g*1.6+texture(tA,vec3(vW.zx*.031,6.)).r*.35` : '.85'};
      vec3 tint=mix(vTint,mix(vec3(1.),vTint,${world ? '.85' : '.4'}),gA.a); diffuseColor.rgb*=gA.rgb*tint*mix(1.,clamp(gMac+.35,.55,1.3),${world ? '.75' : '0.'});`)
      .replace('#include <roughnessmap_fragment>', `float wetm=uWet*smoothstep(.42,.25,gMac*.5)*smoothstep(.3,.9,normalize(vW-vW+vec3(0.,1.,0.)).y); float roughnessFactor=mix(gN.b,.2,wetm*.85); diffuseColor.rgb*=1.-wetm*.45;`)
      .replace('#include <metalnessmap_fragment>', `float metalnessFactor=gA.a*(1.-wetm*.5);`)
      .replace('#include <normal_fragment_maps>', `vec3 mn=vec3(gN.xy*2.-1.,0.); mn.y=-mn.y; mn.xy*=(1.-wetm*.7); mn.z=sqrt(max(.05,1.-dot(mn.xy,mn.xy))); normal=pertN(-vViewPosition,normal,vUvm,mn,faceDirection);`)
      .replace('#include <aomap_fragment>', `float aoT=mix(1.,gN.a,.9); reflectedLight.indirectDiffuse*=aoT*uDim; reflectedLight.indirectSpecular*=aoT*mix(.6,1.,aoT)*uDim; reflectedLight.directDiffuse*=mix(.75,1.,aoT);${world ? '' : 'float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.2); reflectedLight.indirectDiffuse*=1.55; reflectedLight.indirectDiffuse+=(diffuseColor.rgb*.35+.05)*fr*(1.+uDim)*.9;'}`);
  }; m.customProgramCacheKey = () => 'uber' + (world ? 1 : 0); return m;
}
export const M = {};
export function makeMaterials() {
  M.world = patch(new THREE.MeshStandardMaterial({ envMapIntensity: 1 }), true); M.prop = patch(new THREE.MeshStandardMaterial(), false); M.propFlash = patch(new THREE.MeshStandardMaterial({ emissive: new THREE.Color(.3, .19, .12) }), false);
  M.glow = c => new THREE.MeshBasicMaterial({ color: new THREE.Color(c) });
  M.shadowOnly = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  M.molten = new THREE.ShaderMaterial({ uniforms: { uTime: U.time, hot: { value: 1 }, warn: { value: 0 } }, vertexShader: `varying vec3 vW; varying float vA; attribute float aHot; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vA=aHot; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `varying vec3 vW; varying float vA; uniform float uTime,hot,warn; float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}
    void main(){ vec2 p=vW.xz*1.5; float t=uTime*.22; vec2 q=vec2(fb(p+t),fb(p-t*.8+4.)); float f=fb(p*1.3+q*2.2+vec2(t*.6,0.)); float cr=smoothstep(.36,.62,f); float H=hot; float k=mix(smoothstep(.55,.35,f)*.0+.02,1.,H); vec3 crust=mix(vec3(.035,.03,.032),vec3(.10,.085,.08),fb(p*5.)); vec3 lava=mix(vec3(1.3,.10,.008),vec3(2.7,.95,.14),smoothstep(.45,.8,f+q.x*.25)); float vein=smoothstep(.055,.0,abs(f-.47)); vec3 hc=mix(crust*1.5+vec3(.5,.04,0.)*.5,lava,smoothstep(.30,.5,f)); vec3 cc=crust+vein*vec3(.85,.14,.02)*(.35+warn*3.)+warn*vec3(.6,.12,.02)*(.5+.5*sin(uTime*22.)); gl_FragColor=vec4(mix(cc,hc,H),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }` });
}
// ---- soft plush fabric. Shells are drawn as instances pushed along the normal.
const FURV = `attribute vec3 aCol; attribute float aFur; varying vec3 vCol; varying vec3 vB; varying float vS; varying float vFur; uniform float uLen; uniform float uLayers; uniform vec3 uBend;\n`;
export function furMaterial(shell, o = {}) {
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 }); const u = { uLen: { value: o.len ?? .03 }, uLayers: { value: o.layers || 10 }, uBend: { value: new THREE.Vector3(0, -.35, 0) }, uDen: { value: o.den || 95 }, uFlash: { value: 0 }, uDim: U.dim }; m.userData.u = u;
  m.onBeforeCompile = s => { Object.assign(s.uniforms, u);
    s.vertexShader = FURV + s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed=position; vCol=aCol; vB=position; vFur=aFur; vS=${shell ? '(float(gl_InstanceID)+1.)/uLayers' : '0.'}; transformed+=(normal+uBend*vS*vS*.6)*uLen*aFur*vS;`);
    s.fragmentShader = `varying vec3 vCol; varying vec3 vB; varying float vS; varying float vFur; uniform float uDen,uFlash,uDim; vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
    float nz(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mix(mix(mix(h3(i).x,h3(i+vec3(1,0,0)).x,f.x),mix(h3(i+vec3(0,1,0)).x,h3(i+vec3(1,1,0)).x,f.x),f.y),mix(mix(h3(i+vec3(0,0,1)).x,h3(i+vec3(1,0,1)).x,f.x),mix(h3(i+vec3(0,1,1)).x,h3(i+vec3(1,1,1)).x,f.x),f.y),f.z);return a;}\n` + s.fragmentShader
      .replace('#include <map_fragment>', shell ? `float clump=nz(vB*22.); vec3 q=vB*uDen+(clump-.5)*vS*2.2; vec3 c=floor(q); float bd=9.; vec3 bh=vec3(0.); for(int x=0;x<2;x++)for(int y=0;y<2;y++)for(int z=0;z<2;z++){ vec3 o=c+vec3(x,y,z)-step(fract(q),vec3(.5)); vec3 h=h3(o); float d=length(q-o-.25-h*.5); if(d<bd){bd=d;bh=h;} } if(vFur<.05) discard; float ln=.55+.45*bh.x+.25*(clump-.5); if(vS>ln||bd>.62*(1.-vS/ln*.72)) discard;
        diffuseColor.rgb=vCol*(.42+.72*vS)*(.86+.28*bh.y)*(.9+.2*clump);` : `float cl=nz(vB*22.); diffuseColor.rgb=vCol*mix(.92+.16*nz(vB*260.),.42*(.8+.4*cl),clamp(vFur*2.,0.,1.));`)
      .replace('#include <aomap_fragment>', `float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.5); reflectedLight.indirectDiffuse*=uDim; reflectedLight.indirectDiffuse+=diffuseColor.rgb*fr*.9*(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse*.5)*3.; totalEmissiveRadiance+=vec3(1.,.5,.4)*uFlash;`);
  }; m.customProgramCacheKey = () => 'fur' + (shell ? 1 : 0); return m;
}
export const glass = new THREE.MeshPhysicalMaterial({ color: '#120d0b', roughness: .06, metalness: 0, clearcoat: 1, clearcoatRoughness: .03 });
