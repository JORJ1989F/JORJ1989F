@echo off
rem Glasshouse Bloom uninstaller. Produced by Jack Orville Rose Jr
setlocal EnableExtensions DisableDelayedExpansion
title Glasshouse Bloom - Uninstall
set "GB_DIR=%~dp0GlasshouseBloom"
echo.
choice /c YN /m " Remove Glasshouse Bloom from this PC"
if errorlevel 2 exit /b 0
taskkill /f /im GlasshouseBloom.exe >nul 2>&1
powershell -NoProfile -ExecutionPolicy Bypass -Command "foreach($d in 'Desktop','Programs'){ Remove-Item -LiteralPath (Join-Path ([Environment]::GetFolderPath($d)) 'Glasshouse Bloom.lnk') -ErrorAction SilentlyContinue }"
if exist "%GB_DIR%\GlasshouseBloom.exe" rmdir /s /q "%GB_DIR%"
reg delete "HKCU\Software\GlasshouseBloom" /f >nul 2>&1
echo.
choice /c YN /m " Delete your saves and high scores too"
if errorlevel 2 goto done
if exist "%APPDATA%\GlasshouseBloom" rmdir /s /q "%APPDATA%\GlasshouseBloom"
:done
echo.
echo  Glasshouse Bloom has been removed.
pause
exit /b 0
