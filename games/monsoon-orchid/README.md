# Monsoon Orchid

Produced by Jack Orville Rose Jr

**Unfinished: not playable yet.** There is no `index.html` in this folder on purpose, so JORJ-DOS doesn't list it.

A plush red panda botanist, Ilse Varn, races a monsoon through a cloud forest to save rare orchids. The fast road under the ground floods as the rain gauge fills.

![Ilse](preview/ilse.jpg)

## Done

- Movement, vines, wind, tides, updrafts, 12 creatures and 5 bosses, as a simulation with no graphics
- 255 screens: 25 levels of 10 screens, plus 5 boss arenas
- A robot player that finishes every level and beats every boss
- Models for Ilse, Pell, Vash, Teo, the five locals and the raccoon; only Ilse has been looked at so far
- 65 scanned models and 103 compressed materials

## Not done

- The game screen itself: scenery, lighting, camera drawing, animation
- Plush models for the other 11 creatures and the 5 bosses
- Music and sound
- Menus, HUD, story scenes, saves, touch and controller input
- The Windows app and its installer
- Testing by real players and on a real graphics card

## Try the parts that work

```sh
npm install
node tools/check.mjs fern      # also tar, gorge, caves, ridge
node tools/bossbot.mjs normal
npx vite                       # then open http://localhost:5173/dev/toys.html?n=ilse
```

Some scripts in `tools/` that rebuild assets expect the original downloads and won't run without them. The finished assets are already in `public/assets`.
