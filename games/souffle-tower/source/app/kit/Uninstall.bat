@echo off
rem Souffle Tower uninstaller. Produced by Jack Orville Rose Jr
setlocal EnableExtensions DisableDelayedExpansion
title Uninstall Souffle Tower
set "DATA=%APPDATA%\SouffleTower"
set "DST="
if exist "%DATA%\installed.txt" set /p DST=<"%DATA%\installed.txt"
if not defined DST set "DST=%~dp0SouffleTower"
set "QUIET="
if /i "%~1"=="/q" set "QUIET=1"
echo.
echo   This removes Souffle Tower from "%DST%"
echo.
if defined QUIET goto go
choice /C YN /N /M "  Remove it? [Y/N] "
if errorlevel 2 exit /b 0

:go
cd /d "%TEMP%"
taskkill /IM SouffleTower.exe /F >nul 2>&1
for %%A in ("%DST%") do if /i not "%%~nxA"=="SouffleTower" goto shortcuts
if /i "%DST%"=="%DATA%" goto shortcuts
if exist "%DST%\SouffleTower.exe" rmdir /S /Q "%DST%" >nul 2>&1

:shortcuts
powershell -NoProfile -ExecutionPolicy Bypass -Command "foreach($d in [Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs')){ $f=Join-Path $d 'Souffle Tower.lnk'; if(Test-Path -LiteralPath $f){ Remove-Item -LiteralPath $f } }" >nul 2>&1
reg delete "HKCU\Software\Microsoft\Windows\CurrentVersion\Uninstall\SouffleTower" /f >nul 2>&1
if exist "%DATA%\installed.txt" del /Q "%DATA%\installed.txt" >nul 2>&1
echo   Souffle Tower is removed.
if defined QUIET exit /b 0
echo.
choice /C YN /N /M "  Delete your saves and high scores too? [Y/N] "
if errorlevel 2 goto keep
if exist "%DATA%\settings.json" del /Q "%DATA%\settings.json" >nul 2>&1
del /Q "%DATA%\slot*.json" "%DATA%\autosave.json" "%DATA%\*.bak" "%DATA%\*.new" >nul 2>&1
if exist "%DATA%\cache" rmdir /S /Q "%DATA%\cache" >nul 2>&1
echo   Saves deleted.
goto end
:keep
echo   Your saves are still in "%DATA%"
:end
echo.
pause
exit /b 0
