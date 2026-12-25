import os,zipfile,glob
src='/tmp/vrout/VolcanoRing1974-win32-x64'
for f in glob.glob(src+'/locales/*.pak'):
    if os.path.basename(f) not in('en-US.pak','en-GB.pak'): os.remove(f)
out='/tmp/VolcanoRing1974-Windows-Final.zip'
if os.path.exists(out): os.remove(out)
z=zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED,compresslevel=9)
for f in('Install.bat','Uninstall.bat','README.txt'): z.write('electron/'+f,f)
open('/tmp/LIC.txt','w',newline='\r\n').write(open('LICENSES.txt').read()); z.write('/tmp/LIC.txt','LICENSES.txt'); z.write('/tmp/LIC.txt','files/LICENSES.txt')
for r,d,fs in os.walk(src):
    for f in fs: p=os.path.join(r,f); z.write(p,'files/'+os.path.relpath(p,src))
z.close(); print(round(os.path.getsize(out)/1e6),'MB',zipfile.ZipFile(out).testzip())
