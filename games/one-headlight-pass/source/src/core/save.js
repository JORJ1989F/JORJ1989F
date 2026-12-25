// Three slots. In the Windows app they live in %APPDATA%\OneHeadlightPass with a backup of each;
// in a browser they live in that browser.   Produced by Jack Orville Rose Jr
import {KEYS} from './input.js';
const B=window.ohp;const mem={};
const get=k=>{if(B){try{return B.load(k)}catch{return null}}for(const s of[k,k+'.bak'])try{const v=localStorage.getItem('ohp.'+s);if(v)return JSON.parse(v)}catch{}return mem[k]||null};
const put=(k,v)=>{mem[k]=v;if(B){try{return B.save(k,v)}catch{return false}}try{const o=localStorage.getItem('ohp.'+k);localStorage.setItem('ohp.'+k+'.new',JSON.stringify(v));if(o)localStorage.setItem('ohp.'+k+'.bak',o);localStorage.setItem('ohp.'+k,localStorage.getItem('ohp.'+k+'.new'));localStorage.removeItem('ohp.'+k+'.new');return true}catch{return false}};
export const DEF={quality:'auto',bright:1,blur:1,shake:1,fov:1,full:1,win:'full',autoRes:1,vol:{master:.9,music:.75,fx:.85,voice:.8,ui:.7},keys:JSON.parse(JSON.stringify(KEYS)),sens:1,dead:.1,invert:0,tilt:0,autogas:0,rumble:1,assist:-1,line:0,posts:1,subs:1,textSize:1,cam:0,splitV:0,numbers:0,units:'kmh',radio:1,lookIn:1};
export const loadSet=()=>{const s=get('settings')||{};const o={...DEF,...s,vol:{...DEF.vol,...(s.vol||{})},keys:{...DEF.keys,...(s.keys||{})}};return o};
export const saveSet=s=>put('settings',s);
const V=1;
export const fresh=()=>({v:V,made:Date.now(),time:0,level:'normal',stamps:0,cup:0,open:1,run:null,cups:{},cars:['postling'],car:'postling',up:{},paint:{},best:{},ghost:{},medal:{},book:{},seen:{},stat:{races:0,wins:0,km:0,posts:0,drift:0,shift:0,cuts:0},beat:{},done:0});
const up=d=>{if(!d||typeof d!=='object'||!d.v)return null;return{...fresh(),...d,stat:{...fresh().stat,...d.stat}}};
export const slots=()=>[1,2,3].map(i=>up(get('slot'+i)));
export const loadSlot=i=>up(get('slot'+i));
export const saveSlot=(i,d)=>{d.at=Date.now();const a=put('slot'+i,d);put('autosave',{...d,slot:i,ghost:{}});return a};
export const wipe=i=>put('slot'+i,{});
