@echo off
rem Seedship Meridian uninstaller. Produced by Jack Orville Rose Jr
setlocal EnableExtensions DisableDelayedExpansion
title Uninstall Seedship Meridian
set "DATA=%APPDATA%\SeedshipMeridian"
set "DST="
if exist "%DATA%\installed.txt" set /p DST=<"%DATA%\installed.txt"
if not defined DST set "DST=%~dp0SeedshipMeridian"
set "QUIET="
if /i "%~1"=="/q" set "QUIET=1"
echo.
echo   This removes Seedship Meridian from "%DST%"
echo.
if defined QUIET goto go
choice /C YN /N /M "  Remove it? [Y/N] "
if errorlevel 2 exit /b 0

:go
cd /d "%TEMP%"
taskkill /IM SeedshipMeridian.exe /F >nul 2>&1
for %%A in ("%DST%") do if /i not "%%~nxA"=="SeedshipMeridian" goto shortcuts
if /i "%DST%"=="%DATA%" goto shortcuts
if exist "%DST%\SeedshipMeridian.exe" rmdir /S /Q "%DST%" >nul 2>&1

:shortcuts
powershell -NoProfile -ExecutionPolicy Bypass -Command "foreach($d in [Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs')){ $f=Join-Path $d 'Seedship Meridian.lnk'; if(Test-Path -LiteralPath $f){ Remove-Item -LiteralPath $f } }" >nul 2>&1
reg delete "HKCU\Software\Microsoft\Windows\CurrentVersion\Uninstall\SeedshipMeridian" /f >nul 2>&1
if exist "%DATA%\installed.txt" del /Q "%DATA%\installed.txt" >nul 2>&1
echo   Seedship Meridian is removed.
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
