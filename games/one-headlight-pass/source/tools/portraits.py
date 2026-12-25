from playwright.sync_api import sync_playwright
import subprocess
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for k in 'badger hedgehog mouse hare tortoise swan goat owl owlet lamb'.split():
        pg=b.new_page(viewport={'width':320,'height':320});pg.goto('http://localhost:5173/portrait.html?k='+k);pg.wait_for_function("document.title=='ready'",timeout=60000);pg.screenshot(path=f'/tmp/f_{k}.png',omit_background=True);pg.close();subprocess.run(['convert',f'/tmp/f_{k}.png','-quality','90',f'public/face/{k}.webp'])
    b.close()
