@echo off
setlocal
title Bronze Hill Clans
set "PROG=%~dp0Program"
set "DATA=%APPDATA%\BronzeHillClans"
echo.
choice /c YN /n /m "  Remove Bronze Hill Clans from this computer? (Y/N) "
if errorlevel 2 exit /b 0
taskkill /im BronzeHillClans.exe /f >nul 2>&1
powershell -NoProfile -ExecutionPolicy Bypass -Command "foreach($d in [Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs')){ Remove-Item -LiteralPath (Join-Path $d 'Bronze Hill Clans.lnk') -ErrorAction SilentlyContinue }"
if exist "%PROG%\BronzeHillClans.exe" rmdir /s /q "%PROG%"
del /q "%DATA%\installed-at.txt" >nul 2>&1
echo   The game is gone.
echo.
choice /c YN /n /m "  Delete your saves, trophies and mods too? This cannot be undone. (Y/N) "
if errorlevel 2 goto keep
rmdir /s /q "%DATA%"
echo   Saves deleted.
goto end
:keep
echo   Saves kept in "%DATA%".
:end
echo   You can delete this folder now.
pause
