cd /home/claude/ao/art; while ! grep -q ALL ../out/log/times; do sleep 5; done
nice -n 12 python3 caught.py > ../out/log/caught.log 2>&1
for k in sable hob quill bib mudge; do nice -n 12 python3 portraits.py $k 640 800 56 > ../out/log/p_$k.log 2>&1; done; echo PORTRAITS >> ../out/log/times
