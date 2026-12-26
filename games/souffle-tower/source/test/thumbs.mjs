// Draws every picture card from the real game. Produced by Jack Orville Rose Jr
import { open, grab } from './shot.mjs'; import fs from 'fs'; import { execSync } from 'child_process'; const U = '/home/claude/st/game/public/ui/', T = '/home/claude/st/out/th/'; fs.mkdirSync(U, { recursive: true }); fs.mkdirSync(T, { recursive: true }); const only = process.argv[2];
const put = async (page, name, js) => { const d = await page.evaluate(async js => { const g = __st; const r = await new Function('g', 'return (async()=>{' + js + '})()')(g); return document.querySelector('#c').toDataURL('image/png'); }, js); fs.writeFileSync(T + name + '.png', Buffer.from(d.split(',')[1], 'base64')); };
if (!only || only === 'studio') { const o = await open({ w: 640, h: 640, q: 'high' }), p = o.page; await p.evaluate(async () => { const g = __st; await g.view.setPlace('hall', 0); g.view.sun.intensity = 2.6; });
  for (const [n, s] of [['remy', '#2f9488'], ['bunny', '#f2b03c'], ['pig', '#ef6f9d'], ['frog', '#7f9ff5']]) await put(p, 'p_' + n, `g.view.studio({toy:'${n}',scarf:'${s}',h:2.55,y:1.35,jaw:1.2,pose:{armL:[-.3,0,-.5],armR:[0,0,2.4]}})`);
  for (const [n, b, r, j] of [['easy', -.35, 0, .6], ['normal', .15, .08, .4], ['hard', .42, .35, .9], ['brutal', .62, .62, 1.6]]) await put(p, 'd_' + n, `g.view.studio({toy:'valdo',scarf:'#b3261e',h:1.75,y:1.82,brow:${b},rage:${r},jaw:${j},turn:-.12})`);
  for (const k of ['cheese', 'gold', 'burnt', 'pot', 'bell', 'egg', 'sugar', 'tart']) await put(p, 'i_' + k, `g.view.studio({prop:'${k}',fire:${{ cheese: 1, gold: 2, tart: 1 }[k] || 0},h:${k === 'sugar' ? .9 : 1.9},y:${['cheese', 'gold', 'tart'].includes(k) ? .28 : 0}})`);
  const { DISHES, SCARVES } = await import('../game/src/data/tables.js'); for (const d of DISHES) await put(p, 'k_' + d[0], `g.view.setLook({dish:'${d[0]}',scarf:'teal'}); g.view.studio({prop:'dish',dish:1,n:3,h:2.1,y:.55})`); for (const s of SCARVES) await put(p, 'c_' + s[0], `g.view.studio({toy:'remy',nohat:1,scarf:'${s.at(-1)}',h:1.9,y:1.5,jaw:1})`); console.log(o.errs.filter(e => !/GL_|404|Failed/.test(e)).slice(0, 4)); await o.close(); }
if (!only || only === 'scenes') { const o = await open({ w: 1280, h: 720, q: 'medium' }), p = o.page; for (const z of ['yard', 'landing', 'bells', 'clock', 'hall']) await put(p, 'z_' + z, `await g.view.setPlace('${z}',0); g.view.update(null,.03); g.view.render()`);
  const { EVENTS } = await import('../game/src/data/tables.js'); for (const e of EVENTS) { let best = 0; await put(p, 'e_' + e.id, `g.save.slot.cup.seats=['p','b','b','b']; g.bot=1; g.startCup(['${e.id}']); g.manual=true; await g.goEvent(); g.w.hw=5.2; g.w.players.forEach(p=>p.x*=.7); g.noDraw=true; const T=${{ dark: 9, last: 9, bird: 9 }[e.id] || 7}; for(let i=0;i<T*30;i++) g.tick(1/30); for(let i=0;i<200;i++){ g.tick(1/60); if(g.w.items.filter(m=>m.on&&m.y>3.4&&m.y<8.4).length>=${e.id === 'potato' ? 1 : 3}) break; } g.noDraw=false; g.tick(1/60); document.querySelector('#hud').innerHTML=''`); }
  console.log(o.errs.filter(e => !/GL_|404|Failed/.test(e)).slice(0, 4)); await o.close(); }
fs.writeFileSync('/tmp/th.py', `
import cv2,glob,os,numpy as np
T='${T}';U='${U}'
for f in glob.glob(T+'*.png'):
    n=os.path.basename(f)[:-4]; a=cv2.imread(f)
    if n[0]=='e': h,w=a.shape[:2]; a=a[int(h*.06):int(h*.97), int(w*.045):int(w*.955)]; a=cv2.resize(a,(640,360),interpolation=cv2.INTER_AREA)
    elif n[0]=='z': a=cv2.resize(a,(640,360),interpolation=cv2.INTER_AREA)
    elif n[0]=='d': a=a[100:460]; a=cv2.resize(a,(640,360))
    elif n[0]=='p': a=cv2.resize(a,(520,520),interpolation=cv2.INTER_AREA)
    else: a=cv2.resize(a,(400,400),interpolation=cv2.INTER_AREA)
    cv2.imwrite(U+n+'.webp',a,[cv2.IMWRITE_WEBP_QUALITY,88])
src=cv2.imread(T+'e_open.png')
if src is not None:
    c=src[330:530,460:816]
    for q,s in (('ultra',1.0),('high',.8),('medium',.55),('low',.32)): b=cv2.resize(c,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); cv2.imwrite(U+'q_'+q+'.webp',cv2.resize(b,(356,200),interpolation=cv2.INTER_LINEAR),[cv2.IMWRITE_WEBP_QUALITY,90])
    z=cv2.resize(cv2.imread(T+'z_yard.png'),(320,180),interpolation=cv2.INTER_AREA)
    for n,m in (('full',0),('border',1),('win',2)):
        b=np.full((180,320,3),(60,45,38),np.uint8); b[:]=(96,70,48)
        if m==0: b[:]=z
        elif m==1: b[:]=z; b[166:]=(40,30,28)
        else: b[34:150,54:266]=(230,225,220); b[46:148,56:264]=cv2.resize(z,(208,102))
        cv2.imwrite(U+'w_'+n+'.webp',b,[cv2.IMWRITE_WEBP_QUALITY,90])
`); execSync('python3 /tmp/th.py');
