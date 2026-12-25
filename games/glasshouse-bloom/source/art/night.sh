cd /home/claude/gb; while ! grep -q ALLDONE story.log; do sleep 4; done
mkdir -p plates_old; mv plates/*_n.png plates/*_nw.png plates/*_n.hdr plates_old/; sed -i "s/W=2560 if 'n' in v/W=3840 if 'n' in v/" bl/final.py; bash final.sh > final2.log 2>&1; echo NIGHTDONE >> final2.log
