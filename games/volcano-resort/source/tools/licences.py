# Writes LICENSES.txt from what the build really uses. Produced by Jack Orville Rose Jr
import json
d=json.load(open('/tmp/used_vr.json')); amb=[t for t in d['tex'] if t[:3] in('Lav','Mos','Rop','Roc') and t[-3:].isdigit()]; ph=[t for t in d['tex'] if t not in amb and t!='spray']; mats=[t for t in ph if not any(t.startswith(p) for p in d['props'])]
T=f"""VOLCANO RESORT
Produced by Jack Orville Rose Jr

Made for this game: levels, code, the plush cast, most of the scenery, music, sound effects, icon and menus.

MODELS and their surfaces: Poly Haven (polyhaven.com), CC0 public domain, thinned and repacked:
{', '.join(d['props'])}

MATERIALS: Poly Haven, CC0:
{', '.join(mats)}
{'The leafy branches (spray) are built from the scanned leaves of island_tree_01, Poly Haven, CC0.' if 'spray' in d['tex'] else ''}
"""+(f"""
MATERIALS: ambientCG (ambientcg.com), CC0:
{', '.join(amb)}
""" if amb else '')+"""
SKIES: Poly Haven, CC0:
kloofendal_48d_partly_cloudy_puresky, kloofendal_overcast_puresky, industrial_sunset_puresky, qwantani_dusk_2_puresky, kloofendal_43d_clear_puresky, qwantani_night_puresky, industrial_sunset_02_puresky, qwantani_moon_noon_puresky

The CC0 files were taken from the mirrors at github.com/zuujis-cc0.

FONTS: Bungee and Rubik, SIL Open Font License 1.1 (see the fonts folder)
3D ENGINE: Three.js, MIT License, Copyright 2010-2026 three.js authors (see Three-LICENSE.txt)
TEXTURE DECODER: Basis Universal by Binomial LLC, Apache License 2.0 (see the basis folder)
WINDOWS APP ONLY: Electron, MIT License, and Chromium (see LICENSES.chromium.html)
"""
open('public/LICENSES.txt','w').write(T); print(T[:1500])
