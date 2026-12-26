@echo off
rem Volcano Resort installer. Produced by Jack Orville Rose Jr
setlocal EnableExtensions DisableDelayedExpansion
title Volcano Resort
cd /d "%~dp0"
set "HERE=%~dp0VolcanoResort"
set "DATA=%APPDATA%\VolcanoResort"
if not exist "package\VolcanoResort.exe" if not exist "%HERE%\VolcanoResort.exe" (
  echo Please unzip the whole folder first, then run Install.bat again.
  pause
  exit /b 1
)
echo Installing Volcano Resort into:
echo   %HERE%
taskkill /im VolcanoResort.exe /f >nul 2>&1
timeout /t 1 /nobreak >nul 2>&1
if not exist "%DATA%" mkdir "%DATA%"
rem Remove an earlier version that was installed somewhere else. Saves live in AppData and are never touched.
set "OLD="
if exist "%DATA%\installed.txt" set /p OLD=<"%DATA%\installed.txt"
if defined OLD if /i not "%OLD%"=="%HERE%" if /i "%OLD:~-14%"=="\VolcanoResort" if exist "%OLD%\VolcanoResort.exe" if exist "%OLD%\resources\app\web\index.html" (
  echo Removing the earlier version...
  rmdir /s /q "%OLD%"
)
if exist "package\VolcanoResort.exe" (
  if exist "%HERE%\VolcanoResort.exe" rmdir /s /q "%HERE%"
  move "package" "%HERE%" >nul
)
if not exist "%HERE%\VolcanoResort.exe" (
  echo The files could not be put in place. Close the game and any open folders, then try again.
  pause
  exit /b 1
)
>"%DATA%\installed.txt" echo %HERE%
set "VR_EXE=%HERE%\VolcanoResort.exe"
set "VR_DIR=%HERE%"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$w=New-Object -ComObject WScript.Shell; foreach($d in [Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs')){ $s=$w.CreateShortcut((Join-Path $d 'Volcano Resort.lnk')); $s.TargetPath=$env:VR_EXE; $s.WorkingDirectory=$env:VR_DIR; $s.IconLocation=$env:VR_EXE+',0'; $s.Description='Volcano Resort'; $s.Save() }"
if errorlevel 1 echo The shortcuts could not be made. You can still open VolcanoResort.exe yourself.
echo.
echo Done. Look for Volcano Resort on your desktop or in the Start menu.
pause
