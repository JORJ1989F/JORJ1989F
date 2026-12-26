// Gorge Nurse. Produced by Jack Orville Rose Jr
// Skies and far country painted by one small shader, so no two places share a horizon and nothing repeats.
import * as THREE from 'three'; import { G, NOISE } from './mats.js';
export const SKY = {
  river: { top: '#4f8fc4', mid: '#a9d0e0', hor: '#f0efdc', ridge: '#4f7a4a', near: '#2f5a3a', sun: [0.62, 0.86], sunc: '#fff6da', kind: 0, cloud: 0.75 },
  rock: { top: '#7f95a8', mid: '#e0b886', hor: '#ffe0a8', ridge: '#c07a4c', near: '#8a4a30', sun: [0.2, 0.5], sunc: '#ffdf9a', kind: 1, cloud: 0.45 },
  ember: { top: '#170f1c', mid: '#5a2228', hor: '#ff7a30', ridge: '#4a1c1c', near: '#1c0d10', sun: [0.7, 0.34], sunc: '#ff8a3a', kind: 2, cloud: 0.9 },
  village: { top: '#4a6aa0', mid: '#e8a878', hor: '#ffd796', ridge: '#7a6a70', near: '#4a5648', sun: [0.76, 0.47], sunc: '#ffe2a4', kind: 3, cloud: 0.6 } };
export function makeSky(place, storm) {
  const S = SKY[place], c = (h, k = 1) => { const q = new THREE.Color(h); if (storm) { const l = q.r * 0.3 + q.g * 0.5 + q.b * 0.2; q.lerp(new THREE.Color(l * 0.5, l * 0.66, l), 0.72).multiplyScalar(0.3); } return { value: q.multiplyScalar(k) }; };
  const m = new THREE.Mesh(new THREE.PlaneGeometry(150, 84), new THREE.ShaderMaterial({ depthWrite: false, fog: false, uniforms: { time: G.time, cx: { value: 0 }, cy: { value: 0 }, top: c(S.top), mid: c(S.mid), hor: c(S.hor), rc: c(S.ridge), nc: c(S.near), sc: c(S.sunc), sun: { value: new THREE.Vector2(...S.sun) }, cloud: { value: S.cloud }, st: { value: storm ? 1 : 0 } }, vertexShader: 'varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `
    uniform float time,cx,cy,cloud,st; uniform vec3 top,mid,hor,rc,nc,sc; uniform vec2 sun; varying vec2 u; ${NOISE}
    float rg(float x){ return 1.-abs(vn(vec2(x,.3))*2.-1.); }
    void main(){ vec2 p = vec2(u.x*1.786, u.y); float y = u.y + cy; vec3 q = mix(hor, mid, smoothstep(.36,.62,y)); q = mix(q, top, smoothstep(.55,1.02,y));
      vec2 s = p - vec2(sun.x*1.786, sun.y-cy); float d = length(s); q += sc*(exp(-d*d*26.)*.55 + exp(-d*3.2)*.28)*(1.-st*.7); q = mix(q, sc*1.5, smoothstep(.045,.036,d)*(1.-st)*${S.kind === 2 ? '.0' : '.9'});
      vec2 cp = vec2(p.x*2.1+cx*.012+time*.006, (y-.5)*5.5); float cl = fb(cp+fb(cp*1.7)*.6); cl = smoothstep(.5,.78,cl)*smoothstep(.42,.66,y)*cloud; q = mix(q, mix(hor*1.05, ${S.kind === 2 ? 'nc*1.4' : 'vec3(1.)*dot(mid,vec3(.4))+hor*.45'}, smoothstep(.0,.7,cl)), cl*.8);
      for (int i=0;i<4;i++){ float f=float(i), par=.004+.0042*f*f, sc2=2.2+f*.9, X=p.x*sc2+cx*par*sc2+f*7.3; float h = .47-.052*f; float e;
        ${[`e = rg(X*.7)*.13 + fb(vec2(X*2.4,f))*.07; e += .012*vn(vec2(X*46.,f))*step(1.,f);`, `float t = fb(vec2(X*.62,f*3.)); t = floor(t*5.)/5. + smoothstep(.0,.16,fract(t*5.))*.2; e = t*.23 - .03 + .008*vn(vec2(X*22.,f));`, `e = pow(rg(X*.55),2.2)*.24 + fb(vec2(X*4.,f))*.045;`, `e = rg(X*.5)*.12 + fb(vec2(X*1.9,f))*.06 + .02*pow(vn(vec2(X*30.,f)),3.)*step(1.,f);`][S.kind]}
        float a = smoothstep(.0025,-.0025, y-(h+e)); vec3 col = mix(mix(hor,mid,.35), mix(rc,nc,f/3.), .22+.24*f); float dep = (h+e)-y; float tex = fb(vec2(X*7.,y*${S.kind === 1 ? '34.' : '16.'})); col *= .86+.3*tex; col += sc*.12*smoothstep(.03,.0,dep)*(1.-st); col = mix(col, mix(hor,mid,.25), smoothstep(.02,.26,dep)*(.75-.14*f));
        ${S.kind === 0 ? 'float w = fract(X*.41); float wf = smoothstep(.012,.004,abs(w-.5)+.004*vn(vec2(y*60.-time*3.,f)))*step(.45,h21(vec2(floor(X*.41),f)))*smoothstep(.03,.05,dep); col = mix(col, vec3(1.)*(.75+.25*vn(vec2(X*90.,y*30.+time*2.)))*mix(1.,.3,st), wf*.85);' : ''}
        ${S.kind === 2 ? 'float cr = smoothstep(.03,.0,abs(vn(vec2(X*5.,y*13.))-.5))*smoothstep(.02,.1,dep); col += vec3(1.,.25,.04)*cr*(.35+.2*f)*(.7+.3*sin(time+X));' : ''}
        ${S.kind === 3 ? 'vec2 g=vec2(X*13.,y*70.); float lit=step(.955,h21(floor(g)))*smoothstep(.36,.2,length(fract(g)-.5))*smoothstep(.02,.05,dep)*smoothstep(.15,.09,dep)*step(1.,f); col += vec3(1.,.5,.12)*lit*.55;' : ''}
        q = mix(q, col, a); }
      q += (h21(u*911.)-.5)*.0025; gl_FragColor = vec4(q,1.); }` })); m.renderOrder = -10; m.frustumCulled = false;
  return { mesh: m, step(cam) { m.position.set(cam.x, cam.y, -100); m.scale.setScalar(1 + (cam.d - 14.6) * 0.012); m.material.uniforms.cx.value = cam.x; m.material.uniforms.cy.value = Math.max(-0.1, Math.min(0.12, cam.y * 0.0022)); } };
}
// slanting light with dust turning in it
export function shafts(root, list, color, k = 0.5) {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { time: G.time, c: { value: new THREE.Color(color) }, k: { value: k } }, vertexShader: 'varying vec2 u; varying float s; void main(){u=uv; vec4 p=instanceMatrix*vec4(position,1.); s=instanceMatrix[3].x; gl_Position=projectionMatrix*modelViewMatrix*p;}', fragmentShader: `uniform float time,k; uniform vec3 c; varying vec2 u; varying float s; ${NOISE} void main(){ float e=smoothstep(0.,.35,u.x)*smoothstep(1.,.65,u.x)*smoothstep(0.,.45,u.y)*smoothstep(1.,.8,u.y); float n=.45+.55*vn(vec2(u.x*5.+s,time*.12+s)); vec2 g=vec2(u.x*9.,u.y*46.-time*.25+s); float m=step(.93,h21(floor(g)))*smoothstep(.35,.1,length(fract(g)-.5)); gl_FragColor=vec4(c*(n+m*2.5)*e*k,1.); }` });
  const g = new THREE.PlaneGeometry(1, 1), I = new THREE.InstancedMesh(g, m, list.length), o = new THREE.Object3D(); list.forEach((q, i) => { o.position.set(q[0], q[1], q[2]); o.rotation.z = q[3]; o.scale.set(q[4], q[5], 1); o.updateMatrix(); I.setMatrixAt(i, o.matrix); }); I.frustumCulled = false; I.renderOrder = 2; root.add(I); return I;
}
