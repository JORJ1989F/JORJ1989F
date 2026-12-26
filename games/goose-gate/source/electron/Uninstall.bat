@echo off
rem Goose Gate uninstaller. Produced by Jack Orville Rose Jr
setlocal
title Remove Goose Gate
set "DATA=%APPDATA%\GooseGate"
set "OLD="
if exist "%DATA%\install-path.txt" set /p OLD=<"%DATA%\install-path.txt"
taskkill /im GooseGate.exe /f >nul 2>&1
ping -n 2 127.0.0.1 >nul
powershell -NoProfile -ExecutionPolicy Bypass -Command "foreach($d in @([Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs'))){Remove-Item -LiteralPath (Join-Path $d 'Goose Gate.lnk') -ErrorAction SilentlyContinue}"
for %%D in ("%USERPROFILE%\Desktop" "%APPDATA%\Microsoft\Windows\Start Menu\Programs") do if exist "%%~D\Goose Gate.lnk" del "%%~D\Goose Gate.lnk"
set "KEEP=Y"
set /p KEEP=Keep your saves? [Y/N, Enter keeps them] 
if /i "%KEEP%"=="N" rmdir /s /q "%DATA%"
if exist "%DATA%\install-path.txt" del "%DATA%\install-path.txt"
echo Goose Gate has been removed.
pause
cd /d "%TEMP%"
if defined OLD if /i "%OLD:~-9%"=="GooseGate" if exist "%OLD%\GooseGate.exe" (rmdir /s /q "%OLD%" & exit /b 0)
exit /b 0
