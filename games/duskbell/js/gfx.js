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
  { top: '#1d3372', mid: '#b84f86', low: '#ff8560', sun: '#ffb79a', sunI: 2.7, amb: '#a8b2e4', gnd: '#574262', ambI: 1.5, fog: '#a3608f', el: .14, stars: .5, moon: 0 },
  { top: '#0c1c3d', mid: '#2b4a78', low: '#5f7fa6', sx: -.2, sun: '#d2deff', sunI: 2.1, amb: '#a4b4e0', gnd: '#454a62', ambI: 1.6, fog: '#2c456b', el: .6, stars: 1, moon: 1 },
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
  G.small = Settings.detail === 'low' || matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 900;
  const r = G.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.setPixelRatio(1); r.info.autoReset = true;
  const s = G.scene; s.fog = new THREE.Fog('#eaa582', 22, 95);
  G.hemi = new THREE.HemisphereLight('#8fb2c4', '#6b4a3c', 1.1); s.add(G.hemi);
  const d = G.sun = new THREE.DirectionalLight('#ffb163', 3); d.castShadow = true; d.shadow.mapSize.set(G.small ? 2048 : 4096, G.small ? 2048 : 4096); d.shadow.radius = 2.2;
  Object.assign(d.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 90 }); d.shadow.bias = -.0004; d.shadow.normalBias = .03; s.add(d, d.target);
  G.lamps = []; for (let i = 0; i < 6; i++) { const p = new THREE.PointLight('#ffb468', 0, 9, 1.6); s.add(p); G.lamps.push(p); }
  G.makeSky(); G.makePost(); G.bakeSurfaces(); G.pm = new THREE.PMREMGenerator(r); G.fx = new Motes(1400); G.setSky(SKIES[0]); G.makeEnv();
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
  G.uni.sunD.value.set(p.sx === undefined ? -.62 : p.sx, p.el, -.55).normalize(); G.sun.color = L(p.sun).lerp(C('#fff6ea'), .38); G.sun.intensity = p.sunI * 1.12; G.hemi.color = L(p.amb).lerp(C('#ffffff'), .28); G.hemi.groundColor = L(p.gnd); G.hemi.intensity = p.ambI * .8; G.envLate = 2;
  G.uni.rim.value = L(p.sun); G.uni.rimI.value = p.dark ? .35 : .55; G.grade = p.dark ? 1 : 0;
};
/* a blurred picture of the sky, for metal, glass and polished things to reflect */
G.makeEnv = () => { const p = G.look, r = G.r; G.envLate = 0; G.envN = 0; if (!G.envS) { G.envM = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { a: { value: C('#fff') }, b: { value: C('#fff') }, c: { value: C('#fff') }, g: { value: C('#fff') }, s: { value: C('#fff') }, d: G.uni.sunD, m: { value: C('#fff') } }, vertexShader: 'varying vec3 v; void main(){ v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec3 v; uniform vec3 a,b,c,g,s,d,m; void main(){ vec3 n=normalize(v); vec3 k=mix(c,b,smoothstep(-.02,.2,n.y)); k=mix(k,a,smoothstep(.15,.7,n.y)); k=mix(g*.55,k,smoothstep(-.12,.04,n.y)); k+=m*.22; vec3 l=normalize(vec3(-.6,.7,.4)); k+=s*pow(max(dot(n,l),0.),24.)*3.; k+=s*pow(max(dot(n,normalize(d)),0.),40.)*2.; gl_FragColor=vec4(k,1.); }' }); G.envS = new THREE.Scene(); G.envS.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 20), G.envM)); }
  const u = G.envM.uniforms; u.a.value.set(p.top); u.b.value.set(p.mid); u.c.value.set(p.low); u.g.value.set(p.gnd); u.s.value.set(p.sun); u.m.value.set(p.amb); const old = G.envT, now = G.pm.fromScene(G.envS, .02); G.scene.environment = now.texture; G.envT = now; if (old) old.dispose(); r.setRenderTarget(null); };
/* The key light comes from the front left so faces read, while the sky keeps its own low sun. */
G.focus = v => { const s = 44 / 4096 * 8, x = Math.round(v.x / s) * s, z = Math.round(v.z / s) * s, el = G.look && G.look.dark ? .95 : .5 + G.look.el * .35; G.sun.target.position.set(x, 0, z); G.sun.position.set(x - 30, el * 46, z + 17); G.sky.position.copy(G.cam.position); };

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
  /* soft contact shadows, worked out from depth */
  G.mAO = M({ d: { value: null }, inv: { value: new THREE.Matrix4() }, pr: { value: new THREE.Matrix4() }, px: { value: new THREE.Vector2() }, rad: { value: .7 } }, `uniform highp sampler2D d; uniform mat4 inv,pr; uniform vec2 px; uniform float rad;
    vec3 P(vec2 u){ u=(floor(u/px+.25)+.5)*px; vec4 p=inv*vec4(u*2.-1.,texture2D(d,u).r*2.-1.,1.); return p.xyz/p.w; }
    void main(){ float z0=texture2D(d,(floor(uv_/px+.25)+.5)*px).r; if(z0>.99995){ gl_FragColor=vec4(1.); return; } vec3 p=P(uv_); vec3 l=p-P(uv_-vec2(px.x,0.)),r=P(uv_+vec2(px.x,0.))-p,b=p-P(uv_-vec2(0.,px.y)),t=P(uv_+vec2(0.,px.y))-p; vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));
      float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831853,o=0.; vec2 sc=rad*vec2(pr[0][0],pr[1][1])*.5/-p.z; for(int i=0;i<14;i++){ float f=(float(i)+.5)/14.,a=ig+float(i)*2.39996; vec2 q=uv_+vec2(cos(a),sin(a))*sc*sqrt(f)*mix(.35,1.6,f); vec3 v=P(q)-p; float dd=dot(v,v); float R=rad*mix(1.,2.4,f); o+=max(0.,dot(v,n)-.02-.004*-p.z)/(dd+.03)*smoothstep(R*R,0.,dd); }
      gl_FragColor=vec4(vec3(clamp(1.-o*.17,0.,1.)),1.); }`);
  G.mAOb = M({ t: { value: null }, d: { value: null }, px: { value: new THREE.Vector2() }, nf: { value: new THREE.Vector2(.5, 260) } }, `uniform sampler2D t; uniform highp sampler2D d; uniform vec2 px,nf; float Z(vec2 u){ float z=texture2D(d,u).r*2.-1.; return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x)); }
    void main(){ float z=Z(uv_),s=0.,w=0.; for(int y=-2;y<=2;y++) for(int x=-2;x<=2;x++){ vec2 u=uv_+vec2(x,y)*px; float k=max(0.,1.-abs(Z(u)-z)*2.2/(1.+z*.04)); s+=texture2D(t,u).r*k; w+=k; } gl_FragColor=vec4(vec3(s/max(w,.001)),1.); }`);
  G.mOut = M({ ao: { value: null }, ak: { value: 1 }, px: { value: new THREE.Vector2() }, t: { value: null }, s1: { value: null }, s2: { value: null }, b: { value: null }, tilt: { value: 1 }, flash: { value: 0 }, time: G.uni.time, dark: { value: 0 }, fade: { value: 0 }, asp: { value: 1.7 } }, `uniform sampler2D t,s1,s2,b,ao; uniform vec2 px; uniform float ak; uniform float tilt,flash,time,dark,fade,asp;
    vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
    void main(){ vec3 c=texture2D(t,uv_).rgb; vec3 nb=(texture2D(t,uv_+vec2(px.x,0.)).rgb+texture2D(t,uv_-vec2(px.x,0.)).rgb+texture2D(t,uv_+vec2(0.,px.y)).rgb+texture2D(t,uv_-vec2(0.,px.y)).rgb)*.25; vec3 sh=(c-nb)/(1.+max(c,nb)); c=max(c+clamp(sh,-.12,.12)*.7*(1.+c),0.); float k=smoothstep(.31,.62,abs(uv_.y-.47))*tilt*.85; vec3 s=mix(texture2D(s1,uv_).rgb,texture2D(s2,uv_).rgb,clamp(k*1.6-.4,0.,1.)); c=mix(c,s,clamp(k*1.7,0.,1.));
      float lm=max(c.r,max(c.g,c.b)); c*=mix(1.,texture2D(ao,uv_).r,ak*smoothstep(3.2,.9,lm)); c+=texture2D(b,uv_).rgb*.15; c=aces(c*.72);  c=pow(c,vec3(1./2.2)); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.14-dark*.12); c=mix(c,c*c*(3.-2.*c),.26);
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
  G.main = mk(0, { depthBuffer: true, samples: G.noAA ? 0 : 4 }); { const D = G.main.depthTexture = new THREE.DepthTexture(w, h); D.type = THREE.UnsignedIntType; D.minFilter = D.magFilter = THREE.NearestFilter; } G.ao1 = mk(1, { type: THREE.UnsignedByteType }); G.ao2 = mk(1, { type: THREE.UnsignedByteType }); G.s1 = mk(1); G.s2 = mk(2); G.s3 = mk(3); G.s2b = mk(2);
  const n = Math.max(4, Math.round(Math.log2(h)) - 5); G.bd = []; G.bu = []; for (let i = 0; i < n; i++) { G.bd.push(mk(i + 2)); G.bu.push(mk(i + 2)); }
  G.cam.aspect = w / h; G.cam.updateProjectionMatrix();
};
G.draw = () => {
  const r = G.r, d = G.mDown.uniforms, u = G.mUp.uniforms, o = G.mOut.uniforms, px = (v, t) => v.value.set(1 / t.width, 1 / t.height);
  if (G.envLate) { G.envN = (G.envN || 0) + 1; if (G.envLate > 1 || G.envN > 20 || window.TEST) G.makeEnv(); }
  r.setRenderTarget(G.main); r.render(G.scene, G.cam);
  const down = (a, b, cut = 0) => { d.t.value = a.texture; px(d.px, a); d.cut.value = cut; G.pass(G.mDown, b); };
  down(G.main, G.s1); down(G.s1, G.s2); down(G.s2, G.s3); u.t.value = G.s3.texture; u.b.value = G.black || (G.black = new THREE.DataTexture(new Uint8Array(4), 1, 1), G.black.needsUpdate = true, G.black); px(u.px, G.s3); G.pass(G.mUp, G.s2b);
  down(G.s1, G.bd[0], .95); for (let i = 1; i < G.bd.length; i++) down(G.bd[i - 1], G.bd[i]);
  const useAO = !G.small && !G.plain; if (useAO) { const a = G.mAO.uniforms, b = G.mAOb.uniforms; a.d.value = b.d.value = G.main.depthTexture; a.inv.value.copy(G.cam.projectionMatrixInverse); a.pr.value.copy(G.cam.projectionMatrix); a.px.value.set(1 / G.w, 1 / G.h); a.rad.value = Game.mode === 'battle' ? .8 : .7; G.pass(G.mAO, G.ao1); b.t.value = G.ao1.texture; b.nf.value.set(G.cam.near, G.cam.far); px(b.px, G.ao1); G.pass(G.mAOb, G.ao2); o.ao.value = G.ao2.texture; } o.ak.value = useAO ? 1 : 0; o.px.value.set(1 / G.w, 1 / G.h);
  let last = G.bd[G.bd.length - 1]; for (let i = G.bd.length - 2; i >= 0; i--) { u.t.value = last.texture; u.b.value = G.bd[i].texture; px(u.px, last); G.pass(G.mUp, G.bu[i]); last = G.bu[i]; }
  o.t.value = G.main.texture; o.s1.value = G.s1.texture; o.s2.value = G.s2b.texture; o.b.value = last.texture; o.tilt.value = G.tilt; o.flash.value = G.calm ? G.flash * .3 : G.flash; o.dark.value = G.grade || 0; o.fade.value = G.fade || 0; o.asp.value = G.w / G.h; G.pass(G.mOut, null);
};
/* lighter lighting for slower computers: chosen in Settings, or by itself when the picture can't keep up */
G.detail = 'auto'; G.setDetail = low => { if (!!G.plain === !!low) return; G.plain = low; const s = G.sun.shadow, n = low || G.small ? 2048 : 4096; if (s.mapSize.x !== n) { s.mapSize.set(n, n); if (s.map) { s.map.dispose(); s.map = null; } } };
G.adapt = dt => { if (G.res !== 'auto') return; G.frames.push(dt); if (G.frames.length < 50) return; const a = G.frames.sort((x, y) => x - y)[30]; G.frames = []; const s = G.autoScale; if (a > .024 && s < .72 && !G.plain && G.detail === 'auto') G.setDetail(true); else if (a > .024) G.autoScale = Math.max(.42, s * .84); else if (a < .0125 && s < 1 && !G.capped) { G.autoScale = Math.min(1, s * 1.08); G.ups = (G.ups || 0) + 1; if (G.ups > 6) G.capped = true; } if (s !== G.autoScale) G.size(...G.css); };

