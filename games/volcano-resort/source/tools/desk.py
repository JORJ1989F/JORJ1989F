# Runs the packaged program for real: saves survive a restart, mods load, the web stays shut. Produced by Jack Orville Rose Jr
import asyncio,json,os,glob,subprocess
from playwright.async_api import async_playwright
CFG=os.path.expanduser('~/.config/VolcanoResort'); os.makedirs(CFG+'/mods',exist_ok=True)
json.dump({"tuning":{},"levels":[{"name":"Test Mod","path":json.loads(os.environ.get('MODPATH','["ramp"]'))}]},open(CFG+'/mods/test.json','w')); open(CFG+'/mods/broken.json','w').write('{oops')
async def run(n):
    pr=subprocess.Popen(['xvfb-run','-a','-s','-screen 0 1280x720x24','build/VolcanoResort-linux-x64/VolcanoResort','--no-sandbox','--remote-debugging-port=9334','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    async with async_playwright() as p:
        for _ in range(60):
            try: b=await p.chromium.connect_over_cdp('http://127.0.0.1:9334'); break
            except Exception: await asyncio.sleep(1)
        pg=b.contexts[0].pages[0]; errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:300])); pg.on('console',lambda m:errs.append(m.text[:200]) if m.type=='error' else None)
        for _ in range(300):
            try:
                if await pg.evaluate("window.__vr?(__vr.freeze=true,__vr.noDraw=true,!!__vr.ready):false"): break
            except Exception: pass
            await asyncio.sleep(.5)
        print(await pg.evaluate("[location.href,document.title,typeof window.desk,typeof require,typeof process]"))
        if n==1:
            print(await pg.evaluate("(async()=>{const g=__vr;g.S=g.SAVE.fresh();g.S.levels[0]={done:1,best:30,tags:[1,1,0,0,1],medal:3,track:g.SAVE.packRun([1,2,3,4,5,6,7,8])};g.S.seen.l0=1;g.SAVE.saveSlot(1,g.S);g.SAVE.saveSlot(1,g.S);g.set.music=.35;g.SAVE.saveSettings(g.set);const n=g.LEVELS.length;await g.play(48).catch(e=>console.error('mod level '+e));return ['saved','levels with mod',n,g.mode]})()"))
            print('modes',await pg.evaluate("(async()=>{const o=[];for(const m of ['win','border','full']){desk.mode(m);await new Promise(r=>setTimeout(r,900));o.push(m+' '+innerWidth+'x'+innerHeight)}return o})()"))
        else: print('after restart',await pg.evaluate("[JSON.stringify(__vr.SAVE.loadSlot(1).levels),__vr.set.music]"))
        print('web',await pg.evaluate("Promise.all(['https://example.com','http://1.1.1.1/'].map(u=>fetch(u).then(()=>'REACHED').catch(()=>'blocked')))")); print('errors',errs)
        try: await pg.evaluate("window.desk.quit()")
        except Exception: pass
    await asyncio.sleep(3); pr.terminate(); os.system('pkill -f linux-x64/VolcanoResort')
    print(sorted(os.path.basename(f) for f in glob.glob(CFG+'/saves/*')))
asyncio.run(run(1)); asyncio.run(run(2)); os.remove(CFG+'/mods/test.json'); os.remove(CFG+'/mods/broken.json')
