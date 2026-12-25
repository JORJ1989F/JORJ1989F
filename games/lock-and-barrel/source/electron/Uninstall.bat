@echo off
rem Lock and Barrel uninstaller. Produced by Jack Orville Rose Jr
setlocal
title Remove Lock and Barrel
set "DATA=%APPDATA%\LockAndBarrel"
set "OLD="
if exist "%DATA%\install-path.txt" set /p OLD=<"%DATA%\install-path.txt"
taskkill /im LockAndBarrel.exe /f >nul 2>&1
ping -n 2 127.0.0.1 >nul
powershell -NoProfile -ExecutionPolicy Bypass -Command "foreach($d in @([Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs'))){Remove-Item -LiteralPath (Join-Path $d 'Lock and Barrel.lnk') -ErrorAction SilentlyContinue}"
set "KEEP=Y"
set /p KEEP=Keep your saves? [Y/N, Enter keeps them] 
if /i "%KEEP%"=="N" rmdir /s /q "%DATA%"
if exist "%DATA%\install-path.txt" del "%DATA%\install-path.txt"
echo Lock and Barrel has been removed.
pause
cd /d "%TEMP%"
if defined OLD if /i "%OLD:~-13%"=="LockAndBarrel" if exist "%OLD%\LockAndBarrel.exe" (rmdir /s /q "%OLD%" & exit /b 0)
exit /b 0
