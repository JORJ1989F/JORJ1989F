// Renderer, post-processing, materials, texture painting and geometry helpers.
import * as THREE from 'three';
import { HAND } from './handmesh.js';
export { THREE };
export const lerp = (a, b, k) => a + (b - a) * k;
export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const sstep = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
export const damp = (a, b, r, dt) => lerp(a, b, 1 - Math.exp(-r * dt));
let seed = 7; export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const rr = (a, b) => a + rnd() * (b - a);

/* ---------- renderer and frame pipeline ---------- */
export const canvas = document.getElementById('view');
export const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, depth: false });
renderer.localClippingEnabled = true;
renderer.toneMapping = THREE.NoToneMapping;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.info.autoReset = false;
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(35, 1, .25, 420);
export const focus = { dist: 14, aperture: .5, exposure: 1 };

const HF = { type: THREE.HalfFloatType, depthBuffer: false };
let rtScene, rtAO, rtAO2, rtDof, rtB = [];
const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quadGeo = new THREE.PlaneGeometry(2, 2), quad = new THREE.Mesh(quadGeo), quadScene = new THREE.Scene();
quad.frustumCulled = false; quadScene.add(quad);
const V = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const pass = (frag, uniforms) => new THREE.ShaderMaterial({ vertexShader: V, fragmentShader: 'varying vec2 vUv;\n' + frag, uniforms, depthTest: false, depthWrite: false });
const U = v => ({ value: v });
const LIN = 'uniform sampler2D tD;uniform float n,f;float lin(vec2 u){float d=texture2D(tD,u).x;return n*f/(f-d*(f-n));}\nfloat ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}\n';
const mAO = pass(LIN + `uniform vec2 tan2,px;
vec3 P(vec2 u){u=(floor(u/px)+.5)*px;float z=lin(u);return vec3((u*2.-1.)*tan2*z,-z);}
void main(){vec2 c0=(floor(gl_FragCoord.xy)*2.+.5)*px;vec3 p=P(c0);if(-p.z>120.){gl_FragColor=vec4(1.,-p.z,0.,1.);return;}
vec3 r=P(c0+vec2(px.x,0.))-p,l=p-P(c0-vec2(px.x,0.)),t=P(c0+vec2(0.,px.y))-p,b=p-P(c0-vec2(0.,px.y));
vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
float a=ign(gl_FragCoord.xy)*6.2831,s=0.;const int K=14;
for(int j=0;j<2;j++){float R=(j==0?.22:1.1);float rs=clamp(R/(-p.z*tan2.y*2.),.002,.12);
for(int i=0;i<K;i++){float k=(float(i)+.5)/float(K),an=a+float(i)*2.39996;vec2 o=vec2(cos(an)*tan2.y/tan2.x,sin(an))*sqrt(k)*rs;
vec3 v=P(c0+o)-p;float d=dot(v,v);s+=max(0.,dot(v,N)-.006*-p.z*.12-.004)/(d+.0004*R)*max(0.,1.-d/(R*R*1.6))*R;}}
gl_FragColor=vec4(pow(clamp(1.-s/float(K)*1.15,0.,1.),1.25),-p.z,0.,1.);}`, { tD: U(null), n: U(1), f: U(1), tan2: U(new THREE.Vector2()), px: U(new THREE.Vector2()) });
const mBlur = pass(`uniform sampler2D tA;uniform vec2 px;void main(){vec2 c=texture2D(tA,vUv).xy;float s=0.,w=0.;
for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++){vec2 q=texture2D(tA,vUv+vec2(float(x),float(y))*px).xy;float k=max(0.,1.-abs(q.y-c.y)/(c.y*.02));s+=q.x*k;w+=k;}
gl_FragColor=vec4(s/max(w,.001),c.y,0.,1.);}`, { tA: U(null), px: U(new THREE.Vector2()) });
const mDof = pass(LIN + `uniform sampler2D tC,tA;uniform float F,A,asp,mx,fr;
float coc(float z){return clamp(A*abs(z-F)/z,0.,mx);}
vec3 col(vec2 u){return min(texture2D(tC,u).rgb,vec3(14.))*mix(1.,texture2D(tA,u).x,.88);}
void main(){float z=lin(vUv),c=coc(z);vec3 s=col(vUv);float w=1.;float a=ign(gl_FragCoord.xy+5.588238*fr)*6.2831;const float K=float(TAPS);
float R=c;for(int i=0;i<12;i++){float r=(i<6?.45:1.)*mx,an=a+float(i)*1.0472;float cc=coc(lin(vUv+vec2(cos(an)/asp,sin(an))*r));if(cc>r*.8)R=max(R,min(mx,cc*1.05));}
if(R<.0005){gl_FragColor=vec4(s,1.);return;}
for(int i=0;i<TAPS;i++){float r=sqrt((float(i)+.5)/K)*R,an=a+float(i)*2.39996;vec2 u=vUv+vec2(cos(an)/asp,sin(an))*r;
float zz=lin(u),cc=coc(zz);if(zz>z)cc=min(cc,c*1.6);float m=smoothstep(r-R*.12-.0002,r+R*.05,cc);s+=mix(s/w,col(u),m);w+=1.;}
gl_FragColor=vec4(s/w,1.);}`, { tD: U(null), n: U(1), f: U(1), tC: U(null), tA: U(null), F: U(10), A: U(.02), asp: U(1), mx: U(.012), fr: U(0) });
mDof.defines = { TAPS: 44 };
const mDown = pass(`uniform sampler2D tC;uniform vec2 px;uniform float th;void main(){vec3 s=vec3(0.);
for(int x=0;x<2;x++)for(int y=0;y<2;y++)s+=min(texture2D(tC,vUv+(vec2(float(x),float(y))*2.-1.)*px).rgb,vec3(20.));s*=.25;
float l=max(s.r,max(s.g,s.b));s*=th>0.?smoothstep(th*.6,th*2.2,l):1.;gl_FragColor=vec4(s,1.);}`, { tC: U(null), px: U(new THREE.Vector2()), th: U(0) });
const mUp = pass(`uniform sampler2D tC,tP;uniform vec2 px;uniform float k;void main(){vec3 s=texture2D(tC,vUv).rgb*4.;
for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){float w=(x==0?2.:1.)*(y==0?2.:1.);if(x==0&&y==0)continue;s+=texture2D(tC,vUv+vec2(float(x),float(y))*px).rgb*w;}
gl_FragColor=vec4(texture2D(tP,vUv).rgb+s/16.*k,1.);}`, { tC: U(null), tP: U(null), px: U(new THREE.Vector2()), k: U(1) });
const mOut = pass(`uniform sampler2D tC,tB;uniform float ex,t,asp,fade;
vec3 aces(vec3 v){v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){vec2 d=vUv-.5;vec3 c;float ab=dot(d,d)*.0022;c.r=texture2D(tC,vUv+d*ab).r;c.g=texture2D(tC,vUv).g;c.b=texture2D(tC,vUv-d*ab).b;
c+=texture2D(tB,vUv).rgb*.10;c*=ex;d.x*=min(asp,1.6)*.8;c*=mix(1.,smoothstep(1.05,.25,length(d)),.55);
c=aces(c*1.25);c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.3,.6,.1));c+=(h(gl_FragCoord.xy+fract(t)*917.)-.5)*.022*(1.-l*.6);
gl_FragColor=vec4(c*fade,1.);}`, { tC: U(null), tB: U(null), ex: U(1), t: U(0), asp: U(1), fade: U(1) });

export const size = { w: 0, h: 0 };
export function setSize(cssW, cssH, targetPixels, opts = {}) {
  const maxD = Math.min(renderer.capabilities.maxTextureSize, 8192);
  let k = Math.sqrt(targetPixels / (cssW * cssH)); k = Math.min(k, maxD / cssW, maxD / cssH);
  const w = Math.round(cssW * k / 2) * 2, h = Math.round(cssH * k / 2) * 2;
  camera.aspect = cssW / cssH;
  if (w === size.w && h === size.h) return;
  size.w = w; size.h = h; renderer.setPixelRatio(1); renderer.setSize(w, h, false);
  for (const r of [rtScene, rtAO, rtAO2, rtDof, ...rtB]) if (r) { r.depthTexture?.dispose(); r.dispose(); }
  rtScene = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: opts.samples ?? (w * h > 5e6 ? 2 : 4), depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType) });
  const aw = w >> 1, ah = h >> 1; rtAO = new THREE.WebGLRenderTarget(aw, ah, HF); rtAO2 = new THREE.WebGLRenderTarget(aw, ah, HF); rtDof = new THREE.WebGLRenderTarget(w, h, HF);
  rtB = []; const lv = Math.max(5, Math.round(Math.log2(h / 22))); let bw = w, bh = h; for (let i = 0; i < lv; i++) { bw = Math.max(2, bw >> 1); bh = Math.max(2, bh >> 1); rtB.push(new THREE.WebGLRenderTarget(bw, bh, HF)); if (i) rtB.push(new THREE.WebGLRenderTarget(bw, bh, HF)); }
}
export function setTaps(n) { mDof.defines.TAPS = n; mDof.needsUpdate = true; }
const blit = (m, rt) => { quad.material = m; renderer.setRenderTarget(rt); renderer.render(quadScene, quadCam); };
export function draw(time, fade = 1) {
  renderer.info.reset();
  camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  renderer.setRenderTarget(rtScene); renderer.render(scene, camera);
  const u = mAO.uniforms, th = Math.tan(camera.fov * Math.PI / 360);
  for (const m of [mAO, mDof]) { m.uniforms.tD.value = rtScene.depthTexture; m.uniforms.n.value = camera.near; m.uniforms.f.value = camera.far; }
  u.tan2.value.set(th * camera.aspect, th); u.px.value.set(1 / size.w, 1 / size.h); blit(mAO, rtAO);
  mBlur.uniforms.tA.value = rtAO.texture; mBlur.uniforms.px.value.set(1 / rtAO.width, 1 / rtAO.height); blit(mBlur, rtAO2);
  const d = mDof.uniforms; d.tC.value = rtScene.texture; d.tA.value = rtAO2.texture; d.F.value = focus.dist; d.A.value = focus.aperture * .034; d.asp.value = camera.aspect; d.mx.value = focus.max ?? .0125; d.fr.value = Math.floor(time * 60) % 32; blit(mDof, rtDof);
  const D = mDown.uniforms; let prev = rtDof; D.th.value = 1.1;
  const lv = (rtB.length + 1) / 2, dn = i => i ? rtB[i * 2 - 1] : rtB[0], up = i => rtB[i * 2];
  for (let i = 0; i < lv; i++) { D.tC.value = prev.texture; D.px.value.set(.5 / prev.width * 2, .5 / prev.height * 2); blit(mDown, dn(i)); prev = dn(i); D.th.value = 0; }
  for (let i = lv - 2; i >= 1; i--) { const m = mUp.uniforms; m.tC.value = prev.texture; m.tP.value = dn(i).texture; m.px.value.set(1 / prev.width, 1 / prev.height); m.k.value = 1.1; blit(mUp, up(i)); prev = up(i); }
  const o = mOut.uniforms; o.tC.value = rtDof.texture; o.tB.value = prev.texture; o.ex.value = focus.exposure; o.t.value = time % 7; o.asp.value = camera.aspect; o.fade.value = fade; blit(mOut, null);
}

/* ---------- painted textures ---------- */
const PER = 256, perm = new Float32Array(PER * PER); for (let i = 0; i < perm.length; i++) perm[i] = rnd();
function vn(x, y, p) { const xi = Math.floor(x), yi = Math.floor(y); let fx = x - xi, fy = y - yi; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); const X0 = ((xi % p) + p) % p, X1 = (X0 + 1) % p, Y0 = (((yi % p) + p) % p) * PER, Y1 = ((((yi + 1) % p) + p) % p) * PER; const a = perm[X0 + Y0], b = perm[X1 + Y0], c = perm[X0 + Y1], d = perm[X1 + Y1]; return a + (b - a) * fx + (c - a + (a - b - c + d) * fx) * fy; }
export function fbm(u, v, p, o = 4) { let s = 0, a = .5, t = 0; for (let i = 0; i < o; i++) { s += a * vn(u * p + i * 17, v * p + i * 31, p); t += a; a *= .5; p = Math.min(p * 2, PER); } return s / t; }
export function paintTex(n, fn, o = {}) {
  const d = new Uint8Array(n * n * 4); const c = [0, 0, 0];
  for (let y = 0, i = 0; y < n; y++) for (let x = 0; x < n; x++, i += 4) { fn(x / n, y / n, c, x, y); d[i] = clamp(c[0], 0, 255); d[i + 1] = clamp(c[1], 0, 255); d[i + 2] = clamp(c[2], 0, 255); d[i + 3] = 255; }
  return finish(new THREE.DataTexture(d, n, n), o);
}
function finish(t, o) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); if (o.srgb) t.colorSpace = THREE.SRGBColorSpace; if (o.rep) t.repeat.set(...[].concat(o.rep, o.rep).slice(0, 2)); t.needsUpdate = true; return t; }
export function normTex(n, hf, k, o = {}) { const h = new Float32Array(n * n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) h[y * n + x] = hf(x / n, y / n, x, y); return paintTex(n, (u, v, c, x, y) => { const a = h[y * n + (x + 1) % n] - h[y * n + (x + n - 1) % n], b = h[((y + 1) % n) * n + x] - h[((y + n - 1) % n) * n + x], l = Math.hypot(a * k, b * k, 1); c[0] = 127.5 - a * k / l * 127.5; c[1] = 127.5 - b * k / l * 127.5; c[2] = 127.5 + 127.5 / l; }, o); }
export function canvasTex(w, h, fn, o = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return finish(new THREE.CanvasTexture(c), { srgb: true, ...o }); }

const N = 512;
const line = new Float32Array(4096); for (let i = 0; i < 4096; i++) line[i] = rnd();
// brushed grain: rough in g, metal in b
const tBrush = paintTex(1024, (u, v, c, x, y) => { const s = line[y] * .5 + line[(y * 3 + (x >> 7)) & 4095] * .2 + fbm(u, v, 5, 3) * .5; c[0] = 255; c[1] = 150 + s * 95; c[2] = 255; });
const tBrushN = normTex(1024, (u, v, x, y) => line[y] * .5 + line[(y * 5 + (x >> 6)) & 4095] * .5, .22);
const tSmudge = paintTex(N, (u, v, c) => { const a = fbm(u, v, 6, 5), b = fbm(u + .3, v, 24, 3); c[0] = 255; c[1] = 120 + a * 150 + (b > .62 ? 30 : 0); c[2] = 255; });
const tCoat = paintTex(N, (u, v, c) => { const a = fbm(u, v, 5, 5), chip = fbm(u + .5, v + .2, 22, 4) * .6 + fbm(u, v, 4, 2) * .4, k = chip > .665 ? 1 : 0; c[0] = 255; c[1] = k ? 150 : 85 + a * 120; c[2] = k ? 210 : 0; });
const tOrange = normTex(N, (u, v) => { const chip = fbm(u + .5, v + .2, 22, 4) * .6 + fbm(u, v, 4, 2) * .4; return fbm(u, v, 64, 2) * .35 - (chip > .665 ? .5 : 0); }, 1.1);
const coat = (r, g, b) => paintTex(N, (u, v, c) => { const a = fbm(u, v, 5, 5), chip = fbm(u + .5, v + .2, 22, 4) * .6 + fbm(u, v, 4, 2) * .4, k = sstep(.66, .67, chip), rust = sstep(.635, .665, chip) * (1 - k), d = .80 + .28 * a - sstep(.55, .8, fbm(u + .7, v + .1, 9, 5)) * .35; c[0] = lerp(lerp(r * d, 96, rust * .7), 120, k); c[1] = lerp(lerp(g * d, 58, rust * .7), 116, k); c[2] = lerp(lerp(b * d, 34, rust * .7), 110, k); }, { srgb: true });
const tCastN = normTex(N, (u, v) => fbm(u, v, 48, 4), 1.8), tCast = paintTex(N, (u, v, c) => { const a = fbm(u, v, 7, 5); c[0] = 255; c[1] = 95 + a * 150; c[2] = 255; });
const tFloor = paintTex(1024, (u, v, c) => { const a = fbm(u, v, 5, 6), b = fbm(u + .4, v + .7, 60, 3), st = sstep(.56, .72, fbm(u + .2, v + .5, 7, 5)), k = (.72 + a * .4 + (b - .5) * .16) * (1 - st * .45); c[0] = 104 * k; c[1] = 112 * k; c[2] = 104 * k; }, { srgb: true, rep: [30, 9] });
const tFloorR = paintTex(N, (u, v, c) => { const st = sstep(.5, .7, fbm(u + .2, v + .5, 7, 5)); c[0] = 255; c[1] = 175 - st * 90 + fbm(u, v, 40, 3) * 60; c[2] = 0; }, { rep: [30, 9] });
const tWood = paintTex(N, (u, v, c) => { const g = fbm(u * .12, v, 40, 4) * .6 + fbm(u * .3, v, 9, 3) * .4, k = .6 + g * .7; c[0] = 168 * k; c[1] = 126 * k; c[2] = 82 * k; }, { srgb: true });
const tKraft = paintTex(N, (u, v, c) => { const k = .88 + fbm(u, v, 90, 2) * .16 + (fbm(u, v, 4, 4) - .5) * .18; c[0] = 206 * k; c[1] = 171 * k; c[2] = 122 * k; }, { srgb: true });
const tFib = normTex(N, (u, v) => fbm(u, v, 5, 5) + fbm(u, v, 80, 2) * .1, 7);
const tPerf = canvasTex(256, 256, (g, w) => { g.fillStyle = '#4a4f52'; g.fillRect(0, 0, w, w); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const X = 32 + x * 64, Y = 32 + y * 64; g.fillStyle = '#7d8488'; g.beginPath(); g.arc(X + 1.5, Y + 2, 19, 0, 7); g.fill(); g.fillStyle = '#030303'; g.beginPath(); g.arc(X, Y, 17, 0, 7); g.fill(); } });
const tRing = canvasTex(1024, 1024, (g, w) => { g.fillStyle = '#c9c4bd'; g.fillRect(0, 0, w, w); g.translate(w / 2, w / 2); for (let r = 150; r < 512; r += 1.1) { const k = rnd(), v = 150 + k * 95; g.strokeStyle = `rgba(${v},${v - 4},${v - 10},.75)`; g.lineWidth = 1; g.beginPath(); g.ellipse(rr(-1, 1), rr(-1, 1), r, r, 0, 0, 7); g.stroke(); } for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(60,58,56,${rr(.15, .6)})`; g.lineWidth = rr(.8, 2.2); g.beginPath(); const r = rr(170, 505), a = rr(0, 7); g.arc(0, 0, r, a, a + rr(.6, 4)); g.stroke(); } });

const std = o => new THREE.MeshStandardMaterial(o), phy = o => new THREE.MeshPhysicalMaterial(o);
export const M = {
  teal: std({ map: coat(22, 142, 146), roughnessMap: tCoat, metalnessMap: tCoat, metalness: 1, normalMap: tOrange, normalScale: new THREE.Vector2(.5, .5) }),
  green: std({ map: coat(104, 156, 110), roughnessMap: tCoat, metalnessMap: tCoat, metalness: 1, normalMap: tOrange, normalScale: new THREE.Vector2(.5, .5) }),
  cream: std({ map: coat(196, 198, 184), roughnessMap: tCoat, metalnessMap: tCoat, metalness: 1, normalMap: tOrange, normalScale: new THREE.Vector2(.4, .4) }),
  grey: std({ map: coat(92, 98, 102), roughnessMap: tCoat, metalnessMap: tCoat, metalness: 1, normalMap: tOrange, normalScale: new THREE.Vector2(.4, .4) }),
  yellow: std({ map: coat(222, 170, 30), roughnessMap: tCoat, metalnessMap: tCoat, metalness: 1, normalMap: tOrange }),
  steel: std({ color: 0xb9b8b4, metalness: 1, roughness: .55, roughnessMap: tBrush, normalMap: tBrushN, normalScale: new THREE.Vector2(.35, .35) }),
  ground: std({ color: 0x9a978f, metalness: 1, roughness: .62, roughnessMap: tCast, normalMap: tBrushN, normalScale: new THREE.Vector2(.3, .3) }),
  tool: std({ color: 0x7b756a, metalness: 1, roughness: .7, roughnessMap: tSmudge, normalMap: tBrushN, normalScale: new THREE.Vector2(.25, .25) }),
  mirror: std({ color: 0xcfcdc8, metalness: 1, roughness: .22, roughnessMap: tSmudge }),
  dark: std({ color: 0x34322f, metalness: 1, roughness: .72, roughnessMap: tCast, normalMap: tCastN, normalScale: new THREE.Vector2(.35, .35) }),
  cast: std({ color: 0x26282a, metalness: .55, roughness: .8, roughnessMap: tCast, normalMap: tCastN }),
  black: std({ color: 0x0c0c0d, roughness: .75, normalMap: tCastN, normalScale: new THREE.Vector2(.3, .3) }),
  hole: new THREE.MeshBasicMaterial({ color: 0x020202 }),
  brass: std({ color: 0xc08a3e, metalness: 1, roughness: .45, roughnessMap: tSmudge }),
  grease: std({ color: 0x9a4a10, metalness: .2, roughness: .28, normalMap: tCastN }),
  red: std({ color: 0xa81812, roughness: .42 }), lampG: std({ color: 0x0b3a14, emissive: 0x18ff50, emissiveIntensity: .1, roughness: .3 }), lampR: std({ color: 0x3a0b0b, emissive: 0xff2814, emissiveIntensity: .1, roughness: .3 }),
  hose: std({ color: 0x4f87b5, roughness: .38 }), greyHose: std({ color: 0x6d7076, roughness: .6 }),
  belt: std({ color: 0xb9a02a, roughness: .95, normalMap: tCastN, normalScale: new THREE.Vector2(1.5, 1.5) }),
  buff: std({ color: 0x8a7a62, roughness: 1, normalMap: tFib, normalScale: new THREE.Vector2(.6, .6) }),
  compound: std({ color: 0xd2a56c, roughness: .75, normalMap: tFib, normalScale: new THREE.Vector2(.3, .3) }),
  perf: std({ map: tPerf, metalness: .5, roughness: .5 }),
  peg: std({ color: 0xd8d8d2, roughness: .35 }),
  floor: std({ map: tFloor, roughnessMap: tFloorR, roughness: 1, normalMap: tOrange, normalScale: new THREE.Vector2(.15, .15) }),
  line: std({ color: 0xc79a1c, roughness: .6, polygonOffset: true, polygonOffsetFactor: -2 }),
  wall: std({ color: 0x9ea3a3, roughness: .9, normalMap: tFib, normalScale: new THREE.Vector2(.1, .1) }),
  wood: std({ map: tWood, roughness: .75 }), kraft: std({ map: tKraft, roughness: .85 }), card: std({ color: 0xefeeea, roughness: .72, normalMap: tFib, normalScale: new THREE.Vector2(.05, .05) }),
  tissue: std({ color: 0xe9e8e4, roughness: .95, normalMap: tFib, normalScale: new THREE.Vector2(.7, .7), side: THREE.DoubleSide }),
  binG: std({ color: 0x0f6b3c, roughness: .5, normalMap: tOrange }), binO: std({ color: 0xc2561a, roughness: .5, normalMap: tOrange }),
  navy: std({ color: 0x131a2c, roughness: .95, normalMap: tFib, normalScale: new THREE.Vector2(.5, .5) }),
  coilSide: std({ map: tRing, metalness: .85, roughness: .42 }),
  strip: phy({ color: 0xc6c5c2, metalness: 1, roughness: .34, roughnessMap: tSmudge, normalMap: tBrushN, normalScale: new THREE.Vector2(.12, .12), envMapIntensity: .82, side: THREE.DoubleSide }),
  plastic: phy({ color: 0xffffff, roughness: .12, transparent: true, opacity: .17, depthWrite: false, clearcoat: 1, side: THREE.DoubleSide }),
  rubberB: std({ color: 0x151b3a, roughness: .6 }), glow: new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 5.4, 6) }), tube: new THREE.MeshBasicMaterial({ color: new THREE.Color(7, 7, 6.6) }),
};
M.stripMap = tSmudge;
M.strip.roughnessMap = tSmudge.clone(); M.strip.roughnessMap.needsUpdate = true;

// workpiece steel: aWork attribute blends mill finish -> mirror, above 1 adds temper colour
export function workSteel(o = {}) {
  const m = phy({ color: 0xc4c2bd, metalness: 1, roughness: o.rough ?? .5, roughnessMap: tBrush, normalMap: tBrushN, normalScale: new THREE.Vector2(.3, .3), envMapIntensity: 1.1, side: o.side ?? THREE.FrontSide });
  const u = m.userData.u = { uPol: U(.09), uAdd: U(0), uDef: U(0), uA: U(new THREE.Vector4()), uDirt: U(o.dirt ?? 0) };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aWork;varying float vWork;varying vec3 vOP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWork=aWork;vOP=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying float vWork;varying vec3 vOP;uniform float uPol,uAdd,uDef,uDirt;uniform vec4 uA;float gW;
float sg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
gW=clamp(vWork+uAdd,0.,1.);float ht=clamp(vWork-1.,0.,1.);
diffuseColor.rgb*=mix(1.,1.12,gW);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.75,.5,.2),vec3(.16,.2,.5),smoothstep(.3,1.,ht)),smoothstep(0.,.35,ht)*.85);
float dfc=0.;if(uDef>.5&&uDef<1.5){float q=sg(vOP.xz,uA.xy,uA.zw);dfc=smoothstep(.0055,.002,q)*step(0.,vOP.y+.1);diffuseColor.rgb*=1.-dfc*.75;}
if(uDef>1.5&&uDef<2.5){float q=length(vOP.xz-uA.xy);dfc=smoothstep(.016,.010,q)+smoothstep(.008,.005,length(vOP.xz-uA.xy-vec2(.03,.012)));diffuseColor.rgb*=1.-clamp(dfc,0.,1.)*.8;}
if(uDef>2.5){float q=length((vOP.xz-uA.xy)*vec2(1.,1.4));dfc=smoothstep(.11,.05,q);gW*=1.-dfc;}
if(uDirt>0.){float w=sin(vOP.x*31.+sin(vOP.z*57.)*2.)*sin(vOP.z*43.+vOP.x*9.);diffuseColor.rgb*=1.-uDirt*.55*smoothstep(-.2,.8,w);}`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,uPol,gW);if(uDef<2.5)roughnessFactor=mix(roughnessFactor,.7,clamp(dfc,0.,1.));roughnessFactor=mix(roughnessFactor,.6,uDirt*.5);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize(mix(normal,nonPerturbedNormal,gW));');
  };
  return m;
}

/* ---------- geometry ---------- */
export function rbox(w, h, d, r = .06, s = 2) {
  r = Math.min(r, w / 2.01, h / 2.01, d / 2.01); const n = 2 * s + 1, g = new THREE.BoxGeometry(1, 1, 1, n, n, n), p = g.attributes.position, nn = g.attributes.normal, uv = g.attributes.uv, H = [w / 2, h / 2, d / 2];
  const v = [0, 0, 0], q = [0, 0, 0];
  for (let i = 0; i < p.count; i++) {
    const P = [p.getX(i), p.getY(i), p.getZ(i)], fn = [nn.getX(i), nn.getY(i), nn.getZ(i)];
    for (let a = 0; a < 3; a++) { const k = Math.round((P[a] + .5) * n); v[a] = k <= s ? -H[a] + r * k / s : H[a] - r * (n - k) / s; q[a] = clamp(v[a], -H[a] + r, H[a] - r); }
    let dx = v[0] - q[0], dy = v[1] - q[1], dz = v[2] - q[2], l = Math.hypot(dx, dy, dz) || 1; dx /= l; dy /= l; dz /= l;
    p.setXYZ(i, q[0] + dx * r, q[1] + dy * r, q[2] + dz * r); nn.setXYZ(i, dx, dy, dz);
    Math.abs(fn[0]) > .5 ? uv.setXY(i, v[2] * .1, v[1] * .1) : Math.abs(fn[1]) > .5 ? uv.setXY(i, v[0] * .1, v[2] * .1) : uv.setXY(i, v[0] * .1, v[1] * .1);
  }
  return g;
}
// surface of revolution around y from [r,y] profile, faceted along the profile
export function rev(pr, seg = 48, phase = 0, flat = false) {
  const P = [], N3 = [], T = [], I = [];
  for (let i = 0; i < pr.length - 1; i++) {
    const [r0, y0] = pr[i], [r1, y1] = pr[i + 1], dr = r1 - r0, dy = y1 - y0, l = Math.hypot(dr, dy) || 1, b = P.length / 3, st = flat ? 2 : 1;
    if (!flat) for (let j = 0; j <= seg; j++) { const a = j / seg * Math.PI * 2 + phase, c = Math.cos(a), s = Math.sin(a), n = [dy / l * c, -dr / l, dy / l * s]; P.push(r0 * c, y0, r0 * s, r1 * c, y1, r1 * s); N3.push(...n, ...n); const u = j / seg * Math.round(Math.max(1, Math.max(r0, r1) * .8)), cap = Math.abs(dy) < Math.abs(dr) * .5; cap ? T.push(r0 * c * .1, r0 * s * .1, r1 * c * .1, r1 * s * .1) : T.push(y0 * .1, u, y1 * .1, u); if (j < seg) { const k = b + j * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
    else for (let j = 0; j < seg; j++) { const a0 = j / seg * Math.PI * 2 + phase, a1 = (j + 1) / seg * Math.PI * 2 + phase, am = (a0 + a1) / 2, k = P.length / 3, n = [dy / l * Math.cos(am), -dr / l, dy / l * Math.sin(am)]; for (const [r, y, a] of [[r0, y0, a0], [r1, y1, a0], [r0, y0, a1], [r1, y1, a1]]) { P.push(r * Math.cos(a), y, r * Math.sin(a)); N3.push(...n); T.push(r * Math.cos(a) * .1, r * Math.sin(a) * .1); } I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N3, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g.setIndex(I); return g;
}
export const cylG = (r, h, bev = .05, seg = 48) => { bev = Math.min(bev, r * .4, h * .4); return rev([[0, -h / 2], [r - bev, -h / 2], [r, -h / 2 + bev], [r, h / 2 - bev], [r - bev, h / 2], [0, h / 2]], seg); };
export function tubeG(pts, r, seg = 40, rs = 12) { const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), seg, r, rs); return g; }
export function mergeG(list) {
  let nv = 0, ni = 0; for (const g of list) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
  const P = new Float32Array(nv * 3), Q = new Float32Array(nv * 3), T = new Float32Array(nv * 2), I = new Uint32Array(ni); let v = 0, k = 0;
  for (const g of list) { P.set(g.attributes.position.array, v * 3); Q.set(g.attributes.normal.array, v * 3); T.set(g.attributes.uv.array, v * 2); const c = g.attributes.position.count; if (g.index) for (let i = 0; i < g.index.count; i++) I[k++] = g.index.array[i] + v; else for (let i = 0; i < c; i++) I[k++] = i + v; v += c; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(Q, 3)); g.setAttribute('uv', new THREE.BufferAttribute(T, 2)); g.setIndex(new THREE.BufferAttribute(I, 1)); return g;
}
const AX = { x: [0, 0, -Math.PI / 2], y: [0, 0, 0], z: [Math.PI / 2, 0, 0] };
// collects parts by material and merges them into few meshes
export class Kit {
  constructor() { this.m = new Map(); }
  add(mat, g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { const o = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1)); g.applyMatrix4(o); if (!this.m.has(mat)) this.m.set(mat, []); this.m.get(mat).push(g); return this; }
  box(mat, w, h, d, x, y, z, r = .07, rx = 0, ry = 0, rz = 0) { return this.add(mat, rbox(w, h, d, r), x, y, z, rx, ry, rz); }
  cyl(mat, r, h, x, y, z, ax = 'y', bev = .05, seg = 48) { return this.add(mat, cylG(r, h, bev, seg), x, y, z, ...AX[ax]); }
  rev(mat, pr, x, y, z, ax = 'y', seg = 56) { return this.add(mat, rev(pr, seg), x, y, z, ...AX[ax]); }
  bolt(x, y, z, ax = 'y', r = .16, mat = M.dark) { const s = ax[0] === '-' ? -1 : 1, a = ax.replace('-', ''); const g = mergeG([rev([[r * 1.35, 0], [r * 1.35, r * .25], [0, r * .25]], 20), rev([[r, r * .25], [r, r * .95], [r * .85, r * 1.1], [0, r * 1.1]], 6, rnd() * 6, true)]); if (s < 0) g.applyMatrix4(new THREE.Matrix4().makeRotationX(Math.PI)); return this.add(mat, g, x, y, z, ...AX[a]); }
  bolts(xs, ys, zs, ax, r, mat) { for (const x of xs) for (const y of ys) for (const z of zs) this.bolt(x, y, z, ax, r, mat); return this; }
  tube(mat, pts, r, seg) { return this.add(mat, tubeG(pts, r, seg)); }
  into(parent, shadow = true) { const g = new THREE.Group(); for (const [mat, l] of this.m) { const me = new THREE.Mesh(mergeG(l), mat); me.castShadow = me.receiveShadow = shadow; if (mat.isMeshBasicMaterial) me.castShadow = false; g.add(me); } parent.add(g); return g; }
}
export function label(txt, w, h, o = {}) {
  const px = 512, t = canvasTex(px, Math.round(px * h / w), (g, W, H) => { g.fillStyle = o.bg || '#d8b01c'; g.fillRect(0, 0, W, H); if (o.border !== 0) { g.strokeStyle = o.fg || '#111'; g.lineWidth = 8; g.strokeRect(10, 10, W - 20, H - 20); } g.fillStyle = o.fg || '#111'; g.textAlign = 'center'; g.textBaseline = 'middle'; txt.forEach((s, i) => { g.font = `600 ${o.fs || H / (txt.length + 1.2)}px "Barlow Semi Condensed","Noto Sans JP",sans-serif`; g.fillText(s, W / 2, H * (i + 1) / (txt.length + 1) + H * (i - (txt.length - 1) / 2) * .06, W * .9); }); });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), std({ map: t, roughness: o.rough ?? .5, metalness: o.metal ?? 0, transparent: !!o.alpha, polygonOffset: true, polygonOffsetFactor: -2 })); m.receiveShadow = true; return m;
}

/* ---------- hands: a real jointed hand mesh, posed three ways, with procedural skin ---------- */
const b64 = (t, C) => { const s = atob(t), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return new C(a.buffer); };
const handG = {}; let handM, restA, handI;
function handGeo(pose) { if (handG[pose]) return handG[pose]; const f = t => { const q = b64(t, Int16Array), o = new Float32Array(q.length); for (let i = 0; i < q.length; i++) o[i] = q[i] / 32767 * 4; return new THREE.BufferAttribute(o, 3); }; restA ||= f(HAND.r); handI ||= new THREE.BufferAttribute(b64(HAND.i, Uint16Array), 1); const g = new THREE.BufferGeometry(); g.setAttribute('position', f(HAND.poses[pose].p)); g.setAttribute('aR', restA); g.setIndex(handI); g.computeVertexNormals(); return handG[pose] = g; }
function skinMat() {
  const m = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .52, sheen: .35, sheenRoughness: .6, sheenColor: new THREE.Color(0xff9c78), specularIntensity: .55 }), v = a => new THREE.Vector3(...a), F = HAND.f;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uTip: { value: F.map(f => v(f.j[3])) }, uDir: { value: F.map(f => v(f.d)) }, uUp: { value: F.map(f => v(f.u)) }, uJ1: { value: F.map(f => v(f.j[1])) }, uJ2: { value: F.map(f => v(f.j[2])) }, uJ0: { value: F.map(f => v(f.j[0])) } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aR;varying vec3 vR;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvR=aR;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vR;uniform vec3 uTip[5];uniform vec3 uDir[5];uniform vec3 uUp[5];uniform vec3 uJ0[5];uniform vec3 uJ1[5];uniform vec3 uJ2[5];
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float gNail,gRed,gBack,gH;
void hand(){gNail=0.;gRed=0.;float cr=0.;gBack=smoothstep(-.10,.10,vR.z-.02);
for(int i=0;i<5;i++){vec3 q=vR-uTip[i];vec3 d=uDir[i],u=normalize(uUp[i]-d*dot(uUp[i],d)),s=cross(d,u);float a=dot(q,d),b=dot(q,s),c=dot(q,u);float w=i==0?.078:.060;float L=i==0?.085:.072;
float e=pow(abs(b/w),2.6)+pow(abs((a+.035)/L),2.6);if(c>.0)gNail=max(gNail,smoothstep(1.18,.80,e));gRed=max(gRed,smoothstep(.20,.02,length(q))*.75);
vec3 k=vR-uJ1[i];float ks=dot(k,d);float g1=exp(-dot(k,k)*28.);gRed=max(gRed,g1*.55*gBack);if(c>-9.)cr+=exp(-ks*ks*160.)*step(length(k),.17)*(.5+.5*cos(ks*150.+n3(vR*22.)*3.));
vec3 k2=vR-uJ2[i];float k2s=dot(k2,d);gRed=max(gRed,exp(-dot(k2,k2)*50.)*.35*gBack);cr+=exp(-k2s*k2s*300.)*step(length(k2),.13)*(.5+.5*cos(k2s*170.+n3(vR*26.)*3.));
vec3 k0=vR-uJ0[i];gRed=max(gRed,exp(-dot(k0,k0)*16.)*.35*gBack);}
vec3 r=vR;float ln=n3(vec3(r.x*38.,r.y*92.,r.z*92.))*.5+n3(r*130.)*.5;gH=(ln*.55-cr*.55)*(1.-gNail)-smoothstep(.02,.5,gNail)*(1.-smoothstep(.5,.98,gNail))*.7;}`)
      .replace('#include <color_fragment>', `hand();float mo=n3(vR*5.)*.6+n3(vR*14.)*.4;vec3 sk=mix(vec3(.565,.300,.205),vec3(.475,.246,.163),gBack);sk*=.86+.30*mo;sk=mix(sk,vec3(.58,.20,.145),clamp(gRed,0.,1.)*.62);sk*=1.-.10*n3(vR*70.);sk=mix(sk,vec3(.62,.345,.262)+.04*mo,gNail*.72);diffuseColor.rgb=sk;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor+.10*(n3(vR*30.)-.5),.24,gNail);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{vec3 sX=dFdx(vViewPosition),sY=dFdy(vViewPosition);vec3 R1=cross(sY,normal),R2=cross(normal,sX);float dt=dot(sX,R1);float h=gH*.0028;float fade=clamp(1.6-length(fwidth(vR))*60.,0.,1.);vec3 gr=sign(dt)*(dFdx(h)*R1+dFdy(h)*R2)*fade;vec3 nn=abs(dt)*normal+gr;if(length(nn)>0.)normal=normalize(nn);}')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vec3(.050,.014,.008);');
  };
  return m;
}
let sleeveG;
export const handPose = { v: 'hold' }; // set by the hall before each station is built
export function hand(mirror = false, sleeve = M.navy, pose = handPose.v) {
  handM ||= skinMat(); const g = new THREE.Group(), h = new THREE.Mesh(handGeo(pose), handM); h.castShadow = h.receiveShadow = true; g.add(h);
  if (!sleeveG) { const pr = [[.30, .03], [.36, .0], [.385, .04], [.385, .34], [.37, .37]]; for (let i = 0; i <= 26; i++) { const k = i / 26; pr.push([.37 + k * .26 + Math.sin(k * 30 + Math.sin(k * 11)) * .018, .39 + k * 4.9]); } sleeveG = rev(pr, 40); const p = sleeveG.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), y = p.getY(i), f = sstep(.4, 1.2, y), k = 1 + f * (.05 * Math.sin(a * 3 + y * 2.3) + .03 * Math.sin(a * 5 - y * 4)); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k * .84); } sleeveG.computeVertexNormals(); }
  const w = HAND.poses[pose].w, sl = new THREE.Mesh(sleeveG, sleeve); sl.castShadow = sl.receiveShadow = true; const d = new THREE.Vector3(-1, -.10, .10).normalize(); sl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); sl.position.set(w[0], w[1], w[2]).addScaledVector(d, .04); g.add(sl);
  if (mirror) g.scale.z = -1; return g;
}

/* ---------- particles ---------- */
export class Sparks {
  constructor(n = 260) { this.n = n; this.p = []; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 6), 3)); this.mesh = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); this.mesh.frustumCulled = false; }
  emit(c, pos, dir, spread, sp) { for (let i = 0; i < c && this.p.length < this.n; i++) this.p.push({ x: pos[0], y: pos[1], z: pos[2], vx: (dir[0] + (Math.random() - .5) * spread) * sp, vy: (dir[1] + (Math.random() - .5) * spread) * sp, vz: (dir[2] + (Math.random() - .5) * spread) * sp, t: 0, l: .15 + Math.random() * .45 }); }
  update(dt) { const a = this.mesh.geometry.attributes, P = a.position.array, C = a.color.array; this.p = this.p.filter(q => (q.t += dt) < q.l); P.fill(0); C.fill(0); this.p.forEach((q, i) => { q.vy -= 60 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; const k = 1 - q.t / q.l, o = i * 6; P[o] = q.x; P[o + 1] = q.y; P[o + 2] = q.z; P[o + 3] = q.x - q.vx * .012; P[o + 4] = q.y - q.vy * .012; P[o + 5] = q.z - q.vz * .012; C[o] = 9 * k; C[o + 1] = 4.2 * k * k; C[o + 2] = 1.1 * k * k * k; }); a.position.needsUpdate = a.color.needsUpdate = true; }
}
const puffT = canvasTex(128, 128, (g, w) => { const r = g.createRadialGradient(64, 64, 2, 64, 64, 62); r.addColorStop(0, 'rgba(255,255,255,.55)'); r.addColorStop(.5, 'rgba(255,255,255,.18)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); });
export class Steam {
  constructor(n, size, op) { this.op = op; this.s = []; this.g = new THREE.Group(); for (let i = 0; i < n; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, opacity: 0, color: 0xdfe4e8 })); m.scale.setScalar(size); this.g.add(m); this.s.push({ m, t: i / n, sz: size }); } this.on = 1; }
  update(dt, src, vel) { for (const q of this.s) { q.t += dt * .35; if (q.t > 1 || !q.v) { q.t %= 1; q.v = [vel[0] + rr(-.6, .6), vel[1] + rr(-.3, .4), vel[2] + rr(-.5, .5)]; q.o = [src[0] + rr(-src[3], src[3]), src[1] + rr(-.4, .4), src[2] + rr(-.5, .5)]; } const k = q.t; q.m.position.set(q.o[0] + q.v[0] * k * 3, q.o[1] + q.v[1] * k * 3, q.o[2] + q.v[2] * k * 3); q.m.scale.setScalar(q.sz * (.5 + k * 1.3)); q.m.material.opacity = this.op * Math.sin(k * Math.PI) * this.on; } }
}
