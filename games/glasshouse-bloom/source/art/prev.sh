cd /home/claude/gb
for v in d n w; do for z in bench fern orchidroom cellar dome; do nice python3 bl/plate.py $z $v 640 12 out/p_${z}_$v.png 2>&1 | grep -E 'Error|line [0-9]' | grep -v CUEW; done; done
python3 -c "
from PIL import Image
im=Image.new('RGB',(1920,1440)); [im.paste(Image.open(f'out/p_{z}_{v}.png'),(j*640,i*288)) for i,z in enumerate(['bench','fern','orchidroom','cellar','dome']) for j,v in enumerate('dnw')]; im.save('out/s.jpg',quality=88)"
echo ok
