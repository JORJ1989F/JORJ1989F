import { packager } from '@electron/packager';
const common = { dir: 'build/app', out: 'build/out', overwrite: true, electronVersion: '45.8.2', arch: 'x64', asar: false, prune: false, appCopyright: 'Produced by Jack Orville Rose Jr', appVersion: '1.0.0', buildVersion: '1.0.0' };
console.log(await packager({ ...common, platform: 'linux', name: 'lab' }));
console.log(await packager({ ...common, platform: 'win32', name: 'LockAndBarrel', executableName: 'LockAndBarrel', icon: 'electron/icon.ico', win32metadata: { CompanyName: 'Jack Orville Rose Jr', ProductName: 'Lock and Barrel', FileDescription: 'Lock and Barrel. Produced by Jack Orville Rose Jr', OriginalFilename: 'LockAndBarrel.exe', InternalName: 'LockAndBarrel' } }));
