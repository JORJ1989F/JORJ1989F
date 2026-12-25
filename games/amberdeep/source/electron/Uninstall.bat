@echo off
rem Amberdeep uninstaller. Produced by Jack Orville Rose Jr
setlocal
title Remove Amberdeep
set "DATA=%APPDATA%\Amberdeep"
set "OLD="
if exist "%DATA%\install-path.txt" set /p OLD=<"%DATA%\install-path.txt"
taskkill /im Amberdeep.exe /f >nul 2>&1
ping -n 2 127.0.0.1 >nul
powershell -NoProfile -ExecutionPolicy Bypass -Command "foreach($d in @([Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs'))){Remove-Item -LiteralPath (Join-Path $d 'Amberdeep.lnk') -ErrorAction SilentlyContinue}"
set "KEEP=Y"
set /p KEEP=Keep your saves? [Y/N, Enter keeps them] 
if /i "%KEEP%"=="N" rmdir /s /q "%DATA%"
if exist "%DATA%\install-path.txt" del "%DATA%\install-path.txt"
echo Amberdeep has been removed.
pause
cd /d "%TEMP%"
if defined OLD if /i "%OLD:~-9%"=="Amberdeep" if exist "%OLD%\Amberdeep.exe" (rmdir /s /q "%OLD%" & exit /b 0)
exit /b 0
