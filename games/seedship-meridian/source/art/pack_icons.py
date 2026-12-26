# Trims and packs the studio pictures. Produced by Jack Orville Rose Jr
import cv2, glob, os
for f in sorted(glob.glob('../out/ico_*.png')):
    n = os.path.basename(f)[4:-4]; a = cv2.imread(f, cv2.IMREAD_UNCHANGED); crew = n in ('oma', 'pip', 'latch', 'latchface'); h = 440 if crew else 256; a = cv2.resize(a, (round(a.shape[1]*h/a.shape[0]), h), interpolation=cv2.INTER_AREA); cv2.imwrite(f"../game/public/ui/{'p' if crew else 'i'}_{n}.webp", a, [cv2.IMWRITE_WEBP_QUALITY, 88])
