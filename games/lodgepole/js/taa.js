// Rebuilds a full-size picture from several slightly shifted frames, so 4K shows real detail rather than a stretched image.
import * as THREE from 'three';
import { pass, blit, RT } from './gfx.js';
const hal = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
export class Temporal {
  constructor() {
    this.i = 0; this.j = new THREE.Vector2(); this.vp = new THREE.Matrix4(); this.pvp = new THREE.Matrix4(); this.pos = new THREE.Vector3(1e9, 0, 0); this.ok = false;
    this.m = pass(`uniform sampler2D uT,uD,uH;uniform vec2 uS,uO,uJ,uNF;uniform mat4 uIV,uPV;uniform float uOk;
vec3 tm(vec3 c){return c/(1.+max(c.r,max(c.g,c.b)));}vec3 it(vec3 c){return c/max(1.-max(c.r,max(c.g,c.b)),1e-3);}
vec3 yc(vec3 c){return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25)));}vec3 rg(vec3 c){float t=c.x-c.z;return vec3(t+c.y,c.x+c.z,t-c.y);}
float lz(float d){return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}
vec3 hist(vec2 u){vec2 p=u*uO,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,t0=(c-1.)/uO,t3=(c+2.)/uO,t=(c+w2/w)/uO;
 vec4 s=vec4(textureLod(uH,vec2(t.x,t0.y),0.).rgb,1.)*(w.x*w0.y)+vec4(textureLod(uH,vec2(t0.x,t.y),0.).rgb,1.)*(w0.x*w.y)+vec4(textureLod(uH,t,0.).rgb,1.)*(w.x*w.y)+vec4(textureLod(uH,vec2(t3.x,t.y),0.).rgb,1.)*(w3.x*w.y)+vec4(textureLod(uH,vec2(t.x,t3.y),0.).rgb,1.)*(w.x*w3.y);return max(s.rgb/s.a,0.);}
void main(){vec2 p=vUv*uS,b=floor(p-uJ);vec3 S=vec3(0.),m1=vec3(0.),m2=vec3(0.),mn=vec3(9.),mx=vec3(-9.);float W=0.,md=1.,best=0.;
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 q=clamp(ivec2(b)+ivec2(x,y),ivec2(0),ivec2(uS)-1);vec3 c=yc(tm(min(texelFetch(uT,q,0).rgb,vec3(60.))));vec2 d=vec2(q)+.5+uJ-p;float r=dot(d,d),w=exp(-r*3.3);S+=c*w;W+=w;best=max(best,exp(-r*3.2));m1+=c;m2+=c*c;mn=min(mn,c);mx=max(mx,c);md=min(md,texelFetch(uD,q,0).r);}
 vec3 cur=S/W;if(uOk<.5){o=vec4(it(max(rg(cur),0.)),1.);return;}
 float z=lz(md);vec4 w=uIV*vec4(vUv*2.-1.,md*2.-1.,1.);vec4 h=uPV*vec4(w.xyz/w.w,1.);vec2 u=h.xy/h.w*.5+.5;if(z<.95)u=vUv;
 if(h.w<=0.||u.x<0.||u.y<0.||u.x>1.||u.y>1.){o=vec4(it(max(rg(cur),0.)),1.);return;}
 float v=length((u-vUv)*uO);m1/=9.;vec3 sd=sqrt(max(m2/9.-m1*m1,0.));float g=mix(1.5,1.,min(v*.12,1.));vec3 lo=max(mn,m1-sd*g),hi=min(mx,m1+sd*g);lo=min(lo,cur);hi=max(hi,cur);
 vec3 H=yc(tm(hist(u)));vec3 e=(hi-lo)*.5+1e-4,k=(hi+lo)*.5,d=H-k,a=abs(d/e);float mm=max(a.x,max(a.y,a.z));if(mm>1.)H=k+d/mm;
 float al=mix(.018,.13,best)+min(v*.006,.10);float df=abs(H.x-cur.x)/max(max(H.x,cur.x),.08);al*=mix(1.15,.62,clamp(df*1.6,0.,1.));o=vec4(it(max(rg(mix(H,cur,clamp(al,.012,.5))),0.)),1.);}`,
      { uT: { value: null }, uD: { value: null }, uH: { value: null }, uS: { value: new THREE.Vector2() }, uO: { value: new THREE.Vector2() }, uJ: { value: this.j }, uNF: { value: new THREE.Vector2() }, uIV: { value: new THREE.Matrix4() }, uPV: { value: new THREE.Matrix4() }, uOk: { value: 0 } });
  }
  resize(W, H, w, h) { if (this.W !== W || this.H !== H) { this.h?.forEach(t => t.dispose()); this.h = [RT(W, H), RT(W, H)]; this.W = W; this.H = H; this.ok = false; } this.m.uniforms.uS.value.set(w, h); this.m.uniforms.uO.value.set(W, H); this.n = Math.min(32, Math.max(8, Math.round(8 * (W / w) ** 2))); }
  dispose() { this.h?.forEach(t => t.dispose()); this.h = null; this.W = 0; this.ok = false; }
  begin(cam, w, h) { // shift the camera by part of a pixel
    this.i = this.i % this.n + 1; this.j.set(hal(this.i, 2) - .5, hal(this.i, 3) - .5); const e = cam.projectionMatrix.elements; this.vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); this.s8 = e[8]; this.s9 = e[9]; e[8] += 2 * this.j.x / w; e[9] += 2 * this.j.y / h; }
  end(cam) { const e = cam.projectionMatrix.elements; e[8] = this.s8; e[9] = this.s9; }
  resolve(r, main, cam, reset) {
    const u = this.m.uniforms, moved = this.pos.distanceTo(cam.position) > 2.5; this.pos.copy(cam.position); u.uT.value = main.texture; u.uD.value = main.depthTexture; u.uH.value = this.h[0].texture; u.uNF.value.set(cam.near, cam.far); u.uIV.value.copy(this.vp).invert(); u.uPV.value.copy(this.pvp); u.uOk.value = this.ok && !moved && !reset ? 1 : 0; blit(r, this.m, this.h[1]); this.h.reverse(); this.pvp.copy(this.vp); this.ok = true; return this.h[0].texture; }
}
