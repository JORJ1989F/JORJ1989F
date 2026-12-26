import subprocess
P=''.join(f'<rect x="{34+i*28}" y="{120+34*4*((i+.5)/7)*(1-(i+.5)/7)}" width="22" height="60" rx="5" fill="{"#E5AC3F" if i%2 else "#d49a35"}"/>' for i in range(7))
s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" rx="52" fill="#1C4437"/>{P}<path d="M10 104Q128 176 246 104M10 150Q128 222 246 150" fill="none" stroke="#E9DDC0" stroke-width="9" stroke-linecap="round"/></svg>'
open('/tmp/i.svg','w').write(s); subprocess.run('rsvg-convert -w 256 /tmp/i.svg -o public/icon.png',shell=True)
