// Renderer, action-cam post-processing, input, audio and maths shared by every simulator.
import * as THREE from 'three';
export { THREE };

/* ---------- maths ---------- */
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const lerp = (a, b, t) => a + (b - a) * t;
export const ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export const rad = Math.PI / 180, TAU = Math.PI * 2, G9 = 9.81;
export const wrapA = a => { a = (a + Math.PI) % TAU; return (a < 0 ? a + TAU : a) - Math.PI; };
export function rng(seed = 1) { let s = seed * 2654435761 >>> 0 || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; }; }
const PT = new Float32Array(65536); { const r = rng(5); for (let i = 0; i < 65536; i++) PT[i] = r(); }
export function vn(x, y) { // value noise 0..1
  const xi = Math.floor(x), yi = Math.floor(y); let u = x - xi, v = y - yi;
  u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
  const X = xi & 255, Y = (yi & 255) << 8, X1 = xi + 1 & 255, Y1 = (yi + 1 & 255) << 8;
  const a = PT[Y | X], b = PT[Y | X1], c = PT[Y1 | X], d = PT[Y1 | X1];
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function fbm(x, y, o = 4) { let a = .5, t = 0; for (let i = 0; i < o; i++) { t += a * vn(x, y); x = x * 2.03 + 17.3; y = y * 2.03 + 9.1; a *= .5; } return t; }

/* ---------- shared uniforms ---------- */
export const U = {
  uTime: { value: 0 }, uSun: { value: V(.4, .6, .3).normalize() }, uSunCol: { value: V(1, 1, 1) }, uSky: { value: null },
  uFog: { value: new THREE.Vector4(2e-5, 2e-4, 0, 1) }, uFogMul: { value: V(1, 1, 1) }, uFogExt: { value: V(.75, 1, 1.45) }, uFogFlat: { value: new THREE.Vector4(0, 0, 0, 0) },
  uNoise: { value: null }, uCloudSh: { value: new THREE.Vector4(0, .00045, 0, 0) }, uCaus: { value: 0 }, uWaterY: { value: -1e5 }, uAmb: { value: V(.3, .4, .5) }, uSkyRot: { value: 0 }, uFrm: { value: 0 }, uCam: { value: V() }
};
export const FOG_GLSL = `
uniform samplerCube uSky; uniform sampler2D uNoise; uniform vec4 uFog,uFogFlat,uCloudSh; uniform vec3 uFogMul,uFogExt,uSun,uSunCol,uAmb; uniform float uTime,uCaus,uWaterY;
vec4 nzq(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return textureLod(uNoise,(i+f+.5)/256.,0.);}
vec4 nz4(vec2 p){return nzq(p*4.);} vec4 nzm(vec2 p){return nzq(p*30.);}
vec3 fogIt(vec3 c, vec3 wp){
  vec3 d=wp-cameraPosition; float L=length(d); d/=max(L,1e-4);
  float k=uFog.y, q=d.y*k, f=uFog.x*exp(-clamp(k*(cameraPosition.y-uFog.z),-4.,30.));
  f*= abs(q)>1e-6 ? (1.-exp(-clamp(L*q,-20.,60.)))/q : L;
  vec3 T=exp(-min(f,60.)*uFogExt);
  vec3 fc = uFogFlat.a>.5 ? uFogFlat.rgb*(1.+.9*max(d.y,-.6)) : textureLod(uSky,vec3(d.x,max(d.y,.0)+.035,d.z),4.5).rgb*uFogMul;
  float sg=max(dot(d,uSun),0.); fc+= uFogFlat.a>.5?vec3(0.):uSunCol*(.012*pow(sg,6.)+.03*pow(sg,40.))*uFog.w;
  return c*T+fc*(1.-T);
}
float cloudSh(vec3 wp){ if(uCloudSh.x<=0.) return 1.; vec2 p=wp.xz+uSun.xz/max(uSun.y,.15)*(1500.-wp.y); p=p*uCloudSh.y+uTime*.0015;
  float n=textureLod(uNoise,p*.11,0.).r*.0+ (texture(uNoise,p*.031).r*.55+texture(uNoise,p*.063+.3).r*.3+texture(uNoise,p*.13+.7).r*.15);
  return mix(1.,smoothstep(.62,.44,n)*.85+.15,uCloudSh.x);}
float caustic(vec3 wp){ vec2 p=(wp.xz+uSun.xz*(uWaterY-wp.y))*.22; mat2 m=mat2(-2./3.,-1./3.,2./3.,-2./3.)*1.; vec3 k=vec3(p,uTime*.45); float a=1.;
  for(int i=0;i<3;i++){ k.xy=mat2(.8,-.6,.6,.8)*k.xy*1.31; k.z*=1.18; vec3 g=vec3(k.xy+sin(k.yx*1.3+k.z)*.6,k.z); a=min(a,length(.5-fract(g.xy+vec2(sin(k.z*.7),cos(k.z*.6))*.25)));} return pow(a,3.)*22.; }
`;
{ const C = THREE.ShaderChunk; let L = C.lights_fragment_begin; const a = L.indexOf('directionalLight = directionalLights[ i ];'), b = L.indexOf('#pragma unroll_loop_end', a), end = L.lastIndexOf('}', b); const RD = 'RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );';
  const SH = i => `directionalLightShadow = directionalLightShadows[ ${i} ]; float sh${i} = getShadow( directionalShadowMap[ ${i} ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ ${i} ] );`;
  L = L.slice(0, a) + `
  #if UNROLLED_LOOP_INDEX == 0
    directionalLight = directionalLights[ 0 ]; getDirectionalLightInfo( directionalLight, directLight ); directLight.color*=sunShade;
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    if ( receiveShadow ) { ${SH(0)}
      #if NUM_DIR_LIGHT_SHADOWS > 1
      { vec3 cq = abs( vDirectionalShadowCoord[ 0 ].xyz * 2. - 1. ); float ce = smoothstep( .80, .97, max( cq.x, cq.y ) ); if ( ce > 0. ) { ${SH(1)} sh0 = mix( sh0, sh1, ce ); } }
      #endif
      directLight.color *= sh0; sunSh *= sh0; }
    #endif
    ${RD}
  #elif UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS
    directionalLight = directionalLights[ i ]; getDirectionalLightInfo( directionalLight, directLight ); ${RD}
  #endif
  ` + L.slice(end); C.lights_fragment_begin = '#ifndef SUNSHADE\nfloat sunShade=1.;\n#endif\nfloat sunSh=sunShade;\n' + L;
  const P = C.shadowmap_pars_fragment, g0 = P.indexOf('float getShadow('), g1 = P.indexOf('#if NUM_POINT_LIGHT_SHADOWS > 0', g0) > 0 ? P.indexOf('vec2 cubeToUV', g0) : -1; const cut = g1 > 0 ? g1 : P.lastIndexOf('#endif');
  C.shadowmap_pars_fragment = P.slice(0, g0) + `
  uniform float uFrm;
  float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
    vec3 q = shadowCoord.xyz / shadowCoord.w; q.z += shadowBias; if ( q.x < 0. || q.x > 1. || q.y < 0. || q.y > 1. || q.z > 1. ) return 1.;
    vec2 tx = 1. / shadowMapSize; float n = fract( 52.9829189 * fract( dot( gl_FragCoord.xy + 5.588238 * uFrm, vec2( .06711056, .00583715 ) ) ) ) * 6.2831853;
    float b = 0., c = 0.; for ( int i = 0; i < 5; i ++ ) { float r = sqrt( ( float( i ) + .5 ) / 5. ) * 7., a = float( i ) * 2.39996 + n; float z = unpackRGBAToDepth( texture2D( shadowMap, q.xy + vec2( cos( a ), sin( a ) ) * r * tx ) ); if ( z < q.z ) { b += z; c += 1.; } }
    if ( c < .5 ) return 1.; float pen = clamp( ( q.z - b / c ) * shadowRadius, 1.1, 9. ), s = 0.;
    for ( int i = 0; i < 9; i ++ ) { float r = sqrt( ( float( i ) + .5 ) / 9. ) * pen, a = float( i ) * 2.39996 + n; s += step( q.z, unpackRGBAToDepth( texture2D( shadowMap, q.xy + vec2( cos( a ), sin( a ) ) * r * tx ) ) ); }
    return mix( 1., s / 9., shadowIntensity );
  }
  ` + P.slice(cut); }
/* Adds world-space fog, cloud shadows, caustics and custom code to any built-in material. */
export function patch(m, o = {}) {
  m.onBeforeCompile = s => {
    for (const k in U) s.uniforms[k] = U[k];
    for (const k in o.uniforms || {}) s.uniforms[k] = o.uniforms[k];
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vOP; varying vec3 vWN; uniform float uTime;\n' + (o.vs || ''))
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + (o.vn || ''))
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP=position;\n' + (o.vb || ''))
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 wq=vec4(transformed,1.);
        #ifdef USE_INSTANCING
        wq=instanceMatrix*wq;
        #endif
        vWP=(modelMatrix*wq).xyz;
        vec3 wnn=objectNormal;
        #ifdef USE_INSTANCING
        wnn=mat3(instanceMatrix)*wnn;
        #endif
        vWN=normalize(mat3(modelMatrix)*wnn);
        ${o.ve || ''}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vOP; varying vec3 vWN;\n' + FOG_GLSL + (o.fs || ''))
      .replace('#include <map_fragment>', '#include <map_fragment>\n' + (o.fc || ''))
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + (o.fn || ''))
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + (o.fr || ''))
      .replace('#include <lights_fragment_begin>', `float sunShade=cloudSh(vWP)*(uCaus>0.?mix(.7,1.,smoothstep(0.,1.,1.))*(.55+uCaus*caustic(vWP)*smoothstep(-.3,.6,vWN.y)):1.);${o.fl || ''}\n#define SUNSHADE\n#include <lights_fragment_begin>`)
      .replace('#include <opaque_fragment>', (o.fo || '') + '\n#include <opaque_fragment>\ngl_FragColor.rgb=fogIt(gl_FragColor.rgb,vWP);' + (o.fz || ''))
      .replace('#include <tonemapping_fragment>', '').replace('#include <fog_fragment>', '');
    if (o.after) o.after(s);
  };
  m.customProgramCacheKey = () => o.key || (o.key = 'p' + (patch.n = (patch.n || 0) + 1));
  return m;
}
const plainPatch = { key: 'plain' };
export const std = (o = {}) => { const { patch: p, ...r } = o; if (Array.isArray(r.color)) r.color = new THREE.Color().setRGB(...r.color); return patch(new THREE.MeshStandardMaterial({ roughness: .6, metalness: 0, ...r }), p || plainPatch); };
export const phys = (o = {}) => { const { patch: p, ...r } = o; if (Array.isArray(r.color)) r.color = new THREE.Color().setRGB(...r.color); return patch(new THREE.MeshPhysicalMaterial({ roughness: .5, ...r }), p || { key: 'plain' }); };
export const glow = (c, i = 1) => new THREE.ShaderMaterial({ uniforms: { c: { value: Array.isArray(c) ? V(...c).multiplyScalar(i) : V(...new THREE.Color(c).toArray()).multiplyScalar(i) } }, vertexShader: 'void main(){vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\ngl_Position=projectionMatrix*modelViewMatrix*p;}', fragmentShader: 'uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);}' });

/* ---------- textures ---------- */
const TC = {}; export let pending = 0; const waiters = [];
const loadCb = () => { if (--pending <= 0) waiters.splice(0).forEach(f => f()); };
export function tex(name, srgb = false, rep = true) {
  if (TC[name]) return TC[name]; pending++;
  const t = new THREE.Texture(); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8;
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.flipY = false;
  const im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; loadCb(); }; im.onerror = () => { console.warn('texture', name); loadCb(); }; im.src = 'tex/' + name; return TC[name] = t;
}
export const texReady = () => pending <= 0 ? Promise.resolve() : new Promise(r => waiters.push(r));
export const pbr = n => ({ a: tex(n + '_a.jpg', true), n: tex(n + '_n.jpg') });
const HM = {};
export function heightMap(name) { // 16-bit heights + flow mask
  return HM[name] || (HM[name] = new Promise((res, rej) => {
    const im = new Image(); im.onload = () => {
      const N = im.width, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d', { willReadFrequently: true, colorSpace: 'srgb' }); x.drawImage(im, 0, 0);
      const d = x.getImageData(0, 0, N, N).data, h = new Float32Array(N * N), f = new Uint8Array(N * N);
      for (let i = 0; i < N * N; i++) { h[i] = (d[i * 4] * 256 + d[i * 4 + 1]) / 65535; f[i] = d[i * 4 + 2]; }
      const M = N - 1;
      const at = (u, v) => { // cubic B-spline, u,v in texels
        const xi = Math.floor(u), yi = Math.floor(v), a = u - xi, b = v - yi, a2 = a * a, a3 = a2 * a, b2 = b * b, b3 = b2 * b;
        const x0 = (1 - a) ** 3, x1 = 3 * a3 - 6 * a2 + 4, x2 = -3 * a3 + 3 * a2 + 3 * a + 1, x3 = a3, y0 = (1 - b) ** 3, y1 = 3 * b3 - 6 * b2 + 4, y2 = -3 * b3 + 3 * b2 + 3 * b + 1, y3 = b3;
        const i0 = xi - 1 & M, i1 = xi & M, i2 = xi + 1 & M, i3 = xi + 2 & M, j0 = (yi - 1 & M) * N, j1 = (yi & M) * N, j2 = (yi + 1 & M) * N, j3 = (yi + 2 & M) * N;
        return (y0 * (x0 * h[j0 + i0] + x1 * h[j0 + i1] + x2 * h[j0 + i2] + x3 * h[j0 + i3]) + y1 * (x0 * h[j1 + i0] + x1 * h[j1 + i1] + x2 * h[j1 + i2] + x3 * h[j1 + i3]) + y2 * (x0 * h[j2 + i0] + x1 * h[j2 + i1] + x2 * h[j2 + i2] + x3 * h[j2 + i3]) + y3 * (x0 * h[j3 + i0] + x1 * h[j3 + i1] + x2 * h[j3 + i2] + x3 * h[j3 + i3])) / 36;
      };
      res({ N, h, f, at });
    }; im.onerror = rej; im.src = 'map/' + name + '.png';
  }));
}

/* ---------- renderer ---------- */
export const Q = { res: '2160', level: 2, dyn: 1, fish: 1, blur: 1 }; // level 1 performance, 2 high, 3 ultra
export const R = { r: null, scene: null, cam: null, W: 0, H: 0, expo: 1, sat: 1.04, con: 1.05, ae: 1, tint: V(1, 1, 1), drops: 0, wet: 0, bloom: .05, shafts: .5, fish: .72, blur: .30, grain: 1, vig: .20, nearBlur: 1.7, heat: 0, under: 0, flash: V(), flashA: 0, sunVis: 1 };
let rtMain, rtB = [], rtS, rtH = [], rtA = [], rtE, ei = 0, mExp, hi = 0, frm = 0, still = 0, quad, qcam, mDown, mUp, mFinal, mShaft, mAO, mAB, mTAA, prevVP = new THREE.Matrix4(), canvas;
const FS = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const fsm = (f, u) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: FS, fragmentShader: f, depthTest: false, depthWrite: false });
export function initRenderer(cv) {
  canvas = cv; const r = R.r = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance', stencil: false, depth: false });
  r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.SRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.info.autoReset = false; r.setPixelRatio(1);
  U.uNoise.value = tex('noise.png');
  qcam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false;
  mDown = fsm(`varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float first;vec3 s(vec2 o){vec3 c=texture2D(t,vUv+o*px).rgb;if(isnan(c.r+c.g+c.b)||isinf(c.r+c.g+c.b))c=vec3(0.);return first>.5?min(max(c,0.),vec3(60.))/(1.+max(c.r,max(c.g,c.b))*.02):c;}
   void main(){vec3 c=s(vec2(0))*.125;c+=(s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125;c+=(s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.0625;c+=(s(vec2(-2,-2))+s(vec2(2,-2))+s(vec2(-2,2))+s(vec2(2,2)))*.03125;gl_FragColor=vec4(c,1.);}`, { t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } });
  mUp = fsm(`varying vec2 vUv;uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture2D(t,vUv).rgb*.25;c+=(texture2D(t,vUv+vec2(-1,0)*px).rgb+texture2D(t,vUv+vec2(1,0)*px).rgb+texture2D(t,vUv+vec2(0,-1)*px).rgb+texture2D(t,vUv+vec2(0,1)*px).rgb)*.125;c+=(texture2D(t,vUv-px).rgb+texture2D(t,vUv+px).rgb+texture2D(t,vUv+vec2(-1,1)*px).rgb+texture2D(t,vUv+vec2(1,-1)*px).rgb)*.0625;gl_FragColor=vec4(c,1.);}`, { t: { value: null }, px: { value: new THREE.Vector2() } });
  mUp.blending = THREE.CustomBlending; mUp.blendSrc = THREE.OneFactor; mUp.blendDst = THREE.OneFactor; mUp.transparent = true;
  mShaft = fsm(`varying vec2 vUv;uniform sampler2D t,d;uniform vec2 s;void main(){vec2 uv=vUv,st=(s-uv)/28.*.92;vec3 a=vec3(0.);float w=1.;uv+=st*fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5);for(int i=0;i<28;i++){vec2 q=clamp(uv,.002,.998);float k=step(.99999,texture2D(d,q).r);a+=min(texture2D(t,q).rgb,vec3(14.))*k*w*smoothstep(.75,.0,length(q-s));w*=.965;uv+=st;}gl_FragColor=vec4(a/28.,1.);}`, { t: { value: null }, d: { value: null }, s: { value: new THREE.Vector2() } });
  /* eye adaptation: a slow log-average of the frame, like the camera's own auto exposure */
  mExp = fsm(`uniform sampler2D t,p;uniform float k;void main(){float s=0.,w=0.;for(int y=0;y<7;y++)for(int x=0;x<9;x++){vec2 u=(vec2(x,y)+.5)/vec2(9.,7.);vec3 c=min(texture2D(t,u).rgb,vec3(3.));float q=1.-.6*length(u-vec2(.5,.45));float l=dot(c,vec3(.2126,.7152,.0722));s+=log(max(isnan(l)?.01:l,.003))*q;w+=q;}float v=exp(s/w),o=texture2D(p,vec2(.5)).r;gl_FragColor=vec4(mix(isnan(o)?v:o,v,k),0.,0.,1.);}`, { t: { value: null }, p: { value: null }, k: { value: 1 } });
  rtE = [0, 1].map(() => new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false }));
  /* ambient occlusion and short contact shadows from the depth buffer */
  mAO = fsm(`varying vec2 vUv;uniform sampler2D d;uniform mat4 P,iP;uniform vec2 px;uniform float near,far,frm;uniform vec3 sunV;uniform vec4 fogq;
   float lz(vec2 u){float z=texture2D(d,u).r*2.-1.;return 2.*near*far/(far+near-z*(far-near));}
   vec3 vp(vec2 u,float l){vec2 n=u*2.-1.;return vec3((n.x+P[2][0])/P[0][0],(n.y+P[2][1])/P[1][1],-1.)*l;}
   vec2 sn(vec2 u){return (floor(u/px)+.5)*px;}
   void main(){vec2 c0=sn(vUv);float z0=texture2D(d,c0).r;if(z0>=.99999){gl_FragColor=vec4(1.,1.,0.,1.);return;}
    float l=lz(c0);float fd=exp(-l*fogq.x);if(l>1500.||fd<.03){gl_FragColor=vec4(1.,1.,0.,1.);return;}vec3 p=vp(c0,l);vec2 q=px;float a=lz(c0+vec2(q.x,0.)),b=lz(c0-vec2(q.x,0.)),c=lz(c0+vec2(0.,q.y)),e=lz(c0-vec2(0.,q.y));
    vec3 dx=abs(a-l)<abs(l-b)?vp(c0+vec2(q.x,0.),a)-p:p-vp(c0-vec2(q.x,0.),b),dy=abs(c-l)<abs(l-e)?vp(c0+vec2(0.,q.y),c)-p:p-vp(c0-vec2(0.,q.y),e);vec3 n=cross(dx,dy);n/=max(length(n),1e-9);
    float R=clamp(l*.075,.28,14.),sr=R*P[1][1]*.5/l;float rn=fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*frm,vec2(.06711056,.00583715))));float s=0.;vec2 as=vec2(P[0][0]/P[1][1],1.);
    for(int i=0;i<14;i++){float t=(float(i)+rn)/14.;float an=(float(i)+rn)*2.39996*1.+frm*1.7;vec2 u=sn(c0+vec2(cos(an),sin(an))*as*sr*max(t,.03));if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)continue;vec3 v=vp(u,lz(u))-p;float vv=dot(v,v),vn=dot(v,n);float f=max(R*R-vv,0.);s+=f*f*f*max((vn-l*.0022-.004)/(vv+.0004*R*R),0.);}
    float ao=clamp(1.-s*2.3/(R*R*R*R*R*14.)*1.,0.,1.);float cs=0.;
    if(sunV.z>-2.&&dot(n,sunV)>.02){float len=clamp(l*.05,.10,1.6);for(int i=0;i<9;i++){float t=(float(i)+rn)/9.;t=t*t*.9+t*.1;vec3 w=p+n*l*.0015+sunV*len*t;vec4 h=P*vec4(w,1.);vec2 u=h.xy/h.w*.5+.5;if(h.w<=0.||u.x<0.||u.x>1.||u.y<0.||u.y>1.)break;vec2 us=sn(u);vec3 wp=vp(us,lz(us));float dz=dot(p-wp,n)<-l*.0012-.002?-w.z+wp.z:-1.;if(dz>l*.0025+.004&&dz<len*.55+.03){cs=1.-t*.55;break;}}}
    if(!(ao>=0.&&ao<=1.))ao=1.;fd=smoothstep(.03,.12,fd)*fd;gl_FragColor=vec4(mix(1.,ao,fd*(1.-smoothstep(700.,1500.,l))),1.,cs*fd*smoothstep(400.,120.,l),1.);}`, { d: { value: null }, P: { value: new THREE.Matrix4() }, iP: { value: new THREE.Matrix4() }, px: { value: new THREE.Vector2() }, near: { value: .1 }, far: { value: 1e4 }, frm: { value: 0 }, sunV: { value: V() }, fogq: { value: new THREE.Vector4() } });
  mAB = fsm(`varying vec2 vUv;uniform sampler2D t,d;uniform vec2 px;uniform float near,far;float lz(vec2 u){float z=texture2D(d,u).r*2.-1.;return 2.*near*far/(far+near-z*(far-near));}void main(){float l=lz(vUv),w=.004;vec2 s=texture2D(t,vUv).rb*w;for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 u=vUv+vec2(x,y)*px;float k=exp(-abs(lz(u)-l)/(l*.02+.02)*2.);s+=texture2D(t,u).rb*k;w+=k;}s/=max(w,1e-4);gl_FragColor=vec4(s.x,1.,s.y,1.);}`, { t: { value: null }, d: { value: null }, px: { value: new THREE.Vector2() }, near: { value: .1 }, far: { value: 1e4 } });
  /* temporal reconstruction: many jittered frames build one sharp 4K picture */
  mTAA = fsm(`varying vec2 vUv;uniform sampler2D t,d,ao,h;uniform mat4 iVP,pVP;uniform vec2 ires,ores,jit;uniform float near,far,reset,nearB,aoK,csK;uniform vec3 aoT;
   float lz(float z){z=z*2.-1.;return 2.*near*far/(far+near-z*(far-near));}
   vec3 tm(vec3 c){return c/(1.+max(c.r,max(c.g,c.b)));} vec3 itm(vec3 c){return c/max(1.-max(c.r,max(c.g,c.b)),.002);}
   vec3 yc(vec3 c){return vec3(dot(c,vec3(.25,.5,.25)),c.r*.5-c.b*.5,-c.r*.25+c.g*.5-c.b*.25);} vec3 iy(vec3 c){float a=c.x-c.z;return vec3(a+c.y,c.x+c.z,a-c.y);}
   vec3 hs(vec2 u){vec2 p=u*ores,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2,o=w2/w12;vec2 a=(c-1.)/ores,b=(c+o)/ores,e=(c+2.)/ores;vec3 r=texture2D(h,vec2(b.x,a.y)).rgb*w12.x*w0.y+texture2D(h,vec2(a.x,b.y)).rgb*w0.x*w12.y+texture2D(h,b).rgb*w12.x*w12.y+texture2D(h,vec2(e.x,b.y)).rgb*w3.x*w12.y+texture2D(h,vec2(b.x,e.y)).rgb*w12.x*w3.y;return max(r/(w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y),0.);}
   vec3 clipb(vec3 H,vec3 m,vec3 e){vec3 v=H-m,a=abs(v/max(e,vec3(1e-4)));float k=max(a.x,max(a.y,a.z));return k>1.?m+v/k:H;}
   void main(){vec2 U=vUv*ires;ivec2 c0=ivec2(floor(U-jit)),mx=ivec2(ires)-1;vec3 sm=vec3(0.),m1=vec3(0.),m2=vec3(0.),mn=vec3(9.),mxx=vec3(-9.);float sw=0.,bw=0.,cz=2.,K=clamp(ores.x/ires.x,1.,2.);
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 q=clamp(c0+ivec2(x,y),ivec2(0),mx);vec3 c=texelFetch(t,q,0).rgb;if(isnan(c.r+c.g+c.b)||isinf(c.r+c.g+c.b))c=vec3(0.);float z=texelFetch(d,q,0).r;cz=min(cz,z);
      vec4 A=texture2D(ao,(vec2(q)+.5)/ires);float av=mix(1.,A.r,aoK);c*=mix(aoT*(1.-av)+av,vec3(1.),0.);c*=1.-csK*A.b;c=yc(tm(max(c,0.)));vec2 dl=vec2(q)+.5+jit-U;float w=exp(-dot(dl,dl)*2.3*K);sm+=c*w;sw+=w;bw=max(bw,exp(-dot(dl*K,dl*K)*1.6));m1+=c;m2+=c*c;mn=min(mn,c);mxx=max(mxx,c);}
    vec3 cur=sm/max(sw,1e-4);m1/=9.;vec3 sd=sqrt(max(m2/9.-m1*m1,0.));vec4 wp=iVP*vec4(vUv*2.-1.,cz*2.-1.,1.);wp/=wp.w;vec4 pp=pVP*wp;vec2 pu=pp.xy/pp.w*.5+.5;float L=lz(cz);
    vec3 H=yc(tm(hs(pu)));bool att=false;if(L<nearB*1.35){vec3 H2=yc(tm(hs(vUv)));if(length(H2-cur)<length(H-cur)){H=H2;pu=vUv;att=true;}}
    vec2 vel=(pu-vUv)*ores;float sp=length(vel);vec3 e=min(sd*mix(1.6,1.0,clamp(sp*.05,0.,1.))+.004,max(mxx-m1,m1-mn)+.004);vec3 Hc=clipb(H,m1,e);float dv=clamp(length(H-Hc)/(length(e)+.02),0.,1.);
    float a=mix(.075,.16,clamp(sp*.03,0.,1.))*mix(1.,1.6,dv);a=clamp(a*mix(1.,bw*1.5,step(1.01,K)),.012,1.);if(pu.x<0.||pu.x>1.||pu.y<0.||pu.y>1.||reset>.5)a=1.;
    vec3 o=mix(Hc,cur,a);gl_FragColor=vec4(itm(max(iy(o),0.)),1.);}`, { t: { value: null }, d: { value: null }, ao: { value: null }, h: { value: null }, iVP: { value: new THREE.Matrix4() }, pVP: { value: prevVP }, ires: { value: new THREE.Vector2() }, ores: { value: new THREE.Vector2() }, jit: { value: new THREE.Vector2() }, near: { value: .1 }, far: { value: 1e4 }, reset: { value: 1 }, nearB: { value: 1.7 }, aoK: { value: 1 }, csK: { value: .4 }, aoT: { value: V(.03, .025, .02) } });
  mFinal = fsm(`varying vec2 vUv;uniform sampler2D t,b,d,sh;uniform mat4 iVP,pVP;uniform vec2 res;uniform sampler2D ex;uniform float ae;uniform float expo,sat,con,bloom,shafts,fish,blur,grain,vig,time,drops,wet,heat,under,near,far,nearBlur,flashA;uniform vec3 tint,flash;uniform float th;
   float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} vec2 h2(vec2 p){float n=h1(p);return vec2(n,h1(p+n+3.1));}
   vec2 lens(vec2 u){vec2 p=(u-.5)*2.;float a=res.x/res.y;p.x*=a;float m=length(vec2(a,1.));float r=length(p)/m;float q=th*fish;float s=q>.01?tan(r*q)/tan(q)/max(r,1e-4):1.;p*=s;p.x/=a;return p*.5+.5;}
   vec3 dropN(vec2 uv,float sc,float am,float ti){vec2 p=uv*vec2(res.x/res.y,1.)*sc;vec2 id=floor(p);vec2 h=h2(id+floor(ti+h1(id)*7.)*13.);float life=fract(ti+h1(id)*7.);vec2 c=.5+(h-.5)*.6;vec2 g=fract(p)-c;g.y-=0.;g.y*=1.+.3*h.x;g+=.012*sin(g.yx*14.+h*20.);float r=.04+.17*h.x*h.y;float on=step(1.-am,h1(id+7.7+floor(ti+h1(id)*7.)));float m=smoothstep(r,r*.45,length(g))*on*smoothstep(1.,.55,life)*smoothstep(0.,.03,life);return vec3(g/r*length(g)/r*m,m);}
   vec3 aces(vec3 v){mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),o=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);v=a*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);return clamp(o*v,0.,1.);}
   void main(){
    vec2 su=vUv; float dm=0.;
    if(drops>0.){vec3 q=dropN(vUv,5.,drops*.6,time*.35)+dropN(vUv+.37,11.,drops*.75,time*.5);dm=q.z;su+=-q.xy*.055*q.z;}
    if(wet>0.){vec2 w=vec2(sin(vUv.y*9.+time*2.1)+sin(vUv.x*13.-time*1.7+vUv.y*7.),cos(vUv.x*8.-time*1.9)+sin(vUv.y*17.+time*2.3));su+=w*.012*wet;}
    if(heat>0.){su+=vec2(sin(su.y*70.+time*9.)+sin(su.y*31.-time*6.),cos(su.x*50.+time*8.))*.0011*heat;}
    vec2 uv=lens(su); if(under>0.)uv+=vec2(sin(uv.y*12.+time*1.2),cos(uv.x*10.+time))*.0016*under;
    float dz=texture2D(d,uv).r; float lin=2.*near*far/(far+near-(dz*2.-1.)*(far-near));
    vec4 wp=iVP*vec4(uv*2.-1.,dz*2.-1.,1.);wp/=wp.w;vec4 pp=pVP*wp;vec2 vel=(uv-(pp.xy/pp.w*.5+.5))*blur;
    vel*=smoothstep(nearBlur*.8,nearBlur*1.3,lin); float vl=length(vel); vel*=min(1.,.045/max(vl,1e-5));
    float ca=.0011*dot(vUv-.5,vUv-.5)*4.; vec2 cd=(uv-.5)*ca;
    vec3 c=vec3(0.);float j=h1(gl_FragCoord.xy+fract(time)*61.)-.5;
    if(vl<.0006){c=vec3(texture2D(t,uv+cd).r,texture2D(t,uv).g,texture2D(t,uv-cd).b);
      vec2 p=1./res; vec3 n=texture2D(t,uv+vec2(p.x,0.)).rgb+texture2D(t,uv-vec2(p.x,0.)).rgb+texture2D(t,uv+vec2(0.,p.y)).rgb+texture2D(t,uv-vec2(0.,p.y)).rgb; vec3 e=c-n*.25; c=max(c+clamp(e*.45,-.25*c-.02,.25*c+.02),0.);}
    else{float w=0.;for(int i=0;i<10;i++){vec2 q=uv+vel*((float(i)+j+.5)/10.-.5);float ld=texture2D(d,q).r;float ll=2.*near*far/(far+near-(ld*2.-1.)*(far-near));float k=ll<nearBlur&&lin>nearBlur*1.3?.0:1.;c+=min(texture2D(t,q+cd*(float(i)/5.-1.)).rgb,vec3(80.))*k;w+=k;}c/=max(w,1.);}
    if(isnan(c.r+c.g+c.b)||isinf(c.r+c.g+c.b))c=texture2D(b,uv).rgb; c=mix(c,texture2D(b,uv).rgb*.75+c*.25,dm*.16);
    c+=texture2D(b,uv).rgb*bloom+texture2D(sh,uv).rgb*shafts;
    float lm=texture2D(ex,vec2(.5)).r;float ak=clamp(pow(.34/max(lm*expo,.004),.62),.62,2.3);c*=expo*mix(1.,ak,ae)*tint; vec2 vv=(vUv-.5)*vec2(1.,.85); c*=1.-vig*smoothstep(.12,.85,dot(vv,vv)*2.2);
    c=mix(c,flash,flashA);
    c=aces(c*.62);{float l0=dot(c,vec3(.2126,.7152,.0722));c*=mix(1.,pow(max(l0,.0008),-.16),.75*(1.-smoothstep(.0,.42,l0)));} float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,sat); c=(c-.42)*con+.42; c=clamp(c,0.,1.);
    c+= (h1(gl_FragCoord.xy*.731+fract(time*7.13)*91.)-.5)*.013*grain*(1.-l*.6);
    c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)); gl_FragColor=vec4(c,1.);
   }`, { ex: { value: null }, ae: { value: 1 }, t: { value: null }, b: { value: null }, d: { value: null }, sh: { value: null }, iVP: { value: new THREE.Matrix4() }, pVP: { value: prevVP }, res: { value: new THREE.Vector2() }, expo: { value: 1 }, sat: { value: 1 }, con: { value: 1 }, bloom: { value: 0 }, shafts: { value: 0 }, fish: { value: 0 }, blur: { value: 0 }, grain: { value: 1 }, vig: { value: 0 }, time: { value: 0 }, drops: { value: 0 }, wet: { value: 0 }, heat: { value: 0 }, under: { value: 0 }, near: { value: .1 }, far: { value: 1e4 }, nearBlur: { value: 1.7 }, tint: { value: R.tint }, flash: { value: R.flash }, flashA: { value: 0 }, th: { value: 1 } });
  mFinal.toneMapped = false;
}
const hal = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
export function resize(force) {
  const cw = innerWidth, ch = innerHeight, dpr = Math.min(devicePixelRatio || 1, 3); let h = Q.res === 'auto' ? Math.min(Math.max(ch * dpr, 720), I.touch ? 1080 : 1440) : +Q.res; const asp = cw / ch; h = Math.min(h, Q.cap || 4320); if (asp < 1) h = Math.min(h / Math.max(asp, .4) * .75, h * 1.6); h = Math.min(h, Math.sqrt(8.4e6 / asp), 4096 / Math.max(asp, 1)); h = Math.max(180, Math.round(h / 2) * 2);
  const w = Math.round(h * asp / 2) * 2, ss = clamp((Q.ss || (Q.level > 2 ? 1 : Q.level > 1 ? .667 : .5)) * Q.dyn, .3, 1), iw = Math.max(64, Math.round(w * ss / 2) * 2), ih = Math.max(64, Math.round(h * ss / 2) * 2); const o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
  const big = force || w !== R.W || h !== R.H, small = big || iw !== R.iw || ih !== R.ih; if (!small) return; if (big) { R.W = w; R.H = h; R.r.setSize(w, h, false); [rtS, ...rtB, ...rtH].forEach(t => t?.dispose()); rtB = []; let a = w, b = h; for (let i = 0; i < 6; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); rtB.push(new THREE.WebGLRenderTarget(a, b, o)); } rtS = new THREE.WebGLRenderTarget(Math.max(2, w >> 3), Math.max(2, h >> 3), o); rtH = [0, 1].map(() => new THREE.WebGLRenderTarget(w, h, o)); R.cut = 1; if (R.cam) { R.cam.aspect = w / h; R.cam.updateProjectionMatrix(); } }
  R.iw = iw; R.ih = ih; [rtMain, ...rtA].forEach(t => { t?.depthTexture?.dispose(); t?.dispose(); }); const dt = new THREE.DepthTexture(iw, ih, THREE.UnsignedIntType); dt.minFilter = dt.magFilter = THREE.NearestFilter; rtMain = new THREE.WebGLRenderTarget(iw, ih, { ...o, depthBuffer: true, depthTexture: dt, samples: 0 }); const ao = Q.level > 1 ? .5 : .5; rtA = [0, 1].map(() => new THREE.WebGLRenderTarget(Math.max(2, Math.round(iw * ao)), Math.max(2, Math.round(ih * ao)), { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false }));
}
const pass = (m, target) => { quad.material = m; R.r.setRenderTarget(target); R.r.render(quad, qcam); };
const VP = new THREE.Matrix4(), IVP = new THREE.Matrix4(), PJ = new THREE.Matrix4(), PI2 = new THREE.Matrix4(), sv = V();
export function draw(cut) {
  const r = R.r, c = R.cam; c.updateMatrixWorld(); c.matrixWorldInverse.copy(c.matrixWorld).invert(); r.info.reset(); frm = (frm + 1) % 4096; U.uFrm.value = frm % 64; U.uCam.value.copy(c.position); if (cut) R.cut = 1;
  VP.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse); IVP.copy(VP).invert(); const cutNow = R.cut; if (cutNow) { prevVP.copy(VP); R.cut = 0; }
  const n = 8 + Math.round(8 * (R.W / R.iw) ** 2), k = frm % n + 1, jx = hal(k, 2) - .5, jy = hal(k, 3) - .5; PJ.copy(c.projectionMatrix); PI2.copy(c.projectionMatrixInverse); c.projectionMatrix.elements[8] += 2 * jx / R.iw; c.projectionMatrix.elements[9] += 2 * jy / R.ih; c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
  r.setRenderTarget(rtMain); r.autoClear = true; r.render(R.scene, c); r.autoClear = false;
  { const a = mAO.uniforms, flat = U.uFogFlat.value.w > .5; a.d.value = rtMain.depthTexture; a.P.value.copy(c.projectionMatrix); a.px.value.set(1 / R.iw, 1 / R.ih); a.near.value = c.near; a.far.value = c.far; a.frm.value = frm % 64; a.sunV.value.copy(U.uSun.value).transformDirection(c.matrixWorldInverse); if (!R.sunVis || U.uSun.value.y < 0) a.sunV.value.z = -9; a.fogq.value.set(flat ? U.uFog.value.x * 1.4 : U.uFog.value.x * .8, 0, 0, 0); pass(mAO, rtA[0]); const b = mAB.uniforms; b.t.value = rtA[0].texture; b.d.value = rtMain.depthTexture; b.px.value.set(1 / rtA[0].width, 1 / rtA[0].height); b.near.value = c.near; b.far.value = c.far; pass(mAB, rtA[1]); }
  c.projectionMatrix.copy(PJ); c.projectionMatrixInverse.copy(PI2);
  const H0 = rtH[hi], H1 = rtH[hi = 1 - hi]; { const a = mTAA.uniforms; a.t.value = rtMain.texture; a.d.value = rtMain.depthTexture; a.ao.value = rtA[1].texture; a.h.value = H0.texture; a.iVP.value.copy(IVP); a.ires.value.set(R.iw, R.ih); a.ores.value.set(R.W, R.H); a.jit.value.set(jx, jy); a.near.value = c.near; a.far.value = c.far; a.reset.value = cutNow ? 1 : 0; a.nearB.value = R.nearBlur > 50 ? 0 : R.nearBlur; a.aoK.value = R.ao ?? .85; a.csK.value = (R.cs ?? .42) * clamp(R.sunVis); pass(mTAA, H1); }
  let src = H1; rtB.forEach((t, i) => { mDown.uniforms.t.value = src.texture; mDown.uniforms.px.value.set(1 / src.width, 1 / src.height); mDown.uniforms.first.value = i ? 0 : 1; pass(mDown, t); src = t; });
  for (let i = rtB.length - 1; i > 0; i--) { mUp.uniforms.t.value = rtB[i].texture; mUp.uniforms.px.value.set(1.2 / rtB[i].width, 1.2 / rtB[i].height); pass(mUp, rtB[i - 1]); }
  mExp.uniforms.t.value = rtB[4].texture; mExp.uniforms.p.value = rtE[ei].texture; mExp.uniforms.k.value = cutNow ? 1 : .035; ei = 1 - ei; pass(mExp, rtE[ei]);
  sv.copy(U.uSun.value).multiplyScalar(1e4).add(c.position).project(c); let sa = 0; c.getWorldDirection(sv2); if (sv2.dot(U.uSun.value) > 0 && R.shafts > 0) { sa = R.shafts * clamp(1.6 - Math.max(Math.abs(sv.x), Math.abs(sv.y))) * R.sunVis; }
  if (sa > .001) { mShaft.uniforms.t.value = rtB[0].texture; mShaft.uniforms.d.value = rtMain.depthTexture; mShaft.uniforms.s.value.set(sv.x * .5 + .5, sv.y * .5 + .5); pass(mShaft, rtS); }
  const u = mFinal.uniforms; u.t.value = H1.texture; u.b.value = rtB[0].texture; u.d.value = rtMain.depthTexture; u.sh.value = rtS.texture; u.iVP.value.copy(IVP); u.res.value.set(R.W, R.H); u.time.value = U.uTime.value % 100;
  u.shafts.value = sa; u.near.value = c.near; u.far.value = c.far; u.blur.value = R.blur * Q.blur * (R.shut ?? 1) * (Q.level > 1 ? 1 : .8); u.fish.value = R.fish * Q.fish; const t = Math.tan(c.fov * rad / 2); u.th.value = Math.atan(t * Math.hypot(1, R.W / R.H)); u.bloom.value = R.bloom;
  u.ex.value = rtE[ei].texture; for (const k of ['ae', 'expo', 'sat', 'con', 'grain', 'vig', 'drops', 'wet', 'heat', 'under', 'nearBlur', 'flashA']) u[k].value = R[k];
  pass(mFinal, null); prevVP.copy(VP);
}
const sv2 = V();
/* render a scene to an offscreen target (used to bake tree impostors) */
export function bake(scene, cam, w, h) { const t = new THREE.WebGLRenderTarget(w, h, { type: THREE.UnsignedByteType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 4 }); const r = R.r, c = r.getClearColor(new THREE.Color()), a = r.getClearAlpha(); r.setClearColor(0, 0); r.setRenderTarget(t); r.clear(); r.render(scene, cam); r.setRenderTarget(null); r.setClearColor(c, a); return t.texture; }

/* ---------- input ---------- */
export const I = { x: 0, y: 0, rx: 0, ry: 0, a: 0, b: 0, c: 0, pa: 0, pb: 0, pc: 0, pcam: 0, ppause: 0, mx: 0, my: 0, down: 0, touch: matchMedia('(pointer:coarse)').matches, keys: {}, bot: null, look: 0 };
const map = { KeyW: 'u', ArrowUp: 'u', KeyS: 'd', ArrowDown: 'd', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', Space: 'a', ShiftLeft: 'b', ShiftRight: 'b', KeyE: 'c', KeyF: 'c', KeyQ: 'q', KeyC: 'cam', KeyV: 'cam', Escape: 'esc', KeyP: 'esc', KeyR: 'res' };
const K = I.keys; export const T = { x: 0, y: 0, a: 0, b: 0, c: 0 }; const prev = {};
export function initInput(el) {
  addEventListener('keydown', e => { const k = map[e.code]; if (k && I.live) { if (e.target.closest?.('input,select')) return; K[k] = 1; e.preventDefault(); } });
  addEventListener('keyup', e => { const k = map[e.code]; if (k) K[k] = 0; }); addEventListener('blur', () => { for (const k in K) K[k] = 0; });
  el.addEventListener('contextmenu', e => e.preventDefault());
  let lx, ly, id = null;
  el.addEventListener('pointerdown', e => { if (!I.live) return; if (e.pointerType === 'touch') { if (id === null) { id = e.pointerId; lx = e.clientX; ly = e.clientY; } return; } I.down = 1; if (I.look && !document.pointerLockElement) { try { el.requestPointerLock()?.catch?.(() => { }); } catch { I.nolock = 1; } } lx = e.clientX; ly = e.clientY; id = e.pointerId; });
  addEventListener('pointermove', e => { if (document.pointerLockElement) { I.mx += e.movementX; I.my += e.movementY; } else if (e.pointerId === id || I.nolock && I.live && e.pointerType !== 'touch') { if (lx === undefined) { lx = e.clientX; ly = e.clientY; } I.mx += (e.clientX - lx) * 1.6; I.my += (e.clientY - ly) * 1.6; lx = e.clientX; ly = e.clientY; } });
  const up = e => { if (e.pointerId === id) id = null; if (e.pointerType !== 'touch') I.down = 0; }; addEventListener('pointerup', up); addEventListener('pointercancel', up); document.addEventListener('pointerlockerror', () => { I.nolock = 1; }); document.addEventListener('pointerlockchange', () => { if (document.pointerLockElement) I.nolock = 0; });
}
export function pollInput(dt) {
  let x = (K.r ? 1 : 0) - (K.l ? 1 : 0) + T.x, y = (K.u ? 1 : 0) - (K.d ? 1 : 0) + T.y, a = K.a || T.a || (I.down && I.look === 'a'), b = K.b || T.b, c = K.c || T.c || (I.down && I.look === 'c'), cam = K.cam, esc = K.esc, rx = 0, ry = 0;
  let gp = null; try { gp = [...navigator.getGamepads?.() || []].find(g => g?.connected); } catch { }
  if (gp) { const d = v => Math.abs(v) < .12 ? 0 : v; x += d(gp.axes[0]); y -= d(gp.axes[1]); rx = d(gp.axes[2] || 0); ry = d(gp.axes[3] || 0); const B = i => gp.buttons[i]?.value || 0; a = a || B(0) > .5; b = b || B(1) > .5 || B(6) > .3; c = c || B(2) > .5; y += B(7) - 0; cam = cam || B(3) > .5; esc = esc || B(9) > .5; }
  if (I.bot) { const o = I.bot(dt) || {}; x = o.x || 0; y = o.y || 0; a = o.a; b = o.b; c = o.c; I.mx += o.mx || 0; I.my += o.my || 0; }
  const k = I.touch || gp ? 14 : 7; I.x = damp(I.x, clamp(x, -1, 1), k, dt); I.y = damp(I.y, clamp(y, -1, 1), k, dt); if (Math.abs(I.x) < .004) I.x = 0; if (Math.abs(I.y) < .004) I.y = 0; I.ix = clamp(x, -1, 1); I.iy = clamp(y, -1, 1); I.rx = rx; I.ry = ry; I.mx += rx * 900 * dt; I.my += ry * 700 * dt;
  const e = (n, v) => { v = v ? 1 : 0; const p = v && !prev[n]; prev[n] = v; return p ? 1 : 0; };
  I.pa = e('a', a); I.pb = e('b', b); I.pc = e('c', c); I.pcam = e('cam', cam); I.ppause = e('esc', esc); I.pres = e('res', K.res); I.ra = !a && I.a ? 1 : 0; I.a = a ? 1 : 0; I.b = b ? 1 : 0; I.c = c ? 1 : 0; I.q = K.q ? 1 : 0;
}
export const endInput = () => { I.mx = I.my = 0; };

/* ---------- audio: everything is synthesised ---------- */
export const A = {
  on: true, vol: .8, ch: {}, ctx: null,
  init() { if (this.ctx) { this.ctx.resume?.(); return; } try { const c = this.ctx = new (window.AudioContext || webkitAudioContext)(); this.m = c.createGain(); this.m.gain.value = this.on ? this.vol : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination); const n = this.nb = c.createBuffer(1, c.sampleRate * 3, c.sampleRate), d = n.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b = b * .97 + w * .03; d[i] = w * .45 + b * 3.2; } } catch { this.ctx = null; } },
  noise(id, gain, freq, q = .7, type = 'bandpass') { const c = this.ctx; if (!c || !Number.isFinite(gain + freq + q)) return; let n = this.ch[id]; if (!n) { const s = c.createBufferSource(); s.buffer = this.nb; s.loop = true; s.loopStart = 0; const f = c.createBiquadFilter(), g = c.createGain(); g.gain.value = 0; s.connect(f); f.connect(g); g.connect(this.m); s.start(0, Math.random() * 2); n = this.ch[id] = { s: [s], f, g }; } n.f.type = type; const t = c.currentTime; n.f.frequency.setTargetAtTime(clamp(freq, 20, 18000), t, .06); n.f.Q.value = q; n.g.gain.setTargetAtTime(gain, t, .06); },
  engine(id, gain, hz, bright = 900, kind = 0) { const c = this.ctx; if (!c || !Number.isFinite(gain + hz + bright)) return; let n = this.ch[id]; if (!n) { const f = c.createBiquadFilter(), g = c.createGain(), sh = c.createWaveShaper(), cv = new Float32Array(257); for (let i = 0; i < 257; i++) { const x = i / 128 - 1; cv[i] = Math.tanh(x * 2.6); } sh.curve = cv; f.type = 'lowpass'; g.gain.value = 0; const os = [[1, 'sawtooth', .5], [.5, 'square', .32], [1.503, 'sawtooth', .18], [2.01, 'triangle', .22]].map(([r, ty, v]) => { const o = c.createOscillator(), w = c.createGain(); o.type = ty; w.gain.value = v; o.connect(w); w.connect(sh); o.start(); o.r = r; return o; }); sh.connect(f); f.connect(g); g.connect(this.m); n = this.ch[id] = { s: os, f, g }; } const t = c.currentTime; n.s.forEach(o => o.frequency.setTargetAtTime(Math.max(8, hz * o.r * (1 + .012 * Math.sin(t * 31 * o.r))), t, .04)); n.f.frequency.setTargetAtTime(bright, t, .05); n.g.gain.setTargetAtTime(gain, t, .05); },
  hit(v = .6, f = 90, len = .35) { const c = this.ctx; if (!c || !Number.isFinite(v + f + len) || v <= 0) return; const t = c.currentTime, s = c.createBufferSource(); s.buffer = this.nb; const g = c.createGain(), l = c.createBiquadFilter(); l.type = 'lowpass'; l.frequency.setValueAtTime(Math.min(18000, f * 18), t); l.frequency.exponentialRampToValueAtTime(f, t + len); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + len); s.connect(l); l.connect(g); g.connect(this.m); s.start(t, Math.random() * 2, len + .1); },
  tone(f = 880, len = .16, v = .16, type = 'sine', to) { const c = this.ctx; if (!c) return; const t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + len + .05); },
  ding(k = 0) { this.tone(880 * 2 ** (k / 12), .22, .13); this.tone(1320 * 2 ** (k / 12), .3, .08); },
  bad() { this.tone(180, .3, .2, 'sawtooth', 70); },
  stop() { const c = this.ctx; if (!c) return; for (const k in this.ch) { const n = this.ch[k]; n.g.gain.setTargetAtTime(0, c.currentTime, .08); setTimeout(() => n.s.forEach(s => { try { s.stop(); } catch { } }), 500); } this.ch = {}; },
  mute(m) { this.on = !m; if (this.m) this.m.gain.value = m ? 0 : this.vol; }
};
