/* Duskbell: renderer, light, sky, water, particles, and the clay that models are made from. */
const V3 = THREE.Vector3, C = h => new THREE.Color(h);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t), easeOut = t => 1 - Math.pow(1 - t, 3);
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hash2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function vnoise(x, y) { const xi = Math.floor(x), yi = Math.floor(y), u = ease(x - xi), v = ease(y - yi); return lerp(lerp(hash2(xi, yi), hash2(xi + 1, yi), u), lerp(hash2(xi, yi + 1), hash2(xi + 1, yi + 1), u), v); }
const fbm = (x, y) => vnoise(x, y) * .55 + vnoise(x * 2.1 + 9, y * 2.1) * .3 + vnoise(x * 4.3, y * 4.3 + 5) * .15;

/* The time of day moves forward each time a bell is rung. */
const SKIES = [
  { top: '#1f6f94', mid: '#ff8f66', low: '#ffb287', sun: '#ffcf9f', sunI: 3.3, amb: '#a9c6e0', gnd: '#7a5a5a', ambI: 1.5, fog: '#f59a78', el: .27, stars: 0, moon: 0 },
  { top: '#27508a', mid: '#f0716f', low: '#ffa45f', sun: '#ffab77', sunI: 3.0, amb: '#a0b2e0', gnd: '#6b4a56', ambI: 1.5, fog: '#e07d80', el: .2, stars: .15, moon: 0 },
  { top: '#1d3372', mid: '#b84f86', low: '#ff8560', sun: '#ff9a7c', sunI: 2.7, amb: '#98a4e0', gnd: '#574262', ambI: 1.5, fog: '#a3608f', el: .14, stars: .5, moon: 0 },
  { top: '#0c1c3d', mid: '#2b4a78', low: '#5f7fa6', sx: -.2, sun: '#a9c8ff', sunI: 2.0, amb: '#8aa6e0', gnd: '#36405e', ambI: 1.6, fog: '#2c456b', el: .6, stars: 1, moon: 1 },
  { top: '#2b84c4', mid: '#ffb487', low: '#ffe08f', sx: -.2, sun: '#ffe3b0', sunI: 3.6, amb: '#b8d6e6', gnd: '#8a7a5c', ambI: 1.4, fog: '#ffcf9f', el: .17, stars: 0, moon: 0 }
];
const CAVES = {
  belfry: { top: '#07181c', mid: '#0d2a2e', low: '#12383a', sun: '#c9efe8', sunI: 1.3, amb: '#9fc4c6', gnd: '#4a5f62', ambI: 1.5, fog: '#0b2529', el: 1.1, stars: 0, moon: 0, dark: 1 },
  icehouse: { top: '#0a1424', mid: '#13263e', low: '#1a3350', sun: '#e2f2ff', sunI: 1.5, amb: '#b4cbe2', gnd: '#56687e', ambI: 1.5, fog: '#17304f', el: 1.1, stars: 0, moon: 0, dark: 1 },
  kiln: { top: '#120b0d', mid: '#1c1012', low: '#281517', sun: '#ffd9bc', sunI: 1.4, amb: '#d6b0a0', gnd: '#6e4a42', ambI: 1.5, fog: '#23130f', el: 1.1, stars: 0, moon: 0, dark: 1 },
  tower: { top: '#0a0c18', mid: '#141830', low: '#1c2140', sun: '#dfe4ff', sunI: 1.5, amb: '#b6bbdc', gnd: '#55597a', ambI: 1.5, fog: '#141a33', el: 1.0, stars: .6, moon: 0, dark: 1 }
};

const G = {
  scene: new THREE.Scene(), cam: new THREE.PerspectiveCamera(34, 16 / 9, .5, 260), t: 0, shake: 0, flash: 0, tilt: 1, res: 'auto', autoScale: 1, frames: [], calm: matchMedia('(prefers-reduced-motion: reduce)').matches
};
G.uni = { time: { value: 0 }, fogC: { value: C('#eaa582') }, sunC: { value: C('#ffb163') }, sunD: { value: new V3(-.7, .3, -.4) }, rim: { value: C('#ffcf9a') }, rimI: { value: .5 } };

G.init = canvas => {
  const r = G.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.setPixelRatio(1); r.info.autoReset = true;
  const s = G.scene; s.fog = new THREE.Fog('#eaa582', 22, 95);
  G.hemi = new THREE.HemisphereLight('#8fb2c4', '#6b4a3c', 1.1); s.add(G.hemi);
  const d = G.sun = new THREE.DirectionalLight('#ffb163', 3); d.castShadow = true; d.shadow.mapSize.set(2048, 2048);
  Object.assign(d.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 90 }); d.shadow.bias = -.0006; d.shadow.normalBias = .035; s.add(d, d.target);
  G.lamps = []; for (let i = 0; i < 6; i++) { const p = new THREE.PointLight('#ffb468', 0, 9, 1.6); s.add(p); G.lamps.push(p); }
  G.makeSky(); G.makePost(); G.fx = new Motes(1400);
};

/* ---------- sky dome ---------- */
G.makeSky = () => {
  const u = G.skyU = { top: { value: C('#000') }, mid: { value: C('#000') }, low: { value: C('#000') }, sunC: G.uni.sunC, sunD: G.uni.sunD, time: G.uni.time, stars: { value: 0 }, moon: { value: 0 }, dark: { value: 0 } };
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: u,
    vertexShader: 'varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position.z=gl_Position.w*.9999; }',
    fragmentShader: `varying vec3 d; uniform vec3 top,mid,low,sunC,sunD; uniform float time,stars,moon,dark;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fb(vec2 p){return n(p)*.5+n(p*2.1)*.27+n(p*4.3)*.15+n(p*8.7)*.08;}
    void main(){ vec3 v=normalize(d); float y=v.y; vec3 c=mix(low,mid,smoothstep(-.02,.16,y)); c=mix(c,top,smoothstep(.1,.62,y));
      float s=max(dot(v,normalize(sunD)),0.);
      if(dark<.5){ c+=sunC*(pow(s,6.)*.28+pow(s,60.)*.5)*(1.-moon*.6); c+=sunC*smoothstep(.9988,.9993,s)*mix(9.,5.,moon);
        vec2 q=v.xz/(abs(y)+.18); float k=fb(q*vec2(.9,2.6)+vec2(time*.006,0.)); k=smoothstep(.47,.78,k)*smoothstep(.02,.2,y); vec3 lit=mix(mid*1.15+sunC*.18,top*1.4,smoothstep(.15,.7,y)); c=mix(c,lit+sunC*pow(s,5.)*.7,k*.75); }
      if(stars>0.){ vec2 g=vec2(atan(v.z,v.x)*60.,y*70.); vec2 i=floor(g); float r=h(i); vec2 o=vec2(h(i+7.),h(i+13.))*.7+.15; float st=smoothstep(.13,.0,length(fract(g)-o))*step(.86,r)*(.5+.5*sin(time*(1.+r*3.)+r*90.)); c+=vec3(.9,.95,1.)*st*stars*2.2*smoothstep(.03,.3,y); }
      gl_FragColor=vec4(c,1.); }` });
  G.sky = new THREE.Mesh(new THREE.SphereGeometry(200, 40, 24), m); G.sky.frustumCulled = false; G.sky.renderOrder = -10; G.scene.add(G.sky);
};
G.setSky = (p, near = 24, far = 100) => {
  const u = G.skyU, L = c => C(c); G.look = p;
  u.top.value = L(p.top); u.mid.value = L(p.mid); u.low.value = L(p.low); u.stars.value = p.stars; u.moon.value = p.moon; u.dark.value = p.dark ? 1 : 0;
  G.uni.sunC.value = L(p.sun); G.uni.fogC.value = L(p.fog); G.scene.fog.color = L(p.fog); G.scene.fog.near = near; G.scene.fog.far = far;
  G.uni.sunD.value.set(p.sx === undefined ? -.62 : p.sx, p.el, -.55).normalize(); G.sun.color = L(p.sun); G.sun.intensity = p.sunI; G.hemi.color = L(p.amb); G.hemi.groundColor = L(p.gnd); G.hemi.intensity = p.ambI;
  G.uni.rim.value = L(p.sun); G.uni.rimI.value = p.dark ? .35 : .55; G.grade = p.dark ? 1 : 0;
};
/* The key light comes from the front left so faces read, while the sky keeps its own low sun. */
G.focus = v => { const s = 44 / 2048 * 4, x = Math.round(v.x / s) * s, z = Math.round(v.z / s) * s, el = G.look && G.look.dark ? .95 : .5 + G.look.el * .35; G.sun.target.position.set(x, 0, z); G.sun.position.set(x - 30, el * 46, z + 17); G.sky.position.copy(G.cam.position); };

/* ---------- finishing: bloom, tilt-shift, film grade ---------- */
const QUAD = 'varying vec2 uv_; void main(){ uv_=uv; gl_Position=vec4(position.xy,0.,1.); }';
G.makePost = () => {
  G.qScene = new THREE.Scene(); G.qCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); G.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); G.quad.frustumCulled = false; G.qScene.add(G.quad);
  const M = (u, f) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: QUAD, fragmentShader: 'varying vec2 uv_; ' + f, depthTest: false, depthWrite: false });
  G.mDown = M({ t: { value: null }, px: { value: new THREE.Vector2() }, cut: { value: 0 } }, `uniform sampler2D t; uniform vec2 px; uniform float cut;
    void main(){ vec3 c=min(texture2D(t,uv_).rgb,vec3(30.))*4.; c+=min(texture2D(t,uv_+px*vec2(-1,-1)).rgb,vec3(30.)); c+=min(texture2D(t,uv_+px*vec2(1,-1)).rgb,vec3(30.)); c+=min(texture2D(t,uv_+px*vec2(-1,1)).rgb,vec3(30.)); c+=min(texture2D(t,uv_+px).rgb,vec3(30.)); c/=8.;
    if(cut>0.){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(cut,cut*2.2,l); } gl_FragColor=vec4(c,1.); }`);
  G.mUp = M({ t: { value: null }, b: { value: null }, px: { value: new THREE.Vector2() } }, `uniform sampler2D t,b; uniform vec2 px;
    void main(){ vec3 c=vec3(0.); c+=texture2D(t,uv_+px*vec2(-2,0)).rgb+texture2D(t,uv_+px*vec2(2,0)).rgb+texture2D(t,uv_+px*vec2(0,2)).rgb+texture2D(t,uv_+px*vec2(0,-2)).rgb; c+=2.*(texture2D(t,uv_+px*vec2(-1,1)).rgb+texture2D(t,uv_+px).rgb+texture2D(t,uv_+px*vec2(1,-1)).rgb+texture2D(t,uv_-px).rgb); gl_FragColor=vec4(c/12.+texture2D(b,uv_).rgb,1.); }`);
  G.mOut = M({ t: { value: null }, s1: { value: null }, s2: { value: null }, b: { value: null }, tilt: { value: 1 }, flash: { value: 0 }, time: G.uni.time, dark: { value: 0 }, fade: { value: 0 }, asp: { value: 1.7 } }, `uniform sampler2D t,s1,s2,b; uniform float tilt,flash,time,dark,fade,asp;
    vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
    void main(){ vec3 c=texture2D(t,uv_).rgb; float k=smoothstep(.2,.52,abs(uv_.y-.47))*tilt; vec3 s=mix(texture2D(s1,uv_).rgb,texture2D(s2,uv_).rgb,clamp(k*1.6-.4,0.,1.)); c=mix(c,s,clamp(k*1.7,0.,1.));
      c+=texture2D(b,uv_).rgb*.17; c=aces(c*.72);  c=pow(c,vec3(1./2.2)); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.22-dark*.3); c=mix(c,c*c*(3.-2.*c),.22);
      vec2 q=(uv_-.5)*vec2(min(asp,1.6)/1.6,1.); c*=1.-dot(q,q)*(.55+dark*.35); c+=flash*vec3(1.,.95,.85); c*=1.-fade; c+=(fract(sin(dot(uv_*997.+time,vec2(12.9898,78.233)))*43758.5)-.5)*.018; gl_FragColor=vec4(c,1.); }`);
};
G.pass = (mat, to) => { G.quad.material = mat; G.r.setRenderTarget(to); G.r.render(G.qScene, G.qCam); };
G.size = (cssW, cssH) => {
  G.css = [cssW, cssH]; const dpr = Math.min(window.devicePixelRatio || 1, 3); let h = cssH * dpr;
  const tall = cssH > cssW ? 16 / 9 : 1; if (G.res === 'auto') h = Math.min(h, 2160 * tall) * G.autoScale; else h = +G.res * tall;
  let w = h * cssW / cssH; const cap = Math.min(1, 8.6e6 / (w * h)); w = Math.max(2, Math.round(w * Math.sqrt(cap))); h = Math.max(2, Math.round(h * Math.sqrt(cap)));
  if (G.w === w && G.h === h) return; G.w = w; G.h = h; G.r.setSize(w, h, false);
  (G.rts || []).forEach(x => x.dispose()); const o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
  const mk = (d, x = {}) => { const t = new THREE.WebGLRenderTarget(Math.max(1, w >> d), Math.max(1, h >> d), { ...o, ...x }); G.rts.push(t); return t; }; G.rts = [];
  G.main = mk(0, { depthBuffer: true, samples: G.noAA ? 0 : 4 }); G.s1 = mk(1); G.s2 = mk(2); G.s3 = mk(3); G.s2b = mk(2);
  const n = Math.max(4, Math.round(Math.log2(h)) - 5); G.bd = []; G.bu = []; for (let i = 0; i < n; i++) { G.bd.push(mk(i + 2)); G.bu.push(mk(i + 2)); }
  G.cam.aspect = w / h; G.cam.updateProjectionMatrix();
};
G.draw = () => {
  const r = G.r, d = G.mDown.uniforms, u = G.mUp.uniforms, o = G.mOut.uniforms, px = (v, t) => v.value.set(1 / t.width, 1 / t.height);
  r.setRenderTarget(G.main); r.render(G.scene, G.cam);
  const down = (a, b, cut = 0) => { d.t.value = a.texture; px(d.px, a); d.cut.value = cut; G.pass(G.mDown, b); };
  down(G.main, G.s1); down(G.s1, G.s2); down(G.s2, G.s3); u.t.value = G.s3.texture; u.b.value = G.black || (G.black = new THREE.DataTexture(new Uint8Array(4), 1, 1), G.black.needsUpdate = true, G.black); px(u.px, G.s3); G.pass(G.mUp, G.s2b);
  down(G.s1, G.bd[0], .95); for (let i = 1; i < G.bd.length; i++) down(G.bd[i - 1], G.bd[i]);
  let last = G.bd[G.bd.length - 1]; for (let i = G.bd.length - 2; i >= 0; i--) { u.t.value = last.texture; u.b.value = G.bd[i].texture; px(u.px, last); G.pass(G.mUp, G.bu[i]); last = G.bu[i]; }
  o.t.value = G.main.texture; o.s1.value = G.s1.texture; o.s2.value = G.s2b.texture; o.b.value = last.texture; o.tilt.value = G.tilt; o.flash.value = G.calm ? G.flash * .3 : G.flash; o.dark.value = G.grade || 0; o.fade.value = G.fade || 0; o.asp.value = G.w / G.h; G.pass(G.mOut, null);
};
G.adapt = dt => { if (G.res !== 'auto') return; G.frames.push(dt); if (G.frames.length < 50) return; const a = G.frames.sort((x, y) => x - y)[30]; G.frames = []; const s = G.autoScale; if (a > .024) G.autoScale = Math.max(.42, s * .84); else if (a < .0125 && s < 1 && !G.capped) { G.autoScale = Math.min(1, s * 1.08); G.ups = (G.ups || 0) + 1; if (G.ups > 6) G.capped = true; } if (s !== G.autoScale) G.size(...G.css); };

/* ---------- materials ---------- */
const rimHook = (m, extra = '') => { m.onBeforeCompile = s => { s.uniforms.rimC = G.uni.rim; s.uniforms.rimI = G.uni.rimI; s.uniforms.time = G.uni.time;
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 rimC; uniform float rimI; uniform float time;').replace('#include <opaque_fragment>', `float rm=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.); outgoingLight+=rimC*diffuseColor.rgb*rm*rimI*1.8+rimC*rm*rimI*.12; ${extra}\n#include <opaque_fragment>`); }; return m; };
const MAT = {
  clay: rimHook(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .78, metalness: 0 })),
  shiny: rimHook(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .28, metalness: .25 })),
  glow: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
  ghost: rimHook(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5, transparent: true, opacity: .82 }))
};
const grain = m => { m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 wp;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvec4 w4=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nw4=instanceMatrix*w4;\n#endif\nwp=(modelMatrix*w4).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 wp; float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`)
   .replace('#include <color_fragment>', '#include <color_fragment>\nvec2 gp=wp.xz+wp.y*vec2(.7,.9); float gr=n2(gp*3.1)*.5+n2(gp*9.)*.3+n2(gp*31.)*.2; diffuseColor.rgb*=.8+gr*.42;'); }; return m; };
MAT.ground = grain(new THREE.MeshLambertMaterial({ vertexColors: true }));
MAT.stone = grain(new THREE.MeshLambertMaterial({ vertexColors: true }));

/* ---------- clay: primitives merged into one mesh with painted vertices ---------- */
const PRIM = {}; const prim = (k, f) => PRIM[k] || (PRIM[k] = (g => g.index ? g.toNonIndexed() : g)(f()));
const softBox = (r = .18) => prim('box' + r, () => { const g = new THREE.BoxGeometry(1, 1, 1, 5, 5, 5), p = g.attributes.position, v = new V3(), q = new V3(), k = .5 - r; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); q.set(clamp(v.x, -k, k), clamp(v.y, -k, k), clamp(v.z, -k, k)); v.sub(q); if (v.lengthSq() > 0) v.normalize().multiplyScalar(r); v.add(q); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals();
  const n = g.attributes.normal; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); q.set(clamp(v.x, -k, k), clamp(v.y, -k, k), clamp(v.z, -k, k)); v.sub(q); if (v.lengthSq() > 1e-9) { v.normalize(); n.setXYZ(i, v.x, v.y, v.z); } } return g; });
const SHAPE = {
  ball: () => prim('ball', () => new THREE.SphereGeometry(.5, 20, 14)), box: () => softBox(.12), brick: () => softBox(.05), pill: () => softBox(.34), cyl: () => prim('cyl', () => new THREE.CylinderGeometry(.5, .5, 1, 18)),
  cone: () => prim('cone', () => new THREE.ConeGeometry(.5, 1, 18)), taper: () => prim('taper', () => new THREE.CylinderGeometry(.32, .5, 1, 18)), flare: () => prim('flare', () => new THREE.CylinderGeometry(.5, .34, 1, 18)), ring: () => prim('ring', () => new THREE.TorusGeometry(.42, .085, 10, 26)),
  gem: () => prim('gem', () => new THREE.OctahedronGeometry(.5)), slab: () => prim('slab', () => new THREE.BoxGeometry(1, 1, 1)), rock: () => prim('rock', () => new THREE.DodecahedronGeometry(.5)), half: () => prim('half', () => new THREE.SphereGeometry(.5, 20, 10, 0, 6.2832, 0, 1.5708)), spike: () => prim('spike', () => new THREE.ConeGeometry(.5, 1, 6)), prism: () => prim('prism', () => { const s = new THREE.Shape(); s.moveTo(-.5, 0); s.lineTo(.5, 0); s.lineTo(0, 1); const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }); g.translate(0, 0, -.5); return g; }),
  bell: () => prim('bell', () => new THREE.LatheGeometry([[0, .5], [.1, .5], [.2, .46], [.27, .36], [.295, .2], [.31, 0], [.345, -.2], [.42, -.37], [.5, -.46], [.5, -.5], [.44, -.5], [.3, -.2], [0, .2]].map(p => new THREE.Vector2(...p)), 30)), pot: () => prim('pot', () => new THREE.LatheGeometry([[0, -.5], [.24, -.5], [.42, -.22], [.46, .05], [.34, .32], [.24, .4], [.31, .5], [.25, .5], [.18, .38], [0, .3]].map(p => new THREE.Vector2(...p)), 24))
};
class Mold {
  constructor() { this.list = { clay: [], shiny: [], glow: [], ghost: [] }; this.kind = 'clay'; }
  as(k) { this.kind = k; return this; }
  /* add(shape, colour, [x,y,z], [sx,sy,sz], [rx,ry,rz], brightness) */
  add(shape, color, p = [0, 0, 0], s = [1, 1, 1], r = [0, 0, 0], k = 1) { if (typeof s === 'number') s = [s, s, s]; const m = new THREE.Matrix4().compose(new V3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new V3(...s)); this.list[this.kind].push([SHAPE[shape](), C(color).multiplyScalar(k), m]); return this; }
  geo(kind) {
    const L = this.list[kind]; let n = 0; for (const [g] of L) n += g.attributes.position.count; const P = new Float32Array(n * 3), N = new Float32Array(n * 3), K = new Float32Array(n * 3), v = new V3(), nm = new THREE.Matrix3(); let o = 0;
    for (const [g, c, m] of L) { const a = g.attributes.position, b = g.attributes.normal; nm.getNormalMatrix(m); const flip = m.determinant() < 0; for (let i = 0; i < a.count; i++) { const j = flip ? i - i % 3 + 2 - i % 3 : i; v.fromBufferAttribute(a, j).applyMatrix4(m); P.set([v.x, v.y, v.z], o); v.fromBufferAttribute(b, j).applyMatrix3(nm).normalize(); N.set([v.x, v.y, v.z], o); K.set([c.r, c.g, c.b], o); o += 3; } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(K, 3)); return g;
  }
  mesh(parent, x = 0, y = 0, z = 0) { const g = new THREE.Group(); g.position.set(x, y, z); for (const k in this.list) if (this.list[k].length) { const m = new THREE.Mesh(this.geo(k), MAT[k]); m.castShadow = k !== 'glow'; m.receiveShadow = k !== 'glow'; g.add(m); } if (parent) parent.add(g); return g; }
}
/* Many copies of one mold, placed at [x,y,z,scale,turn]. */
function scatter(mold, spots, parent, { cast = true, mat } = {}) { if (!spots.length) return; const q = new THREE.Object3D(); for (const k in mold.list) if (mold.list[k].length) { const m = new THREE.InstancedMesh(mold.geo(k), mat && k === 'clay' ? mat : MAT[k], spots.length); spots.forEach((s, i) => { q.position.set(s[0], s[1], s[2]); q.scale.setScalar(s[3] || 1); if (s[5]) q.scale.y *= s[5]; q.rotation.set(0, s[4] || 0, 0); q.updateMatrix(); m.setMatrixAt(i, q.matrix); }); m.castShadow = cast && k !== 'glow'; m.receiveShadow = k !== 'glow'; m.frustumCulled = false; parent.add(m); } }

/* ---------- glowing motes ---------- */
class Motes {
  constructor(n) { this.n = n; this.i = 0; this.live = []; const g = this.g = new THREE.BufferGeometry(); this.p = new Float32Array(n * 3); this.c = new Float32Array(n * 3); this.s = new Float32Array(n); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.c, 3)); g.setAttribute('size', new THREE.BufferAttribute(this.s, 1));
    this.u = { h: { value: 1000 } }; const m = new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'attribute vec3 color; attribute float size; varying vec3 c; uniform float h; void main(){ c=color; vec4 v=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; gl_PointSize=min(size*h/-v.z,h*.3); }', fragmentShader: 'varying vec3 c; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=smoothstep(1.,0.,d); gl_FragColor=vec4(c*(a*a+pow(a,8.)*2.),1.); }' });
    this.m = new THREE.Points(g, m); this.m.frustumCulled = false; G.scene.add(this.m); for (let i = 0; i < n; i++) this.live.push(null); }
  add(o) { this.live[this.i] = Object.assign({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, g: 0, drag: 0, s: .2, life: 1, c: [1, .7, .3], age: 0 }, o); this.i = (this.i + 1) % this.n; }
  burst(at, n, f) { for (let i = 0; i < n; i++) this.add({ x: at.x, y: at.y, z: at.z, ...f(Math.random, i) }); }
  clear() { this.live.fill(null); }
  step(dt) { this.u.h.value = G.h * 1.6; for (let i = 0; i < this.n; i++) { const o = this.live[i]; if (!o) { this.s[i] = 0; continue; } o.age += dt; if (o.age >= o.life) { this.live[i] = null; this.s[i] = 0; continue; } const k = 1 - o.drag * dt; o.vx *= k; o.vy = o.vy * k - o.g * dt; o.vz *= k; if (o.wob) { o.vx += Math.sin(G.t * 1.3 + i) * o.wob * dt; o.vy += Math.cos(G.t * 1.7 + i * 2) * o.wob * dt; } o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; const t = o.age / o.life, a = o.soft ? Math.sin(t * 3.1416) : 1 - t; this.p.set([o.x, o.y, o.z], i * 3); this.c.set([o.c[0] * a, o.c[1] * a, o.c[2] * a], i * 3); this.s[i] = o.s * (o.grow ? 1 + t * o.grow : 1); }
    for (const k in this.g.attributes) this.g.attributes[k].needsUpdate = true; }
}

/* ---------- water ---------- */
function makeWater(w, h, depthAt, tint) { const g = new THREE.PlaneGeometry(w, h, Math.round(w), Math.round(h)); g.rotateX(-Math.PI / 2); g.translate(w / 2, 0, h / 2); const p = g.attributes.position, d = new Float32Array(p.count); for (let i = 0; i < p.count; i++) d[i] = depthAt(p.getX(i), p.getZ(i)); g.setAttribute('dep', new THREE.BufferAttribute(d, 1));
  const u = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { tint: { value: C(tint) } }]); u.time = G.uni.time; u.sunC = G.uni.sunC; u.sunD = G.uni.sunD; u.low = G.skyU.low; u.top = G.skyU.top; u.mid = G.skyU.mid;
  const m = new THREE.ShaderMaterial({ uniforms: u, fog: true, transparent: true, vertexShader: `attribute float dep; varying float dp; varying vec3 wp; #include <fog_pars_vertex>
    void main(){ dp=dep; vec4 w=modelMatrix*vec4(position,1.); wp=w.xyz; vec4 mvPosition=viewMatrix*w; gl_Position=projectionMatrix*mvPosition; #include <fog_vertex>
    }`.replace(/#include/g, '\n#include'), fragmentShader: `uniform vec3 tint,sunC,sunD,low,mid,top; uniform float time; varying float dp; varying vec3 wp; #include <fog_pars_fragment>
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float hh(vec2 p){ return n(p*.9+vec2(time*.22,time*.1))*.6+n(p*2.3-vec2(time*.3,time*.17))*.3+n(p*5.+time*.4)*.12; }
    void main(){ vec2 p=wp.xz; float e=.12; float a=hh(p); vec3 N=normalize(vec3((a-hh(p+vec2(e,0.)))*1.1,1.,(a-hh(p+vec2(0.,e)))*1.1)); vec3 V=normalize(cameraPosition-wp); vec3 R=reflect(-V,N); float fr=.1+.9*pow(1.-max(dot(N,V),0.),4.); vec3 sk=mix(low,mid,smoothstep(0.,.2,R.y)); sk=mix(sk,top,smoothstep(.12,.7,R.y)); vec3 c=mix(tint*(.55+.5*a),sk,clamp(fr+.18,0.,1.)); c+=sunC*pow(max(dot(R,normalize(sunD)),0.),130.)*1.9; float f=smoothstep(.17,.02,dp+sin(time*1.2+a*7.)*.03+(a-.5)*.12); c=mix(c,vec3(1.,.95,.88)*.95,f*.75); gl_FragColor=vec4(c,clamp(.5+dp*1.6,0.,.96)); #include <fog_fragment>
    }`.replace(/#include/g, '\n#include') }); const M = new THREE.Mesh(g, m); M.renderOrder = 2; return M; }
