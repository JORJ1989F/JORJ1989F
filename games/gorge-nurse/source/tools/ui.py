import sys,time; from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for tag,W,H in (('pc',1280,720),('phone',844,390)):
        pg=b.new_page(viewport={'width':W,'height':H}); pg.set_default_timeout(200000); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)[:300])); pg.add_init_script('window.HOLD=1'); pg.goto('http://localhost:4199/?q=low'); pg.wait_for_function('window.READY'); draw="()=>{GN.view.frame(GN.W,.03,3)}"
        pg.evaluate(draw); pg.screenshot(path=f'/tmp/ui_{tag}_title.png'); pg.click('[data-a=map]'); pg.wait_for_timeout(300); pg.screenshot(path=f'/tmp/ui_{tag}_map.png')
        pg.evaluate("GN.play('1-1')"); pg.wait_for_function("GN.state==='play'"); pg.evaluate("window.HOLD=0"); pg.wait_for_timeout(2500); pg.evaluate("window.HOLD=1"); pg.wait_for_timeout(300); pg.screenshot(path=f'/tmp/ui_{tag}_play.png'); print(tag,errs); pg.close()
    b.close()
