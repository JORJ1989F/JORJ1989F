@echo off
rem One Headlight Pass - Produced by Jack Orville Rose Jr
setlocal EnableExtensions DisableDelayedExpansion
title Uninstall One Headlight Pass
set "HERE=%~dp0"
if "%HERE:~-1%"=="\" set "HERE=%HERE:~0,-1%"
echo.
choice /c YN /n /m "  Remove One Headlight Pass from this PC? [Y/N] "
if errorlevel 2 exit /b 0
taskkill /im OneHeadlightPass.exe /f >nul 2>nul
powershell -NoProfile -ExecutionPolicy Bypass -Command "foreach($d in [Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs')){ Remove-Item -LiteralPath (Join-Path $d 'One Headlight Pass.lnk') -ErrorAction SilentlyContinue }"
reg delete "HKCU\Software\OneHeadlightPass" /f >nul 2>nul
reg delete "HKCU\Software\Microsoft\Windows\CurrentVersion\Uninstall\OneHeadlightPass" /f >nul 2>nul
if exist "%HERE%\Game\OneHeadlightPass.exe" rmdir /s /q "%HERE%\Game"
echo.
choice /c YN /n /m "  Delete your saves, medals and ghosts too? [Y/N] "
if errorlevel 2 goto keep
if exist "%APPDATA%\OneHeadlightPass" rmdir /s /q "%APPDATA%\OneHeadlightPass"
echo  Saves deleted.
goto end
:keep
echo  Saves kept in %APPDATA%\OneHeadlightPass
:end
echo.
echo  One Headlight Pass is gone. You can delete this folder.
pause
exit /b 0
