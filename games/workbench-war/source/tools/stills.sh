#!/bin/bash
# Portraits and battle pictures for the menus, taken inside the game itself.
cd "$(dirname "$0")/.."; O=/tmp/stills; mkdir -p $O
if [ "$1" != thumbs ]; then A=(); for c in olive rafe nana wick hob midge pock; do A+=($O/$c.jpg "{\"list\":[[\"$c\",\"idle\",0,-4,2.85]],\"cam\":[2.2,9.4,-18],\"at\":[0,8.7,-4],\"fov\":30,\"focus\":12.6}"); done; node tools/shot.mjs "${A[@]}"; fi
if [ "$1" != port ]; then for h in 0 6 12 18 24; do A=(); for i in 0 1 2 3 4 5; do b=$((h+i)); t=3; [ $h = 24 ] && t=1; A+=($O/t$b.jpg "{\"b\":$b,\"t\":$t,\"w\":960,\"h\":540,\"cam\":[17,25,43],\"at\":[0,-2,1],\"fov\":46,\"ap\":1.6,\"focus\":46}"); done; node tools/shot.mjs "${A[@]}"; done; fi
python3 - <<'P'
import glob,os
from PIL import Image
for f in glob.glob('/tmp/stills/*.jpg'):
    n=os.path.basename(f)[:-4]; im=Image.open(f)
    if n[0]=='t' and n[1:].isdigit(): im.resize((640,360),Image.LANCZOS).save(f'public/thumb/{n[1:]}.webp',quality=80)
    else: im.crop((430,60,1170,800)).resize((320,320),Image.LANCZOS).save(f'public/port/{n}.webp',quality=86)
P
