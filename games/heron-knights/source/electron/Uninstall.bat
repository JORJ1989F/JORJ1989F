@echo off
rem Heron Knights uninstaller. Produced by Jack Orville Rose Jr
setlocal
title Remove Heron Knights
set "DATA=%APPDATA%\HeronKnights"
set "OLD="
if exist "%DATA%\install-path.txt" set /p OLD=<"%DATA%\install-path.txt"
taskkill /im HeronKnights.exe /f >nul 2>&1
ping -n 2 127.0.0.1 >nul
powershell -NoProfile -ExecutionPolicy Bypass -Command "foreach($d in @([Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs'))){Remove-Item -LiteralPath (Join-Path $d 'Heron Knights.lnk') -ErrorAction SilentlyContinue}"
set "KEEP=Y"
set /p KEEP=Keep your saves? [Y/N, Enter keeps them] 
if /i "%KEEP%"=="N" rmdir /s /q "%DATA%"
if exist "%DATA%\install-path.txt" del "%DATA%\install-path.txt"
echo Heron Knights has been removed.
pause
cd /d "%TEMP%"
if defined OLD if /i "%OLD:~-12%"=="HeronKnights" if exist "%OLD%\HeronKnights.exe" (rmdir /s /q "%OLD%" & exit /b 0)
exit /b 0
