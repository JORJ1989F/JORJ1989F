#!/bin/bash
cd /home/claude/st/art; export W=4320
while pgrep -f 'places.py yard lamps 100' >/dev/null; do sleep 2; done; [ -f ../out/pl_yard_lamps_100.exr ] && touch ../out/pl_yard_lamps_100.exr.ok
for p in yard landing bells clock hall; do for L in day:12 lamps:10; do l=${L%:*}; n=${L#*:}; f=../out/pl_${p}_${l}_100.exr; [ -f $f.ok ] || { python3 places.py $p $l 100 $n >> ../out/render.log 2>&1 && touch $f.ok; }; done; done
for p in yard clock hall landing bells; do python3 places.py $p lamps 5 4 e >> ../out/render.log 2>&1; python3 places.py $p day 5 4 e >> ../out/render.log 2>&1; done; echo ALLDONE >> ../out/render.log
