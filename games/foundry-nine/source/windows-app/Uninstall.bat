@echo off
setlocal EnableExtensions DisableDelayedExpansion
title Foundry Nine - Uninstall
rem Produced by Jack Orville Rose Jr
set "HOME9=%APPDATA%\FoundryNine"
if /I "%~1"=="/run" goto run
rem run from a copy, so the game folder can be removed
copy /Y "%~f0" "%TEMP%\FoundryNine-Uninstall.bat" >nul
set "NEAR=%~dp0"
"%TEMP%\FoundryNine-Uninstall.bat" /run "%NEAR%."
exit /b
:run
set "DIR="
if exist "%HOME9%\install-path.txt" set /p DIR=<"%HOME9%\install-path.txt"
if not defined DIR if exist "%~2\FoundryNine.exe" set "DIR=%~2"
if not defined DIR if exist "%~2\FoundryNine\FoundryNine.exe" set "DIR=%~2\FoundryNine"
echo.
echo   FOUNDRY NINE will be removed from this PC.
choice /C YN /N /M "  Go on? Y or N: "
if errorlevel 2 exit /b 0
cd /d "%TEMP%"
taskkill /IM FoundryNine.exe /F >nul 2>&1
if not errorlevel 1 ping -n 3 127.0.0.1 >nul
if defined DIR if exist "%DIR%\FoundryNine.exe" rmdir /S /Q "%DIR%"
powershell -NoProfile -ExecutionPolicy Bypass -Command "foreach($d in 'Desktop','Programs'){ Remove-Item -LiteralPath (Join-Path ([Environment]::GetFolderPath($d)) 'Foundry Nine.lnk') -ErrorAction SilentlyContinue }" >nul 2>&1
del /Q "%HOME9%\install-path.txt" >nul 2>&1
echo.
echo   Keep your saves and high scores in case you come back?
choice /C KD /N /M "  K to keep, D to delete: "
if errorlevel 2 rmdir /S /Q "%HOME9%"
if exist "%HOME9%\engine" rmdir /S /Q "%HOME9%\engine"
echo.
echo   Foundry Nine has been removed.
pause
exit /b 0
