#!/usr/bin/env python3
"""Prints the pictures for the virtual arcade: one sheet of covers, one of screens, one of lit signs.

Run it from inside the library folder after adding games:
    pip install playwright opencv-python-headless
    python3 make-arcade.py
Anything added since the last run still gets a machine. Its pictures are then loaded one by one.
Produced by Jack Orville Rose Jr.
"""
import asyncio, base64, functools, http.server, json, threading
import cv2, numpy as np
from playwright.async_api import async_playwright

games = json.load(open('games.json', encoding='utf8'))['games']
CW, CH, CC = 208, 312, 19      # covers
SW, SH, SC = 320, 180, 12      # screens
MW, MH, MC = 512, 128, 8       # signs
def fit(p, w, h, top=.5):
    m = cv2.imread(p); H, W = m.shape[:2]; k = max(w / W, h / H); m = cv2.resize(m, (max(w, round(W * k)), max(h, round(H * k))), interpolation=cv2.INTER_AREA if k < 1 else cv2.INTER_CUBIC)
    y = int((m.shape[0] - h) * top); x = (m.shape[1] - w) // 2; return m[y:y + h, x:x + w]
rows = lambda n, c: -(-n // c)
n = len(games); cov = np.zeros((rows(n, CC) * CH, CC * CW, 3), np.uint8); scr = np.zeros((rows(n, SC) * SH, SC * SW, 3), np.uint8)
for i, g in enumerate(games):
    y, x = divmod(i, CC); cov[y * CH:(y + 1) * CH, x * CW:(x + 1) * CW] = fit(g['cover'], CW, CH)
    y, x = divmod(i, SC); scr[y * SH:(y + 1) * SH, x * SW:(x + 1) * SW] = fit(g['shots'][0][0], SW, SH)
cv2.imwrite('arcade/assets/covers.webp', cov, [cv2.IMWRITE_WEBP_QUALITY, 80]); cv2.imwrite('arcade/assets/screens.webp', scr, [cv2.IMWRITE_WEBP_QUALITY, 78])

async def signs():
    out = np.zeros((rows(n, MC) * MH, MC * MW, 3), np.uint8)
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory='..')); threading.Thread(target=srv.serve_forever, daemon=True).start(); base = f'http://127.0.0.1:{srv.server_port}/library/'
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': MW, 'height': MH}); await pg.goto(base + 'manuals/README.md')
        await pg.set_content(f'<base href="{base}"><link rel="stylesheet" href="spines.css"><style>@font-face{{font-family:A;src:url(fonts/archivo.woff2);font-weight:100 900;font-stretch:62% 125%}}*{{margin:0}}body{{width:{MW}px;height:{MH}px;overflow:hidden;background:#000}}#i{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.62) saturate(1.25)}}#s{{position:absolute;inset:0;opacity:.45}}#t{{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);white-space:nowrap;color:#fff;font-weight:800;font-stretch:112%;text-shadow:0 0 3px #000,0 3px 0 #000a,0 0 18px #000c}}</style><img id=i><div id=s></div><div id=t></div>')
        await pg.wait_for_timeout(500)
        for i, g in enumerate(games):
            s = g.get('spine') or {}; await pg.evaluate('''async([src, t, id, bg, z, has]) => { const I = document.getElementById('i'); I.src = src; await I.decode().catch(() => {}); const e = document.getElementById('t'); e.textContent = t; e.style.fontFamily = has ? `'spine-${id}', A` : 'A'; document.getElementById('s').style.background = `linear-gradient(90deg, ${bg}, transparent 30%, transparent 70%, ${bg})`; try { await document.fonts.load(`40px 'spine-${id}'`, t); } catch (x) {} await document.fonts.ready; let f = 92 * (has ? z : 1); do { e.style.fontSize = f + 'px'; f -= 2; } while (f > 20 && (e.offsetWidth > 462 || e.offsetHeight > 118)); }''', [g['hero'], g['title'], g['id'], s.get('bg', '#101018'), s.get('size', 1), bool(s.get('font'))])
            m = cv2.imdecode(np.frombuffer(await pg.screenshot(type='png'), np.uint8), 1); y, x = divmod(i, MC); out[y * MH:(y + 1) * MH, x * MW:(x + 1) * MW] = m
        await b.close()
    cv2.imwrite('arcade/assets/signs.webp', out, [cv2.IMWRITE_WEBP_QUALITY, 84]); return out
S = asyncio.run(signs())
json.dump({'ids': [g['id'] for g in games], 'cover': [CC, rows(n, CC)], 'screen': [SC, rows(n, SC)], 'sign': [MC, rows(n, MC)]}, open('arcade/assets/sheets.json', 'w'))
print(n, 'machines', cov.shape, scr.shape, S.shape)
