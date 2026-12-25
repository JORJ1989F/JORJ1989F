// Turns the renders and bakes into what the game loads. node tools/assets.mjs [preview]. Produced by Jack Orville Rose Jr
import sharp from 'sharp'; import fs from 'fs'; const R = '/home/claude/gb/', O = 'public/'; for (const d of ['plates/lo', 'env', 'models']) fs.mkdirSync(O + d, { recursive: true });
const newer = (a, b) => !fs.existsSync(b) || fs.statSync(a).mtimeMs > fs.statSync(b).mtimeMs; const pre = process.argv[2] === 'preview';
for (const z of ['bench', 'fern', 'orchidroom', 'cellar', 'dome']) for (const v of ['d', 'dw', 'n', 'nw']) {
  let f = `${R}plates/${z}_${v}.png`; const o = `${O}plates/${z}_${v}.webp`, lo = `${O}plates/lo/${z}_${v}.webp`; if (fs.existsSync(f)) { if (newer(f, o) || fs.existsSync(o + '.pre')) { await sharp(f).webp({ quality: 93, effort: 4 }).toFile(o); const m = await sharp(f).metadata(); await sharp(f).resize(Math.round(m.width / 2)).webp({ quality: 84 }).toFile(lo); fs.rmSync(o + '.pre', { force: true }); console.log(o, fs.statSync(o).size >> 10, 'KB'); } }
  else if (pre) { f = `${R}out/p_${z}_${{ d: 'd', dw: 'w', n: 'n', nw: 'n' }[v]}.png`; const s = sharp(f); if (v.length > 1) s.extract({ left: 0, top: 0, width: 640, height: 103 }); await s.toFile(o); fs.copyFileSync(o, lo); fs.writeFileSync(o + '.pre', ''); }
  if (v.length === 1) { const h = `${R}plates/${z}_${v}.hdr`; if (fs.existsSync(h)) fs.copyFileSync(h, `${O}env/${z}_${v}.hdr`); else if (pre && !fs.existsSync(`${O}env/${z}_${v}.hdr`)) fs.copyFileSync(`${O}env/bench_d.hdr`, `${O}env/${z}_${v}.hdr`); }
}
for (const f of fs.readdirSync(R + 'glb')) if (newer(R + 'glb/' + f, O + 'models/' + f)) fs.copyFileSync(R + 'glb/' + f, O + 'models/' + f);
fs.mkdirSync(O + 'pic', { recursive: true }); if (fs.existsSync(R + 'story')) for (const f of fs.readdirSync(R + 'story')) { const o = O + 'pic/' + f.replace('.png', '.webp'); if (newer(R + 'story/' + f, o)) await sharp(R + 'story/' + f).webp({ quality: f[0] === 's' ? 90 : 88 }).toFile(o); }
