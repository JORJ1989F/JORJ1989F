import asyncio,json,os,glob,subprocess
from playwright.async_api import async_playwright
CFG=os.path.expanduser('~/.config/MonsoonOrchid')
async def run(n):
    env=dict(os.environ); pr=subprocess.Popen(['xvfb-run','-a','-s','-screen 0 1280x720x24','strace','-f','-e','trace=connect','-o',f'/tmp/net{n}.txt','build/MonsoonOrchid-linux-x64/MonsoonOrchid','--no-sandbox','--remote-debugging-port=9333','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] if HAVE else ['xvfb-run','-a','-s','-screen 0 1280x720x24','build/MonsoonOrchid-linux-x64/MonsoonOrchid','--no-sandbox','--remote-debugging-port=9333','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],env=env,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    async with async_playwright() as p:
        for _ in range(60):
            try: b=await p.chromium.connect_over_cdp('http://127.0.0.1:9333'); break
            except Exception: await asyncio.sleep(1)
        pg=b.contexts[0].pages[0]; await pg.wait_for_function('window.__mo&&__mo.ready',timeout=200000); await pg.evaluate('__mo.freeze=true')
        print(await pg.evaluate("[location.href,document.title,typeof window.desk,typeof require]"))
        if n==1: print(await pg.evaluate("(()=>{const g=__mo;g.S=g.SAVE.fresh();g.S.levels.fern1={best:30,orch:5,score:9,medal:3,clean:1};g.S.seen.fern1=1;g.SAVE.saveSlot(1,g.S);g.SAVE.saveSlot(1,g.S);g.set.music=.35;g.SAVE.saveSettings(g.set);return 'saved'})()"))
        else: print('after restart',await pg.evaluate("[JSON.stringify(__mo.SAVE.loadSlot(1).levels),__mo.set.music]"))
        print('web blocked',await pg.evaluate("fetch('https://example.com').then(()=>'REACHED').catch(e=>'blocked')"))
        try: await pg.evaluate("window.desk.quit()")
        except Exception: pass
    await asyncio.sleep(3); pr.terminate(); os.system('pkill -f linux-x64/MonsoonOrchid')
    print(sorted(os.path.basename(f) for f in glob.glob(CFG+'/saves/*')))
import shutil; HAVE=bool(shutil.which('strace')); print('strace',HAVE)
asyncio.run(run(1)); asyncio.run(run(2))
