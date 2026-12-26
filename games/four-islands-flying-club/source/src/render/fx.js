// Four Islands Flying Club. Produced by Jack Orville Rose Jr. Everything drawn as light: shots, warnings, sparks, smoke, blasts.
import * as THREE from 'three';
export const T = { blade: 0, bead: 1, needle: 2, ring: 3, glow: 4, spark: 5, smoke: 6, fire: 7, line: 8, beam: 9, bolt: 10, arc: 11, dot: 12, mine: 13, bar: 14, burn: 15, shield: 16, chain: 17, prism: 18, flare: 19 };
const FS = `precision highp float; varying vec2 vP; varying vec4 vC; varying vec4 vD; varying vec2 vS; uniform float time;
float h(vec2 p){ return fract(sin(dot(p, vec2(41.3,289.1)))*43758.5453); } float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); } float fb(vec2 p){ return n(p)*.5+n(p*2.1+3.)*.27+n(p*4.3+7.)*.15+n(p*8.7)*.08; }
void main(){ int ty = int(vD.x+.5); float s = vD.y, l = vD.z; vec2 p = vP; float r = length(p); vec3 c = vC.rgb; float a = vC.a; vec4 o = vec4(0.);
 if (ty==0){ float w = abs(p.y), x = p.x; float body = smoothstep(1.,.1,w/max(.05,(1.-abs(x))*.9)); float core = smoothstep(.34,.0,w/max(.05,1.-abs(x))); o.rgb = c*body*1.6 + vec3(1.)*core*2.2; o.a = body*.35; }
 else if (ty==1){ float rim = smoothstep(1.,.86,r); float ember = smoothstep(.80,.62,r); float core = smoothstep(.40,.24,r); o.rgb = c*ember*1.7*(.85+.15*sin(time*18.+s*9.)) + vec3(1.,.93,.8)*core*1.7; o.a = rim*.95; }
 else if (ty==2){ vec2 q = vec2(p.x, p.y); float w = abs(q.y)/max(.04,(1.-pow(abs(q.x),3.))); float rim = smoothstep(1.,.8,w), em = smoothstep(.72,.45,w), core = smoothstep(.36,.12,w); o.rgb = c*em*2.2 + vec3(1.,.95,.85)*core*2.6; o.a = rim*.92; }
 else if (ty==3){ float d = abs(r-.86); float tw = min(.12*(1.-l*.6), max(.02, 1.1/vS.x)); float k = smoothstep(tw,0.,d); o.rgb = c*k*a*1.8; o.a = k*a*.15; }
 else if (ty==4){ float k = pow(max(0.,1.-r),2.4); o.rgb = c*k*a; }
 else if (ty==5){ float k = smoothstep(1.,0.,abs(p.y))*smoothstep(1.,.2,abs(p.x))*(.4+.6*smoothstep(-1.,1.,p.x)); o.rgb = c*k*a*2.4; }
 else if (ty==6){ float m = fb(p*1.7+s*13.); float k = smoothstep(.95,.1,r + (m-.5)*1.3 + l*.35); vec2 g = vec2(fb(p*1.7+s*13.+vec2(.25,0.))-m, fb(p*1.7+s*13.+vec2(0.,.25))-m); float li = clamp(.5 - dot(normalize(vec3(g*3.+p*.55,.6)), vec3(.72,-.42,-.35)), .12, 1.3); o.a = k*a; o.rgb = c*li*o.a; }
 else if (ty==7){ float m = fb(p*2.1+s*17.-vec2(0.,l*.8)); float k = smoothstep(1.,.1,r+(m-.5)*1.5+l*.55); float heat = clamp(k*1.5-l*1.25,0.,1.); vec3 f = mix(vec3(.9,.12,.02), vec3(1.,.62,.18), smoothstep(.1,.55,heat)); f = mix(f, vec3(1.,.95,.82), smoothstep(.55,1.,heat)); o.rgb = f*heat*1.05*c*a; o.a = k*a*(1.-heat*.5)*.55*(1.-l); o.rgb += vec3(.06,.05,.05)*o.a; }
 else if (ty==8){ float x = p.x*.5+.5; float dash = step(.42, fract(x*vS.x*.55 - time*3.2)); float k = smoothstep(1.,.2,abs(p.y)); o.rgb = c*k*(.35+.9*dash)*a*(1.-x*.6); }
 else if (ty==9){ float w = abs(p.y); float k = smoothstep(1.,.55,w), em = smoothstep(.62,.35,w), core = smoothstep(.3,.08,w); float fl = .85+.15*sin(time*60.+p.x*40.); float e = smoothstep(-1.,-.985,p.x); o.rgb = (c*em*2.4 + vec3(1.,.96,.9)*core*3.)*fl*e*a; o.a = k*.8*e*a; }
 else if (ty==10){ float x = p.x*vS.x*.5; float y = p.y*vS.y*.5; float j = (n(vec2(x*1.3+floor(time*24.)*7.1,s))-.5)*.9 + (n(vec2(x*4.+floor(time*24.)*3.7,s+3.))-.5)*.4; j *= smoothstep(1.,.8,abs(p.x)); float k = .07/max(.02,abs(y-j)); float base = smoothstep(.09,.03,abs(y)); o.rgb = mix(vec3(.10,.10,.11)*base, c*k*k*1.3 + vec3(1.)*smoothstep(.07,.02,abs(y-j))*2., l); o.a = max(base*.9, l*smoothstep(.16,.05,abs(y-j))*.8); }
 else if (ty==11){ float an = atan(p.x,p.y)/6.28318+.5; float tw = clamp(.22/vS.x, .006, .06); float k = smoothstep(tw,tw*.3,abs(r-.9)); float on = step(1.-an, l); o.rgb = c*k*a*mix(.12,1.5,on); }
 else if (ty==12){ float k = smoothstep(1.,.7,r), e = smoothstep(.62,.4,r); o.rgb = c*e*2.4*a; o.a = k*a; }
 else if (ty==13){ float an = atan(p.y,p.x); float sp = .72+.2*cos(an*8.+time*2.); float rim = smoothstep(sp+.12,sp,r); float b = smoothstep(.5,.42,r); float bl = l>0. ? step(.5,fract(time*9.)) : .35+.3*sin(time*4.+s*6.); o.rgb = vec3(.10,.09,.10)*rim*(1.-b) + c*smoothstep(.12,.0,abs(r-.55))*1.2 + mix(c*.5, vec3(1.,.9,.7)*3., bl)*smoothstep(.34,.2,r); o.a = rim; }
 else if (ty==14){ float w = max(abs(p.x)-.8,0.)*4.+abs(p.y); float rim = smoothstep(1.,.85,w), em = smoothstep(.75,.5,w), core = smoothstep(.4,.2,w); o.rgb = c*em*1.9+vec3(1.,.95,.85)*core*2.; o.a = rim*.92; }
 else if (ty==15){ float m = fb(p*2.2+vec2(s*9.,-time*1.3)); float k = smoothstep(1.,.35,r+(m-.45)*1.1); float hot = smoothstep(.55,.1,r+(m-.5)*.9); o.rgb = (c*k*1.3 + vec3(1.,.9,.7)*hot*1.7)*a; o.a = k*.75*a; }
 else if (ty==16){ float an = atan(p.y,p.x); float k = smoothstep(.10,.0,abs(r-.88))*smoothstep(1.1,.95,abs(an)); float hx = step(.82, fract(an*7.))+step(.9,fract(r*14.)); float f = smoothstep(.55,.9,r)*smoothstep(1.,.9,r)*smoothstep(1.1,.95,abs(an)); o.rgb = c*(k*1.6 + f*(.18+.25*hx)); o.a = f*.12; }
 else if (ty==17){ float x = p.x*vS.x*1.1; float lk = abs(fract(x)-.5)*2.; float k = smoothstep(1.,.75,abs(p.y)*(1.2+.6*lk)); float hole = smoothstep(.25,.4,abs(p.y))+step(.7,lk); o.a = k*clamp(hole,0.,1.); o.rgb = vec3(.30,.31,.33)*(0.55+.6*(1.-abs(p.y+.3)))*o.a; }
 else if (ty==18){ float an = atan(p.y,p.x); float k = smoothstep(1.,.0,r); o.rgb = (.5+.5*cos(an*2.+vec3(0.,2.1,4.2)+time))*k*a*c; }
 else { float k = pow(max(0.,1.-abs(p.y)*6.),3.)*pow(max(0.,1.-abs(p.x)),2.) + pow(max(0.,1.-r),6.)*2.; o.rgb = c*k*a; }
 gl_FragColor = o; }`;
export class Sprites {
  constructor(cap, name) {
    this.cap = cap; this.n = 0; const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.A = new Float32Array(cap * 4); this.B = new Float32Array(cap * 4); this.C = new Float32Array(cap * 4); this.at = [['iA', this.A], ['iB', this.B], ['iC', this.C]].map(([k, a]) => { const b = new THREE.InstancedBufferAttribute(a, 4); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, b); return b; });
    this.m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: name !== 'over', blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation, uniforms: { time: { value: 0 } },
      vertexShader: `attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; varying vec2 vP; varying vec4 vC; varying vec4 vD; varying vec2 vS; void main(){ vP = position.xy; vC = iC; vec2 sz = iB.xy; vS = sz; float a = iA.w, c = cos(a), s = sin(a); vec2 q = position.xy*sz*.5; q = vec2(c*q.x - s*q.y, s*q.x + c*q.y); vD = vec4(floor(iB.z), fract(iB.z)*1.0001, iB.w, 0.); vec4 mv = viewMatrix * vec4(iA.xyz, 1.); mv.xy += q; gl_Position = projectionMatrix * mv; }`, fragmentShader: FS });
    this.mesh = new THREE.Mesh(g, this.m); this.mesh.frustumCulled = false; this.g = g;
  }
  begin() { this.n = 0; }
  // type, place, angle, width, height, colour, alpha, seed 0..1, life 0..1
  add(ty, x, y, z, a, w, h, r, g, b, al = 1, seed = 0, life = 0) { if (this.n >= this.cap) return; const i = this.n++ * 4, A = this.A, B = this.B, C = this.C; A[i] = x; A[i + 1] = y; A[i + 2] = z; A[i + 3] = a; B[i] = w; B[i + 1] = h; B[i + 2] = ty + Math.min(0.98, Math.max(0, seed)); B[i + 3] = life; C[i] = r; C[i + 1] = g; C[i + 2] = b; C[i + 3] = al; }
  end(t) { this.m.uniforms.time.value = t % 1000; this.g.instanceCount = this.n; for (const b of this.at) { b.clearUpdateRanges(); b.addUpdateRange(0, this.n * 4); b.needsUpdate = true; } this.mesh.visible = this.n > 0; }
}
// One pool for every bit of dust, spark, smoke and fire. Nothing is created during play.
const F = 18; // x y z vx vy vz life max type size grow r g b a rot spin seed
export class Particles {
  constructor(cap) { this.cap = cap; this.d = new Float32Array(cap * F); this.n = 0; }
  add(ty, x, y, z, vx, vy, vz, life, size, grow, r, g, b, a = 1, rot = 0, spin = 0) { let i; if (this.n < this.cap) i = this.n++; else i = (Math.random() * this.cap) | 0; const d = this.d, k = i * F; d[k] = x; d[k + 1] = y; d[k + 2] = z; d[k + 3] = vx; d[k + 4] = vy; d[k + 5] = vz; d[k + 6] = life; d[k + 7] = life; d[k + 8] = ty; d[k + 9] = size; d[k + 10] = grow; d[k + 11] = r; d[k + 12] = g; d[k + 13] = b; d[k + 14] = a; d[k + 15] = rot; d[k + 16] = spin; d[k + 17] = Math.random() * 0.97; }
  // sx, sy: how far the camera moved, so the dust stays put in the world
  step(dt, sx, sy, sp, over) {
    const d = this.d; for (let i = this.n - 1; i >= 0; i--) { const k = i * F; d[k + 6] -= dt; if (d[k + 6] <= 0) { const l = --this.n * F; if (l !== k) d.copyWithin(k, l, l + F); continue; }
      const ty = d[k + 8], dr = ty === 6 ? 1.4 : ty === 7 ? 2.6 : ty === 5 ? 1.1 : 0; if (dr) { const q = Math.exp(-dr * dt); d[k + 3] *= q; d[k + 4] *= q; d[k + 5] *= q; } d[k] += d[k + 3] * dt - sx; d[k + 1] += d[k + 4] * dt - sy; d[k + 2] += d[k + 5] * dt; d[k + 15] += d[k + 16] * dt;
      const u = 1 - d[k + 6] / d[k + 7], s = d[k + 9] + d[k + 10] * (1 - Math.pow(1 - u, 2.2)); let a = d[k + 14], w = s, h = s, rot = d[k + 15];
      if (ty === 5) { const v = Math.hypot(d[k + 3], d[k + 4]); rot = Math.atan2(d[k + 4], d[k + 3]); w = s * (1 + v * 0.16); h = s * 0.28; a *= 1 - u * u; } else if (ty === 6) a *= Math.min(1, u * 7) * (1 - u); else if (ty === 7) a *= Math.min(1, u * 14); else a *= 1 - u;
      (ty === 6 || ty === 7 ? sp : over).add(ty, d[k], d[k + 1], d[k + 2], rot, w, h, d[k + 11], d[k + 12], d[k + 13], a, d[k + 17], u); }
  }
}
