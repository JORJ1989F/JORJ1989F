@echo off
rem Volcano Ring 1974 uninstaller. Produced by Jack Orville Rose Jr
setlocal
title Remove Volcano Ring 1974
set "DATA=%APPDATA%\VolcanoRing1974"
set "OLD="
if exist "%DATA%\install-path.txt" set /p OLD=<"%DATA%\install-path.txt"
taskkill /im VolcanoRing1974.exe /f >nul 2>&1
ping -n 2 127.0.0.1 >nul
powershell -NoProfile -ExecutionPolicy Bypass -Command "foreach($d in @([Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs'))){Remove-Item -LiteralPath (Join-Path $d 'Volcano Ring 1974.lnk') -ErrorAction SilentlyContinue}"
set "KEEP=Y"
set /p KEEP=Keep your saves? [Y/N, Enter keeps them] 
if /i "%KEEP%"=="N" rmdir /s /q "%DATA%"
if exist "%DATA%\install-path.txt" del "%DATA%\install-path.txt"
echo Volcano Ring 1974 has been removed.
pause
cd /d "%TEMP%"
if defined OLD if /i "%OLD:~-15%"=="VolcanoRing1974" if exist "%OLD%\VolcanoRing1974.exe" (rmdir /s /q "%OLD%" & exit /b 0)
exit /b 0
