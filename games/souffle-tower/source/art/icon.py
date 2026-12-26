# The program icon, drawn for every size. Produced by Jack Orville Rose Jr
from PIL import Image; import io, struct
a = Image.open('/home/claude/st/out/pic_icon.jpg').convert('RGB').crop((88, 84, 426, 422)); a.resize((512, 512), 1).save('/home/claude/st/app/build/icon.png'); a.resize((256, 256), 1).save('/home/claude/st/game/public/ui/icon.png'); L = []
for s in (16, 24, 32, 48, 64, 128, 256):
    b = a if s > 32 else a.crop((62, 46, 276, 260+46-0) if False else (50, 60, 310, 320)); b = b.resize((s, s), 1); f = io.BytesIO(); b.convert('RGBA').save(f, 'PNG'); L.append((s, f.getvalue()))
o = struct.pack('<HHH', 0, 1, len(L)); off = 6+16*len(L); d = b''
for s, p in L: o += struct.pack('<BBBBHHII', s % 256, s % 256, 0, 0, 1, 32, len(p), off); off += len(p); d += p
open('/home/claude/st/app/build/icon.ico', 'wb').write(o+d)
