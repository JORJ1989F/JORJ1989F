#!/bin/bash
# four.sh out query query query query
o=$1;shift;python3 tools/snap.py ${W:-1280} ${H:-720} "a=$1" "b=$2" "c=$3" "d=$4";for i in a b c d; do convert /tmp/s_$i.png -resize 960x /tmp/t_$i.png; done; convert \( /tmp/t_a.png /tmp/t_b.png +append \) \( /tmp/t_c.png /tmp/t_d.png +append \) -append $o
