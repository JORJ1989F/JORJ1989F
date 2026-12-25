# Amberdeep. Produced by Jack Orville Rose Jr. Opens the game without a screen, runs steps and saves pictures. usage: shot.py out WxH 'js' ['js' ...]
import sys, asyncio, time
from playwright.sync_api import sync_playwright
out, size, *steps = sys.argv[1:]; w, h = map(int, size.split('x')); url = 'http://127.0.0.1:5179/'
if steps and steps[0].startswith('?'): url += steps.pop(0)
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); g = b.new_page(viewport={'width': w, 'height': h}); g.on('console', lambda m: m.type in ('error', 'warning') and 'toNon' not in m.text and 'GL Driver' not in m.text and print('LOG', m.text[:900])); g.on('pageerror', lambda e: print('ERR', str(e)[:900])); g.set_default_timeout(240000)
    g.goto(url); g.wait_for_function('window.READY', timeout=240000); n = 0
    for s in steps:
        if s == 'shot': t = time.time(); g.wait_for_timeout(350); g.screenshot(path=f'{out}{n}.png', timeout=240000); n += 1
        else: t = time.time(); r = g.evaluate(s); print(s[:50], '->', r, f'{time.time() - t:.1f}s')
    b.close()
