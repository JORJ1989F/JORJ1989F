# One Headlight Pass

A first-person night driving game. You are Tomas Reke, a plush badger with a mail car, one working headlight and a box of medicine that has to cross the pass before sunrise. Read the road from the glowing posts: amber on the left, white on the right.

Produced by Jack Orville Rose Jr

- 15 roads in 5 cups, each with its own named corner, shortcut and weather, and a last-lap surprise to end every cup
- Five places built up close: a cobbled village under strings of lights, a wet forest of firs and birches, rock walls with waterfalls and dripping tunnels, snow crags with ice lanterns and a working ski lift, and a hospital avenue at sunrise
- Native 4K picture with 2K surfaces, tyre spray, snow powder, sparks, chimney smoke and rain on the windscreen
- 6 plush rivals with their own cars, driving styles and grudges
- 8 cars, 5 upgrades, paint, 26 stamps to earn
- Time trials with ghosts and medals, mirrored roads, split screen, photo mode
- Night Shift: a new road drawn every time, with 90 seconds on the clock

## Controls

| | Keys | Controller |
| --- | --- | --- |
| Steer | A D or Left Right | Left stick |
| Gas, brake | W S or Up Down | RT, LT |
| Handbrake | Space | A |
| View, look behind | C, B | Y, LB |
| Back on the road | R | X |
| Pause | Esc | Menu |

On a phone, steer with the left thumb and brake with the right. Gas is automatic.

## How it is made

`source/` holds the code and the tools that made everything else. The models are shaped from distance fields, the textures from noise, and the music and sound are synthesised, all in Python. Nothing was taken from anyone's art or sound library.

```
npm install
npm run dev      # play it at localhost:5173
npm run build    # write the finished game to dist/
node tools/robots.mjs normal      # robots race every road
node tools/campaign.mjs           # robots play all five cups on every difficulty
```

## Credits

- Drawn with [Three.js](https://threejs.org), MIT License
- Type: Racing Sans One and Barlow Semi Condensed, SIL Open Font License (`fonts/OFL.txt`)
