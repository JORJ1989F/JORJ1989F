import sys,time; sys.path.insert(0,'/home/claude/six/test'); from shot import serve; from playwright.sync_api import sync_playwright
W,Hh=(int(v) for v in (sys.argv[1] if len(sys.argv)>1 else '1280x720').split('x')); steps=sys.argv[2].split('|'); touch=len(sys.argv)>3
serve('/home/claude/six/web',8124)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']);c=b.new_context(viewport={'width':W,'height':Hh},has_touch=touch,is_mobile=touch);pg=c.new_page();bad=[]
    pg.on('console',lambda m:print('LOG',m.text[:500]) if m.type in('error','warning') and 'GPU stall' not in m.text else None);pg.on('pageerror',lambda e:print('ERR',str(e)[:900]));pg.on('request',lambda r:bad.append(r.url) if not r.url.startswith(('http://127.0.0.1','data:','blob:')) else None)
    pg.add_init_script("if(!localStorage.getItem('six:settings'))localStorage.setItem('six:settings',JSON.stringify({quality:'low',auto:false}));")
    t=time.time();pg.goto('http://127.0.0.1:8124/index.html');pg.wait_for_function('window.G&&G.ready',timeout=120000);print('ready',round(time.time()-t,1))
    for s in steps:
        k,_,a=s.partition('=')
        if k=='wait':pg.wait_for_timeout(int(a))
        elif k=='go':pg.evaluate("a=>{const b=[...document.querySelectorAll('#screen button')].find(b=>b.dataset.go===a);if(!b)throw Error('no button '+a);b.click();}",a)
        elif k=='key':pg.keyboard.press(a)
        elif k=='js':print(a[:50],'->',pg.evaluate(a))
        elif k=='shot':pg.screenshot(path=f'/tmp/{a}.png',timeout=90000)
    print('outside requests',bad)
