#!/bin/bash
cd /home/claude/st/art; export W=4320
while pgrep -f 'places.py landing day 100' >/dev/null; do sleep 2; done; python3 -c "
from exr import load; load('../out/pl_landing_day_100.exr')" && touch ../out/pl_landing_day_100.exr.ok
for p in yard landing bells clock hall; do python3 places.py $p lamps 5 4 e >> ../out/render.log 2>&1; python3 places.py $p day 5 4 e >> ../out/render.log 2>&1; done
for p in clock hall bells landing; do for L in day:9 lamps:8; do l=${L%:*}; n=${L#*:}; f=../out/pl_${p}_${l}_100.exr; [ -f $f.ok ] || { python3 places.py $p $l 100 $n >> ../out/render.log 2>&1 && touch $f.ok; }; done; done
for n in s0 s1 s2 s3 s4 s5 cover; do [ -f ../out/pic_${n}_100.ok ] || { python3 pics.py $n 100 16 >> ../out/render.log 2>&1 && touch ../out/pic_${n}_100.ok; }; done; echo ALLDONE >> ../out/render.log
