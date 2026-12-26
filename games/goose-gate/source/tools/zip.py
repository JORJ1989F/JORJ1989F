# Goose Gate. Produced by Jack Orville Rose Jr. Makes the one zip people install from.
import os,zipfile,glob
src='/tmp/ggout/GooseGate-win32-x64'
for f in glob.glob(src+'/locales/*.pak'):
    if os.path.basename(f) not in('en-US.pak','en-GB.pak'): os.remove(f)
out='/tmp/GooseGate-Windows-Final.zip'
if os.path.exists(out): os.remove(out)
z=zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED,compresslevel=9)
for f in('Install.bat','Uninstall.bat','README.txt'): z.write('electron/'+f,f)
open('/tmp/LIC.txt','w',newline='\r\n').write(open('public/LICENSES.txt').read()); z.write('/tmp/LIC.txt','LICENSES.txt')
for r,d,fs in os.walk(src):
    for f in fs: p=os.path.join(r,f); z.write(p,'files/'+os.path.relpath(p,src))
z.close(); n=sum(i.file_size for i in zipfile.ZipFile(out).infolist()); print(round(os.path.getsize(out)/1e6),'MB zip',round(n/1e6),'MB installed',zipfile.ZipFile(out).testzip())
