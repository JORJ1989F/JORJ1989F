// Volcano Resort. Produced by Jack Orville Rose Jr
// The picture's finish: contact shading from depth, a lens that softens the far forest, and a last sharpening pass for 4K.
import * as THREE from 'three';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
const VS = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const LIN = 'uniform sampler2D tD; uniform vec2 nf; float lin(vec2 p){ float d = texture2D(tD, p).x; return nf.x*nf.y/(nf.y - d*(nf.y - nf.x)); }';
export class LensPass extends Pass {
  constructor(scene, camera, o) {
    super(); this.scene = scene; this.camera = camera; this.o = o; this.needsSwap = true; const H = THREE.HalfFloatType;
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: H, samples: o.msaa, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
    if (o.ao) { this.a = new THREE.WebGLRenderTarget(4, 4, { type: H }); this.b = new THREE.WebGLRenderTarget(4, 4, { type: H }); }
    if (o.dof) this.c = new THREE.WebGLRenderTarget(4, 4, { type: H });
    this.reach = new THREE.Vector2(7, 32); const U = { reach: { value: this.reach }, tD: { value: this.rt.depthTexture }, nf: { value: new THREE.Vector2() } };
    this.ao = new THREE.ShaderMaterial({ uniforms: { ...U, k: { value: new THREE.Vector2() }, px: { value: new THREE.Vector2() } }, vertexShader: VS, fragmentShader: `${LIN} uniform vec2 k, px; varying vec2 u; vec3 at(vec2 p){ p = (floor(p/px)+.5)*px; float z = lin(p); return vec3((p*2.-1.)*k*z, -z); }
      void main(){ vec3 P = at(u); if (-P.z > 70.) { gl_FragColor = vec4(1., -P.z, 0., 1.); return; } vec3 a = at(u+vec2(px.x,0.))-P, b = P-at(u-vec2(px.x,0.)), c = at(u+vec2(0.,px.y))-P, d = P-at(u-vec2(0.,px.y)); vec3 N = cross(abs(a.z)<abs(b.z)?a:b, abs(c.z)<abs(d.z)?c:d); N /= max(length(N), 1e-9);
      float ang = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715))))*6.2832, o = 0.; vec2 R = vec2(.62)/(k*-P.z*2.); R = min(R, vec2(.09)); for (int i=0;i<${o.ao};i++) { float f = (float(i)+.5)/${o.ao}.; float t = ang + f*15.08; vec3 q = at(u + vec2(cos(t),sin(t))*R*sqrt(f)) - P; float l = length(q); o += max(0., dot(q,N)/max(l,.001)-.09)*smoothstep(1.5,.15,l); } gl_FragColor = vec4(clamp(1.-o*2.5/${o.ao}.,0.,1.), -P.z, 0., 1.); }` });
    this.blur = new THREE.ShaderMaterial({ uniforms: { t: { value: null }, d: { value: new THREE.Vector2() } }, vertexShader: VS, fragmentShader: 'uniform sampler2D t; uniform vec2 d; varying vec2 u; void main(){ vec2 c = texture2D(t,u).xy; float s = c.x, w = 1.; for (int i=-3;i<=3;i++) { if (i==0) continue; vec2 q = texture2D(t,u+d*float(i)).xy; float k = exp(-float(i*i)*.16)*smoothstep(.06,.0,abs(q.y-c.y)/c.y); s += q.x*k; w += k; } gl_FragColor = vec4(s/w, c.y, 0., 1.); }' });
    this.soft = new THREE.ShaderMaterial({ uniforms: { t: { value: this.rt.texture }, d: { value: new THREE.Vector2() }, ...U, near: { value: 14 } }, vertexShader: VS, fragmentShader: `uniform sampler2D t; uniform vec2 d, reach; uniform float near; ${LIN} varying vec2 u; void main(){ float z0 = lin(u); vec4 s = vec4(0.); for (int i=0;i<16;i++) { float f = (float(i)+.5)/16., a = float(i)*2.39996; vec2 p = u+vec2(cos(a),sin(a))*sqrt(f)*d; float z = lin(p); float far = smoothstep(near+reach.x, near+reach.y, z); vec3 c = texture2D(t,p).rgb; c = dot(c,c) < 1e6 ? clamp(c, 0., 6.) : vec3(0.); float w = .02 + far*(1. + dot(c,vec3(.3))*.6); s += vec4(c*w, w); } gl_FragColor = vec4(s.rgb/s.a, 1.); }` });
    this.mix = new THREE.ShaderMaterial({ uniforms: { t: { value: this.rt.texture }, ta: { value: null }, tb: { value: this.c?.texture || null }, ...U, near: { value: 14 }, amt: { value: 1 }, px: { value: new THREE.Vector2() }, sh: { value: o.sharp } }, vertexShader: VS, fragmentShader: `uniform sampler2D t, ta, tb; uniform float near, amt, sh; uniform vec2 px, reach; ${LIN} varying vec2 u;
      vec3 g(vec2 p){ vec3 q = texture2D(t,p).rgb; return dot(q,q) < 1e6 ? max(q, vec3(0.)) : vec3(0.); }
      void main(){ vec3 c = g(u); float z = lin(u); vec3 a = g(u+vec2(px.x,0.)), b = g(u-vec2(px.x,0.)), e = g(u+vec2(0.,px.y)), f = g(u-vec2(0.,px.y)); vec3 lo = min(c,min(min(a,b),min(e,f))), hi = max(c,max(max(a,b),max(e,f))); c = clamp(c + (c*4.-a-b-e-f)*sh, lo*.85, hi*1.12);
      ${o.dof ? 'float far = smoothstep(near+reach.x, near+reach.y, z); vec3 soft = texture2D(tb,u).rgb; float spark = smoothstep(.12, .5, max(max(c.r,c.g),c.b) - max(max(soft.r,soft.g),soft.b)); c = mix(c, soft, far * mix(.25, 0., spark));' : ''}
      ${o.ao ? 'float o = texture2D(ta,u).x; o = mix(1., o, amt*smoothstep(55.,25.,z)); float l = dot(c,vec3(.3,.6,.1)); o = mix(o, 1., smoothstep(1.1,2.6,l)); c *= mix(vec3(o), vec3(1.), c*.18*(1.-o)); c *= mix(vec3(.93,.97,1.05), vec3(1.), o);' : ''} c = max(c, vec3(0.)); if (!(dot(c,c) < 1e9)) c = vec3(0.); gl_FragColor = vec4(c, 1.); }` });
    this.q = new FullScreenQuad();
  }
  setSize(w, h) { this.w = w; this.h = h; this.rt.setSize(w, h); const a = w >> 1, b = h >> 1; this.a?.setSize(a, b); this.b?.setSize(a, b); this.c?.setSize(a, b); }
  run(r, m, to) { this.q.material = m; r.setRenderTarget(to); this.q.render(r); }
  render(r, write) {
    const c = this.camera, t = Math.tan(THREE.MathUtils.degToRad(c.fov / 2)); r.setRenderTarget(this.rt); r.clear(); r.render(this.scene, c); const nf = this.ao.uniforms.nf.value.set(c.near, c.far); this.soft.uniforms.nf.value = this.mix.uniforms.nf.value = nf; const near = this.focus || 5; this.soft.uniforms.near.value = this.mix.uniforms.near.value = near;
    if (this.a) { this.ao.uniforms.k.value.set(t * c.aspect, t); this.ao.uniforms.px.value.set(1 / this.w, 1 / this.h); this.run(r, this.ao, this.a); this.blur.uniforms.t.value = this.a.texture; this.blur.uniforms.d.value.set(2 / this.w, 0); this.run(r, this.blur, this.b); this.blur.uniforms.t.value = this.b.texture; this.blur.uniforms.d.value.set(0, 2 / this.h); this.run(r, this.blur, this.a); this.mix.uniforms.ta.value = this.a.texture; }
    if (this.c) { this.soft.uniforms.d.value.set(0.0062, 0.0062 * c.aspect); this.run(r, this.soft, this.c); }
    this.mix.uniforms.px.value.set(1 / this.w, 1 / this.h); this.run(r, this.mix, this.renderToScreen ? null : write);
  }
  dispose() { for (const t of [this.rt, this.a, this.b, this.c]) t?.dispose(); this.rt.depthTexture.dispose(); for (const m of [this.ao, this.blur, this.soft, this.mix]) m.dispose(); this.q.dispose(); }
}
