#!/bin/bash
# Workbench War. Produced by Jack Orville Rose Jr. Builds the offline Windows app and its zip.
set -e; cd "$(dirname "$0")/.."; npx vite build | tail -1; rm -rf /tmp/shell /tmp/out /tmp/kit; mkdir -p /tmp/shell /tmp/kit; cp -r dist /tmp/shell/web; cp electron/{main.js,preload.js,icon.ico} /tmp/shell/
echo '{"name":"workbench-war","productName":"Workbench War","version":"1.0.0","main":"main.js","author":"Jack Orville Rose Jr","description":"Workbench War. Produced by Jack Orville Rose Jr"}' > /tmp/shell/package.json
npx @electron/packager /tmp/shell WorkbenchWar --platform=win32 --arch=x64 --electron-version=45.8.2 --out=/tmp/out --overwrite --asar --icon=electron/icon.ico --app-copyright="Produced by Jack Orville Rose Jr" --win32metadata.CompanyName="Jack Orville Rose Jr" --win32metadata.FileDescription="Workbench War" --win32metadata.ProductName="Workbench War" --win32metadata.InternalName="WorkbenchWar" --win32metadata.OriginalFilename="WorkbenchWar.exe"
mv /tmp/out/WorkbenchWar-win32-x64 /tmp/kit/files; mv /tmp/kit/files/LICENSE /tmp/kit/files/LICENSE.electron.txt 2>/dev/null || true; cp dist/LICENSES.txt /tmp/kit/files/; cp electron/{Install.bat,Uninstall.bat,README.txt} dist/LICENSES.txt /tmp/kit/
cd /tmp/kit; rm -f /tmp/WorkbenchWar-Windows-Final.zip; zip -qr9 /tmp/WorkbenchWar-Windows-Final.zip .; ls -la /tmp/WorkbenchWar-Windows-Final.zip; du -sh /tmp/kit
