import sys,json,threading,http.server,functools,time
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
def serve(root,port):
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(H,directory=root));threading.Thread(target=srv.serve_forever,daemon=True).start();return srv
if __name__=='__main__':
    H.extensions_map['.mjs']='text/javascript'; serve('/home/claude/six',8123); jobs=json.loads(sys.argv[1]); W,Hh=(int(v) for v in (sys.argv[2] if len(sys.argv)>2 else '1280x720').split('x')); q=sys.argv[3] if len(sys.argv)>3 else 'medium'
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':W,'height':Hh});pg.on('console',lambda m:print('LOG',m.text[:900]) if m.type in('error','warning') and 'GPU stall' not in m.text else None);pg.on('pageerror',lambda e:print('ERR',str(e)[:600]))
        pg.goto(f'http://127.0.0.1:8123/test/shot.html?q={q}');pg.wait_for_function('window.ready',timeout=60000)
        for name,z,o in jobs:
            t=time.time()
            try: r=pg.evaluate('([z,o])=>go(z,o)',[z,o]);
            except Exception as e: print(name,'FAIL',str(e)[:500]);continue
            d=pg.evaluate("()=>{S.comp.render(.01);return document.getElementById('c').toDataURL('image/jpeg',.93)}");import base64;open(f'/tmp/{name}.jpg','wb').write(base64.b64decode(d.split(',')[1]));print(name,r,round(time.time()-t,1),'s')
