# Sunless Atlas. Produced by Jack Orville Rose Jr. Draws the app icon: a mapping spool glowing in deep water.
import asyncio,re
from playwright.async_api import async_playwright
from PIL import Image
sp=re.search(r"SPOOL = `<svg[^>]*>(.*?)</svg>`",open('src/ui/art.js').read(),re.S).group(1)
sp=sp.replace("${A}","#F2A33A").replace("${P}","#E9DDC0"); rows=''.join(f'<path d="M17 {y}q15 5 30 0"/>' for y in [17,22,27,32,37,42,47]); sp=re.sub(r"\$\{\[17.*?\.join\(''\)\}",rows,sp,flags=re.S)
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024"><defs><radialGradient id="g" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#2a8fae"/><stop offset=".5" stop-color="#0E4F66"/><stop offset="1" stop-color="#04202c"/></radialGradient><radialGradient id="h" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd48a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd48a" stop-opacity="0"/></radialGradient></defs><rect x="24" y="24" width="976" height="976" rx="220" fill="url(#g)"/><path d="M24 700C200 610 300 760 470 720S800 640 1000 740V780a220 220 0 0 1-220 220H244A220 220 0 0 1 24 780z" fill="#031722" opacity=".75"/><circle cx="512" cy="500" r="400" fill="url(#h)"/><g transform="translate(130 118) scale(11.9)">{sp}</g><rect x="44" y="44" width="936" height="936" rx="204" fill="none" stroke="#E9DDC0" stroke-width="14" stroke-dasharray="46 26" opacity=".5"/></svg>'''
async def go():
    async with async_playwright() as p:
        b=await p.chromium.launch(); g=await b.new_page(viewport={'width':1024,'height':1024}); await g.set_content(f'<body style="margin:0;background:transparent">{svg}'); await g.screenshot(path='/tmp/icon.png',omit_background=True); await b.close()
asyncio.run(go()); im=Image.open('/tmp/icon.png').convert('RGBA'); im.resize((512,512),3).save('public/icon.png'); im.save('electron/icon.ico',sizes=[(16,16),(24,24),(32,32),(48,48),(64,64),(128,128),(256,256)])
s=Image.new('RGBA',(700,300),(60,60,60,255)); x=10
for n in (256,128,48,32,16): q=im.resize((n,n),3); s.paste(q,(x,10),q); x+=n+14
s.save('/tmp/ic.png')
