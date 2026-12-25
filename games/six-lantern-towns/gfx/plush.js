// Plush animal cast: every character is a sewn toy with real shell fur, seams and bead eyes. No humans.
import {THREE,U,GLSL,shader} from './common.js'; import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const C=h=>new THREE.Color(h);
function part(list,{p=[0,0,0],s=[1,1,1],r=[0,0,0],c='#fff',f=1,seg=20,geo,c2,c2f}){ const g=(geo||new THREE.SphereGeometry(1,seg,Math.max(10,seg*.7|0))).clone(); if(g.index&&geo){} const m=new THREE.Matrix4().compose(new THREE.Vector3(...p),new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)),new THREE.Vector3(...s)); const n=g.attributes.position.count,col=new Float32Array(n*3),fur=new Float32Array(n),A=C(c),B=c2?C(c2):A,q=g.attributes.position; for(let i=0;i<n;i++){const k=c2f?c2f(q.getX(i),q.getY(i),q.getZ(i)):0,v=k>.5?B:A;col.set([v.r,v.g,v.b],i*3);fur[i]=f;} g.applyMatrix4(m); g.deleteAttribute('uv'); g.setAttribute('col',new THREE.BufferAttribute(col,3));g.setAttribute('fur',new THREE.BufferAttribute(fur,1)); list.push(g.index?g:g); }
const SPECIES={
 fox:   {body:'#c0602a',belly:'#f6e9d6',ear:'tri',earIn:'#2b1a14',muzzle:'#f6e9d6',snout:.52,tail:'brush',tip:'#f6e9d6',paw:'#2b1a14',cheek:1},
 owl:   {body:'#8a6a48',belly:'#e2cda6',ear:'tuft',earIn:'#5b432c',muzzle:'#e9d9b8',snout:0,beak:1,tail:'none',paw:'#d79a3a',wing:1,disc:1},
 badger:{body:'#6d7078',belly:'#26262b',ear:'round',earIn:'#f2efe8',muzzle:'#f2efe8',snout:.46,tail:'stub',paw:'#202024',stripe:1,head:'#f2efe8'},
 rabbit:{body:'#cfc2b2',belly:'#f5efe6',ear:'long',earIn:'#e8b0a6',muzzle:'#f5efe6',snout:.2,tail:'puff',paw:'#f5efe6'},
 bear:  {body:'#9a6a3e',belly:'#d9b78c',ear:'round',earIn:'#d9b78c',muzzle:'#d9b78c',snout:.34,tail:'stub',paw:'#7b5230'},
 mouse: {body:'#a9a7ad',belly:'#e9e4e4',ear:'big',earIn:'#e6aeb0',muzzle:'#e9e4e4',snout:.36,tail:'thin',paw:'#e6aeb0'},
 cat:   {body:'#e0a65c',belly:'#fff3e0',ear:'tri',earIn:'#e6aeb0',muzzle:'#fff3e0',snout:.2,tail:'thin',paw:'#fff3e0'},
};
const furMat=(shells,len)=>shader({side:THREE.FrontSide,uniforms:{N:{value:shells},len:{value:len},key:{value:new THREE.Vector4(0,0,0,0)}},
 vertexShader:`attribute vec3 col;attribute float fur;varying vec3 vO,vN,vC,vP;varying float vL,vF;uniform float N,len,time;void main(){float l=N>1.?float(gl_InstanceID)/(N-1.):0.;vL=l;vF=fur;vO=position;vC=col;vec3 p=position+normal*l*len*fur;p.y-=l*l*len*fur*.35;vN=normalize(mat3(modelMatrix)*normal+vec3(1e-5));vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:GLSL+`varying vec3 vO,vN,vC,vP;varying float vL,vF;uniform float N;uniform vec4 key;
 float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
 void main(){ vec3 q=vO*46.;q+=(vec3(vn(vO*9.),vn(vO*9.+7.),vn(vO*9.+13.))-.5)*5.; float d=vn(q)*.65+vn(q*2.1)*.35; if(vL>0.&&(vF<.02||d<.30+vL*.42))discard;
  vec3 n=normalize(vN+vec3(1e-4));vec3 v=normalize(cameraPosition-vP);float clump=vn(vO*7.);float ao=mix(.45,1.12,vF>.02&&N>1.?vL:.75);vec3 a=pow(vC,vec3(1.18))*(.80+.3*clump)*ao; if(vF<=.02){float kn=.8+.2*sin(vO.y*150.)*sin(vO.x*150.+vO.z*90.);a*=kn;}
  float wrap=max((dot(n,sunDir)+.45)/1.45,0.);float rim=pow(clamp(1.-dot(n,v),0.,1.),2.6); vec3 k=key.xyz-vP;float kd=dot(k,k);vec3 warm=vec3(1.,.62,.28)*key.w*max((dot(n,normalize(k))+.5)/1.5,0.)/(kd+1.2);
  vec3 c=a*(sunC*wrap*.42+amb*(.70+.35*n.y)+warm*1.7)+(sunC*.12+amb*.25+warm*.5)*rim*(vC*.6+.4)*ao; gl_FragColor=vec4(fogIt(c,vP,cameraPosition),1.); }`});
const bead=new THREE.MeshStandardMaterial({color:0x080607,roughness:.08,metalness:.1,envMapIntensity:1.6}), brass=new THREE.MeshStandardMaterial({color:0xb98a3c,roughness:.3,metalness:1}), satin=new THREE.MeshStandardMaterial({color:0x1b1210,roughness:.45}), wood=new THREE.MeshStandardMaterial({color:0x8a5a30,roughness:.6}), glassM=new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.16,roughness:.02,metalness:.2});
// height is about 2 units, feet at y = 0, faces +z
export function makePlush(kind,{shells=0,coat,scarf,hat,glasses,lantern,scope}={}){
  const S=SPECIES[kind],G=new THREE.Group(),head=new THREE.Group(),L=[],H=[],armL=[],armR=[]; const coatC=coat||S.body, cf=coat?.12:1;
  part(L,{p:[0,.62,0],s:[.44,.56,.38],c:coatC,f:cf,seg:26,c2:coat?null:S.belly,c2f:(x,y,z)=>z>.55&&Math.abs(x)<.6?1:0});
  if(coat){ part(L,{p:[0,.30,0],s:[.5,.28,.45],c:coatC,f:cf,seg:26}); part(L,{p:[0,.60,.02],s:[.03,.5,.385],c:'#0c1322',f:0}); for(const y of[.45,.66,.86])for(const s of[-1,1])part(L,{p:[s*.09,y,.385-(y-.6)*(y-.6)*.35],s:[.02,.02,.05],r:[0,0,1.57],c:'#8a5a30',f:0,seg:8}); }
  for(const s of[-1,1]) part(L,{p:[s*.22,.12,.12],s:[.19,.15,.27],c:S.paw,seg:16,f:.8});
  if(S.tail==='brush'){ for(let i=0;i<6;i++){const u=i/5;part(L,{p:[.30+u*.42,.30+u*u*.62,-.30-u*.18],s:[.15+Math.sin(u*2.6)*.11,.17+Math.sin(u*2.6)*.10,.16+Math.sin(u*2.6)*.1],c:i>3?S.tip:S.body,f:1.5,seg:16});} }
  if(S.tail==='puff'||S.tail==='stub')part(L,{p:[0,.34,-.42],s:[.16,.16,.16],c:S.tail==='puff'?S.belly:S.body,f:1.4,seg:14});
  if(S.tail==='thin')for(let i=0;i<9;i++){const u=i/8;part(L,{p:[Math.sin(u*3)*.28,.2+u*u*.7,-.38-Math.sin(u*2.2)*.3],s:[.06,.09,.06],c:S.body,f:.4,seg:8});}
  const arm=(A,s)=>{ if(S.wing){part(A,{p:[s*.10,-.24,0],s:[.13,.40,.24],r:[0,0,s*.18],c:coatC,f:cf,seg:16});part(A,{p:[s*.17,-.56,.02],s:[.10,.16,.18],c:S.body,seg:12});} else {part(A,{p:[s*.07,-.20,0],s:[.145,.32,.145],r:[0,0,s*.2],c:coatC,f:cf,seg:16});part(A,{p:[s*.14,-.48,.02],s:[.135,.13,.135],c:S.paw,seg:14});} }; arm(armL,-1);arm(armR,1);
  const hc=S.head||S.body; part(H,{p:[0,.42,0],s:[.52,.47,.46],c:hc,seg:34,c2:S.stripe?'#1e1e22':S.muzzle,c2f:S.stripe?(x,y,z)=>Math.abs(Math.abs(x)-.46+z*.06)<.17&&z>-.75?1:0:S.cheek?(x,y,z)=>z>.2&&y<-.02-Math.abs(x)*.05+.25*Math.max(0,Math.abs(x)-.45)?1:0:null});
  if(S.disc)for(const s of[-1,1])part(H,{p:[s*.19,.47,.29],s:[.24,.25,.17],c:S.muzzle,f:.7,seg:20});
  if(S.snout){ part(H,{p:[0,.30,.36],s:[.215,.165,S.snout*.62],c:S.muzzle,f:.55,seg:20}); if(S.stripe)part(H,{p:[0,.36,.40],s:[.12,.11,S.snout*.5],c:S.muzzle,f:.5,seg:14}); }
  const bz=.34+S.snout*.6;
  const ear=(s)=>{ if(S.ear==='tri'){const g=new THREE.ConeGeometry(1,1,18,4);part(H,{geo:g,p:[s*.31,.93,-.02],s:[.20,.42,.10],r:[-.05,0,-s*.24],c:kind==='fox'?S.body:S.body,f:.7});part(H,{geo:g,p:[s*.31,.90,.045],s:[.125,.29,.07],r:[-.05,0,-s*.24],c:S.earIn,f:.4});}
   if(S.ear==='round'||S.ear==='big'){const k=S.ear==='big'?1.75:1;part(H,{p:[s*(.36+.06*k),.80,-.03],s:[.17*k,.17*k,.08],c:S.stripe?'#1e1e22':S.body,f:.7,seg:16});part(H,{p:[s*(.36+.06*k),.80,.035],s:[.10*k,.10*k,.05],c:S.earIn,f:.4,seg:14});}
   if(S.ear==='long'){part(H,{p:[s*.18,1.17,-.05],s:[.115,.44,.075],r:[-.1,0,-s*.14],c:S.body,f:.7,seg:16});part(H,{p:[s*.18,1.17,.005],s:[.065,.34,.05],r:[-.1,0,-s*.14],c:S.earIn,f:.3,seg:14});}
   if(S.ear==='tuft')part(H,{geo:new THREE.ConeGeometry(1,1,12,3),p:[s*.32,.90,.04],s:[.11,.32,.09],r:[.1,0,-s*.5],c:S.body,f:1.1}); }; ear(-1);ear(1);
  if(kind==='fox'||kind==='cat')for(const s of[-1,1])part(H,{p:[s*.40,.29,.12],s:[.18,.15,.2],c:S.muzzle,f:1.4,seg:16});
  if(scarf){ const g=new THREE.TorusGeometry(1,.36,12,30);part(L,{geo:g,p:[0,1.12,0],s:[.32,.29,.30],r:[1.57,0,0],c:scarf,f:.18});part(L,{p:[.20,.92,.36],s:[.09,.26,.05],r:[-.12,0,.12],c:scarf,f:.18,seg:12});part(L,{p:[.09,.96,.38],s:[.08,.20,.05],r:[-.12,0,-.1],c:scarf,f:.18,seg:12}); }
  if(hat==='cap'){part(H,{p:[0,.90,-.02],s:[.44,.15,.42],r:[-.08,0,0],c:'#16203a',f:.05,seg:24});part(H,{p:[0,.80,.0],s:[.40,.09,.40],c:'#0f1830',f:.05,seg:24});part(H,{p:[0,.79,.33],s:[.30,.03,.20],r:[.28,0,0],c:'#0a0d14',f:0,seg:20});}
  if(hat==='beanie'){part(H,{p:[0,.80,-.06],s:[.43,.24,.40],r:[-.12,0,0],c:scarf||'#a33',f:.2,seg:22});part(H,{p:[0,1.08,-.09],s:[.10,.10,.10],c:'#f6e9d6',f:1.6,seg:12});}
  const mats=[]; const mesh=l=>{ let g=mergeGeometries(l.map(x=>x.index?x.toNonIndexed():x)); const m=furMat(Math.max(1,shells),.095); mats.push(m); let o; if(shells>1){const ig=new THREE.InstancedBufferGeometry();for(const k in g.attributes)ig.setAttribute(k,g.attributes[k]);ig.instanceCount=shells;o=new THREE.Mesh(ig,m);}else o=new THREE.Mesh(g,m); o.frustumCulled=false; return o; };
  G.add(mesh(L)); head.add(mesh(H)); head.position.y=1.08; G.add(head);
  const AL=new THREE.Group(),AR=new THREE.Group(); AL.add(mesh(armL));AR.add(mesh(armR)); AL.position.set(-.38,1.0,.04);AR.position.set(.38,1.0,.04); AL.rotation.z=-.18;AR.rotation.z=.18; G.add(AL,AR);
  const ex=S.disc?.19:S.stripe?.215:.21, ez=S.disc?.47:.405+(S.snout>.3?.0:.02), ey=S.disc?.48:.47; const eyes=[]; for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(S.disc?.085:.068,18,14),bead);e.position.set(s*ex,ey,ez+(shells?.045:0));head.add(e);eyes.push(e);const gl=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),new THREE.MeshBasicMaterial({color:0xffffff}));gl.position.set(s*ex+.022,ey+.03,ez+(shells?.045:0)+.062);head.add(gl);}
  if(S.beak){const b=new THREE.Mesh(new THREE.ConeGeometry(.075,.2,14),new THREE.MeshStandardMaterial({color:0xd79a3a,roughness:.5}));b.position.set(0,.37,.52);b.rotation.x=2.7;head.add(b);} else {const n=new THREE.Mesh(new THREE.SphereGeometry(.062,16,12),satin);n.scale.set(1.15,.8,.8);n.position.set(0,.36,bz+.06);head.add(n);}
  if(glasses)for(const s of[-1,1]){const t=new THREE.Mesh(new THREE.TorusGeometry(.135,.014,8,30),brass);t.position.set(s*.19,.48,.56);head.add(t);const g=new THREE.Mesh(new THREE.CircleGeometry(.13,24),glassM);g.position.copy(t.position);head.add(g);}
  if(glasses){const b=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.12),brass);b.rotation.z=1.57;b.position.set(0,.49,.57);head.add(b);}
  if(hat==='cap'){const b=new THREE.Mesh(new THREE.TorusGeometry(.055,.018,8,16),brass);b.position.set(0,.875,.40);head.add(b);}
  if(lantern){ const l=new THREE.Group(); const c=new THREE.Mesh(new THREE.CylinderGeometry(.10,.12,.22,8),new THREE.MeshStandardMaterial({color:0xffb861,emissive:0xff9a3c,emissiveIntensity:5,roughness:.3})); const t=new THREE.Mesh(new THREE.ConeGeometry(.15,.12,8),brass);t.position.y=.17;const b=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.04,8),brass);b.position.y=-.13;const r=new THREE.Mesh(new THREE.TorusGeometry(.07,.01,6,16),brass);r.position.y=.28;l.add(c,t,b,r);l.position.set(.16,-.80,.10);AR.add(l);AR.rotation.x=-.75;G.userData.lantern=l; }
  if(scope){const s=new THREE.Mesh(new THREE.CylinderGeometry(.05,.075,.7,14),brass);s.position.set(-.14,-.52,.28);s.rotation.x=1.4;AL.add(s);AL.rotation.x=-1.0;}
  G.userData={...G.userData,head,AL,AR,mats,eyes,blink:2,seed:Math.random()*9}; return G; }
export const CAST={ tove:['fox',{coat:'#1c3358',scarf:'#c9922e',lantern:true}], iver:['owl',{scarf:'#7a2f2a',glasses:true}], rask:['badger',{coat:'#7c2420',hat:'cap'}] };
export function animPlush(g,t,talk=0){ const u=g.userData,s=u.seed; u.head.rotation.z=Math.sin(t*.8+s)*.05+Math.sin(t*9)*talk*.03; u.head.rotation.x=Math.sin(t*1.1+s)*.03+Math.abs(Math.sin(t*11))*talk*.07; g.scale.y=(u.base||g.scale.x)*(1+Math.sin(t*2.1+s)*.012+Math.abs(Math.sin(t*11))*talk*.012); const b=(t+s)%4.1<.13?.12:1; for(const e of u.eyes)e.scale.y=b; if(u.lantern)u.lantern.rotation.x=.75+Math.sin(t*1.7)*.12; }
