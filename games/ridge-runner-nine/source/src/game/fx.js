// Effects: pooled particles, debris, and the bright shaped shots and warning marks.
// Nothing is created during play; every pool is made once and reused. Produced by Jack Orville Rose Jr
import * as THREE from 'three';

const quad = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };

export class Particles {
  constructor(max, additive) {
    this.max = max; this.n = 0; this.additive = additive;
    this.p = new Float32Array(max * 3); this.v = new Float32Array(max * 3); this.d = new Float32Array(max * 4); this.c = new Float32Array(max * 4);
    this.life = new Float32Array(max); this.life0 = new Float32Array(max); this.s0 = new Float32Array(max); this.s1 = new Float32Array(max); this.grav = new Float32Array(max); this.drag = new Float32Array(max); this.a0 = new Float32Array(max); this.spin = new Float32Array(max);
    const g = quad(); this.aP = new THREE.InstancedBufferAttribute(this.p, 3); this.aD = new THREE.InstancedBufferAttribute(this.d, 4); this.aC = new THREE.InstancedBufferAttribute(this.c, 4);
    for (const a of [this.aP, this.aD, this.aC]) a.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('iPos', this.aP); g.setAttribute('iData', this.aD); g.setAttribute('iCol', this.aC);
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      vertexShader: `attribute vec3 iPos; attribute vec4 iData; attribute vec4 iCol; varying vec2 vUv; varying vec4 vCol; varying float vSeed;
        void main(){ vUv = position.xy; vCol = iCol; vSeed = iData.z; float c = cos(iData.y), s = sin(iData.y); vec2 q = vec2(position.x*c - position.y*s, position.x*s + position.y*c) * iData.x;
        vec4 mv = viewMatrix * vec4(iPos, 1.0); mv.xy += q; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: additive
        ? `varying vec2 vUv; varying vec4 vCol; void main(){ float d = length(vUv); float a = smoothstep(1.0, 0.0, d); a = a*a; gl_FragColor = vec4(vCol.rgb * a * vCol.a, a * vCol.a); }`
        : `varying vec2 vUv; varying vec4 vCol; varying float vSeed; void main(){ float d = length(vUv); float n = 0.75 + 0.25 * sin(vUv.x*5.0 + vSeed*40.0) * sin(vUv.y*6.0 - vSeed*23.0); float a = smoothstep(1.0, 0.25, d) * n; float shade = 0.75 + 0.25 * vUv.y; gl_FragColor = vec4(vCol.rgb * shade, a * vCol.a); }`,
    });
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = additive ? 12 : 10; g.instanceCount = 0;
  }
  spawn(x, y, z, vx, vy, vz, life, s0, s1, r, g, b, a = 1, grav = 0, drag = 0, spin = 0) {
    let i = this.n; if (i >= this.max) { i = Math.floor(Math.random() * this.max); } else this.n++;
    this.p[i * 3] = x; this.p[i * 3 + 1] = y; this.p[i * 3 + 2] = z; this.v[i * 3] = vx; this.v[i * 3 + 1] = vy; this.v[i * 3 + 2] = vz;
    this.life[i] = this.life0[i] = life; this.s0[i] = s0; this.s1[i] = s1; this.c[i * 4] = r; this.c[i * 4 + 1] = g; this.c[i * 4 + 2] = b; this.a0[i] = a; this.grav[i] = grav; this.drag[i] = drag; this.spin[i] = spin;
    this.d[i * 4 + 1] = Math.random() * 6.28; this.d[i * 4 + 2] = Math.random();
  }
  update(dt) {
    let i = 0;
    while (i < this.n) {
      this.life[i] -= dt;
      if (this.life[i] <= 0) { const l = --this.n; if (i !== l) { for (let k = 0; k < 3; k++) { this.p[i * 3 + k] = this.p[l * 3 + k]; this.v[i * 3 + k] = this.v[l * 3 + k]; } for (let k = 0; k < 4; k++) { this.d[i * 4 + k] = this.d[l * 4 + k]; this.c[i * 4 + k] = this.c[l * 4 + k]; } for (const a of [this.life, this.life0, this.s0, this.s1, this.grav, this.drag, this.a0, this.spin]) a[i] = a[l]; } continue; }
      const t = 1 - this.life[i] / this.life0[i], dr = 1 - Math.min(1, this.drag[i] * dt);
      this.v[i * 3] *= dr; this.v[i * 3 + 1] = this.v[i * 3 + 1] * dr - this.grav[i] * dt; this.v[i * 3 + 2] *= dr;
      this.p[i * 3] += this.v[i * 3] * dt; this.p[i * 3 + 1] += this.v[i * 3 + 1] * dt; this.p[i * 3 + 2] += this.v[i * 3 + 2] * dt;
      this.d[i * 4] = this.s0[i] + (this.s1[i] - this.s0[i]) * t; this.d[i * 4 + 1] += this.spin[i] * dt;
      this.c[i * 4 + 3] = this.a0[i] * (this.additive ? (1 - t) : Math.min(1, t * 8) * (1 - t) * (1 - t) * 1.6);
      i++;
    }
    this.mesh.geometry.instanceCount = this.n; this.aP.needsUpdate = this.aD.needsUpdate = this.aC.needsUpdate = true;
  }
}

// Shots, beams, warning lines and rings: one draw call. kind: 0 orb, 1 dart, 2 arc ring, 3 big orb,
// 4 player bolt, 5 beam, 6 dashed warning line, 7 ring, 8 column, 9 soft dot
export class Marks {
  constructor(max) {
    this.max = max; this.n = 0; this.p = new Float32Array(max * 3); this.d = new Float32Array(max * 4); this.c = new Float32Array(max * 4);
    const g = quad(); this.aP = new THREE.InstancedBufferAttribute(this.p, 3); this.aD = new THREE.InstancedBufferAttribute(this.d, 4); this.aC = new THREE.InstancedBufferAttribute(this.c, 4);
    for (const a of [this.aP, this.aD, this.aC]) a.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('iPos', this.aP); g.setAttribute('iData', this.aD); g.setAttribute('iCol', this.aC);
    this.time = { value: 0 };
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: this.time }, transparent: true, depthWrite: false, depthTest: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation,
      vertexShader: `attribute vec3 iPos; attribute vec4 iData; attribute vec4 iCol; varying vec2 vUv; varying vec4 vCol; varying float vKind; varying float vAsp;
        void main(){ vUv = position.xy; vCol = iCol; vKind = iData.w; vAsp = iData.x / max(0.001, iData.y); float c = cos(iData.z), s = sin(iData.z); vec2 q = vec2(position.x * iData.x, position.y * iData.y); q = vec2(q.x*c - q.y*s, q.x*s + q.y*c);
        gl_Position = projectionMatrix * viewMatrix * vec4(iPos.xy + q, iPos.z, 1.0); }`,
      fragmentShader: `uniform float uTime; varying vec2 vUv; varying vec4 vCol; varying float vKind; varying float vAsp;
        void main(){ vec2 p = vUv; float r = length(p); vec3 e = vec3(0.0); float dark = 0.0; vec3 col = vCol.rgb; float I = vCol.a;
          if (vKind < 0.5) { e = col * smoothstep(0.66, 0.34, r) * 1.9 + vec3(1.0) * smoothstep(0.34, 0.0, r) * 1.1; dark = smoothstep(1.0, 0.8, r) * 0.85; }
          else if (vKind < 1.5) { vec2 q = vec2(max(0.0, abs(p.x) - (1.0 - 1.0 / vAsp)) * vAsp, p.y); float d = length(q); e = col * smoothstep(0.7, 0.3, d) * 1.9 + vec3(1.0) * smoothstep(0.32, 0.0, d) * 1.1; dark = smoothstep(1.0, 0.75, d) * 0.85; }
          else if (vKind < 2.5) { float ring = smoothstep(0.2, 0.06, abs(r - 0.62)); e = col * ring * 2.0 + vec3(1.0) * smoothstep(0.25, 0.0, r) * 1.1; dark = smoothstep(1.0, 0.85, r) * 0.8; }
          else if (vKind < 3.5) { float ring = smoothstep(0.1, 0.03, abs(r - 0.8)); e = col * (smoothstep(0.6, 0.3, r) * 1.8 + ring * 2.5) + vec3(1.0) * smoothstep(0.3, 0.0, r) * 1.1; dark = smoothstep(1.0, 0.9, r) * 0.85; }
          else if (vKind < 4.5) { float taper = 1.0 - smoothstep(-1.0, 1.0, -p.x) * 0.7; float d = abs(p.y) / max(0.05, taper); float a = smoothstep(1.0, 0.2, d) * smoothstep(1.0, 0.7, abs(p.x)); e = (col * 1.8 + vec3(1.0) * smoothstep(0.5, 0.0, d) * 2.0) * a; dark = a * 0.35; }
          else if (vKind < 5.5) { float d = abs(p.y); float fl = 0.85 + 0.15 * sin(uTime * 60.0 + p.x * 30.0); e = (col * smoothstep(1.0, 0.25, d) * 2.2 + vec3(1.0) * smoothstep(0.35, 0.0, d) * 4.0) * fl * smoothstep(1.0, 0.97, abs(p.x)); dark = smoothstep(1.0, 0.6, d) * 0.6; }
          else if (vKind < 6.5) { float dash = step(0.5, fract(p.x * vAsp * 0.08 - uTime * 2.0)); float a = smoothstep(1.0, 0.3, abs(p.y)) * dash; e = col * a * 1.6; dark = a * 0.25; }
          else if (vKind < 7.5) { float a = smoothstep(0.08, 0.0, abs(r - 0.9)) ; e = col * a * 2.5; dark = 0.0; }
          else if (vKind < 8.5) { float a = smoothstep(1.0, 0.6, abs(p.x)) * (0.25 + 0.25 * sin(uTime * 22.0)) * (0.4 + 0.6 * (1.0 - (p.y * 0.5 + 0.5))); e = col * a * 1.5; dark = a * 0.2; }
          else { float a = smoothstep(1.0, 0.0, r); e = col * a * a * 2.0; }
          gl_FragColor = vec4(e * I, dark * min(1.0, I)); }`,
    });
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 15;
  }
  begin() { this.n = 0; }
  add(x, y, z, len, wid, ang, kind, r, g, b, I = 1) { if (this.n >= this.max) return; const i = this.n++; this.p[i * 3] = x; this.p[i * 3 + 1] = y; this.p[i * 3 + 2] = z; this.d[i * 4] = len; this.d[i * 4 + 1] = wid; this.d[i * 4 + 2] = ang; this.d[i * 4 + 3] = kind; this.c[i * 4] = r; this.c[i * 4 + 1] = g; this.c[i * 4 + 2] = b; this.c[i * 4 + 3] = I; }
  end(t) { this.time.value = t; this.mesh.geometry.instanceCount = this.n; this.aP.needsUpdate = this.aD.needsUpdate = this.aC.needsUpdate = true; }
}

export class Debris {
  constructor(max, mat) {
    this.max = max; this.items = []; this.free = []; this.mesh = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(0.5, 0), mat, max); this.mesh.castShadow = true; this.mesh.frustumCulled = false;
    this.o = new THREE.Object3D(); this.col = new THREE.Color(); for (let i = 0; i < max; i++) { this.o.scale.setScalar(0); this.o.updateMatrix(); this.mesh.setMatrixAt(i, this.o.matrix); this.mesh.setColorAt(i, this.col.set(0xffffff)); this.free.push(i); }
  }
  spawn(x, y, z, vx, vy, vz, s, color, life = 2.5) { const i = this.free.pop(); if (i === undefined) return; this.items.push({ i, x, y, z, vx, vy, vz, s, life, rx: Math.random() * 6, ry: Math.random() * 6, wx: (Math.random() - 0.5) * 14, wy: (Math.random() - 0.5) * 14 }); this.mesh.setColorAt(i, this.col.set(color)); this.mesh.instanceColor.needsUpdate = true; }
  update(dt, ground) {
    const o = this.o;
    for (const d of this.items) {
      d.life -= dt; d.vy -= 16 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; d.rx += d.wx * dt; d.ry += d.wy * dt;
      const g = ground(d.x, d.z) + d.s * 0.2; if (d.y < g) { d.y = g; d.vy = -d.vy * 0.35; d.vx *= 0.6; d.vz *= 0.6; d.wx *= 0.5; d.wy *= 0.5; }
      o.position.set(d.x, d.y, d.z); o.rotation.set(d.rx, d.ry, 0); o.scale.setScalar(d.life > 0 ? d.s * Math.min(1, d.life * 2) : 0); o.updateMatrix(); this.mesh.setMatrixAt(d.i, o.matrix);
      if (d.life <= 0) this.free.push(d.i);
    }
    this.items = this.items.filter(d => d.life > 0); this.mesh.instanceMatrix.needsUpdate = true;
  }
}
