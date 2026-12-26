// Renderer and the picture chain: HDR scene, contact shade, glow, sun shafts, colour finish. Up to 3840 x 2160.
import * as THREE from 'three';
import { U } from './shared.js';
export const QUALITY = {
  low: { label: 'Light', px: 1280, tex: 512, shadow: 1024, msaa: 0, ao: false, shells: 6, grass: [26, .34], far: 0, shafts: false, aniso: 2 },
  medium: { label: 'Balanced', px: 1920, tex: 1024, shadow: 2048, msaa: 2, ao: true, shells: 10, grass: [32, .22], far: 60, shafts: true, aniso: 4 },
  high: { label: 'High', px: 2560, tex: 1024, shadow: 4096, msaa: 4, ao: true, shells: 14, grass: [38, .165], far: 85, shafts: true, aniso: 8 },
  ultra: { label: '4K Ultra', px: 3840, tex: 1024, shadow: 4096, msaa: 4, ao: true, shells: 18, grass: [44, .145], far: 110, shafts: true, aniso: 16 }
};
const VS = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const pass = (fs, u, defs) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: 'varying vec2 vUv;' + fs, depthTest: false, depthWrite: false, defines: defs || {} });
export class Engine {
  constructor(canvas, q) {
    this.q = q; const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false }); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping; r.info.autoReset = false;
    this.cam = new THREE.PerspectiveCamera(58, 16 / 9, .12, 2400); this.scene = new THREE.Scene(); this.scene.fog = new THREE.FogExp2(0xffffff, .001); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.qs = new THREE.Scene(); this.qs.add(this.quad); this.qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.expo = 1; this.auto = 1; this.fade = { value: 0 }; this.hurt = { value: 0 }; this.under = { value: 0 };
    const V2 = () => ({ value: new THREE.Vector2() }), T = () => ({ value: null });
    this.mAO = pass(/* glsl */`uniform sampler2D tD;uniform mat4 uPI,uP;uniform vec2 uR;float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      vec3 vp(vec2 u){float z=texture2D(tD,u).r;vec4 c=uPI*vec4(vec3(u,z)*2.-1.,1.);return c.xyz/c.w;}
      void main(){float z0=texture2D(tD,vUv).r;if(z0>.99999){gl_FragColor=vec4(1.);return;}vec3 p=vp(vUv);vec2 e=1./uR;vec3 r=vp(vUv+vec2(e.x,0.)),l=vp(vUv-vec2(e.x,0.)),t=vp(vUv+vec2(0.,e.y)),b=vp(vUv-vec2(0.,e.y));vec3 dx=abs(r.z-p.z)<abs(p.z-l.z)?r-p:p-l,dy=abs(t.z-p.z)<abs(p.z-b.z)?t-p:p-b;vec3 n=normalize(cross(dx,dy));
        float rot=h(gl_FragCoord.xy)*6.283,o=0.;float rad=.55+(-p.z)*.012;for(int i=0;i<12;i++){float a=float(i)*2.39996+rot,q=sqrt((float(i)+.5)/12.);vec2 d=vec2(cos(a),sin(a))*q*rad*vec2(uP[0][0],uP[1][1])*.5/-p.z;vec3 s=vp(vUv+d)-p;float dl=length(s);o+=max(0.,dot(s,n)/(dl+.001)-.08)*smoothstep(rad*1.8,0.,dl);}
        gl_FragColor=vec4(clamp(1.-o/12.*2.3,0.,1.),-p.z,0.,1.);}`, { tD: T(), uPI: { value: new THREE.Matrix4() }, uP: { value: new THREE.Matrix4() }, uR: V2() });
    this.mAB = pass(`uniform sampler2D tA;uniform vec2 uD;void main(){vec4 c=texture2D(tA,vUv);float s=c.r,w=1.;for(int i=-3;i<=3;i++){if(i==0)continue;vec4 q=texture2D(tA,vUv+uD*float(i));float k=exp(-float(i*i)*.12)*exp(-abs(q.g-c.g)*3./(.2+c.g*.05));s+=q.r*k;w+=k;}gl_FragColor=vec4(s/w,c.g,0.,1.);}`, { tA: T(), uD: V2() });
    this.mDn = pass(`uniform sampler2D tA;uniform vec2 uE;uniform float uT;vec3 g(vec2 o){vec3 c=min(texture2D(tA,vUv+o*uE).rgb,vec3(24.));return c;}void main(){vec3 a=g(vec2(-1,-1)),b=g(vec2(1,-1)),c=g(vec2(-1,1)),d=g(vec2(1,1)),e=g(vec2(0)),s;if(uT>0.){float wa=1./(1.+max(a.r,max(a.g,a.b))),wb=1./(1.+max(b.r,max(b.g,b.b))),wc=1./(1.+max(c.r,max(c.g,c.b))),wd=1./(1.+max(d.r,max(d.g,d.b))),we=1./(1.+max(e.r,max(e.g,e.b)));s=(a*wa+b*wb+c*wc+d*wd+e*we)/(wa+wb+wc+wd+we);float l=max(s.r,max(s.g,s.b));s*=smoothstep(uT*.7,uT*1.9,l);s=max(s,0.);}else s=e*.28+(a+b+c+d)*.18;gl_FragColor=vec4(s,1.);}`, { tA: T(), uE: V2(), uT: { value: 0 } });
    this.mUp = pass(`uniform sampler2D tA,tB;uniform vec2 uE;void main(){vec3 s=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)s+=texture2D(tA,vUv+vec2(x,y)*uE).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(texture2D(tB,vUv).rgb+s/16.*.86,1.);}`, { tA: T(), tB: T(), uE: V2() });
    this.mSh = pass(`uniform sampler2D tA,tD;uniform vec2 uS;uniform float uI;void main(){vec2 d=(uS-vUv)/28.;vec2 u=vUv;vec3 s=vec3(0.);float w=1.,j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5);u+=d*j;for(int i=0;i<28;i++){float z=texture2D(tD,u).r;if(z>.99999)s+=min(texture2D(tA,u).rgb,vec3(2.2))*w;w*=.962;u+=d;}gl_FragColor=vec4(s/28.*uI,1.);}`, { tA: T(), tD: T(), uS: V2(), uI: { value: 0 } });
    this.mF = pass(/* glsl */`uniform sampler2D tA,tB,tO,tS;uniform float uX,uAO,uShaft,uFade,uHurt,uUnder,uTime,uNight;uniform vec2 uR;
      vec3 aces(vec3 c){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);c=a*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081);return clamp(b*c,0.,1.);}
      void main(){vec2 u=vUv;if(uUnder>.5)u+=vec2(sin(u.y*22.+uTime*2.),cos(u.x*19.+uTime*1.7))*.0022;vec2 e=1./uR;vec3 c=max(texture2D(tA,u).rgb,0.);
        vec3 n=texture2D(tA,u+vec2(0.,e.y)).rgb+texture2D(tA,u-vec2(0.,e.y)).rgb+texture2D(tA,u+vec2(e.x,0.)).rgb+texture2D(tA,u-vec2(e.x,0.)).rgb;vec3 sh=c+(c-n*.25)*.32;c=clamp(sh,min(c,n*.25)*.82,max(c,n*.25)*1.2);
        if(uAO>0.){float o=texture2D(tO,u).r;c*=mix(vec3(1.),mix(vec3(.16,.14,.24),vec3(1.),o),uAO);}
        c+=texture2D(tB,u).rgb*.105;if(uShaft>0.)c+=texture2D(tS,u).rgb;
        if(uUnder>.5)c=mix(c,vec3(.02,.2,.26),.25)*vec3(.7,1.05,1.1);
        vec2 q=vUv-.5;c*=1.-dot(q,q)*.62;c=aces(c*uX*1.38);
        float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.13);c=mix(c,c*vec3(1.035,1.,.955),smoothstep(.35,1.,l)*(1.-uNight));c+=vec3(.0,.006,.022)*(1.-smoothstep(0.,.4,l));c=mix(c,c*c*(3.-2.*c),.16);
        c=mix(c,vec3(.75,.1,.08),uHurt*smoothstep(.2,.75,length(q))*.7);c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+uTime)*43758.5453)-.5)/255.;gl_FragColor=vec4(mix(c,vec3(.035,.05,.075),uFade),1.);}`,
      { tA: T(), tB: T(), tO: T(), tS: T(), uX: { value: 1 }, uAO: { value: 1 }, uShaft: { value: 0 }, uFade: this.fade, uHurt: this.hurt, uUnder: this.under, uTime: U.uTime, uNight: U.uNight, uR: V2() });
  }
  size(w, h, scale = 1) { // the picture is drawn at the chosen size whatever the window size, then fitted to the window
    const q = this.q, asp = w / h, dpr = Math.min(window.devicePixelRatio || 1, 3); let pw = Math.min(q.px, this.force ? q.px : Math.max(960, w * dpr)); pw = Math.max(320, Math.round(pw * scale)); let ph = Math.round(pw / asp); if (ph > 2160) { ph = 2160; pw = Math.round(ph * asp); }
    if (this.w === pw && this.h === ph) return; this.w = pw; this.h = ph; this.r.setPixelRatio(1); this.r.setSize(pw, ph, false); this.cam.aspect = asp; this.cam.updateProjectionMatrix(); this.free();
    const rt = (a, b, o = {}) => new THREE.WebGLRenderTarget(Math.max(1, a | 0), Math.max(1, b | 0), { type: THREE.HalfFloatType, depthBuffer: false, ...o }); const d = new THREE.DepthTexture(pw, ph, THREE.UnsignedIntType); this.T = { main: rt(pw, ph, { depthBuffer: true, samples: q.msaa, depthTexture: d }), ao: rt(pw / 2, ph / 2), ao2: rt(pw / 2, ph / 2), sh: rt(pw / 4, ph / 4), dn: [], up: [] }; let a = pw / 2, b = ph / 2; for (let i = 0; i < 6 && b > 8; i++) { this.T.dn.push(rt(a, b)); this.T.up.push(rt(a, b)); a /= 2; b /= 2; }
  }
  free() { if (!this.T) return; const { main, ao, ao2, sh, dn, up } = this.T; main.depthTexture.dispose();[main, ao, ao2, sh, ...dn, ...up].forEach(t => t.dispose()); }
  draw(m, to) { this.quad.material = m; this.r.setRenderTarget(to); this.r.render(this.qs, this.qc); }
  render() {
    const { r, T, cam, scene, q } = this; r.info.reset(); r.setRenderTarget(T.main); r.clear(); r.render(scene, cam); const d = T.main.depthTexture;
    if (q.ao) { const u = this.mAO.uniforms; u.tD.value = d; u.uPI.value.copy(cam.projectionMatrixInverse); u.uP.value.copy(cam.projectionMatrix); u.uR.value.set(this.w / 2, this.h / 2); this.draw(this.mAO, T.ao); const b = this.mAB.uniforms; b.tA.value = T.ao.texture; b.uD.value.set(2 / this.w, 0); this.draw(this.mAB, T.ao2); b.tA.value = T.ao2.texture; b.uD.value.set(0, 2 / this.h); this.draw(this.mAB, T.ao); }
    const D = this.mDn.uniforms; T.dn.forEach((t, i) => { const s = i ? T.dn[i - 1] : T.main; D.tA.value = s.texture; D.uE.value.set(1 / s.width, 1 / s.height); D.uT.value = i ? 0 : 1.15; this.draw(this.mDn, t); }); const Q = this.mUp.uniforms; let last = T.dn[T.dn.length - 1]; for (let i = T.dn.length - 2; i >= 0; i--) { Q.tA.value = last.texture; Q.tB.value = T.dn[i].texture; Q.uE.value.set(1 / last.width, 1 / last.height); this.draw(this.mUp, T.up[i]); last = T.up[i]; }
    const F = this.mF.uniforms; F.uShaft.value = 0; if (q.shafts) { const v = this._v ??= new THREE.Vector3(); v.copy(U.uSunDir.value).multiplyScalar(500).add(cam.position); const f = new THREE.Vector3(); cam.getWorldDirection(f); const k = f.dot(U.uSunDir.value); if (k > .1) { v.project(cam); const s = this.mSh.uniforms; s.tA.value = T.main.texture; s.tD.value = d; s.uS.value.set(v.x * .5 + .5, v.y * .5 + .5); s.uI.value = Math.min(1, (k - .1) * 1.6) * (.34 - .2 * U.uNight.value); this.draw(this.mSh, T.sh); F.tS.value = T.sh.texture; F.uShaft.value = 1; } }
    F.tA.value = T.main.texture; F.tB.value = last.texture; F.tO.value = T.ao.texture; F.uAO.value = q.ao ? 1 : 0; F.uX.value = this.expo; F.uR.value.set(this.w, this.h); this.draw(this.mF, null);
  }
}
