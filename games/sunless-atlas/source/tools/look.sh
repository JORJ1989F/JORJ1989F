#!/bin/bash
# several pictures in one sheet: look.sh "c=1&x=14&y=9" ...
i=0; for q in "$@"; do i=$((i+1)); python3 "$(dirname "$0")/shot.py" /tmp/lk$i.png "${PAGE:-dev.html}?$q" ${SW:-1280} ${SH:-720} 2>&1 | grep -v -E "GPU stall|404"; done
python3 - $i <<'P'
import sys
from PIL import Image
n=int(sys.argv[1]); a=[Image.open(f'/tmp/lk{i+1}.png') for i in range(n)]; w=800; h=int(a[0].height*w/a[0].width); c=2 if n>1 else 1; s=Image.new('RGB',(w*c,h*((n+c-1)//c)))
for i,x in enumerate(a): s.paste(x.convert('RGB').resize((w,h),3),(w*(i%c),h*(i//c)))
s.save('/tmp/look.png')
P
