import cairosvg,io; from PIL import Image
def svg(s):
    small=s<=32; P=[(150,640),(290,430),(430,590),(570,330),(710,470),(860,250)]; w=34 if small else 12; r=62 if small else 40
    rings='' if small else ''.join(f'<circle cx="512" cy="512" r="{k}" fill="none" stroke="#FFF4DC" stroke-opacity=".32" stroke-width="7"/>' for k in(210,330,450))+''.join(f'<path d="M512 62V96" stroke="#FFF4DC" stroke-opacity=".6" stroke-width="8" transform="rotate({a} 512 512)"/>' for a in range(0,360,15))
    lamps=''.join((f'<circle cx="{x}" cy="{y}" r="{r*2.1}" fill="#E5AC3F" fill-opacity=".28"/>' if i<4 else '')+f'<circle cx="{x}" cy="{y}" r="{r}" fill="{"#E5AC3F" if i<4 else "#14284B"}" stroke="{"#FFE9B0" if i<4 else "#FFF4DC"}" stroke-width="{22 if small else 12}"/>' for i,(x,y) in enumerate(P))
    ticks=''.join(f'<path d="M{392+k*56} 760V880" stroke="#FFF4DC" stroke-width="{30 if small else 20}"/>' for k in range(4))+f'<path d="M350 868L606 772" stroke="#F0643C" stroke-width="{30 if small else 20}"/>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><rect width="1024" height="1024" fill="#14284B"/><rect x="18" y="18" width="988" height="988" fill="none" stroke="#FFF4DC" stroke-width="{36 if small else 18}"/>{rings}<path d="M{"L".join(f"{x} {y}" for x,y in P)}" fill="none" stroke="#FFF4DC" stroke-width="{w}"/>{lamps}{ticks}</svg>'
ims={s:Image.open(io.BytesIO(cairosvg.svg2png(svg(s).encode(),output_width=s,output_height=s))).convert('RGBA') for s in(16,24,32,48,64,128,256)}
ims[256].save('/home/claude/six/app/icon.ico',sizes=[(s,s) for s in ims],append_images=[ims[s] for s in ims if s!=256]); ims[256].save('/tmp/icon.png')
