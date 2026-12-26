// Leaded-glass wings: one instanced draw for every small moth, a few more for the great ones.
// Produced by Jack Orville Rose Jr
import * as THREE from 'three';
import { NOISE, ENV } from './glsl.js';
export const envU = { uEnv: { value: null }, uEnvGain: { value: 1 }, uSunDir: { value: new THREE.Vector3(0, .3, -1) }, uSunCol: { value: new THREE.Vector3(1, 1, 1) }, uBack: { value: new THREE.Vector3(1, 1, 1) }, uTime: { value: 0 }, uFlashG: { value: 0 } };
export const GLASS_FRAG = /* glsl */`
vec3 glassLit(vec3 tint,float lead,vec3 N,vec3 V,float pulse,float metal){
  float nv=clamp(dot(N,V),0.,1.); vec3 T=refract(-V,N,.90); vec3 R=reflect(-V,N); float F=.045+.955*pow(1.-nv,5.);
  vec3 t2=tint*tint; vec3 back=envAt(normalize(T+vec3(0.,.12,0.)),4.6)*.8+uBack*.75; float ss=pow(max(0.,dot(-N,uSunDir)*-1.),2.)*.0+max(0.,dot(normalize(uSunDir),-V))*.9+.25;
  vec3 g=mix(tint,t2,.55)*(back*1.25+uSunCol*ss*.55)*(1.-F); g+=tint*(.22+1.9*pulse)*mix(vec3(1.),tint,.3);
  vec3 H=normalize(V+uSunDir*vec3(1.,1.,-1.)); float sp=pow(max(0.,dot(N,H)),90.)*5.+pow(max(0.,dot(N,normalize(V+vec3(.4,.7,.5)))),60.)*.8; g+=envAt(R,2.2)*F*1.6+uSunCol*sp*.35;
  vec3 m=tint*(envAt(R,3.6)*.85+envAt(N,5.6)*.5+uSunCol*sp*.25)+uSunCol*tint*.12;
  g=mix(g,(envAt(R,1.6)*1.7+uBack*.30+uSunCol*sp*.5)*mix(tint,vec3(1.),.45)+tint*pulse,metal);
  return mix(g,m*1.15,lead); }`;
export function wingMaterial(tex, nrm, opt = {}) {
  return new THREE.ShaderMaterial({ side: THREE.DoubleSide, alphaToCoverage: true, transparent: false, uniforms: { ...envU, tex: { value: tex }, nrm: { value: nrm }, uCells: { value: opt.cells || 1 } },
    vertexShader: /* glsl */`attribute vec4 iA,iB,iC,iD; varying vec2 vUv,vG; varying vec4 vFx,vTint; varying vec3 vN,vT,vB,vP; uniform float uCells,uTime;
    // iA: x y z size | iB: rot pitch flap side | iC: cell, flash, pulse, damage | iD: tint rgb, metal
    void main(){ float s=iB.w; vec2 q=position.xy; float fl=iB.z*(.55+.45*q.x); float w=q.x*iA.w*.5, y=q.y*iA.w*.5; float bend=sin(q.x*1.6)*.10*iB.z; vec3 p=vec3(cos(fl)*w*s, y, sin(fl)*w+bend*w); vec3 t=vec3(cos(fl)*s,0.,sin(fl)); vec3 b=vec3(0.,1.,0.);
      float cp=cos(iB.y),sp=sin(iB.y); mat3 P=mat3(1.,0.,0., 0.,cp,sp, 0.,-sp,cp); float cr=cos(iB.x),sr=sin(iB.x); mat3 Rz=mat3(cr,sr,0., -sr,cr,0., 0.,0.,1.); mat3 M=Rz*P; p=M*p; vT=M*t; vB=M*b; vN=normalize(cross(vT,vB))*s; vP=p+iA.xyz;
      vG=q; float c=iC.x; vec2 cell=vec2(mod(c,uCells),floor(c/uCells)); vUv=vec2((cell.x+q.x)/uCells,1.-(cell.y+.5-q.y)/uCells); vFx=vec4(iC.yzw,iD.w); vTint=vec4(iD.rgb,1.); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
    fragmentShader: /* glsl */`uniform sampler2D tex,nrm; uniform float uTime,uFlashG; varying vec2 vUv,vG; varying vec4 vFx,vTint; varying vec3 vN,vT,vB,vP; ${NOISE} ${ENV} ${GLASS_FRAG}
    void main(){ vec4 c=texture2D(tex,vUv); float a=c.a; float aa=fwidth(a); a=clamp((a-.5)/max(aa,1e-3)+.5,0.,1.); if(a<.02) discard; vec3 n=texture2D(nrm,vUv).rgb; float lead=smoothstep(.35,.65,n.b); vec3 nt=vec3(n.xy*2.-1.,0.); nt.z=sqrt(max(.05,1.-dot(nt.xy,nt.xy))); vec3 V=normalize(cameraPosition-vP); vec3 N0=normalize(vN); float sd=sign(dot(N0,V)); vec3 N=normalize(normalize(vT)*nt.x*1.0+normalize(vB)*nt.y+N0*sd*nt.z);
      vec3 tint=pow(c.rgb,vec3(2.2))*vTint.rgb; tint=mix(tint,tint*1.5,1.-lead);
      if(vFx.z>.001&&lead<.5){ vec2 q=vG*7.; vec2 i=floor(q); float m1=9.,m2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 o=vec2(h21(i+g),h21(i+g+7.3)); float d=length(g+o-fract(q)); if(d<m1){ m2=m1; m1=d; } else m2=min(m2,d); } float ck=smoothstep(.05,.0,(m2-m1))*step(h21(i*1.7+floor(q.yx*.5)),vFx.z*1.15); tint=mix(tint,vec3(1.6),ck*.75); }
      vec3 col=glassLit(tint,lead,N,V,vFx.y,vFx.w); col+=vFx.x*vec3(1.6,1.5,1.3)*(1.-.5*lead)+uFlashG*tint; gl_FragColor=vec4(col,a); }` });
}
export class Wings {
  constructor(mat, max, seg = 10) {
    const g = new THREE.InstancedBufferGeometry(), P = [], I = []; for (let j = 0; j <= seg; j++) for (let i = 0; i <= seg; i++) P.push(i / seg, j / seg - .5, 0); for (let j = 0; j < seg; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i; I.push(a, a + 1, a + seg + 2, a, a + seg + 2, a + seg + 1); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); this.a = ['iA', 'iB', 'iC', 'iD'].map(n => { const b = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, b); return b; });
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.max = max; this.n = 0; g.instanceCount = 0;
  }
  begin() { this.n = 0; }
  add(x, y, z, size, rot, pitch, flap, side, cell, flash, pulse, dmg, r = 1, g = 1, b = 1, metal = 0) { if (this.n >= this.max) return; const i = this.n++ * 4, [A, B, C, D] = this.a.map(q => q.array); A[i] = x; A[i + 1] = y; A[i + 2] = z; A[i + 3] = size; B[i] = rot; B[i + 1] = pitch; B[i + 2] = flap; B[i + 3] = side; C[i] = cell; C[i + 1] = flash; C[i + 2] = pulse; C[i + 3] = dmg; D[i] = r; D[i + 1] = g; D[i + 2] = b; D[i + 3] = metal; }
  end() { this.mesh.geometry.instanceCount = this.n; this.mesh.visible = this.n > 0; for (const a of this.a) { a.clearUpdateRanges(); a.addUpdateRange(0, this.n * 4); a.needsUpdate = true; } }
}
// the great window: each pane flies on its own
export function roseMesh(rose, tex, nrm) {
  const P = [], U = [], K = [], I = []; const add = (pts, k) => { const b = P.length / 3; const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length; const g = 1.045; const put = (x, y) => { const X = cx + (x - cx) * g, Y = cy + (y - cy) * g; P.push(X - cx, -(Y - cy), 0); U.push(X * .5 + .5, 1 - (Y * .5 + .5)); K.push(k); }; put(cx, cy); pts.forEach(p => put(p[0], p[1])); for (let i = 0; i < pts.length; i++) I.push(b, b + 1 + i, b + 1 + (i + 1) % pts.length); return [cx, -cy]; };
  const c = rose.map((q, i) => add(q.p, i)); c.push(add(Array.from({ length: 24 }, (_, i) => [.165 * Math.cos(i * Math.PI / 12), .165 * Math.sin(i * Math.PI / 12)]), 40)); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('aK', new THREE.Float32BufferAttribute(K, 1)); g.setIndex(I);
  const u = { ...envU, tex: { value: tex }, nrm: { value: nrm }, uM: { value: Array.from({ length: 41 }, () => new THREE.Vector4()) }, uX: { value: Array.from({ length: 41 }, () => new THREE.Vector4()) } };
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, side: THREE.DoubleSide, vertexShader: /* glsl */`attribute float aK; uniform vec4 uM[41],uX[41]; varying vec2 vUv; varying vec3 vN,vP,vT; varying vec4 vF; void main(){ int k=int(aK+.5); vec4 M=uM[k],X=uX[k]; float c=cos(M.w),s=sin(M.w); float ct=cos(X.y),st=sin(X.y); vec3 p=position*X.x; p=vec3(p.x,p.y*ct,p.y*st); p=vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z); vN=vec3(s*st,-c*st,ct); vT=vec3(c,s,0.); vUv=uv; vF=X; vP=p+M.xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
    fragmentShader: /* glsl */`uniform sampler2D tex,nrm; varying vec2 vUv; varying vec3 vN,vP,vT; varying vec4 vF; ${NOISE} ${ENV} ${GLASS_FRAG} void main(){ if(vF.x<=0.) discard; vec4 c=texture2D(tex,vUv); vec3 n=texture2D(nrm,vUv).rgb; float lead=smoothstep(.35,.65,n.b); vec3 V=normalize(cameraPosition-vP),N0=normalize(vN); N0*=sign(dot(N0,V)); vec3 nt=vec3(n.xy*2.-1.,0.); nt.z=sqrt(max(.05,1.-dot(nt.xy,nt.xy))); vec3 T=normalize(vT),B=cross(N0,T); vec3 N=normalize(T*nt.x+B*nt.y+N0*nt.z); vec3 col=glassLit(pow(c.rgb,vec3(2.2))*1.5,lead,N,V,vF.w,0.); col+=vF.z*vec3(1.5,1.4,1.2); gl_FragColor=vec4(col,1.); }` })); m.frustumCulled = false; return { mesh: m, c, M: u.uM.value, X: u.uX.value };
}
