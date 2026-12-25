@echo off
rem Ridge Runner Nine uninstaller. Produced by Jack Orville Rose Jr
setlocal EnableExtensions DisableDelayedExpansion
title Ridge Runner Nine - Uninstall
set "RR_DIR=%~dp0RidgeRunnerNine"
echo.
choice /c YN /m " Remove Ridge Runner Nine from this PC"
if errorlevel 2 exit /b 0
taskkill /f /im RidgeRunnerNine.exe >nul 2>&1
powershell -NoProfile -ExecutionPolicy Bypass -Command "foreach($d in 'Desktop','Programs'){ Remove-Item -LiteralPath (Join-Path ([Environment]::GetFolderPath($d)) 'Ridge Runner Nine.lnk') -ErrorAction SilentlyContinue }"
if exist "%RR_DIR%\RidgeRunnerNine.exe" rmdir /s /q "%RR_DIR%"
reg delete "HKCU\Software\RidgeRunnerNine" /f >nul 2>&1
echo.
choice /c YN /m " Delete your saves and high scores too"
if errorlevel 2 goto done
if exist "%APPDATA%\RidgeRunnerNine" rmdir /s /q "%APPDATA%\RidgeRunnerNine"
:done
echo.
echo  Ridge Runner Nine has been removed.
pause
exit /b 0
