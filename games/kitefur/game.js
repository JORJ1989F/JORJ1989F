(()=>{var Yf=0,Bh=1,$f=2;var Cs=1,Zf=2,yr=3,Ri=0,gn=1,ze=2,Is=0,vr=1,as=2,Hh=3,Gh=4,gl=5;var Ps=100,Kf=101,Jf=102,jf=103,Qf=104,td=200,xl=201,ed=202,nd=203,Vh=204,Aa=205,id=206,sd=207,rd=208,ad=209,od=210,ld=211,cd=212,hd=213,ud=214,Fo=0,ko=1,Oo=2,er=3,Bo=4,Ho=5,Go=6,Vo=7,yl=0,fd=1,dd=2,Jn=0,Wh=1,qh=2,Xh=3,Yh=4,$h=5,Zh=6,Kh=7,Ah="attached",pd="detached",Jh=300,Vi=301,os=302,Ra=303,Ca=304,bs=1e3,yi=1001,Wo=1002,Be=1003,vl=1004;var jh=1005;var je=1006,md=1007;var Wi=1008;var ln=1009,Qh=1010,tu=1011,_r=1012,_l=1013,Gn=1014,cn=1015,Vn=1016,Ml=1017,bl=1018,Ls=1020,eu=35902,nu=35899,iu=1021,su=1022,Tn=1023,vi=1026,Ci=1027,Mr=1028,Sl=1029,ls=1030,wl=1031;var El=1033,Ia=33776,Pa=33777,La=33778,Da=33779,Tl=35840,Al=35841,Rl=35842,Cl=35843,Il=36196,Pl=37492,Ll=37496,Dl=37488,Nl=37489,Na=37490,Ul=37491,zl=37808,Fl=37809,kl=37810,Ol=37811,Bl=37812,Hl=37813,Gl=37814,Vl=37815,Wl=37816,ql=37817,Xl=37818,Yl=37819,$l=37820,Zl=37821,Kl=36492,Jl=36494,jl=36495,Ql=36283,tc=36284,Ua=36285,ec=36286;var $r=2300,qo=2301,Uo=2302,Rh=2303,Ch=2400,Ih=2401,Ph=2402;var gd=3200,ru=3201;var za=0,xd=1,fi="",Pn="srgb",Zr="srgb-linear",Kr="linear",Ee="srgb";var zo=7680;var yd=519,vd=512,_d=513,Md=514,au=515,bd=516,Sd=517,ou=518,lu=519,wd=35044,Fa=35048;var br="300 es",Yn=2e3,nr=2001;function Em(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Tm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tm.Float16Array=Float16Array);function Am(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ed(){let i=Jr("canvas");return i.style.display="block",i}var af={},ir=null;function cu(...i){let t="THREE."+i.shift();ir?ir("log",t,...i):console.log(t,...i)}function Td(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=Td(i);let t="THREE."+i.shift();if(ir)ir("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=Td(i);let t="THREE."+i.shift();if(ir)ir("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $n(...i){let t=i.join(" ");t in af||(af[t]=!0,qt(...i))}function Ad(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Rd={[Fo]:Fo,[Oo]:Go,[Bo]:Bo,[er]:Ho,[ko]:ko,[Go]:Oo,[Vo]:Vo,[Ho]:er},_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jc=Math.PI/180,Xo=180/Math.PI;function Ds(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function Rm(i,t){return(i%t+t)%t}function Qc(i,t,e){return(1-e)*i+e*t}function nc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function hu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Im(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(of.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return th.copy(this).projectOnVector(t),this.sub(th)}reflect(t){return this.sub(th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},th=new U,of=new nn,ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],M=s[4],_=s[7],E=s[2],S=s[5],y=s[8];return r[0]=a*x+o*v+l*E,r[3]=a*m+o*M+l*S,r[6]=a*g+o*_+l*y,r[1]=c*x+h*v+u*E,r[4]=c*m+h*M+u*S,r[7]=c*g+h*_+u*y,r[2]=f*x+d*v+p*E,r[5]=f*m+d*M+p*S,r[8]=f*g+d*_+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eh.makeScale(t,e)),this}rotate(t){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eh.makeRotation(-t)),this}translate(t,e){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},eh=new ee,lf=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cf=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pm(){let i={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zr]:{primaries:t,whitePoint:n,transfer:Kr,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),i}var xe=Pm();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bs,Yo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bs===void 0&&(Bs=Jr("canvas")),Bs.width=t.width,Bs.height=t.height;let s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lm=0,sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nh(s[a].image)):r.push(nh(s[a]))}else r=nh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Dm=0,ih=new U,Ln=class i extends _i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=yi,s=yi,r=je,a=Wi,o=Tn,l=ln,c=i.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Ds(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ih).x}get height(){return this.source.getSize(ih).y}get depth(){return this.source.getSize(ih).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Jh;Ln.DEFAULT_ANISOTROPY=1;var _e=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(d+1)/2,E=(g+1)/2,S=(h+f)/4,y=(u+x)/4,w=(p+m)/4;return M>_&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=y/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=y/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$o=class extends _i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends $o{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},rr=class extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},jr=class extends wn{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new rr(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Zo=class extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,x,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),a=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nm,t,Um)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Ji.crossVectors(n,Fn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Ji.crossVectors(n,Fn)),Ji.normalize(),io.crossVectors(Fn,Ji),s[0]=Ji.x,s[4]=io.x,s[8]=Fn.x,s[1]=Ji.y,s[5]=io.y,s[9]=Fn.y,s[2]=Ji.z,s[6]=io.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],M=n[7],_=n[11],E=n[15],S=s[0],y=s[4],w=s[8],P=s[12],b=s[1],R=s[5],I=s[9],N=s[13],C=s[2],D=s[6],F=s[10],k=s[14],H=s[3],G=s[7],$=s[11],nt=s[15];return r[0]=a*S+o*b+l*C+c*H,r[4]=a*y+o*R+l*D+c*G,r[8]=a*w+o*I+l*F+c*$,r[12]=a*P+o*N+l*k+c*nt,r[1]=h*S+u*b+f*C+d*H,r[5]=h*y+u*R+f*D+d*G,r[9]=h*w+u*I+f*F+d*$,r[13]=h*P+u*N+f*k+d*nt,r[2]=p*S+x*b+m*C+g*H,r[6]=p*y+x*R+m*D+g*G,r[10]=p*w+x*I+m*F+g*$,r[14]=p*P+x*N+m*k+g*nt,r[3]=v*S+M*b+_*C+E*H,r[7]=v*y+M*R+_*D+E*G,r[11]=v*w+M*I+_*F+E*$,r[15]=v*P+M*N+_*k+E*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*d-c*f,M=o*d-c*u,_=o*f-l*u,E=a*d-c*h,S=a*f-l*h,y=a*u-o*h;return e*(x*v-m*M+g*_)-n*(p*v-m*E+g*S)+s*(p*M-x*E+g*y)-r*(p*_-x*S+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*a,M=e*l-s*a,_=e*c-r*a,E=n*l-s*o,S=n*c-r*o,y=s*c-r*l,w=h*x-u*p,P=h*m-f*p,b=h*g-d*p,R=u*m-f*x,I=u*g-d*x,N=f*g-d*m,C=v*N-M*I+_*R+E*b-S*P+y*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return t[0]=(o*N-l*I+c*R)*D,t[1]=(s*I-n*N-r*R)*D,t[2]=(x*y-m*S+g*E)*D,t[3]=(f*S-u*y-d*E)*D,t[4]=(l*b-a*N-c*P)*D,t[5]=(e*N-s*b+r*P)*D,t[6]=(m*_-p*y-g*M)*D,t[7]=(h*y-f*_+d*M)*D,t[8]=(a*I-o*b+c*w)*D,t[9]=(n*b-e*I-r*w)*D,t[10]=(p*S-x*_+g*v)*D,t[11]=(u*_-h*S-d*v)*D,t[12]=(o*P-a*R-l*w)*D,t[13]=(e*R-n*P+s*w)*D,t[14]=(x*M-p*E-m*v)*D,t[15]=(h*E-u*M+f*v)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,x=a*h,m=a*u,g=o*u,v=l*c,M=l*h,_=l*u,E=n.x,S=n.y,y=n.z;return s[0]=(1-(x+g))*E,s[1]=(d+_)*E,s[2]=(p-M)*E,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(f+g))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(p+M)*y,s[9]=(m-v)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Hs.set(s[0],s[1],s[2]).length(),o=Hs.set(s[4],s[5],s[6]).length(),l=Hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ri.copy(this);let c=1/a,h=1/o,u=1/l;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,e.setFromRotationMatrix(ri),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Yn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Yn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===nr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Yn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===nr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hs=new U,ri=new Yt,Nm=new U(0,0,0),Um=new U(1,1,1),Ji=new U,io=new U,Fn=new U,hf=new Yt,uf=new nn,Zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uf.setFromEuler(this),this.setFromQuaternion(uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zm=0,ff=new U,Gs=new nn,Ni=new Yt,so=new U,Fr=new U,Fm=new U,km=new nn,df=new U(1,0,0),pf=new U(0,1,0),mf=new U(0,0,1),gf={type:"added"},Om={type:"removed"},Vs={type:"childadded",child:null},sh={type:"childremoved",child:null},rh=!0,ah=!0,En=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Zn,n=new nn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new ee}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=rh,this.matrixWorldAutoUpdate=ah,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(df,t)}rotateY(t){return this.rotateOnAxis(pf,t)}rotateZ(t){return this.rotateOnAxis(mf,t)}translateOnAxis(t,e){return ff.copy(t).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(df,t)}translateY(t){return this.translateOnAxis(pf,t)}translateZ(t){return this.translateOnAxis(mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?so.copy(t):so.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Fr,so,this.up):Ni.lookAt(so,Fr,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Ni),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gf),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Om),sh.child=t,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gf),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,Fm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,km,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah=t}};En.DEFAULT_UP=new U(0,1,0);var We=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bm={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},gs={h:0,s:0,l:0};function oh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=Rm(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=oh(a,r,t+1/3),this.g=oh(a,r,t),this.b=oh(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Pn){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pn){let n=Cd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pn){return xe.workingToColorSpace(bn.copy(this),t),Math.round(oe(bn.r*255,0,255))*65536+Math.round(oe(bn.g*255,0,255))*256+Math.round(oe(bn.b*255,0,255))}getHexString(t=Pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(bn.copy(this),e);let n=bn.r,s=bn.g,r=bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=Pn){xe.workingToColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,s=bn.b;return t!==Pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(gs),ai.s===0&&(ai.h=gs.h),gs.s===0&&(gs.h=ai.h);let n=Qc(ai.h,gs.h,e),s=Qc(ai.s,gs.s,e),r=Qc(ai.l,gs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new mt;mt.NAMES=Cd;var ta=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new mt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Mi=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},oi=new U,Ui=new U,lh=new U,zi=new U,Ws=new U,qs=new U,xf=new U,ch=new U,hh=new U,uh=new U,fh=new _e,dh=new _e,ph=new _e,ea=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),oi.subVectors(t,e),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){oi.subVectors(s,e),Ui.subVectors(n,e),lh.subVectors(t,e);let a=oi.dot(oi),o=oi.dot(Ui),l=oi.dot(lh),c=Ui.dot(Ui),h=Ui.dot(lh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(a,zi.y),l.addScaledVector(o,zi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return fh.setScalar(0),dh.setScalar(0),ph.setScalar(0),fh.fromBufferAttribute(t,e),dh.fromBufferAttribute(t,n),ph.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fh,r.x),a.addScaledVector(dh,r.y),a.addScaledVector(ph,r.z),a}static isFrontFacing(t,e,n,s){return oi.subVectors(n,e),Ui.subVectors(t,e),oi.cross(Ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),oi.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ws.subVectors(s,n),qs.subVectors(r,n),ch.subVectors(t,n);let l=Ws.dot(ch),c=qs.dot(ch);if(l<=0&&c<=0)return e.copy(n);hh.subVectors(t,s);let h=Ws.dot(hh),u=qs.dot(hh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ws,a);uh.subVectors(t,r);let d=Ws.dot(uh),p=qs.dot(uh);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(qs,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return xf.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(xf,o);let g=1/(m+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(Ws,a).addScaledVector(qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ro.copy(n.boundingBox)),ro.applyMatrix4(t.matrixWorld),this.union(ro)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(kr),ao.subVectors(this.max,kr),Xs.subVectors(t.a,kr),Ys.subVectors(t.b,kr),$s.subVectors(t.c,kr),!mh(Hm,Xs,Ys,$s,ao)))return!1;ji.subVectors(Ys,Xs),Qi.subVectors($s,Ys),xs.subVectors(Xs,$s);let e=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-xs.z,xs.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,xs.z,0,-xs.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-xs.y,xs.x,0];return mh(e,Xs,Ys,$s,ao)?(oo.crossVectors(ji,Qi),e=[oo.x,oo.y,oo.z],mh(e,Xs,Ys,$s,ao)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new U,new U,new U,new U,new U,new U,new U,new U],li=new U,ro=new hi,Xs=new U,Ys=new U,$s=new U,ji=new U,Qi=new U,xs=new U,kr=new U,ao=new U,oo=new U,ys=new U,Hm=[1,0,0,0,1,0,0,0,1];function mh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ys.fromArray(i,r);let o=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),l=t.dot(ys),c=e.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Je=new U,lo=new et,Gm=0,pe=class extends _i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wd,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=t!==void 0?hu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Im(t,this.array)}};var Ss=class extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ws=class extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ht=class extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vm=new hi,Or=new U,gh=new U,On=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(gh)),this.expandByPoint(Or.copy(t.center).sub(gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wm=0,Xn=new Yt,xh=new En,Zs=new U,kn=new hi,Br=new hi,gi=new U,co=new U,ho=new U,ye=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Em(t)?ws:Ss)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return xh.lookAt(t),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ht(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(co.addVectors(this.boundingBox.min,kn.min),ho.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(co),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(co.addVectors(kn.min,Br.min),ho.addVectors(kn.max,Br.max),kn.expandByPoint(co),kn.expandByPoint(ho)):(kn.expandByPoint(Br.min),kn.expandByPoint(Br.max))}kn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)gi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(gi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gi.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(t,c),gi.add(Zs)),s=Math.max(s,n.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new U,l[P]=new U;let h=new U,u=new U,f=new U,d=new et,p=new et,x=new et,m=new U,g=new U;function v(P,b,R){c[P]=c[b]=c[R]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,R),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,b),x.fromBufferAttribute(r,R),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(I),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(I),o[P].add(m),o[b].add(m),o[R].add(m),l[P].add(g),l[b].add(g),l[R].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,b=M.length;P<b;++P){let R=M[P],I=R.start,N=R.count;for(let C=I,D=Math.min(t.count,I+N);C<D;C+=3)v(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let _=new U,E=new U,S=new U,y=new U;function w(P){S.fromBufferAttribute(s,P),y.copy(S);let b=o[P];_.copy(b),_.sub(S.multiplyScalar(S.dot(b))).normalize(),_.lengthSq()===0&&(Math.abs(y.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(y,_).normalize()),E.crossVectors(y,b);let I=E.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,I)}for(let P=0,b=n.count;P<b;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gi.fromBufferAttribute(t,e),gi.normalize(),t.setXYZ(e,gi.x,gi.y,gi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new pe(f,h,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yh=new U,qm=new U,Xm=new ee,ci=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yh.subVectors(n,e).cross(qm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(yh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xm.getNormalMatrix(t),s=this.coplanarPoint(yh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ym=0,bi=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=vr,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vh,this.blendDst=Aa,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ci().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ki=new U,vh=new U,uo=new U,fo=new U,or=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vh.copy(t).add(e).multiplyScalar(.5),uo.copy(e).sub(t).normalize(),fo.copy(this.origin).sub(vh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(uo),o=fo.dot(this.direction),l=-fo.dot(uo),c=fo.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vh).addScaledVector(uo,f),d}intersectSphere(t,e){if(t.radius<0)return null;ki.subVectors(t.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,_=Math.abs(l),E=Math.abs(c),S=Math.abs(h),y,w,P,b,R,I,N,C,D,F,k,H;if(_>=E&&_>=S?(P=l,I=u,D=p,H=g,l>=0?(y=c,w=h,b=f,R=d,N=x,C=m,F=v,k=M):(y=h,w=c,b=d,R=f,N=m,C=x,F=M,k=v)):E>=S?(P=c,I=f,D=x,H=v,c>=0?(y=h,w=l,b=d,R=u,N=m,C=p,F=M,k=g):(y=l,w=h,b=u,R=d,N=p,C=m,F=g,k=M)):(P=h,I=d,D=m,H=M,h>=0?(y=l,w=c,b=u,R=f,N=p,C=x,F=g,k=v):(y=c,w=l,b=f,R=u,N=x,C=p,F=v,k=g)),P===0)return null;let G=y/P,$=w/P,nt=1/P,at=b-G*I,_t=R-$*I,Y=N-G*D,lt=C-$*D,Tt=F-G*H,Ut=k-$*H,ht=Tt*lt-Ut*Y,zt=at*Ut-_t*Tt,Re=Y*_t-lt*at;if(s){if(ht<0||zt<0||Re<0)return null}else if((ht<0||zt<0||Re<0)&&(ht>0||zt>0||Re>0))return null;let Vt=ht+zt+Re;if(Vt===0)return null;let Ft=nt*(ht*I+zt*D+Re*H);return(Vt>0?Ft<0:Ft>0)?null:this.at(Ft/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lr=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yf=new Yt,vs=new or,po=new On,vf=new U,mo=new U,go=new U,xo=new U,_f=new U,Mf=new U,bf=new U,yo=new et,vo=new et,_o=new et,_h=new _e,Mo=new _e,Sf=new U,bo=new U,Wt=class extends En{constructor(t=new ye,e=new lr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Mo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(_h.fromBufferAttribute(a[c],e),o?Mo.addScaledVector(_h,u):Mo.addScaledVector(_h.sub(n),u))}n.add(Mo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(po.containsPoint(vs.origin)===!1&&(vs.intersectSphere(po,vf)===null||vs.origin.distanceToSquared(vf)>(t.far-t.near)**2))&&(yf.copy(r).invert(),vs.copy(t.ray).applyMatrix4(yf),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,E=M;_<E;_+=3){let S=o.getX(_),y=o.getX(_+1),w=o.getX(_+2);s=So(this,g,t,n,c,h,u,S,y,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=So(this,a,t,n,c,h,u,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,E=M;_<E;_+=3){let S=_,y=_+1,w=_+2;s=So(this,g,t,n,c,h,u,S,y,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,M=m+1,_=m+2;s=So(this,a,t,n,c,h,u,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function $m(i,t,e,n,s,r,a,o){let l;if(t.side===gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ri,o),l===null)return null;bo.copy(o),bo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(bo);return c<e.near||c>e.far?null:{distance:c,point:bo.clone(),object:i}}function So(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,mo),i.getVertexAttribute("position",l,go),i.getVertexAttribute("position",c,xo);let h=$m(i,t,e,n,mo,go,xo,Sf);if(h){let u=new U;ea.getBarycoord(Sf,mo,go,xo,u),s&&(i.getVertexAttribute("uv",o,yo),i.getVertexAttribute("uv",l,vo),i.getVertexAttribute("uv",c,_o),h.uv=new et().addScaledVector(yo,u.x).addScaledVector(vo,u.y).addScaledVector(_o,u.z)),r&&(i.getVertexAttribute("uv1",o,yo),i.getVertexAttribute("uv1",l,vo),i.getVertexAttribute("uv1",c,_o),h.uv1=new et().addScaledVector(yo,u.x).addScaledVector(vo,u.y).addScaledVector(_o,u.z)),a&&(i.getVertexAttribute("normal",o,_f),i.getVertexAttribute("normal",l,Mf),i.getVertexAttribute("normal",c,bf),h.normal=new U().addScaledVector(_f,u.x).addScaledVector(Mf,u.y).addScaledVector(bf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};ea.getNormal(mo,go,xo,f.normal),h.face=f,h.barycoord=u}return h}var Hr=new _e,wf=new _e,Ef=new _e,Tf=new _e,Gr=new _e,wo=new U,Mh=new On,Af=new Yt,bh=new or,na=class extends Wt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ah,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new hi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,wo),this.boundingBox.expandByPoint(wo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,wo),this.boundingSphere.expandByPoint(wo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mh.copy(this.boundingSphere),Mh.applyMatrix4(s),t.ray.intersectsSphere(Mh)!==!1&&(Af.copy(s).invert(),bh.copy(t.ray).applyMatrix4(Af),!(this.boundingBox!==null&&bh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,bh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Gr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Gr),n.x=Gr.x,n.y=Gr.y,n.z=Gr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new _e,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pd?this.bindMatrixInverse.copy(this.bindMatrix).invert():qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;wf.fromBufferAttribute(s.attributes.skinIndex,t),Ef.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Hr.copy(e),e.set(0,0,0,0)):(Hr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Hr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Ef.getComponent(r);if(a!==0){let o=wf.getComponent(r);Tf.copy(Hr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(Tf,a)}}return e.isVector4&&(e.w=Hr.w),e.applyMatrix4(this.bindMatrixInverse)}},cr=class extends En{constructor(){super(),this.isBone=!0,this.type="Bone"}},Bi=class extends Ln{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Be,h=Be,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rf=new Yt,Zm=new Yt,ia=class i{constructor(t=[],e=[]){this.uuid=Ds(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Zm;Rf.multiplyMatrices(o,e[r]),Rf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Bi(e,t,t,Tn,cn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(qt("Skeleton: No bone found with UUID:",r),a=new cr),this.bones.push(a),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},hr=class extends pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ks=new Yt,Cf=new Yt,Eo=[],If=new hi,Km=new Yt,Vr=new Wt,Wr=new On,ur=class extends Wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Km)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),If.copy(t.boundingBox).applyMatrix4(Ks),this.boundingBox.union(If)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),Wr.copy(t.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),Cf.multiplyMatrices(n,Ks),Vr.matrixWorld=Cf,Vr.raycast(t,Eo);for(let a=0,o=Eo.length;a<o;a++){let l=Eo[a];l.instanceId=r,l.object=this,e.push(l)}Eo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bi(new Float32Array(s*this.count),s,this.count,Mr,cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new On,Jm=new et(.5,.5),To=new U,es=class{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,g-p,E-v).normalize(),s[1].setComponents(c+a,d+h,g+p,E+v).normalize(),s[2].setComponents(c+o,d+u,g+x,E+M).normalize(),s[3].setComponents(c-o,d-u,g-x,E-M).normalize(),n)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,d-f,g-m,E-_).normalize();else if(s[4].setComponents(c-l,d-f,g-m,E-_).normalize(),e===Yn)s[5].setComponents(c+l,d+f,g+m,E+_).normalize();else if(e===nr)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=Jm.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(To.x=s.normal.x>0?t.max.x:t.min.x,To.y=s.normal.y>0?t.max.y:t.min.y,To.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pf=new Yt,Ko=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new es),n[s].setFromProjectionMatrix(Pf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new es),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Jo=class extends bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lf=new Yt,Lh=new or,Ao=new On,Ro=new U,sa=class extends En{constructor(t=new ye,e=new Jo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=r,t.ray.intersectsSphere(Ao)===!1)return;Lf.copy(s).invert(),Lh.copy(t.ray).applyMatrix4(Lf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);Ro.fromBufferAttribute(u,m),Df(Ro,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,x=d;p<x;p++)Ro.fromBufferAttribute(u,p),Df(Ro,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Df(i,t,e,n,s,r,a){let o=Lh.distanceSqToPoint(i);if(o<e){let l=new U;Lh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ra=class extends Ln{constructor(t=[],e=Vi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},aa=class extends Ln{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ui=class extends Ln{constructor(t,e,n=Gn,s,r,a,o=Be,l=Be,c,h=vi,u=1){if(h!==vi&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},oa=class extends ui{constructor(t,e=Gn,n=Vi,s,r,a=Be,o=Be,l,c=vi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},la=class extends Ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Si=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2));function p(x,m,g,v,M,_,E,S,y,w,P){let b=_/y,R=E/w,I=_/2,N=E/2,C=S/2,D=y+1,F=w+1,k=0,H=0,G=new U;for(let $=0;$<F;$++){let nt=$*R-N;for(let at=0;at<D;at++){let _t=at*b-I;G[x]=_t*v,G[m]=nt*M,G[g]=C,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=S>0?1:-1,h.push(G.x,G.y,G.z),u.push(at/y),u.push(1-$/w),k+=1}}for(let $=0;$<w;$++)for(let nt=0;nt<y;nt++){let at=f+nt+D*$,_t=f+nt+D*($+1),Y=f+(nt+1)+D*($+1),lt=f+(nt+1)+D*$;l.push(at,_t,lt),l.push(_t,Y,lt),H+=6}o.addGroup(d,H,P),d+=H,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var wi=class i extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(o,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mn=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=n/2,g=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(f,3)),this.setAttribute("uv",new Ht(d,2));function v(){let _=new U,E=new U,S=0,y=(e-t)/n;for(let w=0;w<=r;w++){let P=[],b=w/r,R=b*(e-t)+t;for(let I=0;I<=s;I++){let N=I/s,C=N*l+o,D=Math.sin(C),F=Math.cos(C);E.x=R*D,E.y=-b*n+m,E.z=R*F,u.push(E.x,E.y,E.z),_.set(D,y,F).normalize(),f.push(_.x,_.y,_.z),d.push(N,1-b),P.push(p++)}x.push(P)}for(let w=0;w<s;w++)for(let P=0;P<r;P++){let b=x[P][w],R=x[P+1][w],I=x[P+1][w+1],N=x[P][w+1];(t>0||P!==0)&&(h.push(b,R,N),S+=3),(e>0||P!==r-1)&&(h.push(R,I,N),S+=3)}c.addGroup(g,S,0),g+=S}function M(_){let E=p,S=new et,y=new U,w=0,P=_===!0?t:e,b=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),p++;let R=p;for(let I=0;I<=s;I++){let C=I/s*l+o,D=Math.cos(C),F=Math.sin(C);y.x=P*F,y.y=m*b,y.z=P*D,u.push(y.x,y.y,y.z),f.push(0,b,0),S.x=D*.5+.5,S.y=F*.5*b+.5,d.push(S.x,S.y),p++}for(let I=0;I<s;I++){let N=E+I,C=R+I;_===!0?h.push(C,C+1,N):h.push(C+1,C,N),w+=3}c.addGroup(g,w,_===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Es=class i extends mn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ca=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new U,_=new U,E=new U;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],_),d(e[S+2],E),l(M,_,E,v)}function l(v,M,_,E){let S=E+1,y=[];for(let w=0;w<=S;w++){y[w]=[];let P=v.clone().lerp(_,w/S),b=M.clone().lerp(_,w/S),R=S-w;for(let I=0;I<=R;I++)I===0&&w===S?y[w][I]=P:y[w][I]=P.clone().lerp(b,I/R)}for(let w=0;w<S;w++)for(let P=0;P<2*(S-w)-1;P++){let b=Math.floor(P/2);P%2===0?(f(y[w][b+1]),f(y[w+1][b]),f(y[w][b])):(f(y[w][b+1]),f(y[w+1][b+1]),f(y[w+1][b]))}}function c(v){let M=new U;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let v=new U;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let _=m(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;a.push(_,1-E)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let M=a[v+0],_=a[v+2],E=a[v+4],S=Math.max(M,_,E),y=Math.min(M,_,E);S>.9&&y<.1&&(M<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){let _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){let v=new U,M=new U,_=new U,E=new U,S=new et,y=new et,w=new et;for(let P=0,b=0;P<r.length;P+=9,b+=6){v.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),_.set(r[P+6],r[P+7],r[P+8]),S.set(a[b+0],a[b+1]),y.set(a[b+2],a[b+3]),w.set(a[b+4],a[b+5]),E.copy(v).add(M).add(_).divideScalar(3);let R=m(E);x(S,b+0,v,R),x(y,b+2,M,R),x(w,b+4,_,R)}}function x(v,M,_,E){E<0&&v.x===1&&(a[M]=v.x-1),_.x===0&&_.z===0&&(a[M]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new et:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new Yt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(oe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(oe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fr=class extends Bn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jo=class extends fr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Nf=new U,Uf=new U,Sh=new uu,wh=new uu,Eh=new uu,Ei=class extends Bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Uf.subVectors(s[0],s[1]).add(s[0]),c=Uf);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Nf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Sh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),wh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),Eh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Sh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),wh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Eh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Sh.calc(l),wh.calc(l),Eh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function jm(i,t){let e=1-i;return e*e*t}function Qm(i,t){return 2*(1-i)*i*t}function t0(i,t){return i*i*t}function Xr(i,t,e,n){return jm(i,t)+Qm(i,e)+t0(i,n)}function e0(i,t){let e=1-i;return e*e*e*t}function n0(i,t){let e=1-i;return 3*e*e*i*t}function i0(i,t){return 3*(1-i)*i*i*t}function s0(i,t){return i*i*i*t}function Yr(i,t,e,n,s){return e0(i,t)+n0(i,e)+i0(i,n)+s0(i,s)}var ha=class extends Bn{constructor(t=new et,e=new et,n=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(t,s.x,r.x,a.x,o.x),Yr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qo=class extends Bn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(t,s.x,r.x,a.x,o.x),Yr(t,s.y,r.y,a.y,o.y),Yr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ua=class extends Bn{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends Bn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends Bn{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xr(t,s.x,r.x,a.x),Xr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends Bn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xr(t,s.x,r.x,a.x),Xr(t,s.y,r.y,a.y),Xr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ts=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(zf(o,l.x,c.x,h.x,u.x),zf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new et().fromArray(s))}return this}},el=Object.freeze({__proto__:null,ArcCurve:jo,CatmullRomCurve3:Ei,CubicBezierCurve:ha,CubicBezierCurve3:Qo,EllipseCurve:fr,LineCurve:ua,LineCurve3:tl,QuadraticBezierCurve:fa,QuadraticBezierCurve3:da,SplineCurve:Ts}),nl=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new el[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new el[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},As=class extends nl{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ua(this.currentPoint.clone(),new et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new fa(this.currentPoint.clone(),new et(t,e),new et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ha(this.currentPoint.clone(),new et(t,e),new et(n,s),new et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ts(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new fr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ti=class extends As{constructor(t){super(t),this.uuid=Ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new As().fromJSON(s))}return this}};function r0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Id(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=h0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return pa(r,a,e,o,l,c,0),a}function Id(i,t,e,n,s){let r;if(s===M0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ff(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ff(a/n|0,i[a],i[a+1],r);return r&&dr(r,r.next)&&(ga(r),r=r.next),r}function Rs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(dr(e,e.next)||Ve(e.prev,e,e.next)===0)){if(ga(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&m0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?o0(i,n,s,r):a0(i)){t.push(l.i,i.i,c.i),ga(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=l0(Rs(i),t),pa(i,t,e,n,s,r,2)):a===2&&c0(i,t,e,n,s,r):pa(Rs(i),t,e,n,s,r,1);break}}}function a0(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&qr(s,o,r,l,a,c,p.x,p.y)&&Ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function o0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ve(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),g=Dh(d,p,t,e,n),v=Dh(x,m,t,e,n),M=i.prevZ,_=i.nextZ;for(;M&&M.z>=g&&_&&_.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&qr(o,h,l,u,c,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&qr(o,h,l,u,c,f,_.x,_.y)&&Ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&qr(o,h,l,u,c,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&qr(o,h,l,u,c,f,_.x,_.y)&&Ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function l0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!dr(n,s)&&Ld(n,e,e.next,s)&&ma(n,s)&&ma(s,n)&&(t.push(n.i,e.i,s.i),ga(e),ga(e.next),e=i=s),e=e.next}while(e!==i);return Rs(e)}function c0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&y0(a,o)){let l=Dd(a,o);a=Rs(a,a.next),l=Rs(l,l.next),pa(a,t,e,n,s,r,0),pa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function h0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Id(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(x0(c))}s.sort(u0);for(let r=0;r<s.length;r++)e=f0(s[r],e);return e}function u0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function f0(i,t){let e=d0(i,t);if(!e)return t;let n=Dd(e,i);return Rs(n,n.next),Rs(e,e.next)}function d0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(dr(i,e))return e;do{if(dr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Pd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ma(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&p0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function p0(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function m0(i,t,e,n){let s=i;do s.z===0&&(s.z=Dh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,g0(s)}function g0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Dh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function x0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Pd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function qr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Pd(i,t,e,n,s,r,a,o)}function y0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!v0(i,t)&&(ma(i,t)&&ma(t,i)&&_0(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||dr(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function dr(i,t){return i.x===t.x&&i.y===t.y}function Ld(i,t,e,n){let s=Io(Ve(i,t,e)),r=Io(Ve(i,t,n)),a=Io(Ve(e,n,i)),o=Io(Ve(e,n,t));return!!(s!==r&&a!==o||s===0&&Co(i,e,t)||r===0&&Co(i,n,t)||a===0&&Co(e,i,n)||o===0&&Co(e,t,n))}function Co(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Io(i){return i>0?1:i<0?-1:0}function v0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ld(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ma(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function _0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Dd(i,t){let e=Nh(i.i,i.x,i.y),n=Nh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ff(i,t,e,n){let s=Nh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function M0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Uh=class{static triangulate(t,e,n=2){return r0(t,e,n)}},Ms=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];kf(t),Of(n,t);let a=t.length;e.forEach(kf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Of(n,e[l]);let o=Uh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function kf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Of(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Hi=class i extends ye{constructor(t=new Ti([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ht(s,3)),this.setAttribute("uv",new Ht(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:b0,M,_=!1,E,S,y,w;if(g){M=g.getSpacedPoints(h),_=!0,f=!1;let j=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,j),S=new U,y=new U,w=new U}f||(m=0,d=0,p=0,x=0);let P=o.extractPoints(c),b=P.shape,R=P.holes;!Ms.isClockWise(b)&&(b=b.reverse());for(let j=0,ut=R.length;j<ut;j++){let ct=R[j];Ms.isClockWise(ct)&&(R[j]=ct.reverse())}function N(j){let ct=10000000000000001e-36,It=j[0];for(let vt=1;vt<=j.length;vt++){let se=vt%j.length,Bt=j[se],ce=Bt.x-It.x,me=Bt.y-It.y,be=ce*ce+me*me,B=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(It.x),Math.abs(It.y)),Ze=ct*B*B;if(be<=Ze){j.splice(se,1),vt--;continue}It=Bt}}N(b),R.forEach(N);let C=R.length,D=b;for(let j=0;j<C;j++){let ut=R[j];b=b.concat(ut)}function F(j,ut,ct){return ut||Zt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ut,ct)}let k=b.length;function H(j,ut,ct){let It,vt,se,Bt=j.x-ut.x,ce=j.y-ut.y,me=ct.x-j.x,be=ct.y-j.y,B=Bt*Bt+ce*ce,Ze=Bt*be-ce*me;if(Math.abs(Ze)>Number.EPSILON){let he=Math.sqrt(B),Ce=Math.sqrt(me*me+be*be),ft=ut.x-ce/he,qe=ut.y+Bt/he,Xt=ct.x-be/Ce,te=ct.y+me/Ce,L=((Xt-ft)*be-(te-qe)*me)/(Bt*be-ce*me);It=ft+Bt*L-j.x,vt=qe+ce*L-j.y;let T=It*It+vt*vt;if(T<=2)return new et(It,vt);se=Math.sqrt(T/2)}else{let he=!1;Bt>Number.EPSILON?me>Number.EPSILON&&(he=!0):Bt<-Number.EPSILON?me<-Number.EPSILON&&(he=!0):Math.sign(ce)===Math.sign(be)&&(he=!0),he?(It=-ce,vt=Bt,se=Math.sqrt(B)):(It=Bt,vt=ce,se=Math.sqrt(B/2))}return new et(It/se,vt/se)}let G=[];for(let j=0,ut=D.length,ct=ut-1,It=j+1;j<ut;j++,ct++,It++)ct===ut&&(ct=0),It===ut&&(It=0),G[j]=H(D[j],D[ct],D[It]);let $=[],nt,at=G.concat();for(let j=0,ut=C;j<ut;j++){let ct=R[j];nt=[];for(let It=0,vt=ct.length,se=vt-1,Bt=It+1;It<vt;It++,se++,Bt++)se===vt&&(se=0),Bt===vt&&(Bt=0),nt[It]=H(ct[It],ct[se],ct[Bt]);$.push(nt),at=at.concat(nt)}let _t;if(m===0)_t=Ms.triangulateShape(D,R);else{let j=[],ut=[];for(let ct=0;ct<m;ct++){let It=ct/m,vt=d*Math.cos(It*Math.PI/2),se=p*Math.sin(It*Math.PI/2)+x;for(let Bt=0,ce=D.length;Bt<ce;Bt++){let me=F(D[Bt],G[Bt],se);zt(me.x,me.y,-vt),It===0&&j.push(me)}for(let Bt=0,ce=C;Bt<ce;Bt++){let me=R[Bt];nt=$[Bt];let be=[];for(let B=0,Ze=me.length;B<Ze;B++){let he=F(me[B],nt[B],se);zt(he.x,he.y,-vt),It===0&&be.push(he)}It===0&&ut.push(be)}}_t=Ms.triangulateShape(j,ut)}let Y=_t.length,lt=p+x;for(let j=0;j<k;j++){let ut=f?F(b[j],at[j],lt):b[j];_?(y.copy(E.normals[0]).multiplyScalar(ut.x),S.copy(E.binormals[0]).multiplyScalar(ut.y),w.copy(M[0]).add(y).add(S),zt(w.x,w.y,w.z)):zt(ut.x,ut.y,0)}for(let j=1;j<=h;j++)for(let ut=0;ut<k;ut++){let ct=f?F(b[ut],at[ut],lt):b[ut];_?(y.copy(E.normals[j]).multiplyScalar(ct.x),S.copy(E.binormals[j]).multiplyScalar(ct.y),w.copy(M[j]).add(y).add(S),zt(w.x,w.y,w.z)):zt(ct.x,ct.y,u/h*j)}for(let j=m-1;j>=0;j--){let ut=j/m,ct=d*Math.cos(ut*Math.PI/2),It=p*Math.sin(ut*Math.PI/2)+x;for(let vt=0,se=D.length;vt<se;vt++){let Bt=F(D[vt],G[vt],It);zt(Bt.x,Bt.y,u+ct)}for(let vt=0,se=R.length;vt<se;vt++){let Bt=R[vt];nt=$[vt];for(let ce=0,me=Bt.length;ce<me;ce++){let be=F(Bt[ce],nt[ce],It);_?zt(be.x,be.y+M[h-1].y,M[h-1].x+ct):zt(be.x,be.y,u+ct)}}}Tt(),Ut();function Tt(){let j=s.length/3;if(f){let ut=0,ct=k*ut;for(let It=0;It<Y;It++){let vt=_t[It];Re(vt[2]+ct,vt[1]+ct,vt[0]+ct)}ut=h+m*2,ct=k*ut;for(let It=0;It<Y;It++){let vt=_t[It];Re(vt[0]+ct,vt[1]+ct,vt[2]+ct)}}else{for(let ut=0;ut<Y;ut++){let ct=_t[ut];Re(ct[2],ct[1],ct[0])}for(let ut=0;ut<Y;ut++){let ct=_t[ut];Re(ct[0]+k*h,ct[1]+k*h,ct[2]+k*h)}}n.addGroup(j,s.length/3-j,0)}function Ut(){let j=s.length/3,ut=0;ht(D,ut),ut+=D.length;for(let ct=0,It=R.length;ct<It;ct++){let vt=R[ct];ht(vt,ut),ut+=vt.length}n.addGroup(j,s.length/3-j,1)}function ht(j,ut){let ct=j.length;for(;--ct>=0;){let It=ct,vt=ct-1;vt<0&&(vt=j.length-1);for(let se=0,Bt=h+m*2;se<Bt;se++){let ce=k*se,me=k*(se+1),be=ut+It+ce,B=ut+vt+ce,Ze=ut+vt+me,he=ut+It+me;Vt(be,B,Ze,he)}}}function zt(j,ut,ct){l.push(j),l.push(ut),l.push(ct)}function Re(j,ut,ct){Ft(j),Ft(ut),Ft(ct);let It=s.length/3,vt=v.generateTopUV(n,s,It-3,It-2,It-1);ne(vt[0]),ne(vt[1]),ne(vt[2])}function Vt(j,ut,ct,It){Ft(j),Ft(ut),Ft(It),Ft(ut),Ft(ct),Ft(It);let vt=s.length/3,se=v.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);ne(se[0]),ne(se[1]),ne(se[3]),ne(se[1]),ne(se[2]),ne(se[3])}function Ft(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function ne(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return S0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new el[s.type]().fromJSON(s)),new i(n,t.options)}},b0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new et(r,a),new et(o,l),new et(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new et(a,1-l),new et(c,1-u),new et(f,1-p),new et(x,1-g)]:[new et(o,1-l),new et(h,1-u),new et(d,1-p),new et(m,1-g)]}};function S0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ai=class i extends ca{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},pr=class i extends ye{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new U,f=new et,d=new U,p=new U,x=new U,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=e;v++){let M=n+v*h*s,_=Math.sin(M),E=Math.cos(M);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*_,u.y=t[S].y,u.z=t[S].x*E,a.push(u.x,u.y,u.z),f.x=v/e,f.y=S/(t.length-1),o.push(f.x,f.y);let y=l[3*S+0]*_,w=l[3*S+1],P=l[3*S+0]*E;c.push(y,w,P)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let _=M+v*t.length,E=_,S=_+t.length,y=_+t.length+1,w=_+1;r.push(E,S,w),r.push(y,w,S)}this.setIndex(r),this.setAttribute("position",new Ht(a,3)),this.setAttribute("uv",new Ht(o,2)),this.setAttribute("normal",new Ht(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},xa=class i extends ca{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Dn=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*f-a;for(let M=0;M<c;M++){let _=M*u-r;p.push(_,-v,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,_=v+c*(g+1),E=v+1+c*(g+1),S=v+1+c*g;d.push(M,_,S),d.push(_,E,S)}this.setIndex(d),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Qe=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,f=new U,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,_=a+M*o,E=t*Math.cos(_),S=Math.sqrt(t*t-E*E),y=0;g===0&&a===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let P=w/e,b=s+P*r;u.x=-S*Math.cos(b),u.y=E,u.z=S*Math.sin(b),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(P+y,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=h[g][v+1],_=h[g][v],E=h[g+1][v],S=h[g+1][v+1];(g!==0||a>0)&&d.push(M,_,S),(g!==n-1||l<Math.PI)&&d.push(_,E,S)}this.setIndex(d),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Kn=class i extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new U,d=new U,p=new U;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,_=(s+1)*x+m;l.push(g,v,_),l.push(v,M,_)}this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ns=class i extends ye{constructor(t=new da(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new et,h=new U,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(f,3)),this.setAttribute("uv",new Ht(d,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),v(),g()}function m(M){h=t.getPointAt(M/e,h);let _=a.normals[M],E=a.binormals[M];for(let S=0;S<=s;S++){let y=S/s*Math.PI*2,w=Math.sin(y),P=-Math.cos(y);l.x=P*_.x+w*E.x,l.y=P*_.y+w*E.y,l.z=P*_.z+w*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let _=1;_<=s;_++){let E=(s+1)*(M-1)+(_-1),S=(s+1)*M+(_-1),y=(s+1)*M+_,w=(s+1)*(M-1)+_;p.push(E,S,w),p.push(S,y,w)}}function v(){for(let M=0;M<=e;M++)for(let _=0;_<=s;_++)c.x=M/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new el[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Bf(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Bf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=Ns(i[e]);for(let s in n)t[s]=n[s]}return t}function Bf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function w0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Nd={clone:Ns,merge:An},E0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E0,this.fragmentShader=T0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=w0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},il=class extends Ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ye=class extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ya=class extends Ye{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return $n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){$n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var va=class extends bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mr=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sl=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Js(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rl=class extends is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ih:r=t,o=2*e-n;break;case Ph:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:a=t,l=2*n-e;break;case Ph:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[c+E]+M*a[l+E]+_*a[u+E];return r}},al=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},ol=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ll=class extends is{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*f+p*2,v=u[g],M=u[g+1],_=t*f+p*2,E=h[_],S=h[_+1],y=R0(n,e,v,E,s);r[p]=Ud(y,x,M,S,m)}return r}};function Ud(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function A0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function R0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ud(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=A0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Js(e,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Js(t.times,Array),values:Js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Po(t.settings)&&(n.settings={inTangents:Js(t.settings.inTangents,Array),outTangents:Js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ll(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $r:e=this.InterpolantFactoryMethodDiscrete;break;case qo:e=this.InterpolantFactoryMethodLinear;break;case Uo:e=this.InterpolantFactoryMethodSmooth;break;case Rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Po(this.settings)&&(Hf(this.settings.inTangents,t),Hf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Po(this.settings)&&(Gf(this.settings.inTangents,t),Gf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Am(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Gf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=qo;var ss=class extends Hn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=$r;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};cl.prototype.ValueTypeName="color";var hl=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};hl.prototype.ValueTypeName="number";var ul=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},_a=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Hn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=$r;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};fl.prototype.ValueTypeName="vector";var dl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zd=new dl,pl=class{constructor(t){this.manager=t!==void 0?t:zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=class extends En{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ma=class extends gr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Th=new Yt,Vf=new U,Wf=new U,ba=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vf),Wf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Th,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===nr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Th)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Lo=new U,Do=new nn,xi=new U,Sa=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Lo,Do,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Lo,Do,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ts=new U,qf=new et,Xf=new et,Sn=class extends Sa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,qf,Xf),e.subVectors(Xf,qf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var zh=class extends ba{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}},wa=class extends gr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Gi=class extends Sa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fh=class extends ba{constructor(){super(new Gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ea=class extends gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new Fh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ta=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var js=-90,Qs=1,xr=class extends En{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(js,Qs,t,e);s.layers=this.layers,this.add(s);let r=new Sn(js,Qs,t,e);r.layers=this.layers,this.add(r);let a=new Sn(js,Qs,t,e);a.layers=this.layers,this.add(a);let o=new Sn(js,Qs,t,e);o.layers=this.layers,this.add(o);let l=new Sn(js,Qs,t,e);l.layers=this.layers,this.add(l);let c=new Sn(js,Qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ml=class extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var du="\\[\\]\\.:\\/",C0=new RegExp("["+du+"]","g"),pu="[^"+du+"]",I0="[^"+du.replace("\\.","")+"]",P0=/((?:WC+[\/:])*)/.source.replace("WC",pu),L0=/(WCOD+)?/.source.replace("WCOD",I0),D0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),N0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),U0=new RegExp("^"+P0+L0+D0+N0+"$"),z0=["material","materials","bones","map"],No=["__proto__","constructor","prototype"],kh=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(C0,"")}static parseTrackName(t){let e=U0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);z0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(No.includes(n)||No.includes(e.objectIndex)||No.includes(s)||No.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=kh;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d_=new Float32Array(1);var Oh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function mu(i,t,e,n){let s=F0(n);switch(e){case iu:return i*t;case Mr:return i*t/s.components*s.byteLength;case Sl:return i*t/s.components*s.byteLength;case ls:return i*t*2/s.components*s.byteLength;case wl:return i*t*2/s.components*s.byteLength;case su:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case El:return i*t*4/s.components*s.byteLength;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:case Cl:return Math.max(i,16)*Math.max(t,8)/4;case Tl:case Rl:return Math.max(i,8)*Math.max(t,8)/2;case Il:case Pl:case Dl:case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ll:case Na:case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Kl:case Jl:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ql:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ua:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F0(i){switch(i){case ln:case Qh:return{byteLength:1,components:1};case _r:case tu:case Vn:return{byteLength:2,components:1};case Ml:case bl:return{byteLength:2,components:4};case Gn:case _l:case cn:return{byteLength:4,components:1};case eu:case nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function sp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function q0(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let x=f[d],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var X0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y0=`#ifdef USE_ALPHAHASH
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
#endif`,$0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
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
#endif`,Q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tg=`#ifdef USE_BATCHING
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
#endif`,eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rg=`#ifdef USE_IRIDESCENCE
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
#endif`,ag=`#ifdef USE_BUMPMAP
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mg=`#define PI 3.141592653589793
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
} // validated`,gg=`vec3 transformedNormal = objectNormal;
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
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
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
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fg=`#ifdef USE_ANISOTROPY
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
#endif`,kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gg=`PhysicalMaterial material;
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
#endif`,Vg=`uniform sampler2D dfgLUT;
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
}`,Wg=`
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e1=`#if defined( USE_POINTS_UV )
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
#endif`,n1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r1=`#if defined( USE_MORPHCOLORS )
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
#endif`,a1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o1=`#ifdef USE_MORPHTARGETS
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
#endif`,l1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p1=`#ifdef USE_NORMALMAP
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
#endif`,m1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I1=`float getShadowMask() {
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
}`,P1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L1=`#ifdef USE_SKINNING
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
#endif`,D1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,U1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O1=`#ifdef USE_TRANSMISSION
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
#endif`,B1=`#ifdef USE_TRANSMISSION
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X1=`uniform sampler2D t2D;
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`uniform float backgroundBlurriness;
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`#include <common>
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
}`,j1=`#if DEPTH_PACKING == 3200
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
}`,Q1=`#define DISTANCE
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
}`,tx=`#define DISTANCE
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ax=`uniform vec3 diffuse;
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
}`,ox=`#define LAMBERT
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define MATCAP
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
}`,hx=`#define MATCAP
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
}`,ux=`#define NORMAL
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
}`,fx=`#define NORMAL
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
}`,dx=`#define PHONG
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
}`,px=`#define PHONG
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
}`,mx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
}`,xx=`#define TOON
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
}`,yx=`#define TOON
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
}`,vx=`uniform float size;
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
}`,_x=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,bx=`uniform vec3 color;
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
}`,Sx=`uniform float rotation;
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
}`,wx=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:X0,alphahash_pars_fragment:Y0,alphamap_fragment:$0,alphamap_pars_fragment:Z0,alphatest_fragment:K0,alphatest_pars_fragment:J0,aomap_fragment:j0,aomap_pars_fragment:Q0,batching_pars_vertex:tg,batching_vertex:eg,begin_vertex:ng,beginnormal_vertex:ig,bsdfs:sg,iridescence_fragment:rg,bumpmap_pars_fragment:ag,clipping_planes_fragment:og,clipping_planes_pars_fragment:lg,clipping_planes_pars_vertex:cg,clipping_planes_vertex:hg,color_fragment:ug,color_pars_fragment:fg,color_pars_vertex:dg,color_vertex:pg,common:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:xg,displacementmap_vertex:yg,emissivemap_fragment:vg,emissivemap_pars_fragment:_g,colorspace_fragment:Mg,colorspace_pars_fragment:bg,envmap_fragment:Sg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Eg,envmap_pars_vertex:Tg,envmap_physical_pars_fragment:Fg,envmap_vertex:Ag,fog_vertex:Rg,fog_pars_vertex:Cg,fog_fragment:Ig,fog_pars_fragment:Pg,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Dg,lights_lambert_fragment:Ng,lights_lambert_pars_fragment:Ug,lights_pars_begin:zg,lights_toon_fragment:kg,lights_toon_pars_fragment:Og,lights_phong_fragment:Bg,lights_phong_pars_fragment:Hg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Vg,lights_fragment_begin:Wg,lights_fragment_maps:qg,lights_fragment_end:Xg,lightprobes_pars_fragment:Yg,logdepthbuf_fragment:$g,logdepthbuf_pars_fragment:Zg,logdepthbuf_pars_vertex:Kg,logdepthbuf_vertex:Jg,map_fragment:jg,map_pars_fragment:Qg,map_particle_fragment:t1,map_particle_pars_fragment:e1,metalnessmap_fragment:n1,metalnessmap_pars_fragment:i1,morphinstance_vertex:s1,morphcolor_vertex:r1,morphnormal_vertex:a1,morphtarget_pars_vertex:o1,morphtarget_vertex:l1,normal_fragment_begin:c1,normal_fragment_maps:h1,normal_pars_fragment:u1,normal_pars_vertex:f1,normal_vertex:d1,normalmap_pars_fragment:p1,clearcoat_normal_fragment_begin:m1,clearcoat_normal_fragment_maps:g1,clearcoat_pars_fragment:x1,iridescence_pars_fragment:y1,opaque_fragment:v1,packing:_1,premultiplied_alpha_fragment:M1,project_vertex:b1,dithering_fragment:S1,dithering_pars_fragment:w1,roughnessmap_fragment:E1,roughnessmap_pars_fragment:T1,shadowmap_pars_fragment:A1,shadowmap_pars_vertex:R1,shadowmap_vertex:C1,shadowmask_pars_fragment:I1,skinbase_vertex:P1,skinning_pars_vertex:L1,skinning_vertex:D1,skinnormal_vertex:N1,specularmap_fragment:U1,specularmap_pars_fragment:z1,tonemapping_fragment:F1,tonemapping_pars_fragment:k1,transmission_fragment:O1,transmission_pars_fragment:B1,uv_pars_fragment:H1,uv_pars_vertex:G1,uv_vertex:V1,worldpos_vertex:W1,background_vert:q1,background_frag:X1,backgroundCube_vert:Y1,backgroundCube_frag:$1,cube_vert:Z1,cube_frag:K1,depth_vert:J1,depth_frag:j1,distance_vert:Q1,distance_frag:tx,equirect_vert:ex,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:rx,meshbasic_frag:ax,meshlambert_vert:ox,meshlambert_frag:lx,meshmatcap_vert:cx,meshmatcap_frag:hx,meshnormal_vert:ux,meshnormal_frag:fx,meshphong_vert:dx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:xx,meshtoon_frag:yx,points_vert:vx,points_frag:_x,shadow_vert:Mx,shadow_frag:bx,sprite_vert:Sx,sprite_frag:wx},Ba=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Si(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Is});r.uniforms.tEquirect.value=e;let a=new Wt(s,r),o=e.minFilter;return e.minFilter===Wi&&(e.minFilter=je),new xr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},rc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xr(1,10,null),this._boxMesh=new Wt(new Si(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Vi||t.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=kd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ac(i,t,e){return new Ba(i,{minFilter:Wi,generateMipmaps:t,type:Vn,colorSpace:Zr,depthBuffer:e})}function Er(i,t,e){return new Ue({name:i,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:gn,blending:Is,depthTest:!1,depthWrite:!1})}function Fd(i){return Er(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kd(i){return Er(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ex=256,Od=256,Tx=512,yu=class{constructor(t){this._cubeMapGenerator=new rc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(nc(6/r),16),Ex),o=Math.min(2*a,Od),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ac(a,!1,!1),n.texture.minFilter=je);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ax());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Vi||t.mapping===os?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(nc(s),Od),Tx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ax(){return Er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Pi={basic:{uniforms:An([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:An([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:An([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:An([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:An([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new mt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:An([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:An([wt.points,wt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:An([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:An([wt.common,wt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:An([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:An([wt.sprite,wt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:An([wt.common,wt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:An([wt.lights,wt.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Pi.physical={uniforms:An([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var ic={r:0,b:0,g:0},Rx=new Yt,rp=new ee;rp.set(-1,0,0,0,1,0,0,0,1);function Cx(i,t,e,n,s,r){let a=new mt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function x(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let y=S.mapping;(y===Vi||y===os||y===Ra||y===Ca)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(E):S=t.get(S)}return S}function m(E){let S=E.background,y=d.get(E);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(E,y));let w=E.backgroundBlurriness;if(y.texture!==S||y.version!==S.pmremVersion||y.blurriness!==w){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new yu(i)),y.renderTarget=p.fromTexture(S,w,y.renderTarget),y.texture!==S&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),S.addEventListener("dispose",y.onTextureDispose),y.texture=S),y.version=S.pmremVersion,y.blurriness=w}return y.renderTarget.texture}function g(E){let S=!1,y=x(E);y===null?M(a,o):y&&y.isColor&&(M(y,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,S){let y=x(S);y&&y.isCubeTexture?(c===void 0&&(c=new Wt(new Si(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Ns(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,P,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rp),c.material.toneMapped=xe.getTransfer(y.colorSpace)!==Ee,(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Wt(new Dn(2,2),new Ue({name:"BackgroundMaterial",uniforms:Ns(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=xe.getTransfer(y.colorSpace)!==Ee,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function M(E,S){E.getRGB(ic,fu(i)),e.buffers.color.setClear(ic.r,ic.g,ic.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,M(a,o)},render:g,addToRenderList:v,dispose:_}}function Ix(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(R,I,N,C,D){let F=!1,k=u(R,C,N,I);r!==k&&(r=k,c(r.object)),F=d(R,C,N,D),F&&p(R,C,N,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,_(R,I,N,C),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,I,N,C){let D=C.wireframe===!0,F=n[I.id];F===void 0&&(F={},n[I.id]=F);let k=R.isInstancedMesh===!0?R.id:0,H=F[k];H===void 0&&(H={},F[k]=H);let G=H[N.id];G===void 0&&(G={},H[N.id]=G);let $=G[D];return $===void 0&&($=f(l()),G[D]=$),$}function f(R){let I=[],N=[],C=[];for(let D=0;D<e;D++)I[D]=0,N[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:C,object:R,attributes:{},index:null}}function d(R,I,N,C){let D=r.attributes,F=I.attributes,k=0,H=N.getAttributes();for(let G in H)if(H[G].location>=0){let nt=D[G],at=F[G];if(at===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(at=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(at=R.instanceColor)),nt===void 0||nt.attribute!==at||at&&nt.data!==at.data)return!0;k++}return r.attributesNum!==k||r.index!==C}function p(R,I,N,C){let D={},F=I.attributes,k=0,H=N.getAttributes();for(let G in H)if(H[G].location>=0){let nt=F[G];nt===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(nt=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(nt=R.instanceColor));let at={};at.attribute=nt,nt&&nt.data&&(at.data=nt.data),D[G]=at,k++}r.attributes=D,r.attributesNum=k,r.index=C}function x(){let R=r.newAttributes;for(let I=0,N=R.length;I<N;I++)R[I]=0}function m(R){g(R,0)}function g(R,I){let N=r.newAttributes,C=r.enabledAttributes,D=r.attributeDivisors;N[R]=1,C[R]===0&&(i.enableVertexAttribArray(R),C[R]=1),D[R]!==I&&(i.vertexAttribDivisor(R,I),D[R]=I)}function v(){let R=r.newAttributes,I=r.enabledAttributes;for(let N=0,C=I.length;N<C;N++)I[N]!==R[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function M(R,I,N,C,D,F,k){k===!0?i.vertexAttribIPointer(R,I,N,D,F):i.vertexAttribPointer(R,I,N,C,D,F)}function _(R,I,N,C){x();let D=C.attributes,F=N.getAttributes(),k=I.defaultAttributeValues;for(let H in F){let G=F[H];if(G.location>=0){let $=D[H];if($===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),$!==void 0){let nt=$.normalized,at=$.itemSize,_t=t.get($);if(_t===void 0)continue;let Y=_t.buffer,lt=_t.type,Tt=_t.bytesPerElement,Ut=lt===i.INT||lt===i.UNSIGNED_INT||$.gpuType===_l;if($.isInterleavedBufferAttribute){let ht=$.data,zt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Re=$.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Vt=0;Vt<G.locationSize;Vt++)g(G.location+Vt,ht.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Vt=0;Vt<G.locationSize;Vt++)m(G.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Vt=0;Vt<G.locationSize;Vt++)M(G.location+Vt,at/G.locationSize,lt,nt,zt*Tt,(Re+at/G.locationSize*Vt)*Tt,Ut)}else{if($.isInstancedBufferAttribute){for(let ht=0;ht<G.locationSize;ht++)g(G.location+ht,$.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ht=0;ht<G.locationSize;ht++)m(G.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ht=0;ht<G.locationSize;ht++)M(G.location+ht,at/G.locationSize,lt,nt,at*Tt,at/G.locationSize*ht*Tt,Ut)}}else if(k!==void 0){let nt=k[H];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(G.location,nt);break;case 3:i.vertexAttrib3fv(G.location,nt);break;case 4:i.vertexAttrib4fv(G.location,nt);break;default:i.vertexAttrib1fv(G.location,nt)}}}}v()}function E(){P();for(let R in n){let I=n[R];for(let N in I){let C=I[N];for(let D in C){let F=C[D];for(let k in F)h(F[k].object),delete F[k];delete C[D]}}delete n[R]}}function S(R){if(n[R.id]===void 0)return;let I=n[R.id];for(let N in I){let C=I[N];for(let D in C){let F=C[D];for(let k in F)h(F[k].object),delete F[k];delete C[D]}}delete n[R.id]}function y(R){for(let I in n){let N=n[I];for(let C in N){let D=N[C];if(D[R.id]===void 0)continue;let F=D[R.id];for(let k in F)h(F[k].object),delete F[k];delete D[R.id]}}}function w(R){for(let I in n){let N=n[I],C=R.isInstancedMesh===!0?R.id:0,D=N[C];if(D!==void 0){for(let F in D){let k=D[F];for(let H in k)h(k[H].object),delete k[H];delete D[F]}delete N[C],Object.keys(N).length===0&&delete n[I]}}}function P(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Px(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Lx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Tn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let w=y===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==ln&&y!==cn&&!w&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:E,samples:S}}function Dx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ci,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,M=v*4,_=g.clippingState||null;l.value=_,_=h(p,f,M,d);for(let E=0;E!==M;++E)_[E]=e[E];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=d;M!==x;++M,_+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Bd=256,Nx=3,Ux=20,ap=256,op=16,zx=3,Fx=new U,kx=new mt,wr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Fx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(kx));let m=new xr(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bd,nc(t))}_fromTexture(t,e){t.mapping===Vi||t.mapping===os?this._setSize(t.image.length===0?Bd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ac(t,!1,!1),n=Math.log2(t)-Nx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ac(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ox(),this._integrationMaterial=Bx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/op);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-zx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ap*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ox(){return Er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ap}u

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
	`)}function Bx(){return Er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:op}},`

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
	`)}function Hx(){return Er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ux}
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
	`)}function Gx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ra||d===Ca)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Ba(p.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ra||d===Ca,x=d===Vi||d===os;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new wr(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new wr(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Ra?f.mapping=Vi:d===Ca&&(f.mapping=os),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Vx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$n("WebGLRenderer: "+n+" extension not supported."),s}}}function Wx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,M=m.count>=65535?ws:Ss,_=new M(Math.ceil(v/3)*6,1),E=_.array;if(x!==null){let y=x.array;g=x.version;for(let w=0,P=0;w<v;w+=3){let b=y[w+0],R=y[w+1],I=y[w+2];E[P++]=b,E[P++]=R,E[P++]=R,E[P++]=I,E[P++]=I,E[P++]=b}}else{g=m.version;for(let y=0,w=0;y<v;y+=3){let P=y+0,b=y+1,R=y+2;E[w++]=P,E[w++]=b,E[w++]=b,E[w++]=R,E[w++]=R,E[w++]=P}}_.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,_)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function qx(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Xx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yx(i,t,e){let n=new WeakMap,s=new _e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let P=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*E*4*u),y=new rr(S,_,E,u);y.type=cn,y.needsUpdate=!0;let w=M*4;for(let b=0;b<u;b++){let R=m[b],I=g[b],N=v[b],C=_*E*4*b;for(let D=0;D<R.count;D++){let F=D*w;d===!0&&(s.fromBufferAttribute(R,D),S[C+F+0]=s.x,S[C+F+1]=s.y,S[C+F+2]=s.z,S[C+F+3]=0),p===!0&&(s.fromBufferAttribute(I,D),S[C+F+4]=s.x,S[C+F+5]=s.y,S[C+F+6]=s.z,S[C+F+7]=0),x===!0&&(s.fromBufferAttribute(N,D),S[C+F+8]=s.x,S[C+F+9]=s.y,S[C+F+10]=s.z,S[C+F+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new et(_,E)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function $x(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Zx={[Wh]:"LINEAR_TONE_MAPPING",[qh]:"REINHARD_TONE_MAPPING",[Xh]:"CINEON_TONE_MAPPING",[Yh]:"ACES_FILMIC_TONE_MAPPING",[Zh]:"AGX_TONE_MAPPING",[Kh]:"NEUTRAL_TONE_MAPPING",[$h]:"CUSTOM_TONE_MAPPING"};function Kx(i,t,e,n,s,r){let a=new wn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ye;h.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let u=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Wt(h,u),d=new Gi(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,M=[],_=!1,E=performance.now();this.setSize=function(S,y){a.setSize(S,y),o!==null&&o.setSize(S,y),l!==null&&l.setSize(S,y);for(let w=0;w<M.length;w++){let P=M[w];P.setSize&&P.setSize(S,y)}},this.setEffects=function(S){M=S,_=M.length>0&&M[0].isRenderPass===!0;let y=a.width,w=a.height;M.length>0&&o===null&&(o=new wn(y,w,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(y,w,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&M.some(b=>b.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new ui(y,w),r===!0&&(c.format=Ci,c.type=Ls)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let b=0;b<M.length;b++){let R=M[b];R.setSize&&R.setSize(y,w),P&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,y){if(m||S.toneMapping===Jn&&M.length===0)return!1;if(v=y,y!==null){let w=y.width,P=y.height;(a.width!==w||a.height!==P)&&this.setSize(w,P)}return _===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Jn,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=g,m=!0;let y=performance.now(),w=(y-E)/1e3;E=y;let P=a,b=o;for(let R=0;R<M.length;R++){let I=M[R];I.enabled!==!1&&(I.render(S,b,P,w),I.needsSwap!==!1&&(P=b,b=b===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},xe.getTransfer(p)===Ee&&(u.defines.SRGB_TRANSFER="");let R=Zx[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(v),S.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var lp=new Ln,cp=new ui(1,1),hp=new oa(1),up=new rr,fp=new Zo,dp=new ra,Hd=[],Gd=[],Vd=new Float32Array(16),Wd=new Float32Array(9),qd=new Float32Array(4);function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hd[s];if(r===void 0&&(r=new Float32Array(s),Hd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function lc(i,t){let e=Gd[t];e===void 0&&(e=new Int32Array(t),Gd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function ey(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;qd.set(n),i.uniformMatrix2fv(this.addr,!1,qd),rn(e,n)}}function ny(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Wd.set(n),i.uniformMatrix3fv(this.addr,!1,Wd),rn(e,n)}}function iy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Vd.set(n),i.uniformMatrix4fv(this.addr,!1,Vd),rn(e,n)}}function sy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function ly(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function cc(i){return i.version===0&&(i.compareFunction=lu,i.needsUpdate=!0),i}function fy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cc(cp):r=lp,e.setTexture2D(t||r,s)}function dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||fp,s)}function py(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cc(hp):r=dp,e.setTextureCube(t||r,s)}function my(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||up,s)}function gy(i){switch(i){case 5126:return Jx;case 35664:return jx;case 35665:return Qx;case 35666:return ty;case 35674:return ey;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return ay;case 35669:case 35673:return oy;case 5125:return ly;case 36294:return cy;case 36295:return hy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return fy;case 35679:case 36299:case 36307:return dy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}function xy(i,t){i.uniform1fv(this.addr,t)}function yy(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function vy(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function _y(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function My(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function by(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sy(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wy(i,t){i.uniform1iv(this.addr,t)}function Ey(i,t){i.uniform2iv(this.addr,t)}function Ty(i,t){i.uniform3iv(this.addr,t)}function Ay(i,t){i.uniform4iv(this.addr,t)}function Ry(i,t){i.uniform1uiv(this.addr,t)}function Cy(i,t){i.uniform2uiv(this.addr,t)}function Iy(i,t){i.uniform3uiv(this.addr,t)}function Py(i,t){i.uniform4uiv(this.addr,t)}function Ly(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=cc(cp):a=lp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Dy(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||fp,r[a])}function Ny(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=cc(hp):a=dp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Uy(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||up,r[a])}function zy(i){switch(i){case 5126:return xy;case 35664:return yy;case 35665:return vy;case 35666:return _y;case 35674:return My;case 35675:return by;case 35676:return Sy;case 5124:case 35670:return wy;case 35667:case 35671:return Ey;case 35668:case 35672:return Ty;case 35669:case 35673:return Ay;case 5125:return Ry;case 36294:return Cy;case 36295:return Iy;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Ly;case 35679:case 36299:case 36307:return Dy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return Uy}}var vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gy(e.type)}},_u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zy(e.type)}},Mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},gu=/(\w+)(\])?(\[|\.)?/g;function Xd(i,t){i.seq.push(t),i.map[t.id]=t}function Fy(i,t,e){let n=i.name,s=n.length;for(gu.lastIndex=0;;){let r=gu.exec(n),a=gu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xd(e,c===void 0?new vu(o,i,t):new _u(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Mu(o),Xd(e,u)),e=u}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Fy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Yd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ky=37297,Oy=0;function By(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var $d=new ee;function Hy(i){xe._getMatrix($d,xe.workingColorSpace,i);let t=`mat3( ${$d.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case Kr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+By(i.getShaderSource(t),o)}else return r}function Gy(i,t){let e=Hy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vy={[Wh]:"Linear",[qh]:"Reinhard",[Xh]:"Cineon",[Yh]:"ACESFilmic",[Zh]:"AgX",[Kh]:"Neutral",[$h]:"Custom"};function Wy(i,t){let e=Vy[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sc=new U;function qy(){xe.getLuminanceCoefficients(sc);let i=sc.x.toFixed(4),t=sc.y.toFixed(4),e=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function Yy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $y(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Oa(i){return i!==""}function Kd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zy=/^[ \t]*#include +<([\w\d./]+)>/gm;function bu(i){return i.replace(Zy,Ky)}function Ky(i,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bu(e)}var Jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(i){return i.replace(Jy,jy)}function jy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Qy={[Cs]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function tv(i){return Qy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ev={[os]:"ENVMAP_MODE_REFRACTION"};function nv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ev[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iv={[yl]:"ENVMAP_BLENDING_MULTIPLY",[fd]:"ENVMAP_BLENDING_MIX",[dd]:"ENVMAP_BLENDING_ADD"};function sv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":iv[i.combine]||"ENVMAP_BLENDING_NONE"}function rv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=tv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nv(e),u=sv(e),f=Xy(e),d=Yy(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oa).join(`
`),m.length>0&&(m+=`
`)):(x=[Qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),m=[Qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?ie.tonemapping_pars_fragment:"",e.toneMapping!==Jn?Wy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Gy("linearToOutputTexel",e.outputColorSpace),qy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),a=bu(a),a=Kd(a,e),a=Jd(a,e),o=bu(o),o=Kd(o,e),o=Jd(o,e),a=jd(a),o=jd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===br?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===br?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,M=g+m+o,_=Yd(s,s.VERTEX_SHADER,v),E=Yd(s,s.FRAGMENT_SHADER,M);s.attachShader(p,_),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(b){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(_)||"",N=s.getShaderInfoLog(E)||"",C=R.trim(),D=I.trim(),F=N.trim(),k=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,E);else{let G=Zd(s,_,"vertex"),$=Zd(s,E,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+C+`
`+G+`
`+$)}else C!==""?qt("WebGLProgram: Program Info Log:",C):(D===""||F==="")&&(H=!1);H&&(b.diagnostics={runnable:k,programLog:C,vertexShader:{log:D,prefix:x},fragmentShader:{log:F,prefix:m}})}s.deleteShader(_),s.deleteShader(E),y=new Sr(s,p),w=$y(s,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,ky)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Oy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=E,this}var av=0,Su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wu(t),e.set(t,n)),n}},wu=class{constructor(t){this.id=av++,this.code=t,this.usedTimes=0}};function ov(i){return i===ls||i===Na||i===Ua}function lv(i,t,e,n,s,r){let a=new Qr,o=new Su,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,w,P,b,R,I){let N=b.fog,C=R.geometry,D=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?b.environment:null,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=t.get(y.envMap||D,F),H=f[y.type],G=n.precision;y.precision!==null&&(G=n.getMaxPrecision(y.precision),G!==y.precision&&qt("WebGLProgram.getParameters:",y.precision,"not supported, using",G,"instead."));let $=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,nt=$!==void 0?$.length:0,at=0;C.morphAttributes.position!==void 0&&(at=1),C.morphAttributes.normal!==void 0&&(at=2),C.morphAttributes.color!==void 0&&(at=3);let _t,Y,lt,Tt;if(H){let St=Pi[H];_t=St.vertexShader,Y=St.fragmentShader}else{_t=y.vertexShader,Y=y.fragmentShader;let St=o.getVertexShaderStage(y),ae=o.getFragmentShaderStage(y);o.update(y,St,ae),lt=St.id,Tt=ae.id}let Ut=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),zt=R.isInstancedMesh===!0,Re=R.isBatchedMesh===!0,Vt=!!y.map,Ft=!!y.matcap,ne=!!k,j=ne&&k.isPMREMTexture===!0,ut=!!y.aoMap,ct=!!y.lightMap,It=!!y.bumpMap&&y.wireframe===!1,vt=!!y.normalMap,se=!!y.displacementMap,Bt=!!y.emissiveMap,ce=!!y.metalnessMap,me=!!y.roughnessMap,be=y.anisotropy>0,B=y.clearcoat>0,Ze=y.diffuseRoughness>0,he=y.dispersion>0,Ce=y.retroreflectivity>0,ft=y.iridescence>0,qe=y.sheen>0,Xt=y.transmission>0,te=be&&!!y.anisotropyMap,L=B&&!!y.clearcoatMap,T=B&&!!y.clearcoatNormalMap,V=B&&!!y.clearcoatRoughnessMap,it=Ze&&!!y.diffuseRoughnessMap,Q=ft&&!!y.iridescenceMap,dt=ft&&!!y.iridescenceThicknessMap,gt=qe&&!!y.sheenColorMap,K=qe&&!!y.sheenRoughnessMap,J=!!y.specularMap,pt=!!y.specularColorMap,Pt=!!y.specularIntensityMap,z=Xt&&!!y.transmissionMap,Z=Xt&&!!y.thicknessMap,st=!!y.gradientMap,ot=!!y.alphaMap,Mt=y.alphaTest>0,bt=!!y.alphaHash,Jt=!!y.extensions,rt=Jn;y.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(rt=i.toneMapping);let re=j?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ot={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:_t,fragmentShader:Y,defines:y.defines,customVertexShaderID:lt,customFragmentShaderID:Tt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:G,batching:Re,batchingColor:Re&&R._colorsTexture!==null,instancing:zt,instancingColor:zt&&R.instanceColor!==null,instancingMorph:zt&&R.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Vt,matcap:Ft,envMap:ne,envMapMode:ne&&k.mapping,envMapPMREM:j,envMapMaxLod:j?re.length-1:null,envMapSize:j?re[0].width:null,aoMap:ut,lightMap:ct,bumpMap:It,normalMap:vt,displacementMap:se,emissiveMap:Bt,normalMapObjectSpace:vt&&y.normalMapType===xd,normalMapTangentSpace:vt&&y.normalMapType===za,packedNormalMap:vt&&y.normalMapType===za&&ov(y.normalMap.format),metalnessMap:ce,roughnessMap:me,anisotropy:be,anisotropyMap:te,clearcoat:B,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:Ze,diffuseRoughnessMap:it,dispersion:he,retroreflection:Ce,iridescence:ft,iridescenceMap:Q,iridescenceThicknessMap:dt,sheen:qe,sheenColorMap:gt,sheenRoughnessMap:K,specularMap:J,specularColorMap:pt,specularIntensityMap:Pt,transmission:Xt,transmissionMap:z,thicknessMap:Z,gradientMap:st,opaque:y.transparent===!1&&y.blending===vr&&y.alphaToCoverage===!1,alphaMap:ot,alphaTest:Mt,alphaHash:bt,combine:y.combine,mapUv:Vt&&d(y.map.channel),aoMapUv:ut&&d(y.aoMap.channel),lightMapUv:ct&&d(y.lightMap.channel),bumpMapUv:It&&d(y.bumpMap.channel),normalMapUv:vt&&d(y.normalMap.channel),displacementMapUv:se&&d(y.displacementMap.channel),emissiveMapUv:Bt&&d(y.emissiveMap.channel),metalnessMapUv:ce&&d(y.metalnessMap.channel),roughnessMapUv:me&&d(y.roughnessMap.channel),anisotropyMapUv:te&&d(y.anisotropyMap.channel),clearcoatMapUv:L&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(y.sheenRoughnessMap.channel),specularMapUv:J&&d(y.specularMap.channel),specularColorMapUv:pt&&d(y.specularColorMap.channel),specularIntensityMapUv:Pt&&d(y.specularIntensityMap.channel),transmissionMapUv:z&&d(y.transmissionMap.channel),thicknessMapUv:Z&&d(y.thicknessMap.channel),alphaMapUv:ot&&d(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(vt||be),vertexNormals:!!C.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!C.attributes.uv&&(Vt||ot),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||C.attributes.normal===void 0&&vt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:at,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Vt&&y.map.isVideoTexture===!0&&xe.getTransfer(y.map.colorSpace)===Ee,decodeVideoTextureEmissive:Bt&&y.emissiveMap.isVideoTexture===!0&&xe.getTransfer(y.emissiveMap.colorSpace)===Ee,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ze,flipSided:y.side===gn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Jt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&y.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function x(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)w.push(P),w.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(w,y),g(w,y)),w.push(y.customProgramCacheKey),w.join()}function m(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function g(y,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let w=f[y.type],P;if(w){let b=Pi[w];P=Nd.clone(b.uniforms)}else P=y.uniforms;return P}function M(y,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new rv(i,w,y,s),c.push(P),h.set(w,P)),P}function _(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:S}}function cv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function hv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function tp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ep(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function l(f,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(f,d,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(f,d,p,x,m,g){let v=o(f,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||hv),n.length>1&&n.sort(d||tp),s.length>1&&s.sort(d||tp)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function uv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ep,i.set(n,[a])):s>=r.length?(a=new ep,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function fv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new mt};break;case"SpotLight":e={position:new U,direction:new U,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function dv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var pv=0;function mv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function gv(i){let t=new fv,e=dv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Yt,a=new Yt;function o(c){let h=0,u=0,f=0,d=0,p=0,x=0,m=0,g=0,v=0,M=0,_=0,E=0,S=0,y=0,w=0,P=0;c.sort(mv);for(let R=0,I=c.length;R<I;R++){let N=c[R],C=N.color,D=N.intensity,F=N.distance,k=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ls?k=N.shadow.map.texture:k=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=C.r*D,u+=C.g*D,f+=C.b*D;else if(N.isSunLight){let H=t.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let G=N.shadow,$=e.get(N);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=k;let nt=G.getViewportCount();for(let at=0;at<nt;at++)n.sunShadowMatrix[x+at]=G.getMatrix(at),n.sunShadowCascade[x+at]=G._cascadeData[at];x+=nt,p++}n.sun[d]=H,d++}else if(N.isDirectionalLight){let H=t.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let G=N.shadow,$=e.get(N);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=N.shadow.matrix,E++}n.directional[m]=H,m++}else if(N.isSpotLight){let H=t.get(N);H.position.setFromMatrixPosition(N.matrixWorld),H.color.copy(C).multiplyScalar(D),H.distance=F,H.coneCos=Math.cos(N.angle),H.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),H.decay=N.decay,n.spot[v]=H;let G=N.shadow;if(N.map&&(n.spotLightMap[w]=N.map,w++,G.updateMatrices(N),N.castShadow&&P++),n.spotLightMatrix[v]=G.matrix,N.castShadow){let $=e.get(N);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=k,y++}v++}else if(N.isRectAreaLight){let H=t.get(N);H.color.copy(C).multiplyScalar(D),H.halfWidth.set(N.width*.5,0,0),H.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=H,M++}else if(N.isPointLight){let H=t.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),H.distance=N.distance,H.decay=N.decay,N.castShadow){let G=N.shadow,$=e.get(N);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,$.shadowCameraNear=G.camera.near,$.shadowCameraFar=G.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=N.shadow.matrix,S++}n.point[g]=H,g++}else if(N.isHemisphereLight){let H=t.get(N);H.skyColor.copy(N.color).multiplyScalar(D),H.groundColor.copy(N.groundColor).multiplyScalar(D),n.hemi[_]=H,_++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let b=n.hash;(b.sunLength!==d||b.directionalLength!==m||b.pointLength!==g||b.spotLength!==v||b.rectAreaLength!==M||b.hemiLength!==_||b.numSunShadows!==p||b.numDirectionalShadows!==E||b.numPointShadows!==S||b.numSpotShadows!==y||b.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,b.sunLength=d,b.directionalLength=m,b.pointLength=g,b.spotLength=v,b.rectAreaLength=M,b.hemiLength=_,b.numSunShadows=p,b.numDirectionalShadows=E,b.numPointShadows=S,b.numSpotShadows=y,b.numSpotMaps=w,n.version=pv++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let _=c[v];if(_.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(_.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function np(i){let t=new gv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new np(i),t.set(s,[o])):r>=a.length?(o=new np(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
}`,_v=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Mv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ip=new Yt,ka=new U,xu=new U;function bv(i,t,e){let n=new es,s=new et,r=new et,a=new _e,o=new mr,l=new sl,c={},h=e.maxTextureSize,u={[Ri]:gn,[gn]:Ri,[ze]:ze},f=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:yv,fragmentShader:vv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ye;p.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Wt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cs;let g=this.type;this.render=function(S,y,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Zf&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cs);let P=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Is),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=g!==this.type;N&&y.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(D=>D.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,D=S.length;C<D;C++){let F=S[C],k=F.shadow;if(k===void 0){qt("WebGLShadowMap:",F,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let H=k.getFrameExtents();s.multiply(H),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,k.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===yr){if(F.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new wn(s.x,s.y,{format:ls,type:Vn,minFilter:je,magFilter:je,generateMipmaps:!1}),k.map.texture.name=F.name+".shadowMap",k.map.depthTexture=new ui(s.x,s.y,cn),k.map.depthTexture.name=F.name+".shadowMapDepth",k.map.depthTexture.format=vi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Be,k.map.depthTexture.magFilter=Be}else F.isPointLight?(k.map=new Ba(s.x),k.map.depthTexture=new oa(s.x,Gn)):(k.map=new wn(s.x,s.y),k.map.depthTexture=new ui(s.x,s.y,Gn)),k.map.depthTexture.name=F.name+".shadowMap",k.map.depthTexture.format=vi,this.type===Cs?(k.map.depthTexture.compareFunction=G?ou:au,k.map.depthTexture.minFilter=je,k.map.depthTexture.magFilter=je):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Be,k.map.depthTexture.magFilter=Be);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let $=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();F.isPointLight!==!0&&k.updateMatrices(F,w);let nt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let at=0;at<$;at++){let _t=k.getCamera(at);if(F.isPointLight){let Y=k.camera,lt=k.matrix,Tt=F.distance||Y.far;Tt!==Y.far&&(Y.far=Tt,Y.updateProjectionMatrix()),ka.setFromMatrixPosition(F.matrixWorld),Y.position.copy(ka),xu.copy(Y.position),xu.add(_v[at]),Y.up.copy(Mv[at]),Y.lookAt(xu),Y.updateMatrixWorld(),lt.makeTranslation(-ka.x,-ka.y,-ka.z),ip.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(ip,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,at),i.clear();else{at===0&&(i.setRenderTarget(k.map),i.clear());let Y=k.getViewport(at);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),I.viewport(a)}n=k.getFrustum(at),_(y,w,_t,F,nt,this.type)}k.isPointLightShadow!==!0&&this.type===yr&&v(k,w),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,b,R)};function v(S,y){let w=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new wn(s.x,s.y,{format:ls,type:Vn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(y,null,w,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(y,null,w,d,x,null)}function M(S,y,w,P){let b=null,R=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)b=R;else if(b=w.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let I=b.uuid,N=y.uuid,C=c[I];C===void 0&&(C={},c[I]=C);let D=C[N];D===void 0&&(D=b.clone(),C[N]=D,y.addEventListener("dispose",E)),b=D}if(b.visible=y.visible,b.wireframe=y.wireframe,P===yr?b.side=y.shadowSide!==null?y.shadowSide:y.side:b.side=y.shadowSide!==null?y.shadowSide:u[y.side],b.alphaMap=y.alphaMap,b.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,b.map=y.map,b.clipShadows=y.clipShadows,b.clippingPlanes=y.clippingPlanes,b.clipIntersection=y.clipIntersection,b.displacementMap=y.displacementMap,b.displacementScale=y.displacementScale,b.displacementBias=y.displacementBias,b.wireframeLinewidth=y.wireframeLinewidth,b.linewidth=y.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=i.properties.get(b);I.light=w}return b}function _(S,y,w,P,b,R){if(S.visible===!1)return;if(S.layers.test(b)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===yr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let C=t.update(S),D=S.material;if(Array.isArray(D)){let F=C.groups;for(let k=0,H=F.length;k<H;k++){let G=F[k],$=D[G.materialIndex];if($&&$.visible){let nt=M(S,$,P,R);S.onBeforeShadow(i,S,y,w,C,nt,G),i.renderBufferDirect(w,null,C,nt,S,G),S.onAfterShadow(i,S,y,w,C,nt,G)}}}else if(D.visible){let F=M(S,D,P,R);S.onBeforeShadow(i,S,y,w,C,F,null),i.renderBufferDirect(w,null,C,F,S,null),S.onAfterShadow(i,S,y,w,C,F,null)}}let N=S.children;for(let C=0,D=N.length;C<D;C++)_(N[C],y,w,P,b,R)}function E(S){S.target.removeEventListener("dispose",E);for(let w in c){let P=c[w],b=S.target.uuid;b in P&&(P[b].dispose(),delete P[b])}}}function Sv(i,t){function e(){let z=!1,Z=new _e,st=null,ot=new _e(0,0,0,0);return{setMask:function(Mt){st!==Mt&&!z&&(i.colorMask(Mt,Mt,Mt,Mt),st=Mt)},setLocked:function(Mt){z=Mt},setClear:function(Mt,bt,Jt,rt,re){re===!0&&(Mt*=rt,bt*=rt,Jt*=rt),Z.set(Mt,bt,Jt,rt),ot.equals(Z)===!1&&(i.clearColor(Mt,bt,Jt,rt),ot.copy(Z))},reset:function(){z=!1,st=null,ot.set(-1,0,0,0)}}}function n(){let z=!1,Z=!1,st=null,ot=null,Mt=null;return{setReversed:function(bt){if(Z!==bt){let Jt=t.get("EXT_clip_control");bt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),Z=bt;let rt=Mt;Mt=null,this.setClear(rt)}},getReversed:function(){return Z},setTest:function(bt){bt?ht(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(bt){st!==bt&&!z&&(i.depthMask(bt),st=bt)},setFunc:function(bt){if(Z&&(bt=Rd[bt]),ot!==bt){switch(bt){case Fo:i.depthFunc(i.NEVER);break;case ko:i.depthFunc(i.ALWAYS);break;case Oo:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case Ho:i.depthFunc(i.GEQUAL);break;case Go:i.depthFunc(i.GREATER);break;case Vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=bt}},setLocked:function(bt){z=bt},setClear:function(bt){Mt!==bt&&(Mt=bt,Z&&(bt=1-bt),i.clearDepth(bt))},reset:function(){z=!1,st=null,ot=null,Mt=null,Z=!1}}}function s(){let z=!1,Z=null,st=null,ot=null,Mt=null,bt=null,Jt=null,rt=null,re=null;return{setTest:function(Ot){z||(Ot?ht(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Ot){Z!==Ot&&!z&&(i.stencilMask(Ot),Z=Ot)},setFunc:function(Ot,St,ae){(st!==Ot||ot!==St||Mt!==ae)&&(i.stencilFunc(Ot,St,ae),st=Ot,ot=St,Mt=ae)},setOp:function(Ot,St,ae){(bt!==Ot||Jt!==St||rt!==ae)&&(i.stencilOp(Ot,St,ae),bt=Ot,Jt=St,rt=ae)},setLocked:function(Ot){z=Ot},setClear:function(Ot){re!==Ot&&(i.clearStencil(Ot),re=Ot)},reset:function(){z=!1,Z=null,st=null,ot=null,Mt=null,bt=null,Jt=null,rt=null,re=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,E=null,S=null,y=null,w=new mt(0,0,0),P=0,b=!1,R=null,I=null,N=null,C=null,D=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,H=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=H>=2);let $=null,nt={},at=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),Y=new _e().fromArray(at),lt=new _e().fromArray(_t);function Tt(z,Z,st,ot){let Mt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(z,bt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<st;Jt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(Z+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return bt}let Ut={};Ut[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(er),vt(!1),se(Bh),ht(i.CULL_FACE),ct(Is);function ht(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function zt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Re(z,Z){return z===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Z&&f[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),f[i.DRAW_FRAMEBUFFER]=Z,f[i.READ_FRAMEBUFFER]=Z,!0):f[z]===Z?!1:(i.bindFramebuffer(z,Z),f[z]=Z,!0)}function Vt(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),f[z]||null}function Ft(z,Z){let st=p,ot=!1;if(z){st=d.get(Z),st===void 0&&(st=[],d.set(Z,st));let Mt=z.textures;if(st.length!==Mt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Jt=Mt.length;bt<Jt;bt++)st[bt]=i.COLOR_ATTACHMENT0+bt;st.length=Mt.length,ot=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ot=!0);ot&&i.drawBuffers(st)}function ne(z){return x!==z?(i.useProgram(z),x=z,!0):!1}let j={[Ps]:i.FUNC_ADD,[Kf]:i.FUNC_SUBTRACT,[Jf]:i.FUNC_REVERSE_SUBTRACT};j[jf]=i.MIN,j[Qf]=i.MAX;let ut={[td]:i.ZERO,[xl]:i.ONE,[ed]:i.SRC_COLOR,[Vh]:i.SRC_ALPHA,[od]:i.SRC_ALPHA_SATURATE,[rd]:i.DST_COLOR,[id]:i.DST_ALPHA,[nd]:i.ONE_MINUS_SRC_COLOR,[Aa]:i.ONE_MINUS_SRC_ALPHA,[ad]:i.ONE_MINUS_DST_COLOR,[sd]:i.ONE_MINUS_DST_ALPHA,[ld]:i.CONSTANT_COLOR,[cd]:i.ONE_MINUS_CONSTANT_COLOR,[hd]:i.CONSTANT_ALPHA,[ud]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(z,Z,st,ot,Mt,bt,Jt,rt,re,Ot){if(z===Is){m===!0&&(zt(i.BLEND),m=!1);return}if(m===!1&&(ht(i.BLEND),m=!0),z!==gl){if(z!==g||Ot!==b){if((v!==Ps||E!==Ps)&&(i.blendEquation(i.FUNC_ADD),v=Ps,E=Ps),Ot)switch(z){case vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case as:i.blendFunc(i.ONE,i.ONE);break;case Hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",z);break}else switch(z){case vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hh:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gh:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",z);break}M=null,_=null,S=null,y=null,w.set(0,0,0),P=0,g=z,b=Ot}return}Mt=Mt||Z,bt=bt||st,Jt=Jt||ot,(Z!==v||Mt!==E)&&(i.blendEquationSeparate(j[Z],j[Mt]),v=Z,E=Mt),(st!==M||ot!==_||bt!==S||Jt!==y)&&(i.blendFuncSeparate(ut[st],ut[ot],ut[bt],ut[Jt]),M=st,_=ot,S=bt,y=Jt),(rt.equals(w)===!1||re!==P)&&(i.blendColor(rt.r,rt.g,rt.b,re),w.copy(rt),P=re),g=z,b=!1}function It(z,Z){z.side===ze?zt(i.CULL_FACE):ht(i.CULL_FACE);let st=z.side===gn;Z&&(st=!st),vt(st),z.blending===vr&&z.transparent===!1?ct(Is):ct(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let ot=z.stencilWrite;o.setTest(ot),ot&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ce(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(z){R!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),R=z)}function se(z){z!==Yf?(ht(i.CULL_FACE),z!==I&&(z===Bh?i.cullFace(i.BACK):z===$f?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),I=z}function Bt(z){z!==N&&(k&&i.lineWidth(z),N=z)}function ce(z,Z,st){z?(ht(i.POLYGON_OFFSET_FILL),(C!==Z||D!==st)&&(C=Z,D=st,a.getReversed()&&(Z=-Z,st=-st),i.polygonOffset(Z,st))):zt(i.POLYGON_OFFSET_FILL)}function me(z){z?ht(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function be(z){z===void 0&&(z=i.TEXTURE0+F-1),$!==z&&(i.activeTexture(z),$=z)}function B(z,Z,st){st===void 0&&($===null?st=i.TEXTURE0+F-1:st=$);let ot=nt[st];ot===void 0&&(ot={type:void 0,texture:void 0},nt[st]=ot),(ot.type!==z||ot.texture!==Z)&&($!==st&&(i.activeTexture(st),$=st),i.bindTexture(z,Z||Ut[z]),ot.type=z,ot.texture=Z)}function Ze(){let z=nt[$];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function he(){try{i.compressedTexImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function Ce(){try{i.compressedTexImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function ft(){try{i.texSubImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function qe(){try{i.texSubImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function L(){try{i.texStorage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function T(){try{i.texStorage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function V(){try{i.texImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function it(){try{i.texImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function Q(z){return u[z]!==void 0?u[z]:i.getParameter(z)}function dt(z,Z){u[z]!==Z&&(i.pixelStorei(z,Z),u[z]=Z)}function gt(z){Y.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Y.copy(z))}function K(z){lt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),lt.copy(z))}function J(z,Z){let st=c.get(Z);st===void 0&&(st=new WeakMap,c.set(Z,st));let ot=st.get(z);ot===void 0&&(ot=i.getUniformBlockIndex(Z,z.name),i.uniformBlockBinding(Z,ot,ot),st.set(z,ot))}function pt(z,Z,st){let Mt=c.get(Z).get(z);l[Mt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,st),l[Mt]=st)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,nt={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,E=null,S=null,y=null,w=new mt(0,0,0),P=0,b=!1,R=null,I=null,N=null,C=null,D=null,Y.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:zt,bindFramebuffer:Re,getBoundFramebuffer:Vt,drawBuffers:Ft,useProgram:ne,setBlending:ct,setMaterial:It,setFlipSided:vt,setCullFace:se,setLineWidth:Bt,setPolygonOffset:ce,setScissorTest:me,activeTexture:be,bindTexture:B,unbindTexture:Ze,compressedTexImage2D:he,compressedTexImage3D:Ce,texImage2D:V,texImage3D:it,pixelStorei:dt,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:pt,texStorage2D:L,texStorage3D:T,texSubImage2D:ft,texSubImage3D:qe,compressedTexSubImage2D:Xt,compressedTexSubImage3D:te,scissor:gt,viewport:K,reset:Pt}}function wv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return m?new OffscreenCanvas(L,T):Jr("canvas")}function v(L,T,V){let it=1,Q=te(L);if((Q.width>V||Q.height>V)&&(it=V/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let dt=Math.floor(it*Q.width),gt=Math.floor(it*Q.height);f===void 0&&(f=g(dt,gt));let K=T?g(dt,gt):f;return K.width=dt,K.height=gt,K.getContext("2d").drawImage(L,0,0,dt,gt),qt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+dt+"x"+gt+")."),K}else return"data"in L&&qt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function M(L){return L.type===cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function _(L){i.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,T,V,it,Q,dt=!1){if(L!==null){if(i[L]!==void 0)return i[L];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let gt;it&&(gt=t.get("EXT_texture_norm16"),gt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===i.RED&&(V===i.FLOAT&&(K=i.R32F),V===i.HALF_FLOAT&&(K=i.R16F),V===i.UNSIGNED_BYTE&&(K=i.R8),V===i.UNSIGNED_SHORT&&gt&&(K=gt.R16_EXT),V===i.SHORT&&gt&&(K=gt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.R8UI),V===i.UNSIGNED_SHORT&&(K=i.R16UI),V===i.UNSIGNED_INT&&(K=i.R32UI),V===i.BYTE&&(K=i.R8I),V===i.SHORT&&(K=i.R16I),V===i.INT&&(K=i.R32I)),T===i.RG&&(V===i.FLOAT&&(K=i.RG32F),V===i.HALF_FLOAT&&(K=i.RG16F),V===i.UNSIGNED_BYTE&&(K=i.RG8),V===i.UNSIGNED_SHORT&&gt&&(K=gt.RG16_EXT),V===i.SHORT&&gt&&(K=gt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RG8UI),V===i.UNSIGNED_SHORT&&(K=i.RG16UI),V===i.UNSIGNED_INT&&(K=i.RG32UI),V===i.BYTE&&(K=i.RG8I),V===i.SHORT&&(K=i.RG16I),V===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGB8UI),V===i.UNSIGNED_SHORT&&(K=i.RGB16UI),V===i.UNSIGNED_INT&&(K=i.RGB32UI),V===i.BYTE&&(K=i.RGB8I),V===i.SHORT&&(K=i.RGB16I),V===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),V===i.UNSIGNED_INT&&(K=i.RGBA32UI),V===i.BYTE&&(K=i.RGBA8I),V===i.SHORT&&(K=i.RGBA16I),V===i.INT&&(K=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_SHORT&&gt&&(K=gt.RGB16_EXT),V===i.SHORT&&gt&&(K=gt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),T===i.RGBA){let J=dt?Kr:xe.getTransfer(Q);V===i.FLOAT&&(K=i.RGBA32F),V===i.HALF_FLOAT&&(K=i.RGBA16F),V===i.UNSIGNED_BYTE&&(K=J===Ee?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&gt&&(K=gt.RGBA16_EXT),V===i.SHORT&&gt&&(K=gt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(L,T){let V;return L?T===null||T===Gn||T===Ls?V=i.DEPTH24_STENCIL8:T===cn?V=i.DEPTH32F_STENCIL8:T===_r&&(V=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Gn||T===Ls?V=i.DEPTH_COMPONENT24:T===cn?V=i.DEPTH_COMPONENT32F:T===_r&&(V=i.DEPTH_COMPONENT16),V}function w(L,T){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==Be&&L.minFilter!==je?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function P(L){let T=new WeakRef(L);n.get(L).__ref=T,p.add(T),x.register(L,T,T)}function b(L){let T=n.get(L).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function R(L){N(L.target)}function I(L){C(L.target)}function N(L){L.removeEventListener("dispose",R),b(L),F(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function C(L){L.removeEventListener("dispose",I),b(L),H(L)}function D(){for(let L of p){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):N(T))}p.clear(),u.clear()}function F(L){let T=n.get(L);if(T.__webglInit===void 0)return;let V=L.source,it=d.get(V);if(it){let Q=it[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(L),Object.keys(it).length===0&&d.delete(V)}n.remove(L)}function k(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let V=L.source,it=d.get(V);delete it[T.__cacheKey],a.memory.textures--}function H(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=L.depthTexture;if(V&&V.renderTarget===L&&N(V),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let dt=0;dt<T.__webglFramebuffer[Q].length;dt++)i.deleteFramebuffer(T.__webglFramebuffer[Q][dt]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let it=L.textures;for(let Q=0,dt=it.length;Q<dt;Q++){let gt=n.get(it[Q]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(it[Q])}n.remove(L)}let G=0;function $(){G=0}function nt(){return G}function at(L){G=L}function _t(){let L=G;return L>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,L}function Y(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function lt(L,T){let V=n.get(L);if(L.isVideoTexture&&qe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){let it=L.image;if(it===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(V,L,T);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function Tt(L,T){let V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ct(V,L,T);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function Ut(L,T){let V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ct(V,L,T);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function ht(L,T){let V=n.get(L);if(L.version>0&&V.__version!==L.version){It(V,L,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let zt={[bs]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[Wo]:i.MIRRORED_REPEAT},Re={[Be]:i.NEAREST,[vl]:i.NEAREST_MIPMAP_NEAREST,[jh]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[md]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},Vt={[vd]:i.NEVER,[lu]:i.ALWAYS,[_d]:i.LESS,[au]:i.LEQUAL,[Md]:i.EQUAL,[ou]:i.GEQUAL,[bd]:i.GREATER,[Sd]:i.NOTEQUAL};function Ft(L,T){let V=T.magFilter,it=T.minFilter;if(T.type===cn&&T.format!==vi&&T.format!==Ci&&t.has("OES_texture_float_linear")===!1&&((V!==Be||it!==Be&&it!==vl)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Be,it=it!==Be&&it!==je&&T.mipmaps.length>0?vl:Be),i.texParameteri(L,i.TEXTURE_WRAP_S,zt[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,zt[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,zt[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Re[V]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Re[it]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Vt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Be||T.minFilter!==jh&&T.minFilter!==Wi||T.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ne(L,T){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",R),P(T));let it=T.source,Q=d.get(it);Q===void 0&&(Q={},d.set(it,Q));let dt=Y(T);if(dt!==L.__cacheKey){Q[dt]===void 0&&(Q[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[dt].usedTimes++;let gt=Q[L.__cacheKey];gt!==void 0&&(Q[L.__cacheKey].usedTimes--,gt.usedTimes===0&&k(T)),L.__cacheKey=dt,L.__webglTexture=Q[dt].texture}return V}function j(L,T,V){return Math.floor(Math.floor(L/V)/T)}function ut(L,T,V,it){let dt=L.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,it,T.data);else{dt.sort((Pt,z)=>Pt.start-z.start);let gt=0;for(let Pt=1;Pt<dt.length;Pt++){let z=dt[gt],Z=dt[Pt],st=z.start+z.count,ot=j(Z.start,T.width,4),Mt=j(z.start,T.width,4);Z.start<=st+1&&ot===Mt&&j(Z.start+Z.count-1,T.width,4)===ot?z.count=Math.max(z.count,Z.start+Z.count-z.start):(++gt,dt[gt]=Z)}dt.length=gt+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Pt=0,z=dt.length;Pt<z;Pt++){let Z=dt[Pt],st=Math.floor(Z.start/4),ot=Math.ceil(Z.count/4),Mt=st%T.width,bt=Math.floor(st/T.width),Jt=ot,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,Mt,bt,Jt,rt,V,it,T.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function ct(L,T,V){let it=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=i.TEXTURE_3D);let Q=ne(L,T),dt=T.source;e.bindTexture(it,L.__webglTexture,i.TEXTURE0+V);let gt=n.get(dt);if(dt.version!==gt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let rt=xe.getPrimaries(xe.workingColorSpace),re=T.colorSpace===fi?null:xe.getPrimaries(T.colorSpace),Ot=T.colorSpace===fi||rt===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let J=v(T.image,!1,s.maxTextureSize);J=Xt(T,J);let pt=r.convert(T.format,T.colorSpace),Pt=r.convert(T.type),z=S(T.internalFormat,pt,Pt,T.normalized,T.colorSpace,T.isVideoTexture);Ft(it,T);let Z,st=T.mipmaps,ot=T.isVideoTexture!==!0,Mt=gt.__version===void 0||Q===!0,bt=dt.dataReady,Jt=w(T,J);if(T.isDepthTexture)z=y(T.format===Ci,T.type),Mt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,z,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,z,J.width,J.height,0,pt,Pt,null));else if(T.isDataTexture)if(st.length>0){ot&&Mt&&e.texStorage2D(i.TEXTURE_2D,Jt,z,st[0].width,st[0].height);for(let rt=0,re=st.length;rt<re;rt++)Z=st[rt],ot?bt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Z.width,Z.height,pt,Pt,Z.data):e.texImage2D(i.TEXTURE_2D,rt,z,Z.width,Z.height,0,pt,Pt,Z.data);T.generateMipmaps=!1}else ot?(Mt&&e.texStorage2D(i.TEXTURE_2D,Jt,z,J.width,J.height),bt&&ut(T,J,pt,Pt)):e.texImage2D(i.TEXTURE_2D,0,z,J.width,J.height,0,pt,Pt,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ot&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,z,st[0].width,st[0].height,J.depth);for(let rt=0,re=st.length;rt<re;rt++)if(Z=st[rt],T.format!==Tn)if(pt!==null)if(ot){if(bt)if(T.layerUpdates.size>0){let Ot=mu(Z.width,Z.height,T.format,T.type);for(let St of T.layerUpdates){let ae=Z.data.subarray(St*Ot/Z.data.BYTES_PER_ELEMENT,(St+1)*Ot/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,St,Z.width,Z.height,1,pt,ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,J.depth,pt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,z,Z.width,Z.height,J.depth,0,Z.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,J.depth,pt,Pt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,z,Z.width,Z.height,J.depth,0,pt,Pt,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ot&&Mt&&e.texStorage2D(i.TEXTURE_2D,Jt,z,st[0].width,st[0].height);for(let rt=0,re=st.length;rt<re;rt++)Z=st[rt],T.format!==Tn?pt!==null?ot?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,Z.width,Z.height,pt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,z,Z.width,Z.height,0,Z.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?bt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Z.width,Z.height,pt,Pt,Z.data):e.texImage2D(i.TEXTURE_2D,rt,z,Z.width,Z.height,0,pt,Pt,Z.data)}else if(T.isDataArrayTexture)if(ot){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,z,J.width,J.height,J.depth),bt)if(T.layerUpdates.size>0){let rt=mu(J.width,J.height,T.format,T.type);for(let re of T.layerUpdates){let Ot=J.data.subarray(re*rt/J.data.BYTES_PER_ELEMENT,(re+1)*rt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,J.width,J.height,1,pt,Pt,Ot)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pt,Pt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,z,J.width,J.height,J.depth,0,pt,Pt,J.data);else if(T.isData3DTexture)ot?(Mt&&e.texStorage3D(i.TEXTURE_3D,Jt,z,J.width,J.height,J.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pt,Pt,J.data)):e.texImage3D(i.TEXTURE_3D,0,z,J.width,J.height,J.depth,0,pt,Pt,J.data);else if(T.isFramebufferTexture){if(Mt)if(ot)e.texStorage2D(i.TEXTURE_2D,Jt,z,J.width,J.height);else{let rt=J.width,re=J.height;for(let Ot=0;Ot<Jt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,z,rt,re,0,pt,Pt,null),rt>>=1,re>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==rt){rt.appendChild(J),u.add(T),rt.onpaint=ae=>{let Ke=ae.changedElements;for(let ii of u)Ke.includes(ii.image)&&(ii.needsUpdate=!0)},rt.requestPaint();return}let re;try{re=rt.getElementImageDefaultSize(J)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;rt.requestPaint();return}let Ot=Math.ceil(re.width),St=Math.ceil(re.height);if(Ot===0||St===0)return;(Mt||L.__width!==Ot||L.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ot,St,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Ot,L.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Ot,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(ot&&Mt){let rt=te(st[0]);e.texStorage2D(i.TEXTURE_2D,Jt,z,rt.width,rt.height)}for(let rt=0,re=st.length;rt<re;rt++)Z=st[rt],ot?bt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,pt,Pt,Z):e.texImage2D(i.TEXTURE_2D,rt,z,pt,Pt,Z);T.generateMipmaps=!1}else if(ot){if(Mt){let rt=te(J);e.texStorage2D(i.TEXTURE_2D,Jt,z,rt.width,rt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Pt,J)}else e.texImage2D(i.TEXTURE_2D,0,z,pt,Pt,J);M(T)&&T.mipmapsAutoUpdate===!0&&_(it),gt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function It(L,T,V){if(T.image.length!==6)return;let it=ne(L,T),Q=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+V);let dt=n.get(Q);if(Q.version!==dt.__version||it===!0){e.activeTexture(i.TEXTURE0+V);let gt=xe.getPrimaries(xe.workingColorSpace),K=T.colorSpace===fi?null:xe.getPrimaries(T.colorSpace),J=T.colorSpace===fi||gt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let pt=T.isCompressedTexture||T.image[0].isCompressedTexture,Pt=T.image[0]&&T.image[0].isDataTexture,z=[];for(let St=0;St<6;St++)!pt&&!Pt?z[St]=v(T.image[St],!0,s.maxCubemapSize):z[St]=Pt?T.image[St].image:T.image[St],z[St]=Xt(T,z[St]);let Z=z[0],st=r.convert(T.format,T.colorSpace),ot=r.convert(T.type),Mt=S(T.internalFormat,st,ot,T.normalized,T.colorSpace),bt=T.isVideoTexture!==!0,Jt=dt.__version===void 0||it===!0,rt=Q.dataReady,re=w(T,Z);Ft(i.TEXTURE_CUBE_MAP,T);let Ot;if(T.isDepthTexture){if(Mt=y(T.format===Ci,T.type),Jt)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,Z.width,Z.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,Z.width,Z.height,0,st,ot,null)}else if(pt){bt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,re,Mt,Z.width,Z.height);for(let St=0;St<6;St++){Ot=z[St].mipmaps;for(let ae=0;ae<Ot.length;ae++){let Ke=Ot[ae];T.format!==Tn?st!==null?bt?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ae,0,0,Ke.width,Ke.height,st,Ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ae,Mt,Ke.width,Ke.height,0,Ke.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ae,0,0,Ke.width,Ke.height,st,ot,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ae,Mt,Ke.width,Ke.height,0,st,ot,Ke.data)}}}else{if(Ot=T.mipmaps,bt&&Jt){Ot.length>0&&re++;let St=te(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,re,Mt,St.width,St.height)}for(let St=0;St<6;St++)if(Pt){bt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,z[St].width,z[St].height,st,ot,z[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,z[St].width,z[St].height,0,st,ot,z[St].data);for(let ae=0;ae<Ot.length;ae++){let ii=Ot[ae].image[St].image;bt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ae+1,0,0,ii.width,ii.height,st,ot,ii.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ae+1,Mt,ii.width,ii.height,0,st,ot,ii.data)}}else{bt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,st,ot,z[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,st,ot,z[St]);for(let ae=0;ae<Ot.length;ae++){let Ke=Ot[ae];bt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ae+1,0,0,st,ot,Ke.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ae+1,Mt,st,ot,Ke.image[St])}}}M(T)&&T.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),dt.__version=Q.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function vt(L,T,V,it,Q,dt){let gt=r.convert(V.format,V.colorSpace),K=r.convert(V.type),J=S(V.internalFormat,gt,K,V.normalized,V.colorSpace),pt=n.get(T),Pt=n.get(V);if(Pt.__renderTarget=T,!pt.__hasExternalTextures){let z=Math.max(1,T.width>>dt),Z=Math.max(1,T.height>>dt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,dt,J,z,Z,T.depth,0,gt,K,null):e.texImage2D(Q,dt,J,z,Z,0,gt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),ft(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,Q,Pt.__webglTexture,0,Ce(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,Q,Pt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(L,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let it=T.depthTexture,Q=it&&it.isDepthTexture?it.type:null,dt=y(T.stencilBuffer,Q),gt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(T),dt,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(T),dt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,dt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,L)}else{let it=T.textures;for(let Q=0;Q<it.length;Q++){let dt=it[Q],gt=r.convert(dt.format,dt.colorSpace),K=r.convert(dt.type),J=S(dt.internalFormat,gt,K,dt.normalized,dt.colorSpace);ft(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(T),J,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(T),J,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,J,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(L,T,V){let it=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let dt=it?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||dt.width!==T.width||dt.height!==T.height)&&(dt.width=T.width,dt.height=T.height,T.depthTexture.needsUpdate=!0),it?ht(T.depthTexture,0):lt(T.depthTexture,0);let gt=Q.__webglTexture,K=Ce(T),J=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,pt=T.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===vi)ft(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,J,gt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,pt,J,gt,0);else if(T.depthTexture.format===Ci)ft(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,J,gt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,pt,J,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(L){let T=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let it=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),it){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=it}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let it=0;it<6;it++)Bt(T.__webglFramebuffer[it],L,it);else L.texture.mipmaps.length>0?Bt(T.__webglFramebuffer[0],L,0):Bt(T.__webglFramebuffer,L,0);else if(V){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]===void 0)T.__webglDepthbuffer[it]=i.createRenderbuffer(),se(T.__webglDepthbuffer[it],L,!1);else{let Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,dt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),se(T.__webglDepthbuffer,L,!1);else{let Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(L,T,V){let it=n.get(L);T!==void 0&&vt(it.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ce(L)}function be(L){let T=L.texture,V=n.get(L),it=n.get(T);L.addEventListener("dispose",I),P(L);let Q=L.textures,dt=L.isWebGLCubeRenderTarget===!0,gt=Q.length>1;if(gt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=T.version,a.memory.textures++),dt){V.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){V.__webglFramebuffer[K]=[];for(let J=0;J<T.mipmaps.length;J++)V.__webglFramebuffer[K][J]=i.createFramebuffer()}else V.__webglFramebuffer[K]=i.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)V.__webglFramebuffer[K]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(gt)for(let K=0,J=Q.length;K<J;K++){let pt=n.get(Q[K]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&ft(L)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let J=Q[K];V.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[K]);let pt=r.convert(J.format,J.colorSpace),Pt=r.convert(J.type),z=S(J.internalFormat,pt,Pt,J.normalized,J.colorSpace,L.isXRRenderTarget===!0),Z=Ce(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,z,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,V.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),se(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)vt(V.__webglFramebuffer[K][J],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else vt(V.__webglFramebuffer[K],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);M(T)?_(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let K=0,J=Q.length;K<J;K++){let pt=Q[K],Pt=n.get(pt),z=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,Pt.__webglTexture),Ft(z,pt),vt(V.__webglFramebuffer,L,pt,i.COLOR_ATTACHMENT0+K,z,0),M(pt)&&_(z)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(K=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,it.__webglTexture),Ft(K,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)vt(V.__webglFramebuffer[J],L,T,i.COLOR_ATTACHMENT0,K,J);else vt(V.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,K,0);M(T)?_(K):T.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&ce(L)}function B(L){let T=L.textures;for(let V=0,it=T.length;V<it;V++){let Q=T[V];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let dt=E(L),gt=n.get(Q).__webglTexture;e.bindTexture(dt,gt),_(dt),e.unbindTexture()}}}let Ze=[];function he(L){if(L.samples>0){if(ft(L)===!1){let T=L.textures,V=L.width,it=L.height,Q=i.COLOR_BUFFER_BIT,dt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(L),K=T.length>1;if(K)for(let pt=0;pt<T.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let pt=0;pt<T.length;pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let Pt=n.get(T[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,V,it,0,0,V,it,Q,i.NEAREST),l===!0&&(Ze.length=0,Ze.push(i.COLOR_ATTACHMENT0+pt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ze.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let pt=0;pt<T.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let Pt=n.get(T[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ce(L){return Math.min(s.maxSamples,L.samples)}function ft(L){let T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function qe(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Xt(L,T){let V=L.colorSpace,it=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Zr&&V!==fi&&(xe.getTransfer(V)===Ee?(it!==Tn||Q!==ln)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",V)),T}function te(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=_t,this.resetTextureUnits=$,this.getTextureUnits=nt,this.setTextureUnits=at,this.setTexture2D=lt,this.setTexture2DArray=Tt,this.setTexture3D=Ut,this.setTextureCube=ht,this.rebindTextures=me,this.setupRenderTarget=be,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ft,this.dispose=D}function Ev(i,t){function e(n,s=fi){let r,a=xe.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qh)return i.BYTE;if(n===tu)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===_l)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===Tn)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===Mr)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===wl)return i.RG_INTEGER;if(n===El)return i.RGBA_INTEGER;if(n===Ia||n===Pa||n===La||n===Da)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Na||n===Ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Pl)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Na)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zl||n===Fl||n===kl||n===Ol||n===Bl||n===Hl||n===Gl||n===Vl||n===Wl||n===ql||n===Xl||n===Yl||n===$l||n===Zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ol)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===Jl||n===jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Kl)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===tc||n===Ua||n===ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Av=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new la(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ue({vertexShader:Tv,fragmentShader:Av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tu=class extends _i{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Eu,g={},v=e.getContextAttributes(),M=null,_=null,E=[],S=[],y=new et,w=null,P=null,b=new Sn;b.viewport=new _e;let R=new Sn;R.viewport=new _e;let I=[b,R],N=new ml,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let lt=E[Y];return lt===void 0&&(lt=new ar,E[Y]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Y){let lt=E[Y];return lt===void 0&&(lt=new ar,E[Y]=lt),lt.getGripSpace()},this.getHand=function(Y){let lt=E[Y];return lt===void 0&&(lt=new ar,E[Y]=lt),lt.getHandSpace()};function F(Y){let lt=S.indexOf(Y.inputSource);if(lt===-1)return;let Tt=E[lt];Tt!==void 0&&(Tt.update(Y.inputSource,Y.frame,c||a),Tt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",H);for(let Y=0;Y<E.length;Y++){let lt=S[Y];lt!==null&&(S[Y]=null,E[Y].disconnect(lt))}C=null,D=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,_=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(y.width,y.height,!1),P!==null){let Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",k),s.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Ut=null,ht=null;v.depth&&(ht=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=v.stencil?Ci:vi,Ut=v.stencil?Ls:Gn);let zt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new wn(f.textureWidth,f.textureHeight,{format:Tn,type:ln,depthTexture:new ui(f.textureWidth,f.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Tt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new wn(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:ln,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Y){for(let lt=0;lt<Y.removed.length;lt++){let Tt=Y.removed[lt],Ut=S.indexOf(Tt);Ut>=0&&(S[Ut]=null,E[Ut].disconnect(Tt))}for(let lt=0;lt<Y.added.length;lt++){let Tt=Y.added[lt],Ut=S.indexOf(Tt);if(Ut===-1){for(let zt=0;zt<E.length;zt++)if(zt>=S.length){S.push(Tt),Ut=zt;break}else if(S[zt]===null){S[zt]=Tt,Ut=zt;break}if(Ut===-1)break}let ht=E[Ut];ht&&ht.connect(Tt)}}function G(Y,lt){lt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(lt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let lt=Y.near,Tt=Y.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),N.near=R.near=b.near=lt,N.far=R.far=b.far=Tt,(C!==N.near||D!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),C=N.near,D=N.far),N.layers.mask=Y.layers.mask|6,b.layers.mask=N.layers.mask&-5,R.layers.mask=N.layers.mask&-3;let Ut=Y.parent,ht=N.cameras;G(N,Ut);for(let zt=0;zt<ht.length;zt++)G(ht[zt],Ut);N.projectionMatrix.copy(b.projectionMatrix),N.projectionMatrixInverse.copy(b.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),$(Y,N,Ut)};function $(Y,lt,Tt){Tt===null?Y.matrix.copy(lt.matrixWorld):(Y.matrix.copy(Tt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(lt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(lt.projectionMatrix),Y.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Xo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Y){return g[Y]};let nt=null;function at(Y,lt){if(h=lt.getViewerPose(c||a),p=lt,h!==null){let Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Ut=!1;Tt.length!==N.cameras.length&&(N.cameras.length=0,Ut=!0);for(let Vt=0;Vt<Tt.length;Vt++){let Ft=Tt[Vt],ne=null;if(d!==null)ne=d.getViewport(Ft);else{let ut=u.getViewSubImage(f,Ft);ne=ut.viewport,Vt===0&&(t.setRenderTargetTextures(_,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(_))}let j=I[Vt];j===void 0&&(j=new Sn,j.layers.enable(Vt),j.viewport=new _e,I[Vt]=j),j.matrix.fromArray(Ft.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Ft.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ne.x,ne.y,ne.width,ne.height),Vt===0&&(N.matrix.copy(j.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ut===!0&&N.cameras.push(j)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Vt=u.getDepthInformation(Tt[0]);Vt&&Vt.isValid&&Vt.texture&&m.init(Vt,s.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Vt=0;Vt<Tt.length;Vt++){let Ft=Tt[Vt].camera;if(Ft){let ne=g[Ft];ne||(ne=new la,g[Ft]=ne);let j=u.getCameraImage(Ft);ne.sourceTexture=j}}}}for(let Tt=0;Tt<E.length;Tt++){let Ut=S[Tt],ht=E[Tt];Ut!==null&&ht!==void 0&&ht.update(Ut,lt,c||a)}nt&&nt(Y,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}let _t=new sp;_t.setAnimationLoop(at),this.setAnimationLoop=function(Y){nt=Y},this.dispose=function(){}}},Rv=new Yt,pp=new ee;pp.set(-1,0,0,0,1,0,0,0,1);function Cv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,fu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===gn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===gn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Iv(i,t,e,n){let s={},r={};function a(v,M){let _=M.program;n.uniformBlockBinding(v,_,s[v.id])}function o(v,M){let _=s[v.id];_===void 0&&(p(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(v,E);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let M=i.createBuffer(),_=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],_=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,y=_.length;S<y;S++){let w=_[S];if(Array.isArray(w))for(let P=0,b=w.length;P<b;P++)h(w[P],S,P,E);else h(w,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,_,E){if(f(v,M,_,E)===!0){let S=v.__offset,y=v.value;if(Array.isArray(y)){let w=0;for(let P=0;P<y.length;P++){let b=y[P],R=x(b,!0);u(b,v.__data,w),w+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function f(v,M,_,E){let S=v.value,y=M+"_"+_;if(Array.isArray(S)){E[y]===void 0&&(E[y]=[]);let w=E[y],P=!1;for(let b=0;b<S.length;b++)d(S[b],w,b)===!0&&(P=!0);return P}return d(S,E,y)}function d(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{let E=M[_];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let M=v.uniforms,_=0,E=16;for(let y=0,w=M.length;y<w;y++){let P=Array.isArray(M[y])?M[y]:[M[y]];for(let b=0,R=P.length;b<R;b++){let I=P[b],N=Array.isArray(I.value)?I.value:[I.value],C=Array.isArray(M[y])||Array.isArray(I.value),D=_;for(let k=0,H=N.length;k<H;k++){let G=N[k],$=x(G,C),nt=_%E,at=nt%$.boundary,_t=nt+at;_+=at,_t!==0&&E-_t<$.storage&&(_+=E-_t),k===0&&(D=_),_+=$.storage}let F=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new F((_-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}let S=_%E;return S>0&&(_+=E-S),v.__size=_,v.__cache={},this}function x(v,M){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var Pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function Lv(){return Ii===null&&(Ii=new Bi(Pv,16,16,ls,Vn),Ii.name="DFG_LUT",Ii.minFilter=je,Ii.magFilter=je,Ii.wrapS=yi,Ii.wrapT=yi,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var oc=class{constructor(t={}){let{canvas:e=Ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ln}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([El,wl,Sl]),g=new Set([ln,Gn,_r,Ls,Ml,bl]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,y=[],w=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,R=!1,I=null,N=null,C=null,D=null;this._outputColorSpace=Pn;let F=0,k=0,H=null,G=-1,$=null,nt=new _e,at=new _e,_t=null,Y=new mt(0),lt=0,Tt=e.width,Ut=e.height,ht=1,zt=null,Re=null,Vt=new _e(0,0,Tt,Ut),Ft=new _e(0,0,Tt,Ut),ne=!1,j=new es,ut=new Ko,ct=!1,It=!1,vt=new Yt,se=new U,Bt=new _e,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function be(){return H===null?ht:1}let B=n;function Ze(A,O){return e.getContext(A,O)}let he,Ce,ft,qe,Xt,te,L,T,V,it,Q,dt,gt,K,J,pt,Pt,z,Z,st,ot,Mt,bt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",St,!1),B===null){let O="webgl2";if(B=Ze(O,A),B===null)throw Ze(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(A){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Zt("WebGLRenderer: "+A.message),A}function Jt(){he=new Vx(B),he.init(),ot=new Ev(B,he),Ce=new Lx(B,he,t,ot),ft=new Sv(B,he),Ce.reversedDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),N=B.createFramebuffer(),C=B.createFramebuffer(),D=B.createFramebuffer(),qe=new Xx(B),Xt=new cv,te=new wv(B,he,ft,Xt,Ce,ot,qe),L=new Gx(b),T=new q0(B),Mt=new Ix(B,T),V=new Wx(B,T,qe,Mt),it=new $x(B,V,T,Mt,qe),z=new Yx(B,Ce,te),J=new Dx(Xt),Q=new lv(b,L,he,Ce,Mt,J),dt=new Cv(b,Xt),gt=new uv,K=new xv(he),Pt=new Cx(b,L,ft,it,p,l),pt=new bv(b,it,Ce),bt=new Iv(B,qe,Ce,ft),Z=new Px(B,he,qe),st=new qx(B,he,qe),qe.programs=Q.programs,b.capabilities=Ce,b.extensions=he,b.properties=Xt,b.renderLists=gt,b.shadowMap=pt,b.state=ft,b.info=qe}x!==ln&&(P=new Kx(x,e.width,e.height,o,s,r));let rt=new Tu(b,B);this.xr=rt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=he.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=he.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(A){A===void 0||A===ht||(ht=A,this.setSize(Tt,Ut,!1))},this.getSize=function(A){return A.set(Tt,Ut)},this.setSize=function(A,O,X=!0){if(rt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=A,Ut=O,e.width=Math.floor(A*ht),e.height=Math.floor(O*ht),X===!0&&(e.style.width=A+"px",e.style.height=O+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(Tt*ht,Ut*ht).floor()},this.setDrawingBufferSize=function(A,O,X){Tt=A,Ut=O,ht=X,e.width=Math.floor(A*X),e.height=Math.floor(O*X),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(x===ln){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(nt)},this.getViewport=function(A){return A.copy(Vt)},this.setViewport=function(A,O,X,W){A.isVector4?Vt.set(A.x,A.y,A.z,A.w):Vt.set(A,O,X,W),ft.viewport(nt.copy(Vt).multiplyScalar(be()).round())},this.getScissor=function(A){return A.copy(Ft)},this.setScissor=function(A,O,X,W){A.isVector4?Ft.set(A.x,A.y,A.z,A.w):Ft.set(A,O,X,W),ft.scissor(at.copy(Ft).multiplyScalar(be()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(A){ft.setScissorTest(ne=A)},this.setOpaqueSort=function(A){zt=A},this.setTransparentSort=function(A){Re=A},this.getClearColor=function(A){return A.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,X=!0){let W=0;if(A){let q=!1;if(H!==null){let xt=H.texture.format;q=m.has(xt)}if(q){let xt=H.texture.type,Lt=g.has(xt),yt=Pt.getClearColor(),Et=Pt.getClearAlpha(),Gt=yt.r,jt=yt.g,ge=yt.b;Lt?(v[0]=Gt,v[1]=jt,v[2]=ge,v[3]=Et,B.clearBufferuiv(B.COLOR,0,v)):(M[0]=Gt,M[1]=jt,M[2]=ge,M[3]=Et,B.clearBufferiv(B.COLOR,0,M))}else W|=B.COLOR_BUFFER_BIT}O&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",St,!1),P!==null&&P.dispose(),Pt.dispose(),gt.dispose(),K.dispose(),te.dispose(),Xt.dispose(),L.dispose(),it.dispose(),V.dispose(),Mt.dispose(),bt.dispose(),Q.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Zu),rt.removeEventListener("sessionend",Ku),ds.stop()};function re(A){A.preventDefault(),cu("WebGLRenderer: Context Lost."),R=!0}function Ot(){cu("WebGLRenderer: Context Restored."),R=!1;let A=qe.autoReset,O=pt.enabled,X=pt.autoUpdate,W=pt.needsUpdate,q=pt.type;Jt(),qe.autoReset=A,pt.enabled=O,pt.autoUpdate=X,pt.needsUpdate=W,pt.type=q}function St(A){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ae(A){let O=A.target;O.removeEventListener("dispose",ae),Ke(O)}function Ke(A){ii(A),Xt.remove(A)}function ii(A){let O=Xt.get(A).programs;O!==void 0&&(O.forEach(function(X){Q.releaseProgram(X)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,X,W,q,xt){O===null&&(O=ce);let Lt=q.isMesh&&q.matrixWorld.determinantAffine()<0,yt=bm(A,O,X,W,q);ft.setMaterial(W,Lt);let Et=X.index,Gt=1;if(W.wireframe===!0){if(Et=V.getWireframeAttribute(X),Et===void 0)return;Gt=2}let jt=X.drawRange,ge=X.attributes.position,kt=jt.start*Gt,ue=(jt.start+jt.count)*Gt;xt!==null&&(kt=Math.max(kt,xt.start*Gt),ue=Math.min(ue,(xt.start+xt.count)*Gt)),Et!==null?(kt=Math.max(kt,0),ue=Math.min(ue,Et.count)):ge!=null&&(kt=Math.max(kt,0),ue=Math.min(ue,ge.count));let Xe=ue-kt;if(Xe<0||Xe===1/0)return;Mt.setup(q,W,yt,X,Et);let Ne,Ie=Z;if(Et!==null&&(Ne=T.get(Et),Ie=st,Ie.setIndex(Ne)),q.isMesh)W.wireframe===!0?(ft.setLineWidth(W.wireframeLinewidth*be()),Ie.setMode(B.LINES)):Ie.setMode(B.TRIANGLES);else if(q.isLine){let vn=W.linewidth;vn===void 0&&(vn=1),ft.setLineWidth(vn*be()),q.isLineSegments?Ie.setMode(B.LINES):q.isLineLoop?Ie.setMode(B.LINE_LOOP):Ie.setMode(B.LINE_STRIP)}else q.isPoints?Ie.setMode(B.POINTS):q.isSprite&&Ie.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Ie.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let vn=q._multiDrawStarts,Dt=q._multiDrawCounts,In=q._multiDrawCount,Se=Et?T.get(Et).bytesPerElement:1,ps=Xt.get(W).currentProgram.getUniforms();for(let _n=0;_n<In;_n++)ps.setValue(B,"_gl_DrawID",_n),Ie.render(vn[_n]/Se,Dt[_n])}else if(q.isInstancedMesh)Ie.renderInstances(kt,Xe,q.count);else if(X.isInstancedBufferGeometry){let vn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Dt=Math.min(X.instanceCount,vn);Ie.renderInstances(kt,Xe,Dt)}else Ie.render(kt,Xe)};function $u(A,O,X,W){I!==null&&A.isNodeMaterial&&I.setObject(W,A),ct===!0&&J.setState(A,X,!1),A.transparent===!0&&A.side===ze&&A.forceSinglePass===!1?(A.side=gn,A.needsUpdate=!0,zr(A,O,W),A.side=Ri,A.needsUpdate=!0,zr(A,O,W),A.side=ze):zr(A,O,W)}this.compile=function(A,O,X=null){X===null&&(X=A),I!==null&&I.renderStart(A,O,X),S=K.get(X),S.init(O),w.push(S),X.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),A!==X&&A.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),It=this.localClippingEnabled,ct=J.init(this.clippingPlanes,It),ct===!0&&J.setGlobalState(this.clippingPlanes,O),I!==null&&pt.render(S.state.shadowsArray,X,O);let W=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let xt=q.material;if(xt)if(Array.isArray(xt))for(let Lt=0;Lt<xt.length;Lt++){let yt=xt[Lt];$u(yt,X,O,q),W.add(yt)}else $u(xt,X,O,q),W.add(xt)}),S=w.pop(),I!==null&&I.renderEnd(),W},this.compileAsync=function(A,O,X=null){let W=this.compile(A,O,X);return new Promise(q=>{function xt(){if(W.forEach(function(Lt){let Et=Xt.get(Lt).currentProgram;(Et===void 0||Et.isReady())&&W.delete(Lt)}),W.size===0){q(A);return}setTimeout(xt,10)}he.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Kc=null;function _m(A){Kc&&Kc(A)}function Zu(){ds.stop()}function Ku(){ds.start()}let ds=new sp;ds.setAnimationLoop(_m),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(A){Kc=A,rt.setAnimationLoop(A),A===null?ds.stop():ds.start()},rt.addEventListener("sessionstart",Zu),rt.addEventListener("sessionend",Ku),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(A,O);let X=rt.enabled===!0&&rt.isPresenting===!0,W=P!==null&&(H===null||X)&&P.begin(b,H);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(O),O=rt.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,O,H),S=K.get(A,w.length),S.init(O),S.state.textureUnits=te.getTextureUnits(),w.push(S),vt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ut.setFromArrayCamera(O):j.setFromProjectionMatrix(vt,Yn,O.reversedDepth),It=this.localClippingEnabled,ct=J.init(this.clippingPlanes,It),E=gt.get(A,y.length),E.init(),y.push(E),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Lt=b.xr.getDepthSensingMesh();Lt!==null&&Jc(Lt,O,-1/0,b.sortObjects)}Jc(A,O,0,b.sortObjects),E.finish(),I!==null&&I.updateLights(S.state.lightsArray),b.sortObjects===!0&&E.sort(zt,Re),me=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,me&&Pt.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),ct===!0&&J.beginShadows();let q=S.state.shadowsArray;if(pt.render(q,A,O),ct===!0&&J.endShadows(),(W&&P.hasRenderPass())===!1){let Lt=E.opaque,yt=E.transmissive;if(S.setupLights(),O.isArrayCamera){let Et=O.cameras;if(yt.length>0)for(let Gt=0,jt=Et.length;Gt<jt;Gt++){let ge=Et[Gt];ju(Lt,yt,A,ge)}me&&Pt.render(A);for(let Gt=0,jt=Et.length;Gt<jt;Gt++){let ge=Et[Gt];Ju(E,A,ge,ge.viewport)}}else yt.length>0&&ju(Lt,yt,A,O),me&&Pt.render(A),Ju(E,A,O)}H!==null&&k===0&&(te.updateMultisampleRenderTarget(H),te.updateRenderTargetMipmap(H)),W&&P.end(b),A.isScene===!0&&A.onAfterRender(b,A,O),Mt.resetDefaultState(),G=-1,$=null,w.pop(),w.length>0?(S=w[w.length-1],te.setTextureUnits(S.state.textureUnits),ct===!0&&J.setGlobalState(b.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,I!==null&&I.renderEnd()};function Jc(A,O,X,W){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Lt=O.isArrayCamera?ut:j;if(!A.frustumCulled||A.intersectsFrustum(Lt)){W&&Bt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(vt);let yt=it.update(A),Et=A.material;Et.visible&&E.push(A,yt,Et,X,Bt.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Lt=O.isArrayCamera?ut:j;if(!A.frustumCulled||A.intersectsFrustum(Lt)){let yt=it.update(A),Et=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Bt.copy(A.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Bt.copy(yt.boundingSphere.center)),Bt.applyMatrix4(A.matrixWorld).applyMatrix4(vt)),Array.isArray(Et)){let Gt=yt.groups;for(let jt=0,ge=Gt.length;jt<ge;jt++){let kt=Gt[jt],ue=Et[kt.materialIndex];ue&&ue.visible&&E.push(A,yt,ue,X,Bt.z,kt,O)}}else Et.visible&&E.push(A,yt,Et,X,Bt.z,null,O)}}}let xt=A.children;for(let Lt=0,yt=xt.length;Lt<yt;Lt++)Jc(xt[Lt],O,X,W)}function Ju(A,O,X,W){let{opaque:q,transmissive:xt,transparent:Lt}=A;S.setupLightsView(X),ct===!0&&J.setGlobalState(b.clippingPlanes,X),W&&ft.viewport(nt.copy(W)),q.length>0&&eo(q,O,X),xt.length>0&&eo(xt,O,X),Lt.length>0&&eo(Lt,O,X),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function ju(A,O,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let kt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new wn(1,1,{generateMipmaps:!0,type:kt?Vn:ln,minFilter:Wi,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let xt=S.state.transmissionRenderTarget[W.id],Lt=W.viewport||nt;xt.setSize(Lt.z*b.transmissionResolutionScale,Lt.w*b.transmissionResolutionScale);let yt=b.getRenderTarget(),Et=b.getActiveCubeFace(),Gt=b.getActiveMipmapLevel();b.setRenderTarget(xt),b.getClearColor(Y),lt=b.getClearAlpha(),lt<1&&b.setClearColor(16777215,.5),b.clear(),me&&Pt.render(X);let jt=b.toneMapping;b.toneMapping=Jn;let ge=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),ct===!0&&J.setGlobalState(b.clippingPlanes,W),eo(A,X,W),te.updateMultisampleRenderTarget(xt),te.updateRenderTargetMipmap(xt),he.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ue=0,Xe=O.length;ue<Xe;ue++){let Ne=O[ue],{object:Ie,geometry:vn,material:Dt,group:In}=Ne;if(Dt.side===ze&&Ie.layers.test(W.layers)){let Se=Dt.side;Dt.side=gn,Dt.needsUpdate=!0,Qu(Ie,X,W,vn,Dt,In),Dt.side=Se,Dt.needsUpdate=!0,kt=!0}}kt===!0&&(te.updateMultisampleRenderTarget(xt),te.updateRenderTargetMipmap(xt))}b.setRenderTarget(yt,Et,Gt),b.setClearColor(Y,lt),ge!==void 0&&(W.viewport=ge),b.toneMapping=jt}function eo(A,O,X){let W=O.isScene===!0?O.overrideMaterial:null;for(let q=0,xt=A.length;q<xt;q++){let Lt=A[q],{object:yt,geometry:Et,group:Gt}=Lt,jt=Lt.material;jt.allowOverride===!0&&W!==null&&(jt=W),yt.layers.test(X.layers)&&Qu(yt,O,X,Et,jt,Gt)}}function Qu(A,O,X,W,q,xt){I!==null&&q.isNodeMaterial&&I.setObject(A,q),A.onBeforeRender(b,O,X,W,q,xt),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(b,O,X,W,A,xt),q.transparent===!0&&q.side===ze&&q.forceSinglePass===!1?(q.side=gn,q.needsUpdate=!0,b.renderBufferDirect(X,O,W,q,A,xt),q.side=Ri,q.needsUpdate=!0,b.renderBufferDirect(X,O,W,q,A,xt),q.side=ze):b.renderBufferDirect(X,O,W,q,A,xt),A.onAfterRender(b,O,X,W,q,xt)}function tf(A){let O=0;for(let X of A)X.texture!==null&&O++;return O}function zr(A,O,X){O.isScene!==!0&&(O=ce);let W=Xt.get(A),q=S.state.lights,xt=S.state.shadowsArray,Lt=q.state.version,yt=Q.getParameters(A,q.state,xt,O,X,S.state.lightProbeGridArray),Et=Q.getProgramCacheKey(yt),Gt=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let jt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=L.get(A.envMap||W.environment,jt),W.envMapRotation=W.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Gt===void 0&&(A.addEventListener("dispose",ae),Gt=new Map,W.programs=Gt,W.programVariants=new Map);let ge=Gt.get(Et);if(ge!==void 0){if(W.currentProgram===ge&&W.lightsStateVersion===Lt)return nf(A,yt),ge}else yt.uniforms=Q.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,X,yt),A.onBeforeCompile(yt,b),ge=Q.acquireProgram(yt,Et),Gt.set(Et,ge),W.uniforms=yt.uniforms;let kt=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(kt.clippingPlanes=J.uniform),nf(A,yt),W.needsLights=wm(A),W.lightsStateVersion=Lt,W.needsLights&&(kt.ambientLightColor.value=q.state.ambient,kt.sunLights.value=q.state.sun,kt.sunLightShadows.value=q.state.sunShadow,kt.directionalLights.value=q.state.directional,kt.directionalLightShadows.value=q.state.directionalShadow,kt.spotLights.value=q.state.spot,kt.spotLightShadows.value=q.state.spotShadow,kt.rectAreaLights.value=q.state.rectArea,kt.ltc_1.value=q.state.rectAreaLTC1,kt.ltc_2.value=q.state.rectAreaLTC2,kt.pointLights.value=q.state.point,kt.pointLightShadows.value=q.state.pointShadow,kt.hemisphereLights.value=q.state.hemi,kt.sunShadowMatrix.value=q.state.sunShadowMatrix,kt.sunShadowCascade.value=q.state.sunShadowCascade,kt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,kt.spotLightMatrix.value=q.state.spotLightMatrix,kt.spotLightMap.value=q.state.spotLightMap,kt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=tf(S.state.lightProbeGridArray),W.currentProgram=ge,W.uniformsList=null,ge}function Mm(A,O,X,W,q){let xt=Xt.get(A),Lt=xt.currentProgram.id+","+W+","+q,yt=xt.programVariants.get(Lt);return yt===void 0?(yt=zr(A,O,X),xt.programVariants.set(Lt,yt)):(xt.currentProgram=yt,xt.uniformsList=null,xt.outputColorSpace=W,xt.toneMapping=q),yt}function ef(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=Sr.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function nf(A,O){let X=Xt.get(A);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function bm(A,O,X,W,q){O.isScene!==!0&&(O=ce),te.resetTextureUnits();let xt=O.fog,Lt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,yt=H===null?b.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:xe.workingColorSpace,Et=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Gt=L.get(W.envMap||Lt,Et),jt=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ge=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),kt=!!X.morphAttributes.position,ue=!!X.morphAttributes.normal,Xe=!!X.morphAttributes.color,Ne=Jn;W.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ne=b.toneMapping);let Ie=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,vn=Ie!==void 0?Ie.length:0,Dt=Xt.get(W),In=S.state.lights;if(ct===!0&&(It===!0||A!==$)){let ke=A===$&&W.id===G;J.setState(W,A,ke)}let Se=!1,ps=!1;W.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==In.state.version||q.isBatchedMesh&&Dt.batching===!1||!q.isBatchedMesh&&Dt.batching===!0||q.isBatchedMesh&&Dt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Dt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Dt.instancing===!1||!q.isInstancedMesh&&Dt.instancing===!0||q.isSkinnedMesh&&Dt.skinning===!1||!q.isSkinnedMesh&&Dt.skinning===!0||q.isInstancedMesh&&Dt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Dt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Dt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Dt.instancingMorph===!1&&q.morphTexture!==null||Dt.envMap!==Gt||W.fog===!0&&Dt.fog!==xt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==J.numPlanes||Dt.numIntersection!==J.numIntersection)||Dt.vertexAlphas!==jt||Dt.vertexTangents!==ge||Dt.morphTargets!==kt||Dt.morphNormals!==ue||Dt.morphColors!==Xe||Dt.morphTargetsCount!==vn||Dt.numLightProbeGrids!==tf(S.state.lightProbeGridArray)?Se=!0:(Dt.outputColorSpace!==yt||Dt.toneMapping!==Ne)&&(ps=!0):(Se=!0,Dt.__version=W.version);let _n=Dt.currentProgram;(Se===!0||ps===!0)&&(_n=ps===!0?Mm(W,O,q,yt,Ne):zr(W,O,q),I&&W.isNodeMaterial&&I.onUpdateProgram(W,_n,Dt));let no=!1,Ki=!1,ms=!1,ve=_n.getUniforms(),on=Dt.uniforms;if(ft.useProgram(_n.program)&&(no=!0,Ki=!0,ms=!0),W.id!==G&&(G=W.id,Ki=!0),no||$!==A){ft.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ve.setValue(B,"projectionMatrix",A.projectionMatrix),ve.setValue(B,"viewMatrix",A.matrixWorldInverse);let en=ve.map.cameraPosition;en!==void 0&&en.setValue(B,se.setFromMatrixPosition(A.matrixWorld)),Ce.logarithmicDepthBuffer&&ve.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ve.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,Ki=!0,ms=!0)}if(Dt.needsLights&&(In.state.sunShadowMap.length>0&&ve.setValue(B,"sunShadowMap",In.state.sunShadowMap,te),In.state.directionalShadowMap.length>0&&ve.setValue(B,"directionalShadowMap",In.state.directionalShadowMap,te),In.state.spotShadowMap.length>0&&ve.setValue(B,"spotShadowMap",In.state.spotShadowMap,te),In.state.pointShadowMap.length>0&&ve.setValue(B,"pointShadowMap",In.state.pointShadowMap,te)),q.isSkinnedMesh){ve.setOptional(B,q,"bindMatrix"),ve.setOptional(B,q,"bindMatrixInverse");let ke=q.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),ve.setValue(B,"boneTexture",ke.boneTexture,te))}q.isBatchedMesh&&(ve.setOptional(B,q,"batchingTexture"),ve.setValue(B,"batchingTexture",q._matricesTexture,te),ve.setOptional(B,q,"batchingIdTexture"),ve.setValue(B,"batchingIdTexture",q._indirectTexture,te),ve.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&ve.setValue(B,"batchingColorTexture",q._colorsTexture,te));let si=X.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&z.update(q,X,_n),(Ki||Dt.receiveShadow!==q.receiveShadow)&&(Dt.receiveShadow=q.receiveShadow,ve.setValue(B,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(on.envMapIntensity.value=O.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=Lv()),Ki){if(ve.setValue(B,"toneMappingExposure",b.toneMappingExposure),Dt.needsLights&&Sm(on,ms),xt&&W.fog===!0&&dt.refreshFogUniforms(on,xt),dt.refreshMaterialUniforms(on,W,ht,Ut,S.state.transmissionRenderTarget[A.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let ke=_,en=0;for(let mi of S.state.lightProbeGridArray)mi.texture!==null&&(ke.textures[en]=mi.texture,ke.min[en]=mi.boundingBox.min,ke.max[en]=mi.boundingBox.max,ke.resolution[en]=mi.resolution,ke.intensity[en]=mi.intensity,en++);for(let mi in ke)ke[mi].length=en;on.probesSH.value=ke.textures,on.probesMin.value=ke.min,on.probesMax.value=ke.max,on.probesResolution.value=ke.resolution,on.probesIntensity.value=ke.intensity}Sr.upload(B,ef(Dt),on,te)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Sr.upload(B,ef(Dt),on,te),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ve.setValue(B,"center",q.center),ve.setValue(B,"modelViewMatrix",q.modelViewMatrix),ve.setValue(B,"normalMatrix",q.normalMatrix),ve.setValue(B,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let ke=W.uniformsGroups;for(let en=0,mi=ke.length;en<mi;en++){let rf=ke[en];bt.update(rf,_n),bt.bind(rf,_n)}}return _n}function Sm(A,O){A.ambientLightColor.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function wm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,O,X){let W=Xt.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Xt.get(A.texture).__webglTexture=O,Xt.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:X,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let X=Xt.get(A);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,X=0){H=A,F=O,k=X;let W=null,q=!1,xt=!1;if(A){let yt=Xt.get(A);if(yt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(B.FRAMEBUFFER,yt.__webglFramebuffer),nt.copy(A.viewport),at.copy(A.scissor),_t=A.scissorTest,ft.viewport(nt),ft.scissor(at),ft.setScissorTest(_t),G=-1;return}else if(yt.__webglFramebuffer===void 0)te.setupRenderTarget(A);else if(yt.__hasExternalTextures)te.rebindTextures(A,Xt.get(A.texture).__webglTexture,Xt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let jt=A.depthTexture;if(yt.__boundDepthTexture!==jt){if(jt!==null&&Xt.has(jt)&&(A.width!==jt.image.width||A.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(A)}}let Et=A.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(xt=!0);let Gt=Xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Gt[O])?W=Gt[O][X]:W=Gt[O],q=!0):A.samples>0&&te.useMultisampledRTT(A)===!1?W=Xt.get(A).__webglMultisampledFramebuffer:Array.isArray(Gt)?W=Gt[X]:W=Gt,nt.copy(A.viewport),at.copy(A.scissor),_t=A.scissorTest}else nt.copy(Vt).multiplyScalar(ht).round(),at.copy(Ft).multiplyScalar(ht).round(),_t=ne;if(X!==0&&(W=N),ft.bindFramebuffer(B.FRAMEBUFFER,W)&&ft.drawBuffers(A,W),ft.viewport(nt),ft.scissor(at),ft.setScissorTest(_t),q){let yt=Xt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,yt.__webglTexture,X)}else if(xt){let yt=O;for(let Et=0;Et<A.textures.length;Et++){let Gt=Xt.get(A.textures[Et]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Et,Gt.__webglTexture,X,yt)}}else if(A!==null&&X!==0){let yt=Xt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yt.__webglTexture,X)}G=-1};function sf(A){let O=Xt.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=Ce.textureFormatReadable(A.format),O.__typeReadable=Ce.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,X,W,q,xt,Lt,yt=0){if(!(A&&A.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(Et=Et[Lt]),Array.isArray(Et)&&(Et=Et[0]),Et){let Gt=ft.getBoundFramebuffer(B.READ_FRAMEBUFFER);ft.bindFramebuffer(B.READ_FRAMEBUFFER,Et);try{let jt=A.textures[yt],ge=jt.format,kt=jt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let ue=sf(jt);if(ue.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-W&&X>=0&&X<=A.height-q&&B.readPixels(O,X,W,q,ot.convert(ge),ot.convert(kt),xt)}finally{ft.bindFramebuffer(B.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(A,O,X,W,q,xt,Lt,yt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(Et=Et[Lt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(O>=0&&O<=A.width-W&&X>=0&&X<=A.height-q){let Gt=ft.getBoundFramebuffer(B.READ_FRAMEBUFFER);ft.bindFramebuffer(B.READ_FRAMEBUFFER,Et);let jt=A.textures[yt],ge=jt.format,kt=jt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let ue=sf(jt);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Xe),B.bufferData(B.PIXEL_PACK_BUFFER,xt.byteLength,B.STREAM_READ),B.readPixels(O,X,W,q,ot.convert(ge),ot.convert(kt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(B.READ_FRAMEBUFFER,Gt);let Ne=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ad(B,Ne,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Xe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,xt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Xe),B.deleteSync(Ne),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,X=0){let W=Math.pow(2,-X),q=Math.floor(A.image.width*W),xt=Math.floor(A.image.height*W),Lt=O!==null?O.x:0,yt=O!==null?O.y:0;te.setTexture2D(A,0),ft.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,X,0,0,Lt,yt,q,xt),ft.unbindTexture()},this.copyTextureToTexture=function(A,O,X=null,W=null,q=0,xt=0){let Lt,yt,Et,Gt,jt,ge,kt,ue,Xe,Ne=A.isCompressedTexture?A.mipmaps[xt]:A.image;if(X!==null)Lt=X.max.x-X.min.x,yt=X.max.y-X.min.y,Et=X.isBox3?X.max.z-X.min.z:1,Gt=X.min.x,jt=X.min.y,ge=X.isBox3?X.min.z:0;else{let ve=Math.pow(2,-q);Lt=Math.floor(A.width*ve),yt=Math.floor(A.height*ve),A.isDataArrayTexture?Et=Ne.depth:A.isData3DTexture?Et=Math.floor(Ne.depth*ve):Et=1,Gt=0,jt=0,ge=0}W!==null?(kt=W.x,ue=W.y,Xe=W.z):(kt=0,ue=0,Xe=0);let Ie=ot.convert(O.format),vn=ot.convert(O.type),Dt;O.isData3DTexture?(te.setTexture3D(O,0),Dt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(te.setTexture2DArray(O,0),Dt=B.TEXTURE_2D_ARRAY):(te.setTexture2D(O,0),Dt=B.TEXTURE_2D),ft.activeTexture(B.TEXTURE0),ft.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),ft.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ft.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let In=ft.getParameter(B.UNPACK_ROW_LENGTH),Se=ft.getParameter(B.UNPACK_IMAGE_HEIGHT),ps=ft.getParameter(B.UNPACK_SKIP_PIXELS),_n=ft.getParameter(B.UNPACK_SKIP_ROWS),no=ft.getParameter(B.UNPACK_SKIP_IMAGES);ft.pixelStorei(B.UNPACK_ROW_LENGTH,Ne.width),ft.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ne.height),ft.pixelStorei(B.UNPACK_SKIP_PIXELS,Gt),ft.pixelStorei(B.UNPACK_SKIP_ROWS,jt),ft.pixelStorei(B.UNPACK_SKIP_IMAGES,ge);let Ki=A.isDataArrayTexture||A.isData3DTexture,ms=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let ve=Xt.get(A),on=Xt.get(O),si=Xt.get(ve.__renderTarget),ke=Xt.get(on.__renderTarget);ft.bindFramebuffer(B.READ_FRAMEBUFFER,si.__webglFramebuffer),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let en=0;en<Et;en++)Ki&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xt.get(A).__webglTexture,q,ge+en),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xt.get(O).__webglTexture,xt,Xe+en)),B.blitFramebuffer(Gt,jt,Gt+Lt,jt+yt,kt,ue,kt+Lt,ue+yt,B.DEPTH_BUFFER_BIT,B.NEAREST);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Xt.has(A)){let ve=Xt.get(A),on=Xt.get(O);ft.bindFramebuffer(B.READ_FRAMEBUFFER,C),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,D);for(let si=0;si<Et;si++)Ki?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ve.__webglTexture,q,ge+si):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ve.__webglTexture,q),ms?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,on.__webglTexture,xt,Xe+si):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,on.__webglTexture,xt),q!==0?B.blitFramebuffer(Gt,jt,Gt+Lt,jt+yt,kt,ue,kt+Lt,ue+yt,B.COLOR_BUFFER_BIT,B.NEAREST):ms?B.copyTexSubImage3D(Dt,xt,kt,ue,Xe+si,Gt,jt,Lt,yt):B.copyTexSubImage2D(Dt,xt,kt,ue,Gt,jt,Lt,yt);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ms?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Dt,xt,kt,ue,Xe,Lt,yt,Et,Ie,vn,Ne.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Dt,xt,kt,ue,Xe,Ne.width,Ne.height,Et,Ie,Ne.data):B.texSubImage3D(Dt,xt,kt,ue,Xe,Lt,yt,Et,Ie,vn,Ne):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,xt,kt,ue,Lt,yt,Ie,vn,Ne.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,xt,kt,ue,Ne.width,Ne.height,Ie,Ne.data):B.texSubImage2D(B.TEXTURE_2D,xt,kt,ue,Lt,yt,Ie,vn,Ne);ft.pixelStorei(B.UNPACK_ROW_LENGTH,In),ft.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Se),ft.pixelStorei(B.UNPACK_SKIP_PIXELS,ps),ft.pixelStorei(B.UNPACK_SKIP_ROWS,_n),ft.pixelStorei(B.UNPACK_SKIP_IMAGES,no),xt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Dt),ft.unbindTexture()},this.initRenderTarget=function(A){Xt.get(A).__webglFramebuffer===void 0&&te.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?te.setTextureCube(A,0):A.isData3DTexture?te.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?te.setTexture2DArray(A,0):te.setTexture2D(A,0),ft.unbindTexture()},this.resetState=function(){F=0,k=0,H=null,ft.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var mp=(i=0,t=0,e=0)=>({value:new U(i,t,e)}),hc=i=>({value:new mt(i)}),xn=i=>({value:i}),Nt={uTime:xn(0),uSunDir:mp(0,1,0),uSunCol:hc("#fff"),uZen:hc("#48f"),uHor:hc("#cdf"),uGnd:hc("#786"),uFog:xn(.002),uStars:xn(0),uCloud:xn(.4),uAurora:xn(0),uFogBase:xn(0),uSnow:xn(0),uWater:xn(-20),uWaterDry:xn(0),uIce:xn(0),uNight:xn(0),uSea:xn(0),uPlayer:mp(),uHeight:{value:null},uCtl:{value:null},uTexA:{value:null},uTexB:{value:null},uAwake:xn(0),uGrow:xn(1),uEmber:xn(0),uPools:xn(0),uLampT:xn(1)},hn=`
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec2 p){float a=.5,t=0.;for(int i=0;i<5;i++){t+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return t;}
`,qi=`
uniform vec3 uSunDir,uSunCol,uZen,uHor,uGnd;uniform float uFog,uFogBase,uTime,uSnow,uWater,uNight;
vec3 skyBase(vec3 d){
  float y=max(d.y,0.),s=max(dot(d,uSunDir),0.);
  vec3 c=mix(uHor,uZen,1.-pow(1.-y,3.2));
  float low=1.-smoothstep(0.,.55,y);
  c+=uSunCol*(pow(s,7.)*.085*low+pow(s,48.)*.16)*(1.-.6*uNight);
  c=mix(c,uHor*.82+uGnd*.12,smoothstep(0.,-.16,d.y));
  return c;
}
vec3 airlight(vec3 col,vec3 wp,vec3 cam){
  vec3 v=wp-cam;float dist=length(v);vec3 d=v/max(dist,.001);
  float hA=max(cam.y-uFogBase,0.),hB=max(wp.y-uFogBase,0.),hm=exp(-min(hA,hB)*.022)*.55+exp(-max(hA,hB)*.022)*.45;
  float f=1.-exp(-pow(dist*uFog,1.25)*(.35+.9*hm));
  return mix(col,skyBase(normalize(vec3(d.x,max(d.y,.015)+.03,d.z))),clamp(f,0.,1.));
}
`;ie.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vAir;
#endif`;ie.fog_vertex=`#ifdef USE_FOG
vAir=cameraPosition+transpose(mat3(viewMatrix))*mvPosition.xyz;
#endif`;ie.fog_pars_fragment=`#ifdef USE_FOG
varying vec3 vAir;
${qi}
#endif`;ie.fog_fragment=`#ifdef USE_FOG
gl_FragColor.rgb=airlight(gl_FragColor.rgb,vAir,cameraPosition);
#endif`;var Au=i=>{for(let t in Nt)i.uniforms[t]=Nt[t]};function tn(i,t,e){return i.onBeforeCompile=n=>{Au(n),e&&e(n)},i.customProgramCacheKey=()=>t,i}var Kt=(i,t,e)=>(i.includes(t)||console.error("shader hook missing: "+t),i.replace(t,e)),Ha=`
uniform mediump sampler2DArray uTexA,uTexB;
struct Surf{vec3 c;float h;vec2 n;float r;float o;};
Surf tx(vec2 uv,float l){vec4 a=texture(uTexA,vec3(uv,l)),b=texture(uTexB,vec3(uv,l));Surf s;s.c=a.rgb*a.rgb*4.;s.h=a.a;s.n=b.xy*2.-1.;s.r=b.z;s.o=b.w;return s;}
Surf mixS(Surf a,Surf b,float t){Surf s;s.c=mix(a.c,b.c,t);s.h=mix(a.h,b.h,t);s.n=mix(a.n,b.n,t);s.r=mix(a.r,b.r,t);s.o=mix(a.o,b.o,t);return s;}
float hb(float w,float ha,float hb_){return smoothstep(0.,1.,clamp((w*1.6-.3)+(hb_-ha)*.9*(1.-abs(w*2.-1.)),0.,1.));}
// three-way projection for rounded, natural shapes
void tri(vec3 p,vec3 n,float l,float k,out Surf s,out vec3 wn){
  vec3 w=pow(abs(n),vec3(5.));w/=w.x+w.y+w.z;
  Surf x=tx(p.zy*k,l),y=tx(p.xz*k,l),z=tx(p.xy*k,l);
  s.c=x.c*w.x+y.c*w.y+z.c*w.z;s.h=x.h*w.x+y.h*w.y+z.h*w.z;s.r=x.r*w.x+y.r*w.y+z.r*w.z;s.o=x.o*w.x+y.o*w.y+z.o*w.z;s.n=vec2(0.);
  vec3 nx=vec3(x.n+n.zy,n.x),ny=vec3(y.n+n.xz,n.y),nz=vec3(z.n+n.xy,n.z);
  wn=normalize(nx.zyx*w.x+ny.xzy*w.y+nz.xyz*w.z);
}
`,Ga=["turf","litter","strata","sand","cobble","snow","gravel","basalt","lime","reef","brick","plaster","plank","slate","bark","brass","weave","ice","moss","wood"],yn=Object.fromEntries(Ga.map((i,t)=>[i,t]));var Va={low:{label:"Light",px:1280,tex:512,shadow:1024,msaa:0,ao:!1,shells:6,grass:[26,.34],far:0,shafts:!1,aniso:2},medium:{label:"Balanced",px:1920,tex:1024,shadow:2048,msaa:2,ao:!0,shells:10,grass:[32,.22],far:60,shafts:!0,aniso:4},high:{label:"High",px:2560,tex:1024,shadow:4096,msaa:4,ao:!0,shells:14,grass:[38,.165],far:85,shafts:!0,aniso:8},ultra:{label:"4K Ultra",px:3840,tex:1024,shadow:4096,msaa:4,ao:!0,shells:18,grass:[44,.145],far:110,shafts:!0,aniso:16}},Dv="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Ar=(i,t,e)=>new Ue({uniforms:t,vertexShader:Dv,fragmentShader:"varying vec2 vUv;"+i,depthTest:!1,depthWrite:!1,defines:e||{}}),uc=class{constructor(t,e){this.q=e;let n=this.r=new oc({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1});n.shadowMap.enabled=!0,n.shadowMap.type=Cs,n.toneMapping=Jn,n.info.autoReset=!1,this.cam=new Sn(58,16/9,.12,2400),this.scene=new Mi,this.scene.fog=new ta(16777215,.001),this.quad=new Wt(new Dn(2,2)),this.quad.frustumCulled=!1,this.qs=new Mi,this.qs.add(this.quad),this.qc=new Gi(-1,1,1,-1,0,1),this.expo=1,this.auto=1,this.fade={value:0},this.hurt={value:0},this.under={value:0};let s=()=>({value:new et}),r=()=>({value:null});this.mAO=Ar(`uniform sampler2D tD;uniform mat4 uPI,uP;uniform vec2 uR;float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      vec3 vp(vec2 u){float z=texture2D(tD,u).r;vec4 c=uPI*vec4(vec3(u,z)*2.-1.,1.);return c.xyz/c.w;}
      void main(){float z0=texture2D(tD,vUv).r;if(z0>.99999){gl_FragColor=vec4(1.);return;}vec3 p=vp(vUv);vec2 e=1./uR;vec3 r=vp(vUv+vec2(e.x,0.)),l=vp(vUv-vec2(e.x,0.)),t=vp(vUv+vec2(0.,e.y)),b=vp(vUv-vec2(0.,e.y));vec3 dx=abs(r.z-p.z)<abs(p.z-l.z)?r-p:p-l,dy=abs(t.z-p.z)<abs(p.z-b.z)?t-p:p-b;vec3 n=normalize(cross(dx,dy));
        float rot=h(gl_FragCoord.xy)*6.283,o=0.;float rad=.55+(-p.z)*.012;for(int i=0;i<12;i++){float a=float(i)*2.39996+rot,q=sqrt((float(i)+.5)/12.);vec2 d=vec2(cos(a),sin(a))*q*rad*vec2(uP[0][0],uP[1][1])*.5/-p.z;vec3 s=vp(vUv+d)-p;float dl=length(s);o+=max(0.,dot(s,n)/(dl+.001)-.08)*smoothstep(rad*1.8,0.,dl);}
        gl_FragColor=vec4(clamp(1.-o/12.*2.3,0.,1.),-p.z,0.,1.);}`,{tD:r(),uPI:{value:new Yt},uP:{value:new Yt},uR:s()}),this.mAB=Ar("uniform sampler2D tA;uniform vec2 uD;void main(){vec4 c=texture2D(tA,vUv);float s=c.r,w=1.;for(int i=-3;i<=3;i++){if(i==0)continue;vec4 q=texture2D(tA,vUv+uD*float(i));float k=exp(-float(i*i)*.12)*exp(-abs(q.g-c.g)*3./(.2+c.g*.05));s+=q.r*k;w+=k;}gl_FragColor=vec4(s/w,c.g,0.,1.);}",{tA:r(),uD:s()}),this.mDn=Ar("uniform sampler2D tA;uniform vec2 uE;uniform float uT;vec3 g(vec2 o){vec3 c=min(texture2D(tA,vUv+o*uE).rgb,vec3(24.));return c;}void main(){vec3 a=g(vec2(-1,-1)),b=g(vec2(1,-1)),c=g(vec2(-1,1)),d=g(vec2(1,1)),e=g(vec2(0)),s;if(uT>0.){float wa=1./(1.+max(a.r,max(a.g,a.b))),wb=1./(1.+max(b.r,max(b.g,b.b))),wc=1./(1.+max(c.r,max(c.g,c.b))),wd=1./(1.+max(d.r,max(d.g,d.b))),we=1./(1.+max(e.r,max(e.g,e.b)));s=(a*wa+b*wb+c*wc+d*wd+e*we)/(wa+wb+wc+wd+we);float l=max(s.r,max(s.g,s.b));s*=smoothstep(uT*.7,uT*1.9,l);s=max(s,0.);}else s=e*.28+(a+b+c+d)*.18;gl_FragColor=vec4(s,1.);}",{tA:r(),uE:s(),uT:{value:0}}),this.mUp=Ar("uniform sampler2D tA,tB;uniform vec2 uE;void main(){vec3 s=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)s+=texture2D(tA,vUv+vec2(x,y)*uE).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(texture2D(tB,vUv).rgb+s/16.*.86,1.);}",{tA:r(),tB:r(),uE:s()}),this.mSh=Ar("uniform sampler2D tA,tD;uniform vec2 uS;uniform float uI;void main(){vec2 d=(uS-vUv)/28.;vec2 u=vUv;vec3 s=vec3(0.);float w=1.,j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5);u+=d*j;for(int i=0;i<28;i++){float z=texture2D(tD,u).r;if(z>.99999)s+=min(texture2D(tA,u).rgb,vec3(2.2))*w;w*=.962;u+=d;}gl_FragColor=vec4(s/28.*uI,1.);}",{tA:r(),tD:r(),uS:s(),uI:{value:0}}),this.mF=Ar(`uniform sampler2D tA,tB,tO,tS;uniform float uX,uAO,uShaft,uFade,uHurt,uUnder,uTime,uNight;uniform vec2 uR;
      vec3 aces(vec3 c){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);c=a*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081);return clamp(b*c,0.,1.);}
      void main(){vec2 u=vUv;if(uUnder>.5)u+=vec2(sin(u.y*22.+uTime*2.),cos(u.x*19.+uTime*1.7))*.0022;vec2 e=1./uR;vec3 c=max(texture2D(tA,u).rgb,0.);
        vec3 n=texture2D(tA,u+vec2(0.,e.y)).rgb+texture2D(tA,u-vec2(0.,e.y)).rgb+texture2D(tA,u+vec2(e.x,0.)).rgb+texture2D(tA,u-vec2(e.x,0.)).rgb;vec3 sh=c+(c-n*.25)*.32;c=clamp(sh,min(c,n*.25)*.82,max(c,n*.25)*1.2);
        if(uAO>0.){float o=texture2D(tO,u).r;c*=mix(vec3(1.),mix(vec3(.16,.14,.24),vec3(1.),o),uAO);}
        c+=texture2D(tB,u).rgb*.105;if(uShaft>0.)c+=texture2D(tS,u).rgb;
        if(uUnder>.5)c=mix(c,vec3(.02,.2,.26),.25)*vec3(.7,1.05,1.1);
        vec2 q=vUv-.5;c*=1.-dot(q,q)*.62;c=aces(c*uX*1.38);
        float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.13);c=mix(c,c*vec3(1.035,1.,.955),smoothstep(.35,1.,l)*(1.-uNight));c+=vec3(.0,.006,.022)*(1.-smoothstep(0.,.4,l));c=mix(c,c*c*(3.-2.*c),.16);
        c=mix(c,vec3(.75,.1,.08),uHurt*smoothstep(.2,.75,length(q))*.7);c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+uTime)*43758.5453)-.5)/255.;gl_FragColor=vec4(mix(c,vec3(.035,.05,.075),uFade),1.);}`,{tA:r(),tB:r(),tO:r(),tS:r(),uX:{value:1},uAO:{value:1},uShaft:{value:0},uFade:this.fade,uHurt:this.hurt,uUnder:this.under,uTime:Nt.uTime,uNight:Nt.uNight,uR:s()})}size(t,e,n=1){let s=this.q,r=t/e,a=Math.min(window.devicePixelRatio||1,3),o=Math.min(s.px,this.force?s.px:Math.max(960,t*a));o=Math.max(320,Math.round(o*n));let l=Math.round(o/r);if(l>2160&&(l=2160,o=Math.round(l*r)),this.w===o&&this.h===l)return;this.w=o,this.h=l,this.r.setPixelRatio(1),this.r.setSize(o,l,!1),this.cam.aspect=r,this.cam.updateProjectionMatrix(),this.free();let c=(d,p,x={})=>new wn(Math.max(1,d|0),Math.max(1,p|0),{type:Vn,depthBuffer:!1,...x}),h=new ui(o,l,Gn);this.T={main:c(o,l,{depthBuffer:!0,samples:s.msaa,depthTexture:h}),ao:c(o/2,l/2),ao2:c(o/2,l/2),sh:c(o/4,l/4),dn:[],up:[]};let u=o/2,f=l/2;for(let d=0;d<6&&f>8;d++)this.T.dn.push(c(u,f)),this.T.up.push(c(u,f)),u/=2,f/=2}free(){if(!this.T)return;let{main:t,ao:e,ao2:n,sh:s,dn:r,up:a}=this.T;t.depthTexture.dispose(),[t,e,n,s,...r,...a].forEach(o=>o.dispose())}draw(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.qs,this.qc)}render(){let{r:t,T:e,cam:n,scene:s,q:r}=this;t.info.reset(),t.setRenderTarget(e.main),t.clear(),t.render(s,n);let a=e.main.depthTexture;if(r.ao){let u=this.mAO.uniforms;u.tD.value=a,u.uPI.value.copy(n.projectionMatrixInverse),u.uP.value.copy(n.projectionMatrix),u.uR.value.set(this.w/2,this.h/2),this.draw(this.mAO,e.ao);let f=this.mAB.uniforms;f.tA.value=e.ao.texture,f.uD.value.set(2/this.w,0),this.draw(this.mAB,e.ao2),f.tA.value=e.ao2.texture,f.uD.value.set(0,2/this.h),this.draw(this.mAB,e.ao)}let o=this.mDn.uniforms;e.dn.forEach((u,f)=>{let d=f?e.dn[f-1]:e.main;o.tA.value=d.texture,o.uE.value.set(1/d.width,1/d.height),o.uT.value=f?0:1.15,this.draw(this.mDn,u)});let l=this.mUp.uniforms,c=e.dn[e.dn.length-1];for(let u=e.dn.length-2;u>=0;u--)l.tA.value=c.texture,l.tB.value=e.dn[u].texture,l.uE.value.set(1/c.width,1/c.height),this.draw(this.mUp,e.up[u]),c=e.up[u];let h=this.mF.uniforms;if(h.uShaft.value=0,r.shafts){let u=this._v??=new U;u.copy(Nt.uSunDir.value).multiplyScalar(500).add(n.position);let f=new U;n.getWorldDirection(f);let d=f.dot(Nt.uSunDir.value);if(d>.1){u.project(n);let p=this.mSh.uniforms;p.tA.value=e.main.texture,p.tD.value=a,p.uS.value.set(u.x*.5+.5,u.y*.5+.5),p.uI.value=Math.min(1,(d-.1)*1.6)*(.34-.2*Nt.uNight.value),this.draw(this.mSh,e.sh),h.tS.value=e.sh.texture,h.uShaft.value=1}}h.tA.value=e.main.texture,h.tB.value=c.texture,h.tO.value=e.ao.texture,h.uAO.value=r.ao?1:0,h.uX.value=this.expo,h.uR.value.set(this.w,this.h),this.draw(this.mF,null)}};var gp=`
precision highp float;in vec2 vUv;out vec4 o;uniform int uL;
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float n(vec2 p,vec2 r){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
  #define G(a) dot(h2(mod(i+a,r)+r.x*.37)*2.-1.,p-i-a)
  return (mix(mix(G(vec2(0,0)),G(vec2(1,0)),f.x),mix(G(vec2(0,1)),G(vec2(1,1)),f.x),f.y))*.9+.5;}
float fb(vec2 u,vec2 r,int k){float a=.5,t=0.,s=0.;for(int i=0;i<k;i++){t+=a*n(u*r+float(i)*3.,r);s+=a;r*=2.;a*=.5;}return t/s;}
vec4 vo(vec2 u,vec2 r){vec2 p=u*r,i=floor(p),f=p-i;float a=9.,b=9.;vec2 id=vec2(0);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,r),q=g+h2(c+r)*.82+.09-f;float d=dot(q,q);if(d<a){b=a;a=d;id=c;}else if(d<b)b=d;}return vec4(sqrt(a),sqrt(b),h2(id+3.7));}
float lin(float a,float b,float x){return clamp((x-a)/(b-a),0.,1.);}
vec4 S(vec3 c,float h){return vec4(c,h);}
// returns colour (average near .5) and height; roughness is chosen in the second pass
vec4 mat_(int L,vec2 u,out float r){r=.85;float g=fb(u,vec2(64.),3),w=fb(u,vec2(4.),5);
  if(L==0){float b=0.;vec2 q=u;for(int i=0;i<4;i++){float a=float(i)*1.3;vec2 rr=i%2==0?vec2(150.,26.):vec2(34.,140.);b=max(b,n(q*rr+w*7.,rr)*(.7+.3*n(u*24.+a*5.,vec2(24.))));q=q.yx+.31;}
    float cl=smoothstep(.56,.7,n(u*14.,vec2(14.)));vec4 v=vo(u,vec2(46.));float lf=(1.-smoothstep(.25,.42,v.x))*cl;float h=mix(b,.75+.2*v.z,lf);vec3 c=mix(vec3(.24,.24,.16),vec3(.5,.62,.3),smoothstep(.35,.85,b));c=mix(c,vec3(.4,.62,.34)*(.8+.4*v.z),lf);c*=.75+.5*w;r=.92;return S(c,h);}
  if(L==1){vec3 c=vec3(.36,.29,.22)*(.7+.7*g);float h=.2+.25*w;for(int k=0;k<3;k++){vec2 rr=vec2(13.+float(k)*5.);vec4 v=vo(u+float(k)*.137,rr);float a=v.z*6.28;vec2 p=u*rr;vec4 v2=v;float d=v.x*(1.+.5*sin(a*3.+v.w*9.));float m=1.-smoothstep(.27,.33,d);vec3 lc=mix(vec3(.62,.42,.2),vec3(.5,.52,.26),v.w)*(.7+.6*v.z);float vein=.85+.15*sin(d*70.);c=mix(c,lc*vein,m);h=mix(h,.45+.16*float(k)+.12*(1.-d*2.),m);}r=.88;return S(c,h);}
  if(L==2){float wv=fb(u,vec2(3.),4);float y=u.y*9.+wv*2.2;float b=floor(y),f=fract(y);float led=smoothstep(0.,.12,f)*(1.-smoothstep(.82,1.,f)*.5);float bh=h1(vec2(mod(b,9.),4.));vec4 v=vo(u+vec2(0,wv*.05),vec2(7.,11.));float cr=smoothstep(.02,.1,v.y-v.x);float fine=fb(u,vec2(18.,42.),4);float h=(.35+.35*bh)*led+.22*cr+.3*fine;vec3 c=mix(vec3(.42,.4,.38),vec3(.6,.56,.5),bh*.6+fine*.5);c*=.62+.38*cr;c*=.8+.4*w;c=mix(c,vec3(.42,.46,.33),smoothstep(.6,.78,n(u*6.+9.,vec2(6.)))*.4);r=.82;return S(c,h*.9);}
  if(L==3){float q=sin((u.y*18.+w*3.4)*6.2832)*.5+.5;float gr=h1(floor(u*1024.));float h=.45*q*q+.25*w+.06*gr;vec3 c=vec3(.54,.5,.44)*(.86+.18*q+.16*(gr-.5));float sh=1.-smoothstep(.1,.16,vo(u,vec2(19.)).x);sh*=step(.86,vo(u,vec2(19.)).z);c=mix(c,vec3(.72,.66,.62),sh);r=.9;return S(c,h+sh*.2);}
  if(L==4){vec4 v=vo(u+(w-.5)*.03,vec2(9.));float e=v.y-v.x;float st=smoothstep(.04,.2,e);float dome=pow(clamp(e*1.5,0.,1.),.45);float fine=fb(u,vec2(28.),4);float h=st*(.45+.3*dome+.12*v.z)+.14*fine;vec3 c=mix(vec3(.29,.27,.2),mix(vec3(.46,.45,.44),vec3(.62,.56,.48),v.z)*(.72+.5*v.w),st);c*=.72+.56*fine;c=mix(c,vec3(.32,.42,.22),(1.-st)*smoothstep(.45,.6,w)*.8);r=mix(.95,.7,st);return S(c,h);}
  if(L==5){float h=.55*fb(u,vec2(5.),4)+.3*fb(u,vec2(30.),3)+.05*h1(floor(u*900.));r=.55+.3*g;return S(vec3(.5,.51,.53)*(.93+.14*h),h);}
  if(L==6){vec4 a=vo(u,vec2(22.)),b=vo(u+.37,vec2(48.));float s1=smoothstep(.02,.2,a.y-a.x),s2=smoothstep(.02,.22,b.y-b.x);float big=step(.45,a.z);float h=mix(.2+.35*s2*b.z,.4+.5*s1*a.z,big*s1);vec3 c=mix(vec3(.36,.34,.31)*(.6+.6*s2)*(.7+.6*b.w),mix(vec3(.44,.43,.43),vec3(.62,.57,.5),a.w)*(.65+.35*s1)*(.75+.5*a.z),big*s1);c*=.8+.4*g;r=.85;return S(c,h);}
  if(L==7){vec4 v=vo(u,vec2(5.,6.));float cr=smoothstep(.01,.07,v.y-v.x);float p=smoothstep(.12,.2,vo(u,vec2(60.)).x);float f=fb(u,vec2(14.),5);float h=cr*(.45+.25*v.z)+.2*f+.1*p;vec3 c=vec3(.5,.48,.5)*(.55+.45*cr)*(.6+.75*f)*(.8+.2*p);r=.7;return S(c,h);}
  if(L==8){float q=abs(fract(w*9.+u.y*2.)-.5)*2.;float pit=smoothstep(.1,.24,vo(u,vec2(38.)).x);float big=smoothstep(.08,.3,vo(u+.2,vec2(11.)).x);float h=.4+.2*q+.2*pit*big+.2*g;vec3 c=mix(vec3(.55,.5,.43),vec3(.56,.55,.53),q)*(.72+.28*pit*(.5+.5*big))*(.9+.2*g);r=.62;return S(c,h);}
  if(L==9){float m=fb(u,vec2(9.),2);float b=sin((n(u*13.+m*3.,vec2(13.))+m)*42.)*.5+.5;vec4 v=vo(u,vec2(30.));float po=smoothstep(.12,.26,v.x);float sel=smoothstep(.44,.56,n(u*5.,vec2(5.)));float h=mix(.3+.5*b,.35+.45*po,sel);vec3 c=mix(vec3(.56,.44,.4)*(.6+.5*b),vec3(.58,.5,.44)*(.5+.6*po),sel)*(.8+.4*g);r=.75;return S(c,h);}
  if(L==10){vec2 p=u*vec2(6.,12.);p.x+=mod(floor(p.y),2.)*.5;vec2 i=mod(floor(p),vec2(6.,12.)),f=fract(p);float k=h1(i+1.3);vec2 d=min(f,1.-f)*vec2(2.,1.);float e=min(d.x,d.y)+(g-.5)*.07;float st=smoothstep(.03,.13,e);float fine=fb(u,vec2(26.),4);float h=st*(.55+.22*k)+.2*fine;vec3 c=mix(vec3(.36,.34,.31),mix(vec3(.47,.46,.46),vec3(.6,.54,.47),k)*(.72+.4*h1(i+7.)),st)*(.72+.56*fine);c=mix(c,vec3(.34,.42,.24),smoothstep(.62,.75,w)*.5);r=.84;return S(c,h);}
  if(L==11){float t=fb(u*vec2(1.,1.),vec2(7.,16.),4);vec4 v=vo(u+(g-.5)*.02,vec2(3.));float cr=1.-smoothstep(.0,.012,v.y-v.x);cr*=smoothstep(.52,.6,w);float h=.5+.24*t+.1*g-cr*.3;vec3 c=vec3(.54,.53,.51)*(.84+.2*t+.12*w)*(1.-.45*cr);c=mix(c,vec3(.44,.4,.34),smoothstep(.62,.8,fb(u+.3,vec2(3.),4))*.35);r=.9;return S(c,h);}
  if(L==12||L==19){float N=L==12?5.:1.;float x=u.x*N,i=floor(x),f=fract(x);float k=h1(vec2(i,2.)),gp=L==12?smoothstep(.0,.035,min(f,1.-f)):1.;vec2 q=vec2(u.x,u.y+k);float gr=fb(q,vec2(40.,3.),4);float ring=sin((gr*3.+n(q*vec2(8.,2.),vec2(8.,2.))*4.)*9.)*.5+.5;float line=fb(q,vec2(160.,6.),2);float end=1.;if(L==12){float ey=abs(fract(u.y*2.+k)-.5);end=smoothstep(.0,.012,.5-ey);float nail=1.-smoothstep(.02,.03,length(vec2((abs(f-.5)-.3)*.2,(.5-ey-.06)*.5)));gp*=end;ring*=1.-.7*nail;}
    float h=gp*(.5+.2*ring+.25*line+.08*k);vec3 c=mix(vec3(.44,.34,.25),vec3(.64,.52,.4),ring*.55+line*.5)*(.74+.45*k)*(.35+.65*gp);r=.78;return S(c,h);}
  if(L==13){vec2 p=u*vec2(8.,10.);float ro=floor(p.y);p.x+=mod(ro,2.)*.5;vec2 i=vec2(mod(floor(p.x),8.),mod(ro,10.)),f=fract(p);float k=h1(i+2.2);float edge=min(f.x,1.-f.x);float tip=.14*k+.03;float curve=.16*pow(abs(f.x-.5)*2.,3.);float in_=smoothstep(.02,.07,edge)*smoothstep(tip,tip+.05,f.y+.02-curve*.6+.1);float fine=fb(u,vec2(50.,16.),3);float h=in_*(.3+.55*(1.-f.y)+.1*k)+.14*fine;vec3 c=mix(vec3(.45,.45,.47),vec3(.6,.52,.47),k)*(.7+.5*h1(i+5.))*(.45+.55*in_)*(.75+.5*fine);c=mix(c,vec3(.36,.45,.24),smoothstep(.6,.74,w)*.55);r=.74;return S(c,h);}
  if(L==14){float x=u.x*11.+fb(u,vec2(5.,3.),3)*3.;float rd=abs(fract(x)-.5)*2.;float pl=smoothstep(.0,.35,abs(sin((u.y*9.+h1(vec2(mod(floor(x),11.),1.))*5.+w*2.)*3.1416)));float h=pow(rd,.7)*(.55+.3*pl)+.25*fb(u,vec2(40.,10.),3);vec3 c=mix(vec3(.27,.22,.18),vec3(.62,.54,.45),h);c=mix(c,vec3(.4,.48,.28),smoothstep(.58,.72,w)*.45);r=.92;return S(c,h);}
  if(L==15){vec4 v=vo(u,vec2(14.));float dent=smoothstep(.0,.6,v.x);float br=fb(u,vec2(8.,140.),3);float pat=smoothstep(.55,.68,fb(u,vec2(5.),5));float h=.5+.22*dent+.14*br;vec3 c=mix(vec3(.62,.54,.38)*(.8+.3*br),vec3(.32,.52,.46),pat*.7);r=mix(.32+.2*br,.8,pat);return S(c,h);}
  if(L==16){vec2 p=u*72.;vec2 i=floor(p),f=fract(p)-.5;float od=mod(i.x+i.y,2.);float t=od<.5?cos(f.x*3.1)*(.6+.4*cos(f.y*6.)):cos(f.y*3.1)*(.6+.4*cos(f.x*6.));float h=.25+.65*t;vec3 c=vec3(.52)*(.78+.3*t)*(.92+.16*h1(mod(i,72.)))*(.9+.2*w);r=.95;return S(c,h);}
  if(L==17){vec4 v=vo(u+(w-.5)*.12,vec2(4.)),v2=vo(u+(g-.5)*.03,vec2(9.));float cr=1.-smoothstep(.0,.03,v.y-v.x),c2=1.-smoothstep(0.,.02,v2.y-v2.x);float bub=1.-smoothstep(.06,.12,vo(u,vec2(26.)).x);float h=.6-.25*cr-.1*c2+.1*w;vec3 c=mix(vec3(.4,.5,.56),vec3(.6,.64,.66),w)+vec3(.24)*cr+vec3(.12)*c2+.08*bub;r=.12+.35*w+.3*cr;return S(c,h);}
  {vec4 v=vo(u,vec2(20.));float cl=1.-smoothstep(.1,.75,v.x);float f=fb(u,vec2(90.),3);float h=.55*cl+.4*f;vec3 c=mix(vec3(.24,.32,.12),vec3(.58,.68,.3),h)*(.8+.4*v.z);r=.95;return S(c,h);}
}`,xp="out vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";function yp(i,t,e){let n=()=>new jr(t,t,Ga.length,{format:Tn,type:ln,depthBuffer:!1,generateMipmaps:!0,minFilter:Wi,magFilter:je,wrapS:bs,wrapT:bs,anisotropy:e}),s=n(),r=n(),a=new Gi(-1,1,1,-1,0,1),o=new Mi,l={value:0},c={value:1/t},h={value:1},u=new Ue({glslVersion:br,uniforms:{uL:l},vertexShader:xp,fragmentShader:gp+"void main(){float r;vec4 m=mat_(uL,vUv,r);o=vec4(sqrt(clamp(m.rgb,0.,1.)),clamp(m.a,0.,1.));}",depthTest:!1,depthWrite:!1}),f=new Ue({glslVersion:br,uniforms:{uL:l,uP:c,uK:h,uS:{value:s.texture}},vertexShader:xp,fragmentShader:gp+`uniform mediump sampler2DArray uS;uniform float uP,uK;float H(vec2 d){return textureLod(uS,vec3(vUv+d*uP,float(uL)),0.).a;}
    void main(){float r;mat_(uL,vUv,r);vec2 g=vec2(H(vec2(1,0))-H(vec2(-1,0)),H(vec2(0,1))-H(vec2(0,-1)))*.7+vec2(H(vec2(3,0))-H(vec2(-3,0)),H(vec2(0,3))-H(vec2(0,-3)))*.3;vec2 nn=-g*uK;nn/=max(1.,length(nn)*1.05);float c=H(vec2(0)),a=0.;for(int i=0;i<8;i++){float t=float(i)*.785;vec2 d=vec2(cos(t),sin(t));a+=max(0.,H(d*5./(uP*1024.))-c)+max(0.,H(d*12./(uP*1024.))-c);}o=vec4(nn*.5+.5,r,clamp(1.-a*.32,0.,1.));}`,depthTest:!1,depthWrite:!1}),d=new Wt(new Dn(2,2),u);d.frustumCulled=!1,o.add(d);let p={turf:2.2,sand:2.6,snow:2,strata:3.4,plaster:2.4,brass:1.8,weave:1.6,ice:1.4,cobble:3.6,brick:3.4,slate:3,bark:3.2};for(let[x,m]of[[s,u],[r,f]])d.material=m,Ga.forEach((g,v)=>{l.value=v,h.value=(p[g]||2.6)*t/1024*1.1,x.texture.generateMipmaps=v===Ga.length-1,i.setRenderTarget(x,v),i.render(o,a)});return i.setRenderTarget(null),u.dispose(),f.dispose(),Nt.uTexA.value=s.texture,Nt.uTexB.value=r.texture,[s,r]}function vp(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new aa(s);return r.colorSpace=n?Pn:fi,r.anisotropy=8,r}var tt=Math.PI*2,Qt=(i,t=0,e=1)=>i<t?t:i>e?e:i,At=(i,t,e)=>i+(t-i)*e,Rt=(i,t,e)=>{let n=Qt((e-i)/(t-i));return n*n*(3-2*n)},$t=(i,t,e,n)=>At(i,t,1-Math.exp(-e*n)),Nv=(i,t)=>{let e=(t-i)%tt;return e>Math.PI&&(e-=tt),e<-Math.PI&&(e+=tt),e},di=(i,t,e,n)=>i+Nv(i,t)*(1-Math.exp(-e*n));function Ge(i){let t=i*2654435761>>>0||1,e=()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return e.range=(n,s)=>n+(s-n)*e(),e.int=(n,s)=>Math.floor(e.range(n,s+1)),e.pick=n=>n[Math.floor(e()*n.length)],e.sign=()=>e()<.5?-1:1,e}var _p=(i,t,e)=>{let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,1274126177);return n=Math.imul(n^n>>>13,1274126177),(n^n>>>16)>>>0},Uv=Array.from({length:16},(i,t)=>[Math.cos(t/16*tt),Math.sin(t/16*tt)]);function Me(i,t,e=0){let n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s,o=r*r*r*(r*(r*6-15)+10),l=a*a*a*(a*(a*6-15)+10),c=(p,x,m,g)=>{let v=Uv[_p(p,x,e)&15];return v[0]*m+v[1]*g},h=c(n,s,r,a),u=c(n+1,s,r-1,a),f=c(n,s+1,r,a-1),d=c(n+1,s+1,r-1,a-1);return(h+(u-h)*o+(f-h)*l+(h-u-f+d)*o*l)*1.5}function He(i,t,e=4,n=0,s=.5,r=2.03){let a=1,o=1,l=0,c=0;for(let h=0;h<e;h++)l+=Me(i*o,t*o,n+h*17)*a,c+=a,a*=s,o*=r;return l/c}function Rr(i,t,e=4,n=0){let s=1,r=1,a=0,o=0,l=1;for(let c=0;c<e;c++){let h=1-Math.abs(Me(i*r,t*r,n+c*31));h*=h,a+=h*s*l,l=Qt(h*1.6),o+=s,s*=.5,r*=2.07}return a/o}function Us(i,t,e=0){let n=Math.floor(i),s=Math.floor(t),r=9,a=9,o=0;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let h=_p(n+c,s+l,e),u=n+c+(h&1023)/1023,f=s+l+(h>>>10&1023)/1023,d=Math.hypot(u-i,f-t);d<r?(a=r,r=d,o=(h>>>20&1023)/1023):d<a&&(a=d)}return[r,a,o]}function Ru(i,t=2){let e=[];for(let n=0;n<i.length-1;n++){let s=i[n-1]||i[n],r=i[n],a=i[n+1],o=i[n+2]||a,l=Math.max(2,Math.round(Math.hypot(a[0]-r[0],a[1]-r[1])/t));for(let c=0;c<l;c++){let h=c/l,u=h*h,f=u*h;e.push([0,1].map(d=>.5*(2*r[d]+(a[d]-s[d])*h+(2*s[d]-5*r[d]+4*a[d]-o[d])*u+(3*r[d]-s[d]-3*a[d]+o[d])*f)))}}return e.push(i[i.length-1].slice(0,2)),e}function zv(i){let t=i.bones,e=Object.keys(t),n={};for(let C of e){let[D,F,k,H]=t[C];n[C]=D?[n[D][0]+F,n[D][1]+k,n[D][2]+H]:[F,k,H]}let s=i.parts.map(C=>{let D=C[10]||{},F=new mt(C[9]);return{b:e.indexOf(C[0]),a:[C[1],C[2],C[3]],d:[C[4]-C[1],C[5]-C[2],C[6]-C[3]],r1:C[7],r2:C[8],c:F,fur:D.fur??1,k:D.k??i.k??.08,sc:[D.sx||1,D.sy||1,D.sz||1]}});for(let C of s)C.l=C.d[0]**2+C.d[1]**2+C.d[2]**2||1e-9,C.m=Math.min(...C.sc);let r=(C,D,F,k)=>{D=(D-C.a[0])/C.sc[0],F=(F-C.a[1])/C.sc[1],k=(k-C.a[2])/C.sc[2];let H=Qt((D*C.d[0]+F*C.d[1]+k*C.d[2])/C.l);return(Math.hypot(D-C.d[0]*H,F-C.d[1]*H,k-C.d[2]*H)-At(C.r1,C.r2,H))*C.m},a=(C,D,F)=>{let k=1e9;for(let H of s){let G=r(H,C,D,F),$=H.k,nt=Math.max($-Math.abs(k-G),0)/$;k=Math.min(k,G)-nt*nt*$*.25}return k},o=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let C of s)for(let D=0;D<3;D++){let F=Math.max(C.r1,C.r2)*C.sc[D]+.1,k=C.a[D],H=C.a[D]+C.d[D]*C.sc[D];o[D]=Math.min(o[D],k-F,H-F),l[D]=Math.max(l[D],k+F,H+F)}let c=Math.max(...l.map((C,D)=>C-o[D]))/(i.res||88),h=l.map((C,D)=>Math.ceil((C-o[D])/c)+1),[u,f,d]=h,p=4,x=new Float32Array(u*f*d).fill(9);for(let C=0;C<d;C+=p)for(let D=0;D<f;D+=p)for(let F=0;F<u;F+=p){let k=p*c,H=a(o[0]+(F+p/2)*c,o[1]+(D+p/2)*c,o[2]+(C+p/2)*c),G=Math.abs(H)<k*1.35+.05;for(let $=C;$<Math.min(d,C+p);$++)for(let nt=D;nt<Math.min(f,D+p);nt++)for(let at=F;at<Math.min(u,F+p);at++)x[($*f+nt)*u+at]=G?a(o[0]+at*c,o[1]+nt*c,o[2]+$*c):H}let m=new Int32Array(u*f*d).fill(-1),g=[],v=[],M=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],_=(C,D,F)=>(F*f+D)*u+C;for(let C=0;C<d-1;C++)for(let D=0;D<f-1;D++)for(let F=0;F<u-1;F++){let k=[],H=0;for(let _t=0;_t<8;_t++)k[_t]=x[_(F+(_t&1),D+(_t>>1&1),C+(_t>>2))],k[_t]<0&&(H|=1<<_t);if(H===0||H===255)continue;let G=0,$=0,nt=0,at=0;for(let[_t,Y]of M)if((H>>_t&1)!==(H>>Y&1)){let lt=k[_t]/(k[_t]-k[Y]);G+=At(_t&1,Y&1,lt),$+=At(_t>>1&1,Y>>1&1,lt),nt+=At(_t>>2,Y>>2,lt),at++}m[_(F,D,C)]=g.length/3,g.push(o[0]+(F+G/at)*c,o[1]+(D+$/at)*c,o[2]+(C+nt/at)*c)}let E=(C,D,F,k,H)=>{C<0||D<0||F<0||k<0||(H?v.push(C,D,F,C,F,k):v.push(C,F,D,C,k,F))};for(let C=1;C<d-1;C++)for(let D=1;D<f-1;D++)for(let F=1;F<u-1;F++){let k=x[_(F,D,C)]<0;k!==x[_(F+1,D,C)]<0&&E(m[_(F,D-1,C-1)],m[_(F,D,C-1)],m[_(F,D,C)],m[_(F,D-1,C)],k),k!==x[_(F,D+1,C)]<0&&E(m[_(F-1,D,C-1)],m[_(F-1,D,C)],m[_(F,D,C)],m[_(F,D,C-1)],k),k!==x[_(F,D,C+1)]<0&&E(m[_(F-1,D-1,C)],m[_(F,D-1,C)],m[_(F,D,C)],m[_(F-1,D,C)],k)}let S=g.length/3,y=new Float32Array(S*3),w=new Float32Array(S*3),P=new Float32Array(S),b=new Uint16Array(S*4),R=new Float32Array(S*4),I=c*.6;for(let C=0;C<S;C++){let D=g[C*3],F=g[C*3+1],k=g[C*3+2],H=a(D+I,F,k)-a(D-I,F,k),G=a(D,F+I,k)-a(D,F-I,k),$=a(D,F,k+I)-a(D,F,k-I),nt=Math.hypot(H,G,$)||1;H/=nt,G/=nt,$/=nt;let at=a(D,F,k);D-=H*at*.8,F-=G*at*.8,k-=$*at*.8,g[C*3]=D,g[C*3+1]=F,g[C*3+2]=k,y[C*3]=H,y[C*3+1]=G,y[C*3+2]=$;let _t=0,Y=0,lt=0,Tt=0,Ut=0,ht=new Map;for(let Ft of s){let ne=r(Ft,D,F,k),j=Math.exp(-Math.max(ne,0)*(i.crisp||70)),ut=Math.exp(-Math.max(ne,0)*24);_t+=j,Y+=Ft.c.r*j,lt+=Ft.c.g*j,Tt+=Ft.c.b*j,Ut+=Ft.fur*j,ht.set(Ft.b,Math.max(ht.get(Ft.b)||0,ut))}w[C*3]=Y/_t,w[C*3+1]=lt/_t,w[C*3+2]=Tt/_t;let zt=1;for(let Ft of i.bare||[])zt=Math.min(zt,Qt((Math.hypot(Math.abs(D)-Ft[0],F-Ft[1],k-Ft[2])/Ft[3]-.92)/.5));P[C]=Ut/_t*zt;let Re=[...ht].sort((Ft,ne)=>ne[1]-Ft[1]).slice(0,4).map(([Ft,ne])=>[Ft,ne**3]),Vt=Re.reduce((Ft,ne)=>Ft+ne[1],0);Re.forEach(([Ft,ne],j)=>{b[C*4+j]=Ft,R[C*4+j]=ne/Vt})}let N=new ye;return N.setAttribute("position",new Ht(g,3)),N.setAttribute("normal",new pe(y,3)),N.setAttribute("color",new pe(w,3)),N.setAttribute("aFur",new pe(P,1)),N.setAttribute("skinIndex",new pe(b,4)),N.setAttribute("skinWeight",new pe(R,4)),N.setIndex(v),{geo:N,names:e,at:n,bones:t}}function Fv(i,t,e={}){let n=new Ye({vertexColors:!0,roughness:e.rough??.86,metalness:e.metal||0});return tn(n,"fur"+(i>0?1:0),s=>{s.uniforms.uSh={value:i},s.uniforms.uLen={value:t},s.uniforms.uDn={value:e.dens||95},s.uniforms.uFlash=e.flash;let r=s.vertexShader;r=Kt(r,"#include <common>",`#include <common>
attribute float aFur;varying float vF;varying vec3 vB;varying vec3 vBN;uniform float uSh,uLen;uniform float uTime;`),r=Kt(r,"#include <begin_vertex>","vF=aFur;vB=position;vBN=normal;vec3 comb=normalize(normal+vec3(0.,-.55,-.25)*uSh);vec3 transformed=position+comb*uSh*uLen*aFur;transformed.x+=sin(uTime*2.+position.y*6.)*.004*uSh;"),s.vertexShader=r;let a=s.fragmentShader;a=Kt(a,"#include <common>",`#include <common>
varying float vF;varying vec3 vB;varying vec3 vBN;uniform float uSh,uDn,uFlash;${hn}`),a=Kt(a,"#include <map_fragment>",`float st=vn3(vB*uDn*2.1)*.6+vn3(vB*uDn*.8+5.)*.4;${i>0?"if(vF<.12||st<uSh*.6+.2)discard;":""}float big=vn3(vB*7.);diffuseColor.rgb*=mix(1.,mix(.62,1.2,uSh)*(.84+.34*st)*(.9+.2*big),smoothstep(.1,.3,vF));${i>0?"":"if(vF<.25){float wv=sin(vB.x*260.)*sin(vB.y*260.);diffuseColor.rgb*=.95+.08*wv+.1*big;}"}`),a=Kt(a,"#include <emissivemap_fragment>","vec3 vd=normalize(vAir-cameraPosition);vec3 wN=normalize((vec4(normal,0.)*viewMatrix).xyz);float rim=pow(1.-max(dot(wN,-vd),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*(uHor*.35+uSunCol*.22)*rim*(.4+vF*.6);totalEmissiveRadiance+=vec3(1.,.5,.35)*uFlash;"),s.fragmentShader=a})}var bp=14,Sp=i=>{bp=i},Mp=new Map,zs=class{constructor(t,e,n={}){let s=Mp.get(t);s||Mp.set(t,s=zv(e)),this.root=new We,this.b={};let r=[];this.rest={};for(let c of s.names){let[h,u,f,d]=s.bones[c],p=new cr;p.position.set(u,f,d),this.b[c]=p,this.rest[c]=[u,f,d],h?this.b[h].add(p):this.root.add(p),r.push(p)}this.root.updateMatrixWorld(!0);let a=new ia(r);this.flash={value:0};let o=Math.round((n.shells??1)*bp),l=e.fur??.05;this.skins=[];for(let c=0;c<=o;c++){let h=new na(s.geo,Fv(c/Math.max(1,o),l,{...e.mat,flash:this.flash}));if(h.bind(a,new Yt),h.castShadow=c===0,h.receiveShadow=!0,h.frustumCulled=!1,c&&(h.renderOrder=.1+c*.001),this.root.add(h),this.skins.push(h),!l)break}for(let c of e.extra||[])c(this);this.def=e}add(t,e,n,s,r){let a=this.b[t];return e.position.set(n,s,r),a.add(e),e.castShadow=!0,e}pose(t,e=0,n=0,s=0){let r=this.b[t];r&&r.rotation.set(e,n,s)}},wp=(i,t=.12,e=0)=>{let n=new Ye({color:i,roughness:t});return e&&(n.emissive.set(i),n.emissiveIntensity=e),tn(n,"plain")},fc=wp;function jn(i,t,e){let n=new We,s=e.r,r=new ya({color:"#ffffff",roughness:.08,clearcoat:1,clearcoatRoughness:.04});tn(r,"eye",l=>{l.uniforms.uIr={value:new mt(e.iris)},l.vertexShader=Kt(l.vertexShader,"#include <common>",`#include <common>
varying vec3 vQ;`),l.vertexShader=Kt(l.vertexShader,"#include <begin_vertex>",`#include <begin_vertex>
vQ=normalize(position);`);let c=l.fragmentShader;c=Kt(c,"#include <common>",`#include <common>
varying vec3 vQ;uniform vec3 uIr;${hn}`),c=Kt(c,"#include <map_fragment>",`vec2 q=vQ.xy;float d=length(q);if(vQ.z<0.)d=2.;float a=atan(q.y,q.x);vec3 c=vec3(.95,.94,.92);float ray=vn(vec2(a*9.,d*7.));vec3 ir=uIr*(.45+.75*ray)*(.6+1.*smoothstep(.62,.25,d))*(1.+.9*smoothstep(.1,-.55,q.y));c=mix(c,ir,1.-smoothstep(${e.size||".66"},${e.size||".66"}+.03,d));c=mix(c,vec3(.03),smoothstep(.56,.65,d)*(1.-smoothstep(.65,.7,d))*.75);c=mix(c,vec3(.012,.01,.016),1.-smoothstep(.33,.37,d));c=mix(c,vec3(3.),1.-smoothstep(.1,.13,length(q-vec2(-.22,.27))));c=mix(c,vec3(1.6),1.-smoothstep(.045,.065,length(q-vec2(.2,-.2))));diffuseColor.rgb=c;`),l.fragmentShader=c});let a=new Wt(new Qe(s,36,28),r);n.add(a);let o=new Wt(new Qe(s*1.07,30,16,0,tt,0,Math.PI/2),tn(new Ye({color:e.lid,roughness:.9}),"plain"));return o.rotation.x=-.9,n.add(o),n.userData.lid=o,n.rotation.set(e.rx||0,t*(e.ry??.32),0),i.add(e.bone||"head",n,t*e.x,e.y,e.z),(i.eyes??=[]).push(n),n}function Wa(i,t,e,n,s,r,a,o={}){let l=new Wt(new Qe(e,24,18),wp(a,o.rough??.25,o.glow));return l.scale.set(o.sx||1,o.sy||1,o.sz||1),i.add(t,l,n,s,r)}var Pe=200,Ct=513,Fe=Pe*2/(Ct-1),dc=class{constructor(t){let e=this.h=new Float32Array(Ct*Ct),n=this.path=new Float32Array(Ct*Ct),s=this.cover=new Float32Array(Ct*Ct);this.map=t;for(let a=0,o=0;a<Ct;a++)for(let l=0;l<Ct;l++,o++)e[o]=t.height(l*Fe-Pe,a*Fe-Pe);s.fill(1);for(let a of t.pads||[])this.pad(a);this.routes=(t.paths||[]).map(a=>this.carve(a));for(let a of t.pads||[])this.pad(a,!0);this.streams=(t.streams||[]).map(a=>this.stream(a));let r=e.slice();for(let a=1;a<Ct-1;a++)for(let o=1;o<Ct-1;o++){let l=a*Ct+o;e[l]=r[l]*.6+(r[l-1]+r[l+1]+r[l-Ct]+r[l+Ct])*.1}this.shade()}pad(t,e){let n=t.y??(t.y=this.raw(t.x,t.z)),s=t.r+(t.soft??10);this.each(t.x,t.z,s,(r,a,o)=>{let l=Math.hypot(a-t.x,o-t.z),c=1-Rt(t.r,s,l);this.h[r]=At(this.h[r],n,e?Rt(0,.5,c)*c:c),t.bare&&(this.path[r]=Math.max(this.path[r],(1-Rt(t.r*.82,t.r*1.08,l+Me(a*.5,o*.5,3)*1.2))*t.bare)),t.clear!==0&&(this.cover[r]=Math.min(this.cover[r],Rt(t.r*.8,t.r*1.25,l)))})}carve(t){let e=Ru(t.pts,1.5),n=t.w??3,s=t.soft??9,r=t.slope??.42,a=e.map(l=>this.raw(l[0],l[1]));t.min!=null&&(a=a.map(l=>Math.max(l,t.min)));for(let l=0;l<14;l++)a=a.map((c,h)=>h===0||h===a.length-1?c:(a[h-1]+c*2+a[h+1])/4);for(let l=0;l<60;l++)for(let c=1;c<a.length;c++){let h=Math.hypot(e[c][0]-e[c-1][0],e[c][1]-e[c-1][1])*r,u=a[c]-a[c-1];if(Math.abs(u)>h){let f=(Math.abs(u)-h)*Math.sign(u)/2;c-1>0&&(a[c-1]+=f),c<a.length-1&&(a[c]-=f)}}let o=new Map;e.forEach((l,c)=>this.each(l[0],l[1],n+s+1,(h,u,f)=>{let d=Math.hypot(u-l[0],f-l[1]),p=o.get(h);p||o.set(h,p=[1e9,0,0]),d<p[0]&&(p[0]=d);let x=Math.exp(-d*d/6)+1e-9;p[1]+=a[c]*x,p[2]+=x}));for(let[l,[c,h,u]]of o){let f=l%Ct*Fe-Pe,d=Math.floor(l/Ct)*Fe-Pe;this.h[l]=At(this.h[l],h/u,1-Rt(n,n+s,c));let p=c+Me(f*.35,d*.35,9)*1.1;this.path[l]=Math.max(this.path[l],(1-Rt(n*.55,n*1,p))*(t.bare??1)),this.cover[l]=Math.min(this.cover[l],Rt(n*.7,n*1.35,c))}return e.map((l,c)=>[l[0],a[c],l[1]])}stream(t){let e=Ru(t.pts,1.2),n=[],s=1e9;for(let a of e)s=Math.min(s,this.raw(a[0],a[1])),n.push(s);for(let a=0;a<3;a++)for(let o=1;o<n.length-1;o++)n[o]=(n[o-1]+n[o]*2+n[o+1])/4;let r=new Map;e.forEach((a,o)=>this.each(a[0],a[1],t.w+t.soft,(l,c,h)=>{let u=Math.hypot(c-a[0],h-a[1]),f=r.get(l);(!f||u<f[0])&&r.set(l,[u,n[o]])}));for(let[a,[o,l]]of r){let c=1-Rt(t.w*.5,t.w+t.soft,o);this.h[a]=Math.min(this.h[a],At(this.h[a],l-t.deep,c)),this.cover[a]=Math.min(this.cover[a],Rt(t.w,t.w+2.5,o)),o<t.w+1&&(this.path[a]*=.2)}return{w:t.w,pts:e.map((a,o)=>[a[0],n[o]-t.deep+.75,a[1]])}}each(t,e,n,s){let r=Math.max(0,Math.ceil((t-n+Pe)/Fe)),a=Math.min(Ct-1,Math.floor((t+n+Pe)/Fe)),o=Math.max(0,Math.ceil((e-n+Pe)/Fe)),l=Math.min(Ct-1,Math.floor((e+n+Pe)/Fe));for(let c=o;c<=l;c++)for(let h=r;h<=a;h++)s(c*Ct+h,h*Fe-Pe,c*Fe-Pe)}raw(t,e){return this.sample(this.h,t,e)}sample(t,e,n){let s=Qt((e+Pe)/Fe,0,Ct-1.001),r=Qt((n+Pe)/Fe,0,Ct-1.001),a=s|0,o=r|0,l=s-a,c=r-o,h=o*Ct+a;return(t[h]*(1-l)+t[h+1]*l)*(1-c)+(t[h+Ct]*(1-l)+t[h+Ct+1]*l)*c}y(t,e){return this.sample(this.h,t,e)}normal(t,e,n=.8){let s=this.y(t-n,e)-this.y(t+n,e),r=this.y(t,e-n)-this.y(t,e+n),a=Math.hypot(s,2*n,r);return[s/a,2*n/a,r/a]}slope(t,e){return 1-this.normal(t,e)[1]}shade(){let{h:t}=this,e=this.ao=new Float32Array(Ct*Ct),n=12,s=[1.5,3,6,11,19,32];for(let r=0;r<Ct;r+=2)for(let a=0;a<Ct;a+=2){let o=r*Ct+a,l=0;for(let c=0;c<n;c++){let h=Math.cos(c/n*6.2832),u=Math.sin(c/n*6.2832),f=0;for(let d of s){let p=a+h*d|0,x=r+u*d|0;if(p<0||x<0||p>=Ct||x>=Ct)break;f=Math.max(f,(t[x*Ct+p]-t[o])/(d*Fe))}l+=1-f/Math.sqrt(1+f*f)}e[o]=l/n}for(let r=0;r<Ct;r+=2)for(let a=1;a<Ct;a+=2)e[r*Ct+a]=(e[r*Ct+a-1]+e[r*Ct+a+1])/2;for(let r=1;r<Ct;r+=2)for(let a=0;a<Ct;a++)e[r*Ct+a]=(e[(r-1)*Ct+a]+e[(r+1)*Ct+a])/2}};function Ep(i,t){let e=new Float32Array(Ct*Ct);e.set(i.h);let n=new Bi(e,Ct,Ct,Mr,cn);n.minFilter=n.magFilter=Be,n.needsUpdate=!0;let s=new Uint8Array(Ct*Ct*4);for(let a=0,o=0;a<Ct;a++)for(let l=0;l<Ct;l++,o++){let c=l*Fe-Pe,h=a*Fe-Pe;s[o*4]=i.path[o]*255,s[o*4+1]=Qt(i.ao[o])*255,s[o*4+2]=i.cover[o]*255;let u=0;if(t.look.pools&&i.path[o]<.1){let f=Us(c*.034+Me(c*.02,h*.02,1)*.4,h*.034,9);u=Rt(.09,.16,f[1]-f[0])*Rt(.4,.6,kv(f[2]*7.3)+.1)*Rt(.06,.02,i.slope(c,h))}s[o*4+3]=u*255}let r=new Bi(s,Ct,Ct,Tn,ln);return r.minFilter=je,r.magFilter=je,r.needsUpdate=!0,Nt.uHeight.value=n,Nt.uCtl.value=r,[n,r]}var kv=i=>i-Math.floor(i),pc=`
uniform highp sampler2D uHeight;uniform sampler2D uCtl;
float hgt(vec2 p){vec2 u=clamp((p+${Pe}.)/${Fe.toFixed(8)},0.,${Ct-1}.001-.002),i=floor(u),f=u-i;ivec2 q=ivec2(i);return mix(mix(texelFetch(uHeight,q,0).r,texelFetch(uHeight,min(q+ivec2(1,0),${Ct-1}),0).r,f.x),mix(texelFetch(uHeight,min(q+ivec2(0,1),${Ct-1}),0).r,texelFetch(uHeight,min(q+ivec2(1,1),${Ct-1}),0).r,f.x),f.y);}
vec2 cuv(vec2 p){return ((p+${Pe}.)/${Fe.toFixed(8)}+.5)/${Ct}.;}
`;function Ov(i){let t=new Ye({roughness:1}),e=i.tex.map(s=>yn[s]),n=i.tint.map(s=>new mt(s));return tn(t,"ground",s=>{s.uniforms.uTL={value:e},s.uniforms.uTC={value:n},s.uniforms.uGA={value:new mt(i.grass.a)},s.uniforms.uGB={value:new mt(i.grass.b)},s.vertexShader=Kt(s.vertexShader,"#include <common>",`#include <common>
varying vec3 vW;varying vec3 vNW;`),s.vertexShader=Kt(s.vertexShader,"#include <project_vertex>",`#include <project_vertex>
vW=transformed;vNW=objectNormal;`);let r=s.fragmentShader;r=Kt(r,"#include <common>",`#include <common>
varying vec3 vW;varying vec3 vNW;uniform float uTL[5];uniform vec3 uTC[5];uniform vec3 uGA,uGB;uniform sampler2D uCtl;uniform float uSea,uPools,uGrow,uIce,uEmber;${hn}${Ha}
vec2 cuv(vec2 p){return ((p+${Pe}.)/${Fe.toFixed(8)}+.5)/${Ct}.;}
vec3 gN;float gR,gO;vec3 gE;`),r=Kt(r,"#include <map_fragment>",`
      vec3 p=vW,n0=normalize(vNW);vec4 ct=texture2D(uCtl,cuv(p.xz));float dist=length(p-cameraPosition),far=smoothstep(26.,90.,dist);
      float m1=vn(p.xz*.11),m2=fb(p.xz*.027),m3=vn(p.xz*.9),steep=1.-n0.y;
      float wr=smoothstep(.17,.33,steep+(m3-.5)*.12+(m1-.5)*.1);
      float shoreT=uWater+1.1+(m1-.5)*1.4;float ws=max(1.-smoothstep(shoreT-.5,shoreT+.7,p.y),uSea*(1.-smoothstep(4.6,7.4,p.y+(m1-.5)*2.))*.9);
      float wp=ct.r;float wl=smoothstep(.5,.72,m2+(m3-.5)*.25)*(1.-wp);
      Surf a=tx(p.xz*.42,uTL[0]);{Surf a2=tx(p.xz*.093+.3,uTL[0]);a.c=mix(a.c,a.c*(.45+.55*a2.c),.7);}
      vec3 gt=mix(uGA,uGB,clamp(m2*1.3-.2+(m3-.5)*.35,0.,1.));a.c*=mix(gt,uTC[0],.25)*1.05;
      if(wl>.01){Surf b=tx(p.xz*.36+.1,uTL[1]);b.c*=uTC[1];a=mixS(a,b,hb(wl*.52,a.h,b.h));}
      if(ws>.01){Surf b=tx(p.xz*.23,uTL[3]);b.c*=uTC[3];a=mixS(a,b,hb(ws,a.h,b.h));}
      if(wp>.01){Surf b=tx(p.xz*.31,uTL[4]);b.c*=uTC[4]*(.8+.35*m1);a=mixS(a,b,hb(clamp(wp*1.25-.08,0.,1.),a.h,b.h));}
      vec3 wn=normalize(vec3(a.n+n0.xz,n0.y).xzy);
      if(wr>.01){Surf b;vec3 bn;tri(p,n0,uTL[2],.17,b,bn);Surf d;vec3 dn;tri(p,n0,uTL[2],.71,d,dn);b.c*=mix(vec3(1.),d.c,.55)*uTC[2]*(.66+.45*m2)*(.72+.5*smoothstep(.25,.75,vn(vec2(p.y*.62+m2*5.,m1*2.))));b.c=mix(b.c,b.c*vec3(.82,.95,.7),smoothstep(.5,.75,m1)*.5);float t=hb(wr,a.h,b.h);a=mixS(a,b,t);wn=normalize(mix(wn,normalize(bn*.75+dn*.45),t));}
      // season: snow lies on whatever faces up, and thins out in patches as it melts
      float sn=uSnow*1.9-.45-(1.-n0.y)*1.7*(1.+m3)-(1.-ct.g)*.35-a.h*.5+(m2-.5)*1.5-wp*(.42+.5*a.h);sn=clamp(sn*2.2,0.,1.)*step(.001,uSnow);
      float glit=0.;if(sn>.01){Surf b=tx(p.xz*.27,${yn.snow}.);b.c*=vec3(.86,.9,1.);b.c=mix(b.c,b.c*vec3(.8,.86,.98),wp*.6);a=mixS(a,b,sn);wn=normalize(mix(wn,vec3(b.n*.8+n0.xz,n0.y).xzy,sn));vec3 vd=normalize(cameraPosition-p);glit=pow(h21(floor(p.xz*90.)),60.)*sn*step(.7,fract(dot(vd,vec3(7.3,5.1,9.7))+h21(floor(p.xz*90.)+3.)))*(1.-far);}
      // damp ground by the water, and light rippling over the sea bed
      float wet=1.-smoothstep(uWater+.05,uWater+.75+(m3-.5)*.4,p.y);a.c*=mix(1.,.55,wet*(1.-uIce*.6));a.r=mix(a.r,.28,wet*.7);
      if(p.y<uWater&&uIce<.5){vec2 q=p.xz*.55;float t=uTime*.55;float c1=vn(q+vec2(t,-t*.7)),c2=vn(q*1.7-vec2(t*.8,t));float ca=pow(1.-abs(c1+c2-1.),9.);a.c*=1.+ca*1.6*smoothstep(0.,1.,uWater-p.y)*exp(-(uWater-p.y)*.22);}
      float pool=ct.a*uPools;if(pool>.02){float rp=fb(p.xz*2.2+uTime*vec2(.25,.17)),r2=fb(p.xz*2.2-uTime*vec2(.2,.23)+5.);vec3 pc=mix(vec3(.55,.86,.82),vec3(.13,.55,.62),smoothstep(.2,1.,pool));a.c=mix(a.c,pc,smoothstep(.1,.45,pool)*.88);wn=normalize(mix(wn,vec3((rp-.5)*.22,1.,(r2-.5)*.22),smoothstep(.15,.4,pool)));a.r=mix(a.r,.05,smoothstep(.15,.4,pool));}
      gE=vec3(0.);if(uEmber>0.){float cr=smoothstep(.62,.9,1.-a.o+wr*.25)*wr;gE=vec3(1.,.28,.06)*cr*uEmber*(1.2+.5*sin(uTime*.8+m2*20.))*uNight*2.;}
      diffuseColor.rgb=min(a.c*mix(.82,1.,ct.g),vec3(.96));gN=normalize(mix(wn,n0,far*.35));gR=clamp(a.r-glit*.5,.05,1.);gO=a.o*mix(.35,1.,ct.g);gE+=glit*uSunCol*.5;{vec3 dn=fwidth(gN);gR=clamp(sqrt(gR*gR+min(dot(dn,dn)*.5,.3)),.05,1.);}`),r=Kt(r,"#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(gN,0.)).xyz);"),r=Kt(r,"#include <roughnessmap_fragment>","float roughnessFactor=gR;"),r=Kt(r,"#include <emissivemap_fragment>","totalEmissiveRadiance+=gE;"),r=Kt(r,"#include <aomap_fragment>","reflectedLight.indirectDiffuse*=gO;reflectedLight.indirectSpecular*=gO*gO;reflectedLight.directDiffuse*=mix(.8,1.,gO);"),s.fragmentShader=r})}function Tp(i,t){let e=new We,n=Ov(t),s=8,r=(Ct-1)/s,a=[],o=i.h,l=h=>{let u=r/h,f=[],d=r+3,p=(x,m)=>(m+1)*d+x+1;for(let x=-1;x<=u;x++)for(let m=-1;m<=u;m++){let g=m<0?-1:m*h,v=m<0?0:m===u?r+1:(m+1)*h,M=x<0?-1:x*h,_=x<0?0:x===u?r+1:(x+1)*h,E=p(g,M),S=p(v,M),y=p(g,_),w=p(v,_);m+x&1?f.push(E,y,S,S,y,w):f.push(E,y,w,E,w,S)}return f},c=[1,2,4].map(h=>new pe(new Uint32Array(l(h)),1));for(let h=0;h<s;h++)for(let u=0;u<s;u++){let f=r+3,d=new Float32Array(f*f*3),p=new Float32Array(f*f*3),x=0,m=1e9,g=-1e9;for(let P=-1;P<=r+1;P++)for(let b=-1;b<=r+1;b++,x+=3){let R=Qt(b,0,r)+u*r,I=Qt(P,0,r)+h*r,N=I*Ct+R,C=b<0||P<0||b>r||P>r,D=o[N];m=Math.min(m,D),g=Math.max(g,D),d[x]=R*Fe-Pe,d[x+1]=D-(C?2.5:0),d[x+2]=I*Fe-Pe;let F=o[I*Ct+Math.max(0,R-1)]-o[I*Ct+Math.min(Ct-1,R+1)],k=o[Math.max(0,I-1)*Ct+R]-o[Math.min(Ct-1,I+1)*Ct+R],H=Math.hypot(F,2*Fe,k);p[x]=F/H,p[x+1]=2*Fe/H,p[x+2]=k/H}if(g<-9)continue;let v=(u+.5)*r*Fe-Pe,M=(h+.5)*r*Fe-Pe,_=c.map(P=>{let b=new ye;return b.setIndex(P),b}),E=new pe(d,3),S=new pe(p,3),y=new On(new U(v,(m+g)/2,M),Math.hypot(r*Fe*.72,(g-m)/2+2));for(let P of _)P.setAttribute("position",E),P.setAttribute("normal",S),P.boundingSphere=y;let w=new Wt(_[0],n);w.receiveShadow=!0,w.castShadow=!0,w.userData={geo:_,cx:v,cz:M},e.add(w),a.push(w)}return e.userData.lod=(h,u,f=1)=>{for(let d of a){let p=Math.max(Math.abs(d.userData.cx-h),Math.abs(d.userData.cz-u));d.geometry=d.userData.geo[p<60*f?0:p<130*f?1:2],d.castShadow=p<95}},e}function Ap(i){let n=[],s=[];n.push(0,0,0);for(let l=1;l<=90;l++){let c=Math.pow(l/90,2.7)*1700+l*.35;for(let h=0;h<128;h++)n.push(Math.cos(h/128*tt)*c,0,Math.sin(h/128*tt)*c)}for(let l=0;l<128;l++)s.push(0,1+(l+1)%128,1+l);for(let l=0;l<89;l++)for(let c=0;c<128;c++){let h=1+l*128+c,u=1+l*128+(c+1)%128;s.push(h,u,h+128,u,u+128,h+128)}let r=new ye;r.setAttribute("position",new Ht(n,3)),r.setIndex(s);let a=new Ue({transparent:!0,depthWrite:!1,side:ze,uniforms:{uSh:{value:new mt(i.water[0])},uDp:{value:new mt(i.water[1])}},vertexShader:`uniform float uTime,uWater,uIce;varying vec3 vP;${pc}
      void main(){vec3 p=position;p.xz+=cameraPosition.xz;p.xz=vec2(p.x,p.z);float d=length(position.xz);vec2 q=p.xz;float w=(sin(q.x*.42+uTime*1.1)+sin(q.y*.37-uTime*.9)+sin((q.x+q.y)*.23+uTime*.7))*.06*(1.-uIce);w*=1.-smoothstep(60.,220.,d);p.y=uWater+w;vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 vP;uniform vec3 uSh,uDp;uniform float uIce,uCloud;${qi}${hn}${pc}${Ha}
      vec2 wv(vec2 p,float s,float t){float e=.09;float a=fb(p*s+t),b=fb(p*s+vec2(e,0.)+t),c=fb(p*s+vec2(0.,e)+t);return vec2(a-b,a-c)/e;}
      void main(){vec3 v=vP-cameraPosition;float dist=length(v);vec3 d=v/dist;
        float inside=step(max(abs(vP.x),abs(vP.z)),${Pe}.);float depth=mix(14.,uWater-hgt(vP.xz),inside);if(depth<-.25)discard;
        vec2 g=(wv(vP.xz,.35,uTime*.22)*.5+wv(vP.zx,1.05,-uTime*.34)*.32+wv(vP.xz+9.,3.1,uTime*.5)*.13*exp(-dist*.03));g*=mix(1.,.32,smoothstep(20.,260.,dist));
        vec3 n=normalize(vec3(g.x*.42,1.,g.y*.42));if(cameraPosition.y<vP.y)n=-n;
        vec3 r=reflect(d,n);r.y=abs(r.y);float fr=.02+.98*pow(1.-max(dot(-d,n),0.),5.);
        vec3 sky=skyBase(r);sky=mix(sky,sky*.75+uSunCol*.2,smoothstep(.45,.8,fb(r.xz/(r.y+.25)*1.4+uTime*.01))*uCloud*.7);
        float dp=max(depth,0.),ab=1.-exp(-dp*.42);vec3 lit=(uSunCol*max(uSunDir.y,.12)*.34+uHor*.42+uZen*.2);
        vec3 body=mix(uSh,uDp,smoothstep(0.,1.,1.-exp(-dp*.2)))*lit;body+=uSh*uSunCol*.12*pow(max(dot(d,uSunDir)*.5+.5,0.),3.)*max(g.x+.3,0.);
        vec3 c=mix(body,sky,fr);float sp=pow(max(dot(r,uSunDir),0.),520.);c+=uSunCol*sp*5.;c+=uSunCol*pow(max(dot(r,uSunDir),0.),60.)*.22;
        float al=mix(.18+.8*ab,1.,fr);
        // foam lines that creep up the beach
        float fnz=fb(vP.xz*1.3+uTime*.12),band=sin(dp*5.2-uTime*1.1+fnz*5.);float foam=(1.-smoothstep(.0,.42,dp))*smoothstep(.32,.62,fnz+.18)+(1.-smoothstep(.1,1.35,dp))*smoothstep(.72,.98,band*.5+.5)*smoothstep(.4,.6,fnz);foam=clamp(foam,0.,1.)*inside;
        c=mix(c,lit*1.7+.08,foam*.85);al=max(al,foam*.9);
        if(uIce>.001){Surf s=tx(vP.xz*.11,17.);float ed=smoothstep(0.,1.4,dp);vec3 ic=s.c*mix(vec3(.72,.86,.95),vec3(.34,.58,.72),ed*.8)*(uSunCol*max(uSunDir.y,.15)*.3+uHor*.42+uZen*.2);vec3 n2=normalize(vec3(s.n.x*.35,1.,s.n.y*.35));vec3 r2=reflect(d,n2);r2.y=abs(r2.y);ic=mix(ic,skyBase(r2),.05+.7*pow(1.-max(dot(-d,n2),0.),4.));ic+=uSunCol*pow(max(dot(r2,uSunDir),0.),180.)*1.5;float drift=smoothstep(.47,.66,fb(vP.xz*.16)+(1.-ed)*.2);ic=mix(ic,lit*1.75*vec3(.93,.96,1.),drift*uSnow);
          float th=smoothstep(0.,.25,uIce*1.3-fb(vP.xz*.3)*.9);c=mix(c,ic,th);al=mix(al,.97,th);}
        if(cameraPosition.y<vP.y){c=mix(uSh*lit*1.6,sky,.35);al=.75;}
        al*=smoothstep(-.25,.03,depth);gl_FragColor=vec4(airlight(c,vP,cameraPosition),al);}`});Au(a),a.uniforms={...a.uniforms,...Nt};let o=new Wt(r,a);return o.frustumCulled=!1,o.renderOrder=5,o}var Bv=`${qi}${hn}varying vec3 vD;uniform float uStars,uCloud,uAurora,uDisc;
float cl(vec2 p){return fb(p)*.62+fb(p*2.7+3.)*.28+.05;}
void main(){vec3 d=normalize(vD);vec3 c=skyBase(d);float s=max(dot(d,uSunDir),0.);
  if(uStars>.01&&d.y>0.){vec3 q=d*190.;vec3 i=floor(q);float h=h31(i);vec3 f=fract(q)-.5;float st=step(.9925,h)*smoothstep(.32,.0,length(f-(vec3(h31(i+1.),h31(i+2.),h31(i+3.))-.5)*.4));c+=st*uStars*(.6+.9*h31(i+5.))*(.75+.25*sin(uTime*2.+h*900.))*vec3(.9,.95,1.2)*smoothstep(0.,.25,d.y)*uDisc;float mw=fb(vec2(dot(d,vec3(.8,.2,.5))*5.,dot(d,vec3(-.3,.6,.7))*2.4)*2.);c+=vec3(.16,.17,.32)*uStars*smoothstep(.45,.85,mw)*smoothstep(.55,.0,abs(dot(d,normalize(vec3(.5,.35,-.8)))))*.7;}
  // sun by day, a cratered moon by night
  float disc=smoothstep(.99955,.9998,s);if(uNight>.5){float ms=smoothstep(.9986,.99885,s);vec3 u=normalize(cross(uSunDir,vec3(0,1,0)));vec2 mp=vec2(dot(d,u),dot(d,cross(u,uSunDir)))*46.;disc=0.;c=mix(c,vec3(1.5,1.55,1.8)*(.72+.42*fb(mp+4.)),ms*uDisc);c+=vec3(.35,.42,.75)*pow(s,240.)*.7*uDisc;}
  c+=uSunCol*disc*14.*uDisc;
  if(uAurora>.01&&d.y>.02){vec2 p=d.xz/(d.y+.25);float a=0.;for(int i=0;i<9;i++){float z=1.+float(i)*.07;vec2 q=p*z;float b=vn(vec2(q.x*2.1+sin(q.y*1.7+uTime*.08)*1.2,q.y*.7+uTime*.05));a+=pow(1.-abs(b*2.-1.),9.)*(1.-float(i)/9.);}c+=mix(vec3(.1,1.,.55),vec3(.55,.25,1.),smoothstep(.15,.7,d.y))*a*.13*uAurora*smoothstep(.02,.25,d.y);}
  if(d.y>.0){vec2 p=d.xz/(d.y+.13)*1.05+uTime*vec2(.004,.002);float n=cl(p);float cov=mix(.74,.36,uCloud);float a=smoothstep(cov,cov+.24,n);if(a>.003){vec2 sd=normalize(uSunDir.xz+1e-4)*.16;float n2=cl(p+sd),n3=cl(p+sd*2.3);float shade=clamp((n-n2)*2.1+(n-n3)*1.1+.55,0.,1.);float thick=smoothstep(cov,cov+.5,n);vec3 dark=mix(uHor*.62,uZen*.62,.45)+.02,lite=uHor*.5+uSunCol*(.24+.2*uSunDir.y)*(1.-.35*uNight);vec3 k=mix(dark,lite,shade*(1.-.42*thick));k+=uSunCol*pow(s,14.)*(1.-thick)*.42;a*=smoothstep(.015,.2,d.y);c=mix(c,k,a*.94);}}
  gl_FragColor=vec4(c,1.);}`;function Cu(i=1){let t=new Ue({side:gn,depthWrite:!1,uniforms:{...Nt,uDisc:{value:i}},vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:Bv}),e=new Wt(new Ai(10,5),t);return e.frustumCulled=!1,e.renderOrder=2,e}function Rp(i,t){let e=Ge(i.seed+900),n=[];for(let s=0;s<11;s++){let r=s/11*tt+e.range(-.2,.2),a=e.range(430,1050),o=e.range(60,170),l=e.range(26,120)*(i.game===2?1.5:1),c=new Dn(2,2,44,44).rotateX(-Math.PI/2),h=c.attributes.position,u=new Float32Array(h.count*3),f=new Float32Array(h.count*3),d=new mt(i.look.tint[2]).multiplyScalar(.62),p=new mt(i.look.grass.a),x=new mt;for(let m=0;m<h.count;m++){let g=h.getX(m),v=h.getZ(m),M=Math.hypot(g,v)+Me(g*2,v*2,s)*.22,_=Math.max(0,1-M),E=Math.pow(_,.8)*(.45+.75*Math.abs(He(g*2.2+s*7,v*2.2,5,s)))*l*1.5-6;h.setXYZ(m,g*o,E,v*o)}c.computeVertexNormals();for(let m=0;m<h.count;m++){let g=c.attributes.normal.getY(m);x.copy(d).lerp(p,Rt(.55,.85,g)),x.toArray(u,m*3),f[m*3]=g>.75?yn.moss:yn.strata,f[m*3+1]=.05}c.setAttribute("color",new pe(u,3)),c.setAttribute("aMat",new pe(f,3)),c.translate(Math.cos(r)*a,0,Math.sin(r)*a),c.deleteAttribute("uv"),n.push(c)}return n}function Cp(i,t){let e=i.pts.length,n=[],s=[],r=[],a=0,o=6;i.pts.forEach((u,f)=>{let d=i.pts[Math.max(0,f-1)],p=i.pts[Math.min(e-1,f+1)],x=Math.hypot(p[0]-d[0],p[2]-d[2])||1,m=(p[2]-d[2])/x,g=-(p[0]-d[0])/x,v=Math.abs(p[1]-d[1])/x;f&&(a+=Math.hypot(u[0]-d[0],u[1]-d[1],u[2]-d[2]));for(let M=0;M<=o;M++){let _=M/o*2-1,E=i.w+2.2;n.push(u[0]+m*_*E,u[1],u[2]+g*_*E),s.push(_,a,v)}if(f)for(let M=0;M<o;M++){let _=(f-1)*(o+1)+M;r.push(_,_+1,_+o+1,_+1,_+o+2,_+o+1)}});let l=new ye;l.setAttribute("position",new Ht(n,3)),l.setAttribute("aS",new Ht(s,3)),l.setIndex(r),l.computeVertexNormals();let c=new Ue({transparent:!0,depthWrite:!1,side:ze,uniforms:{...Nt,uSh:{value:new mt(t.water[0])}},vertexShader:"attribute vec3 aS;varying vec3 vS,vP;void main(){vS=aS;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vS,vP;uniform vec3 uSh;${qi}${hn}void main(){float t=uTime*2.2;vec2 q=vec2(vS.x*4.,vS.y*.8-t);float a=fb(q*vec2(1.,.8)),b=fb(q*vec2(2.3,1.1)+4.-t*.3);vec3 d=normalize(vP-cameraPosition);vec3 n=normalize(vec3((a-.5)*.5,1.,(b-.5)*.5));vec3 r=reflect(d,n);r.y=abs(r.y);float fr=.03+.9*pow(1.-max(dot(-d,n),0.),4.);vec3 lit=uSunCol*max(uSunDir.y,.12)*.36+uHor*.42+uZen*.2;vec3 c=mix(uSh*lit*.8,skyBase(r),fr);float ed=smoothstep(.72,.98,abs(vS.x)+(a-.5)*.25),fall=smoothstep(.22,.7,vS.z);float fo=clamp(fall*smoothstep(.3,.62,b+fall*.25)+smoothstep(.6,.8,a+b*.3)*.35+ed*smoothstep(.4,.6,a)*.8,0.,1.);c=mix(c,lit*1.8+.05,fo);c+=uSunCol*pow(max(dot(r,uSunDir),0.),200.)*2.;gl_FragColor=vec4(airlight(c,vP,cameraPosition),mix(.62,.96,max(fo,fr))*(1.-smoothstep(.9,1.,abs(vS.x))));}`}),h=new Wt(l,c);return h.renderOrder=4,h}function pi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ye;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ip(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let p=Ip(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Ip(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?cn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new pe(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);o.setComponent(f+u,p,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Dp=new Float64Array(1),Pp=new Int32Array(Dp.buffer);function Iu(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let S of n)s+=S.itemSize;let r=n.length>0?n[0].count:0,a=e?e.count:r,o=t*.5,l=Math.pow(10,Math.log10(1/t)),c=o*l,h=new Float64Array(r*s),u=0;for(let S of n){let y=S.itemSize;for(let w=0;w<r;w++)for(let P=0;P<y;P++){let b=Math.trunc(S.getComponent(w,P)*l+c)+0;h[w*s+u+P]=b===b?b:.5}u+=y}let f=1;for(;f<r*2;)f<<=1;let d=f-1,p=new Uint32Array(f).fill(4294967295),x=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),g=new Uint32Array(a),v=0;for(let S=0;S<a;S++){let y=e?e.getX(S):S,w=x[y];if(w===4294967295){let P=y*s,b=-2128831035;for(let I=0;I<s;I++)Dp[0]=h[P+I],b^=Pp[0]^Pp[1],b=Math.imul(b,2654435761),b^=b>>>16;b=Math.imul(b,2246822507),b^=b>>>13,b=Math.imul(b,3266489909),b^=b>>>16;let R=b&d;for(;;){let I=p[R];if(I===4294967295){m[v]=y,w=v++,p[R]=y;break}let N=I*s,C=!0;for(let D=0;D<s;D++)if(h[N+D]!==h[P+D]){C=!1;break}if(C){w=x[I];break}R=R+1&d}x[y]=w}g[S]=w}let M=m.subarray(0,v),_=new Map,E=i.clone();for(let S in i.attributes)E.setAttribute(S,Lp(i.attributes[S],M,_));for(let S in i.morphAttributes)E.morphAttributes[S]=i.morphAttributes[S].map(y=>Lp(y,M,_));return E.setIndex(v>65535?new ws(g.buffer,1):new Ss(g,1)),E}function Lp(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&e.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var qa=new U;function Qn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;qa.copy(t),qa[n]=0,qa.normalize();let c=.5*a/(a+o),h=1-qa.angleTo(i)/l;return Math.sign(qa[e])===1?h*c:o/(a+o)+c+c*(1-h)}var mc=class i extends Si{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,c=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new U,m=.5/a;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[v+0]=Qn(x,c,"z","y",r,n),d[v+1]=1-Qn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[v+0]=1-Qn(x,c,"z","y",r,n),d[v+1]=1-Qn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[v+0]=1-Qn(x,c,"x","z",r,t),d[v+1]=Qn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-Qn(x,c,"x","z",r,t),d[v+1]=1-Qn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-Qn(x,c,"x","y",r,t),d[v+1]=1-Qn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[v+0]=Qn(x,c,"x","y",r,t),d[v+1]=1-Qn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Te={},Cr=(i,t,e)=>{let n=Math.cos(i.yaw),s=Math.sin(i.yaw);return[i.x+t*n+e*s,i.z-t*s+e*n]};Te.house=(i,t)=>{let e=i.w??=6,n=i.d??=5,s=i.h??=3.6,r=i.roof??=2.6;t.box(i.x,i.y+s/2-.5,i.z,e/2,s/2+.5,n/2,i.yaw),t.box(i.x,i.y+s+r/2,i.z,e/2+.5,r/2,n/2+.5,i.yaw,{gable:r})};Te.tower=(i,t)=>{let e=i.r??=3,n=i.h??=12;t.cyl(i.x,i.y+n/2-1,i.z,e,n/2+1),i.rim!==0&&t.cyl(i.x,i.y+n+.15,i.z,e+(i.rim??=.7),.25),i.stairs&&Hv(i,t)};var Pu=i=>{let t=Math.ceil(i.h/.5),e=[];for(let n=0;n<t;n++){let s=i.yaw+n*(1.75/(i.r+1.1));e.push([Math.sin(s)*(i.r+1.05),(n+1)*i.h/t,Math.cos(s)*(i.r+1.05),s])}return e},Hv=(i,t)=>{for(let[e,n,s,r]of Pu(i))t.box(i.x+e,i.y+n-.16,i.z+s,1.05,.16,1.15,r)};Te.block=(i,t,e)=>{i.hx??=2,i.hy??=.3,i.hz??=2;let n={};i.move&&(n.move={x:i.x,y:i.y,z:i.z,...i.move},n.move.w??=.6),i.solid=t.box(i.x,i.y-i.hy,i.z,i.hx,i.hy,i.hz,i.yaw,n),i.move&&(n.move.y=i.y-i.hy)};Te.disc=(i,t)=>{i.r??=3,i.hy??=.4,t.cyl(i.x,i.y-i.hy,i.z,i.r,i.hy)};Te.stairs=(i,t)=>{let e=i.n??=8,n=i.w??=3,s=i.rise??=.4,r=i.run??=.7;for(let a=0;a<e;a++){let[o,l]=Cr(i,0,(a+.5)*r),c=(a+1)*s;t.box(o,i.y+c/2-.5,l,n/2,c/2+.5,r/2+.02,i.yaw)}};var Lu=i=>{let t=Math.hypot(i.x1-i.x,i.z1-i.z),e=Math.max(2,Math.round(t/.62)),n=Math.atan2(i.x1-i.x,i.z1-i.z),s=[];for(let r=0;r<=e;r++){let a=r/e;s.push([i.x+(i.x1-i.x)*a,i.y+(i.y1-i.y)*a-Math.sin(a*Math.PI)*i.sag,i.z+(i.z1-i.z)*a,n])}return s};Te.bridge=(i,t,e)=>{i.w??=2.6,i.sag??=1,i.y1??=e.field.y(i.x1,i.z1);for(let[n,s,r,a]of Lu(i))t.box(n,s-.12,r,i.w/2,.12,.4,a)};Te.pier=(i,t)=>{i.w??=3.4,i.len??=16;let[e,n]=Cr(i,0,i.len/2);t.box(e,i.y-.15,n,i.w/2,.15,i.len/2,i.yaw)};Te.arch=(i,t)=>{let e=i.w??=6,n=i.h??=6,s=i.t??=1.3;for(let r of[-1,1]){let[a,o]=Cr(i,r*e/2,0);t.box(a,i.y+n/2-1,o,s/2,n/2+1,s/2,i.yaw)}t.box(i.x,i.y+n+s*.35,i.z,e/2+s*.7,s*.35,s*.6,i.yaw)};Te.wall=(i,t)=>{i.len??=8,i.h??=1.2,t.box(i.x,i.y+i.h/2-.5,i.z,i.len/2,i.h/2+.5,.32,i.yaw,{thin:i.h<2})};Te.fence=(i,t)=>{i.len??=6,t.box(i.x,i.y+.4,i.z,i.len/2,.5,.1,i.yaw,{thin:!0})};Te.pillar=(i,t)=>{i.h??=5,i.r??=.55,t.cyl(i.x,i.y+i.h/2-.5,i.z,i.r*1.1,i.h/2+.5)};Te.lamp=(i,t)=>t.cyl(i.x,i.y+1.5,i.z,.16,1.6,{thin:!0});Te.boulder=(i,t)=>{let e=1.05*i.s;t.cyl(i.x,i.y+e*.28,i.z,e*.86,e*.62)};Te.crag=(i,t)=>{i.h??=9*i.s,i.r??=2.6*i.s,t.cyl(i.x,i.y+i.h/2-1.5,i.z,i.r*.82,i.h/2+1.35)};Te.column=(i,t)=>{i.r??=1.2,i.h??=3,t.cyl(i.x,i.y+i.h/2-2,i.z,i.r,i.h/2+2)};for(let[i,t,e]of[["oak",.55,3],["blossom",.45,2.4],["pine",.42,4],["palm",.34,5],["willow",.6,3],["birch",.3,4]])Te[i]=(n,s)=>s.cyl(n.x,n.y+e*n.s/2-.3,n.z,t*n.s,e*n.s/2+.3,{thin:!0});Te.stall=(i,t)=>{t.box(i.x,i.y+.5,i.z,1.5,.55,.7,i.yaw),t.box(i.x,i.y+2.75,i.z,1.9,.12,1.4,i.yaw,{thin:!0})};Te.boat=(i,t)=>{i.s??=1,t.box(i.x,i.y+.25,i.z,.85*i.s,.4,2.1*i.s,i.yaw)};Te.cap=(i,t)=>{i.r??=1.5,i.h??=1.2,t.cyl(i.x,i.y+i.h/2,i.z,i.r,i.h/2,{bounce:i.bounce??=19})};Te.crate=(i,t,e)=>{let n=i.n??=3,s=t.box(i.x,i.y+.55,i.z,.55,.55,.55,i.yaw,{breakable:!0,seeds:n,prop:i});for(let r=0;r<n;r++)e.seeds.push({x:i.x,y:i.y+.6,z:i.z,crate:i,k:e.seeds.length,a:r});return s};Te.chest=(i,t,e)=>{let n=i.n??=5;t.box(i.x,i.y+.5,i.z,.7,.5,.5,i.yaw,{breakable:!0,tough:!0,seeds:n,prop:i});for(let s=0;s<n;s++)e.seeds.push({x:i.x,y:i.y+.6,z:i.z,crate:i,k:e.seeds.length,a:s})};Te.mill=(i,t)=>{i.r??=2.6,i.h??=9,t.cyl(i.x,i.y+i.h/2-1,i.z,i.r,i.h/2+1)};Te.dome=(i,t)=>{i.r??=5;let e=14;for(let n=0;n<e;n++){let s=n/e*6.2832+i.yaw;n!==0&&t.box(i.x+Math.sin(s)*i.r,i.y+1.6,i.z+Math.cos(s)*i.r,i.r*.235,2,.2,s)}t.cyl(i.x,i.y+i.r*.98,i.z,i.r*.42,.15)};Te.gear=(i,t)=>{i.r??=4,i.t??=.8,i.flat&&t.cyl(i.x,i.y-i.t/2,i.z,i.r,i.t/2)};Te.ribs=(i,t)=>{i.h??=7;for(let e=0;e<4;e++)for(let n of[-1,1]){let[s,r]=Cr(i,n*3.4,(e-1.5)*3.2);t.cyl(s,i.y+1.6,r,.35,2.2,{thin:!0})}};Te.goal=(i,t)=>{t.cyl(i.x,i.y+.1,i.z,1.9,.28),t.cyl(i.x,i.y+1.6,i.z,.55,1.6,{thin:!0})};Te.exit=(i,t)=>{let e={x:i.x,z:i.z,yaw:i.yaw};for(let n of[-1,1]){let[s,r]=Cr(e,n*2.9,0);t.cyl(s,i.y+2.4,r,.6,2.6)}};Te.train=(i,t)=>{for(let[e,n]of[[-6.6,2.7],[0,2.9],[6.4,2.9]]){let[s,r]=Cr(i,0,e);t.box(s,i.y+1.6,r,1.35,1.6,n,i.yaw)}};var gc=Te;function Pr(i,t={}){let e=new Ye({vertexColors:!0,roughness:1,metalness:0,side:t.side||Ri});return tn(e,"kit"+(i?1:0)+(t.sway?"s":"")+(t.key||""),n=>{let s=n.vertexShader;s=Kt(s,"#include <common>",`#include <common>
attribute vec3 aMat;varying vec3 vMt;varying vec3 vL,vLN,vW,vWN;${i?"":"attribute vec2 aUv;varying vec2 vU2;"}uniform float uTime;`),s=Kt(s,"#include <project_vertex>",`#include <project_vertex>
vMt=aMat;vL=position;vLN=normal;${i?"":"vU2=aUv;"}vec4 wq=vec4(transformed,1.);vec3 wnn=objectNormal;
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;wnn=mat3(instanceMatrix)*wnn;vL*=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
#endif
wq=modelMatrix*wq;vW=wq.xyz;vWN=normalize(mat3(modelMatrix)*wnn);`),n.vertexShader=s;let r=n.fragmentShader;r=Kt(r,"#include <common>",`#include <common>
varying vec3 vMt;varying vec3 vL,vLN,vW,vWN;${i?"":"varying vec2 vU2;"}uniform float uLampT,uAwake;${hn}${Ha}
vec3 gN;float gR,gO,gM;vec3 gE;`),r=Kt(r,"#include <map_fragment>",`float ly=floor(vMt.x+.5);Surf s;vec3 n0=normalize(vWN)*(gl_FrontFacing?1.:-1.);
      ${i?"vec3 ln=normalize(vLN),bn;tri(vL,ln,ly,vMt.y,s,bn);{Surf d;vec3 dn;tri(vL+3.1,ln,ly,vMt.y*3.7,d,dn);s.c*=mix(vec3(1.),d.c,.45);bn=normalize(bn+dn*.45);}gN=normalize(n0+(bn-ln)*1.1);":"vec2 q=vU2*vMt.y;s=tx(q,ly);vec3 dp1=dFdx(vW),dp2=dFdy(vW);vec2 du1=dFdx(q),du2=dFdy(q);vec3 e1=cross(dp2,n0),e2=cross(n0,dp1);vec3 T=e1*du1.x+e2*du2.x,B=e1*du1.y+e2*du2.y;float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12));gN=normalize(n0+(T*s.n.x+B*s.n.y)*iv*.95);"}
      float grime=fb(vW.xz*.4+vW.y*.3);vec3 col=vColor.rgb*s.c*(.8+.4*grime);gM=ly==${yn.brass}.?.9*(1.-smoothstep(.55,.8,s.r)):0.;gR=s.r;gO=s.o;
      float mossy=smoothstep(.55,.95,n0.y)*smoothstep(.5,.75,grime)*(ly==${yn.brick}.||ly==${yn.strata}.||ly==${yn.basalt}.||ly==${yn.lime}.||ly==${yn.slate}.||ly==${yn.reef}.?1.:0.)*(1.-uSnow)*step(uWater+.5,vW.y);if(mossy>.01){vec4 mo=texture(uTexA,vec3(vW.xz*.6,${yn.moss}.));col=mix(col,mo.rgb*mo.rgb*4.*vec3(.3,.42,.12),mossy*.85);gR=mix(gR,.95,mossy);gM*=1.-mossy;}
      float sn=clamp((uSnow*1.8-.5-(1.-n0.y)*1.5+(grime-.5)*1.2-s.h*.3)*2.4,0.,1.)*step(.001,uSnow);if(sn>.01){vec4 sw=texture(uTexA,vec3(vW.xz*.27,${yn.snow}.));col=mix(col,sw.rgb*sw.rgb*4.*vec3(.86,.9,1.),sn);gR=mix(gR,.7,sn);gM*=1.-sn;gN=normalize(mix(gN,n0,sn*.7));gO=mix(gO,1.,sn);}
      float wet=1.-smoothstep(uWater+.1,uWater+.8,vW.y+(grime-.5)*.6);col*=mix(1.,.5,wet);gR=mix(gR,.25,wet*.75);{vec3 dn=fwidth(gN);gR=clamp(sqrt(gR*gR+min(dot(dn,dn)*.6,.35)),mix(.1,.3,step(.1,gM)),1.);}
      gE=vColor.rgb*vMt.z*uLampT*(.9+.1*sin(uTime*3.+vW.x*2.));diffuseColor.rgb=min(col,vec3(.96));`),r=Kt(r,"#include <color_fragment>",""),r=Kt(r,"#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(gN,0.)).xyz);"),r=Kt(r,"#include <roughnessmap_fragment>","float roughnessFactor=clamp(gR,.06,1.);"),r=Kt(r,"#include <metalnessmap_fragment>","float metalnessFactor=gM;"),r=Kt(r,"#include <emissivemap_fragment>","totalEmissiveRadiance+=gE;"),r=Kt(r,"#include <aomap_fragment>","reflectedLight.indirectDiffuse*=gO;reflectedLight.indirectSpecular*=gO;reflectedLight.directDiffuse*=mix(.75,1.,gO);"),n.fragmentShader=r})}var Nu=1,Fp=i=>{Nu=i},Du=new Yt,Gv=new nn,Vv=new Zn,Np=new U,xc=new U,Ir=new mt,un=class{constructor(t=1){this.uv=[],this.tri=[],this.R=Ge(t),this.base=new Yt}put(t,e,n,s={}){t.index?t=t.toNonIndexed():t=t.clone(),Du.compose(Np.set(s.x||0,s.y||0,s.z||0),Gv.setFromEuler(Vv.set(s.rx||0,s.ry||0,s.rz||0,"YXZ")),xc.set(s.sx||1,s.sy||1,s.sz||1)),t.applyMatrix4(Du);let r=t.attributes.position.count,a=new Float32Array(r*3),o=new Float32Array(r*3),l=s.k??.5,c=1+(this.R()-.5)*(s.vary??.12);Ir.set(n).multiplyScalar(c);for(let h=0;h<r;h++)a[h*3]=Ir.r,a[h*3+1]=Ir.g,a[h*3+2]=Ir.b,o[h*3]=yn[e],o[h*3+1]=l,o[h*3+2]=s.glow||0;if(t.setAttribute("color",new pe(a,3)),t.setAttribute("aMat",new pe(o,3)),!s.tri){let h=new Float32Array(r*2),u=t.attributes.uv,f=this.R()*7;if(s.cyl)for(let d=0;d<r;d++)h[d*2]=u.getX(d)*s.cyl[0],h[d*2+1]=u.getY(d)*s.cyl[1];else{let d=t.attributes.position,p=new U,x=new U,m=new U,g=new Yt().copy(Du).invert(),v=new U;for(let M=0;M<r;M+=3){p.fromBufferAttribute(d,M).applyMatrix4(g).multiply(xc),x.fromBufferAttribute(d,M+1).applyMatrix4(g).multiply(xc),m.fromBufferAttribute(d,M+2).applyMatrix4(g).multiply(xc),v.copy(x).sub(p).cross(Np.copy(m).sub(p));let _=Math.abs(v.x),E=Math.abs(v.y),S=Math.abs(v.z),y=[p,x,m];for(let w=0;w<3;w++){let P=y[w],b=s.turn,R,I;E>=_&&E>=S?(R=P.x,I=P.z):_>=S?(R=P.z,I=P.y):(R=P.x,I=P.y),h[(M+w)*2]=(b?I:R)+f,h[(M+w)*2+1]=(b?R:I)+f}}}t.setAttribute("aUv",new pe(h,2))}return t.deleteAttribute("uv"),t.attributes.uv1&&t.deleteAttribute("uv1"),t.applyMatrix4(this.base),(s.tri?this.tri:this.uv).push(t),this}box(t,e,n,s,r,a={}){let o=Math.min(t,e,n),l=o<(Nu?.085:.4)?0:Math.min(a.r??.05,t/2.01,e/2.01,n/2.01);return this.put(l>.001?new mc(t,e,n,a.seg??(o<.3||!Nu?1:2),l):new Si(t,e,n),s,r,a)}cyl(t,e,n,s,r,a={}){let o=new mn(t,e,n,a.n||24,a.hs||1,!!a.open);return this.put(o,s,r,{cyl:[Math.max(1,Math.round((t+e)*Math.PI*(a.k??.5)))/(a.k??.5),n],...a})}lathe(t,e,n,s={}){s.sm&&(t=new Ts(t.map(c=>new et(...c))).getPoints(s.sm).map(c=>[Math.max(0,c.x),c.y]));let r=new pr(t.map(l=>new et(l[0],l[1])),s.n||32),a=Math.abs(t[t.length-1][1]-t[0][1])||1,o=Math.max(...t.map(l=>l[0]));return this.put(r,e,n,{cyl:[Math.max(1,Math.round(tt*o*(s.k??.5)))/(s.k??.5),a],...s})}tube(t,e,n,s,r={}){let a=new Ei(t.map(o=>new U(...o)),!!r.closed);return this.put(new ns(a,r.seg||t.length*5,e,r.n||8,!!r.closed),n,s,{cyl:[1,a.getLength()],...r})}torus(t,e,n,s,r={}){return this.put(new Kn(t,e,r.m||12,r.n||40,r.arc||tt),n,s,{cyl:[tt*t,tt*e],...r})}top(t,e,n,s,r={}){return this.put(new wi(t,56).rotateX(-Math.PI/2),n,s,{y:e,...r})}ball(t,e,n,s={}){return this.put(new Ai(t,s.d??3),e,n,{tri:!0,...s})}};function vc(i,t={}){let e=Iu(new Ai(1,t.d??5).deleteAttribute("normal").deleteAttribute("uv"),1e-4),n=e.attributes.position,s=Ge(i),r=new U,a=Array.from({length:t.cuts??11},()=>[new U(s()*2-1,s()*2-1,s()*2-1).normalize(),s.range(.6,.92)]);for(let o=0;o<n.count;o++){r.fromBufferAttribute(n,o);for(let[c,h]of a){let u=r.dot(c)-h;u>0&&r.addScaledVector(c,-u*.92)}let l=1+Me(r.x*2.2+i,r.y*2.2+r.z*1.7,i)*.14+Me(r.x*6+r.z*5,r.y*7,i+3)*.045;r.multiplyScalar(l),r.y*=t.sy??.8,n.setXYZ(o,r.x,r.y,r.z)}return e.computeVertexNormals(),e}function kp(i){let t=Ge(i),e=[],n=new U;for(let s=0;s<5;s++){let r=Iu(new Ai(1,s?4:5).deleteAttribute("normal").deleteAttribute("uv"),1e-4),a=r.attributes.position,o=Array.from({length:15},(p,x)=>{let m=t()*tt,g=x<11?t.range(-.18,.22):t.range(.5,1);return[new U(Math.cos(m),g,Math.sin(m)).normalize(),t.range(.5,.8)]}),l=t()*tt,c=s?t.range(.42,.7):0,h=s?t.range(.4,.62):.78,u=s?t.range(.3,.72):1,f=t.range(-.18,.18),d=t.range(-.18,.18);for(let p=0;p<a.count;p++){n.fromBufferAttribute(a,p);for(let[M,_]of o){let E=n.dot(M)-_;E>0&&n.addScaledVector(M,-E*.95)}let x=n.y*.62+.5,m=Math.floor(x*7+Me(n.x*2,n.z*2,i+s)*.8),g=1+((m*40503+i*91+s*17>>>3&31)/31-.5)*.13,v=(1+Me(n.x*3.1+i,x*4+n.z*2.7,i+s)*.16+Me(n.x*8,x*9+n.z*8,i+4)*.05)*g*(1.1-x*.32);a.setXYZ(p,n.x*v*h+Math.cos(l)*c+f*x,(x+Me(n.x*3,n.z*3,i)*.04)*u,n.z*v*h+Math.sin(l)*c+d*x)}r.computeVertexNormals(),e.push(r)}return pi(e)}function _c(i,t,e,n,s=0){let r=i.attributes.position.count,a=new Float32Array(r*3),o=new Float32Array(r*3);Ir.set(e);for(let l=0;l<r;l++)Ir.toArray(a,l*3),o[l*3]=yn[t],o[l*3+1]=n,o[l*3+2]=s;return i.setAttribute("color",new pe(a,3)),i.setAttribute("aMat",new pe(o,3)),i}var Wv=(i,t,e,n=10)=>{let s=[],r=[],a=i/2,o=t/2,l=.16,c=12,h=n,u=(v,M,_)=>{let E=Math.abs(v),S=e*(1-E)+Math.pow(E,3)*.35*e*.4-Math.sin(M*Math.PI)*e*.06;return[v*a,S+_,(M-.5)*2*o]},f=v=>{let M=s.length/3;for(let _=0;_<=h;_++)for(let E=0;E<=c;E++)s.push(...u(E/c*2-1,_/h,v));return M},d=f(l),p=f(0),x=c+1;for(let v=0;v<h;v++)for(let M=0;M<c;M++){let _=d+v*x+M,E=p+v*x+M;r.push(_,_+x,_+1,_+1,_+x,_+x+1,E,E+1,E+x,E+1,E+x+1,E+x)}for(let v=0;v<h;v++)for(let M of[0,c]){let _=d+v*x+M,E=p+v*x+M;M?r.push(_,_+x,E,_+x,E+x,E):r.push(_,E,_+x,_+x,E,E+x)}for(let v=0;v<c;v++)for(let M of[0,h]){let _=d+M*x+v,E=p+M*x+v;M?r.push(_,E,_+1,_+1,E,E+1):r.push(_,_+1,E,_+1,E+1,E)}let m=new ye;m.setAttribute("position",new Ht(s,3)),m.setAttribute("uv",new Ht(new Array(s.length/3*2).fill(0),2)),m.setIndex(r);let g=m.toNonIndexed();return g.computeVertexNormals(),g},Up={cottage:{wall:["plaster","#e9dfc8"],base:["brick","#a49c92"],beam:"#6b4a33",roof:["#b5563f","#8f5a4a","#5f7f8c","#a8703f"],win:"#ffc670",shut:["#4f8a86","#c0563f","#d8a23f","#6f7fb0"]},tea:{wall:["plaster","#f0e4d0"],base:["brick","#a8978c"],beam:"#8f3b32",roof:["#48566a","#54606b","#3f5a5c"],win:"#ffd488",shut:["#8f3b32","#a5533f"]},salt:{wall:["plaster","#f3e3c9"],base:["lime","#cdbf9f"],beam:"#c9b48c",roof:["#d9764a","#cf6a45","#c98a52"],win:"#ffcf80",shut:["#2f8fa0","#3f7fc0","#e08a4a","#58a883"],walls:["#f6e6cc","#f2c9a5","#f0d58f","#e9b7a4","#cfe0d4"]},cabin:{wall:["plank","#9a6b45"],base:["brick","#8f929b"],beam:"#5a3d2b",roof:["#5b5f73","#6b4d48","#4f6470"],win:"#ffb95e",shut:["#b8463c","#3f6f5c","#d09a3c"]}},Le={};Le.house=(i,t)=>{let{w:e,d:n,h:s,roof:r}=t,a=Up[t.style]||Up.cottage,o=i.R,l=o.pick(a.roof),c=o.pick(a.shut),h=a.walls?o.pick(a.walls):a.wall[1],u=t.style==="cabin";i.box(e+.3,1.3,n+.3,a.base[0],a.base[1],{y:.1,r:.08,k:.45}),i.box(e,s-.5,n,a.wall[0],h,{y:.75+(s-.5)/2-.2,r:.06,k:u?.4:.28,turn:u});let f=new Ti([new et(-e/2,0),new et(e/2,0),new et(0,r*.97)]),d=new Hi(f,{depth:n-.02,bevelEnabled:!1});i.put(d,a.wall[0],h,{y:s,z:-n/2+.01,k:u?.4:.28,turn:!u&&!1}),i.put(Wv(e+1.3,n+1.3,r+.12),"slate",l,{y:s-.02,k:.42});for(let g of[-1,1])for(let v of[-1,1]){let M=Math.hypot(e/2+.62,r);i.box(M,.24,.16,"wood",a.beam,{x:g*(e/4+.3),y:s+r/2+.02,z:v*(n/2+.6),rz:-g*Math.atan2(r,e/2+.62),k:.7,turn:!0})}if(i.cyl(.13,.13,n+1.5,"slate",l,{y:s+r+.13,rx:Math.PI/2,n:12,k:.8}),!u&&t.style!=="salt"){for(let g of[-1,1])for(let v of[-1,1])i.box(.24,s-.3,.24,"wood",a.beam,{x:g*e/2,y:s/2+.3,z:v*n/2,k:.7});for(let g of[-1,1]){i.box(e,.2,.14,"wood",a.beam,{y:s*.58+.25,z:g*(n/2+.02),k:.7,turn:!0}),i.box(e,.22,.16,"wood",a.beam,{y:s,z:g*(n/2+.02),k:.7,turn:!0});for(let v of[-1,1])i.box(.16,s*.5,.1,"wood",a.beam,{x:v*e*.36,y:s*.3+.35,z:g*(n/2+.02),rz:v*.5,k:.7})}}if(u)for(let g of[-1,1])for(let v of[-1,1])for(let M=0;M<s/.42;M++)i.cyl(.17,.17,.5,"wood",a.beam,{x:g*(e/2+(M%2?.12:0)),z:v*(n/2+(M%2?0:.12)),y:.85+M*.42,rz:M%2?Math.PI/2:0,rx:M%2?0:Math.PI/2,n:10,k:.8});i.box(1.3,2.35,.22,"wood",a.beam,{y:1.5,z:n/2+.02,r:.1,k:.7}),i.box(1.02,2.05,.2,"plank",c,{y:1.45,z:n/2+.09,r:.08,k:.5}),i.ball(.06,"brass","#e8c070",{x:.36,y:1.4,z:n/2+.24,d:1});for(let g=0;g<2;g++)i.box(1.7-g*.3,.22,.5,"brick","#a8a096",{y:.18+g*.22-.15,z:n/2+.62-g*.3,r:.05,k:.5});i.box(1.7,.1,.8,"plank",a.beam,{y:2.85,z:n/2+.4,rx:.22,k:.5});let p=(g,v,M,_,E=1)=>{let S=Math.cos(_),y=Math.sin(_),w=(P,b,R)=>({x:g+P*S+R*y,y:v+b,z:M-P*y+R*S,ry:_});i.box(1.05*E,1.2*E,.16,"wood",a.beam,{...w(0,0,.02),r:.04,k:.7}),i.box(.85*E,1*E,.14,"plaster",a.win,{...w(0,0,.07),glow:1.7,r:.01,k:.3,vary:.3}),i.box(.06,1*E,.1,"wood",a.beam,{...w(0,0,.12),k:.7,r:.01}),i.box(.85*E,.06,.1,"wood",a.beam,{...w(0,.08,.12),k:.7,r:.01}),i.box(1.3*E,.1,.34,"wood",a.beam,{...w(0,-.66*E,.14),k:.7});for(let P of[-1,1])i.box(.42*E,1.12*E,.07,"plank",c,{...w(P*.8*E,0,.08),k:.8,r:.02});if(o()<.6){i.box(1.1*E,.24,.28,"plank",c,{...w(0,-.52*E,.26),k:.8});for(let P=0;P<9;P++)i.ball(o.range(.06,.12),"moss",o.pick(["#e8607a","#ffd05c","#6fa04a","#7fb04f","#ffffff","#f08a4a"]),{...w(o.range(-.48,.48)*E,-.34*E+o.range(-.04,.08),.28+o.range(-.08,.1)),d:1,k:2})}},x=Math.min(1.95,s*.55);if(e>5&&(p(-e*.32,x,n/2,0,.9),p(e*.32,x,n/2,0,.9)),p(-e*.22,x,-n/2,Math.PI),p(e*.24,x,-n/2,Math.PI),p(e/2,x,0,Math.PI/2),p(-e/2,x,0,-Math.PI/2),s>4.6){for(let g of[-.32,0,.32])p(e*g,s-1.1,n/2,0,.82);p(e/2,s-1.1,n*.2,Math.PI/2,.82),p(-e/2,s-1.1,-n*.2,-Math.PI/2,.82)}p(0,s+r*.34,n/2,0,.66);let m=e*.27;i.box(.8,r+1.1,.8,"brick",a.base[1],{x:m,y:s+r*.55+.3,z:-n*.22,r:.06,k:.6}),i.box(1,.2,1,"brick",a.base[1],{x:m,y:s+r*1.05+.82,z:-n*.22,k:.6}),i.cyl(.2,.27,.55,"brick","#b8674a",{x:m,y:s+r*1.05+1.2,z:-n*.22,n:12,k:.8})};Le.tower=(i,t)=>{let{r:e,h:n}=t,s=t.style,r=i.R,a={lighthouse:["plaster","#f4ede0","#cf4f3f"],pagoda:["plaster","#efe2cb","#8f3b32"],belltower:["brick","#d9c6a2","#cf6f45"],shell:["lime","#f3e0d2","#e58f86"],timber:["plank","#a57a50","#5b5f73"],clock:["brick","#a7a6b4","#4f6470"]}[s]||["brick","#b9b1a6","#8f5a4a"],o=[];for(let h=0;h<=16;h++){let u=h/16;o.push([e*(1+.12*Math.pow(1-u,3)-(s==="lighthouse"?.18*u:.04*u)),-1.5+u*(n+1.5)])}if(s==="lighthouse")for(let h=0;h<5;h++){let u=h/5,f=(h+1)/5,d=[];for(let p=0;p<=4;p++){let x=At(u,f,p/4);d.push([e*(1+.12*Math.pow(1-x,3)-.18*x),-1.5+x*(n+1.5)])}i.lathe(d,"plaster",h%2?a[2]:a[1],{k:.3,n:48})}else i.lathe(o,a[0],a[1],{k:s==="timber"?.4:.34,n:s==="timber"?10:48});if(i.lathe([[e*1.34,-1.5],[e*1.34,.35],[e*1.24,.55],[e*1.05,.6]],"brick","#a59d92",{k:.5,n:40}),i.lathe([[e*.8,n-.55],[e+t.rim,n-.1],[e+t.rim,n+.4]],a[0]==="plank"?"plank":"brick","#b3a99b",{k:.5,n:40}),i.top(e+t.rim,n+.4,a[0]==="plank"?"plank":"cobble","#b9ae9f",{k:.4}),t.stairs){let h=Pu(t);h.forEach(([f,d,p,x],m)=>{if(i.box(2.1,.3,1.5,s==="timber"||s==="pagoda"?"plank":"brick",s==="timber"?"#9a7048":"#b8aea0",{x:f,y:d-.15,z:p,ry:x,k:.5,r:.05}),m%3===0){let g=(e+2)/(e+1.05);i.cyl(.05,.05,1.1,"wood","#5b3f2c",{x:f*g,y:d+.5,z:p*g,n:7,k:1})}});let u=h.filter((f,d)=>d%3===0).map(([f,d,p])=>{let x=(e+2)/(e+1.05);return[f*x,d+1.05,p*x]});u.length>3&&i.tube(u,.05,"wood","#6b4a33",{n:7,seg:u.length*6,k:1})}let l=Math.max(2,Math.floor(n/5));for(let h=0;h<l;h++)for(let u=0;u<3;u++){let f=u/3*tt+h*.9,d=2.4+h*(n-4)/Math.max(1,l-1)*.95,p=e*(1.02-(s==="lighthouse"?.16*d/n:.02));i.box(.9,1.5,.3,"wood","#6b4a33",{x:Math.sin(f)*p,y:d,z:Math.cos(f)*p,ry:f,r:.2,k:.7}),i.box(.62,1.2,.32,"plaster","#ffc670",{x:Math.sin(f)*(p+.05),y:d,z:Math.cos(f)*(p+.05),ry:f,glow:1.8,r:.14,k:.3})}let c=n+.4;if(s==="lighthouse"){i.cyl(1.35,1.5,.5,"brick","#b3a99b",{y:c+.25,k:.5}),i.cyl(.75,.75,1.7,"plaster","#fff0b8",{y:c+1.35,glow:5,n:24,k:.2});for(let h=0;h<10;h++){let u=h/10*tt;i.cyl(.05,.05,1.9,"brass","#d9b26a",{x:Math.sin(u)*1.3,y:c+1.4,z:Math.cos(u)*1.3,n:6,k:.5})}i.lathe([[1.75,c+2.3],[1.6,c+2.5],[.9,c+3.2],[.2,c+3.7],[0,c+4.3]],"slate",a[2],{k:.6}),i.ball(.18,"brass","#ffd98a",{y:c+4.4})}else if(s==="belltower"||s==="clock"){for(let h=0;h<6;h++){let u=h/6*tt+.3;i.cyl(.24,.3,3.4,a[0],a[1],{x:Math.sin(u)*e*.78,y:c+1.7,z:Math.cos(u)*e*.78,n:12,k:.5})}i.lathe([[0,c+2.7],[.35,c+2.65],[.55,c+2],[.75,c+1.3],[1.1,c+1],[1,c+.98],[.6,c+1.4]],"brass","#d8a95c",{k:.4}),i.lathe([[e+.55,c+3.3],[e+.4,c+3.55],[e*.55,c+4.9],[e*.2,c+6.4],[0,c+7.6]],"slate",a[2],{k:.45,n:40}),s==="clock"&&(i.cyl(1.5,1.5,.25,"plaster","#fff4d8",{y:n-2.4,z:e*1,rx:Math.PI/2,n:40,glow:.7,k:.2}),i.torus(1.5,.16,"brass","#d8a95c",{y:n-2.4,z:e*1.03}),i.box(.1,1.1,.06,"wood","#33303a",{y:n-2,z:e+.2,rz:-.3}),i.box(.12,.75,.06,"wood","#33303a",{x:.3,y:n-2.4,z:e+.2,rz:1.4}))}else if(s==="pagoda"){for(let[h,u]of[[1.5,n*.45],[0,0]].slice(0,1))i.lathe([[e*1.02,u+.9],[e+h*.6,u+.35],[e+h,u],[e+h,u+.12],[e+h*.55,u+.55],[e*1.02,u+1.15]],"slate","#48566a",{k:.5,n:8});for(let h=0;h<8;h++){let u=h/8*tt;i.cyl(.13,.13,2.6,"wood",a[2],{x:Math.sin(u)*e*.8,y:c+1.3,z:Math.cos(u)*e*.8,n:10,k:.7})}i.lathe([[e+1.7,c+2.65],[e+1.6,c+2.45],[e*.7,c+3.4],[e*.35,c+4.5],[.12,c+5.6],[0,c+7]],"slate","#48566a",{k:.5,n:8}),i.ball(.22,"brass","#ffd98a",{y:c+6.7})}else if(s==="shell")for(let h=0;h<26;h++){let u=h/26,f=u*tt*3.2,d=(1-u)*e*.62;i.ball(.9*(1-u)+.16,"lime",h%2?"#f6d9cc":"#ee9f92",{x:Math.sin(f)*d*.5,y:c+.5+u*5,z:Math.cos(f)*d*.5,d:3,k:.5})}else{for(let h=0;h<4;h++){let u=h/4*tt+.78;i.cyl(.13,.15,2.7,"wood","#6b4a33",{x:Math.sin(u)*e*.8,y:c+1.35,z:Math.cos(u)*e*.8,n:10,k:.7})}i.lathe([[e+.9,c+2.6],[e+.8,c+2.75],[0,c+5]],"slate",a[2],{k:.5,n:8})}};var zp={stone:["brick","#b7aea2"],wood:["plank","#a87c52"],moss:["strata","#a59f96"],basalt:["basalt","#8a7f88"],coral:["reef","#e8a596"],lime:["lime","#efe7d6"],glass:["ice","#bfe4ee"],brass:["brass","#d9b06a"]};Le.block=(i,t)=>{let[e,n]=zp[t.style]||zp.stone,{hx:s,hy:r,hz:a}=t;if(t.style==="wood"){for(let o=0,l=Math.max(2,Math.round(s*2/.5));o<l;o++)i.box(s*2/l-.04,r*1.2,a*2+i.R.range(-.1,.12),e,n,{x:(o+.5)/l*s*2-s,y:-r*.6,r:.04,k:.5,vary:.3});for(let o of[-1,1])i.box(s*2,.18,.22,"wood","#6b4a33",{y:-r*1.5,z:o*a*.6,k:.7});for(let o of[-1,1])for(let l of[-1,1])i.tube([[o*s*.92,0,l*a*.92],[o*s*.6,2.1,l*a*.6],[0,3.6,0]],.035,"weave","#c9b48a",{n:6,k:2});i.lathe([[0,6.4],[.9,6.2],[1.45,5.4],[1.3,4.5],[.5,3.7],[0,3.6]],"weave",i.R.pick(["#e2654a","#efbb4c","#3e90a8"]),{k:.5,sm:44,n:56})}else i.box(s*2,r*2,a*2,e,n,{y:-r,r:.12,k:.42,seg:3}),t.style==="brass"?i.torus(Math.min(s,a)*.7,.08,"brass","#ffd98a",{y:.02,rx:Math.PI/2}):i.put(vc(t.seed,{d:3,sy:1}),e==="brick"?"strata":e,n,{tri:!0,y:-r*2-.5,sx:s*.95,sy:1.1,sz:a*.95,k:.4})};Le.disc=(i,t)=>i.lathe([[t.r*.9,-t.hy*2],[t.r,-t.hy*1.6],[t.r,-.1],[t.r-.1,0],[0,0]],"brick","#b7aea2",{k:.42,n:48});Le.stairs=(i,t)=>{for(let e=0;e<t.n;e++)i.box(t.w,(e+1)*t.rise+.6,t.run+.04,"brick","#b7aea2",{z:(e+.5)*t.run,y:((e+1)*t.rise-.6)/2,k:.5,r:.05})};Le.bridge=(i,t)=>{let e=Lu(t),n=t.style,s=n==="red",r=n==="stone",a=s?"#c24a3a":r?"#cfc0a4":"#a87c52",o=e[0][3],l=Math.cos(o),c=Math.sin(o),h=f=>f.map(([d,p,x])=>[d-t.x,p-t.y,x-t.z]);i.base.identity();let u=(f,d)=>e.map(([p,x,m])=>[p+l*f,x+d,m-c*f]);if(r){for(let[f,d,p]of e)i.box(t.w,.5,.66,"brick",a,{x:f-t.x,y:d-t.y-.25,z:p-t.z,ry:o,k:.45,r:.03});for(let f of[-1,1]){let d=h(u(f*t.w/2,.45));d.forEach(([p,x,m],g)=>{g<d.length&&i.box(.34,1,.68,"brick","#c4b595",{x:p,y:x-.05,z:m,ry:o,k:.5,r:.05})}),i.tube(d.map(p=>[p[0],p[1]+.5,p[2]]),.2,"lime","#e0d2b4",{n:10,k:.5,seg:d.length*2})}for(let f=2;f<e.length-2;f+=1){let d=f/(e.length-1)*2-1,p=3.4*Math.pow(Math.abs(d),2.4)+.5;i.box(t.w*.9,p,.66,"brick","#bfb092",{x:e[f][0]-t.x,y:e[f][1]-t.y-.4-p/2,z:e[f][2]-t.z,ry:o,k:.45,r:0})}}else{for(let[f,d,p]of e)i.box(t.w,.15,.5,"plank",s?"#b98a5e":a,{x:f-t.x,y:d-t.y-.08,z:p-t.z,ry:o+i.R.range(-.02,.02),k:.5,vary:.3,turn:!0});for(let f of[-1,1]){i.tube(h(u(f*t.w/2,-.2)),.13,"wood",s?"#a83c30":"#6b4a33",{n:8,k:.7,seg:e.length*2});let d=h(u(f*t.w/2,0));d.forEach(([p,x,m],g)=>{g%4===0&&(i.box(.17,1.25,.17,"wood",s?a:"#6b4a33",{x:p,y:x+.5,z:m,ry:o,k:.7,r:.03}),s&&i.lathe([[0,.26],[.09,.2],[.13,.1],[.06,0]],"brass","#e8c070",{x:p,y:x+1.12,z:m,n:12}))});for(let p of s?[.55,1.02]:[.95])i.tube(d.map(x=>[x[0],x[1]+p,x[2]]),s?.07:.045,s?"wood":"weave",s?a:"#c9b48a",{n:8,k:.9,seg:d.length*2})}}};Le.pier=(i,t)=>{let e=Math.round(t.len/.5);for(let n=0;n<e;n++)i.box(t.w+i.R.range(-.1,.18),.13,.45,"plank","#a68460",{z:(n+.5)*.5,y:-.07,ry:i.R.range(-.02,.02),k:.5,vary:.35,turn:!0});for(let n of[-1,1]){i.box(.2,.24,t.len,"wood","#6f5440",{x:n*t.w*.36,y:-.26,z:t.len/2,k:.7});for(let s=.6;s<t.len;s+=4)i.cyl(.17,.2,6.6,"bark","#8a6f58",{x:n*t.w/2,y:-2.5,z:s,n:12,k:.6}),i.torus(.21,.05,"weave","#d6c39a",{x:n*t.w/2,y:.35,z:s,rx:Math.PI/2,n:16,m:6,k:2})}i.cyl(.3,.32,.8,"plank","#9a6b45",{x:t.w*.3,y:.4,z:t.len-1,n:16,k:.8})};Le.arch=(i,t)=>{let{w:e,h:n,t:s}=t,r=t.style;if(r==="red"){for(let d of[-1,1])i.lathe([[s*.36,-1.5],[s*.33,n*.5],[s*.28,n+.2]],"wood","#c24a3a",{x:d*e/2,k:.5,n:24}),i.lathe([[s*.5,-1.5],[s*.5,.3],[s*.36,.5]],"brick","#8f8880",{x:d*e/2,n:24});i.box(e+1.6,.4,.5,"wood","#c24a3a",{y:n-.9,k:.5,turn:!0});let f=[[-e/2-1.9,n+.75,0],[-e/2,n+.3,0],[0,n+.16,0],[e/2,n+.3,0],[e/2+1.9,n+.75,0]];i.put(new Hi(new Ti([[-.42,0],[.42,0],[.55,.5],[-.55,.5]].map(d=>new et(...d))),{steps:30,extrudePath:new Ei(f.map(d=>new U(...d))),bevelEnabled:!1}),"wood","#3f3a44",{k:.5}),i.box(.7,.8,.3,"wood","#33404a",{y:n-.35,k:.7});return}let a={coral:["reef","#e79a8c"],lime:["lime","#f0e8d8"]}[r]||["brick","#b7aea2"],o=[];for(let f=0;f<=22;f++){let d=f/22*Math.PI,p=r==="coral"?Me(f*.3,t.seed%97,3)*.7:0;o.push(new U(-Math.cos(d)*e/2,(Math.sin(d)>.001?Math.pow(Math.sin(d),.62):0)*n-(f===0||f===22?1.5:0),p))}let l=new Ei(o),c=new ns(l,90,s*.55,22,!1),h=c.attributes.position,u=c.attributes.normal;for(let f=0;f<h.count;f++){let d=h.getX(f),p=h.getY(f),x=h.getZ(f),m=Me(d*.9+t.seed%31,p*.9+x,4)*s*.34+Me(d*2.8,p*2.8+x*2,6)*s*.13;h.setXYZ(f,d+u.getX(f)*m,p+u.getY(f)*m,x+u.getZ(f)*m)}if(c.computeVertexNormals(),i.put(c,a[0],a[1],{tri:!0,k:.32}),r==="coral")for(let f=0;f<34;f++){let d=l.getPoint(i.R.range(.06,.94)),p=i.R()*tt;i.put(Uu(i.R.int(0,3),i.R),"reef",i.R.pick(["#ff8f7f","#ffc36b","#f7a3c4","#8fd6c7","#c79bff","#ffe0a8"]),{tri:!0,x:d.x,y:d.y+s*.4,z:d.z+Math.sin(p)*s*.5,ry:p,rz:i.R.range(-.7,.7),sx:i.R.range(.5,1.1),sy:i.R.range(.5,1.2),sz:i.R.range(.5,1.1),k:1.2})}if(r==="lime")for(let f=0;f<16;f++){let d=l.getPoint(i.R.range(.15,.85));i.cyl(.02,.07,i.R.range(.4,1.5),"moss","#7fa04c",{x:d.x+i.R.range(-.3,.3),y:d.y-s*.55-.4,z:d.z+i.R.range(-.4,.4),n:5,k:2})}};var Uu=(i,t)=>{if(i===0){let s=new wi(1,28,.3,Math.PI-.6).toNonIndexed(),r=s.attributes.position;for(let c=0;c<r.count;c++)r.setZ(c,Me(r.getX(c)*2,r.getY(c)*2,5)*.3);let a=s.clone();a.index=null;let o=a.attributes.position;for(let c=0;c<o.count;c+=3){let h=[o.getX(c),o.getY(c),o.getZ(c)];o.setXYZ(c,o.getX(c+1),o.getY(c+1),o.getZ(c+1)),o.setXYZ(c+1,...h)}let l=pi([s,a]);return l.computeVertexNormals(),l}if(i===1){let s=vc(t.int(1,99),{d:4,cuts:0,sy:.7});return s.setAttribute("uv",new Ht(new Float32Array(s.attributes.position.count*2),2)),s.toNonIndexed()}if(i===2){let s=[];for(let r=0;r<7;r++){let a=t.range(.6,1.7),o=new pr([[.05,0],[.13,.1],[.12,a*.7],[.19,a],[.15,a],[.08,a*.7]].map(l=>new et(...l)),12);o.rotateZ(t.range(-.35,.35)),o.translate(t.range(-.4,.4),0,t.range(-.4,.4)),s.push(o)}return pi(s).toNonIndexed()}let e=[],n=(s,r,a,o)=>{let l=s.clone().addScaledVector(r,a*6+.12),c=new mn(a*.72,a,s.distanceTo(l),7,1);if(c.translate(0,s.distanceTo(l)/2,0),c.applyQuaternion(new nn().setFromUnitVectors(new U(0,1,0),r)),c.translate(s.x,s.y,s.z),e.push(c),o)for(let h=0;h<2+(t()<.4?1:0);h++)n(l,r.clone().add(new U(t.range(-.8,.8),t.range(.1,.5),t.range(-.8,.8))).normalize(),a*.74,o-1);else{let h=new Ai(a*.95,1);h.translate(l.x,l.y,l.z),h.index=null,e.push(h)}};return n(new U,new U(0,1,0),.12,4),pi(e.map(s=>s.index?s.toNonIndexed():s))};Le.wall=(i,t)=>i.box(t.len,t.h+1,.64,"brick","#b3a99b",{y:t.h/2-.5,k:.45,r:.08});Le.fence=(i,t)=>{let e=Math.round(t.len/.62);for(let n=0;n<e;n++)i.box(.13,i.R.range(.9,1.12),.07,"plank","#cdbfa6",{x:(n+.5)/e*t.len-t.len/2,y:.42,rz:i.R.range(-.05,.05),k:.8,r:.03,vary:.3});for(let n of[.32,.72])i.box(t.len,.1,.07,"wood","#b7a68c",{y:n,z:-.07,k:.7,turn:!0})};Le.pillar=(i,t)=>{let e=t.broken?t.h*.55:t.h,n=t.r,s=t.style==="lime"?["lime","#f0e8d8"]:["brick","#b9b1a6"];i.box(n*3,.5,n*3,s[0],s[1],{y:0,r:.08,k:.5});let r=new mn(n*.82,n,e,40,10),a=r.attributes.position;for(let o=0;o<a.count;o++){let l=Math.atan2(a.getZ(o),a.getX(o)),c=1-.06*Math.pow(Math.abs(Math.cos(l*8)),.5)*1,h=a.getY(o);t.broken&&h>e*.49&&(h-=Math.abs(Me(a.getX(o)*2,a.getZ(o)*2,3))*1.4),a.setXYZ(o,a.getX(o)*c,h,a.getZ(o)*c)}r.computeVertexNormals(),i.put(r,s[0],s[1],{y:e/2+.2,k:.4,cyl:[6,e]}),t.broken||(i.lathe([[n*.84,e],[n*1.25,e+.25],[n*1.3,e+.45],[0,e+.45]],s[0],s[1],{k:.5}),i.box(n*2.7,.3,n*2.7,s[0],s[1],{y:e+.55,r:.06,k:.5}))};Le.lamp=(i,t)=>{let e=t.style;if(e==="paper"){i.cyl(.07,.09,3,"wood","#8f3b32",{y:1.4,n:10,k:.8}),i.tube([[0,2.8,0],[.3,3.1,0],[.72,3,0]],.05,"wood","#8f3b32",{k:.8}),i.lathe([[0,2.9],[.12,2.88],[.3,2.72],[.34,2.5],[.3,2.28],[.12,2.1],[0,2.08]],"weave","#ffb27a",{x:.72,glow:2.6,k:.6}),i.cyl(.13,.13,.07,"wood","#3f3a44",{x:.72,y:2.9,n:14}),i.cyl(.13,.13,.07,"wood","#3f3a44",{x:.72,y:2.08,n:14});return}if(e==="shell"){i.lathe([[.3,-.3],[.2,.3],[.1,1.4],[.13,2.3]],"reef","#f0c3b0",{k:.7,n:16}),i.ball(.25,"plaster","#c8fff2",{y:2.66,glow:2.4,k:.3}),i.lathe([[.1,2.2],[.22,2.3],[.34,2.52],[.37,2.62],[.33,2.6],[.2,2.4]],"lime","#ffd9c8",{k:1,n:28});for(let s=0;s<7;s++){let r=s/7*tt;i.ball(.055,"plaster","#fff4ec",{x:Math.sin(r)*.36,y:2.63,z:Math.cos(r)*.36,d:2})}return}let n=e==="iron";i.lathe([[.24,-.4],[.24,.15],[.11,.4],[.075,1.4],[.07,2.6]],n?"brass":"wood",n?"#6f7f78":"#6b4a33",{k:.7,n:14}),i.box(.46,.06,.46,n?"brass":"wood",n?"#6f7f78":"#5a3d2b",{y:2.64}),i.box(.3,.44,.3,"plaster","#ffcb74",{y:2.9,glow:3.2,r:.05,k:.3});for(let s of[-1,1])for(let r of[-1,1])i.box(.045,.5,.045,"wood","#4a372a",{x:s*.18,z:r*.18,y:2.9,r:.01});i.put(new Es(.42,.36,4).rotateY(Math.PI/4),"slate",n?"#4f5f60":"#8f5a4a",{y:3.32,k:.8}),i.ball(.06,"brass","#e8c070",{y:3.54,d:1})};Le.stall=(i,t)=>{i.box(3,.9,1.3,"plank","#a57a50",{y:.5,k:.5,r:.04}),i.box(3.2,.1,1.5,"plank","#c09a6b",{y:1,k:.5});for(let e of[-1,1])for(let n of[-1,1])i.cyl(.06,.07,2.9,"wood","#7a5a40",{x:e*1.7,z:n*1.15,y:1.4,n:8,k:.8});for(let e=0;e<8;e++){let n=new Dn(.5,3,1,10),s=n.attributes.position;for(let a=0;a<s.count;a++){let o=s.getY(a)/1.5;s.setZ(a,-.35*o*o+.1*Math.sin(s.getX(a)*12))}n.computeVertexNormals();let r=n.clone().rotateY(Math.PI);r.translate(0,0,-.02);for(let a of[n,r])i.put(a,"weave",e%2?"#f6ecd8":t.cloth,{x:-1.75+e*.5,y:2.95,rx:-Math.PI/2+.12,k:.7})}for(let e=0;e<26;e++)i.ball(i.R.range(.09,.15),"plaster",i.R.pick([["#e2553f","#f08a3a"],["#8fbf4a","#c7d85c"],["#ffcf5a","#f7a23a"]][t.seed%3]),{x:i.R.range(-1.3,1.3),y:1.12+i.R()*.1,z:i.R.range(-.5,.55),d:2,k:1})};Le.boat=(i,t)=>{let e=t.s,n=new Qe(1,36,14,0,tt,Math.PI/2,Math.PI/2),s=n.attributes.position;for(let r of[0,1]){let a=n.clone(),o=a.attributes.position;for(let l=0;l<o.count;l++){let c=o.getZ(l),h=1-Math.pow(Math.abs(c),3)*.75;o.setXYZ(l,o.getX(l)*.92*h*(r?.9:1),Math.max(o.getY(l)*.75,-.6)*(r?.86:1)+Math.pow(Math.abs(c),3)*.42+.34,c*2.2*(r?.95:1))}if(r){let l=a.index.array;for(let c=0;c<l.length;c+=3){let h=l[c];l[c]=l[c+1],l[c+1]=h}}a.computeVertexNormals(),i.put(a,"plank",r?"#c49a6a":t.hull||"#c4503f",{sx:e,sy:e,sz:e,k:.45,tri:!0})}for(let r of[-.8,.1,.95])i.box(1.5*e,.08*e,.36*e,"plank","#b98d5f",{y:.22*e,z:r*e,k:.6});i.torus(1,.032,"wood","#6b4a33",{sx:.9*e,sy:2.12*e,sz:e,y:.37*e,rx:Math.PI/2,n:50,k:1});for(let r of[-1,1])i.cyl(.035*e,.035*e,2.7*e,"wood","#a68460",{x:r*.3*e,y:.42*e,z:.2*e,rx:Math.PI/2-.1,ry:r*.16,n:6})};Le.cap=(i,t)=>{let{r:e,h:n}=t;i.lathe([[e*.42,-.5],[e*.3,n*.3],[e*.32,n*.75]],"plaster","#f0dfc3",{k:.5,n:28}),i.lathe([[.1,n*.52],[e*.7,n*.5],[e*1.02,n*.6],[e*1.1,n*.78],[e*.94,n*.98],[e*.5,n*1.13],[0,n*1.17]],"moss","#d9566c",{k:.7,n:56,sm:40});for(let s=0;s<13;s++){let r=s*2.4,a=e*Math.sqrt((s+.6)/13)*.92;i.ball(e*i.R.range(.07,.15),"plaster","#fff0d8",{x:Math.cos(r)*a,z:Math.sin(r)*a,y:n*(1.16-.34*Math.pow(a/e,2.4)),sy:.45,d:2,glow:.15})}for(let s=0;s<40;s++){let r=s/40*tt;i.box(.03,.22,e*.6,"plaster","#f7e6cf",{x:Math.sin(r)*e*.64,y:n*.5,z:Math.cos(r)*e*.64,ry:r,r:0})}};Le.crate=(i,t)=>{i.box(1,1,1,"plank","#b98d5f",{y:.5,k:.8,r:.03});for(let e of[-1,1])for(let n of[-1,1])i.box(.16,1.08,.16,"wood","#7a5638",{x:e*.48,y:.5,z:n*.48,k:.9}),i.box(1.08,.15,.16,"wood","#7a5638",{y:.5+e*.47,z:n*.48,k:.9,turn:!0}),i.box(.16,.15,1.08,"wood","#7a5638",{x:n*.48,y:.5+e*.47,k:.9});for(let e=0;e<4;e++){let n=e*Math.PI/2;i.box(.13,1.15,.06,"wood","#8a6444",{x:Math.sin(n)*.51,y:.5,z:Math.cos(n)*.51,ry:n,rz:.76,k:.9})}i.lathe([[0,.03],[.15,.02],[.17,0]],"brass","#ffd98a",{y:1.02,n:16})};Le.chest=(i,t)=>{i.box(1.4,.6,.95,"plank","#8a5a3a",{y:.32,k:.7});let e=new mn(.48,.48,1.4,24,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2);i.put(e,"plank","#96623f",{y:.62,k:.7});for(let n of[-.55,0,.55])i.box(.14,.66,1,"brass","#d9b06a",{x:n,y:.33}),i.torus(.49,.05,"brass","#d9b06a",{x:n,y:.62,ry:Math.PI/2,arc:Math.PI,n:20,m:6});i.box(.26,.32,.1,"brass","#ffe09a",{y:.6,z:.51})};Le.mill=(i,t)=>{let{r:e,h:n}=t;i.lathe([[e*1.25,-1.2],[e*1.1,n*.3],[e*.8,n]],"plaster","#f1e7d2",{k:.3,n:40}),i.lathe([[e*1.36,-1.2],[e*1.36,.7],[e*1.18,.9]],"brick","#a59d92",{k:.5,n:40}),i.lathe([[e*1.02,n-.1],[e*.98,n+.25],[e*.5,n+1.7],[0,n+2.3]],"slate","#8f5a4a",{k:.5,n:32}),i.box(1.2,2.2,.3,"plank","#4f8a86",{y:1.2,z:e*1.2,r:.1});for(let s=0;s<3;s++)i.box(.7,.9,.3,"plaster","#ffc670",{y:n*.45+s*.1,x:Math.sin(s*2.1)*e*.98,z:Math.cos(s*2.1)*e*.98,ry:s*2.1,glow:1.8,r:.05})};Le.dome=(i,t)=>{let e=t.r;i.lathe([[e+.35,-1],[e+.35,.7],[e-.2,.7],[e-.2,0]],"brick","#b9b1a6",{k:.5,n:64});let n=14;for(let s=0;s<n;s++){let r=s/n*tt+t.yaw*0+Math.PI/n,a=[];for(let o=0;o<=12;o++){let l=o/12*Math.PI/2;a.push([Math.sin(r)*Math.cos(l)*e,.7+Math.sin(l)*e*.92,Math.cos(r)*Math.cos(l)*e])}i.tube(a,.1,"brass","#cfd8d2",{n:8,seg:24,k:.6})}for(let s of[.35,.75,1.12])i.torus(Math.cos(s)*e,.075,"brass","#cfd8d2",{y:.7+Math.sin(s)*e*.92,rx:Math.PI/2,n:64,m:8,...s<.5?{arc:tt-.46,rz:0,ry:0}:{}});i.lathe([[0,1.6],[.18,1.3],[.5,.8],[.7,.2],[.55,0]],"brass","#d9b06a",{y:.7+e*.9});for(let s of[-1,1])i.box(.35,3,.35,"wood","#f0ede4",{x:s*e*.2,y:1.5,z:e*1,k:.7});i.box(e*.4+.7,.35,.4,"wood","#f0ede4",{y:3.05,z:e,k:.7});for(let s=0;s<30;s++){let r=i.R.range(.5,tt-.5),a=i.R.range(e*.62,e*.86),o=Math.sin(r)*a,l=Math.cos(r)*a;i.lathe([[0,0],[.26,0],[.34,.5],[.38,.5],[.38,.58],[.28,.58],[0,.5]],"brick","#c9764f",{x:o,z:l,k:.9,n:14});for(let c=0;c<7;c++)i.ball(i.R.range(.12,.26),"moss",i.R.pick(["#5f9a45","#7fb04f","#ff8fb0","#ffc84a","#ffffff","#b18cff"]),{x:o+i.R.range(-.25,.25),y:.75+i.R.range(0,.5),z:l+i.R.range(-.25,.25),d:1,k:1.5})}};function cs(i,t,e=Math.max(10,Math.round(i*5))){let n=new Ti,s=i*.13+.12;for(let o=0;o<e;o++){let l=o/e*tt,c=tt/e;for(let[h,u]of[[0,0],[.18,1],[.5,1],[.68,0]]){let f=Math.cos(l+c*h)*(i-s+s*2*u*.5),d=Math.sin(l+c*h)*(i-s+s*u);o||h?n.lineTo(f,d):n.moveTo(f,d)}}n.closePath();let r=5;for(let o=0;o<r;o++){let l=new As,c=o/r*tt+.16,h=(o+1)/r*tt-.16,u=i*.3,f=i*.72;l.absarc(0,0,f,c,h,!1),l.absarc(0,0,u,h-.1,c+.1,!0),l.closePath(),n.holes.push(l)}let a=new Hi(n,{depth:t,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2,curveSegments:20});return a.translate(0,0,-t/2),a}Le.gear=(i,t)=>{i.put(cs(t.r,t.t),t.style==="wood"?"plank":"brass",t.style==="wood"?"#9a7048":"#c99f5c",{k:.3}),i.cyl(t.r*.17,t.r*.17,t.t*1.7,"brass","#e0bd78",{rx:Math.PI/2,n:24});for(let e=0;e<8;e++){let n=e/8*tt;i.ball(.09+t.r*.012,"brass","#ffe09a",{x:Math.cos(n)*t.r*.8,y:Math.sin(n)*t.r*.8,z:t.t*.56,d:1})}};Le.ribs=(i,t)=>{let e=t.style==="bone"?["lime","#efe6d2"]:["bark","#7d6450"];i.tube([[0,.1,-6.5],[0,-.2,0],[0,.3,6.5],[0,2.4,8]],.34,e[0],e[1],{k:.6,n:12,seg:30});for(let n=0;n<7;n++){let s=-5+n*1.75,r=Math.sin((n+1)/8*Math.PI)*.5+.55;for(let a of[-1,1])i.R()<.9&&i.tube([[0,.1,s],[a*2.2*r,.5,s],[a*3.3*r,2*r+.5,s],[a*2.6*r,t.h*.62*r+.8,s+i.R.range(-.3,.3)]],.2*r+.07,e[0],e[1],{k:.7,n:9,seg:18})}if(t.style!=="bone")for(let n=0;n<8;n++)i.box(.2,.06,i.R.range(1.5,3.4),"plank","#8a6f58",{x:i.R.range(-2.4,2.4),y:i.R.range(.4,1),z:i.R.range(-4,4),ry:i.R.range(-.3,.3),k:.6})};Le.train=(i,t)=>{let e=(n,s,r,a)=>{i.box(2.5,.3,s*2-.2,"brass","#50545c",{y:.85,z:n});for(let o of[-1,1])for(let l=0;l<3;l++)i.cyl(.48,.48,.18,"brass","#6f6a66",{x:o*1.05,y:.5,z:n+(l-1)*s*.62,rz:Math.PI/2,n:24}),i.torus(.48,.05,"brass","#d9b06a",{x:o*1.15,y:.5,z:n+(l-1)*s*.62,ry:Math.PI/2,n:24,m:6});if(a){i.cyl(.95,.95,s*1.25,"brass",r,{y:1.95,z:n-s*.35,rx:Math.PI/2,n:36,k:.4}),i.lathe([[.22,0],[.24,.7],[.46,1.1],[.4,1.25],[.2,1.2]],"brass","#454952",{y:2.75,z:n-s*.7,n:20}),i.lathe([[.3,0],[.34,.3],[0,.6]],"brass","#e8c070",{y:2.8,z:n-s*.2,n:20}),i.box(2.5,2.3,1.7,"plank",r,{y:2.15,z:n+s*.6,r:.12,k:.5}),i.box(2.9,.16,2.2,"slate","#454952",{y:3.4,z:n+s*.6,r:.08}),i.cyl(.26,.26,.3,"plaster","#fff0b8",{y:2.2,z:n-s+.1,rx:Math.PI/2,glow:4});for(let o=0;o<3;o++)i.torus(.97,.045,"brass","#e8c070",{y:1.95,z:n-s*.85+o*.9,n:36,m:8})}else{i.box(2.4,2.1,s*2-.5,"plank",r,{y:2.05,z:n,r:.1,k:.5}),i.box(2.8,.2,s*2-.1,"slate","#565b66",{y:3.2,z:n,r:.1});for(let o of[-1,1])for(let l=0;l<4;l++)i.box(.1,.9,.8,"plaster","#ffc670",{x:o*1.2,y:2.35,z:n+(l-1.5)*s*.42,glow:1.6,r:.03})}};e(-6.6,2.7,"#b8463c",1),e(0,2.9,"#3f7f72"),e(6.4,2.9,"#c98f3a");for(let n of[-1,1])i.box(.12,.14,24,"brass","#7f8088",{x:n*1.05,y:.03});for(let n=0;n<26;n++)i.box(3,.14,.36,"plank","#6f5440",{y:-.08,z:-12.5+n,k:.6,turn:!0,vary:.3})};Le.goalbase=(i,t)=>{i.lathe([[2.1,-.7],[2.1,.16],[1.95,.34],[1.7,.38]],"brick","#c2b8a8",{k:.5,n:56}),i.top(1.71,.38,"cobble","#cbbfae",{k:.5}),i.torus(1.62,.07,"brass","#ffd98a",{y:.39,rx:Math.PI/2,n:56});for(let e=0;e<8;e++){let n=e/8*tt;i.box(.18,.05,.5,"brass","#e8c070",{x:Math.sin(n)*1.15,y:.4,z:Math.cos(n)*1.15,ry:n})}};Le.pip=i=>{i.lathe([[.45,-.4],[.42,.1],[.26,.25],[.2,.8],[.3,.95],[0,.98]],"brick","#c2b8a8",{k:.8,n:20})};Le.exitbase=(i,t)=>{for(let e of[-1,1]){i.lathe([[.95,-1],[.9,.4],[.6,.6],[.5,3.6],[.72,4.1],[.78,4.4],[0,4.5]],"brick","#c9bfae",{x:e*2.9,k:.5,n:32});for(let n of[1.2,2.4,3.5])i.torus(.57,.06,"brass","#ffd98a",{x:e*2.9,y:n,rx:Math.PI/2,n:32});i.lathe([[0,1.1],[.16,.9],[.3,.5],[.2,.1],[0,0]],"brass","#ffe09a",{x:e*2.9,y:4.5,glow:.5})}i.lathe([[3.6,-.4],[3.6,.02],[3.4,.1]],"brick","#c2b8a8",{k:.45,n:64}),i.top(3.41,.1,"cobble","#cbbfae",{k:.4}),i.tube(Array.from({length:15},(e,n)=>{let s=n/14*Math.PI;return[-Math.cos(s)*2.9,4.3+Math.sin(s)*2.1,0]}),.24,"brass","#e0bd78",{k:.5,n:14,seg:60})};var Op=Le,yc=i=>{for(let t of Object.keys(i.attributes))["position","normal","color","aMat","aUv"].includes(t)||i.deleteAttribute(t);return i};function Rn(i){let t={};return i.uv.length&&(t.uv=pi(i.uv.map(yc))),i.tri.length&&(t.tri=pi(i.tri.map(e=>(yc(e),e.attributes.aUv&&e.deleteAttribute("aUv"),e)))),t}function Bp(i,t){let e=new un(t.seed||1);return Le[i](e,t),Rn(e)}var Xi={oak:0,birch:1,blossom:2,pine:3,palm:4,willow:5,fern:6,bush:7},Mc;function qv(){if(Mc)return Mc;let i=512,t=Ge(4242);return Mc=vp(i*4,i*2,e=>{let n=(a,o,l,c,h,u,f=1)=>{e.save(),e.translate(a,o),e.rotate(l);let d=e.createLinearGradient(0,0,c,0);d.addColorStop(0,`rgb(${u*.62|0},${u*.66|0},${u*.6|0})`),d.addColorStop(1,`rgb(${u},${u},${u*.92|0})`),e.fillStyle=d,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(c*.25,-h*f,c*.75,-h,c,0),e.bezierCurveTo(c*.75,h,c*.25,h*f,0,0),e.fill(),e.strokeStyle="rgba(255,255,235,.28)",e.lineWidth=Math.max(1,h*.09),e.beginPath(),e.moveTo(0,0),e.lineTo(c*.92,0),e.stroke(),e.lineWidth*=.6;for(let p=1;p<5;p++)for(let x of[-1,1])e.beginPath(),e.moveTo(c*p*.17,0),e.lineTo(c*(p*.17+.16),x*h*.55),e.stroke();e.restore()},s=(a,o)=>{e.save(),e.beginPath(),e.rect(a%4*i,(a>>2)*i,i,i),e.clip(),e.translate(a%4*i,(a>>2)*i),o(),e.restore()},r=(a,o,l,c)=>{e.lineCap="round";let h=[];for(let u=0;u<c;u++){let f=-Math.PI/2+(u-(c-1)/2)*.62+t.range(-.1,.1),d=t.range(250,330);e.strokeStyle="#6d5a48",e.lineWidth=6,e.beginPath(),e.moveTo(i/2,i*.9);let p=i/2+Math.cos(f)*d,x=i*.9+Math.sin(f)*d;e.quadraticCurveTo(i/2+Math.cos(f)*d*.5,i*.9+Math.sin(f)*d*.6,p,x),e.stroke();for(let m=0;m<a;m++){let g=t.range(.18,1.05);h.push([i/2+Math.cos(f)*d*g,i*.9+Math.sin(f)*d*g,f+t.range(-1.4,1.4)])}}h.sort((u,f)=>u[1]-f[1]);for(let[u,f,d]of h)n(u,f,d,o*t.range(.75,1.15),l*t.range(.8,1.2),t.range(150,252))};s(0,()=>r(26,92,34,5)),s(1,()=>r(24,66,25,5)),s(7,()=>r(34,78,25,6)),s(2,()=>{r(5,60,15,5);for(let a=0;a<74;a++){let o=t.range(-2.6,-.5),l=Math.sqrt(t())*390,c=i/2+Math.cos(o)*l,h=i*.92+Math.sin(o)*l,u=t.range(20,32),f=t()*6;for(let d=0;d<5;d++){let p=f+d*tt/5;e.fillStyle=`rgb(${t.range(228,255)|0},${t.range(214,246)|0},${t.range(222,250)|0})`,e.beginPath(),e.ellipse(c+Math.cos(p)*u*.56,h+Math.sin(p)*u*.56,u*.56,u*.42,p,0,tt),e.fill()}e.fillStyle="#ffd890",e.beginPath(),e.arc(c,h,u*.2,0,tt),e.fill()}}),s(3,()=>{e.lineCap="round";let a=(o,l,c,h,u)=>{let f=o+Math.cos(c)*h,d=l+Math.sin(c)*h;e.strokeStyle="#5b4a3a",e.lineWidth=3+u*2.5,e.beginPath(),e.moveTo(o,l),e.lineTo(f,d),e.stroke();for(let p=0;p<h*.62;p++){let x=p/(h*.62),m=p%2?1:-1,g=t.range(130,250)|0;e.strokeStyle=`rgb(${g*.92|0},${g},${g*.9|0})`,e.lineWidth=3.2,e.beginPath();let v=o+(f-o)*x,M=l+(d-l)*x,_=c+m*t.range(.55,.95),E=t.range(24,40)*(1-x*.35);e.moveTo(v,M),e.lineTo(v+Math.cos(_)*E,M+Math.sin(_)*E),e.stroke()}if(u)for(let p=1;p<6;p++)for(let x of[-1,1])a(o+(f-o)*p/6.2,l+(d-l)*p/6.2,c+x*.72,h*(.5-p*.055),u-1)};a(i/2,i*.97,-Math.PI/2,i*.86,1)}),s(4,()=>{for(let a=0;a<74;a++){let o=a/74,l=i*(.98-o*.93);for(let c of[-1,1])n(i/2,l,c>0?-.62+o*-.35:Math.PI+.62+o*.35,236*Math.sin(Math.min(1,o*1.6+.22)*Math.PI*.62)*(1-o*.55),9.5,t.range(140,250),.7)}e.strokeStyle="#c9c79a",e.lineWidth=9,e.beginPath(),e.moveTo(i/2,i),e.lineTo(i/2,i*.05),e.stroke()}),s(5,()=>{for(let a=0;a<11;a++){let o=i*(.09+a*.082),l=t.range(-26,26),c=t.range(.5,.97)*(1-Math.pow(Math.abs(a-5)/5.6,3)*.5);e.strokeStyle="#8f9a5a",e.lineWidth=3,e.beginPath(),e.moveTo(o,0),e.quadraticCurveTo(o+l,i*.5,o+l*.4,i*c),e.stroke();for(let h=0;h<27;h++){let u=h/27*c,f=o+l*2*u*(1-u)+l*.4*u*u;n(f,i*u,Math.PI/2+(h%2?.55:-.55),48,8,t.range(150,250))}}}),s(6,()=>{for(let a=0;a<40;a++){let o=a/40,l=i*(.97-o*.92),c=190*Math.pow(1-o,.75)+10;for(let h of[-1,1]){e.save(),e.translate(i/2,l),e.rotate(h>0?-.35:Math.PI+.35);let u=t.range(150,246);for(let f=0;f<c/9;f++)for(let d of[-1,1])e.fillStyle=`rgb(${u*.95|0},${u|0},${u*.85|0})`,e.beginPath(),e.ellipse(f*9,d*6*(1-f*9/c*.7),8,4.5,d*.5,0,tt),e.fill();e.restore()}}e.strokeStyle="#a8a878",e.lineWidth=5,e.beginPath(),e.moveTo(i/2,i),e.lineTo(i/2,i*.04),e.stroke()})}),Mc}function Sc(i={}){let t=new Ye({map:qv(),alphaTest:.42,side:ze,vertexColors:!0,roughness:.72,alphaToCoverage:!0,forceSinglePass:!0});return tn(t,"leaf"+(i.ever?"e":"")+(i.wet?"w":""),e=>{let n=e.vertexShader;n=Kt(n,"#include <common>",`#include <common>
attribute vec4 aLf;uniform float uTime,uGrow;${i.wet?"uniform float uWater;":""}varying float vH;varying vec3 vC;`),n=Kt(n,"#include <begin_vertex>",`vec3 transformed=position;${i.ever?"":"transformed=mix(aLf.xyz,position,clamp(uGrow*1.25-aLf.w*.25,0.,1.));"}vec3 wpos=(modelMatrix*
#ifdef USE_INSTANCING
instanceMatrix*
#endif
vec4(0.,0.,0.,1.)).xyz;float ph=uTime*1.1+wpos.x*.06+wpos.z*.05;float gust=.55+.45*sin(ph*.6);float fl=length(position-aLf.xyz);transformed+=vec3(sin(ph+position.y*.4),sin(ph*1.7+position.x)*.35,cos(ph*.9+position.x*.3))*(.035*gust*position.y*.35+fl*.09*gust*sin(ph*2.7+aLf.w*30.));vH=position.y;vC=wpos;${i.wet?"transformed.y*=clamp((uWater-wpos.y+.3)/3.2,.1,1.);transformed.xz*=1.+.9*(1.-clamp((uWater-wpos.y+.3)/3.2,0.,1.));":""}`),e.vertexShader=n;let s=e.fragmentShader;s=Kt(s,"#include <common>",`#include <common>
varying float vH;varying vec3 vC;${hn}`),s=Kt(s,"#include <alphatest_fragment>","vec2 tsz=vec2(textureSize(map,0));vec2 mdx=dFdx(vMapUv*tsz),mdy=dFdy(vMapUv*tsz);float ml=max(0.,.5*log2(max(dot(mdx,mdx),dot(mdy,mdy))));diffuseColor.a*=1.+ml*.13;diffuseColor.a=clamp((diffuseColor.a-.42)/max(fwidth(diffuseColor.a),.0001)+.5,0.,1.);if(diffuseColor.a<.1)discard;diffuseColor.rgb=min(diffuseColor.rgb*1.45*(.86+.28*h21(vC.xz)),vec3(.95));"),s=Kt(s,"#include <normal_fragment_begin>","float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;"),s=Kt(s,"#include <emissivemap_fragment>","vec3 wN=normalize((vec4(normal,0.)*viewMatrix).xyz);float sno=clamp((wN.y*.9+uSnow*1.5-1.35+(vn(vAir.xz*2.3)-.5)*.5)*3.,0.,1.)*step(.001,uSnow);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.9,.98),sno);vec3 vd=normalize(vAir-cameraPosition);float bk=pow(max(dot(vd,uSunDir),0.),4.);totalEmissiveRadiance+=diffuseColor.rgb*uSunCol*(.05+.32*bk)*(1.-sno)*max(uSunDir.y+.1,0.);"),e.fragmentShader=s})}var Xa=(i,t,e,n,s,r,a,o)=>{let l=[[-.5,0],[.5,0],[.5,1],[-.5,1]];for(let c of[0,1,2,0,2,3]){let[h,u]=l[c];o.p.push(i.x+t.x*h+e.x*u,i.y+t.y*h+e.y*u,i.z+t.z*h+e.z*u),o.n.push(n.x,n.y,n.z),o.u.push((s%4+.01+(h+.5)*.98)/4,1-((s>>2)+.99-u*.98)/2),o.c.push(r.r,r.g,r.b),o.l.push(i.x,i.y,i.z,a)}},we=(i,t,e)=>new U(i,t,e),zu=we(0,1,0),Lr=()=>({p:[],n:[],u:[],c:[],l:[]}),Dr=i=>{let t=new ye;return t.setAttribute("position",new Ht(i.p,3)),t.setAttribute("normal",new Ht(i.n,3)),t.setAttribute("uv",new Ht(i.u,2)),t.setAttribute("color",new Ht(i.c,3)),t.setAttribute("aLf",new Ht(i.l,4)),t},Hp=(i,t,e,n,s,r,a,o,l=1)=>{let c=n.clone().normalize(),h=c.clone().cross(we(t()-.5,t()-.5,t()-.5)).normalize(),u=e.clone().sub(o).normalize().lerp(zu,.25).normalize(),f=a.clone().offsetHSL((t()-.5)*.035,(t()-.5)*.1,(t()-.5)*.1);Xa(e,h.multiplyScalar(s*l),c.multiplyScalar(s),u,r,f,t(),i)};function bc(i,t,e,n){let s=Ge(t),r=new un(t),a=Lr(),o=[],l=new mt(e),c=n.bark,h=(f,d,p,x,m)=>{let g=[f.clone()],v=f.clone(),M=d.clone();for(let P=0;P<4;P++)M.add(we(s.range(-.2,.2),.09+(n.lift||0),s.range(-.2,.2))).normalize(),v.addScaledVector(M,x/4),g.push(v.clone());let _=new ns(new Ei(g),m?7:12,1,m?7:14,!1),E=_.attributes.position,S=_.attributes.normal,y=_.attributes.uv;for(let P=0;P<E.count;P++){let b=y.getX(P),R=p*(At(1,.55,b)+(m?0:Math.pow(1-b,6)*.7))*(1+(m?0:.12*Math.sin(y.getY(P)*tt*5)))-1;E.setXYZ(P,E.getX(P)+S.getX(P)*R,E.getY(P)+S.getY(P)*R,E.getZ(P)+S.getZ(P)*R)}if(r.put(_.index?_.toNonIndexed():_,n.layer||"bark",c,{cyl:[Math.max(1,Math.round(p*5)),x],k:1}),m>=n.lv){o.push([v.clone(),M.clone()]);return}m&&o.push([g[3].clone(),M.clone()]);let w=n.kids[m];for(let P=0;P<w;P++){let b=P/w*tt+s.range(-.4,.4),R=we(Math.cos(b),s.range(.15,.6),Math.sin(b)).normalize();h(P?g[2+P%3].clone():v.clone(),M.clone().lerp(R,n.open).normalize(),p*.56,x*s.range(.6,.8),m+1)}};h(we(0,-.4,0),we(s.range(-.1,.1),1,s.range(-.1,.1)).normalize(),n.r,n.h,0);let u=o.reduce((f,[d])=>f.add(d),we(0,0,0)).multiplyScalar(1/o.length);u.y-=.6;for(let[f,d]of o)for(let p=0;p<n.cards;p++){let x=f.clone().add(we(s.range(-1,1),s.range(-.7,.8),s.range(-1,1)).multiplyScalar(n.spread)),m=x.clone().sub(u).normalize().add(we(s.range(-.6,.6),s.range(-.3,.7),s.range(-.6,.6)));if(n.droop)for(let g=0;g<2;g++){let v=n.size*s.range(.9,1.6),M=s()*tt,_=we(Math.cos(M),0,Math.sin(M));Xa(x.clone().addScaledVector(zu,-v),_.multiplyScalar(v*.5),we(0,v,0),x.clone().sub(u).normalize(),Xi.willow,l.clone().offsetHSL(s.range(-.02,.02),0,s.range(-.05,.05)),s(),a)}else Hp(a,s,x,m,n.size*s.range(.8,1.25),Xi[i],l,u)}return{...Rn(r),leaf:Dr(a)}}var Xv={oak:(i,t)=>bc("oak",i,t,{r:.42,h:3.1,lv:2,kids:[6,3],open:.72,cards:21,spread:1.15,size:1.42,bark:"#7d6650"}),birch:(i,t)=>bc("birch",i,t,{r:.17,h:5,lv:2,kids:[8,2],open:.5,lift:.05,cards:17,spread:.85,size:1.08,bark:"#e9e4da"}),blossom:(i,t)=>bc("blossom",i,t,{r:.3,h:2.5,lv:2,kids:[6,3],open:.8,cards:19,spread:1.05,size:1.3,bark:"#6b4a48"}),willow:(i,t)=>bc("willow",i,t,{r:.5,h:3.6,lv:2,kids:[7,3],open:.74,cards:6,spread:.9,size:2.1,droop:1,bark:"#75654f"}),pine:(i,t)=>{let e=Ge(i),n=new un(i),s=Lr(),r=9,a=new mt(t);n.cyl(.06,.34,r,"bark","#6b5240",{y:r/2-.4,n:12,k:1});for(let o=0;o<17;o++){let l=o/17,c=1.5+l*(r-1.5),h=At(2.75,.45,Math.pow(l,.85)),u=Math.round(At(10,5,l));for(let f=0;f<u;f++){let d=f/u*tt+o*1.7+e.range(-.2,.2),p=we(Math.cos(d),At(-.34,.35,l)+e.range(-.08,.08),Math.sin(d)).normalize(),x=we(Math.cos(d)*.1,c,Math.sin(d)*.1),m=p.clone().cross(zu).normalize(),g=we(Math.cos(d)*.55,.85,Math.sin(d)*.55).normalize(),v=h*e.range(.9,1.14);Xa(x,m.clone().multiplyScalar(v*.9),p.clone().multiplyScalar(v),g,Xi.pine,a.clone().offsetHSL(e.range(-.02,.02),0,e.range(-.05,.05)),e(),s),Xa(x.clone().add(we(0,-.05,0)),m.clone().multiplyScalar(v*.62).applyAxisAngle(p,1),p.clone().multiplyScalar(v*.95),g,Xi.pine,a.clone().offsetHSL(0,0,-.05),e(),s)}}return{...Rn(n),leaf:Dr(s),ever:1}},palm:(i,t)=>{let e=Ge(i),n=new un(i),s=Lr(),r=new mt(t),a=e.range(.4,1.7),o=e.range(5.4,7.2),l=[];for(let h=0;h<=6;h++){let u=h/6;l.push([a*u*u,-.4+u*o,0])}n.tube(l,.19,"bark","#a08a68",{n:12,seg:40,k:1.4});for(let h=0;h<26;h++){let u=h/26;n.torus(.2-u*.03,.035,"bark","#8f7a5c",{x:a*u*u,y:-.4+u*o,rx:Math.PI/2,n:14,m:5})}let c=we(a,o-.4,0);for(let h=0;h<17;h++){let u=h*2.4,f=At(1.15,-.1,h/17),d=e.range(2.6,3.4),p=c.clone(),x=we(Math.cos(u),f,Math.sin(u)).normalize(),m=we(-Math.sin(u),0,Math.cos(u)),g=5,v=r.clone().offsetHSL(e.range(-.02,.02),0,e.range(-.05,.05));for(let M=0;M<g;M++){let _=x.clone().multiplyScalar(d/g),E=p.clone().add(_),S=1.7,y=m.clone().cross(x).normalize();y.y<0&&y.negate();let w=M/g,P=(M+1)/g,b=Xi.palm;for(let R of[-1,1]){let I=p,N=p.clone().addScaledVector(m,R*S/2).add(we(0,-.24,0)),C=E.clone().addScaledVector(m,R*S/2).add(we(0,-.24,0));for(let[D,F,k]of R>0?[[I,.5,w],[N,1,w],[C,1,P],[I,.5,w],[C,1,P],[E,.5,P]]:[[I,.5,w],[C,0,P],[N,0,w],[I,.5,w],[E,.5,P],[C,0,P]])s.p.push(D.x,D.y,D.z),s.n.push(y.x,y.y,y.z),s.u.push((b%4+.01+F*.98)/4,1-((b>>2)+.99-k*.98)/2),s.c.push(v.r,v.g,v.b),s.l.push(c.x,c.y,c.z,h/17)}p=E,x.y-=.3,x.normalize()}}for(let h=0;h<5;h++)n.ball(.17,"bark","#8a5f3a",{x:c.x+Math.cos(h*1.3)*.24,y:c.y-.16,z:Math.sin(h*1.3)*.24,d:2,k:2});return{...Rn(n),leaf:Dr(s),ever:1}},bush:(i,t)=>{let e=Ge(i),n=Lr(),s=new mt(t),r=we(0,.1,0);for(let l=0;l<46;l++){let c=e()*tt,h=e(),u=Math.sqrt(1-h*h*.8)*.72,f=we(Math.cos(c)*u,h*.7,Math.sin(c)*u).multiplyScalar(e.range(.45,1));Hp(n,e,f,f.clone().sub(r).add(we(0,.4,0)),e.range(.55,.85),Xi.bush,s,r)}let a=new un(i),o=e.pick(["#ff8fb0","#ffd05c","#ffffff","#b9a2ff"]);for(let l=0;l<9;l++){let c=e()*tt,h=e.range(.3,.95),u=Math.sqrt(1-h*h*.8)*.98;a.ball(.07,"plaster",o,{x:Math.cos(c)*u,y:h*1.05,z:Math.sin(c)*u,d:1,k:2})}return{...Rn(a),leaf:Dr(n)}},fern:(i,t)=>{let e=Ge(i),n=Lr(),s=new mt(t);for(let r=0;r<11;r++){let a=r/11*tt+e.range(-.2,.2),o=e.range(.7,1.05),l=we(-Math.sin(a),0,Math.cos(a)),c=we(0,0,0),h=we(Math.cos(a)*.7,1,Math.sin(a)*.7).normalize(),u=s.clone().offsetHSL(e.range(-.03,.02),0,e.range(-.05,.06));for(let f=0;f<4;f++){let d=c.clone().addScaledVector(h,o/4),p=f/4,x=(f+1)/4,m=.52,g=we(0,1,0).lerp(h,.3).normalize();for(let[v,M,_,E]of[[c,0,p,-1],[c,1,p,1],[d,1,x,1],[c,0,p,-1],[d,1,x,1],[d,0,x,-1]])n.p.push(v.x+l.x*E*m/2,v.y,v.z+l.z*E*m/2),n.n.push(g.x,g.y,g.z),n.u.push((Xi.fern%4+.01+M*.98)/4,1-((Xi.fern>>2)+.99-_*.98)/2),n.c.push(u.r,u.g,u.b),n.l.push(0,0,0,r/11);c=d,h.y-=.42,h.normalize()}}return{leaf:Dr(n)}},shroom:i=>{let t=Ge(i),e=new un(i),n=t.pick(["#ff9a5c","#7fd9ff","#ffd36b","#ff7f9c"]);for(let s=0;s<6;s++){let r=t()*tt,a=s?t.range(.2,.55):0,o=t.range(.2,.55),l=o*t.range(.45,.7),c=Math.cos(r)*a,h=Math.sin(r)*a;e.lathe([[l*.3,-.1],[l*.2,o*.6],[l*.2,o]],"plaster","#f3e6cf",{x:c,z:h,n:12,k:1}),e.lathe([[0,o*.82],[l*.8,o*.8],[l,o*.92],[l*.8,o*1.16],[l*.35,o*1.34],[0,o*1.38]],"plaster",n,{x:c,z:h,n:20,k:1,glow:.75})}return Rn(e)},coral:i=>{let t=Ge(i),e=new un(i);for(let n=0;n<4;n++){let s=t()*tt,r=n?t.range(.3,.8):0,a=t.range(.5,1);e.put(Uu((i+n)%4,t),"reef",t.pick(["#ff8a78","#ffc268","#f49ac0","#86d8c8","#c295ff","#fff0c0","#ff6f8f","#6fb7ff"]),{tri:!0,x:Math.cos(s)*r,y:-.08,z:Math.sin(s)*r,ry:s,sx:a,sy:a*t.range(.8,1.3),sz:a,k:1.1,glow:.06})}return Rn(e)},kelp:(i,t)=>{let e=Ge(i),n=Lr();for(let s=0;s<7;s++){let r=e()*tt,a=e.range(0,.5),o=Math.cos(r)*a,l=Math.sin(r)*a,c=e.range(1.8,4.2),h=e()*tt,u=new mt(e.pick(["#7f9a3a","#5f8a48","#a3963e"]));for(let f=0;f<6;f++)Xa(we(o+Math.sin(f*.9+s)*.1,f/6*c,l),we(Math.cos(h+f*.4)*.5,0,Math.sin(h+f*.4)*.5),we(Math.sin(f+s)*.08,c/6*1.35,.05),we(Math.cos(h),.6,Math.sin(h)).normalize(),Xi.willow,u,e(),n)}return{leaf:Dr(n),ever:1,wet:1}},lily:i=>{let t=Ge(i),e=new un(i);for(let n=0;n<5;n++){let s=t()*tt,r=n?t.range(.4,1):0,a=t.range(.24,.42),o=new wi(a,26,.25,tt-.5).rotateX(-Math.PI/2);e.put(o,"moss","#5f9f4c",{x:Math.cos(s)*r,y:.05+n*.005,z:Math.sin(s)*r,ry:t()*tt,k:1})}for(let n=0;n<2;n++)for(let s=0;s<8;s++){let r=s/8*tt+n*.4;e.put(new Qe(.13,8,6),"plaster",n?"#fff4f8":"#ffb7d0",{x:Math.cos(r)*(.13-n*.05),y:.12+n*.05,z:Math.sin(r)*(.13-n*.05),rz:Math.cos(r)*-.7,rx:Math.sin(r)*.7,sx:.45,sy:1.2,sz:.45,k:1,glow:.1})}return e.ball(.05,"plaster","#ffd24d",{y:.17,d:1,glow:.4}),Rn(e)},icicle:i=>{let t=Ge(i),e=new un(i);for(let n=0;n<7;n++){let s=t()*tt,r=n?t.range(.2,.7):0,a=n?t.range(.5,1.5):t.range(1.6,2.3),o=new mn(a*.035,a*.17,a,6,1).toNonIndexed();o.computeVertexNormals(),e.put(o,"ice","#bfe6f5",{tri:!0,x:Math.cos(s)*r,y:a*.4,z:Math.sin(s)*r,rz:-Math.cos(s)*.4*(n?1:0),rx:Math.sin(s)*.4*(n?1:0),k:.7,glow:.08})}return Rn(e)}};function Gp(i,t,e){if(i==="boulder")return{tri:_c(vc(t),e.tex[2],e.tint[2],.5)};if(i==="crag"){let n=kp(t);return{tri:_c(n,e.tex[2],e.tint[2],.2),stretch:1}}if(i==="column"){let n=new mn(.97,1,1,6,1).toNonIndexed();return n.translate(0,.5,0),n.computeVertexNormals(),{tri:_c(n,"basalt","#8f858c",.45),stretch:1}}return Xv[i](t,e.leaf?.[i]||{bush:e.grass.a,fern:"#5f9a45"}[i]||"#69a045")}var Vp=["oak","birch","blossom","willow","pine","palm","bush","fern","shroom","coral","kelp","lily","icicle","boulder","crag","column"];function wc(i,t,e,n={}){let s=Math.ceil(t*2/e),r=n.seg??3,a=new Ta,o=[],l=[];if(n.flower){let f=(x,m,g,v)=>o.push(x,m,g+v*10);[[-.012,0],[.012,0],[.008,.8],[-.008,.8]].forEach(([x,m])=>f(x,m,0,0)),l.push(0,1,2,0,2,3);for(let x=0;x<6;x++){let m=x/6*tt,g=o.length/3;f(0,.8,0,1),f(Math.cos(m-.42)*.085,.83,Math.sin(m-.42)*.085,1),f(Math.cos(m)*.15,.855,Math.sin(m)*.15,1),f(Math.cos(m+.42)*.085,.83,Math.sin(m+.42)*.085,1),l.push(g,g+1,g+2,g,g+2,g+3)}let p=o.length/3;for(let x=0;x<5;x++)f(Math.cos(x/5*tt)*.035,.845,Math.sin(x/5*tt)*.035,2);l.push(p,p+1,p+2,p,p+2,p+3,p,p+3,p+4)}else{for(let f=0;f<=r;f++){let d=f/r;f===r?o.push(0,1,0):o.push(-(1-d*.8),d,0,1-d*.8,d,0)}for(let f=0;f<r-1;f++)l.push(f*2,f*2+1,f*2+2,f*2+1,f*2+3,f*2+2);l.push(r*2-2,r*2-1,r*2)}a.setAttribute("position",new Ht(o,3)),a.setAttribute("normal",new Ht(o.map((f,d)=>d%3===1?1:0),3)),a.setIndex(l),a.instanceCount=s*s;let c=new va({side:ze}),h=(i.flowers||["#fff"]).map(f=>new mt(f));for(;h.length<4;)h.push(h[0]);tn(c,"meadow"+(n.flower?"f":r),f=>{Object.assign(f.uniforms,{uGA:{value:new mt(i.grass.a)},uGB:{value:new mt(i.grass.b)},uGH:{value:i.grass.h*(n.h||1)},uR:{value:t},uR0:{value:n.r0||0},uGap:{value:e},uN:{value:s},uDens:{value:i.grass.n},uFC:{value:h},uWd:{value:n.w||.0155}});let d=f.vertexShader;d=Kt(d,"#include <common>",`#include <common>
${hn}${pc}uniform vec3 uGA,uGB,uFC[4],uPlayer;uniform float uGH,uR,uR0,uGap,uDens,uTime,uSnow,uWater,uGrow,uWd,uSea;uniform int uN;varying vec3 vGc;varying float vT;`),d=Kt(d,"#include <begin_vertex>",`
      ivec2 id=ivec2(gl_InstanceID%uN,gl_InstanceID/uN)-uN/2;vec2 cell=floor(cameraPosition.xz/uGap)+vec2(id);vec2 rn=h22(cell);vec2 gp=(cell+rn)*uGap;float h0=h21(cell+17.),h1=h21(cell+31.);
      float dst=length(gp-cameraPosition.xz);float y=hgt(gp);vec4 ct=textureLod(uCtl,cuv(gp),0.);vec2 e=vec2(.8,0.);float sx=hgt(gp+e.xy)-hgt(gp-e.xy),sz=hgt(gp+e.yx)-hgt(gp-e.yx);vec3 gn=normalize(vec3(-sx,1.6,-sz));
      float m2=fb(gp*.027),m3=vn(gp*.9),m1=vn(gp*.11);float shoreT=uWater+1.1+(m1-.5)*1.4;
      float keep=ct.b*smoothstep(shoreT+.2,shoreT+1.3,y)*(1.-smoothstep(.16,.27,1.-gn.y+(m3-.5)*.1));keep*=1.-uSea*(1.-smoothstep(4.6,7.4,y+(m1-.5)*2.));keep*=1.-smoothstep(.56,.78,m2+(m3-.5)*.25)*.8;keep*=uDens;
      ${n.flower?"float cl=smoothstep(.56,.72,vn(gp*.16+7.));keep*=cl*.55*step(.15,uGrow);":"keep*=.75+.55*m3;"}
      float fade=(1.-smoothstep(uR*.72,uR*.98,dst))*smoothstep(uR0*.8,uR0+.01,dst+.01);
      float ht=uGH*(.55+.75*h1)*(.7+.65*m1)*clamp(fade*1.4,0.,1.)*mix(1.,.38,uSnow);${n.flower?"ht=uGH*(.75+.7*h1)*fade*clamp(uGrow*1.5-h0*.5,0.,1.);":""}
      if(h0>keep-.05||fade<=0.||max(abs(gp.x),abs(gp.y))>198.)ht=0.;
      float a=h1*6.283+rn.x*3.;vec2 dr=vec2(cos(a),sin(a));vec3 transformed;float t=position.y;vT=t;
      vec2 wd=vec2(.8,.6);float gust=vn(gp*.09-wd*uTime*.9)*1.1+.25*sin(uTime*2.6+gp.x*1.3+gp.y*1.1);vec2 bend=dr*(.18+.3*h0)+wd*gust*.42;vec2 away=gp-uPlayer.xz;float pd=length(away);bend+=away/max(pd,.05)*(1.-smoothstep(.25,1.15,pd))*1.5*step(abs(uPlayer.y-y),1.6);bend*=${n.flower?".35":"1."};
      ${n.flower?"float part=floor(position.z/10.+.5);vec3 lp=vec3(position.x,position.y,position.z-part*10.);float sc=1.05+.5*h0;transformed=vec3(gp.x,y-.03,gp.y)+vec3(lp.x*cos(a)-lp.z*sin(a),0.,lp.x*sin(a)+lp.z*cos(a))*sc*step(.001,ht)+vec3(bend.x*t*t*ht,lp.y*ht,bend.y*t*t*ht);vec3 pc=uFC[int(floor(h21(floor(gp*.22))*3.99))];vGc=part<.5?uGA:part<1.5?pc*(.75+.35*h1):vec3(1.,.72,.18);vT=.75;":"vec2 side=vec2(-dr.y,dr.x)*position.x*uWd*(1.+smoothstep(10.,uR,dst)*1.6);transformed=vec3(gp.x,y-.03,gp.y)+vec3(side.x,0.,side.y)*step(.001,ht)+vec3(bend.x*t*t,t*(1.-.22*dot(bend,bend)*t),bend.y*t*t)*ht;vGc=mix(uGA,uGB,clamp(m2*1.3-.2+(m3-.5)*.35+(h0-.5)*.3,0.,1.))*(.9+.25*h1);"}
      vGc=mix(vGc,vec3(.82,.87,.97),clamp(uSnow*1.5-.4,0.,1.)*(.35+.6*t));`),d=Kt(d,"#include <beginnormal_vertex>","vec2 gq=vec2(0.);{ivec2 id=ivec2(gl_InstanceID%uN,gl_InstanceID/uN)-uN/2;vec2 cell=floor(cameraPosition.xz/uGap)+vec2(id);gq=(cell+h22(cell))*uGap;}vec2 eq=vec2(.8,0.);vec3 objectNormal=normalize(vec3(hgt(gq-eq.xy)-hgt(gq+eq.xy),1.6,hgt(gq-eq.yx)-hgt(gq+eq.yx))+(vec3(h21(gq),.5,h21(gq+3.))-.5)*.5);"),f.vertexShader=d;let p=f.fragmentShader;p=Kt(p,"#include <common>",`#include <common>
varying vec3 vGc;varying float vT;uniform float uGrow;`),p=Kt(p,"#include <map_fragment>","diffuseColor.rgb=vGc*mix(.34,1.12,vT);"),p=Kt(p,"#include <emissivemap_fragment>","vec3 vd=normalize(vAir-cameraPosition);totalEmissiveRadiance+=vGc*mix(.3,1.,vT)*(uZen*.55+uHor*.45)*.42;totalEmissiveRadiance+=vGc*vT*uSunCol*(.045+.34*pow(max(dot(vd,uSunDir),0.),5.))*max(uSunDir.y+.1,0.);"),p=Kt(p,"#include <normal_fragment_begin>","float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;"),f.fragmentShader=p});let u=new Wt(a,c);return u.frustumCulled=!1,u.receiveShadow=!0,u}var Wp,qp,an=(i,t,e,n=0,s=0,r=0)=>{Wp??=Pr(!1,{key:"c"}),qp??=Pr(!0,{key:"c"});let a=new un(3);e(a);let o=Rn(a),l=new We;return o.uv&&l.add(new Wt(o.uv,Wp)),o.tri&&l.add(new Wt(o.tri,qp)),l.children.forEach(c=>{c.castShadow=c.receiveShadow=!0}),l.position.set(n,s,r),i.b[t].add(l),l},ti=i=>[-1,1].flatMap(i),Di="#6f9a7c",Ya="#3f6a5c",Fs="#f7ead0";var Yv={res:108,fur:.044,k:.07,crisp:85,mat:{dens:90},bare:[[.108,.945,.2,.1]],bones:{hips:[null,0,.44,0],chest:["hips",0,.22,0],head:["chest",0,.24,.02],earL:["head",-.15,.2,-.02],earR:["head",.15,.2,-.02],armL:["chest",-.18,.08,.01],foreL:["armL",-.1,-.13,.02],armR:["chest",.18,.08,.01],foreR:["armR",.1,-.13,.02],legL:["hips",-.12,-.1,0],footL:["legL",-.02,-.24,.02],legR:["hips",.12,-.1,0],footR:["legR",.02,-.24,.02],t1:["hips",0,-.04,-.2],t2:["t1",0,.02,-.17],t3:["t2",0,.06,-.16],t4:["t3",0,.1,-.13],t5:["t4",0,.13,-.07]},parts:[["hips",0,.43,0,0,.5,0,.235,.22,Di,{sx:1.04}],["chest",0,.66,0,0,.72,0,.185,.17,Di],["hips",0,.44,.1,0,.6,.08,.185,.15,Fs,{sx:.9}],["head",0,1,.01,0,1.02,.02,.235,.235,Di,{sx:1.13}],["head",0,.955,.14,0,.945,.19,.135,.1,Fs,{sx:1.25,k:.06}],...ti(i=>[["head",i*.13,.93,.11,i*.15,.95,.1,.1,.1,Fs],["head",i*.1,1.16,.1,i*.14,1.17,.07,.06,.05,Fs,{k:.05}]]),["head",0,1.2,-.04,0,1.12,-.18,.09,.09,Ya,{k:.08}],["chest",0,.74,-.13,0,.5,-.19,.07,.08,Ya,{k:.1}],...ti(i=>{let t=i<0?"L":"R";return[["ear"+t,i*.17,1.16,-.02,i*.32,1.31,-.05,.1,.135,Di,{sz:.4,k:.05}],["ear"+t,i*.2,1.19,.012,i*.32,1.31,-.005,.062,.096,"#f7a58c",{sz:.3,fur:.3,k:.02}],["ear"+t,i*.4,1.41,-.05,i*.43,1.45,-.05,.05,.02,Ya,{k:.05,sz:.6}],["arm"+t,i*.17,.74,.01,i*.27,.62,.03,.072,.06,Di,{k:.06}],["fore"+t,i*.28,.61,.03,i*.33,.5,.07,.06,.056,Di,{k:.03}],["fore"+t,i*.335,.475,.08,i*.34,.45,.1,.062,.055,Fs,{fur:.4,k:.03}],["leg"+t,i*.12,.34,0,i*.14,.16,.01,.115,.08,Di,{k:.07}],["foot"+t,i*.14,.075,0,i*.15,.06,.13,.07,.075,Fs,{fur:.5,k:.05,sy:.85}]]}),["t1",0,.4,-.18,0,.41,-.36,.075,.09,Di,{k:.08}],["t2",0,.42,-.38,0,.47,-.52,.095,.1,Di],["t3",0,.49,-.55,0,.57,-.64,.1,.1,Ya,{k:.05}],["t4",0,.6,-.67,0,.69,-.72,.095,.08,Di,{k:.05}],["t5",0,.73,-.74,0,.8,-.75,.07,.045,Fs,{k:.05}]],extra:[i=>{for(let n of[-1,1])jn(i,n,{r:.094,x:.108,y:.045,z:.176,iris:"#f0962e",lid:Ya,ry:.28,size:".76"});Wa(i,"head",.034,0,-.028,.292,"#3b2226",{sx:1.25,sy:.85});for(let n of[-1,1])for(let s=0;s<3;s++){let r=new Wt(new mn(.0012,.003,.24,4),fc("#fffaf0",.5));r.geometry.translate(0,.12,0),r.rotation.set(0,0,-n*(1.35+(s-1)*.16)),i.add("head",r,n*.1,-.06+s*.014,.23),r.castShadow=!1}an(i,"t5",n=>{n.lathe([[0,.085],[.05,.08],[.075,.05],[.068,.02],[.03,0]],"brass","#e8bd6a",{k:2,n:28}),n.torus(.07,.009,"brass","#ffe09a",{y:.045,rx:Math.PI/2,n:28,m:6})},0,.1,-.01);let t=new Ye({color:"#ffdf9a",emissive:"#ffb545",emissiveIntensity:2.6,roughness:.15});tn(t,"plain");let e=new Wt(new Qe(.068,24,18),t);i.add("t5",e,0,.225,-.01),i.bulb=e;for(let n=0;n<5;n++){let s=new Wt(new Qe(.06,10,8,0,1,.5,1.7),fc("#ffeccd",.5));s.rotation.y=n/5*tt,s.material.side=ze,s.scale.setScalar(1.45),i.add("t5",s,0,.2,-.01)}}]},Xp=[["#ee7f63","#ffd27a","#fff3dc"],["#4f8fd6","#a8e0ff","#ffffff"],["#8a5fc9","#ffb0dc","#fff0c4"],["#2f9f86","#ffe27a","#f4fff0"],["#d8475f","#2f3f73","#ffe9c8"]],Tc=class extends zs{constructor(){super("sorrel",Yv,{shells:1.25}),this.ph=0,this.blink=2,this.tw=Array.from({length:5},()=>[0,0]),this.lastYaw=0,this.pat={value:0},this.cols=Xp[0].map(o=>new mt(o));let t=this.NU=14,e=12,n=new ye,s=[],r=[];for(let o=0;o<2;o++)for(let l=0;l<=e;l++)for(let c=0;c<=t;c++)s.push(c/t,l/e);for(let o=0;o<2;o++)for(let l=0;l<e;l++)for(let c=0;c<t;c++){let h=o*(t+1)*(e+1)+l*(t+1)+c;r.push(h,h+1,h+t+1,h+1,h+t+2,h+t+1)}this.NV=e,n.setAttribute("position",new pe(new Float32Array(s.length/2*3),3)),n.setAttribute("uv",new Ht(s,2)),n.setIndex(r);let a=new Ye({side:ze,roughness:.82});tn(a,"kite",o=>{o.uniforms.uPat=this.pat,o.uniforms.uK={value:this.cols},o.vertexShader=Kt(o.vertexShader,"#include <common>",`#include <common>
varying vec2 vK;`),o.vertexShader=Kt(o.vertexShader,"#include <begin_vertex>",`#include <begin_vertex>
vK=uv;`);let l=o.fragmentShader;l=Kt(l,"#include <common>",`#include <common>
varying vec2 vK;uniform vec3 uK[3];uniform float uPat;${hn}`),l=Kt(l,"#include <map_fragment>","vec2 q=vK;float w=sin(q.x*420.)*sin(q.y*420.);vec3 c=uK[0];float rays=abs(fract(q.y*4.+.5)-.5);float d=length(q-vec2(.45,.5));if(uPat<.5){c=mix(uK[0],uK[1],step(.5,fract(q.x*2.5+abs(q.y-.5)*2.)));}else if(uPat<1.5){c=mix(uK[0],uK[1],smoothstep(.0,.9,q.x+.2*sin(q.y*9.)));c=mix(c,uK[2],step(.93,vn(q*24.)));}else if(uPat<2.5){c=mix(uK[0],uK[1],step(.5,fract(d*5.)));}else if(uPat<3.5){vec2 g=floor(q*vec2(5.,6.));c=mix(uK[0],uK[1],mod(g.x+g.y,2.));}else{c=mix(uK[0],uK[1],step(.5,fract(q.y*3.+q.x)));}c=mix(c,uK[2],step(.93,q.x)+step(rays,.018));float st=step(.5,fract(q.x*60.))*step(abs(q.x-.9),.006);c=mix(c,uK[2],st);diffuseColor.rgb=c*(.9+.1*w);"),l=Kt(l,"#include <emissivemap_fragment>","vec3 vd=normalize(vAir-cameraPosition);totalEmissiveRadiance+=diffuseColor.rgb*uSunCol*(.07+.3*pow(max(dot(vd,uSunDir),0.),2.))*max(uSunDir.y,.1);"),o.fragmentShader=l}),this.kite=new Wt(n,a),this.kite.castShadow=!0,this.kite.receiveShadow=!0,this.kite.frustumCulled=!1,this.root.add(this.kite),this.ball=new We}setKite(t){this.pat.value=t,Xp[t].forEach((e,n)=>this.cols[n].set(e))}update(t,e,n){let s=t.glide,r=t.grounded?Qt(t.speed/8.6,0,1.2):0,a=t.swim?1:0,o=t.rolling?1:0,l=Math.sin,c=Math.cos;this.rollK=$t(this.rollK||0,o,16,e),this.swK=$t(this.swK||0,a,8,e),this.runK=$t(this.runK||0,r,12,e);let h=this.runK,u=this.swK;this.ph+=e*(u>.5?4.5+t.speed*.5:5+9.5*Math.min(1,h))*(h>.05||u>.5?1:0);let f=this.ph,d=(1-Math.min(1,h*3))*(t.grounded?1:0),p=l(n*2.1)*d,x=t.grounded||t.swim?0:1-s;this.airK=$t(this.airK||0,x,12,e);let m=this.airK,g=Qt(t.vy/8,-1,1),v=t.chime>0?l(Qt(1-t.chime/.52)*Math.PI):0,M=t.chime>0?(1-Math.pow(t.chime/.52,2))*tt:0,_=t.stun>0?1:0;this.root.position.set(t.x,t.y+Math.abs(l(f))*.055*h+(t.dead?.05:0),t.z),this.root.rotation.set(0,t.yaw+M,0,"YXZ"),this.root.rotation.z=t.bank*s,this.root.rotation.x=t.dead?-1.3:0,this.squash=$t(this.squash||0,t.land>.1?.16:0,20,e);let E=this.squash;this.root.scale.set(1+E*.6,1-E,1+E*.6),this.rollA=o?(this.rollA||0)+e*17:$t((this.rollA||0)%tt,0,14,e);let S=this.rollK,y=this.b.hips;y.position.set(0,.44+p*.008-S*.06-u*.02+s*.1,0),y.rotation.set(.16*h+s*1.32+u*.75+this.rollA-m*g*.15+_*-.5,l(f)*.1*h,l(f)*.05*h),this.pose("chest",.1*h+S*.9-s*.1+p*.02-u*.15,-l(f)*.16*h,0);let w=Qt(t.lookY||0,-.7,.7)*d;this.pose("head",-.14*h-s*.95+S*.8-u*.6+l(n*.9)*.03*d+m*g*-.16,w+l(n*.53)*.1*d,l(n*.7)*.04*d+t.bank*-.4*s);let P=.1*l(f*2)*h+.05*l(n*3.1)*d;for(let[I,N]of[["earL",1],["earR",-1]])this.pose(I,-.5*h-s*.7-m*Qt(-g)*-.5-m*Qt(g)*.5+P-S*.4-v*.3,0,N*(.1*h+(Math.sin(n*.37+N)>.97?.3*l(n*30):0)-s*.1));for(let[I,N,C]of[["armL","foreL",-1],["armR","foreR",1]]){let D=l(f+(C>0?Math.PI:0));this.pose(I,D*.95*h*(1-s)+s*-.1-S*1.2+u*(-1.1+l(f*.8+(C>0?Math.PI:0))*.9)+p*.05,s*C*-.1,C*(s*1.25+m*.85+v*1+.12+.1*h)*(1-S)),this.pose(N,-.55*h-S*1-.15*d-u*.3,0,C*(s*.4+m*.15))}for(let[I,N,C]of[["legL","footL",-1],["legR","footR",1]]){let D=l(f+(C>0?0:Math.PI)),F=Math.max(0,c(f+(C>0?0:Math.PI)));this.pose(I,-D*.85*h*(1-s)+s*.22-S*1.5+m*(g>0?.35:-.35)+u*(.3+l(f*1.6+(C>0?Math.PI:0))*.45),0,C*(s*.72+m*.14)),this.pose(N,F*.8*h+s*.7+m*.4+u*.8-S*.4,0,0)}let b=Qt(((t.yaw-this.lastYaw+9.4248)%tt-Math.PI)/Math.max(e,.001),-9,9);this.lastYaw=t.yaw,this.tv=$t(this.tv||0,b,9,e);for(let I=0;I<5;I++){let N=this.tw[I];N[0]=$t(N[0],this.tv*.055+l(n*1.7-I*.55)*.09*(d+.3)+l(f-I*.6)*.12*h,10-I*1.3,e),N[1]=$t(N[1],(I?.1:-.2)*d-.12*h*(I?0:1)-s*(I?.42:1.15)+m*-g*.16+S*.55+v*.25,10-I,e),this.pose("t"+(I+1),N[1],N[0],0)}this.blink-=e,this.blink<0&&(this.blink=1.5+Math.random()*3.5);let R=this.blink<.13||t.dead||_?1:0;for(let I of this.eyes)I.userData.lid.rotation.x=$t(I.userData.lid.rotation.x,R?.75:-.95,40,e);this.flash.value=t.hurt>1.4?.5:0,this.root.visible=!(t.hurt>0&&t.hurt<1.35&&!t.dead&&Math.floor(n*16)%2),this.bulb.material.emissiveIntensity=2.2+v*9+l(n*3)*.3,this.sail(s,m,S,n)}sail(t,e,n,s){this.root.updateMatrixWorld(!0);let r=(this._i??=new Yt).copy(this.root.matrixWorld).invert(),a=x=>{let m=new U;return this.b[x].getWorldPosition(m),m.applyMatrix4(r)},o=Qt(Math.max(t,e*.6,.42)*(1-n)),l=this.kite.geometry.attributes.position,{NU:c,NV:h}=this,u=new U,f=new U,d=0,p=new U(0,0,-1).applyQuaternion(this.b.chest.getWorldQuaternion(new nn)).applyQuaternion(new nn().setFromRotationMatrix(r));this.kite.visible=n<.6;for(let x of["L","R"]){let m=a("arm"+x),g=a("fore"+x),v=a("leg"+x),M=a("foot"+x),_=x==="L"?-1:1;g.add(u.copy(g).sub(m).normalize().multiplyScalar(.15*o)),M.lerp(v,.35*(1-o)),v.x-=_*.02,m.addScaledVector(p,.03),v.addScaledVector(p,.06);for(let E=0;E<=h;E++)for(let S=0;S<=c;S++){let y=S/c,w=E/h,P=1-.24*Math.sin(w*Math.PI)*y;u.copy(m).lerp(v,w),f.copy(g).lerp(M,w),f.sub(u).multiplyScalar(P*At(.78,1.42,o)),u.addScaledVector(f,y);let b=Math.sin(y*Math.PI*.85)*Math.sin(w*Math.PI)*(.1*t+.02)+Math.sin(y*7+s*21+w*4)*.009*t*y+(1-t)*.035*Math.sin(w*13)*y;u.addScaledVector(p,b),l.setXYZ(d++,u.x,u.y,u.z)}}l.needsUpdate=!0,this.kite.geometry.computeVertexNormals()}},Ec=i=>({res:84,fur:i.fur??.045,k:.08,mat:{dens:80},bones:{hips:[null,0,.45,0],chest:["hips",0,.3,0],head:["chest",0,.34,.04],armL:["chest",-.24,.06,.02],armR:["chest",.24,.06,.02],earL:["head",-.14,.2,0],earR:["head",.14,.2,0]},parts:[["hips",0,.42,0,0,.55,0,.29,.27,i.coat,{fur:0}],["chest",0,.74,0,0,.82,0,.23,.18,i.coat,{fur:0}],["hips",0,.24,0,0,.3,0,.27,.29,i.coat2||i.coat,{fur:0,k:.04}],["chest",0,.92,.03,0,.93,.03,.16,.16,i.trim,{fur:.8,k:.03,sy:.5}],...ti(t=>[["hips",t*.13,.16,.02,t*.14,.07,.08,.1,.1,i.c1,{k:.04}],["arm"+(t<0?"L":"R"),t*.22,.8,.02,t*.37,.56,.1,.095,.08,i.coat,{fur:0,k:.05}],["arm"+(t<0?"L":"R"),t*.385,.53,.115,t*.39,.5,.13,.08,.07,i.c2,{k:.02}]]),...i.head],extra:i.extra}),$v=i=>{for(let t of[-1,1]){let e=new Wt(new Kn(.082,.011,8,28),fc("#d9a94f",.25));i.add("head",e,t*.1,.05,.27),e.rotation.y=t*.22}},Zv={tuck:Ec({c1:"#8a9a5f",c2:"#a9b87c",coat:"#38507a",trim:"#f2d9a0",fur:.012,head:[["head",0,1.14,.05,0,1.2,.07,.19,.18,"#9aab6b",{fur:.1}],["head",0,1.08,.2,0,1.08,.24,.13,.11,"#b9c78a",{fur:.1}],["hips",0,.55,-.16,0,.72,-.16,.33,.28,"#7a5f3e",{fur:0,sz:.72,k:.05}],["chest",0,.98,0,0,1.06,.03,.11,.12,"#9aab6b",{fur:.1}]],extra:[i=>{for(let t of[-1,1])jn(i,t,{r:.062,x:.1,y:.06,z:.175,iris:"#6b4a2a",lid:"#7f8f55",ry:.4});$v(i),an(i,"head",t=>{t.lathe([[0,.17],[.17,.15],[.2,.06],[.19,0]],"weave","#38507a",{k:2}),t.lathe([[.19,0],[.27,-.01],[.27,.012],[.19,.03]],"weave","#24344f",{k:2}),t.ball(.03,"brass","#ffe09a",{y:.09,z:.19,d:1})},0,.2,.01),an(i,"hips",t=>{t.box(.3,.24,.12,"plank","#a8683f",{r:.04,k:1}),t.box(.32,.12,.14,"plank","#8f5533",{y:.08,r:.03,k:1}),t.ball(.022,"brass","#ffe09a",{z:.08,y:.03,d:1})},.3,.02,.1)}]}),nettie:Ec({c1:"#c99a6b",c2:"#e6c49a",coat:"#c8576a",coat2:"#f4e6cc",trim:"#fff6e4",head:[["head",0,1.13,.04,0,1.19,.04,.2,.19,"#c99a6b"],["head",0,1.06,.17,0,1.06,.2,.115,.1,"#f6e6cc"],...ti(i=>[["ear"+(i<0?"L":"R"),i*.09,1.34,-.01,i*.15,1.78,-.08,.062,.06,"#c99a6b",{sz:.5,k:.03}],["ear"+(i<0?"L":"R"),i*.095,1.4,.025,i*.148,1.74,-.045,.034,.034,"#f0a898",{sz:.4,fur:.3,k:.01}]])],extra:[i=>{for(let t of[-1,1])jn(i,t,{r:.068,x:.105,y:.06,z:.165,iris:"#7a4a24",lid:"#b58657",ry:.45});Wa(i,"head",.026,0,.005,.275,"#c96a72",{sx:1.3}),an(i,"chest",t=>{t.lathe([[0,0],[.2,0],[.25,.16],[.2,.16],[.17,.04]],"weave","#c99a5f",{k:3});for(let e=0;e<9;e++)t.ball(.05,"plaster",["#ff8fb0","#ffd05c","#ffffff","#8fb4ff"][e%4],{x:Math.cos(e*2.4)*.11,y:.17,z:Math.sin(e*2.4)*.11,d:1})},0,-.32,.38)}]}),oda:Ec({c1:"#4a4046",c2:"#5a4e54",coat:"#5f8f7f",trim:"#ffe9b8",fur:.085,head:[["head",0,1.1,.1,0,1.02,.2,.15,.115,"#544a50",{fur:.2}],["head",0,1.24,-.02,0,1.2,-.08,.22,.2,"#fff8ea",{k:.04}],...ti(i=>[["ear"+(i<0?"L":"R"),i*.18,1.16,.02,i*.36,1.08,.03,.055,.05,"#544a50",{sz:.55,fur:.2,k:.03}],["head",i*.15,1.3,.02,i*.12,1.33,.08,.1,.09,"#fff8ea",{k:.04}]])],extra:[i=>{for(let t of[-1,1])jn(i,t,{r:.055,x:.088,y:.055,z:.195,iris:"#d8a23f",lid:"#3f363c",ry:.5});an(i,"chest",t=>{t.lathe([[0,.13],[.03,.12],[.055,.07],[.09,0],[.075,0],[.04,.06]],"brass","#ffd27a",{k:2})},0,.02,.23),an(i,"armR",t=>{t.tube([[0,-.85,0],[0,.5,0],[.03,.72,0],[.14,.78,0],[.2,.68,0],[.16,.6,0]],.024,"wood","#9a6b45",{k:1,n:8})},.17,-.28,.16)}]}),fitch:Ec({c1:"#5a5a66",c2:"#3a3a44",coat:"#d08a3a",trim:"#f2ead8",head:[["head",0,1.13,.02,0,1.17,.04,.2,.19,"#f4efe4"],["head",0,1.04,.2,0,1.03,.29,.11,.075,"#f4efe4"],...ti(i=>[["head",i*.1,1.14,.14,i*.13,1.29,-.02,.065,.08,"#2f2f38",{k:.03}],["ear"+(i<0?"L":"R"),i*.17,1.32,-.02,i*.19,1.36,-.02,.06,.05,"#2f2f38",{sz:.6,k:.03}]]),["hips",0,.38,-.28,0,.5,-.42,.1,.12,"#5a5a66"]],extra:[i=>{for(let t of[-1,1])jn(i,t,{r:.055,x:.1,y:.05,z:.185,iris:"#4f7fb0",lid:"#2f2f38",ry:.4});Wa(i,"head",.038,0,-.03,.375,"#221a1e",{sx:1.2}),an(i,"head",t=>{t.lathe([[.34,0],[.33,.02],[.2,.035],[.18,.15],[0,.19]],"weave","#d9b872",{k:2}),t.torus(.19,.02,"weave","#c8576a",{y:.05,rx:Math.PI/2,m:8,n:30})},0,.2,-.02),an(i,"armL",t=>{t.torus(.05,.014,"brass","#c9d0d0",{y:.3}),t.box(.035,.42,.02,"brass","#c9d0d0",{y:.06,r:.01})},-.15,-.32,.17)}]})},Ac=class extends zs{constructor(t){super("folk-"+t,Zv[t],{shells:.8}),this.o=Math.random()*9,this.tk=0}update(t,e,n){let s=t.look??t.yaw;this.yaw=this.yaw??t.yaw;let r=(s-this.yaw)%tt;r>Math.PI&&(r-=tt),r<-Math.PI&&(r+=tt),this.yaw+=r*(1-Math.exp(-4*e)),this.root.position.set(t.x,t.y,t.z),this.root.rotation.y=this.yaw;let a=Math.sin(n*1.8+this.o);this.tk=$t(this.tk,t.near?1:0,5,e),this.b.hips.position.y=.45+a*.008,this.root.scale.set(1.12,1.12+a*.012,1.12),this.pose("head",Math.sin(n*6+this.o)*.07*this.tk,Math.sin(n*.6+this.o)*.22*(1-this.tk),Math.sin(n*2.7)*.06*this.tk),this.pose("armL",-.1-this.tk*(.5+.3*Math.sin(n*5)),0,-.1-this.tk*.3),this.pose("armR",-.1+a*.04,0,.06);for(let[o,l]of[["earL",-1],["earR",1]])this.pose(o,a*.05,0,l*(.05+(Math.sin(n*.7+this.o*l)>.95?.2*Math.sin(n*25):0)));this.bk=(this.bk??2)-e,this.bk<0&&(this.bk=2+Math.random()*4);for(let o of this.eyes)o.userData.lid.rotation.x=this.bk<.12?.7:-.95}},Kv=[{hop:["#6a6fb8","#a7a9e6","#f0c15a"],armor:["#8a5f4a","#d98a4f","#5b4038"],float:["#c9a6d8","#fff0dc","#8f6fb0"]},{hop:["#3f9aa0","#c9f0dc","#ff8f6f"],armor:["#d9694f","#f6e3cc","#a8483a"],float:["#ff9fb8","#ffe3ea","#c96a9a"]},{hop:["#dfe8f6","#ffffff","#d8574a"],armor:["#8f9aa8","#e0b860","#5a6474"],float:["#9fc4ec","#f4faff","#5f86c0"]}],Jv=(i,t)=>{let[e,n,s]=Kv[t][i];return i==="hop"?{res:74,fur:.07,k:.1,mat:{dens:70},bones:{body:[null,0,.48,0],footL:["body",-.2,-.36,.06],footR:["body",.2,-.36,.06],topL:["body",-.28,.3,0],topR:["body",.28,.3,0]},parts:[["body",0,.46,0,0,.6,0,.42,.37,e],["body",0,.4,.2,0,.42,.22,.27,.25,n],...ti(r=>[["foot"+(r<0?"L":"R"),r*.2,.12,.06,r*.21,.1,.16,.12,.11,s,{fur:.3,k:.04}],["top"+(r<0?"L":"R"),r*.24,.84,0,r*(t===1?.46:.34),t===1?.84:.96,-.02,.1,.07,t===2?"#b9cbe6":e,{k:.06,sz:.6}],["body",r*.42,.46,.1,r*.52,.4,.16,.09,.08,e,{k:.06}]])],extra:[r=>{for(let a of[-1,1])jn(r,a,{bone:"body",r:.095,x:.16,y:.15,z:.315,iris:["#ffd36b","#ffb35c","#6fa4e0"][t],lid:e,ry:.3});r.sleepy=t===0,Wa(r,"body",.035,0,.06,.47,"#2a2030",{sx:1.4,sy:.7}),t===0&&an(r,"body",a=>{a.tube([[0,0,0],[-.05,.22,-.03],[-.24,.4,-.05],[-.42,.32,-.05]],.02,"weave","#f0c15a",{k:2}),a.lathe([[.31,0],[.27,.12],[.17,.3],[.05,.44],[0,.47]],"weave","#e8b04f",{k:1.6,rz:.3}),a.torus(.3,.06,"weave","#fff3dc",{rx:Math.PI/2,m:10,k:2}),a.ball(.085,"weave","#fff3dc",{x:-.17,y:.46,d:2,k:3})},0,.37,-.02),t===1&&an(r,"body",a=>{a.lathe([[.2,.28],[.24,.28],[.32,0],[.28,0],[.18,.26]],"plank","#c9825a",{k:1.4}),a.torus(.3,.018,"brass","#d9d0b8",{y:.06,rx:Math.PI/2,m:6}),a.put(new wi(.23,20).rotateX(-Math.PI/2),"plank","#c9825a",{y:.28,k:1.4})},0,.3,-.02),t===2&&an(r,"body",a=>{a.torus(.39,.075,"weave","#d8574a",{rx:Math.PI/2+.08,m:12,k:1.6}),a.box(.16,.36,.07,"weave","#d8574a",{x:.16,y:-.18,z:.38,rx:-.15,k:1.6})},0,-.06,0)}]}:i==="armor"?{res:78,fur:0,k:.06,crisp:110,mat:{rough:t===2?.35:.5,metal:t===2?.7:0},bones:{body:[null,0,.5,0],head:["body",0,-.05,.52],l0:["body",-.45,-.2,.3],l1:["body",.45,-.2,.3],l2:["body",-.5,-.2,0],l3:["body",.5,-.2,0],l4:["body",-.45,-.2,-.3],l5:["body",.45,-.2,-.3],cL:["head",-.24,.02,.16],cR:["head",.24,.02,.16]},parts:[["body",0,.52,-.05,0,.62,-.08,.52,.46,e,{sy:.85,sz:1.12}],["body",0,.36,0,0,.36,.1,.5,.44,s,{sy:.45,k:.04}],["head",0,.45,.5,0,.47,.6,.24,.2,n,{k:.05}],...[0,1,2,3,4,5].flatMap(r=>{let a=r%2?1:-1,o=.3-(r>>1)*.3;return[["l"+r,a*.42,.3,o,a*.68,.34,o*1.2,.085,.07,s,{k:.04}],["l"+r,a*.68,.34,o*1.2,a*.76,.05,o*1.3,.07,.045,s,{k:.03}]]}),...ti(r=>[["c"+(r<0?"L":"R"),r*.22,.46,.66,r*.36,.5,.92,.075,t===1?.14:.05,t===1?e:n,{k:.04}],["c"+(r<0?"L":"R"),r*.36,.5,.92,r*.2,.56,1.1,t===1?.1:.05,.025,t===1?e:n,{k:.04}]])],extra:[r=>{for(let a of[-1,1])jn(r,a,{bone:"head",r:.085,x:.12,y:.16,z:.12,iris:["#ffe07a","#7fd9ff","#ff9a5c"][t],lid:s,ry:.2,rx:-.12});an(r,"body",a=>{if(t===0){for(let o=0;o<9;o++){let l=o/9*tt;a.ball(.09,"strata","#e8a45f",{x:Math.cos(l)*.33,y:.33+o%2*.05,z:Math.sin(l)*.4-.06,d:2,k:2})}a.box(.05,.1,1,"brass","#5b4038",{y:.44,z:-.08,r:.02})}else if(t===1)a.lathe([[0,.62],[.09,.6],[.1,.52],[.3,.46],[.5,.2],[.47,-.08],[.3,-.18]],"plaster","#f4ead6",{k:.7,n:40}),a.torus(.49,.03,"plaster","#4f8fc0",{y:.16,rx:Math.PI/2,n:40}),a.tube([[.42,.06,0],[.7,.14,0],[.78,.42,0]],.07,"plaster","#f4ead6",{k:1}),a.tube([[-.44,.34,0],[-.76,.3,0],[-.74,.02,0],[-.46,-.04,0]],.045,"plaster","#4f8fc0",{k:1});else{a.put(cs(.3,.1,14),"brass","#e0b860",{y:.4,rx:Math.PI/2,z:-.05});for(let o=0;o<10;o++){let l=o/10*tt;a.ball(.032,"brass","#ffe09a",{x:Math.cos(l)*.46,y:.1,z:Math.sin(l)*.52-.06,d:1})}}},0,.08,0),t===2&&(r.key=an(r,"body",a=>{a.cyl(.04,.04,.3,"brass","#e0b860",{y:.12});for(let o of[-1,1])a.torus(.13,.04,"brass","#e0b860",{x:o*.13,y:.32})},0,.5,-.05))}]}:{res:74,fur:t===1?.015:.075,k:.1,mat:{dens:66,rough:t===1?.25:.9},bones:{body:[null,0,.7,0],wL:["body",-.3,.1,-.05],wR:["body",.3,.1,-.05],a:["body",0,-.3,0],b:["a",0,-.2,0]},parts:[["body",0,.72,0,0,.84,0,.36,.33,e,{sy:t===1?.8:1}],["body",0,.66,.17,0,.68,.19,.22,.2,n],...ti(r=>t===1?[["a",r*.16,.5,.1,r*.18,.18,.12,.06,.04,s,{k:.05}],["b",r*.18,.18,.12,r*.13,-.08,.08,.04,.02,s],["a",r*.12,.5,-.14,r*.14,.14,-.16,.06,.035,s],["b",r*.14,.14,-.16,r*.2,-.1,-.12,.035,.02,s]]:[["w"+(r<0?"L":"R"),r*.3,.84,-.06,r*.76,1.08,-.12,.1,.2,n,{sz:.22,k:.05}],["w"+(r<0?"L":"R"),r*.3,.72,-.06,r*.62,.6,-.12,.08,.15,s,{sz:.22,k:.05}],["body",r*.1,1.1,.1,r*.2,1.34,.16,.035,.055,s,{k:.04}]])],extra:[r=>{for(let a of[-1,1])jn(r,a,{bone:"body",r:.095,x:.145,y:.15,z:.265,iris:["#b06fe0","#ff6f9c","#4f8fe0"][t],lid:e,ry:.3})}]}},Rc=class extends zs{constructor(t,e){super(`foe-${t}${e}`,Jv(t,e),{shells:.7}),this.type=t,this.g=e}update(t,e,n){let s=this.root,r=t.dead;s.position.set(t.x,t.y,t.z),s.rotation.y=t.yaw;let a=[1,1,1.02][this.g];if(r){let l=Qt(r/.5);s.visible=l<1,s.position.y+=l*1.6,s.rotation.y+=l*14,s.scale.setScalar(a*(1-l*l));return}let o=n+t.k;if(this.type==="hop"){let l=(t.sq||0)*.3-(t.vy?.12:0)+Math.sin(o*2.4)*.02;s.scale.set(a*(1+l*.6),a*(1-l),a*(1+l*.6)),this.pose("topL",0,0,.2+t.vy*.05),this.pose("topR",0,0,-.2-t.vy*.05);for(let h of["footL","footR"])this.pose(h,t.vy?.7:0);let c=this.sleepy&&!t.vy&&t.t>.8?.5:-.35-(t.vy?.5:0);for(let h of this.eyes)h.userData.lid.rotation.x=$t(h.userData.lid.rotation.x,c,8,e)}else if(this.type==="armor"){let l=t.st==="charge"?26:t.st==="aim"?34:t.st==="tired"?2:7;this.a=(this.a||0)+e*l;for(let h=0;h<6;h++)this.pose("l"+h,Math.sin(this.a+h*2.1)*.3,Math.cos(this.a+h*2.1)*.28,0);this.b.body.position.y=.5+(t.st==="aim"?Math.sin(n*50)*.02:Math.sin(this.a)*.015)-(t.st==="tired"?.09:0),this.pose("body",t.st==="aim"?-.16:t.st==="charge"?.12:0);let c=t.st==="aim"?.5:.1+Math.sin(o*2)*.1;this.pose("cL",0,-c,0),this.pose("cR",0,c,0),this.key&&(this.key.rotation.y+=e*(t.st==="charge"?14:2));for(let h of this.eyes)h.userData.lid.rotation.x=t.st==="tired"?.2:-.4}else{let l=Math.sin(n*(this.g===1?3:15)+t.k);this.pose("wL",0,0,l*.55),this.pose("wR",0,0,-l*.55),this.pose("a",Math.sin(o*2.2)*.25),this.pose("b",Math.sin(o*2.2-.8)*.4);let c=this.g===1?Math.sin(o*3)*.07:t.t>2.3?.1:0;s.scale.set(a*(1+c),a*(1-c),a*(1+c));for(let h of this.eyes)h.userData.lid.rotation.x=-.5}}},jv={yawn:{bare:[[.17,1.11,.4,.15]],res:110,fur:.085,k:.12,mat:{dens:46},bones:{body:[null,0,.55,0],head:["body",0,.42,.05],armL:["body",-.42,.22,.05],armR:["body",.42,.22,.05],jaw:["head",0,-.02,.28]},parts:[["body",0,.5,0,0,.74,0,.54,.43,"#6f5a7f"],["body",0,.42,.26,0,.62,.22,.36,.3,"#e9d4bd"],["head",0,1.06,.02,0,1.12,.03,.37,.34,"#6f5a7f"],...ti(i=>[["head",i*.16,1.1,.22,i*.17,1.12,.24,.17,.16,"#f0dfc8",{k:.06}],["head",i*.24,1.38,-.02,i*.36,1.58,-.05,.11,.035,"#55436a",{k:.08}],["arm"+(i<0?"L":"R"),i*.42,.82,.02,i*.74,.42,.12,.18,.16,"#55436a",{sz:.55}],["arm"+(i<0?"L":"R"),i*.74,.4,.12,i*.8,.2,.16,.14,.07,"#8f76a6",{sz:.55}],["body",i*.24,.1,.16,i*.26,.08,.34,.15,.13,"#e0a45f",{fur:.2,k:.05}]]),["jaw",0,1.02,.36,0,.95,.44,.08,.035,"#e8a24a",{fur:0,k:.02}],...[0,1,2,3,4].map(i=>["body",(i-2)*.11,.72-Math.abs(i-2)*.03,.4,(i-2)*.11,.68-Math.abs(i-2)*.03,.43,.05,.03,"#b08f8a",{k:.03}])],extra:[i=>{for(let t of[-1,1])jn(i,t,{r:.12,x:.16,y:.14,z:.29,iris:"#ffc24d",lid:"#7d668f",ry:.2,size:".8"});an(i,"head",t=>{t.lathe([[.34,0],[.3,.15],[.2,.38],[.09,.56],[0,.62]],"weave","#3f5f9f",{rz:.32,k:1.4,n:44}),t.torus(.335,.07,"weave","#fff3dc",{rx:Math.PI/2,m:14,n:48,k:2}),t.ball(.11,"weave","#fff3dc",{x:-.22,y:.6,d:3,k:3});for(let e=0;e<9;e++)t.ball(.026,"plaster","#ffe09a",{x:Math.cos(e*1.9)*(.27-e*.015)-e*.01,y:.1+e*.035,z:Math.sin(e*1.9)*(.27-e*.015),d:1,glow:.7})},0,.37,-.02)}]},undertow:{res:112,fur:0,k:.07,crisp:100,mat:{rough:.42},bones:{body:[null,0,.42,.1],head:["body",0,.16,.34],armL:["body",-.48,.1,.3],clL:["armL",-.24,.1,.32],armR:["body",.48,.1,.3],clR:["armR",.24,.1,.32],...Object.fromEntries([0,1,2,3,4,5].map(i=>["l"+i,["body",(i%2?1:-1)*.5,-.08,.08-(i>>1)*.24]]))},parts:[["body",0,.42,.06,0,.44,.2,.52,.46,"#c8543f",{sy:.62}],["body",0,.33,.2,0,.32,.3,.4,.36,"#f3cfae",{sy:.5,k:.04}],...ti(i=>{let t=i<0?"L":"R";return[["head",i*.16,.55,.46,i*.19,.8,.56,.05,.045,"#c8543f",{k:.06}],["arm"+t,i*.44,.5,.36,i*.74,.6,.66,.13,.12,"#b8452f",{k:.05}],["cl"+t,i*.74,.62,.7,i*.78,.7,1.02,.19,.2,"#d9654a",{k:.06}],["cl"+t,i*.86,.72,1.1,i*.7,.74,1.4,.13,.03,"#d9654a",{k:.04}],["cl"+t,i*.62,.64,1.08,i*.58,.68,1.32,.09,.025,"#f3cfae",{k:.04}]]}),...[0,1,2,3,4,5].flatMap(i=>{let t=i%2?1:-1,e=.18-(i>>1)*.24;return[["l"+i,t*.46,.36,e,t*.86,.48,e*1.5-.08,.085,.07,"#b8452f",{k:.04}],["l"+i,t*.86,.48,e*1.5-.08,t*1.02,.03,e*1.9-.12,.07,.025,"#d9654a",{k:.03}]]}),...[0,1,2,3,4,5,6].map(i=>["body",Math.cos(i*1.7)*.34,.72,.2+Math.sin(i*1.7)*.2,Math.cos(i*1.7)*.35,.74,.2+Math.sin(i*1.7)*.2,.05,.03,"#f0b08f",{k:.04}])],extra:[i=>{for(let t of[-1,1])jn(i,t,{r:.11,x:.19,y:.3,z:.15,iris:"#5fd0c0",lid:"#a83f2c",ry:.1,size:".76"});an(i,"body",t=>{t.box(.86,.62,.84,"lime","#f0e6d2",{y:.28,r:.05,k:.9}),t.box(.98,.1,.96,"lime","#d9ccb0",{y:.02,r:.03,k:1});let e=new Ti([[-.5,0],[.5,0],[0,.46]].map(n=>new et(...n)));t.put(new Hi(e,{depth:.98,bevelEnabled:!1}),"slate","#3f8a92",{y:.58,z:-.49,k:1.2}),t.box(.3,.5,.3,"lime","#f0e6d2",{y:1.02,z:.2,r:.02,k:1}),t.put(new Es(.27,.56,4).rotateY(.785),"slate","#3f8a92",{y:1.54,z:.2,k:1.2}),t.lathe([[0,.13],[.05,.11],[.1,0]],"brass","#ffd27a",{y:1,z:.38}),t.torus(.13,.025,"brass","#e0bd78",{y:.5,z:.43}),t.cyl(.12,.12,.02,"plaster","#8fe8ff",{y:.5,z:.43,rx:Math.PI/2,glow:1.4});for(let n of[-1,1])for(let s of[-.24,.1])t.box(.03,.3,.14,"plaster","#ffcf80",{x:n*.43,y:.32,z:s,glow:1.6,r:.01});for(let n=0;n<24;n++)t.ball(.04+n%4*.016,"reef",["#ff8a78","#ffc268","#86d8c8","#f49ac0"][n%4],{x:Math.sin(n*2.4)*.46,y:.02+n*.37%1*.5,z:Math.cos(n*2.4)*.46,d:2,k:3})},0,.24,-.32)}]},overwinder:{res:112,fur:.03,k:.1,mat:{dens:60,rough:.6},bones:{body:[null,0,.5,0],head:["body",0,.42,.16],armL:["body",-.46,.06,.16],armR:["body",.46,.06,.16],jaw:["head",0,-.12,.28],tail:["body",0,-.28,-.46]},parts:[["body",0,.48,-.04,0,.74,.04,.54,.41,"#7a6a72"],["body",0,.44,.2,0,.64,.22,.4,.32,"#b39a92",{k:.05}],["head",0,1.02,.16,0,1.06,.2,.34,.32,"#7a6a72"],...ti(i=>[["jaw",i*.13,.9,.46,i*.15,.89,.5,.15,.13,"#cdb5a8",{k:.05}],["jaw",i*.1,.8,.54,i*.13,.42,.6,.045,.015,"#fff4dc",{fur:0,k:.015}],["arm"+(i<0?"L":"R"),i*.46,.6,.14,i*.78,.24,.3,.15,.13,"#6a5a62",{sz:.8}],["arm"+(i<0?"L":"R"),i*.78,.14,.32,i*.9,.1,.46,.14,.08,"#5a4a52",{sy:.5}],["head",i*.13,1.3,.36,i*.2,1.29,.33,.06,.05,"#efe6da",{k:.04}]]),["tail",0,.2,-.46,0,.14,-.8,.2,.1,"#6a5a62",{sy:.5}],["head",0,1,.5,0,1,.52,.06,.05,"#3a2a30",{fur:0,k:.03}]],extra:[i=>{for(let t of[-1,1])jn(i,t,{r:.085,x:.16,y:.19,z:.26,iris:"#ff8f4d",lid:"#5f5058",ry:.25});i.key=an(i,"body",t=>{t.cyl(.07,.07,.5,"brass","#e0b860",{rx:Math.PI/2,z:-.2});for(let e of[-1,1])t.torus(.25,.07,"brass","#e0b860",{x:e*.27,z:-.46})},0,.16,-.5),an(i,"body",t=>{t.cyl(.25,.25,.06,"plaster","#fff4d8",{rx:Math.PI/2,glow:.6,n:40}),t.torus(.26,.045,"brass","#e0b860",{n:44}),t.box(.025,.19,.02,"wood","#2f2a33",{y:.07,z:.05,r:.005}),t.box(.025,.13,.02,"wood","#2f2a33",{x:.05,y:.02,z:.05,rz:-1.3,r:.005});for(let e=0;e<12;e++)t.box(.016,.04,.02,"wood","#2f2a33",{x:Math.sin(e/12*tt)*.2,y:Math.cos(e/12*tt)*.2,z:.04,rz:-e/12*tt,r:.003})},0,.04,.57),an(i,"head",t=>{t.lathe([[.4,0],[.39,.025],[.25,.04],[.235,.42],[0,.43]],"weave","#2f3a55",{k:1.4,n:44}),t.torus(.245,.035,"weave","#d8574a",{y:.08,rx:Math.PI/2,m:10,k:2}),t.put(cs(.12,.05,10),"brass","#e0b860",{x:.14,y:.16,z:.21,ry:.55})},0,.33,-.02);for(let t=0;t<6;t++)an(i,"body",e=>e.put(cs(.13+t%3*.05,.06,12),"brass",t%2?"#e0b860":"#b9884f",{}),Math.sin(t*1.05+1.9)*.52,.12+t%2*.16,Math.cos(t*1.05+1.9)*.5).rotation.y=t*1.05+1.9}]}},Cc=class extends zs{constructor(t){super("boss-"+t,jv[t],{shells:1}),this.kind=t,this.k={yawn:4.6,undertow:4.9,overwinder:4.8}[t]}update(t,e,n){let s=this.root,r=t.st,a=r==="asleep"||r==="calm";this.sl=$t(this.sl??1,a?1:0,2,e),this.dz=$t(this.dz||0,r==="dizzy"?1:0,6,e),this.wind=$t(this.wind||0,r==="charge"&&t.t<1.1||r==="slam"&&t.t<.75?1:0,8,e);let o=Math.sin(n*(a?1.1:2.4)),l=t.sq*.24+o*.018;s.position.set(t.x,t.y,t.z),s.rotation.set(this.dz*.12*Math.sin(n*3),t.yaw,this.dz*.16*Math.cos(n*3)),s.scale.set(this.k*(1+l*.6),this.k*(1-l),this.k*(1+l*.6));let c=r==="charge"&&t.t>1;this.a=(this.a||0)+e*(c?17:3);let h=this.def.bones.body[2];this.b.body.position.y=h-this.sl*.06+(c?Math.abs(Math.sin(this.a))*.06:0),this.pose("body",this.wind*-.16+(c?.22:0)+this.sl*.1),this.pose("head",this.sl*.42+o*.03-this.wind*.3+this.dz*.2,Math.sin(n*.8)*.12*(1-this.sl),this.dz*Math.sin(n*4)*.2);let u=r==="spit"?Qt(1-(t.t-.6)%.85*3)*(t.t>.6?1:0):0;this.pose("jaw",.1+u*.6+this.sl*(.12+o*.12));let f=this.wind*1.5+t.sq*-.6+this.dz*.7;if(this.pose("armL",c?Math.sin(this.a)*.5:-this.wind*.6+this.sl*.1,0,-f-o*.04),this.pose("armR",c?-Math.sin(this.a)*.5:-this.wind*.6+this.sl*.1,0,f+o*.04),this.b.clL){let p=Math.sin(n*3)*.12+this.wind*.4;this.pose("clL",0,-p,0),this.pose("clR",0,p,0);for(let x=0;x<6;x++)this.pose("l"+x,Math.sin(this.a+x*2.1)*(c?.4:.06),Math.cos(this.a+x*2.1)*(c?.3:.05),0)}this.b.tail&&this.pose("tail",Math.sin(n*2)*.1,Math.sin(n*1.3)*.2,0),this.key&&(this.key.rotation.z+=e*(a?.15:c?9:2.2));let d=a?.85:r==="dizzy"?.15+.3*Math.sin(n*9):-.45;for(let p of this.eyes)p.userData.lid.rotation.x=$t(p.userData.lid.rotation.x,d,8,e);this.flash.value=t.hit*.7}};var Pc=class{constructor(t=1400){this.n=t,this.i=0;let e=this.g=new ye;this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t*3),this.v=new Float32Array(t*3),this.l=new Float32Array(t*2),this.a=new Float32Array(t*2),e.setAttribute("position",new pe(this.p,3).setUsage(Fa)),e.setAttribute("aC",new pe(this.c,4).setUsage(Fa)),e.setAttribute("aS",new pe(this.s,3).setUsage(Fa));let n=new Ue({transparent:!0,depthWrite:!1,blending:gl,blendSrc:xl,blendDst:Aa,uniforms:{...Nt,uPx:{value:900}},vertexShader:"attribute vec4 aC;attribute vec3 aS;varying vec4 vC;varying vec2 vS;varying vec3 vP;uniform float uPx;void main(){vC=aC;vS=aS.yz;vP=position;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(uPx*aS.x/max(-m.z,.2),uPx*.35);}",fragmentShader:`varying vec4 vC;varying vec2 vS;varying vec3 vP;${qi}void main(){vec2 q=gl_PointCoord*2.-1.;float c=cos(vS.y),s=sin(vS.y);q=mat2(c,-s,s,c)*q;float d=length(q),a;vec3 col=vC.rgb;float add=0.;if(vS.x<.5){a=pow(max(0.,1.-d),2.2);a+=.6*pow(max(0.,1.-abs(q.x)*7.),2.)*max(0.,1.-abs(q.y))+.6*pow(max(0.,1.-abs(q.y)*7.),2.)*max(0.,1.-abs(q.x));add=1.;}else if(vS.x<1.5){a=smoothstep(1.,.1,d)*.5;col*=uHor*.6+uSunCol*.18;}else if(vS.x<2.5){float w=length(q*vec2(1.,1.9+.5*q.x));a=smoothstep(.95,.85,w);col*=(uHor*.5+uSunCol*.24)*(.8+.3*q.x);}else{a=smoothstep(1.,.6,d)*.8;col*=uHor*.8+uSunCol*.3*smoothstep(.5,0.,length(q-vec2(-.3,-.3)));}a*=vC.a;col=add>.5?col:airlight(col,vP,cameraPosition);gl_FragColor=vec4(col*a,add>.5?0.:a);}`});this.pts=new sa(e,n),this.pts.frustumCulled=!1,this.pts.renderOrder=8,this.m=n}add(t,e,n,s,r,a,o,l,c,h=0,u=0,f=1){let d=this.i=(this.i+1)%this.n;if(this.p.set([t,e,n],d*3),this.v.set([s,r,a],d*3),this.l.set([l,l],d*2),this.a.set([u,f],d*2),Ic.set(c),this.c.set([Ic.r,Ic.g,Ic.b,1],d*4),this.s.set([o,h,Math.random()*tt],d*3),h===0)for(let p=0;p<3;p++)this.c[d*4+p]*=3}burst(t,e,n,s,r,a={}){let o=[].concat(r);for(let l=0;l<s;l++){let c=Math.random()*tt,h=Math.acos(1-2*Math.random())-Math.PI/2,u=(a.v||4)*(.4+Math.random()*.8);this.add(t,e,n,Math.cos(c)*Math.cos(h)*u,Math.sin(h)*u*(a.flat?.25:1)+(a.up||0),Math.sin(c)*Math.cos(h)*u,(a.size||.16)*(.6+Math.random()*.8),(a.life||.8)*(.6+Math.random()*.7),o[l%o.length],a.kind||0,a.grav||0,a.drag??2)}}step(t){let{p:e,v:n,l:s,a:r,c:a,s:o,n:l}=this;for(let c=0;c<l;c++){if(s[c*2]<=0){a[c*4+3]=0;continue}s[c*2]-=t;let h=c*3,u=Math.exp(-r[c*2+1]*t);n[h]*=u,n[h+1]=n[h+1]*u-r[c*2]*t,n[h+2]*=u,e[h]+=n[h]*t,e[h+1]+=n[h+1]*t,e[h+2]+=n[h+2]*t,o[h+1]===2&&(e[h]+=Math.sin(s[c*2]*3+c)*.4*t,o[h+2]+=t*2);let f=s[c*2]/s[c*2+1];a[c*4+3]=Qt(f*2.4)*Qt((1-f)*9)}for(let c of["position","aC","aS"])this.g.attributes[c].needsUpdate=!0}},Ic=new mt,Lc=class{constructor(t){this.list=[],this.scene=t,this.geo=new Kn(1,.05,10,90).rotateX(Math.PI/2),this.big=new Kn(1,.009,8,160).rotateX(Math.PI/2)}mat(t,e){return new Ue({transparent:!0,depthWrite:!1,side:ze,blending:as,uniforms:{uC:{value:new mt(t)},uA:{value:e},uTime:Nt.uTime},vertexShader:"varying vec3 vN,vV;varying float vA;void main(){vA=atan(position.z,position.x);vec4 m=modelViewMatrix*vec4(position,1.);vV=normalize(-m.xyz);vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec3 vN,vV;varying float vA;uniform vec3 uC;uniform float uA,uTime;void main(){float f=1.-abs(dot(vN,vV));gl_FragColor=vec4(uC*(.8+f*2.2)*(.75+.25*sin(vA*24.+uTime*9.))*uA,uA);}"})}pop(t,e,n,s,r,a=.5,o=1){let l=new Wt(s>12?this.big:this.geo,this.mat(r,1));l.position.set(t,e,n),l.renderOrder=7,this.scene.add(l),this.list.push({m:l,r:s,t:0,life:a,thick:o,a:s>12?.5:1.3})}step(t){this.list=this.list.filter(e=>{e.t+=t;let n=e.t/e.life;if(n>=1)return this.scene.remove(e.m),e.m.material.dispose(),!1;let s=e.r*(1-Math.pow(1-n,2.4))+.1;return e.m.scale.set(s,e.thick*(1.4-n)*2,s),e.m.material.uniforms.uA.value=Math.pow(1-n,1.3)*e.a*(1-.55*Nt.uNight.value),!0})}};var hs=8,Yp=(i,t)=>i*4096+t,Dc=class{constructor(){this.list=[],this.grid=new Map,this.moving=[],this.q=0}box(t,e,n,s,r,a,o=0,l={}){return this.add({t:0,x:t,y:e,z:n,hx:s,hy:r,hz:a,c:Math.cos(o),s:Math.sin(o),r:Math.hypot(s,a),...l})}cyl(t,e,n,s,r,a={}){return this.add({t:1,x:t,y:e,z:n,r:s,hy:r,...a})}add(t){if(t.q=0,t.move)return this.moving.push(t),t.vx=t.vy=t.vz=0,t;this.list.push(t);for(let e=Math.floor((t.x-t.r)/hs);e<=Math.floor((t.x+t.r)/hs);e++)for(let n=Math.floor((t.z-t.r)/hs);n<=Math.floor((t.z+t.r)/hs);n++){let s=Yp(e+512,n+512),r=this.grid.get(s);r||this.grid.set(s,r=[]),r.push(t)}return t}near(t,e,n,s){let r=++this.q;for(let a=Math.floor((t-n)/hs);a<=Math.floor((t+n)/hs);a++)for(let o=Math.floor((e-n)/hs);o<=Math.floor((e+n)/hs);o++)for(let l of this.grid.get(Yp(a+512,o+512))||[])l.q!==r&&(l.q=r,l.off||s(l));for(let a of this.moving)!a.off&&Math.hypot(a.x-t,a.z-e)<a.r+n&&s(a)}floor(t,e,n,s,r=.18){let a=-1e9,o=null;return this.near(t,n,1,l=>{if(l.ghost||!this.over(l,t,n,r))return;let c=this.top(l,t,n);c<=e+s&&c>a&&(a=c,o=l)}),[a,o]}top(t,e,n){return t.gable?t.y+t.hy-Math.min(1,Math.abs((e-t.x)*t.c-(n-t.z)*t.s)/t.hx)*t.gable:t.y+t.hy}over(t,e,n,s){let r=e-t.x,a=n-t.z;return t.t?r*r+a*a<(t.r+s)**2:Math.abs(r*t.c-a*t.s)<t.hx+s&&Math.abs(r*t.s+a*t.c)<t.hz+s}push(t,e,n,s){let r=null;for(let a=0;a<3;a++){let o=!1;if(this.near(t.x,t.z,e+.5,l=>{if(t.y+n<=l.y-l.hy||t.y+s>=this.top(l,t.x,t.z))return;let c=t.x-l.x,h=t.z-l.z;if(l.t){let v=Math.hypot(c,h),M=l.r+e;if(v<M){let _=v>1e-4?(M-v)/v:0;t.x+=c*_||M,t.z+=h*_,r=l,o=!0}return}let u=c*l.c-h*l.s,f=c*l.s+h*l.c,d=Qt(u,-l.hx,l.hx),p=Qt(f,-l.hz,l.hz),x=u-d,m=f-p,g=Math.hypot(x,m);if(!(g>=e)){if(g>1e-5){let v=(e-g)/g;x*=v,m*=v}else{let v=l.hx-Math.abs(u),M=l.hz-Math.abs(f);v<M?(x=(v+e)*Math.sign(u||1),m=0):(m=(M+e)*Math.sign(f||1),x=0)}t.x+=x*l.c+m*l.s,t.z+=-x*l.s+m*l.c,r=l,o=!0}}),!o)break}return r}ceil(t,e,n,s){let r=1e9;return this.near(t,n,1,a=>{let o=a.y-a.hy;o>e+s*.5&&o<r&&this.over(a,t,n,0)&&(r=o)}),r}blocked(t,e,n){let s=!1;return this.near(t,n,.3,r=>{!s&&!r.thin&&e<r.y+r.hy&&e>r.y-r.hy&&this.over(r,t,n,.15)&&(s=!0)}),s}};var Cn={r:.42,H:1.35,run:8.6,roll:15.5,jump:10.2,g:25,step:.55,glideFall:1.7,glideRun:11,chimeR:4.4},Nc=class{constructor(t){this.w=t,this.hearts=this.max=5,this.reset(t.map.start)}reset(t){Object.assign(this,{x:t.x,z:t.z,y:t.y??this.w.ground(t.x,1e3,t.z)[0],vx:0,vy:0,vz:0,yaw:t.yaw||0,speed:0,grounded:!0,air:0,flutter:!0,glide:0,gliding:!1,rolling:!1,rollT:0,rollCd:0,chime:0,chimeHit:!1,swim:!1,hurt:0,stun:0,jumpBuf:0,bank:0,land:0,on:null,lean:0,safeT:0,dead:0}),this.safe={x:this.x,y:this.y,z:this.z}}damage(t,e){if(this.hurt>0||this.dead||this.w.over)return;this.hearts--,this.hurt=1.6,this.stun=.32,this.rolling=!1,this.gliding=!1;let n=this.x-t,s=this.z-e,r=Math.hypot(n,s)||1;this.vx=n/r*9,this.vz=s/r*9,this.vy=6,this.grounded=!1,this.w.emit("hurt",this),this.hearts<=0&&(this.dead=1.6,this.w.emit("faint",this))}step(t,e){let n=this.w;this.dead&&(this.dead-=t,this.vx*=.9,this.vz*=.9,this.dead<=0&&(this.dead=0,this.hearts=this.max,this.reset(n.check),n.emit("respawn",this))),this.hurt=Math.max(0,this.hurt-t),this.stun=Math.max(0,this.stun-t),this.rollCd=Math.max(0,this.rollCd-t),this.land=Math.max(0,this.land-t),this.jumpBuf=e.jump?.14:Math.max(0,this.jumpBuf-t);let s=!this.stun&&!this.dead&&!n.frozen,r=s?e.x:0,a=s?e.z:0,o=Math.hypot(r,a);o>1&&(r/=o,a/=o,o=1),this.chime>0?(this.chime-=t,!this.chimeHit&&this.chime<.42&&(this.chimeHit=!0,n.chimeAt(this.x,this.y+.7,this.z,Cn.chimeR))):s&&e.chime&&(this.chime=.52,this.chimeHit=!1,this.rolling=!1,n.emit("chime",this)),s&&e.roll&&!this.rolling&&!this.rollCd&&!this.gliding&&(this.grounded||this.swim)&&this.chime<=0&&(this.rolling=!0,this.rollT=0,n.emit("roll",this),o>.2&&(this.yaw=Math.atan2(r,a))),this.rolling&&(this.rollT+=t,(this.rollT>.45&&!e.rollHeld||!s)&&(this.rolling=!1,this.rollCd=.18));let l=this.rolling?Cn.roll:this.gliding?Cn.glideRun:this.swim?5.4:Cn.run;if(this.rolling)o>.1&&(this.yaw=di(this.yaw,Math.atan2(r,a),4.2,t)),this.speed=$t(this.speed,Cn.roll,9,t),this.vx=Math.sin(this.yaw)*this.speed,this.vz=Math.cos(this.yaw)*this.speed;else if(!this.stun){let _=this.grounded?13:this.gliding?2.6:5;if(this.gliding){if(o>.1){let S=Math.atan2(r,a),y=this.yaw;this.yaw=di(this.yaw,S,3,t),this.bank=$t(this.bank,Qt((this.yaw-y)/t*-.32,-.75,.75),6,t)}else this.bank=$t(this.bank,0,5,t);let E=$t(Math.hypot(this.vx,this.vz),o>.1?Math.max(l,Math.min(this.speed,14)):7.5,1.6,t);this.vx=Math.sin(this.yaw)*E,this.vz=Math.cos(this.yaw)*E}else this.vx=$t(this.vx,r*l,_,t),this.vz=$t(this.vz,a*l,_,t),this.bank=$t(this.bank,0,9,t),o>.12&&(this.yaw=di(this.yaw,Math.atan2(r,a),13,t));this.speed=Math.hypot(this.vx,this.vz)}this.jumpBuf>0&&s&&(this.grounded||this.air<.12||this.swim?(this.vy=Cn.jump*(this.rolling?.95:1),this.grounded=!1,this.air=1,this.jumpBuf=0,this.flutter=!0,this.rolling=!1,this.swim=!1,this.on=null,n.emit("jump",this)):this.flutter&&e.jump&&(this.vy=Math.max(this.vy,7.2),this.flutter=!1,this.jumpBuf=0,n.emit("flutter",this))),this.gliding=!this.grounded&&!this.swim&&s&&e.jumpHeld&&this.vy<1.5&&this.air>.1&&this.chime<=0,this.glide=$t(this.glide,this.gliding?1:0,this.gliding?9:12,t);let c=n.lift(this.x,this.y,this.z);this.grounded||(this.vy-=Cn.g*t*(this.vy>0&&!e.jumpHeld?1.5:1),this.gliding&&(this.vy=Math.max(this.vy,-Cn.glideFall)),this.gliding&&c>0&&(this.vy=Math.min(this.vy+(Cn.g+16)*t,c)),this.vy=Math.max(this.vy,-28)),this.on&&this.on.move&&!this.on.off&&(this.x+=this.on.vx*t,this.z+=this.on.vz*t,this.y+=this.on.vy*t);let h=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.25));for(let _=0;_<h;_++){let E=this.x,S=this.z;this.x+=this.vx*t/h,this.z+=this.vz*t/h;let y=n.solids.push(this,Cn.r,Cn.H,this.grounded?Cn.step:.25);y&&y.breakable&&this.rolling&&n.smash(y);let w=Math.hypot(this.x-E,this.z-S),P=n.field.y(this.x,this.z);if(P-Math.max(this.y,n.field.y(E,S)-.05)>w*1.35+.02&&P>this.y){let R=n.field.normal(this.x,this.z),I=Math.hypot(R[0],R[2])||1,N=R[0]/I,C=R[2]/I,D=(this.x-E)*N+(this.z-S)*C;this.x-=N*D*1.02,this.z-=C*D*1.02,n.field.y(this.x,this.z)-this.y>w*1.35+.06&&(this.x=E,this.z=S)}}let u=Math.hypot(this.x,this.z),f=n.map.edge??188;if(u>f&&(this.x*=f/u,this.z*=f/u,n.emit("edge",this)),this.y+=this.vy*t,this.vy>0){let _=n.solids.ceil(this.x,this.y,this.z,Cn.H);this.y+Cn.H>_&&(this.y=_-Cn.H,this.vy=0)}let[d,p]=n.ground(this.x,this.y,this.z,this.grounded?Cn.step:.35),x=n.water,m=!this.grounded,g=this.vy;if(this.vy<=0&&(this.y<=d||this.grounded&&this.y-d<.5&&!this.swim)){if(p&&p.bounce&&m&&g<-3)this.y=d,this.vy=p.bounce,this.grounded=!1,this.flutter=!0,this.air=1,n.emit("bounce",p);else if(this.y=d,this.vy=0,this.grounded=!0,this.on=p,this.flutter=!0,m&&(this.air=0,g<-5&&(this.land=.22,n.emit("land",this))),!p){let _=n.field.normal(this.x,this.z);_[1]<.66&&(this.x+=_[0]*7*t,this.z+=_[2]*7*t)}}else this.grounded=!1,this.on=null,this.air+=t;let v=x-d,M=x-.78;v>.85&&this.y<M+.05&&(!p||this.y<M)?(this.swim||n.emit("splash",this),this.swim=!0,this.grounded=!1,this.gliding=!1,this.rolling=!1,this.flutter=!0,this.air=0,this.on=null,this.y=$t(this.y,M,9,t),this.vy=0):this.swim=!1,this.y<n.floorY&&(this.x=this.safe.x,this.y=this.safe.y+.5,this.z=this.safe.z,this.vy=0,this.damage(this.x+1,this.z)),this.grounded&&!this.on?.move&&(this.safeT+=t,this.safeT>.4&&(this.safeT=0,this.safe={x:this.x,y:this.y,z:this.z}))}};var Uc=class{constructor(t){this.map=t,this.events=[],this.t=0,this.over=!1,this.frozen=!1;let e=this.field=new dc(t);this.solids=new Dc,this.floorY=-40,this.props=[],this.seeds=[],this.patches=[],this.goals=[],this.foes=[],this.folk=[],this.lifts=[],this.shots=[],this.echoes=[],this.plants=[],this.rand=Ge(t.seed||7),this.awake=0,this.awakeTo=0,this.water=t.water?t.water[0]:-20,this.exit=null,this.boss=null,this.check={...t.start},t.build(this.builder());for(let n of this.seeds)n.y==null?n.y=this.ground(n.x,1e3,n.z)[0]+.75:n.crate||(n.y=Math.max(n.y,e.y(n.x,n.z)+.7));this.count=this.seeds.length,this.got=0,this.gotPatches=0,this.done=0,this.p=new Nc(this)}emit(t,e){this.events.push([t,e])}ground(t,e,n,s=.55){let r=this.field.y(t,n),a=null,[o,l]=this.solids.floor(t,e,n,s);return o>r&&(r=o,a=l),this.map.ice&&this.awake<this.map.ice.until&&this.map.water[0]>r&&e>this.map.water[0]-1.2&&(r=this.map.water[0],a=null),[r,a]}lift(t,e,n){for(let s of this.lifts)if(!(s.need>this.done)&&Math.hypot(t-s.x,n-s.z)<s.r&&e>s.y-2&&e<s.y+s.h)return s.v*Qt((s.y+s.h-e)/5);return 0}builder(){let t=this,e=this.field,n=this.rand,s=(a,o,l)=>l??e.y(a,o),r={L:t,f:e,R:n,at:s,prop(a,o,l,c={}){let h={kind:a,x:o,z:l,y:s(o,l,c.y)+(c.dy||0),yaw:c.yaw||0,s:c.s||1,seed:n.int(1,1e6),...c};return h.y=s(o,l,c.y)+(c.dy||0),t.props.push(h),gc[a]?.(h,t.solids,t),h},seed(a,o,l){t.seeds.push({x:a,z:o,y:l,k:t.seeds.length,a:n()*tt})},line(a,o,l,c,h,u=.75){for(let f=0;f<h;f++){let d=h>1?f/(h-1):0,p=At(a,l,d),x=At(o,c,d);t.seeds.push({x:p,z:x,y:null,dy:u,k:t.seeds.length,a:n()*tt})}},ring(a,o,l,c,h){for(let u=0;u<h;u++)r.seed(a+Math.cos(u/h*tt)*c,o+Math.sin(u/h*tt)*c,l)},arc(a,o,l,c,h,u,f,d=3){for(let p=0;p<f;p++){let x=f>1?p/(f-1):.5;r.seed(At(a,c,x),At(l,u,x),At(o,h,x)+Math.sin(x*Math.PI)*d)}},trail(a,o,l,c,h=0){let u=t.field.routes[a];for(let f=0;f<c;f++){let d=Qt(Math.round(At(o,l,f/Math.max(1,c-1))*(u.length-1)),1,u.length-1),p=u[d],x=u[d-1],m=Math.hypot(p[0]-x[0],p[2]-x[2])||1;t.seeds.push({x:p[0]+(p[2]-x[2])/m*h,z:p[2]-(p[0]-x[0])/m*h,y:null,k:t.seeds.length,a:n()*tt})}},patch(a,o,l){t.patches.push({x:a,z:o,y:s(a,o,l)+(l==null?1:0),k:t.patches.length})},goal(a,o,l={}){let c={x:a,z:o,y:s(a,o,l.y),k:t.goals.length,task:l.task||"plain",lit:0,name:l.name,foes:[],pips:[],timer:0,r:3.4,...l};return c.y=s(a,o,l.y),t.goals.push(c),gc.goal(c,t.solids,t),(l.pips||[]).forEach(h=>{let u={x:h[0],z:h[1],y:s(h[0],h[1],h[2]),on:0,goal:c};c.pips=c.pips.filter(f=>!Array.isArray(f)),c.pips.push(u),t.echoes.push(u),t.solids.cyl(u.x,u.y+.6,u.z,.35,.6,{thin:!0})}),c},foe(a,o,l,c={}){let h=s(o,l,c.y),u={type:a,x:o,z:l,y:h,hx:o,hz:l,hy:h,vx:0,vy:0,vz:0,yaw:n()*tt,t:n()*3,st:"idle",hp:1,dead:0,range:c.range||13,k:t.foes.length,...c};return u.y=u.hy=h,t.foes.push(u),c.guard!=null&&t.goals[c.guard].foes.push(u),u},folk(a,o,l,c={}){let h={who:a,x:o,z:l,y:s(o,l,c.y),yaw:c.yaw||0,say:c.say||[],i:0,near:0,...c};return h.y=s(o,l,c.y),t.folk.push(h),t.solids.cyl(o,h.y+.8,l,.45,.8,{thin:!0}),h},lift(a,o,l,c={}){let h={x:a,z:o,y:s(a,o,c.y),h:l,r:c.r||3.2,v:c.v||9,need:c.need||0};return t.lifts.push(h),h},exit(a,o,l={}){t.exit={x:a,z:o,y:s(a,o,l.y),yaw:l.yaw||0,open:0,r:2.6,...l},t.exit.y=s(a,o,l.y),gc.exit(t.exit,t.solids,t)},boss(a,o,l,c={}){t.boss={kind:a,x:o,z:l,y:s(o,l),hx:o,hz:l,yaw:0,hp:3,st:"asleep",t:0,n:0,r:c.r||3,arena:c.arena||24,rings:[],hit:0,sq:0,...c},t.boss.y=s(o,l)},scatter(a,o,l={}){let c=o*30,h=0,u=l.gap??4,f=[];for(;h<o&&c--;){let d=n()*tt,p=Math.sqrt(n())*(l.r||180),x=(l.x||0)+Math.cos(d)*p,m=(l.z||0)+Math.sin(d)*p;if(Math.abs(x)>Pe-6||Math.abs(m)>Pe-6)continue;let g=e.y(x,m);if(g<(l.min??t.map.shore??.6)||g>(l.max??1e3))continue;let v=e.slope(x,m);v>(l.slope??.22)||v<(l.steep??0)||e.sample(e.cover,x,m)<(l.cover??.9)||l.where&&!l.where(x,m,g,v)||f.some(M=>Math.hypot(M[0]-x,M[1]-m)<u)||t.props.some(M=>M.kind!==a&&!M.soft&&Math.hypot(M.x-x,M.z-m)<u*.5+(M.clear||2))||(f.push([x,m]),r.prop(a,x,m,{yaw:n()*tt,s:n.range(l.s?.[0]??.8,l.s?.[1]??1.25),dy:l.dy||0,...l.o||{}}),h++)}return h}};return r}start(t){t.st="wake",t.t=0,this.emit("boss",t),this.check={x:t.hx-Math.sin(t.face||0)*(t.arena-2),z:t.hz-Math.cos(t.face||0)*(t.arena-2),yaw:t.face||0}}chimeAt(t,e,n,s){for(let a of this.foes)!a.dead&&Math.hypot(a.x-t,a.y+.6-e,a.z-n)<s+(a.type==="float"?1:.3)&&(a.type==="armor"&&a.st!=="flip"?(a.yaw=Math.atan2(t-a.x,n-a.z),this.emit("clink",a)):this.defeat(a));for(let a of this.shots)if(!a.back&&Math.hypot(a.x-t,a.y-e,a.z-n)<s+1){a.back=!0;let o=a.from,l=Math.hypot(o.x-a.x,o.y+1-a.y,o.z-a.z)||1;a.vx=(o.x-a.x)/l*22,a.vy=(o.y+1-a.y)/l*22,a.vz=(o.z-a.z)/l*22,a.t=0,this.emit("reflect",a)}for(let a of this.echoes)if(!a.on&&!a.goal.lit&&Math.hypot(a.x-t,a.z-n)<s&&Math.abs(a.y-e)<3.5){let o=a.goal;o.timer||(o.timer=o.time||22),a.on=1,this.emit("pip",a),o.pips.every(l=>l.on)&&this.light(o)}for(let a of this.goals)!a.lit&&Math.hypot(a.x-t,a.z-n)<a.r+s*.5&&Math.abs(a.y-e)<4&&(a.task==="guard"&&a.foes.some(o=>!o.dead)?this.emit("locked",a):a.task==="echo"?this.emit("locked",a):this.light(a));for(let a of this.solids.list)a.breakable&&!a.off&&Math.hypot(a.x-t,a.z-n)<s*.8&&Math.abs(a.y-e)<2.5&&!a.tough&&this.smash(a);let r=this.boss;r&&r.st==="dizzy"&&Math.hypot(r.x-t,r.z-n)<s+r.r+1&&this.hitBoss(r);for(let a of this.folk)Math.hypot(a.x-t,a.z-n)<s&&this.emit("greet",a)}light(t){t.lit=1,t.timer=0,this.done++,this.awakeTo=this.done/this.goals.length,this.check={x:this.p.x,y:this.p.y+.1,z:this.p.z,yaw:this.p.yaw},this.p.hearts=this.p.max,this.emit("goal",t),this.done===this.goals.length&&this.emit("allgoals")}defeat(t){t.dead=.001,this.emit("defeat",t)}smash(t){if(!t.off){t.off=!0,t.prop&&(t.prop.gone=this.t||.001),this.emit("smash",t);for(let e=0;e<(t.seeds||0);e++){let n=this.seeds.find(s=>s.crate===t.prop&&!s.free);if(n){n.free=!0;let s=this.rand()*tt;n.vx=Math.cos(s)*3,n.vz=Math.sin(s)*3,n.vy=6}}}}hitBoss(t){t.hp--,t.hit=1,t.t=0,t.n=0,t.st=t.hp>0?"recoil":"calm",this.emit(t.hp>0?"bosshit":"bosscalm",t),t.hp<=0&&(this.awakeTo=1)}step(t,e){this.t+=t;let{p:n,map:s}=this;for(let a of this.solids.moving){let o=a.move,l=this.t*o.w+(o.a||0),c=a.x,h=a.y,u=a.z;a.x=o.x+(o.dx||0)*Math.sin(l)+(o.r?Math.cos(l)*o.r:0),a.y=o.y+(o.dy||0)*Math.sin(l+(o.b||0)),a.z=o.z+(o.dz||0)*Math.sin(l)+(o.r?Math.sin(l)*o.r:0),a.vx=(a.x-c)/t,a.vy=(a.y-h)/t,a.vz=(a.z-u)/t}n.step(t,e),this.awake+=Qt(this.awakeTo-this.awake,-t*.12,t*.12),s.water&&(this.water=At(s.water[0],s.water[1],Rt(0,1,this.awake)));for(let a of this.seeds)if(!a.got){if(a.crate&&!a.free)continue;if(a.dy!=null&&!a.set&&(a.set=1,a.y+=a.dy-.75),a.free&&!a.rest){a.vy-=16*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t;let u=this.ground(a.x,a.y+.5,a.z)[0]+.6;a.y<u&&a.vy<0&&(a.y=u,a.rest=1)}let o=n.x-a.x,l=n.y+.7-a.y,c=n.z-a.z,h=Math.hypot(o,l,c);if(h<3.2&&!n.dead&&(a.pull=1),a.pull){let u=Math.min(1,t*(9+20/(h+.3)));a.x+=o*u,a.y+=l*u,a.z+=c*u,h<.8&&(a.got=this.t,this.got++,this.emit("seed",a))}}for(let a of this.patches)!a.got&&Math.hypot(n.x-a.x,n.y+.7-a.y,n.z-a.z)<1.7&&(a.got=this.t,this.gotPatches++,this.emit("patch",a));for(let a of this.goals)if(a.timer>0&&(a.timer-=t,a.timer<=0)){a.timer=0;for(let o of a.pips)o.on=0;this.emit("timeout",a)}for(let a of this.folk){let o=Math.hypot(n.x-a.x,n.z-a.z),l=o<4.2&&Math.abs(n.y-a.y)<2.5;l&&!a.near&&this.emit("talk",a),!l&&a.near&&o>5&&(this.emit("hush",a),a.near=0),l&&(a.near=1),a.look=o<9?Math.atan2(n.x-a.x,n.z-a.z):null}this.stepFoes(t),this.stepShots(t),this.boss&&this.stepBoss(t);let r=this.exit;r&&(this.done===this.goals.length&&(!this.boss||this.boss.st==="calm"&&this.boss.t>2.5)&&!r.ready&&(r.ready=!0,this.emit("open",r)),r.open=$t(r.open,r.ready?1:0,1.6,t),r.open>.8&&!this.over&&Math.hypot(n.x-r.x,n.z-r.z)<r.r&&Math.abs(n.y-r.y)<3.5&&(this.over=!0,this.emit("finish")))}stepFoes(t){let e=this.p;for(let n of this.foes){if(n.dead){n.dead+=t;continue}let s=e.x-n.x,r=e.z-n.z,a=Math.hypot(s,r);if(a>70)continue;let o=Math.hypot(e.x-n.hx,e.z-n.hz),l=a<n.range&&o<n.range+8&&Math.abs(e.y-n.y)<6&&!e.dead;n.t+=t;let c=Math.atan2(s,r);if(n.type==="hop"){if(n.vy===0&&n.t>(l?.55:1.7)){n.t=0,n.vy=l?6:4;let f=l?c:Math.hypot(n.hx-n.x,n.hz-n.z)>4?Math.atan2(n.hx-n.x,n.hz-n.z):this.rand()*tt,d=l?6.4:2;n.yaw2=f,n.vx=Math.sin(f)*d,n.vz=Math.cos(f)*d}if(n.vy!==0){n.vy-=18*t,n.x+=n.vx*t,n.z+=n.vz*t,n.y+=n.vy*t;let f=this.floorFor(n);n.y<=f&&n.vy<0&&(n.y=f,n.vy=0,n.sq=1)}n.yaw=di(n.yaw,n.yaw2??n.yaw,9,t),n.sq=$t(n.sq||0,0,9,t)}else if(n.type==="armor")if(n.st==="idle")if(l&&a<11)n.st="aim",n.t=0;else{let f=Math.hypot(n.hx-n.x,n.hz-n.z)>5?Math.atan2(n.hx-n.x,n.hz-n.z):n.yaw+Math.sin(this.t*.7+n.k)*t;n.yaw=di(n.yaw,f,3,t),this.walk(n,1.2,t)}else n.st==="aim"?(n.yaw=di(n.yaw,c,7,t),n.t>.8&&(n.st="charge",n.t=0)):n.st==="charge"?(this.walk(n,12.5,t),n.t>1.1&&(n.st="tired",n.t=0)):n.st==="tired"&&n.t>1.3&&(n.st="idle",n.t=0);else{let f=Math.max(this.field.y(n.x,n.z),this.water);n.y=$t(n.y,Math.max(f,n.hy)+1.5+Math.sin(this.t*1.7+n.k)*.35,3,t);let d=this.t*.5+n.k;if(n.x=$t(n.x,n.hx+Math.cos(d)*3,1,t),n.z=$t(n.z,n.hz+Math.sin(d)*3,1,t),n.yaw=di(n.yaw,l?c:d,5,t),l&&n.t>2.7){n.t=0;let p=Math.max(.6,a/9);this.shots.push({x:n.x,y:n.y+.7,z:n.z,vx:s/p,vy:(e.y+.7-n.y-.7)/p,vz:r/p,from:n,t:0,r:.55}),this.emit("shoot",n)}}let h=n.type==="armor"?1.25:1.05,u=e.y-n.y;a<h+(e.rolling?.5:0)&&u<1.5&&u>-1.4&&(e.rolling&&n.type!=="float"?(this.defeat(n),n.type==="armor"&&this.emit("crack",n)):e.vy<-4&&u>.5&&n.type==="hop"?(this.defeat(n),e.vy=9,e.flutter=!0):e.damage(n.x,n.z))}}floorFor(t){let e=this.ground(t.x,t.y,t.z)[0];return Math.max(e,t.type==="hop"&&this.water>e+.5?this.water-.3:-99)}walk(t,e,n){let s=t.x+Math.sin(t.yaw)*e*n,r=t.z+Math.cos(t.yaw)*e*n,a=this.ground(s,t.y,r)[0];a-t.y<e*n*1.6+.1&&a>this.water-.5&&t.y-a<2?(t.x=s,t.z=r,t.y=$t(t.y,a,16,n),this.solids.push(t,.7,1,.4)):(t.yaw+=2.4*n*(t.k%2?1:-1),t.st==="charge"&&(t.st="tired",t.t=0))}stepShots(t){let e=this.p;for(let n of this.shots){if(n.t+=t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.back){let s=n.from;s===this.boss?Math.hypot(s.x-n.x,s.z-n.z)<s.r+1&&(n.dead=1,this.emit("pop",n),s.st!=="dizzy"&&s.st!=="calm"&&(s.st="dizzy",s.t=0,this.emit("dizzy",s))):!s.dead&&Math.hypot(s.x-n.x,s.y+.8-n.y,s.z-n.z)<1.5&&(n.dead=1,this.defeat(s))}else Math.hypot(e.x-n.x,e.y+.7-n.y,e.z-n.z)<n.r+.55&&(n.dead=1,e.damage(n.x-n.vx,n.z-n.vz),this.emit("pop",n));(n.t>5||n.y<this.field.y(n.x,n.z)-.2)&&(n.dead||this.emit("pop",n),n.dead=1)}this.shots=this.shots.filter(n=>!n.dead)}stepBoss(t){let e=this.boss,n=this.p,s=n.x-e.x,r=n.z-e.z,a=Math.hypot(s,r),o=3-e.hp;if(e.t+=t,e.hit=Math.max(0,e.hit-t*1.4),e.st==="asleep"){this.done===this.goals.length&&Math.hypot(n.x-e.hx,n.z-e.hz)<e.arena&&this.start(e);return}for(let h of e.rings)h.r+=h.v*t,Math.abs(Qv(n,h)-h.r)<.55&&n.y-this.field.y(n.x,n.z)<.7&&!n.gliding&&n.damage(h.x,h.z);if(e.rings=e.rings.filter(h=>h.r<e.arena+6),e.st==="calm")return;if(n.dead){e.st="rest",e.t=0,e.hp=Math.min(3,e.hp);return}let l=e.moves,c=()=>{e.yaw=di(e.yaw,Math.atan2(s,r),3.2,t)};if(e.st==="wake")c(),e.t>2.6&&(e.st="rest",e.t=0);else if(e.st==="rest"||e.st==="recoil")c(),e.t>(e.st==="recoil"?1.8:1.15-o*.2)&&(e.st=l[e.n++%l.length],e.t=0,e.k=0,this.emit("bossmove",e));else if(e.st==="slam"){let h=2+o;c(),e.k<h&&e.t>.75+e.k*(.95-o*.1)&&(e.k++,e.sq=1,e.rings.push({x:e.x,z:e.z,y:e.y,r:e.r,v:10.5+o*1.5}),this.emit("slam",e)),e.t>.75+h*.95+.3&&(e.st="rest",e.t=0)}else if(e.st==="spit"){let h=3+o;if(c(),e.k<h&&e.t>.6+e.k*.85){e.k++;let u=Math.max(.7,a/11),f=e.y+e.r*1.1;this.shots.push({x:e.x+s/a*e.r,y:f,z:e.z+r/a*e.r,vx:s/u,vy:(n.y+.7-f)/u,vz:r/u,from:e,t:0,r:.8,big:1}),this.emit("shoot",e)}e.t>.6+h*.85+.5&&(e.st="rest",e.t=0)}else if(e.st==="charge")if(e.t<1.1-o*.15)c(),e.dir=null;else{e.dir??=Math.atan2(s,r),e.yaw=di(e.yaw,e.dir,10,t);let h=17+o*2;e.x+=Math.sin(e.dir)*h*t,e.z+=Math.cos(e.dir)*h*t,Math.hypot(e.x-e.hx,e.z-e.hz)>e.arena-e.r-1&&(e.st="dizzy",e.t=0,e.sq=1,this.emit("crash",e))}else e.st==="dizzy"&&e.t>5&&(e.st="rest",e.t=0);e.st!=="charge"&&Math.hypot(e.x-e.hx,e.z-e.hz)>1&&e.st!=="dizzy"&&(e.x=$t(e.x,e.hx,1.2,t),e.z=$t(e.z,e.hz,1.2,t)),e.y=$t(e.y,this.field.y(e.x,e.z),10,t),e.sq=$t(e.sq,0,5,t),a<e.r+.5&&n.y-e.y<e.r*1.6&&e.st!=="dizzy"&&e.st!=="recoil"?n.damage(e.x,e.z):a<e.r+.4&&(n.x=e.x+s/a*(e.r+.4),n.z=e.z+r/a*(e.r+.4))}},Qv=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);var zc=(i,t,e)=>new mt(i).lerp(new mt(t),e),$a=["#ffcf6a","#7ff0e0","#b9ff9a"],t_=["#ffd45e","#ff9a6b","#8fe3ff","#c9a2ff","#a6f07f"],Fc=class{constructor(t,e,n=0){this.E=t,this.map=e,this.kite=n,this.S=t.scene,this.lv=new Uc(e),this.t=0,this.envAt=-9,this.dead=[]}*build(){let{S:t,map:e,lv:n,E:s}=this,r=e.look,a=s.q;t.clear(),this.geos=[],Fp(a.far?1:0);let o=R=>(this.geos.push(R),R);Nt.uSea.value=r.sea?1:0,Nt.uPools.value=r.pools?1:0,Nt.uEmber.value=r.ember?1:0,yield"Laying the ground",this.ftex=Ep(n.field,e),this.land=Tp(n.field,r),t.add(this.land),this.sky=Cu(),t.add(this.sky),this.sea=Ap(r),t.add(this.sea);for(let R of n.field.streams)t.add(Cp(R,r));yield"Drawing the horizon";let l=this.uvM=Pr(!1),c=this.triM=Pr(!0),h=new Wt(o(pi(Rp(e).map(R=>{let I={};for(let C of["position","normal","color","aMat"])I[C]=R.attributes[C];let N=new ye;N.setIndex(R.index);for(let C in I)N.setAttribute(C,I[C]);return N}))),c);h.frustumCulled=!1,t.add(h);let u=new Map,f=new Yt,d=new nn,p=new U(0,1,0);this.loose=[],this.lamps=[];let x=0,m=n.props.filter(R=>Op[R.kind]),g=(R,I,N)=>{f.compose(new U(I.x,I.y,I.z),d.setFromAxisAngle(p,N),new U(1,1,1)),R.applyMatrix4(f)},v=(R,I,N=I.yaw||0)=>{let C=Bp(R,I);if(["crate","chest"].includes(I.kind)||I.move||I.afloat||I.kind==="gear"&&I.spin){let H=new We;C.uv&&H.add(new Wt(o(C.uv),l)),C.tri&&H.add(new Wt(o(C.tri),c)),H.children.forEach(G=>{G.castShadow=G.receiveShadow=!0}),H.position.set(I.x,I.y,I.z),H.rotation.y=N,t.add(H),this.loose.push([I,H]);return}let F=`${Math.floor(I.x/50)},${Math.floor(I.z/50)}`,k=u.get(F);k||u.set(F,k={uv:[],tri:[]});for(let H of["uv","tri"])C[H]&&(g(C[H],I,N),k[H].push(C[H]))};for(let R of m){if(v(R.kind,R,R.kind==="bridge"?0:R.yaw),R.kind==="lamp"){let I=R.style==="paper"?.72:0;this.lamps.push([R.x+Math.cos(R.yaw)*I,R.y+2.7,R.z-Math.sin(R.yaw)*I,R.style==="shell"?"#a8fff0":"#ffb45e"])}R.kind==="mill"&&this.sails(R),++x%60===0&&(yield"Building the towns")}for(let R of n.goals)v("goalbase",R,0);for(let R of n.echoes)v("pip",{...R,kind:"pip",yaw:0},0);n.exit&&v("exitbase",n.exit,n.exit.yaw);for(let R of u.values())for(let[I,N]of[["uv",l],["tri",c]])if(R[I].length){let C=o(pi(R[I].map(yc)));C.computeBoundingSphere();let D=new Wt(C,N);D.castShadow=D.receiveShadow=!0,t.add(D),R[I].forEach(F=>F.dispose())}yield"Planting the woods";let M=Sc(),_=Sc({ever:1}),E=Sc({ever:1,wet:1}),S=Ge(e.seed);for(let R of Vp){let I=n.props.filter(H=>H.kind===R);if(!I.length)continue;let N=Math.min(3,Math.ceil(I.length/6)),C=Array.from({length:N},(H,G)=>Gp(R,e.seed*10+G+1,r));C.forEach(H=>["uv","tri","leaf"].forEach(G=>H[G]&&o(H[G])));let D=["oak","birch","blossom","willow","pine","palm","crag"].includes(R),F=D?100:66,k=new Map;I.forEach((H,G)=>{let $=`${G%N}|${Math.floor(H.x/F)}|${Math.floor(H.z/F)}`;(k.get($)||k.set($,[]).get($)).push(H)});for(let[H,G]of k){let $=C[+H.split("|")[0]];for(let nt of["uv","tri","leaf"])if($[nt]){let at=new ur($[nt],nt==="leaf"?$.wet?E:$.ever?_:M:nt==="uv"?l:c,G.length);G.forEach((_t,Y)=>{let lt=_t.s,Tt=lt,Ut=lt,ht=lt,zt=_t.y;R==="crag"||R==="column"?(Tt=ht=_t.r,Ut=_t.h+1.5,zt-=1.5):R==="boulder"&&(Tt*=1.05,Ut*=1.02,ht*=1.1),d.setFromAxisAngle(p,_t.yaw),f.compose(new U(_t.x,zt-(D&&R!=="crag"?.1:0),_t.z),d,new U(Tt,Ut,ht)),at.setMatrixAt(Y,f)}),at.castShadow=R!=="fern"&&R!=="lily",at.receiveShadow=!0,at.computeBoundingSphere(),D||(at.userData.near={x:G.reduce((_t,Y)=>_t+Y.x,0)/G.length,z:G.reduce((_t,Y)=>_t+Y.z,0)/G.length},(this.small??=[]).push(at)),nt==="leaf"&&(at.customDepthMaterial=this.leafDepth??=new mr({depthPacking:ru,map:M.map,alphaTest:.4,side:ze})),t.add(at)}}yield"Planting the woods"}let[y,w]=a.grass;this.grass=[wc(r,y,w)],a.far&&this.grass.push(wc(r,a.far,.55,{r0:y*.72,seg:1,w:.055,h:1.05})),this.grass.push(wc(r,y*.8,a.far?.6:.8,{flower:1,h:1.15})),this.grass.forEach(R=>t.add(R)),yield"Waking the locals",this.hero=new Tc,this.hero.setKite(this.kite),t.add(this.hero.root),this.folk=n.folk.map(R=>{let I=new Ac(R.who);return t.add(I.root),[R,I]}),yield"Waking the locals",this.foes=[];for(let R of n.foes){let I=new Rc(R.type,e.game);t.add(I.root),this.foes.push([R,I]),this.foes.length%5===0&&(yield"Waking the locals")}n.boss&&(this.boss=new Cc(n.boss.kind),t.add(this.boss.root)),this.goalsUp(),this.pickups(),this.air(),this.sparks=new Pc,t.add(this.sparks.pts),this.rings=new Lc(t);let P=this.sun=new Ea("#fff",3);P.castShadow=!0,P.shadow.mapSize.set(a.shadow,a.shadow);let b=P.shadow.camera;this.sr=52,b.left=b.bottom=-this.sr,b.right=b.top=this.sr,b.near=1,b.far=330,P.shadow.bias=-4e-4,P.shadow.normalBias=.05,P.shadow.radius=2.2,t.add(P,P.target),this.hemi=new Ma("#fff","#888",1),t.add(this.hemi),this.pts=Array.from({length:e.game===0?5:2},()=>{let R=new wa("#ffb45e",0,17,1.7);return t.add(R),R}),this.pm=new wr(s.r),this.envS=new Mi,this.envS.add(Cu(0)),this.cam={yaw:e.start.yaw,pitch:.3,d:6.6,x:0,y:0,z:0,tx:n.p.x,ty:n.p.y+1.2,tz:n.p.z,idle:9},this.mood(0,!0),yield"Ready"}sails(t){let e=new un(5);for(let a=0;a<4;a++){let o=a/4*tt,l=Math.cos(o),c=Math.sin(o);e.box(.18,5.4,.16,"wood","#6b4a33",{x:-c*2.7,y:l*2.7,rz:o,k:.7});for(let h=0;h<5;h++)e.box(1.15,.07,.06,"wood","#7a5a40",{x:-c*(1.6+h*.85)+l*.5,y:l*(1.6+h*.85)+c*.5,rz:o,r:0});e.box(1.05,3.7,.035,"weave","#fff1d8",{x:-c*3.35+l*.52,y:l*3.35+c*.52,z:.06,rz:o,r:.01})}e.lathe([[0,.5],[.22,.35],[.32,0],[.32,-.3]],"brass","#d9b06a",{rx:Math.PI/2});let n=Rn(e).uv,s=new Wt(n,this.uvM);this.geos.push(n);let r=t.r*1.12;s.position.set(t.x+Math.sin(t.yaw)*r,t.y+t.h+.5,t.z+Math.cos(t.yaw)*r),s.rotation.y=t.yaw,s.castShadow=!0,this.S.add(s),this.loose.push([{kind:"sails",spin:.5},s])}goalsUp(){let t=this.map.game;this.goals=this.lv.goals.map(e=>{let n=new We,s={};n.position.set(e.x,e.y+.38,e.z),n.rotation.y=e.k*1.3;let r=(o,l=n)=>{let c=new un(9);o(c);let h=Rn(c),u=new We;for(let f of["uv","tri"])if(h[f]){let d=new Wt(h[f],f==="uv"?this.uvM:this.triM);d.castShadow=d.receiveShadow=!0,u.add(d),this.geos.push(h[f])}return l.add(u),u},a=s.orb=new Wt(new Qe(.42,36,26),tn(new Ye({color:"#fff2cc",emissive:$a[t],emissiveIntensity:.1,roughness:.2}),"plain"));if(t===0)r(o=>{o.lathe([[.55,0],[.5,.14],[.17,.5],[.11,1.4],[.16,2.3],[.42,2.6],[.3,2.66],[0,2.66]],"brass","#d9a95c",{k:.5});for(let l=0;l<3;l++){let c=l/3*tt;o.tube([[Math.sin(c)*.1,.7,Math.cos(c)*.1],[Math.sin(c+.7)*.55,1,Math.cos(c+.7)*.55],[Math.sin(c+1.4)*.6,1.45,Math.cos(c+1.4)*.6],[Math.sin(c+2)*.3,1.6,Math.cos(c+2)*.3]],.045,"brass","#e8c070",{k:1})}}),a.position.y=3.05,s.pet=Array.from({length:9},(o,l)=>{let c=new We;c.position.y=2.62,c.rotation.y=l/9*tt,n.add(c);let h=new Qe(1,18,14,Math.PI/2-.42,.84,.25,1.75),u=h.attributes.position;h.translate(0,1,0);let f=new Wt(h,this.petM??=tn(new Ye({color:"#ffb24a",roughness:.5,side:ze,emissive:"#ff8a2a",emissiveIntensity:.1}),"plain"));return f.scale.set(.75,.85,.68),f.castShadow=!0,c.add(f),c});else if(t===1){r(l=>{for(let c of[-1,1])l.lathe([[.3,0],[.24,.3],[.15,.5],[.13,3],[.2,3.3],[0,3.5]],"lime","#f0e6d2",{x:c*1.25,k:.6}),l.torus(.16,.05,"brass","#e0bd78",{x:c*1.25,y:2.2,rx:Math.PI/2});l.tube([[-1.5,3.2,0],[-.8,3.55,0],[0,3.7,0],[.8,3.55,0],[1.5,3.2,0]],.13,"wood","#6b4a33",{k:.7,n:12})});let o=s.bell=new We;n.add(o),r(l=>{l.lathe([[0,.02],[.14,0],[.2,-.1],[.42,-.28],[.52,-.7],[.62,-1.12],[.86,-1.4],[.8,-1.42],[.55,-1.15],[.44,-.7],[0,-.3]],"brass","#dca857",{k:.5,n:56});for(let[c,h]of[[.545,-.75],[.64,-1.13]])l.torus(c,.025,"brass","#ffe09a",{y:h,rx:Math.PI/2,n:56});l.torus(.12,.035,"brass","#e8c070",{y:.1}),l.cyl(.03,.03,1,"brass","#a8854f",{y:-.9}),l.ball(.14,"brass","#c9a060",{y:-1.45,d:3})},o),a.scale.setScalar(.36),a.position.y=-1,o.add(a)}else r(o=>{for(let l=0;l<3;l++){let c=l/3*tt;o.cyl(.07,.09,3.3,"brass","#b98f55",{x:Math.sin(c)*.85,y:1.6,z:Math.cos(c)*.85,n:12,k:.6}),o.ball(.13,"brass","#ffe09a",{x:Math.sin(c)*.85,y:3.35,z:Math.cos(c)*.85,d:2})}for(let l of[.12,3.1])o.torus(.86,.085,"brass","#d9b06a",{y:l,rx:Math.PI/2,n:50});o.put(cs(.62,.14),"brass","#c99f5c",{y:.2,rx:Math.PI/2})}),s.coil=r(o=>{let l=[];for(let c=0;c<=90;c++){let h=c/90*tt*6.5;l.push([Math.cos(h)*.52,c/90*2.4,Math.sin(h)*.52])}o.tube(l,.07,"brass","#e8c480",{seg:260,n:10,k:.7})}),s.coil.position.y=.3,s.cap=r(o=>{o.put(cs(.7,.16),"brass","#e0bd78",{rx:Math.PI/2});for(let l of[-1,1])o.torus(.2,.055,"brass","#ffe09a",{x:l*.2,y:.34});o.cyl(.05,.05,.3,"brass","#ffe09a",{y:.15})}),a.position.y=1.5,a.scale.setScalar(.6);return t!==1&&n.add(a),this.S.add(n),{o:e,G:n,k:0,...s}}),this.pips=this.lv.echoes.map(e=>{let n=new Wt(new xa(.24,2),tn(new Ye({color:"#dff6ff",emissive:$a[t],emissiveIntensity:.25,roughness:.12,flatShading:!0}),"plain"));return n.position.set(e.x,e.y+1.3,e.z),n.castShadow=!0,this.S.add(n),[e,n]})}pickups(){let t=[],e=[new Qe(.13,14,12).scale(.8,1.25,.8).toNonIndexed()];for(let a=0;a<16;a++){let o=.35+a%3*.28,l=a*2.4,c=new mn(.004,.007,.34,4).translate(0,.17,0).rotateZ(-o).rotateY(l).translate(0,.15,0).toNonIndexed(),h=new Qe(.022,5,4).translate(0,.34,0).rotateZ(-o).rotateY(l).translate(0,.15,0).toNonIndexed();e.push(c,h)}let n=pi(e.map(a=>(a.deleteAttribute("uv"),a))),s=tn(new Ye({roughness:.25,emissive:"#ffffff",emissiveIntensity:1}),"seed",a=>{a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance=diffuseColor.rgb*(.85+uNight*.9+1.2*pow(1.-abs(normal.z),2.));")}),r=this.seeds=new ur(n,s,this.lv.seeds.length);r.frustumCulled=!1,r.castShadow=!0,this.lv.seeds.forEach((a,o)=>r.setColorAt(o,new mt(t_[a.crate?3:o%7===0?2:o%5===0?1:o%11===0?4:0]))),this.S.add(r),this.geos.push(n),this.patches=this.lv.patches.map((a,o)=>{let l=new We,c=new un(o+3),h=[["#4f8fd6","#fff3dc"],["#8a5fc9","#ffd27a"],["#2f9f86","#ffe27a"]][o%3];c.box(.62,.62,.06,"weave",h[0],{rz:Math.PI/4,r:.03,k:1});for(let[f,d]of[[0,.22],[.22,0],[0,-.22],[-.22,0]])c.box(.2,.2,.075,"weave",h[1],{x:f,y:d,rz:Math.PI/4,r:.03,k:1});c.torus(.55,.03,"brass","#ffe09a",{glow:.8});let u=Rn(c);return l.add(new Wt(u.uv,this.uvM)),l.children[0].castShadow=!0,this.geos.push(u.uv),l.position.set(a.x,a.y,a.z),this.S.add(l),[a,l]})}air(){let t=new Ue({transparent:!0,depthWrite:!1,side:ze,blending:as,uniforms:{uTime:Nt.uTime,uH:{value:20},uC:{value:new mt("#ffe2a8")}},vertexShader:"varying vec2 vU;varying float vF;void main(){vU=uv;vec4 p=modelViewMatrix*vec4(position,1.);vF=abs(normalize(normalMatrix*normal).z);gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec2 vU;varying float vF;uniform float uTime,uH;uniform vec3 uC;${hn}void main(){float a=vU.x*18.;float s=vn(vec2(a+vU.y*3.,vU.y*uH*.35-uTime*2.4));float t=vn(vec2(a*2.3-vU.y*2.,vU.y*uH*.7-uTime*4.));float k=smoothstep(.6,.95,s)*.35+smoothstep(.72,.97,t)*.4;gl_FragColor=vec4(uC*k*.6*smoothstep(0.,.12,vU.y)*smoothstep(1.,.55,vU.y)*(.25+.75*vF)*.55,1.);}`});this.lifts=this.lv.lifts.map(n=>{let s=new We;for(let r of[1,.62]){let a=new Wt(new mn(n.r*r*1.15,n.r*r*.8,n.h,40,1,!0),t);a.position.y=n.h/2,a.renderOrder=6,s.add(a)}return s.position.set(n.x,n.y,n.z),this.S.add(s),[n,s]});let e=this.lv.exit;if(e){let n=new Ue({transparent:!0,depthWrite:!1,side:ze,uniforms:{...Nt,uO:{value:0},uC:{value:new mt($a[this.map.game])}},vertexShader:"varying vec2 vU;varying vec3 vP;void main(){vU=uv*2.-1.;vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",fragmentShader:`varying vec2 vU;varying vec3 vP;uniform float uO;uniform vec3 uC;${qi}${hn}void main(){float r=length(vU*vec2(1.,1.)),a=atan(vU.y,vU.x);float s=fb(vec2(a*1.6+r*5.-uTime*.5,r*4.-uTime*1.1)),t=fb(vec2(a*3.2-r*7.+uTime*.7,r*6.-uTime*1.6));float w=smoothstep(uO,uO-.12,r);vec3 c=mix(uC*.5,vec3(1.6),smoothstep(.45,.85,s*.6+t*.5))+uC*1.4*smoothstep(.25,.0,abs(r-uO+.05));c+=uC*2.*pow(max(0.,1.-r),2.);gl_FragColor=vec4(c,w*(.55+.45*s));}`}),s=this.portal=new Wt(new Dn(5.2,6),n);s.position.set(e.x,e.y+3,e.z),s.rotation.y=e.yaw,s.renderOrder=6,this.S.add(s)}this.shots=Array.from({length:8},()=>{let n=new Wt(new Qe(1,28,20),new Ue({transparent:!0,depthWrite:!1,uniforms:{...Nt,uC:{value:new mt("#ff9fd0")}},vertexShader:"varying vec3 vN,vV;uniform float uTime;void main(){vec3 p=position*(1.+.05*sin(uTime*9.+position.y*5.));vec4 m=modelViewMatrix*vec4(p,1.);vV=normalize(-m.xyz);vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec3 vN,vV;uniform vec3 uC;void main(){float f=1.-abs(dot(vN,vV));vec3 c=uC*(.35+1.8*f*f)+vec3(2.)*smoothstep(.93,.97,dot(vN,normalize(vec3(-.4,.6,.7))));gl_FragColor=vec4(c,.45+.5*f);}"}));return n.visible=!1,n.renderOrder=6,this.S.add(n),n}),this.brings=Array.from({length:6},()=>{let n=new Wt(new Kn(1,.035,12,120).rotateX(Math.PI/2),new lr({color:"#ffb0e0",transparent:!0,opacity:.85,blending:as,depthWrite:!1,fog:!1}));return n.visible=!1,n.renderOrder=6,this.S.add(n),n})}mood(t,e){let{map:n}=this,s=n.look.asleep,r=n.look.awake,a=Rt(0,1,t),o=n.game,l=(p,x)=>At(s[p]??x??0,r[p]??x??0,a);Nt.uZen.value.copy(zc(s.zen,r.zen,a)),Nt.uHor.value.copy(zc(s.hor,r.hor,a)),Nt.uGnd.value.copy(zc(s.gnd,r.gnd,a));let c=o===0?1-Rt(.3,.72,t):0;Nt.uNight.value=c;let h=l("sunI");o===0&&(h*=.35+.65*Math.abs(Rt(.2,.8,t)*2-1));let u=zc(s.sun,r.sun,a);Nt.uSunCol.value.copy(u).multiplyScalar(h);let f=l("el"),d=l("az");if(Nt.uSunDir.value.set(Math.cos(f)*Math.sin(d),Math.sin(f),Math.cos(f)*Math.cos(d)),Nt.uFog.value=l("fog"),Nt.uStars.value=l("stars",0),Nt.uCloud.value=l("cloud"),Nt.uAurora.value=l("aurora",0),Nt.uAwake.value=t,Nt.uSnow.value=n.season?1-Rt(.08,.95,t):0,Nt.uIce.value=n.season?1-Rt(.4,.56,t):0,Nt.uGrow.value=n.season?Rt(.2,.95,t):o===0?At(.62,1,a):1,Nt.uLampT.value=o===0?At(1.25,.35,a):At(.75,.4,a),this.sun.color.copy(u),this.sun.intensity=h*.92,this.hemi.color.copy(Nt.uZen.value).lerp(Nt.uHor.value,.55),this.hemi.groundColor.copy(Nt.uGnd.value),this.hemi.intensity=l("hemi")*(o===0?At(.8,.62,a):.62),this.E.expo=l("expo"),this.S.environmentIntensity=o===0?At(.75,.6,a):.62,e||Math.abs(t-this.envAt)>.07||t===1&&this.envAt!==1){this.envAt=t;let p=this.env;this.env=this.pm.fromScene(this.envS,.02,.1,50),this.S.environment=this.env.texture,p&&p.dispose()}}frame(t,e,n){let{lv:s,S:r}=this,a=s.p,o=this.t+=t;Nt.uTime.value=o,Nt.uWater.value=this.waterLift??s.water,Nt.uPlayer.value.set(a.x,a.y,a.z),this.lastAwake!==s.awake&&(this.lastAwake=s.awake,this.mood(s.awake)),this.hero.update(a,t,o);for(let[b,R]of this.folk)R.root.visible=Math.hypot(b.x-a.x,b.z-a.z)<75,R.root.visible&&R.update(b,t,o);for(let[b,R]of this.foes){let I=Math.hypot(b.x-a.x,b.z-a.z),N=I<70&&!(b.dead>.5);if(R.root.visible=N,N){R.update(b,t,o);let C=I<14?1:I<30?.5:.2;R.skins.forEach((D,F)=>{D.visible=F===0||F/R.skins.length<C||C<1&&F%2===0&&F/R.skins.length<C*1.6})}}if(this.boss){let b=Math.hypot(s.boss.x-a.x,s.boss.z-a.z);this.boss.root.visible=b<130,b<130&&this.boss.update(s.boss,t,o)}this.camera(t,n,e);for(let b of this.goals){b.k=$t(b.k,b.o.lit?1:0,1.6,t);let R=b.k,I=b.o.timer>0?.5+.5*Math.sin(o*9):0;if(b.orb.material.emissiveIntensity=.15+R*3.4+I,b.pet&&b.pet.forEach((N,C)=>{N.rotation.x=At(-.14,1.12+C%2*.14,R)+Math.sin(o*1.4+C)*.025,N.children[0].material.emissiveIntensity=.12+.35*Nt.uAwake.value}),b.bell&&(b.bell.position.y=At(1.95,3.5,Rt(0,1,R)),b.bell.rotation.x=At(.35,Math.sin(o*2.6)*.42*(.35+.65*Math.max(0,1-(s.t-(b.at??=(b.o.lit,s.t)))/9)),R),b.o.lit||(b.at=null)),b.coil){let N=At(.5,1.12,R);b.coil.scale.set(1,N,1),b.coil.rotation.y=R*9+(b.o.lit?o*.4:0),b.cap.position.y=.3+2.4*N+.1,b.cap.rotation.y=b.coil.rotation.y,b.o.lit||(b.coil.position.x=b.cap.position.x=Math.sin(o*31)*.006)}b.o.lit&&Math.random()<t*7&&this.sparks.add(b.o.x+(Math.random()-.5)*3,b.o.y+.5+Math.random()*3,b.o.z+(Math.random()-.5)*3,0,.8,0,.14,1.8,$a[this.map.game],0)}for(let[b,R]of this.pips)R.position.y=b.y+1.32+Math.sin(o*2+b.x)*.08,R.rotation.y+=t*(b.on?5:.8),R.material.emissiveIntensity=b.on||b.goal.lit?3:.3;let l=this._m??=new Yt,c=this._q??=new nn,h=this._v??=new U,u=this._z??=new U,f=this._u??=new U(0,1,0);s.seeds.forEach((b,R)=>{let I=!b.got&&!(b.crate&&!b.free);h.set(b.x,(b.y??0)+Math.sin(o*2.2+b.a)*.1,b.z),c.setFromAxisAngle(f,o*1.1+b.a),u.setScalar(I?b.pull?.8:1.35:0),l.compose(h,c,u),this.seeds.setMatrixAt(R,l)}),this.seeds.instanceMatrix.needsUpdate=!0;for(let[b,R]of this.patches)R.visible=!b.got,R.rotation.y=o*1.4,R.position.y=b.y+Math.sin(o*1.8)*.12;for(let[b,R]of this.loose)if(b.kind==="sails")R.rotation.z=-o*b.spin;else if(b.kind==="gear")R.rotation.z=o*b.spin;else if(b.gone)R.visible=!1;else if(b.solid){let I=b.solid;R.position.set(I.x,I.y+I.hy,I.z)}else if(b.afloat){let I=s.field.y(b.x,b.z),N=Math.max(I+.1,s.water-.1);R.position.y=N+Math.sin(o*1.3+b.x)*.05,R.rotation.z=Math.sin(o*1.1+b.z)*.04+(N>s.water?.16:0)}for(let[b,R]of this.lifts)if(R.visible=Math.hypot(b.x-a.x,b.z-a.z)<110,R.visible&&Math.random()<t*9){let I=Math.random()*tt,N=Math.random()*b.r;this.sparks.add(b.x+Math.cos(I)*N,b.y+Math.random()*b.h*.6,b.z+Math.sin(I)*N,0,5,0,.13,1.3,"#ffe2a0",0)}this.portal&&(this.portal.material.uniforms.uO.value=s.exit.open*.98,this.portal.visible=s.exit.open>.02),this.shots.forEach((b,R)=>{let I=s.shots[R];b.visible=!!I,I&&(b.position.set(I.x,I.y,I.z),b.scale.setScalar(I.r),b.material.uniforms.uC.value.set(I.back?"#ffe28a":"#ff8fc8"),Math.random()<t*24&&this.sparks.add(I.x,I.y,I.z,0,0,0,.16,.5,I.back?"#ffe28a":"#ff9fd0",0))});let d=s.boss?.rings||[];this.brings.forEach((b,R)=>{let I=d[R];b.visible=!!I,I&&(b.position.set(I.x,I.y+.28,I.z),b.scale.set(I.r,5,I.r),b.material.opacity=.9*Qt((s.boss.arena+5-I.r)/8))}),this.trail(a,t,o),this.sparks.step(t),this.sparks.m.uniforms.uPx.value=e.h*.9,this.rings.step(t);let p=Nt.uSunDir.value,x=this.sr*2/e.q.shadow,m=this._f??=new U;e.cam.getWorldDirection(m),m.y=0,m.normalize().multiplyScalar(26).add(e.cam.position),m.y=a.y;let g=this._r??=new U,v=this._p??=new U;g.crossVectors(f,p).normalize(),v.crossVectors(p,g);let M=Math.round(m.dot(g)/x)*x,_=Math.round(m.dot(v)/x)*x,E=m.dot(p);this.sun.target.position.set(0,0,0).addScaledVector(g,M).addScaledVector(v,_).addScaledVector(p,E),this.sun.position.copy(this.sun.target.position).addScaledVector(p,160),this.sun.target.updateMatrixWorld();let S=Nt.uNight.value,y=this.pts[0];y.position.set(a.x-Math.sin(a.yaw)*1.1,a.y+2.7,a.z-Math.cos(a.yaw)*1.1),y.intensity=(this.map.game===0?1+13*S:1)+(a.chime>0?22:0),this.pts.length>1&&(this.lt=(this.lt||0)-t)<0&&(this.lt=.3,this.near=[...this.lamps,...s.goals.filter(b=>b.lit).map(b=>[b.x,b.y+3.2,b.z,$a[this.map.game]])].sort((b,R)=>(b[0]-a.x)**2+(b[2]-a.z)**2-(R[0]-a.x)**2-(R[2]-a.z)**2));for(let b=1;b<this.pts.length;b++){let R=this.near?.[b-1],I=this.pts[b];if(!R){I.intensity=0;continue}I.userData.k!==R?(I.intensity=$t(I.intensity,0,12,t),I.intensity<.3&&(I.userData.k=R,I.position.set(R[0],R[1],R[2]),I.color.set(R[3]))):I.intensity=$t(I.intensity,Nt.uLampT.value*(this.map.game===0?5+13*S:7),5,t)}let w=e.cam.position.x,P=e.cam.position.z;this.land.userData.lod(w,P,e.q.far?1:.7);for(let b of this.small||[])b.visible=Math.hypot(b.userData.near.x-w,b.userData.near.z-P)<(e.q.far?150:95);e.under.value=e.cam.position.y<s.water-.05&&Nt.uIce.value<.5?1:0,e.hurt.value=$t(e.hurt.value,a.hurt>1.2?1:0,6,t)}trail(t,e,n){let s=this.sparks,r=Math.random,a=this.map;t.grounded&&t.speed>5&&r()<e*(t.rolling?40:13)&&s.add(t.x+(r()-.5)*.4,t.y+.1,t.z+(r()-.5)*.4,r()-.5,.8+r(),r()-.5,t.rolling?.7:.42,.6,Nt.uSnow.value>.5?"#ffffff":a.look.tint[4],1),t.swim&&t.speed>1&&r()<e*30&&s.add(t.x+(r()-.5)*.6,t.y+.8,t.z+(r()-.5)*.6,(r()-.5)*2,1.6*r(),(r()-.5)*2,.1,.5,"#dffbff",3,7),t.gliding&&r()<e*16&&s.add(t.x-Math.sin(t.yaw)*.8,t.y+.5,t.z-Math.cos(t.yaw)*.8,0,0,0,.13,.8,"#ffe2a0",0);let o=this.E.cam.position;if(r()<e*16){let l=r()*tt,c=5+r()*17,h=o.x+Math.cos(l)*c,u=o.z+Math.sin(l)*c,f=o.y+r()*8-1;if(Nt.uSnow.value>.12)for(let d=0;d<5;d++)s.add(h+r()*6,f+3+r()*5,u+r()*6,.8,-1.5,.4,.075,4.5,"#ffffff",3,0,0);else a.look.leaf?.blossom&&Nt.uGrow.value>.5?s.add(h,f+2,u,.7,-.6,.4,.13,5,"#ffc0d4",2,0,0):Nt.uNight.value>.4?s.add(h,f,u,(r()-.5)*.5,.2,(r()-.5)*.5,.1,3.5,a.look.ember?"#ff9a4d":"#d8ff8a",0,0,0):a.look.ember?s.add(h,f,u,.3,.9,.2,.08,3,"#ff9a4d",0,0,0):s.add(h,f,u,.3,.05,.2,.05,4,"#fff2c8",0,0,0)}}camera(t,e,n){let s=this.cam,{lv:r}=this,a=r.p;s.yaw-=e.lx,s.pitch=Qt(s.pitch+e.ly,-.35,1.15),s.idle=e.lx||e.ly?0:s.idle+t;let o=Math.hypot(a.vx,a.vz);if(s.idle>(e.touch?.3:1.1)&&o>3&&!e.still){let E=(a.yaw-s.yaw)%tt;E>Math.PI&&(E-=tt),E<-Math.PI&&(E+=tt);let S=Math.abs(E)>2.4?.12:1;s.yaw+=E*(1-Math.exp(-(a.gliding?1.5:1)*S*t)),s.pitch=$t(s.pitch,a.gliding?.4:.27,.7,t)}let l=r.boss&&!["asleep","calm"].includes(r.boss.st),c=l?9.8:a.gliding?8:a.rolling?7.4:6.2;if(s.d=$t(s.d,c,2.2,t),l&&s.idle>.5){let S=(Math.atan2(r.boss.x-a.x,r.boss.z-a.z)-s.yaw)%tt;S>Math.PI&&(S-=tt),S<-Math.PI&&(S+=tt),s.yaw+=S*(1-Math.exp(-1.8*t))}s.tx=$t(s.tx,a.x,16,t),s.tz=$t(s.tz,a.z,16,t),s.ty=$t(s.ty,a.y+1.25+(l?.8:0),a.grounded?9:13,t);let h=Math.cos(s.pitch),u=-Math.sin(s.yaw)*h,f=Math.sin(s.pitch),d=-Math.cos(s.yaw)*h,p=s.d;for(let E=.8;E<s.d+.3;E+=.3){let S=s.tx+u*E,y=s.ty+f*E,w=s.tz+d*E;if(r.field.y(S,w)>y-.32||r.solids.blocked(S,y,w)){p=Math.max(1.1,E-.45);break}}s.k=p<(s.k??p)?$t(s.k??p,p,26,t):$t(s.k??p,p,3.5,t),this.shake&&(this.shake=Math.max(0,this.shake-t*1.7));let x=(this.shake||0)**2*.35,m=this.t,g=s.tx+u*s.k,v=s.ty+f*s.k,M=s.tz+d*s.k;if(r.water>v-.3&&r.water<v+.3?v=r.water+.32:v+=0,n.cam.position.set(g+Math.sin(m*61)*x,v+Math.sin(m*47)*x,M+Math.sin(m*53)*x),n.cam.lookAt(s.tx,s.ty+.18,s.tz),this.shot){let E=this.shot;n.cam.position.set(...E.p),n.cam.lookAt(...E.l)}let _=$t(n.cam.fov,58+(a.rolling?9:0)+(a.gliding?5:0),5,t);Math.abs(_-n.cam.fov)>.01&&(n.cam.fov=_,n.cam.updateProjectionMatrix())}dispose(){this.geos.forEach(t=>t.dispose()),this.ftex.forEach(t=>t.dispose()),this.env?.dispose(),this.pm.dispose(),this.sun.shadow.map?.dispose(),this.S.traverse(t=>{t.isInstancedMesh&&t.dispose(),t.isSkinnedMesh&&t.skeleton.dispose()}),this.S.clear()}};var fn=Math.PI,us=Math.PI/2,LS=-Math.PI/2,ks=(i,t,e,n,s,r,a)=>a*(1-Rt(s,s+r,Math.hypot(i-e,t-n)));var Za=(i,t,e=.78)=>{let n=i/t,s=Math.floor(n),r=n-s;return(s+Rt(e,1,r))*t+r*t*.06};function Wn(i,t,e,n,s,r={}){for(let a=0;a<n;a++){let o=(r.a??0)+a/n*tt,l=s+i.R.range(-1,2),c=t+Math.sin(o)*l,h=e+Math.cos(o)*l;if((r.skip||[]).includes(a)||i.f.sample(i.f.path,c,h)>.35&&!r.force)continue;let u=i.R.range(.88,1.15);i.prop("house",c,h,{yaw:o+fn+i.R.range(-.12,.12),w:(r.w||6.4)*u,d:(r.d||5.4)*u,h:(r.h||3.7)*i.R.range(.9,1.25),roof:(r.roof||3)*u,style:r.style||"cottage",clear:5})}}function Nn(i,t,e,n=3,s={}){let r=i.f.routes[t];for(let a=0;a<e;a++){let o=Qt(Math.round((a+.5)/e*(r.length-1)),1,r.length-1),l=r[o],c=r[o-1],h=Math.hypot(l[0]-c[0],l[2]-c[2])||1,u=n*(a%2?1:-1);i.prop("lamp",l[0]+(l[2]-c[2])/h*u,l[2]-(l[0]-c[0])/h*u,{style:s.style,yaw:Math.atan2(l[0]-c[0],l[2]-c[2]),clear:1})}}function Os(i,t,e,n,s){let r=Math.hypot(n-t,s-e),a=Math.max(1,Math.round(r/4)),o=Math.atan2(-(s-e),n-t);for(let l=0;l<a;l++){let c=(l+.5)/a;i.prop("fence",At(t,n,c),At(e,s,c),{yaw:o,len:r/a,clear:1})}}function ei(i,t,e=3){for(let[n,s,r]of t)i.prop("crate",n,s,{y:r,n:e,yaw:i.R()*tt,clear:1})}function zn(i,t,e={}){t.forEach(([n,s,r,a=1.5,o=1.5],l)=>{i.prop("block",n,s,{y:r,hx:a,hz:o,hy:e.hy||.35,style:e.style||"stone",yaw:e.yaw||0,move:e.move?.[l],clear:1}),e.seeds!==!1&&!e.move?.[l]&&i.seed(n,s,r+.8)})}var Fu={zen:"#0b1440",hor:"#3a4a92",gnd:"#141a38",sun:"#9fb4ff",sunI:1.25,el:.72,az:2.3,fog:.004,stars:1,cloud:.45,hemi:.85,expo:1.2},ku={zen:"#2467c8",hor:"#f6cfa6",gnd:"#6d7a58",sun:"#ffd9a0",sunI:4.4,el:.46,az:2.3,fog:.00125,stars:0,cloud:.46,hemi:1.15,expo:1},$p={id:"harbour",game:0,name:"Nightcap Harbour",line:"A fishing town that forgot how to wake up",seed:11,water:[0,0],shore:1.2,music:0,start:{x:-6,z:150,yaw:fn},height(i,t){let e=Math.atan2(t,i),n=Math.hypot(i,t)+Me(Math.cos(e)*2.2,Math.sin(e)*2.2,5)*26+He(i*.03,t*.03,3,8)*9,s=At(5.5,-14,Rt(138,186,n))+He(i*.018,t*.018,4,1)*4.5;return s=At(s,-7,1-Rt(34,62,Math.hypot((i-84)*.8,t-18)+Me(i*.05,t*.05,3)*8)),s=At(s,-8,(1-Rt(16,34,Math.abs(t-22)+Me(i*.04,3)*5))*Rt(90,120,i)),s+=ks(i,t,-92,-30,14,58,30)*(1+He(i*.05,t*.05,3,2)*.35),s+=ks(i,t,112,-92,24,13,15),s+=ks(i,t,84,20,6,9,11),s+=Rt(.35,.8,Me(i*.021,t*.021,77))*7*Rt(120,60,n)*Rt(60,90,Math.hypot(i-25,t-78)),s},pads:[{x:22,z:78,r:17,soft:9,bare:1},{x:112,z:-92,r:15,bare:.5},{x:-92,z:-30,r:11,bare:.4},{x:84,z:20,r:5,soft:4,y:3.2},{x:-40,z:-138,r:13,bare:.8,y:2.8},{x:-6,z:150,r:7,bare:.7}],paths:[{pts:[[-6,150],[-14,122],[8,100],[22,78]],w:3.4},{pts:[[22,78],[-12,62],[-44,44],[-62,12],[-108,6],[-118,-28],[-92,-30]],w:2.8},{pts:[[22,78],[20,40],[22,0],[36,-40],[70,-66],[96,-84],[112,-92]],w:3},{pts:[[36,-40],[6,-72],[-22,-108],[-40,-138]],w:3},{pts:[[-92,-30],[-74,-66],[-46,-84],[-22,-108]],w:2.4}],look:{asleep:Fu,awake:ku,tex:["turf","litter","strata","sand","cobble"],tint:["#6f9a45","#77704a","#a09a94","#e2cfa2","#b5a692"],grass:{a:"#4f7d2c",b:"#a6c553",h:.62,n:1},flowers:["#ffffff","#ffd34d","#f2799a","#8fb4ff"],water:["#3fb0b2","#0f3f63"],leaf:{oak:"#5e9a3c",birch:"#a7b944"}},build(i){let{f:t}=i;Wn(i,22,78,11,25,{a:.3,w:6.6}),Nn(i,0,6),Nn(i,1,9),Nn(i,2,9),Nn(i,3,6),i.goal(22,78,{name:"Market lamp"}),i.prop("stall",11,82,{yaw:us,cloth:"#d8574a"}),i.prop("stall",31,88,{yaw:fn*.8,cloth:"#e7b04a"}),i.prop("stall",14,68,{yaw:.6,cloth:"#4d8fae"}),i.prop("pier",44,34,{yaw:us,y:1.5,len:27,w:4}),i.prop("pier",40,6,{yaw:us,y:1.5,len:22,w:3}),i.prop("pier",60,34,{yaw:fn,y:1.5,len:12,w:2.6});for(let[e,n,s]of[[58,42,.3],[70,41,-.2],[54,0,1.2],[64,12,2.4],[102,44,.9]])i.prop("boat",e,n,{y:.15,yaw:s,s:i.R.range(1,1.5),hull:i.R.pick(["#c4503f","#3f7fa6","#e0a23f","#5f8f63"])});zn(i,[[74,32,2.2,1.3,1.3]],{style:"wood"}),i.goal(84,20,{name:"Bay islet lamp"}),i.prop("oak",87.5,23,{s:.8}),i.prop("block",70,6,{y:1.6,hx:1.8,hz:1.8,style:"wood",move:{dx:6,dz:5,w:.5}}),i.prop("tower",121,-99,{r:3.6,h:21,style:"lighthouse",stairs:1,rim:1.3}),i.goal(110,-89,{task:"echo",name:"Headland lamp",time:26,pips:[[98,-98],[116,-80],[104,-106]]}),i.ring(121,-99,t.y(121,-99)+22.2,4.1,8),i.patch(121,-103.6,t.y(121,-99)+22.6),i.prop("house",104,-76,{yaw:2.4,w:6,d:5,clear:5}),i.goal(-92,-30,{task:"guard",name:"Hilltop lamp"});for(let[e,n]of[[-86,-22],[-99,-24],[-88,-39]])i.foe("hop",e,n,{guard:3});i.prop("mill",-78,-14,{r:2.8,h:10,yaw:.8}),i.lift(-104,-44,26),i.ring(-104,-44,t.y(-104,-44)+15,2.2,6),zn(i,[[-118,-60,t.y(-104,-44)+12,2,2],[-126,-72,t.y(-104,-44)+9,2,2],[-130,-86,t.y(-104,-44)+7.5,2.4,2.4]],{style:"moss"}),i.patch(-130,-86,t.y(-104,-44)+9),i.exit(-40,-141,{yaw:0});for(let e of[-1,1])i.prop("pillar",-40+e*8,-130,{h:5});for(let[e,n]of[[-10,116],[-50,40],[30,-26],[0,-76],[60,-58],[-30,-112]])i.foe("hop",e,n);i.foe("float",4,-58),i.foe("float",-66,-70),i.foe("armor",52,-52),i.foe("armor",-22,-92),i.trail(0,.12,.8,9),i.trail(1,.1,.85,14),i.trail(2,.15,.9,14),i.trail(3,.1,.8,9),i.trail(4,.2,.8,6),i.arc(96,14,-80,72,4,10,6,2),i.line(48,34,68,34,5),ei(i,[[33,70],[34.5,71.5],[50,35.5,1.5],[16,92],[-70,14],[100,-100],[-34,-128]]),i.prop("chest",40,100,{yaw:2}),i.patch(-132,40),i.folk("tuck",14,90,{yaw:2.6,say:["Shh. The whole harbour is asleep, sun and all.","Ring your tail-chime beside a sun-lamp and it will open. Four of them should be enough to wake the morning."]}),i.folk("nettie",-84,-8,{yaw:1.5,say:["Those sleepers have curled up round the hilltop lamp.","Chime or tumble them away and the lamp will listen to you."]}),i.folk("oda",98,-82,{yaw:2,say:["Three echo stones guard this lamp.","Chime all three before they go quiet again."]}),Os(i,-30,66,-52,52),Os(i,34,26,32,-8),Os(i,2,118,18,100),i.scatter("oak",46,{gap:7,min:3}),i.scatter("birch",34,{gap:5,min:2.5}),i.scatter("boulder",60,{gap:5,slope:.5,cover:.5,min:-2,s:[.5,1.8]}),i.scatter("crag",12,{gap:14,slope:.9,steep:.22,cover:.5,min:0,s:[.6,1.1]}),i.scatter("bush",90,{gap:3,s:[.7,1.5]}),i.scatter("fern",160,{gap:1.6}),i.scatter("shroom",40,{gap:5})}},Zp={id:"blossom",game:0,name:"Thousand Blossom Steps",line:"Terraces of cherry trees, all dreaming at once",seed:23,water:[0,0],shore:1.4,music:1,start:{x:0,z:156,yaw:fn},height(i,t){let e=Math.hypot(i*1.05,t)+He(i*.02,t*.02,3,4)*26,s=Rt(150,-120,t+Math.sin(i*.025)*22)*46+He(i*.02,t*.02,3,9)*6;return s=Za(s+1,6.5,.72)+2.2,At(s,-14,Rt(150,186,e))},streams:[{pts:Array.from({length:15},(i,t)=>{let e=-132+t*20;return[34+Math.sin(e*.03)*26,e]}),w:3.4,soft:7,deep:2.6}],pads:[{x:0,z:156,r:7,bare:.7,y:3},{x:-52,z:92,r:12,bare:.7},{x:92,z:48,r:12,bare:.6},{x:-86,z:-4,r:12,bare:.6},{x:78,z:-72,r:13,bare:.6},{x:-14,z:-118,r:15,bare:.9}],paths:[{pts:[[0,156],[-10,128],[-34,108],[-52,92]],w:3.2},{pts:[[-52,92],[-22,70],[20,74],[60,64],[92,48]],w:3},{pts:[[-52,92],[-84,66],[-100,30],[-86,-4]],w:2.8},{pts:[[92,48],[112,14],[100,-30],[78,-72]],w:2.8},{pts:[[-86,-4],[-72,-48],[-46,-86],[-14,-118]],w:3},{pts:[[78,-72],[44,-104],[-14,-118]],w:3},{pts:[[-86,-4],[-40,6],[0,14],[50,12],[92,48]],w:2.4}],look:{asleep:{...Fu,zen:"#140f3c",hor:"#5a4590",sun:"#c3b4ff",az:-1.9},awake:{...ku,zen:"#3478d2",hor:"#f8c9bd",sun:"#ffdcb4",el:.56,az:-1.9},tex:["turf","litter","strata","gravel","cobble"],tint:["#7ba24e","#a98a72","#b3a396","#cdbfa8","#c0b1a4"],grass:{a:"#558334",b:"#b9cf6a",h:.5,n:.9},flowers:["#ffd7e4","#ff9fbe","#ffffff","#c9a2ff"],water:["#59c3bd","#174a70"],leaf:{blossom:"#f7a9c1",willow:"#98b955",birch:"#c9c35a"}},build(i){let{f:t}=i;[0,1,2,3,4,5,6].forEach(n=>Nn(i,n,6,2.8,{style:"paper"})),i.goal(-52,92,{name:"First step lamp"}),Wn(i,-52,92,7,19,{style:"tea",h:3.3,roof:2.6,w:7}),i.goal(92,48,{task:"guard",name:"Orchard lamp"});for(let[n,s]of[[86,56],[99,54],[90,38]])i.foe("hop",n,s,{guard:1});i.foe("armor",100,42,{guard:1}),i.goal(-86,-4,{task:"echo",name:"Echo garden lamp",time:24,pips:[[-98,6],[-76,8],[-92,-20]]}),i.goal(78,-72,{name:"Falls lamp"}),i.prop("tower",92,-84,{r:3.4,h:15,style:"pagoda",stairs:1,rim:1.4}),i.ring(92,-84,t.y(92,-84)+16.2,3.8,8),i.patch(92,-84,t.y(92,-84)+16.5);for(let[n,s,r,a]of[[43,69,69,60.5],[32,13,58,12.5],[43,-104.5,15,-112]]){let o=t.y(n,s)+.12,l=t.y(r,a)+.12;i.prop("bridge",n,s,{x1:r,z1:a,y:o,y1:l,sag:-1.3,w:3.2,style:"red",clear:3}),i.arc(At(n,r,.25),At(o,l,.25)+1.8,At(s,a,.25),At(n,r,.75),At(o,l,.75)+1.8,At(s,a,.75),4,.6)}i.lift(-20,34,24),i.ring(-20,34,t.y(-20,34)+12,2.2,6);let e=t.y(-20,34)+14;zn(i,[[-2,34,e,2,2],[10,26,e+1.4,1.7,1.7],[22,34,e+2.8,1.7,1.7],[30,46,e+3.6,2.4,2.4]],{style:"wood"}),i.patch(30,46,e+5.2),i.prop("cap",-110,44),i.arc(-110,t.y(-110,44)+5,44,-112,t.y(-110,44)+5,30,5,3),i.prop("arch",-10,-100,{w:7,h:6.5,style:"red",yaw:-.35}),i.prop("arch",0,142,{w:6.4,h:6,style:"red",yaw:.3}),i.exit(-14,-121,{yaw:0});for(let[n,s]of[[-20,112],[40,68],[-92,50],[106,-6],[-60,-62],[30,-108],[10,14]])i.foe("hop",n,s);i.foe("float",-40,8),i.foe("float",108,24),i.foe("float",-36,-96),i.foe("armor",-78,-34),i.foe("armor",60,-90),[[0,.1,.85,7],[1,.12,.4,6],[1,.66,.9,5],[2,.15,.85,9],[3,.15,.85,9],[4,.15,.85,9],[5,.15,.4,4],[6,.15,.35,4]].forEach(n=>i.trail(...n)),ei(i,[[-40,98],[-62,84],[100,56],[-96,-12],[88,-62],[-24,-110],[0,-112]]),i.prop("chest",-120,10,{}),i.patch(124,60),i.folk("nettie",-44,100,{yaw:3.6,say:["Every tree here blossoms the moment it sees daylight.","Climb the steps. Hold jump to spread your kite and float between them."]}),i.folk("fitch",84,40,{yaw:.6,say:["Armoured beetles shrug off a chime.","Tumble straight into them instead."]}),i.folk("oda",70,-64,{yaw:2.2,say:["The warm wind by the stream lifts anyone with a kite.","Glide into it and hold on."]}),i.scatter("blossom",120,{gap:5.5,s:[.8,1.4]}),i.scatter("willow",12,{gap:12,max:14}),i.scatter("birch",24,{gap:6}),i.scatter("boulder",70,{gap:4,slope:.6,cover:.4,s:[.5,1.6]}),i.scatter("bush",90,{gap:3}),i.scatter("fern",120,{gap:1.8})}},Kp={id:"ember",game:0,name:"Ember Hollow",line:"Where the sun went to lie down",seed:37,water:[0,0],shore:1.2,music:2,start:{x:0,z:158,yaw:fn},height(i,t){let e=Math.hypot(i,t)+He(i*.022,t*.022,3,6)*22,n=6+He(i*.02,t*.02,4,2)*5,s=Math.abs(e-112);n+=(1-Rt(6,30,s))*(18+Rr(i*.03,t*.03,3,4)*22),n-=(1-Rt(20,74,e))*5;let[r,a,o]=Us(i*.085,t*.085,3),l=Rt(.1,.5,Me(i*.02,t*.02,41));return n+=l*(Math.floor(o*5)*1.5)*Rt(.02,.09,a-r),At(n,-14,Rt(146,184,e))},pads:[{x:0,z:158,r:7,bare:.7,y:3},{x:0,z:74,r:10,bare:.6},{x:-76,z:14,r:11,bare:.6},{x:78,z:10,r:11,bare:.6},{x:0,z:-122,r:11,bare:.6,y:24},{x:0,z:-34,r:27,soft:12,bare:.9,y:3}],paths:[{pts:[[0,158],[4,134],[-6,108],[0,74]],w:3.6,soft:12},{pts:[[0,74],[-34,62],[-62,42],[-76,14]],w:3},{pts:[[0,74],[36,62],[64,40],[78,10]],w:3},{pts:[[-76,14],[-86,-24],[-74,-66],[-42,-104],[0,-122]],w:3,soft:11},{pts:[[78,10],[86,-30],[70,-70],[38,-108],[0,-122]],w:3,soft:11},{pts:[[0,74],[0,40],[0,-8]],w:3.4}],look:{asleep:{...Fu,zen:"#180e2c",hor:"#70384f",gnd:"#2a1420",sun:"#ffb48c",sunI:1.3,fog:.0046,az:.7},awake:{...ku,zen:"#3273c4",hor:"#f6b982",sun:"#ffcf8e",sunI:4.6,az:.7,el:.5},tex:["turf","litter","basalt","gravel","cobble"],tint:["#7d9450","#8f6a4e","#7b7078","#8d8079","#a08d80"],grass:{a:"#5c7434",b:"#d2b65a",h:.55,n:.75},flowers:["#ff9a4d","#ffd05c","#ff6f61","#fff0c9"],water:["#3a97a0","#122f4d"],leaf:{oak:"#d98a35",birch:"#e8b844"},ember:1},build(i){let{f:t}=i;[0,1,2,3,4].forEach(n=>Nn(i,n,7,3)),i.goal(0,74,{name:"Crossroads lamp"}),i.goal(-76,14,{task:"guard",name:"Column lamp"});for(let[n,s]of[[-70,22],[-84,20]])i.foe("hop",n,s,{guard:1});i.foe("armor",-78,4,{guard:1}),i.goal(78,10,{task:"echo",name:"Echo vents lamp",time:24,pips:[[90,18],[68,20],[86,-4]]}),i.goal(0,-122,{name:"Rim lamp"}),i.lift(-22,96,30,{v:10});let e=t.y(-22,96)+18;i.ring(-22,96,e-3,2.2,6),zn(i,[[-36,90,e,2,2],[-48,84,e+1,1.8,1.8],[-60,80,e+2.4,2.4,2.4]],{style:"basalt"}),i.patch(-60,80,e+4),i.lift(46,24,26),i.ring(46,24,t.y(46,24)+14,2.2,6),i.lift(-44,18,22),i.arc(-44,t.y(-44,18)+16,18,-14,9,4,6,1),i.prop("cap",96,-30),i.prop("cap",-96,-30),i.arc(96,t.y(96,-30)+6,-30,104,t.y(104,-44)+6,-44,5,3),i.arc(-96,t.y(-96,-30)+6,-30,-104,t.y(-104,-44)+6,-44,5,3);for(let n=0;n<14;n++){let s=n/14*tt+.22,r=Math.sin(s)*29,a=-34+Math.cos(s)*29;(Math.abs(r)>5||a<-34)&&i.prop("column",r,a,{h:i.R.range(3,7),r:1.7,clear:2})}i.boss("yawn",0,-34,{r:3.3,arena:25,face:fn,moves:["slam","spit","slam"]}),i.exit(0,-56,{yaw:0});for(let[n,s]of[[-4,120],[-30,62],[50,52],[-88,-40],[84,-50],[-30,-112]])i.foe("hop",n,s);i.foe("float",20,56),i.foe("float",-66,-80),i.foe("float",60,-86),i.foe("armor",34,-112),i.foe("armor",-60,48),[[0,.1,.85,9],[1,.15,.85,7],[2,.15,.85,7],[3,.1,.9,13],[4,.1,.9,13],[5,.15,.7,5]].forEach(n=>i.trail(...n)),ei(i,[[8,80],[-9,78],[-84,8],[88,2],[10,-126],[-10,-118]]),i.prop("chest",118,-96,{y:void 0}),i.patch(0,-136,t.y(0,-130)+2),i.patch(-126,60),i.folk("tuck",7,68,{yaw:3.6,say:["The sun crawled in here for a nap and Grandfather Yawn tucked it in.","Light four lamps round the crater, then go down and wake him kindly."]}),i.folk("fitch",-10,-114,{yaw:1,say:["Yawn is huge, but he is only sleepy.","Hop his sound rings, chime his bubbles back at him, and ring your bell when he goes dizzy."]}),i.scatter("column",70,{gap:3,slope:.7,cover:.5,o:{h:3.4,r:1.3}}),i.scatter("oak",40,{gap:7}),i.scatter("birch",26,{gap:6}),i.scatter("boulder",70,{gap:4,slope:.7,cover:.4,s:[.5,1.9]}),i.scatter("crag",16,{gap:12,slope:.9,steep:.2,cover:.4}),i.scatter("shroom",90,{gap:3,s:[.8,2.4]}),i.scatter("fern",120,{gap:2}),i.scatter("bush",50,{gap:4})}};var Ou={zen:"#4d7f97",hor:"#bcd3cf",gnd:"#50706c",sun:"#e6f0e4",sunI:2,el:.75,az:.9,fog:.003,stars:0,cloud:.85,hemi:1.25,expo:1},Bu={zen:"#1f79d6",hor:"#c9ecf2",gnd:"#7d8f70",sun:"#ffe9c0",sunI:3.7,el:.66,az:.9,fog:.0011,stars:0,cloud:.44,hemi:.95,expo:.86},Jp={id:"market",game:1,name:"Saltmarket",line:"A canal town up to its windows in sea",seed:41,water:[6.2,-.35],shore:6.9,music:3,start:{x:0,z:152,yaw:fn},height(i,t){let e=Math.max(Math.abs(i)*.92,Math.abs(t))*.6+Math.hypot(i,t)*.4+He(i*.025,t*.025,3,3)*16,n=8.6+He(i*.03,t*.03,3,7)*1.2,s=Math.abs(i+34+Math.sin(t*.025)*12),r=Math.abs(i-44-Math.sin(t*.03+1)*10),a=Math.abs(t-34-Math.sin(i*.03)*9),o=Math.abs(t+52-Math.sin(i*.028+2)*9),l=Math.min(s,r,a,o);return n-=(1-Rt(6,12,l))*9.4,n+=ks(i,t,-100,-100,16,24,15)+ks(i,t,108,84,12,22,9),At(n,-12,Rt(134,178,e))},pads:[{x:0,z:152,r:8,bare:.8,y:7.6},{x:4,z:78,r:17,bare:1,y:8.4},{x:-86,z:78,r:13,bare:.9,y:8.4},{x:96,z:-8,r:14,bare:.9,y:8.4},{x:-100,z:-100,r:13,bare:.8},{x:4,z:-10,r:22,bare:1,y:8.4},{x:14,z:-112,r:15,bare:.9,y:8.4}],paths:[{pts:[[0,152],[6,120],[4,78]],w:4},{pts:[[4,78],[-14,76]],w:3.4},{pts:[[-86,78],[-56,78]],w:3.4},{pts:[[4,78],[4,54]],w:3.4},{pts:[[4,14],[12,2],[14,-10],[12,-22],[4,-32]],w:3.6},{pts:[[4,-76],[14,-112]],w:3.4},{pts:[[14,-10],[26,-10]],w:3.4},{pts:[[68,-10],[96,-8]],w:3.4},{pts:[[14,-112],[-26,-116],[-66,-112],[-100,-100]],w:3,min:7.4}],look:{asleep:Ou,awake:Bu,tex:["turf","litter","lime","sand","cobble"],tint:["#86a857","#9a8a6a","#b3a588","#cbb486","#b8a88c"],sea:1,grass:{a:"#5e8a35",b:"#c2cc6d",h:.45,n:.7},flowers:["#ffffff","#ffb347","#ff7f6b","#ffe27a"],water:["#48c2b8","#0d4c74"],leaf:{palm:"#5d9c3f",oak:"#6d9c45"}},build(i){let{f:t}=i,e=8.4;Wn(i,4,78,10,25,{style:"salt",a:.32,w:7,d:6,h:5.4,roof:2.4}),Wn(i,-86,78,8,20,{style:"salt",a:.2,w:6.4,d:6,h:6.2,roof:2.2}),Wn(i,96,-8,8,21,{style:"salt",a:.4,w:6.6,d:6,h:5.8,roof:2.2}),Wn(i,4,-10,9,28,{style:"salt",a:.35,w:6,d:5.6,h:7,roof:2.2,skip:[2,6,7]}),Wn(i,14,-112,7,21,{style:"salt",a:.25,w:6.6,d:6,h:5.4});let n=(a,o,l,c)=>{i.prop("bridge",a,o,{x1:l,z1:c,y:e+.1,y1:e+.1,sag:-2,w:3.6,style:"stone"}),i.arc(a+(l-a)*.2,e+1.8,o+(c-o)*.2,a+(l-a)*.8,e+1.8,o+(c-o)*.8,4,1.2)};n(-14,76,-56,78),n(4,54,4,14),n(26,-10,68,-10),n(4,-32,4,-76),i.goal(4,78,{name:"Fishmarket bell"}),i.goal(-86,78,{task:"guard",name:"Ropewalk bell"});for(let[a,o]of[[-78,72],[-92,86],[-80,86]])i.foe("hop",a,o,{guard:1});i.goal(96,-8,{task:"echo",name:"Saltpan bell",time:24,pips:[[86,2],[106,-2],[98,-18]]}),i.goal(-100,-100,{name:"Hill bell"}),i.prop("tower",4,-10,{r:4,h:24,style:"belltower",stairs:1,rim:1.4}),i.ring(4,-10,e+25.2,4.6,10),i.patch(4,-4.7,e+25.8),i.exit(14,-116,{yaw:0});for(let[a,o,l]of[[-34,40,.4],[44,36,1.2],[-30,-50,2],[46,-52,.2],[-36,100,1.4]])i.prop("ribs",a,o,{yaw:l,style:"wood",h:5,clear:4});i.line(-34,62,-28,42,6),i.line(42,60,50,34,6),i.line(-40,-44,-10,-50,7),i.line(30,-52,54,-50,6),i.line(-32,8,-40,-20,6),i.patch(-34,34),i.prop("chest",46,34,{}),i.prop("chest",-28,-54,{}),i.prop("cap",22-6,104+6,{}),zn(i,[[26,106,e+9,1.8,1.8],[36,100,e+10,1.6,1.6],[42,90,e+11,1.6,1.6]],{style:"wood"}),i.prop("block",52,80,{y:e+11,hx:1.8,hz:1.8,style:"wood",move:{dx:6,dz:-5,w:.5}}),zn(i,[[66,66,e+12,2.6,2.6]],{style:"wood"}),i.patch(66,66,e+13.6),i.lift(-58,-96,24,{}),i.ring(-58,-96,t.y(-58,-96)+13,2.2,6);for(let[a,o,l]of[[-34,62,.4],[44,8,.1],[-44,-14,.3],[40,-78,2.8],[-22,30,1.4]])i.prop("boat",a,o,{y:6.3,yaw:l,s:1.3,hull:i.R.pick(["#d5563f","#2f7fa3","#e9b344"]),afloat:1});for(let[a,o,l]of[[-4,68,"#e2654a"],[13,88,"#3e90a8"],[-78,90,"#efbb4c"],[104,2,"#d9708a"],[22,-104,"#59a27c"]])i.prop("stall",a,o,{yaw:i.R()*tt,cloth:l});[0,8].forEach(a=>Nn(i,a,6,3.4,{style:"iron"}));for(let[a,o]of[[-8,84],[16,72],[12,0],[-6,-20],[88,4],[-94,70]])i.prop("lamp",a,o,{style:"iron"});for(let[a,o]of[[8,112],[-4,20],[22,-18],[-40,-112],[80,-14],[10,-86]])i.foe("hop",a,o);i.foe("armor",12,60),i.foe("armor",-72,-108),i.foe("armor",90,8),i.foe("float",34,-6,{y:e+1}),i.foe("float",-38,78,{y:e+1}),i.foe("float",4,-56,{y:e+1}),[[0,.1,.8,8],[4,.1,.3,3],[5,.2,.8,5],[8,.1,.9,12]].forEach(a=>i.trail(...a)),ei(i,[[10,90],[-2,90],[-96,82],[104,-14],[20,-120],[-108,-92]]),i.folk("fitch",-6,92,{yaw:2.7,say:["The tide came up one night and never went home.","Each bell you ring pulls the sea down a little. Look in the canals once it drops."]}),i.folk("oda",96,6,{yaw:3.1,say:["You can swim, you know. That bulb of yours floats.","Chime the three echo stones round this square, quickly now."]}),i.folk("tuck",12,-20,{yaw:5.6,say:["The clock tower has steps all the way round.","From the top you can glide nearly anywhere in town."]}),i.scatter("palm",70,{gap:5,min:7,cover:.8}),i.scatter("oak",16,{gap:8,min:7.6}),i.scatter("bush",90,{gap:3,min:7.2}),i.scatter("boulder",70,{gap:4,min:-8,max:7,slope:.8,cover:.3,s:[.4,1.5]}),i.scatter("coral",150,{gap:2.5,min:-6,max:4.5,slope:.6,cover:.3,s:[.6,1.8]}),i.scatter("kelp",120,{gap:2,min:-8,max:2.5,slope:.7,cover:.3}),i.scatter("fern",50,{gap:2,min:7.4})}},jp={id:"nave",game:1,name:"Coral Nave",line:"A reef that grew into a cathedral",seed:53,water:[9,-2],shore:9.6,music:4,start:{x:-8,z:154,yaw:fn},height(i,t){let e=Math.hypot(i,t)+He(i*.022,t*.022,3,8)*24,n=1.5+He(i*.022,t*.022,4,5)*5;n+=Rt(.18,.5,Me(i*.016,t*.016,12))*12;for(let[s,r,a,o]of[[-8,146,16,11],[-84,74,18,12],[86,60,18,12],[-78,-58,18,14],[84,-66,18,14],[0,-120,22,12],[0,14,20,12]])n=Math.max(n,At(-6,o,1-Rt(a,a+17,Math.hypot(i-s,t-r)+Me(i*.08,t*.08,6)*4)));return At(n,-14,Rt(150,186,e))},pads:[{x:-8,z:154,r:7,bare:.6,y:11},{x:-84,z:74,r:12,bare:.6},{x:86,z:60,r:12,bare:.6},{x:-78,z:-58,r:12,bare:.6},{x:84,z:-66,r:12,bare:.6},{x:0,z:-120,r:14,bare:.8},{x:0,z:14,r:13,bare:.7}],paths:[{pts:[[-8,154],[-6,118],[0,60],[0,14]],w:3.6},{pts:[[0,14],[-44,40],[-84,74]],w:3.2},{pts:[[0,14],[46,30],[86,60]],w:3.2},{pts:[[0,14],[-40,-28],[-78,-58]],w:3.2},{pts:[[0,14],[46,-32],[84,-66]],w:3.2},{pts:[[0,14],[6,-56],[0,-120]],w:3.6}],look:{asleep:{...Ou,zen:"#3d6f8f",hor:"#a9cfd4",az:-.8},awake:{...Bu,zen:"#2a86d8",hor:"#ffe3cf",sun:"#fff0d2",az:-.8,el:.7},tex:["turf","reef","reef","sand","lime"],tint:["#8fae62","#c9806c","#c9836f","#d3b98a","#c9b392"],sea:1,grass:{a:"#5f9150",b:"#c8cf7a",h:.42,n:.7},flowers:["#ff9fae","#ffffff","#ffc561","#a6e0ff"],water:["#54d0c3","#0f4f80"],leaf:{palm:"#67a548"}},build(i){let{f:t}=i;for(let n=0;n<9;n++){let s=122-n*26,r=Math.sin(n*.9)*4;i.prop("arch",r,s,{w:13,h:11+n%2*2,t:2,style:"coral",yaw:Math.sin(n)*.15,clear:3})}for(let[n,s,r]of[[-46,44,.9],[48,32,-.7],[-42,-30,-.8],[48,-34,.8],[-104,10,.1],[106,0,.1]])i.prop("arch",n,s,{w:11,h:10,t:1.8,style:"coral",yaw:r,clear:3});i.goal(-84,74,{name:"Choir bell"}),i.goal(86,60,{task:"guard",name:"Font bell"});for(let[n,s]of[[92,68],[78,66]])i.foe("float",n,s,{guard:1});i.foe("armor",88,50,{guard:1}),i.goal(-78,-58,{task:"echo",name:"Transept bell",time:26,pips:[[-88,-50],[-68,-52],[-80,-70]]}),i.goal(84,-66,{name:"Spire bell"}),i.prop("tower",97,-78,{r:3.4,h:20,style:"shell",stairs:1,rim:1.4}),i.ring(97,-78,t.y(97,-78)+21.2,3.9,8),i.patch(97,-78,t.y(97,-78)+21.6),i.lift(14,26,30,{v:10});let e=t.y(14,26)+17;i.ring(14,26,e-3,2.2,6),zn(i,[[28,18,e,2,2],[40,8,e+1.5,1.8,1.8],[48,-8,e+3,1.8,1.8],[52,-24,e+4,2.4,2.4]],{style:"coral"}),i.patch(52,-24,e+5.6),i.prop("cap",-20,40,{bounce:21}),i.prop("cap",36,44,{bounce:21}),i.prop("cap",-60,-36,{bounce:21}),i.arc(-20,t.y(-20,40)+7,40,-32,t.y(-30,52)+7,52,5,3);for(let[n,s]of[[-40,96],[44,92],[-112,26],[116,22],[-30,-84],[38,-96],[-110,-16]])i.ring(n,s,t.y(n,s)+.8,3,5);i.patch(-112,26),i.prop("chest",116,22,{}),i.prop("chest",-30,-84,{}),i.prop("chest",44,92,{});for(let[n,s,r]of[[-60,100,.7],[66,100,2.4],[30,-72,1]])i.prop("ribs",n,s,{yaw:r,style:"bone",h:7,clear:5});i.prop("block",-30,116,{y:9.6,hx:2,hz:2,style:"coral",move:{dx:8,dz:-8,w:.4}}),i.prop("block",56,82,{y:10.4,hx:2,hz:2,style:"coral",move:{dx:8,dz:3,w:.45}}),i.exit(0,-124,{yaw:0}),[0,1,2,3,4,5].forEach(n=>Nn(i,n,5,3.4,{style:"shell"}));for(let[n,s]of[[-10,104],[-30,32],[30,24],[-30,-18],[36,-24],[8,-80]])i.foe("hop",n,s);i.foe("float",-60,56),i.foe("float",60,-46),i.foe("float",0,-50),i.foe("armor",6,80),i.foe("armor",-56,-44),i.foe("armor",4,-96),[[0,.1,.85,10],[1,.15,.85,7],[2,.15,.85,7],[3,.15,.85,7],[4,.15,.85,7],[5,.1,.85,10]].forEach(n=>i.trail(...n)),ei(i,[[-92,80],[94,54],[-86,-64],[76,-72],[8,-126],[-8,22]]),i.folk("nettie",-14,146,{yaw:2.8,say:["All this used to be open air. The coral grew in while the bells were quiet.","Swim across if you must. The way gets drier with every bell."]}),i.folk("fitch",78,52,{yaw:.8,say:["Puff jellies blow slow bubbles.","Time your chime and the bubble goes straight back."]}),i.scatter("coral",330,{gap:2.2,min:-9,max:9,slope:.6,cover:.5,s:[.7,2.8]}),i.scatter("kelp",230,{gap:1.8,min:-9,max:4,slope:.7,cover:.5,s:[.8,1.8]}),i.scatter("palm",44,{gap:5,min:9.8,cover:.8}),i.scatter("boulder",80,{gap:4,min:-10,slope:.8,cover:.4,s:[.5,2]}),i.scatter("crag",26,{gap:10,min:-8,slope:.8,cover:.6,s:[.6,1.3]}),i.scatter("bush",50,{gap:3,min:9.8})}},Qp={id:"moonpool",game:1,name:"Moonpool Stairs",line:"White terraces, and something large in the deepest pool",seed:67,water:[7,.5],shore:7.6,music:5,start:{x:0,z:158,yaw:fn},height(i,t){let e=Math.hypot(i,t)+He(i*.02,t*.02,3,2)*24,n=Rt(110,-130,t)*34+9+He(i*.018,t*.018,3,6)*5,s=n,r=Us(i*.034+Me(i*.02,t*.02,1)*.4,t*.034,9),a=Math.round((n+r[2]*5)/3.4)*3.4;return s=At(n,a-.3+(1-Rt(.02,.1,r[1]-r[0]))*.9,.92),s=At(s,6,1-Rt(30,56,Math.hypot(i,t+20))),At(s,-12,Rt(146,182,e))},pads:[{x:0,z:158,r:7,bare:.7,y:8.4},{x:0,z:92,r:13,bare:.7,y:11},{x:-92,z:30,r:12,bare:.7},{x:94,z:22,r:12,bare:.7},{x:0,z:-128,r:12,bare:.7},{x:0,z:-20,r:29,soft:14,bare:.7,y:7.9}],paths:[{pts:[[0,158],[-8,130],[0,92]],w:3.6},{pts:[[0,92],[-40,82],[-76,60],[-92,30]],w:3},{pts:[[0,92],[42,80],[78,56],[94,22]],w:3},{pts:[[-92,30],[-98,-24],[-78,-76],[-42,-112],[0,-128]],w:3},{pts:[[94,22],[100,-28],[80,-78],[42,-114],[0,-128]],w:3},{pts:[[0,92],[0,50],[0,6]],w:3.4}],look:{asleep:{...Ou,zen:"#2f4f86",hor:"#93a8d0",sun:"#cfdcff",sunI:1.7,az:2.6,stars:.5},awake:{...Bu,zen:"#2b7fd6",hor:"#d9f0ee",az:2.6,el:.72},tex:["turf","lime","lime","lime","lime"],tint:["#83ab58","#cfc4ab","#d6ccb6","#cdbd9c","#c2b498"],sea:1,pools:1,grass:{a:"#4f8a49",b:"#b7d27b",h:.5,n:.7},flowers:["#a9d7ff","#ffffff","#d5b4ff","#fff1a6"],water:["#66d9d4","#1a5f94"],leaf:{willow:"#8ebb5a",palm:"#5f9f47"}},build(i){let{f:t}=i;[0,1,2,3,4].forEach(n=>Nn(i,n,6,3,{style:"shell"})),i.goal(0,92,{name:"Landing bell"}),i.goal(-92,30,{task:"echo",name:"West pool bell",time:26,pips:[[-104,36],[-82,38],[-98,16]]}),i.goal(94,22,{task:"guard",name:"East pool bell"});for(let[n,s]of[[102,28],[86,30],[96,10]])i.foe("hop",n,s,{guard:2});i.foe("float",88,14,{guard:2}),i.goal(0,-128,{name:"Summit bell"});for(let n=0;n<12;n++){let s=n/12*tt+.26;i.prop("pillar",Math.sin(s)*31,-20+Math.cos(s)*31,{h:i.R.range(4,9),r:.9,style:"lime",broken:n%3===0})}for(let[n,s,r]of[[-60,72,.6],[66,66,-.6],[-96,-40,.1],[98,-44,.1]])i.prop("arch",n,s,{w:9,h:7,t:1.4,style:"lime",yaw:r});i.lift(-36,54,28);let e=t.y(-36,54)+17;i.ring(-36,54,e-3,2.2,6),zn(i,[[-52,48,e,2,2],[-64,38,e+1.5,1.8,1.8],[-70,22,e+3,2.4,2.4]],{style:"lime"}),i.patch(-70,22,e+4.6),i.lift(38,52,24),i.arc(38,t.y(38,52)+18,52,10,12,22,7,1),i.prop("cap",106,-18,{}),i.prop("cap",-106,-10,{}),i.arc(106,t.y(106,-18)+6,-18,110,t.y(108,-34)+6,-34,5,3),i.patch(0,-146,t.y(0,-138)+1.5),i.patch(-128,60),i.boss("undertow",0,-20,{r:3.8,arena:26,face:fn,moves:["charge","spit","slam"]}),i.exit(0,-44,{yaw:0});for(let[n,s]of[[-4,122],[-50,78],[52,74],[-98,-10],[98,-10],[-60,-96],[58,-100]])i.foe("hop",n,s);i.foe("float",-90,-50),i.foe("float",92,-54),i.foe("float",14,112),i.foe("armor",-80,52),i.foe("armor",24,-120),i.foe("armor",-24,-120),[[0,.1,.85,9],[1,.12,.85,9],[2,.12,.85,9],[3,.1,.9,14],[4,.1,.9,14],[5,.15,.6,5]].forEach(n=>i.trail(...n)),ei(i,[[8,98],[-9,96],[-100,26],[102,16],[9,-132],[-9,-132]]),i.prop("chest",-30,116,{}),i.prop("chest",32,116,{}),i.folk("tuck",9,84,{yaw:4,say:["Lady Undertow has been wearing our chapel as a hat.","Ring the four bells and the pool will drop low enough to have a word with her."]}),i.folk("oda",-10,-120,{yaw:.6,say:["When Lady Undertow charges, step aside.","She cannot steer. The pillars will do the rest, and then you chime."]}),i.scatter("willow",54,{gap:7,min:8}),i.scatter("palm",40,{gap:6,min:7.8,max:14}),i.scatter("bush",110,{gap:3,min:7.8}),i.scatter("fern",150,{gap:1.8,min:7.8}),i.scatter("boulder",60,{gap:4,min:-6,slope:.7,cover:.4,s:[.5,1.5]}),i.scatter("coral",90,{gap:2.5,min:-8,max:6,slope:.7,cover:.4}),i.scatter("lily",40,{gap:3,min:5,slope:.1,cover:.7})}};var Hu={zen:"#3f74c4",hor:"#dfe6f0",gnd:"#b4c0d4",sun:"#ffdcae",sunI:3.7,el:.42,az:-2.2,fog:.0032,stars:0,cloud:.5,hemi:1.1,expo:1.08},Gu={zen:"#2c82db",hor:"#d6eef2",gnd:"#7f9a5e",sun:"#fff1cc",sunI:3.9,el:.66,az:-2.2,fog:.0011,stars:0,cloud:.4,hemi:1.05,expo:.92},tm={id:"pinefall",game:2,name:"Pinefall Halt",line:"The last train is frozen to the rails",seed:71,water:[2.4,2.4],shore:3.2,music:6,season:1,ice:{until:.5},start:{x:-20,z:156,yaw:fn},height(i,t){let e=Math.hypot(i,t)+He(i*.02,t*.02,3,3)*20,n=7+He(i*.017,t*.017,4,4)*8+Rt(70,150,Math.abs(i+t*.2)+He(i*.03,t*.03,2,7)*20)*22*Rt(170,120,e);n=At(n,-2.5,1-Rt(24,46,Math.hypot((i-44)*.8,t+6)+Me(i*.05,t*.05,2)*7));let s=Math.abs(t+6+Math.sin(i*.03)*12);return n=At(n,-1,(1-Rt(4,14,s))*Rt(52,78,i)),At(n,-10,Rt(150,184,e))},pads:[{x:-20,z:156,r:7,bare:.7,y:5},{x:-22,z:88,r:17,bare:.8},{x:-78,z:14,r:12,bare:.6},{x:88,z:66,r:12,bare:.6},{x:74,z:-78,r:12,bare:.6},{x:-24,z:-112,r:14,bare:.8}],paths:[{pts:[[-20,156],[-26,124],[-22,88]],w:3.6},{pts:[[-22,88],[-54,62],[-80,42],[-78,14]],w:3},{pts:[[-22,88],[16,84],[54,78],[88,66]],w:3},{pts:[[-22,88],[-14,44],[-18,0],[-10,-50],[-24,-112]],w:3.4,min:3.6},{pts:[[-10,-50],[30,-66],[74,-78]],w:3,min:3.6},{pts:[[-78,14],[-84,-30],[-62,-80],[-24,-112]],w:2.8}],look:{asleep:Hu,awake:Gu,tex:["turf","litter","strata","gravel","gravel"],tint:["#6e9a48","#86704f","#85878f","#a39b8e","#a4978a"],grass:{a:"#4a8033",b:"#a4cc5c",h:.62,n:1},flowers:["#ffffff","#c99bff","#ffd84f","#7fb6ff"],water:["#4fb4bd","#134763"],leaf:{pine:"#3f6f45",birch:"#8fbf4a",oak:"#69a642"}},build(i){let{f:t}=i;Wn(i,-22,88,8,24,{style:"cabin",a:.4,w:7,d:5.6,h:3.4,roof:3.6}),[0,1,2,3,4,5].forEach(e=>Nn(i,e,6,3.2,{style:"iron"})),i.prop("train",-40,104,{yaw:us+.25,clear:8}),i.goal(-22,88,{name:"Platform spring"}),i.goal(-78,14,{task:"guard",name:"Woodcutter spring"});for(let[e,n]of[[-70,20],[-86,22],[-74,4]])i.foe("hop",e,n,{guard:1});i.goal(88,66,{task:"echo",name:"Lookout spring",time:24,pips:[[78,74],[98,72],[92,54]]}),i.prop("tower",100,80,{r:3,h:17,style:"timber",stairs:1,rim:1.3}),i.ring(100,80,t.y(100,80)+18.2,3.5,8),i.patch(100,80,t.y(100,80)+18.6),i.goal(74,-78,{name:"Watermill spring"}),i.prop("house",86,-86,{yaw:2.4,w:8,d:6,h:5,style:"cabin",roof:4}),i.prop("gear",80.5,-90,{r:3.4,t:1.1,yaw:2.4,spin:.5,style:"wood",dy:2.5}),i.lift(20,26,24,{}),i.ring(20,26,15,2.2,6),zn(i,[[36,14,17,2,2],[48,2,18,1.8,1.8],[58,-12,19.5,1.8,1.8],[62,-28,20.5,2.4,2.4]],{style:"wood"}),i.patch(62,-28,22),i.ring(44,-6,3.4,9,10),i.prop("cap",-60,-20,{}),i.arc(-60,t.y(-60,-20)+6,-20,-48,t.y(-46,-34)+7,-34,5,3),i.exit(-24,-116,{yaw:0}),i.patch(120,10),i.prop("chest",118,6,{}),i.prop("chest",-118,50,{});for(let[e,n]of[[-24,128],[-58,58],[40,78],[-16,22],[-14,-30],[-76,-56],[44,-70]])i.foe("hop",e,n);i.foe("armor",-12,56),i.foe("armor",14,-60),i.foe("armor",-44,-96),i.foe("float",66,74),i.foe("float",-84,-10),i.foe("float",20,-4,{y:3}),[[0,.1,.8,8],[1,.15,.85,8],[2,.15,.85,9],[3,.1,.9,15],[4,.15,.85,7],[5,.15,.85,9]].forEach(e=>i.trail(...e)),ei(i,[[-10,96],[-34,78],[-88,8],[96,62],[66,-86],[-14,-116]]),i.folk("fitch",-12,98,{yaw:3.8,say:["Somebody overwound the year and it stuck on January.","Chime the four great springs and let it run down."]}),i.folk("nettie",30,34,{y:void 0,yaw:1,say:["The lake is solid for now.","Once the thaw starts you will be swimming, so take the seeds on the ice while you can. Or after. I am not your mother."]}),Os(i,-50,74,-70,54),Os(i,4,92,40,86),i.scatter("pine",210,{gap:4.2,min:3.6,s:[.75,1.6],slope:.34}),i.scatter("birch",50,{gap:5,min:3.4}),i.scatter("oak",14,{gap:8,min:4}),i.scatter("boulder",80,{gap:4,min:-3,slope:.7,cover:.4,s:[.5,1.9]}),i.scatter("crag",16,{gap:12,slope:.9,steep:.18,cover:.4}),i.scatter("bush",70,{gap:3,min:3.4}),i.scatter("fern",130,{gap:1.8,min:3.4})}},em={id:"glasshouse",game:2,name:"Glasshouse Fell",line:"Gardens under glass, waiting out the frost",seed:83,water:[1,1],shore:1.8,music:7,season:1,ice:{until:.5},start:{x:10,z:156,yaw:fn},height(i,t){let e=Math.hypot(i,t)+He(i*.02,t*.02,3,5)*22,n=8+He(i*.016,t*.016,4,3)*7+Rr(i*.014,t*.014,3,8)*14*Rt(40,110,e);return n=At(n,Za(n,4.5,.6),.55),n=At(n,-2,1-Rt(9,24,Math.abs(i*.5+t*.86-14+Math.sin(i*.04)*14))),At(n,-10,Rt(148,184,e))},pads:[{x:10,z:156,r:7,bare:.7,y:5},{x:24,z:92,r:15,bare:.8},{x:-78,z:104,r:12,bare:.7},{x:-92,z:-8,r:14,bare:.8},{x:92,z:-52,r:14,bare:.8},{x:0,z:-118,r:15,bare:.9},{x:-4,z:-44,r:12,bare:.8}],paths:[{pts:[[10,156],[18,126],[24,92]],w:3.4},{pts:[[24,92],[-20,104],[-50,110],[-78,104]],w:3},{pts:[[24,92],[18,52],[6,10],[-4,-44]],w:3.4,min:2.2},{pts:[[-4,-44],[-48,-36],[-92,-8]],w:3,min:2.2},{pts:[[-4,-44],[44,-56],[92,-52]],w:3},{pts:[[-4,-44],[-10,-80],[0,-118]],w:3.2}],look:{asleep:{...Hu,zen:"#2f5cae",hor:"#d3d8ee",sun:"#ffd0a4",az:1.1,aurora:1,stars:.35},awake:{...Gu,hor:"#f3ecd8",az:1.1},tex:["turf","litter","strata","gravel","cobble"],tint:["#76a24d","#8e7a5c","#84868f","#a39d92","#b1a798"],grass:{a:"#4f8636",b:"#b4d264",h:.56,n:1},flowers:["#ff8fb0","#ffffff","#ffc84a","#b18cff"],water:["#58bcc4","#164b6c"],leaf:{birch:"#a5c84f",blossom:"#ffc2d2",pine:"#4a7a4d"}},build(i){let{f:t}=i;[0,1,2,3,4,5].forEach(n=>Nn(i,n,6,3.2,{style:"iron"})),i.prop("dome",42,100,{r:8,yaw:-us-.3,clear:9}),i.prop("dome",-92,-8,{r:11,yaw:2.14,clear:12}),i.prop("dome",92,-52,{r:11,yaw:-us*1.05,clear:12}),i.prop("dome",-96,116,{r:7,yaw:2.2,clear:8}),i.prop("dome",-30,-128,{r:8,yaw:.9,clear:9}),i.goal(24,92,{name:"Potting spring"}),i.goal(-78,104,{task:"guard",name:"Orangery spring"});for(let[n,s]of[[-70,96],[-86,96]])i.foe("armor",n,s,{guard:1});i.foe("float",-74,112,{guard:1}),i.goal(-92,-8,{task:"echo",name:"Fern house spring",time:24,pips:[[-98,-3],[-89,-15],[-86,-2]]}),i.goal(92,-52,{name:"Rose house spring"});for(let[n,s]of[[42,100],[-96,116],[-30,-128]])i.ring(n,s,t.y(n,s)+.9,3.4,6);i.lift(-26,-20,28);let e=t.y(-26,-20)+16;i.ring(-26,-20,e-3,2.2,6),zn(i,[[-38,-8,e,2,2],[-50,6,e+1.5,1.8,1.8],[-58,22,e+3,1.8,1.8],[-62,40,e+4,2.4,2.4]],{style:"glass"}),i.patch(-62,40,e+5.6),i.prop("cap",60,10,{}),i.arc(60,t.y(60,10)+6,10,72,t.y(74,-4)+7,-4,5,3),i.prop("mill",54,-92,{yaw:-.6,r:3,h:11}),i.patch(-96,122),i.patch(126,40),i.prop("chest",122,44,{}),i.prop("chest",-126,40,{}),i.exit(0,-122,{yaw:0}),Wn(i,0,-118,5,23,{style:"cabin",a:1.2,w:6.4,h:3.4,roof:3.4});for(let[n,s]of[[14,134],[-34,106],[18,60],[4,0],[-50,-34],[40,-54],[-8,-90]])i.foe("hop",n,s);i.foe("float",12,32,{y:3}),i.foe("float",-70,-20),i.foe("float",70,-58),i.foe("armor",22,74),i.foe("armor",-10,-66),[[0,.1,.85,8],[1,.15,.85,10],[2,.1,.9,14],[3,.15,.8,8],[4,.15,.8,8],[5,.15,.85,7]].forEach(n=>i.trail(...n)),ei(i,[[16,100],[32,84],[-70,110],[-84,-18],[84,-44],[10,-112]]),i.line(-60,52,-20,28,7),i.folk("nettie",14,86,{yaw:1.2,say:["We kept one of every flower alive under the glass.","Wind the four springs and we can finally plant them out."]}),i.folk("oda",-4,-36,{yaw:3.1,say:["Tin beetles, straight out of the clockworks.","They tire after a charge. Tumble into them then."]}),i.scatter("birch",90,{gap:5,min:2}),i.scatter("pine",70,{gap:5,min:2.4,s:[.8,1.5],slope:.34}),i.scatter("blossom",34,{gap:6,min:2.4}),i.scatter("boulder",80,{gap:4,min:-3,slope:.7,cover:.4,s:[.5,1.8]}),i.scatter("crag",22,{gap:11,slope:.9,steep:.18,cover:.4}),i.scatter("icicle",60,{gap:5,min:0,slope:.7,cover:.4,s:[.7,2]}),i.scatter("bush",80,{gap:3,min:2}),i.scatter("fern",130,{gap:1.8,min:2})}},nm={id:"peak",game:2,name:"Clockhouse Peak",line:"The machine that winds the year",seed:97,water:[0,0],shore:1,music:8,season:1,ice:{until:.5},start:{x:0,z:160,yaw:fn},height(i,t){let e=Math.hypot(i,t+10)+He(i*.022,t*.022,3,2)*16,n=Rt(168,40,e)*52+Rr(i*.02,t*.02,4,5)*16*Rt(36,70,e)*Rt(172,130,e)+3;return n=At(n,Za(n,8,.55),.6),At(n,-10,Rt(158,186,e))},pads:[{x:0,z:160,r:7,bare:.7,y:4},{x:0,z:104,r:12,bare:.8},{x:-92,z:20,r:12,bare:.7},{x:88,z:-20,r:12,bare:.7},{x:-20,z:-104,r:13,bare:.7},{x:0,z:-10,r:29,soft:13,bare:1,y:54}],paths:[{pts:[[0,160],[8,134],[0,104]],w:3.4},{pts:[[0,104],[-44,94],[-80,62],[-92,20]],w:3.2,soft:11},{pts:[[-92,20],[-94,-36],[-66,-84],[-20,-104]],w:3.2,soft:11},{pts:[[-20,-104],[34,-98],[76,-64],[88,-20]],w:3.2,soft:11},{pts:[[88,-20],[86,30],[54,58],[20,58],[0,26]],w:3.4,soft:10,slope:.5}],look:{asleep:{...Hu,zen:"#1f3f8c",hor:"#b7c2e2",sun:"#ffc89a",sunI:3.3,az:-.7,aurora:1,stars:.6},awake:{...Gu,az:-.7},tex:["turf","litter","strata","gravel","cobble"],tint:["#719e4a","#857059","#7f818c","#a09a92","#a59d94"],grass:{a:"#4b8234",b:"#a9cc5f",h:.5,n:.9},flowers:["#7fb6ff","#ffffff","#ffd84f","#ff9ab4"],water:["#4fb4bd","#123f60"],leaf:{pine:"#3c6b48",birch:"#97bd4e"}},build(i){let{f:t}=i;[0,1,2,3,4].forEach(s=>Nn(i,s,7,3.4,{style:"iron"})),i.goal(0,104,{name:"Foothill spring"}),Wn(i,0,104,5,19,{style:"cabin",a:1.4,w:6,h:3.2,roof:3.4}),i.goal(-92,20,{task:"guard",name:"Escapement spring"});for(let[s,r]of[[-84,26],[-98,28]])i.foe("hop",s,r,{guard:1});i.foe("armor",-90,10,{guard:1}),i.goal(-20,-104,{task:"echo",name:"Pendulum spring",time:24,pips:[[-30,-96],[-10,-96],[-20,-116]]}),i.goal(88,-20,{name:"Mainspring"});for(let[s,r,a,o]of[[-104,40,6,.7],[102,4,7,-.9],[-48,-104,5,.3],[60,-92,6,2.4],[26,116,4,1]])i.prop("gear",s,r,{r:a,t:1.2,yaw:o,spin:i.R.range(.15,.4)*i.R.sign(),style:"brass",dy:a*.35,clear:4});let e=54;for(let[s,r,a]of[[-33,-34,9],[34,-36,8],[0,-48,12]])i.prop("gear",s,r,{r:a,t:1.8,yaw:Math.atan2(-s,-10-r),spin:.2*i.R.sign(),style:"brass",y:e+a*.5,clear:5});i.prop("tower",-26,-46,{r:4,h:20,style:"clock",y:e-2}),i.prop("tower",26,-46,{r:4,h:20,style:"clock",y:e-2}),i.boss("overwinder",0,-10,{r:3.6,arena:26,face:fn,moves:["slam","charge","spit"]}),i.exit(0,-34,{yaw:0}),i.lift(-104,62,34,{v:11});let n=t.y(-104,62)+20;i.ring(-104,62,n-3,2.2,6),zn(i,[[-118,52,n,2,2],[-124,38,n+1.5,1.8,1.8],[-126,22,n+3,2.4,2.4]],{style:"brass"}),i.patch(-126,22,n+4.6),i.lift(104,-44,34,{v:11}),i.ring(104,-44,t.y(104,-44)+17,2.2,6),i.patch(60,112),i.patch(44,-128),i.prop("chest",64,114,{}),i.prop("chest",-60,118,{}),i.prop("cap",98,40,{}),i.arc(98,t.y(98,40)+6,40,88,t.y(88,50)+7,50,5,3);for(let[s,r]of[[6,132],[-50,90],[-94,-20],[-70,-78],[40,-94],[86,14]])i.foe("hop",s,r);i.foe("float",-86,48),i.foe("float",66,-72),i.foe("float",40,58),i.foe("armor",-96,-48),i.foe("armor",14,-100),i.foe("armor",74,44),[[0,.1,.85,8],[1,.1,.88,13],[2,.1,.88,13],[3,.1,.88,13],[4,.1,.85,13]].forEach(s=>i.trail(...s)),ei(i,[[8,110],[-8,98],[-100,14],[-12,-110],[96,-26],[82,-28]]),i.folk("tuck",8,98,{yaw:4,say:["Up there sits the Overwinder. He only ever wanted the year to keep perfect time.","Let down the four springs on the way up, or he will never sit still for you."]}),i.folk("fitch",80,-12,{yaw:2,say:["Last stretch. He slams, he charges, he throws bubbles.","You have seen all of that before. Go and end the winter."]}),i.scatter("pine",150,{gap:4.5,min:2,max:40,s:[.7,1.5],slope:.36}),i.scatter("birch",40,{gap:5,max:26}),i.scatter("boulder",110,{gap:4,min:-2,slope:.8,cover:.4,s:[.5,2.2]}),i.scatter("crag",34,{gap:11,slope:.9,steep:.2,cover:.4,s:[.7,1.5]}),i.scatter("icicle",60,{gap:5,slope:.8,cover:.4,s:[.7,2.2]}),i.scatter("bush",60,{gap:3}),i.scatter("fern",80,{gap:2})}};var Yi=[{id:"sun",no:"One",name:"The Sleeping Sun",line:"It has been night for a very long time. Open the sun-lamps and bring the morning back.",goal:"sun-lamps",one:"sun-lamp",maps:[$p,Zp,Kp],hue:"#ffb648"},{id:"tide",no:"Two",name:"The Bell Tide",line:"The sea came up and stayed. Ring the drowned bells and watch it drain away.",goal:"bells",one:"bell",maps:[Jp,jp,Qp],hue:"#46c9c1"},{id:"winter",no:"Three",name:"The Long Winter",line:"Someone overwound the year. Let down the great springs and let spring in.",goal:"springs",one:"spring",maps:[tm,em,nm],hue:"#8db4ff"}],kc=Yi.flatMap(i=>i.maps);var e_={major:[0,2,4,5,7,9,11],dorian:[0,2,3,5,7,9,10],lydian:[0,2,4,6,7,9,11],mixo:[0,2,4,5,7,9,10],minor:[0,2,3,5,7,8,10]},im=[{root:50,sc:"lydian",bpm:84,prog:[0,3,4,1],lead:"pluck"},{root:53,sc:"major",bpm:92,prog:[0,5,3,4],lead:"koto"},{root:45,sc:"dorian",bpm:78,prog:[0,6,3,0],lead:"wood"},{root:55,sc:"mixo",bpm:100,prog:[0,6,3,4],lead:"squeeze"},{root:48,sc:"lydian",bpm:72,prog:[0,1,4,3],lead:"glass"},{root:52,sc:"major",bpm:80,prog:[0,2,3,5],lead:"glass"},{root:50,sc:"major",bpm:96,prog:[0,3,0,4],lead:"bell"},{root:57,sc:"lydian",bpm:88,prog:[0,4,1,3],lead:"bell"},{root:47,sc:"minor",bpm:90,prog:[0,5,2,6],lead:"wood"},{root:48,sc:"major",bpm:76,prog:[0,4,5,3],lead:"pluck"}],Oc=class{constructor(){this.vol={music:.6,sfx:.8},this.awake=0,this.tense=0}start(){if(this.c){this.c.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=(u,f)=>{let d=e.createGain();return d.gain.value=u,d.connect(f),d},s=e.createDynamicsCompressor();s.threshold.value=-10,s.ratio.value=8,s.connect(e.destination),this.out=n(.9,s),this.mus=n(this.vol.music,this.out),this.sfx=n(this.vol.sfx,this.out);let r=e.sampleRate*2.6,a=e.createBuffer(2,r,e.sampleRate);for(let u=0;u<2;u++){let f=a.getChannelData(u);for(let d=0;d<r;d++)f[d]=(Math.random()*2-1)*Math.pow(1-d/r,3.2)}let o=e.createConvolver();o.buffer=a,o.connect(this.out),this.rev=n(.32,o),this.revS=n(.2,o);let l=this.nb=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=l.getChannelData(0);for(let u=0;u<c.length;u++)c[u]=Math.random()*2-1;let h=e.createBufferSource();h.buffer=l,h.loop=!0,this.wf=e.createBiquadFilter(),this.wf.type="bandpass",this.wf.frequency.value=400,this.wf.Q.value=.6,this.wg=n(0,this.sfx),h.connect(this.wf),this.wf.connect(this.wg),h.start(),this.next=e.currentTime+.2,this.timer=setInterval(()=>this.run(),60),this.want!=null&&this.tune(this.want)}level(t,e){this.vol[t]=e,this.c&&(t==="music"?this.mus:this.sfx).gain.setTargetAtTime(e,this.c.currentTime,.05)}tune(t){if(this.want=t,!this.c)return;this.T=im[t%im.length];let e=Ge(900+t*7);this.step=0,this.next=this.c.currentTime+.25;let n=()=>{let o=[],l=e.int(2,6);for(let c=0;c<16;c++)e()<(c%4===0?.82:c%2?.22:.5)?(l=Qt(l+e.pick([-2,-1,-1,1,1,2,3]),0,11),o.push(l)):o.push(null);return o},s=n(),r=n(),a=s.map((o,l)=>l>11?r[l]:o);this.line=[s,a,r,a],this.arp=[0,2,4,2,5,4,2,4].map(o=>o)}hz(t,e=0){let n=e_[this.T.sc],s=n.length,r=Math.floor(t/s);return 440*Math.pow(2,(this.T.root+n[(t%s+s)%s]+12*(r+e)-69)/12)}run(){let t=this.c;if(!this.T||t.state!=="running")return;let e=60/(this.T.bpm*(1+this.tense*.18))/4;for(;this.next<t.currentTime+.22;)this.beat(this.step,this.next,e),this.next+=e,this.step++}beat(t,e,n){let s=this.T,r=Math.floor(t/16),a=t%16,o=s.prog[r%4],l=this.awake,c=Math.floor(r/8)%3;if(a===0)for(let u of[0,2,4])this.pad(this.hz(o+u,0),e,n*17,.05);(a%8===0||l>.5&&a===6)&&this.bass(this.hz(o,-1),e,n*(a?3:6),.16+.06*l),a%2===0&&(l>.2||a%4===0)&&this.voice("pluck",this.hz(o+this.arp[a/2],1),e,n*3,.035+.02*l);let h=this.line[r%4][a];h!=null&&!(c===2&&l<.5)&&(r%8>1||l>.25)&&this.voice(s.lead,this.hz(h,1),e+Math.random()*.008,n*5,.09),l>.7&&h!=null&&a%4===0&&this.voice("glass",this.hz(h+2,2),e,n*4,.022),(l>.35||this.tense)&&(a%8===0&&this.drum(e,62,.24),a%8===4&&this.hat(e,1900,.06,.09),a%4===2&&this.hat(e,7e3,.022,.04)),this.tense&&a%2===0&&this.drum(e,a%4?95:70,.2)}osc(t,e,n,s,r,a,o=.005,l=0){let c=this.c,h=c.createOscillator(),u=c.createGain();return h.type=t,h.frequency.value=e,h.detune.value=l,u.gain.setValueAtTime(0,n),u.gain.linearRampToValueAtTime(r,n+o),u.gain.exponentialRampToValueAtTime(4e-4,n+s),h.connect(u),u.connect(a),h.start(n),h.stop(n+s+.05),[h,u]}voice(t,e,n,s,r){let a=this.mus,o=(...l)=>{let[,c]=this.osc(...l);c.connect(this.rev)};t==="pluck"?(o("triangle",e,n,s*1.1,r,a,.004),o("sine",e*2,n,s*.5,r*.3,a,.003)):t==="koto"?(o("sawtooth",e,n,s*.5,r*.22,a,.002),o("triangle",e,n,s*1.3,r*.8,a,.003)):t==="wood"?(o("sine",e,n,s*.8,r,a,.003),o("sine",e*3.93,n,s*.16,r*.5,a,.002)):t==="squeeze"?(o("sawtooth",e,n,s*1.1,r*.2,a,.05,6),o("sawtooth",e,n,s*1.1,r*.2,a,.05,-7),o("triangle",e,n,s*1.1,r*.4,a,.04)):t==="glass"?(o("sine",e,n,s*1.9,r*.8,a,.01),o("sine",e*2.76,n,s*.9,r*.18,a,.004)):(o("sine",e,n,s*1.9,r*.85,a,.003),o("sine",e*2,n,s*1.3,r*.3,a,.003),o("sine",e*5.4,n,s*.35,r*.16,a,.002))}pad(t,e,n,s){let r=this.c,a=r.createBiquadFilter();a.type="lowpass",a.frequency.value=480+900*this.awake,a.connect(this.mus),a.connect(this.rev);for(let o of[-8,7]){let l=r.createOscillator(),c=r.createGain();l.type="sawtooth",l.frequency.value=t,l.detune.value=o,c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(s*.5,e+n*.3),c.gain.linearRampToValueAtTime(0,e+n),l.connect(c),c.connect(a),l.start(e),l.stop(e+n+.1)}}bass(t,e,n,s){this.osc("sine",t,e,n,s,this.mus,.012),this.osc("triangle",t,e,n*.7,s*.35,this.mus,.01)}drum(t,e,n){let[s]=this.osc("sine",e*2.2,t,.2,n,this.mus,.002);s.frequency.exponentialRampToValueAtTime(e*.7,t+.11)}noise(t,e,n,s,r=1,a="bandpass",o=this.sfx,l){let c=this.c,h=c.createBufferSource(),u=c.createBiquadFilter(),f=c.createGain();h.buffer=this.nb,u.type=a,u.frequency.setValueAtTime(s,t),l&&u.frequency.exponentialRampToValueAtTime(l,t+e),u.Q.value=r,f.gain.setValueAtTime(n,t),f.gain.exponentialRampToValueAtTime(4e-4,t+e),h.connect(u),u.connect(f),f.connect(o),h.start(t,Math.random()*1.5),h.stop(t+e+.02)}hat(t,e,n,s){this.noise(t,s,n,e,1.2,"bandpass",this.mus)}wind(t){this.c&&(this.wg.gain.setTargetAtTime(t*.32,this.c.currentTime,.12),this.wf.frequency.setTargetAtTime(280+t*650,this.c.currentTime,.15))}play(t,e={}){if(!this.c||this.c.state!=="running")return;let n=this.c.currentTime,s=this.sfx,r=(o,l,c,h="sine",u=0,f=.004)=>{let d=this.osc(h,o,n+u,l,c,s,f);return d[1].connect(this.revS),d[0]},a=(o,l,c)=>o.frequency.exponentialRampToValueAtTime(l,n+c);switch(t){case"jump":a(r(300,.2,.16,"triangle"),620,.13);break;case"flutter":this.noise(n,.16,.2,900,1.2),this.noise(n+.09,.15,.16,1100,1.2),a(r(440,.2,.08),760,.15);break;case"land":this.noise(n,.1,.22,220,.8,"lowpass");break;case"step":this.noise(n,.05,.05+Math.random()*.03,e.snow?1500:e.wood?420:700,1.4);break;case"chime":[1,2.01,2.99,4.2].forEach((o,l)=>r(660*o,1.3/(1+l*.5),.13/(1+l)));break;case"roll":this.noise(n,.4,.24,300,1,"bandpass",s,900);break;case"seed":{let o=this.combo=n-(this.last||0)<.9?Math.min((this.combo||0)+1,14):0;this.last=n;let l=this.T?this.hz(o,2):880;r(l,.3,.1,"triangle"),r(l*2,.22,.05,"sine",.035);break}case"patch":[0,2,4,7,9].forEach((o,l)=>r(this.hz(o,2),.7,.11,"triangle",l*.08));break;case"pip":r(this.hz(4+(e.n||0)*2,2),.9,.14),r(this.hz(4+(e.n||0)*2,3),.5,.05);break;case"goal":[0,2,4,7,9,11,14].forEach((o,l)=>{r(this.hz(o,1),1.9,.1,"triangle",l*.085),r(this.hz(o,2),1.5,.04,"sine",l*.085)}),r(this.hz(0,-1),2.6,.3);break;case"locked":r(196,.2,.12,"triangle"),r(165,.25,.12,"triangle",.1);break;case"timeout":[5,3,1].forEach((o,l)=>r(this.hz(o,1),.3,.1,"triangle",l*.11));break;case"defeat":a(r(420,.3,.16,"triangle"),1200,.16),this.noise(n,.22,.16,2400,.7);break;case"clink":r(1700,.12,.12,"square"),r(2300,.1,.06,"square",.02);break;case"crack":this.noise(n,.16,.4,900,.8),r(180,.16,.2,"triangle");break;case"smash":this.noise(n,.2,.42,700,.7),this.noise(n+.05,.16,.22,1700,1),r(130,.14,.2,"triangle");break;case"hurt":a(r(520,.3,.2,"triangle"),210,.24);break;case"faint":[7,5,4,2,0].forEach((o,l)=>r(this.hz(o,1),.35,.12,"triangle",l*.12));break;case"splash":this.noise(n,.55,.4,900,.6,"bandpass",s,350);break;case"bounce":a(r(170,.4,.24),640,.26);break;case"shoot":a(r(300,.24,.12),760,.2);break;case"reflect":r(1320,.6,.13),r(1980,.4,.07);break;case"pop":a(r(700,.1,.12),240,.09);break;case"talk":for(let o=0;o<5;o++)r((e.p||260)*(1+Math.random()*.5),.08,.08,"triangle",o*.075);break;case"slam":a(r(110,.6,.5),36,.4),this.noise(n,.45,.4,180,.7,"lowpass");break;case"crash":this.noise(n,.7,.5,420,.6),a(r(150,.6,.4,"triangle"),44,.5);break;case"boss":[0,1,0].forEach((o,l)=>{r(this.hz(o,-1),.9,.3,"sawtooth",l*.3,.02)});break;case"bosshit":[0,4,7].forEach((o,l)=>r(this.hz(o,1),.8,.15,"triangle",l*.06)),a(r(240,.6,.25,"sawtooth"),90,.5);break;case"open":case"finish":[0,2,4,7,4,7,11,14].forEach((o,l)=>{r(this.hz(o,1),1.4,.11,"triangle",l*.12),r(this.hz(o-3,1),1.2,.05,"sine",l*.12)});break;case"ui":r(620,.07,.07,"triangle");break;case"ok":r(620,.1,.09,"triangle"),r(930,.16,.09,"triangle",.06);break}}};var Bc=class{constructor(t){this.k=new Set,this.hit=new Set,this.mx=this.my=0,this.sens=1,this.inv=!1,this.stick=[0,0],this.tb={},this.touch=!1,this.pad={},this.src="keys",this.el=t,this.play=!1;let e={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"jump",ShiftLeft:"roll",ShiftRight:"roll",KeyK:"roll",KeyE:"chime",KeyF:"chime",KeyJ:"chime",Enter:"ok",Escape:"pause",KeyP:"pause",KeyM:"mute"};addEventListener("keydown",n=>{if(n.shiftKey&&n.code==="Escape")return;let s=e[n.code];s&&(/INPUT|SELECT/.test(n.target.tagName)&&s!=="pause"||((this.play||n.code==="Space")&&n.preventDefault(),n.repeat||(this.k.add(s),this.hit.add(s),this.src="keys")))}),addEventListener("keyup",n=>{let s=e[n.code];s&&this.k.delete(s)}),addEventListener("blur",()=>{this.k.clear(),this.onblur?.()}),t.addEventListener("mousedown",n=>{if(!this.play||this.touch)return;if(document.pointerLockElement!==t)try{t.requestPointerLock?.()?.catch?.(()=>{})}catch{}let s=n.button===2?"roll":"chime";this.k.add(s),this.hit.add(s),this.src="keys"}),addEventListener("mouseup",n=>this.k.delete(n.button===2?"roll":"chime")),t.addEventListener("contextmenu",n=>n.preventDefault()),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.play&&this.locked&&this.onunlock?.(),this.locked=!!document.pointerLockElement}),addEventListener("mousemove",n=>{this.play&&!this.touch&&(this.locked||n.buttons)&&(this.mx+=Qt(n.movementX,-200,200),this.my+=Qt(n.movementY,-200,200))})}touchUI(t){let e=()=>{this.touch||(this.touch=!0,document.body.classList.add("touch"))};addEventListener("touchstart",e,{once:!0,passive:!0}),matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches&&e();let n=null,s=0,r=0,a=null,o=0,l=0,c=t.querySelector(".nub"),h=t.querySelector(".stick");this.el.addEventListener("touchstart",f=>{if(this.play){f.preventDefault(),this.src="touch";for(let d of f.changedTouches)d.clientX<innerWidth*.45&&n==null?(n=d.identifier,s=d.clientX,r=d.clientY,h.style.cssText=`left:${s}px;top:${r}px;opacity:1`):a==null&&(a=d.identifier,o=d.clientX,l=d.clientY)}},{passive:!1}),addEventListener("touchmove",f=>{for(let d of f.changedTouches)if(d.identifier===n){let p=(d.clientX-s)/52,x=(d.clientY-r)/52,m=Math.hypot(p,x);m>1&&(p/=m,x/=m),this.stick=[p,-x],c.style.transform=`translate(${p*34}px,${x*34}px)`}else d.identifier===a&&(this.mx+=(d.clientX-o)*2.1,this.my+=(d.clientY-l)*2.1,o=d.clientX,l=d.clientY)},{passive:!0});let u=f=>{for(let d of f.changedTouches)d.identifier===n&&(n=null,this.stick=[0,0],c.style.transform="",h.style.opacity=.35),d.identifier===a&&(a=null)};addEventListener("touchend",u),addEventListener("touchcancel",u);for(let f of t.querySelectorAll("[data-a]")){let d=f.dataset.a,p=m=>{m.preventDefault(),this.k.add(d),this.hit.add(d),this.src="touch",f.classList.add("on")},x=()=>{this.k.delete(d),f.classList.remove("on")};f.addEventListener("touchstart",p,{passive:!1}),f.addEventListener("touchend",x),f.addEventListener("touchcancel",x)}}read(t){let e=this.k,n={x:(e.has("right")?1:0)-(e.has("left")?1:0),y:(e.has("up")?1:0)-(e.has("down")?1:0),lx:this.mx*.0024*this.sens,ly:this.my*.002*this.sens*(this.inv?-1:1),jump:this.hit.has("jump"),chime:this.hit.has("chime"),roll:this.hit.has("roll"),jumpHeld:e.has("jump"),rollHeld:e.has("roll"),pause:this.hit.has("pause"),ok:this.hit.has("ok")||this.hit.has("jump"),mute:this.hit.has("mute"),nav:[0,0]};(this.stick[0]||this.stick[1])&&(n.x=this.stick[0],n.y=this.stick[1]);for(let r of["left","right","up","down"])this.hit.has(r)&&(n.nav[0]+=r==="right"?1:r==="left"?-1:0,n.nav[1]+=r==="down"?1:r==="up"?-1:0);let s=[...navigator.getGamepads?.()||[]].find(r=>r&&r.connected&&r.mapping==="standard")||[...navigator.getGamepads?.()||[]].find(r=>r);if(s){let r=u=>Math.abs(u)<.16?0:(u-Math.sign(u)*.16)/.84,a=u=>!!s.buttons[u]?.pressed,o=this.pad,l={jump:a(0),chime:a(2)||a(7),roll:a(1)||a(5)||a(6),pause:a(9)&&!a(8),ok:a(0),back:a(1),u:a(12)||r(s.axes[1])<-.6,d:a(13)||r(s.axes[1])>.6,l:a(14)||r(s.axes[0])<-.6,r:a(15)||r(s.axes[0])>.6},c=r(s.axes[0]),h=-r(s.axes[1]);(c||h||Object.values(l).some(Boolean))&&(this.src="pad"),(c||h)&&(n.x=c,n.y=h),n.lx+=r(s.axes[2]||0)*2.9*t*this.sens,n.ly+=r(s.axes[3]||0)*2*t*this.sens*(this.inv?-1:1);for(let u of["jump","chime","roll","pause","ok"])l[u]&&!o[u]&&(n[u]=!0);n.back=l.back&&!o.back,n.jumpHeld||=l.jump,n.rollHeld||=l.roll,l.l&&!o.l&&n.nav[0]--,l.r&&!o.r&&n.nav[0]++,l.u&&!o.u&&n.nav[1]--,l.d&&!o.d&&n.nav[1]++,this.pad=l,this.gp=s}return this.hit.clear(),this.mx=this.my=0,n.touch=this.touch,n}rumble(t,e){try{this.src==="pad"&&this.gp?.vibrationActuator?.playEffect("dual-rumble",{duration:e,strongMagnitude:t,weakMagnitude:t*.6})}catch{}}};var sm="kitefur-1",Nr={},rm=()=>{try{Nr=JSON.parse(localStorage.getItem(sm))||{}}catch{}return Nr.maps??={},Nr.set??={},Nr.kite??=0,Nr},fs=()=>{try{localStorage.setItem(sm,JSON.stringify(Nr))}catch{}};var de=(i,t=document)=>t.querySelector(i),Vu=(i,t=document)=>[...t.querySelectorAll(i)],ni=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.innerHTML=e),n},$e=rm(),fe=new Oc,ja=de("#c"),Ae=new Bc(ja),n_={tuck:"Postmaster Tuck",nettie:"Nettie Burrow",oda:"Bellwether Oda",fitch:"Old Fitch"},um={yawn:"Grandfather Yawn",undertow:"Lady Undertow",overwinder:"The Overwinder"},Wu=["Coral stripe","Sky wash","Plum rings","Fern check","Harbour pennant"],i_=["#ee7f63","#4f8fd6","#8a5fc9","#2f9f86","#d8475f"],qu=[0,3,9,15,22],De,le,pn="load",Gc=0,Vc=!1,dn,qn,s_=null,Wc=0,Zi=1,Ur=0,Ka=0,am=0;Object.assign(fe.vol,{music:$e.set.music??.6,sfx:$e.set.sfx??.8});Ae.sens=$e.set.sens??1;Ae.inv=!!$e.set.inv;var r_=()=>{let i=document.createElement("canvas").getContext("webgl2");if(!i)return null;let t=i.getExtension("WEBGL_debug_renderer_info"),e=t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):"",n=screen.width*devicePixelRatio>=3400;return i.getExtension("WEBGL_lose_context")?.loseContext(),/swiftshader|llvmpipe|software|basic render/i.test(e)||matchMedia("(pointer:coarse)").matches&&!/M[1-9]/.test(e)?"low":/RTX|RX (6[6-9]|7|9)|Radeon Pro|M[1-9] (Pro|Max|Ultra)|Arc.*(A7|B5)/i.test(e)?n?"ultra":"high":/Intel|UHD|Iris|Mali|Adreno/i.test(e)?"medium":"high"},Un=(i,t)=>de(i).classList.toggle("on",t),Ja=()=>new Promise(i=>{let t=0,e=()=>t++||i();requestAnimationFrame(()=>setTimeout(e,0)),setTimeout(e,120)}),Hc=(i,t)=>{de("#load .thread i").style.width=i*100+"%",t&&(de("#load p").textContent=t)};function fm(i){let t={...Va[i]};Sp(t.shells),De.q=t,De.force=i==="ultra",De.w=0,Zi=1,Qa(),(De.tex!==t.tex||De.an!==t.aniso)&&(De.texs?.forEach(e=>e.dispose()),De.texs=yp(De.r,t.tex,t.aniso),De.tex=t.tex,De.an=t.aniso)}function Qa(){De&&De.size(innerWidth,innerHeight,Zi)}addEventListener("resize",()=>Qa());async function dm(i,t){Vc=!0,Un("#load",!0),de("#load h2").textContent=t?"Kitefur":i.name,Hc(.02,t?"Raising the wind":i.line),await Ja(),le&&le.dispose(),le=null;let e=new Fc(De,i,$e.kite),n=e.build(),s=0;for(let r=n.next();!r.done;r=n.next())s++,Hc(Math.min(.86,1-Math.exp(-s/14)),r.value),await Ja();le=e,Nt.uTime.value=0,dn=i,t&&(e.lv.awake=e.lv.awakeTo=.82,e.lv.done=0,e.mood(.82,!0)),e.frame(1/60,De,{lx:0,ly:0,still:!0}),Hc(.9,"Trimming the sails"),await Ja();try{await Promise.race([De.r.compileAsync(De.scene,De.cam),new Promise(r=>setTimeout(r,9e3))])}catch{}De.render(),Hc(1),await Ja(),Un("#load",!1),Vc=!1,Wc=performance.now(),Ur=Ka=0}async function to(){pn="busy",Ae.play=!1,document.exitPointerLock?.(),Un("#hud",!1),Un("#panel",!1),Un("#tc",!1),fe.wind(0),fe.tense=0;let i=$e.last?kc.find(t=>t.id===$e.last):kc[0];Gc=i.game,await dm(i,!0),le.hero.root.visible=!1,pn="title",fe.tune(9),fe.awake=.5,Xu(),Un("#title",!0)}async function qc(i){Vc||(pn="busy",fe.start(),Un("#title",!1),Un("#panel",!1),$e.last=i.id,fs(),await dm(i),pn="play",Ae.play=!0,Ae.hit.clear(),qn={t:0,hurt:0,hint:0},de("#hud").style.setProperty("--hue",Yi[i.game].hue),Un("#hud",!0),Un("#tc",!0),ym(!0),fe.awake=0,fe.tense=0,fe.tune(i.music),$i(i.name,i.line,3.6),xm(),ja.focus())}var a_=(i,t)=>{let e=i.hue,n=["#ff8a4d","#17918c","#5a78d8"][t];return`<svg viewBox="0 0 120 156" aria-hidden="true">${[`<path d="M60 4L112 58 60 150 8 58z" fill="${e}"/><path d="M60 4V150L8 58z" fill="${n}"/><circle cx="60" cy="60" r="27" fill="#fdf3dc"/>${Array.from({length:10},(r,a)=>`<path d="M60 24l5 9h-10z" fill="#fdf3dc" transform="rotate(${a*36} 60 60)"/>`).join("")}`,`<path d="M60 4L112 58 60 150 8 58z" fill="${n}"/><path d="M8 58q13-10 26 0t26 0 26 0 26 0L60 150z" fill="${e}"/><path d="M27 92q8-7 16.500 0t16.500 0 16.500 0 16.500 0L60 150z" fill="#0f6f78"/><circle cx="60" cy="52" r="24" fill="#fdf3dc"/><path d="M22 58h76L60 96z" fill="#fdf3dc"/>`,`<path d="M60 4L112 58 60 150 8 58z" fill="${e}"/><path d="M60 4L112 58H60V150L8 58h52z" fill="${n}"/><path d="M60 24L94 60 60 104 26 60z" fill="#fdf3dc"/>`][t]}<path d="M60 4V150M8 58H112" stroke="#12304a" stroke-width="1.6" opacity=".35"/><path d="M60 4L112 58 60 150 8 58z" fill="none" stroke="#fdf3dc" stroke-width="2.4" stroke-dasharray="5 3.4" stroke-linejoin="round" transform="translate(4.8 5.6) scale(.92)"/></svg>`},o_=i=>{let t=$e.maps[i.id];return t?Math.round((t.done?40:0)+45*(t.seeds||0)/(t.of||1)+5*(t.patches||0)):0},l_=i=>{let t=Yi[i.game].maps,e=t.indexOf(i);return e===0||!!$e.maps[t[e-1].id]?.done},pm=()=>Object.values($e.maps).reduce((i,t)=>i+(t.patches||0),0);function Xu(){let i=de(".sky");i.innerHTML="",Yi.forEach((a,o)=>{let l=ni("button","kite",`${a_(a,o)}<span>${a.name}</span>`);l.setAttribute("aria-pressed",o===Gc),l.onclick=()=>{Gc=o,fe.start(),fe.play("ui"),Xu()},i.append(l)});let t=Yi[Gc],e=de(".tail");e.style.setProperty("--hue",t.hue),de("p",e).textContent=`Game ${t.no.toLowerCase()}. ${t.line}`;let n=de(".bows");n.innerHTML="",t.maps.forEach((a,o)=>{let l=l_(a),c=o_(a),h=ni("button","bow",`<b>${a.name}</b><small>${l?c?`${c}% found`:"Not visited yet":`Finish ${t.maps[o-1].name} first`}</small>`);h.disabled=!l,h.onclick=()=>{fe.start(),fe.play("ok"),qc(a)},n.append(h)});let s=de(".swatch"),r=pm();s.innerHTML="<i>Kite</i>",i_.forEach((a,o)=>{let l=ni("button");l.style.background=a,l.disabled=r<qu[o],l.title=l.disabled?`${Wu[o]}: find ${qu[o]} patches (you have ${r})`:Wu[o],l.setAttribute("aria-label",l.title),l.setAttribute("aria-pressed",$e.kite===o),l.onclick=()=>{$e.kite=o,fs(),fe.play("ui"),Xu()},s.append(l)})}Vu("[data-do]").forEach(i=>{i.onclick=()=>{fe.start(),fe.play("ui"),i.dataset.do==="how"?mm():gm()}});var Xc=i=>{let t=de(".cloth");return t.innerHTML=i,t.scrollTop=0,Un("#panel",!0),t},Yc=(i,t)=>{let e=ni("div","acts");t.forEach(([n,s,r])=>{let a=ni("button",r?"main":"",n);a.onclick=()=>{fe.play("ui"),s()},e.append(a)}),i.append(e),de("button",e)?.focus({preventScroll:!0})},$c=()=>{Un("#panel",!1),pn==="pause"&&(pn="play",Ae.play=!0,Ae.hit.clear(),Wc=performance.now(),ja.focus()),s_=null};function Zc(){if(pn!=="play"||qn.end)return;pn="pause",Ae.play=!1,document.exitPointerLock?.(),fe.wind(0);let i=Xc(`<h2>${dn.name}</h2><p>${le.lv.done} of ${le.lv.goals.length} ${Yi[dn.game].goal} woken, ${le.lv.got} of ${le.lv.count} sunseeds, ${le.lv.gotPatches} of 3 kite patches.</p>`);Yc(i,[["Keep going",$c,1],["Settings",()=>gm(om)],["How to play",()=>mm(om)],["Leave map",()=>{Yu(!1),to()}]])}var om=()=>{pn="play",Zc()};function mm(i){let t=Xc('<h2>How to play</h2><p>Wake the four big things in each map and the gate opens. Everything else is there because it is nice to find.</p><div class="keys"><b>Move</b><span>WASD or arrow keys, left stick, or drag the left side</span><b>Look</b><span>Mouse, right stick, or drag the right side</span><b>Jump</b><span>Space or A. Press again in the air to flutter, then hold to glide</span><b>Chime</b><span>Left click, E or X. Wakes things, scares off sleepers, sends bubbles back</span><b>Tumble</b><span>Shift, right click or B. Breaks crates and flips anything in a shell</span><b>Pause</b><span>Esc, P or Start</span></div><p>Deep water is fine, you float. Glide into a column of warm wind to rise.</p>');Yc(t,[["Got it",i||$c,1]])}function gm(i){let t=$e.set,e=t.q||De.auto,n=Xc("<h2>Settings</h2>"),s=(u,f)=>{let d=ni("label","row",`<span>${u}</span>`);return d.append(f),n.append(d),f},r=(u,f,d,p)=>{let x=ni("input");return Object.assign(x,{type:"range",min:f,max:d,step:.05,value:u}),x.oninput=()=>{p(+x.value),fs()},x},a=(u,f)=>{let d=ni("input");return d.type="checkbox",d.checked=u,d.onchange=()=>{f(d.checked),fs()},d},o=ni("select");for(let[u,f]of Object.entries(Va)){let d=ni("option","",`${f.label} (${{low:"1280 wide",medium:"1920 wide",high:"2560 wide",ultra:"3840 x 2160"}[u]})`);d.value=u,d.selected=u===e,o.append(d)}s("Picture",o);let l=ni("p","","");l.style.cssText="font-size:.86em;margin:.3em 0",n.append(l);let c=!1;o.onchange=()=>{t.q=o.value,fs(),fm(t.q),c=!0,l.textContent=pn==="title"?"":"Resolution has changed. Grass, fur and shadows change when the next map loads."},s("Lower the resolution when it runs slowly",a(t.dyn??!0,u=>{t.dyn=u,u||(Zi=1,Qa())})),s("Music",r(fe.vol.music,0,1,u=>{t.music=u,fe.level("music",u)})),s("Sounds",r(fe.vol.sfx,0,1,u=>{t.sfx=u,fe.level("sfx",u)})),s("Look speed",r(Ae.sens,.3,2.5,u=>{t.sens=Ae.sens=u})),s("Flip up and down",a(Ae.inv,u=>{t.inv=Ae.inv=u}));let h=ni("button","link",document.fullscreenElement?"Leave full screen":"Go full screen");h.onclick=u=>{u.preventDefault(),document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})},s("Window",h),Yc(n,[["Done",()=>{c&&pn==="title"?to():(i||$c)()},1]])}var lm,cm,$i=(i,t,e=2.6)=>{let n=de(".toast");de("h2",n).textContent=i,de("p",n).textContent=t||"",n.classList.add("on"),clearTimeout(lm),lm=setTimeout(()=>n.classList.remove("on"),e*1e3)},c_=i=>{let t=de(".say");de("b",t).textContent=n_[i.who],de("span",t).textContent=i.say[i.i%i.say.length],i.i++,t.classList.add("on"),clearTimeout(cm),cm=setTimeout(()=>t.classList.remove("on"),9e3),fe.play("talk",{p:{tuck:170,nettie:330,oda:240,fitch:150}[i.who]})};function xm(){let i=de(".hint"),t=(n,s)=>`<div>${n}<kbd>${s}</kbd></div>`,e=Ae.src==="pad";i.innerHTML=t("Jump, hold to glide",e?"A":"Space")+t("Chime",e?"X":"Click")+t("Tumble",e?"B":"Shift"),i.style.opacity=dn.game===0&&!$e.maps.harbour?.done?1:0,qn.hs=Ae.src}var h_='<svg viewBox="0 0 20 24" aria-hidden="true"><path d="M10 12L3 4M10 12L7 2M10 12L13 2M10 12L17 4" stroke="#fff3c4" stroke-width="1.500"/><circle cx="3" cy="4" r="1.800" fill="#ffd45e"/><circle cx="7" cy="2" r="1.800" fill="#ffd45e"/><circle cx="13" cy="2" r="1.800" fill="#ffd45e"/><circle cx="17" cy="4" r="1.800" fill="#ffd45e"/><ellipse cx="10" cy="16.500" rx="4.800" ry="6.500" fill="#ffc22e" stroke="#fff3c4" stroke-width="1.200"/></svg>',hm="";function ym(i){let t=le.lv,e=t.p,n=t.boss,s=n&&!["asleep","calm"].includes(n.st),r=t.goals.find(c=>c.timer>0),a=[t.got,e.hearts,t.done,t.gotPatches,s&&n.hp,r&&Math.ceil(r.timer)].join();if(a===hm&&!i)return;hm=a,de(".count").innerHTML=`${h_}<span>${t.got}</span><small>of ${t.count}</small>`,de(".life").innerHTML=Array.from({length:e.max},(c,h)=>`<i class="${h<e.hearts?"":"out"}"></i>`).join(""),de(".goals").innerHTML=t.goals.map(c=>`<i class="${c.lit?"lit":""}"></i>`).join(""),de(".sub").textContent=t.gotPatches?`${t.gotPatches} of 3 patches`:"";let o=de(".timer");o.classList.toggle("on",!!r),r&&(o.textContent=Math.ceil(r.timer));let l=de(".boss");l.classList.toggle("on",!!s),s&&(l.innerHTML=`${um[n.kind]}<div>${[0,1,2].map(c=>`<i class="${c<n.hp?"":"out"}"></i>`).join("")}</div>`)}var Yu=i=>{let t=le.lv,e=$e.maps[dn.id]??={};e.seeds=Math.max(e.seeds||0,t.got),e.of=t.count,e.patches=Math.max(e.patches||0,t.gotPatches),i&&(e.done=!0,e.best=Math.min(e.best||1e9,qn.t)),fs()};function u_(){let i=le.lv,t=le.sparks,e=Yi[dn.game],n=["#ffcf6a","#7ff0e0","#b9ff9a"][dn.game],s=r=>Math.hypot(r.x-i.p.x,r.z-i.p.z)<45;for(let[r,a]of i.events)if((["jump","flutter","land","roll","chime","seed","patch","hurt","faint","splash","smash"].includes(r)||a&&a.x!=null&&s(a)&&["shoot","pop","reflect","bounce","clink","crack","defeat","slam","crash","locked","timeout"].includes(r))&&fe.play(r),r==="chime")le.rings.pop(a.x,a.y+.6,a.z,4.4,"#ffd98a",.5,1),setTimeout(()=>le&&le.rings.pop(a.x,a.y+.6,a.z,3.4,"#ffffff",.4,.6),70),Ae.rumble(.25,90);else if(r==="flutter")t.burst(a.x,a.y+.4,a.z,8,"#ffffff",{kind:1,size:.5,v:2});else if(r==="land"||r==="roll")t.burst(a.x,a.y+.1,a.z,9,Nt.uSnow.value>.5?"#ffffff":dn.look.tint[4],{kind:1,size:.55,v:3,flat:1});else if(r==="seed")t.burst(i.p.x,i.p.y+.9,i.p.z,5,"#ffe28a",{size:.16,v:2.4,life:.5});else if(r==="patch"){t.burst(a.x,a.y,a.z,40,["#ffe28a","#ff8fb0","#8fe3ff"],{size:.2,v:5,life:1.2});let o=pm()-($e.maps[dn.id]?.patches||0)+i.gotPatches;Yu(!1);let l=qu.indexOf(o);$i("Kite patch",l>0?`New kite sewn: ${Wu[l]}. Choose it on the title screen.`:`${i.gotPatches} of 3 in this map`)}else if(r==="goal"){fe.play("goal"),le.rings.pop(a.x,a.y+1,a.z,60,n,2.6,5),le.rings.pop(a.x,a.y+2.5,a.z,26,"#ffffff",1.5,3),t.burst(a.x,a.y+3,a.z,90,[n,"#ffffff","#ffd98a"],{size:.3,v:9,life:1.8,drag:1.4}),le.shake=.5,Ae.rumble(.7,350);let o=i.goals.length-i.done;$i(a.name,o?["The sky lightens.","The sea drops.","The snow thins."][dn.game]+` ${o} ${o>1?e.goal:e.one} to go.`:i.boss?"All four awake. Something large just turned over in the middle of the map.":"All four awake. The wind gate is opening.",3.8)}else r==="pip"?(fe.play("pip",{n:a.goal.pips.filter(o=>o.on).length-1}),le.rings.pop(a.x,a.y+1.3,a.z,3,n,.6,1),t.burst(a.x,a.y+1.3,a.z,16,n,{v:4})):r==="locked"?$i(a.name,a.task==="guard"?"It will not stir while the troublemakers are about.":"It answers to its three echo stones.",2.4):r==="timeout"?$i("The echo faded","Chime all three stones a little quicker.",2.2):r==="defeat"?(t.burst(a.x,a.y+.7,a.z,26,["#ffffff",n],{size:.22,v:5}),t.burst(a.x,a.y+.5,a.z,10,"#ffffff",{kind:1,size:.9,v:2.5})):r==="smash"?t.burst(a.x,a.y,a.z,22,["#b98d5f","#7a5638"],{kind:2,size:.26,v:5,grav:12,drag:.6,life:.9}):r==="splash"?t.burst(a.x,i.water,a.z,34,"#e6fbff",{kind:3,size:.13,v:4,up:3,grav:11,drag:.4,life:.8}):r==="hurt"?(Ae.rumble(1,220),le.shake=.5,qn.hurt++):r==="pop"||r==="reflect"?t.burst(a.x,a.y,a.z,14,"#ffc0e4",{size:.2,v:4}):r==="talk"?c_(a):r==="hush"?de(".say").classList.remove("on"):r==="boss"?(fe.play("boss"),fe.tense=1,$i(um[a.kind],{yawn:"Hop the rings, chime the bubbles back.",undertow:"Step aside when she charges, then chime.",overwinder:"Rings, bubbles, charges. Chime when he is dizzy."}[a.kind],4),le.shake=.8):r==="slam"?(le.shake=Math.max(le.shake||0,.75),Ae.rumble(.6,160),t.burst(a.x,a.y+.3,a.z,40,dn.look.tint[4],{kind:1,size:1.6,v:13,flat:1})):r==="crash"?(le.shake=1,t.burst(a.x,a.y+1,a.z,50,dn.look.tint[4],{kind:1,size:1.8,v:9})):r==="dizzy"?$i("Dizzy","Get close and chime.",1.8):r==="bosshit"||r==="bosscalm"?(fe.play(r==="bosscalm"?"goal":"bosshit"),le.shake=.9,le.rings.pop(a.x,a.y+2,a.z,14,"#ffffff",.9,3),t.burst(a.x,a.y+3,a.z,80,[n,"#ffffff"],{size:.34,v:11,life:1.4}),r==="bosscalm"&&(fe.tense=0,$i({yawn:"Good morning, Grandfather",undertow:"The tide lets go",overwinder:"Spring, at last"}[a.kind],"The wind gate is opening.",4.5))):r==="open"?fe.play("open"):r==="finish"?f_():r==="edge"&&i.t-(qn.edge||-9)>6&&(qn.edge=i.t,$i("Too windy out there","The breeze turns you back.",1.8));i.events.length=0}function f_(){qn.end=1,Yu(!0),fe.play("finish"),fe.wind(0);let i=le.lv,t=Yi[dn.game],e=t.maps.indexOf(dn),n=t.maps[e+1],s=Math.floor(qn.t/60),r=String(Math.floor(qn.t%60)).padStart(2,"0");setTimeout(()=>{pn="end",Ae.play=!1,document.exitPointerLock?.(),Un("#hud",!1),Un("#tc",!1);let a=Xc(`<h2>${n?dn.name+" is awake":`${t.name} is finished`}</h2><p>${n?`The wind gate leads to ${n.name}.`:["The sun is up, and nobody is tucking it back in.","The sea is where it belongs, and so are the bells.","The year is moving again. It will be warm by Tuesday."][dn.game]}</p><div class="tally"><span class="num">${i.got} of ${i.count}</span><span>sunseeds</span><span class="num">${i.gotPatches} of 3</span><span>kite patches</span><span class="num">${s}:${r}</span><span>time</span></div>`);Yc(a,[...n?[[`On to ${n.name}`,()=>qc(n),1]]:[["Choose another kite",to,1]],["Play this map again",()=>qc(dn)],...n?[["Title screen",to]]:[]])},900)}Ae.onblur=()=>Zc();Ae.onunlock=()=>Zc();function vm(i){if(requestAnimationFrame(vm),!De||!le||Vc)return;let t=(i-Wc)/1e3;Wc=i;let e=Qt(t,5e-4,.05);if(document.hidden)return;if(pn==="title"){let f=i/1e3,d=Ae.read(e);if(!de("#panel").classList.contains("on")){if(d.nav[0]){let y=document.activeElement,w=Vu(".kite,.bow:not(:disabled)"),P=w.indexOf(y);w[(P+d.nav[0]+w.length)%w.length]?.focus()}d.nav[1]&&(d.nav[1]>0?de(".bow:not(:disabled)"):de(".kite[aria-pressed=true]"))?.focus()}Ae.src==="pad"&&d.ok&&document.activeElement?.click?.();let p=f*.035+1,x=le.lv,m=dn.start,g=34,v=m.x*.45,M=m.z*.45,_=v+Math.sin(p)*(g+52),E=M+Math.cos(p)*(g+52),S=Math.max(x.field.y(v,M),x.water);le.shot={p:[_,Math.max(S,x.field.y(_,E),x.water)+17,E],l:[v+Math.cos(p)*24,S+3,M-Math.sin(p)*24]},le.lv.t+=e,le.frame(e,De,{lx:0,ly:0,still:!0}),le.hero.root.visible=!1,De.render();return}if(pn==="pause"||pn==="end"){let f=Ae.read(e);if(f.nav[0]||f.nav[1]){let d=Vu(".cloth button,.cloth input,.cloth select"),p=d.indexOf(document.activeElement);d[(p+(f.nav[0]||f.nav[1])+d.length)%d.length]?.focus()}Ae.src==="pad"&&f.ok&&document.activeElement?.click?.(),f.pause&&pn==="pause"&&$c();return}if(pn!=="play")return;let n=Ae.read(e);if(n.pause){Zc();return}if(n.mute){let f=fe.vol.music?0:.6;$e.set.music=f,fe.level("music",f),fs()}qn.hs!==Ae.src&&xm();let s=le.lv,r=le.cam,a=Math.sin(r.yaw),o=Math.cos(r.yaw),l=Math.hypot(n.x,n.y);l>1&&(n.x/=l,n.y/=l);let c={x:a*n.y-o*n.x,z:o*n.y+a*n.x,jump:n.jump,chime:n.chime,roll:n.roll,jumpHeld:n.jumpHeld,rollHeld:n.rollHeld},h=Math.max(1,Math.ceil(e/.0168));for(let f=0;f<h;f++)s.step(e/h,c),c.jump=c.chime=c.roll=!1;if(qn.end||(qn.t+=e),u_(),!le)return;ym(),le.frame(e,De,n);let u=s.p;fe.awake=s.awake,fe.wind(u.gliding?.8:u.rolling?.35:Qt(u.y/60,0,.3)),u.grounded&&u.speed>2&&!u.rolling&&(am-=e*u.speed)<0&&(am=2.7,fe.play("step",{snow:Nt.uSnow.value>.5,wood:!!u.on})),s.done&&de(".hint").style.opacity==="1"&&(de(".hint").style.opacity=0),De.render(),($e.set.dyn??!0)&&(t>.0235&&t<.3?(Ur+=t,Ka=0,Ur>1.4&&Zi>.5&&(Zi=Math.max(.5,Zi*.86),Ur=0,Qa())):(Ur=Math.max(0,Ur-t*1.5),t<.0125&&Zi<1&&(Ka+=t,Ka>9&&(Zi=Math.min(1,Zi*1.1),Ka=0,Qa()))))}(async()=>{let i=r_();if(!i){de("#load h2").textContent="This browser cannot draw the game",de("#load p").textContent="Kitefur needs WebGL 2. Turn on graphics acceleration in the browser settings, or try a current version of Chrome, Edge, Firefox or Safari.",de(".thread").remove();return}ja.addEventListener("webglcontextlost",e=>{e.preventDefault(),Un("#load",!0),de("#load h2").textContent="The graphics card reset",de("#load p").textContent="Reload the page to carry on. Your finds are saved."}),await Ja(),De=new uc(ja,{...Va[$e.set.q||i]}),De.auto=i;let t=new URLSearchParams(location.search).get("q");fm(Va[t]?t:$e.set.q||i),Ae.touchUI(de("#tc")),requestAnimationFrame(vm),window.kitefur={get W(){return le},get mode(){return pn},E:De,play:e=>qc(kc.find(n=>n.id===e)),S:$e,inp:Ae},await to()})();})();
