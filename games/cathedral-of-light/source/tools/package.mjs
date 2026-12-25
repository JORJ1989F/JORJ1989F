// Builds CathedralOfLight.exe and the zip. Produced by Jack Orville Rose Jr
import { packager } from '@electron/packager'; import fs from 'fs'; import path from 'path'; import { execSync } from 'child_process';
const plat = process.argv[2] || 'win32', out = '/tmp/cathedral-app', app = out + '/src'; fs.rmSync(out, { recursive:true, force:true }); fs.mkdirSync(app, { recursive:true });
for (const f of ['main.js','preload.js','package.json','icon.ico']) fs.copyFileSync('app/' + f, path.join(app, f)); fs.cpSync('dist', path.join(app, 'web'), { recursive:true });
const [p] = await packager({ dir:app, out:out + '/bin', name:'CathedralOfLight', platform:plat, arch:'x64', electronVersion:'38.2.0', electronZipDir:process.env.EZIP || undefined, asar:true, overwrite:true, icon:'app/icon.ico', appVersion:'1.0.0', buildVersion:'1.0.0', appCopyright:'Produced by Jack Orville Rose Jr', win32metadata:{ CompanyName:'Produced by Jack Orville Rose Jr', FileDescription:'Cathedral of Light', ProductName:'Cathedral of Light', InternalName:'CathedralOfLight', OriginalFilename:'CathedralOfLight.exe' } });
console.log(p); if (plat !== 'win32') process.exit(0);
for (const f of fs.readdirSync(p + '/locales')) if (f !== 'en-US.pak') fs.rmSync(p + '/locales/' + f);
const z = out + '/CathedralOfLight-Windows-Final'; fs.mkdirSync(z); fs.renameSync(p, z + '/files'); fs.copyFileSync('public/LICENSES.txt', z + '/files/CATHEDRAL-LICENSES.txt');
for (const f of ['Install.bat','Uninstall.bat','README.txt']) fs.writeFileSync(path.join(z, f), fs.readFileSync('app/' + f, 'utf8').replace(/\r?\n/g, '\r\n'));
execSync('rm -f ../CathedralOfLight-Windows-Final.zip; zip -9 -q -r ../CathedralOfLight-Windows-Final.zip .', { cwd:z }); console.log(execSync(`du -h ${out}/CathedralOfLight-Windows-Final.zip; du -sh ${z}`).toString());
