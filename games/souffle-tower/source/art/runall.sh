#!/bin/bash
cd /home/claude/st/art; export W=4320
for p in yard clock hall landing bells; do for L in day:18 lamps:14; do l=${L%:*}; n=${L#*:}; f=../out/pl_${p}_${l}_100.exr; [ -f $f.ok ] || { python3 places.py $p $l 100 $n >> ../out/render.log 2>&1 && touch $f.ok; }; done; done
for p in yard clock hall landing bells; do python3 places.py $p lamps 5 4 e >> ../out/render.log 2>&1; python3 places.py $p day 5 4 e >> ../out/render.log 2>&1; done; echo ALLDONE >> ../out/render.log
