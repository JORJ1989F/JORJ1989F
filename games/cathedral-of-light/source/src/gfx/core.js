// Cathedral of Light - picture quality, lens and light. Produced by Jack Orville Rose Jr
import * as THREE from 'three';
export const QUALITY = {
  laptop:{ h:900,  msaa:2, shadow:1024, ball:64,  shells:5,  bloom:.5, back:.6, fx:.5, ao:0 },
  hd:    { h:1080, msaa:4, shadow:2048, ball:128, shells:8,  bloom:.6, back:1, fx:1, ao:10 },
  qhd:   { h:1440, msaa:4, shadow:2048, ball:192, shells:10, bloom:.5, back:1, fx:1, ao:12 },
  uhd:   { h:2160, msaa:4, shadow:4096, ball:256, shells:14, bloom:.4, back:1, fx:1, ao:14 },
};
const FS = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`;
export class Core {
  constructor(canvas, q = 'hd') {
    this.r = new THREE.WebGLRenderer({ canvas, antialias:false, alpha:false, powerPreference:'high-performance', stencil:false });
    this.r.outputColorSpace = THREE.LinearSRGBColorSpace; this.r.toneMapping = THREE.NoToneMapping; this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFSoftShadowMap; this.r.info.autoReset = false;
    this.cam = new THREE.PerspectiveCamera(26, 1, .5, 400); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.qs = new THREE.Scene(); this.qs.add(this.quad); this.qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.scale = 1; this.setQuality(q);
    this.final = new THREE.ShaderMaterial({ depthTest:false, depthWrite:false, vertexShader:FS, uniforms:{ t:{ value:null }, b:{ value:null }, a:{ value:null }, aoK:{ value:0 }, px:{ value:new THREE.Vector2() }, time:{ value:0 }, expo:{ value:1 }, bloom:{ value:1 }, vig:{ value:.32 }, fade:{ value:0 }, fadeC:{ value:new THREE.Color(0, 0, 0) }, ca:{ value:0 }, sat:{ value:1.12 }, gamma:{ value:1 }, focus:{ value:0 }, tint:{ value:new THREE.Color(1, 1, 1) }, cb:{ value:0 } },
      fragmentShader:`#define saturate(a) clamp(a,0.,1.)
      uniform float toneMappingExposure; varying vec2 vUv; uniform sampler2D t,b,a; uniform vec2 px; uniform float aoK; uniform float time,expo,bloom,vig,fade,ca,sat,gamma; uniform vec3 fadeC,tint; uniform int cb;
      const mat3 L2020=mat3(vec3(.6274,.0691,.0164),vec3(.3293,.9195,.0880),vec3(.0433,.0113,.8956)); const mat3 T2020=mat3(vec3(1.6605,-.1246,-.0182),vec3(-.5876,1.1329,-.1006),vec3(-.0728,-.0083,1.1187));
      vec3 agxC(vec3 x){ vec3 a=x*x,c=a*a; return 15.5*c*a-40.14*c*x+31.96*c-6.868*a*x+.4298*a+.1191*x-.00232; }
      vec3 agx(vec3 c){ const mat3 I=mat3(vec3(.856627153315983,.137318972929847,.11189821299995),vec3(.0951212405381588,.761241990602591,.0767994186031903),vec3(.0482516061458583,.101439036467562,.811302368396859)); const mat3 O=mat3(vec3(1.1271005818144368,-.1413297634984383,-.14132976349843826),vec3(-.11060664309660323,1.157823702216272,-.11060664309660294),vec3(-.016493938717834573,-.016493938717834257,1.2519364065950405));
        c=L2020*c; c=I*c; c=max(c,1e-10); c=log2(c); c=(c+12.47393)/(4.026069+12.47393); c=clamp(c,0.,1.); c=agxC(c); float l=dot(c,vec3(.2126,.7152,.0722)); c=pow(max(vec3(0.),c),vec3(1.08)); c=l+(c-l)*1.16; c=O*c; c=pow(max(vec3(0.),c),vec3(2.2)); return clamp(T2020*c,0.,1.); }
      float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      void main(){ vec2 d=vUv-.5; float r2=dot(d,d); vec3 c; if(ca>0.){ vec2 o=d*r2*ca; c=vec3(texture2D(t,vUv+o).r,texture2D(t,vUv).g,texture2D(t,vUv-o).b);} else c=texture2D(t,vUv).rgb; if(!(c.r+c.g+c.b<1e6)) c=vec3(0.);
        if(aoK>0.){ float ao=texture2D(a,vUv).r; c*=mix(ao,1.,clamp(max(c.r,max(c.g,c.b))*.5-.1,0.,.85)); } vec3 sh=(c*4.-texture2D(t,vUv+vec2(1.,0.)/px).rgb-texture2D(t,vUv-vec2(1.,0.)/px).rgb-texture2D(t,vUv+vec2(0.,1.)/px).rgb-texture2D(t,vUv-vec2(0.,1.)/px).rgb); if(sh.r+sh.g+sh.b<1e4) c=max(c+clamp(sh,-.25,.25)*.10,0.); c+=texture2D(b,vUv).rgb*bloom; c*=expo*tint; c*=1.-vig*smoothstep(.12,.62,r2); c=agx(c); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,sat);
        c=mix(c,fadeC,fade); c=pow(clamp(c,0.,1.),vec3(gamma)); c=mix(12.92*c,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); c+=(h(vUv*px+fract(time))-.5)*.016; gl_FragColor=vec4(c,1.); }` });
    this.copy = new THREE.ShaderMaterial({ depthTest:false, depthWrite:false, vertexShader:FS, uniforms:{ t:{ value:null }, d:{ value:new THREE.Vector2() }, k:{ value:1 } }, fragmentShader:`varying vec2 vUv; uniform sampler2D t; uniform vec2 d; uniform float k; void main(){ vec3 c=vec3(0.); float w=0.; for(float i=-6.;i<=6.;i++){ float g=exp(-i*i/14.); c+=min(texture2D(t,vUv+d*i).rgb,vec3(40.))*g; w+=g; } gl_FragColor=vec4(c/w*k,1.); }` });
  }
  setQuality(q) { this.qn = q; this.q = QUALITY[q] || QUALITY.hd; this.dirty = true; }
  resize(w, h) {
    this.vw = w; this.vh = h; const pr = Math.min(2, devicePixelRatio || 1), full = h * pr, short = Math.min(w, h) * pr; const k = Math.min(1, this.q.h / Math.min(full, short * 1.25)) * this.scale; const W = Math.max(2, Math.round(w * pr * k)), H = Math.max(2, Math.round(h * pr * k));
    if (W === this.W && H === this.H && !this.dirty) return false; this.W = W; this.H = H; this.dirty = false; this.r.setPixelRatio(1); this.r.setSize(W, H, false);
    this.rt?.depthTexture?.dispose(); this.rt?.dispose(); this.rt = new THREE.WebGLRenderTarget(W, H, { type:THREE.HalfFloatType, samples:this.q.msaa }); this.rt.depthTexture = new THREE.DepthTexture(W, H, THREE.UnsignedIntType); this.aort?.forEach(x => x.dispose()); this.aort = [0, 1].map(() => new THREE.WebGLRenderTarget(Math.round(W/2), Math.round(H/2), { depthBuffer:false }));
    this.brt?.forEach(x => x.dispose()); const f = this.q.bloom; this.brt = [0, 1].map(() => new THREE.WebGLRenderTarget(Math.round(W*f/2), Math.round(H*f/2), { type:THREE.HalfFloatType, depthBuffer:false })); this.brt2?.forEach(x => x.dispose()); this.brt2 = [0, 1].map(() => new THREE.WebGLRenderTarget(Math.max(2, Math.round(W*f/8)), Math.max(2, Math.round(H*f/8)), { type:THREE.HalfFloatType, depthBuffer:false }));
    this.bright = this.bright || new THREE.ShaderMaterial({ depthTest:false, depthWrite:false, vertexShader:FS, uniforms:{ t:{ value:null }, px:{ value:new THREE.Vector2() } }, fragmentShader:`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-.5:.5,(i==0||i==2)?-.5:.5)*px; vec3 s=min(texture2D(t,vUv+o).rgb,vec3(30.)); float l=max(s.r,max(s.g,s.b)); if(!(l>=0.&&l<=30.)) continue; c+=s*smoothstep(.85,2.4,l)/(1.+l*.08);} gl_FragColor=vec4(c*.25,1.); }` });
    this.mixb = this.mixb || new THREE.ShaderMaterial({ depthTest:false, depthWrite:false, transparent:true, blending:THREE.AdditiveBlending, vertexShader:FS, uniforms:{ t:{ value:null } }, fragmentShader:`varying vec2 vUv; uniform sampler2D t; void main(){ gl_FragColor=vec4(texture2D(t,vUv).rgb*.75,1.); }` });
    return true;
  }
  pass(m, rt, clear = true) { this.quad.material = m; this.r.setRenderTarget(rt); const a = this.r.autoClear; this.r.autoClear = clear; this.r.render(this.qs, this.qc); this.r.autoClear = a; }
  blur(src, a, b, k = 1, s = 1) { const c = this.copy.uniforms; c.k.value = 1; c.t.value = src.texture; c.d.value.set(s / a.width, 0); this.pass(this.copy, b); c.t.value = b.texture; c.d.value.set(0, s / a.height); c.k.value = k; this.pass(this.copy, a); }
  // contact shadows from depth: corners, joints and carving read as solid
  ao(src, dst, cam, o = {}) {
    if (!this.aoM) this.aoM = new THREE.ShaderMaterial({ depthTest:false, depthWrite:false, defines:{ N:28 }, vertexShader:FS, uniforms:{ t:{ value:null }, d:{ value:null }, pi:{ value:new THREE.Matrix4() }, p:{ value:new THREE.Matrix4() }, res:{ value:new THREE.Vector2() }, rad:{ value:.5 }, k:{ value:1 }, only:{ value:0 } }, fragmentShader:`varying vec2 vUv; uniform sampler2D t,d; uniform mat4 pi,p; uniform vec2 res; uniform float rad,k,only;
      vec3 P(vec2 u){ float z=texture2D(d,u).r; vec4 q=pi*vec4(vec3(u,z)*2.-1.,1.); return q.xyz/q.w; } float h(vec2 q){ return fract(52.9829189*fract(dot(q,vec2(.06711056,.00583715)))); }
      void main(){ vec3 c=texture2D(t,vUv).rgb; float z=texture2D(d,vUv).r; if(z>=.99999){ gl_FragColor=vec4(only>.5?vec3(1.):c,1.); return; } vec3 o=P(vUv); vec2 e=1./res; vec3 r1=P(vUv+vec2(e.x,0.))-o,r2=o-P(vUv-vec2(e.x,0.)),u1=P(vUv+vec2(0.,e.y))-o,u2=o-P(vUv-vec2(0.,e.y)); vec3 n=normalize(cross(abs(r1.z)<abs(r2.z)?r1:r2,abs(u1.z)<abs(u2.z)?u1:u2)); float a=0.,j=h(gl_FragCoord.xy)*6.283; float sr=clamp(rad*p[1][1]*.5/-o.z,.004,.13);
        for(int i=0;i<N;i++){ float f=(float(i)+.5)/float(N); float r=sr*f*f+.0012; float an=float(i)*2.39996+j; vec2 uv=vUv+vec2(cos(an)*res.y/res.x,sin(an))*r; vec3 v=P(uv)-o; float l=length(v); float w=1.-smoothstep(rad*.6,rad*1.6,l); a+=max(0.,dot(n,v/max(l,1e-4))-.10)*w; } a=clamp(1.-a/float(N)*2.1*k,0.,1.); a=mix(a,1.,smoothstep(40.,120.,-o.z)); if(only>.5){ gl_FragColor=vec4(vec3(a),1.); return; } vec3 aa=mix(vec3(a),vec3(1.),clamp(c*.12,0.,.7)); gl_FragColor=vec4(c*aa,1.); }` });
    const m = this.aoM, u = m.uniforms; if (m.defines.N !== (o.n || 28)) { m.defines.N = o.n; m.needsUpdate = true; } u.t.value = src.texture; u.d.value = src.depthTexture; u.pi.value.copy(cam.projectionMatrixInverse); u.p.value.copy(cam.projectionMatrix); u.res.value.set(src.width, src.height); u.rad.value = o.rad || .5; u.k.value = o.k || 1; u.only.value = o.only || 0; this.pass(m, dst);
  }
  render(scene, cam, t) {
    const r = this.r; r.info.reset(); r.setRenderTarget(this.rt); r.clear(); r.render(scene, cam);
    this.bright.uniforms.t.value = this.rt.texture; this.bright.uniforms.px.value.set(1/this.W, 1/this.H); const [a, b] = this.brt, [c, d] = this.brt2;
    this.pass(this.bright, a); this.blur(a, c, d, 1, 1); this.blur(c, c, d, 1.0, 1.7); this.blur(a, a, b, 1, 1); this.mixb.uniforms.t.value = c.texture; this.pass(this.mixb, a, false);
    if (this.q.ao) { this.ao(this.rt, this.aort[0], cam, { rad:.42, k:1.25, n:this.q.ao, only:1 }); this.blur(this.aort[0], this.aort[0], this.aort[1], 1, .8); }
    const u = this.final.uniforms; u.a.value = this.aort[0].texture; u.aoK.value = this.q.ao ? 1 : 0; u.t.value = this.rt.texture; u.b.value = a.texture; u.px.value.set(this.W, this.H); u.time.value = t % 7; this.pass(this.final, null);
  }
}
