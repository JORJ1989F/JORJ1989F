// The scenery: a path-traced 4K reef with its own depth and slopes, so moving sunlight, water,
// lightning and gunfire light it for real. Produced by Jack Orville Rose Jr
import * as THREE from 'three';
import { NOISE } from './glsl.js';
export const LOOK = {
  title:   { lo: [.012, .062, .095], hi: [.13, .38, .48], ray: [.55, .95, .95], rays: .75, sun: [1.0, .95, .80], caus: .75, surf: 11, wave: .5, exp: .80, env: .95, key: [1.5, 1.7, 1.7], back: [.35, .75, .85], glow: .8, sway: .4, tint: '#bff3ea' },
  kelp:    { lo: [.018, .10, .082], hi: [.20, .50, .36], ray: [.75, 1.0, .65], rays: .95, sun: [1.15, 1.05, .70], caus: 1.0, surf: 12, wave: .5, exp: .74, env: 1.0, key: [2.0, 2.0, 1.5], back: [.45, .85, .60], glow: .25, sway: 1.7, tint: '#d9ffd0' },
  garden:  { lo: [.040, .105, .17], hi: [.36, .50, .66], ray: [1.0, .85, .95], rays: .70, sun: [1.1, .98, .92], caus: .9, surf: 13, wave: .45, exp: .70, env: 1.0, key: [2.1, 1.9, 1.9], back: [.70, .75, 1.0], glow: .35, sway: .3, tint: '#ffe6f4' },
  reactor: { lo: [.010, .030, .048], hi: [.04, .10, .15], ray: [.40, .65, .80], rays: .22, sun: [.9, .5, .4], caus: .0, surf: 0, wave: 0, exp: 1.12, env: .55, key: [1.3, 1.5, 1.7], back: [1.2, .45, .30], glow: .5, sway: 0, tint: '#ffd9cc' },
  trench:  { lo: [.004, .018, .060], hi: [.045, .16, .36], ray: [.30, .55, 1.0], rays: .40, sun: [.45, .65, 1.0], caus: .25, surf: 26, wave: .35, exp: 1.05, env: .65, key: [1.1, 1.4, 1.9], back: [.25, .50, 1.1], glow: 1.3, sway: .15, tint: '#cfe2ff' },
  storm:   { lo: [.016, .052, .075], hi: [.16, .27, .33], ray: [.70, .85, .95], rays: .45, sun: [.95, .98, 1.0], caus: 1.1, surf: 8.6, wave: 1.0, exp: .66, env: .9, key: [1.7, 1.8, 1.9], back: [.55, .70, .85], glow: .15, sway: .8, tint: '#e2f4ff' },
};
const N = 16;
export class Backdrop {
  constructor() {
    const v3 = () => new THREE.Vector3(), V = v => ({ value: v });
    this.u = { tA: V(null), tB: V(null), gA: V(null), gB: V(null), uMix: V(0), uCrack: V(new THREE.Vector2(.5, .5)), uScale: V(new THREE.Vector2(1, 1)), uOff: V(new THREE.Vector2()), uCam: V(0), uT: V(0), uLo: V(v3()), uHi: V(v3()), uRay: V(v3()), uRays: V(0), uSun: V(v3()), uCaus: V(0), uSurf: V(12), uWave: V(.5), uExp: V(1), uGlow: V(0), uSway: V(0), uDim: V(0), uNight: V(0), uStorm: V(0), uFlash: V(0), uFlashX: V(.5), uPulse: V(0), uTide: V(0), uDawn: V(0), uShake: V(new THREE.Vector2()), uLP: V(Array.from({ length: N }, v3)), uLC: V(Array.from({ length: N }, v3)) };
    this.mat = new THREE.ShaderMaterial({ uniforms: this.u, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }', fragmentShader: /* glsl */`varying vec2 vUv; uniform sampler2D tA,tB,gA,gB; uniform float uMix,uCam,uT,uRays,uCaus,uSurf,uWave,uExp,uGlow,uSway,uDim,uNight,uStorm,uFlash,uFlashX,uPulse,uTide,uDawn; uniform vec2 uCrack,uScale,uOff,uShake; uniform vec3 uLo,uHi,uRay,uSun,uLP[${N}],uLC[${N}];
      ${NOISE}
      vec3 dec(vec3 c){ c=pow(c,vec3(2.2)); return c/(1.0-min(c,vec3(.982))); }
      // sunlight bent by the waves into a moving net
      float net(vec2 p,float t){ float c=1.; mat2 m=mat2(1.6,1.2,-1.2,1.6); vec2 q=p; for(int i=0;i<3;i++){ q+=vec2(sin(q.y*1.3+t*(.7+.2*float(i))),cos(q.x*1.1-t*(.6+.25*float(i))))*.55; vec2 a=abs(fract(q*.5)-.5); c=min(c,abs(a.x-a.y)*1.6+.18*length(a)); q=m*q*.62+3.1; } return pow(clamp(1.-c*1.7,0.,1.),5.)*2.4; }
      vec3 water(vec2 uv){ float g=pow(clamp((uv.y-.18)/.95,0.,1.),1.35); return mix(uLo,uHi,g); }
      void main(){
        vec2 sc=vUv+uShake, uv=(sc-.5)*uScale+.5+uOff; vec2 g=vec2((uv.x-.5)*27.307,uv.y*14.4);
        float br=0.; if(uMix>.001){ float d=length((uv-uCrack)*vec2(1.9,1.)); br=smoothstep(uMix*1.8,uMix*1.8-.2,d+.16*fbm3(uv*9.)); }
        vec3 q=mix(texture2D(gA,uv).xyz,texture2D(gB,uv).xyz,br); vec2 pu=uv+vec2(uCam*(q.z-.62)/27.3,0.);
        // plants lean with the water
        float far0=1.-q.z; pu.x+=uSway*(sin(uT*.55+uv.y*5.+uv.x*9.)*.0011+uTide*.0006)*smoothstep(.28,.9,uv.y)*smoothstep(.02,.3,far0); pu+=vec2(sin(uT*1.1+uv.y*60.),cos(uT*.9+uv.x*70.))*.00022*far0;
        q=mix(texture2D(gA,pu).xyz,texture2D(gB,pu).xyz,br); float inv=q.z, open_=smoothstep(.03,.008,inv), z=20./max(inv,.03); vec3 n=vec3(q.xy*2.-1.,0.); n.z=sqrt(max(0.,1.-dot(n.xy,n.xy)));
        vec3 c=dec(texture2D(tA,pu).rgb); if(br>.001) c=mix(c,dec(texture2D(tB,pu).rgb),br);
        vec3 wat=water(uv); vec3 P=vec3((uv.x-.5)*27.307*z/20.+uCam, 5.+(g.y-5.)*z/20., z-20.); float vis=exp(-max(z-20.,0.)*.030);
        // the surface, seen from below
        if(uSurf>.5){ float dy=(g.y-5.)/20.; if(dy>.02){ float t=(uSurf-5.)/dy; if(t<z||open_>.5){ vec2 s=vec2((uv.x-.5)*1.365*t+uCam,t)*sqrt(12./uSurf)*1.25; vec2 wv=vec2(fbm3(s*.10+uT*.10),fbm3(s*.12-uT*.08+5.))*3.2; float r1=1.-abs(fbm3(s*vec2(.22,.13)+wv*.5+vec2(uT*.10,uT*.22))*2.-1.), r2=1.-abs(fbm3(s*vec2(.55,.30)-wv*.4-vec2(uT*.16,uT*.12))*2.-1.); float k=pow(r1,5.)*.55+pow(r2,7.)*.75; float f=exp(-t*.010)*smoothstep(300.,50.,t); vec3 su=mix(uHi*1.02,uRay*1.7,clamp(k,0.,1.)); c=mix(c,su,f*uWave*.8*smoothstep(.02,.10,dy)*mix(.0,1.,open_)); } } }
        vec3 alb=c/(dot(c,vec3(.25,.6,.15))+.32); float sat=(max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)))/(max(c.r,max(c.g,c.b))+.02);
        float up=smoothstep(-.1,.9,n.y); float ca=0.; if(uCaus>.01&&open_<.5) ca=net(P.xz*.55+vec2(P.y*.3+uTide*.05,-P.y*.2),uT*1.15)*vis*(.25+.75*up);
        vec3 lit=c; lit*=mix(1.,.78,min(1.,uCaus)*(1.-open_)*vis); lit+=alb*uSun*ca*uCaus*.42; c=lit;
        // living coral carries its own light
        float glow=(1.-open_)*pow(clamp(sat*1.5-.35,0.,1.),2.)*vis; float puls=.65+.35*sin(uT*1.3+P.x*.8+P.z*.5);
        vec3 day=c+alb*glow*uGlow*.16*puls; if(uNight>0.){ float l=dot(c,vec3(.25,.6,.15)); float hot=smoothstep(1.3,3.,l); vec3 nt=mix(c*vec3(.10,.16,.27)+wat*vec3(.03,.06,.12),c,hot); nt+=alb*alb*glow*puls*vec3(.50,.55,.62)*(.8+uGlow*.5); day=mix(day,nt,uNight); } c=day;
        if(uStorm>0.){ float l=dot(c,vec3(.3,.6,.1)); c=mix(c,mix(vec3(l),c,.55)*vec3(.55,.62,.72),uStorm); }
        // guns, bursts and the city light the reef
        vec3 add=vec3(0.); if(open_<.5) for(int i=0;i<${N};i++){ vec3 cL=uLC[i]; if(cL.r+cL.g+cL.b<.002) continue; vec3 L=uLP[i]-vec3(P.x,P.y,-P.z); float d2=dot(L,L); add+=cL*max(0.,dot(n,L)/sqrt(d2)*.75+.25)/(1.+d2*.16); } c+=alb*add*.62*vis;
        if(uPulse>.001) c+=alb*vec3(1.,.36,.22)*uPulse*exp(-abs(length(P.xz-vec2(0.,5.))-uPulse*0.)*.05)*.8;
        if(uFlash>.001){ vec3 L=normalize(vec3((uFlashX-.5)*3.,1.,.25)); c+=alb*uFlash*vec3(.75,.9,1.1)*(.25+max(0.,dot(n,L)))*vis*(1.-open_)+uFlash*vec3(.45,.60,.75)*smoothstep(1.1,.0,length((uv-vec2(uFlashX,1.02))*vec2(1.5,1.)))*(.3+.9*fbm3(uv*7.+uT)); }
        // shafts of light and drifting silt
        float sl=uv.x*1.9+(1.-uv.y)*.42; float r1=fbm3(vec2(sl*5.+uT*.05,uT*.06)), r2=fbm3(vec2(sl*13.-uT*.08,uT*.09+4.)); float ray=pow(smoothstep(.40,.95,r1*.62+r2*.5),1.7); float dep=mix(.30+.5*far0,1.,open_); c+=uRay*uRays*ray*pow(clamp(uv.y*1.05,0.,1.),1.6)*.36*dep*(1.-.88*uNight)*(1.-.5*uStorm);
        float silt=fbm5(vec2(uv.x*3.+uT*.02+uTide*.01,uv.y*4.-uT*.01)); vec3 wn=mix(wat,wat*vec3(.06,.10,.20),uNight); wn=mix(wn,wn*.6,uStorm); c=mix(c,wn*1.15,clamp((silt-.42)*.55,0.,.25)*smoothstep(.12,.6,uv.y)*mix(.4,1.,far0));
        if(open_>.5){ c=mix(c,c*mix(vec3(1.),vec3(.10,.15,.26),uNight),1.); }
        if(uDawn>0.) c+=alb*glow*uDawn*vec3(1.,.8,.7)*1.4*puls;
        { float ly=dot(c,vec3(.25,.65,.10)); float q=uDim*smoothstep(.12,.34,uv.y); c=mix(c,vec3(ly)*vec3(.92,1.,1.04),.42*q)*(1.-.34*q); } gl_FragColor=vec4(max(c,0.)*uExp,1.);
      }` });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = -100; this.L = 0;
  }
  look(k) { const L = LOOK[k], u = this.u; this.k = L; for (const [a, b] of [['uLo', 'lo'], ['uHi', 'hi'], ['uRay', 'ray'], ['uSun', 'sun']]) u[a].value.fromArray(L[b]); u.uRays.value = L.rays; u.uCaus.value = L.caus; u.uSurf.value = L.surf; u.uWave.value = L.wave; u.uExp.value = L.exp; u.uGlow.value = L.glow; u.uSway.value = L.sway; return L; }
  size(a) { const P = 4096 / 2160, u = this.u; if (a < P) { u.uScale.value.set(a / P, 1); u.uOff.value.set(0, 0); } else { u.uScale.value.set(1, P / a); u.uOff.value.set(0, -(1 - P / a) * .42); } }
  begin() { this.L = 0; for (const c of this.u.uLC.value) c.set(0, 0, 0); }
  light(x, y, r, g, b, z = 1.2) { if (this.L >= N) return; const i = this.L++; this.u.uLP.value[i].set(x, y, z); this.u.uLC.value[i].set(r, g, b); }
}
