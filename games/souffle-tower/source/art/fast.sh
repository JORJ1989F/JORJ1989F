#!/bin/bash
cd /home/claude/st/art; export W=4320
one(){ f=../out/pl_$1_$2_$3.exr; [ -f $f.ok ] || { python3 places.py $1 $2 $3 $4 && touch $f.ok; }; }
{ one bells day 100 8; one hall lamps 60 8; one bells lamps 60 8; one landing lamps 60 8
for n in s0 s1 s2 s3 s4 s5 cover; do [ -f ../out/pic_${n}_75.ok ] || { python3 pics.py $n 75 10 && touch ../out/pic_${n}_75.ok; }; done; echo ALLDONE; } >> ../out/render.log 2>&1
