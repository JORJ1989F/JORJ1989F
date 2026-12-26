@echo off
rem Volcano Resort uninstaller. Produced by Jack Orville Rose Jr
setlocal EnableExtensions DisableDelayedExpansion
title Volcano Resort
cd /d "%~dp0"
set "HERE=%~dp0VolcanoResort"
set "DATA=%APPDATA%\VolcanoResort"
choice /c YN /m "Remove Volcano Resort from this PC"
if errorlevel 2 exit /b 0
taskkill /im VolcanoResort.exe /f >nul 2>&1
timeout /t 1 /nobreak >nul 2>&1
powershell -NoProfile -ExecutionPolicy Bypass -Command "foreach($d in [Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs')){ Remove-Item -LiteralPath (Join-Path $d 'Volcano Resort.lnk') -ErrorAction SilentlyContinue }"
if exist "%HERE%\VolcanoResort.exe" rmdir /s /q "%HERE%"
if exist "%DATA%\installed.txt" del "%DATA%\installed.txt"
choice /c YN /m "Also delete your saved games and settings"
if errorlevel 2 goto keep
if defined APPDATA if exist "%DATA%\saves" rmdir /s /q "%DATA%"
echo Everything is gone.
goto end
:keep
echo The game is gone. Your saves are still in %DATA%
:end
pause
