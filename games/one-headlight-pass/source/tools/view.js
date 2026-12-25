import * as T from 'three';import {getPlush} from '../src/game/plush.js';
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(innerWidth,innerHeight);r.toneMapping=T.AgXToneMapping;r.toneMappingExposure=1.25;r.shadowMap.enabled=true;document.body.append(r.domElement);
const s=new T.Scene();s.background=new T.Color('#241d19');const c=new T.PerspectiveCamera(28,innerWidth/innerHeight,.1,50);
s.add(new T.HemisphereLight('#8fa6d8','#3a2a1e',1.3));const k=new T.SpotLight('#ffd9a0',60,0,.6,.7);k.position.set(2.2,2.6,3.6);k.castShadow=true;k.shadow.mapSize.set(2048,2048);k.shadow.bias=-.0006;s.add(k,k.target);const b=new T.DirectionalLight('#7fa8ff',2.2);b.position.set(-3,2,-3);s.add(b);
const f=new T.Mesh(new T.PlaneGeometry(20,20),new T.MeshStandardMaterial({color:'#4a3a2c',roughness:.8}));f.rotation.x=-Math.PI/2;f.position.y=-.42;f.receiveShadow=true;s.add(f);
const q=new URLSearchParams(location.search);const ks=(q.get('k')||'badger,hedgehog,mouse,hare,tortoise,swan,goat,owl,lamb,owlet').split(',');
let i=0;for(const kk of ks){const p=await getPlush(kk,{shells:14,shadow:true,pose:q.get('p')||'stand'});const n=Math.min(5,ks.length);p.group.position.set(((i%n)-(n-1)/2)*.72,0,-Math.floor(i/n)*.2);if(ks.length>5)p.group.position.y=i<n?.62:-.42+.42;p.group.rotation.y=+(q.get('r')||.25);p.update(.016);s.add(p.group);i++}
c.position.set(0,ks.length>5?.75:.3,+(q.get('z')||6.2));c.lookAt(0,ks.length>5?.42:.15,0);r.render(s,c);document.title='ready';
