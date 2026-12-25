import sys,random,time; sys.path.insert(0,'/home/claude/six/test'); from shot import serve; from playwright.sync_api import sync_playwright
serve('/home/claude/six/web',8129);random.seed(5)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']);pg=b.new_page(viewport={'width':640,'height':360});er=[]
    pg.on('pageerror',lambda e:er.append(str(e)[:400]));pg.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' else None);pg.add_init_script("if(!localStorage.getItem('six:settings'))localStorage.setItem('six:settings',JSON.stringify({quality:'low',auto:false}));")
    pg.goto('http://127.0.0.1:8129/');pg.wait_for_function('window.G&&G.ready',timeout=90000);pg.evaluate("G.S.comp.render=()=>{};");g0=pg.evaluate("G.S.r.info.memory.geometries");K=['Enter','Escape','Escape','ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Space','KeyE','KeyF','Digit1','Digit3','Tab','KeyQ','Backspace'];t=time.time();n=0;seen=set()
    while time.time()-t<170:
        r=random.random()
        if r<.75:pg.keyboard.press(random.choice(K))
        else:pg.mouse.click(random.randrange(640),random.randrange(360),button=random.choice(['left','left','right']))
        n+=1
        if n%25==0:seen.add(str(pg.evaluate("G.screen")))
    print('presses',n,'screens',sorted(seen),'errors',er[:5]);print(pg.evaluate("JSON.stringify({z:G.sim?.zone,st:G.sim?.state,scr:G.screen,geo:G.S.r.info.memory.geometries,tex:G.S.r.info.memory.textures})"),g0)
