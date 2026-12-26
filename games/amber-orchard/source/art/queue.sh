cd /home/claude/ao/art
for a in "resin far" "resin mid" "hollow far" "hollow mid" "root far" "root mid" "blossom far" "blossom mid" "spring far" "spring mid" "grove near" "blossom near" "hollow near"; do set -- $a; nice -n 12 python3 places.py $1 $2 $([ $2 = near ] && echo 34 || echo 54) 20 > ../out/log/$1_$2.log 2>&1; date +%T >> ../out/log/times; echo $a >> ../out/log/times; done
for p in grove resin hollow root blossom spring; do nice -n 12 python3 places.py $p env > ../out/log/${p}_env.log 2>&1; done; echo ALL >> ../out/log/times
