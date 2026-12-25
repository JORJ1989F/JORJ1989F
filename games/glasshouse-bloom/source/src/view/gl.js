// Picture pipeline: tone curve, glow, grading. Produced by Jack Orville Rose Jr
import * as THREE from 'three';
THREE.ShaderChunk.common += `
vec3 gbTone(vec3 c){ c=max(c,vec3(0.))*.86; vec3 m=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.); float l=dot(m,vec3(.3,.59,.11)); m=mix(vec3(l),m,1.04); return m+max(c-1.7,vec3(0.))*.4; }
float gbHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float gbNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(gbHash(i),gbHash(i+vec2(1,0)),f.x),mix(gbHash(i+vec2(0,1)),gbHash(i+vec2(1,1)),f.x),f.y); }`;
THREE.ShaderChunk.tonemapping_fragment = 'gl_FragColor.rgb=gbTone(gl_FragColor.rgb);';
const QUAD = `varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`;
export class Post {
  constructor(r) {
    this.r = r; this.scene = new THREE.Scene(); this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad); this.samples = 4;
    const M = (f, u) => new THREE.ShaderMaterial({ vertexShader: QUAD, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false });
    this.down = M(`varying vec2 v; uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.); c+=texture2D(t,v+o*px).rgb; } c*=.25; if(k>0.){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.86,1.5,l); c=min(c,vec3(4.)); } gl_FragColor=vec4(c,1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() }, k: { value: 0 } });
    this.up = M(`varying vec2 v; uniform sampler2D t,b; uniform vec2 px; void main(){ vec3 c=texture2D(t,v).rgb*4.; for(int i=0;i<4;i++){ float a=float(i)*1.5708; vec2 o=vec2(cos(a),sin(a)); c+=texture2D(t,v+o*px*1.4).rgb*2.; c+=texture2D(t,v+(o+vec2(-o.y,o.x))*px).rgb; } gl_FragColor=vec4(texture2D(b,v).rgb+c/16.*.85,1.); }`, { t: { value: null }, b: { value: null }, px: { value: new THREE.Vector2() } });
    this.fin = M(`varying vec2 v; uniform sampler2D t,b; uniform float bloom,vig,grain,time,fade,sat,flash; uniform vec3 tint,lift,rayC; uniform vec2 res,rayP; ${THREE.ShaderChunk.common.slice(THREE.ShaderChunk.common.indexOf('float gbHash'))}
      void main(){ vec3 c=texture2D(t,v).rgb+texture2D(b,v).rgb*bloom; vec2 rd=(v-rayP)*vec2(res.x/res.y,1.); float ra=atan(rd.x,-rd.y),rl=length(rd); float rb=gbNoise(vec2(ra*9.+time*.02,time*.05))*gbNoise(vec2(ra*23.-time*.03,3.+time*.04)); rb=smoothstep(.12,.62,rb)*exp(-rl*.85)*smoothstep(.0,.35,rl); c+=rayC*rb*(.75+.25*gbNoise(v*vec2(9.,6.)+vec2(time*.12,-time*.08)))*(1.-.6*c); c*=tint; c+=lift*(1.-c); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,sat); vec2 q=(v-.5)*vec2(min(res.x/res.y,2.2)/1.78,1.); c*=1.-vig*smoothstep(.25,.95,dot(q,q)*2.); c*=1.+flash; c=c/(1.+max(c-1.,vec3(0.))*.6); c*=fade; c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(gbHash(v*res+fract(time)*91.)-.5)*grain; gl_FragColor=vec4(c,1.); }`,
      { t: { value: null }, b: { value: null }, bloom: { value: .9 }, vig: { value: .5 }, grain: { value: .022 }, time: { value: 0 }, fade: { value: 1 }, sat: { value: 1.03 }, flash: { value: 0 }, tint: { value: new THREE.Vector3(1, 1, 1) }, lift: { value: new THREE.Vector3() }, res: { value: new THREE.Vector2(1, 1) }, rayC: { value: new THREE.Vector3() }, rayP: { value: new THREE.Vector2(1.1, 1.2) } });
  }
  size(w, h, samples) {
    if (w === this.w && h === this.h && samples === this.samples && this.rt) return; this.w = w; this.h = h; this.samples = samples; this.rt?.dispose(); this.mips?.forEach(m => m.forEach(x => x.dispose())); const o = { type: THREE.HalfFloatType, depthBuffer: false };
    this.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples }); this.mips = []; let a = w >> 1, b = h >> 1; for (let i = 0; i < 5 && b > 8; i++) { this.mips.push([new THREE.WebGLRenderTarget(a, b, o), new THREE.WebGLRenderTarget(a, b, o)]); a >>= 1; b >>= 1; } this.fin.uniforms.res.value.set(w, h);
  }
  pass(m, target) { this.quad.material = m; this.r.setRenderTarget(target); this.r.render(this.scene, this.cam); }
  render(scene, cam) {
    const r = this.r; r.setRenderTarget(this.rt); r.clear(); r.render(scene, cam); let src = this.rt.texture, w = this.w, h = this.h; const d = this.down.uniforms, u = this.up.uniforms;
    if (this.glow !== false) { this.mips.forEach((m, i) => { d.t.value = src; d.px.value.set(.5 / w, .5 / h); d.k.value = i ? 0 : 1; this.pass(this.down, m[0]); src = m[0].texture; w >>= 1; h >>= 1; }); let up = this.mips.at(-1)[0]; for (let i = this.mips.length - 2; i >= 0; i--) { u.t.value = up.texture; u.b.value = this.mips[i][0].texture; u.px.value.set(1 / up.width, 1 / up.height); this.pass(this.up, this.mips[i][1]); up = this.mips[i][1]; } this.fin.uniforms.b.value = up.texture; }
    this.fin.uniforms.t.value = this.rt.texture; this.pass(this.fin, null);
  }
}
