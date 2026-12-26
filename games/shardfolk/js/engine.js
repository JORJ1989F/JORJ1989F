// Shardfolk: rendering core. Produced by Jack Orville Rose Jr.
import * as THREE from '../vendor/three.js';
export { THREE };
export const V3 = THREE.Vector3, V2 = THREE.Vector2, C3 = THREE.Color, M4 = THREE.Matrix4, QT = THREE.Quaternion;
export const PI = Math.PI, TAU = PI * 2;
export const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const damp = (a, b, k, dt) => lerp(b, a, Math.exp(-k * dt));
export const wrap = (x, n) => ((x % n) + n) % n;
export const wrapPi = a => wrap(a + PI, TAU) - PI;
export function rng(seed) { let s = seed >>> 0 || 1; const f = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  f.r = (a, b) => a + (b - a) * f(); f.i = n => f() * n | 0; f.pick = a => a[f() * a.length | 0]; f.sign = () => f() < .5 ? -1 : 1; return f; }

// ---------- settings ----------
const KEY = 'shardfolk.v1';
export const save = (() => { let d = {}; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {} return Object.assign({ res: 'auto', music: .7, sfx: .8, best: {}, cups: {}, climbs: {}, shake: 1 }, d); })();
export const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} };
const qs = new URLSearchParams(location.search);
export const SHOT = qs.has('shot'), LITE = qs.has('lite') && !SHOT;           // used by the test runner, which has no graphics card
export const LIGHT = LITE || (!SHOT && (save.detail || (matchMedia('(pointer: coarse)').matches ? 'light' : 'full')) === 'light'); // lighter scenery for smaller machines
export const RES = { auto: 0, '720p': 720, '1080p': 1080, '1440p': 1440, '4K': 2160 };

// ---------- renderer ----------
export const canvas = document.getElementById('view');
export const R = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: LITE || SHOT });
R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping;
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.autoClear = false; R.info.autoReset = false;
export const ANISO = Math.min(LITE ? 2 : 12, R.capabilities.getMaxAnisotropy());
export const TOUCH = matchMedia('(pointer: coarse)').matches;

// ---------- shared shader values: every material reads these ----------
export const U = { uT: { value: 0 }, uSun: { value: new V3(0, 1, 0) }, uSunC: { value: new C3(1, 1, 1) }, uFogC: { value: new C3() }, uFogS: { value: new C3() }, uFog: { value: new THREE.Vector4(.001, 0, .05, 0) }, uNoise: { value: null }, uWind: { value: .5 } };

// tileable noise: 2D for shaders, 3D for clouds
function valueNoise(n, per, seed) { const r = rng(seed), g = new Float32Array(per * per * per); for (let i = 0; i < g.length; i++) g[i] = r(); const s = t => t * t * (3 - 2 * t);
  return (x, y, z) => { x *= per / n; y *= per / n; z *= per / n; const xi = x | 0, yi = y | 0, zi = z | 0, fx = s(x - xi), fy = s(y - yi), fz = s(z - zi), a = xi % per, b = (xi + 1) % per, c = yi % per * per, d = (yi + 1) % per * per, e = zi % per * per * per, f = (zi + 1) % per * per * per;
    return lerp(lerp(lerp(g[a + c + e], g[b + c + e], fx), lerp(g[a + d + e], g[b + d + e], fx), fy), lerp(lerp(g[a + c + f], g[b + c + f], fx), lerp(g[a + d + f], g[b + d + f], fx), fy), fz); }; }
{ const n = 256, d = new Uint8Array(n * n * 4), L = [];
  for (let c = 0; c < 4; c++) L.push([4, 8, 16, 32, 64].map((p, i) => [valueNoise(n, p, 71 + c * 13 + i), .5 ** (i + 1)]));
  for (let y = 0, k = 0; y < n; y++) for (let x = 0; x < n; x++) for (let c = 0; c < 4; c++) { let v = 0; for (const [f, a] of L[c]) v += f(x, y, 0) * a; d[k++] = clamp((v / .97 - .5) * 1.7 + .5) * 255; }
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; U.uNoise.value = t; }
export const noise3D = (() => { const n = 48, d = new Uint8Array(n * n * n), L = [4, 8, 16].map((p, i) => [valueNoise(n, p, 5 + i), .5 ** i / 1.75]); let k = 0;
  for (let z = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let v = 0; for (const [f, a] of L) v += f(x, y, z) * a; d[k++] = clamp((v - .5) * 1.9 + .5) * 255; }
  const t = new THREE.Data3DTexture(d, n, n, n); t.format = THREE.RedFormat; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t; })();

// ---------- material patches ----------
const FOG = `{ vec3 fd=vWP-cameraPosition; float dist=length(fd); fd/=max(dist,.001); float k=uFog.z, dy=fd.y*dist*k;
 float hi=exp(-clamp(k*(cameraPosition.y-uFog.y),-3.,20.))*(abs(dy)>.001?(1.-exp(-clamp(dy,-12.,20.)))/dy:1.);
 float f=1.-exp(-dist*(uFog.x+uFog.w*hi)); vec3 fc=mix(uFogC,uFogS,pow(max(dot(fd,uSun),0.),5.)); gl_FragColor.rgb=mix(gl_FragColor.rgb,fc,clamp(f,0.,1.)); }`;
export const GL_PARS = `uniform float uT; uniform vec3 uSun; uniform vec3 uSunC; uniform vec3 uFogC; uniform vec3 uFogS; uniform vec4 uFog; uniform sampler2D uNoise; uniform float uWind;
varying vec3 vWP; varying vec3 vOP; varying vec3 vWN;
float h11(float p){p=fract(p*.1031);p*=p+33.33;return fract(p*(p+p));} float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}`;
export function fx(m, o = {}) {
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U, o.u || {});
    let v = s.vertexShader, f = s.fragmentShader; const r = (t, a, b) => t.includes(a) ? t.replace(a, b) : t;
    v = r(v, '#include <common>', '#include <common>\n' + GL_PARS + (o.vp || ''));
    v = r(v, '#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + (o.vn || ''));
    v = r(v, '#include <begin_vertex>', '#include <begin_vertex>\nvOP=position;\n' + (o.vb || ''));
    v = r(v, '#include <fog_vertex>', 'vWP=cameraPosition+mvPosition.xyz*mat3(viewMatrix);' + (m.isMeshBasicMaterial ? '' : ' vWN=normalize(transformedNormal*mat3(viewMatrix));') + '\n' + (o.ve || ''));
    f = r(f, '#include <common>', '#include <common>\n' + GL_PARS + (o.fp || ''));
    f = r(f, '#include <map_fragment>', '#include <map_fragment>\n' + (o.fc || ''));
    f = r(f, '#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + (o.fr || ''));
    f = r(f, '#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n' + (o.fm || ''));
    f = r(f, '#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + (o.fn || ''));
    f = r(f, '#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + (o.fe || ''));
    f = r(f, '#include <aomap_fragment>', '#include <aomap_fragment>\n' + (o.fa || ''));
    f = r(f, '#include <fog_fragment>', o.nofog ? '' : FOG);
    s.vertexShader = v; s.fragmentShader = f; };
  const key = [o.vp, o.vn, o.vb, o.ve, o.fp, o.fc, o.fr, o.fm, o.fn, o.fe, o.fa, o.nofog].join('|'); m.customProgramCacheKey = () => key; return m; }

// ---------- textures ----------
const imgs = {};
export const img = src => imgs[src] ??= new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('Could not load ' + src)); i.src = src; });
const texs = {};
export async function tex(src, { srgb = true, rep = true, aniso = ANISO } = {}) { if (texs[src]) return texs[src]; const t = new THREE.Texture(await img(src)); if (srgb) t.colorSpace = THREE.SRGBColorSpace; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; t.needsUpdate = true; return texs[src] = t; }
// surfaces are packed into two texture arrays, so one shader can blend any of them
let arrays = null;
export async function surfaces(names) { names = [...new Set(names)]; const S = LIGHT ? 512 : 1024, cv = document.createElement('canvas'); cv.width = cv.height = S; const cx = cv.getContext('2d', { willReadFrequently: true });
  const pics = await Promise.all(names.flatMap(n => [img(`tex/${n}_c.webp`), img(`tex/${n}_n.webp`)]));
  const mk = off => { const d = new Uint8Array(S * S * 4 * names.length); names.forEach((n, i) => { cx.drawImage(pics[i * 2 + off], 0, 0, S, S); d.set(cx.getImageData(0, 0, S, S).data, i * S * S * 4); }); const t = new THREE.DataArrayTexture(d, S, S, names.length); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = ANISO; if (!off) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
  if (arrays) { arrays.c.dispose(); arrays.n.dispose(); }
  arrays = { c: mk(0), n: mk(1), id: n => { const i = names.indexOf(n); if (i < 0) throw new Error('Surface not loaded: ' + n); return i; } }; return arrays; }

// ---------- post processing ----------
const FS = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))); quad.frustumCulled = false;
const QV = `varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`;
const pass = (f, u) => new THREE.ShaderMaterial({ vertexShader: QV, fragmentShader: `varying vec2 v; precision highp float;\n` + f, uniforms: u, depthTest: false, depthWrite: false });
export function blit(m, rt) { quad.material = m; R.setRenderTarget(rt); R.render(quad, FS); }
const rt = (w, h, o = {}) => new THREE.WebGLRenderTarget(Math.max(1, w | 0), Math.max(1, h | 0), Object.assign({ type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }, o));
const mDown = pass(`uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ vec3 c=texture2D(t,v+o*px).rgb; if(first>.5){ c=min(c,vec3(30.)); float l=max(c.r,max(c.g,c.b)); c*=1./(1.+l*.12); c*=smoothstep(.55,1.9,l);} return c; }
void main(){ vec3 c=s(vec2(0.))*.125; c+=(s(vec2(-2,-2))+s(vec2(2,-2))+s(vec2(-2,2))+s(vec2(2,2)))*.03125; c+=(s(vec2(0,-2))+s(vec2(0,2))+s(vec2(-2,0))+s(vec2(2,0)))*.0625; c+=(s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125; gl_FragColor=vec4(max(c,0.),1.); }`, { t: { value: null }, px: { value: new V2() }, first: { value: 0 } });
const mUp = pass(`uniform sampler2D t; uniform sampler2D b; uniform vec2 px; uniform float k; void main(){ vec3 c=texture2D(t,v).rgb*4.; c+=(texture2D(t,v+px*vec2(1,0)).rgb+texture2D(t,v-px*vec2(1,0)).rgb+texture2D(t,v+px*vec2(0,1)).rgb+texture2D(t,v-px*vec2(0,1)).rgb)*2.; c+=texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+px*vec2(1,-1)).rgb+texture2D(t,v+px*vec2(-1,1)).rgb; gl_FragColor=vec4(texture2D(b,v).rgb+c/16.*k,1.); }`, { t: { value: null }, b: { value: null }, px: { value: new V2() }, k: { value: .85 } });
const mAO = pass(`uniform sampler2D d; uniform vec2 px; uniform vec2 nf; uniform vec2 pr; uniform vec4 vp; float z(vec2 u){ float x=texture2D(d,u).r; return nf.x*nf.y/(nf.y-x*(nf.y-nf.x)); }
vec3 P(vec2 u){ vec2 q=(u-vp.xy)/vp.zw; return vec3((q*2.-1.)*pr,-1.)*z(u); }
void main(){ vec3 p=P(v); if(-p.z>nf.y*.35){ gl_FragColor=vec4(1.); return; } vec3 dx1=P(v+vec2(px.x,0.))-p, dx2=p-P(v-vec2(px.x,0.)), dy1=P(v+vec2(0.,px.y))-p, dy2=p-P(v-vec2(0.,px.y)); vec3 n=normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2,abs(dy1.z)<abs(dy2.z)?dy1:dy2));
float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832, o=0.; float rad=clamp(.9/(-p.z),.004,.09); for(int i=0;i<10;i++){ float f=(float(i)+.5)/10.; float th=a+float(i)*2.39996; vec2 q=v+vec2(cos(th),sin(th)*vp.z/vp.w*(px.y/px.x)*0.+sin(th)*1.6)*rad*f*vp.zw; vec3 s=P(q)-p; float l=length(s); o+=max(0.,dot(n,s)/max(l,.001)-.12)*smoothstep(2.4,.2,l); }
gl_FragColor=vec4(vec3(clamp(1.-o/10.*2.3,0.,1.)),1.); }`, { d: { value: null }, px: { value: new V2() }, nf: { value: new V2() }, pr: { value: new V2() }, vp: { value: new THREE.Vector4(0, 0, 1, 1) } });
const mAOb = pass(`uniform sampler2D t; uniform vec2 px; void main(){ float s=0.; for(int x=-1;x<=2;x++) for(int y=-1;y<=2;y++) s+=texture2D(t,v+(vec2(x,y)-.5)*px).r; gl_FragColor=vec4(s/16.); }`, { t: { value: null }, px: { value: new V2() } });
export const LOOK = { exposure: { value: 1 }, bloom: { value: .16 }, sat: { value: 1.06 }, tintLo: { value: new C3(1, 1, 1) }, tintHi: { value: new C3(1, 1, 1) }, contrast: { value: 1.05 }, vig: { value: .28 }, rush: { value: 0 }, flash: { value: new THREE.Vector4(1, 1, 1, 0) }, fade: { value: 0 }, far: { value: new THREE.Vector4(0, 1, 0, 0) } };
const mOut = pass(`uniform sampler2D t,b,ao,dep; uniform vec2 sz; uniform vec4 far; uniform vec2 nf; uniform float exposure,bloom,sat,contrast,vig,rush,fade,time,useAO; uniform vec3 tintLo,tintHi; uniform vec4 flash;
vec3 aces(vec3 x){ const mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777), c=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=a*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081); return clamp(c*x,0.,1.); }
void main(){ vec2 c=v-.5; vec3 h; if(rush>.01){ h=vec3(0.); float w=0.; for(int i=0;i<8;i++){ float k=1.-rush*.055*float(i)/7.*smoothstep(.08,.5,length(c)); h+=texture2D(t,.5+c*k).rgb; } h/=8.; } else h=texture2D(t,v).rgb;
 if(far.z>0.){ float z=nf.x*nf.y/(nf.y-texture2D(dep,v).r*(nf.y-nf.x)); float k=smoothstep(far.x,far.y,z); if(k>.01){ vec3 s=h; float R=far.w*k*sz.y/1080.; for(int i=0;i<12;i++){ float a=float(i)*2.39996, q=sqrt((float(i)+.5)/12.)*R; vec2 o=v+vec2(cos(a),sin(a))*q/sz; float z2=nf.x*nf.y/(nf.y-texture2D(dep,o).r*(nf.y-nf.x)); s+=z2<far.x?h:min(texture2D(t,o).rgb,vec3(14.)); } h=mix(h,s/13.,k); float g=dot(h,vec3(.2126,.7152,.0722)); h=mix(h,mix(vec3(g),h,.8)*(1.-far.z),k); } }
 float l0=dot(h,vec3(.2126,.7152,.0722)); if(useAO>.5) h*=mix(1.,texture2D(ao,v).r,.85*(1.-smoothstep(1.2,3.5,l0))); h+=texture2D(b,v).rgb*bloom; h*=exposure*(1.-vig*dot(c,c)*1.7);
 h=aces(h*1.55); float l=dot(h,vec3(.2126,.7152,.0722)); h=mix(vec3(l),h,sat); h*=mix(tintLo,tintHi,smoothstep(.05,.75,l)); h=(h-.5)*contrast+.5; h=clamp(h,0.,1.); h=mix(h,flash.rgb,flash.a); h*=1.-fade;
 h=mix(1.055*pow(h,vec3(1./2.4))-.055,12.92*h,step(h,vec3(.0031308))); float n=fract(sin(dot(gl_FragCoord.xy+time,vec2(12.9898,78.233)))*43758.5453); gl_FragColor=vec4(h+(n-.5)/200.,1.); }`,
  Object.assign({ t: { value: null }, b: { value: null }, ao: { value: null }, dep: { value: null }, nf: { value: new V2(1, 100) }, sz: { value: new V2() }, time: { value: 0 }, useAO: { value: 1 } }, LOOK));
let main, chain = [], ups = [], ao, ao2, W = 0, H = 0;
export const size = () => ({ W, H, aspect: innerWidth / innerHeight });
function build(w, h) { if (w === W && h === H) return; W = w; H = h; for (const t of [main, ao, ao2, ...chain, ...ups]) t && (t.depthTexture?.dispose(), t.dispose()); R.setSize(w, h, false);
  const dt = new THREE.DepthTexture(w, h); dt.type = THREE.UnsignedIntType; main = rt(w, h, { samples: LITE ? 2 : (h > 1500 ? 2 : 4), depthBuffer: true, depthTexture: dt }); chain = []; ups = []; for (let i = 1; i < 7; i++) chain.push(rt(w >> i, h >> i)); for (let i = 1; i < 6; i++) ups.push(rt(w >> i, h >> i)); const o = { type: THREE.UnsignedByteType }; ao = rt(w >> 1, h >> 1, o); ao2 = rt(w >> 1, h >> 1, o); }
// automatic resolution: climbs toward 4K on a fast machine and steps down when frames run long
const STEPS = [600, 720, 900, 1080, 1260, 1440, 1800, 2160]; let auto = 3, slow = 0, fast = 0;
export function fit(ms) { let h; const want = RES[save.res]; const asp = innerWidth / Math.max(1, innerHeight);
  if (LITE || SHOT) h = +(qs.get('h') || 720); else if (want) h = want; else { const cap = STEPS.findIndex(s => s >= Math.min(2160, innerHeight * Math.max(1, devicePixelRatio) * .98)); const top = cap < 0 ? STEPS.length - 1 : cap; if (ms) { slow = ms > 20 ? slow + 1 : Math.max(0, slow - 2); fast = ms < 17.4 ? fast + 1 : 0; if (slow > 40 && auto > 0) { auto--; slow = 0; fast = -900; } else if (fast > 240 && auto < top) { auto++; fast = 0; } } auto = Math.min(auto, top); h = STEPS[auto]; }
  let w = Math.round(h * asp); if (w > 3840) { h = Math.round(h * 3840 / w); w = 3840; } if (asp < 1) { const k = Math.min(1, 1.2 * h / w / 1.6); if (k < 1) { w = Math.round(w * k); h = Math.round(h * k); } } build(w & ~1, h & ~1); }
export const autoRes = () => H;
const cc = new C3();
export function frame(scene, views, bg) { R.info.reset(); R.setRenderTarget(main); R.setScissorTest(false); main.viewport.set(0, 0, W, H); R.setClearColor(cc.set(0), 1); R.clear();
  for (const vw of views) { const [x, y, w, h] = vw.rect || [0, 0, 1, 1]; main.viewport.set(x * W, y * H, w * W, h * H); main.scissor.set(x * W, y * H, w * W, h * H); main.scissorTest = views.length > 1; vw.cam.aspect = w * W / (h * H); vw.cam.updateProjectionMatrix(); vw.before && vw.before(); R.setRenderTarget(main); R.render(scene, vw.cam); }
  main.scissorTest = false; main.viewport.set(0, 0, W, H);
  const doAO = !LIGHT || qs.has('ao'); if (doAO) { const c = views[0].cam, th = Math.tan(c.fov * PI / 360); const u = mAO.uniforms; u.d.value = main.depthTexture; u.px.value.set(2 / W, 2 / H); u.nf.value.set(c.near, c.far); u.pr.value.set(th * c.aspect, th); const r = views[0].rect || [0, 0, 1, 1]; u.vp.value.set(0, 0, r[2], r[3]); blit(mAO, ao); mAOb.uniforms.t.value = ao.texture; mAOb.uniforms.px.value.set(2 / W, 2 / H); blit(mAOb, ao2); }
  let src = main.texture, sw = W, sh = H; for (let i = 0; i < 6; i++) { const u = mDown.uniforms; u.t.value = src; u.px.value.set(1 / sw, 1 / sh); u.first.value = i ? 0 : 1; blit(mDown, chain[i]); src = chain[i].texture; sw = chain[i].width; sh = chain[i].height; }
  for (let i = 4; i >= 0; i--) { const u = mUp.uniforms; u.t.value = src; u.b.value = chain[i].texture; u.px.value.set(1 / sw, 1 / sh); blit(mUp, ups[i]); src = ups[i].texture; sw = ups[i].width; sh = ups[i].height; }
  const u = mOut.uniforms; u.t.value = main.texture; u.b.value = src; u.ao.value = ao2.texture; u.useAO.value = doAO ? 1 : 0; u.dep.value = main.depthTexture; u.nf.value.set(views[0].cam.near, views[0].cam.far); u.sz.value.set(W, H); u.time.value = (U.uT.value * 60 | 0) % 97; blit(mOut, null); }
export function disposeTree(o) { o.traverse(n => { if (n.isMesh || n.isPoints || n.isInstancedMesh) { if (!n.userData.keep) { n.geometry?.dispose(); (Array.isArray(n.material) ? n.material : [n.material]).forEach(m => m && !m.userData.keep && m.dispose()); } n.isInstancedMesh && n.dispose(); } if (n.isLight) n.dispose?.(); }); }
