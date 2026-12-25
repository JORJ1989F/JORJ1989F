// Icebreaker Drift. Produced by Jack Orville Rose Jr. Picture pipeline: scene, light in dust, bloom, AgX, edges.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { fbm } from './geo.js';
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 1., 1.); }';
function noise3D() { const n = 32, d = new Uint8Array(n * n * n * 2), w = (x, y, z, s) => { const f = i => i / n * s; let a = 0; for (const [ox, wx] of [[0, 1 - x / n], [-s, x / n]]) for (const [oy, wy] of [[0, 1 - y / n], [-s, y / n]]) for (const [oz, wz] of [[0, 1 - z / n], [-s, z / n]]) a += fbm(f(x) + ox + 20, f(y) + oy + 20, f(z) + oz + 20, 3) * wx * wy * wz; return a; }; for (let z = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = (z * n * n + y * n + x) * 2; d[i] = Math.max(0, Math.min(255, 128 + w(x, y, z, 4) * 330)); d[i + 1] = Math.max(0, Math.min(255, 128 + w(x, y, z, 9) * 330)); } const t = new THREE.Data3DTexture(d, n, n, n); t.format = THREE.RGFormat; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true; return t; }
export class Post {
  constructor(r) {
    this.r = r; this.noise = noise3D(); const f = { type: THREE.HalfFloatType, depthBuffer: false };
    this.scene = null; this.vol = new THREE.WebGLRenderTarget(4, 4, f); this.comp = new THREE.WebGLRenderTarget(4, 4, { ...f }); this.ldr = new THREE.WebGLRenderTarget(4, 4, { type: THREE.UnsignedByteType, depthBuffer: false });
    this.bloom = new UnrealBloomPass(new THREE.Vector2(64, 64), 0.30, 0.55, 1.0); this.smaa = new SMAAPass(); this.smaa.renderToScreen = true;
    this.gas = Array.from({ length: 12 }, () => new THREE.Vector4()); this.msaa = 0; this.edges = 1; this.volOn = 1;
    this.volM = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: VS, uniforms: { tD: { value: null }, tS: { value: null }, tN: { value: this.noise }, iPV: { value: new THREE.Matrix4() }, cam: { value: new THREE.Vector3() }, sm: { value: new THREE.Matrix4() }, sun: { value: new THREE.Vector3(0, 0, 1) }, sunC: { value: new THREE.Color() }, amb: { value: new THREE.Color() }, dens: { value: 0.01 }, off: { value: new THREE.Vector2() }, time: { value: 0 }, fr: { value: 0 }, gas: { value: this.gas }, gasC: { value: new THREE.Color(0.2, 0.9, 0.7) }, flash: { value: new THREE.Vector4() }, flashC: { value: new THREE.Color() }, lo: { value: -46 }, hi: { value: 5 }, far: { value: 0 }, farC: { value: new THREE.Color() }, shOn: { value: 1 } },
      fragmentShader: `precision highp float; precision highp sampler3D; precision highp sampler2DShadow; varying vec2 vUv; uniform sampler2D tD; uniform sampler2DShadow tS; uniform sampler3D tN; uniform mat4 iPV; uniform mat4 sm; uniform vec3 cam; uniform vec3 sun; uniform vec3 sunC; uniform vec3 amb; uniform float dens; uniform vec2 off; uniform float time; uniform float fr; uniform vec4 gas[12]; uniform vec3 gasC; uniform vec4 flash; uniform vec3 flashC; uniform float lo; uniform float hi; uniform float far; uniform vec3 farC; uniform float shOn;
      void main(){ float d = texture2D(tD, vUv).r; vec4 w = iPV * vec4(vUv*2.-1., d*2.-1., 1.); vec3 P = w.xyz/w.w; vec3 rd = P - cam; float L = length(rd); rd /= L;
        float t0 = max(0., (hi - cam.z)/rd.z), t1 = min(L, (lo - cam.z)/rd.z); float T = 1.; vec3 C = vec3(0.); const int N = 18; float st = max(0., t1 - t0)/float(N);
        float j = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715))) + fr*.618); float mu = dot(rd, sun); float ph = .35 + .9*pow(max(0., .5+.5*mu), 5.);
        if (st > 0.) for (int i=0;i<N;i++){ vec3 p = cam + rd*(t0 + (float(i)+j)*st); vec3 q = vec3(p.xy + off, p.z);
          vec2 n = texture(tN, q*.021 + vec3(time*.006, time*.004, 0.)).rg; float n2 = texture(tN, q*.075 - vec3(0., time*.012, time*.01)).r; float f = smoothstep(.42,.86, n.r*.62 + n2*.38); float below = smoothstep(2., -14., p.z); float D = dens*(.12 + 2.6*f*f)*below; vec3 em = vec3(0.); float g = 0.;
          for (int k=0;k<12;k++){ vec4 G = gas[k]; if (G.w <= 0.) continue; vec3 e = p - vec3(G.xy, -1.2); float R = G.w; float s = 1. - dot(e,e)/(R*R); if (s > 0.) { float nn = texture(tN, q*.11 + vec3(time*.03, 0., time*.02) + float(k)*.17).g; float a = smoothstep(.0,.75, s + (nn-.5)*1.5); g += a*.42; em += gasC*a*.05*(1. + max(0., G.z)*3.) + vec3(1.,.45,.12)*max(0., G.z)*a*.10; } }
          float sh = 1.; if (shOn > .5) { vec4 sc = sm*vec4(p,1.); sc.xyz /= sc.w; if (sc.x>0.&&sc.x<1.&&sc.y>0.&&sc.y<1.&&sc.z<1.) sh = texture(tS, vec3(sc.xy, sc.z - .002)); }
          vec3 fl = flashC*flash.w/(1. + dot(p-flash.xyz, p-flash.xyz)*.05); vec3 S = (sunC*sh*ph*1.5 + amb + fl); float ext = (D + g)*st; float a = 1. - exp(-ext); C += T*a*mix(S, gasC*(S*.9+.12), g/(D+g+1e-4)) + T*em*st*.55; T *= 1. - a; }
        { float a = P.z < -400. ? far*.35 : far*smoothstep(-3.5, -26., P.z); C += T*a*farC; T *= 1. - a; }
        gl_FragColor = vec4(C, T); }` });
    this.mixM = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: VS, uniforms: { tA: { value: null }, tV: { value: null }, px: { value: new THREE.Vector2() } }, fragmentShader: `varying vec2 vUv; uniform sampler2D tA; uniform sampler2D tV; uniform vec2 px; void main(){ vec4 v = vec4(0.); for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++) v += texture2D(tV, vUv + vec2(x,y)*px); v /= 9.; gl_FragColor = vec4(texture2D(tA, vUv).rgb*v.a + v.rgb, 1.); }` });
    this.finM = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: VS, uniforms: { tA: { value: null }, toneMappingExposure: { value: 1 }, time: { value: 0 }, vig: { value: 0.5 }, sat: { value: 1.12 }, con: { value: 1.08 }, tint: { value: new THREE.Color(1, 1, 1) }, ca: { value: 0 }, fade: { value: 1 }, warm: { value: 0 }, bright: { value: 1 }, wave: { value: new THREE.Vector4(0, 0, 0, 0) }, asp: { value: 1.7 }, dark: { value: 0 } },
      fragmentShader: `varying vec2 vUv; uniform sampler2D tA; uniform float time; uniform float vig; uniform float sat; uniform float con; uniform vec3 tint; uniform float ca; uniform float fade; uniform float bright; uniform vec4 wave; uniform float asp; uniform float dark;
      #define saturate(a) clamp(a,0.,1.)
      #include <tonemapping_pars_fragment>
      void main(){ vec2 u = vUv, c = u - .5; if (wave.w > 0.) { vec2 e = (u - wave.xy)*vec2(asp,1.); float r = length(e), k = exp(-pow((r - wave.z)*16., 2.))*wave.w; u -= e/max(r,1e-3)*k*.022/vec2(asp,1.); }
        vec2 o = c*dot(c,c)*ca; vec3 col = vec3(texture2D(tA,u-o).r, texture2D(tA,u).g, texture2D(tA,u+o).b)*tint; float v = 1. - vig*smoothstep(.25,.95, length(c*vec2(1.,.85))*1.25); col *= v*bright*(1.-dark*smoothstep(.06,.4,length(c*vec2(asp,1.))));
        col = AgXToneMapping(col); float l = dot(col, vec3(.2126,.7152,.0722)); col = mix(vec3(l), col, sat); col = mix(vec3(.18), col, con); col = max(col, 0.); col = mix(12.92*col, 1.055*pow(col, vec3(1./2.4)) - .055, step(.0031308, col));
        float g = fract(sin(dot(gl_FragCoord.xy + fract(time)*61., vec2(12.9898,78.233)))*43758.5453) - .5; col += g*.018*(1.-l); gl_FragColor = vec4(col*fade, 1.); }` });
    this.q = new FullScreenQuad(this.volM);
  }
  size(w, h) { if (this.w === w && this.h === h && this.scene && this.ms === this.msaa) return; this.w = w; this.h = h; this.ms = this.msaa; if (this.scene) { this.scene.depthTexture.dispose(); this.scene.dispose(); } const dt = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); this.scene = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: this.msaa, depthTexture: dt }); const k = this.volOn > 1 ? 0.5 : this.volOn < 1 ? 0.22 : 0.34; this.vol.setSize(Math.ceil(w * k), Math.ceil(h * k)); this.comp.setSize(w, h); this.ldr.setSize(w, h); this.bloom.setSize(w, h); this.smaa.setSize(w, h); this.mixM.uniforms.px.value.set(1 / (w * k), 1 / (h * k)); this.finM.uniforms.asp.value = w / h; }
  pass(m, target) { this.q.material = m; this.r.setRenderTarget(target); this.q.render(this.r); }
  render(scene, cam, over, light, t, frame) {
    const r = this.r; r.setRenderTarget(this.scene); r.clear(); r.render(scene, cam); let src = this.scene.texture;
    if (this.volOn) { const u = this.volM.uniforms; u.tD.value = this.scene.depthTexture; u.iPV.value.copy(cam.matrixWorld).multiply(cam.projectionMatrixInverse); u.cam.value.copy(cam.position); u.time.value = t; u.fr.value = frame % 32; const map = light.shadow.map; if (map && map.depthTexture && map.depthTexture.compareFunction) { u.tS.value = map.depthTexture; u.sm.value.copy(light.shadow.matrix); u.shOn.value = 1; } else u.shOn.value = 0; this.pass(this.volM, this.vol); }
    const m = this.mixM.uniforms; m.tA.value = src; m.tV.value = this.volOn ? this.vol.texture : (this.white || (this.white = (() => { const x = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); x.needsUpdate = true; return x; })())); this.pass(this.mixM, this.comp);
    if (over) { r.setRenderTarget(this.comp); r.autoClear = false; r.render(over, cam); }
    this.bloom.render(r, null, this.comp, 0, false); this.finM.uniforms.tA.value = this.comp.texture; this.finM.uniforms.time.value = t;
    if (this.edges) { this.pass(this.finM, this.ldr); this.smaa.render(r, null, this.ldr); } else this.pass(this.finM, null); r.setRenderTarget(null);
  }
}
