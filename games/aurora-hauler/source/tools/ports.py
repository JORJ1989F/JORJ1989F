# portraits for the radio, photographed from the sewn toys
from playwright.sync_api import sync_playwright
import os; os.makedirs('public/ui',exist_ok=True)
Y=dict(nell=(1.42,1.02),dov=(1.24,.72),oona=(1.34,.86),moss=(1.46,1.1),cass=(1.38,.84),gran=(1.40,1.0),burl=(1.27,.78),madge=(1.20,.74),lune=(1.38,.80),quill=(1.32,.76),osk=(1.72,1.02))
from PIL import Image; import io
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for n,(y,z) in Y.items():
        pg=b.new_page(viewport=dict(width=512,height=512)); pg.goto(f'http://localhost:5199/toys.html?n={n}&port=1&w=512&h=512&y={y}&z={z}'); pg.wait_for_function("document.title=='ok'",timeout=90000); im=Image.open(io.BytesIO(pg.locator('canvas').screenshot(omit_background=True))); im.resize((320,320),Image.LANCZOS).save(f'public/ui/{n}.webp',quality=88); pg.close()
    b.close()
