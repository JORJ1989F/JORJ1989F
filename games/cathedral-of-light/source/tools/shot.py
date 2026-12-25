import sys,asyncio,json,time
CNT=[0]
def lg(m):
    if m.type in('error','warning') and 'GPU stall' not in m.text and 'INVALID_OP' not in m.text and 'KHR_par' not in m.text and CNT[0]<6: CNT[0]+=1; print('[page]',m.text[:700])
from playwright.sync_api import sync_playwright
def open_page(p,url,w=1280,h=720,touch=False,scale=1):
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
    c=b.new_context(viewport=dict(width=w,height=h),has_touch=touch,is_mobile=touch,device_scale_factor=scale,bypass_csp=True); pg=c.new_page(); pg.on('console',lg); pg.on('pageerror',lambda e:print('[err]',str(e)[:900])); pg.goto(url); return b,pg
