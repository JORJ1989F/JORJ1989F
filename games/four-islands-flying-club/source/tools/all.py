import asyncio, sys, json, time, subprocess
from playwright.async_api import async_playwright
ids=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else []; skill=sys.argv[2] if len(sys.argv)>2 else 'normal'; real=len(sys.argv)>3
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':640,'height':360}); pg.set_default_timeout(600000); errs=[]
        pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None); pg.on('pageerror',lambda e:errs.append('PAGE '+str(e)+' '+(e.stack or '')[:500]))
        await pg.goto('http://localhost:4199/index.html?still&q=low&small'); await pg.wait_for_function('window.__ib',timeout=200000)
        L=ids or await pg.evaluate('__ib.MISSIONS.map(m=>m.id)'); ok=0
        await pg.evaluate(f"__ib.S.set.scenes=false;__ib.S.set.real={'true' if real else 'false'};__ib.me().diff='{skill}'")
        for i in L:
            t=time.time()
            r=await pg.evaluate("""async id=>{const I=__ib;await I.fly(I.MISSIONS.find(m=>m.id===id));let n=0;I.run(2,true);while(I.state==='play'&&n++<150){I.run(10,true)} const m=I.g;const r=m.result();return [id,I.state,I.ui.name,r.ok,r.pts,r.feather,Math.round(r.t),r.fail,I.me().done[id]&&I.me().done[id].p,m.m.par,m.m.limit||0]}""",i)
            ok+=bool(r[3]); mem=subprocess.run("ps -eo rss,args|grep -E 'chrom'|grep -v grep|awk '{s+=$1}END{print int(s/1024)}'",shell=True,capture_output=True,text=True).stdout.strip(); print(r,f'{time.time()-t:.0f}s',mem+'MB',errs[-1:] ,flush=True); errs.clear()
        print('passed',ok,'of',len(L)); await b.close()
asyncio.run(main())
