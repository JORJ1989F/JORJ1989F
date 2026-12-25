(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var pn=`attached`,cr=1e3,ns=1001,ll=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,j=33776,M=33777,ne=33778,re=33779,ie=35840,N=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2300,lt=2301,ut=2302,P=2303,dt=2400,ft=2401,pt=2402,F=3200,mt=`srgb`,ht=`srgb-linear`,I=`linear`,gt=`srgb`,_t=7680,vt=35044,yt=35048,bt=2e3;function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var St={};function Ct(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tt(...e){let t=e.join(` `);t in St||(St[t]=!0,L(...e))}var Et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},en=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nn=1234567,rn=Math.PI/180,an=180/Math.PI;function on(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tn[e&255]+tn[e>>8&255]+tn[e>>16&255]+tn[e>>24&255]+`-`+tn[t&255]+tn[t>>8&255]+`-`+tn[t>>16&15|64]+tn[t>>24&255]+`-`+tn[n&63|128]+tn[n>>8&255]+`-`+tn[n>>16&255]+tn[n>>24&255]+tn[r&255]+tn[r>>8&255]+tn[r>>16&255]+tn[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function sn(e,t){return(e%t+t)%t}function cn(e,t,n){return(1-n)*e+n*t}function ln(e){return 2**Math.floor(Math.log2(e))}function un(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function dn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var e={DEG2RAD:rn,RAD2DEG:an,generateUUID:on,clamp:z,euclideanModulo:sn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:cn,damp:function(e,t,n,r){return cn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(sn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(nn=e);let t=nn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*rn},radToDeg:function(e){return e*an},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ln,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:fn,denormalize:dn},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hn.copy(this).projectOnVector(e),this.sub(hn)}reflect(e){return this.sub(hn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hn=new V,gn=new mn,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_n.makeScale(e,t)),this}rotate(e){return Tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_n.makeRotation(-e)),this}translate(e,t){return Tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_n.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_n=new H,vn=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yn=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),bn=function(){let e={enabled:!0,workingColorSpace:ht,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?I:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ht]:{primaries:t,whitePoint:r,transfer:I,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),e}();function xn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cn,wn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cn===void 0&&(Cn=xt(`canvas`)),Cn.width=e.width,Cn.height=e.height;let t=Cn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xn(t[e]/255)*255):t[e]=xn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tn=0,En=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=on(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(er(r[t].image)):e.push(er(r[t]))}else e=er(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function er(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var tr=0,nr=new V,rr=class e extends en{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ns,i=ns,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=on(),this.name=``,this.source=new En(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cr:e.x-=Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case cr:e.y-=Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rr.DEFAULT_IMAGE=null,rr.DEFAULT_MAPPING=300,rr.DEFAULT_ANISOTROPY=1;var ir=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=z(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ar=class extends en{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ir(0,0,e,t),this.scissorTest=!1,this.viewport=new ir(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new En(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},or=class extends ar{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},lr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ur.setFromMatrixColumn(e,0).length(),i=1/ur.setFromMatrixColumn(e,1).length(),a=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fr,e,pr)}lookAt(e,t,n){let r=this.elements;return gr.subVectors(e,t),gr.lengthSq()===0&&(gr.z=1),gr.normalize(),mr.crossVectors(n,gr),mr.lengthSq()===0&&(Math.abs(n.z)===1?gr.x+=1e-4:gr.z+=1e-4,gr.normalize(),mr.crossVectors(n,gr)),mr.normalize(),hr.crossVectors(gr,mr),r[0]=mr.x,r[4]=hr.x,r[8]=gr.x,r[1]=mr.y,r[5]=hr.y,r[9]=gr.y,r[2]=mr.z,r[6]=hr.z,r[10]=gr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*ee+s*te+c*re,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*ee+d*te+f*re,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*ee+h*te+g*re,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*ee+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ur.set(r[0],r[1],r[2]).length(),o=ur.set(r[4],r[5],r[6]).length(),s=ur.set(r[8],r[9],r[10]).length();i<0&&(a=-a),dr.copy(this);let c=1/a,l=1/o,u=1/s;return dr.elements[0]*=c,dr.elements[1]*=c,dr.elements[2]*=c,dr.elements[4]*=l,dr.elements[5]*=l,dr.elements[6]*=l,dr.elements[8]*=u,dr.elements[9]*=u,dr.elements[10]*=u,t.setFromRotationMatrix(dr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new V,dr=new lr,fr=new V(0,0,0),pr=new V(1,1,1),mr=new V,hr=new V,gr=new V,_r=new lr,vr=new mn,yr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _r.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_r,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vr.setFromEuler(this),this.setFromQuaternion(vr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yr.DEFAULT_ORDER=`XYZ`;var br=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xr=0,Sr=new V,Cr=new mn,wr=new lr,Tr=new V,Er=new V,ei=new V,ti=new mn,ni=new V(1,0,0),ri=new V(0,1,0),ii=new V(0,0,1),ai={type:`added`},oi={type:`removed`},si={type:`childadded`,child:null},ci={type:`childremoved`,child:null},li=!0,ui=!0,di=class e extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=on(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new yr,r=new mn,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lr},normalMatrix:{value:new H}}),this.matrix=new lr,this.matrixWorld=new lr,this.matrixAutoUpdate=li,this.matrixWorldAutoUpdate=ui,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(ni,e)}rotateY(e){return this.rotateOnAxis(ri,e)}rotateZ(e){return this.rotateOnAxis(ii,e)}translateOnAxis(e,t){return Sr.copy(e).applyQuaternion(this.quaternion),this.position.add(Sr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ni,e)}translateY(e){return this.translateOnAxis(ri,e)}translateZ(e){return this.translateOnAxis(ii,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(Er,Tr,this.up):wr.lookAt(Tr,Er,this.up),this.quaternion.setFromRotationMatrix(wr),r&&(wr.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(wr),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,ei),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,ti,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui=e}};di.DEFAULT_UP=new V(0,1,0);var fi=class extends di{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pi={type:`move`},mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gi={h:0,s:0,l:0},_i={h:0,s:0,l:0};function vi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bn.workingColorSpace){return this.r=e,this.g=t,this.b=n,bn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bn.workingColorSpace){if(e=sn(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vi(i,r,e+1/3),this.g=vi(i,r,e),this.b=vi(i,r,e-1/3)}return bn.colorSpaceToWorking(this,r),this}setStyle(e,t=mt){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=hi[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return bn.workingToColorSpace(yi.copy(this),e),Math.round(z(yi.r*255,0,255))*65536+Math.round(z(yi.g*255,0,255))*256+Math.round(z(yi.b*255,0,255))}getHexString(e=mt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bn.workingColorSpace){bn.workingToColorSpace(yi.copy(this),t);let n=yi.r,r=yi.g,i=yi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bn.workingColorSpace){return bn.workingToColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=mt){bn.workingToColorSpace(yi.copy(this),e);let t=yi.r,n=yi.g,r=yi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(_i),gi.s===0&&(gi.h=_i.h),_i.s===0&&(_i.h=gi.h);let n=cn(gi.h,_i.h,t),r=cn(gi.s,_i.s,t),i=cn(gi.l,_i.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new U;U.NAMES=hi;var bi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new U(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},xi=class extends di{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yr,this.environmentIntensity=1,this.environmentRotation=new yr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new V,Ci=new V,wi=new V,Ti=new V,Ei=new V,ea=new V,ta=new V,na=new V,ra=new V,ia=new V,aa=new ir,oa=new ir,sa=new ir,ca=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Si.subVectors(e,t),r.cross(Si);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Si.subVectors(r,t),Ci.subVectors(n,t),wi.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(Ci),s=Si.dot(wi),c=Ci.dot(Ci),l=Ci.dot(wi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ti)!==null&&Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ti)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ti.x),s.addScaledVector(a,Ti.y),s.addScaledVector(o,Ti.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return aa.setScalar(0),oa.setScalar(0),sa.setScalar(0),aa.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(aa,i.x),a.addScaledVector(oa,i.y),a.addScaledVector(sa,i.z),a}static isFrontFacing(e,t,n,r){return Si.subVectors(n,t),Ci.subVectors(e,t),Si.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Si.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ei.subVectors(r,n),ea.subVectors(i,n),na.subVectors(e,n);let s=Ei.dot(na),c=ea.dot(na);if(s<=0&&c<=0)return t.copy(n);ra.subVectors(e,r);let l=Ei.dot(ra),u=ea.dot(ra);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ei,a);ia.subVectors(e,i);let f=Ei.dot(ia),p=ea.dot(ia);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ea,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ta.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ta,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ei,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},la=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(da.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(da.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=da.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,da):da.fromBufferAttribute(r,t),da.applyMatrix4(e.matrixWorld),this.expandByPoint(da);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,da),da.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ya),ba.subVectors(this.max,ya),pa.subVectors(e.a,ya),ma.subVectors(e.b,ya),ha.subVectors(e.c,ya),!wa(Ca,pa,ma,ha,ba)))return!1;ga.subVectors(ma,pa),_a.subVectors(ha,ma),va.subVectors(pa,ha);let t=[0,-ga.z,ga.y,0,-_a.z,_a.y,0,-va.z,va.y,ga.z,0,-ga.x,_a.z,0,-_a.x,va.z,0,-va.x,-ga.y,ga.x,0,-_a.y,_a.x,0,-va.y,va.x,0];return wa(t,pa,ma,ha,ba)?(xa.crossVectors(ga,_a),t=[xa.x,xa.y,xa.z],wa(t,pa,ma,ha,ba)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,da).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(da).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ua)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ua=[new V,new V,new V,new V,new V,new V,new V,new V],da=new V,fa=new la,pa=new V,ma=new V,ha=new V,ga=new V,_a=new V,va=new V,ya=new V,ba=new V,xa=new V,Sa=new V,Ca=[1,0,0,0,1,0,0,0,1];function wa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sa.fromArray(e,a);let o=i.x*Math.abs(Sa.x)+i.y*Math.abs(Sa.y)+i.z*Math.abs(Sa.z),s=t.dot(Sa),c=n.dot(Sa),l=r.dot(Sa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ta=new V,Ea=new B,eo=0,to=class extends en{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=vt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:un(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix4(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyNormalMatrix(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.transformDirection(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.round(e*t)}},no=class extends to{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ro=class extends to{constructor(e,t,n){super(new Uint32Array(e),t,n)}},W=class extends to{constructor(e,t,n){super(new Float32Array(e),t,n)}},io=new la,ao=new V,oo=new V,so=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?io.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ao,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(oo)),this.expandByPoint(ao.copy(e.center).sub(oo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},co=0,lo=new lr,uo=new di,fo=new V,po=new la,mo=new la,ho=new V,go=new V,_o=new V,vo=class e extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=on(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ro:no)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return lo.makeRotationFromQuaternion(e),this.applyMatrix4(lo),this}rotateX(e){return lo.makeRotationX(e),this.applyMatrix4(lo),this}rotateY(e){return lo.makeRotationY(e),this.applyMatrix4(lo),this}rotateZ(e){return lo.makeRotationZ(e),this.applyMatrix4(lo),this}translate(e,t,n){return lo.makeTranslation(e,t,n),this.applyMatrix4(lo),this}scale(e,t,n){return lo.makeScale(e,t,n),this.applyMatrix4(lo),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new W(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new la);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(this.boundingBox.min,po.min),_o.addVectors(this.boundingBox.max,po.max),this.boundingBox.expandByPoint(go),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(po.min),this.boundingBox.expandByPoint(po.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(po.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(po.min,mo.min),_o.addVectors(po.max,mo.max),po.expandByPoint(go),po.expandByPoint(_o)):(po.expandByPoint(mo.min),po.expandByPoint(mo.max))}po.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ho.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ho));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ho.fromBufferAttribute(a,t),o&&(fo.fromBufferAttribute(e,t),ho.add(fo)),r=Math.max(r,n.distanceToSquared(ho))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new to(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new to(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ho.fromBufferAttribute(e,t),ho.normalize(),e.setXYZ(t,ho.x,ho.y,ho.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new to(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},yo=new V,bo=new V,xo=new H,So=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yo.subVectors(n,t).cross(bo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(yo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xo.getNormalMatrix(e),r=this.coplanarPoint(yo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Co=0,wo=class extends en{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Co++}),this.uuid=on(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_t,this.stencilZFail=_t,this.stencilZPass=_t,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new So().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},To=new V,Eo=new V,es=new V,ts=new V,n=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,To)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=To.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(To.copy(this.origin).addScaledVector(this.direction,t),To.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Eo.copy(e).add(t).multiplyScalar(.5),es.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(Eo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(es),o=ts.dot(this.direction),s=-ts.dot(es),c=ts.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Eo).addScaledVector(es,d),f}intersectSphere(e,t){if(e.radius<0)return null;To.subVectors(e.center,this.origin);let n=To.dot(this.direction),r=To.dot(To)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,To)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=ee-M*k,oe=O-ne*k,se=A-M*j,ce=te-ne*j,le=se*oe-ce*ae,ue=ie*ce-N*se,de=ae*N-oe*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*k+de*j);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rs=class extends wo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},is=new lr,as=new n,os=new so,ss=new V,cs=new V,ls=new V,us=new V,ds=new V,fs=new V,ps=new V,ms=new B,hs=new B,gs=new B,_s=new ir,vs=new ir,ys=new V,bs=new V,xs=class extends di{constructor(e=new vo,t=new rs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){vs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(_s.fromBufferAttribute(a[e],t),o?vs.addScaledVector(_s,r):vs.addScaledVector(_s.sub(n),r))}n.add(vs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),os.copy(n.boundingSphere),os.applyMatrix4(i),as.copy(e.ray).recast(e.near),os.containsPoint(as.origin)===!1&&(as.intersectSphere(os,ss)===null||as.origin.distanceToSquared(ss)>(e.far-e.near)**2)||(is.copy(i).invert(),as.copy(e.ray).applyMatrix4(is),(n.boundingBox===null||as.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Ss(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Ss(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Ss(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Ss(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ss(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,cs),e.getVertexAttribute(`position`,c,ls),e.getVertexAttribute(`position`,l,us);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;bs.copy(s),bs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(bs);return c<n.near||c>n.far?null:{distance:c,point:bs.clone(),object:e}}(e,t,n,r,cs,ls,us,ys);if(u){let t=new V;ca.getBarycoord(ys,cs,ls,us,t),i&&(e.getVertexAttribute(`uv`,s,ms),e.getVertexAttribute(`uv`,c,hs),e.getVertexAttribute(`uv`,l,gs),u.uv=new B().addScaledVector(ms,t.x).addScaledVector(hs,t.y).addScaledVector(gs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ms),e.getVertexAttribute(`uv1`,c,hs),e.getVertexAttribute(`uv1`,l,gs),u.uv1=new B().addScaledVector(ms,t.x).addScaledVector(hs,t.y).addScaledVector(gs,t.z)),o&&(e.getVertexAttribute(`normal`,s,ds),e.getVertexAttribute(`normal`,c,fs),e.getVertexAttribute(`normal`,l,ps),u.normal=new V().addScaledVector(ds,t.x).addScaledVector(fs,t.y).addScaledVector(ps,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};ca.getNormal(cs,ls,us,n.normal),u.face=n,u.barycoord=t}return u}var Cs=new ir,ws=new ir,Ts=new ir,Es=new ir,ec=new ir,tc=new V,nc=new so,rc=new lr,ic=new n,ac=class extends xs{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=pn,this.bindMatrix=new lr,this.bindMatrixInverse=new lr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new la),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,tc),this.boundingBox.expandByPoint(tc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new so),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,tc),this.boundingSphere.expandByPoint(tc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nc.copy(this.boundingSphere),nc.applyMatrix4(r),e.ray.intersectsSphere(nc)!==!1&&(rc.copy(r).invert(),ic.copy(e.ray).applyMatrix4(rc),this.boundingBox===null||ic.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ic))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(ec.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ec),n.x=ec.x,n.y=ec.y,n.z=ec.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ir,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ws.fromBufferAttribute(r.attributes.skinIndex,e),Ts.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Cs.copy(t),t.set(0,0,0,0)):(Cs.set(t.x,t.y,t.z,1),t.set(0,0,0)),Cs.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Ts.getComponent(e);if(r!==0){let i=ws.getComponent(e);Es.copy(Cs).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(Es,r)}}return t.isVector4&&(t.w=Cs.w),t.applyMatrix4(this.bindMatrixInverse)}},oc=class extends di{constructor(){super(),this.isBone=!0,this.type=`Bone`}},sc=class extends rr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cc=new lr,lc=new lr,uc=class e{constructor(e=[],t=[]){this.uuid=on(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new lr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new lr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:lc;cc.multiplyMatrices(i,t[r]),cc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new sc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new oc),this.bones.push(i),this.boneInverses.push(new lr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},dc=class extends to{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fc=new lr,pc=new lr,mc=[],hc=new la,gc=new lr,_c=new xs,vc=new so,yc=class extends xs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,gc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new la),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fc),hc.copy(e.boundingBox).applyMatrix4(fc),this.boundingBox.union(hc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new so),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fc),vc.copy(e.boundingSphere).applyMatrix4(fc),this.boundingSphere.union(vc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(_c.geometry=this.geometry,_c.material=this.material,_c.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vc.copy(this.boundingSphere),vc.applyMatrix4(n),e.ray.intersectsSphere(vc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,fc),pc.multiplyMatrices(n,fc),_c.matrixWorld=pc,_c.raycast(e,mc);for(let e=0,n=mc.length;e<n;e++){let n=mc[e];n.instanceId=i,n.object=this,t.push(n)}mc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new sc(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bc=new so,xc=new B(.5,.5),Sc=new V,Cc=class{constructor(e=new So,t=new So,n=new So,r=new So,i=new So,a=new So){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bc)}intersectsSprite(e){return bc.center.set(0,0,0),bc.radius=.7071067811865476+xc.distanceTo(e.center),bc.applyMatrix4(e.matrixWorld),this.intersectsSphere(bc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Sc.x=r.normal.x>0?e.max.x:e.min.x,Sc.y=r.normal.y>0?e.max.y:e.min.y,Sc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wc=new lr,Tc=class e{constructor(){this.coordinateSystem=bt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];wc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Cc),n[e].setFromProjectionMatrix(wc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Cc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ec=class extends rr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},el=class extends rr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new En(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tl=class extends el{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nl=class extends rr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rl=class e extends vo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},il=class e extends vo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},al=class e extends il{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ol=class e extends vo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new W(i,3)),this.setAttribute(`normal`,new W(i.slice(),3)),this.setAttribute(`uv`,new W(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},sl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new lr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(z(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(z(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},cl=class extends sl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},r=class extends cl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ul(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var dl=new V,fl=new V,pl=new ul,ml=new ul,hl=new ul,gl=class extends sl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(fl.subVectors(n[0],n[1]).add(n[0]),s=fl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(dl.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=dl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),pl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),ml.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),hl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(pl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),ml.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),hl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(pl.calc(o),ml.calc(o),hl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _l(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function vl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function yl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var bl=class extends sl{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(yl(e,n.x,r.x,i.x,a.x),yl(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xl=class extends sl{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(yl(e,n.x,r.x,i.x,a.x),yl(e,n.y,r.y,i.y,a.y),yl(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sl=class extends sl{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends sl{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends sl{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(vl(e,n.x,r.x,i.x),vl(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends sl{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(vl(e,n.x,r.x,i.x),vl(e,n.y,r.y,i.y),vl(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends sl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(_l(a,o.x,s.x,c.x,l.x),_l(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},eu=Object.freeze({__proto__:null,ArcCurve:r,CatmullRomCurve3:gl,CubicBezierCurve:bl,CubicBezierCurve3:xl,EllipseCurve:cl,LineCurve:Sl,LineCurve3:Cl,QuadraticBezierCurve:wl,QuadraticBezierCurve3:Tl,SplineCurve:El}),tu=class extends sl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new eu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new eu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},nu=class extends tu{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Sl(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new wl(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new bl(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new El([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new cl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ru=class extends nu{constructor(e){super(e),this.uuid=on(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new nu().fromJSON(n))}return this}};function iu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=au(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=au(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(gu(o))}i.sort(fu);for(let e=0;e<i.length;e++)n=pu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return su(a,o,n,s,c,l,0),o}function au(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ed(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ed(i/r|0,e[i],e[i+1],a);return a&&xu(a,a.next)&&(td(a),a=a.next),a}function ou(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(xu(n,n.next)||bu(n.prev,n,n.next)===0)){if(td(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function su(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=hu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?lu(e,r,i,a):cu(e))t.push(c.i,e.i,l.i),td(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=uu(ou(e),t),su(e,t,n,r,i,a,2)):o===2&&du(e,t,n,r,i,a):su(ou(e),t,n,r,i,a,1);break}}}function cu(e){let t=e.prev,n=e.next;if(bu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&vu(r,o,i,s,a,c,p.x,p.y)&&bu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function lu(e,t,n,r){let i=e.prev,a=e.next;if(bu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=hu(f,p,t,n,r),_=hu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&vu(o,l,s,u,c,d,v.x,v.y)&&bu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&vu(o,l,s,u,c,d,y.x,y.y)&&bu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&vu(o,l,s,u,c,d,v.x,v.y)&&bu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&vu(o,l,s,u,c,d,y.x,y.y)&&bu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function uu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!xu(r,i)&&Su(r,n,n.next,i)&&Tu(r,i)&&Tu(i,r)&&(t.push(r.i,n.i,i.i),td(n),td(n.next),n=e=i),n=n.next}while(n!==e);return ou(n)}function du(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&yu(o,e)){let s=Eu(o,e);o=ou(o,o.next),s=ou(s,s.next),su(o,t,n,r,i,a,0),su(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function fu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function pu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(xu(e,n))return n;do{if(xu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&_u(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Tu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&mu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=Eu(n,e);return ou(r,r.next),ou(n,n.next)}function mu(e,t){return bu(e.prev,e,t.prev)<0&&bu(t.next,e,e.next)<0}function hu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function gu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function _u(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function vu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&_u(e,t,n,r,i,a,o,s)}function yu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Su(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(Tu(e,t)&&Tu(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(bu(e.prev,e,t.prev)||bu(e,t.prev,t))||xu(e,t)&&bu(e.prev,e,e.next)>0&&bu(t.prev,t,t.next)>0)}function bu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function xu(e,t){return e.x===t.x&&e.y===t.y}function Su(e,t,n,r){let i=wu(bu(e,t,n)),a=wu(bu(e,t,r)),o=wu(bu(n,r,e)),s=wu(bu(n,r,t));return!!(i!==a&&o!==s||i===0&&Cu(e,n,t)||a===0&&Cu(e,r,t)||o===0&&Cu(n,e,r)||s===0&&Cu(n,t,r))}function Cu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function wu(e){return e>0?1:e<0?-1:0}function Tu(e,t){return bu(e.prev,e,e.next)<0?bu(e,t,e.next)>=0&&bu(e,e.prev,t)>=0:bu(e,t,e.prev)<0||bu(e,e.next,t)<0}function Eu(e,t){let n=nd(e.i,e.x,e.y),r=nd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ed(e,t,n,r){let i=nd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function td(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function nd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var rd=class{static triangulate(e,t,n=2){return iu(e,t,n)}},id=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ad(e),od(n,e);let a=e.length;t.forEach(ad);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,od(n,t[e]);let o=rd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ad(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function od(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var sd=class e extends vo{constructor(e=new ru([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new W(r,3)),this.setAttribute(`uv`,new W(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?cd:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;id.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];id.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function ee(e,t,n){return t||R(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let O=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let A=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),A[e]=k(D[e],D[n],D[r]);let te=[],j,M=A.concat();for(let e=0,t=E;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=k(t[e],t[r],t[i]);te.push(j),M=M.concat(j)}let ne;if(p===0)ne=id.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=ee(D[t],A[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];j=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=ee(n[e],j[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=id.triangulateShape(e,t)}let re=ne.length,ie=d+f;for(let e=0;e<O;e++){let t=l?ee(C[e],M[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<O;t++){let n=l?ee(C[t],M[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=ee(D[e],A[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=ee(t[e],j[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=O*e;for(let e=0;e<re;e++){let n=ne[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=O*e;for(let e=0;e<re;e++){let n=ne[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=ne[e];oe(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=ne[e];oe(t[0]+O*s,t[1]+O*s,t[2]+O*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;N(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];N(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function N(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=O*e,a=O*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){ce(e),ce(t),ce(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function se(e,t,i,a){ce(e),ce(t),ce(a),ce(t),ce(i),ce(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function ce(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new eu[i.type]().fromJSON(i)),new e(r,t.options)}},cd={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}},ld=class e extends ol{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ud=class e extends vo{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=z(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`uv`,new W(o,2)),this.setAttribute(`normal`,new W(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},dd=class e extends vo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},fd=class e extends vo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},pd=class e extends vo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},md=class e extends vo{constructor(e=new Tl(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,s=new V,c=new B,l=new V,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new eu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function hd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(_d(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(_d(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function gd(e){let t={};for(let n=0;n<e.length;n++){let r=hd(e[n]);for(let e in r)t[e]=r[e]}return t}function _d(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bn.workingColorSpace}var yd={clone:hd,merge:gd},bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sd=class extends wo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bd,this.fragmentShader=xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ir().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new lr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Cd=class extends Sd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},wd=class extends wo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Td=class extends wo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=F,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ed=class extends wo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ef(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function tf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var nf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},rf=class extends nf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dt,endingEnd:dt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ft:i=e,o=2*t-n;break;case pt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ft:a=e,s=2*n-t;break;case pt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},af=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},of=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},sf=class extends nf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=uf(n,t,g,y,r);i[p]=cf(x,o,_,b,m)}return i}};function cf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function lf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function uf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=cf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=lf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var df=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ef(t,this.TimeBufferType),this.values=ef(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ef(e.times,Array),values:ef(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),tf(e.settings)&&(n.settings={inTangents:ef(e.settings.inTangents,Array),outTangents:ef(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new of(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ct:t=this.InterpolantFactoryMethodDiscrete;break;case lt:t=this.InterpolantFactoryMethodLinear;break;case ut:t=this.InterpolantFactoryMethodSmooth;break;case P:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ct;case this.InterpolantFactoryMethodLinear:return lt;case this.InterpolantFactoryMethodSmooth:return ut;case this.InterpolantFactoryMethodBezier:return P}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;tf(this.settings)&&(ff(this.settings.inTangents,e),ff(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;tf(this.settings)&&(pf(this.settings.inTangents,e),pf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ut,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,tf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ff(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function pf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}df.prototype.ValueTypeName=``,df.prototype.TimeBufferType=Float32Array,df.prototype.ValueBufferType=Float32Array,df.prototype.DefaultInterpolation=lt;var mf=class extends df{constructor(e,t,n){super(e,t,n)}};mf.prototype.ValueTypeName=`bool`,mf.prototype.ValueBufferType=Array,mf.prototype.DefaultInterpolation=ct,mf.prototype.InterpolantFactoryMethodLinear=void 0,mf.prototype.InterpolantFactoryMethodSmooth=void 0;var hf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}};hf.prototype.ValueTypeName=`color`;var gf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}};gf.prototype.ValueTypeName=`number`;var _f=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mn.slerpFlat(i,0,a,c-o,a,c,s);return i}},vf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new _f(this.times,this.values,this.getValueSize(),e)}};vf.prototype.ValueTypeName=`quaternion`,vf.prototype.InterpolantFactoryMethodSmooth=void 0;var yf=class extends df{constructor(e,t,n){super(e,t,n)}};yf.prototype.ValueTypeName=`string`,yf.prototype.ValueBufferType=Array,yf.prototype.DefaultInterpolation=ct,yf.prototype.InterpolantFactoryMethodLinear=void 0,yf.prototype.InterpolantFactoryMethodSmooth=void 0;var bf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}};bf.prototype.ValueTypeName=`vector`;var xf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Sf(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Sf(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Sf(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Cf=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},wf=class{constructor(e){this.manager=e===void 0?Cf:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wf.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Tf=new WeakMap,Ef=class extends wf{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=xf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Tf.get(a);e===void 0&&(e=[],Tf.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=xt(`img`);function s(){l(),t&&t(this);let n=Tf.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Tf.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),xf.remove(`image:${e}`);let n=Tf.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Tf.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),xf.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ep=class extends wf{constructor(e){super(e)}load(e,t,n,r){let i=new rr,a=new Ef(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},tp=class extends di{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},np=class extends tp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rp=new lr,ip=new V,ap=new V,op=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new lr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cc,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new ir(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ip.setFromMatrixPosition(e.matrixWorld),t.position.copy(ip),ap.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ap),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){rp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(rp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sp=new V,cp=new mn,lp=new V,up=class extends di{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new lr,this.projectionMatrix=new lr,this.projectionMatrixInverse=new lr,this.coordinateSystem=bt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sp,cp,lp),lp.x===1&&lp.y===1&&lp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sp,cp,lp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(sp,cp,lp),lp.x===1&&lp.y===1&&lp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sp,cp,lp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},dp=new V,fp=new B,pp=new B,mp=class extends up{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=an*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return an*2*Math.atan(Math.tan(rn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){dp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(dp.x,dp.y).multiplyScalar(-e/dp.z),dp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dp.x,dp.y).multiplyScalar(-e/dp.z)}getViewSize(e,t){return this.getViewBounds(e,fp,pp),t.subVectors(pp,fp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hp=class extends op{constructor(){super(new mp(90,1,.5,500)),this.isPointLightShadow=!0}},gp=class extends tp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new hp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_p=class extends up{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vp=class extends op{constructor(){super(new _p(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yp=class extends tp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.shadow=new vp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},bp=class extends vo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},xp=-90,Sp=1,Cp=class extends di{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mp(xp,Sp,e,t);r.layers=this.layers,this.add(r);let i=new mp(xp,Sp,e,t);i.layers=this.layers,this.add(i);let a=new mp(xp,Sp,e,t);a.layers=this.layers,this.add(a);let o=new mp(xp,Sp,e,t);o.layers=this.layers,this.add(o);let s=new mp(xp,Sp,e,t);s.layers=this.layers,this.add(s);let c=new mp(xp,Sp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wp=class extends mp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Tp=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ep=`[^\\[\\]\\.:\\/]`,em=`((?:WC+[\\/:])*)`.replace(`WC`,Ep),tm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ep),nm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ep),rm=RegExp(`^`+em+`([^\\[\\]:\\/]+)?`+tm+nm+`$`),im=[`material`,`materials`,`bones`,`map`],am=[`__proto__`,`constructor`,`prototype`],om=class{constructor(e,t,n){let r=n||sm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Tp,``)}static parseTrackName(e){let t=rm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);im.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(am.includes(r)||am.includes(n.objectIndex)||am.includes(i)||am.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function cm(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case N:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}sm.Composite=om,sm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},sm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},sm.prototype.GetterByBindingType=[sm.prototype._getValue_direct,sm.prototype._getValue_array,sm.prototype._getValue_arrayElement,sm.prototype._getValue_toArray],sm.prototype.SetterByBindingTypeAndVersioning=[[sm.prototype._setValue_direct,sm.prototype._setValue_direct_setNeedsUpdate,sm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sm.prototype._setValue_array,sm.prototype._setValue_array_setNeedsUpdate,sm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sm.prototype._setValue_arrayElement,sm.prototype._setValue_arrayElement_setNeedsUpdate,sm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sm.prototype._setValue_fromArray,sm.prototype._setValue_fromArray_setNeedsUpdate,sm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function lm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function um(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},dm=class extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ec(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new rl(5,5,5),i=new Sd({name:`CubemapFromEquirect`,uniforms:hd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new xs(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Cp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},fm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cp(1,10,null),this._boxMesh=new xs(new rl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=gm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pm(e,t,n){return new dm(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:ht,depthBuffer:n})}function mm(e,t,n){return new Sd({name:e,uniforms:t,vertexShader:G.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function hm(e){return mm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gm(e){return mm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _m=256,vm=256,ym=512,bm=class{constructor(e){this._cubeMapGenerator=new fm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ln(6/i),16),_m),o=Math.min(2*a,vm),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pm(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ln(n),vm),ym);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},K={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},xm={basic:{uniforms:gd([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:gd([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:gd([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:gd([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:gd([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new U(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:gd([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:gd([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:gd([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:gd([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:gd([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:gd([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:gd([K.common,K.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:gd([K.lights,K.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};xm.physical={uniforms:gd([xm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var Sm={r:0,b:0,g:0},Cm=new lr,wm=new H;wm.set(-1,0,0,0,1,0,0,0,1);function Tm(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new bm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Sm,vd(e)),n.buffers.color.setClear(Sm.r,Sm.g,Sm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new xs(new rl(1,1,1),new Sd({name:`BackgroundCubeMaterial`,uniforms:hd(xm.backgroundCube.uniforms),vertexShader:xm.backgroundCube.vertexShader,fragmentShader:xm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Cm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wm),l.material.toneMapped=bn.getTransfer(i.colorSpace)!==gt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new xs(new dd(2,2),new Sd({name:`BackgroundMaterial`,uniforms:hd(xm.background.uniforms),vertexShader:xm.background.vertexShader,fragmentShader:xm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bn.getTransfer(i.colorSpace)!==gt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Em(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function eh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function th(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function nh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new So,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var rh=256,ih=3,ah=20,oh=256,sh=16,ch=3,lh=new V,uh=new U,dh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=lh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(uh));let h=new Cp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rh,ln(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?rh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pm(e,!1,!1),n=Math.log2(e)-ih;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${oh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=mm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/sh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ch)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(oh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ah}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function fh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new dh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new dh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new dm(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ph(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function mh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ro:no)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function hh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function gh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function _h(e,t,n){let r=new WeakMap,i=new ir;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new sr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function vh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var yh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function bh(e,t,n,r,i,a){let o=new or(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new vo;u.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new W([0,2,0,0,2,0],2));let d=new Cd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new xs(u,d),p=new _p(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new or(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new or(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new el(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},bn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=yh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var xh=new rr,Sh=new el(1,1),Ch=new tl(1),wh=new sr,Th=new t,Eh=new Ec,eg=[],tg=[],ng=new Float32Array(16),rg=new Float32Array(9),ig=new Float32Array(4);function ag(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=eg[i];if(a===void 0&&(a=new Float32Array(i),eg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function og(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function sg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function cg(e,t){let n=tg[t];n===void 0&&(n=new Int32Array(t),tg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function lg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(og(n,t))return;e.uniform2fv(this.addr,t),sg(n,t)}}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(og(n,t))return;e.uniform3fv(this.addr,t),sg(n,t)}}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(og(n,t))return;e.uniform4fv(this.addr,t),sg(n,t)}}function pg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(og(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sg(n,t)}else{if(og(n,r))return;ig.set(r),e.uniformMatrix2fv(this.addr,!1,ig),sg(n,r)}}function mg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(og(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sg(n,t)}else{if(og(n,r))return;rg.set(r),e.uniformMatrix3fv(this.addr,!1,rg),sg(n,r)}}function hg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(og(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sg(n,t)}else{if(og(n,r))return;ng.set(r),e.uniformMatrix4fv(this.addr,!1,ng),sg(n,r)}}function gg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _g(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(og(n,t))return;e.uniform2iv(this.addr,t),sg(n,t)}}function vg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(og(n,t))return;e.uniform3iv(this.addr,t),sg(n,t)}}function yg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(og(n,t))return;e.uniform4iv(this.addr,t),sg(n,t)}}function bg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(og(n,t))return;e.uniform2uiv(this.addr,t),sg(n,t)}}function Sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(og(n,t))return;e.uniform3uiv(this.addr,t),sg(n,t)}}function Cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(og(n,t))return;e.uniform4uiv(this.addr,t),sg(n,t)}}function wg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Tg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?wg(Sh):xh,n.setTexture2D(t||a,i)}function Eg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Th,i)}function e_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?wg(Ch):Eh,n.setTextureCube(t||a,i)}function t_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||wh,i)}function n_(e,t){e.uniform1fv(this.addr,t)}function r_(e,t){let n=ag(t,this.size,2);e.uniform2fv(this.addr,n)}function i_(e,t){let n=ag(t,this.size,3);e.uniform3fv(this.addr,n)}function a_(e,t){let n=ag(t,this.size,4);e.uniform4fv(this.addr,n)}function o_(e,t){let n=ag(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function s_(e,t){let n=ag(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function c_(e,t){let n=ag(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function l_(e,t){e.uniform1iv(this.addr,t)}function u_(e,t){e.uniform2iv(this.addr,t)}function d_(e,t){e.uniform3iv(this.addr,t)}function f_(e,t){e.uniform4iv(this.addr,t)}function p_(e,t){e.uniform1uiv(this.addr,t)}function m_(e,t){e.uniform2uiv(this.addr,t)}function h_(e,t){e.uniform3uiv(this.addr,t)}function g_(e,t){e.uniform4uiv(this.addr,t)}function __(e,t,n){let r=this.cache,i=t.length,a=cg(n,i),o;og(r,a)||(e.uniform1iv(this.addr,a),sg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?wg(Sh):xh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function v_(e,t,n){let r=this.cache,i=t.length,a=cg(n,i);og(r,a)||(e.uniform1iv(this.addr,a),sg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Th,a[e])}function y_(e,t,n){let r=this.cache,i=t.length,a=cg(n,i),o;og(r,a)||(e.uniform1iv(this.addr,a),sg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?wg(Ch):Eh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function b_(e,t,n){let r=this.cache,i=t.length,a=cg(n,i);og(r,a)||(e.uniform1iv(this.addr,a),sg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||wh,a[e])}var x_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return lg;case 35664:return ug;case 35665:return dg;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return hg;case 5124:case 35670:return gg;case 35667:case 35671:return _g;case 35668:case 35672:return vg;case 35669:case 35673:return yg;case 5125:return bg;case 36294:return xg;case 36295:return Sg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}(t.type)}},S_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return n_;case 35664:return r_;case 35665:return i_;case 35666:return a_;case 35674:return o_;case 35675:return s_;case 35676:return c_;case 5124:case 35670:return l_;case 35667:case 35671:return u_;case 35668:case 35672:return d_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return h_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return b_}}(t.type)}},C_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},w_=/(\w+)(\])?(\[|\.)?/g;function T_(e,t){e.seq.push(t),e.map[t.id]=t}function E_(e,t,n){let r=e.name,i=r.length;for(w_.lastIndex=0;;){let a=w_.exec(r),o=w_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){T_(n,l===void 0?new x_(s,e,t):new S_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new C_(s),T_(n,e)),n=e}}}var e1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);E_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function t1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var n1=37297,r1=0,i1=new H;function a1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var o1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},s1=new V;function c1(e){return e!==``}function l1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function u1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d1=/^[ \t]*#include +<([\w\d./]+)>/gm;function f1(e){return e.replace(d1,p1)}function p1(e,t){let n=G[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return f1(n)}var m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function h1(e){return e.replace(m1,g1)}function g1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var v1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},y1={302:`ENVMAP_MODE_REFRACTION`},b1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function x1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return v1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:y1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:b1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(c1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(c1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(c1).join(`
`)).length>0&&(g+=`
`)):(h=[_1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(c1).join(`
`),g=[_1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=o1[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,function(e,t){let n=function(e){bn._getMatrix(i1,bn.workingColorSpace,e);let t=`mat3( ${i1.elements.map(e=>e.toFixed(4))} )`;switch(bn.getTransfer(e)){case I:return[t,`LinearTransferOETF`];case gt:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(bn.getLuminanceCoefficients(s1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${s1.x.toFixed(4)}, ${s1.y.toFixed(4)}, ${s1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(c1).join(`
`)),o=f1(o),o=l1(o,n),o=u1(o,n),s=f1(s),s=l1(s,n),s=u1(s,n),o=h1(o),s=h1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=t1(i,i.VERTEX_SHADER,v),x=t1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=a1(i,b,`vertex`),n=a1(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new e1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,n1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=r1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var S1=0,C1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new w1(e),t.set(e,n)),n}},w1=class{constructor(e){this.id=S1++,this.code=e,this.usedTimes=0}};function T1(e,t,n,r,i,a){let o=new br,s=new C1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=xm[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,P=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,F={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:bn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?pt.length-1:null,envMapSize:N?pt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:P,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&bn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&bn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=xm[t];n=yd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new x1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function E1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function e0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||e0),r.length>1&&r.sort(t||t0),i.length>1&&i.sort(t||t0)}}}function r0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new n0,e.set(t,[i])):n>=r.length?(i=new n0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function i0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var a0=0;function o0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function s0(e){let t=new i0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new lr,o=new lr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(o0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=a0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function c0(e){let t=new s0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function l0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new c0(e),t.set(n,[a])):r>=i.length?(a=new c0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var u0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,f0=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],p0=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],m0=new lr,h0=new V,g0=new V;function _0(e,t,n){let r=new Cc,a=new B,o=new B,c=new ir,l=new Td,u=new Ed,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Sd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:u0,fragmentShader:d0}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new vo;y.setAttribute(`position`,new to(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new xs(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new or(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new el(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new dm(a.x),p.map.depthTexture=new tl(a.x,h)):(p.map=new or(a.x,a.y),p.map.depthTexture=new el(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),h0.setFromMatrixPosition(d.matrixWorld),e.position.copy(h0),g0.copy(e.position),g0.add(f0[t]),e.up.copy(p0[t]),e.lookAt(g0),e.updateMatrixWorld(),n.makeTranslation(-h0.x,-h0.y,-h0.z),m0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(m0,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new or(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function v0(e,t){let n=new function(){let t=!1,n=new ir,r=null,i=new ir(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new ir().fromArray(ne),N=new ir().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+O-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function y0(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new B,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):xt(`canvas`)}function w(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?I:bn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function M(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,M),j(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function ie(t){t.removeEventListener(`dispose`,ne),j(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ae=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=bn.getPrimaries(bn.workingColorSpace),r=i.colorSpace===``?null:bn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Se(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(de(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[cr]:e.REPEAT,[ns]:e.CLAMP_TO_EDGE,[ll]:e.MIRRORED_REPEAT},le={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&Tt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=bn.getPrimaries(bn.workingColorSpace),r=i.colorSpace===``?null:bn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=Se(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=cm(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=cm(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=Ce(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,be(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(u.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ae;return e>=u.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ne),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&xe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}b.clear(),_.clear()}}function b0(e,t){return{convert:function(n,r=``){let i,a=bn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var x0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,C0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Sd({vertexShader:x0,fragmentShader:S0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xs(new dd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},w0=class extends en{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new C0,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new B,O=null,k=null,A=new mp;A.viewport=new ir;let te=new mp;te.viewport=new ir;let j=[A,te],M=new wp,ne=null,re=null;function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new or(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new el(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new or(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=an*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new lm;ce.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new mp,o.layers.enable(n),o.viewport=new ir,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new nl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},T0=new lr,E0=new H;E0.set(-1,0,0,0,1,0,0,0,1);function ev(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(T0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(E0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,vd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function tv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rv=null,iv=class{constructor(e={}){let{canvas:t=function(){let e=xt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=mt;let ue=0,de=0,fe=null,pe=-1,me=null,he=new ir,ge=new ir,_e=null,ve=new U(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new ir(0,0,be,xe),Ee=new ir(0,0,be,xe),et=!1,tt=new Cc,nt=new Tc,rt=!1,it=!1,at=new lr,ot=new V,st=new ir,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let P=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,F,ht,I,gt,_t,vt,yt,St,wt,Tt,Et,en,tn,nn,rn,an,on,z,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,B,!1),P===null){let t=`webgl2`;if((P=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,B,!1),R(`WebGLRenderer: `+e.message),e}function un(){ft=new ph(P),ft.init(),sn=new b0(P,ft),pt=new th(P,ft,e,sn),F=new v0(P,ft),pt.reversedDepthBuffer&&g&&F.buffers.depth.setReversed(!0),se=P.createFramebuffer(),ce=P.createFramebuffer(),le=P.createFramebuffer(),ht=new gh(P),I=new E1,gt=new y0(P,ft,F,I,pt,sn,ht),_t=new fh(N),vt=new um(P),cn=new Em(P,vt),yt=new mh(P,vt,ht,cn),St=new vh(P,yt,vt,cn,ht),an=new _h(P,pt,gt),tn=new nh(I),wt=new T1(N,_t,ft,pt,cn,tn),Tt=new ev(N,I),Et=new r0,en=new l0(ft),rn=new Tm(N,_t,F,St,S,c),nn=new _0(N,St,pt),ln=new tv(P,ht,pt,F),on=new eh(P,ft,ht),z=new hh(P,ft,ht),ht.programs=wt.programs,N.capabilities=pt,N.extensions=ft,N.properties=I,N.renderLists=Et,N.shadowMap=nn,N.state=F,N.info=ht}C!==1009&&(ie=new bh(C,t.width,t.height,o,r,i));let dn=new w0(N,P);function fn(e){e.preventDefault(),Ct(`WebGLRenderer: Context Lost.`),ae=!0}function pn(){Ct(`WebGLRenderer: Context Restored.`),ae=!1;let e=ht.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;un(),ht.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function B(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){wt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&wt.releaseShaderCache(e)})(e),I.remove(e)}(t)}function hn(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),rt===!0&&tn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.xr=dn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){dn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),F.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),F.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){F.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=w.has(t)}if(e){let e=fe.texture.type,t=T.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,B,!1),ie!==null&&ie.dispose(),rn.dispose(),Et.dispose(),en.dispose(),gt.dispose(),I.dispose(),_t.dispose(),St.dispose(),yt.dispose(),cn.dispose(),ln.dispose(),wt.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,H),dn.removeEventListener(`sessionend`,_n),vn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),gt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:bn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=_t.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(g=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=I.get(r),x=M.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;tn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==tn.numPlanes||b.numIntersection!==tn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===Tn(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):En(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(F.useProgram(w.program)&&(D=E=T=!0),r.id!==pe&&(pe=r.id,E=!0),T||me!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,x.state.sunShadowMap,gt),x.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,gt),x.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,x.state.spotShadowMap,gt),x.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,x.state.pointShadowMap,gt)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,gt),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,gt),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,gt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&an.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(rv===null&&(rv=new sc(nv,16,16,k,_),rv.name=`DFG_LUT`,rv.minFilter=s,rv.magFilter=s,rv.wrapS=ns,rv.wrapT=ns,rv.generateMipmaps=!1,rv.needsUpdate=!0),rv)),E){if(O.setValue(P,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&Tt.refreshFogUniforms(A,a),Tt.refreshMaterialUniforms(A,r,Se,xe,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}e1.upload(P,er(b),A,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(e1.upload(P,er(b),A,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,w),ln.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=yt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;cn.setup(i,r,c,n,l);let g,v=on;if(l!==null&&(g=vt.get(l),(v=z).setIndex(g)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ut()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?vt.get(l).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),M=en.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),oe!==null&&oe.updateLights(M.state.lightsArray),it=this.localClippingEnabled,(rt=tn.init(this.clippingPlanes,it))===!0&&tn.setGlobalState(this.clippingPlanes,t),oe!==null&&nn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),M=re.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gn=null;function H(){vn.stop()}function _n(){vn.start()}let vn=new lm;function yn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=St.update(e),a=e.material;a.visible&&j.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,st.z,s,t)}}else a.visible&&j.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),rt===!0&&tn.setGlobalState(N.clippingPlanes,n),r&&F.viewport(he.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new or(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ve),(ye=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),lt&&rn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),rt===!0&&tn.setGlobalState(N.clippingPlanes,r),Cn(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=ct);let r=I.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=wt.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=wt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=wt.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,N),d=wt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tn.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=e1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}vn.setAnimationLoop(function(e){gn&&gn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){gn=e,dn.setAnimationLoop(e),e===null?vn.stop():vn.start()},dn.addEventListener(`sessionstart`,H),dn.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=ie!==null&&(fe===null||n)&&ie.begin(N,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,fe),M=en.get(e,re.length),M.init(t),M.state.textureUnits=gt.getTextureUnits(),re.push(M),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,bt,t.reversedDepth),it=this.localClippingEnabled,rt=tn.init(this.clippingPlanes,it),j=Et.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&yn(e,t,-1/0,N.sortObjects)}yn(e,t,0,N.sortObjects),j.finish(),oe!==null&&oe.updateLights(M.state.lightsArray),N.sortObjects===!0&&j.sort(Ce,we),(lt=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&rn.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&tn.beginShadows();let i=M.state.shadowsArray;if(nn.render(i,e,t),rt===!0&&tn.endShadows(),(r&&ie.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);lt&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(j,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),lt&&rn.render(e),xn(j,e,t)}fe!==null&&de===0&&(gt.updateMultisampleRenderTarget(fe),gt.updateRenderTargetMipmap(fe)),r&&ie.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),cn.resetDefaultState(),pe=-1,me=null,re.pop(),re.length>0?(M=re[re.length-1],gt.setTextureUnits(M.state.textureUnits),rt===!0&&tn.setGlobalState(N.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,oe!==null&&oe.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,F.viewport(he),F.scissor(ge),F.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=se),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(he),F.scissor(ge),F.setScissorTest(_e),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=nr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ce),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,F.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bn._getDrawingBufferColorSpace(e),t.unpackColorSpace=bn._getUnpackColorSpace()}},q={run:7,accel:78,stop:70,airAccel:58,jumpH:3.2,jumpT:.36,fallMul:1.18,cutMul:2.6,maxFall:21,coyote:.09,buffer:.12,w:.7,h:1.3,duckH:.75,corner:.3,stepUp:.32,tier:2.8,bumpR:1.3,bootsR:2.9,popPest:9,popRival:13,kick:15,kickT:1.5,barrel:12,inv:1.6,hurtX:6,hurtY:9,bounce:11,bounceHold:16.5,power:14,lever:3,tell:.45,buttonsPerHeart:100,respawn:.55},av={easy:{name:`Easy`,hearts:5,speed:.82,flip:8,tell:1.35,extra:0,surge:.88},normal:{name:`Normal`,hearts:3,speed:1,flip:6,tell:1,extra:0,surge:1},hard:{name:`Hard`,hearts:2,speed:1.18,flip:4.6,tell:.85,extra:1,surge:1.06},brutal:{name:`Brutal`,hearts:2,speed:1.18,flip:4,tell:.8,extra:1,surge:1.08,smart:1}},ov={P:{n:`Pinch`,w:1,h:.75,v:2.1,up:1},H:{n:`Hoppet`,w:.8,h:.85,v:2.2,up:1,hop:1},E:{n:`Slick`,w:1.5,h:.55,v:4.3,up:1,drop:1},S:{n:`Bucket`,w:1.05,h:1,v:1.8,up:2},Z:{n:`Fizz`,w:1.5,h:.6,v:2.6,up:1,zap:1},F:{n:`Bloat`,w:.95,h:.9,v:1.7,up:1,fly:1},T:{n:`Spitlip`,w:1.1,h:.8,v:0,up:1,throw:1},I:{n:`Rime`,w:1.1,h:.85,v:1.9,up:1,ice:1},R:{n:`Cooper`,w:1.1,h:1,v:1.6,up:1,roll:1},U:{n:`Prickle`,w:.95,h:.9,v:3.1,up:1,spike:1},L:{n:`Lure`,w:1.1,h:.9,v:2,up:1,fly:1,lamp:1},N:{n:`Nabber`,w:1,h:.8,v:3.4,up:1,thief:1}},sv=38,cv=e=>e<0?-1:1,lv=(e,t,n)=>e<t?Math.min(t,e+n):Math.max(t,e-n),uv=(e,t,n)=>e<t?t:e>n?n:e,dv={clamp:{n:`Old Clamp`,w:3.2,h:2,hp:3,v:2.2,vuln:[`bump`],pats:[`stomp`,`spit`,`summon`],mob:`P`},knot:{n:`The Knot`,w:2.2,h:1.1,hp:3,vuln:[`bump`],pats:[`sweep`],mob:`E`},frost:{n:`Madam Frost`,w:3,h:2.3,hp:3,v:2.4,vuln:[`ice`],pats:[`slide`,`spit`,`stomp`],mob:`I`},volt:{n:`Twin Volts`,w:2.6,h:1,hp:2,v:3.4,vuln:[`bump`],pats:[`dash`,`field`,`spit`],mob:`Z`,twin:1},bung:{n:`Baron Bung`,w:3.4,h:2.4,hp:6,v:2.6,vuln:[`bump`,`bump`,`barrel`,`barrel`,`lever`,`lever`],pats:[`stomp`,`spit`,`dash`,`rain`,`summon`],mob:`S`}};function fv(e,t){let n=[];for(let e of t.boss.split(`+`)){let[r,i,a]=e.split(`:`),o=dv[r];for(let e=0;e<(o.twin?2:1);e++){let s=o.twin&&e?t.x1-+a:t.x0+ +a;n.push({k:r,c:o,n:o.n,x:s,y:t.y+ +i*q.tier+.05,w:o.w,h:o.h,vx:0,vy:0,dir:e?1:-1,on:null,st:`intro`,t:1.6+e*.8,hp:o.hp,max:o.hp,phase:0,n0:0,pi:0,room:t,vuln:o.vuln[0],inv:0,i:e,hx:0,lv:0,side:1,queue:t.boss.includes(`+`)?n.length:0});let c=n.at(-1);t.keep&&!o.twin&&!t.boss.includes(`+`)&&(c.hp=t.keep,c.phase=o.hp-t.keep,c.vuln=o.vuln[Math.min(o.vuln.length-1,c.phase)])}}if(t.boss.includes(`+`))for(let e of n)e.queue&&(e.st=`wait`);return n}var pv=(e,t)=>{let n=null,r=1e9;for(let i of e.all())if(!(i.dead>0)&&!(i.away>0)){let e=Math.abs(i.x-t.x)+Math.abs(i.y-t.y)*.4;e<r&&(r=e,n=i)}return n||e.players[0]};function mv(e,t,n){return t.st===`flip`||t.st===`hurt`||t.st===`dead`||t.st===`wait`||t.st===`intro`?!1:(t.st=`flip`,t.t=4.6*(e.d.flip/6)+.6,t.vy=11,t.vx=0,t.on=null,n.score+=200,e.freeze=.1,e.e(`bossflip`,{b:t,x:t.x,y:t.y+1}),!0)}function hv(e,t,n,r){if(t.hp--,t.phase++,t.st=`hurt`,t.t=1.3,t.vx=r*11,t.vy=8,t.on=null,n.score+=1e3,n.flush++,e.freeze=.1,e.shots=[],t.room.lever=q.lever,t.vuln=t.c.vuln[Math.min(t.c.vuln.length-1,t.c.hp-t.hp)]||`bump`,t.hp>0&&(!e.d.extra||t.k===`bung`&&t.hp%2==0)&&(t.room.keep=t.hp),e.e(`bosshit`,{b:t,x:t.x,y:t.y+1,hp:t.hp}),t.hp<=0){t.st=`dead`,t.dt=0,e.freeze=.2,e.pests.forEach(n=>{n.room===t.room&&(n.by=null,n.st=`gone`,e.e(`flush`,{x:n.x,y:n.y,k:n.k,n:0}))}),e.e(`bossdead`,{b:t,x:t.x,y:t.y+1,last:e.bosses.every(e=>e.st===`dead`)});let n=e.bosses.find(e=>e.st===`wait`);n&&e.bosses.every(e=>e.st===`dead`||e.st===`wait`)&&(n.st=`intro`,n.t=1.8,e.boss=n)}}function gv(e,t,n,r,i,a){if(t.st!==`dead`&&t.st!==`wait`){if(t.k===`knot`){if(t.st===`rest`&&t.on===n){let n=Math.min(t.bx,t.x),o=Math.max(t.bx,t.x);r>n-a&&r<o+a+.6&&hv(e,t,i,0)}}else t.on!==n||Math.abs(t.x-r)>a+t.w/2||(t.vuln===`bump`&&t.st===`open`?mv(e,t,i):(t.sq=.3,e.e(`clank`,{x:t.x,y:t.y+.4})))}}function _v(e,t,n,r){t.vuln===`ice`&&t.st!==`dead`&&Math.abs(t.x-n.x)<t.w/2+.3&&r<t.y+t.h&&r>t.y&&mv(e,t,n.by||e.players[0])&&(n.st=3,n.t=5,e.e(`shatter`,{x:n.x,y:r}))}function vv(e,t,n){t.st===`dead`||t.st===`wait`||Math.abs(t.x-n.x)>t.w/2+.5||Math.abs(t.y-n.y)>1.6||(t.vuln===`barrel`&&t.st!==`flip`&&t.st!==`hurt`&&t.st!==`intro`?(mv(e,t,n.by||e.players[0]),n.r&&e.breakBarrel(n)):n.r&&t.st!==`flip`&&t.st!==`hurt`&&(n.vx*=-.8,n.x+=cv(n.x-t.x)*.2))}function yv(e,t,n){t.vuln===`lever`&&t.st!==`dead`&&mv(e,t,n)}function bv(e,t,n,r,i){e.shots.push({k:`shock`,x:t,y:n+.02,vx:i*r,vy:0,r:.35,t:3})}function xv(e,t,n){let r=t.room,i=e.d,a=i.tell;if(t.t-=n,t.sq=(t.sq||0)*(1-n*8),t.st===`wait`)return;if(t.st===`dead`){t.dt+=n,t.vy-=sv*n,t.y+=t.vy*n,t.x+=t.vx*n*.5;return}if(r.lever<=0&&t.vuln===`lever`&&(t.lr=(t.lr||0)+n,t.lr>6&&(t.lr=0,r.lever=2,e.e(`recharge`,{}))),t.k===`knot`)return function(e,t,n){let r=t.room,i=e.d,a=r.x1-r.x0,o=pv(e,t),s=e=>r.y+e*q.tier,c=()=>{t.lv=uv(Math.round((o.y-r.y)/q.tier),0,2),t.n0>0&&(t.lv=(t.lv+1)%3),t.side=e.rnd()<.5?1:-1,t.bx=t.side>0?r.x0:r.x1,t.x=t.bx,t.y=s(t.lv),t.st=`tell`,t.t=1.15*i.tell,t.dir=t.side,e.e(`btell`,{b:t,pat:`sweep`,x:t.bx,y:t.y+.5})};switch(t.st){case`intro`:t.y=s(1),t.bx=t.x=r.x1,t.t<=0&&c();break;case`tell`:t.x=t.bx+t.side*.8*(1-t.t),t.t<=0&&(t.st=`do`,t.go=0,e.e(`bdo`,{b:t,pat:`sweep`,x:t.bx,y:t.y}));break;case`do`:t.x+=t.side*17*i.speed*n,Math.abs(t.x-t.bx)>a+1&&(t.st=`exit`);break;case`exit`:t.bx+=t.side*22*i.speed*n,Math.abs(t.bx-(t.side>0?r.x0:r.x1))>a&&(t.n0++,t.n0>1+t.phase?(t.n0=0,t.side=o.x<(r.x0+r.x1)/2?1:-1,t.lv=1+(t.phase+t.pi++)%2,t.bx=t.x=t.side>0?r.x0:r.x1,t.y=s(t.lv),t.st=`yawn`,t.t=1,e.e(`btell`,{b:t,pat:`rest`,x:t.bx,y:t.y+.5})):(t.st=`gap`,t.t=.35));break;case`gap`:if(t.phase>0&&!t.sp){t.sp=1;let n=uv(o.x,r.x0+2,r.x1-2);for(let t=-1;t<2;t++)e.shots.push({k:`drip`,x:n+t*3,y:r.y+r.top-.6,vx:0,vy:0,g:24,r:.35,t:4,wait:.5+(t+1)*.15,mark:1})}t.t<=0&&(t.sp=0,c());break;case`yawn`:t.x=t.bx+t.side*5.5*(1-Math.max(0,t.t)),t.t<=0&&(t.st=`rest`,t.t=4,t.on=e.floorAt(t.x,t.y)||null,e.e(`bopen`,{b:t,x:t.x,y:t.y+1}));break;case`rest`:t.on||=e.floorAt(t.x-t.side,t.y),t.t<=0&&(t.st=`back`,t.t=.4);break;case`hurt`:t.vx=0,t.x+=(t.bx-t.x)*Math.min(1,n*7),t.t<=0&&c();break;case`back`:t.x+=(t.bx-t.x)*Math.min(1,n*9),t.t<=0&&(t.st=`gap`,t.t=.5)}if(t.st===`do`||t.st===`exit`)for(let n of e.all()){if(n.dead>0||n.away>0)continue;let r=Math.min(t.x,t.bx),i=Math.max(t.x,t.bx);n.x>r-.3&&n.x<i+.3&&n.y<t.y+1&&n.y+q.h>t.y+.1&&e.hurt(n,t.side,`knot`)}}(e,t,n);let o=pv(e,t),s=i.speed*(1+.12*Math.min(3,t.phase))*(t.alone?1.25:1);t.c.twin&&!t.alone&&e.bosses.some(e=>e!==t&&e.st===`dead`)&&(t.alone=1);let c=()=>{let n=t.c.pats.slice(0,Math.min(t.c.pats.length,t.phase+1+(t.c.twin?t.i:0)));t.pat=n[t.pi++%n.length],t.st=`tell`,t.t=.65*a,t.dir=cv(o.x-t.x),e.e(`btell`,{b:t,pat:t.pat,x:t.x,y:t.y+1})},l=()=>{t.n0++,t.n0>=1+Math.min(2,t.phase)?(t.n0=0,t.st=`open`,t.t=3.1-(i.extra?.5:0),e.e(`bopen`,{b:t,x:t.x,y:t.y+t.h})):(t.st=`idle`,t.t=.35)};switch(t.st){case`intro`:t.t<=0&&(t.st=`idle`,t.t=.6);break;case`idle`:t.vx=lv(t.vx,cv(o.x-t.x)*t.c.v*s*+(t.vuln===`ice`||Math.abs(o.x-t.x)>1.5),20*n),Math.abs(o.x-t.x)>.5&&(t.dir=cv(o.x-t.x)),t.t<=0&&c();break;case`tell`:if(t.vx=0,t.t<=0){switch(t.st=`do`,t.t=9,t.k0=0,t.pat){case`stomp`:t.vy=15,t.vx=uv((o.x-t.x)/.8,-6,6),t.on=null;break;case`dash`:case`slide`:t.vx=t.dir*(t.pat===`slide`?9.6:11.5)*s,t.t=1.5;break;case`spit`:t.t=.9,t.k0=0;break;case`summon`:r.hatches;for(let n=0;n<1+ +(t.phase>1);n++)e.pests.filter(e=>e.st!==`gone`).length<4&&r.q.push([t.c.mob,n+t.pi]);t.t=.6;break;case`field`:t.t=1.5,e.e(`field`,{b:t,on:1,x:t.x,y:t.y});break;case`rain`:t.t=1.4;for(let t=0;t<5;t++){let n=uv(o.x+(t-2)*3.1,r.x0+1,r.x1-1);e.shots.push({k:`drip`,x:n,y:r.y+r.top-.6,vx:0,vy:-1,g:26,r:.4,t:4,wait:.5+Math.abs(t-2)*.22,mark:1})}}e.e(`bdo`,{b:t,pat:t.pat,x:t.x,y:t.y})}break;case`do`:switch(t.pat){case`stomp`:if(t.on&&t.t<8.7){if(t.vx=0,e.e(`slam`,{x:t.x,y:t.y,b:t}),bv(e,t.x+1.6,t.y,8.5*s,1),bv(e,t.x-1.6,t.y,8.5*s,-1),r.drips!==0&&t.y>r.y+1)for(let n of[-3.5,3.5])e.shots.push({k:`drip`,x:uv(t.x+n,r.x0+1,r.x1-1),y:t.y-.7,vx:0,vy:0,g:22,r:.3,t:3,wait:.35});for(let n of e.ice)!n.st&&n.x>r.x0&&n.x<r.x1&&Math.abs(n.x-t.x)>2&&e.rnd()<.25&&(n.st=1,n.t=.3,n.by=null);l()}break;case`dash`:case`slide`:(t.wall||t.t<=0||t.on&&(t.x+t.dir*(t.w/2+.3)<t.on.x0||t.x+t.dir*(t.w/2+.3)>t.on.x1))&&(t.vx=0,e.e(`bonk`,{x:t.x+t.dir*t.w/2,y:t.y+.8,big:1}),l());break;case`spit`:{let n=2+Math.min(3,t.phase);if(t.t<.9-.7*(t.k0+1)/n){t.k0++;let r=o.x-t.x+(t.k0-(n+1)/2)*1.9;e.shots.push({k:`pearl`,x:t.x+t.dir*.8,y:t.y+t.h*.7,vx:uv(r/.95,-13,13),vy:uv((o.y-t.y-t.h*.5)/.95+10.45,4,16),g:22,r:.28,t:4}),e.e(`spit`,{x:t.x,y:t.y+t.h*.7})}t.t<=0&&l();break}case`field`:for(let n of e.all())n.on===t.on&&t.on&&!n.dead&&t.t<1.15&&e.hurt(n,cv(n.x-t.x),`zap`);t.t<=0&&(e.e(`field`,{b:t,on:0}),l());break;default:t.t<=0&&l()}break;case`open`:t.vx=lv(t.vx,0,40*n),t.t<=0&&(t.st=`idle`,t.t=.5);break;case`flip`:t.vx=0,t.t<=0&&(t.st=`idle`,t.t=.3,e.e(`angry`,{x:t.x,y:t.y+1,big:1}));break;case`hurt`:t.on&&(t.vx=lv(t.vx,0,30*n)),t.t<=0&&(t.st=`idle`,t.t=.8,t.n0=0,t.pi=Math.max(0,t.c.pats.length>t.phase?t.phase:t.pi))}t.vy-=sv*n,t.st!==`do`||t.pat;let u=e.move(t,t.w/2,t.h,n,{noStep:1});t.on=u.land,t.wall=u.wall,t.on&&t.on.h<3&&(t.x=uv(t.x,t.on.x0+t.w*.3,t.on.x1-t.w*.3),t.home=t.home||t.on),t.y<r.y-1&&(t.y=r.y+3,t.vy=0),t.x=uv(t.x,r.x0+t.w/2,r.x1-t.w/2),t.home&&t.k!==`frost`&&(t.x=uv(t.x,t.home.x0+t.w*.3,t.home.x1-t.w*.3),t.y<t.home.y-.4&&(t.y=t.home.y+.05,t.vy=0)),function(e,t){if(t.st!==`hurt`&&t.st!==`dead`&&t.st!==`intro`)for(let n of e.all()){if(n.dead>0||n.away>0)continue;let r=n.duck?q.duckH:q.h;if(!(Math.abs(n.x-t.x)>t.w/2+.2||n.y>t.y+t.h||n.y+r<t.y)){if(t.st===`flip`){if(t.t<4.3*(e.d.flip/6)){hv(e,t,n,Math.abs(n.vx)>.5?cv(n.vx):cv(t.x-n.x));return}}else n.vy<-.5&&n.y>t.y+t.h*.5&&t.k!==`volt`?(n.vy=n.pj?16:12,n.vx=cv(n.x-t.x||1)*6,n.on=null,n.jumping=1,t.sq=.25,e.e(`stomp`,{p:n,q:t,x:t.x,y:t.y+t.h,n:1})):(t.st!==`open`||t.k===`volt`)&&e.hurt(n,cv(n.x-t.x),t.k)}}}(e,t)}var Sv=e=>e<0?-1:1,Cv=(e,t,n)=>e<t?t:e>n?n:e;function wv(e,t){if(t.nav)return t.nav;let n=e.solids.filter(e=>`fgbck`.includes(e.k)&&e.x1>t.x0&&e.x0<t.x1&&e.y>=t.y-.1&&e.y<t.y+t.top&&!e.gate),r=new Map,i=e=>Math.max(e.x0,t.x0),a=e=>Math.min(e.x1,t.x1);for(let e of n){let o=[];for(let r of n){if(e===r)continue;let s=r.y-e.y;if(s>.9&&s<=3.05){for(let s of[1,-1]){let c=s>0?i(r):a(r),l=c-s*.5;c<=t.x0+.3||c>=t.x1-.3||l<i(e)+.15||l>a(e)-.15||n.some(t=>t!==e&&t!==r&&t.k!==`g`&&t.y-t.h<r.y+1.6&&t.y>e.y+.1&&l+.36>t.x0&&l-.36<t.x1)||o.push({to:r,k:`up`,x:l,dir:s,c:2})}if(r.k===`g`){let t=Math.max(i(e),i(r))+.5,n=Math.min(a(e),a(r))-.5;n>t&&o.push({to:r,k:`thru`,lo:t,hi:n,c:1.5})}}if(Math.abs(s)<2.2)for(let t of[1,-1]){let n=t>0?i(r)-a(e):i(e)-a(r);n>.05&&n<4.3-Math.max(0,s)*.7&&o.push({to:r,k:`gap`,x:t>0?a(e)-.15:i(e)+.15,dir:t,c:1.5})}}for(let r of[1,-1]){let s=(r>0?a(e):i(e))+r*.5;if(s<t.x0+.3||s>t.x1-.3)continue;let c=null;for(let t of n)t!==e&&t.y<e.y-.2&&s>t.x0&&s<t.x1&&(!c||t.y>c.y)&&(c=t);c&&o.push({to:c,k:`drop`,x:s,dir:r,c:1})}if(e.k===`g`){let t=null;for(let r of n)r.y<e.y-.2&&r.x0<e.x1&&r.x1>e.x0&&(!t||r.y>t.y)&&(t=r);t&&o.push({to:t,k:`fall`,c:1})}r.set(e,o)}return t.nav={N:n,L:r}}function Tv(e,t,n,r,i){let{L:a}=wv(e,t);if(n===r)return null;let o=new Map([[n,[0,null,i]]]),s=[n];for(;s.length;){s.sort((e,t)=>o.get(e)[0]-o.get(t)[0]);let e=s.shift();if(e===r)break;let[t,,n]=o.get(e);for(let r of a.get(e)||[]){if(r.to.gone)continue;let i=r.x??n,a=t+r.c+Math.abs(i-n)*.16;(!o.has(r.to)||o.get(r.to)[0]>a)&&(o.set(r.to,[a,o.get(e)[1]||r,i]),s.includes(r.to)||s.push(r.to))}}let c=o.get(r);return c&&c[1]?{link:c[1],cost:c[0]}:null}var Ev=(e,t,n=.12)=>Math.abs(t-e.x)<n?0:Cv((t-e.x)*3.2,-1,1);function ey(e,t,n,r){let i={x:0,jump:0,down:0};return t.on&&(r.k===`up`?(i.x=Ev(t,r.x,.1),Math.abs(t.x-r.x)<.14&&Math.abs(t.vx)<1.2&&(i.jump=!t.pj,n.fly=r)):r.k===`thru`?(i.x=Ev(t,Cv(t.x,r.lo,r.hi)),i.x||(i.jump=!t.pj,n.fly=r)):r.k===`gap`?(i.x=r.dir,Math.abs(t.x-r.x)<.35&&(i.jump=!t.pj,n.fly=r)):r.k===`fall`?i.down=1:(i.x=r.dir,n.fly=r)),i}function ty(e,t,n,r={}){let i=ny(e,t,n,r);if(!e.room||!t.on||t.inv>.5||!e.hz.length)return i;let a=n=>{for(let r=.08;r<.5;r+=.08){let i=t.x+(n.x||0)*7*r,a=t.y+(n.jump?Math.max(0,17.8*r-24.7*r*r):0);if(e.hzHit(i-.4,i+.4,a+.05,a+1.25,e.t+r))return 1}return 0};if(!a(i))return i;for(let e of[0,-(i.x||1),i.x||1])if(!a({x:e,jump:0}))return{x:e,jump:0};return{x:i.x||1,jump:!t.pj}}function ny(e,t,n,r={}){let i=e.room;if(!i)return{x:0};let{N:a}=wv(e,i);if(n.t=(n.t||0)+1/120,!t.on&&t.combo>0)return{x:t.x<(i.x0+i.x1)/2?1:-1,jump:0};if(!t.on){let r=e.zoneAt(t.x,t.y+.6);if(r&&r.ay>60&&!(n.fly&&t.y>n.fly.to.y))return{x:t.x<(i.x0+i.x1)/2?1:-1,jump:0};let a=n.fly;return a?a.k===`up`?{jump:1,x:t.y>a.to.y-.25||t.vy<3?a.dir:0}:a.k===`thru`?{jump:1,x:0}:a.k===`gap`?{jump:1,x:a.dir}:{x:Math.abs(t.x-a.x)<.1?0:a.dir*+(Sv(a.x-t.x)===a.dir)}:{x:n.air||0,jump:t.vy>0&&n.hold?1:0}}n.fly=null,n.hold=0,n.air=0;let o=a.includes(t.on)?t.on:a.find(e=>t.x>e.x0-.4&&t.x<e.x1+.4&&Math.abs(e.y-t.y)<.5)||t.on;if(!a.includes(o)){let e=null,r=1e9;for(let n of a)if(Math.abs(n.y-t.y)<3){let i=(t.x<n.x0?n.x0-t.x:t.x>n.x1?t.x-n.x1:0)+Math.abs(n.y-t.y)*.3;i<r&&(r=i,e=n)}if(e){let r=Sv((e.x0+e.x1)/2-t.x),i=r>0?e.x0-t.x:t.x-e.x1,a=r>0?o.x1-t.x:t.x-o.x0;return n.hold=1,n.air=r,a<.5?i<3.6?{x:r,jump:!t.pj}:{x:0}:{x:r}}return{x:1}}if(!(t.inv>.3)&&!r.brave){for(let r of e.shots){if(r.wait>.4)continue;let e=t.x-r.x;if(r.k===`shock`){if(Math.abs(r.y-t.y)<.6&&Sv(r.vx)===Sv(e)&&Math.abs(e)<2.1)return n.hold=1,{x:0,jump:!t.pj}}else if(Math.abs(e-r.vx*.25)<.9&&r.y>t.y-.5&&r.y<t.y+6)return n.air=0,{x:e>=0?t.x>i.x1-1?-1:1:t.x<i.x0+1?1:-1,jump:0}}for(let r of e.pests){if(r.st!==`walk`&&!(r.st===`flip`&&r.c.zap&&e.crackle(r))||r.room&&r.room!==i)continue;let a=r.x-t.x;if(Math.abs(r.y-t.y)<1.1&&Math.abs(a)<1.5+r.w/2&&(Sv(r.vx||-a)===-Sv(a)||Math.abs(a)<1.1)){let o=e.solidAt(t.x-.4,t.x+.4,t.y+1.4,t.y+2.9);if(r.c.spike||r.c.zap||o&&r.h>.9){let e=-Sv(a),n=t.x+e*1.2;if(n>i.x0+.4&&n<i.x1-.4)return{x:e}}return n.hold=1,n.air=Sv(a),{x:Sv(a),jump:!t.pj}}}for(let r of e.bosses)if(r.k!==`knot`&&r.st!==`dead`&&r.st!==`wait`&&r.st!==`flip`&&r.st!==`hurt`&&r.st!==`open`&&Math.abs(r.y-t.y)<1.6){let e=r.x-t.x,a=r.w/2+1.2+(r.st===`tell`||r.st===`do`?3.2:0);if(Math.abs(e)<a){let a=-Sv(e);return t.x+a*2>i.x0&&t.x+a*2<i.x1&&!(r.st===`do`&&Math.abs(r.vx)>6)?{x:a}:(n.hold=1,n.air=Sv(e),{x:Sv(e),jump:!t.pj})}}}for(let r of e.bosses)if(r.k===`knot`&&(r.st===`tell`||r.st===`do`||r.st===`exit`)){let s=e=>e<r.y+1&&e+q.h>r.y;if(s(t.y)||n.flee===r.lv){n.flee=r.lv;let c=null,l=1e9;if(!s(t.y))return{x:0};for(let n of a){if(s(n.y))continue;let r=Tv(e,i,o,n,t.x);r&&r.cost<l&&!(s(r.link.to.y)&&r.link.to!==n)&&(l=r.cost,c=r.link)}if(c)return ey(e,t,n,c)}else return{x:0}}else r.k===`knot`&&(n.flee=null);let s=null,c=1e9,l=(e,t)=>{e<c&&(c=e,s=t)},u=(n,r)=>n===o?{c:Math.abs(r-t.x)*.16}:Tv(e,i,o,n,t.x),d=e=>a.find(t=>e.x>t.x0-.3&&e.x<t.x1+.3&&e.y>t.y-.3&&e.y<t.y+1.3),f=(e,t)=>{let n=null;for(let r of a)r!==e&&r.y<e.y-1.8&&r.y>e.y-3.1&&t>r.x0+.2&&t<r.x1-.2&&(!n||r.y>n.y)&&(n=r);return n},p=(e,t,n,r)=>{let a=Cv(t+n*.2,Math.max(e.x0,i.x0)+.45,Math.min(e.x1,i.x1)-.45);for(let n of[0,.9,-.9]){let i=a+n,o=f(e,i);if(!o)continue;let s=u(o,i);if(s){l((s.cost??s.c)+r+Math.abs(n)*.3,{k:`bump`,n:o,x:i,tx:t,q:e,link:s.link});return}}};for(let t of e.pests)if(t.room===i||t.x>i.x0&&t.x<i.x1){if(t.st===`flip`&&t.t>.5&&t.on){let n=d(t);if(n&&!(t.c.zap&&e.crackle(t)&&n===o)){let e=u(n,t.x);e&&l((e.cost??e.c)*.55,{k:`kick`,n,x:t.x,link:e.link,q:t})}}else if(t.st===`walk`&&t.on&&!t.c.fly&&t.y>i.y+1){let e=t.on;e.k!==`g`&&p(e,t.x,t.vx,1)}else if(t.st===`walk`&&t.c.fly){let e=null;for(let n of a)t.x>n.x0+.2&&t.x<n.x1-.2&&n.y<t.y-.4&&(!e||n.y>e.y)&&(e=n);if(e&&t.y-e.y<4.2){let n=u(e,t.x);n&&l((n.cost??n.c)+1.2,{k:`butt`,n:e,x:t.x,link:n.link,fq:t})}}}for(let n of e.bosses)if(n.st!==`dead`&&n.st!==`wait`){if(n.st===`flip`&&n.on){let e=d(n);if(e){let t=u(e,n.x);t&&l(-5,{k:`kick`,n:e,x:n.x,link:t.link})}}else if(n.vuln===`bump`&&(n.st===`open`||n.st===`rest`)&&n.on)c=1e8,p(n.on,n.k===`knot`?n.x-n.side*1.5:n.x,0,-20);else if(n.vuln===`ice`){for(let t of e.ice)if(!t.st&&Math.abs(t.x-n.x)<.9&&Math.abs(n.y-i.y)<.5){let r=e.solids[t.s];for(let e of[-1.6,1.6,-2.6,2.6]){let i=t.x+e;if(Math.abs(i-n.x)<n.w/2+.3&&e*e<4||i<r.x0+.4||i>r.x1-.4)continue;let a=f(r,i);if(a){let e=u(a,i);e&&l((e.cost??e.c)-6,{k:`bump`,n:a,x:i,tx:i,q:r,link:e.link})}}}if(!s){let t=e.ice.filter(e=>!e.st).sort((e,t)=>Math.abs(e.x-n.x)-Math.abs(t.x-n.x))[0];if(t){let r=e.solids[t.s],o=Cv(t.x+Sv(t.x-n.x)*2.4,i.x0+.8,i.x1-.8),s=f(r,o)||a[0],c=u(s,o);c&&l(20,{k:`stand`,n:s,x:o,link:c.link})}}}else if(n.vuln===`barrel`){let r=e.barrels.find(e=>e.st===`idle`&&e.on);if(r){let e=d(r);if(e&&Math.abs(e.y-n.y)<1){let a=-Sv(n.x-r.x),s=Cv(r.x+a*1.6,i.x0+.5,i.x1-.5),c=u(e,s);c&&l(-4,{k:Sv(t.x-r.x)===a&&o===e&&Math.abs(t.x-r.x)>.8?`kick`:`stand`,n:e,x:Sv(t.x-r.x)===a&&o===e&&Math.abs(t.x-r.x)>.8?r.x:s,link:c.link,hop:1})}}}else if(n.vuln===`lever`&&i.leverAt&&i.lever>0){let e=i.leverAt[0],t=null;for(let n of a)e>n.x0+.2&&e<n.x1-.2&&n.y<i.leverAt[1]-1.5&&(!t||n.y>t.y)&&(t=n);if(t){let n=u(t,e);n&&l(-4,{k:`pull`,n:t,x:e,link:n.link})}}}if(r.extra&&r.extra(l,u,p,d,o),!s&&o.y>i.y+3.4){let r=Tv(e,i,o,a.find(e=>e.rm)||a[0],t.x);if(r)return ey(e,t,n,r.link)}if(!s)return(n.idle===void 0||Math.abs(n.idle-t.x)<.3&&e.rnd()<.01)&&(n.idle=i.x0+3+e.rnd()*(i.x1-i.x0-6)),{x:o.y<i.y+.5&&!e.bosses.length?0:Ev(t,Cv(n.idle,o.x0+.6,o.x1-.6),.3)*.5};if(n.goal=s,s.link&&s.n!==o)return ey(e,t,n,s.link);if(s.k===`bump`){let e={x:Ev(t,s.x,.15)};return Math.abs(t.x-s.x)<.55&&Math.abs(s.tx-t.x)<1.25&&Math.abs(t.vx)<3&&(e.jump=!t.pj,n.hold=1),e}if(s.k===`pull`){let e={x:Ev(t,s.x,.2)};return e.x||(e.jump=!t.pj,n.hold=1),e}if(s.k===`butt`){let e={x:Ev(t,s.x,.2)},r=s.fq.y-t.y;return Math.abs(t.x-s.x)<.5&&r>1.2&&r<3.9&&(e.jump=!t.pj,n.hold=1),e}return s.k===`stand`?s.hop&&e.barrels.find(e=>e.st===`idle`&&Math.abs(e.x-t.x)<1.3&&Math.abs(e.y-t.y)<1&&Sv(s.x-t.x)===Sv(e.x-t.x))?(n.hold=1,n.air=Sv(s.x-t.x),{x:n.air,jump:!t.pj}):{x:Ev(t,s.x,.25)}:{x:Math.abs(s.x-t.x)<.2?t.face:Sv(s.x-t.x)}}function ry(e,t,n){let r=t.ai,i=e.players[0],a={easy:.55,normal:.75,hard:.9,brutal:1}[e.o.diff||`normal`];if(!e.room)return{x:0};if(r.think=(r.think||0)-n,r.think<=0){r.think=1.2+e.rnd()*1.6;let n=.16+.2*(t.grudge||0),i=e.rnd();r.mode=i<n?`mean`:i<n+(1-a)*.55?`rest`:`work`,r.mode===`mean`&&t.grudge&&(t.grudge=Math.max(0,t.grudge-.5)),r.mode!==r.last&&(r.last=r.mode,e.e(`mood`,{p:t,mode:r.mode,x:t.x,y:t.y+2}))}if(r.mode===`rest`&&t.on)return{x:0};let o=ty(e,t,r,{extra:r.mode===`mean`?(t,n,r)=>{i.on&&i.y>e.room.y+1&&i.on.k!==`g`&&!(i.inv>0)&&r(i.on,i.x,i.vx,-8)}:null});return o.x*=.82+.18*a,t.x+``+t.y,r.stuck=Math.abs(t.x-(r.lx??0))+Math.abs(t.y-(r.ly??0))<.02?(r.stuck||0)+n:0,r.lx=t.x,r.ly=t.y,r.stuck>5?(r.stuck=0,r.think=0,r.fly=null,{x:e.rnd()<.5?-1:1,jump:1}):o}var iy=1/120,ay=2*q.jumpH/q.jumpT**2,oy=2*q.jumpH/q.jumpT,sy=Math.PI*2,cy=(e,t,n)=>e<t?t:e>n?n:e,ly=e=>e<0?-1:1,uy=(e,t)=>e.hd&&(e.hd>0?e.x>t.x1-1.2:e.x<t.x0+1.2)&&Math.abs(e.y-t.y)>.4,dy=(e,t,n)=>e<t?Math.min(t,e+n):Math.max(t,e-n),fy=(e,t,n=0)=>((e/t+n)%1+1)%1;function py(e,t,n,r){return{i:e,x:t,y:n,vx:0,vy:0,face:1,on:null,coy:0,buf:0,held:0,jumping:0,duck:0,inv:0,stun:0,hearts:r,max:r,score:0,flush:0,betray:0,buttons:0,combo:0,boots:0,brolly:0,tea:0,dead:0,safe:[t,n],drop:0,pj:0,sq:0,wind:0,gone:0,away:0,best:0}}var my=class{constructor(e,t={}){this.lv=e,this.o=t,this.d=av[t.diff||`normal`],this.t=0,this.ev=[],this.solids=e.solids.map((e,t)=>({...e,id:t,ox:e.x0,oy:e.y,st:0,tt:0,cd:0,gone:0,dx:0,dy:0})),this.hz=e.hz,this.zones=e.zones,this.items=e.items.map((e,t)=>({...e,id:t,got:0,t:0,vx:0,vy:0,free:0})),this.rooms=e.rooms.map(e=>({...e,st:0,wave:0,left:0,q:[],lever:q.lever,clear:0})),this.pests=[],this.barrels=[],this.shots=[],this.ice=e.ice.map(e=>({...e,st:0,vy:0,y0:e.y,t:0})),this.lamps=e.lamps.map(e=>({...e,on:0})),this.valves=e.valves.map(e=>({...e,on:0})),this.bells=e.bells.map(e=>({...e,on:0})),this.cp={x:e.start[0],y:e.start[1],n:-1},this.boss=null,this.bosses=[],this.room=null,this.surge=null,this.done=0,this.deaths=0,this.hits=0,this.freeze=0,this.uid=1,this.seed=t.seed||7,this.assist=t.assist||{};let n=t.players||1;this.hearts=this.assist.hearts?9:this.d.hearts,this.players=[];for(let t=0;t<n;t++)this.players.push(py(t,e.start[0]-t*.9,e.start[1],this.hearts));this.rival=null,this.cogs=0,this.item=0,this.index(),this.spawnAll()}rnd(){return this.seed=this.seed*16807%0x7fffffff,this.seed/0x7fffffff}e(e,t={}){this.ev.push([e,t])}index(){this.grid=new Map,this.mov=[];for(let e of this.solids)if(e.k===`m`)this.mov.push(e);else for(let t=Math.floor(e.x0/8);t<=Math.floor(e.x1/8);t++)this.grid.has(t)||this.grid.set(t,[]),this.grid.get(t).push(e)}near(e,t){let n=Math.floor(e/8),r=Math.floor(t/8);if(n===r){let e=this.grid.get(n);return e?this.mov.length?e.concat(this.mov):e:this.mov}let i=new Set(this.mov);for(let e=n;e<=r;e++)for(let t of this.grid.get(e)||[])i.add(t);return i}spawnAll(){for(let e of this.lv.pests)e.done||this.addPest(e.k,e.x,e.y,e.dir||-1,{src:e});for(let e of this.lv.barrels)this.addBarrel(e.x,e.y,e)}addPest(e,t,n,r,i={}){let a=ov[e],o={id:this.uid++,k:e,c:a,x:t,y:n,w:a.w,h:a.h,vx:0,vy:0,dir:r,st:`walk`,t:0,arm:a.up-1,on:null,by:null,chain:0,anger:i.anger||0,y0:n,hop:.5+this.rnd(),age:this.rnd()*3,room:i.room||null,src:i.src,load:0,...i};return i.emerge&&(o.st=`emerge`,o.t=.8),this.pests.push(o),o}addBarrel(e,t,n){let r={id:this.uid++,x:e,y:t,vx:0,vy:0,r:.5,st:`idle`,on:null,t:0,by:null,chain:0,hits:0,rot:0,src:n};return this.barrels.push(r),r}pos(e,t=this.t){if(e.k!==`m`)return[e.x0,e.y];let n=(1-Math.cos(sy*fy(t,e.per,e.ph)))/2;if(e.ax===`h`)return[e.ox+n*e.amp,e.oy];if(e.ax===`v`)return[e.ox,e.oy+n*e.amp];let r=sy*fy(t,e.per,e.ph);return[e.ox+Math.cos(r)*e.amp,e.oy+Math.sin(r)*e.amp]}hzOn(e,t=this.t){let n=fy(t,e.per||1,e.ph||0)*(e.per||1);switch(e.k){case`barn`:case`hook`:return 2;case`press`:{let t=n/e.per;return t<.5?0:t<.62?1:2}default:{let t=e.per-e.on;return n<t-.5*this.d.tell?0:n<t?1:2}}}hzBox(e,t=this.t){switch(e.k){case`steam`:return e.dir===`u`?[e.x-.32,e.x+.32,e.y,e.y+e.len]:e.dir===`d`?[e.x-.32,e.x+.32,e.y-e.len,e.y]:e.dir===`r`?[e.x,e.x+e.len,e.y-.3,e.y+.3]:[e.x-e.len,e.x,e.y-.3,e.y+.3];case`barn`:return[e.x0+.1,e.x1-.1,e.y,e.y+.38];case`zapw`:return[e.x0,e.x1,e.y-.1,e.y+.42];case`hook`:{let n=e.amp*Math.sin(sy*fy(t,e.per,e.ph)),r=e.x+Math.sin(n)*e.len,i=e.y-Math.cos(n)*e.len;return[r-.42,r+.42,i-.42,i+.42]}case`press`:{let n=fy(t,e.per,e.ph),r=n<.62?0:n<.68?(n-.62)/.06:n<.78?1:1-(n-.78)/.22,i=e.y1-(e.y1-e.y0)*r;return[e.x-e.w/2,e.x+e.w/2,i,e.y1+1,r]}}}hzHit(e,t,n,r,i=this.t){for(let a of this.hz){if((a.x===void 0?a.x0>t+1||a.x1<e-1:Math.abs(a.x-e)>9)||this.hzOn(a,i)<2)continue;let o=this.hzBox(a,i);if(!(a.k===`press`&&(o[4]<.02||fy(i,a.per,a.ph)>.8))&&t>o[0]&&e<o[1]&&r>o[2]&&n<o[3])return a}return null}ground(e,t){return e.k===`r`?e.y+(e.y2-e.y)*cy((t-e.x0)/(e.x1-e.x0),0,1):e.y}open(e){return e.gone||e.gate&&!this.gateShut(e)}gateShut(e){return e.gate.v===void 0?this.rooms[e.gate.r].st===1:!this.valves[e.gate.v].on}move(e,t,n,r,i={}){let a={wall:0,head:null,land:null};this.t,e.x+=e.vx*r;let o=this.near(e.x-t-1,e.x+t+1);for(let r of o){if(r.k===`g`||r.k===`r`||this.open(r)||r.k===`c`&&r.st>1)continue;let o=r.x0,s=r.x1,c=r.y,l=r.y-r.h;e.x+t<=o||e.x-t>=s||e.y>=c-.001||e.y+n<=l+.001||e.on===r||c-e.y<q.stepUp&&e.vy<=0&&!i.noStep||e.y+n-l<.12&&e.vy>0||((o+s)/2,e.x+t-o<s-(e.x-t)?(e.x=o-t-5e-4,a.wall=1):(e.x=s+t+5e-4,a.wall=-1))}let s=e.y;if(e.y+=e.vy*r,e.vy>0){let r=null,c=1e9;for(let i of o){if(i.k===`g`||i.k===`r`||this.open(i)||i.k===`c`&&i.st>1)continue;let a=i.y-i.h;e.x+t<=i.x0+.01||e.x-t>=i.x1-.01||s+n<=a+.15+Math.max(0,i.dy)&&e.y+n>a&&a<c&&(c=a,r=i)}if(r){let o=e.x+t-r.x0,s=r.x1-(e.x-t);i.corner&&o<i.corner&&!this.solidAt(r.x0-t*2-.02,r.x0-.02,e.y,e.y+n)?e.x=r.x0-t-.002:i.corner&&s<i.corner&&!this.solidAt(r.x1+.02,r.x1+t*2+.02,e.y,e.y+n)?e.x=r.x1+t+.002:(e.y=c-n-.001,e.vy=0,a.head=r)}}else{let n=null,r=-1e9;for(let a of o){if(this.open(a)||a.k===`c`&&a.st>1||e.x+t<=a.x0+.01||e.x-t>=a.x1-.01)continue;let o=this.ground(a,e.x);a.k===`g`&&e.drop>0||s>=o-(e.on===a?.35:a.k===`r`?.22:a.k===`g`?.04:.06)-Math.max(0,a.dy*1.5)-(i.noStep||a.k===`g`?0:e.vy<=0&&s>o-q.stepUp?q.stepUp:0)&&e.y<=o+(e.on===a?.12:0)&&o>r&&(r=o,n=a)}n&&(e.y=r,e.vy=0,a.land=n)}return a}solidAt(e,t,n,r){for(let i of this.near(e,t))if(!(i.k===`g`||i.k===`r`||this.open(i)||i.k===`c`&&i.st>1)&&t>i.x0&&e<i.x1&&r>i.y-i.h&&n<i.y)return i;return null}zoneAt(e,t){let n=null;for(let r of this.zones)if(e>r.x0&&e<r.x1&&t>r.y0&&t<r.y1){if(r.k===`fan`&&r.per&&fy(this.t,r.per,r.ph)<.45)continue;n=r}return n}walk(e,t,n,r){e.pj=e.pj||0;let i=t.jump&&!e.pj;e.pj=+!!t.jump,i?e.buf=q.buffer:e.buf-=n,e.stun>0&&(e.stun-=n,t={x:0,jump:0,down:0,stunned:1});let a=e.on;e.duck;let o=e.duck?q.duckH:q.h,s=t.down&&a;s&&a.k===`g`&&!e.duck?(e.drop=.22,e.on=null,e.coy=0):s?e.duck=1:e.duck&&!this.solidAt(e.x-.34,e.x+.34,e.y+.1,e.y+q.h)&&(e.duck=0),o=e.duck?q.duckH:q.h,e.drop-=n;let c=cy(t.x,-1,1)*q.run*(e.duck&&a?.45:1)*(e.tea>0?1.25:1);Math.abs(t.x)>.15&&(e.face=ly(t.x));let l=0;a&&(a.k===`m`&&(e.x+=a.dx,e.y+=a.dy),a.k===`b`&&(l=a.v));let u=this.zoneAt(e.x,e.y+.6),d=ay;if(u&&!a&&(c+=u.ax*.28,u.ay&&(e.vy+=u.ay*n,u.ay>60&&(e.vy=Math.min(e.vy,10),e.jumping=0))),!t.stunned||a){let t=Math.abs(c)<.1?q.stop:ly(c)!==ly(e.vx)&&Math.abs(e.vx)>.5?q.stop+q.accel:q.accel,r=a?t:Math.abs(c)<.1?q.airAccel*.7:q.airAccel;e.vx=dy(e.vx,c,r*n)}a?e.coy=q.coyote:e.coy-=n,e.buf>0&&e.coy>0&&!t.stunned&&(e.vy=oy,e.on=null,e.coy=0,e.buf=0,e.jumping=1,a&&a.k===`m`&&(e.vy+=Math.max(0,a.dy/n)*.4),l&&(e.vx+=l*.5),r||this.e(`jump`,{p:e,x:e.x,y:e.y})),e.vy>0?e.jumping&&!t.jump&&!t.stunned&&(d*=q.cutMul):(e.jumping=0,d*=q.fallMul),e.brolly>0&&e.vy<0&&t.jump&&!a&&(d*=.35,e.vy=Math.max(e.vy,-4)),e.vy=Math.max(e.vy-d*n,-q.maxFall);for(let t of this.lv.spouts)Math.abs(e.x-t.x)<t.w/2+.1&&e.y>t.y-1&&e.y<t.y+t.h&&this.hzOn(t)===2&&(e.vy=dy(e.vy,e.y>t.y+t.h-1.2?3:13,190*n),e.on=null,e.coy=q.coyote,e.jumping=0);e.vx,e.vx+=l,a&&a.k===`r`&&e.vy<=0&&(e.vy=-6);let f=e.vy,p=this.move(e,.34,o,n,{corner:e.vy>0?q.corner:0});return e.vx-=l,p.wall&&ly(e.vx)===p.wall&&(e.vx=0),p.land?(!e.on&&!r&&f<-5&&this.e(`land`,{p:e,x:e.x,y:e.y,v:-f,s:p.land}),e.on=p.land,e.combo=e.on?0:e.combo):e.on=null,p}step(e,t=iy){if(this.freeze>0){this.freeze-=t;return}this.t+=t;for(let e of this.mov){let[t,n]=this.pos(e),r=e.x1-e.x0;e.dx=t-e.x0,e.dy=n-e.y,e.x0=t,e.x1=t+r,e.y=n}for(let e of this.solids)e.cd>0&&(e.cd-=t),e.k===`c`&&e.st&&(e.tt+=t,e.st===1&&e.tt>.55?(e.st=2,e.tt=0,this.e(`crumble`,{s:e,x:(e.x0+e.x1)/2,y:e.y})):e.st===2&&e.tt>2.6&&(e.st=0,e.tt=0));let n=this.all();for(let r of n){let n=r.i===9?ry(this,r,t):e[r.i]||{x:0};this.stepPlayer(r,n,t)}this.stepRooms(t),this.stepPests(t),this.stepBarrels(t),this.stepShots(t),this.stepIce(t),this.stepItems(t);for(let e of this.bosses)xv(this,e,t);if(this.stepSurge(t),this.players[0],this.players[1]){let[e,t]=this.players;if(!this.room&&Math.abs(e.x-t.x)>15){let[n,r]=e.x>t.x?[e,t]:[t,e];n.on&&!r.dead&&(r.x=n.x-.3,r.y=n.y+1.5,r.vx=0,r.vy=6,r.inv=1,r.on=null,this.e(`pull`,{p:r,x:r.x,y:r.y}))}}if(!this.done&&this.lv.goal)for(let e of this.players)!e.dead&&Math.abs(e.x-this.lv.goal[0])<.8&&Math.abs(e.y-this.lv.goal[1])<2.5&&(this.done=1,e.score+=500,this.first=e.i,this.e(`goal`,{p:e,x:e.x,y:e.y}))}all(){return this.rival?[...this.players,this.rival]:this.players}stepPlayer(e,t,n){for(let t of[`inv`,`boots`,`brolly`,`tea`])e[t]>0&&(e[t]-=n);if(e.sq+=(0-e.sq)*n*10,e.dead>0){e.dead-=n,e.dead<=0&&this.respawn(e);return}if(e.away>0){e.away-=n;return}let r=this.walk(e,t,n),i=e.duck?q.duckH:q.h,a=this.room;if(a&&a.st===1&&(e.x<a.x0+.35?(e.x=a.x0+.35,e.vx=Math.max(0,e.vx)):e.x>a.x1-.35&&(e.x=a.x1-.35,e.vx=Math.min(0,e.vx)),e.y<a.y-.5&&(e.y=a.y+.05,e.vy=0)),r.head&&this.bump(r.head,e.x,e),e.on){let t=e.on;t.k===`c`&&!t.st&&(t.st=1,t.tt=0,this.e(`crack`,{s:t,x:e.x,y:e.y})),(t.k===`f`||t.k===`b`)&&e.x>t.x0+.5&&e.x<t.x1-.5&&!this.hzHit(e.x-.6,e.x+.6,e.y,e.y+1)&&(e.safe=[e.x,e.y])}if(e.vy>2||r.head){let t=e.y+i,n=this.room;n&&n.st===1&&n.leverAt&&n.lever>0&&!(n.lcd>0)&&Math.abs(e.x-n.leverAt[0])<.75&&Math.abs(t-n.leverAt[1])<.4&&this.pullLever(e,n);for(let n of this.lamps)!n.on&&Math.abs(e.x-n.x)<.6&&Math.abs(t-n.y)<.45&&(n.on=1,e.score+=20,this.e(`lamp`,n));for(let n of this.valves)!n.on&&Math.abs(e.x-n.x)<.7&&Math.abs(t-n.y)<.45&&(n.on=1,e.score+=50,this.e(`valve`,n))}if(e.on&&Math.abs(e.vx)>1&&(e.stepD=(e.stepD||0)+Math.abs(e.vx)*n,e.stepD>1.35&&(e.stepD=0,this.e(`step`,{p:e,x:e.x,y:e.y,s:e.on}))),e.inv<=0&&e.tea<=0){let t=this.hzHit(e.x-.28,e.x+.28,e.y+.05,e.y+i-.05);t&&this.hurt(e,t.x===void 0?-e.face:ly(e.x-t.x),t.k)}let o=this.killY(e.x);if(e.y<o){if(this.e(`splash`,{x:e.x,y:o+1,big:1}),e.i===9){this.rivalOut(1.2);return}!this.assist.falls&&e.tea<=0&&(e.hearts--,this.hits++),e.hearts<=0?this.die(e):(e.x=e.safe[0],e.y=e.safe[1]+.1,e.vx=e.vy=0,e.inv=1.4,e.on=null,this.e(`fell`,{p:e,x:e.x,y:e.y}))}for(let n of this.all())n!==e&&!n.dead&&!(n.away>0)&&Math.abs(n.x-e.x)<.62&&(e.vy<0&&e.y>n.y+.7&&e.y<n.y+q.h+.1&&!(e.hopc>0)?(e.vy=t.jump?q.bounceHold:q.bounce,n.vy=Math.min(n.vy,0),n.sq=.5,e.on=null,e.hopc=.2,this.e(`hophead`,{p:e,q:n,x:n.x,y:n.y+q.h})):Math.abs(n.y-e.y)<.8&&Math.abs(e.vx)>5.5&&!(n.shc>0)&&!this.lv.calm&&(n.vx=ly(e.vx)*9,n.shc=.6,this.e(`shove`,{p:e,q:n,x:n.x,y:n.y+.7})));e.hopc>0&&(e.hopc-=n),e.shc>0&&(e.shc-=n)}killY(e){let t=this.lv.path,n=0;for(;n<t.length-1&&t[n+1][0]<=e;)n++;return t[n][2]===void 0?t[n][1]-7:t[n][2]}bump(e,t,n){if(e.cd>0)return;e.cd=.1,n.sq=-.35;let r=n.boots>0?q.bootsR:q.bumpR,i=e.y;if(this.e(`bump`,{s:e,x:t,y:e.y-e.h,top:i,by:n,R:r}),e.k===`k`){e.gone=1,n.score+=30,this.e(`smash`,{s:e,x:(e.x0+e.x1)/2,y:e.y});return}if(e.k===`w`)return;let a=e=>Math.abs(e.x-t)<.2?e.dir?-e.dir:1:ly(e.x-t),o=e.ice?r*1.8:r;for(let s of this.pests)(s.on===e&&Math.abs(s.x-t)<o+s.w/2||s.c.fly&&s.st===`walk`&&Math.abs(s.x-t)<r&&s.y>i-.1&&s.y<i+.7)&&this.flip(s,n,a(s));for(let i of this.all())i!==n&&i.on===e&&!i.dead&&Math.abs(i.x-t)<r+.3&&this.betray(n,i,a(i));for(let i of this.barrels)i.on===e&&Math.abs(i.x-t)<r+.4&&(i.vy=7,i.on=null,i.vx=a(i)*5,i.st=`roll`,i.t=1.2,i.by=n);for(let e of this.items)!e.got&&!e.free&&Math.abs(e.x-t)<r&&e.y>i-.1&&e.y<i+1.3&&e.k!==`cog`&&this.take(e,n);for(let r of this.ice)!r.st&&r.s===e.id&&Math.abs(r.x-t)<3.1&&Math.abs(r.x-t)>.5&&(r.st=1,r.t=.12+Math.abs(r.x-t)*.05,r.by=n);for(let i of this.bosses)gv(this,i,e,t,n,r)}flip(e,t,n){e.st!==`kick`&&e.st!==`gone`&&e.st!==`emerge`&&(this.d.smart&&e.st===`walk`&&!e.c.fly&&!e.dodged&&this.rnd()<.45&&e.t<=0?(e.dodged=1,e.vy=9,e.on=null,this.e(`dodge`,{q:e,x:e.x,y:e.y})):e.arm>0?(e.arm--,e.vy=6,e.on=null,e.t=.6,e.st=`daze`,this.e(`unbucket`,{q:e,x:e.x,y:e.y+1}),t.score+=20):(e.st===`flip`?(e.jug=(e.jug||0)+1,t.score+=20*e.jug,this.e(`juggle`,{q:e,n:e.jug,x:e.x,y:e.y+.6})):(t.score+=10,this.e(`flip`,{q:e,x:e.x,y:e.y+.6,by:t})),e.st=`flip`,e.t=this.d.flip,e.vy=q.popPest,e.vx=n*1.6,e.on=null,e.by=t,e.dodged=0,e.load&&=(this.drop(e.x,e.y+.6,e.load*2),0)))}betray(e,t,n){if(t.inv>1.2||t.popc>this.t)return;t.popc=this.t+.5,t.vy=q.popRival,t.vx=n*5,t.on=null,t.stun=.3,e.betray++,e.score+=25;let r=Math.min(t.buttons,5);t.buttons-=r,r&&this.drop(t.x,t.y+1,r),t.sq=.6,t.grudge=Math.min(3,(t.grudge||0)+1),this.e(`betray`,{by:e,q:t,x:t.x,y:t.y+1})}drop(e,t,n){for(let r=0;r<n;r++)this.items.push({k:`button`,x:e,y:t,id:1e4+this.uid++,got:0,free:1,t:6,vx:(this.rnd()-.5)*9,vy:6+this.rnd()*6,wait:.35})}pullLever(e,t){t.lever--,t.lcd=.6,e.vy=-2,this.freeze=.06,this.e(`lever`,{x:t.leverAt[0],y:t.leverAt[1],by:e,left:t.lever});for(let n of this.pests)n.room===t&&(n.on||n.c.fly)&&n.st!==`emerge`&&this.flip(n,e,ly(n.x-e.x));for(let t of this.all())t!==e&&t.on&&!t.dead&&this.betray(e,t,ly(t.x-e.x));for(let t of this.bosses)yv(this,t,e);for(let n of this.ice)!n.st&&n.x>t.x0&&n.x<t.x1&&(n.st=1,n.t=.1+this.rnd()*.5,n.by=e)}hurt(e,t,n){if(e.inv>0||e.dead>0||e.tea>0||this.done)return;if(e.inv=q.inv,e.vx=t*q.hurtX,e.vy=q.hurtY,e.on=null,e.stun=.22,this.freeze=.06,this.e(`hurt`,{p:e,x:e.x,y:e.y+.7,why:n}),e.i===9){e.hits=(e.hits||0)+1;return}this.hits++;let r=Math.min(3,e.buttons);e.buttons-=r,this.drop(e.x,e.y+1,r),this.assist.inf||e.hearts--,e.hearts<=0&&this.die(e)}die(e){e.dead>0||(e.dead=q.respawn,e.hearts=0,this.deaths++,this.e(`die`,{p:e,x:e.x,y:e.y+.6}))}respawn(e){e.hearts=this.hearts,e.max=this.hearts;let t=this.players.find(t=>t!==e&&!(t.dead>0));if(e.vx=e.vy=0,e.on=null,e.stun=0,e.inv=1.5,this.lv.endless)e.dead=0,this.over=1,this.e(`over`,{p:e});else if(t)e.x=t.x,e.y=t.y+1.6,e.dead=0,this.e(`back`,{p:e,x:e.x,y:e.y});else{e.x=this.cp.x,e.y=this.cp.y+.05,e.dead=0;for(let e of this.players)e.dead=0;e.safe=[e.x,e.y],this.reset(),this.e(`back`,{p:e,x:e.x,y:e.y,all:1})}}reset(){this.pests=[],this.barrels=[],this.shots=[],this.rival=null,this.boss=null,this.bosses=[],this.room=null,this.surge=null;for(let e of this.solids)(e.k===`c`||e.sunk)&&(e.st=0,e.tt=0,e.sunk&&(e.sunk=0,e.gone=0));for(let e of this.rooms)e.st===1&&(e.st=0,e.wave=0,e.q=[],e.lever=q.lever);for(let e of this.ice)e.st=0,e.y=e.y0,e.vy=0;this.items=this.items.filter(e=>!e.free),this.spawnAll()}stepRooms(e){for(let t of this.rooms)if(t.st===0){if(this.players.find(e=>!e.dead&&e.x>t.x0+1.4&&e.x<t.x1&&e.y>t.y-1&&e.y<t.y+14)){t.st=1,this.room=t,t.wave=0,t.q=[],t.t=0,t.lcd=0;for(let e of this.players)(e.x<t.x0+.9||e.x>t.x1)&&(e.x=t.x0+1.5,e.y=t.y+.1,e.vx=0,e.vy=0);this.pests=this.pests.filter(e=>(e.x>t.x0&&e.x<t.x1&&e.src&&(e.room=t),!0)),t.boss&&(this.bosses=fv(this,t),this.boss=this.bosses[0]),this.e(`room`,{r:t}),this.o.rival===`cpu`&&!t.norival&&this.rivalIn(t)}}else t.st===1&&this.runRoom(t,e)}runRoom(e,t){e.t+=t,e.lcd>0&&(e.lcd-=t);let n=this.pests.filter(t=>t.room===e&&t.st!==`gone`).length;if(e.left=n+e.q.length,e.rt=(e.rt||0)-t,e.q.length&&e.rt<=0){let[t,n]=e.q.shift(),r=e.hatches[n%e.hatches.length];e.rt=.75,this.addPest(t,r.x,r.y,r.dir,{room:e,emerge:1,hatch:r,anger:e.anger||0}),this.e(`hatch`,{x:r.x,y:r.y,k:t})}if(e.rebar)for(let n of this.barrels)n.src===e.rebar&&n.st===`idle`&&Math.abs(n.y-e.rebar.y)>1.2&&(n.lost=(n.lost||0)+t,n.lost>3.5&&this.breakBarrel(n));e.rebar&&!this.barrels.some(t=>t.src===e.rebar)&&(e.bt=(e.bt||0)-t)<-2.5&&(e.bt=0,this.addBarrel(e.rebar.x,e.rebar.y+3,e.rebar)),e.boss?this.bosses.length&&this.bosses.every(e=>e.st===`dead`)&&this.clearRoom(e):n<=(e.hold??1)&&!e.q.length&&e.t>.6&&(e.wave<e.waves.length?(e.q=[...e.waves[e.wave++]].map((t,n)=>[t,n+e.wave]),e.rt=e.wave===1?.5:.9,this.e(`wave`,{r:e,n:e.wave,of:e.waves.length})):n||this.clearRoom(e))}clearRoom(e){if(e.st=2,e.clear=1,this.room=null,this.bosses=this.bosses.filter(e=>0),this.boss=null,this.shots=[],this.lv.endless)this.e(`phase`,{r:e});else{this.e(`clear`,{r:e,x:(e.x0+e.x1)/2,y:e.y+3});for(let t of this.players)t.hearts>0&&t.hearts<t.max&&e.boss&&(t.hearts=t.max)}this.rival&&this.rivalOut(0)}rivalIn(e){let t=e.rivalAt||[e.x1-3,e.y+.1],n=this.rival=py(9,t[0],t[1]+5,99);this.rivalKeep&&(n.score=this.rivalKeep.score,n.flush=this.rivalKeep.flush,n.betray=this.rivalKeep.betray,n.grudge=this.rivalKeep.grudge),n.buttons=6,n.ai={t:0,mode:`work`},n.inv=1.5,this.e(`rival`,{p:n,x:n.x,y:n.y})}rivalOut(e){let t=this.rival;t&&(this.rivalKeep={score:t.score,flush:t.flush,betray:t.betray,grudge:t.grudge},e?(t.away=e,t.x=this.room?(this.room.x0+this.room.x1)/2:t.x,t.y=this.room?this.room.y+this.room.top-2:t.y+8,t.vx=t.vy=0,t.inv=1.5,t.on=null):(this.e(`rivalout`,{x:t.x,y:t.y}),this.rival=null))}stepPests(e){let t=this.d;for(let n of this.pests){if(n.st===`gone`)continue;n.age+=e;let r=n.c,i=n.room;if(!i){let e=0;for(let t of this.players)Math.abs(t.x-n.x)<26&&(e=1);if(!e)continue}let a=r.v*t.speed*(1+.22*n.anger);if(n.st===`emerge`){n.t-=e;let t=n.hatch;n.x=t.x+t.dir*(1-n.t/.8)*.9,n.y=t.y,n.dir=t.dir,n.t<=0&&(n.st=`walk`);continue}if(n.st===`lift`){if(n.t-=e,n.t<=0){let e=n.room,t=e.hatches[(n.id+e.wave)%e.hatches.length];n.st=`emerge`,n.t=.8,n.hatch=t,n.x=t.x,n.y=t.y,n.anger=Math.min(3,n.anger+1),this.e(`hatch`,{x:t.x,y:t.y,k:n.k})}continue}let o=r.fly&&n.st===`walk`?0:38;if(n.vy-=o*e,n.on0=n.on,n.st===`walk`){if(n.t-=e,r.fly){if(n.vx=dy(n.vx,n.dir*a,8*e),n.vy=((n.base??=n.y0)+.9+Math.sin(n.age*1.7)*.95-n.y)*5,i&&n.age%9<e&&i.levels){let e=i.levels;n.base=e[Math.floor(this.rnd()*e.length)]}}else if(r.throw){n.vx=n.on?dy(n.vx,0,30*e):n.vx;let r=this.nearest(n);if(n.cool=(n.cool??1.4)-e,r&&(Math.abs(r.x-n.x)<13||i&&!n.src)){if(n.dir=ly(r.x-n.x),n.cool<q.tell*t.tell&&!n.tell&&(n.tell=1,this.e(`tell`,{q:n,x:n.x,y:n.y})),n.cool<=0){n.cool=2.7/t.speed,n.tell=0;let e=r.x-n.x;this.shots.push({k:`pearl`,x:n.x,y:n.y+.8,vx:cy(e/.85,-11,11),vy:(r.y-n.y)/.85+9.35,g:22,r:.24,t:4}),this.e(`spit`,{x:n.x,y:n.y+.8}),i&&!n.src&&n.on&&(n.vy=9,n.vx=(n.hd=n.hd||(n.x<(i.x0+i.x1)/2?1:-1))*5,n.on=null)}}else n.tell=0;i&&!n.src&&uy(n,i)&&(n.hd=-n.hd)}else r.hop?n.on&&(n.vx=0,n.hop-=e,n.tell=+(n.hop<.25),n.hop<=0&&(n.hop=.75/t.speed,n.vy=11,n.vx=n.dir*a*1.9,n.on=null)):n.vx=n.dir*a;if(t.smart&&n.on&&!r.throw){let t=this.nearest(n);t&&Math.abs(t.y-n.y)<.6&&Math.abs(t.x-n.x)<6&&n.age%1.5<e&&(n.dir=ly(t.x-n.x))}if(r.ice&&n.on&&!n.on.ice&&n.on.k===`f`&&n.on.h<2&&(n.on.ice=1,this.e(`freeze`,{s:n.on})),i&&!n.src&&n.on&&!r.fly&&!r.throw&&n.on.h<2&&n.on!==n.seen){let e=n.x+n.dir*(r.hop?1.6:.1+n.w/2);(e<n.on.x0||e>n.on.x1)&&e>i.x0+.2&&e<i.x1-.2&&!this.floorAt(e,n.y)&&(n.dir*=-1,n.seen=n.on,n.vx=-n.vx)}if(n.on&&!r.fly&&!r.throw&&(!i||n.src)&&!r.drop&&!r.hop){let e=n.x+n.dir*(n.w/2+.1);(e<n.on.x0||e>n.on.x1)&&(this.floorAt(e,n.y)||(n.dir*=-1))}if(r.hop&&n.on&&n.src){let e=n.x+n.dir*2.4;this.floorAt(e,n.y)||(n.dir*=-1)}if(n.src&&!i){for(let e of this.rooms)if(n.x+n.dir*1.2>e.x0&&n.x+n.dir*1.2<e.x1){n.dir=n.x<(e.x0+e.x1)/2?-1:1;break}}r.fly&&n.src&&Math.abs(n.x-n.src.x)>5&&(n.dir=ly(n.src.x-n.x))}else if(n.st===`daze`)n.vx=dy(n.vx,0,30*e),(n.t-=e)<=0&&(n.st=`walk`);else if(n.st===`flip`)n.vx=n.on?dy(n.vx,0,20*e):n.vx,(n.t-=e)<=0&&(n.st=`walk`,n.anger=Math.min(3,n.anger+1),n.jug=0,n.arm=0,r.fly&&(n.base=n.y),this.e(`angry`,{q:n,x:n.x,y:n.y+.5}));else if(n.st===`kick`&&(n.t-=e,n.spin=(n.spin||0)+e*16,n.t<=0||Math.abs(n.vx)<3)){this.flushed(n);continue}let s=this.move(n,n.w/2-.05,n.h,e,{noStep:n.st===`kick`?0:1});if(n.on=s.land||null,i&&!n.src&&i.st===1){let e=i.x0+n.w/2-.06,t=i.x1-n.w/2+.06;n.x<e?(n.x=e,s.wall=s.wall||-1):n.x>t&&(n.x=t,s.wall=s.wall||1)}if(n.on&&n.on.k===`m`&&(n.x+=n.on.dx),n.on&&n.on.k===`b`&&(n.x+=n.on.v*e),s.wall&&n.st===`walk`||r.throw&&i&&!n.src&&n.st===`walk`&&n.on&&Math.abs(n.y-i.y)<.4&&(n.x<i.x0+.9||n.x>i.x1-.9)&&(s.wall=n.x<i.x0+2?-1:1)){if(i&&!n.src&&Math.abs(n.y-i.y)<.4&&i.lift&&(s.wall>0?i.lift.includes(`R`):i.lift.includes(`L`))){n.st=`lift`,n.t=1.6,this.e(`lift`,{x:n.x,y:n.y});continue}n.dir=-s.wall}else if(s.wall&&n.st===`kick`&&(n.vx=-s.wall*Math.abs(n.vx)*.8,n.bounce=(n.bounce||0)+1,this.e(`bonk`,{x:n.x+s.wall*.4,y:n.y+.4}),n.bounce>2)){this.flushed(n);continue}if(n.y<this.killY(n.x))n.st===`kick`||n.st===`flip`?this.flushed(n):i?(n.st=`lift`,n.t=1):n.st=`gone`;else if(n.st===`kick`){for(let e of this.pests)e!==n&&e.st!==`gone`&&e.st!==`kick`&&e.st!==`emerge`&&e.st!==`lift`&&Math.abs(e.x-n.x)<(e.w+n.w)/2&&Math.abs(e.y-n.y)<.9&&this.kick(e,n.by,ly(n.vx),n);for(let e of this.all())e!==n.by&&!e.dead&&!(e.away>0)&&Math.abs(e.x-n.x)<.8&&Math.abs(e.y+.5-n.y)<.9&&n.kt<this.t&&(n.kt=this.t+.5,this.betray(n.by,e,ly(n.vx)));for(let e of this.bosses)e.vuln===`barrel`&&vv(this,e,n)}else for(let e of this.all()){if(e.dead>0||e.away>0)continue;let t=e.duck?q.duckH:q.h;Math.abs(e.x-n.x)>.3+n.w/2||e.y>n.y+n.h||e.y+t<n.y||this.touch(e,n)}}(this.pests.length>60||this.t%2<e)&&(this.pests=this.pests.filter(e=>e.st!==`gone`))}floorAt(e,t){for(let n of this.near(e-.1,e+.1))if(!this.open(n)&&e>=n.x0&&e<=n.x1&&Math.abs(this.ground(n,e)-t)<.4)return n;return null}crackle(e){return e.c.zap&&e.age%2.8>(e.st===`flip`?1.7:1.5)}touch(e,t){if(t.st===`flip`){if(t.c.zap&&this.crackle(t)){e.inv<=0&&this.hurt(e,ly(e.x-t.x),`zap`);return}if(t.vy>4&&this.d.flip-t.t<.12)return;this.kick(t,e,Math.abs(e.vx)>.8?ly(e.vx):ly(t.x-e.x)||e.face)}else if(e.vy>2&&!e.on&&e.y+.9<t.y+.2&&!e.duck)this.flip(t,e,ly(t.x-e.x)),e.vy=-1;else if(e.tea>0)this.flip(t,e,ly(t.x-e.x));else if(e.vy<-.5&&e.y>t.y+t.h*.35&&!t.c.spike&&!(t.c.zap&&this.crackle(t))){if(e.vy=e.pj?q.bounceHold:q.bounce,e.jumping=1,e.on=null,e.combo++,t.sq=.5,t.st!==`daze`&&(e.score+=5),t.stn=t.st===`daze`?(t.stn||1)+1:1,t.stn>=3&&!t.c.fly){t.stn=0,t.arm=0,this.flip(t,e,ly(t.x-e.x));return}t.st=`daze`,t.t=1.1,this.e(`stomp`,{p:e,q:t,x:t.x,y:t.y+t.h,n:e.combo})}else if(!(t.st===`daze`||e.inv>0)){if(t.c.thief&&e.buttons>0){let n=Math.min(8,e.buttons);e.buttons-=n,t.load+=n,t.dir=ly(t.x-e.x),t.anger=2,e.inv=1,this.e(`steal`,{p:e,q:t,x:t.x,y:t.y+.6})}else this.hurt(e,ly(e.x-t.x),t.k)}}kick(e,t,n,r){e.st=`kick`,e.t=q.kickT*(e.c.roll?1.6:1)*(e.on&&e.on.ice?1.6:1),e.vx=n*q.kick*(e.c.roll?.9:1),e.vy=3.2,e.on=null,e.by=t,e.kt=0,e.chain=r?r.chain+1:0,e.root=r?r.root||r:null;let i=e.root||e;i.n=(i.n||0)+1;let a=i.n,o=100*Math.min(16,2**(a-1))+(e.jug||0)*50;t.score+=o,t.flush++,t.best=Math.max(t.best,a),this.freeze=a>2?.09:.04,this.e(`kick`,{q:e,by:t,n:a,pts:o,x:e.x,y:e.y+.4,dir:n})}flushed(e){e.st=`gone`,e.src&&(e.src.done=1),this.e(`flush`,{x:e.x,y:e.y,k:e.k,n:e.chain}),(this.rnd()<.5||e.chain)&&this.drop(e.x,e.y+.4,1+Math.min(4,e.chain)),e.by&&e.by.i===9&&this.e(`stolen`,{x:e.x,y:e.y})}nearest(e){let t=null,n=1e9;for(let r of this.all())if(!(r.dead>0)&&!(r.away>0)){let i=Math.abs(r.x-e.x)+Math.abs(r.y-e.y)*.6;i<n&&(n=i,t=r)}return t}stepBarrels(e){for(let t of this.barrels){if(t.st===`gone`)continue;t.vy-=38*e,t.st===`roll`?(t.t-=e,t.t<0&&(t.vx=dy(t.vx,0,14*e)),Math.abs(t.vx)<.4&&(t.st=`idle`)):t.vx=0;let n=this.move(t,.46,1,e);if(t.on=n.land,t.on&&t.on.k===`m`&&(t.x+=t.on.dx,t.y+=t.on.dy),t.rot-=t.vx*e/.5,n.wall&&t.st===`roll`&&(t.vx=-n.wall*Math.abs(t.vx)*.75,t.hits++,this.e(`bonk`,{x:t.x,y:t.y+.5,wood:1}),t.hits>2&&this.breakBarrel(t)),t.y<this.killY(t.x)&&(t.st=`gone`),t.st===`roll`&&Math.abs(t.vx)>4){for(let e of this.pests)e.st!==`gone`&&e.st!==`kick`&&e.st!==`emerge`&&e.st!==`lift`&&Math.abs(e.x-t.x)<.55+e.w/2&&Math.abs(e.y-t.y)<1&&this.kick(e,t.by||this.players[0],ly(t.vx),t);for(let e of this.bosses)vv(this,e,t);for(let e of this.all())e!==t.by&&!e.dead&&Math.abs(e.x-t.x)<.8&&Math.abs(e.y-t.y)<.8&&t.by&&this.betray(t.by,e,ly(t.vx))}for(let e of this.all())!e.dead&&!(e.away>0)&&Math.abs(e.x-t.x)<.84&&e.y<t.y+.95&&e.y+q.h>t.y&&(e.vy<-1&&e.y>t.y+.5?(e.vy=e.pj?13.5:8,e.on=null,e.jumping=1,this.e(`boing`,{x:t.x,y:t.y+1})):(t.st===`idle`||t.by===e&&Math.abs(t.vx)<6)&&Math.abs(e.vx)>1.5&&(t.st=`roll`,t.vx=ly(e.vx)*q.barrel,t.vy=2.5,t.t=2.2,t.by=e,t.n=0,t.hits=0,t.chain=0,t.root=null,this.e(`kickbarrel`,{p:e,x:t.x,y:t.y+.5})))}this.t%2<e&&(this.barrels=this.barrels.filter(e=>e.st!==`gone`))}breakBarrel(e){e.st=`gone`,this.e(`splinter`,{x:e.x,y:e.y+.5}),this.drop(e.x,e.y+.5,3)}stepShots(e){for(let t of this.shots)if(t.t-=e,t.wait>0)t.wait-=e;else if(t.g&&(t.vy-=t.g*e),t.x+=t.vx*e,t.y+=t.vy*e,t.k===`shock`?(!this.floorAt(t.x,t.y)||this.solidAt(t.x-.1,t.x+.1,t.y+.1,t.y+.3))&&(t.t=0):t.k!==`ghost`&&t.vy<0&&this.solidAt(t.x-.05,t.x+.05,t.y-.1,t.y)&&(this.e(`plop`,{x:t.x,y:t.y,k:t.k}),t.t=0),t.t>0){for(let e of this.all())if(!e.dead&&!(e.away>0)&&e.inv<=0){let n=e.duck?q.duckH:q.h,r=t.k===`shock`?.55:t.r;Math.abs(e.x-t.x)<.28+t.r&&e.y<t.y+r&&e.y+n>t.y-(t.k===`shock`?0:t.r)&&(this.hurt(e,ly(t.vx)||1,t.k),t.k===`pearl`&&(t.t=0))}}this.shots=this.shots.filter(e=>e.t>0&&e.y>this.killY(e.x)-2)}stepIce(e){for(let t of this.ice)if(t.st===1)t.t-=e,t.t<=0&&(t.st=2,t.vy=0,this.e(`snap`,{x:t.x,y:t.y}));else if(t.st===2){t.vy-=40*e,t.y+=t.vy*e;let n=t.y-1;for(let e of this.pests)[`walk`,`daze`,`flip`].includes(e.st)&&Math.abs(e.x-t.x)<e.w/2+.3&&e.y<n+.8&&e.y+e.h>n&&(e.arm=0,e.st!==`flip`&&this.flip(e,t.by,ly(e.x-t.x)));for(let e of this.bosses)_v(this,e,t,n);for(let e of this.all())!e.dead&&Math.abs(e.x-t.x)<.5&&e.y<n&&e.y+q.h>n&&e!==t.by&&this.hurt(e,ly(e.x-t.x),`ice`);(this.solidAt(t.x-.1,t.x+.1,n-.1,n+.1)||t.y<this.killY(t.x))&&(t.st=3,t.t=4.5,this.e(`shatter`,{x:t.x,y:n}))}else t.st===3&&(t.t-=e,t.t<=0&&(t.st=0,t.y=t.y0,t.vy=0,t.grow=this.t))}take(e,t){if(!e.got){if(e.got=1,t.i===9&&e.k!==`button`)e.got=0;else switch(this.e(`get`,{i:e,p:t,x:e.x,y:e.y}),e.k){case`button`:t.buttons++,t.score+=10,t.bt=(t.bt||0)+1,t.bt>=q.buttonsPerHeart&&(t.bt=0,t.i!==9&&(t.max=Math.min(9,t.max+1),t.hearts++,this.e(`heart`,{p:t,x:t.x,y:t.y+1.5})));break;case`sand`:t.hearts=Math.min(t.max,t.hearts+1),t.score+=50;break;case`cog`:this.cogs|=1<<e.n,t.score+=1e3;break;case`item`:this.item=1,t.score+=1e3;break;case`boots`:case`brolly`:case`tea`:t[e.k]=e.k===`tea`?6:q.power,t.score+=100}}}stepItems(e){for(let t of this.items)if(!t.got){if(t.free){if(t.t-=e,t.wait>0&&(t.wait-=e),t.t<=0){t.got=2;continue}t.vy-=30*e;let n=t.y;t.x+=t.vx*e,t.y+=t.vy*e,t.vy<0&&this.solidAt(t.x-.1,t.x+.1,t.y-.22,t.y-.1)&&(t.y=n,t.vy*=-.45,t.vx*=.7),this.solidAt(t.x-.1,t.x+.1,t.y,t.y+.1)&&(t.vx*=-.5)}if(!(t.wait>0)){for(let e of this.all())if(!(e.dead>0)&&!(e.away>0)&&Math.abs(e.x-t.x)<.62&&t.y>e.y-.3&&t.y<e.y+1.6){this.take(t,e);break}}}this.items.length>900&&(this.items=this.items.filter(e=>!e.got||!e.free));for(let e of this.bells)if(!e.on)for(let t of this.players)!t.dead&&Math.abs(t.x-e.x)<1&&Math.abs(t.y-e.y)<6&&(t.on||t.y>=e.y-.2)&&(e.on=1,this.cp={x:e.x,y:e.y,n:e.n},t.hearts<t.max&&t.hearts++,this.e(`bell`,{x:e.x,y:e.y,n:e.n}))}stepSurge(e){let t=this.lv.surge;if(!t)return;let n=this.surge,r=this.players.reduce((e,t)=>!e.dead&&e.x>t.x?e:t);if(!n){if(r.x>t.x0&&r.x<t.x1)n=this.surge={x:t.x0-9,t:0,beat:-1,v:t.v*this.d.surge},this.e(`surge`,{on:1});else return}n.t+=e;let i=n.t*144/60,a=Math.floor(i),o=i-a;if(a>n.beat){n.beat=a,this.e(`beat`,{n:a,x:n.x});for(let e of this.solids)!e.sunk&&e.k!==`w`&&e.x1<n.x+1.2&&e.x1>t.x0&&e.x0>t.x0-14&&(e.sunk=1,e.gone=1,e.tt=0,this.e(`sink`,{s:e,x:(e.x0+e.x1)/2,y:e.y}))}let s=r.x-n.x,c=n.v*(s>17?1.45:s>12?1.1:s<6?.9:1)*(n.t<1.2?.3:1);n.x+=c*e*(o<.5?1.5:.5),n.x>t.x1+2&&(n.x=t.x1+2);for(let e of this.players)!e.dead&&e.x<n.x&&e.x>t.x0-12&&e.x<t.x1+1&&!this.done&&(this.assist.inf?(e.x=n.x+5,e.vy=12,this.hurt(e,1,`surge`)):(e.hearts=1,e.inv=0,e.tea=0,this.die(e),this.hits++));for(let e of this.pests)e.st!==`gone`&&e.x<n.x&&(e.st=`gone`);r.x>t.x1+3&&!n.end&&(n.end=1,this.e(`surge`,{on:0}))}},J=(e,t)=>e===void 0||e===``?t:+e;function hy(e,t){let n={name:e.name,place:e.place,i:t,solids:[],hz:[],zones:[],items:[],rooms:[],pests:[],barrels:[],ice:[],lamps:[],valves:[],bells:[],spouts:[],covers:[],path:[],start:[2.5,0],goal:null,surge:null,dark:e.dark||0,tip:e.tip,item:e.item,seg:[],endless:e.endless},r=0,i=0,a=null,o=0,s=0,c=0,l=e=>(n.solids.push(e),e),u=e=>n.path.push([r,i,e]);l({k:`w`,x0:-3,x1:0,y:14,h:26}),u();let d=(t,r)=>{for(let i of t.split(/\s+/)){if(!i)continue;let t=i.match(/^([A-Za-z]+?)([-\d.]*)(?:~([\d.]+))?((?::[^:]*)*)$/);if(!t)throw Error(`bad item `+i+` in `+e.name);let[,a,s,l,u]=t,d=J(s,0),f=l===void 0?null:+l,p=u?u.slice(1).split(`:`):[],m=r.x0+d,h=r.k===`r`?r.y+(r.y2-r.y)*d/(r.x1-r.x0):r.y;if(/^[A-Z]$/.test(a)&&ov[a])n.pests.push({k:a,x:m,y:h+(ov[a].fly?.6+J(p[1],0):.02),dir:p[0]===`r`?1:-1});else switch(a){case`b`:for(let e=d;e<=(f??d)+.01;e+=1.1)n.items.push({k:`button`,x:r.x0+e,y:h+.75+J(p[0],0)});break;case`j`:{let e=p[0]||`u`,t=J(p[1],2.6),r=J(p[2],2.8);n.hz.push({k:`steam`,x:m,y:e===`d`?h+t+J(p[5],0):e===`u`?h:h+J(p[5],.6),dir:e,len:t,per:r,on:J(p[3],1.1),ph:J(p[4],0)});break}case`n`:n.hz.push({k:`barn`,x0:m,x1:r.x0+(f??d+1),y:h});break;case`d`:n.hz.push({k:`press`,x:m,w:J(p[0],1.8),y0:h,y1:h+3.1,per:J(p[1],2.6),ph:J(p[2],0)});break;case`g`:n.hz.push({k:`hook`,x:m,y:h+J(p[0],4)+.75,len:J(p[0],4),amp:J(p[1],.9),per:J(p[2],3),ph:J(p[3],0)});break;case`z`:n.hz.push({k:`zapw`,x0:m,x1:r.x0+f,y:h,per:J(p[0],3),on:J(p[1],1.2),ph:J(p[2],0)});break;case`f`:n.zones.push({k:`fan`,x0:m,x1:r.x0+f,y0:h-J(p[3],5),y1:h+J(p[4],9),ax:J(p[0],0),ay:J(p[1],0),per:J(p[2],0),ph:0});break;case`x`:n.ice.push({x:m,y:r.y-r.h,s:n.solids.indexOf(r)});break;case`m`:n.lamps.push({x:m,y:h+J(p[0],2.7)});break;case`v`:n.valves.push({x:m,y:h+2.6});break;case`o`:n.barrels.push({x:m,y:h+.05});break;case`w`:n.items.push({k:`sand`,x:m,y:h+.7});break;case`c`:n.items.push({k:`cog`,x:m,y:h+.8+J(p[0],0),n:o++});break;case`q`:n.items.push({k:`item`,x:m,y:h+.8,it:e.item});break;case`y`:n.items.push({k:p[0],x:m,y:h+.9});break;case`k`:n.bells.push({x:m,y:h,n:c++});break;case`s`:n.spouts.push({x:m,y:h,w:1.5,h:J(p[0],4.5),per:J(p[1],1),on:J(p[2],J(p[1],1)),ph:J(p[3],0)});break;default:throw Error(`what is `+i+` in `+e.name)}}},f=e=>{let t=/([A-Z])([^\s\[]*)(?:\[([^\]]*)\])?/g,c;for(;c=t.exec(e);){let e=c[1],t=c[2].split(`:`),f=e=>J(t[e],void 0),p=null;switch(e){case`F`:p=a=l({k:`f`,x0:r,x1:r+f(0),y:i,h:12,deep:1}),r+=f(0),u();break;case`B`:p=a=l({k:`b`,x0:r,x1:r+f(0),y:i,h:12,v:f(1),deep:1}),r+=f(0),u();break;case`G`:{let e=f(0);if(e>=2.6&&s++%2==0)for(let t=1;t<4;t++)n.items.push({k:`button`,x:r+e*t/4,y:i+1.7+(t===2?.7:0)});r+=e,u();break}case`U`:i+=f(0),u();break;case`D`:i-=f(0),u();break;case`C`:p=l({k:`c`,x0:r,x1:r+f(0),y:i,h:.4}),a=p,r+=f(0),u();break;case`M`:{let e=t[1]||`h`,n=J(t[2],3),o=J(t[3],4),s=J(t[4],0),c=f(0);p=a=l({k:`m`,ax:e,amp:n,per:o,ph:s,x0:e===`c`?r+n:r,x1:(e===`c`?r+n:r)+c,y:i,h:.45}),r+=e===`h`?c+n:e===`c`?c+2*n:c,u();break}case`R`:p=a=l({k:`r`,x0:r,x1:r+f(0),y:i,y2:i+f(1),h:.4,deep:1}),r+=f(0),i+=f(1),u();break;case`S`:n.spouts.push({x:r+f(0)/2,y:i-6,w:1.6,h:6+J(t[1],3),per:J(t[2],1),on:J(t[3],J(t[2],1)),ph:J(t[4],0)}),r+=f(0),u();break;case`T`:p=l({k:t[3]===`c`?`c`:t[3]===`k`?`k`:`f`,x0:a.x0+f(0),x1:a.x0+f(0)+f(2),y:a.y+f(1)*q.tier,h:.5});break;case`J`:p=l({k:`g`,x0:a.x0+f(0),x1:a.x0+f(0)+f(2),y:a.y+f(1),h:.18});break;case`V`:{let e=J(t[0],5);l({k:`g`,x0:r,x1:r+e,y:i,h:.18}),p=l({k:`f`,x0:r-1,x1:r+e+1,y:i-4.4,h:7,deep:1}),n.items.push({k:`cog`,x:r+.9,y:i-4.4+.8,n:o++}),n.spouts.push({x:r+e-1,y:i-4.4,w:1.4,h:5.800000000000001,per:1,on:1,ph:0}),n.covers.push({x0:r,x1:r+e,y0:i-4.4,y1:i-.2}),u(i-4.4-5),r+=e,u(),p={...p,x0:r-e};break}case`H`:{let e=f(0),s=J(t[1],5);l({k:`f`,x0:r,x1:r+s,y:i,h:12,deep:1}),t[2]===`v`?l({k:`w`,x0:r,x1:r+.35,y:i+e-.5,h:e-.5,gate:{v:n.valves.length-1}}):n.covers.push({x0:r,x1:r+s,y0:i,y1:i+e-.5,face:1}),n.items.push({k:`cog`,x:r+s-1.1,y:i+.8,n:o++});for(let e=0;e<2;e++)n.items.push({k:`button`,x:r+1.6+e*1.1,y:i+.75});i+=e,p=a=l({k:`f`,x0:r,x1:r+s,y:i,h:.5}),l({k:`w`,x0:r+s-.05,x1:r+s+.25,y:i-.02,h:e}),r+=s,u();break}case`A`:{let e=a.x0+Math.max(1.2,f(0)),t=a.y+q.tier;l({k:`f`,x0:e,x1:e+1.6,y:t,h:.5}),l({k:`k`,x0:e+1.6,x1:e+3.4,y:t,h:.5}),l({k:`f`,x0:e+3.4,x1:e+6.4,y:t,h:.5}),l({k:`w`,x0:e-.4,x1:e,y:t+3,h:3.5}),l({k:`w`,x0:e+6.4,x1:e+6.8,y:t+3,h:3.5}),l({k:`w`,x0:e-.4,x1:e+6.8,y:t+3.4,h:.5}),n.items.push({k:`cog`,x:e+5.4,y:t+.8,n:o++}),n.covers.push({x0:e,x1:e+6.4,y0:t,y1:t+2.9});break}case`Q`:t[2]!==`n`&&l({k:`g`,x0:a.x0+f(0)-2.6,x1:a.x0+f(0)-.7,y:a.y+f(1)-2.7,h:.18}),p=l({k:`g`,x0:a.x0+f(0),x1:a.x0+f(0)+2.6,y:a.y+f(1),h:.18}),n.items.push({k:`cog`,x:p.x0+1.3,y:p.y+.8,n:o++});break;case`X`:n.surge=n.surge&&!n.surge.x1?{...n.surge,x1:r}:{x0:r,x1:0,v:J(t[0],5.6)};break;default:throw Error(`what is `+c[0])}c[3]&&d(c[3],p)}},p=t=>{let o=t.w,s=n.rooms.length;l({k:`f`,x0:r,x1:r+o,y:i,h:12,deep:1,rm:1});let c=n.solids.at(-1),f=0,p=[];for(let n of t.t){let t=n.match(/^([a-z]?)([\d.]+):([\d.]+)-([\d.]+)((?::[^\[]*)?)(?:\[([^\]]*)\])?$/);if(!t)throw Error(`bad tier `+n+` in `+e.name);let[,a,o,s,c,u,m]=t,h=u?u.slice(1).split(`:`):[];f=Math.max(f,+o);let g=i+o*q.tier,_;p.includes(g)||p.push(g),_=l(a===`m`?{k:`m`,ax:h[0],amp:+h[1],per:+h[2],ph:J(h[3],0),x0:r+ +s,x1:r+ +c,y:g,h:.5}:{k:a||`f`,x0:r+ +s,x1:r+ +c,y:g,h:a===`g`?.18:.5,v:J(h[0],0)}),m&&d(m,_)}let m=(Math.max(f,1)+1)*q.tier+.6;for(let[e,t]of[[r-.6,r],[r+o,r+o+.6]])l({k:`w`,x0:e,x1:t,y:i+m,h:m-3.3,rw:1}),l({k:`w`,x0:e,x1:t,y:i+3.3,h:3.3,gate:{r:s}});l({k:`w`,x0:r-.6,x1:r+o+.6,y:i+m+1,h:1,rw:1}),t.g&&d(t.g,c);let h=(t.hatch||[]).map(e=>{let t=e.match(/^([\d.]+):([\d.]+)([<>])$/);return{x:r+ +t[2],y:i+t[1]*q.tier+.03,dir:t[3]===`>`?1:-1}}),g={id:s,x0:r,x1:r+o,y:i,top:m,levels:p,hatches:h,lift:t.lift??`LR`,leverAt:t.lever?[r+t.lever[0],i+t.lever[1]*q.tier+2.45]:null,waves:(t.waves||``).split(`|`).filter(Boolean),boss:t.boss,hold:t.hold,norival:t.norival,rebar:null};if(t.barrel){let[e,a]=t.barrel.split(`:`);g.rebar={x:r+ +a,y:i+e*q.tier+.05},n.barrels.push(g.rebar)}n.rooms.push(g),n.seg.push([`room`,r,r+o,s]),a=c,r+=o,u()};for(let t of e.s)if(typeof t==`string`){let e=r;f(t),n.seg.push([`run`,e,r])}else p(t);return e.endless||(n.goal=[r-2,i]),l({k:`w`,x0:r,x1:r+3,y:i+14,h:26}),n.end=r,n.start=e.endless?[n.rooms[0].x0+2.6,.02]:[1.6,.02],n.surge&&!n.surge.x1&&(n.surge.x1=r-6),n.ncog=o,n.minY=Math.min(...n.path.map(e=>e[1])),n.maxY=Math.max(...n.path.map(e=>e[1])),n}var gy=[{id:`pump`,name:`Pump House`,folk:`Nan Tibbs`,folkIs:`tortoise`,item:`kettle`,line:`My kettle! Now we can have tea.`},{id:`tunnel`,name:`Tiled Tunnel`,folk:`Otis`,folkIs:`hedgehog`,item:`boat`,line:`My boat! She still floats.`},{id:`ice`,name:`Ice Drain`,folk:`Bram`,folkIs:`mole`,item:`glasses`,line:`My glasses! Oh. It is you two.`},{id:`weir`,name:`Eel Weir`,folk:`Fern`,folkIs:`frog`,item:`umbrella`,line:`My umbrella! I hate getting wet.`},{id:`sluice`,name:`Great Sluice`,folk:`Wink`,folkIs:`newt`,item:`bell`,line:`The lunch bell! It works!`},{id:`works`,name:`Old Works`,folk:`Pip`,folkIs:`dormouse`,item:`lantern`,line:`You two are the best shift ever.`}],_y=[{name:`First Shift`,tip:`bump`,s:[`F16[b7~12] G2 F8[b2~5] U1.4 F8[b3~5] G2.6 F14[b9~11] T4:1:6[P4 b1~4] A20 F13[b2~6] D1.4 F8[P5] G3 F10[k3]`,{w:24,t:[`1:5-19`],hatch:[`1:9<`,`1:15>`],waves:`P|PP`,norival:1,g:`b2~5`},`F9[b3~6] U1.4 F6 U1.4 F6[b2~4] V6 F8[P4] G3 F6 T2:1:3[b1~2] G3 F12[k4]`,{w:24,t:[`1:4-10`,`1:14-20`,`2:7-17`],hatch:[`2:9<`,`2:15>`],waves:`PP|PPP`,g:`w12`},`F8 G2.8 F6[b1~4] U1.4 F6 G3 F8[P5] H2.8:6 F9[b3~6] D2.8 F6 G3.2 F16[b4~10]`]},{name:`Gauge Room`,tip:`kick`,s:[`F12[b5~9] T8:1:5[P2 P4] F10 G3 F12 T2:1:4 T5:2:5[b1~4] Q10:5.4:n G3.2 F9[P6] U2 F6[b1~4] U2 F8[k4]`,{w:26,t:[`1:0-9`,`1:17-26`,`2:7-19`],hatch:[`2:13<`,`2:13>`],lever:[13,0],waves:`PPP|PPPP`,g:`w22`},`F8 D2 F7[P4] D2 F10[b2~7] T3:1:7[P3 P5] G3.4 F7[o4] F9[P5 P7] G3 C3 G2 C3 G2 F9[b2~6 k5]`,`F7 V5 F9[P5] U1.6 F6 G3.4 F8[v5] H2.8:6:v F8[b2~5] D2.8 F6`,{w:26,t:[`1:3-11`,`1:15-23`,`2:0-7`,`2:19-26`,`3:8-18`],hatch:[`3:10<`,`3:16>`,`2:3>`],lever:[13,1],waves:`PPP|PPPP|PPPPP`},`F9[b2~7] G3.4 F6 U1.4 F7 G3 F14[b3~9]`]},{name:`Boiler Breath`,tip:`steam`,s:[`F14[b3~6 j9] F9[j3 b5~7] G3 F8[j4:u:2.6:2.4:1:.4] U1.4 F9[P5] G3.2 F12[j3 j7:u:2.6:2.8:1.1:.5 b4~6] A12 F18[k15]`,{w:25,t:[`1:4-12`,`1:15-23`,`2:8-19`],hatch:[`2:10<`,`2:17>`],g:`j13.5:u:2.6:4:1.2`,lever:[2,0],waves:`PPP|HPP|HHP`},`F8 G3 F13[j4:d:3:2.6:1.2 j8:d:3:2.6:1.2:.5 b2~11] G2.8 J1:2.4:3[b0~2] F9[H6] U2 F7[j3] U2 F8[H5] Q2:5.6 G3.6 F9[k5]`,{w:24,t:[`1:0-7`,`1:10-14`,`1:17-24`,`2:3-11`,`2:13-21`,`3:8-16[w4]`],hatch:[`3:9<`,`3:15>`],lever:[12,1],waves:`HHP|PPPP|HHHP`},`F8 D2 F12[j2 j5:u:2.6:2.8:1.1:.33 j8:u:2.6:2.8:1.1:.66 b3~7] V6 F6 G3.6 F7[P4] D2 F16[b4~10]`]},{name:`Kettle Stairs`,tip:`cogs`,item:`kettle`,s:[`F10[b4~7] U2.4 F6[P4] U2.4 F6[b1~4] U2.4 F7[H4] G3 F6 U2.4 F6[b1~4] G3.2 F8[k4] T1:1:4 T4.5:2:4[b0~3] J7.5:8.2:3[q1.5]`,{w:22,t:[`1:3-9`,`1:13-19`,`2:0-6`,`2:16-22`,`2:9-13`,`3:5-17`],hatch:[`3:7<`,`3:15>`],lever:[11,1],waves:`PHP|HHPP|PPPHH`},`F6 D2.4 F5[P3] D2.4 F5[j2] D2.4 F6[b1~4] V5 F6 G3.4 M3:v:3:4 G2.6 U2.4 F7[P4] M3:h:3:4 F8[k3 b4~6]`,`F6 A1 F9[P7] U2.4 F5 U2.4 F5[j2] U2.4 F5[b1~3] H2.8:5 F5 G3 M2.6:v:3:3.6 G2.6 F8`,{w:24,t:[`1:6-18`,`2:2-8`,`2:16-22`,`3:0-4`,`3:9-15`,`3:20-24`],hatch:[`3:2>`,`3:22<`,`3:12>`],lever:[12,0],waves:`PPH|HHHP|PPPHHP`,g:`w3`},`F7 D2.4 F6[b1~4] D2.4 F6[P4] D2.4 F16[b3~10]`]},{name:`Burst Main`,tip:`chase`,s:[`F12[b5~9] G3 F8[P5] U1.4 F9[j4] V5 F8[k4]`,{w:24,t:[`1:2-10`,`1:14-22`,`2:6-18`],hatch:[`2:8<`,`2:16>`],lever:[12,0],waves:`PPPP|HHPP`,g:`w20`},`F9[k3 b5~7] X5.2 F10[b2~8] G2.6 F7 U1.4 F6[b1~4] G3 F8 D1.4 F7[b2~5] G2.8 F6 T1:1:4[b0~3] G3 F9[n5] U2 F6 G3 F6[b1~4] D2 F8[n4] G3.2 F6 C3 C3 C3 F6[b1~4] U1.4 F5 U1.4 F5 G3.2 F8[P6] D2.8 F9[b2~7] G3 F6 Q1:5.2 F9[n4] G2.8 F5 G2.8 F5[b1~3] G2.8 F5 U2 F7 D2 F6[n3] G3.4 F7[b1~5] C3 G2 C3 G2 F8 X`,`F8[k4] H2.8:6 F6 D2.8 F14[b3~9]`]},{name:`Old Clamp`,tip:`boss1`,s:[`F12[b4~8] U1.4 F6[P4] G3 F8[H5] A1 G3 F7 V5 F7[k3 w5]`,{w:22,t:[`1:4-18`,`2:0-5`,`2:17-22`],hatch:[`2:3>`,`2:19<`],lever:[11,0],waves:`PPPP|HPHP`,norival:1},`F6 U1.4 F6 H2.8:6 F6 D2.8 D1.4 F9[k3 w6]`,{w:26,t:[`1:5-21`,`2:0-4[y2:boots]`,`2:22-26[w2]`],hatch:[`2:2>`,`2:24<`],boss:`clamp:1:14`},`F20[b4~14]`]},{name:`Moving Tiles`,tip:`move`,s:[`F11[b4~7] M3:h:4:4 F7[P4] M3:v:3.2:4 G2 U2.8 F8[b2~5] G2.6 M3:h:5:5[b0~2] F6 D2.8 F9[E5] A1 F6 G3 M2.6:c:2:5 F9[k5]`,{w:26,t:[`1:0-7`,`1:19-26`,`m1:9-13:h:4:6`,`2:5-21`],hatch:[`2:7<`,`2:19>`],lever:[3,0],waves:`EPE|PEEP`},`F7 M3:v:-3:4:.5 G2 F6 M2.6:h:4:4 M2.6:h:4:4:.5 F8[E5 b1~3] V5 F7[P5] U2 M3:c:2.2:6 U2 F8[E5] Q3:5.5 M3:v:3:3.4 G2.4 U2 F7[k4]`,{w:24,t:[`1:3-10`,`1:14-21`,`m2:9-12:h:3:5`,`2:0-6`,`2:18-24`,`3:7-17`],hatch:[`3:9<`,`3:15>`,`2:2>`],lever:[12,1],waves:`EEP|PPEE|EEEPP`,g:`w2`},`F7 D2 M3:h:6:5 D2 F7[b1~5] M2.4:v:3:3 G2.6 M2.4:v:3:3:.5 G2.6 F15[b3~9]`]},{name:`Belt Line`,tip:`belt`,s:[`F9[b4~7] B12:3[b2~9] G3 F6 B12:-3[P8 b2~9] U1.4 F7[E5] G3 B9:4 G4.6 F8 A1 F7 B14:-3.5[j5 j10:u:2.6:2.8:1.1:.5] F8[k4]`,{w:26,t:[`b1:4-12:2.5`,`b1:14-22:-2.5`,`2:0-7`,`2:19-26`,`2:10-16`],hatch:[`2:2>`,`2:24<`],lever:[13,0],waves:`PPE|EEPH|PEEP`},`F6 B9:4[o3 P7] G3.4 B9:4[P5 P7] G3.2 F6[v3] U1.6 B12:-4[n5 b7~10] H2.8:6:v F6[b1~4] D2.8 B12:3[d6 b1~4] F6 V5 F6[k2]`,{w:24,t:[`1:0-8`,`1:16-24`,`b1:10-14:3`,`b2:5-19:-3`,`3:0-6`,`3:18-24`],hatch:[`3:3>`,`3:21<`],lever:[12,0],waves:`EEE|SPP|SEEPP`,g:`w22`},`F6 B10:-4[E7] B10:4[j5] G4.8 F7 B12:3.5[d4 d8:1.8:2.6:.5] F14[b2~8]`]},{name:`Lamps Out`,tip:`dark`,dark:1,s:[`F11[m6 b3~8] G2.8 F9[m4 E7] U1.6 F7[m3] G3 F8[m4 P6] T1:1:5 F10[m5 b2~8] V6 F8[m4 k6]`,{w:24,t:[`1:4-11[m3]`,`1:13-20[m4]`,`2:7-17[m5]`],hatch:[`2:9<`,`2:15>`],lever:[2,0],waves:`PLP|ELPE`,g:`m12`},`F7[m3] D2 F6[L4] M3:h:4:4.4 F7[m3 n5] D2 F9[m2 L6] G3 C3 G2 F8[m4 L6] U2 F6[m3] A0 F8[m7] G3.2 M3:v:3:4 G2 U2.6 F8[m4 k5]`,{w:25,t:[`1:0-6[m3]`,`1:9-16[m3]`,`1:19-25[m3]`,`2:4-11`,`2:14-21`,`3:8-17[m4]`],hatch:[`3:10<`,`3:15>`,`2:6>`],lever:[12.5,0],waves:`LEP|LLPP|EELSP`,g:`w22`},`F7[m4] G3 F7[L5] D2.6 F8[m2 E6] M3:h:5:4.6 F6[m3] H2.8:5 F6[m2] G3.4 F15[m4 m10 b3~10]`]},{name:`Two Lines`,tip:`steal`,item:`boat`,s:[`F10[b4~7] T6:1:16[P3 E8 P12 b1~14] F18[P8 E14 b2~12] G3 F6 U1.4 F7[N5] G3 F10 T0:1:9[b1~7] T4:2:5[P2] J9.5:7:2.6[q1.3] F7 V5 F7[k3]`,{w:26,t:[`1:2-24`,`2:0-8`,`2:11-15`,`2:18-26`],hatch:[`2:2>`,`2:24<`],lever:[1,0],waves:`PNP|EENP|NNEEP`},`F7 M3:h:4:4 F9[N6 b1~5] T1:1:6[P4] G3.4 B10:3[E7] G3.4 F6 U1.6 F8 T1:1:5[N3] A7 F13[k10]`,`F6 U2 M3:v:3:3.6 G2 F7[S5] M3:c:2.4:5 F9[o3] F8[S4 S6] H2.8:5 F6 D2.8 F7`,{w:24,t:[`1:0-5`,`1:8-16`,`1:19-24`,`b2:3-10:2.5`,`b2:14-21:-2.5`,`3:7-17`],hatch:[`3:9<`,`3:15>`],lever:[12,1],waves:`SPE|NNSS|EESSN`,barrel:`0:4`,g:`w21`},`F7 G3.4 M3:h:5:4 F6 D1.4 F7[E5] D2 F14[b2~9]`]},{name:`Last Train`,tip:`chase`,s:[`F11[b4~8] B8:4 G4 F7[E5] U1.4 F8 A0 F6 M3:h:4:4 F8[k4]`,{w:25,t:[`b1:3-11:2.5`,`b1:14-22:2.5`,`2:7-18`],hatch:[`2:9<`,`2:16>`],lever:[12.5,0],waves:`EEPP|SEEN`,g:`w23`},`F9[k3] X5.6 B12:3[b2~10] G4 F6[b1~4] U1.6 F6 G3 B8:2 G3.6 F7[n4] D1.6 F7 C3 G2 C3 G2 F7[b1~5] G3 M3:v:1.4:2.4 G2 F8[E6] U2 F6 T1:1:4[b0~3] G3.4 F7 D2 B12:4[n6 b8~11] G4.6 F6 U1.6 F5 U1.6 F5[b1~4] G3.4 C3 G2.4 C3 G2.4 F6 D3.2 F9[P7 b2~5] G3 F6[n3] G3 B9:3 G4.4 F6 M2.6:v:1.4:2.4 G2 F7[b1~5] G3.4 F6[n3] G3.2 F8 X`,`F8[k4] V5 F5 H2.8:5 F6 D2.8 F13[b3~9]`]},{name:`The Knot`,tip:`boss2`,s:[`F10[b4~7] M3:h:4:4 F7[E5] U1.6 F7 V5 F6 M3:v:3:4 G2 U2.6 F8[N6] A0 F8[k7]`,{w:24,t:[`1:0-8`,`1:16-24`,`2:5-19`,`m1:10-13:v:1.4:4`],hatch:[`2:7<`,`2:17>`],lever:[12,0],waves:`EEE|SNEE`,norival:1},`F7 D2.6 F6 H2.8:6 F6 D2.8 F9[k3 w6]`,{w:24,t:[`1:0-9`,`1:15-24`,`2:0-6`,`2:18-24`,`2:10-14[w2]`],hatch:[`2:12>`],boss:`knot:1:12`},`F20[b4~14]`]},{name:`Cold Breath`,tip:`wind`,s:[`F11[b4~7] F10[f0~14:16:0 b1~8] G6 F8[P5] U1.6 F8 G3 F7[f0~11:-11:0 b2~5] G3 F8[I5] A0 F8[f3~5:0:95:0:0:7] U5.4 F8[b1~5 k5]`,{w:25,t:[`1:4-11`,`1:14-21`,`2:8-17`],hatch:[`2:10<`,`2:15>`],g:`f0~3:0:80:0:0:5 f22~25:0:80:0:0:5`,lever:[12.5,0],waves:`PIP|IIPH`},`F7 G3 F6[f0~10:15:0] G5.8 F7[H5] D2 F6 V5 F8[P5] F6[f2~5:0:95:0:0:6] U4.6 F6 Q2:5.6 G3 F7[f0~10:18:0] G6.4 F8[I5 k3]`,{w:24,t:[`1:0-7`,`1:17-24`,`2:4-10`,`2:14-20`,`3:0-5`,`3:19-24`,`3:9-15`],hatch:[`3:2>`,`3:22<`,`3:12>`],g:`f10.5~13.5:0:80:4:0:6 w3`,lever:[12,2],waves:`IIP|HHII|PIIHP`},`F7 D3 F7[f0~9:-11:0 P5] G2.8 F7[f3~9:15:0] G5.6 F8 D2 F14[b2~9]`]},{name:`Hanging Teeth`,tip:`icicle`,s:[`F10[b4~7] T6:1:8[x2 x4 x6] F14[P9] G3 F8 T1:1:6[x2 x4] F9[S6] U1.6 F7 G3 F9 T1:1:7[x2 x4 x6 P3] V5 F8[k5]`,{w:26,t:[`1:3-12[x3 x6]`,`1:14-23[x3 x6]`,`2:8-18[x3 x7]`],hatch:[`2:10<`,`2:16>`],lever:[1.5,0],waves:`SPS|IIPS`},`F7 T1:1:5[x1 x3] F8[S5] D1.6 F7 G3.2 F9[I6] T1:1:7[x2 x4 x6] U1.4 F6[v3] U1.4 F7 H2.8:6:v F6 G3.4 F8[f0~11:14:0] G5.4 F8[k4] `,`F6 A0 F9 T1:1:6[x2 x4 S3] F10[S4 S7] G3.4 F8`,{w:24,t:[`1:0-6[x3]`,`1:9-15[x2 x4]`,`1:18-24[x3]`,`2:4-11[x2 x5]`,`2:13-20[x2 x5]`,`3:8-16`],hatch:[`3:9<`,`3:15>`],lever:[7.5,0],waves:`SSP|IISS|SSSIH`,g:`w22`},`F7 G3.2 F7[H5] D2.8 F8 T1:1:6[x2 x4] F15[b3~9]`]},{name:`Thin Floors`,tip:`thin`,s:[`F10[b4~7] C4 G2 C4 G2 F6[P4] C3 U1.4 C3 U1.4 C3 F7[I5] C3 G2.6 C3 G2.6 C3 G2 F7 V5 F8[k5]`,{w:24,t:[`1:3-9`,`1:15-21`,`c1:10.5-13.5`,`2:0-6`,`2:18-24`,`c2:8-11`,`c2:13-16`],hatch:[`2:2>`,`2:22<`],lever:[12,0],waves:`PPI|HHIP|IISP`},`F6 C3 G2.4 C2.4 G2.4 C2.4 G2.4 C2.4 G2 F6[I4] D2.8 C4[P3] C4 F6[j3] G3 C3 M3:h:4:4.4 C3 U1.6 C3 G2.6 F7[H5] A0 F9[k8]`,`F5 C3 G3 C3[b0~2] G3 C3 G3 F6 U2 C4 C4 F6[f0~8:14:0] G5.6 C4 G2 F7[S5] H2.8:5 F6 D2.8 F6`,{w:25,t:[`c1:4-7`,`c1:9-12`,`c1:13-16`,`c1:18-21`,`1:0-2.6`,`1:22.4-25`,`2:3-10[x3]`,`2:15-22[x4]`,`3:8-17`],hatch:[`3:10<`,`3:15>`],lever:[12.5,0],waves:`IIP|SSHH|IIISH`,g:`w23`},`F7 C3 G2.8 C3 G2.8 C3 D2 F7[I5] C4 C4 F13[b2~8]`]},{name:`Fan Stair`,tip:`fan`,item:`glasses`,s:[`F10[b4~7] F6[f1~4:0:95:0:0:6] U4.8 F6 F6[f1~4:0:95:0:0:6] U4.8 F7[P5] G3 F6[f0~8:-11:0] G2.6 F6 T1:1:4 J6:6.2:3[q1.5] F7 V5 F7[k4]`,{w:24,t:[`1:5-19`,`2:2-9`,`2:15-22`,`3:7-17`],hatch:[`3:9<`,`3:15>`],g:`f0~2.6:0:80:0:0:9 f21.4~24:0:80:0:0:9`,lever:[12,0],waves:`FPF|IFFP`},`F6[f0~10:0:26:0:2:8] G6 F6[f0~10:0:26:0:2:8] G6 F6[F4] D4 F7[I5] D4 F7 A0 F9[f6~9:0:95:3.4:0:6 F3] U4.6 F6[P4] G3 F7[f0~11:17:0] G6 F8[k4]`,`F6 U2.4 F6[f2~5:0:95:3:0:8] U6 F7[F5] D3 F6 G3 H2.8:5 F5 F5[f0~7:-11:0] G2.6 F8`,{w:25,t:[`1:0-5`,`1:8-17[x4]`,`1:20-25`,`2:4-10`,`2:15-21`,`3:0-6`,`3:9-16`,`3:19-25`],hatch:[`3:2>`,`3:23<`,`3:12>`],g:`f5.6~7.6:0:80:4:0:9 f17.4~19.4:0:80:4:0:9 w12`,lever:[12.5,1],waves:`FFI|IISF|FFHSI`},`F7[f3~12:18:0] G6.4 F7 D3 F7[F5] D3 F14[b2~9]`]},{name:`White Rush`,tip:`chase`,s:[`F10[b4~7] C3 G2 C3 F7[I5] F6[f2~5:0:95:0:0:6] U4.4 F8 A0 F7[k4]`,{w:24,t:[`1:2-9[x3]`,`1:15-22[x4]`,`2:7-17`],hatch:[`2:9<`,`2:15>`],lever:[12,0],waves:`IIPF|SSIH`,g:`w12`},`F9[k3] X5.8 F10[b2~8] C3 C3 G2.4 F7[f0~10:15:0] G5.4 F6 D2 F7[n4] G3 C3 G2.2 C3 G2.2 F6[b1~4] U1.6 F6 U1.6 F6 G3.2 F7[f0~11:16:0] G6 F7[b1~5] D3.2 F8[n4] T1:1:5[b1~4] G3.2 C3 C3 C3 G2.6 F6[f1~4:0:95:0:0:5] U3.8 F7[b1~5] G3.4 F6[n3] D1.8 F7 G3.2 F7[f0~10:17:0] G6.2 F6 C3 G2.4 C3 G2.4 C3 G2.4 F6[b1~4] D2 F8[n3 n6] G3.4 F8 X`,`F8[k4] V5 F6 H2.8:5 F6 D2.8 F13[b3~9]`]},{name:`Madam Frost`,tip:`boss3`,s:[`F10[b4~7] F6[f0~9:15:0] G5.4 F8[I5] C3 G2 C3 F7 V5 F6 A0 F9[k8]`,{w:24,t:[`1:3-10[x2 x5]`,`1:14-21[x2 x5]`,`2:8-16`],hatch:[`2:10<`,`2:14>`],lever:[12,0],waves:`SSS|IISF`,norival:1},`F7 H2.8:6 F6 D2.8 F9[k3 w6]`,{w:26,t:[`1:3-11[x1.5 x4 x6.5]`,`1:15-23[x1.5 x4 x6.5]`,`2:10-16[w3]`],hatch:[`2:12<`,`2:14>`],boss:`frost:0:19`},`F20[b4~14]`]},{name:`Live Water`,tip:`live`,s:[`F10[b4~7] F9[z2~7:3:1.2 b2~6] F6 G3 F10[z1~9:3.4:1.2 P6] U1.6 F7[Z5] G3.2 F12[z1~5:3:1.2 z6~11:3:1.2:.5] T1:1:3[b0~2] V5 F8[k5]`,{w:26,t:[`1:3-11`,`1:15-23`,`2:8-18`],hatch:[`2:10<`,`2:16>`],g:`z8~18:4.4:1.3`,lever:[2,0],waves:`ZPZ|EZZP`},`F7 M3:h:4:4 F12[z1~11:3.6:1.4] J3:1.6:2.4 J7:1.6:2.4 F6[v3] D2 F9[Z6 z2~6:3:1.1] H2.8:6:v F6 G3.6 B10:-3[z3~8:3:1.1] F7 U2 F7[Z5] Q2:5.6 F8[k5]`,{w:24,t:[`1:0-6`,`1:9-15`,`1:18-24`,`2:3-11`,`2:13-21`,`3:7-17`],hatch:[`3:9<`,`3:15>`],g:`z1~23:5.2:1.4 w22`,lever:[12,1],waves:`ZZE|SZZN|ZZEEZ`},`F7 G3.4 F14[z1~13:3.2:1.2] J2:1.8:2 J6:2.4:2 J10:1.8:2 F6 D2 F14[b3~9]`]},{name:`Basket Lifts`,tip:`lift`,s:[`F10[b4~7] M2.4:v:5:4.4 G2 U5 F7[P5] M2.4:v:-5:4.4 G2 D5 F7[Z5] M2.4:c:2.6:5 M2.4:c:2.6:5:.5 U1 F8[b2~5] A0 F8[k7]`,{w:25,t:[`m1:2-5:v:3:5`,`m1:20-23:v:3:5:.5`,`1:5-19.6`,`2:6-19`,`3:9-16[w3]`],hatch:[`3:10<`,`3:15>`,`2:7<`],lever:[12.5,0],waves:`EFZ|HHZP|FFZZ`},`F7 M2.4:h:5:3.8 U1.4 M2.4:h:5:3.8:.5 U1.4 F6[N4] M2.4:v:4:3 G2.4 M2.4:v:4:3:.33 G2.4 M2.4:v:4:3:.66 G2.4 U3 F8[E5] V5 F6 G3 M2.4:c:2.2:3.6 F8[k5]`,`F6 D3 M3:h:7:5[Z1] F7 T1:1:5[b1~4] M2.2:c:3:4.4 U2 F6[F4] H2.8:5 F6 M2.4:v:-6:4 G2 D6 F8`,{w:24,t:[`1:0-5`,`m1:7-9.4:v:2.8:4`,`m1:14.6-17:v:2.8:4:.5`,`1:19-24`,`2:3-8`,`2:16-21`,`2:10-14`,`3:6-18`],hatch:[`3:8<`,`3:16>`,`2:12>`],lever:[12,0],waves:`ZZF|EENN|ZZHHF`,g:`w2`},`F7 M2.4:h:6:4 D1.6 M2.4:h:6:4:.5 F7[N5] D2 F14[b2~9]`]},{name:`Spout Row`,tip:`spout`,s:[`F10[b4~7] S4:4 U3.6 F7[P5] S4:3 S4:4:3.2:1.8 F7[b1~5] D3.6 F7[E5] S4.4:5:3:1.8 U4.4 F8[H5] G3 F6 V5 F7[k4]`,{w:26,t:[`1:4-11`,`1:15-22`,`2:0-8`,`2:18-26`,`3:9-17`],hatch:[`3:10<`,`3:16>`],g:`s13:6.5:3.4:1.8`,lever:[2,0],waves:`EUE|UUPH`},`F7 S3.6:2:3:1.7 S3.6:3.4:3:1.7:.33 S3.6:4.8:3:1.7:.66 U4.6 F7[U5] G3.4 F9[j4 b1~3] F6 S4:-1 D2 F8[U5] S4:4 U3.8 F7 A0 F9[k8]`,{w:24,t:[`1:0-7`,`1:17-24`,`2:4-20`,`3:0-6`,`3:18-24`,`3:10-14`],hatch:[`3:2>`,`3:22<`],g:`s9:4:3.6:1.8 s15:4:3.6:1.8:.5 w12`,lever:[12,0],waves:`UUE|SUZN|UUUZZ`},`F7 S4:3 S4:5:3:1.7 S4:3 U2.6 F6[E4] H2.8:5 F6 D2.8 S4.4:2:3:1.7 D2 F14[b2~9]`]},{name:`Night Nets`,tip:`mix`,dark:.6,item:`umbrella`,s:[`F10[b4~7 m6] J11:2.2:4[P2] J16:4.4:4[b0~3] J21:6.6:3[q1.5] F20[E8 Z14 m4 m12] G3.4 F7[m3] M3:h:4:4 F8[N5 m4] D2 F9[z2~7:3:1.2 m1] F10[k9 m4] A2`,{w:26,t:[`g1:3-9`,`1:10-16[m3]`,`g1:17-23`,`2:6-20[m7]`,`g3:4-10`,`g3:16-22`,`3:11-15`],hatch:[`3:12<`,`3:14>`,`2:8<`],lever:[1.6,0],waves:`LEE|NNZL|TEEL`},`F7[m3] S4:4 U3.4 F7[T5 m2] G3.4 F7[m3] J1:2.3:4[N2] V5 F6[m3] M2.4:v:4:3.4 G2 U3 F8[L5 m3] D3 B9:-3[E6] G3 F9[k5 m3]`,`F6[m3] U1.6 F9[T7 m4] T1:1:6 G3.4 F7[S5 m3] M2.6:c:2.4:4.4 H2.8:5 F6[m2] D2.8 F8[m3]`,{w:25,t:[`1:4-10[m3]`,`1:15-21[m3]`,`g2:0-5`,`2:7-18[m2 m9]`,`g2:20-25`,`g3:3-9`,`3:10-15`,`g3:16-22`],hatch:[`3:11<`,`3:14>`],g:`z9~16:4:1.3 w2`,lever:[12.5,1],waves:`TZN|LLSSE|TTZZNN`},`F7[m3] G3.4 F6[m3] S4:3 D1.6 F7[E5 m2] D2 F14[b2~9 m4 m10]`]},{name:`Stampede`,tip:`chase`,s:[`F10[b4~7] S4:4 U3.4 F7[Z5] M2.6:h:4:3.6 F7 V5 F7[k4]`,{w:25,t:[`1:0-7`,`1:18-25`,`2:5-20`,`3:10-15[w2.5]`],hatch:[`2:7<`,`2:18>`],g:`s12.5:3.4:3.4:1.7`,lever:[2,0],waves:`EEEE|EZEZE`},`F9[k3] X6 F9[b2~7] G3.4 F7[z2~5:2.6:.9] U1.6 F6 S4:2 F7[b1~5] G3.4 F6 T1:1:4[b0~3] D1.6 F7[n4] M3:h:2.4:2.4 F7 G3.2 B9:3[b1~7] G4.4 F6[n3] S4:3.4 U3 F7[b1~5] G3.4 F6[z1~4:2.6:.9:.4] D3 F8[n3 n6] G3.4 C3 G2.4 C3 G2.4 F6 U1.6 F6[b1~4] G3.6 F7 S4:2.4 S4:2.4 F6[b1~4] D1.6 B10:-2[b1~8] G3 F6 M2.6:v:1.4:2.2 G2 F7[n4] G3.6 F6[b1~4] G3.6 F7[E6] G3.4 F8 X`,`F8[k4] A0 F7 H2.8:5 F6 D2.8 F13[b3~9]`]},{name:`Twin Volts`,tip:`boss4`,s:[`F10[b4~7] F9[z2~7:3:1.2] G3.4 F7[Z5] S4:4 U3.4 F7 V5 F6 A0 F9[k8]`,{w:24,t:[`1:0-8`,`1:16-24`,`2:5-19`,`3:0-4`,`3:20-24`],hatch:[`3:2>`,`3:22<`],g:`s12:3.6:3.4:1.7`,lever:[2,0],waves:`ZZZ|EEZZ`,norival:1},`F7 H2.8:6 F6 D2.8 F9[k3 w6]`,{w:28,t:[`1:4-24`,`2:0-3.4[y1.6:brolly]`,`2:24.6-28[w2]`],hatch:[`2:1.6>`,`2:26.4<`],boss:`volt:1:7`},`F20[b4~14]`]},{name:`The Presses`,tip:`press`,s:[`F11[b4~7 d9] F9[d4 b5~7] G3 F12[d3 d6:1.8:2.6:.33 d9:1.8:2.6:.66] U1.6 F7[S5] G3.4 F10[d5:3 b6~9] A8 F16[T12 k14]`,{w:26,t:[`1:3-10`,`1:16-23`,`2:7-19`,`3:0-5`,`3:21-26`],hatch:[`3:2>`,`3:24<`],g:`d13:3:4.4`,lever:[2,0],waves:`SSP|RRP|SRTE`},`F7 M3:h:4:3.8 F9[d3 R7] D2 B12:-3[d4 d8:1.8:2.6:.5] G3.4 F8[v4 U6] U1.6 F7[d4:2.4:2] H2.8:6:v F7 V5 F9[d5 k7]`,{w:25,t:[`1:0-6`,`1:8-17`,`1:19-25`,`2:4-11`,`2:14-21`,`3:8-17`],hatch:[`3:9<`,`3:16>`,`2:5>`],lever:[12.5,0],waves:`RRU|SSRR|TRRSU`,g:`w2`},`F7 G3.6 F15[d2 d5:1.8:2.2:.25 d8:1.8:2.2:.5 d11:1.8:2.2:.75] D2 F14[b2~9]`]},{name:`Counterweights`,tip:`hook`,s:[`F10[b4~7] F9[g5:4:.9:3] G3 F8[g4:4:1:2.6] U2 F7[R5] M2.6:v:4:3.6 G2 U3.6 F8[g4:5:.8:3] G3.4 F7 V5 F7[k4]`,{w:26,t:[`m1:3-7:v:2.4:4.4`,`m1:19-23:v:2.4:4.4:.5`,`1:8.2-17.8`,`2:0-8`,`2:18-26`,`3:7-19`],hatch:[`3:9<`,`3:17>`],g:`g13:3:1:3`,lever:[1.4,0],waves:`RSR|UUSE`},`F6 G4 F6[g3:4:1:2.4] G4 F7[U5] D3 M2.4:c:2.6:4 F9[g3:4:1:2.6 g7:4:1:2.6:.5] U1.8 F7[T5] M2.4:v:4:3 G2.4 M2.4:v:4:3:.5 G2 U3 F8[k5]`,`F6 A0 F9[R7] G4 F6 F10[g3:5:1:2.8 g7:5:1:2.8:.5 b1~8] D3 M2.6:h:6:4 F7[S5] H2.8:5 F6 D2.8 F7`,{w:24,t:[`1:4-20`,`2:0-5`,`2:8-16`,`2:19-24`,`m3:5-7.6:h:2:4`,`3:10-14`,`m3:14.4-17:h:2:4:.5`],hatch:[`3:12<`,`3:12>`,`2:2>`,`2:22<`],g:`w1.4`,lever:[12,0],waves:`RRE|TUUS|RRSSUU`},`F7 G4 F6[g3:4:1:2.4] G4.2 F6 D3 F15[b3~9]`]},{name:`Everything Leaks`,tip:`mix`,item:`bell`,s:[`F10[b4~7] S4:4 U3.6 F9[j3 j6:u:2.6:2.8:1.1:.5] B10:-3[R7] G4 F8[f0~12:15:0] G5.8 F7[I5] T1:1:5[x1 x3] F8 J3:2.6:3 J6:5.2:3[q1.5] F6 A0 F9[k8]`,{w:25,t:[`b1:3-11:2.5`,`b1:14-22:-2.5`,`2:8-17[x3 x6]`,`3:0-6`,`3:19-25`],hatch:[`3:2>`,`3:23<`],g:`j12.5:u:2.6:3.4:1.2`,lever:[1.6,0],waves:`ISE|ZURP|SSNNU`},`F7 C3 G2.6 C3 G2.6 F7[z1~6:3:1.2] D2 F8[g4:4:1:2.6] M3:c:1.8:4.6 U2 F8[d4 T7] G4 F7[f2~5:0:95:3:0:6] U4.8 F6[F4] V5 F8[k4]`,`F6 S4:2:3:1.7 B9:3[d5] G4.6 F7[S5] D3 C3 C3 F6[j3] H2.8:5 F6 D2.8 F7`,{w:24,t:[`1:0-6[x3]`,`1:9-15`,`1:18-24[x3]`,`b2:4-11:2`,`b2:13-20:-2`,`3:7-17`],hatch:[`3:9<`,`3:15>`,`2:5<`],g:`s7.5:4:3.6:1.7 s16.5:4:3.6:1.7:.5 w2`,lever:[12,1],waves:`RTZ|SSEE|UUIIR|TNRSZ`},`F7 G4 F6[d3] G4 F7[g3:4:1:2.6] D3 F14[b2~9]`]},{name:`Gauntlet`,tip:`rooms`,s:[`F10[b4~7] G4 F7[U5] F9[d3 d6:1.8:2.4:.5] V5 F7[k4]`,{w:24,t:[`1:3-10`,`1:14-21`,`2:7-17`],hatch:[`2:9<`,`2:15>`],lever:[12,0],waves:`RRRR|SSUU`},`F7[w4] S4:4 U3.4 F7 A0 F9[k8]`,{w:25,t:[`1:0-7`,`1:18-25`,`2:5-20`,`3:0-4`,`3:21-25`],hatch:[`3:2>`,`3:23<`],g:`z8~17:4:1.3`,lever:[2,1],waves:`ZZEE|TTRR|EZEZE`},`F7[w4] C3 G2.6 C3 G2.6 C3 F8 H2.8:5 F6 D2.8 F7[k4]`,{w:24,t:[`b1:2-10:3`,`b1:14-22:-3`,`2:0-6`,`2:9-15[x3]`,`2:18-24`,`3:5-10`,`3:14-19`],hatch:[`3:7<`,`3:17>`,`2:12>`],g:`s12:3.6:3.4:1.6`,lever:[12,1],waves:`SSSS|IIUU|NNRRSS`},`F7[w4] M3:v:4:3 G2.4 U3.4 F7[g4:4:1:2.4] G4 F8[k4]`,{w:26,t:[`1:4-11`,`1:15-22`,`2:0-7`,`2:10-16`,`2:19-26`,`3:5-21`],hatch:[`3:7<`,`3:19>`,`2:13<`],lever:[13,0],waves:`TRSU|ZZIIE|FFUURR|SSTTRRUU`,g:`w2`},`F7 G4 F7[b1~5] D3.4 F14[b2~9]`]},{name:`Sluice Breaks`,tip:`chase`,s:[`F10[b4~7] F9[d5] M2.6:c:2.4:4 F7[R5] V5 F7[k4]`,{w:25,t:[`1:3-22`,`2:0-7`,`2:10-15`,`2:18-25`],hatch:[`2:2>`,`2:23<`,`2:12>`],lever:[1.6,0],waves:`RUSE|SSRRU`,g:`w23.5`},`F9[k3] X6.1 F8[b2~6] G4 F7[d4:1.8:2] G3.4 F6 U2 F6[b1~4] C3 G2.4 C3 G2.4 F6[n3] D2 B9:3[b1~7] G4.8 F6 S4:3 U2.8 F6[b1~4] G3.6 F7[g4:4:.9:2] D2.8 F7[n2 n5] G3.6 F7[f0~11:16:0] G6 F7[b1~5] U1.6 F5 U1.6 F5 G3.6 C3 G2.8 C3 G2.8 C3 G2.8 F6[b1~4] D3.2 F8[d4:1.8:2:.5] M3:h:2.4:2.2 F6[n3] G3.8 F7[z2~5:2.4:.8] U2 F6 T1:1:4[b0~3] G4 F6 S4:2 S4:2 F7[b1~5] D2 B9:-2[n4] G3.4 F6 G4 F6[b1~4] G4 F6 G4.2 F8 X`,`F8[k4] A0 F7 H2.8:5 F6 D2.8 F13[b3~9]`]},{name:`Baron Bung`,tip:`boss5`,s:[`F10[b4~7] G4 F7[R5] F9[d3 d6:1.8:2.4:.5] U1.6 F7 V5 F6 A0 F9[k8]`,{w:25,t:[`1:4-21`,`2:0-6`,`2:9-16`,`2:19-25`,`3:6-19`],hatch:[`3:8<`,`3:17>`],lever:[1.6,0],waves:`RRSS|TTUUE`,norival:1},`F7 S4:4 U3.4 F6 H2.8:6 F6 D2.8 F9[k3 w6]`,{w:28,t:[`1:5-23`,`2:0-4.4[y2:tea]`,`2:23.6-28[w2]`],hatch:[`2:2>`,`2:26<`],lever:[2,0],barrel:`1:20`,boss:`bung:1:16`},`F24[b4~18]`]},{name:`Overtime`,tip:`mix`,s:[`F8 G4.4 F5[U4] G4.4 C3 G3 C3 G3 F6[d3:1.8:2] U2.6 F5[S4] G4 M2.2:c:3:3.4 F6[R4] V5 F6[k3]`,{w:24,t:[`1:3-9`,`1:15-21`,`2:8-16`,`3:0-6`,`3:18-24`],hatch:[`3:2>`,`3:22<`],lever:[12,0],waves:`UUSS|RRTT|ZZEESS`},`F6 S4:4:2.8:1.4 S4:6:2.8:1.5:.45 U4 F6[Z4] G4 F6[g3:4:1:2.6] G3.8 B8:-3[d4:1.8:2] A0 F9[U7] D3 C3 G3 C3 G3 C3 H2.8:5 F5 G4 F7[k3]`,{w:25,t:[`1:0-5`,`1:9-16[x3]`,`1:20-25`,`2:4-10`,`2:15-21`,`3:9-16`],hatch:[`3:10<`,`3:15>`,`2:5>`],lever:[12.5,0],waves:`IIUU|SSSRR|TTNNUUZZ`},`F6 G4.4 F5 G4.4 F5 D3 F12[b2~8]`]},{name:`No Handrail`,tip:`mix`,s:[`F8 G3.6 C2.4 G3.6 C2.4 G3.6 C2.4 G3 F5[F3] M2:h:6:3.6 M2:v:4:3 G2.6 U3 C2.4 G3.4 C2.4 G3 F5 A0 F8[k7]`,{w:24,t:[`c1:2-5`,`c1:7-10`,`c1:14-17`,`c1:19-22`,`2:4-9`,`2:15-20`,`3:8-16`],hatch:[`3:9<`,`3:15>`],lever:[12,0],waves:`FFUU|IIFFS|UUUFF`},`F5 M2:c:3:3.2 M2:c:3:3.2:.5 U1.4 F4 G4.4 C2.4 G4 C2.4 S4:3:2.8:1.4 U3 F5[U3] V5 F5 D3 M2:h:6:3.4 G2 M2:h:6:3.4:.5 F6[k3]`,`F5 S4:3:2.6:1.5 S4:4:2.6:1.5:.5 U2.6 F5[F3] C2.4 G4 C2.4 G4 C2.4 G3 H2.8:5 F5 M2:v:-5:3 G2.4 D5 F7`,{w:25,t:[`m1:1-4:h:2:4`,`m1:19-22:h:2:4:.5`,`1:7-18`,`2:0-7`,`2:18-25`,`3:6-19`],hatch:[`3:8<`,`3:17>`],lever:[12.5,0],waves:`RRUU|FFZZS|TTRRUUFF`},`F5 G4.4 C2.4 G4 C2.4 G3.6 F12[b2~8]`]},{name:`Blackout`,tip:`dark`,dark:1,s:[`F8[m4] G4 F6[L4] F8[d4 m1] G4 F6[m3 E5] U2.6 F5[L4] M2.6:c:2.4:4 F7[m3 T6] V5 F6[m2 k4]`,{w:24,t:[`1:0-7[m3]`,`1:17-24[m4]`,`2:5-19[m7]`,`3:0-4`,`3:20-24`],hatch:[`3:2>`,`3:22<`],lever:[12,0],waves:`LLEE|TTLU|LLZZSS`},`F6[m3] G4.2 F6[z1~5:2.8:1.2 m3] D2.6 F6[L4] C3 G3 C3 G3 F6[m2 U5] A0 F9[m7] S4:4 U3.6 F6[L4 m2] G4.2 B8:-3[E6 m4] F6 H2.8:5 F5[m2] D2.8 F7[k3 m3]`,{w:25,t:[`1:4-10[m3]`,`1:15-21[m3]`,`2:0-6`,`2:8-17[m4]`,`2:19-25`,`3:5-10`,`3:15-20`],hatch:[`3:7<`,`3:18>`,`2:12<`],g:`z9~16:4:1.3`,lever:[12.5,1],waves:`LLTT|ZZLLE|RRLLSSUU`},`F6[m3] G4.4 F5[L3] G4.4 F12[m3 b2~8]`]},{name:`Storm Drain`,tip:`wind`,s:[`F7 F6[f0~12:-11:0] G2.6 F6[f4~16:19:0] G7 F5[U4] F6[f1~4:0:95:3:0:7] U5.6 F5[F3] G3.4 F6[f0~11:17:0] G6.4 C3 G2.6 F6 A0 F8[k7]`,{w:24,t:[`1:4-10[x3]`,`1:14-20[x3]`,`2:0-5`,`2:8-16`,`2:19-24`,`3:5-10`,`3:14-19`],hatch:[`3:7<`,`3:17>`],g:`f0~3:0:80:3.6:0:9 f21~24:0:80:3.6:0:9`,lever:[12,0],waves:`FFII|UUSSF|IIZZFF`},`F6 S4:4:2.8:1.4 U3.6 F5[f0~9:-11:0] G2.6 F6[z1~5:2.8:1.2] D3 F6[f0~11:18:0 I4] G6.4 F5 M2.4:v:4:3 G2.4 U3 F6[f2~8:0:26:0:2:8] G5 F6[F4] V5 F6 H2.8:5 F5 D2.8 F7[k3]`,{w:25,t:[`1:0-5`,`1:8-17[x2 x7]`,`1:20-25`,`2:5-11`,`2:14-20`,`3:0-4`,`3:8-17`,`3:21-25`],hatch:[`3:2>`,`3:23<`,`3:12>`],g:`f5.6~7.4:0:80:4:0:9 f17.6~19.4:0:80:4:0:9`,lever:[12.5,0],waves:`IIFF|SSUUF|TTIIFFZZ`},`F6[f3~11:18:0] G6.4 F5 D3 F12[b2~8]`]},{name:`One Breath`,tip:`chase`,s:[`F8 G4 F6[U5] V5 F7 A0 F8[k7]`,{w:22,t:[`1:3-9`,`1:13-19`,`2:6-16`],hatch:[`2:8<`,`2:14>`],lever:[11,0],waves:`RRUU|SSEEZ`},`F9[k3] X6.3 F7 G4.4 F5 G4 C3 G3 C3 G3 F5[n3] U2 F5 G4 B8:3[n5] G5 F5 S4:3 U2.8 F5 G4 F6[g3:4:.9:2] D2.8 F6[n3] G4 F6[f0~10:17:0] G6.4 F5 G4 F5[d3:1.8:1.8] U1.6 F4 U1.6 F4 G4 C2.4 G3.4 C2.4 G3.4 C2.4 G3 F5 D3.2 F6[n3] M2.4:h:2.4:2 F5 G4.4 F5 S4:2 S4:2 F5[z1~3.6:2.2:.7] G4 B8:-2[n4] G3.4 F5 G4 F5 U2 F5 G4.2 F5 D2 C3 G3.4 C3 G3.4 C3 G3 F5 G4.4 F5[n3] G4 F5 S4:3 U2.6 F5 D2.6 F6 G4.4 F7 X`,`F8[k4] H2.8:5 F6 D2.8 F12[b3~9]`]},{name:`Lunch Bell`,tip:`boss6`,item:`lantern`,s:[`F8 G4 F6[S4] F8[d4:1.8:2] U2.6 F5[R4] G4.2 F6 V5 F5 J1:2.6:2.6 J3.4:5.2:2.6[q1.3] F6 A0 F8[k7]`,{w:24,t:[`1:4-20`,`2:0-7`,`2:17-24`,`3:8-16`],hatch:[`3:10<`,`3:14>`],lever:[1.6,0],waves:`RRUUSS|TTZZIIFF`,norival:1},`F6 H2.8:6 F6 D2.8 F9[k3 w6]`,{w:28,t:[`1:5-23[x2 x5 x9 x13 x16]`,`2:0-4.4[y2:tea w3.4]`,`2:23.6-28[w2]`],hatch:[`2:2>`,`2:26<`],lever:[2,0],barrel:`1:20`,boss:`clamp:1:14+frost:0:20+bung:1:14`},`F24[b4~18]`]}].flat().map((e,t)=>({...e,place:Math.floor(t/6),n:t%6,id:`${Math.floor(t/6)+1}-${t%6+1}`})),vy=[{w:26,t:[`1:0-10`,`1:16-26`,`2:6-20`],hatch:[`2:8<`,`2:18>`],lever:[13,0]},{w:26,t:[`1:4-22`,`2:0-7`,`2:19-26`,`2:10-16`,`3:7-19`],hatch:[`3:9<`,`3:17>`],lever:[2,0]},{w:26,t:[`1:0-6`,`1:9-17`,`1:20-26`,`2:4-12`,`2:14-22`,`3:0-5`,`3:21-26`],hatch:[`3:2>`,`3:24<`],g:`j7.5:u:2.6:4:1.2 j18.5:u:2.6:4:1.2:.5`,lever:[13,1]},{w:26,t:[`b1:3-12:2.5`,`b1:14-23:-2.5`,`2:0-6`,`2:8-18`,`2:20-26`],hatch:[`2:2>`,`2:24<`,`2:13>`],lever:[13,0]},{w:26,t:[`1:0-7`,`1:19-26`,`m1:9-13:h:4:6`,`2:5-21`,`3:0-4`,`3:22-26`],hatch:[`3:2>`,`3:24<`],lever:[3,0]},{w:26,t:[`1:5-11`,`1:15-21`,`b2:2-12:-2`,`b2:14-24:2`,`3:8-18`],hatch:[`3:10<`,`3:16>`],lever:[13,1],barrel:`0:4`},{w:26,t:[`1:3-11[x3 x6]`,`1:15-23[x2 x5]`,`2:8-18[x3 x7]`],hatch:[`2:10<`,`2:16>`],g:`f0~2.4:0:80:0:0:6 f23.6~26:0:80:0:0:6`,lever:[13,0]},{w:26,t:[`1:0-6`,`1:20-26`,`c1:8-11`,`c1:15-18`,`2:4-22[x4 x9 x14]`,`3:0-6`,`3:20-26`],hatch:[`3:3>`,`3:23<`],lever:[13,0]},{w:26,t:[`1:5-21[x4 x8 x12]`,`2:0-8`,`2:18-26`,`3:7-12`,`3:14-19`],hatch:[`3:8<`,`3:18>`],g:`f1~3.4:0:80:4:0:9 f22.6~25:0:80:4:0:9`,lever:[13,0]},{w:26,t:[`1:3-11`,`1:15-23`,`2:0-5`,`2:8-18`,`2:21-26`],hatch:[`2:2>`,`2:24<`],g:`s13:3.6:3.4:1.6 z4~10:4.4:1.2 z16~22:4.4:1.2:.5`,lever:[13,1]},{w:26,t:[`1:0-8`,`1:18-26`,`m1:11-15:v:2:4.6`,`2:6-10`,`2:16-20`,`3:4-22`],hatch:[`3:6<`,`3:20>`],lever:[13,0]},{w:26,t:[`g1:4-10`,`1:11-15`,`g1:16-22`,`2:0-8`,`2:18-26`,`g2:10-16`,`3:6-20`],hatch:[`3:8<`,`3:18>`],g:`z1~25:5.4:1.3`,lever:[13,2]},{w:26,t:[`1:4-12`,`1:14-22`,`2:8-18`,`3:0-6`,`3:20-26`,`2:0-3`,`2:23-26`],hatch:[`3:2>`,`3:24<`],g:`d13:2.6:4`,lever:[2,0],barrel:`0:22`},{w:26,t:[`1:0-7`,`1:10-16`,`1:19-26`,`2:4-22`,`3:8-18`],hatch:[`3:10<`,`3:16>`],g:`g8.5:3:1:3 g17.5:3:1:3:.5`,lever:[13,0]},{w:26,t:[`b1:3-11:2.5`,`b1:15-23:-2.5`,`2:0-6[x3]`,`2:9-17`,`2:20-26[x3]`,`3:5-11`,`3:15-21`],hatch:[`3:7<`,`3:19>`,`2:13>`],g:`s13:3.6:3.4:1.6`,lever:[13,1],barrel:`0:3`}],yy=[`PPPPHH`,`PPEENS`,`PISHFI`,`ZEUTNF`,`SRTUZE`],by={g:[`gus`,`Gus`,.82],e:[`etta`,`Etta`,1.22],p:[`pip`,`Pip`,1.6],q:[`quillon`,`Mr. Quillon`,.95],t:[`tibbs`,`Nan Tibbs`,.72],o:[`otis`,`Otis`,1.35],b:[`bram`,`Bram`,.78],f:[`fern`,`Fern`,1.15],w:[`wink`,`Wink`,1.75],c:[`P`,``,1.4],d:[`P`,``,1.5]},xy={open:{place:0,cam:[0,5.6],props:[[`table`,0,-.5],[`sand`,0,-.35,.9]],at:{g:[-1.55,1],e:[1.55,-1],c:[9,-1]},t:15.5,ev:[[.4,`g`,{say:`One sandwich. My half is this half.`}],[3,`e`,{say:`There are no halves. I got here first.`,pose:`point`}],[5.9,`c`,{go:1.05,v:5}],[6.6,`c`,{grab:1}],[6.9,`c`,{go:10,v:7,face:1}],[7.1,`g`,{say:`Hey!`,pose:`cheer`}],[7.3,`e`,{face:1,sfx:`betray`}],[8.4,`e`,{say:`Your lock is leaking crabs, Gus.`,face:-1,pose:`point`}],[10.8,`g`,{say:`My lock? That is your side!`}],[13,`g`,{go:9,v:6.5}],[13.2,`e`,{go:9.6,v:7}]]},s1:{place:1,cam:[0,6],props:[[`stool`,-2.2,-.7]],at:{g:[-2,1],e:[2,-1],q:[6.5,-1]},t:14.5,ev:[[.4,`g`,{say:`I flushed more than you. Lunch is mine.`}],[3.1,`e`,{say:`You flushed my lunch down there too.`,pose:`point`}],[5.4,`q`,{go:.1,v:2.6}],[7.6,`q`,{say:`Inspection! Who pays for this mess?`,face:-1}],[10,`g`,{say:`She does.`,pose:`point`}],[10.7,`e`,{say:`He does.`,pose:`point`}],[12,`q`,{dunk:1,sfx:`splash`}],[12.5,`g`,{pose:`laugh`}],[12.5,`e`,{pose:`laugh`,sfx:`laugh`}]]},s2:{place:2,cam:[0,5.8],props:[],at:{g:[-1.8,1],e:[1.8,-1],p:[-7,1]},t:15,ev:[[.4,`g`,{say:`You pulled my lever last night.`}],[2.8,`e`,{say:`Only because you pulled mine.`}],[5,`p`,{go:0,v:3.4}],[7.2,`p`,{say:`You both pulled. At the same time.`}],[9.8,`p`,{say:`That is what jammed the Great Sluice.`}],[12,`g`,{pose:`sad`,face:-1}],[12.1,`e`,{pose:`sad`,face:1,sfx:`sigh`}]]},s3:{place:3,cam:[0,6.6],props:[[`stool`,-3,-.4],[`stool`,3,-.4],[`crumb`,0,-.4]],at:{g:[-1.4,1],e:[1.4,-1]},t:15,ev:[[.5,`e`,{say:`I work better alone.`}],[2.6,`g`,{say:`Good. So do I.`}],[4.5,`g`,{go:-3,v:2}],[4.6,`e`,{go:3,v:2}],[6.4,`g`,{pose:`sit`,face:-1}],[6.5,`e`,{pose:`sit`,face:1}],[8.2,`g`,{say:`It is very quiet.`,pose:`sit`}],[10.4,`e`,{say:`Too quiet.`,pose:`sit`}],[12.4,`g`,{face:1,pose:`sit`}],[12.8,`e`,{face:-1,pose:`sit`}]]},s4:{place:4,cam:[0,6.2],props:[[`twin`,0,-1.1]],at:{g:[-5.5,1],e:[5.5,-1],p:[0,1]},t:15,ev:[[.4,`p`,{say:`Two levers. One turn. It needs both of you.`}],[3.4,`g`,{go:-1.3,v:3}],[3.6,`e`,{go:1.3,v:3}],[5.6,`g`,{say:`You take the left one.`}],[7.6,`e`,{say:`Together, then. No tricks.`}],[9.9,`g`,{say:`One trick. Maybe.`,pose:`wave`}],[11.8,`e`,{pose:`laugh`,sfx:`laugh`}],[13,`g`,{go:8,v:6}],[13.1,`e`,{go:8.6,v:6.4}]]},end:{place:0,cam:[0,6.6],props:[[`table`,0,-.35],[`sand`,0,-.2,.95],[`stool`,-1.5,-.1],[`stool`,1.5,-.1],[`bellpost`,5.2,-1.2]],at:{g:[-1.5,1],e:[1.5,-1],p:[-3.1,1],t:[-4.4,1],o:[3,-1],b:[4.1,-1],f:[-5.6,1],w:[5.1,-1],q:[12,-1]},t:21,ev:[[.4,`g`,{say:`One sandwich.`,pose:`sit`}],[.5,`e`,{pose:`sit`}],[2.3,`e`,{say:`Two halves.`,pose:`sit`}],[4,`g`,{split:1,pose:`eat`,sfx:`munch`}],[4.2,`e`,{pose:`eat`}],[6.2,`w`,{say:`Lunch!`,pose:`cheer`,sfx:`bell`}],[6.6,`p`,{pose:`cheer`}],[6.7,`o`,{pose:`cheer`}],[6.8,`f`,{pose:`cheer`}],[8.4,`g`,{say:`Good shift, Etta.`,pose:`sit`}],[10.4,`e`,{say:`Good shift, Gus. I still flushed more.`,pose:`sit`}],[13,`q`,{go:6.4,v:3}],[14.6,`q`,{say:`Is there any left for me?`}],[16.8,`q`,{dunk:1,sfx:`splash`}],[17.2,`g`,{pose:`laugh`}],[17.2,`e`,{pose:`laugh`,sfx:`laugh`}],[17.4,`p`,{pose:`laugh`}],[17.4,`b`,{pose:`laugh`}]]},s5:{place:5,cam:[0,5.8],props:[],at:{g:[-1.2,1],e:[1.3,-1],p:[-7,1]},t:9,ev:[[.4,`p`,{go:0,v:5}],[1.8,`p`,{say:`The Old Works is leaking again!`,pose:`cheer`}],[4.2,`g`,{say:`Loser washes up?`}],[6,`e`,{say:`Winner naps.`,pose:`cheer`}],[7.4,`g`,{go:8,v:6.5}],[7.3,`e`,{go:8.6,v:7}]]}},Sy={bump:[`Stand under a crab and {jump} to bump the floor. Then run into it.`],kick:[`A kicked pest knocks down every pest in its way.`,`Bump the floor under your rival and buttons fall out.`],steam:[`Steam hisses before it blows. Wait for the gap.`],cogs:[`Three brass cogs hide in every level. Look for odd tiles and false walls.`],chase:[`The water moves on the beat. Keep running.`],boss1:[`When Old Clamp pants, bump the floor under him.`],move:[`The floor carries you. Your jump keeps its push.`],belt:[`Belts push you and everything you kick.`],dark:[`Jump into a dark lamp to light it.`],steal:[`Nabbers steal buttons. Flip one to get double back.`],boss2:[`Watch the walls for bubbles. Bump The Knot when it rests.`],wind:[`Jump with the wind to fly further.`],icicle:[`Icicles hang under this floor. A bump nearby drops them.`],thin:[`Thin ice holds for half a second.`],fan:[`Jump over a fan and it lifts you.`],boss3:[`Lead Madam Frost under an icicle, then bump beside it.`],live:[`Live water crackles first. Then it bites.`],lift:[`Baskets go round. So can you.`],spout:[`Ride the spout, then jump off the top.`],mix:[`Everything you know, faster.`],boss4:[`After they spark they are flat. Bump them then.`],press:[`Presses shake before they drop.`],hook:[`Run under the weight as it swings away.`],rooms:[`Four rooms. No rush between them.`],boss5:[`First bump. Then barrels. Then the alarm lever.`],boss6:[`Three old friends, one after another.`]};new fd(1,4,4);var Cy=null,wy=null,Ty={},Ey={shells:14,len:1,cov:{value:.06}};async function e2(e){let[t,n]=await Promise.all([fetch(e+`models/toys.json`).then(e=>e.json()),fetch(e+`models/toys.bin`).then(e=>e.arrayBuffer())]);Cy=t,wy=n}function t2(e){return Ty[e]?Ty[e]:Ty[e]=Cy[e].subs.map(e=>{let t=new bp,n=e.n,r=new Uint16Array(wy,e.o,n*4),i=new Float32Array(n*3);for(let t=0;t<n;t++)for(let n=0;n<3;n++)i[t*3+n]=e.lo[n]+r[t*4+n]/65535*(e.hi[n]-e.lo[n]);let a=e.o+n*8;t.setAttribute(`position`,new to(i,3));let o=new Int8Array(wy,a,n*4);a+=n*4;let s=new Int8Array(n*3);for(let e=0;e<n;e++)s[e*3]=o[e*4],s[e*3+1]=o[e*4+1],s[e*3+2]=o[e*4+2];return t.setAttribute(`normal`,new to(o,4,!0)),t.setAttribute(`tint`,new to(new Uint8Array(wy,a,n*4),4,!0)),a+=n*4,t.setAttribute(`skinIndex`,new to(new Uint8Array(wy,a,n*4),4)),a+=n*4,t.setAttribute(`skinWeight`,new to(new Uint8Array(wy,a,n*4),4,!0)),t.setIndex(new to(e.big?new Uint32Array(wy,e.io,e.i):new Uint16Array(wy,e.io,e.i),1)),t.instanceCount=1,t.boundingSphere=new so(new V(0,.6,0),2.2),t.boundingBox=new la(new V(-1.5,-.2,-1.5),new V(1.5,2,1.5)),{g:t,kind:e.g}})}var n2=`attribute vec4 tint; varying vec4 vTint; varying vec3 vObj; varying vec3 vON; varying float vSh;
uniform float uShells, uLen; uniform vec3 uWind;`;function r2(e){let t=new wd({roughness:.9,metalness:0,side:0,alphaToCoverage:e===`fur`});return t.userData.u={uShells:{value:1},uLen:{value:.03},uFlash:{value:0},uFlashC:{value:new U(1,1,1)},uGlow:{value:0},uCov:Ey.cov},function(e,t,n){e.onBeforeCompile=n=>{Object.assign(n.uniforms,e.userData.u),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
`+n2).replace(`#include <beginnormal_vertex>`,`vec3 objectNormal = normalize(normal.xyz);`).replace(`#include <begin_vertex>`,`vec3 transformed = position; vTint = tint; vObj = position; vON = normalize(normal.xyz); vSh = ${t===`fur`?`uShells > 1.5 ? float(gl_InstanceID) / (uShells - 1.) : 0.`:`0.`}; ${t===`fur`?`transformed += normalize(normal.xyz) * uLen * vSh; transformed.y -= uLen * .55 * vSh * vSh;`:``}`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vTint; varying vec3 vObj; varying vec3 vON; varying float vSh; uniform float uShells, uFlash, uCov; uniform vec3 uFlashC; uniform float uGlow;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 h22(vec2 p){ float n = h21(p); return vec2(n, h21(p + n + 3.1)); }
float nz(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
vec2 planar(vec3 p, vec3 n){ vec3 a = abs(n); return a.x > a.y && a.x > a.z ? p.zy : a.y > a.z ? p.xz : p.xy; }`).replace(`#include <color_fragment>`,`vec3 base = vTint.rgb * vTint.rgb; vec2 uvP = planar(vObj, vON); float ao = vTint.a; `+(t===`fur`?`
 vec2 curl = vec2(nz(uvP * 9.), nz(uvP * 9. + 7.)) - .5; vec2 q = uvP * 150. + curl * (5. + 7. * vSh); vec2 c = floor(q), f = fract(q) - .5; vec2 r = h22(c); float len = .35 + .65 * r.x; float clump = nz(uvP * 26. + curl * 2.);
 if (vSh > .001) { float d = length(f - (r - .5) * .5); if (vSh > len * (.62 + .5 * clump)) discard; float rd = .58 * (1.08 - vSh * .8), aa = max(fwidth(q.x) + fwidth(q.y), .001) * .5; float al = 1. - smoothstep(rd - aa * .6, rd + aa * .6, d); al = mix(al, clamp(rd * rd * 3.4, 0., 1.), smoothstep(.45, 1.1, aa)); if (al < uCov) discard; diffuseColor.a = al; }
 diffuseColor.rgb = base * mix(.42, 1.16, pow(uShells > 1.5 ? vSh : .72, .7)) * (.82 + .3 * r.y) * (.86 + .24 * clump) * mix(.45, 1., ao);`:t===`cloth`?`
 vec2 w = uvP * 120.; float weave = .5 + .5 * sin(w.x * 3.14159) * sin(w.y * 3.14159); float th = step(.5, fract((floor(w.x) + floor(w.y)) * .5)); diffuseColor.rgb = base * (.5 + .62 * weave + .12 * th) * (.88 + .2 * nz(uvP * 14.)) * mix(.4, 1., ao);`:`diffuseColor.rgb = base * mix(.6, 1., ao);`)).replace(`#include <roughnessmap_fragment>`,t===`metal`?`float roughnessFactor = .3 + .16 * nz(planar(vObj, vON) * 40.);`:t===`gloss`?`float roughnessFactor = .07;`:`float roughnessFactor = .95;`).replace(`#include <metalnessmap_fragment>`,t===`metal`?`float metalnessFactor = 1.;`:`float metalnessFactor = 0.;`).replace(`#include <emissivemap_fragment>`,`float fz = pow(1. - saturate(dot(normalize(vViewPosition), normal)), 3.); ${t===`gloss`||t===`metal`?``:`diffuseColor.rgb += base * fz * .28 * ao;`} totalEmissiveRadiance += uFlashC * uFlash + base * uGlow;`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
 reflectedLight.indirectDiffuse *= mix(.35, 1., ao); reflectedLight.indirectSpecular *= ao * ao;`)},e.customProgramCacheKey=()=>`toy`+t}(t,e),t}var i2=class{constructor(e,t={}){this.name=e,this.group=new fi;let n=Cy[e];this.b={},this.rest={};let r=[],i={};for(let[e,t,a]of n.bones){let n=new oc;n.name=e,i[e]=t,a?(n.position.set(t[0]-i[a][0],t[1]-i[a][1],t[2]-i[a][2]),this.b[a].add(n)):n.position.set(...t),this.b[e]=n,this.rest[e]=n.position.clone(),r.push(n)}let a=r[0];this.inner=new fi,this.group.add(this.inner),this.inner.add(a),this.inner.updateMatrixWorld(!0);let o=new uc(r);this.sk=o,this.mats=[],this.meshes=[];let s=t.fur??.032;for(let{g:n,kind:r}of t2(e)){let e=n;r===`fur`&&(e=new bp,e.index=n.index,e.attributes=n.attributes,e.boundingSphere=n.boundingSphere,e.boundingBox=n.boundingBox,e.instanceCount=Math.max(1,Math.round(Ey.shells*(t.shells??1))));let i=r2(r);i.userData.u.uLen.value=s,i.userData.u.uShells.value=r===`fur`?e.instanceCount:1;let a=new ac(e,i);a.castShadow=r!==`fur`||!0,a.receiveShadow=!0,a.frustumCulled=!1,a.userData.kind=r,a.userData.sh=t.shells??1,r===`fur`&&(a.onBeforeShadow=()=>{e.instanceCount=1},a.onAfterShadow=()=>{e.instanceCount=i.userData.u.uShells.value}),this.inner.add(a),a.bind(o,this.inner.matrixWorld),this.mats.push(i),this.meshes.push(a)}this.t=Math.random()*9,this.ph=0,this.yaw=0,this.spr={},this.sq=0,this.o=t}setShells(e){for(let t of this.meshes)if(t.userData.kind===`fur`){let n=Math.max(1,Math.round(e*t.userData.sh));t.geometry.instanceCount=n,t.material.userData.u.uShells.value=n}}flash(e,t){for(let n of this.mats)n.userData.u.uFlash.value=e,t&&n.userData.u.uFlashC.value.set(t)}glow(e){for(let t of this.mats)t.userData.u.uGlow.value=e}r(e,t=0,n=0,r=0){let i=this.b[e];i&&i.rotation.set(t,n,r)}p(e,t=0,n=0,r=0){let i=this.b[e],a=this.rest[e];i&&i.position.set(a.x+t,a.y+n,a.z+r)}spring(e,t,n,r=9,i=.35){let a=this.spr[e]||(this.spr[e]=[t,0]),o=r*2;return a[1]+=(o*o*(t-a[0])-2*i*o*a[1])*Math.min(n,.033),a[0]+=a[1]*Math.min(n,.033),isFinite(a[0])||(a[0]=t,a[1]=0),a[0]}dispose(){this.group.removeFromParent();for(let e of this.mats)e.dispose();this.sk.dispose()}},a2=e.lerp,Y=Math.sin,o2=Math.cos;function s2(e,t,n){e.t+=n;let r=e.t,i=Math.abs(t.vx),a=Math.min(1,i/6),o=t.ground,s=1-Math.exp(-n*14);e.ph+=i*n*1.72;let c=e.ph;e.a=e.a||{run:0,air:0,duck:0,up:0,cheer:0,sad:0,hold:0,wave:0};let l=e.a;l.run=a2(l.run,o?a:0,s),l.air=a2(l.air,+!o,1-Math.exp(-n*20)),l.up=a2(l.up,Math.max(-1,Math.min(1,t.vy/14)),s),l.duck=a2(l.duck,+!!t.duck,s);for(let e of[`cheer`,`sad`,`wave`,`eat`,`sit`,`pull`,`point`,`laugh`])l[e]=a2(l[e]||0,+(t.pose===e),1-Math.exp(-n*9));let u=(t.yaw===void 0?t.face*(1.02+.2*l.run):t.yaw)-e.yaw;e.yaw+=u*(1-Math.exp(-n*16)),e.inner.rotation.y=e.yaw;let d=(1-l.run)*(1-l.air),f=Y(r*2.3)*d;e.sq=e.spring(`sq`,0,n,5,.28);let p=Math.max(-.35,Math.min(.35,e.sq+(t.sq||0)*.4));e.inner.scale.set(1+p*.55,1-p,1+p*.55);let m=e.name===`quillon`,h=Math.abs(Y(c))*.07*l.run;e.p(`hips`,0,h-.02*l.run-l.duck*.16-l.sit*.22+f*.006,0),e.r(`hips`,l.run*.16+l.duck*.25-l.air*l.up*.1-l.laugh*.1,Y(c)*.1*l.run,Y(c)*.06*l.run),e.r(`chest`,l.run*.1+l.duck*.4+f*.02+l.sad*.3+l.eat*.12+l.laugh*(-.15+.08*Y(r*19)),-Y(c)*.16*l.run,0),e.r(`head`,-l.run*.2-l.duck*.3+l.air*-l.up*.22+f*.02+l.sad*.38+l.eat*.12*Y(r*13)+l.laugh*-.2-l.cheer*.15-l.pull*.1,Y(r*.7)*.16*d*(1-l.sad)-e.yaw*.32*(t.yaw===void 0)+(t.look||0),Y(r*.9)*.05*d+(t.tilt||0)),m&&e.r(`neck`,.1*l.run+Y(c*2)*.12*l.run-l.duck*.3,0,0);let g=Y(c)*.95*l.run,_=l.air;for(let[t,n]of[[`L`,1],[`R`,-1]]){let i=g*n;e.r(`leg`+t,-i*1.05-_*(l.up>0?.55+.25*n:-.1+.5*n)-l.sit*1.5-l.duck*.5,0,0),e.r(`foot`+t,Math.max(0,o2(c)*n)*.75*l.run+_*.35+l.sit*.1,0,0);let a=_*(.9+.5*l.up),o=l.cheer*(2.5+.25*Y(r*11+n));e.r(`arm`+t,i*.95-l.run*.1+l.sad*.15-l.pull*1.5*(.8+.2*Y(r*9))-(t===`L`?l.point*1.5:0)-l.eat*(1.1+.25*Y(r*7)),0,n*(.06+.1*d+a+o*.8+(t===`L`?l.wave*(2+.4*Y(r*12)):0)+l.laugh*.3-l.duck*.1)*(m?.8:1)),e.r(`hand`+t,-l.run*.5-l.eat*.5,0,n*l.cheer*.3)}if(e.b.earL){let o=e.spring(`ear`,-t.vy*.055-i*.05,n,4.2,.22),s=e.spring(`ears`,Y(r*1.3)*.05*d,n,4,.3);e.r(`earL`,o*.8-.05,0,-.08+s),e.r(`earR`,o*.72-.05,0,.08+s*.6),e.r(`tipL`,o*1.1-.1*l.sad,0,-.05),e.r(`tipR`,o*1.25-.2-.5*d,0,.12);let c=e.spring(`scarf`,i*.13+t.vy*-.06,n,3.4,.25);e.r(`sc1`,-.4+c*.7+Y(r*9)*.08*a,Y(r*6)*.15*a,0),e.r(`sc2`,-.3+c*.6+Y(r*9-1)*.16*a,0,0)}e.r(`tail`,e.spring(`tail`,i*.05-t.vy*.03+Y(r*3)*.08,n,4,.3),Y(c)*.25*l.run+Y(r*4)*.1*d,0),t.stun>0&&e.r(`head`,Y(r*22)*.15,0,Y(r*17)*.3)}function c2(e,t,n,r){e.t+=r;let i=e.t,a=Math.abs(n.vx||0),o=n.st===`flip`,s=n.st===`kick`;e.ph+=(a+(o?5:0))*r*(t===`E`||t===`Z`||t===`volt`?2.4:3.6);let c=e.ph,l=(n.dir||1)*.85-e.yaw;e.yaw+=l*(1-Math.exp(-r*11)),e.fl=a2(e.fl||0,+!!o,1-Math.exp(-r*13));let u=e.fl;e.sq=e.spring(`sq`,(n.sq||0)+(n.tell?.22:0)+(n.st===`daze`?.3:0),r,5,.3);let d=Math.max(-.4,Math.min(.45,e.sq)),f=n.h||.8;if(e.inner.rotation.set(0,0,0),e.inner.position.set(0,0,0),e.inner.rotation.order=`ZYX`,s?(e.spin=(e.spin||0)-(n.vx||1)*r*1.25,e.inner.rotation.z=e.spin,e.inner.position.set(Y(e.spin)*f*.5,f*.5-o2(e.spin)*f*.5,0),e.inner.rotation.y=0):(e.spin=0,e.inner.rotation.z=u*Math.PI+(o?Y(i*17)*.09*(n.t<1.6?2.6:1):0),e.inner.position.y=u*f*1.02,e.inner.rotation.y=e.yaw*(1-u*.6)),e.inner.scale.set(1+d*.5,1-d,1+d*.5),e.b.jawL){for(let t=0;t<3;t++)for(let[n,r]of[[`L`,1],[`R`,-1]]){let i=Y(c*2+t*2.1+(r>0?0:Math.PI));e.r(`l${t}${n}`,i*.35*(a>.1||o?1:.1),0,r*(Math.max(0,o2(c*2+t*2.1+(r>0?0:Math.PI)))*.25+u*.4))}let t=Math.max(0,Y(i*(o?15:3.2)))*.5;e.r(`jawL`,-t*.5,0,-t),e.r(`jawR`,-t*.5,0,t);let r=n.claw||0;if(e.r(`armL`,Y(i*2.4)*.12-r*.9,0,.1*Y(c)+u*.5*Y(i*14)+r*.4),e.r(`armR`,Y(i*2.4+2)*.12-r*.9,0,-.1*Y(c)-u*.5*Y(i*14+1)-r*.4),e.p(`hips`,0,Math.abs(Y(c*2))*.03+(n.lift||0),0),e.r(`hips`,n.lean||0,0,Y(c*2)*.05),e.r(`head`,Y(i*2)*.08,Y(i*1.1)*.2,0),e.b.bucket){let t=e.b.bucket;t.visible=!0;let r=n.arm>0?1:.001;t.scale.setScalar(r),e.r(`bucket`,Y(c*2)*.04,0,Y(c*2+1)*.05)}e.b.barrel&&e.r(`barrel`,0,0,Y(c)*.05),e.r(`tail`,Y(i*5)*.1,0,0)}else switch(t){case`E`:case`Z`:case`volt`:for(let t=0;t<6;t++)e.r(`s`+t,0,Y(c*1.6-t*.95)*(.13+.05*t)*(a>.2||o?1:.35)+u*Y(i*16-t)*.25,0);e.r(`head`,Y(i*3)*.06-(n.rear||0)*.5,Y(c*1.6+1)*.12,0),e.r(`hips`,-(n.rear||0)*.5,0,0);break;case`H`:{let t=+!n.ground;e.r(`tail`,-t*.7+Y(i*4)*.1+(n.tell?.7:0),0,0),e.r(`chest`,t*-.15,0,0),e.r(`antL`,Y(i*5)*.15-(n.vy||0)*.04,0,0),e.r(`antR`,Y(i*5+1)*.15-(n.vy||0)*.04,0,0);for(let n of[`L`,`R`])e.r(`leg`+n,Y(i*9)*.1+t*.7,0,0);break}case`F`:case`L`:{let t=Y(i*9);e.r(`armL`,0,t*.5,t*.3),e.r(`armR`,0,-t*.5,-t*.3),e.r(`tail`,0,Y(i*7)*.5,0);let n=1+.06*Y(i*3.1);e.b.hips.scale.set(n,2-n,n),e.r(`jaw`,.12+.16*Y(i*2.6),0,0),e.r(`rod`,Y(i*2)*.16,Y(i*1.4)*.2,0),e.r(`hips`,Y(i*1.7)*.1,0,0);break}case`T`:e.jaw=a2(e.jaw||.1,n.tell?.95:.14+.1*Y(i*2),1-Math.exp(-r*16)),e.r(`jaw`,-e.jaw,0,0);break;case`U`:!o&&!s&&(e.r(`hips`,0,0,0),e.inner.children[0].rotation.x=0),!o&&!s&&(e.b.hips.rotation.x=c*.62)}}var l2={noise:{value:null},time:{value:0},wetG:{value:1}},u2={},d2={},f2=`./`,p2=!1,m2=8,h2=[];function g2(e,t,n){f2=e,p2=t,m2=n;let r=new ep().load(f2+`tex/noise.png`);r.wrapS=r.wrapT=cr,l2.noise.value=r}function _2(e,t){let n=e+(t?`s`:``);if(d2[n])return d2[n];let r;h2.push(new Promise(e=>r=e));let i=d2[n]=new ep().load(`${f2}tex${p2?`/s`:``}/${e}.webp`,r,void 0,r);return i.wrapS=i.wrapT=cr,i.anisotropy=m2,t&&(i.colorSpace=mt),i}var v2=()=>Promise.all(h2),y2=`varying vec3 vWP; varying vec3 vWN;`,b2=`vec4 wpp = vec4(transformed, 1.); vec3 wnn = objectNormal;
#ifdef USE_INSTANCING
 wpp = instanceMatrix * wpp; wnn = mat3(instanceMatrix) * wnn;
#endif
 vWP = (modelMatrix * wpp).xyz; vWN = normalize(mat3(modelMatrix) * wnn);`;function x2(e,t={}){let n=e+JSON.stringify(t);if(u2[n])return u2[n];let r=new wd({map:_2(e+`_c`,1),normalMap:_2(e+`_n`),roughnessMap:_2(e+`_n`),color:t.color||`#ffffff`,metalness:t.metal||0,roughness:1,vertexColors:!0,envMapIntensity:t.env??1});t.bump&&r.normalScale.set(t.bump,t.bump);let i={uMoss:{value:t.moss||0},uWet:{value:t.wet||0},uGrime:{value:t.grime??.5},uMossC:{value:new U(t.mossC||`#4d6322`)},uFade:{value:1},uScroll:{value:0},uSnow:{value:t.snow||0}};return r.userData.u=i,t.fade&&(r.userData.fade=1),r.onBeforeCompile=e=>{Object.assign(e.uniforms,i,{uNoise:l2.noise,uTime:l2.time}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+y2).replace(`#include <project_vertex>`,b2+`
#include <project_vertex>`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${y2} uniform sampler2D uNoise; uniform float uMoss, uWet, uGrime, uFade, uTime, uScroll, uSnow; uniform vec3 uMossC; float pud, mossM, snowM;`).replace(`#include <map_fragment>`,`${t.scroll?`vec4 sampledDiffuseColor = texture2D(map, vMapUv + vec2(uScroll, 0.)); diffuseColor *= sampledDiffuseColor;`:`#include <map_fragment>`}
 ${t.fade?`if (uFade < .99) { vec2 dp = mod(floor(gl_FragCoord.xy), 4.); float bay = mod(dp.x * 5. + dp.y * 7. + dp.x * dp.y * 3., 16.) / 16.; if (bay >= uFade) discard; }`:``}
 vec3 an = abs(vWN); vec2 pw = an.y > .6 ? vWP.xz : an.x > an.z ? vWP.zy : vWP.xy; vec4 n1 = texture2D(uNoise, pw * .037 + .13), n2 = texture2D(uNoise, pw * .21); float up = smoothstep(.45, .9, vWN.y);
 diffuseColor.rgb *= .72 + .5 * mix(n1.b, n2.b, .3); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.55, .49, .4), uGrime * smoothstep(.55, .95, n1.r * .6 + n2.g * .5));
 mossM = uMoss * smoothstep(.98 - .38 * up, 1.22 - .3 * up, n1.b * .62 + n2.r * .42 + n2.a * .22 + uMoss * .12); diffuseColor.rgb = mix(diffuseColor.rgb, uMossC * (.45 + 1.1 * n2.a * n2.g), mossM);
 snowM = uSnow * smoothstep(.25, .75, vWN.y + (n2.g - .5) * .7); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .92, .98) * (.9 + .12 * n2.a), snowM);
 pud = uWet * up * smoothstep(.5, .6, n1.b * .7 + n2.b * .3) * (1. - mossM) * (1. - snowM); diffuseColor.rgb *= 1. - .42 * pud;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness * texture2D(roughnessMap, vRoughnessMapUv${t.scroll?` + vec2(uScroll, 0.)`:``}).b; roughnessFactor = mix(roughnessFactor * (.82 + .4 * n2.g), .93, max(mossM, 0.)); roughnessFactor = mix(roughnessFactor, .6, snowM); roughnessFactor = mix(roughnessFactor, .035, pud);`).replace(`#include <normal_fragment_maps>`,`vec3 mapN; mapN.xy = texture2D(normalMap, vNormalMapUv${t.scroll?` + vec2(uScroll, 0.)`:``}).xy * 2. - 1.; mapN.xy *= normalScale * (1. - .93 * pud) * (1. - .7 * snowM); mapN.z = sqrt(max(.05, 1. - dot(mapN.xy, mapN.xy))); mapN.xy += (vec2(n2.a, n2.g) - .5) * (mossM * 1.1 + snowM * .5); normal = normalize(tbn * mapN);`).replace(`#include <aomap_fragment>`,`float vao = vColor.r; reflectedLight.indirectDiffuse *= mix(.5, 1., vao); `)},r.customProgramCacheKey=()=>`surf`+!!t.scroll+!!t.fade,u2[n]=r}var S2=(e,t=.6,n=0,r={})=>{let i=`p`+e+t+n+JSON.stringify(r);return u2[i]||(u2[i]=new wd({color:e,roughness:t,metalness:n,vertexColors:!r.nc,...r.nc?(({nc:e,...t})=>t)(r):r}))},C2=(e,t=3)=>{let n=`g`+e+t;return u2[n]||(u2[n]=new rs({color:new U(e).multiplyScalar(t),toneMapped:!0,vertexColors:!1}))};function w2(e=`#16474d`,t={}){let n=new wd({color:e,roughness:.06,metalness:0,transparent:!0,opacity:t.op??.9,envMapIntensity:1.6}),r=n.userData.u={uFlow:{value:new B(...t.flow||[.04,.02])},uFoam:{value:t.foam??.25},uZap:{value:0}};return n.onBeforeCompile=e=>{Object.assign(e.uniforms,r,{uNoise:l2.noise,uTime:l2.time}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+y2).replace(`#include <project_vertex>`,b2+`
#include <project_vertex>`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${y2} uniform sampler2D uNoise; uniform float uTime, uFoam, uZap; uniform vec2 uFlow; vec4 wa, wb;`).replace(`#include <map_fragment>`,`vec2 wp = abs(vWN.y) > .5 ? vWP.xz : vWP.xy; wa = texture2D(uNoise, wp * .11 + uFlow * uTime); wb = texture2D(uNoise, wp * .23 - uFlow.yx * uTime * 1.3 + .4); float fo = smoothstep(.92 - uFoam * .42, 1.02 - uFoam * .25, wa.a * .55 + wb.g * .5) * smoothstep(.35, .8, wa.b + uFoam * .3); diffuseColor.rgb = mix(diffuseColor.rgb * (.7 + .6 * wa.b), vec3(.8, .9, .92), fo * .75); diffuseColor.a = mix(diffuseColor.a, 1., fo);`).replace(`#include <normal_fragment_maps>`,`vec2 rp = (vec2(wa.r, wa.b) - .5) * .34 + (vec2(wb.b, wb.r) - .5) * .3; normal = normalize(normal + (viewMatrix * vec4(abs(vWN.y) > .5 ? vec3(rp.x, 0., rp.y) : vec3(rp.x, rp.y, 0.), 0.)).xyz);`).replace(`#include <emissivemap_fragment>`,`float zz = smoothstep(.06, .0, abs(fract(wa.b * 2. + uTime * 1.7) - .5) * (.4 + wb.g)); totalEmissiveRadiance += uZap * (vec3(.9, .85, .25) * zz * 5. + vec3(.12, .2, .5));`)},n.customProgramCacheKey=()=>`water`,n}function T2(e={}){return new Sd({transparent:!0,depthWrite:!1,side:2,fog:!1,uniforms:{uNoise:l2.noise,uTime:l2.time,uDir:{value:e.dir??-1},uC:{value:new U(e.color||`#a9d4dc`)},uA:{value:e.a??.8},uOn:{value:1},uL:{value:e.lit??1},uS:{value:new B(e.sx??1,e.sy??.16)}},vertexShader:`varying vec2 vUv; varying vec3 vP; varying vec3 vN; void main(){ vUv = uv; vP = (modelMatrix * vec4(position, 1.)).xyz; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform sampler2D uNoise; uniform float uTime, uDir, uA, uOn, uL; uniform vec3 uC; uniform vec2 uS; varying vec2 vUv; varying vec3 vP; varying vec3 vN; void main(){ vec2 p = vec2((vP.x + vP.z) * .35 * uS.x, vP.y * uS.y - uTime * uDir * .55); float a = texture2D(uNoise, p).g, b = texture2D(uNoise, p * vec2(2.3, 1.7) + .37 - vec2(0., uTime * uDir * .3)).g; float s = smoothstep(.35, .95, a * .7 + b * .5); float edge = smoothstep(0., .16, vUv.x) * smoothstep(1., .84, vUv.x); float ends = smoothstep(0., .05, vUv.y) * smoothstep(1., .9, vUv.y + (a - .5) * .12); vec3 c = mix(uC * .42, vec3(1.02, 1.06, 1.08), s * .85) * uL; gl_FragColor = vec4(c, uA * uOn * (.42 + .58 * s) * mix(1., edge, .7) * ends);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})}var E2=new V;function e4(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;E2.copy(t),E2[r]=0,E2.normalize();let l=.5*o/(o+s),u=1-E2.angleTo(e)/c;return Math.sign(E2[n])===1?u*l:s/(o+s)+l+l*(1-u)}var t4=class e extends rl{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new V,c=new V,l=new V(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new V,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=e4(m,c,`z`,`y`,i,n),f[a+1]=1-e4(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-e4(m,c,`z`,`y`,i,n),f[a+1]=1-e4(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-e4(m,c,`x`,`z`,i,e),f[a+1]=e4(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-e4(m,c,`x`,`z`,i,e),f[a+1]=1-e4(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-e4(m,c,`x`,`y`,i,e),f[a+1]=1-e4(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=e4(m,c,`x`,`y`,i,e),f[a+1]=1-e4(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},n4=new V,r4=new V,i4=new H,a4=new lr,o4=new mn,s4=new yr,c4=Math.PI,l4=class{constructor(e=36){this.b=new Map,this.chunk=e,this.group=new fi,this.lamps=[],this.spin=[],this.halo=[],this.tris=0}add(e,t,n=0,r=0,i=0,a=0,o=0,s=0,c=1,l=c,u=c,d=1,f={}){return s4.set(a,o,s),o4.setFromEuler(s4),a4.compose(n4.set(n,r,i),o4,r4.set(c,l,u)),this.put(e,t,a4,d,f),this}put(e,t,n,r,i={}){let a=e.uuid+`|`+Math.floor(n.elements[12]/this.chunk)+(i.ns?`n`:``),o=this.b.get(a);o||this.b.set(a,o={mat:e,ns:i.ns,p:[],n:[],u:[],c:[],i:[],v:0});let s=t.attributes.position,c=t.attributes.normal,l=t.attributes.uv,u=t.userData.uv;i4.getNormalMatrix(n);let d=o.v,f=t.index,p=!u,m=s.count;for(let e=0;e<m;e++){if(n4.fromBufferAttribute(s,e).applyMatrix4(n),r4.fromBufferAttribute(c,e).applyMatrix3(i4).normalize(),o.p.push(n4.x,n4.y,n4.z),o.n.push(r4.x,r4.y,r4.z),p){let e=Math.abs(r4.x),t=Math.abs(r4.y),n=Math.abs(r4.z),r=i.uv||.5;n>=e&&n>=t?o.u.push(n4.x*r,n4.y*r):t>=e?o.u.push(n4.x*r,-n4.z*r):o.u.push(n4.z*r,n4.y*r)}else o.u.push(l.getX(e)*u[0],l.getY(e)*u[1]);let t=typeof r==`function`?r(n4,r4):r;o.c.push(t,t,t)}if(f)for(let e=0;e<f.count;e++)o.i.push(d+f.getX(e));else for(let e=0;e<m;e++)o.i.push(d+e);o.v+=m}build(){for(let e of this.b.values()){let t=new vo;t.setAttribute(`position`,new W(e.p,3)),t.setAttribute(`normal`,new W(e.n,3)),t.setAttribute(`uv`,new W(e.u,2)),t.setAttribute(`color`,new W(e.c,3)),t.setIndex(e.v>65535?new ro(e.i,1):new no(e.i,1)),t.computeBoundingSphere();let n=new xs(t,e.mat);n.castShadow=!e.ns&&!e.mat.transparent,n.receiveShadow=!0,n.matrixAutoUpdate=!1,this.group.add(n),this.tris+=e.i.length/3}return this.b.clear(),this.group}lamp(e,t,n,r,i=1,a=9){this.lamps.push({x:e,y:t,z:n,color:r,i,r:a}),this.halo.push({x:e,y:t,z:n,color:r,s:1.5*Math.sqrt(i)})}},u4={},d4=(e,t)=>u4[e]||(u4[e]=t()),X=(e,t,n,r=.03)=>d4(`b${e.toFixed(2)},${t.toFixed(2)},${n.toFixed(2)},${r}`,()=>new t4(e,t,n,1,Math.min(r,e/2.1,t/2.1,n/2.1))),Z=(e,t,n=20,r=e,i=!1)=>d4(`c${e},${t.toFixed(2)},${n},${r},${i}`,()=>{let a=new il(r,e,t,n,1,i);return a.userData.uv=[Math.max(.5,e*c4),t/2],a}),f4=(e,t,n=8,r=28,i=c4*2)=>d4(`t${e},${t},${n},${r},${i}`,()=>{let a=new pd(e,t,n,r,i);return a.userData.uv=[e*2,t*2],a}),p4=(e,t=18,n=12)=>d4(`s${e},${t},${n}`,()=>{let r=new fd(e,t,n);return r.userData.uv=[e*3,e*1.5],r}),m4=e=>d4(`d${e}`,()=>{let t=new fd(e,22,10,0,c4*2,0,c4/2);return t.userData.uv=[e*3,e],t}),h4=(e,t,n=10)=>d4(`k${e},${t},${n}`,()=>{let r=new al(e,t,n);return r.userData.uv=[1,1],r}),g4=(e,t,n=28)=>d4(`l`+e,()=>{let e=new ud(t.map(e=>new B(...e)),n);return e.userData.uv=[1.5,1],e}),_4=(e,t,n,r=24,i=10)=>d4(`u`+e,()=>{let e=new gl(t.map(e=>new V(...e)),!1,`catmullrom`,.2),a=new md(e,r,n,i);return a.userData.uv=[e.getLength()/2,n*c4],a}),v4=(e,t,n,r=.03)=>d4(`e`+e,()=>new sd(t(),{depth:n,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:1,curveSegments:16})),y4=(e,t,n=1,r=1)=>d4(`p${e},${t},${n},${r}`,()=>new dd(e,t,n,r)),b4=(e,t,n,r,i)=>(e.moveTo(t,n),e.lineTo(r,n),e.lineTo(r,i),e.lineTo(t,i),e.closePath(),e),x4=(e,t,n,r=0)=>(e.moveTo(-t/2,r),e.lineTo(-t/2,r+n-t/2),e.absarc(0,r+n-t/2,t/2,c4,0,!0),e.lineTo(t/2,r),e.closePath(),e),S4=(e,t,n,r,i=.45)=>v4(`panel${e},${t.toFixed(2)},${n.toFixed(2)},${JSON.stringify(r)},${i}`,()=>{let i=b4(new ru,-e/2,t,e/2,n);for(let[e,t,n,a,o]of r){let r=new nu;o?b4(r,e-n/2,t,e+n/2,t+a):(r.moveTo(e-n/2,t),r.lineTo(e+n/2,t),r.lineTo(e+n/2,t+a-n/2),r.absarc(e,t+a-n/2,n/2,0,c4,!1),r.closePath()),i.holes.push(r)}return i},i,0),C4=(e,t,n=.22,r=.3)=>v4(`ring${e},${t},${n},${r}`,()=>{let r=new ru,i=e/2,a=t-i;return r.moveTo(i,0),r.lineTo(i+n,0),r.lineTo(i+n,a),r.absarc(0,a,i+n,0,c4,!1),r.lineTo(-i-n,0),r.lineTo(-i,0),r.lineTo(-i,a),r.absarc(0,a,i,c4,0,!0),r.closePath(),r},r,.025),w4=(e,t,n,r)=>{let i=new ru;for(let r=0;r<n;r++){let a=r/n*c4*2,o=c4/n;for(let[n,s]of[[-.5,t],[-.28,e],[.28,e],[.5,t]]){let e=Math.cos(a+n*o*2*.9)*s,t=Math.sin(a+n*o*2*.9)*s;r||n>-.5?i.lineTo(e,t):i.moveTo(e,t)}}if(i.closePath(),r){let e=new nu;e.absarc(0,0,r,0,c4*2,!0),i.holes.push(e)}return i},T4=(e,t,n=.12,r=e*.2,i=0)=>v4(`gear${e},${t},${n},${r},${i}`,()=>{let n=w4(e,e*.86,t,r);for(let t=0;t<i;t++){let r=t/i*c4*2,a=new nu,o=e*.3,s=e*.7,c=c4/i*.66;a.absarc(0,0,s,r-c,r+c,!1),a.absarc(0,0,o,r+c*.75,r-c*.75,!0),a.closePath(),n.holes.push(a)}return n},n,.012),Q={pipe(e,t,n,r,i,a,o,s,c=.1,l=1.6,u=t){let d=new V(n,r,i),f=new V(a,o,s),p=d.distanceTo(f);if(p<.02)return;let m=f.clone().sub(d).normalize(),h=new mn().setFromUnitVectors(new V(0,1,0),m),g=d.clone().add(f).multiplyScalar(.5);e.put(t,Z(c,1,c>.12?20:12),new lr().compose(g,h,new V(1,p,1)),1);let _=Math.max(1,Math.round(p/l));for(let t=0;t<=_;t++){let n=d.clone().lerp(f,t/_);if(e.put(u,Z(c*1.45,c*.5,16),new lr().compose(n,h,new V(1,1,1)),1),c>.1)for(let t=0;t<6;t++){let r=t/6*c4*2,i=new V(Math.cos(r)*c*1.22,0,Math.sin(r)*c*1.22).applyQuaternion(h);e.put(u,Z(c*.12,c*.8,6),new lr().compose(n.clone().add(i),h,new V(1,1,1)),1)}}},elbow(e,t,n,r,i,a,o=0,s=0){e.add(t,f4(a*2.2,a,12,10,c4/2),n,r,i,0,o,s)},wheel(e,t,n,r,i,a=.3,o=0,s=t){e.add(t,f4(a,a*.11,8,24),n,r,i,o);for(let s=0;s<5;s++){let c=s/5*c4*2;e.add(t,Z(a*.06,a,6),n+Math.cos(c)*a*.5,r+Math.sin(c)*a*.5*Math.cos(o),i-Math.sin(c)*a*.5*Math.sin(-o),o,0,c-c4/2)}e.add(s,p4(a*.2),n,r,i)},gauge(e,t,n,r,i,a,o=.22){e.add(t,Z(o,.1,28),r,i,a,c4/2),e.add(n,Z(o*.86,.02,28),r,i,a+.05,c4/2),e.add(t,f4(o*.93,o*.08,8,28),r,i,a+.055);let s=1+Math.sin(r*7.7)*1.4;e.add(E4,X(o*.7,.018,.01,.004),r+Math.cos(s)*o*.28,i+Math.sin(s)*o*.28,a+.066,0,0,s);for(let t=0;t<9;t++){let n=c4*1.25-t/8*c4*1.5;e.add(E4,X(o*.16,.012,.006,.002),r+Math.cos(n)*o*.68,i+Math.sin(n)*o*.68,a+.062,0,0,n)}},lampHang(e,t,n,r,i,a=1.2,o=`#ffc37a`,s=1){e.add(t.dark,Z(.018,a,6),n,r+a/2,i),e.add(t.enamel,g4(`shade`,[[.05,.16],[.09,.14],[.2,.08],[.36,0],[.37,-.02],[.355,-.02],[.18,.06],[.05,.1]]),n,r,i),e.add(t.bulb,p4(.075),n,r-.015,i),e.lamp(n,r-.12,i,o,s)},lampWall(e,t,n,r,i,a=`#ffc37a`,o=.8){e.add(t.metal,Z(.1,.06,16),n,r,i,c4/2),e.add(t.metal,_4(`arm`,[[0,0,0],[0,.12,.14],[0,.1,.3]],.022,10,8),n,r,i),e.add(t.bulb,p4(.1),n,r+.02,i+.32);for(let a=0;a<6;a++){let o=a/6*c4*2;e.add(t.metal,f4(.13,.008,5,12,c4),n,r+.02,i+.32,0,o,c4/2)}e.add(t.metal,m4(.13),n,r+.1,i+.32),e.lamp(n,r,i+.45,a,o)},crate(e,t,n,r,i,a=.7,o=0){e.add(t,X(a,a,a,.01),n,r+a/2,i,0,o);let s=Math.cos(o),c=Math.sin(o);for(let[l,u,d,f]of[[0,.45,1.02,.12],[0,-.45,1.02,.12],[.45,0,.12,1.02],[-.45,0,.12,1.02]])e.add(t,X(a*d,a*f,.04,.008),n+l*a*s+a*.51*c,r+a/2+u*a,i+a*.51*s-l*a*c,0,o,0,1,1,1,.8)},barrel(e,t,n,r,i,a,o=.36,s=.95,c=0,l=0){e.add(t,g4(`brl`,[[0,-.5],[.8,-.5],[.82,-.48],[.94,-.25],[1,0],[.94,.25],[.82,.48],[.8,.5],[.76,.47],[0,.46]],26),r,i,a,c,0,l,o,s,o);for(let[t,u]of[[-.36,.905],[-.14,1],[.14,1],[.36,.905]])e.add(n,Z(1,.07,26,1,!0),r-Math.sin(l)*t*s,i+Math.cos(l)*Math.cos(c)*t*s,a+Math.sin(c)*t*s,c,0,l,o*u*1.02,s,o*u*1.02)},bucket(e,t,n,r,i,a=.3){e.add(t,Z(.72,1,20,1,!0),n,r+a/2,i,0,0,0,a*.55,a,a*.55),e.add(t,Z(.72,.04,20),n,r+.02,i,0,0,0,a*.55,1,a*.55),e.add(t,f4(1,.05,6,22),n,r+a,i,c4/2,0,0,a*.55),e.add(t,f4(1,.035,5,14,c4),n,r+a,i,-.7,0,0,a*.55)},ladder(e,t,n,r,i,a){for(let o of[-.22,.22])e.add(t,Z(.025,a,8),n+o,r+a/2,i);for(let o=0;o<a/.3;o++)e.add(t,Z(.016,.44,6),n,r+.2+o*.3,i,0,0,c4/2)},engine(e,t,n,r,i,a=1){let o=(t,o,s,c,l,...u)=>e.add(t,o,n+s*a,r+c*a,i+l*a,u[0]||0,u[1]||0,u[2]||0,a,a,a,u[3]||1);o(t.stone,X(4.2,.5,1.7,.05),0,.25,0),o(t.paint,X(3.7,.22,1.3,.03),0,.6,0),o(t.paint,Z(.5,1.5,28),-1.2,1.3,0,0,0,c4/2);for(let e of[-1.98,-.42]){o(t.brass,Z(.56,.1,28),e,1.3,0,0,0,c4/2);for(let n=0;n<10;n++){let r=n/10*c4*2;o(t.metal,Z(.035,.16,6),e,1.3+Math.sin(r)*.48,Math.cos(r)*.48,0,0,c4/2)}}for(let e of[-1.6,-1.2,-.8])o(t.brass,Z(.512,.07,28),e,1.3,0,0,0,c4/2);o(t.steel,Z(.07,1.5,12),.3,1.3,0,0,0,c4/2),o(t.paint,X(.3,1.4,.3,.03),1.3,1.3,-.42),o(t.paint,X(.3,1.4,.3,.03),1.3,1.3,.42),o(t.brass,Z(.2,1.3,18),1.3,1.95,0,c4/2),Q.gauge(e,t.brass,t.face,n-1.2*a,r+2.2*a,i+.1*a,.24*a),o(t.brass,Z(.04,.4,8),-1.2,1.95,0),o(t.brass,m4(.22),-.6,1.75,0),o(t.brass,Z(.05,.5,10),-.6,2.1,0),e.spin.push({k:`fly`,x:n+1.3*a,y:r+1.95*a,z:i+.85*a,s:a*1.25,v:1.6})},boiler(e,t,n,r,i,a=1){let o=(t,o,s,c,l,...u)=>e.add(t,o,n+s*a,r+c*a,i+l*a,u[0]||0,u[1]||0,u[2]||0,a);o(t.stone,X(2.2,.4,2,.05),0,.2,0),o(t.paint,Z(.85,2.6,32),0,1.7,0),o(t.paint,m4(.85),0,3,0);for(let e of[.55,1.35,2.15,2.95]){o(t.metal,Z(.88,.1,32),0,e,0);for(let n=0;n<14;n++){let r=n/14*c4;o(t.metal,p4(.03,6,5),Math.cos(r)*.885,e,Math.sin(r)*.885)}}o(t.metal,X(.7,.55,.1,.03),0,1,.84),o(t.fire,X(.44,.3,.04,.01),0,1,.9);for(let e=0;e<4;e++)o(t.metal,X(.03,.32,.04,.01),-.15+e*.1,1,.925);o(t.brass,Z(.14,.8,14),0,4,0),Q.gauge(e,t.brass,t.face,n+.02,r+2.35*a,i+.9*a,.2*a),Q.wheel(e,t.red,n+.5*a,r+1.75*a,i+.95*a,.16*a),e.lamp(n,r+1*a,i+1.2*a,`#ff7a2e`,.9)},sign(e,t,n,r,i,a,o,s){if(e.add(t.enamelB,X(a,o,.03,.02),n,r,i),e.add(t.enamel,X(a*.9,o*.84,.034,.015),n,r,i+.004),s===`arrow`)e.add(t.enamelB,X(a*.42,o*.16,.02,.004),n-a*.08,r,i+.02),e.add(t.enamelB,h4(o*.24,a*.24,3),n+a*.22,r,i+.015,0,0,-c4/2,1,1,.12);else if(s===`drop`)e.add(t.sea,p4(o*.2),n,r-o*.07,i+.02,0,0,0,1,1,.15),e.add(t.sea,h4(o*.18,o*.36,14),n,r+o*.16,i+.02,0,0,0,1,1,.15);else if(s===`zap`)e.add(t.warn,X(a*.12,o*.4,.02,.003),n-a*.05,r+o*.14,i+.02,0,0,-.5),e.add(t.warn,X(a*.12,o*.4,.02,.003),n+a*.05,r-o*.14,i+.02,0,0,-.5);else for(let s=0;s<3;s++)e.add(t.enamelB,X(a*(.6-s*.12),o*.09,.02,.003),n,r+o*(.2-s*.2),i+.02)},chain(e,t,n,r,i,a,o=.07){let s=Math.floor((i-r)/(o*1.5));for(let i=0;i<s;i++)e.add(t,f4(o*.6,o*.16,5,10),n,r+i*o*1.5,a,0,i%2?c4/2:0,0,.8,1.25,.8)},bench(e,t,n,r,i){for(let a=0;a<3;a++)e.add(t.wood,X(1.7,.05,.13,.012),n,r+.46,i-.16+a*.16,0,0,0,1,1,1,.9+.1*a);for(let a of[-.7,.7])e.add(t.metal,X(.05,.44,.4,.01),n+a,r+.22,i),e.add(t.metal,X(.05,.5,.04,.01),n+a,r+.72,i-.22,-.12);for(let a=0;a<2;a++)e.add(t.wood,X(1.7,.13,.04,.012),n,r+.68+a*.18,i-.24-a*.02,-.12)}},E4=new wd({color:`#141210`,roughness:.6,vertexColors:!0}),e3=Math.PI,t3=-2.4,n3=1.3,r3={back:t3,front:n3},i3=[{wall:[`pump`,{grime:.5}],wain:[`sea`,{grime:.3}],ring:[`sea`,{}],floor:[`floor`,{wet:.9,grime:.6}],body:[`ashlar`,{moss:.55,grime:.6}],cap:[`ashlar`,{color:`#fff1d6`,moss:.15}],tier:[`sea`,{grime:.4}],tierTop:[`quarry`,{wet:.6}],far:[`pump`,{color:`#b7a887`,grime:.9}],metal:`iron`,key:`#ffdfae`,ki:4.3,dir:[-.62,1,.8],fill:`#8fb6c8`,fi:.5,env:.62,sky:[`#d9e6e4`,`#f3e3c0`],fog:`#b9a988`,fd:.006,lamp:`#ffbe73`,water:`#1c5a58`,bloom:.5,grade:[1.03,1,.95],win:`#fff0cc`,gobo:1,shaft:`#ffe3ae`},{wall:[`metro`,{grime:.9}],wain:[`navy`,{grime:.6}],ring:[`navy`,{}],floor:[`slate`,{wet:1,grime:.7}],body:[`soot`,{moss:.4,grime:.8}],cap:[`granite`,{color:`#dfe4e4`}],tier:[`navy`,{grime:.4}],tierTop:[`slate`,{wet:.8}],far:[`metro`,{color:`#6e7a78`,grime:1}],metal:`steel`,key:`#ffd9a0`,ki:1.5,dir:[-.3,1,.55],fill:`#4f7f98`,fi:.3,env:.3,sky:[`#0a0f12`,`#10181b`],fog:`#0c1214`,fd:.03,lamp:`#ffb765`,water:`#0d3034`,bloom:.75,grade:[1.02,1,.98],shaft:null},{wall:[`icestone`,{snow:.8}],wain:[`ice`,{snow:.7}],ring:[`ice`,{}],floor:[`slate`,{snow:1,wet:.3}],body:[`icestone`,{snow:.9}],cap:[`ice`,{snow:1}],tier:[`slate`,{color:`#a9c6dd`,snow:.25,grime:.1}],tierTop:[`snow`,{}],far:[`icestone`,{snow:.8}],metal:`steel`,key:`#fff0d2`,ki:4.6,dir:[-.95,.75,.7],fill:`#7fb4ea`,fi:.9,env:.85,sky:[`#5d9ed8`,`#f6dcc0`],fog:`#bfd8ea`,fd:.009,lamp:`#ffc98a`,water:`#2f86a8`,bloom:.5,grade:[.98,1,1.05],win:`#d8efff`,shaft:`#e8f4ff`,open:1,snow:1},{wall:[`ashlar`,{moss:1,grime:.7}],wain:[`planks`,{moss:.5}],ring:[`granite`,{moss:.7}],floor:[`planks`,{wet:1,moss:.35}],body:[`ashlar`,{moss:1,grime:.7}],cap:[`planks`,{color:`#ffe9c8`}],tier:[`planks`,{moss:.4}],tierTop:[`planks`,{wet:.5}],far:[`ashlar`,{moss:.6}],metal:`rust`,key:`#9db9ff`,ki:2.2,dir:[-.5,1,.9],fill:`#ff9d62`,fi:.55,env:.5,sky:[`#1b2d5e`,`#e08a6a`],fog:`#46557e`,fd:.013,lamp:`#ffb055`,water:`#143a4e`,bloom:.85,grade:[1,.99,1.05],win:`#ffcf7a`,open:1,dusk:1},{wall:[`granite`,{moss:.3,grime:.7}],wain:[`steel`,{grime:.6}],ring:[`steel`,{}],floor:[`granite`,{wet:1}],body:[`granite`,{moss:.4,grime:.8}],cap:[`steel`,{color:`#e9eef2`}],tier:[`steel`,{grime:.5}],tierTop:[`steel`,{wet:.8}],far:[`granite`,{grime:1}],metal:`red`,key:`#c4d6ff`,ki:2.9,dir:[-.7,1,.75],fill:`#ff9a50`,fi:.4,env:.42,sky:[`#070c1c`,`#24385c`],fog:`#1c2940`,fd:.014,lamp:`#ffcf8c`,water:`#0f2c3c`,bloom:.85,grade:[.99,1,1.06],win:`#ffd28a`,open:1,night:1},{wall:[`soot`,{moss:.7,grime:.9}],wain:[`iron`,{grime:.7}],ring:[`granite`,{moss:.7}],floor:[`slate`,{wet:1,moss:.4,color:`#d8c4b0`}],body:[`soot`,{moss:.8,grime:.9}],cap:[`granite`,{color:`#ffe6cf`,moss:.3}],tier:[`iron`,{grime:.4}],tierTop:[`planks`,{wet:.6,moss:.3}],far:[`soot`,{color:`#8f7a70`,moss:.6}],metal:`rust`,key:`#ffd2a8`,ki:2.5,dir:[-.45,1,.7],fill:`#6f8fd0`,fi:.5,env:.36,sky:[`#15121f`,`#4a2f3a`],fog:`#2a2029`,fd:.02,lamp:`#ffc48a`,water:`#26321f`,bloom:.9,grade:[.98,1,1.02],win:`#ffb067`,shaft:`#8a6a55`}],a3=e=>{let t=Math.sin(e*127.1+31.7)*43758.5453;return t-Math.floor(t)},o3=[],s3=()=>{o3.length=0},c3=new Sd({transparent:!0,uniforms:{uNoise:l2.noise,uTime:l2.time},vertexShader:`varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vP = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform sampler2D uNoise; uniform float uTime; varying vec2 vUv; varying vec3 vP; void main(){ float n = texture2D(uNoise, vP.xy * .12 + vec2(uTime * .02, uTime * .013)).b; vec3 c = mix(vec3(.004, .02, .026), vec3(.02, .11, .12), vUv.y * vUv.y) * (.7 + n * .7); gl_FragColor = vec4(c, .95);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),l3=Math.PI,u3=e=>{let t=new l4(1e6);return e(t),t.build()},d3=class{constructor(e=1400){this.n=e,this.i=0,this.p=new Float32Array(e*4),this.v=new Float32Array(e*4),this.c=new Float32Array(e*4),this.k=new Float32Array(e*4),this.g=new Float32Array(e),this.life=new Float32Array(e),this.max=new Float32Array(e).fill(1),this.sz=new Float32Array(e*2);let t=new bp;t.index=new to(new Uint16Array([0,1,2,0,2,3]),1),t.setAttribute(`position`,new W([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));let n=(e,t)=>{let n=new dc(e,t);return n.setUsage(yt),n};t.setAttribute(`ip`,this.ap=n(this.p,4)),t.setAttribute(`ic`,this.ac=n(this.c,4)),t.setAttribute(`ik`,this.ak=n(this.k,4)),t.instanceCount=e,this.mesh=new xs(t,new Sd({transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{uNoise:l2.noise,uL:{value:new U(1,1,1)}},vertexShader:`attribute vec4 ip, ic, ik; varying vec2 vU; varying vec4 vC; varying vec2 vK; void main(){ vU = position.xy; vC = ic; vK = vec2(ik.x, ik.w); vec4 p = viewMatrix * vec4(ip.xyz, 1.); float s = sin(ik.y), c = cos(ik.y); vec2 q = position.xy * vec2(1., ik.z); q = mat2(c, s, -s, c) * q; p.xy += q * ip.w; gl_Position = projectionMatrix * p; }`,fragmentShader:`uniform sampler2D uNoise; uniform vec3 uL; varying vec2 vU; varying vec4 vC; varying vec2 vK; void main(){ float d = length(vU); if (d > 1.) discard; float a; vec3 c = vC.rgb; float add = 0.; if (vK.x < .5) { float n = texture2D(uNoise, vU * .16 + vK.y).g; a = smoothstep(1., .1, d + (n - .5) * .9) * .8; c *= uL * (.75 + .4 * n + .2 * vU.y); } else if (vK.x < 1.5) { a = smoothstep(1., .55, d); c = c * uL * (.5 + .7 * smoothstep(.2, 1., vU.y * .6 + .5)) + smoothstep(.3, .0, length(vU - vec2(-.25, .35))) * .9; } else if (vK.x < 2.5) { a = pow(1. - d, 2.); add = 1.; } else { float n = texture2D(uNoise, vU * .22 + vK.y).a; float n3 = texture2D(uNoise, vU * .5 + vK.y * 3.).g; a = smoothstep(1.05, .35, d + (n - .5) * 1.1 + (n3 - .5) * .7); c *= uL * (.7 + .35 * vU.y + .3 * n); } a *= vC.a; gl_FragColor = vec4(c * a, a * (1. - add)); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}add(e,t,n,r,i,a,o,s,c,l,u=0,d=1,f=0,p=1,m=1,h=0){let g=this.i;this.i=(g+1)%this.n;let _=g*4;this.p[_]=e,this.p[_+1]=t,this.p[_+2]=n,this.p[_+3]=o,this.v[_]=r,this.v[_+1]=i,this.v[_+2]=a,this.v[_+3]=p,this.c[_]=l[0],this.c[_+1]=l[1],this.c[_+2]=l[2],this.c[_+3]=d,this.k[_]=u,this.k[_+1]=Math.random()*6.28,this.k[_+2]=m,this.k[_+3]=Math.random(),this.g[g]=f,this.life[g]=this.max[g]=c,this.sz[g*2]=d,this.sz[g*2+1]=s,this.spinA=h}burst(e,t,n,r,i,a,o,s,c,l={}){for(let u=0;u<e;u++){let e=l.dir===void 0?Math.random()*6.28:l.dir+(Math.random()-.5)*(l.spread??1),u=i*(.35+Math.random()*.8);this.add(t+(Math.random()-.5)*(l.w||.3),n+(Math.random()-.5)*(l.h||.2),r+(Math.random()-.5)*(l.d||.8),Math.cos(e)*u,Math.sin(e)*u+(l.up||0),(Math.random()-.5)*u*.7,a*(.6+Math.random()*.8),l.grow??.5,o*(.6+Math.random()*.7),s,c,l.a??1,l.g??0,l.drag??1.5,l.st??1)}}step(e){let{p:t,v:n,c:r,k:i,life:a,max:o,sz:s}=this;for(let c=0;c<this.n;c++){if(a[c]<=0)continue;let l=c*4;if(a[c]-=e,a[c]<=0){t[l+3]=0;continue}let u=Math.exp(-n[l+3]*e);n[l]*=u,n[l+1]=n[l+1]*u-this.g[c]*e,n[l+2]*=u,t[l]+=n[l]*e,t[l+1]+=n[l+1]*e,t[l+2]+=n[l+2]*e,t[l+3]+=s[c*2+1]*e;let d=a[c]/o[c];r[l+3]=s[c*2]*Math.min(1,d*2.2)*Math.min(1,(1-d)*12+.3),i[l+2]===1?i[l+1]+=e*.6:i[l+1]=Math.atan2(n[l+1],n[l])-Math.PI/2}this.ap.needsUpdate=this.ac.needsUpdate=this.ak.needsUpdate=!0}},f3=new vo;f3.setAttribute(`position`,new W([-1,-1,0,3,-1,0,-1,3,0],3));var p3=`varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,m3=(e,t)=>new Sd({vertexShader:p3,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}),h3=class{constructor(e){this.R=e,this.cam=new _p(-1,1,1,-1,0,1),this.q=new xs(f3,null),this.q.frustumCulled=!1,this.s=new xi,this.s.add(this.q),this.ao=1,this.bloom=.6,this.grade=new V(1,1,1),this.flash=0,this.dof=0,this.msaa=4,this.mAO=m3(`uniform sampler2D tD; uniform vec2 px; uniform float n, f, tanF, asp; varying vec2 vUv; float lz(vec2 u){ float d = texture2D(tD, u).x; return n * f / (f - d * (f - n)); } vec3 vp(vec2 u){ float z = lz(u); return vec3((u * 2. - 1.) * vec2(asp, 1.) * tanF * z, -z); } float h(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
 void main(){ vec3 p = vp(vUv); if (-p.z > 60.) { gl_FragColor = vec4(1.); return; } vec3 a = vp(vUv + vec2(px.x, 0.)) - p, a2 = p - vp(vUv - vec2(px.x, 0.)), b = vp(vUv + vec2(0., px.y)) - p, b2 = p - vp(vUv - vec2(0., px.y)); a = abs(a.z) < abs(a2.z) ? a : a2; b = abs(b.z) < abs(b2.z) ? b : b2; vec3 N = normalize(cross(a, b)); float r = h(gl_FragCoord.xy) * 6.283, oc = 0.; float R = .75, sr = R / (tanF * -p.z) * .5; for (int i = 0; i < 12; i++) { float fi = (float(i) + .5) / 12., an = r + float(i) * 2.39996; vec2 o = vec2(cos(an) / asp, sin(an)) * sr * sqrt(fi) ; vec3 v = vp(vUv + o) - p; float d = length(v); oc += max(0., dot(v / (d + 1e-4), N) - .08) * smoothstep(R * 1.6, R * .2, d); } gl_FragColor = vec4(vec3(clamp(1. - oc / 12. * 2.1, 0., 1.)), 1.); }`,{tD:{value:null},px:{value:new B},n:{value:.1},f:{value:100},tanF:{value:.3},asp:{value:1}}),this.mBlur=m3(`uniform sampler2D t; uniform vec2 d; varying vec2 vUv; void main(){ float s = 0.; for (int i = -2; i < 3; i++) for (int j = -2; j < 3; j++) s += texture2D(t, vUv + vec2(float(i), float(j)) * d).r; gl_FragColor = vec4(vec3(s / 25.), 1.); }`,{t:{value:null},d:{value:new B}}),this.mDown=m3(`uniform sampler2D t; uniform vec2 px; uniform float first; varying vec2 vUv; vec3 g(vec2 o){ vec3 c = min(texture2D(t, vUv + o * px).rgb, vec3(24.)); if (first > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.75, 2.2, l); c /= 1. + l * .12; } return c; } void main(){ vec3 c = g(vec2(0.)) * 4.; c += g(vec2(-1., -1.)) + g(vec2(1., -1.)) + g(vec2(-1., 1.)) + g(vec2(1., 1.)); gl_FragColor = vec4(c / 8., 1.); }`,{t:{value:null},px:{value:new B},first:{value:0}}),this.mUp=m3(`uniform sampler2D t, b; uniform vec2 px; varying vec2 vUv; void main(){ vec3 c = vec3(0.); for (int i = -1; i < 2; i++) for (int j = -1; j < 2; j++) c += texture2D(t, vUv + vec2(float(i), float(j)) * px * 1.2).rgb * (i == 0 ? 2. : 1.) * (j == 0 ? 2. : 1.); gl_FragColor = vec4(c / 16. * .92 + texture2D(b, vUv).rgb, 1.); }`,{t:{value:null},b:{value:null},px:{value:new B}}),this.mFin=m3(`uniform sampler2D t, ao, bl; uniform float uAO, uB, uFlash, uT, uDark, uExp, uSharp; uniform vec3 uG; uniform vec2 px; varying vec2 vUv;
 vec3 agx(vec3 v){ const mat3 I = mat3(.856627153315983, .137318972929847, .11189821299995, .0951212405381588, .761241990602591, .0767994186031903, .0482516061458583, .101439036467562, .811302368396859); const mat3 O = mat3(1.1271005818144368, -.1413297634984383, -.14132976349843826, -.11060664309660323, 1.157823702216272, -.11060664309660294, -.016493938717834573, -.016493938717834257, 1.2519364065950405); const mat3 S = mat3(.6274, .0691, .0164, .3293, .9195, .0880, .0433, .0113, .8956); const mat3 B = mat3(1.6605, -.1246, -.0182, -.5876, 1.1329, -.1006, -.0728, -.0083, 1.1187); v = I * (S * v); v = clamp((log2(max(v, 1e-10)) + 12.47393) / 16.5, 0., 1.); vec3 x2 = v * v, x4 = x2 * x2; v = 15.5 * x4 * x2 - 40.14 * x4 * v + 31.96 * x4 - 6.868 * x2 * v + .4298 * x2 + .1191 * v - .00232; float l = dot(v, vec3(.2126, .7152, .0722)); v = pow(max(v, 0.), vec3(1.27)); v = l + 1.42 * (v - l); v = O * v; v = pow(max(v, 0.), vec3(2.2)); return clamp(B * v, 0., 1.); }
 void main(){ vec3 c = texture2D(t, vUv).rgb; vec3 nb = texture2D(t, vUv + vec2(px.x, 0.)).rgb + texture2D(t, vUv - vec2(px.x, 0.)).rgb + texture2D(t, vUv + vec2(0., px.y)).rgb + texture2D(t, vUv - vec2(0., px.y)).rgb; c = max(vec3(0.), c + clamp((c - nb * .25) * uSharp, -.25 * c, .25 * c)); float a = mix(1., texture2D(ao, vUv).r, uAO); float lm = max(c.r, max(c.g, c.b)); c *= mix(a, 1., smoothstep(1.5, 4., lm)); c += texture2D(bl, vUv).rgb * uB; vec2 q = vUv - .5; c *= 1. - dot(q, q) * .62; c = agx(c * uG * uExp); c = pow(c, vec3(1. / 2.2)); float g = fract(sin(dot(gl_FragCoord.xy + fract(uT) * 61., vec2(12.9898, 78.233))) * 43758.5453); c += (g - .5) * .012; c = mix(c, vec3(1., .98, .92), uFlash); c *= 1. - uDark; gl_FragColor = vec4(c, 1.); }`,{t:{value:null},ao:{value:null},bl:{value:null},uAO:{value:1},uB:{value:.1},uFlash:{value:0},uT:{value:0},uDark:{value:0},uExp:{value:1.15},uSharp:{value:.35},uG:{value:this.grade},px:{value:new B}})}size(e,t){if(this.w===e&&this.h===t&&this.rt?.samples===this.msaa)return;this.w=e,this.h=t,this.rt?.dispose(),this.aoA?.dispose(),this.aoB?.dispose(),this.ch?.forEach(e=>{e[0].dispose(),e[1].dispose()});let n={type:_,minFilter:s,magFilter:s,depthBuffer:!1};this.rt=new or(e,t,{...n,depthBuffer:!0,samples:this.msaa}),this.rt.depthTexture=new el(e,t,h);let r=[e>>1,t>>1];this.aoA=new or(...r,{depthBuffer:!1}),this.aoB=new or(...r,{depthBuffer:!1}),this.ch=[];let i=e>>1,a=t>>1;for(let e=0;e<6&&a>8;e++)this.ch.push([new or(i,a,n),new or(i,a,n)]),i>>=1,a>>=1}pass(e,t){this.q.material=e,this.R.setRenderTarget(t),this.R.render(this.s,this.cam)}render(e,t,n){let r=this.R;r.setRenderTarget(this.rt),r.render(e,t);let i=this.mFin.uniforms;if(this.ao>0){let e=this.mAO.uniforms;e.tD.value=this.rt.depthTexture,e.px.value.set(1/this.w,1/this.h),e.n.value=t.near,e.f.value=t.far,e.tanF.value=Math.tan(t.fov*Math.PI/360),e.asp.value=t.aspect,this.pass(this.mAO,this.aoA),this.mBlur.uniforms.t.value=this.aoA.texture,this.mBlur.uniforms.d.value.set(1/(this.w>>1),1/(this.h>>1)),this.pass(this.mBlur,this.aoB)}let a=this.rt.texture,o=this.w,s=this.h,c=this.mDown.uniforms;this.ch.forEach(([e],t)=>{c.t.value=a,c.px.value.set(1/o,1/s),c.first.value=+!t,this.pass(this.mDown,e),a=e.texture,o=e.width,s=e.height});let l=this.ch.at(-1)[0],u=this.mUp.uniforms;for(let e=this.ch.length-2;e>=0;e--)u.t.value=l.texture,u.b.value=this.ch[e][0].texture,u.px.value.set(1/l.width,1/l.height),this.pass(this.mUp,this.ch[e][1]),l=this.ch[e][1];i.t.value=this.rt.texture,i.ao.value=this.aoB.texture,i.bl.value=l.texture,i.uAO.value=this.ao,i.uB.value=.11*this.bloom,i.uFlash.value=this.flash,i.uT.value=n,i.px.value.set(1/this.w,1/this.h),i.uDark.value=this.dark||0,i.uExp.value=this.exp||1.15,this.pass(this.mFin,null)}},g3=Math.PI,_3=(e,t,n)=>e+(t-e)*n,v3=(e,t,n)=>e<t?t:e>n?n:e,y3=new lr,b3=new V,x3=new mn,S3=new V,C3=new U,w3={low:{shells:4,shadow:1024,ao:0,msaa:0,lights:2,px:1,parts:.4,shafts:0,max:1280},medium:{shells:7,shadow:2048,ao:1,msaa:2,lights:4,px:1,parts:.7,shafts:1,max:1920},high:{shells:11,shadow:2048,ao:1,msaa:4,lights:5,px:1.5,parts:1,shafts:1,max:2560},ultra:{shells:16,shadow:4096,ao:1,msaa:4,lights:6,px:2,parts:1,shafts:1,max:3840}},T3=class{constructor(e,t,n=`high`,r=!1){this.canvas=e,this.base=t;let i=this.R=new iv({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1});i.outputColorSpace=mt,i.toneMapping=0,i.shadowMap.enabled=!0,i.shadowMap.type=1,i.info.autoReset=!1,g2(t,r,i.capabilities.getMaxAnisotropy()>8?8:4),this.scene=new xi,this.cam=new mp(35,16/9,.5,260),this.post=new h3(i),this.pm=new dh(i),this.envs={},this.key=new yp(`#fff`,3),this.key.castShadow=!0,this.key.shadow.radius=3.2,this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.035,this.scene.add(this.key,this.key.target),this.fill=new yp(`#fff`,.6),this.scene.add(this.fill,this.fill.target),this.amb=new np(`#fff`,`#443`,0),this.scene.add(this.amb),this.fx=new d3,this.scene.add(this.fx.mesh),this.camP=new V(0,2,14),this.camT=new V,this.shake=0,this.scale=1,this.t=0,this.root=null,this.toys=new Map,this.free={},this.lights=[],this.bumps=[],this.opts={shake:1},this.setQ(n)}async load(){await e2(this.base)}setQ(e){this.qn=e;let t=this.q=w3[e];Ey.shells=t.shells,Ey.cov.value=t.msaa?.06:.45,this.post.ao=t.ao,this.post.msaa=t.msaa,this.key.shadow.mapSize.set(t.shadow,t.shadow),this.key.shadow.map?.dispose(),this.key.shadow.map=null;for(let e of this.lights)this.scene.remove(e);this.lights=Array.from({length:t.lights},()=>{let e=new gp(`#fff`,0,12,1.7);return this.scene.add(e),e});for(let e of this.toys.values())e.setShells?.(t.shells);for(let e of Object.values(this.free))for(let n of e)n.setShells(t.shells);this.w0=0}resize(){let e=Math.min(window.devicePixelRatio||1,this.q.px),t=this.canvas.clientWidth||innerWidth,n=this.canvas.clientHeight||innerHeight,r=t*e,i=n*e,a=Math.min(1,this.q.max/Math.max(r,i))*this.scale;r=Math.max(320,Math.round(r*a)),i=Math.max(200,Math.round(i*a)),(r!==this.w0||i!==this.h0)&&(this.w0=r,this.h0=i,this.R.setSize(r,i,!1),this.post.size(r,i),this.cam.aspect=r/i,this.cam.updateProjectionMatrix())}toy(e,t={}){let n=this.free[e],r=n&&n.pop();return r||=new i2(e,{fur:{gus:.036,etta:.036,clamp:.05,bung:.05,frost:.05,knot:.06}[e]??.042,shells:e.length>1?1:.75,...t}),r.group.visible=!0,r.group.scale.setScalar(1),r.group.rotation.set(0,0,0),r.flash(0),r.glow(0),r.fl=0,r.spin=0,this.root.add(r.group),r}drop(e){e.keep=0,e.spr={},e.group.removeFromParent(),(this.free[e.name]||(this.free[e.name]=[])).push(e)}clear(){for(let e of this.toys.values())this.drop(e);this.toys.clear(),this.root&&(this.root.removeFromParent(),this.root.traverse(e=>{e.isMesh&&!e.isSkinnedMesh&&e.userData.own!==!1&&e.geometry.attributes.color&&!e.geometry.userData.keep&&e.geometry.dispose()})),this.root=new fi,this.scene.add(this.root),this.bumps=[],this.dyn=[],s3()}setLevel(e,t,n={}){this.clear(),this.mode=`play`,this.shake=0,this.L=e,this.w=t;let r=e.place,i=i3[r];this.LK=i,this.pl=r,this.skyM&&this.skyM.removeFromParent(),this.skyM=function(e){let t=i3[e],n=new xs(new fd(180,24,16),new Sd({side:1,depthWrite:!1,fog:!1,uniforms:{a:{value:new U(t.sky[0])},b:{value:new U(t.sky[1])},uNoise:l2.noise,uTime:l2.time,uK:{value:new ir(t.night?1:t.dusk?.55:0,t.night?1:t.dusk?.7:1.6,+!!t.open,0)},uStorm:{value:0}},vertexShader:`varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform vec3 a, b; uniform sampler2D uNoise; uniform float uTime, uStorm; uniform vec4 uK; varying vec3 d; void main(){ vec3 q = normalize(d); float h = clamp(q.y * 1.7 + .12, 0., 1.); vec3 c = mix(b, a, pow(h, .55)); vec2 p = q.xy / (abs(q.z) + .35); float n = texture2D(uNoise, p * vec2(.16, .34) + vec2(uTime * .0016, 0.)).b, n2 = texture2D(uNoise, p * vec2(.42, .8) + vec2(uTime * .003, .3)).g; float cl = smoothstep(.45, .85, n * .75 + n2 * .35); c = mix(c, mix(b * 1.25, a * .8, .35), cl * .75 * uK.z);
 vec2 sp = p * 60.; vec2 si = floor(sp); float sr = fract(sin(dot(si, vec2(12.98, 78.2))) * 43758.5); vec2 sf = fract(sp) - .5; c += uK.x * step(.965, sr) * smoothstep(.16, .0, length(sf)) * (.6 + .4 * sin(uTime * 2. + sr * 90.)) * (1. - cl) * h * 1.6;
 vec2 mo = p - vec2(-.42, .5); float md = length(mo); if (uK.x > .4) { float disk = smoothstep(.078, .074, md); float cr = texture2D(uNoise, mo * 2.2 + .5).b; c = mix(c, vec3(1.9, 1.85, 1.7) * (.6 + .5 * cr), disk * (1. - cl * .6)); c += vec3(.35, .42, .6) * exp(-md * 5.) * uK.x * .8; } else { vec2 su = p - vec2(-.75, .22); c += vec3(1.6, 1.15, .7) * exp(-length(su) * 3.4) * uK.y; c += vec3(6., 5., 3.6) * smoothstep(.09, .05, length(su)); } c += uStorm * vec3(.7, .8, 1.) * (.4 + cl); gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return n.frustumCulled=!1,n.renderOrder=-10,n}(r),this.scene.add(this.skyM),this.scene.environment=this.envs[r]||(this.envs[r]=function(e,t){let n=i3[e],r=new xi,i=(e,t,n,i,a,o,s,c)=>{let l=new xs(new rl(o,s,c),new rs({color:new U(e).multiplyScalar(t)}));l.position.set(n,i,a),r.add(l)};r.background=new U(n.fog).clone().lerp(new U(n.sky[0]),.4).multiplyScalar(e===1||e===5?.5:.8),i(n.sky[1],.8,0,-9,0,40,.5,40),i(n.key,9*Math.min(1,n.ki/3),-7,8,7,4,3,2),i(n.key,6,6,8,6,2,4,1);for(let e=0;e<6;e++)i(n.lamp,7,-10+e*4,3,-9,.8,.8,.3);for(let e=0;e<4;e++)i(n.win||n.key,3.2,-9+e*6,3,10,2,4,.3);return i(`#0a0a0a`,1,0,0,11,40,.7,.3),i(n.fill,2.5,11,1,0,.4,8,8),t.fromScene(r,.03).texture}(r,this.pm)),this.night=n.night||0,this.storm=n.storm||0;let a=this.night?.42:1;this.scene.environmentIntensity=i.env*(this.night?.5:1)*(e.dark?1-.55*e.dark:1),this.scene.fog=new bi(new U(i.fog).multiplyScalar(this.night?.25:1).getHex(),i.fd*(this.storm?1.7:1)),this.key.color.set(this.night?`#8fa8ff`:i.key),this.key.intensity=i.ki*a*(e.dark?1-.8*e.dark:1),this.fill.color.set(i.fill),this.fill.intensity=i.fi*(e.dark?.4:1),this.keyDir=new V(...i.dir).normalize(),this.post.bloom=i.bloom,this.post.grade.set(...i.grade),this.post.exp=i.exp||1.6,this.fx.mesh.material.uniforms.uL.value.set(i.key).multiplyScalar(i.ki>3?1.1:i.ki>2?.75:.55).multiplyScalar(a),this.place=function(e,t){let n=e.place,r=function(e){let t=i3[e],n=e=>x2(e[0],e[1]),r={lip:x2(t.cap[0],{...t.cap[1],lip:1}),wall:n(t.wall),wain:n(t.wain),ring:n(t.ring),floor:n(t.floor),body:n(t.body),cap:n(t.cap),tier:n(t.tier),tierTop:n(t.tierTop),far:n(t.far),paint:x2(t.metal,{grime:.5,metal:.25}),metal:x2(`steel`,{grime:.6,metal:.7}),steel:x2(`steel`,{metal:.9,color:`#dfe6ea`,grime:.1}),brass:x2(`brass`,{metal:1,grime:.5}),iron:x2(`iron`,{metal:.3}),rust:x2(`rust`,{metal:.4}),red:x2(`red`,{metal:.2,grime:.4}),wood:x2(`planks`,{grime:.5}),stone:x2(`granite`,{grime:.5,moss:e===3?.6:.1}),ice:x2(`ice`,{snow:.5}),berg:x2(`ice`,{snow:1,color:`#c4d6e2`,grime:.2}),snow:x2(`snow`,{}),planks:x2(`planks`,{moss:.4}),dark:S2(`#1a1b1c`,.55,.6),face:S2(`#f6efdc`,.35),enamel:S2(`#f2ead6`,.25),enamelB:S2(`#0e4f66`,.25),sea:S2(`#1b7f92`,.3),warn:S2(`#ffe14d`,.4),rope:S2(`#a58a5c`,.95),cloth:S2(`#c9553c`,.95),cloth2:S2(`#33506e`,.95),leaf:S2(`#4e6b2a`,.85,0,{side:2}),glassG:S2(`#2f6b46`,.1),paper:S2(`#e9dcc0`,.9),bulb:C2(t.lamp,7),fire:C2(`#ff6a1e`,4),win:C2(t.win||`#ffd9a0`,1.7)};return r.lip.userData.lit||(r.lip.userData.lit=1,r.lip.color.multiplyScalar(1.5),r.lip.emissive.set(`#fff0d4`),r.lip.emissiveIntensity=.055),r}(n),i=i3[n],a=new l4,o=new l4,s=new fi,c=e.i*7919+13,l=()=>{c=c+0x6d2b79f5|0;let e=Math.imul(c^c>>>15,1|c);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296},u=e=>e[Math.floor(l()*e.length)],d=t=>{let n=e.path[0][1];for(let r of e.path){if(r[0]>t)break;n=r[1]}return n},f=t=>e.rooms.find(e=>t>e.x0-.3&&t<e.x1+.3),p=t=>{for(let n of e.solids)if(n.deep&&t>n.x0&&t<n.x1)return 0;return 1};for(let t of e.solids){let i=t.x1-t.x0,o=(t.x0+t.x1)/2;if(t.deep&&t.k!==`r`){let e=t.y;t.k===`f`&&a.add(r.floor,X(i,.3,3.6,.02),o,e-.15,-.6),a.add(r.body,X(i-.02,11.6,3.46,.04),o,e-6.05,-.57,0,0,0,1,1,1,(t,n)=>n.z>.5?Math.max(.42,1-Math.max(0,e-.5-t.y)*.075):.8),a.add(r.lip,X(i+.06,.2,.3,.045),o,e-.085,1.24,0,0,0,1,1,1,1.05),a.add(r.ring,X(i,.1,.1,.02),o,e-.27,1.2,0,0,0,1,1,1,.7);for(let n=t.x0+1.4+l()*2;n<t.x1-1;n+=3.2+l()*3){let i=l();if(i<.3)a.add(r.metal,Z(.21,.3,18,.21,!0),n,e-1.7,1.24,e3/2),a.add(r.dark,Z(.18,.02,16),n,e-1.7,1.32,e3/2),a.add(r.metal,f4(.22,.035,6,18),n,e-1.7,1.36);else if(i<.5)Q.pipe(a,r.paint,n,e-.9,1.3800000000000001,Math.min(t.x1-.4,n+2.2),e-.9,1.3800000000000001,.075,1.1,r.brass);else if(i<.62){a.add(r.metal,X(.6,.4,.06,.02),n,e-1.2,n3);for(let t=0;t<5;t++)a.add(r.dark,X(.045,.3,.02,.005),n-.2+t*.1,e-1.2,1.335)}else i<.72&&Q.gauge(a,r.brass,r.face,n,e-1.15,1.32,.2)}if(n===2)for(let n=t.x0+.2;n<t.x1;n+=.16+l()*.3){let t=.15+l()*l()*.9;a.add(r.ice,h4(.055,1,7),n,e-.17-t/2,1.36,e3,0,0,1+t,t,1+t)}if(n===3||n===5)for(let n=t.x0+.3;n<t.x1;n+=.35+l()*.8)S(a,r,n,e-.1,1.3800000000000001,.3+l()*1.1,l)}else if(t.k===`r`){let e=v4(`ramp${i},${(t.y2-t.y).toFixed(2)}`,()=>{let e=new ru;return e.moveTo(0,0),e.lineTo(i,t.y2-t.y),e.lineTo(i,-11),e.lineTo(0,-11),e.closePath(),e},3.6,.02);a.add(r.body,e,t.x0,t.y-.02,t3)}else if(t.k===`w`&&!t.gate){let e=t.y-t.h;if(i>2.5){let n=t.rw?t.h+9:t.h;if(a.add(r.body,X(i,n,3.7,.05),o,e+n/2,-.5499999999999999),t.rw){a.add(r.cap,X(i,.3,.3,.05),o,e+1.1,n3);for(let n=t.x0+1;n<t.x1;n+=2.2)a.add(r.ring,X(.5,.5,.2,.05),n,e+.62,n3)}}else{let n=t.rw||i>1?r.body:r.wain;if(a.add(n,X(i,t.h,3.64,.04),o,e+t.h/2,-.58),a.add(r.cap,X(i+.05,.16,.2,.04),o,e+.08,1.24),t.rw&&i<1){a.add(r.paint,X(i+.16,.5,.1,.03),o,e+.5,n3);for(let t of[-.2,.2])a.add(r.brass,p4(.045,8,6),o+t,e+.5,1.36)}}}if(t.rm){let n=e.rooms.find(e=>Math.abs(e.x0-t.x0)<.1);n&&x(n)}}let m=Math.ceil(e.end/4)+2,h=``,g=i.open;for(let e=-2;e<=m;e++){let t=e*4+2,n=f(t),r=Math.min(...[-1.9,-.7,.7,1.9].map(e=>d(t+e)));n&&(r=n.y);let i=n?n.y+n.top+.4:r+(g?5+1.5*a3(e*3.3):9.4),a=r-7,o=p(t),s=o?[`plain`,`window`]:g?[`gap`,`arch`,`gap`,`window`,`plain`]:[`arch`,`window`,`plain`,`niche`,`arch`,`double`];s=s.filter(e=>e!==h);let c=u(s);n&&g&&c===`gap`&&(c=`tall`),h=c,b(c,t,r,i,a,n,o,e)}function _(e,t,n,i=0){a.add(r.wain,X(n,1.25,.08,.02),e+i,t+.62,-2.38),a.add(r.ring,X(n,.09,.15,.03),e+i,t+1.29,-2.35,0,0,0,1,1,1,1.15),a.add(r.ring,X(n,.16,.13,.03),e+i,t+.08,-2.35,0,0,0,1,1,1,.8)}function v(e,t,n){let i=n-t;a.add(r.wall,X(.5,i,.26,.03),e,t+i/2,-2.3,0,0,0,1,1,1,.95),a.add(r.ring,X(.6,.34,.36,.04),e,t+.17,-2.28),a.add(r.ring,X(.62,.16,.36,.04),e,t+1.32,-2.28),i>5&&(a.add(r.ring,X(.62,.2,.38,.05),e,t+5,-2.28),a.add(r.brass,X(.4,.05,.4,.01),e,t+4.86,-2.28))}function y(e,t,i,o){let s=v4(`gl${i},${o}`,()=>x4(new ru,i,o),.02,0);a.add(r.win,s,e,t,-2.7399999999999998,0,0,0,1,1,1,1,{ns:1});for(let n=1;n<4;n++)a.add(r.dark,X(.045,o,.05,.008),e-i/2+n*i/4,t+o/2-.12*Math.abs(n-2),-2.6799999999999997);for(let n=1;n<5;n++)a.add(r.dark,X(i,.04,.05,.008),e,t+n*o/5.4,-2.6799999999999997);a.add(r.dark,C4(i-.1,o-.05,.07,.06),e,t,-2.6999999999999997),a.add(r.cap,X(i+.5,.12,.5,.03),e,t-.06,-2.32),n===2&&a.add(r.snow,X(i+.4,.14,.4,.06),e,t+.04,-2.3)}function b(e,o,s,c,f,p,m,h){let b=[],x=p&&p.top>9;e===`arch`&&b.push([0,s,2.7,3.7]),e===`window`&&b.push([0,s+1.8,1.8,2.6]),e===`double`&&b.push([-.8,s+2,.9,2.2],[.8,s+2,.9,2.2]),e===`niche`&&b.push([0,s,2.2,3.2]),e===`tall`&&b.push([0,s+1.4,3,Math.min(5.4,c-s-3)]),x&&h%2&&b.push([0,s+7.4,1.5,Math.min(2.6,p.top-8)]);for(let e of b)e[1]+e[3]>c-.3&&(e[3]=Math.max(e[2],c-.5-e[1]));if(e===`gap`)a.add(r.wall,X(4,s+.95-f,.4,.04),o,(s+.95+f)/2,-2.6),a.add(r.cap,X(4.02,.16,.56,.04),o,s+1.02,-2.58),n===2&&a.add(r.snow,X(4,.16,.5,.07),o,s+1.15,-2.58),v(o-2,s,s+1.9),a.add(r.cap,X(.7,.16,.5,.05),o-2,s+1.96,-2.34),l()<.6&&function(e,t,n){a.add(r.metal,Z(.05,1.6,10),e,t+.8,n),a.add(r.metal,h4(.24,.2,8),e,t+1.98,n),a.add(r.bulb,X(.2,.3,.2,.04),e,t+1.73,n);for(let[i,o]of[[-.12,-.12],[.12,-.12],[-.12,.12],[.12,.12]])a.add(r.metal,Z(.012,.34,5),e+i,t+1.74,n+o);a.lamp(e,t+1.7,-2.0500000000000003,i.lamp,1)}(o-2,s+2,-2.35),n===3&&function(e,t){let n=t=>e-1.7+t*.28;for(let e=0;e<13;e++)a.add(r.rope,Z(.008,1.05,4),n(e),t+1.7,-2.38,0,0,.5),a.add(r.rope,Z(.008,1.05,4),n(e),t+1.7,-2.38,0,0,-.5);for(let n=0;n<4;n++)a.add(n%2?r.cloth:r.enamel,p4(.09,12,8),e-1.3+n*.85,t+2.16,-2.35,0,0,0,1,.8,1);a.add(r.rope,Z(.018,3.6,6),e,t+2.14,-2.38,0,0,e3/2)}(o,s);else{if(a.add(r.wall,S4(4,f,c,b),o,0,-2.85,0,0,0,1,1,1,e=>Math.min(1,.55+Math.max(0,e.y-s+6)*.08)),v(o-2,s,Math.min(c,s+9.4)),a.add(r.cap,X(4.02,.22,.56,.05),o,c+.08,-2.6),g&&n===2&&a.add(r.snow,X(4,.2,.56,.09),o,c+.26,-2.6),e===`arch`||e===`niche`){let[,,e,t]=b[0];_(o,s,(4-e)/2-.2,-(e/2+(4-e)/4+.1)),_(o,s,(4-e)/2-.2,e/2+(4-e)/4+.1),a.add(r.ring,C4(e,t),o,s,-2.48),a.add(r.brass,X(.3,.5,.4,.05),o,s+t+.1,-2.3)}else _(o,s,4);if(!g){a.add(r.ring,X(4,.2,.2,.04),o,s+5.15,-2.35);let e=s+5.75;d(o-4+.1);let t=r[n===1?`metal`:`paint`];if(Q.pipe(a,t,o-2,e,-2.08,o+2,e,-2.08,.15,2,r.brass),Q.pipe(a,r.brass,o-2,e+.42,-2.16,o+2,e+.42,-2.16,.06,1.33),n===1&&!p){a.add(r.metal,f4(3.6,.13,8,24,e3/2),o-2,s+4.6,1.3000000000000003,0,e3/2,0),a.add(r.metal,X(.3,4.7,.16,.03),o-2,s+2.3,-2.1);for(let e=0;e<9;e++)a.add(r.brass,p4(.035,7,5),o-2,s+.5+e*.5,-2);h%2&&(a.add(r.dark,Z(.02,4,6),o,s+6.6,-1.9,0,0,e3/2),a.add(r.dark,Z(.02,4,6),o,s+6.75,-1.9,0,0,e3/2+.03))}}for(let c of b)if(e!==`arch`&&e!==`niche`&&e!==`tall`||c[1]>s+6){if(n===1){a.add(r.dark,X(c[2],c[3],.05,.01),o+c[0],c[1]+c[3]/2,-2.8);for(let e=0;e<7;e++)a.add(r.metal,X(c[2],.06,.16,.01),o+c[0],c[1]+.2+e*c[3]/7.6,-2.6,.6);a.add(r.ring,C4(c[2],c[3],.14,.2),o+c[0],c[1],-2.5)}else y(o+c[0],c[1],c[2],c[3]);i.shaft&&t.shafts&&!m&&c[2]>1&&o3.push([o+c[0],c[1]+c[3]*.5,c[2]])}if(e===`tall`){a.add(r.ring,C4(3,b[0][3],.2,.3),o,b[0][1],-2.5);for(let e of[-.75,0,.75])a.add(r.metal,Z(.04,1,8),o+e,s+1.9,-2.6);a.add(r.metal,X(3,.07,.09,.02),o,s+2.4,-2.6)}if(e===`niche`){a.add(r.far,X(2.6,4,.2,.02),o,s+1.8,-4.1),a.add(r.floor,X(2.4,.2,1.6,.02),o,s-.1,-3.3);let e=l();e<.35?Q.boiler(a,r,o,s,-3.3499999999999996,.72):e<.6?(Q.barrel(a,r.wood,r.metal,o-.5,s+.48,-3.2),Q.barrel(a,r.wood,r.metal,o+.4,s+.48,-3.3),Q.barrel(a,r.wood,r.metal,o-.02,s+1.35,-3.25,.34,.9,0,e3/2)):e<.8?(Q.crate(a,r.wood,o-.45,s,-3.2,.8,.1),Q.crate(a,r.wood,o+.5,s,-3.3,.6,-.3),Q.crate(a,r.wood,o-.3,s+.8,-3.25,.55,.5)):function(e,t,n){for(let i=0;i<3;i++){a.add(r.paint,X(.56,1.8,.5,.02),e-.6+i*.6,t+.9,n);for(let n=0;n<3;n++)a.add(r.dark,X(.3,.025,.02,.004),e-.6+i*.6,t+1.5+n*.07,-3.1399999999999997);a.add(r.brass,p4(.03,8,6),e-.42+i*.6,t+.95,-3.12)}}(o,s,-3.4),Q.lampHang(a,r,o,s+2.3,-3.0999999999999996,.8,i.lamp,.7)}e===`arch`&&!g&&function(e,t,n){if(a.add(r.floor,X(4.02,.3,7.2,.01),e,t-.16,-6.3,0,0,0,1,1,1,.8),n%3==0)Q.engine(a,r,e,t,-5.8,.95);else if(n%3==1)Q.boiler(a,r,e-.2,t,-5.6,1.05);else{for(let n=0;n<5;n++)a.add(r.stone,X(2.6,.3,.5,.02),e,t+.15+n*.3,-4.4-n*.5);Q.pipe(a,r.paint,e-1.6,t+3,-7,e+1.8,t+3,-7,.24,1.3,r.brass)}Q.lampHang(a,r,e+.4,t+3.9,-4.6,2,i.lamp,1.5)}(o,s,h),(e===`plain`||e===`niche`||e===`window`)&&function(e,t,i,o,s){if(e===`window`)l()<.5&&Q.gauge(a,r.brass,r.face,t+1.35,i+2.2,-2.31,.17),l()<.5&&Q.wheel(a,r.red,t-1.35,i+2.3,-2.1799999999999997,.19);else{switch(Math.floor(l()*7)){case 0:a.add(r.wood,X(1.9,1.5,.08,.02),t,i+2.8,-2.34);for(let e=0;e<6;e++)Q.gauge(a,r.brass,r.face,t-.6+e%3*.6,i+3.1-Math.floor(e/3)*.62,-2.26,.22);for(let e=0;e<4;e++)Q.pipe(a,r.brass,t-.66+e*.44,i+.3,-2.2399999999999998,t-.66+e*.44,i+2.05,-2.2399999999999998,.032,.9);break;case 1:Q.sign(a,r,t,i+3,-2.32,1.5,.95,u([`arrow`,`drop`,`zap`,`lines`]));for(let e of[-1,1])Q.pipe(a,r.paint,t+e*1.25,i,-2.1799999999999997,t+e*1.25,i+5.6,-2.1799999999999997,.1,1.4,r.brass);Q.wheel(a,r.red,t-1.25,i+2.4,-1.98,.24);break;case 2:a.add(r.wood,X(2.2,.14,.05,.01),t,i+2.4,-2.34);for(let e=0;e<5;e++)a.add(r.brass,_4(`hook`,[[0,.05,0],[0,0,.08],[0,-.08,.1],[0,-.05,.16]],.014,8,6),t-.85+e*.42,i+2.4,-2.32);a.add(r.cloth2,g4(`coat`,[[.02,.02],[.16,-.03],[.19,-.3],[.26,-.85],[.24,-.87],[.1,-.8]],14),t-.85,i+2.36,-2.1399999999999997,0,0,0,1,1,.6),a.add(r.cloth,g4(`scarfh`,[[.02,0],[.07,-.1],[.08,-.9],[.05,-.92]],10),t-.02,i+2.36,-2.19,0,0,0,1,1,.5),a.add(r.cloth2,m4(.17),t+.83,i+2.28,-2.1799999999999997,.5,0,0,1,.6,1),Q.bench(a,r,t,i,-1.95);break;case 3:for(let e=0;e<4;e++){let n=t-1+e*.62,o=2.4+e%2*.8;Q.pipe(a,e%2?r.brass:r.paint,n,i,-2.1399999999999997,n,i+o,-2.1399999999999997,.085,1.2,r.metal),e<3&&Q.pipe(a,e%2?r.brass:r.paint,n,i+o,-2.1399999999999997,n+.62,i+(e%2?2.4:3.2),-2.1399999999999997,.07,3,r.metal),Q.wheel(a,e%2?r.red:r.brass,n,i+1.7,-1.92,.17)}break;case 4:a.add(r.brass,f4(.85,.07,10,40),t,i+3,-2.28),a.add(r.face,Z(.85,.04,40),t,i+3,-2.32,e3/2);for(let e=0;e<12;e++){let n=e/12*e3*2;a.add(r.dark,X(.14,.035,.02,.004),t+Math.cos(n)*.7,i+3+Math.sin(n)*.7,-2.29,0,0,n)}a.add(r.dark,X(.5,.045,.02,.006),t+.18,i+3.12,-2.27,0,0,.6),a.add(r.dark,X(.7,.03,.02,.006),t-.1,i+3.28,-2.25,0,0,1.9),a.add(r.brass,p4(.05),t,i+3,-2.26);break;case 5:a.add(r.wood,X(2.4,.06,.34,.01),t,i+2.3,-2.1599999999999997),a.add(r.wood,X(2.4,.06,.34,.01),t,i+3.05,-2.1599999999999997);for(let e of[-1,1])for(let n of[2.18,2.93])a.add(r.brass,f4(.16,.015,5,10,e3/2),t+e,i+n-.14,-2.32,0,e3/2,0);for(let e=0;e<13;e++){let n=t-1.05+e%7*.34+l()*.06,o=i+(e<7?2.33:3.08),s=l();s<.4?a.add(u([r.glassG,r.enamel,r.red]),g4(`bot`,[[0,0],[.07,0],[.075,.03],[.075,.2],[.03,.28],[.028,.36],[.035,.37],[0,.37]],14),n,o,-2.1599999999999997):s<.7?Q.bucket(a,r.metal,n,o,-2.1599999999999997,.2):a.add(u([r.brass,r.paint]),Z(.08,.2,16),n,o+.1,-2.1599999999999997)}break;default:a.add(r.metal,X(1.3,1.7,.2,.03),t,i+2.6,-2.26),a.add(r.red,X(1.18,1.56,.04,.02),t,i+2.6,-2.1399999999999997),a.spin.push({k:`fan`,x:t,y:i+2.75,z:-2.0999999999999996,s:.46,v:5}),a.add(r.brass,f4(.5,.035,6,26),t,i+2.75,-2.08);for(let e=0;e<4;e++)a.add(r.metal,f4(.12+e*.11,.01,5,22),t,i+2.75,-2.04)}if(n===2&&!o)for(let e=0;e<5;e++)a.add(r.ice,h4(.07,1,7),t-1.6+l()*3.2,i+5-.4,-2.2399999999999998,e3,0,0,1.2,.5+l(),1.2)}}(e,o,s,m,p),!m&&!p&&l()<.5&&function(e,t){let i=-1.8499999999999999;switch(Math.floor(l()*8)){case 0:Q.crate(a,r.wood,e,t,i,.75,l()),Q.crate(a,r.wood,e+.8,t,-1.7999999999999998,.5,-l());break;case 1:Q.barrel(a,r.wood,r.metal,e,t+.48,i);break;case 2:Q.bucket(a,r.metal,e,t,i,.36),a.add(r.wood,Z(.02,1.6,8),e+.3,t+.78,-2.05,.12,0,-.2),a.add(r.rope,p4(.16,10,8),e+.47,t+.08,-1.95,0,0,0,1,.6,1);break;case 3:a.add(r.rope,f4(.26,.05,8,22),e,t+.05,i,e3/2),a.add(r.rope,f4(.23,.05,8,22),e,t+.14,i,e3/2),a.add(r.rope,f4(.26,.05,8,22),e,t+.23,i,e3/2);break;case 4:a.add(r.red,X(.62,.26,.3,.03),e,t+.13,i),a.add(r.brass,f4(.1,.015,6,12,e3),e,t+.26,i);break;case 5:a.add(r.paint,Z(.17,.5,16),e,t+.25,i),a.add(r.paint,m4(.17),e,t+.5,i),a.add(r.brass,Z(.06,.5,10),e,t+.42,i,e3/2);break;case 6:if(n===3)for(let n=0;n<9;n++)a.add(r.leaf,h4(.03,1,4),e+(l()-.5)*.6,t+.5,i+(l()-.5)*.3,l()*.3-.15,0,l()*.4-.2,1,.7+l()*.7,.5);else Q.barrel(a,r.wood,r.metal,e,t+.36,i,.34,.9,0,e3/2);break;default:a.add(r.wood,X(.9,.07,.5,.01),e,t+.74,i);for(let n of[-.38,.38])a.add(r.wood,X(.06,.72,.44,.01),e+n,t+.36,i);a.add(r.enamel,Z(.09,.13,16,.11),e-.2,t+.84,i),a.add(r.brass,p4(.13,16,10),e+.2,t+.9,i,0,0,0,1,.85,1),a.add(r.brass,_4(`spout`,[[0,0,0],[.1,.02,0],[.17,.12,0]],.02,8,6),e+.3,t+.9,i)}}(o+(l()-.5)*2,s),h%2==0&&(!g||e===`plain`)&&(n===1||l()<.5)&&Q.lampWall(a,r,o-2,s+3.3,-2.16,i.lamp,n===1?1.5:.8)}}if(!g)for(let e=-2;e<=m;e++){let t=e*4+2,n=d(t);a.add(r.far,X(4.02,22,.3,.01),t,n+3,-9.6,0,0,0,1,1,1,.62,{ns:1})}function x(e){let t=(e.x0+e.x1)/2,s=e.x1-e.x0,c=e.y+e.top;for(let t=e.x0+2;t<e.x1;t+=4)o.add(r.metal,X(.2,.34,3.4,.03),t,c-.2,-.6);o.add(r.paint,X(s,.3,.24,.04),t,c-.18,1.1400000000000001);for(let t=e.x0+.5;t<e.x1;t+=.6)o.add(r.brass,p4(.04,7,5),t,c-.18,1.27);let l=1.75,u=Math.min(c-2.5,e.y+7.2);if(a.add(r.ring,f4(1.87,.2,10,44),t,u,-2.34),n===4||n===5||n===1)a.add(r.dark,Z(l,.1,40),t,u,-2.38,e3/2),a.spin.push({k:`gear`,x:t,y:u,z:-2.2399999999999998,s:l*.92,v:.25},{k:`gear2`,x:t+l*1.1,y:u-l*.95,z:-2.1999999999999997,s:l*.55,v:-.42});else{a.add(r.win,Z(l,.06,40),t,u,-2.4,e3/2,0,0,1,1,1,1,{ns:1});for(let e=0;e<6;e++)a.add(r.dark,X(l*2,.07,.08,.01),t,u,-2.34,0,0,e/6*e3);a.add(r.dark,f4(l*.5,.04,6,30),t,u,-2.34),a.add(r.brass,Z(.24,.14,20),t,u,-2.32,e3/2)}for(let e of[-1,1]){let n=t+e*s*.3;Q.lampHang(o,r,n,c-2,-1.5,1.7,i.lamp,1.6)}if(n===4)for(let n of[-1,1])Q.chain(o,r.metal,t+s*.42*n,e.y+4,c,-1.9,.13)}function S(e,t,n,r,i,a,o){let s=v4(`leaf`,()=>{let e=new ru;return e.moveTo(0,0),e.quadraticCurveTo(.075,.02,.07,.09),e.quadraticCurveTo(.04,.1,0,.17),e.quadraticCurveTo(-.04,.1,-.07,.09),e.quadraticCurveTo(-.075,.02,0,0),e},.004,0),c=Math.floor(a/.055);for(let a=0;a<c;a++){let l=r-a*.055,u=n+Math.sin(a*.35+n)*.05;e.add(t.leaf,s,u,l,i+.01+o()*.05,-.5+o()*.9,o()*1.4-.7,(a%2?1:-1)*(1.4+o()*.9)+e3*0,.7+o()*.6*(1-a/c*.5),.7+o()*.5,1,.55+o()*.75),a%3==0&&e.add(t.leaf,Z(.008,.18,4),u,l-.08,i,0,0,Math.cos(a*.35+n)*.3,1,1,1,.5)}}let C=T2({color:n===2?`#bfe4f2`:`#a9d4dc`,lit:i.ki>3?1:.5,sy:.1});if(g){for(let t=-40;t<e.end+60;t+=7+l()*5){let e=d(t)-5,r=-13-l()*16;if(n===2){let n=8+l()*12;w(t,e-2,r,3.6+l()*3,n),w(t+3.5,e-2,r+3,2+l()*2,n*.55),l()<.5&&w(t+1,e-2,r-14,8,n*1.6)}else n===3?T(t,e+1.5,r):E(t,e,r)}if(n===4)for(let t=0;t<e.end/26+2;t++){let e=t*26-6,n=d(e);a.add(r.far,X(26,22,2,.1),e,n+3,-46,0,0,0,1,1,1,.8,{uv:.16,ns:1}),a.add(r.cap,X(26,1,3,.1),e,n+14.4,-46,0,0,0,1,1,1,.8,{ns:1});let o=new xs(y4(5,15),C);o.position.set(e+6,n+2,-44.8),s.add(o),a.add(r.bulb,X(.6,.4,.3,.05),e+13,n+15.6,-44,0,0,0,1,1,1,1,{ns:1}),a.halo.push({x:e+13,y:n+15.6,z:-43.4,color:i.lamp,s:7})}}function w(e,t,n,i,o){let s=new ld(1,3),c=s.attributes.position,u=l()*99;for(let e=0;e<c.count;e++){let t=c.getX(e),n=c.getY(e),r=c.getZ(e),a=a3(Math.round(t*5)*3.1+Math.round(r*5)*7.7+Math.round(n*4)*5.3+u),s=Math.floor((n*.5+.5)*6+a*.6)/6,l=(1.15-s*.82)*(.72+.5*a);c.setXYZ(e,t*l*i,(s*.8+(n*.5+.5)*.2)*o,r*l*i)}let d=(s.toNonIndexed,s);d.computeVertexNormals(),d.userData.uv=null,a.add(r.berg,d,e,t,n,0,l()*6,(l()-.5)*.16,1,1,1,e=>.7+.35*Math.min(1,Math.max(0,(e.y-t)/o)),{uv:.09,ns:1})}function T(e,t,n){let o=3+l()*3,s=4+l()*5;a.add(u([r.wall,r.far,r.wood]),X(o,s,3,.05),e,t+s/2,n,0,0,0,1,1,1,.7,{ns:1}),a.add(r.stone,v4(`roof`,()=>{let e=new ru;return e.moveTo(-.62,0),e.lineTo(.62,0),e.lineTo(0,.75),e.closePath(),e},1,.02),e,t+s,n-3*.55,0,0,0,o*.95,o*.62,3*1.1,.55,{ns:1}),a.add(r.stone,X(.5,1.4,.5,.03),e+o*.25,t+s+o*.3,n,0,0,0,1,1,1,.6,{ns:1});for(let c=0;c<4+l()*5;c++){let u=e-o*.35+c%3*o*.34,d=t+1.2+Math.floor(c/3)*1.6;if(d>t+s-.8)break;let f=l()<.72;a.add(f?r.win:r.dark,X(.55,.8,.06,.02),u,d,n+1.5+.02,0,0,0,1,1,1,1,{ns:1}),a.add(r.enamel,X(.6,.05,.08,.01),u,d,n+1.5+.05,0,0,0,1,1,1,.7,{ns:1}),a.add(r.enamel,X(.05,.8,.08,.01),u,d,n+1.5+.05,0,0,0,1,1,1,.7,{ns:1}),f&&a.halo.push({x:u,y:d,z:n+1.5+.2,color:i.lamp,s:1.6})}}function E(e,t,n){let o=7+l()*9;a.add(r.metal,X(.6,o,.6,.04),e-2,t+o/2,n,0,0,0,1,1,1,.8,{ns:1}),a.add(r.metal,X(.6,o,.6,.04),e+2,t+o/2,n,0,0,0,1,1,1,.8,{ns:1});for(let i=0;i<o/2;i++)a.add(r.metal,X(4.6,.18,.2,.02),e,t+i*2,n,0,0,.42*(i%2?1:-1),1,1,1,.8,{ns:1});a.add(r.red,T4(1.7,18,.4,.3,5),e,t+o-1,n+.5,0,0,l(),1,1,1,.8,{ns:1}),a.add(r.bulb,X(.35,.25,.2,.03),e+2,t+o+.4,n+.3),a.halo.push({x:e+2,y:t+o+.4,z:n+.7,color:i.lamp,s:4.5})}let D=w2(i.water,{op:n===2?.82:.9});s.userData.water=D;let ee=e.solids.filter(e=>e.deep).sort((e,t)=>e.x0-t.x0);for(let e=0;e<ee.length-1;e++){let t=ee[e],n=ee[e+1];if(n.x0-t.x1>.4){let e=Math.min(t.y,n.y)-3.4,i=n.x0-t.x1+.3,o=new xs(y4(i,5.1,1,1),D);o.rotation.x=-e3/2,o.position.set((t.x1+n.x0)/2,e,-.3),o.receiveShadow=!0,s.add(o);let c=new xs(y4(i,3),c3);if(c.position.set((t.x1+n.x0)/2,e-1.5,1.25),s.add(c),l()<.6){let o=3+l()*2,c=Math.min(1.3,i*.5),u=new xs(y4(c,o),C);u.position.set((t.x1+n.x0)/2,e+o/2,-2.1799999999999997),s.add(u),a.add(r.metal,X(c+.3,.3,.5,.04),(t.x1+n.x0)/2,e+o+.05,-2.25)}}}let O=a.build(),k=o.build();s.add(O,k);let A=[...a.lamps,...o.lamps],te=[...a.halo,...o.halo],j=[...a.spin,...o.spin],M={fly:T4(1,40,.16,.12,6),fan:v4(`fan`,()=>{let e=new ru;for(let t=0;t<5;t++){let n=t/5*e3*2;e[t?`lineTo`:`moveTo`](Math.cos(n)*.15,Math.sin(n)*.15),e.quadraticCurveTo(Math.cos(n+.1)*1.05,Math.sin(n+.1)*1.05,Math.cos(n+.62)*.98,Math.sin(n+.62)*.98),e.lineTo(Math.cos(n+.8)*.2,Math.sin(n+.8)*.2)}return e},.05,.01),gear:T4(1,26,.14,.16,6),gear2:T4(1,15,.14,.2,5)},ne=j.map(e=>{let t=M[e.k].clone();t.setAttribute(`color`,new W(new Float32Array(t.attributes.position.count*3).fill(1),3));let n=new xs(t,e.k===`fly`?r.red:(e.k,r.brass));return n.position.set(e.x,e.y,e.z),n.scale.set(e.s,e.s,Math.min(1,e.s)),n.castShadow=!0,n.receiveShadow=!0,n.userData.v=e.v,s.add(n),n});if(i.shaft){let e=o3,t=new U(i.shaft),n=new vo,r=[],a=[],o=[],c=new V(...i.dir).normalize(),l=0;for(let[t,n,i]of e)for(let e=0;e<3;e++){let s=-1.7+e*.9,u=-c.x/c.y*7.5,d=i*(.36+.2*e),f=t-u*.55+(e-1)*.5,p=n+3.2;r.push(f-d,p,s,f+d,p,s,f+d+u,p-7.5,s+.3,f-d+u,p-7.5,s+.3),a.push(0,1,1,1,1,0,0,0),o.push(l,l+1,l+2,l,l+2,l+3),l+=4}if(l){n.setAttribute(`position`,new W(r,3)),n.setAttribute(`uv`,new W(a,2)),n.setIndex(o);let e=new xs(n,new Sd({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{uC:{value:t},uTime:l2.time,uNoise:l2.noise},vertexShader:`varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform vec3 uC; uniform float uTime; uniform sampler2D uNoise; varying vec2 vUv; varying vec3 vP; void main(){ float e = smoothstep(0., .35, vUv.x) * smoothstep(1., .65, vUv.x) * smoothstep(0., .45, vUv.y) * smoothstep(1., .75, vUv.y); float n = texture2D(uNoise, vP.xy * .06 + vec2(uTime * .012, 0.)).b; gl_FragColor = vec4(uC * e * (.6 + .5 * n) * .085, 1.); }`}));e.frustumCulled=!1,e.renderOrder=5,s.add(e)}}if(te.length){let e=new bp;e.index=new to(new Uint16Array([0,1,2,0,2,3]),1),e.setAttribute(`position`,new W([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setAttribute(`ip`,new dc(new Float32Array(te.flatMap(e=>[e.x,e.y,e.z,e.s])),4));let t=new U;e.setAttribute(`ic`,new dc(new Float32Array(te.flatMap(e=>(t.set(e.color),[t.r,t.g,t.b]))),3)),e.instanceCount=te.length;let n=new xs(e,new Sd({transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute vec4 ip; attribute vec3 ic; varying vec2 vU; varying vec3 vC; void main(){ vU = position.xy; vC = ic; vec4 p = viewMatrix * vec4(ip.xyz, 1.); p.xy += position.xy * ip.w; p.z += .25; gl_Position = projectionMatrix * p; }`,fragmentShader:`varying vec2 vU; varying vec3 vC; void main(){ float d = length(vU); float a = pow(max(0., 1. - d), 2.6) * .42 + pow(max(0., 1. - d * 3.2), 2.) * .7; gl_FragColor = vec4(vC * a, 1.); }`}));n.frustumCulled=!1,n.renderOrder=6,s.add(n)}return s.userData.spin=ne,{G:s,K:r,LK:i,lamps:A,spinners:ne,wm:D,tris:a.tris+o.tris,update(e,t){for(let e of ne)e.rotation.z-=e.userData.v*t}}}(e,this.q),this.root.add(this.place.G);let o=this.K=this.place.K;this.props=function(e){let t=S2(`#d99a4e`,.8),n=S2(`#f3deb0`,.95),r=S2(`#6fae3a`,.7),i=S2(`#e58a86`,.6),a=S2(`#f4c23c`,.5),o=S2(`#f58a72`,.5),s=S2(`#fff3e2`,.12),c=S2(`#0e6f86`,.4),l=S2(`#8a4a1c`,.2),u=S2(`#bfe6f0`,.05,0,{transparent:!0,opacity:.45}),d=()=>{let e=new ru;e.absarc(0,0,.2,0,l3*2);for(let[t,n]of[[-.055,-.055],[.055,-.055],[-.055,.055],[.055,.055]]){let r=new nu;r.absarc(t,n,.026,0,l3*2,!0),e.holes.push(r)}return e},f={button:t=>{t.add(e.brass,v4(`btn`,d,.035,.012),0,0,-.025,0,0,0,.85,.85,1),t.add(e.brass,f4(.185,.028,8,26),0,0,0,0,0,0,.85,.85,1)},sand:e=>{let o=()=>{let e=new ru;return e.moveTo(-.34,-.2),e.lineTo(.34,-.2),e.lineTo(0,.34),e.closePath(),e},s=(t,n,r,i=1)=>e.add(t,v4(`sd`+r,o,r,.025),0,0,n,0,0,0,i,i,1);s(n,-.17,.07),s(r,-.08,.015,1.08),s(i,-.045,.025,1.04),s(a,0,.02,1.07),s(r,.04,.012,1.06),s(n,.08,.07);for(let n of[-.135,.115])e.add(t,_4(`cr`,[[-.36,-.21,0],[0,-.225,0],[.36,-.21,0]],.045,10,8),0,0,n)},cog:t=>{t.add(e.brass,T4(.36,12,.1,.08,4),0,0,-.05),t.add(e.brass,f4(.11,.03,8,20),0,0,.04),t.add(o,p4(.07,14,10),0,0,.03)},boots:t=>{for(let n of[-.13,.13])t.add(S2(`#e0b12e`,.35),g4(`bt`,[[0,0],[.1,0],[.1,.3],[.12,.33],[.09,.33],[.08,.05]],18),n,-.05,0),t.add(S2(`#e0b12e`,.35),p4(.12,16,10),n,-.1,.08,0,0,0,.85,.6,1.4),t.add(e.red,Z(.13,.06,18),n,-.2,.05,0,0,0,1,1,1.4),t.add(e.brass,f4(.1,.018,6,18),n,.2,0,l3/2)},brolly:t=>{t.add(o,g4(`br`,[[0,.34],[.18,.3],[.34,.16],[.4,.03],[.37,.05],[.2,.2],[0,.28]],16),0,0,0),t.add(e.wood,Z(.018,.7,8),0,0,0),t.add(e.wood,f4(.07,.018,6,12,l3),.07,-.35,0,0,0,l3)},tea:t=>{t.add(e.enamel,g4(`mug`,[[0,-.2],[.17,-.2],[.18,.16],[.155,.16],[.145,-.16],[0,-.16]],24),0,0,0),t.add(l,Z(.15,.01,24),0,.11,0),t.add(e.enamel,f4(.1,.028,8,16,l3),.17,0,0,0,0,-l3/2),t.add(c,Z(.182,.06,24,.182,!0),0,.04,0)},kettle:t=>{t.add(e.brass,p4(.26,24,16),0,0,0,0,0,0,1,.85,1),t.add(e.brass,_4(`ksp`,[[.18,0,0],[.32,.06,0],[.42,.22,0]],.04,10,8),0,0,0),t.add(e.brass,f4(.2,.025,8,18,l3),0,.16,0),t.add(e.dark,p4(.04),0,.25,0),t.add(e.brass,Z(.13,.04,18),0,.2,0)},boat:t=>{t.add(e.red,g4(`hull`,[[0,-.12],[.14,-.1],[.22,.06],[.2,.07],[.1,-.05],[0,-.06]],20),0,0,0,0,0,0,1.8,1,.8),t.add(e.wood,Z(.012,.5,6),0,.25,0),t.add(e.enamel,v4(`sail`,()=>{let e=new ru;return e.moveTo(.02,0),e.lineTo(.3,0),e.lineTo(.02,.4),e.closePath(),e},.01,0),0,.08,0)},glasses:t=>{for(let n of[-.16,.16])t.add(e.brass,f4(.13,.02,8,26),n,0,0),t.add(u,Z(.12,.015,20),n,0,0,l3/2);t.add(e.brass,f4(.05,.014,6,10,l3),0,0,0)},umbrella:e=>f.brolly(e),bell:t=>{t.add(e.brass,g4(`bl`,[[0,.24],[.06,.23],[.12,.12],[.15,-.05],[.24,-.18],[.22,-.2],[.12,-.08],[0,.1]],26),0,0,0),t.add(e.dark,p4(.05),0,-.18,0),t.add(e.brass,f4(.05,.015,6,14),0,.28,0)},lantern:t=>{t.add(e.brass,Z(.17,.06,16),0,-.2,0),t.add(e.brass,h4(.18,.14,12),0,.24,0),t.add(u,Z(.13,.34,16,.13,!0),0,0,0),t.add(e.bulb,p4(.08),0,-.02,0);for(let n=0;n<4;n++)t.add(e.brass,Z(.012,.36,5),Math.cos(n*l3/2+.8)*.15,0,Math.sin(n*l3/2+.8)*.15);t.add(e.brass,f4(.1,.014,6,16,l3),0,.3,0)},bellpost:t=>{t.add(e.stone,X(.6,.16,.6,.03),0,.08,0),t.add(e.metal,Z(.05,2.1,12),0,1.1,0),t.add(e.metal,_4(`arm2`,[[0,2.1,0],[.05,2.35,0],[.3,2.4,0],[.42,2.3,0]],.035,12,8),0,0,0),t.add(e.brass,p4(.07),0,2.16,0)},bellbig:t=>{t.add(e.brass,g4(`bl`,[[0,.24],[.06,.23],[.12,.12],[.15,-.05],[.24,-.18],[.22,-.2],[.12,-.08],[0,.1]],26),0,-.3,0,0,0,0,1.25),t.add(e.dark,p4(.06),0,-.55,0),t.add(e.rope,Z(.012,.4,5),0,-.76,0),t.add(o,p4(.05),0,-.98,0)},barrel:t=>Q.barrel(t,e.wood,e.metal,0,0,0,.47,.98,l3/2),valvebody:t=>{t.add(e.metal,Z(.08,1.2,14),0,.7,0),t.add(e.brass,Z(.14,.12,16),0,.2,0),t.add(e.brass,Z(.05,.24,10),0,.05,0)},valvewheel:t=>{t.add(e.red,f4(.34,.045,10,30),0,0,0,l3/2);for(let n=0;n<3;n++)t.add(e.red,Z(.025,.66,8),0,0,0,l3/2,0,n*l3/3);t.add(e.brass,p4(.08),0,-.02,0)},lever:t=>{t.add(e.metal,X(1.5,.2,.9,.05),0,.62,0),t.add(e.red,X(1.15,.5,.72,.06),0,.32,0),t.add(e.warn,X(1.2,.1,.76,.02),0,.1,0);for(let n of[-1,1])t.add(e.brass,Z(.2,.09,24),n*.36,.34,.4,l3/2),t.add(e.face,Z(.165,.03,24),n*.36,.34,.45,l3/2),t.add(e.dark,X(.12,.018,.01,.003),n*.36+.03,.37,.47,0,0,.7*n);t.add(e.metal,Z(.05,1,8),-.55,1.2,0),t.add(e.metal,Z(.05,1,8),.55,1.2,0)},leverarm:t=>{t.add(e.brass,Z(.035,.5,10),0,-.2,0),t.add(e.red,p4(.1,16,12),0,-.46,0)},lampoff:t=>{t.add(e.metal,Z(.02,.8,6),0,.55,0),t.add(e.enamel,g4(`shade`,[[.05,.16],[.09,.14],[.2,.08],[.36,0],[.37,-.02],[.355,-.02],[.18,.06],[.05,.1]]),0,0,0),t.add(S2(`#4b4438`,.3),p4(.085),0,-.02,0)},pearl:e=>e.add(s,p4(.24,20,14)),drip:t=>{t.add(e.stone,X(.5,.5,.5,.12),0,0,0,.4,.3,.2),t.add(e.ring,X(.3,.3,.3,.06),.22,.16,.1,1,.2,.6)},icicle:t=>{t.add(e.ice,h4(.26,1.1,9),0,-.5,0,l3),t.add(e.ice,h4(.13,.6,7),.2,-.26,.08,l3),t.add(e.ice,h4(.12,.5,7),-.18,-.22,-.06,l3),t.add(e.snow,p4(.28,12,8),0,0,0,0,0,0,1.1,.3,1)},barn:e=>{for(let t=0;t<9;t++){let n=(t%5-2)*.2+(t>4?.1:0),r=(t>4?.5:-.1)+t%2*.25,i=.75+t*37%10*.05;e.add(S2(`#cfc3ae`,.85),h4(.13,.4,9),n,.18*i,r,.1*(t%3-1),0,.1*(t%2?1:-1),i),e.add(S2(`#ffe14d`,.5),h4(.035,.16,6),n,.42*i,r,0,0,0,i)}},nozzle:t=>{t.add(e.brass,Z(.24,.16,20,.18),0,.08,0),t.add(e.metal,Z(.3,.06,20),0,.03,0);for(let n=0;n<6;n++)t.add(e.dark,Z(.025,.03,6),Math.cos(n*l3/3)*.25,.07,Math.sin(n*l3/3)*.25);t.add(e.dark,Z(.13,.02,14),0,.165,0)},press:t=>{t.add(e.paint,X(1,.9,2.4,.04),0,.45,-.2),t.add(e.warn,X(1.02,.16,2.42,.03),0,.1,-.2);for(let n=0;n<5;n++)t.add(e.dark,X(.1,.17,.02,.004),-.4+n*.2,.1,1.02,0,0,-.5);t.add(e.steel,Z(.2,3.4,20),0,2.5,-.2),t.add(e.brass,Z(.26,.14,20),0,.96,-.2)},presstop:t=>{t.add(e.metal,X(1.3,.5,2.6,.05),0,.3,-.2),t.add(e.brass,Z(.3,.2,20),0,.02,-.2)},hook:t=>{t.add(e.metal,Z(.3,.34,20,.22),0,.05,0),t.add(e.metal,p4(.36,22,14),0,-.08,0);for(let n=0;n<9;n++){let r=n/9*l3*2;t.add(e.warn,h4(.06,.18,8),Math.cos(r)*.37,-.1+Math.sin(r)*.37,0,0,0,r-l3/2)}t.add(e.brass,f4(.1,.03,6,14),0,.28,0)},rod:t=>t.add(e.metal,Z(.03,1,8),0,.5,0),fanbox:t=>{t.add(e.metal,X(1,.1,2.2,.03),0,.02,-.3);for(let n=0;n<9;n++)t.add(e.dark,X(.05,.03,2,.005),-.44+n*.11,.085,-.3)},spoutbase:t=>{t.add(e.metal,Z(.75,.16,28,.68),0,.06,0),t.add(e.brass,f4(.62,.06,8,30),0,.15,0,l3/2),t.add(e.dark,Z(.55,.02,26),0,.15,0)},door:t=>{t.add(e.ring,C4(2.2,3.1,.3,.6),0,0,-.35),t.add(e.dark,X(2.2,3.1,.08,.02),0,1.55,-.4),t.add(e.paint,X(2.068,3.1*.8,.16,.04),0,3.1*.4,-.25);for(let n=0;n<4;n++)t.add(e.metal,X(2.068,.09,.22,.02),0,.3+n*.66,-.22);t.add(e.brass,f4(.55,.06,10,34),0,1.4,0);for(let n=0;n<4;n++)t.add(e.brass,Z(.035,1.1,8),0,1.4,0,0,0,n*l3/4);t.add(e.brass,p4(.13),0,1.4,.03),t.add(e.enamel,X(1.4,.4,.1,.03),0,3.6500000000000004,.1)},table:t=>{t.add(e.wood,X(2.2,.09,1.1,.02),0,.62,0);for(let[n,r]of[[-.95,-.4],[.95,-.4],[-.95,.4],[.95,.4]])t.add(e.wood,X(.1,.6,.1,.015),n,.3,r);t.add(e.cloth,X(1.3,.012,1.16,.004),0,.67,0),t.add(e.enamel,Z(.2,.02,24),-.45,.69,.1),t.add(e.enamel,Z(.2,.02,24),.45,.69,.1),t.add(e.brass,p4(.15,18,12),0,.82,-.2,0,0,0,1,.85,1)},stool:t=>{t.add(e.wood,Z(.25,.07,22),0,.38,0);for(let n=0;n<3;n++)t.add(e.wood,Z(.03,.38,8),Math.cos(n*2.1)*.17,.19,Math.sin(n*2.1)*.17,.1*Math.sin(n*2.1),0,-.1*Math.cos(n*2.1))}},p={};return{get(e){return(p[e]||(p[e]=u3(f[e]))).clone(!0)},names:Object.keys(f)}}(o),this.lamps=[...this.place.lamps];let s=new l4,c=this.root;this.dyn=[],this.blocks=[];let l=r3.front-r3.back,u={f:[],c:[],k:[]};t.solids.forEach((e,n)=>{if(e.h>=1||e.gate)return;let r=e.x1-e.x0,i=(e.x0+e.x1)/2;if(`fck`.includes(e.k)){let a=Math.max(1,Math.round(r/.72)),c=r/a;for(let t=0;t<a;t++)u[e.k].push({s:n,x:e.x0+(t+.5)*c,y:e.y,w:c,h:e.h,j:t,r:Math.random()});if(e.k===`f`){let a=e.y-e.h-.1;this.nearIce(t,n)||Q.pipe(s,o.brass,e.x0+.2,a,-.9,e.x1-.2,a,-.9,.055,1.4);for(let t of r>3?[e.x0+.35,e.x1-.35]:[i])s.add(o.metal,X(.14,.16,2.6,.02),t,a+.04,r3.back+1.3),s.add(o.metal,X(.1,.95,.1,.02),t,a-.36,r3.back+.55,-.72),s.add(o.brass,p4(.05,8,6),t,a+.04,r3.back+2.62)}}else if(e.k===`g`){new l4(1e6);for(let t=e.x0+.06;t<e.x1;t+=.16)s.add(o.metal,X(.05,.15,l-.3,.01),t,e.y-.08,-.45);for(let t of[r3.back+.1,-1.2,0,r3.front-.18])s.add(o.metal,X(r,.16,.07,.015),i,e.y-.085,t);s.add(o.lip,X(r,.07,.1,.02),i,e.y-.03,r3.front-.13,0,0,0,1,1,1,1.1)}else e.k===`m`?this.mover(e,o):e.k===`b`&&this.belt(e,o,!1)}),t.solids.forEach(e=>{e.k===`b`&&e.deep&&this.belt(e,o,!0),e.gate&&this.gate(e,o,t)});let d=(e,t,n,r,i,a,o=!0)=>{if(!e.length)return null;let s=new yc(t,n,e.length);s.userData.d=[r,i,a],s.userData.list=e,s.castShadow=o,s.receiveShadow=!0,s.frustumCulled=!1,s.instanceMatrix.setUsage(yt),s.geometry.userData.keep=1;for(let t=0;t<e.length;t++)this.setBlock(s,t,0,0),s.setColorAt(t,C3.setScalar(.86+e[t].r*.22));return c.add(s),this.blocks.push(s),s},f=e=>(e.attributes.color||e.setAttribute(`color`,new W(new Float32Array(e.attributes.position.count*3).fill(1),3)),this.boxUV(e)),p=f(X(1,.5,l-.12,.035).clone()),m=f(X(1,.09,l-.14,.03).clone()),h=f(X(1,.13,.17,.035).clone()),g=f(X(1,.4,l-.3,.06).clone());d(u.f,p,o.tier,0,-.27,-.56),d(u.f,m,o.tierTop,0,-.035,-.56),d(u.f,h,o.lip,0,-.055,.69),d(u.c,g,x2(`ashlar`,{color:`#d8b98e`,grime:1}),0,-.2,-.6),d(u.c,h,x2(`planks`,{color:`#ffd9a6`}),0,-.06,.6),d(u.k,p,o.tier,0,-.27,-.56),d(u.k,m,x2(`rust`,{color:`#d8a27c`}),0,-.035,-.56),d(u.k,h,x2(`rust`,{color:`#e8b98f`}),0,-.055,.69);for(let[e,t]of u.k.entries())s.add(o.warn,X(.02,.35,.01,.002),t.x+.12,t.y-.28,r3.front-.02,0,0,.5),s.add(o.warn,X(.02,.22,.01,.002),t.x+.02,t.y-.2,r3.front-.02,0,0,-.7);this.covers=e.covers.map(e=>{new fi;let t=e.x1-e.x0,n=e.y1-e.y0,r=x2(i[e.face,`body`][0],{...i.body[1],fade:1,id:e.x0.toFixed(1)}),a=new l4(1e6);return a.add(r,X(t+.02,n+.3,.22,.02),(e.x0+e.x1)/2,(e.y0+e.y1)/2,r3.front-.14,0,0,0,1,1,1,.88),c.add(a.build()),{...e,mat:r,a:1}});for(let t of e.hz)this.hazard(t,o,s);for(let t of e.spouts)this.spout(t,o);for(let t of e.zones)this.fan(t,o,s);for(let e of t.lamps){let t=this.props.get(`lampoff`);t.position.set(e.x,e.y+.1,0),c.add(t),this.dyn.push(()=>{if(e.on&&!e.lit){e.lit=1;let t=new xs(p4(.1),o.bulb);t.position.set(e.x,e.y+.08,.02),t.geometry.userData.keep=1,c.add(t),this.lamps.push({x:e.x,y:e.y-.2,z:.6,color:i.lamp,i:3.2,r:13,pri:1})}})}for(let e of t.valves){let t=this.props.get(`valvebody`),n=this.props.get(`valvewheel`);t.position.set(e.x,e.y,0),n.position.set(e.x,e.y-.02,0),c.add(t,n),this.dyn.push((t,r)=>{e.on?(e.r=Math.min(9,(e.r||0)+r*9),n.rotation.y=e.r):n.rotation.z=Math.sin(t*3)*.05})}this.ices=t.ice.map(e=>{let t=this.props.get(`icicle`);return c.add(t),[e,t]});for(let e of t.bells){let t=this.props.get(`bellpost`),n=this.props.get(`bellbig`);t.position.set(e.x,e.y,-.9),n.position.set(e.x+.42,e.y+2.3,-.9),c.add(t,n),this.lamps.push({x:e.x+.4,y:e.y+2.4,z:.2,color:`#ffd38a`,i:0,r:7,bell:e}),this.dyn.push((t,r)=>{e.sw=(e.sw||0)*(1-r*1.1),n.rotation.z=Math.sin(t*13)*e.sw})}if(e.goal&&!e.noGoal){let t=this.props.get(`door`);t.position.set(e.goal[0]+.4,e.goal[1],-1.9),c.add(t);let n=new xs(X(1.2,.24,.05,.02),C2(`#7dffb0`,3));n.position.set(e.goal[0]+.4,e.goal[1]+3.65,-1.7),n.geometry.userData.keep=1,c.add(n),this.lamps.push({x:e.goal[0]+.3,y:e.goal[1]+3.3,z:.4,color:`#9affc4`,i:1.4,r:8})}for(let e of t.rooms){if(e.leverAt){let t=this.props.get(`lever`),n=this.props.get(`leverarm`);t.position.set(e.leverAt[0],e.leverAt[1],0),n.position.set(e.leverAt[0],e.leverAt[1]+.12,.42),c.add(t,n);let r=[0,1,2].map(t=>{let n=new xs(p4(.06,12,8),C2(`#ffe14d`,4));return n.geometry.userData.keep=1,n.position.set(e.leverAt[0]-.2+t*.2,e.leverAt[1]+.72,.46),c.add(n),n});this.dyn.push((i,a)=>{e.sw=Math.max(0,(e.sw||0)-a*2.5),n.rotation.z=Math.sin(e.sw*3)*.9,t.position.y=e.leverAt[1]+Math.sin(e.sw*g3)*.22,r.forEach((t,n)=>t.visible=n<e.lever)})}for(let t of e.hatches){let e=new l4(1e6);e.add(o.metal,f4(.62,.1,10,28),0,.55,0),e.add(o.dark,Z(.58,.06,26),0,.55,-.05,g3/2);for(let t=0;t<6;t++)e.add(o.brass,p4(.05,8,6),Math.cos(t)*.62,.55+Math.sin(t)*.62,.1);e.add(o.paint,Z(.6,1.2,26),0,.55,-.65,g3/2);let n=e.build();n.position.set(t.x+.15*t.dir,t.y,-1.5),c.add(n)}if(e.lift)for(let t of e.lift){let n=t===`L`?e.x0+.3:e.x1-.3;for(let t=0;t<e.top-1;t+=.9)s.add(o.metal,X(.5,.34,.4,.05),n,e.y+.4+t,r3.back+.5);s.add(o.metal,X(.08,e.top,.1,.02),n-.28,e.y+e.top/2,r3.back+.4),s.add(o.metal,X(.08,e.top,.1,.02),n+.28,e.y+e.top/2,r3.back+.4)}}if(c.add(s.build()),i.gobo&&!e.dark){let e=new l4(1e6),t=new rs({colorWrite:!1,depthWrite:!1});for(let n=-7;n<8;n++){let r=n*4.6;e.add(t,X(1.5,13,.3,.02),r+2.3,1,0);for(let n of[-.78,0,.78])e.add(t,X(.09,13,.1,.01),r+n,1,0);for(let n=-5;n<8;n+=1.25)e.add(t,X(3.2,.09,.1,.01),r,n,0)}this.gobo=e.build(),this.gobo.children.forEach(e=>{e.castShadow=!0,e.receiveShadow=!1,e.frustumCulled=!1}),c.add(this.gobo)}else this.gobo=null;this.itemM=new Map,this.buttons=new yc(this.merge(this.props.get(`button`)),o.brass,420),this.buttons.frustumCulled=!1,this.buttons.castShadow=!0,this.buttons.geometry.userData.keep=1,c.add(this.buttons);for(let e of t.items)if(e.k!==`button`){let t=this.props.get(e.k===`item`?e.it:e.k);t.scale.setScalar(e.k===`item`?1.5:1.15),t.position.set(e.x,e.y,0),c.add(t),this.itemM.set(e,t)}this.shotM={};for(let[e,t]of[[`pearl`,24],[`drip`,24]]){let n=this.props.get(e),r=[];for(let e=0;e<t;e++){let e=n.clone(!0);e.visible=!1,c.add(e),r.push(e)}this.shotM[e]=r}if(this.shockM=Array.from({length:10},()=>{let e=new xs(y4(1.1,.9),T2({dir:1,color:`#ffe9a8`,a:.95,sy:.5}));return e.visible=!1,e.geometry.userData.keep=1,c.add(e),e}),this.barM=new Map,this.surgeM=null,this.camSnap=1,this.names=n.names||[`gus`,`etta`],t.players.length)for(let e of t.players)e.px=e.x,e.py=e.y;this.ambient=0,this.tris=this.place.tris}nearIce(e,t){return e.ice.some(e=>e.s===t)}boxUV(e){let t=e.attributes.position,n=e.attributes.normal,r=new Float32Array(t.count*2);for(let e=0;e<t.count;e++){let i=Math.abs(n.getX(e)),a=Math.abs(n.getY(e)),o=Math.abs(n.getZ(e));o>=i&&o>=a?(r[e*2]=t.getX(e)*.36,r[e*2+1]=t.getY(e)*.5):a>=i?(r[e*2]=t.getX(e)*.36,r[e*2+1]=t.getZ(e)*.5):(r[e*2]=t.getZ(e)*.5,r[e*2+1]=t.getY(e)*.5)}return e.setAttribute(`uv`,new to(r,2)),e}merge(e){let t=[],n=[],r=[],i=[],a=[],o=0;e.traverse(e=>{if(!e.isMesh)return;let s=e.geometry;t.push(...s.attributes.position.array),n.push(...s.attributes.normal.array),r.push(...s.attributes.uv.array),i.push(...s.attributes.color.array);for(let e of s.index.array)a.push(e+o);o+=s.attributes.position.count});let s=new vo;return s.setAttribute(`position`,new W(t,3)),s.setAttribute(`normal`,new W(n,3)),s.setAttribute(`uv`,new W(r,2)),s.setAttribute(`color`,new W(i,3)),s.setIndex(a),s}setBlock(e,t,n,r,i){let a=e.userData.list[t],o=e.userData.d;x3.setFromAxisAngle(b3.set(0,0,1),r),y3.compose(b3.set(a.x+o[0],a.y+o[1]+n,o[2]),x3,S3.set(i?0:a.w-.012,i?0:(a.h/.5,1),+!i)),e.setMatrixAt(t,y3)}own(e){return e.traverse(e=>{e.isMesh&&(e.matrixAutoUpdate=!0)}),e}mover(e,t){let n=e.x1-e.x0,r=new l4(1e6);r.add(t.paint,X(n,.3,3.2,.04),0,-.2,-.55),r.add(t.tierTop,X(n-.06,.08,3.1500000000000004,.02),0,-.03,-.55),r.add(t.lip,X(n+.04,.14,.18,.04),0,-.06,r3.front-.3);for(let e=-n/2+.2;e<n/2;e+=.4)r.add(t.brass,p4(.035,8,6),e,-.22,r3.front-.24);if(r.add(t.brass,Z(.24,.16,20),0,-.44,.2,g3/2),r.add(t.bulb,p4(.07),-n/2+.2,-.42,.7),r.add(t.bulb,p4(.07),n/2-.2,-.42,.7),e.ax===`v`)for(let e of[-1,1])Q.chain(r,t.metal,e*(n/2-.15),0,9,-1.9,.11);let i=this.own(r.build());if(this.root.add(i),e.ax===`h`){let n=new l4(1e6),r=e.oy??e.y;Q.pipe(n,t.metal,e.x0,r-.55,-1.7,e.x1+e.amp,r-.55,-1.7,.07,1.2,t.brass),this.root.add(n.build())}this.dyn.push(()=>{i.position.set((e.x0+e.x1)/2,e.y,0)})}belt(e,t,n){let r=e.x1-e.x0,i=(e.x0+e.x1)/2,a=x2(`rubber`,{scroll:1,v:e.v}),o=new l4(1e6),s=n?.22:.36;o.add(a,X(r-.3,s,3,.08),i,e.y-s/2+.015,-.6);for(let n of[e.x0+.16,e.x1-.16])o.add(t.steel,Z(s/2+.01,3.05,20),n,e.y-s/2+.01,-.6,g3/2);for(let n of[r3.front-.2,r3.back+.3])o.add(t.metal,X(r,.14,.1,.02),i,e.y-s-0,n),o.add(t.lip,X(r,.07,.14,.02),i,e.y-.01,n,0,0,0,1,1,1,1.05);for(let n=e.x0+.5;n<e.x1;n+=.6)o.add(t.brass,Z(.07,.06,12),n,e.y-s,r3.front-.13,g3/2);n||o.add(t.metal,X(r,.12,2.9,.03),i,e.y-.44,-.6),new l4(1e6),this.root.add(o.build()),this.dyn.push(t=>{a.userData.u.uScroll.value=-e.v*t*.5})}gate(e,t,n){e.x1-e.x0;let r=e.h,i=new l4(1e6);for(let e=-2.1;e<1.3;e+=.34)i.add(t.metal,Z(.05,r,10),0,r/2,e);for(let e=.3;e<r;e+=.7)i.add(t.metal,X(.14,.1,3.5,.02),0,e,-.5);for(let e=-2.1;e<1.3;e+=.34)i.add(t.brass,h4(.08,.2,8),0,.06,e,g3);i.add(t.red,X(.3,.24,3.5,.04),0,r-.12,-.5),i.add(t.red,X(.34,r,.14,.03),0,r/2,1.16),i.add(t.warn,X(.36,.2,.16,.02),0,1.2,1.16);let a=this.own(i.build());this.root.add(a),e.gy=+!n.gateShut(e),this.dyn.push((t,i)=>{let o=+!n.gateShut(e);e.gy+=v3(o-e.gy,-i*5,i*2.2),a.position.set((e.x0+e.x1)/2,e.y-r+e.gy*(r-.15),0),a.visible=e.gy<.99||e.gate.v!==void 0})}hazard(e,t,n){let r=this.w,i=this.root;switch(e.k){case`steam`:{let a=this.props.get(`nozzle`);a.position.set(e.x,e.y,0),a.rotation.z={u:0,d:g3,r:-g3/2,l:g3/2}[e.dir],i.add(a),e.dir===`d`&&n.add(t.metal,Z(.09,5,14),e.x,e.y+2.5,0);let o={u:[0,1],d:[0,-1],r:[1,0],l:[-1,0]}[e.dir];this.dyn.push((t,n)=>{let i=r.hzOn(e);if(Math.abs(e.x-this.camP.x)>20)return;let a=i===2?3:i===1?.7:.04;for(let t=0;t<a*this.q.parts+Math.random()*.6;t++){let t=i===2?e.len*4.2:1.2;this.fx.add(e.x+o[0]*.15+(Math.random()-.5)*.2,e.y+o[1]*.15,(Math.random()-.5)*.3,o[0]*t+(Math.random()-.5)*.9,o[1]*t+(Math.random()-.5)*.4,.1,i===2?.2:.1,i===2?1.1:.5,i===2?.34:.5,[.95,.97,1],0,i===2?.5:.22,0,1.2)}});break}case`barn`:{let t=Math.max(1,Math.round((e.x1-e.x0)/1));for(let n=0;n<t;n++){let r=this.props.get(`barn`);r.position.set(e.x0+(n+.5)*(e.x1-e.x0)/t,e.y,0),i.add(r)}break}case`press`:{let t=this.props.get(`press`),n=this.props.get(`presstop`);t.scale.x=e.w,n.scale.x=e.w,n.position.set(e.x,e.y1+.9,0),i.add(this.own(t),n);let a=new xs(X(e.w*.7,.06,.04,.01),C2(`#ffe14d`,4));a.position.set(e.x,e.y1+1.2,r3.front-.1),a.geometry.userData.keep=1,i.add(a),this.dyn.push(()=>{let n=r.hzBox(e),i=r.hzOn(e);t.position.set(e.x+(i===1?Math.sin(this.t*60)*.025:0),n[2]+.02,0),a.visible=i===1?Math.sin(this.t*26)>-.2:i===2});break}case`hook`:{let n=this.props.get(`hook`),a=this.props.get(`rod`),o=new l4(1e6);o.add(t.metal,X(.5,.3,.5,.04),e.x,e.y+.1,0),o.add(t.metal,Z(.07,6,10),e.x,e.y+3,0),i.add(o.build(),n,a),a.position.set(e.x,e.y,0),this.dyn.push(()=>{let t=r.hzBox(e),i=(t[0]+t[1])/2,o=(t[2]+t[3])/2,s=Math.atan2(i-e.x,e.y-o);n.position.set(i,o,0),n.rotation.z=s,a.rotation.z=s+g3,a.scale.y=e.len-.25});break}case`zapw`:{let a=e.x1-e.x0,o=new xs(y4(a,3.3),w2(`#1a5a78`,{op:.8,foam:.35,flow:[.12,.05]}));o.rotation.x=-g3/2,o.position.set((e.x0+e.x1)/2,e.y+.06,-.5),i.add(o);for(let r of[e.x0,e.x1])n.add(t.metal,X(.12,.5,3.3,.03),r,e.y-.1,-.5),n.add(t.brass,p4(.13,14,10),r,e.y+.3,1.05),n.add(t.brass,p4(.13,14,10),r,e.y+.3,-1.9);this.dyn.push(()=>{let t=r.hzOn(e);if(o.material.userData.u.uZap.value=t===2?1:t===1?Math.sin(this.t*40)>.2?.4:.05:0,t===2&&Math.random()<.5*this.q.parts){let t=e.x0+Math.random()*a;this.fx.add(t,e.y+.15,(Math.random()-.5)*2.4,(Math.random()-.5)*3,2.5+Math.random()*3,0,.06,0,.25,[4,3.6,1.2],2,1,9,1,3)}})}}}spout(e,t){let n=!this.w.floorAt(e.x,e.y),r=this.props.get(`spoutbase`);r.position.set(e.x,n?e.y+2.3:e.y,-.2),r.scale.setScalar(e.w/1.6),this.root.add(r);let i=n?e.y+2.4:e.y,a=e.y+e.h-i,o=[];for(let t=0;t<3;t++){let n=new xs(Z(.52*e.w/1.5-t*.1,1,18,.4*e.w/1.5-t*.07,!0),T2({dir:1,a:.55,lit:this.LK.ki>3?1:.62,sx:2.4}));n.geometry.userData.keep=1,n.position.set(e.x,i,-.2),this.root.add(n),o.push(n)}let s=0,c=new xs(p4(.5,18,12),w2(`#cfeaf0`,{foam:.9,op:.9}));c.geometry.userData.keep=1,this.root.add(c),this.dyn.push((t,n)=>{let r=this.w.hzOn(e)===2?1:this.w.hzOn(e)===1?.12:.03;s+=(r-s)*Math.min(1,n*9);for(let e of o)e.scale.y=Math.max(.05,a*s),e.position.y=i+a*s/2;if(c.position.set(e.x,i+a*s,-.2),c.scale.set(1.35,.32+.06*Math.sin(t*11),1.35),Math.abs(e.x-this.camP.x)<18&&s>.3)for(let t=0;t<2*this.q.parts;t++)this.fx.add(e.x+(Math.random()-.5)*.7,i+a*s,Math.random()*.8-.5,(Math.random()-.5)*5,1+Math.random()*3,(Math.random()-.5)*2,.05+Math.random()*.05,0,.6,[.8,.93,1],1,.8,15,.5,1.6)})}fan(e,t,n){if(e.ay>60||e.ay&&!e.ax){let t=Math.max(1,Math.round((e.x1-e.x0)/1.4)),n=this.floorY((e.x0+e.x1)/2,e.y0+6);for(let r=0;r<t;r++){let i=this.props.get(`fanbox`);i.scale.x=(e.x1-e.x0)/t,i.position.set(e.x0+(r+.5)*(e.x1-e.x0)/t,n,0),this.root.add(i)}}let r=0;this.dyn.push((t,n)=>{let i=v3(this.camP.x,e.x0,e.x1);if(!(Math.abs(i-this.camP.x)>14)&&!(e.per&&t/e.per%1<.45))for(r+=n*(e.x1-e.x0)*5*this.q.parts;r>1;){r--;let t=_3(e.x0,e.x1,Math.random()),n=e.ay?this.floorY((e.x0+e.x1)/2,e.y0+6)+Math.random()*3:_3(Math.max(e.y0,this.camP.y-5),Math.min(e.y1,this.camP.y+5),Math.random());this.fx.add(t,n,Math.random()*2.4-1.4,e.ax*.65,e.ay?7+Math.random()*4:0,0,.022,0,.6,[1.2,1.3,1.4],2,.55,0,.2,9)}})}floorY(e,t){let n=-1e9;for(let r of this.L.solids)e>r.x0&&e<r.x1&&r.y<=t+2&&r.y>n&&r.k!==`w`&&(n=r.y);return n}on(e){let t=this.fx,n=this.q.parts,r=[.75,.9,1];for(let[i,a]of e)switch(i){case`bump`:this.bumps.push({s:a.s.id,x:a.x,R:a.R,t:0}),t.burst(8*n,a.x,a.y,.4,2.6,.06,.5,[.9,.85,.7],1,{dir:-g3/2,spread:2.6,g:12,grow:0}),t.burst(5*n,a.x,a.y-.1,.5,1,.16,.5,[.8,.75,.66],0,{a:.35}),this.kick(.07);break;case`land`:t.burst((a.v>14?9:4)*n,a.x,a.y+.08,.3,1.7,.14,.45,[.75,.72,.66],0,{a:.3,dir:g3/2,spread:3,grow:.5});{let e=this.toys.get(a.p);e&&e.spr.sq&&(e.spr.sq[1]+=Math.min(7,a.v*.42))}break;case`jump`:{let e=this.toys.get(a.p);e&&e.spr.sq&&(e.spr.sq[1]-=5),t.burst(3*n,a.x,a.y+.06,.3,1.2,.1,.35,[.75,.72,.66],0,{a:.25});break}case`flip`:t.burst(8*n,a.x,a.y,.4,3,.05,.35,[3,2.6,1.4],2,{g:2,grow:0}),this.fluff(a.x,a.y,5);break;case`juggle`:t.burst(9*n,a.x,a.y,.4,3.4,.05,.35,[1.6,3,2.6],2,{grow:0});break;case`kick`:this.fluff(a.x,a.y,7+a.n*3),t.burst(10*n,a.x,a.y,.5,5,.055,.3,[4,3,1.4],2,{dir:a.dir>0?0:g3,spread:1.4,grow:0}),this.kick(.1+.05*a.n);break;case`flush`:t.burst(16*n,a.x,a.y+.3,.2,4.4,.08,.7,r,1,{up:3,g:14,grow:0}),t.burst(6*n,a.x,a.y+.3,.2,1.6,.3,.6,[.85,.95,1],0,{a:.5}),this.fluff(a.x,a.y,6);break;case`betray`:this.fluff(a.x,a.y,12),t.burst(10*n,a.x,a.y,.5,4,.06,.4,[4,1.7,1.2],2,{grow:0}),this.kick(.18);break;case`hurt`:this.fluff(a.x,a.y,14),this.post.hit=.18,this.kick(.25);{let e=this.toys.get(a.p);e&&(e.hitT=.25)}break;case`die`:this.fluff(a.x,a.y,30),this.kick(.4);break;case`stomp`:this.fluff(a.x,a.y,5);break;case`splash`:t.burst(26*n,a.x,a.y,0,7,.1,.9,r,1,{dir:g3/2,spread:1.3,g:18,grow:0}),t.burst(8*n,a.x,a.y,0,2,.4,.7,r,0,{a:.45});break;case`smash`:case`crumble`:case`sink`:{let e=a.s,r=e.x1-e.x0,o=(i===`sink`?5:12)*n;for(let n=0;n<o;n++)t.add(_3(e.x0,e.x1,Math.random()),e.y-.2,Math.random()*2-1,(Math.random()-.5)*3,i===`smash`?3+Math.random()*3:Math.random()*2,Math.random()*2,.06+Math.random()*.1,0,.9,[.62,.54,.44],1,1,16,.3);t.burst(5*n,a.x,a.y,.4,2,.4,.7,[.75,.7,.62],0,{w:r,a:.4}),i!==`sink`&&this.kick(.12);break}case`lever`:this.kick(.35),this.post.flash=.16,this.w.room&&(this.w.room.sw=1);for(let e=0;e<30*n;e++){let e=this.w.room||{x0:a.x-10,x1:a.x+10,y:a.y-3,top:8};t.add(_3(e.x0,e.x1,Math.random()),e.y+Math.random()*e.top,.5,0,1,0,.05,0,.6,[4,3.4,1.2],2,1,6,1)}break;case`bell`:{let e=this.w.bells[a.n];e&&(e.sw=.6);for(let t of this.lamps)t.bell===e&&(t.i=1.2);t.burst(16*n,a.x+.4,a.y+2,.1,2.6,.05,.7,[3.6,2.8,1.2],2,{grow:0});break}case`get`:{let e=a.i.k===`button`?[3.2,2.4,.9]:a.i.k===`cog`?[3,3.6,2]:[3.6,2.2,1.6];t.burst((a.i.k===`button`?4:22)*n,a.x,a.y,.3,a.i.k===`button`?1.6:3.4,.045,.45,e,2,{grow:0});break}case`shatter`:t.burst(16*n,a.x,a.y,0,5,.08,.7,[.75,.93,1.05],1,{up:2,g:18,grow:0}),t.burst(4*n,a.x,a.y,0,1.5,.3,.6,[.9,.97,1],0,{a:.4});break;case`splinter`:t.burst(18*n,a.x,a.y,0,6,.09,.8,[.55,.38,.22],1,{up:2,g:18,grow:0});break;case`bonk`:t.burst(7*n,a.x,a.y,.4,3.4,.05,.3,[3,2.6,1.8],2,{grow:0}),this.kick(a.big?.3:.08);break;case`slam`:this.kick(.45),t.burst(16*n,a.x,a.y+.1,.3,5,.3,.6,[.75,.7,.62],0,{w:3,dir:g3/2,spread:3,a:.5});break;case`bosshit`:case`bossflip`:this.kick(.4),this.fluff(a.x,a.y,24),t.burst(20*n,a.x,a.y,.8,7,.07,.5,[4,3,1.4],2,{grow:0}),this.post.flash=.12;break;case`bossdead`:this.kick(.8),this.post.flash=.3;for(let e=0;e<5;e++)this.fluff(a.x+(e-2)*.5,a.y+e*.3,18);break;case`plop`:t.burst(6*n,a.x,a.y,.2,2.6,.05,.4,a.k===`drip`?[.62,.55,.45]:[1,.96,.9],1,{up:1.5,g:12,grow:0}),a.k===`drip`&&this.kick(.08);break;case`steal`:this.fluff(a.x,a.y,6);break;case`freeze`:t.burst(14*n,(a.s.x0+a.s.x1)/2,a.s.y+.1,0,1,.16,.8,[.85,.96,1.05],0,{w:a.s.x1-a.s.x0,a:.4});break;case`beat`:this.beat=1,this.kick(.07);break;case`unbucket`:t.burst(14*n,a.x,a.y,.3,5,.06,.4,[3,3,3.2],2,{grow:0});break;case`hatch`:t.burst(6*n,a.x,a.y+.5,-.8,2,.07,.5,r,1,{g:10,grow:0});break;case`recharge`:this.post.flash=.08}}fluff(e,t,n){this.fx.burst(n*this.q.parts,e,t,.3,3.4,.1,1.3,[1,.97,.9],3,{up:1.4,g:2.4,drag:2.6,grow:.02})}kick(e){this.shake=Math.max(this.shake,e*this.opts.shake)}snap(){let e=this.w;for(let t of e.all())t.px=t.x,t.py=t.y;for(let t of e.pests)t.px=t.x,t.py=t.y;for(let t of e.bosses)t.px=t.x,t.py=t.y}update(e,t=1){let n=this.w;if(!n)return;this.t+=e;let r=this.t;l2.time.value=r;let i=new Set,a=e=>[_3(e.px??e.x,e.x,Math.abs(e.x-(e.px??e.x))>1?1:t),_3(e.py??e.y,e.y,Math.abs(e.y-(e.py??e.y))>1?1:t)];for(let t of n.all()){let o=t.i===9?this.names[0]===`etta`?`gus`:`etta`:this.names[t.i]||`etta`,s=this.toys.get(t);s||(s=this.toy(o),this.toys.set(t,s),s.spr={}),i.add(t);let[c,l]=a(t),u=t.dead>0||t.away>0;s.group.visible=!u&&(t.inv<=0||t.tea>0||Math.sin(r*38)>-.45),s.group.scale.setScalar(1.12),s.group.position.set(c,l,t.i===0?.12:t.i===9?-.28:-.22),s.hitT=Math.max(0,(s.hitT||0)-e),s.flash(s.hitT*2.4,`#ff9a7a`),s.glow(t.tea>0?.25+.2*Math.sin(r*20):0),s2(s,{vx:t.vx,vy:t.vy,ground:!!t.on,duck:t.duck,face:t.face,stun:t.stun,sq:t.sq,pose:n.done?n.first===t.i?`cheer`:`sad`:null},e),t.on&&Math.abs(t.vx)>6&&Math.random()<e*9&&this.fx.add(c-t.face*.2,l+.05,.2,-t.face,.5,0,.1,.5,.35,[.75,.72,.66],0,.2,0,2),t.brolly>0?(t.bm=t.bm||(()=>{let e=this.props.get(`brolly`);return this.root.add(e),e.scale.setScalar(2.1),e})(),t.bm.visible=!u,t.bm.position.set(c+t.face*.2,l+1.75,.1),t.bm.rotation.z=-t.vx*.03):t.bm&&(t.bm.visible=!1),t.boots>0&&Math.random()<e*14&&this.fx.add(c,l+.1,.2,(Math.random()-.5)*2,1.5,0,.04,0,.4,[3.4,2.5,.8],2)}for(let t of n.pests){if(t.st===`gone`||t.st===`lift`)continue;let[o,s]=a(t);if(Math.abs(o-this.camP.x)>26)continue;let c=this.toys.get(t);c||(c=this.toy(t.k),this.toys.set(t,c),c.yaw=t.dir*.85,c.spr={},c.fl=0),i.add(t);let l=t.st===`emerge`?v3(1-t.t/.8,0,1):1;c.group.position.set(o,s,l<1?_3(-1.6,0,l):0),c.group.scale.setScalar((t.k===`E`||t.k===`Z`?1.05:t.k===`P`?1.12:1.1)*(.7+.3*l));let u=t.c.zap&&n.crackle(t);c.glow(u?.9+.6*Math.sin(r*50):t.anger*.06),u&&Math.random()<.5&&this.fx.add(o+(Math.random()-.5)*1.4,s+Math.random()*.6,.4,(Math.random()-.5)*4,2+Math.random()*2,0,.05,0,.2,[4,3.6,1.2],2,1,0,1,3),t.anger>0&&t.st===`walk`&&Math.random()<e*5*t.anger&&this.fx.add(o,s+t.h,.1,0,1.6,0,.09,.3,.5,[.95,.95,.95],0,.4),c2(c,t.k,{st:t.st,vx:t.vx,vy:t.vy,dir:t.dir,tell:t.tell,t:t.t,arm:t.arm,ground:!!t.on,h:t.h,sq:0},e),t.k===`L`&&c.glow(.12)}for(let t of n.bosses){if(t.st===`wait`)continue;let n=this.toys.get(t);n||(n=this.toy(t.k),this.toys.set(t,n),n.spr={},n.yaw=-.6,t.k===`knot`&&this.eel(t)),i.add(t);let[o,s]=a(t),c={clamp:2.55,frost:2.15,volt:1.75,bung:2.5,knot:1.25}[t.k];if(n.group.scale.setScalar(c),t.k===`knot`){let i=Math.abs(t.x-t.bx)>.3||t.st===`tell`;n.group.visible=i&&t.st!==`dead`,n.group.position.set(t.x,s-.1,0),n.inner.rotation.y=t.side*(t.st===`rest`||t.st===`yawn`?.8:1.25),n.t+=e,n.r(`jaw`,t.st===`do`?.5:t.st===`rest`?.3+.1*Math.sin(r*5):.1+.1*Math.sin(r*3),0,0),n.r(`head`,t.st===`rest`?.15+.05*Math.sin(r*5):0,0,t.st===`hurt`?Math.sin(r*40)*.2:0);let a=t.body.material.userData.u2;a.uA.value=Math.min(t.bx,t.x),a.uB.value=Math.max(t.bx,t.x),t.st===`exit`&&(a.uA.value=Math.min(t.bx,t.side>0?t.room.x1:t.bx),a.uB.value=t.side>0?t.room.x1:t.bx,n.group.visible=!1),t.body.position.set((t.room.x0+t.room.x1)/2,s+.42,0),t.body.visible=a.uB.value-a.uA.value>.2&&t.st!==`dead`,a.uOff.value=t.x,n.flash(t.st===`hurt`?.5:0,`#ffd0b0`)}else n.group.position.set(o,s,0),n.flash(t.st===`hurt`?.35+.3*Math.sin(r*40):0,`#ffd8b0`),n.glow(t.k===`volt`&&(t.pat===`field`&&t.st===`do`||t.st===`tell`)?.8+.6*Math.sin(r*50):0),t.st===`open`&&Math.random()<e*14&&this.fx.add(o+(Math.random()-.5),s+t.h+.2,.6,0,1.4,0,.1,.2,.7,[.7,.9,1.1],1,.8),c2(n,t.k===`volt`?`volt`:`P`,{st:t.st===`flip`?`flip`:t.st===`dead`?`kick`:`walk`,vx:t.vx,dir:t.dir,tell:t.st===`tell`,t:t.t,h:t.h/c,sq:t.st===`open`?.22+.06*Math.sin(r*7):t.sq||0,claw:+(t.st===`tell`||t.st===`do`&&t.pat===`spit`),rear:+(t.st===`tell`)},e)}for(let[e,t]of this.toys)i.has(e)||e.keep||t.keep||(this.drop(t),this.toys.delete(e));if(this.bumps.length||this.dirty||n.surge&&!n.surge.end||n.solids.some(e=>e.k===`c`&&e.st)){this.dirty=this.bumps.length>0;for(let t of this.bumps)t.t+=e;let t=n.solids;for(let e of this.blocks){let n=e.userData.list;for(let i=0;i<n.length;i++){let a=n[i],o=t[a.s],s=0,c=0,l=o.gone;for(let e of this.bumps)if(e.s===a.s){let t=a.x-e.x,n=Math.exp(-t*t/(e.R*e.R*.45)),r=Math.sin(Math.min(1,e.t/.3)*g3)*+(e.t<.3)+Math.sin((e.t-.3)*38)*.08*Math.exp(-(e.t-.3)*14)*(e.t>=.3);s+=r*.46*n,c+=-t*r*.16*n}if(o.k===`c`){if(o.st===1)s+=Math.sin(r*60+a.r*9)*.025,c+=Math.sin(r*50+a.j)*.02;else if(o.st===2){let e=Math.max(0,o.tt-a.r*.15);if(o.tt<2.3)s-=14*e*e,c+=(a.r-.5)*4*e,e>.8&&(l=1);else{let e=(o.tt-2.3)/.3;s-=.4*(1-e)}}this.dirty=!0}if(o.sunk){o.vt=o.vt??r;let e=Math.max(0,r-o.vt-a.r*.1);l=+(e>.9),s-=12*e*e,c=(a.r-.5)*3*e}else o.vt=void 0;this.setBlock(e,i,s,c,l),o.ice&&!a.iced&&(a.iced=1,e.setColorAt(i,C3.set(`#a9e2ff`).multiplyScalar(1.3)),e.instanceColor.needsUpdate=!0)}e.instanceMatrix.needsUpdate=!0}this.bumps=this.bumps.filter(e=>e.t<.6),(n.surge||n.solids.some(e=>e.sunk||e.k===`k`&&e.gone))&&(this.dirty=this.dirty||!!n.surge)}for(let t of this.dyn)t(n.t,e);this.place.update(r,e);for(let t of this.covers){let r=0;for(let e of n.players)e.x>t.x0-.2&&e.x<t.x1+.2&&e.y>t.y0-.6&&e.y<t.y1+.1&&(r=1);t.a+=v3((r?.06:1)-t.a,-e*4,e*3),t.mat.userData.u.uFade.value=t.a}for(let[e,t]of this.ices)t.visible=e.st!==3,t.position.set(e.x+(e.st===1?Math.sin(r*70)*.04:0),e.y,0),t.scale.setScalar(e.grow?Math.min(1,(n.t-e.grow)*1.6):1);let o=0,s=this.camP.x;for(let t of n.items)if(t.got){let e=this.itemM.get(t);e&&(e.visible=!1)}else if(t.k===`button`){if(Math.abs(t.x-s)>22||o>418||t.free&&t.t<1.5&&Math.sin(r*30)>0)continue;x3.setFromAxisAngle(b3.set(0,1,0),r*2.6+t.x*.8),y3.compose(b3.set(t.x,t.y+Math.sin(r*2.4+t.x)*.05,0),x3,S3.set(1,1,1)),this.buttons.setMatrixAt(o++,y3)}else{let n=this.itemM.get(t);n&&(n.rotation.y=r*1.5,n.position.y=t.y+Math.sin(r*2.2)*.08,Math.random()<e*5&&Math.abs(t.x-s)<14&&this.fx.add(t.x+(Math.random()-.5)*.7,t.y+(Math.random()-.5)*.7,.3,0,.5,0,.035,0,.7,[3,2.7,1.6],2,.9))}this.buttons.count=o,this.buttons.instanceMatrix.needsUpdate=!0;let c={pearl:0,drip:0},l=0;for(let t of n.shots){if(t.k===`shock`){let e=this.shockM[l++];e&&(e.visible=!0,e.position.set(t.x,t.y+.42,.3),e.scale.set(1,.8+.2*Math.sin(r*30),1),Math.random()<.6&&this.fx.add(t.x,t.y+.1,.4,-t.vx*.1,3,0,.05,0,.3,[3.4,2.8,1.2],2,1,6));continue}let n=this.shotM[t.k];if(!n)continue;let i=n[c[t.k]++];if(i){if(i.visible=!0,t.wait>0){if(i.position.set(t.x+Math.sin(r*60)*.04,t.y,0),t.mark&&Math.random()<.5){let e=this.floorY(t.x,t.y);this.fx.add(t.x+(Math.random()-.5)*.8,e+.06,.3,0,1.2,0,.05,0,.3,[4,3.4,.8],2)}}else i.position.set(t.x,t.y,0);i.rotation.x+=e*5,i.rotation.z+=e*4,i.scale.setScalar(t.r/(t.k===`pearl`?.24:.36))}}for(let e of[`pearl`,`drip`])for(let t=c[e];t<this.shotM[e].length;t++)this.shotM[e][t].visible=!1;for(;l<this.shockM.length;l++)this.shockM[l].visible=!1;let u=new Set;for(let e of n.barrels){if(e.st===`gone`)continue;u.add(e);let t=this.barM.get(e);if(!t){t=this.own(this.props.get(`barrel`));let n=new fi;n.add(t),this.root.add(n),this.barM.set(e,t=n)}t.position.set(e.x,e.y+.47,0),t.rotation.z=e.rot}for(let[e,t]of this.barM)u.has(e)||(t.removeFromParent(),this.barM.delete(e));if(this.surge(n,e,r),this.mode===`stage`){let[t,n]=this.stageCam,i=1-Math.exp(-e*2);this.camP.x=_3(this.camP.x,t+Math.sin(r*.22)*.35,i),this.camP.y=_3(this.camP.y,1.02,i),this.camP.z=n*Math.max(1,1.5/this.cam.aspect)*(1+.02*Math.sin(r*.3))}else this.camera(n,e,t);this.finish(e)}eel(e){let t=e.room,n=new il(.46,.46,t.x1-t.x0,40,90,!0);n.rotateZ(g3/2);let r=n.attributes.position;for(let e=0;e<r.count;e++){let t=r.getX(e);r.setY(e,r.getY(e)*(1+.05*Math.sin(t*2.1)))}n.computeVertexNormals();let i=new wd({color:`#3f7a52`,roughness:.95}),a=i.userData.u2={uA:{value:0},uB:{value:0},uOff:{value:0}};i.onBeforeCompile=e=>{Object.assign(e.uniforms,a,{uNoise:l2.noise,uTime:l2.time}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vq; uniform float uTime, uOff;`).replace(`#include <begin_vertex>`,`vec3 transformed = position; vq = (modelMatrix * vec4(position, 1.)).xyz; transformed.y += sin(vq.x * 1.1 - uTime * 7.) * .07; transformed.z += sin(vq.x * .8 + uTime * 5.) * .12;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vq; uniform float uA, uB, uOff; uniform sampler2D uNoise;`).replace(`#include <map_fragment>`,`if (vq.x < uA || vq.x > uB) discard; float bx = vq.x - uOff; float n = texture2D(uNoise, vec2(bx * .5, vq.y * .7)).a, n2 = texture2D(uNoise, vec2(bx * 1.9, vq.y * 2.3)).a; float st = smoothstep(.35, .5, abs(fract(bx * .55) - .5) + .1 * (n - .5)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .4, .06), st * .8); diffuseColor.rgb *= .55 + .7 * n2 + .2 * n;`)};let o=new xs(n,i);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,this.root.add(o),e.body=o}surge(e,t,n){let r=e.surge;if(!r){this.surgeM&&(this.surgeM.visible=!1);return}if(!this.surgeM){let e=this.surgeM=new fi;for(let t=0;t<3;t++){let n=new xs(new dd(11,26,30,30),T2({dir:-.8,a:.96-t*.12,lit:this.LK.ki>3?1:.6,sx:.7,sy:.12,color:this.LK.snow?`#e8f6ff`:`#8fd0d8`})),r=n.geometry.attributes.position;for(let e=0;e<r.count;e++){let n=r.getY(e);r.setX(e,r.getX(e)+Math.sin(n*.6+t)*.35)}n.position.set(-5.4-t*.3,0,1.4-t*1.3),e.add(n)}this.root.add(e)}let i=this.surgeM;i.visible=!r.end||r.x>this.camP.x-24,i.position.set(r.x,this.camP.y,0);let a=7*this.q.parts;for(let e=0;e<a;e++)this.fx.add(r.x-.3+Math.random()*.8,this.camP.y-6+Math.random()*11,Math.random()*2.6-1.2,2+Math.random()*6,(Math.random()-.3)*7,0,.12+Math.random()*.4,.5,.5,[.88,.96,1],Math.random()<.5?0:3,.75,12,.6);for(let e=0;e<a;e++)this.fx.add(r.x+Math.random(),this.camP.y-6+Math.random()*11,Math.random()*2.6-1.2,5+Math.random()*7,Math.random()*6-1,0,.035+Math.random()*.04,0,.6,[.88,.96,1],1,1,18,.4,1.8)}camera(e,t,n){let r=this.cam,i=r.aspect,a=Math.tan(r.fov*g3/360),o,s,c,l=e.players.filter(e=>!(e.dead>0)),u=l.length?l:e.players,d=i<1.5?1.5/i:1;if(e.room){let t=e.room,n=t.x1-t.x0+.5,r=t.top+1.2;if(c=Math.max(r/2/a,n/2/a/i)+.2,o=(t.x0+t.x1)/2,s=t.y+t.top/2-.35,i<1.45||this.opts.close){c*=.7;let e=c*a*i,r=u[0];o=v3(r.x,t.x0+e-.5,t.x1-e+.5),e>n/2&&(o=(t.x0+t.x1)/2),s=v3(r.y+1.2,t.y+c*a-1.4,t.y+t.top-c*a+1)}}else{let n=u[0],r=Math.min(...u.map(e=>e.x)),l=Math.max(...u.map(e=>e.x));this.lead=_3(this.lead??2,e.surge&&!e.surge.end?1.4:n.face*2,1-Math.exp(-t*1.9)),o=(r+l)/2+(u.length>1?.6:this.lead);let f=Math.max(...u.map(e=>e.on?e.y:-1e9));f>-1e8?this.gy=f:n.y<(this.gy??n.y)-1.2?this.gy=n.y:n.y>(this.gy??0)+3.4&&(this.gy=n.y-3.4),s=(this.gy??n.y)+1.9,c=13*Math.min(1.6,d)+(e.surge&&!e.surge.end?2.5:0),u.length>1&&(c=Math.max(c,(l-r+5)/2/a/i))}let f=this.camSnap?1:1-Math.exp(-t*(e.room?3.4:6.5)),p=this.camSnap?1:1-Math.exp(-t*(e.room?3.4:u[0].vy<-13?9:4.2));this.camP.x=_3(this.camP.x,o,f),this.camP.y=_3(this.camP.y,s,p),this.camP.z=_3(this.camP.z,c,this.camSnap?1:1-Math.exp(-t*2.6)),this.camSnap=0}finish(e){let t=this.t,n=this.cam,r=this.camP;this.scene.fog.density=this.LK.fd*(this.storm?1.7:1)*Math.min(1,14/r.z);let i=r.z>19?.62:1;if(i!==this.farK){this.farK=i;for(let e of this.toys.values())e.setShells(this.q.shells*i);Ey.shells=this.q.shells*i}this.shake*=Math.exp(-e*7.5);let a=this.shake;n.position.set(r.x+Math.sin(t*71)*a*.35,r.y+.55+r.z*.035+Math.sin(t*83+1)*a*.35,r.z),n.lookAt(r.x+Math.sin(t*71)*a*.2,r.y-.1,-.4),this.look&&this.look(n);let o=this.keyDir,s=Math.max(9,r.z*.62),c=Math.round(r.x*4)/4,l=Math.round(r.y*4)/4;this.key.target.position.set(c,l,-.5),this.key.position.set(c,l,-.5).addScaledVector(o,34);let u=this.key.shadow.camera,d=Math.min(24,s*Math.max(1,n.aspect*.8));Math.abs((this.sw||0)-d)>.6&&(this.sw=d,u.left=-d,u.right=d,u.top=d*.8,u.bottom=-d*.8,u.near=4,u.far=74,u.updateProjectionMatrix()),this.fill.target.position.set(r.x,r.y,0),this.fill.position.set(r.x+9,r.y+3,-9),this.gobo&&this.gobo.position.set(Math.round(r.x/4.6)*4.6,r.y+8,9);let f=this.lamps;for(let e of f)e.dd=(e.x-r.x)**2+(e.y-r.y)**2*1.6-(e.pri?40:0)+(e.i?0:1e6)+(e.z<-3?50:0);if(f.sort((e,t)=>e.dd-t.dd),this.lights.forEach((n,r)=>{let i=f[r];!i||i.dd>700?n.intensity=0:(n.userData.l!==i&&(n.userData.l=i,n.userData.k=0),n.userData.k=Math.min(1,n.userData.k+e*3),n.position.set(i.x,i.y-.1,i.z+.15),n.color.set(i.color),n.distance=(i.r||9)*1.5,n.intensity=i.i*13*n.userData.k*(.94+.06*Math.sin(t*9+i.x))*(this.L.dark?1.5:1))}),this.skyM.position.copy(n.position),this.storm){this.zt=(this.zt??3)-e,this.zt<0&&(this.zt=4+Math.random()*7,this.zf=1,this.onThunder&&this.onThunder()),this.zf=Math.max(0,(this.zf||0)-e*2.6);let n=this.zf*(Math.sin(t*45)>-.3?1:.3);this.skyM.material.uniforms.uStorm.value=n*.7,this.fill.intensity=this.LK.fi+n*2.2}this.air(e),this.fx.step(e),this.post.hit>0&&(this.post.hit-=e),this.post.flash=Math.max(0,(this.post.flash||0)-e*1.4)*(this.opts.flash===0?0:1)}air(e){let t=this.camP,n=this.q.parts,r=t.z*.34,i=r*this.cam.aspect;for(this.ambient+=e*n*(this.storm?90:[16,10,46,12,30,14][this.pl]);this.ambient>1;){this.ambient--;let e=t.x+(Math.random()-.5)*2.4*i,n=t.y+(Math.random()-.5)*2.2*r,a=Math.random()*3.6-2.6;if(this.storm)this.fx.add(e,t.y+r+1,a,-3,-17,0,.035,0,.9,[.75,.85,1],1,.5,0,0,7);else switch(this.pl){case 0:this.fx.add(e,n,a,.12,-.05,0,.018,0,5,[2,1.7,1.1],2,.7,0,0);break;case 1:this.fx.add(e,t.y+r,a,0,-2,0,.03,0,1.3,[.7,.9,1],1,.7,14,0,2.5);break;case 2:this.fx.add(e+3,t.y+r+.5,a,-.7-Math.random(),-1.3-Math.random(),0,.03+Math.random()*.035,0,7,[1,1.03,1.08],3,.95,0,0);break;case 3:Math.random()<.5?this.fx.add(e,n,a,Math.random()-.5,.3,0,.035,0,3,[2.6,3.2,.7],2,.9,0,.3):this.fx.add(e,n-1,-3,.2,.1,0,1,.3,4,[.5,.6,.85],0,.07);break;case 4:this.fx.add(e,t.y+r+1,a,-1.5,-13,0,.022,0,.9,[.7,.8,1],1,.4,0,0,8);break;default:this.fx.add(e,t.y-r,a,.4,.9+Math.random(),0,.025,0,3.5,[4,1.7,.5],2,.9,-.2,.2)}}}render(){this.resize(),this.post.dark=this.dark||0,this.R.info.reset(),this.post.render(this.scene,this.cam,this.t%10)}},E3={jump:[[.1,.16],[.33,.16],[.56,.16],[.79,.16]],step_tile:[[1.02,.103],[1.193,.1056],[1.3686,.1099],[1.5485,.1076]],land_tile:[[1.7261,.14],[1.9361,.14],[2.1461,.14],[2.3561,.14]],step_wood:[[2.5661,.22],[2.8561,.22],[3.1461,.22],[3.4361,.22]],land_wood:[[3.7261,.3],[4.0961,.3],[4.4661,.3],[4.8361,.3]],step_snow:[[5.2061,.22],[5.4961,.22],[5.7861,.22],[6.0761,.22]],land_snow:[[6.3661,.3],[6.7361,.3],[7.1061,.3],[7.4761,.3]],step_metal:[[7.8461,.18],[8.0961,.18],[8.3461,.18],[8.5961,.18]],land_metal:[[8.8461,.2689],[9.1849,.1405],[9.3955,.14],[9.6055,.2511]],bump:[[9.9265,.4],[10.3965,.3139],[10.7805,.4],[11.2505,.3177]],flip:[[11.6382,.1941],[11.9024,.1709],[12.1432,.2],[12.4132,.17]],juggle:[[12.6532,.12],[12.8432,.12],[13.0332,.12],[13.2232,.12]],kick:[[13.4132,.35],[13.8332,.3],[14.2032,.35],[14.6232,.35]],flush:[[15.0432,.68],[15.7932,.55],[16.4132,.7],[17.1831,.68]],betray:[[17.9331,.39],[18.3931,.39],[18.8531,.39]],hurt:[[19.3131,.3],[19.6831,.3],[20.0531,.3],[20.4231,.3]],die:[[20.7931,.6993]],stomp:[[21.5624,.25],[21.8824,.25],[22.2024,.25],[22.5224,.25]],boing:[[22.8424,.5],[23.4124,.3759],[23.8583,.3089],[24.2372,.5]],button:[[24.8072,.5],[25.3772,.5],[25.9472,.5],[26.5172,.5]],cog:[[27.0872,1.5]],sand:[[28.6572,.7]],power:[[29.4272,1]],heart:[[30.4972,1.17]],bell:[[31.7372,2]],lever:[[33.8072,1.42]],recharge:[[35.2972,.75]],lamp:[[36.1172,.85]],valve:[[37.0372,1.1]],smash:[[38.2072,.5],[38.7772,.5],[39.3472,.5],[39.9172,.5]],crack:[[40.4872,.1611],[40.7183,.14],[40.9283,.1611],[41.1594,.14]],crumble:[[41.3694,.76],[42.1994,.76],[43.0293,.76],[43.8593,.76]],steam:[[44.6893,.845],[45.6043,.8749],[46.5493,.8554]],press:[[47.4746,.6],[48.1446,.6],[48.8146,.6]],zap:[[49.4846,.7],[50.2546,.7],[51.0246,.7]],shatter:[[51.7946,.6],[52.4646,.6],[53.1346,.6],[53.8046,.6]],snap:[[54.4746,.2],[54.7446,.2],[55.0146,.2],[55.2846,.2]],splash:[[55.5546,.6891],[56.3137,.5665],[56.9502,1],[58.0202,.3135]],spit:[[58.4037,.1941],[58.6678,.1709],[58.9087,.2],[59.1787,.1]],plop:[[59.3487,.35],[59.7687,.35],[60.1886,.35],[60.6086,.35]],hatch:[[61.0286,.5],[61.5986,.5],[62.1686,.5],[62.7386,.5]],lift:[[63.3086,.6],[63.9786,.393],[64.4416,.6],[65.1116,.3728]],barrel:[[65.5544,.3101],[65.9346,.3101],[66.3147,.3101],[66.6948,.3101]],splinter:[[67.075,.43],[67.575,.43],[68.075,.43],[68.575,.43]],bonk:[[69.075,.1558],[69.3008,.1714],[69.5422,.1317],[69.7439,.2117]],unbucket:[[70.0255,.7],[70.7955,.7],[71.5655,.7]],clank:[[72.3354,.5],[72.9054,.5],[73.4754,.5],[74.0454,.5]],slam:[[74.6154,.6],[75.2854,.6],[75.9554,.6]],btell:[[76.6254,.7],[77.3954,.7],[78.1654,.7]],bossflip:[[78.9354,.6541]],bosshit:[[79.6595,.63]],bossdead:[[80.3595,3.1]],sting:[[83.5295,1.8]],gate:[[85.3995,.5344]],gateopen:[[86.0039,.8]],steal:[[86.8739,.322]],angry:[[87.2659,.29],[87.6259,.29],[87.9859,.29]],tell:[[88.3459,.1],[88.5159,.1],[88.6859,.1],[88.8559,.1]],dodge:[[89.0259,.1]],goal:[[89.1959,1.3]],surge:[[90.5659,3]],beat:[[93.6359,.4],[94.1059,.4],[94.5759,.4],[95.0459,.4]],thunder:[[95.5159,4]],sink:[[99.5859,.5],[100.1559,.5],[100.7259,.5],[101.2959,.5]],whoosh:[[101.8659,.5],[102.4359,.0794],[102.5853,.5],[103.1553,.5]],pull:[[103.7253,.2754]],field:[[104.0707,1.4]],freeze:[[105.5407,.86]],ui_move:[[106.4707,.09],[106.6307,.09],[106.7907,.09],[106.9507,.09]],ui_ok:[[107.1107,.57]],ui_back:[[107.7507,.42]],ui_slide:[[108.2407,.06]],ui_no:[[108.3707,.18]],count:[[108.6207,.12]],stampit:[[108.8107,.3]],pageturn:[[109.1807,.5],[109.7507,.5],[110.3207,.5]],say:[[110.8907,.1],[111.0607,.12],[111.2507,.14],[111.4607,.1],[111.6307,.12],[111.8207,.14],[112.0307,.1],[112.2007,.12]],laugh:[[112.3907,.61]],sigh:[[113.0707,.4]],munch:[[113.5407,.85]]},e6={p0:36.92307692307692,p1:33.10344827586207,p2:40,p3:30.967741935483872,p4:34.285714285714285,p5:29.09090909090909,menu:43.63636363636363,boss:27.82608695652174,chase:26.666666666666668},t6=.25,n6=class{constructor(e){this.base=e,this.v={master:.9,music:.7,sfx:.9,voice:.8,ui:.7},this.buf={},this.last={},this.cur=null,this.lev=0}start(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let e=this.ctx=new(window.AudioContext||window.webkitAudioContext);this.lim=e.createDynamicsCompressor(),this.lim.threshold.value=-5,this.lim.ratio.value=12,this.lim.attack.value=.003,this.lim.release.value=.14,this.lim.connect(e.destination),this.bus={};for(let t of[`music`,`sfx`,`voice`,`ui`])this.bus[t]=e.createGain(),this.bus[t].connect(this.lim);if(this.duck=e.createGain(),this.duck.connect(this.bus.music),this.echo=e.createConvolver(),this.eg=e.createGain(),this.eg.gain.value=.2,this.echo.connect(this.eg),this.eg.connect(this.bus.sfx),this.space(1.6,.2),this.vol(),this.get(`sfx`),this.want){let e=this.want;this.want=null,this.theme(...e)}this.wantA!==void 0&&this.air(this.wantA)}space(e,t){if(!this.ctx)return;let n=this.ctx,r=Math.floor(e*n.sampleRate),i=n.createBuffer(2,r,n.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e),n=0;for(let e=0;e<r;e++)n+=(Math.random()*2-1-n)*.45,t[e]=n*Math.exp(-e/r*6.5)}this.echo.buffer=i,this.eg.gain.value=t}vol(){if(this.ctx)for(let e in this.bus)this.bus[e].gain.setTargetAtTime(this.v[e]*this.v.master,this.ctx.currentTime,.03)}async get(e){return this.ctx?(this.buf[e]||(this.buf[e]=fetch(`${this.base}audio/${e}.mp3`).then(e=>e.arrayBuffer()).then(e=>this.ctx.decodeAudioData(e)).then(t=>this.buf[e].ready=t).catch(()=>null)),this.buf[e]):null}play(e,t={}){let n=this.ctx,r=this.buf.sfx?.ready,i=E3[e];if(!n||!r||!i||n.state!==`running`)return;let a=n.currentTime;if(a-(this.last[e]||0)<(t.gap??.035))return;this.last[e]=a;let o=Math.floor(Math.random()*i.length);i.length>1&&o===i.i&&(o=(o+1)%i.length),i.i=o;let[s,c]=i[o],l=n.createBufferSource();l.buffer=r,l.playbackRate.value=(t.rate||1)*(1+(Math.random()-.5)*.12*(t.vary??1));let u=n.createGain();u.gain.value=t.vol??1,l.connect(u);let d=u;if(t.pan&&n.createStereoPanner){let e=n.createStereoPanner();e.pan.value=Math.max(-.85,Math.min(.85,t.pan)),u.connect(e),d=e}let f=this.bus[t.bus||`sfx`];return d.connect(f),t.bus||d.connect(this.echo),l.start(a+(t.delay||0),s,c),l}async theme(e,t=.8){if(!this.ctx){this.want=[e,t];return}if(this.cur?.n===e)return;let n=this.ctx,r=this.tok=(this.tok||0)+1,i=e6[e]&&/^p\d$/.test(e)?[e+`_0`,e+`_1`,e+`_2`]:[e],a=this.cur;this.cur={n:e,src:[],g:[],out:null};let o=await Promise.all(i.map(e=>this.get(e)));if(this.tok!==r||o.some(e=>!e)){a&&this.end(a,t);return}a&&this.end(a,t);let s=this.cur,c=n.currentTime+.06;s.t0=c,s.out=n.createGain(),s.out.gain.setValueAtTime(0,c),s.out.gain.linearRampToValueAtTime(1,c+t*.7),s.out.connect(this.duck),o.forEach((t,r)=>{let a=n.createBufferSource(),o=n.createGain();a.buffer=t,a.loop=!0,a.loopStart=t6,a.loopEnd=t6+e6[e],o.gain.value=i.length===1?1:+(r===0),a.connect(o),o.connect(s.out),a.start(c,t6),s.src.push(a),s.g.push(o)}),this.level(this.lev,!0)}end(e,t){if(!e.out)return;let n=this.ctx.currentTime;e.out.gain.cancelScheduledValues(n),e.out.gain.setValueAtTime(e.out.gain.value,n),e.out.gain.linearRampToValueAtTime(0,n+t);for(let r of e.src)r.stop(n+t+.05)}level(e,t){this.lev=e;let n=this.cur;if(!n||!n.out||n.g.length<3)return;let r=this.ctx,i=e6[n.n]/16,a=r.currentTime-n.t0,o=t?r.currentTime:n.t0+Math.ceil(a/i)*i;[[1,0,0],[1,.95,0],[.95,1,.95]][e].forEach((e,t)=>n.g[t].gain.setTargetAtTime(e,Math.max(o,r.currentTime),.22))}chase(){this.theme(`chase`,.15)}stopMusic(e=.6){this.tok=(this.tok||0)+1,this.cur&&this.ctx&&this.end(this.cur,e),this.cur=null,this.want=null}async jingle(e,t=.9){if(!this.ctx)return;let n=await this.get(e);if(!n)return;let r=this.ctx.createBufferSource(),i=this.ctx.createGain();i.gain.value=t,r.buffer=n,r.connect(i),i.connect(this.bus.music),r.start(),this.dip(.25,n.duration*.8)}dip(e,t){if(!this.ctx)return;let n=this.ctx.currentTime,r=this.duck.gain;r.cancelScheduledValues(n),r.setTargetAtTime(e,n,.06),r.setTargetAtTime(1,n+t,.4)}async air(e){if(this.wantA=e,!this.ctx||this.airN===e)return;this.airN=e;let t=this.airS;if(this.airS=null,t&&(t.g.gain.setTargetAtTime(0,this.ctx.currentTime,.4),t.s.stop(this.ctx.currentTime+2)),e<0)return;let n=await this.get(`amb`+e);if(!n||this.airN!==e)return;let r=this.ctx.createBufferSource(),i=this.ctx.createGain();r.buffer=n,r.loop=!0,r.loopStart=t6,r.loopEnd=16.25,i.gain.value=0,i.gain.setTargetAtTime(.9,this.ctx.currentTime,.8),r.connect(i),i.connect(this.bus.sfx),r.start(0,t6),this.airS={s:r,g:i},this.space([1.5,2.6,3.4,1.3,2.2,2.4][e],[.2,.34,.3,.13,.2,.28][e])}say(e,t){let n=e.split(/\s+/);this.dip(.62,n.length*.22);let r=0;for(let e of n){let n=Math.min(3,Math.ceil(e.length/3));for(let i=0;i<n;i++)this.play(`say`,{bus:`voice`,rate:t*(/[?]$/.test(e)&&i===n-1?1.25:1),vary:1.6,delay:r,gap:0}),r+=.095;r+=.05}}},r6={p1:{left:[`ArrowLeft`,`KeyA`],right:[`ArrowRight`,`KeyD`],down:[`ArrowDown`,`KeyS`],jump:[`Space`,`ArrowUp`,`KeyW`,`KeyZ`],pause:[`Escape`,`KeyP`]},duo1:{left:[`KeyA`],right:[`KeyD`],down:[`KeyS`],jump:[`Space`,`KeyW`]},duo2:{left:[`ArrowLeft`],right:[`ArrowRight`],down:[`ArrowDown`],jump:[`ArrowUp`,`Enter`,`ShiftRight`,`Numpad0`]},pad:{jump:[0,1],pause:[9]}},i6=class{constructor(){this.k=new Set,this.hit=new Set,this.dev=`keys`,this.map=structuredClone(r6),this.touch={x:0,down:0,jump:0},this.duo=!1,this.dead=.28,this.full=!1,this.padPrev=[],this.nav=[],this.onDev=()=>{};let e=e=>{this.dev!==e&&(this.dev=e,this.onDev(e))};this.D=e,addEventListener(`keydown`,t=>{if(t.repeat){/^(Arrow|Space|Enter|NumpadEnter)/.test(t.code)&&t.preventDefault();return}if(this.grab){t.preventDefault();let e=this.grab;this.grab=null,e(t.code);return}this.k.add(t.code),this.hit.add(t.code),e(`keys`);let n={ArrowLeft:`left`,ArrowRight:`right`,ArrowUp:`up`,ArrowDown:`down`,KeyA:`left`,KeyD:`right`,KeyW:`up`,KeyS:`down`,Enter:`ok`,Space:`ok`,NumpadEnter:`ok`,Escape:`back`,Backspace:`back`,KeyP:`pause`}[t.code];n&&this.nav.push(n),/^(Arrow|Space|Backspace|Tab|Enter|NumpadEnter)/.test(t.code)&&t.preventDefault()}),addEventListener(`keyup`,e=>{this.k.delete(e.code),/^(Space|Enter|NumpadEnter)$/.test(e.code)&&e.preventDefault()}),addEventListener(`blur`,()=>{this.k.clear(),this.touch={x:0,down:0,jump:0}}),addEventListener(`pointerdown`,t=>e(t.pointerType===`touch`?`touch`:this.dev===`touch`?`keys`:this.dev),!0)}on(e){for(let t of e)if(this.k.has(t)||this.hit.has(t))return 1;return 0}bindTouch(e){this.el=e;let t=e.querySelector(`.pad`),n=e.querySelector(`.nub`),r=e.querySelector(`.jump`),i=null,a=0,o=0,s=null,c=this.touch0={x:0,down:0,jump:0};e.addEventListener(`pointerdown`,n=>{n.target.closest(`.tp`)||(n.preventDefault(),e.setPointerCapture?.(n.pointerId),n.clientX<innerWidth*.5&&i===null?(i=n.pointerId,a=n.clientX,o=n.clientY,t.style.left=a+`px`,t.style.top=o+`px`,t.classList.add(`on`)):n.clientX>=innerWidth*.5&&(s=n.pointerId,c.jump=1,this.tj=1,r.classList.add(`on`)))}),e.addEventListener(`pointermove`,e=>{if(e.pointerId!==i)return;let r=e.clientX-a,s=e.clientY-o,l=Math.hypot(r,s);l>46*1.4&&(a+=r*(1-46*1.4/l),t.style.left=a+`px`),n.style.transform=`translate(${Math.max(-46,Math.min(46,r))}px,${Math.max(-46,Math.min(46,s))}px)`,c.x=Math.abs(r)<11?0:Math.max(-1,Math.min(1,r/26)),c.down=+(s>34&&Math.abs(r)<s)});let l=e=>{e.pointerId===i&&(i=null,c.x=0,c.down=0,n.style.transform=``,t.classList.remove(`on`)),e.pointerId===s&&(s=null,c.jump=0,r.classList.remove(`on`))};e.addEventListener(`pointerup`,l),e.addEventListener(`pointercancel`,l)}pads(){let e=[];for(let t of navigator.getGamepads?.()||[])t&&t.connected&&e.push(t);return e}readPad(e){if(!e)return null;let t=e.axes[0]||0,n=e.buttons,r=e=>n[e]&&(n[e].pressed||n[e].value>.5);return{x:r(14)?-1:r(15)?1:Math.abs(t)>this.dead?Math.sign(t)*Math.min(1,(Math.abs(t)-this.dead)/(.72-this.dead)):0,down:r(13)||(e.axes[1]||0)>.6?1:0,jump:+!!this.map.pad.jump.some(r)}}frame(){this.pads().forEach((e,t)=>{let n=e.buttons,r=e=>!!(n[e]&&n[e].pressed),i=e.axes[0]||0,a=e.axes[1]||0,o={left:r(14)||i<-.55,right:r(15)||i>.55,up:r(12)||a<-.55,down:r(13)||a>.55,ok:r(0),back:r(1),pause:r(9),tabl:r(4),tabr:r(5)},s=this.padPrev[t]||{},c=performance.now();for(let e in o)o[e]&&!s[e]?(this.nav.push(e),this.D(`pad`),o[`_`+e]=c+380):o[e]&&s[`_`+e]&&`left right up down`.includes(e)&&(o[`_`+e]=s[`_`+e],c>s[`_`+e]&&(this.nav.push(e),o[`_`+e]=c+110));if(this.grabPad){let e=n.findIndex(e=>e.pressed);if(e>=0&&!s.any){let t=this.grabPad;this.grabPad=null,t(e),this.nav.length=0}}o.any=n.some(e=>e.pressed),this.padPrev[t]=o})}read(){let e=e=>({x:this.on(e.right)-this.on(e.left),down:this.on(e.down),jump:this.on(e.jump)}),t=(e,t)=>t?{x:e.x||t.x,down:e.down||t.down,jump:e.jump||t.jump}:e,n=this.pads(),r=this.touch0||{},i;if(this.duo){let a=n.length>1;i=[t(e(this.map.duo1),a?this.readPad(n[0]):null),t(e(this.map.duo2),this.readPad(a?n[1]:n[0]))],i[0]=t(i[0],{x:r.x||0,down:r.down,jump:r.jump||this.tj})}else i=[t(t(e(this.map.p1),this.readPad(n[0])),{x:r.x||0,down:r.down,jump:r.jump||this.tj})];return i}ate(){this.hit.clear(),this.tj=0}buzz(e,t){for(let n of this.pads())n.vibrationActuator?.playEffect?.(`dual-rumble`,{duration:t,strongMagnitude:e,weakMagnitude:e*.7}).catch(()=>{});this.dev===`touch`&&navigator.vibrate?.(Math.min(40,t))}},a6=e=>({Space:`Space`,ArrowLeft:`←`,ArrowRight:`→`,ArrowUp:`↑`,ArrowDown:`↓`,Escape:`Esc`,ShiftRight:`R Shift`,ShiftLeft:`L Shift`,Enter:`Enter`})[e]||e.replace(/^Key|^Digit/,``).replace(`Numpad`,`Num `),o6=e=>[`A`,`B`,`X`,`Y`,`LB`,`RB`,`LT`,`RT`,`View`,`Menu`,`LS`,`RS`,`Up`,`Down`,`Left`,`Right`][e]||`B`+e,s6=window.desk,c6=`lockandbarrel.`,l6=e=>{if(s6)return s6.load(e);for(let t of[c6+e,c6+e+`.bak`])try{let e=JSON.parse(localStorage.getItem(t));if(e)return e}catch{}return null},u6=(e,t)=>{if(s6)return s6.save(e,t);try{let n=localStorage.getItem(c6+e);return n&&localStorage.setItem(c6+e+`.bak`,n),localStorage.setItem(c6+e,JSON.stringify(t)),!0}catch{try{return localStorage.removeItem(c6+e+`.bak`),localStorage.setItem(c6+e,JSON.stringify(t)),!0}catch{return!1}}},d6=()=>({v:1,made:Date.now(),at:Date.now(),last:`1-1`,lv:{},items:{},seen:{},scenes:{},tally:{gus:0,etta:0},endless:{best:0,score:0},orders:{},st:{flush:0,betray:0,betrayed:0,buttons:0,time:0,combo:0,juggle:0,lever:0,barrels:0,deaths:0},pick:{lead:`gus`,mode:`cpu`,diff:`normal`}}),f6=()=>({quality:`auto`,mode:`full`,shake:1,flash:1,hints:1,close:0,fps:0,uncap:0,master:.9,music:.7,sfx:.9,voice:.8,ui:.7,textBig:0,contrast:0,assist:{hearts:0,inf:0,falls:0,slow:0},map:null}),$={slot:0,data:null,settings:null,init(){this.settings={...f6(),...l6(`settings`)||{}},this.settings.assist={...f6().assist,...this.settings.assist},this.slots=[0,1,2].map(e=>l6(`slot`+e)),this.slot=this.settings.slot??0},use(e){this.slot=e,this.settings.slot=e,this.data=this.slots[e]?{...d6(),...this.slots[e],st:{...d6().st,...this.slots[e].st},pick:{...d6().pick,...this.slots[e].pick}}:d6(),this.slots[e]=this.data,this.saveSet()},save(){return this.data.at=Date.now(),u6(`slot`+this.slot,this.data)},wipe(e){this.slots[e]=null,u6(`slot`+e,null)},saveSet(){u6(`settings`,this.settings)},ghost(e,t){return t===void 0?l6(`ghost`+e.replace(`-`,``)):u6(`ghost`+e.replace(`-`,``),t)}},p6=(e,t)=>[100+Math.cos(t)*e,100+Math.sin(t)*e].map(e=>e.toFixed(1)).join(` `),m6=Math.PI*.8,h6=Math.PI*2.2,g6=(e,t,n)=>`M${p6(e,t)}A${e} ${e} 0 ${+(n-t>Math.PI)} 1 ${p6(e,n)}`,_6=`<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="br" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#ffe9b0"/><stop offset=".35" stop-color="#d6a44a"/><stop offset=".7" stop-color="#8a5f22"/><stop offset="1" stop-color="#c8923c"/></linearGradient><radialGradient id="fc" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e8d8b4"/></radialGradient><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/></linearGradient></defs></svg>`;function v6({val:e=.5,pips:t=0,on:n=0,col:r=`#0e4f66`,label:i=``,cls:a=``,num:o=``}={}){let s=m6+(h6-m6)*Math.max(0,Math.min(1,e)),c=``,l=t||10;for(let e=0;e<=(t?t-1:l);e++){let r=m6+(h6-m6)*(t?(e+.5)/t:e/l);c+=t?`<circle cx="${p6(66,r).split(` `)[0]}" cy="${p6(66,r).split(` `)[1]}" r="${Math.min(9.5,58/t+1)}" fill="${e<n?`#f58a72`:`none`}" stroke="${e<n?`#8c2f1c`:`#b9a57c`}" stroke-width="3"/>`:`<path d="M${p6(70,r)}L${p6(e%5?62:56,r)}" stroke="#12303a" stroke-width="${e%5?3:5}" stroke-linecap="round"/>`}return`<svg class="meter ${a}" viewBox="0 0 200 200"><circle cx="100" cy="100" r="97" fill="url(#br)"/><circle cx="100" cy="100" r="86" fill="#5a3c12"/><circle cx="100" cy="100" r="83" fill="url(#fc)"/>${[45,135,225,315].map(e=>`<circle cx="${100+91.5*Math.cos(e*Math.PI/180)}" cy="${100+91.5*Math.sin(e*Math.PI/180)}" r="4" fill="#5a3c12"/>`).join(``)}<path d="${g6(78,m6,h6)}" fill="none" stroke="${r}" stroke-width="7" stroke-linecap="round"/><path d="${g6(78,m6,m6+.55)}" fill="none" stroke="#ffe14d" stroke-width="7" stroke-linecap="round"/>${c}<g class="needle" style="transform-origin:100px 100px;transform:rotate(${(s*180/Math.PI).toFixed(1)}deg)"><path d="M82 95.500 L160 100 L82 104.500Z" fill="#c23b22"/></g><circle cx="100" cy="100" r="10" fill="url(#br)" stroke="#5a3c12" stroke-width="2"/>${i?`<text x="100" y="82" text-anchor="middle" font-size="19" fill="${r}">${i}</text>`:``}${o===``?``:`<text x="100" y="152" text-anchor="middle" font-size="29" fill="#12303a">${o}</text>`}<ellipse cx="78" cy="62" rx="48" ry="34" fill="url(#gl)" transform="rotate(-32 78 62)"/></svg>`}var y6=(e=3)=>`<svg viewBox="0 0 160 110"><rect x="8" y="26" width="144" height="58" rx="12" fill="#a5382a" stroke="#5e1c12" stroke-width="4"/><rect x="14" y="31" width="132" height="12" rx="6" fill="#fff" opacity=".2"/>${[0,1,2].map(t=>`<circle cx="${44+t*36}" cy="55" r="11.500" fill="${t<e?`#ffe14d`:`#3a120c`}" stroke="#ffd98a" stroke-width="4"/>`).join(``)}<path d="M80 84V97" stroke="url(#br)" stroke-width="9"/><circle cx="80" cy="99" r="9" fill="#f58a72" stroke="#5e1c12" stroke-width="3"/><path d="M34 26V6M126 26V6" stroke="url(#br)" stroke-width="8"/></svg>`,b6=`<svg class="logo" viewBox="0 -30 760 360"><g font-family="Bungee" fill="#fff4dc" stroke="#06242f" stroke-width="14" stroke-linejoin="round" paint-order="stroke"><text x="4" y="142" font-size="176" textLength="118">L</text><text x="318" y="142" font-size="176" textLength="270">CK</text><text x="4" y="306" font-size="150" textLength="742" lengthAdjust="spacingAndGlyphs">BARREL</text></g><svg x="124" y="-26" width="196" height="196" viewBox="0 0 200 200">${v6({val:.7}).replace(/<\/?svg[^>]*>/g,``)}</svg><g transform="translate(604 22) rotate(5)"><rect width="146" height="66" rx="12" fill="#f58a72" stroke="#06242f" stroke-width="8"/><circle cx="16" cy="33" r="5" fill="#7d2a18"/><circle cx="130" cy="33" r="5" fill="#7d2a18"/><text x="73" y="49" text-anchor="middle" font-family="Bungee" font-size="44" fill="#06242f">AND</text></g></svg>`,x6=(e,t,n)=>{let r=``;for(let i=0;i<n;i++){let a=i/n*6.2832,o=3.1416/n;for(let[n,i]of[[-.9,t],[-.5,e],[.5,e],[.9,t]])r+=(r?`L`:`M`)+(24+Math.cos(a+n*o)*i).toFixed(1)+` `+(24+Math.sin(a+n*o)*i).toFixed(1)}return r+`Z`},S6=(e=1)=>`<svg viewBox="0 0 48 48"><path d="${x6(22,17,10)}" fill="${e?`url(#br)`:`none`}" stroke="${e?`#5a3c12`:`#fff4dc99`}" stroke-width="3"/><circle cx="24" cy="24" r="6" fill="${e?`#f58a72`:`none`}" stroke="${e?`#5a3c12`:`#fff4dc99`}" stroke-width="3"/></svg>`,C6=e=>{let t={gold:[`#ffe14d`,`#a8752c`],silver:[`#e4ebee`,`#74848c`],bronze:[`#e2a06a`,`#7d4a22`]}[e]||[`none`,`#fff4dc99`];return`<svg viewBox="0 0 48 48"><path d="M14 4l6 16M34 4l-6 16" stroke="#f58a72" stroke-width="7"/><circle cx="24" cy="30" r="14" fill="${t[0]}" stroke="${t[1]}" stroke-width="4"/><path d="M24 22v9l6 3" stroke="${t[1]}" stroke-width="3.500" fill="none" stroke-linecap="round"/></svg>`},w6=e=>`<svg viewBox="0 0 48 48"><path d="M24 42C6 30 5 20 9 13s12-5 15 2c3-7 11-9 15-2s3 17-15 29z" fill="${e?`#f58a72`:`none`}" stroke="${e?`#8c2f1c`:`#fff4dc99`}" stroke-width="4"/><path d="M16 23l6 6 11-12" stroke="${e?`#fff4dc`:`none`}" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,T6=`<svg viewBox="0 0 100 80"><path d="M6 66L50 10l44 56z" fill="#f3deb0" stroke="#8a5a22" stroke-width="5" stroke-linejoin="round"/><path d="M10 58q10 8 20 0t20 0 20 0 20 0" stroke="#6fae3a" stroke-width="7" fill="none"/><path d="M12 66h76" stroke="#e58a86" stroke-width="7"/><path d="M6 74h88" stroke="#d99a4e" stroke-width="8" stroke-linecap="round"/><path d="M50 10L6 66" stroke="#d99a4e" stroke-width="6" stroke-linecap="round"/></svg>`,E6=e=>Object.values(e.lv),eb=(e,t)=>E6(e).filter(t).length,tb=e=>E6(e).reduce((e,t)=>e+[0,1,2].filter(e=>(t.cogs||0)>>e&1).length,0),nb=(e,t,n)=>({t:e,n:t,f:n}),rb=[nb(`Flush 100 pests`,100,e=>e.st.flush),nb(`Flush 1,000 pests`,1e3,e=>e.st.flush),nb(`Flush 5,000 pests`,5e3,e=>e.st.flush),nb(`Knock down 4 pests with one kick`,4,e=>e.st.combo),nb(`Knock down 7 pests with one kick`,7,e=>e.st.combo),nb(`Bump one flipped pest 5 times`,5,e=>e.st.juggle),nb(`Bump your rival 25 times`,25,e=>e.st.betray),nb(`Bump your rival 250 times`,250,e=>e.st.betray),nb(`Pull the alarm lever 50 times`,50,e=>e.st.lever),nb(`Kick 60 barrels`,60,e=>e.st.barrels),nb(`Pick up 2,000 buttons`,2e3,e=>e.st.buttons),nb(`Pick up 10,000 buttons`,1e4,e=>e.st.buttons),nb(`Finish 12 levels`,12,e=>eb(e,e=>e.done)),nb(`Finish all 36 levels`,36,e=>eb(e,e=>e.done)),nb(`Find 30 cogs`,30,tb),nb(`Find 70 cogs`,70,tb),nb(`Find all 108 cogs`,108,tb),nb(`Return all 6 lost things`,6,e=>Object.keys(e.items).length),nb(`Finish 10 levels with no hits`,10,e=>eb(e,e=>e.nohit)),nb(`Finish 30 levels with no hits`,30,e=>eb(e,e=>e.nohit)),nb(`Win 10 gold medals`,10,e=>eb(e,e=>e.medal===`gold`)),nb(`Win 36 gold medals`,36,e=>eb(e,e=>e.medal===`gold`)),nb(`Finish 18 levels on hard`,18,e=>eb(e,e=>e.hard>=2)),nb(`Finish 36 levels on brutal`,36,e=>eb(e,e=>e.hard>=3)),nb(`Clear 15 endless rooms in one shift`,15,e=>e.endless.best),nb(`Clear 30 endless rooms in one shift`,30,e=>e.endless.best),nb(`Clear 50 endless rooms in one shift`,50,e=>e.endless.best),nb(`Score 100,000 in one shift`,1e5,e=>e.endless.score),nb(`Win the sandwich 20 times`,20,e=>e.st.won||0),nb(`Meet every pest and boss`,17,e=>Object.keys(e.seen).length)],ib=(e,t=document)=>t.querySelector(e),ab=(e,t=document)=>[...t.querySelectorAll(e)],ob=e=>String(e).replace(/[<>&"]/g,e=>({"<":`&lt;`,">":`&gt;`,"&":`&amp;`,'"':`&quot;`})[e]),sb=e=>e==null?`–`:`${Math.floor(e/60)}:${(e%60).toFixed(1).padStart(4,`0`)}`,cb=class{constructor(e){this.G=e,this.root=ib(`#ui`),this.hud=ib(`#hud`),this.pops=ib(`#pops`),this.sc=ib(`#scene`),this.stack=[],document.body.insertAdjacentHTML(`afterbegin`,_6),ib(`#boot .bt`).innerHTML=v6({val:.1}),this.pool=Array.from({length:22},()=>{let e=document.createElement(`div`);return e.className=`pop`,e.style.opacity=0,this.pops.append(e),{d:e,t:0}}),this.root.addEventListener(`pointerover`,e=>{let t=e.target.closest(`.b,.node,.cell`);t&&e.pointerType===`mouse`&&document.activeElement!==t&&t.focus({preventScroll:!0})}),this.root.addEventListener(`click`,e=>{let t=e.target.closest(`[data-a]`);t&&this.act(t)}),ib(`#touch .tp`).addEventListener(`click`,()=>this.G.pause())}boot(e){let t=ib(`#boot .needle`);t&&(t.style.transform=`rotate(${144+252*e}deg)`)}booted(){ib(`#boot`).classList.add(`off`)}hint(e){let t=this.G.input,n=t.map,r=t.dev,i={jump:r===`pad`?o6(n.pad.jump[0]):r===`touch`?`the big button`:a6(n.p1.jump[0]),ok:r===`pad`?`A`:`Enter`,back:r===`pad`?`B`:`Esc`,pause:r===`pad`?o6(n.pad.pause[0]):a6(n.p1.pause[0])}[e];return r===`touch`?i:`<span class="key ${r===`pad`?`pad`:``}">${i}</span>`}foot(...e){return this.G.input.dev===`touch`?``:`<div class="foot">${e.map(([e,t])=>`<span>${this.hint(e)}${t}</span>`).join(``)}</div>`}show(e,t,n){n&&this.cur?(this.cur.f=this.idx(),this.stack.push(this.cur)):n||(this.stack=[]),this.cur={name:e,arg:t},this.draw()}idx(){return this.items().indexOf(document.activeElement)}items(){return ab(`.b:not(.off),.node:not(.off),.cell[tabindex]`,this.root)}draw(e){let{name:t,arg:n}=this.cur;this.root.innerHTML=this[t](n),this.focus(e??this.cur.f),this.after&&this.after(),this.after=null}focus(e){let t=this.items();if(!t.length)return;let n=ib(`[data-f]`,this.root);(e>=0&&t[e]||n||t[0]).focus({preventScroll:!0}),this.see()}see(){document.activeElement?.scrollIntoView?.({block:`nearest`})}hide(){this.root.innerHTML=``,this.cur=null,this.stack=[]}back(){let e=this.G,t=this.cur;t&&(this.stack.length?(e.snd(`ui_back`),this.cur=this.stack.pop(),this.draw(this.cur.f),this.cur.name===`title`&&e.titleStage()):t.name===`pause`?e.resume():t.name===`map`&&(e.snd(`ui_back`),e.toTitle()))}nav(e){if(!this.cur)return;let t=document.activeElement,n=this.items();if(e===`back`)return this.back();if(e===`pause`&&this.cur.name===`pause`)return this.G.resume();if(e===`ok`){t&&n.includes(t)?this.act(t):this.focus();return}if(e===`tabl`||e===`tabr`){let t=ab(`.tabs .b`,this.root),n=t.findIndex(e=>e.classList.contains(`sel`));n>=0&&this.act(t[(n+(e===`tabr`?1:t.length-1))%t.length]);return}if(!n.includes(t))return this.focus();if(t.dataset.s&&(e===`left`||e===`right`))return this.slide(t,e===`right`?1:-1);let r=t.getBoundingClientRect(),i=(r.left+r.right)/2,a=(r.top+r.bottom)/2,o=null,s=1e9;for(let c of n){if(c===t)continue;let n=c.getBoundingClientRect(),l=(n.left+n.right)/2-i,u=(n.top+n.bottom)/2-a,d=e===`left`||e===`right`,f=d?e===`right`?l:-l:e===`down`?u:-u;if(f<6)continue;let p=f+(d?Math.max(0,Math.max(n.top-r.bottom,r.top-n.bottom)):Math.max(0,Math.max(n.left-r.right,r.left-n.right)))*3+Math.abs(d?u:l)*.35;p<s&&(s=p,o=c)}o&&(o.focus({preventScroll:!0}),this.see(),this.G.snd(`ui_move`),this.cur.name===`map`&&this.mapInfo())}act(e){let[t,...n]=e.dataset.a.split(`|`);e.focus({preventScroll:!0});let r=this[`do_`+t];if(e.classList.contains(`off`))return this.G.snd(`ui_no`);t!==`slide`&&this.G.snd(t===`back`?`ui_back`:`ui_ok`),r?r.call(this,...n,e):this.G[t](...n)}re(){let e=this.idx();this.draw(e)}btn(e,t,n={}){return`<button class="b ${n.sel?`sel`:``} ${n.off?`off`:``} ${n.c||``}" data-a="${t}" ${n.f?`data-f`:``}>${e}${n.s?`<small>${n.s}</small>`:``}</button>`}title(){let e=this.G.store,t=e.data;return`<div class="scr" id="title">${b6}<div class="col menu">${this.btn(t.lv[`1-1`]?`Carry on`:`Start work`,`carry`,{f:1,s:t.lv[`1-1`]?t.last:``})}${this.btn(`Levels`,`toMap`)}${this.btn(`Endless shift`,`endlessMenu`,{off:!t.lv[`1-1`],s:t.lv[`1-1`]?``:`after 1-1`})}${this.btn(`Lunch box`,`open|collection`,{s:`finds and orders`})}${this.btn(`Settings`,`open|settings|pic`)}${this.btn(`Save slots`,`open|slots`)}${window.desk?this.btn(`Leave work`,`open|quit`):this.btn(`Credits`,`open|credits`)}</div><div class="tag">Slot ${e.slot+1}<br>Produced by Jack Orville Rose Jr</div></div>`}do_open(e,t){this.show(e,t,!0)}do_back(){this.back()}quit(){return`<div class="scr solid"><h2>Leave work?</h2><p class="sub">Everything is saved.</p><div class="row">${this.btn(`Leave`,`quitApp`)}${this.btn(`Stay`,`back`,{f:1})}</div></div>`}slots(){let e=this.G.store;return`<div class="scr solid"><h2>Save slots</h2><p class="sub">Three shifts. Each one keeps a spare copy.</p><div class="col" style="max-width:38em">${e.slots.map((t,n)=>{let r=t?Object.values(t.lv).filter(e=>e.done).length:0,i=t?Object.values(t.lv).reduce((e,t)=>e+(t.cogs||0).toString(2).replace(/0/g,``).length,0):0;return`<div class="row">${this.btn(`Slot ${n+1}`,`slot|${n}`,{sel:n===e.slot,f:n===e.slot,s:t&&r?`${r} of 36 levels, ${i} cogs`:`New`})}${t&&r?this.btn(`Clear`,`open|wipe|${n}`):``}</div>`}).join(``)}</div>${this.foot([`ok`,`Use`],[`back`,`Back`])}</div>`}do_slot(e){this.G.store.use(+e),this.re()}wipe(e){return`<div class="scr solid"><h2>Clear slot ${+e+1}?</h2><p class="sub">This removes its levels, cogs and best times for good.</p><div class="row">${this.btn(`Clear it`,`wipe|${e}`)}${this.btn(`Keep it`,`back`,{f:1})}</div></div>`}do_wipe(e){let t=this.G.store;t.wipe(+e),+e===t.slot&&t.use(+e),this.back()}crew(){let e=this.G.store.data.pick;return`<div class="scr dim"><h2>Who is on shift?</h2><p class="sub">Etta takes kicks that should be yours. So can a friend on the same screen.</p><div class="col grow scroll" style="max-width:44em"><div class="row">${[[`cpu`,`With a rival`,`the computer plays`],[`duo`,`Two players`,`same screen`],[`solo`,`Alone`,``]].map(t=>this.btn(t[1],`pick|mode|${t[0]}`,{sel:e.mode===t[0],s:t[2]})).join(``)}</div><h3 style="margin-top:.7em">You are</h3><div class="row">${[[`gus`,`Gus the badger`],[`etta`,`Etta the hare`]].map(t=>this.btn(t[1],`pick|lead|${t[0]}`,{sel:e.lead===t[0]})).join(``)}</div><h3 style="margin-top:.7em">Water pressure</h3><div class="row">${Object.entries(av).map(([t,n])=>this.btn(n.name,`pick|diff|${t}`,{sel:e.diff===t})).join(``)}</div><p style="margin:.2em 0">${{easy:`Five hearts, slower pests, longer warnings.`,normal:`Three hearts.`,hard:`Two hearts, faster pests, bigger waves.`,brutal:`Two hearts. Pests dodge your bumps and turn to face you.`}[e.diff]}</p><div class="row" style="margin-top:.7em">${this.btn(`Clock on`,this.arg0()?`crewGo`:`back`,{f:1})}</div></div>${this.foot([`ok`,`Choose`],[`back`,`Back`])}</div>`}arg0(){return this.cur.arg===`go`}do_pick(e,t){this.G.store.data.pick[e]=t,this.G.store.save(),this.re(),e===`lead`&&this.G.titleStage()}map(e){let t=this.G,n=t.store.data,r=+e,i=_y.filter(e=>e.place===r),a=n.pick;return`<div class="scr solid" style="background:linear-gradient(#062a37f5,#0b3f52ee)"><div class="row" style="justify-content:space-between"><h2>Canal map</h2><div class="row">${this.btn({cpu:`With a rival`,duo:`Two players`,solo:`Alone`}[a.mode],`open|crew`,{s:av[a.diff].name})}${this.btn(`Time trial`,`trial`,{sel:t.trialOn,s:t.trialOn?`on`:`off`})}</div></div><div class="places">${gy.map((e,i)=>{let a=t.placeOpen(i),o=_y.filter(e=>e.place===i&&n.lv[e.id]?.done).length;return this.btn(e.name,`place|${i}`,{sel:i===r,off:!a,s:a?`${o} of 6`:i===5?`after 5-6`:`4 levels in ${gy[i-1].name}`})}).join(``)}</div><div class="canal">${i.map(e=>{let r=n.lv[e.id]||{},i=t.levelOpen(e.id),a=r.cogs||0,o=[0,1,2].filter(e=>a>>e&1).length;return`<button class="node ${i?``:`off`}" data-a="go|${e.id}" data-l="${e.id}" ${e.id===n.last?`data-f`:``}>${v6({val:r.done?.35+o*.2:i?.06:0,label:e.n===5?`BOSS`:e.n===4?`CHASE`:``,num:e.id,col:r.done?`#0e4f66`:`#8a7a58`})}<span>${e.name}</span><i class="pips">${[0,1,2].map(e=>S6(a>>e&1)).join(``)}</i></button>`}).join(``)}</div><div class="info" id="inf"></div>${this.foot([`ok`,`Go to work`],[`back`,`Title`])}</div>`}mapInfo(){let e=document.activeElement?.dataset?.l,t=ib(`#inf`);if(!t)return;let n=this.G,r=n.store.data;if(!e){let e=gy[+this.cur.arg];t.innerHTML=`<div><b>${e.name}</b><br>${r.items[e.item]?`${e.folk} got the ${e.item} back.`:`${e.folk} has lost a ${e.item===`glasses`?`pair of glasses`:e.item} here.`}</div>`;return}let i=_y.find(t=>t.id===e),a=r.lv[e]||{},o=n.par(i);t.innerHTML=`<div style="flex:1"><b>${i.name}</b><br>${n.levelOpen(e)?a.done?`Best score ${a.score||0}`:`Not finished yet`:`Finish the one before it first`}</div><div class="stat"><span>Best time</span><b>${sb(a.time)}</b></div><div class="stat"><span>Gold</span><b>${sb(o)}</b></div><div class="badge ${a.medal?``:`no`}">${C6(a.medal)}${a.medal?a.medal:`no medal`}</div><div class="badge ${a.nohit?``:`no`}">${w6(a.nohit)}no hits</div>`}do_place(e){this.cur.arg=e,this.G.mapPlace=+e,this.draw(),this.mapInfo()}do_trial(){this.G.trialOn=!this.G.trialOn,this.re(),this.mapInfo()}endless(){let e=this.G.store.data.endless;return`<div class="scr dim"><h2>Endless shift</h2><p class="sub">One room after another until your hearts run out. After fifteen rooms the lights go out, then the storm comes.</p><div class="row" style="margin-bottom:1.2em"><div class="stat"><span>Furthest</span><b style="font:400 2em Bungee">${e.best||0}</b></div><div class="stat" style="margin-left:2em"><span>Best score</span><b style="font:400 2em Bungee">${e.score||0}</b></div></div><div class="col" style="max-width:24em">${this.btn(`Start the shift`,`endlessGo`,{f:1})}${this.btn(`Who is playing`,`open|crew`)}${this.btn(`Back`,`back`)}</div></div>`}pause(){let e=this.G,t=e.L;return`<div class="scr dim"><h2>${ob(t.name)}</h2><p class="sub">${t.endless?`The room waits.`:`Cogs ${[0,1,2].filter(t=>e.w.cogs>>t&1).length} of 3. Bells save your place.`}</p><div class="col" style="max-width:24em">${this.btn(`Back to work`,`resume`,{f:1})}${t.endless?``:this.btn(`Last bell`,`retry`,{s:`try again`})}${t.endless?``:this.btn(`Start level over`,`restart`)}${this.btn(`Settings`,`open|settings|pic`)}${this.btn(`Help`,`open|settings|help`)}${this.btn(t.endless?`End the shift`:`Leave level`,t.endless?`endShift`:`open|leave`)}</div></div>`}leave(){return`<div class="scr dim"><h2>Leave this level?</h2><p class="sub">Cogs you found stay found. Your place in the level does not.</p><div class="row">${this.btn(`Leave`,`toMap`)}${this.btn(`Stay`,`back`,{f:1})}</div></div>`}clear(e){let t=e.next;return this.after=()=>this.tallyUp(e),`<div class="scr" style="background:#062a37d8;justify-content:center;gap:2.6vh"><h2 style="text-align:center">${ob(e.name)} is clear</h2><div class="tally"><div>${v6({val:0,label:e.names[0].toUpperCase(),num:0,cls:`ma`})}</div><div class="c"><div class="sw">${T6}</div><p id="win" style="min-height:1.4em;font-weight:600;margin:.4em 0 0"></p></div>${e.rival?`<div>${v6({val:0,label:e.names[1].toUpperCase(),num:0,cls:`mb`,col:`#a5382a`})}</div>`:`<div class="c"><span>Time</span><b>${sb(e.time)}</b><span>${e.best?`New best`:`Best `+sb(e.old)}</span></div>`}</div><div class="badges"><span class="badge">${[0,1,2].map(t=>S6(e.cogs>>t&1)).join(``)}</span><span class="badge ${e.medal?``:`no`}">${C6(e.medal)}${sb(e.time)}</span><span class="badge ${e.nohit?``:`no`}">${w6(e.nohit)}No hits</span>${e.item?`<span class="badge"><img src="${this.G.base}ui/${e.folkId}.webp" style="height:3.4em">${ob(e.folk)}: “${ob(e.line)}”</span>`:``}</div><div class="row" style="justify-content:center">${t?this.btn(`Next`,`next|${t}`,{f:1,s:_y.find(e=>e.id===t).name}):this.btn(`Back to the map`,`toMap`,{f:1})}${this.btn(`Again`,`restart`)}${t?this.btn(`Map`,`toMap`):``}</div></div>`}tallyUp(e){let t=performance.now(),n=ib(`.ma`,this.root),r=ib(`.mb`,this.root),i=Math.max(1,e.score,e.rival?e.rs:e.score*1.2)*1.12,a=0,o=()=>{if(!n.isConnected)return;let s=Math.min(1,(performance.now()-t)/1300),c=1-(1-s)**3,l=(e,t)=>{e.querySelector(`.needle`).style.transform=`rotate(${144+252*t*c/i}deg)`,e.querySelector(`text:last-of-type`).textContent=Math.round(t*c)};if(l(n,e.score),r&&l(r,e.rs),s*14>a&&s<1&&(a++,this.G.snd(`count`,{rate:.8+s*.6})),s<1)return requestAnimationFrame(o);let u=e.rival?e.score>=e.rs?0:1:0,d=ib(`.sw svg`,this.root);e.rival&&(d.style.transform=`translateX(${u?65:-65}%) rotate(${u?10:-10}deg)`,this.G.snd(`munch`,{delay:.5})),ib(`#win`,this.root).textContent=e.rival?`${e.names[u]} gets the sandwich`:`The sandwich is safe`};requestAnimationFrame(o)}over(e){return`<div class="scr dim" style="justify-content:center"><h2>Shift over</h2><p class="sub">${e.new?`Your longest shift yet.`:`Your longest shift is ${e.best} rooms.`}</p><div class="row" style="gap:2.4em;margin-bottom:1.4em">${v6({val:Math.min(1,e.n/Math.max(6,e.best)),label:`ROOMS`,num:e.n}).replace(`class="meter `,`style="width:26vh" class="meter `)}<div class="stat"><span>Score</span><b style="font:400 2.2em Bungee">${e.score}</b><span>Best chain ${e.chain}</span>${e.rival?`<span>${e.rn} scored ${e.rs}</span>`:``}</div></div><div class="row">${this.btn(`Another shift`,`endlessGo`,{f:1})}${this.btn(`Title`,`toTitle`)}</div></div>`}collection(e=`folk`){let t=this.G,n=t.store.data,r=[[`folk`,`Neighbours`],[`pest`,`Pests`],[`ord`,`Orders`]],i=e=>`<img src="${t.base}ui/${e}.webp" alt="">`,a=Object.values(n.lv).reduce((e,t)=>e+[0,1,2].filter(e=>(t.cogs||0)>>e&1).length,0),o=``;return o=e===`folk`?`<div class="grid">${gy.map(e=>`<div class="cell ${n.items[e.item]?``:`no`}" tabindex="0">${i([`tibbs`,`otis`,`bram`,`fern`,`wink`,`pip`][gy.indexOf(e)])}${e.folk}<small>${n.items[e.item]?`has the ${e.item} back`:`lost a ${e.item===`glasses`?`pair of glasses`:e.item} in ${e.name}`}</small></div>`).join(``)}</div>`:e===`pest`?`<div class="grid">${[...Object.keys(ov),`clamp`,`knot`,`frost`,`volt`,`bung`].map(e=>{let t=n.seen[e];return`<div class="cell ${t?``:`no`}" tabindex="0">${i(e)}${t?ov[e]?.n||{clamp:`Old Clamp`,knot:`The Knot`,frost:`Madam Frost`,volt:`Twin Volts`,bung:`Baron Bung`}[e]:`?`}<small>${t?`flushed ${t}`:`not met yet`}</small></div>`}).join(``)}</div>`:`<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(17em,1fr))">${rb.map(e=>{let t=Math.min(e.n,e.f(n)),r=t>=e.n;return`<div class="cell " tabindex="0" style="min-height:0;flex-direction:row;text-align:left"><span style="width:2.6em;flex:none">${S6(r).replace(`<svg`,`<svg style="height:2.6em"`)}</span><span>${e.t}<br><small>${r?`Done`:`${t} of ${e.n}`}</small></span></div>`}).join(``)}</div>`,`<div class="scr solid"><div class="row" style="justify-content:space-between"><h2>Lunch box</h2><span class="badge">${S6(1)}${a} of 108 cogs</span></div><div class="tabs">${r.map(t=>this.btn(t[1],`tab|${t[0]}`,{sel:e===t[0],f:e===t[0]})).join(``)}</div><div class="grow scroll">${o}</div>${this.foot([`back`,`Back`])}</div>`}do_tab(e){this.cur.arg=e,this.draw()}settings(e=`pic`){let t=this.G.store.settings;t.assist;let n=(e,n,r=`On`,i=`Off`)=>{let a=n.split(`.`).reduce((e,t)=>e[t],t);return`<label>${e}</label>${this.btn(a?r:i,`tog|${n}`,{sel:!!a})}`},r=(e,n)=>`<label>${e}</label><button class="b sl" data-s="${n}" data-a="slide|${n}">${Math.round(t[n]*100)}<i><u style="width:${t[n]*100}%"></u></i></button>`,i=(e,n,r)=>`<label>${e}</label>${this.btn(r.find(e=>e[0]===t[n])?.[1]||r[0][1],`cyc|${n}|${r.map(e=>e[0]).join(`,`)}`)}`,a=this.G.input.map,o=``;if(e===`pic`)o=i(`Picture quality`,`quality`,[[`auto`,`Automatic`],[`low`,`Laptop`],[`medium`,`1080p`],[`high`,`1440p`],[`ultra`,`4K`]])+(window.desk?i(`Window`,`mode`,[[`full`,`Full screen`],[`borderless`,`Borderless`],[`window`,`Window`]])+n(`Uncapped frame rate`,`uncap`,`On after restart`,`Off`):``)+n(`Camera shake`,`shake`)+n(`Bright flashes`,`flash`)+n(`Closer room camera`,`close`)+n(`Larger text`,`textBig`)+n(`Higher contrast`,`contrast`)+n(`Show frame rate`,`fps`);else if(e===`snd`)o=r(`Everything`,`master`)+r(`Music`,`music`)+r(`Effects`,`sfx`)+r(`Voices`,`voice`)+r(`Menus`,`ui`);else if(e===`ctl`)o=[`left`,`right`,`down`,`jump`,`pause`].map(e=>`<label>${{left:`Left`,right:`Right`,down:`Duck and drop`,jump:`Jump and bump`,pause:`Pause`}[e]}</label>${this.btn(a.p1[e].slice(0,2).map(a6).join(` or `),`map|p1|${e}`)}`).join(``)+`<label>Controller jump</label>${this.btn(a.pad.jump.map(o6).join(` or `),`map|pad|jump`)}<label>Everything</label>${this.btn(`Put keys back`,`mapReset`)}`;else if(e===`asst`)o=n(`Nine hearts`,`assist.hearts`)+n(`Hearts never run out`,`assist.inf`)+n(`Falling costs nothing`,`assist.falls`)+n(`Slower game`,`assist.slow`,`80% speed`)+n(`Tips on screen`,`hints`);else return this.settingsWrap(e,`<div class="cred"><p><b>Bump.</b> Jump so your head hits the floor above. Pests standing there flip over.</p><p><b>Kick.</b> Run into a flipped pest. It flies and takes others with it. Longer chains score double each time.</p><p><b>Lever.</b> The red alarm lever flips every pest in the room. It works three times.</p><p><b>Rival.</b> Bump the floor under the other keeper and buttons fall out. The higher score gets the sandwich.</p><p><b>Grates.</b> Hold down on a grate to drop through it.</p><p><b>Two players.</b> First player: A, D, S and Space. Second player: arrow keys, or a controller.</p><p><b>Buttons.</b> A hundred buttons add a heart.</p></div>`);return this.settingsWrap(e,`<div class="set">${o}</div>`)}settingsWrap(e,t){return`<div class="scr solid"><h2>Settings</h2><div class="tabs">${[[`pic`,`Picture`],[`snd`,`Sound`],[`ctl`,`Controls`],[`asst`,`Assist`],[`help`,`Help`]].map(t=>this.btn(t[1],`tab|${t[0]}`,{sel:t[0]===e,f:t[0]===e})).join(``)}</div><div class="grow scroll">${t}</div>${this.foot([`ok`,`Change`],[`back`,`Back`])}</div>`}do_tog(e){let t=e.split(`.`),n=this.G.store.settings,r=t.length>1?n[t[0]]:n,i=t.at(-1);r[i]=+!r[i],this.G.applySet(),this.re()}do_cyc(e,t){let n=t.split(`,`),r=this.G.store.settings;r[e]=n[(n.indexOf(r[e])+1)%n.length],this.G.applySet(e),this.re()}slide(e,t){let n=e.dataset.s,r=this.G.store.settings;r[n]=Math.max(0,Math.min(1,Math.round((r[n]+t*.1)*10)/10)),this.G.applySet(),this.G.snd(`ui_slide`),this.re()}do_slide(e,t){let n=this.G.store.settings;n[e]=n[e]>=1?0:Math.round((n[e]+.1)*10)/10,this.G.applySet(),this.G.snd(`ui_slide`),this.re()}do_map(e,t,n){let r=this.G.input;n.textContent=`Press one now`,e===`pad`?(r.grabPad=e=>{r.map.pad.jump=[e],this.G.saveMap(),this.re()},setTimeout(()=>{r.grabPad&&(r.grabPad=null,this.re())},5e3)):r.grab=e=>{if(e!==`Escape`||t===`pause`){for(let t in r.map.p1)r.map.p1[t]=r.map.p1[t].filter(t=>t!==e);r.map.p1[t]=[e];for(let e in r.map.p1)r.map.p1[e].length||(r.map.p1[e]=[...r6.p1[e]]);this.G.saveMap()}this.re()}}do_mapReset(){this.G.input.map=structuredClone(r6),this.G.saveMap(),this.re()}credits(){return`<div class="scr solid"><h2>Credits</h2><div class="grow scroll cred"><h3>Produced by Jack Orville Rose Jr</h3><p>Story, levels, plush animals, machines, places, surfaces, tunes, screens and code were made for this game.</p><h3>Players in the band</h3><p>VS Chamber Orchestra Community Edition by Versilian Studios: tuba, clarinet, bassoon, horn, trombone, strings, harp and percussion. CC0.</p><h3>Sound effects</h3><p>Kenney, OpenGameArt and Freesound authors, CC0, collected in game-sound-effects. Squeaks, mumbles, drips and clanks were made here.</p><h3>Letters</h3><p>Bungee by David Jonathan Ross. Rubik by Hubert and Fischer and others. SIL Open Font License.</p><h3>Code libraries</h3><p>Three.js, MIT. Electron and Chromium in the Windows app.</p></div>${this.foot([`back`,`Back`])}<div class="row" style="margin-top:.8em">${this.btn(`Back`,`back`,{f:1})}</div></div>`}hudOn(e){this.h=e,e.names,this.hud.innerHTML=`<div class="hm l" id="ha"></div>${e.rival||e.duo?`<div class="hm r" id="hb"></div>`:``}<div class="lev hide" id="hl"></div>${e.trial?`<div class="clock" id="hc"></div>`:``}<div id="hboss"></div><div class="tip" id="tip"></div>${this.G.store.settings.fps?`<div class="fps" id="fps"></div>`:``}`,this.hs={}}hudOff(){this.hud.innerHTML=``,this.h=null}hudStep(e){if(!this.h)return;let t=this.hs,n=e.players[0],r=e.players[1]||e.rival||e.rivalKeep,i=(e,n,r,i)=>{if(t[e]!==r){t[e]=r;let a=ib(n);a&&i(a)}},a=(e,t,n)=>v6({val:e.hearts===void 0||e.hearts>50?.5+.4*Math.sin(e.score/700):e.hearts/e.max,pips:e.hearts===void 0||e.hearts>50?0:Math.min(9,e.max),on:e.hearts,label:t.toUpperCase(),col:n});if(i(`a`,`#ha`,`${n.hearts},${n.max}`,e=>{t.an,e.innerHTML=a(n,this.h.names[0],`#0e4f66`)+`<div class="n">${n.score}</div>`,t.as=n.score}),i(`as`,`#ha .n`,n.score,e=>e.textContent=n.score),this.h.rival||this.h.duo){let e=r||{score:0};i(`b`,`#hb`,`${e.hearts},${e.max}`,n=>{n.innerHTML=a(e,this.h.names[1],`#a5382a`)+`<div class="n">${e.score}</div>`,t.bs=e.score}),i(`bs`,`#hb .n`,e.score,t=>t.textContent=e.score)}let o=e.room;if(i(`l`,`#hl`,o&&o.leverAt?o.lever:-1,e=>{e.classList.toggle(`hide`,!(o&&o.leverAt)),o&&o.leverAt&&(e.innerHTML=y6(o.lever))}),this.h.trial){let t=ib(`#hc`);t&&(t.textContent=sb(e.t),t.classList.toggle(`low`,!!(o&&o.leverAt)))}let s=e.bosses.length&&e.bosses.filter(e=>e.st!==`dead`&&e.st!==`wait`);i(`boss`,`#hboss`,s&&s.length?s.map(e=>e.n+e.hp).join():``,e=>{e.innerHTML=s&&s.length?`<div class="boss">${s[0].n}<span>${s.map(e=>Array.from({length:e.max},(t,n)=>`<i class="${n<e.hp?``:`x`}"></i>`).join(``)).join(`&nbsp; `)}</span></div>`:``})}fps(e){let t=ib(`#fps`);t&&(t.textContent=e)}tip(e,t=5){let n=ib(`#tip`);n&&(n.innerHTML=e,n.classList.add(`on`),clearTimeout(this.tt),this.tt=setTimeout(()=>n.classList.remove(`on`),t*1e3))}card(e,t,n=1.7){let r=document.createElement(`div`);r.className=`card`,r.innerHTML=`<h1>${ob(e)}</h1>${t?`<p>${ob(t)}</p>`:``}`,this.pops.append(r),setTimeout(()=>r.style.opacity=0,n*1e3),setTimeout(()=>r.remove(),n*1e3+450)}pop(e,t,n,r,i=``){let a=this.pool.reduce((e,t)=>e.t<t.t?e:t);a.t=1,a.x=e,a.y=t,a.z=n,a.d.className=`pop `+i,a.d.textContent=r}popStep(e,t){for(let n of this.pool){if(n.t<=0)continue;if(n.t-=e*1.25,n.y+=e*1.1,n.t<=0){n.d.style.opacity=0;continue}let r=t(n.x,n.y,n.z);n.d.style.opacity=Math.min(1,n.t*3),n.d.style.transform=`translate(${r[0]}px,${r[1]}px) translate(-50%,-50%) scale(${1+Math.max(0,n.t-.82)*2.4})`}}sceneOn(){this.sc.innerHTML=`<div class="bars t"></div><div class="bars d"></div><div class="line" style="display:none"></div><div class="skip">${this.G.input.dev===`touch`?`<button class="b">Skip</button>`:`Hold ${this.hint(`ok`)} to skip`}</div>`,ib(`.skip`,this.sc).onclick=()=>this.G.skipScene()}line(e,t){let n=ib(`.line`,this.sc);n&&(n.style.display=t?``:`none`,n.innerHTML=t?`${e?`<b>${ob(e)}</b>`:``}${ob(t)}`:``)}sceneOff(){this.sc.innerHTML=``}},lb=document.baseURI.replace(/[^/]*$/,``),ub=new URLSearchParams(location.search),db=matchMedia(`(pointer:coarse)`).matches,fb=e=>new Promise(t=>setTimeout(t,e)),pb=document.querySelector(`#fade`),mb=e=>[0,1,2].filter(t=>e>>t&1).length,hb=ub.has(`test`),gb=class{constructor(){this.base=lb,this.state=`boot`,this.store=$,$.init(),$.use($.slot);for(let e of window.desk?.mods?.()||[]){for(let t in e.T||{})t in q&&(q[t]=e.T[t]);for(let t in e.DIFF||{})av[t]&&Object.assign(av[t],e.DIFF[t]);for(let t in e.PEST||{})ov[t]&&Object.assign(ov[t],e.PEST[t])}this.input=new i6,$.settings.map&&(this.input.map={...this.input.map,...$.settings.map}),this.au=new n6(lb),this.ui=new cb(this),this.input.bindTouch(document.querySelector(`#touch`)),this.acc=0,this.last=0,this.trialOn=!1,this.mapPlace=_y.find(e=>e.id===$.data.last)?.place||0,this.input.onDev=e=>{document.body.classList.toggle(`touch`,e===`touch`),this.ui.cur&&this.ui.re()},db&&(this.input.dev=`touch`,document.body.classList.add(`touch`))}async init(){let e=$.settings,t=ub.has(`small`)||db;this.auto=e.quality===`auto`;let n=this.auto?$.settings.autoq||(db?`low`:`high`):e.quality;if(ub.get(`q`)&&(n=ub.get(`q`),this.auto=!1),this.view=new T3(document.querySelector(`#c`),lb,n,t&&n!==`ultra`&&n!==`high`),this.view.R.getContext().isContextLost())throw Error(`no 3D`);this.ui.boot(.3),this.applySet(),await this.view.load(),this.ui.boot(.7);let r=()=>this.au.start();addEventListener(`pointerdown`,r),addEventListener(`keydown`,r),this.au.start(),this.view.onThunder=()=>this.snd(`thunder`,{delay:.4}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(this.state===`play`&&this.pause(),this.au.ctx?.suspend()):this.au.ctx?.resume()}),this.lvSet=null,this.titleStage(),this.au.theme(`menu`),await Promise.race([v2(),fb(9e3)]),this.view.R.compile(this.view.scene,this.view.cam),this.ui.boot(1),this.state=`menu`,this.ui.show(`title`),requestAnimationFrame(e=>{this.last=e,this.frame(e)}),await fb(120),this.ui.booted();let i=ub.get(`level`);i&&this.play(i)}snd(e,t={}){this.au.play(e,{bus:e.startsWith(`ui_`)||e===`count`?`ui`:t.bus,...t})}applySet(e){let t=$.settings;if(Object.assign(this.au.v,{master:t.master,music:t.music,sfx:t.sfx,voice:t.voice,ui:t.ui}),this.au.vol(),document.body.classList.toggle(`big`,!!t.textBig),document.body.classList.toggle(`contrast`,!!t.contrast),this.view&&(this.view.opts={shake:t.shake,flash:t.flash,close:t.close},e===`quality`)){this.auto=t.quality===`auto`;let e=this.auto?t.autoq||`high`:t.quality;e!==this.view.qn&&(this.view.setQ(e),this.view.scale=1)}e===`mode`&&window.desk?.mode(t.mode),this.w&&(this.w.assist=t.assist),$.saveSet()}saveMap(){$.settings.map=this.input.map,$.saveSet()}levelOpen(e){let t=_y.findIndex(t=>t.id===e),n=_y[t],r=$.data.lv;return r[e]?.done||t===0||hb?!0:n.place===5?!!r[`5-6`]?.done&&(n.n===0||!!r[_y[t-1].id]?.done):!!r[_y[t-1].id]?.done||n.n===0&&this.placeOpen(n.place)}placeOpen(e){let t=$.data.lv;return e===0||hb?!0:e===5?!!t[`5-6`]?.done:_y.filter(n=>n.place===e-1&&t[n.id]?.done).length>=4}par(e){if(this._par||={},!this._par[e.id]){let t=hy(e,0),n=0;for(let e of t.seg)n+=e[0]===`run`?(e[2]-e[1])/5.2:24;this._par[e.id]=Math.round(n)}return this._par[e.id]}async cut(e){pb.classList.add(`on`),await fb(290),await e(),this.view.camSnap=1;for(let e=0;e<2;e++)this.draw(1/60);await Promise.race([v2(),fb(3e3)]),pb.classList.remove(`on`),this.last=performance.now(),this.acc=0}titleStage(){let e=$.data.pick;this.stage({place:this.mapPlace<5&&this.placeOpen(this.mapPlace)?this.mapPlace:0,cam:[-2.5,7.4],props:[[`bellpost`,4.6,-1.4]],at:{[e.lead===`gus`?`g`:`e`]:[-.75,1],[e.lead===`gus`?`e`:`g`]:[.95,-1]},t:1e9,ev:[],idle:1})}carry(){let e=$.data;this.au.start(),!e.lv[`1-1`]?.done&&!e.scenes.open?this.ui.show(`crew`,`go`,!0):this.play(this.nextOf())}crewGo(){this.play(this.nextOf())}nextOf(){let e=$.data,t=_y.findIndex(t=>t.id===e.last);if(e.lv[e.last]?.done){let n=_y[t+1];if(n&&this.levelOpen(n.id)&&!e.lv[n.id]?.done)return n.id}return e.last}toTitle(){document.body.classList.remove(`play`),this.ui.hudOff(),this.cut(()=>{this.w=null,this.state=`menu`,this.titleStage(),this.ui.show(`title`),this.au.theme(`menu`),this.au.air(-1)})}toMap(){document.body.classList.remove(`play`);let e=this.state;this.ui.hudOff();let t=()=>{this.w=null,this.state=`menu`,e!==`menu`&&this.titleStage(),this.ui.show(`map`,this.mapPlace),this.ui.stack=[],this.ui.mapInfo(),this.au.theme(`menu`),this.au.air(-1)};e===`menu`?t():this.cut(t)}endlessMenu(){this.ui.show(`endless`,null,!0)}quitApp(){window.desk?.quit()}go(e){if(!$.data.scenes.open&&!$.data.lv[`1-1`])return this.ui.show(`crew`,`go`,!0);this.play(e)}next(e){this.play(e)}async play(e){let t=_y.findIndex(t=>t.id===e),n=_y[t],r=$.data;r.last=e,this.mapPlace=n.place,$.save(),this.au.start();let i={"1-1":`open`,"2-1":`s1`,"3-1":`s2`,"4-1":`s3`,"5-1":`s4`,"6-1":`s5`}[e];this.ui.hide(),i&&!r.scenes[i]&&!this.trialOn&&!ub.has(`level`)&&(await this.runScene(i),r.scenes[i]=1,$.save()),this.start(n,t)}opts(){let e=$.data.pick,t=this.trialOn;return{diff:e.diff,rival:!t&&e.mode===`cpu`?`cpu`:null,players:!t&&e.mode===`duo`?2:1,assist:$.settings.assist}}names(){return $.data.pick.lead===`gus`?[`gus`,`etta`]:[`etta`,`gus`]}start(e,t){return this.lvSet=[e,t],this.cut(()=>{if(this.L=hy(e,t),this.w=new my(this.L,this.opts()),e.item&&$.data.items[e.item])for(let e of this.w.items)e.k===`item`&&(e.got=1);let n=$.data.lv[e.id]?.cogs||0;this.old=n,this.w.cogs0=n,this.begin({}),this.ui.card(e.name,`${gy[e.place].name} ${e.n+1}`);let r=Sy[e.tip];r&&$.settings.hints&&!$.data.lv[e.id]?.done&&setTimeout(()=>this.w&&this.ui.tip(r.map(e=>e.replace(`{jump}`,this.ui.hint(`jump`))).join(`<br>`),7),2300)})}begin(e){if(this.state=`play`,this.input.duo=this.w.players.length>1,document.body.classList.add(`play`),this.view.actors=null,this.view.setLevel(this.L,this.w,{names:this.names(),...e}),this.view.camP.set(this.w.players[0].x+4,this.w.players[0].y+2,16),this.ui.hide(),this.ui.hudOn({names:this.names().map(e=>e[0].toUpperCase()+e.slice(1)),rival:this.w.o.rival,duo:this.w.players.length>1,trial:this.trialOn&&!this.L.endless}),this.au.theme(`p`+this.L.place),this.au.air(this.L.place),this.au.level(1),this.rec=[],this.gh=null,this.ghT=null,this.slowmo=0,this.done=0,this.trialOn&&!this.L.endless){let e=$.ghost(this.lvSet[0].id);if(e){this.gh=e,this.ghT=this.view.toy(this.names()[0]),this.ghT.keep=1,this.ghT.group.position.z=-.9,this.ghT.setShells(1),this.view.toys.set(this.gh,this.ghT),this.gh.keep=1;for(let e of this.ghT.mats)e.userData.u.uGlow.value=.25}}}pause(){this.state!==`play`||this.done||(this.state=`pause`,this.snd(`ui_ok`),this.au.dip(.45,9999),this.ui.show(`pause`),document.body.classList.remove(`play`))}resume(){this.state=`play`,this.ui.hide(),this.au.dip(1,.05),document.body.classList.add(`play`),this.last=performance.now(),this.input.ate(),this.input.hold=1}retry(){this.resume();let e=this.w;for(let t of e.players)t.x=e.cp.x,t.y=e.cp.y+.1,t.vx=t.vy=0,t.hearts=e.hearts,t.inv=1,t.on=null;e.reset(),this.view.camSnap=1}restart(){let[e,t]=this.lvSet;this.au.dip(1,.05),this.start(e,t)}endlessGo(){this.trialOn=!1,this.E={n:0,score:[0,0],hearts:null,chain:0,seed:Date.now()%0x7ffffffe+1},this.phase()}phase(){let e=this.E,t=()=>(e.seed=e.seed*16807%0x7fffffff)/0x7fffffff,n=function(e,t){let n=Math.floor(e/3)%5,r=Math.floor(e/15),i=vy[n*3+e%3],a=yy[n]+(r?`UTRZ`:``),o=[],s=2+(e>5)+(e%3==2);for(let n=0;n<s;n++){let i=``,s=Math.min(9,2+Math.floor(e/4)+n+r);for(let e=0;e<s;e++)i+=a[Math.floor(t()*a.length)];o.push(i)}return{name:`Phase ${e+1}`,place:n,n:e%3,loop:r,endless:1,s:[`F3`,{...i,waves:o.join(`|`),hold:Math.min(3,1+Math.floor(e/8))},`F3`]}}(e.n,t);return this.cut(()=>{this.L=hy({...n,id:`e`},40+e.n%15),this.w=new my(this.L,{...this.opts(),seed:1+Math.floor(t()*1e6)});let r=this.w.players;e.keep&&r.forEach((t,n)=>{let r=e.keep[n];Object.assign(t,{score:r.score,flush:r.flush,hearts:Math.max(1,r.hearts),max:r.max,buttons:r.buttons,bt:r.bt,betray:r.betray,best:r.best})}),e.rk&&(this.w.rivalKeep=e.rk);let i=n.loop;this.begin({night:i%3==1,storm:i%3==2}),this.ui.card(`Room ${e.n+1}`,gy[n.place].name+(i%3==1?`, night`:i%3==2?`, storm`:``))})}endPhase(){let e=this.E,t=this.w;if(e.n++,e.keep=t.players.map(e=>({...e})),e.n%3==0)for(let t of e.keep)t.hearts=Math.min(t.max,t.hearts+1);e.rk=t.rivalKeep,this.au.jingle(`room`),this.tallyStats(),setTimeout(()=>this.state===`play`&&this.phase(),1500)}endShift(){this.au.dip(1,.05),this.shiftOver()}shiftOver(){let e=this.E,t=this.w,n=$.data,r=t.players[0],i=Math.max(...t.players.map(e=>e.score)),a=e.n>(n.endless.best||0);n.endless.best=Math.max(n.endless.best||0,e.n),n.endless.score=Math.max(n.endless.score||0,i),this.tallyStats(),$.save(),this.state=`over`,document.body.classList.remove(`play`),this.au.stopMusic(.4),this.au.jingle(`lose`),this.ui.hudOff(),this.ui.show(`over`,{n:e.n,best:n.endless.best,new:a,score:i,chain:r.best,rival:!!t.o.rival,rs:(t.rival||t.rivalKeep||{}).score||0,rn:this.names()[1]===`etta`?`Etta`:`Gus`})}tallyStats(){let e=$.data.st,t=this.w;if(t&&!t.counted){t.counted=1;for(let n of t.players)e.combo=Math.max(e.combo,n.best);e.time+=t.t}}finish(){let e=this.w,t=$.data,[n]=this.lvSet,r=t.lv[n.id]||{},i=e.players[0],a=e.players[1]||(e.o.rival?e.rivalKeep||{score:0}:null),o=e.t,s=this.par(n),c=e.assist,l=!(c.inf||c.hearts||c.falls||c.slow),u=l&&o<=s?`gold`:l&&o<=s*1.4?`silver`:l&&o<=s*2?`bronze`:null,d={gold:3,silver:2,bronze:1},f=e.hits===0&&l,p=r.time===void 0||o<r.time,m=(r.cogs||0)|e.cogs,h={name:n.name,names:this.names().map(e=>e[0].toUpperCase()+e.slice(1)),score:i.score,rival:!!a,rs:a?.score||0,time:o,old:r.time,best:p,cogs:m,medal:u,nohit:f,item:e.item&&!t.items[n.item]?1:0,folk:gy[n.place].folk,folkId:[`tibbs`,`otis`,`bram`,`fern`,`wink`,`pip`][n.place],line:gy[n.place].line};e.item&&(t.items[n.item]=1),t.lv[n.id]={done:1,time:p?o:r.time,cogs:m,score:Math.max(r.score||0,i.score),medal:(d[u]||0)>(d[r.medal]||0)?u:r.medal||null,nohit:r.nohit||f?1:0,hard:Math.max(r.hard||0,{easy:0,normal:1,hard:2,brutal:3}[e.o.diff]||0)},a&&i.score>=a.score&&(t.st.won=(t.st.won||0)+1),this.trialOn&&p&&$.ghost(n.id,{r:this.rec,t:o}),this.tallyStats();let g=_y[_y.indexOf(n)+1];return h.next=g&&this.levelOpen(g.id)?g.id:null,g&&this.levelOpen(g.id)&&(t.last=g.id),$.save(),this.out=h,h}async cleared(){let e=this.finish(),t=this.lvSet[0].id;this.state=`clear`,document.body.classList.remove(`play`),this.ui.hudOff(),t===`5-6`&&!$.data.scenes.end&&(await this.runScene(`end`),$.data.scenes.end=1,$.save(),this.state=`clear`),this.ui.show(`clear`,e)}stage(e){this.S=e;let t=hy({name:`set`,place:e.place,s:[`F44`]},60+e.place*3);t.noGoal=1;let n=new my(t,{});n.players=[],n.surge=null,this.L=t,this.SW=n;let r=this.view;r.actors=null,r.setLevel(t,n,{}),r.names=[`gus`,`etta`],r.stageCam=[22+e.cam[0],e.cam[1]],r.actors={};for(let[t,[n,i]]of Object.entries(e.at)){let e=by[t][0],a=r.toy(e);a.keep=1,a.yaw=i*.9,r.toys.set({keep:1,k:t},a),r.actors[t]={T:a,x:22+n,y:0,vx:0,vy:0,face:i,pose:null,pest:e.length===1,z:t===`g`||t===`e`?.25:-.3-.15*Object.keys(r.actors).length%1}}r.sprops={};for(let[t,n,i,a]of e.props){if(t===`crumb`)continue;if(t===`twin`){for(let e of[-1.3,1.3]){let t=r.props.get(`lever`);t.position.set(22+n+e*1.15,1.35,i),r.root.add(t)}continue}let e=r.props.get(t);if(e.position.set(22+n,a||0,i),t===`sand`&&e.scale.setScalar(.8),r.root.add(e),t===`bellpost`){let e=r.props.get(`bellbig`);e.position.set(22+n+.42,2.3,i),r.root.add(e),r.sprops.bell=e}else r.sprops[t]=e}r.camP.set(22+e.cam[0],1.7,e.cam[1]);for(let t of[-3.2,3.2])r.lamps.push({x:22+t+e.cam[0]*.4,y:3.1,z:2.4,color:r.LK.lamp,i:r.LK.ki>3?.5:1.5,r:11,pri:1});this.st=0,this.se=0}runScene(e){return this.state=`scene`,this.ui.hide(),new Promise(t=>{this.cut(()=>{this.stage(xy[e]),this.ui.sceneOn(),this.au.theme(e===`end`?`menu`:`p`+xy[e].place),this.au.level(0),this.au.air(xy[e].place)}).then(()=>{this.sceneEnd=()=>{this.sceneEnd=null,this.ui.sceneOff(),t()}})})}skipScene(){this.sceneEnd&&this.sceneEnd()}sceneStep(e){let t=this.S,n=this.view,r=n.actors;for(this.st+=e;this.se<t.ev.length&&t.ev[this.se][0]<=this.st;){let[,e,i]=t.ev[this.se++],a=r[e];if(i.sfx&&this.snd(i.sfx),i.go!==void 0&&(a.to=22+i.go,a.v=i.v||4),i.face&&(a.face=i.face),i.pose===void 0?i.go!==void 0&&(a.pose=null):a.pose=i.pose,i.say&&(this.ui.line(by[e][1],i.say),this.lt=this.st+Math.max(1.9,i.say.length*.062),this.au.say(i.say,by[e][2]),a.talk=this.st+i.say.length*.045),i.grab&&n.sprops.sand&&(a.carry=n.sprops.sand),i.dunk&&(a.dunk=this.st,n.on([[`splash`,{x:a.x,y:.2}]])),i.split&&n.sprops.sand){n.sprops.sand.scale.x=.4;let e=n.props.get(`sand`);e.scale.setScalar(.8),e.scale.x=.4;let t=n.sprops.sand;e.position.copy(t.position),t.position.x-=.45,e.position.x+=.45,n.root.add(e)}}this.lt&&this.st>this.lt&&(this.lt=0,this.ui.line());for(let n in r){let i=r[n];if(i.to!==void 0){let t=i.to-i.x,n=Math.sign(t)*i.v;Math.abs(t)<i.v*e*1.5?(i.x=i.to,i.to=void 0,i.vx=0):(i.vx=n,i.x+=n*e,i.face=Math.sign(n)),i.vx&&!i.pest&&(i.sd=(i.sd||0)+Math.abs(i.vx)*e,i.sd>1.3&&(i.sd=0,this.snd(`step_tile`,{vol:.5})))}if(i.dunk){let e=this.st-i.dunk;i.y=e<.25?e*3:.75-(e-.25)*(e-.25)*16}i.T.group.visible=i.y>-3,i.T.group.position.set(i.x,i.y+((i.pose===`sit`||i.pose===`eat`&&t.at[n])&&t.props.some(e=>e[0]===`stool`)&&Math.abs(i.vx)<.1?.24:0),i.z),i.carry&&(i.carry.position.set(i.x,1.15,i.z),i.carry.visible=i.x<31);let a=i.talk>this.st;i.pest?c2(i.T,`P`,{st:`walk`,vx:i.vx,dir:i.face,h:.75,t:3},e):s2(i.T,{vx:i.vx,vy:0,ground:!0,face:i.face,pose:i.pose===`point`&&!a?null:i.pose,yaw:i.face*(i.vx?1.1:t.idle?.42:.72),tilt:a?Math.sin(this.st*14)*.07:0,look:0},e)}n.sprops.bell&&(n.sprops.bell.rotation.z=Math.sin(this.st*9)*(this.st>6.2&&this.st<9&&!t.idle?.4:.03)),!t.idle&&this.st>t.t&&this.skipScene()}events(){let e=this.w,t=e.ev;if(!t.length)return;this.view.on(t);let n=$.data.st;e.players;let r=this.view.camP.x,i=this.view.camP.z*.55,a=e=>e?e.k===`g`||e.k===`m`?`metal`:e.k===`b`||e.k===`c`?`wood`:[`tile`,`tile`,`snow`,`wood`,`metal`,`tile`][this.L.place]:`tile`,o=(e,t,n={})=>this.snd(e,{pan:t.x===void 0?0:(t.x-r)/i,vol:t.x===void 0?n.vol??1:Math.max(.12,1-Math.max(0,Math.abs(t.x-r)-i)/14)*(n.vol??1),rate:n.rate,gap:n.gap}),s=(e,t,n)=>this.ui.pop(e.x,e.y+.6,.4,t,n),c=e=>e&&e.i!==9;for(let[r,i]of t)switch(r){case`step`:o(`step_`+a(i.s),i,{vol:i.p.i===9?.4:.8});break;case`land`:o(`land_`+a(i.s),i,{vol:Math.min(1,i.v/16)});break;case`jump`:o(`jump`,i,{vol:i.p.i===9?.4:.9,rate:i.p.i===1||i.p.i===9?1.18:1});break;case`bump`:o(`bump`,i),c(i.by)&&this.input.buzz(.25,40);break;case`flip`:o(`flip`,i);break;case`juggle`:o(`juggle`,i,{rate:1+i.n*.08}),s(i,i.n+1+` bumps`,``),i.n+1>n.juggle&&c(i.q.by)&&(n.juggle=i.n+1);break;case`kick`:o(`kick`,i,{rate:Math.min(1.8,1+(i.n-1)*.12)}),s(i,i.pts,i.n>2?`big`:i.by?.i===9?`etta`:``),c(i.by)&&(n.flush++,n.combo=Math.max(n.combo,i.n),$.data.seen[i.q.k]=($.data.seen[i.q.k]||0)+1,this.input.buzz(.4,50),i.n>=4&&(this.slowmo=.16));break;case`flush`:o(`flush`,i);break;case`kickbarrel`:o(`barrel`,i),c(i.p)&&n.barrels++;break;case`betray`:o(`betray`,i),s(i,i.by.i===9?`Ha!`:`Oops`,`bad`),c(i.by)&&n.betray++,c(i.q)&&(n.betrayed++,this.input.buzz(.7,120));break;case`hurt`:o(`hurt`,i),(i.why===`zap`||i.why===`zapw`)&&o(`zap`,i),c(i.p)&&this.input.buzz(1,160);break;case`die`:o(`die`,i),n.deaths++,this.slowmo=.1;break;case`stomp`:case`hophead`:o(`stomp`,i,{rate:1+(i.n||0)*.07});break;case`boing`:o(`boing`,i);break;case`get`:{let t=i.i.k;t===`button`?(o(`button`,i,{vol:i.p.i===9?.3:.8}),c(i.p)&&n.buttons++):t===`cog`?(o(`cog`,i),this.au.jingle(`secret`,.8),s(i,`Cog ${mb(e.cogs|this.old)} of 3`,`big`)):t===`item`?(o(`power`,i),this.au.jingle(`secret`,.8),s(i,`${gy[this.L.place].folk}'s ${gy[this.L.place].item}`,`big`)):t===`sand`?o(`sand`,i):(o(`power`,i),this.ui.tip({boots:`Big boots: your bumps reach further.`,brolly:`Umbrella: hold jump to float.`,tea:`Strong tea: nothing can hurt you.`}[t],3));break}case`heart`:o(`heart`,i),s(i,`Extra heart`,`big`);break;case`bell`:o(`bell`,i);break;case`lever`:o(`lever`,i),n.lever++,this.input.buzz(1,200);break;case`lamp`:case`valve`:case`smash`:case`crack`:case`crumble`:case`shatter`:case`snap`:case`splinter`:case`unbucket`:case`spit`:case`hatch`:case`lift`:case`steal`:case`angry`:case`tell`:case`dodge`:case`splash`:case`plop`:case`slam`:case`btell`:case`bossflip`:case`bosshit`:case`bossdead`:case`freeze`:case`pull`:case`recharge`:case`sink`:o(r,i),r===`bosshit`&&(this.slowmo=.25,this.au.level(2)),r===`bossdead`&&(this.slowmo=.7,i.last&&this.au.stopMusic(1.2),$.data.seen[i.b.k]=($.data.seen[i.b.k]||0)+1);break;case`bopen`:s(i,`Now!`,`big`);break;case`clank`:o(`clank`,i);break;case`bonk`:o(i.wood?`barrel`:`bonk`,i);break;case`field`:i.on&&o(`field`,i);break;case`room`:this.snd(`gate`),i.r.boss?(this.snd(`sting`),this.au.theme(`boss`,.3),this.ui.card(e.bosses[0].n,``,1.4)):this.au.level(2);break;case`wave`:i.n>1&&this.ui.tip(`Wave ${i.n} of ${i.of}`,1.5);break;case`clear`:this.snd(`gateopen`),this.au.jingle(`room`),i.r.boss&&this.au.theme(`p`+this.L.place,1.5),this.au.level(1);break;case`phase`:this.done=1,this.endPhase();break;case`over`:this.done=1,this.shiftOver();break;case`rival`:o(`whoosh`,i);break;case`mood`:i.mode===`mean`&&(o(`laugh`,i,{vol:.5}),s(i,`Heh`,`etta`));break;case`surge`:i.on?(this.snd(`surge`),this.au.chase(),this.ui.tip(`Run!`,1.6)):(this.au.theme(`p`+this.L.place,1.6),this.snd(`splash`),this.snd(`gate`));break;case`beat`:this.snd(`beat`,{vol:.55});break;case`goal`:this.done=1,o(`goal`,i),this.au.stopMusic(.5),this.au.jingle(`win`),this.slowmo=.3,setTimeout(()=>this.w===e&&this.cleared(),2300);break;case`back`:i.all&&(this.view.camSnap=1,(this.au.cur?.n===`chase`||this.au.cur?.n===`boss`)&&this.au.theme(`p`+this.L.place,.4),this.au.level(1)),this.snd(`pull`);break;case`fell`:this.snd(`pull`)}t.length=0}near(){let e=this.w,t=e.players[0];for(let n of e.hz){let r=n.x??(n.x0+n.x1)/2;if(Math.abs(r-t.x)>13){n.was=0;continue}let i=e.hzOn(n);if(i!==n.was){let e={pan:(r-this.view.camP.x)/9,vol:Math.max(.15,1-Math.abs(r-t.x)/14)};n.k===`steam`&&i===2?this.snd(`steam`,{...e,vol:e.vol*.6}):n.k===`zapw`&&i===2?this.snd(`zap`,e):n.k===`press`&&i===1?this.snd(`clank`,{...e,vol:e.vol*.35}):n.k===`press`&&i===2&&setTimeout(()=>this.snd(`press`,e),n.per*60),n.was=i}}}frame(e){if(requestAnimationFrame(e=>this.frame(e)),this.lost)return;let t=Math.max(0,Math.min(100,e-this.last));this.last=e;let n=t/1e3;this.input.frame();let r=this.input.nav.splice(0);if(this.state===`scene`){let e=this.input.k.has(`Enter`)||this.input.k.has(`Space`)||this.input.k.has(`Escape`)||this.input.pads().some(e=>e.buttons[0]?.pressed||e.buttons[9]?.pressed);this.hs=e?(this.hs||0)+n:0,this.hs>.35&&(this.hs=0,this.skipScene())}else if(this.ui.cur)for(let e of r)this.ui.nav(e);else if(this.state===`play`&&(r.includes(`back`)||r.includes(`pause`))){let e=this.input;(r.includes(`pause`)||e.dev!==`pad`)&&this.pause()}(this.state===`play`||this.state===`clear`&&this.w)&&this.sim(n),this.draw(n),this.tune(t)}sim(e){let t=this.w;if(!t)return;this.slowmo>0&&(this.slowmo-=e,e*=.3),t.assist.slow&&(e*=.8),this.acc+=e;let n=0,r=this.input.read();if(this.input.hold){if(!r.some(e=>e.jump))this.input.hold=0;else for(let e of r)e.jump=0}if(this.done||this.state!==`play`)for(let e of r)e.x=0,e.jump=0,e.down=0;for(;this.acc>=.008333333333333333&&n++<14;)this.acc-=iy,this.view.snap(),t.step(r),this.trialOn&&!t.done&&this.rec&&Math.round(t.t*120)%6==0&&this.rec.length<3e4&&this.rec.push(Math.round(t.players[0].x*20),Math.round(t.players[0].y*20)),n===1&&this.input.ate();if(n&&(this.events(),this.w===t&&this.near()),this.gh&&this.ghT){let n=this.gh.r,r=Math.min(n.length/2-2,t.t*20),i=Math.floor(r),a=r-i,o=(n[i*2]+(n[i*2+2]-n[i*2])*a)/20,s=(n[i*2+1]+(n[i*2+3]-n[i*2+1])*a)/20,c=n[i*2+2]-n[i*2],l=n[i*2+3]-n[i*2+1];this.ghT.group.position.set(o,s,-.9),s2(this.ghT,{vx:c,vy:l,ground:Math.abs(l)<.5,face:c<0?-1:1},e)}this.state===`play`&&this.ui.hudStep(t)}draw(e){let t=this.view;t.actors?(this.sceneStep(e),t.mode=`stage`):t.mode=`play`,t.update(e,this.acc/iy),t.render(),t.mode===`play`&&this.ui.popStep(e,(e,n,r)=>(_b.set(e,n,r).project(t.cam),[(_b.x*.5+.5)*innerWidth,(-_b.y*.5+.5)*innerHeight]))}tune(e){if(this.avg=(this.avg??16.7)+(e-(this.avg??16.7))*.05,this.fc=(this.fc||0)+1,this.fc%30==0&&this.ui.fps(Math.round(1e3/this.avg)),!this.auto||document.hidden||hb)return;let t=this.view;if(this.cool=(this.cool??160)-1,!(this.cool>0)){if(this.avg>19.5){if(t.scale>.66)t.scale=Math.max(.6,t.scale-.1);else{let e=[`low`,`medium`,`high`,`ultra`],n=e.indexOf(t.qn);n>0&&(t.setQ(e[n-1]),t.scale=.85,$.settings.autoq=e[n-1],$.saveSet())}this.cool=100,this.calm=0,this.avg=16.7}else this.avg<17.4&&t.scale<1&&(this.calm=(this.calm||0)+1)>600&&(t.scale=Math.min(1,t.scale+.05),this.calm=0,this.cool=60)}}},_b=new V,vb=new gb;(hb||window.desk)&&(window.__lb=vb);var yb=document.querySelector(`#c`);yb.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),vb.lost=1,vb.state===`play`&&vb.pause()}),yb.addEventListener(`webglcontextrestored`,()=>location.reload()),vb.init().then(()=>{window.__ready=1}).catch(e=>{console.error(e),document.querySelector(`#boot`).innerHTML=`<div style="max-width:26em;text-align:center;font:600 18px Rubik,sans-serif;padding:1em">Lock and Barrel could not start its 3D picture. Update your browser or graphics driver, or turn on hardware acceleration, then try again.</div>`});