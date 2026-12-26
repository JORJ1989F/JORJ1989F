// Renderer, camera, bloom and the final picture. Produced by Jack Orville Rose Jr
import * as THREE from 'three';
import { AGX, NOISE } from './glsl.js';
export const QUALITY = {
  ultra:  { name: '4K',     msaa: 4, max: 2160, plate: '4k', shells: 12, snow: 1800, bloom: 6, fur: true },
  high:   { name: '1440p',  msaa: 4, max: 1440, plate: '4k', shells: 9,  snow: 1500, bloom: 6, fur: true },
  medium: { name: '1080p',  msaa: 2, max: 1080, plate: '2k', shells: 6,  snow: 900,  bloom: 5, fur: true },
  low:    { name: 'Laptop', msaa: 0, max: 720,  plate: '2k', shells: 0,  snow: 350,  bloom: 4, fur: false },
};
const FSV = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
export class Stage {
  constructor(canvas) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false }); r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.autoClear = false; r.info.autoReset = false; r.setPixelRatio(1);
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(40, 1, 1, 400); this.cam.matrixAutoUpdate = true; this.scale = 1; this.avg = 14; this.calm = 0; this.auto = true; this.q = QUALITY.high; this.bright = 1;
    this.fs = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.fs.frustumCulled = false; this.fsScene = new THREE.Scene(); this.fsScene.add(this.fs); this.fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const S = (u, f) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: FSV, fragmentShader: f, depthTest: false, depthWrite: false });
    this.down = S({ t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } }, `varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ return min(texture2D(t,vUv+o*px).rgb,vec3(24.)); } void main(){ vec3 a=s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)); vec3 b=s(vec2(-2,-2))+s(vec2(2,-2))+s(vec2(-2,2))+s(vec2(2,2)); vec3 c=s(vec2(0,-2))+s(vec2(0,2))+s(vec2(-2,0))+s(vec2(2,0)); vec3 m=a*.125+b*.03125+c*.0625+s(vec2(0))*.125; if(first>.5){ float l=max(m.r,max(m.g,m.b)); m*=smoothstep(.95,2.6,l); } gl_FragColor=vec4(m,1.); }`);
    this.cp = S({ t: { value: null } }, 'varying vec2 vUv; uniform sampler2D t; void main(){ gl_FragColor=vec4(min(texture2D(t,vUv).rgb,vec3(20.)),1.); }');
    this.up = new THREE.ShaderMaterial({ uniforms: { t: { value: null }, px: { value: new THREE.Vector2() }, k: { value: 1 } }, vertexShader: FSV, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, fragmentShader: `varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=vec3(0.); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ float w=(x==0?2.:1.)*(y==0?2.:1.)/16.; c+=w*texture2D(t,vUv+vec2(x,y)*px*1.2).rgb; } gl_FragColor=vec4(c*k,1.); }` });
    this.fin = S({ t: { value: null }, b: { value: null }, uT: { value: 0 }, uHurt: { value: 0 }, uBright: { value: 1 }, uFade: { value: 0 }, uAsp: { value: 1.7 }, uGrain: { value: 1 }, px: { value: new THREE.Vector2() }, uFx: { value: 0 }, uSat: { value: 1 }, uWhite: { value: 0 } }, `varying vec2 vUv; uniform sampler2D t,b; uniform float uT,uHurt,uBright,uFade,uAsp,uGrain,uFx,uSat,uWhite; uniform vec2 px; ${AGX} ${NOISE}
      vec3 smp(vec2 u){ return texture2D(t,u).rgb; } float lu(vec3 c){ c=c/(1.+c); return dot(c,vec3(.3,.6,.1)); }
      void main(){ vec2 d=(vUv-.5)*vec2(uAsp,1.); float r=dot(d,d)/(uAsp*uAsp*.25+.25); vec2 ca=(vUv-.5)*(.0008+.006*uHurt)*r; vec3 c;
        if(uFx>.5){ vec3 m=smp(vUv); float lm=lu(m),l1=lu(smp(vUv+vec2(-1,-1)*px)),l2=lu(smp(vUv+vec2(1,-1)*px)),l3=lu(smp(vUv+vec2(-1,1)*px)),l4=lu(smp(vUv+vec2(1,1)*px)); float mn=min(lm,min(min(l1,l2),min(l3,l4))),mx=max(lm,max(max(l1,l2),max(l3,l4))); vec2 D=vec2(-((l1+l2)-(l3+l4)),(l1+l3)-(l2+l4)); float rd=max((l1+l2+l3+l4)*.03125,.0078); D=clamp(D/(min(abs(D.x),abs(D.y))+rd),-8.,8.)*px; vec3 A=.5*(smp(vUv+D*(-1./6.))+smp(vUv+D*(1./6.))); vec3 B=A*.5+.25*(smp(vUv-D*.5)+smp(vUv+D*.5)); float lb=lu(B); c=(lb<mn||lb>mx)?A:B; }
        else c=vec3(smp(vUv+ca).r,smp(vUv).g,smp(vUv-ca).b);
        c+=texture2D(b,vUv).rgb*.055; c*=1.-.42*r*r*1.15; c=mix(c,c*vec3(1.35,.45,.32)+vec3(.10,.012,.0)*r,uHurt*smoothstep(.1,.9,r)); c+=uWhite*vec3(1.,.93,.78)*3.; c=agx(c*uBright*1.02); float g=h21(gl_FragCoord.xy+fract(uT)*vec2(311.,173.))-.5; c+=g*.014*uGrain*(1.-dot(c,vec3(.33))); float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l),c,uSat); c*=1.-uFade; gl_FragColor=vec4(c,1.); }`);
  }
  setQuality(k) { this.qk = k; this.q = QUALITY[k]; this.scale = 1; this.resize(this.w, this.h, true); }
  resize(w, h, force) {
    if (!w || !h) return; const dpr = Math.min(window.devicePixelRatio || 1, 3); const key = [w, h, dpr, this.scale, this.qk].join(); if (key === this.key && !force) return; this.key = key; this.w = w; this.h = h; let ph = Math.min(Math.min(w, h) * dpr, this.q.max) * this.scale; const k = ph / Math.min(w, h); const W = Math.max(2, Math.round(w * k)), H = Math.max(2, Math.round(h * k)); this.W = W; this.H = H; this.r.setSize(W, H, false);
    this.rt?.dispose(); this.rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: this.q.msaa, depthBuffer: true }); this.mips?.forEach(m => m.dispose()); this.mips = []; let a = W, b = H; for (let i = 0; i < this.q.bloom; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); const m = new THREE.WebGLRenderTarget(a, b, { type: THREE.HalfFloatType, depthBuffer: false }); this.mips.push(m); }
    this.bg?.dispose(); this.bg = new THREE.WebGLRenderTarget(Math.max(2, W >> 1), Math.max(2, H >> 1), { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); this.fin.uniforms.uAsp.value = w / h; this.fin.uniforms.px.value.set(1 / W, 1 / H); this.fin.uniforms.uFx.value = this.q.msaa ? 0 : 1; this.project();
  }
  project(vh = this.vh || 14.4, camx = this.camx || 0) { this.vh = vh; this.camx = camx; const a = this.w / this.h, D = 20, eye = vh * .38, n = 1, c = this.cam; c.position.set(camx, eye, D); c.rotation.set(0, 0, 0); const vw = vh * a; c.projectionMatrix.makePerspective(-vw / 2 * n / D, vw / 2 * n / D, (vh - eye) * n / D, -eye * n / D, n, 400); c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); c.updateMatrixWorld(); }
  tune(ms) { // keep the pace: shrink the drawing a little when frames run long
    if (!this.auto) return; this.avg += (Math.min(ms, 60) - this.avg) * .04; let s = this.scale; if (this.avg > 18.4) { this.slow = (this.slow || 0) + 1; if (this.slow > 40) { s -= .08; this.slow = 0; } } else { this.slow = 0; if (this.avg < 17.2 && ++this.calm > 900) s += .05; } s = Math.min(1, Math.max(.55, s)); if (s !== this.scale) { this.scale = s; this.calm = 0; this.avg = 16; this.resize(this.w, this.h); }
  }
  pass(mat, rt, clear) { this.fs.material = mat; this.r.setRenderTarget(rt); this.r.render(this.fsScene, this.fsCam); }
  render(t) {
    const r = this.r; r.info.reset(); r.setRenderTarget(this.rt); r.clear(true, true, false); const sm = r.shadowMap; sm.autoUpdate = false; this.cam.layers.set(0); r.render(this.scene, this.cam); this.cp.uniforms.t.value = this.rt.texture; this.pass(this.cp, this.bg); this.onBg?.(this.bg.texture); r.setRenderTarget(this.rt); r.clearDepth(); sm.needsUpdate = true; this.cam.layers.set(1); r.render(this.scene, this.cam); let src = this.rt; const D = this.down.uniforms; this.mips.forEach((m, i) => { D.t.value = src.texture; D.px.value.set(1 / src.width, 1 / src.height); D.first.value = i === 0 ? 1 : 0; this.pass(this.down, m); src = m; });
    const U = this.up.uniforms; for (let i = this.mips.length - 1; i > 0; i--) { const s = this.mips[i]; U.t.value = s.texture; U.px.value.set(1 / s.width, 1 / s.height); U.k.value = 1.05; this.pass(this.up, this.mips[i - 1]); } const F = this.fin.uniforms; F.t.value = this.rt.texture; F.b.value = this.mips[0].texture; F.uT.value = t; F.uBright.value = this.bright; this.pass(this.fin, null);
  }
}
