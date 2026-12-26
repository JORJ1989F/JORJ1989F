set -e
A=/home/claude/dc/app; D=/home/claude/dc/out/zip; Z=/home/claude/dc/out/DomesOfCoral-Windows-Final.zip
cd $A; rm -rf pack-final; node build.mjs win32 final; rm -rf $D; mkdir -p $D; mv pack-final/DomesOfCoral-win32-x64 $D/files; cp kit/* $D/; cp ../game/LICENSES.txt $D/; cd $D; rm -f $Z; zip -q -r -5 $Z .; ls -la $Z
