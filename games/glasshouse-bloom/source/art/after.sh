nice -n 5 python3 bl/story.py portraits > story.log 2>&1
nice -n 5 python3 bl/models.py otto dot quill pruner >> models.log 2>&1
while pgrep -f final.sh >/dev/null; do sleep 5; done
python3 bl/story.py s_intro s_fern s_orchid s_cellar s_dome s_end1 s_end2 >> story.log 2>&1
echo ALLDONE >> story.log
