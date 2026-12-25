import fs from 'fs'; const log = console.log; console.log = () => {}; const { toKTX } = await import('./ktx.mjs');
const jobs = JSON.parse(fs.readFileSync('/tmp/texprep/jobs.json')), [k, n] = process.argv.slice(2).map(Number); let i = 0;
fs.existsSync("x"); for (const [name, size] of jobs) for (const s of ['c', 'n']) { if (i++ % n !== k) continue; const out = `public/assets/tex/${name}_${s}.ktx2`; if (fs.existsSync(out)) continue; await toKTX(`/tmp/texprep/${name}_${s}.png`, out, { data: s === 'n', size, q: s === 'n' ? 235 : 200 }); log(name, s); }
