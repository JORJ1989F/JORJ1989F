#!/bin/bash
# dress, carve, light and pack: bake.sh [chart ids]
cd "$(dirname "$0")/.."; node tools/dress.mjs | cut -c1-100; [ tools/cave.c -nt bake/cave ] && gcc -O3 -march=native -ffast-math -o bake/cave tools/cave.c -lm; I=${@:-$(seq 1 36)}; echo $I | tr ' ' '\n' | xargs -P2 -n1 ./bake/cave > /tmp/bake.log; node tools/pack.mjs | tail -1
